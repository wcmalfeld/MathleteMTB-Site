#!/usr/bin/env node
// Self-serve accounts (product-specs/accounts.md, Phase A) against your real
// Supabase project (Node 18+). LIVE: run it only on purpose.
//   node scripts/test-signup.mjs
// Needs SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env,
// and setup.sql, progress.sql, accounts.sql (with Phase B's lab_state) and
// curriculum.sql run.
//
// Accounts are made with the admin API carrying the same details the sign-up
// page sends, so the database trigger runs exactly as for a real sign-up, but
// no email is sent and no captcha is needed. Every account it makes is
// deleted at the end (most by the delete-my-account test itself).

import { readFileSync, existsSync } from 'node:fs';
import { randomBytes, randomUUID } from 'node:crypto';

const env = { ...process.env };
const envFile = new URL('../.env', import.meta.url);
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}
const BASE = (env.SUPABASE_URL || '').trim().replace(/\/+$/, '').replace(/\/(rest|auth|storage)\/v1$/, '');
const ANON = env.SUPABASE_ANON_KEY || '';
const SERVICE = env.SUPABASE_SERVICE_ROLE_KEY || '';
if (typeof fetch !== 'function') { console.error('Needs Node 18+ (try: nvm use 20).'); process.exit(1); }
if (!BASE || !ANON || !SERVICE) { console.error('Set SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env.'); process.exit(1); }

async function call(method, path, { key = ANON, token, body, headers = {} } = {}) {
  const h = { apikey: key, Authorization: 'Bearer ' + (token || key), ...headers };
  let payload;
  if (body !== undefined) { payload = JSON.stringify(body); h['Content-Type'] = 'application/json'; }
  const res = await fetch(BASE + path, { method, headers: h, body: payload });
  const text = await res.text();
  let data = text;
  try { data = text ? JSON.parse(text) : null; } catch {}
  return { status: res.status, ok: res.ok, data, text };
}
const admin = (m, p, o = {}) => call(m, p, { ...o, key: SERVICE });
const rpc = (fn, token, body = {}) => call('POST', `/rest/v1/rpc/${fn}`, { token, body });

let failed = 0;
function record(name, pass, detail) {
  if (!pass) failed++;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
}

const tag = randomBytes(4).toString('hex');
const pw = () => randomBytes(12).toString('base64url') + 'aA1!';
const year = new Date().getUTCFullYear();
const terms = await (async () => { const r = await rpc('current_terms_version'); return r.ok ? r.data : null; })();
const created = [];

async function make(email, meta, confirmed = true) {
  const password = pw();
  const r = await admin('POST', '/auth/v1/admin/users', { body: { email, password, email_confirm: confirmed, user_metadata: meta } });
  if (r.ok) created.push(r.data.id);
  return { ...r, email, password, id: r.data && r.data.id };
}
const login = async u => {
  const r = await call('POST', '/auth/v1/token?grant_type=password', { body: { email: u.email, password: u.password } });
  return r.ok ? r.data.access_token : null;
};
const student = (y, m, extra = {}) => ({ account_type: 'student', first_name: 'Test', birth_year: String(y), birth_month: String(m), terms_version: terms, ...extra });

async function main() {
  record('accounts.sql is installed (current_terms_version)', !!terms, terms || 'run supabase/accounts.sql');
  if (!terms) return;

  // 1. A 14-year-old student signs up, confirms, signs in and saves.
  const s = await make(`signup-test-student-${tag}@example.com`, student(year - 14, 1));
  record('A 14-year-old student account is made', s.ok, s.ok ? '' : s.text);
  const sTok = await login(s);
  record('…and can sign in', !!sTok);
  let a = await rpc('my_access', sTok);
  record('my_access: learning and own, but not tools or individual', a.ok && a.data.learning && a.data.own && !a.data.tools && !a.data.individual && a.data.role === 'student', JSON.stringify(a.data));
  const att = await rpc('record_attempt', sTok, { p_attempt_id: randomUUID(), p_game_id: 'frame-by-frame', p_question_id: 'frame-by-frame:m-frames', p_snapshot: { prompt: 'signup test' }, p_is_correct: true });
  record('The student saves an answer', att.ok, att.ok ? '' : att.text);
  // Phase B: lab work kept in the account.
  const kit = at => ({ version: 1, updatedAt: at, questions: { 'm-frames': { attempts: 1, correct: true } }, written: { note: 'live test' }, visited: {}, data: {} });
  const t1 = new Date(Date.now() - 60000).toISOString(), t0 = new Date(Date.now() - 120000).toISOString();
  let ls = await rpc('save_lab_state', sTok, { p_lab: 'frame-by-frame', p_state: kit(t1), p_updated_at: t1 });
  record('The student’s lab work saves to the account', ls.ok && ls.data.saved === true, ls.ok ? '' : ls.text);
  ls = await rpc('save_lab_state', sTok, { p_lab: 'frame-by-frame', p_state: { ...kit(t0), written: {} }, p_updated_at: t0 });
  const got = await rpc('get_lab_states', sTok, { p_labs: ['frame-by-frame'] });
  record('…an older copy doesn’t replace it, and it reads back', ls.ok && ls.data.saved === false && got.ok && got.data['frame-by-frame'].state.written.note === 'live test', got.ok ? '' : got.text);
  const badLab = await rpc('save_lab_state', sTok, { p_lab: 'no-such-lab', p_state: {}, p_updated_at: t1 });
  record('An unknown lab is refused', !badLab.ok, `HTTP ${badLab.status}`);
  const files = await call('POST', '/storage/v1/object/list/private-tools', { token: sTok, body: { prefix: '', limit: 5 } });
  record('A free account can’t list the private tools', !files.ok || (Array.isArray(files.data) && files.data.length === 0), `HTTP ${files.status}`);

  // 2. Unconfirmed accounts can't sign in.
  const u = await make(`signup-test-unconfirmed-${tag}@example.com`, student(year - 20, 3), false);
  record('An unconfirmed account can’t sign in', u.ok && !(await login(u)));

  // 3. Under 13: no account.
  const kid = await make(`signup-test-kid-${tag}@example.com`, student(year - 11, 6));
  record('An under-13 sign-up makes no account', !kid.ok, `HTTP ${kid.status}`);
  const edge = await make(`signup-test-edge-${tag}@example.com`, student(year - 13, new Date().getUTCMonth() + 1));
  record('Born 13 years ago this month: refused (birthday may not have come)', !edge.ok, `HTTP ${edge.status}`);

  // 4. Roles can't be chosen.
  const bad = await make(`signup-test-admin-${tag}@example.com`, { account_type: 'admin', first_name: 'Eve', terms_version: terms });
  record('account_type "admin" is refused', !bad.ok, `HTTP ${bad.status}`);
  const noTick = await make(`signup-test-noadult-${tag}@example.com`, { account_type: 'teacher', first_name: 'T', terms_version: terms });
  record('A teacher without the 18+ box is refused', !noTick.ok, `HTTP ${noTick.status}`);

  // 5. A teacher signs up.
  const t = await make(`signup-test-teacher-${tag}@example.com`, { account_type: 'teacher', first_name: 'Ms Test', adult_teacher: 'true', terms_version: terms });
  const tTok = t.ok ? await login(t) : null;
  a = await rpc('my_access', tTok);
  record('A teacher account: learning, role teacher, no private tools', a.ok && a.data.learning && a.data.role === 'teacher' && !a.data.individual, JSON.stringify(a.data));
  const tc = await rpc('teacher_curriculum_access', tTok);
  record('The teacher can read the lesson-plan library', !tc.ok || tc.data.teacher === true, tc.ok ? JSON.stringify(tc.data) : 'teacher-curriculum.sql not run');
  record('…but answer keys stay closed until Mathlete verifies them', tc.ok && tc.data.answer_keys === false, tc.ok ? JSON.stringify(tc.data) : '');
  const selfVerify = await call('PATCH', `/rest/v1/profiles?user_id=eq.${t.id}`, { token: tTok, body: { teacher_verified_at: new Date().toISOString() }, headers: { Prefer: 'return=representation' } });
  record('A teacher can’t verify themselves', !selfVerify.ok || (Array.isArray(selfVerify.data) && selfVerify.data.length === 0), `HTTP ${selfVerify.status}`);
  await admin('PATCH', `/rest/v1/profiles?user_id=eq.${t.id}`, { body: { teacher_verified_at: new Date().toISOString() }, headers: { Prefer: 'return=minimal' } });
  const tc2 = await rpc('teacher_curriculum_access', tTok);
  record('Once verified (admin.mjs verify), answer keys open', tc2.ok && tc2.data.answer_keys === true, tc2.ok ? JSON.stringify(tc2.data) : tc2.text);

  // 6. Name, data download, delete.
  const nm = await rpc('update_my_profile', sTok, { p_display_name: 'Tess' });
  record('update_my_profile saves the name', nm.ok && nm.data.name === 'Tess', nm.text);
  const ex = await rpc('my_data_export', sTok);
  record('my_data_export includes the saved answer', ex.ok && Array.isArray(ex.data.question_attempts) && ex.data.question_attempts.length === 1, ex.ok ? '' : ex.text);
  const wrong = await rpc('delete_my_account', sTok, { p_confirm_email: 'nope@example.com' });
  record('delete_my_account refuses the wrong email', !wrong.ok);
  const del = await rpc('delete_my_account', sTok, { p_confirm_email: s.email });
  record('delete_my_account deletes the account', del.ok && del.data.deleted === true, del.ok ? '' : del.text);
  const gone = await admin('GET', `/auth/v1/admin/users/${s.id}`);
  const left = await admin('GET', `/rest/v1/question_attempts?student_id=eq.${s.id}&select=id`);
  const leftLab = await admin('GET', `/rest/v1/lab_state?student_id=eq.${s.id}&select=lab_id`);
  record('…and its answers and lab work are gone too', gone.status === 404 && Array.isArray(left.data) && left.data.length === 0 && Array.isArray(leftLab.data) && leftLab.data.length === 0,
    `user HTTP ${gone.status}, ${Array.isArray(left.data) ? left.data.length : '?'} answers, ${Array.isArray(leftLab.data) ? leftLab.data.length : '?'} labs left`);
  if (gone.status === 404) created.splice(created.indexOf(s.id), 1);
}

try { await main(); }
catch (e) { failed++; console.error('ERROR', e.message); }
finally {
  for (const id of created) await admin('DELETE', `/auth/v1/admin/users/${id}`);
  console.log(`\nCleaned up ${created.length} test account(s). ${failed ? failed + ' FAILED' : 'All passed.'}`);
  process.exit(failed ? 1 : 0);
}

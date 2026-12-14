#!/usr/bin/env node
// Teachers and classes (product-specs/accounts.md §8, Phase C) against your
// real Supabase project (Node 18+). LIVE: run it only on purpose.
//   node scripts/test-classes.mjs
// Needs SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env;
// setup, progress, accounts, organizations, curriculum and classes.sql run;
// and the class-students Edge Function deployed.
//
// It walks the spec's "done when": a teacher signs up and makes a class with
// under-13 students, gets login cards, the students sign in with Class login
// and work, the teacher sees their progress, a 13+ student joins by code, and
// nobody sees another class's students. Teachers and the 13+ student are made
// with the admin API carrying the sign-up page's details (no email, no
// captcha); class logins are made by the real Edge Function. Wrong codes are
// kept to a few, so your network isn't rate-limited. Everything it makes is
// deleted at the end: accounts, classes and the teachers' own organizations.
// If Captcha is on in Supabase, password sign-in needs a captcha token, so run
// this before switching it on (or temporarily switch it off).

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
const fn = (token, body) => call('POST', '/functions/v1/class-students', { token, body });

let failed = 0;
function record(name, pass, detail) {
  if (!pass) failed++;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
}

const tag = randomBytes(4).toString('hex');
const pw = () => randomBytes(12).toString('base64url') + 'aA1!';
const year = new Date().getUTCFullYear();
const created = [], orgs = [];
let terms = null;

async function make(email, meta) {
  const password = pw();
  const r = await admin('POST', '/auth/v1/admin/users', { body: { email, password, email_confirm: true, user_metadata: meta } });
  if (r.ok) created.push(r.data.id);
  return { ...r, email, password, id: r.data && r.data.id };
}
async function login(email, password) {
  const r = await call('POST', '/auth/v1/token?grant_type=password', { body: { email, password } });
  return r.ok ? r.data.access_token : null;
}
const teacherMeta = n => ({ account_type: 'teacher', first_name: n, adult_teacher: 'true', terms_version: terms });
const attempt = (tok, q, right, ans) => rpc('record_attempt', tok, { p_attempt_id: randomUUID(), p_game_id: 'frame-by-frame', p_question_id: q, p_snapshot: { prompt: 'classes test' }, p_is_correct: right, p_student_answer: ans, p_correct_answer: '7.5 m/s' });

async function main() {
  const tr = await rpc('current_terms_version');
  terms = tr.ok ? tr.data : null;
  const probe = await rpc('my_teaching');
  record('classes.sql is installed (my_teaching exists)', probe.status !== 404 && !/PGRST202/.test(probe.text), probe.status === 404 ? 'run supabase/classes.sql' : '');
  if (!terms || probe.status === 404) return;

  // 1. A teacher signs up and gets their own classes space.
  const tA = await make(`classes-test-teacher-a-${tag}@example.com`, teacherMeta('Test Avery'));
  const tB = await make(`classes-test-teacher-b-${tag}@example.com`, teacherMeta('Test Brook'));
  const aTok = await login(tA.email, tA.password), bTok = await login(tB.email, tB.password);
  record('Two teacher accounts sign in', !!aTok && !!bTok);
  const oA = await rpc('ensure_teacher_org', aTok), oB = await rpc('ensure_teacher_org', bTok);
  if (oA.ok) orgs.push(oA.data); if (oB.ok) orgs.push(oB.data);
  record('Each gets their own organization', oA.ok && oB.ok && oA.data !== oB.data, oA.ok ? '' : oA.text);
  const again = await rpc('ensure_teacher_org', aTok);
  record('…the same one on the next visit', again.ok && again.data === oA.data);
  const acc = await rpc('my_access', aTok);
  record('…which opens no members\' tools (no licence)', acc.ok && acc.data.tools === false, JSON.stringify(acc.data));
  const sw = await rpc('my_organizations', aTok);
  record('…and stays out of the "working in" switcher', sw.ok && sw.data.length === 0);

  // 2. A class with under-13 students.
  const noConsent = await rpc('create_class', aTok, { p_org: oA.data, p_name: 'Live test Grade 6', p_course: 'alg1', p_under_13: true, p_consent: false });
  record('Under 13 without the consent statement is refused', !noConsent.ok && /school has agreed/.test(noConsent.text));
  const kids = await rpc('create_class', aTok, { p_org: oA.data, p_name: 'Live test Grade 6', p_course: null, p_under_13: true, p_consent: true });
  record('Teacher A makes an under-13 class with a code', kids.ok && /^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{8}$/.test(kids.data.code), kids.text);
  const older = await rpc('create_class', aTok, { p_org: oA.data, p_name: 'Live test Algebra', p_course: 'alg1' });
  const bClass = await rpc('create_class', bTok, { p_org: oB.data, p_name: 'Live test Physics', p_course: 'phys1' });
  record('Teacher A makes a 13+ class; teacher B makes their own', older.ok && bClass.ok);
  const sneaky = await rpc('create_class', bTok, { p_org: oA.data, p_name: 'Sneaky' });
  record('Teacher B can\'t make a class in teacher A\'s space', !sneaky.ok);

  // 3. Login cards through the Edge Function.
  const mk = await fn(aTok, { action: 'create', class_id: kids.data.id, names: ['Maya Rodriguez', 'Maya Ross', 'Leo T'] });
  const cards = mk.ok ? mk.data.cards : [];
  cards.forEach(c => created.push(c.user_id));
  record('class-students makes three login cards', mk.ok && cards.length === 3, mk.ok ? '' : `HTTP ${mk.status} ${mk.text.slice(0, 200)}${mk.status === 404 ? ' (deploy the function)' : ''}`);
  if (cards.length !== 3) return;
  record('…first name + last initial, unique usernames, word passwords',
    cards.map(c => c.name).join() === 'Maya R.,Maya R.,Leo T.' && cards.map(c => c.username).join() === 'maya.r,maya.r2,leo.t' && cards.every(c => /^[a-z]+-[a-z]+-\d\d$/.test(c.password)),
    cards.map(c => `${c.name}/${c.username}`).join(', '));
  record('…and the response never shows the hidden address', !mk.text.includes('@students.'));
  const notU13 = await fn(aTok, { action: 'create', class_id: older.data.id, names: ['X Y'] });
  record('No class logins in a class that isn\'t marked under 13', !notU13.ok);
  const bCards = await fn(bTok, { action: 'create', class_id: kids.data.id, names: ['X Y'] });
  record('Teacher B can\'t add students to teacher A\'s class', !bCards.ok && bCards.status === 403, `HTTP ${bCards.status}`);
  const m1 = cards[0];
  const mu = await admin('GET', `/auth/v1/admin/users/${m1.user_id}`);
  const mp = await admin('GET', `/rest/v1/profiles?user_id=eq.${m1.user_id}&select=role,account_source,birth_year,display_name`);
  record('A class login: placeholder address, confirmed, profile managed with no birth year',
    mu.ok && /^[0-9a-f]{32}@students\.mathletemtb\.invalid$/.test(mu.data.email) && !!mu.data.email_confirmed_at
    && mp.ok && mp.data[0].account_source === 'managed' && mp.data[0].role === 'student' && mp.data[0].birth_year === null, mp.text);

  // 4. Class login, then work.
  const look = await rpc('class_login_email', null, { p_code: kids.data.code.toLowerCase(), p_username: 'Maya.R' });
  record('Class login finds the account (code and username in any case)', look.ok && look.data.ok && look.data.email === mu.data.email);
  const miss = await rpc('class_login_email', null, { p_code: kids.data.code, p_username: 'nobody-' + tag });
  const miss2 = await rpc('class_login_email', null, { p_code: kids.data.code, p_username: 'nobody-' + tag });
  record('A wrong username gets a made-up address, the same each time', miss.ok && miss.data.email !== look.data.email && miss.data.email === miss2.data.email && /^[0-9a-f]{32}@/.test(miss.data.email));
  const mTok = await login(look.data.email, m1.password);
  record('The student signs in with the card\'s password', !!mTok);
  if (!mTok) return;
  const ma = await rpc('my_access', mTok);
  record('…and may learn (learner, not tools)', ma.ok && ma.data.learning && !ma.data.tools && ma.data.source === 'managed', JSON.stringify(ma.data));
  const w1 = await attempt(mTok, 'frame-by-frame:m-gate', false, '8 m/s');
  const st = { version: 1, updatedAt: new Date().toISOString(), completedAt: null, questions: {}, written: {}, visited: {}, data: {} };
  const ls = await rpc('save_lab_state', mTok, { p_lab: 'frame-by-frame', p_state: st, p_updated_at: st.updatedAt });
  record('…saves answers and lab work', w1.ok && ls.ok, w1.ok ? ls.text : w1.text);
  const pwChange = await call('PUT', '/auth/v1/user', { token: mTok, body: { password: 'my-own-pass-1234' } });
  record('A class login can\'t change its own password', !pwChange.ok && !!(await login(look.data.email, m1.password)), `HTTP ${pwChange.status}`);
  const emChange = await call('PUT', '/auth/v1/user', { token: mTok, body: { email: `classes-test-kid-${tag}@example.com` } });
  const muAfter = await admin('GET', `/auth/v1/admin/users/${m1.user_id}`);
  record('…or its email', !emChange.ok && muAfter.data.email === mu.data.email && !muAfter.data.new_email, `HTTP ${emChange.status}`);
  const nm = await rpc('update_my_profile', mTok, { p_display_name: 'Queen' });
  const join = await rpc('join_class', mTok, { p_code: bClass.data.code });
  const del = await rpc('delete_my_account', mTok, { p_confirm_email: look.data.email });
  record('…or rename itself, join another class, or delete itself', !nm.ok && !join.ok && !del.ok);

  // 5. A 13+ student joins with the code.
  const s = await make(`classes-test-student-${tag}@example.com`, { account_type: 'student', first_name: 'Test', birth_year: String(year - 15), birth_month: '1', terms_version: terms });
  const sTok = await login(s.email, s.password);
  const wrong = await rpc('join_class', sTok, { p_code: 'ZZZZZZZZ' });
  record('A wrong code says so', wrong.ok && wrong.data.ok === false, wrong.text);
  const j = await rpc('join_class', sTok, { p_code: older.data.code.slice(0, 4).toLowerCase() + '-' + older.data.code.slice(4) });
  record('A 13+ student joins with the code', j.ok && j.data.ok && j.data.class.id === older.data.id, j.text);
  const mine = await rpc('my_classes', sTok);
  record('…and sees the class and teacher\'s name', mine.ok && mine.data.classes.length === 1 && mine.data.classes[0].teachers[0] === 'Test Avery', mine.text);
  await attempt(sTok, 'frame-by-frame:m-gate', false, '8 m/s');
  await attempt(sTok, 'frame-by-frame:m-frames', true, '0.4 s');
  const cert = { ...st, completedAt: new Date().toISOString(), data: { certified: { at: new Date().toISOString() } } };
  await rpc('save_lab_state', sTok, { p_lab: 'frame-by-frame', p_state: cert, p_updated_at: cert.updatedAt });

  // 6. The teacher sees each student's progress.
  const dk = await rpc('class_detail', aTok, { p_class: kids.data.id });
  const rm = dk.ok && dk.data.roster.find(r => r.user_id === m1.user_id);
  record('Class view: roster of three with usernames; the class login\'s work shows', dk.ok && dk.data.roster.length === 3 && rm && rm.username === 'maya.r' && rm.first_tries === 1 && rm.labs.length === 1 && rm.last_active, dk.ok ? JSON.stringify(rm) : dk.text);
  const dO = await rpc('class_detail', aTok, { p_class: older.data.id });
  const rs = dO.ok && dO.data.roster.find(r => r.user_id === s.id);
  record('…the 13+ student: 2 first tries, 1 right, a certified lab', rs && rs.first_tries === 2 && rs.first_right === 1 && rs.labs[0].certified === true && rs.labs[0].finished === true, JSON.stringify(rs));
  record('…the class\'s Algebra 1 skills only (physics answers left out)', dO.ok && Array.isArray(dO.data.skills) && dO.data.skills.every(k => k.course === 'alg1'));
  const sd = await rpc('student_dashboard', aTok, { p_student: s.id });
  record('Teacher A opens the student\'s own dashboard', sd.ok && sd.data.week.questions === 2, sd.ok ? '' : sd.text);
  const mt = await rpc('my_teaching', aTok);
  const kc = mt.ok && mt.data.classes.find(c => c.id === kids.data.id);
  record('Class list: student count and active this week', kc && kc.students === 3 && kc.active_week === 1, JSON.stringify(kc));

  // 7. Nobody sees another class's students.
  const bDetail = await rpc('class_detail', bTok, { p_class: older.data.id });
  const bDash = await rpc('student_dashboard', bTok, { p_student: s.id });
  const bRows = await call('GET', `/rest/v1/question_attempts?student_id=eq.${s.id}&select=id`, { token: bTok });
  const bList = await rpc('my_teaching', bTok);
  record('Teacher B sees none of teacher A\'s class: detail, dashboard, answers, list',
    !bDetail.ok && !bDash.ok && bRows.ok && bRows.data.length === 0 && bList.ok && bList.data.classes.every(c => c.id === bClass.data.id), `detail ${bDetail.status}, dashboard ${bDash.status}, ${bRows.ok ? bRows.data.length : '?'} answers`);
  const sDetail = await rpc('class_detail', sTok, { p_class: older.data.id });
  const sOther = await rpc('student_dashboard', sTok, { p_student: m1.user_id });
  const sRows = await call('GET', `/rest/v1/question_attempts?student_id=eq.${m1.user_id}&select=id`, { token: sTok });
  record('A student sees no class detail and no other student', !sDetail.ok && !sOther.ok && sRows.ok && sRows.data.length === 0);
  const direct = await call('GET', '/rest/v1/classes?select=id', { token: aTok });
  const directM = await call('GET', '/rest/v1/class_members?select=user_id', { token: sTok });
  record('Nobody reads the class tables directly', !direct.ok && !directM.ok, `HTTP ${direct.status} / ${directM.status}`);
  const anonJoin = await rpc('join_class', null, { p_code: older.data.code });
  record('Signed-out visitors can\'t join', !anonJoin.ok);

  // 8. Reset, rename, delete, codes.
  const rs1 = await fn(aTok, { action: 'reset', class_id: kids.data.id, user_id: m1.user_id });
  const newPw = rs1.ok && rs1.data.cards[0].password;
  record('A new password works and the old one doesn\'t', rs1.ok && !!(await login(look.data.email, newPw)) && !(await login(look.data.email, m1.password)), rs1.ok ? '' : rs1.text);
  const bReset = await fn(bTok, { action: 'reset', class_id: kids.data.id, user_id: m1.user_id });
  record('Teacher B can\'t reset it', !bReset.ok);
  const rn = await rpc('rename_managed_student', aTok, { p_class: kids.data.id, p_user: m1.user_id, p_name: 'Mia Rodriguez' });
  record('Rename: first name + last initial', rn.ok && rn.data.name === 'Mia R.');
  const dl = await rpc('delete_managed_student', aTok, { p_class: kids.data.id, p_user: cards[2].user_id });
  const dGone = await admin('GET', `/auth/v1/admin/users/${cards[2].user_id}`);
  record('Delete removes a class login', dl.ok && dGone.status === 404);
  if (dGone.status === 404) created.splice(created.indexOf(cards[2].user_id), 1);
  const nc = await rpc('set_class_code', aTok, { p_class: kids.data.id, p_replace: true });
  const oldLook = await rpc('class_login_email', null, { p_code: kids.data.code, p_username: 'maya.r' });
  const newLook = await rpc('class_login_email', null, { p_code: nc.data.code, p_username: 'maya.r' });
  record('A new code: Class login uses it, the old one no longer finds the account', nc.ok && oldLook.data.email !== look.data.email && newLook.data.email === look.data.email);
  await rpc('set_class_code', aTok, { p_class: older.data.id, p_enabled: false });
  const s2 = await make(`classes-test-student2-${tag}@example.com`, { account_type: 'student', first_name: 'Test', birth_year: String(year - 16), birth_month: '1', terms_version: terms });
  const s2Tok = await login(s2.email, s2.password);
  const offJoin = await rpc('join_class', s2Tok, { p_code: older.data.code });
  record('With joining switched off, the code doesn\'t work', offJoin.ok && offJoin.data.ok === false);
  const rm2 = await rpc('remove_class_student', aTok, { p_class: older.data.id, p_user: s.id });
  const after = await rpc('student_dashboard', aTok, { p_student: s.id });
  record('Removing a code-joined student: the teacher no longer sees them, their account stays', rm2.ok && !after.ok && (await admin('GET', `/auth/v1/admin/users/${s.id}`)).ok);

  // 9. Audit, purge, deleting the teacher.
  const au = await admin('GET', `/rest/v1/audit_events?organization_id=eq.${oA.data}&select=action`);
  const acts = au.ok ? au.data.map(a => a.action) : [];
  record('Audit log has the class, code, membership and class-login events',
    ['organization.created', 'class.created', 'managed_account.created', 'class_member.joined', 'managed_account.password_reset', 'managed_account.renamed', 'managed_account.deleted', 'class.code_replaced', 'class_member.removed'].every(a => acts.includes(a)), acts.join(', '));
  const pg = await rpc('purge_managed_accounts', null, { p_dry_run: true });
  const pgS = await call('POST', '/rest/v1/rpc/purge_managed_accounts', { key: SERVICE, body: { p_dry_run: true } });
  record('Purge: refused to visitors; the service can list (dry run)', !pg.ok && pgS.ok && typeof pgS.data.count === 'number' && pgS.data.deleted === false, pgS.text);
  const delT = await rpc('delete_my_account', aTok, { p_confirm_email: tA.email });
  const orgA = await admin('GET', `/rest/v1/organizations?id=eq.${oA.data}&select=status`);
  const kidsNow = await admin('GET', `/rest/v1/classes?id=eq.${kids.data.id}&select=archived_at`);
  const mStill = await admin('GET', `/auth/v1/admin/users/${m1.user_id}`);
  record('Deleting teacher A archives their space and classes; students keep their accounts',
    delT.ok && orgA.data[0].status === 'archived' && !!kidsNow.data[0].archived_at && mStill.ok, delT.ok ? '' : delT.text);
  if (delT.ok) created.splice(created.indexOf(tA.id), 1);
  const archivedLook = await rpc('class_login_email', null, { p_code: nc.data.code, p_username: 'maya.r' });
  record('…and an archived class\'s logins stop finding the account', archivedLook.ok && archivedLook.data.email !== look.data.email);
}

try { await main(); }
catch (e) { failed++; console.error('ERROR', e.message); }
finally {
  // Accounts first (memberships go with them), then the classes, tries and organizations.
  for (const id of created) await admin('DELETE', `/auth/v1/admin/users/${id}`);
  for (const org of orgs) {
    await admin('DELETE', `/rest/v1/classes?organization_id=eq.${org}`, { headers: { Prefer: 'return=minimal' } });
    await admin('DELETE', `/rest/v1/organizations?id=eq.${org}`, { headers: { Prefer: 'return=minimal' } });
  }
  if (created.length) await admin('DELETE', `/rest/v1/class_code_tries?user_id=in.(${created.join(',')})`, { headers: { Prefer: 'return=minimal' } });
  console.log(`\nCleaned up ${created.length} test account(s) and ${orgs.length} test organization(s). ${failed ? failed + ' FAILED' : 'All passed.'}`);
  process.exit(failed ? 1 : 0);
}

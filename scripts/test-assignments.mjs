#!/usr/bin/env node
// Assignments (product-specs/assignments.md) against your real Supabase
// project (Node 18+). LIVE: run it only on purpose.
//   node scripts/test-assignments.mjs
// Needs SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env,
// and setup → … → classes.sql → assignments.sql run (accounts.sql again for
// "Download my data").
//
// It walks the spec's "done when": a teacher sets a lab and a topic for a
// class, one with a due date; a student sees both and finishes the lab, and
// the teacher sees Done with the time; a student who hasn't started shows Not
// started, and late once the date passes; work done before the assignment
// counts and is labelled; nobody outside the class sees any of it. Accounts
// are made with the admin API (no email, no captcha). Everything it makes is
// deleted at the end: accounts, classes, assignments and organizations.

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
const studentMeta = n => ({ account_type: 'student', first_name: n, birth_year: String(year - 15), birth_month: '1', terms_version: terms });
const LAB = 'frame-by-frame';
const attempt = (tok, q, right) => rpc('record_attempt', tok, { p_attempt_id: randomUUID(), p_game_id: q.split(':')[0], p_question_id: q, p_snapshot: { prompt: 'assignments test' }, p_is_correct: right, p_student_answer: 'a', p_correct_answer: 'b' });
const saveLab = (tok, completedAt) => rpc('save_lab_state', tok, { p_lab: LAB, p_state: { version: 1, completedAt, data: {} }, p_updated_at: new Date().toISOString() });
const inDays = d => new Date(Date.now() + d * 86400000).toISOString();

async function main() {
  const tr = await rpc('current_terms_version');
  terms = tr.ok ? tr.data : null;
  const probe = await rpc('my_assignments');
  record('assignments.sql is installed (my_assignments exists)', probe.status !== 404 && !/PGRST202/.test(probe.text), probe.status === 404 ? 'run supabase/assignments.sql' : '');
  if (!terms || probe.status === 404) return;

  // A topic whose skills all have a question in the lab (from curriculum.sql).
  const qs = await admin('GET', `/rest/v1/curriculum_question_skills?question_id=like.${LAB}:*&select=question_id,skill_id`);
  const sk = await admin('GET', `/rest/v1/curriculum_skills?id=in.(${[...new Set((qs.data || []).map(r => r.skill_id))].join(',')})&active=eq.true&select=id,topic_id`);
  const topic = sk.ok && sk.data.length ? sk.data[0].topic_id : null;
  const allSkills = topic ? await admin('GET', `/rest/v1/curriculum_skills?topic_id=eq.${topic}&active=eq.true&select=id`) : { data: [] };
  const perSkill = (allSkills.data || []).map(s => (qs.data.find(r => r.skill_id === s.id) || {}).question_id);
  record(`A topic to assign (${topic}), each skill answerable in ${LAB}`, !!topic && perSkill.length > 0 && perSkill.every(Boolean), perSkill.join(', '));
  if (!topic || !perSkill.every(Boolean)) return;

  // People: two teachers, two students in A's class, one in B's.
  const tA = await make(`assign-test-teacher-a-${tag}@example.com`, teacherMeta('Test Avery'));
  const tB = await make(`assign-test-teacher-b-${tag}@example.com`, teacherMeta('Test Brook'));
  const s1 = await make(`assign-test-s1-${tag}@example.com`, studentMeta('Sam'));
  const s2 = await make(`assign-test-s2-${tag}@example.com`, studentMeta('Tess'));
  const s3 = await make(`assign-test-s3-${tag}@example.com`, studentMeta('Kai'));
  const [aTok, bTok, t1, t2, t3] = await Promise.all([tA, tB, s1, s2, s3].map(u => login(u.email, u.password)));
  record('Five test accounts sign in', [aTok, bTok, t1, t2, t3].every(Boolean));
  const oA = await rpc('ensure_teacher_org', aTok), oB = await rpc('ensure_teacher_org', bTok);
  if (oA.ok) orgs.push(oA.data); if (oB.ok) orgs.push(oB.data);
  const cA = await rpc('create_class', aTok, { p_org: oA.data, p_name: 'Live test Physics', p_course: 'phys1' });
  const cB = await rpc('create_class', bTok, { p_org: oB.data, p_name: 'Live test other' });
  record('Each teacher has a class', cA.ok && cB.ok, !cA.ok ? cA.text : !cB.ok ? cB.text : '');
  if (!cA.ok || !cB.ok) return;
  for (const t of [t1, t2]) await rpc('join_class', t, { p_code: cA.data.code });
  await rpc('join_class', t3, { p_code: cB.data.code });

  // Sam finished the lab before it was set.
  await saveLab(t1, new Date(Date.now() - 3600000).toISOString());

  // 1. Setting work.
  const due = inDays(3);
  const lab = await rpc('create_assignment', aTok, { p_class: cA.data.id, p_kind: 'lab', p_target: LAB, p_title: 'Frame by Frame', p_note: 'Missions 1 to 3.', p_starts_at: null, p_due_at: due, p_aim_mastered: false, p_students: null });
  const top = await rpc('create_assignment', aTok, { p_class: cA.data.id, p_kind: 'topic', p_target: topic, p_title: 'Practise the topic', p_note: null, p_starts_at: null, p_due_at: null, p_aim_mastered: false, p_students: null });
  record('Teacher A sets a lab (due in 3 days) and a topic', lab.ok && top.ok, !lab.ok ? lab.text : !top.ok ? top.text : '');
  if (!lab.ok || !top.ok) return;
  const bad = await rpc('create_assignment', aTok, { p_class: cA.data.id, p_kind: 'lab', p_target: 'no-such-lab', p_title: 'X', p_note: null, p_starts_at: null, p_due_at: null, p_aim_mastered: false, p_students: null });
  record('An unknown lab is refused', !bad.ok && /Unknown lab/.test(bad.text));
  const sneaky = await rpc('create_assignment', bTok, { p_class: cA.data.id, p_kind: 'lab', p_target: LAB, p_title: 'X', p_note: null, p_starts_at: null, p_due_at: null, p_aim_mastered: false, p_students: null });
  const stud = await rpc('create_assignment', t1, { p_class: cA.data.id, p_kind: 'lab', p_target: LAB, p_title: 'X', p_note: null, p_starts_at: null, p_due_at: null, p_aim_mastered: false, p_students: null });
  record('Teacher B and a student can\'t set work for class A', !sneaky.ok && !stud.ok);

  // 2. Students see both.
  const m2 = await rpc('my_assignments', t2);
  record('Tess sees both, Not started, with the class and teacher name', m2.ok && m2.data.open.length === 2 && m2.data.open.every(a => a.status === 'not_started' && a.class.name === 'Live test Physics' && a.teachers.includes('Test Avery')), m2.text.slice(0, 300));
  const m1 = await rpc('my_assignments', t1);
  const sLab = m1.ok && m1.data.open.find(a => a.id === lab.data.id);
  record('Sam\'s lab shows Done, labelled as done before it was set', sLab && sLab.status === 'done' && sLab.before_set === true, JSON.stringify(sLab));
  const m3 = await rpc('my_assignments', t3);
  record('A student in another class sees none of it', m3.ok && m3.data.open.length === 0);

  // 3. Tess finishes the lab; the teacher sees Done with the time.
  await attempt(t2, perSkill[0], true);
  let d = await rpc('assignment_detail', aTok, { p_assignment: lab.data.id });
  let tess = d.ok && d.data.students.find(x => x.user_id === s2.id);
  record('After one answer Tess is Started', tess && tess.status === 'started', JSON.stringify(tess));
  const fin = new Date().toISOString();
  await saveLab(t2, fin);
  d = await rpc('assignment_detail', aTok, { p_assignment: lab.data.id });
  tess = d.ok && d.data.students.find(x => x.user_id === s2.id);
  record('Tess finishes the lab: the teacher sees Done, with the time', tess && tess.status === 'done' && Math.abs(new Date(tess.done_at) - new Date(fin)) < 2000 && !tess.before_set, JSON.stringify(tess));
  const otherT = await rpc('assignment_detail', bTok, { p_assignment: lab.data.id });
  const otherS = await rpc('class_assignments', t1, { p_class: cA.data.id });
  record('Teacher B and students can\'t open class A\'s assignment views', !otherT.ok && !otherS.ok);

  // 4. Topic: Practiced when every skill is tried.
  for (const q of perSkill) await attempt(t1, q, false);
  const st = (await rpc('my_assignments', t1)).data.open.find(a => a.id === top.data.id);
  record('Topic: Sam tries every skill = Done (Practiced)', st && st.status === 'done', JSON.stringify(st));

  // 5. Late: a past due date (teachers can't set one, so the service moves it).
  const late = await rpc('create_assignment', aTok, { p_class: cA.data.id, p_kind: 'lab', p_target: 'two-bodies', p_title: 'Two Bodies', p_note: null, p_starts_at: null, p_due_at: inDays(1), p_aim_mastered: false, p_students: [s2.id] });
  await admin('PATCH', `/rest/v1/assignments?id=eq.${late.data && late.data.id}`, { body: { starts_at: inDays(-3), due_at: inDays(-1) }, headers: { Prefer: 'return=minimal' } });
  const ca = await rpc('class_assignments', aTok, { p_class: cA.data.id });
  const la = ca.ok && ca.data.assignments.find(a => a.id === late.data.id);
  record('For Tess only; not started after the due date = late', la && la.counts.total === 1 && la.counts.not_started === 1 && la.counts.late === 1, JSON.stringify(la && la.counts));
  record('Sam doesn\'t see work set only for Tess', !(await rpc('my_assignments', t1)).data.open.some(a => a.id === late.data.id));
  record('Roster counts: Tess 1 of 3 done (the lab; one topic skill tried; Two Bodies not started)', ca.ok && ca.data.per_student[s2.id] && ca.data.per_student[s2.id].open === 3 && ca.data.per_student[s2.id].done === 1, JSON.stringify(ca.data && ca.data.per_student));

  // 6. Close, the export, delete, audit.
  await rpc('close_assignment', aTok, { p_assignment: top.data.id, p_closed: true });
  record('Closed work leaves the student\'s list', !(await rpc('my_assignments', t1)).data.open.some(a => a.id === top.data.id));
  const ex = await rpc('my_data_export', t1);
  record('"Download my data" includes assignments', ex.ok && ex.data.assignments && Array.isArray(ex.data.assignments.open), ex.ok ? (ex.data.assignments ? '' : 'run accounts.sql again') : ex.text);
  const del = await rpc('delete_assignment', aTok, { p_assignment: late.data.id });
  record('Delete', del.ok);
  const au = await admin('GET', `/rest/v1/audit_events?organization_id=eq.${oA.data}&select=action`);
  const acts = au.ok ? au.data.map(a => a.action) : [];
  record('Audit log: created, closed, deleted', ['assignment.created', 'assignment.closed', 'assignment.deleted'].every(a => acts.includes(a)), acts.join(', '));
  const anon = await rpc('my_assignments', null);
  record('Signed-out visitors get nothing', !anon.ok);
}

try { await main(); }
catch (e) { failed++; console.error('ERROR', e.message); }
finally {
  // Accounts first (memberships go with them), then the classes (their assignments go with them) and organizations.
  for (const id of created) await admin('DELETE', `/auth/v1/admin/users/${id}`);
  for (const org of orgs) {
    await admin('DELETE', `/rest/v1/classes?organization_id=eq.${org}`, { headers: { Prefer: 'return=minimal' } });
    await admin('DELETE', `/rest/v1/organizations?id=eq.${org}`, { headers: { Prefer: 'return=minimal' } });
  }
  console.log(`\nCleaned up ${created.length} test account(s) and ${orgs.length} test organization(s). ${failed ? failed + ' FAILED' : 'All passed.'}`);
  process.exit(failed ? 1 : 0);
}

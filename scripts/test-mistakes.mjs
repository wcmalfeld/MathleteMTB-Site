// Offline tests for mistake codes (product-specs/seasonPass.md, Phase 1;
// docs/MISTAKES.md): the names, the labs' records, and js/progress.js
// (run in a sandbox with a fake Supabase). No network, no database.
//
//   node scripts/test-mistakes.mjs
import { readFileSync } from 'fs';
import vm from 'vm';
import * as M from './build-mistakes.mjs';
import { createProgress } from '../learning-lab/lesson-kit/progress.js';
import { KIT_MISTAKES, NO_REASON } from '../learning-lab/lesson-kit/mistakes.js';

const root = new URL('..', import.meta.url).pathname;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => {
  cond ? pass++ : fail++;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 400) : ''}`);
};

// ---------- names ----------
const { problems, perLab } = await M.audit();
ok('Every code every named lab can send has a plain name', problems.length === 0, problems);
ok(`${perLab.length} labs save answers; all but the ${Object.keys(M.UNNAMED).length} listed in UNNAMED have names`,
  perLab.length >= 42 && perLab.filter(l => !M.UNNAMED[l.id]).every(l => l.names > 0), perLab.filter(l => !l.names).map(l => l.id));
ok('The kit names every reason its checkers can give', [...M.kitCodes()].every(c => NO_REASON.includes(c) || KIT_MISTAKES[c]));
ok('No code is both "no reason" and named', NO_REASON.every(c => !KIT_MISTAKES[c]));
const sql = readFileSync(root + M.OUT, 'utf8');
ok('supabase/mistakes.sql is what the builder writes now', sql === await M.render());
const rows = [...sql.matchAll(/^  \('([^']+)', '((?:[^']|'')+)', '((?:[^']|'')*)'\)/gm)];
ok('Every name in the file is 1 to 200 characters and every code has the saved shape',
  rows.length > 1500 && rows.every(r => r[3].length >= 1 && r[3].length <= 200 && M.CODE_RE.test(r[2])), rows.length);
ok('No lab and code appears twice', new Set(rows.map(r => r[1] + '|' + r[2])).size === rows.length);
ok('Names are plain text (no markup)', rows.every(r => !/[<>]/.test(r[3])));

// ---------- the labs pass the reason along ----------
const lesson = { id: 'test-lab', sections: [{ id: 's', graded: ['q1', 'q2'] }], questions: { q1: { prompt: 'p1' }, q2: { prompt: 'p2' } } };
const recs = [];
const P = createProgress({ lesson, storage: 'memory', onAttempt: r => recs.push(r) });
P.attempt('q1', null, '7', false, { code: 'swap-xy' });
P.attempt('q1', null, '8', true, { code: 'correct' });
ok('The kit\'s record of a wrong answer carries its code (r.code)', recs[0].code === 'swap-xy' && recs[0].correct === false, recs[0]);
ok('…and a right one carries "correct", which is never saved', recs[1].code === 'correct');
for (const lab of ['berm-lab', 'carve-lab', 'jump-trajectory-lab']) {
  const { createProgress: make } = await import(`../learning-lab/${lab}/logic/progress.js`);
  const got = [];
  const p = make({ storage: 'memory', onAttempt: r => got.push(r) });
  p.attempt('x1', null, '3', false, { code: 'unsquared' });
  p.attempt('x2', null, '3', false, { code: 'wrong' });
  ok(`${lab}'s own record carries the code as r.misconception`, got[0] && got[0].misconception === 'unsquared' && got[1].misconception === null, got);
}
for (const l of M.labs()) {
  const want = ['berm-lab', 'carve-lab', 'jump-trajectory-lab'].includes(l.id) ? 'r.misconception' : 'r.code';
  const src = readFileSync(root + l.main, 'utf8');
  if (!src.includes(`mistakeCode: ${want},`)) ok(`${l.dir}/main.js passes mistakeCode: ${want}`, false);
}
ok('Every lab\'s main.js passes its record\'s code as mistakeCode', true);

// ---------- js/progress.js ----------
function sandbox(rpcReply) {
  const store = {}, calls = [];
  const localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const sb = {
    auth: { getSession: () => Promise.resolve({ data: { session: { user: { id: 'u1' } } } }) },
    rpc: (name, params) => { calls.push({ name, params: JSON.parse(JSON.stringify(params)) }); return Promise.resolve(rpcReply(name, params, calls.length)); }
  };
  const el = () => ({ style: {}, appendChild() {}, setAttribute() {}, remove() {}, set onclick(f) {} });
  const window = {
    crypto: globalThis.crypto, localStorage,
    MathleteAuth: { configured: true, hasStoredSession: () => true, client: () => Promise.resolve(sb) },
    addEventListener() {}, console: { warn() {} }
  };
  const document = { currentScript: { src: 'https://example.test/js/progress.js?v=5' }, createElement: el, createTextNode: () => ({}),
    body: { appendChild() {} }, head: { appendChild() {} }, addEventListener() {}, visibilityState: 'visible' };
  const ctx = vm.createContext({ window, document, localStorage, setTimeout: () => 0, clearTimeout() {}, console: { warn() {}, log() {} }, Promise, JSON, Math, Date, Object, Array, String, Number, Uint8Array, isFinite });
  vm.runInContext(readFileSync(root + 'js/progress.js', 'utf8'), ctx);
  window.MathleteProgress.showRewards = false;
  return { MP: window.MathleteProgress, calls, store };
}
const answer = (MP, isCorrect, mistakeCode) => MP.recordQuestionAttempt({
  gameId: 'slope-lab', questionId: 'slope-lab:f1', questionSnapshot: { title: 'T', prompt: 'p', answer: 'a' },
  studentAnswer: '7', correctAnswer: '8', isCorrect, hintsUsed: 0, mistakeCode, gameSessionId: '00000000-0000-4000-8000-000000000001' });

{
  const { MP, calls } = sandbox(() => ({ data: {}, error: null, status: 200 }));
  let r = await answer(MP, false, 'swap-xy');
  ok('A wrong answer is sent with p_mistake_code', r.saved && calls[0].params.p_mistake_code === 'swap-xy', calls[0]);
  r = await answer(MP, true, 'swap-xy');
  ok('A right answer is sent without it', r.saved && !('p_mistake_code' in calls[1].params));
  for (const c of [...NO_REASON, 'Bad Code!', 'x'.repeat(61), '', undefined, null, 42]) await answer(MP, false, c);
  ok('Codes with no reason, malformed codes and none at all are left out', calls.slice(2).every(c => !('p_mistake_code' in c.params)), calls.slice(2).map(c => c.params.p_mistake_code));
  await answer(MP, false, 'energy-for-L'); await answer(MP, false, 'fence-no-1.5');
  ok('Codes with a capital or a decimal point (two labs use them) are kept', calls.at(-2).params.p_mistake_code === 'energy-for-L' && calls.at(-1).params.p_mistake_code === 'fence-no-1.5');
  ok('Everything else is sent exactly as before', JSON.stringify(Object.keys(calls[1].params).sort()) ===
    JSON.stringify(['p_attempt_id', 'p_client_time', 'p_context', 'p_correct_answer', 'p_game_id', 'p_hints_used', 'p_is_correct', 'p_question_id', 'p_question_key', 'p_session_id', 'p_snapshot', 'p_student_answer', 'p_time_ms']), Object.keys(calls[1].params));
}
{
  // A database that predates mistake codes: PostgREST answers 404 PGRST202.
  const { MP, calls, store } = sandbox((name, params) => 'p_mistake_code' in params
    ? { data: null, error: { code: 'PGRST202', message: 'Could not find the function' }, status: 404 } : { data: {}, error: null, status: 200 });
  const r = await answer(MP, false, 'swap-xy');
  ok('Older database: the answer is resent without the code and saved', r.saved && calls.length === 2 && !('p_mistake_code' in calls[1].params) &&
    calls[1].params.p_attempt_id === calls[0].params.p_attempt_id, calls);
  ok('…and nothing is left waiting', JSON.parse(store['mathlete-progress-queue'] || '[]').length === 0);
}
{
  // Any other refusal is handled as before (dropped, not resent).
  const { MP, calls } = sandbox(() => ({ data: null, error: { code: 'PT422', message: 'bad' }, status: 422 }));
  await answer(MP, false, 'swap-xy');
  ok('A different refusal isn\'t resent without the code (dropped as before)', calls.length === 1, calls.length);
}
{
  // An answer queued by the old page (no p_mistake_code) still goes through.
  const { MP, calls, store } = sandbox(() => ({ data: {}, error: null, status: 200 }));
  store['mathlete-progress-queue'] = JSON.stringify([{ id: 'a1', kind: 'attempt', at: Date.now(), uid: 'u1', params: { p_attempt_id: 'a1', p_game_id: 'slope-lab', p_question_id: 'slope-lab:f1', p_snapshot: {}, p_is_correct: false } }]);
  await MP.flush();
  ok('An answer queued before the update is sent unchanged', calls.length === 1 && calls[0].params.p_attempt_id === 'a1' && !('p_mistake_code' in calls[0].params), calls);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

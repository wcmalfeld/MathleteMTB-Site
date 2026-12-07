#!/usr/bin/env node
import { readFileSync } from 'node:fs';
// Tests for Uplift (learning-lab/uplift/): the PRD's section 29 calculations,
// the systems engine (classification from structure, substitution and
// elimination steps, verification), the misconception list (section 30),
// every question in every practice set and certification round, and the
// curriculum mapping.
//   node scripts/test-uplift.mjs   (add -v to list every check)

const base = new URL('../learning-lab/uplift/', import.meta.url);
const Y = await import(new URL('logic/systems.js', base));
const K = await import(new URL('logic/park.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const E = await import(new URL('../learning-lab/lesson-kit/expr.js', import.meta.url));
const EQ = await import(new URL('../learning-lab/lesson-kit/equation.js', import.meta.url));
const V = await import(new URL('../learning-lab/lesson-kit/validate.js', import.meta.url));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { loadClasses } = await import('../content/classes/model.mjs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const sol = (a, b) => { const r = Y.solve(typeof a === 'string' ? Y.std(a) : a, typeof b === 'string' ? Y.std(b) : b); return r.kind === 'one' ? [Number(r.x), Number(r.y)] : r.kind; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const both = (e1, e2, x, y) => Y.check(e1, e2, x, y).both;

// ---- 1. Graphing systems ----
ok('C = 8r + 12 and C = 4r + 36: one solution, (6, 60)', same(sol('y = 8x + 12', 'y = 4x + 36'), [6, 60]) && same([Number(Q.QUESTIONS['sh-solve'].answer), Q.QUESTIONS['sh-cost'].answer], [6, 60]));
ok('y = 6x + 20 and y = 6x + 30: no solution', sol('y = 6x + 20', 'y = 6x + 30') === 'none');
ok('y = 8(x + 2) and y = 8x + 16: infinitely many', sol('y = 8(x + 2)', 'y = 8x + 16') === 'infinite');
ok('Classification uses structure, not a failed solve: scaled copies are infinite, scaled with a new constant are none', Y.solve(Y.E(2, 4, 10), Y.E(1, 2, 5)).kind === 'infinite' && Y.solve(Y.E(2, 4, 10), Y.E(1, 2, 6)).kind === 'none' && Y.solve(Y.E(0, 3, 6), Y.E(0, 1, 2)).kind === 'infinite');
ok('Vertical lines are handled: x = 4 and y = 2x → (4, 8); x = 4 and x = 5 → none', same(sol('x = 4', 'y = 2x'), [4, 8]) && sol('x = 4', 'x = 5') === 'none');
ok('Strategy challenge: 9r + 15 and 6r + 45 break even at (10, 105)', same(sol('y = 9x + 15', 'y = 6x + 45'), [10, 105]));

// ---- 2. Substitution ----
ok('x + y = 18, 60x + 90y = 1260 → (12, 6)', same(sol(K.FLEET.e1, K.FLEET.e2), [12, 6]));
ok('Verification: 12 + 6 = 18 and 60(12) + 90(6) = 1260', both(K.FLEET.e1, K.FLEET.e2, 12, 6) && 60 * 12 === 720 && 90 * 6 === 540);
ok('Second fleet: x + y = 20, 50x + 80y = 1240 → (12, 8)', same(sol(K.FLEET_2.e1, K.FLEET_2.e2), [12, 8]) && both(K.FLEET_2.e1, K.FLEET_2.e2, 12, 8));
ok('x + 2y = 16 and x = 4y − 2 → (10, 3)', same(sol('x + 2y = 16', 'x = 4y - 2'), [10, 3]));
const ss = Y.substitutionSteps(K.FLEET.e1, K.FLEET.e2, 'x', 1).steps.map(s => s.text);
ok('Substitution steps match the PRD: x = 18 − y, 60(18 − y) + 90y = 1260, 1080 − 60y + 90y = 1260, y = 6, x = 12', same(ss, ['x = 18 − y', '60(18 − y) + 90y = 1260', '1080 − 60y + 90y = 1260', '30y + 1080 = 1260', 'y = 6', 'x = 12']), ss);
ok('Substitution recognises infinitely many and no solution', /always true/.test(Y.substitutionSteps(Y.E(-8, 1, 16), Y.E(-8, 1, 16), 'y', 1).steps.pop().note) && /never true/.test(Y.substitutionSteps(Y.E(-6, 1, 20), Y.E(-6, 1, 30), 'y', 1).steps.pop().note));
ok('Fractional solutions stay exact: x − 2y = 1, 4x + 2y = 9 → (2, 1/2)', (r => String(r.x) === '2' && String(r.y) === '1/2')(Y.solve(Y.E(1, -2, 1), Y.E(4, 2, 9))));

// ---- 3. Elimination ----
ok('2x + 3y = 310, 4x + 3y = 470 → (80, 50), both invoices verify', same(sol(K.INVOICES.e1, K.INVOICES.e2), [80, 50]) && both(K.INVOICES.e1, K.INVOICES.e2, 80, 50));
const es = Y.eliminationSteps(K.INVOICES.e1, K.INVOICES.e2, 'y').steps.map(s => s.text);
ok('Matching 3y: subtract Invoice A from Invoice B to get 2x = 160', es[1] === '2x = 160' && /^\(4x \+ 3y = 470\) − \(2x \+ 3y = 310\)$/.test(es[0]), es);
ok('3x + 2y = 260, 2x + 3y = 240 → (60, 40), both verify', same(sol(K.ORDERS.e1, K.ORDERS.e2), [60, 40]) && both(K.ORDERS.e1, K.ORDERS.e2, 60, 40));
const em = Y.eliminationSteps(K.ORDERS.e1, K.ORDERS.e2, 'y');
ok('Scaling: × 3 and × −2 give 9x + 6y = 780 and −4x − 6y = −480, then 5x = 300', same(em.multipliers, [3, -2]) && em.steps[0].text.endsWith('9x + 6y = 780') && em.steps[1].text.endsWith('−4x − 6y = −480') && em.steps[2].text === '5x = 300', em.steps.map(s => s.text));
ok('Elimination recognises no solution (0 = 10)', /never true/.test(Y.eliminationSteps(Y.E(6, -1, -20), Y.E(6, -1, -30), 'x').steps.pop().note));

// ---- 4. Applications ----
const M = Y.mixture(K.MIX), B = Y.blend(5, 5, 90, 50);
ok('Mixture: x + y = 10, 0.90x + 0.50y = 7 → (5, 5)', same([Number(M.x), Number(M.y)], [5, 5]) && Y.eqText(M.e2) === '0.9x + 0.5y = 7');
ok('Mixture check: 10 yd³ total, 7 yd³ clay, 70% clay, 30% sand', Number(B.total) === 10 && Number(B.clay) === 7 && Number(B.pct) === 70 && Number(B.sand) / Number(B.total) === 0.3);
const R = Y.rateMeet(K.CREWS.a, K.CREWS.b);
ok('Rate: D = 300 + 120t and D = 160t → t = 7.5 days, D = 1200 ft', Number(R.t) === 7.5 && Number(R.D) === 1200);
ok('Equal rates never meet; equal rates and starts always level', Y.rateMeet({ start: 100, rate: 50 }, { start: 0, rate: 50 }).kind === 'none' && Y.rateMeet({ start: 0, rate: 50 }, { start: 0, rate: 50 }).kind === 'infinite');
const BE = Y.breakEven(K.PLANS.a, K.PLANS.b);
ok('Break-even: 12 + 8r = 36 + 4r → r = 6, $60', Number(BE.r) === 6 && Number(BE.C) === 60);
ok('Break-even scenarios: higher fee/lower rate (10, $80), same rate (none), same model (infinite)', (r => Number(r.r) === 10 && Number(r.C) === 80)(Y.breakEven({ fee: 50, rate: 3 }, { fee: 20, rate: 6 })) && Y.breakEven({ fee: 25, rate: 5 }, { fee: 40, rate: 5 }).kind === 'none' && sol('y = 5(x + 4)', 'y = 20 + 5x') === 'infinite');

// ---- 5. Misconceptions (section 30) ----
const q = id => Q.QUESTIONS[id], fc = (x, field, raw) => V.checkNumber(x.fields.find(f => f.id === field), raw).code, nc = (id, raw) => V.checkNumber(q(id), raw).code, ec = (id, raw) => E.checkExpression(q(id), raw).code, lc = (id, raw) => EQ.checkLine(q(id), raw).code, has = (id, c) => q(id).options.some(o => !o.correct && o.code === c);
ok('Confusing the x- and y-coordinates of an intersection', nc('sh-solve', '60') === 'swap-xy' && fc(q('be-1'), 'x', '60') === 'swap-xy' && has('sh-interp', 'swap-xy'));
ok('Assuming every system has a solution', has('ty-none', 'always-solution') && has('sc-same', 'always-solution'));
ok('Confusing no solution with infinitely many', has('ty-none', 'none-vs-infinite') && has('ty-inf', 'none-vs-infinite') && has('be-same-model', 'none-vs-infinite'));
ok('Finding an intersection without interpreting it', has('sh-interp', 'no-interpret') && has('cr-mean', 'no-interpret'));
ok('Isolating a variable incorrectly (y − 18)', ec('fl-iso', 'y - 18') === 'isolate-error');
ok('Substituting without parentheses', has('fl-sub', 'no-parens'));
ok('Solving or checking only one equation', has('fl-only', 'one-equation') && has('op-d-check', 'one-equation') && fc(q('fl-check'), 'e2', '720') === 'one-equation');
ok('Failing to verify in both equations', has('fl-only', 'no-verify'));
ok('Adding before aligning coefficients', has('mm-add', 'unaligned-add') && has('mm-plan', 'unaligned-add'));
ok('Multiplying only one side when scaling', has('mm-plan', 'one-side-scale') && fc(q('mm-s1'), 'c', '260') === 'one-side-scale');
ok('Changing signs incorrectly during subtraction', has('ws-sub', 'sign-subtract') && has('ws-op', 'sign-subtract'));
ok('Mixing up mixture quantity and concentration', nc('mx-clay', '70') === 'quantity-concentration' && lc('mx-eq2', '0.9x + 0.5y = 70') === 'quantity-concentration');
ok('Mixing up rates, times and distances (mph vs hours)', nc('cr-t', '1200') === 'rate-time' && nc('cr-mph', '30') === 'rate-time' && nc('cr-mph', '3') === 'rate-time');
ok('Accepting a fractional number of bikes without checking the context', has('fl-frac', 'fractional-count'));
ok('Every misconception code a question uses is named', (() => { const codes = new Set(); const add = x => { for (const o of x.options || []) if (!o.correct) codes.add(o.code); for (const t of x.traps || []) codes.add(t.code); for (const f of x.fields || []) for (const t of f.traps || []) codes.add(t.code); }; Object.values(Q.QUESTIONS).forEach(add); for (let r = 1; r <= 4; r++) Object.values(Q.finalQuestions(r)).forEach(x => x && x.type && add(x)); codes.delete('wrong'); const miss = [...codes].filter(c => !Q.MISCONCEPTIONS[c]); return miss.length === 0 || (console.log(miss), false); })());

// ---- 6. Every question ----
function checkQ(id, x, where) {
  const bad = [];
  if (!x || !x.prompt || typeof x.prompt !== 'string' || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('fields/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.solution) bad.push('hints/solution');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); if ((x.traps || []).some(t => V.checkNumber(x, String(t.value)).correct)) bad.push('trap = answer'); }
  if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); if (x.fields.some(f => (f.traps || []).some(t => V.checkNumber(f, String(t.value)).correct))) bad.push('trap = answer'); }
  if (x.type === 'expression') { if (!E.checkExpression(x, x.answer).correct) bad.push('own answer'); if ((x.traps || []).some(t => E.checkExpression(x, t.expr).correct)) bad.push('trap = answer'); }
  if (x.type === 'line') { if (!EQ.checkLine(x, x.answer).correct) bad.push('own answer'); if ((x.traps || []).some(t => EQ.checkLine(x, t.eq).correct)) bad.push('trap = answer'); }
  if (x.type === 'choice' && x.options.filter(o => o.correct).length !== 1) bad.push('one right');
  if ((x.type === 'choice' || x.type === 'multi') && new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options');
  if (x.type === 'plot') { const G = x.grid; if (!x.targets.every(t => t.x >= G.x[0] && t.x <= G.x[1] && t.y >= G.y[0] && t.y <= G.y[1] && (!G.profile || ((t.x - G.x[0]) % (G.sx || 1) === 0 && (t.y - G.y[0]) % (G.sy || 1) === 0)))) bad.push('targets off-grid'); if (!G.profile) bad.push('plot grids use profile mode'); if (!(G.lines || []).every(l => l.pts.every(([a, b]) => a >= G.x[0] - 1e-9 && a <= G.x[1] + 1e-9 && b >= G.y[0] - 1e-9 && b <= G.y[1] + 1e-9))) bad.push('lines leave the grid'); }
  if (x.type === 'lineplot') { const G = x.grid, L = x.line; const onGrid = []; for (let a = G.x[0]; a <= G.x[1]; a += G.sx || 1) { const b = L.m * a + L.b; if (b >= G.y[0] && b <= G.y[1] && (b - G.y[0]) % (G.sy || 1) === 0) onGrid.push(a); } if (onGrid.length < 2) bad.push('fewer than two grid points on the line'); }
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  return bad.length ? `${where} ${id}: ${bad.join(', ')}` : null;
}
const problems = Object.entries(Q.QUESTIONS).map(([id, x]) => checkQ(id, x, 'stage')).filter(Boolean);
for (const [list, fn, ids, name] of [[Q.SHUTTLE_PRACTICE, Q.shuttlePractice, Q.SHUTTLE_PRACTICE_IDS, 'shuttle'], [Q.FLEET_PRACTICE, Q.fleetPractice, Q.FLEET_PRACTICE_IDS, 'fleet'], [Q.WORKSHOP_PRACTICE, Q.workshopPractice, Q.WORKSHOP_PRACTICE_IDS, 'workshop'], [Q.MOUNTAIN_PRACTICE, Q.mountainPractice, Q.MOUNTAIN_PRACTICE_IDS, 'mountain']])
  for (let n = 0; n < list.length; n++) { const S_ = fn(n); for (const id of ids) { const r = checkQ(id, S_[id], name + n); if (r) problems.push(r); } }
for (let r = 1; r <= Q.FINAL_SETS.length; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round' + r); if (x) problems.push(x); } }
ok('Every stage, practice and certification question is well-formed and accepts its own answer (traps never do)', problems.length === 0, problems.slice(0, 6));
ok('Practice fleets, orders and plans all have whole-number, nonnegative answers', [0, 1, 2, 3, 4, 5].every(n => { const f = Q.fleetPractice(n)['flx-sol'].fields, w = Q.workshopPractice(n)['wsx-sol'].fields, s = Q.shuttlePractice(n)['shx-meet'].fields; return [...f, ...w, ...s].every(x => Number.isInteger(x.answer) && x.answer >= 0); }));
ok('Certification: 10 questions (graphing 3, substitution 2, elimination 2, applications 3), pass mark 8, four rounds', Q.FINAL_IDS.length === 10 && Q.PASS_MARK === 8 && Q.FINAL_SETS.length === 4
  && same(['fa', 'fb', 'fc', 'fd'].map(p => Q.FINAL_IDS.filter(i => i.startsWith(p)).length), [3, 2, 2, 3]));
ok('Certification rounds use different values from the guided activities and from each other', new Set([1, 2, 3, 4].map(r => Q.finalQuestions(r)['fa-plot'].targets[0].name)).size === 4 && [1, 2, 3, 4].every(r => Q.finalQuestions(r)['fa-plot'].targets[0].name !== '(6, 60)'));
ok('Certification covers all three solution types and every application kind', (s => s.has('one') && s.has('none') && s.has('infinite'))(new Set(Q.FINAL_SETS.map(x => x.type[2]))) && same(Q.FINAL_SETS.map(x => x.app.kind).sort(), ['breakeven', 'fleet', 'mixture', 'rate']));
ok('Certification solution-type answers match the engine', Q.FINAL_SETS.every(x => Y.solve(Y.std(x.type[0]), Y.std(x.type[1])).kind === x.type[2]));
ok('Certification “verify” claims satisfy equation 1 only', [1, 2, 3, 4].every(r => { const X = Q.FINAL_SETS[r - 1], e1 = Y.E(...X.sub[0]), e2 = Y.E(...X.sub[1]), t = Q.finalQuestions(r)['fd-verify'].prompt.match(/\((−?[\d/]+), (−?[\d/]+)\)/); const x = t[1].replace('−', '-'), y = t[2].replace('−', '-'); return Y.satisfies(e1, x, y) && !Y.satisfies(e2, x, y); }));
ok('Certification substitution systems have exactly one easy variable', Q.FINAL_SETS.every(x => [x.sub[0][0], x.sub[0][1], x.sub[1][0], x.sub[1][1]].filter(c => Math.abs(c) === 1).length === 1));
ok('Workbench: simple and advanced content for every entry', Object.values(WORKBENCH).every(w => w.simple.concept && w.simple.formula && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length));
ok('Three destinations (imagery only) and four departments, each tied to a stage', K.DESTINATIONS.length === 3 && K.DEPARTMENTS.length === 4 && K.DEPARTMENTS.every(d => Q.MISSIONS.some(m => m.id === d.mission)));

// ---- 7. Curriculum ----
const act = ACTIVITIES.find(a => a.id === 'uplift'), model = loadClasses(), skillIds = new Set(model.skills.map(s => s.id)), KI = Q.questionKinds();
ok('Activity registered at /learning-lab/uplift/', act && act.route === 'learning-lab/uplift/' && act.tracking.gameId === 'uplift' && act.home === 'alg1.graphing-systems');
ok('Every question kind maps to real skills', Object.keys(KI).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => skillIds.has(s))));
ok('It covers all four topics and every skill of Systems of Equations', (m => m.length === 12 && m.every(s => act.skills.includes(s.id)))(model.skills.filter(s => ['graphing-systems', 'substitution', 'elimination', 'applications-of-systems'].includes(s.topic.slug) && s.topic.course.id === 'alg1')));
ok('Each topic opens its own stage', Object.keys(act.stages).length === 4 && Object.values(act.stages).every(s => Q.MISSIONS.some(m => m.id === s.route)));
ok('Graded ids are unique, and never clash with practice or certification ids', (() => { const seen = new Set(); const stage = Q.MISSIONS.every(m => m.graded.every(id => Q.QUESTIONS[id] && !seen.has(id) && seen.add(id))); const other = [...Q.SHUTTLE_PRACTICE_IDS, ...Q.FLEET_PRACTICE_IDS, ...Q.WORKSHOP_PRACTICE_IDS, ...Q.MOUNTAIN_PRACTICE_IDS, ...Q.FINAL_IDS]; return stage && other.every(id => !seen.has(id)) && new Set(other).size === other.length; })());

// Review 2026-12-06 fixes (lesson-specifications/reports/uplift-review.md)
{ const src = readFileSync(new URL('uplift.js', base), 'utf8');
  ok('F1: the certification counts first tries only (LAB.final.firstTry)', /passMark: PASS_MARK, firstTry: true/.test(src));
  const pos = id => [1, 2, 3, 4].map(r => Q.finalQuestions(r)[id].options.findIndex(o => o.correct));
  ok('F8: fa-interp and fd-verify move their right option between rounds', ['fa-interp', 'fd-verify'].every(id => new Set(pos(id)).size > 1), { interp: pos('fa-interp'), verify: pos('fd-verify') });
  ok('F6: the soil and crew notes make no unsourced attribution', !/Davis|IMBA/.test(K.SOIL_NOTE + K.CREW_NOTE)); }

// Spec addendum 1 (lesson-specifications/approved/algebra-1/uplift-addendum-1.md): objectives, worked
// examples, knowledge checks, times, and badges kept for returning students (option a).
{ const W = Q.WORKED, D = Q.KC_DATA, KC = Q.KNOWLEDGE_CHECKS, src = readFileSync(new URL('uplift.js', base), 'utf8');
  const STAGES = ['shuttle', 'fleet', 'workshop', 'mountain'];
  ok('A2: three objectives per stage, 12 in all', STAGES.every(m => Q.STAGE_OBJECTIVES[m].length === 3));
  ok('A2: each stage page opens with its objectives', STAGES.every(m => src.includes(`objectives('${m}'),`)));
  // A10, recomputed independently of the lab's own numbers
  ok('WE1: P $20 + $5 and Q $8 + $8 break even at 4 rides, $40', (20 - 8) / (8 - 5) === 4 && 20 + 5 * 4 === 40 && W.shuttle.data.r === 4 && W.shuttle.data.C === 40);
  ok('WE1: the table rows and the cheaper plan each side', /at 0 rides, \$20 and \$8\. At 2 rides, \$30 and \$24\. At 4 rides, \$40 and \$40\. At 6 rides, \$50 and \$56/.test(W.shuttle.steps[1]) && 8 + 8 * 3 < 20 + 5 * 3 && 20 + 5 * 5 < 8 + 8 * 5);
  ok('WE2: x + y = 14, 25x + 15y = 290 gives (8, 6), via 10x = 80', W.fleet.data.x === 8 && W.fleet.data.y === 6 && 25 * 8 + 15 * 6 === 290 && /10x = 80/.test(W.fleet.steps[3]) && /24x = 80/.test(W.fleet.meaning) && 80 % 24 !== 0);
  ok('WE3: ×2 gives 10x + 4y = 82; subtracting gives 7x = 35; (5, 8)', same(W.workshop.data.scaled, [10, 4, 82]) && same(W.workshop.data.diff, [7, 0, 35]) && W.workshop.data.x === 5 && W.workshop.data.y === 8 && 3 * 5 + 4 * 8 === 47 && 5 * 5 + 2 * 8 === 41);
  ok('WE4: 12 yd³ at 65% from 80% and 60% is 3 + 9; 2.4 + 5.4 = 7.8', W.mountain.data.x === 3 && W.mountain.data.y === 9 && Math.abs(0.8 * 3 + 0.6 * 9 - 0.65 * 12) < 1e-9 && /0\.20x \+ 7\.2 = 7\.8/.test(W.mountain.steps[3]));
  ok('Review N1: the Stage 3 example opens by bridging from the matching invoices; N2: Stage 1 uses the A6 wording', /^Your invoices already line up\. Here’s what to do when they don’t\./.test(W.workshop.intro) && /^Write each plan as an equation:/.test(W.shuttle.steps[0]) && /^Check in both equations:/.test(W.shuttle.steps[3]));
  ok('A6: each worked example sits first in its prediction’s reveal', STAGES.every(m => src.includes(`reveal: () => [worked(ctx, '${m}')`)));
  ok('kc-sh-1: y = x + 5 and y = −2x + 14 cross at (3, 8)', same(sol('y = x + 5', 'y = -2x + 14'), [3, 8]) && Number(D.KC_SH1_S.x) === 3 && Number(D.KC_SH1_S.y) === 8);
  ok('kc-sh-2: y = −3x + 5 and 6x + 2y = 10 are the same line', sol('y = -3x + 5', '6x + 2y = 10') === 'infinite' && D.KC_SH2_K === 'infinite');
  ok('kc-sh-3: $27 + $5 and $8 a session meet at (9, 72)', 27 / (8 - 5) === 9 && 8 * 9 === 72 && Number(D.KC_SH3_BE.r) === 9 && Number(D.KC_SH3_BE.C) === 72);
  ok('kc-fl-1: (5, 9)', same(sol('y = 2x - 1', '3x + 2y = 33'), [5, 9]));
  ok('kc-fl-2: (1, 6), and x has coefficient 1 in the second equation', same(sol('4x + 3y = 22', 'x - 2y = -11'), [1, 6]) && Number(D.KC_FL2[1].a) === 1);
  ok('kc-fl-3: (4, 3) satisfies the first equation only', 2 * 4 + 3 === 11 && 4 - 3 !== 2 && D.KC_FL3_C.first && !D.KC_FL3_C.second);
  ok('kc-ws-1: (5, 3); adding gives 8x = 40', same(sol('5x + 2y = 31', '3x - 2y = 9'), [5, 3]));
  ok('kc-ws-2: (2, 5); ×3 then add gives 17x = 34', same(sol('2x + 3y = 19', '5x - y = 5'), [2, 5]) && Number(D.KC_WS2_SUM.a) === 17 && Number(D.KC_WS2_SUM.b) === 0 && Number(D.KC_WS2_SUM.c) === 34);
  ok('kc-ws-3: (4, 13)', same(sol('y = 4x - 3', '2x + 5y = 73'), [4, 13]));
  ok('kc-mt-1: 24 day and 16 youth tickets', same(sol('x + y = 40', '18x + 12y = 624'), [24, 16]));
  ok('kc-mt-2: break-even (8, 62)', (30 - 6) / (7 - 4) === 8 && 30 + 4 * 8 === 62 && Number(D.KC_MT2_BE.r) === 8);
  ok('kc-mt-3: t = 7 days, 700 ft', 280 / (100 - 60) === 7 && Number(D.KC_MT3_R.t) === 7 && Number(D.KC_MT3_R.D) === 700);
  // A7: every new question is well formed, accepts its answer, rejects its traps with their codes
  const ids = STAGES.flatMap(m => KC[m]), codes = new Set(Object.keys(Q.MISCONCEPTIONS));
  ok('A7: 12 knowledge-check ids, three per stage, each in its stage’s graded list and not in the old one', ids.length === 12 && STAGES.every(m => KC[m].length === 3 && KC[m].every(id => Q.MISSIONS.find(x => x.id === m).graded.includes(id) && !Q.LEGACY_STAGES[m].graded.includes(id))));
  for (const id of ids) {
    const q = Q.QUESTIONS[id];
    ok(`${id}: three hints, a solution, a level and tracked ideas`, q.hints.length === 3 && !!q.solution && !!q.level && q.ideas.length > 0 && q.ideas.every(i => Q.IDEAS[i]));
    if (q.type === 'choice') {
      ok(`${id}: exactly one right option, accepted`, q.options.filter(o => o.correct).length === 1 && V.checkChoice(q.options, q.options.find(o => o.correct).id).correct);
      ok(`${id}: every wrong option names a known misconception`, q.options.filter(o => !o.correct).every(o => { const r = V.checkChoice(q.options, o.id); return !r.correct && codes.has(r.code); }));
    } else {
      const fs = q.type === 'number' ? [{ id: 'v', ...q }] : q.fields;
      ok(`${id}: accepts its answer`, V.checkFields(fs, Object.fromEntries(fs.map(f => [f.id, String(f.answer)]))).correct);
      ok(`${id}: every trap differs from its answer and returns its known code`, fs.every(f => f.traps.length && f.traps.every(t => t.value !== f.answer && (r => !r.correct && r.code === t.code && codes.has(t.code))(V.checkNumber(f, String(t.value))))));
    }
  }
  ok('kc-mt-2 and kc-mt-3 carry the rate-time traps of A7', same(Q.QUESTIONS['kc-mt-2'].fields[0].traps.map(t => t.value), [62, 24, 3]) && same(Q.QUESTIONS['kc-mt-3'].traps.map(t => t.value), [700, 40, 2.8]));
  // no repeats: no new solution pair is an answer pair elsewhere in the lab
  const old = new Set(), add = qs => { for (const [k, q] of Object.entries(qs)) if (q && q.type === 'fields' && q.fields.length === 2 && !ids.includes(k)) old.add(q.fields.map(f => f.answer).join()); };
  add(Q.QUESTIONS);
  for (const [list, fn] of [[Q.SHUTTLE_PRACTICE, Q.shuttlePractice], [Q.FLEET_PRACTICE, Q.fleetPractice], [Q.WORKSHOP_PRACTICE, Q.workshopPractice], [Q.MOUNTAIN_PRACTICE, Q.mountainPractice]]) for (let n = 0; n < list.length; n++) add(fn(n));
  for (let r = 1; r <= Q.FINAL_SETS.length; r++) add(Q.finalQuestions(r));
  const fresh_ = ['8,6', '5,8', '3,9', '3,8', '5,9', '1,6', '5,3', '2,5', '4,13', '24,16', '8,62'];
  ok('A10: no worked-example or knowledge-check pair repeats an answer pair elsewhere in the lab, and none repeats another', fresh_.every(p => !old.has(p)) && new Set(fresh_).size === fresh_.length, fresh_.filter(p => old.has(p)));
  // A9a: times; B4: kinds
  ok('A9a: stage times 50–55, 45–50, 50–55, 55–60; the opening says about 4 hours', same(Q.MISSIONS.map(m => m.minutes), ['50–55', '45–50', '50–55', '55–60']) && /about 4 hours, over several sessions/.test(src));
  ok('B4: 114 question kinds', Object.keys(Q.questionKinds()).length === 114);
  ok('B2: the tutor’s jump links include each knowledge check', STAGES.every(m => src.includes(`['up-${m}-kc', 'Knowledge check']`)));
  // option (a): badges kept for returning students
  const { createProgress } = await import(new URL('../learning-lab/lesson-kit/progress.js', import.meta.url));
  const U = await import(new URL('uplift.js', base)).catch(e => ({ error: e }));
  if (U.error) ok('uplift.js loads in Node for the badge test', false, U.error.message);
  else {
    const fresh = () => createProgress({ lesson: { id: 'uplift', sections: Q.MISSIONS.map(m => ({ id: m.id, graded: m.graded })), questions: Q.QUESTIONS }, storage: 'memory' });
    const prac = { shuttle: Q.SHUTTLE_PRACTICE_IDS, fleet: Q.FLEET_PRACTICE_IDS, workshop: Q.WORKSHOP_PRACTICE_IDS, mountain: Q.MOUNTAIN_PRACTICE_IDS };
    const back = fresh(); for (const [mid, Lg] of Object.entries(Q.LEGACY_STAGES)) { for (const id of Lg.graded) back.attempt(id, null, 'x', true, {}); if (mid !== 'mountain') for (const id of prac[mid]) back.attempt(id, 'v0', 'x', true, {}); }
    U.keepEarlierBadges(back);
    ok('Option (a): a returning student keeps stages finished under the old lists; a stage with its practice sheet undone isn’t kept', same(back.getData('kept-before-addendum-1'), ['shuttle', 'fleet', 'workshop']), back.getData('kept-before-addendum-1'));
    ok('Option (a): the record is written once', (() => { for (const id of prac.mountain) back.attempt(id, 'v0', 'x', true, {}); U.keepEarlierBadges(back); return back.getData('kept-before-addendum-1').length === 3; })());
    ok('Option (a): kept stages count as complete; LAB.migrate is set', same(U.LAB.missions.filter(m => m.kept(back)).map(m => m.id), ['shuttle', 'fleet', 'workshop']) && U.LAB.migrate === U.keepEarlierBadges);
    const nu = fresh(); U.keepEarlierBadges(nu);
    ok('A new student’s record is empty, so the knowledge checks are needed for the badges', same(nu.getData('kept-before-addendum-1'), []) && U.LAB.missions.every(m => !m.kept(nu)));
  } }

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

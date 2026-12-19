#!/usr/bin/env node
// Tests for Map the Line (learning-lab/slope-lab/): the PRD's section 30
// tables, the misconception list (section 31), every question in every
// practice set and challenge round, the original Slope Lab bank kept
// alongside, the saved-progress migration, the curriculum mapping, the review
// fixes and spec addendum 1 (knowledge checks, new practice, badges kept).
// (The original engine and bank are also tested by scripts/test-slope-lab.mjs.)
//   node scripts/test-map-the-line.mjs   (add -v to list every check)

const base = new URL('../learning-lab/slope-lab/', import.meta.url);
const L = await import(new URL('logic/linear.js', base));
const D = await import(new URL('logic/data.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { QUESTIONS: BANK } = await import(new URL('content/questions.js', base));
const E = await import(new URL('../learning-lab/lesson-kit/expr.js', import.meta.url));
const V = await import(new URL('../learning-lab/lesson-kit/validate.js', import.meta.url));
const { createProgress } = await import(new URL('../learning-lab/lesson-kit/progress.js', import.meta.url));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { loadClasses } = await import('../content/classes/model.mjs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const P = (x, y) => ({ x, y });

// ---- 1. Coordinate plane ----
ok('Quadrants: (3, 2) I, (−4, 3) II, (−3, −2) III, (4, −3) IV, (0, 0) origin', [[3, 2, 'I'], [-4, 3, 'II'], [-3, -2, 'III'], [4, -3, 'IV'], [0, 0, 'origin']].every(([x, y, q]) => L.quadrant(x, y) === q));
ok('Points on an axis are in no quadrant', L.quadrant(0, -3) === 'y-axis' && L.quadrant(4, 0) === 'x-axis');
ok('Different scales: 3 intervals of 20 m and 2 of 5 m → (60, 10)', (s => s.x === 60 && s.y === 10)(L.scaled(3, 2, 20, 5)));
ok('The map features match the PRD table', ['jumps', 'overlook', 'pump', 'workshop', 'trailhead'].map(id => D.featureById[id]).map(f => f.x + ',' + f.y).join(' ') === '3,2 -4,3 -3,-2 4,-3 0,0');

// ---- 2. Trail profile ----
ok('Profile points: (0,1200) (100,1205) (200,1210) (300,1215) (400,1215) (500,1210) (600,1205)', D.PROFILE.map(r => r.join(',')).join(' ') === '0,1200 100,1205 200,1210 300,1215 400,1215 500,1210 600,1205');
ok('Missing waypoint at 200 m is 1192 (steady +6 per 100 m)', D.MISSING.answer === 1192 && L.isLinear(D.MISSING.rows.map(r => (r[1] === null ? [r[0], D.MISSING.answer] : r))));

// ---- 3. Slope ----
const sl = (a, b) => L.slope(a, b);
ok('(0,1200) to (300,1215): +0.05, +5%', String(sl(P(0, 1200), P(300, 1215)).value) === '1/20' && Number(L.grade(sl(P(0, 1200), P(300, 1215)).value)) === 5);
ok('(300,1215) to (400,1215): 0', sl(P(300, 1215), P(400, 1215)).kind === 'zero');
ok('(400,1215) to (600,1205): −0.05, −5%', Number(sl(P(400, 1215), P(600, 1205)).value) === -0.05 && Number(L.grade(sl(P(400, 1215), P(600, 1205)).value)) === -5);
ok('(200,1210) to (200,1220): undefined, never Infinity', (s => s.kind === 'undefined' && s.value === null && L.grade(s.value) === null)(sl(P(200, 1210), P(200, 1220))));
ok('12 m over 240 m = 5%; over 120 m = 10%', Number(L.grade(sl(P(0, 0), P(240, 12)).value)) === 5 && Number(L.grade(sl(P(0, 0), P(120, 12)).value)) === 10);
ok('Slope uses coordinate values: the same points give the same slope whatever the grid scale', Number(sl(P(0, 2), P(4, 5)).value) === 0.75);

// ---- 4. Linear and proportional ----
ok('1200, 1205, 1210, 1215 at 100 m: linear', L.isLinear(D.PATTERN_A) && L.classify(D.PATTERN_A) === 'linear');
ok('1200, 1205, 1211, 1215 at 100 m: nonlinear', !L.isLinear(D.PATTERN_B));
ok('0, 240, 480, 720, 960 each minute: linear and proportional', L.classify(D.SPEED_TABLE) === 'proportional');
ok('Pump track 0, 160, 380, 530, 790: nonlinear', L.classify(D.PUMP_TABLE) === 'not-linear' && L.firstDifferences(D.PUMP_TABLE).map(String).join() === '160,220,150,260');
ok('Unequal x-steps: compare rates, not first differences (0, 100, 300, 400 is linear)', L.isLinear(D.UNEVEN) && !L.firstDifferences(D.UNEVEN).every(d => d.eq(5)));
const d240 = t => 240 * t;
ok('d = 240t: d(0) = 0, d(1) = 240, d(2) = 480, d(3) = 720; k = 240; through the origin', [0, 240, 480, 720].every((v, t) => d240(t) === v) && Number(L.proportional(D.SPEED_TABLE).k) === 240 && L.lineOf(D.SPEED_TABLE).b.zero);
const ELEV = [[0, 1200], [100, 1205], [200, 1210], [300, 1215]];
ok('e = 1200 + 0.05x: linear, rate 0.05, intercept 1200, not proportional', L.isLinear(ELEV) && Number(L.lineOf(ELEV).m) === 0.05 && Number(L.lineOf(ELEV).b) === 1200 && !L.proportional(ELEV).proportional);
ok('Riders: A proportional (200), B proportional (240), C not', Number(L.proportional([[0, 0], ...D.RIDERS.A]).k) === 200 && Number(L.proportional([[0, 0], ...D.RIDERS.B]).k) === 240 && !L.proportional([[0, 0], ...D.RIDERS.C]).proportional && L.ratios(D.RIDERS.C).map(String).join() === '180,195,210');
ok('Ratios skip x = 0 (no 0/0)', L.ratios(D.SPEED_TABLE).length === 4);

// ---- 5. Misconceptions (section 31) ----
const q = id => Q.QUESTIONS[id];
const trapCode = (qq, raw, field) => { const f = field ? qq.fields.find(x => x.id === field) : qq; const r = V.checkNumber(f, raw); return r.code; };
ok('Reversing x and y is caught', trapCode(q('sc-read'), '-4', 'x') === 'swap-xy');
ok('Points on axes: the bike wash expects “on an axis”', q('sc-wash').options.find(o => o.correct).id === 'axis');
ok('Counting intervals instead of reading the scale; one scale for both axes', trapCode(q('sc-scale'), '3', 'x') === 'scale-count' && trapCode(q('sc-scale'), '40', 'y') === 'same-scale');
ok('Run ÷ rise and slope-for-grade traps', trapCode(q('gr-m'), '20') === 'run-over-rise' && trapCode(q('gr-pct'), '0.05') === 'grade-for-slope');
ok('Reversed numerator gives the wrong sign and is caught', trapCode(q('gr-down'), '0.05') === 'reversed-numerator' || trapCode(q('gr-down'), '0.05') === 'sign');
ok('Negative slope ≠ negative elevation; downhill slopes differ; undefined isn’t a trail', ['tr-neg-elev', 'tr-same-down', 'tr-und-real'].every(id => q(id).options.some(o => !o.correct && ['negative-elevation', 'same-downhill', 'divide-zero'].includes(o.code))));
ok('Assuming every linear relationship is proportional is caught', q('pf-vs').options.some(o => o.code === 'linear-proportional') && E.checkExpression(q('ld-eq'), '0.05x').code === 'linear-proportional');
ok('Along-trail distance used as run is caught', q('gr-run-length').options.some(o => o.code === 'run-vs-length'));
ok('Every misconception code a question uses is named', (() => { const codes = new Set(); const add = x => { for (const o of x.options || []) if (!o.correct) codes.add(o.code); for (const t of x.traps || []) codes.add(t.code); for (const f of x.fields || []) for (const t of f.traps || []) codes.add(t.code); }; Object.values(Q.QUESTIONS).forEach(add); for (let r = 1; r <= 4; r++) Object.values(Q.finalQuestions(r)).forEach(x => x && x.type && add(x)); codes.delete('wrong'); return [...codes].every(c => Q.MISCONCEPTIONS[c]); })());

// ---- 6. Every question ----
function checkQ(id, x, where) {
  const bad = [];
  if (!x || !x.prompt || typeof x.prompt !== 'string' || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('fields/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.solution) bad.push('hints/solution');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); if ((x.traps || []).some(t => V.checkNumber(x, String(t.value)).correct)) bad.push('trap = answer'); }
  if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); }
  if (x.type === 'expression' && !E.checkExpression(x, x.answer).correct) bad.push('own answer');
  if (x.type === 'choice' && x.options.filter(o => o.correct).length !== 1) bad.push('one right');
  if ((x.type === 'choice' || x.type === 'multi') && new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options');
  if (x.type === 'multi' && !x.options.some(o => o.correct)) bad.push('none right');
  if (x.type === 'plot') { const G = x.grid; if (!x.targets.every(t => t.x >= G.x[0] && t.x <= G.x[1] && t.y >= G.y[0] && t.y <= G.y[1] && (!G.profile || ((t.x - G.x[0]) % (G.sx || 1) === 0 && (t.y - G.y[0]) % (G.sy || 1) === 0)))) bad.push('targets off-grid'); }
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  return bad.length ? `${where} ${id}: ${bad.join(', ')}` : null;
}
const problems = Object.entries(Q.QUESTIONS).map(([id, x]) => checkQ(id, x, 'stage')).filter(Boolean);
for (const [list, fn, ids, name] of [[Q.SCOUT_PRACTICE, Q.scoutPractice, Q.SCOUT_PRACTICE_IDS, 'scout'], [Q.SLOPE_PRACTICE, Q.slopePractice, Q.SLOPE_PRACTICE_IDS, 'slope'], [Q.LIN_PRACTICE, Q.linPractice, Q.LIN_PRACTICE_IDS, 'lin'], [Q.PROP_PRACTICE, Q.propPractice, Q.PROP_PRACTICE_IDS, 'prop'], [Q.TABLE_PRACTICE, Q.tablePractice, Q.TABLE_PRACTICE_IDS, 'table'], [Q.LINE_PRACTICE, Q.linePractice, Q.LINE_PRACTICE_IDS, 'line']])
  for (let n = 0; n < list.length; n++) { const S_ = fn(n); for (const id of ids) { const r = checkQ(id, S_[id], name + n); if (r) problems.push(r); } }
for (let r = 1; r <= Q.FINAL_SETS.length; r++) { const F = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, F[id], 'round' + r); if (x) problems.push(x); } }
ok('Every stage, practice and challenge question is well-formed and accepts its own answer (traps never do)', problems.length === 0, problems.slice(0, 6));
ok('Slopes that don’t terminate (2/3) accept a rounded answer or the fraction', (x => V.checkNumber(x, '0.67').correct && V.checkNumber(x, '2/3').correct)(Q.slopePractice(4)['gx-m']));
ok('Challenge: 16 questions over five tasks, pass mark 13 (addendum 1); every round’s data checks out', Q.FINAL_IDS.length === 16 && Q.PASS_MARK === 13 && [1, 2, 3, 4].every(r => { const X = Q.finalSet(r); return L.slope(X.pos[0], X.pos[1]).kind === 'positive' && L.slope(X.neg[0], X.neg[1]).kind === 'negative' && L.slope(X.zero[0], X.zero[1]).kind === 'zero' && L.slope(X.vertical[0], X.vertical[1]).kind === 'undefined' && L.classify(X.sets.speed) === 'proportional' && L.classify(X.sets.grade) === 'linear' && L.classify(X.sets.pump) === 'not-linear' && L.isLinear(X.linear.other) === (r % 2 === 0) && new Set(X.map.map(p => L.quadrant(p.x, p.y))).size >= 5; }));
ok('Challenge rounds use different networks', new Set([1, 2, 3, 4].map(r => Q.finalSet(r).name)).size === 4);
ok('Workbench: simple and advanced content for every entry', Object.values(WORKBENCH).every(w => w.simple.concept && w.simple.formula && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length));

// ---- 7. The original bank and migration ----
const K = Q.questionKinds();
ok('All 32 original Slope Lab questions are kept, under lower-case ids', BANK.length === 32 && BANK.every(x => K[x.id.toLowerCase()] && K[x.id.toLowerCase()].length));
ok('No new question id clashes with an original one', Object.keys(Q.QUESTIONS).every(id => !BANK.some(x => x.id.toLowerCase() === id)));
const mem = (() => { const m = {}; return { load: k => (m[k] ? JSON.parse(m[k]) : null), save: (k, v) => { m[k] = JSON.stringify(v); }, remove: k => { delete m[k]; }, m }; })();
mem.save('mathlete-slope-lab:v1:guest', { version: 1, startedAt: 'x', updatedAt: 'x', completedAt: null, visited: {}, topics: {}, challenges: {}, predictions: {}, settings: { units: 'ft' }, questions: { F3: { attempts: 1, correct: true, firstTry: true, hints: 0, revealed: false } } });
// the same rename the module does on mount (map-the-line.js migrate), without the DOM
const Pm = createProgress({ lesson: { id: 'slope-lab', sections: [], questions: {} }, storage: mem });
for (const k of Object.keys(Pm.state.questions)) if (/^[A-Z]\d+$/.test(k)) { Pm.state.questions[k.toLowerCase()] = Pm.state.questions[k]; delete Pm.state.questions[k]; }
Pm.setData('migratedFrom', 'test', true);
ok('An old saved answer (F3) loads in the kit’s progress and counts as f3', createProgress({ lesson: { id: 'slope-lab', sections: [], questions: {} }, storage: mem }).done('f3'));

// ---- 8. Curriculum ----
const act = ACTIVITIES.find(a => a.id === 'slope-lab'), model = loadClasses(), skillIds = new Set(model.skills.map(s => s.id));
ok('Same activity id and route, now titled Linear Relationships', act && act.title === 'Linear Relationships' && act.route === 'learning-lab/slope-lab/' && act.tracking.gameId === 'slope-lab');
ok('Every question kind maps to real skills', Object.keys(K).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => skillIds.has(s))));
ok('It covers all six topics and every skill of Unit 3', model.skills.filter(s => s.topic.unit.title === 'Linear Relationships' && s.topic.course.id === 'alg1').every(s => act.skills.includes(s.id)));
ok('The original questions keep their wider skills (slope-intercept and writing equations)', act.skills.includes('alg1.slope-intercept-form.identify-m-and-b') && act.skills.includes('alg1.writing-linear-equations.from-two-points'));
ok('Each topic opens its own stage (six Algebra 1 topics; Geometry’s Slope Review opens Stage 3)', Object.keys(act.stages).filter(t => t.startsWith('alg1.')).length === 6 && act.stages['geo.slope-review']?.route === 'grade' && Object.values(act.stages).every(s => Q.MISSIONS.some(m => m.id === s.route)));
ok('Graded ids are unique across stages', (() => { const seen = new Set(); return Q.MISSIONS.every(m => m.graded.every(id => Q.QUESTIONS[id] && !seen.has(id) && seen.add(id))); })());

// ---- 9. Review fixes (lesson-specifications/reports/map-the-line-review.md, 2026-12-05) ----
const fs = (await import('node:fs')).default;
const src = p => fs.readFileSync(new URL(p, base), 'utf8');
const FR = [1, 2, 3, 4].map(r => Q.finalQuestions(r)), at = (F, id) => F[id].options.findIndex(o => o.correct), right2 = (F, id) => F[id].options.find(o => o.correct).id;
ok('M1: the final counts only answers right on the first attempt, and says so', /passMark: PASS_MARK, firstTry: true/.test(src('map-the-line.js')) && /Only answers right on your first attempt count toward certification/.test(src('map-the-line.js')) && /right on the first try this round/.test(src('map-the-line.js')));
ok('M2: Task 4’s table is linear in rounds 2 and 4 only, and the solution says which', FR.map(F => F['fd-lin'].options.find(o => o.correct).id).join() === 'not,lin,not,lin' && FR.every(F => /^(Linear|Not linear):/.test(F['fd-lin'].solution) && (F['fd-lin'].solution.startsWith('Linear') === (F['fd-lin'].options.find(o => o.correct).id === 'lin'))));
ok('M2: no Task 3–5 choice has its right answer in the same position in every round', ['fd-lin', 'fe-speed', 'fe-grade', 'fe-pump', 'fc-und'].every(id => new Set(FR.map(F => at(F, id))).size > 1));
ok('M2: Task 5’s datasets come in a different order each round, under neutral letters', new Set([1, 2, 3, 4].map(r => Q.finalSet(r).order.join())).size === 4 && FR.every(F => ['speed', 'grade', 'pump'].every(k => !/constant-speed|pump-track|constant-grade|variable-speed/i.test(F['fe-' + k].prompt) && F['fe-' + k].prompt.includes('ataset ' + F.set.letter[k]))));
ok('M2: within a round, the three datasets’ answers sit in three different positions', FR.every(F => new Set(['fe-speed', 'fe-grade', 'fe-pump'].map(id => at(F, id))).size === 3));
ok('M2: Task 3 asks which of a vertical and a horizontal line is undefined, alternating P and Q', [1, 2, 3, 4].every(r => { const X = Q.finalSet(r), u = X.pq.undefinedIs, o = u === 'P' ? 'Q' : 'P'; return L.slope(X.pq[u][0], X.pq[u][1]).kind === 'undefined' && L.slope(X.pq[o][0], X.pq[o][1]).kind === 'zero' && FR[r - 1]['fc-und'].options.find(x => x.correct).id === u; }) && FR.map(F => F.set.pq.undefinedIs).join() === 'P,Q,P,Q');
const yAt = x => D.PROFILE.find(p => p[0] === x)[1], QS = Q.QUESTIONS;
ok('M8: profile answers are read from the data (1210 at 200 m, flat from 300, descent from 400, finish 1205)', QS['pl-r200'].answer === yAt(200) && QS['pl-flat'].answer === 300 && QS['pl-desc'].answer === 400 && QS['pl-finish'].answer === D.PROFILE[6][1] && QS['pl-r200'].answer === 1210);
ok('M8: Stage 3, 5 and 6 answers come from the engine (rise 15, run 300; +5; y = 1200 + 0.05x; d = 240t, 150t, 180t, 210t; A 200, B 240)', QS['gr-rr'].fields.map(x => x.answer).join() === '15,300' && QS['ld-plus'].answer === 5 && E.checkExpression(QS['ld-eq'], '1200 + 0.05x').correct && ['pf-eq:240t', 'ld-t2e:150t', 'pf-180:180t', 'pf-table-eq:210t'].every(p => { const [id, a] = p.split(':'); return E.checkExpression(QS[id], a).correct; }) && QS['pf-table-k'].answer === 210 && QS['pf-speeds'].fields.map(x => x.answer).join() === '200,240' && QS['pf-180-vals'].fields.map(x => x.answer).join() === '180,360,900');
const noTrap = []; for (const [w, set] of [['stage', QS], ...[0, 1, 2, 3, 4, 5].flatMap(n => [['lin' + n, Q.linPractice(n)], ['prop' + n, Q.propPractice(n)], ['table' + n, Q.tablePractice(n)], ['line' + n, Q.linePractice(n)]]), ...FR.map((F, i) => ['round' + (i + 1), F])]) for (const [id, x] of Object.entries(set)) if (x && (x.type === 'number' || x.type === 'expression') && !(x.traps || []).length) noTrap.push(w + ' ' + id);
ok('M9: every typed-number and expression question has at least one trap', noTrap.length === 0, noTrap);
ok('M9: new traps name the mistake (lx-rate 80 → read-graph; fd-eq 0.05x → linear-proportional; pl-desc 1215 → swap-xy)', V.checkNumber(Q.linPractice(0)['lx-rate'], '80').code === 'read-graph' && E.checkExpression(FR[0]['fd-eq'], '0.05x').code === 'linear-proportional' && V.checkNumber(QS['pl-desc'], '1215').code === 'swap-xy');
ok('M9: no unused “pixel distances” code (points snap to the grid, so the mistake can’t happen)', !Q.MISCONCEPTIONS['pixel-distance']);
ok('M4: plotting questions keep keyboard focus after a redraw', /function keepFocus/.test(src('components/labs.js')) && /function draw\(\) \{ keepFocus\(root, drawNow/.test(src('components/labs.js')));
ok('M5–M7: one shrinkable column on phones, 44 px targets, no labels on the plotted profiles', /\.mt-two \{[^}]*minmax\(0, 1fr\)/.test(src('styles/map-the-line.css')) && /\.mt-btn-sm \{ min-height: 44px/.test(src('styles/map-the-line.css')) && /\.ls-seg \{ min-width: 44px; min-height: 44px; \}/.test(src('styles/map-the-line.css')) && QS['pl-profile'].grid.noLabels && FR[0]['fb-profile'].grid.noLabels);

// ---- 10. Addendum 1: objectives, predictions, knowledge checks, new practice, two final questions (spec A2–A10) ----
{
  const KC = Q.KNOWLEDGE_CHECKS, num = (id, raw) => V.checkNumber(QS[id], raw), fld = (id, o) => V.checkFields(QS[id].fields, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, String(v)])));
  const right = id => QS[id].options.find(o => o.correct).id, counts = { scout: 3, plot: 3, grade: 4, terrain: 3, data: 3, flow: 3 };
  ok('Addendum: 19 objectives, one per skill; every stage’s knowledge check is graded and as long as its objectives list', Object.values(Q.STAGE_OBJECTIVES).flat().length === 19 && Q.MISSIONS.every(m => Q.STAGE_OBJECTIVES[m.id].length === counts[m.id] && KC[m.id].length === counts[m.id] && KC[m.id].every(id => m.graded.includes(id) && id.startsWith('kc-'))));
  ok('Addendum: each stage’s knowledge check reaches every skill of its own topic', Object.entries(act.stages).filter(([topic]) => topic.startsWith('alg1.')).every(([topic, st]) => { const sk = new Set(KC[st.route].flatMap(id => act.tracking.questions[id] || [])); return model.skills.filter(x => x.topic.id === topic).every(x => sk.has(x.id)); }));
  ok('Addendum: graded counts 20, 13, 17, 17, 16, 17; 160 question kinds', Q.MISSIONS.map(m => m.graded.length).join() === '20,13,17,17,16,17' && Object.keys(K).length === 160);
  // A10 by hand
  ok('A10: kc-sc-1 (0, 4) is on an axis; kc-sc-2 (−1, 5); kc-sc-3 4 × 50 = 200, −3 × 10 = −30', right('kc-sc-1') === 'y' && L.quadrant(0, 4) === 'y-axis' && fld('kc-sc-2', { x: -1, y: 5 }).correct && fld('kc-sc-3', { x: 4 * 50, y: -3 * 10 }).correct);
  ok('A10: kc-pl-1 plots (−2, 3), (4, 1), (1, −4); kc-pl-2 the 800 → 818 profile on its 100 m × 6 m grid', QS['kc-pl-1'].targets.map(t => t.x + ',' + t.y).join(' ') === '-2,3 4,1 1,-4' && QS['kc-pl-2'].targets.map(t => t.x + ',' + t.y).join(' ') === '0,800 100,806 200,812 300,818' && QS['kc-pl-2'].grid.noLabels && QS['kc-pl-2'].targets.every(t => (t.y - 794) % 6 === 0 && t.x % 100 === 0));
  ok('A10: kc-gr-2 (−2, 7) → (4, −2) = −9 ÷ 6 = −1.5 (−3/2 accepted); kc-gr-4 36 ÷ 450 = 8%', QS['kc-gr-2'].answer === (-2 - 7) / (4 - -2) && num('kc-gr-2', '-3/2').correct && QS['kc-gr-4'].answer === 36 / 450 * 100 && num('kc-gr-4', '8%').correct);
  ok('A10: kc-tr-1 (150, 640) → (350, 640) zero; kc-tr-3 (3, 1) → (3, 6) undefined (run 0)', right('kc-tr-1') === 'zero' && L.slope(P(3, 1), P(3, 6)).kind === 'undefined' && /run is 3 − 3 = 0/.test(QS['kc-tr-3'].options.find(o => o.correct).text) && Number(L.slope(P(3, 1), P(3, 6)).rise) === 5);
  ok('A10: kc-ld-1 rate 120 ÷ 2 = 60; kc-ld-2 linear despite uneven steps (rates 3, 3, 3); kc-pf-1 k = 330 ÷ 2 = 165; kc-pf-2 not proportional (90, 95, 90); kc-pf-3 d = 230t', QS['kc-ld-1'].answer === (150 - 30) / 2 && right('kc-ld-2') === 'lin' && QS['kc-pf-1'].answer === 330 / 2 && right('kc-pf-2') === 'no' && E.checkExpression(QS['kc-pf-3'], (1150 / 5) + 't').correct);
  ok('Traps give their codes: kc-sc-2 (5, −1) swap-xy; kc-sc-3 x 4 scale-count, y −150 same-scale; kc-gr-2 1.5 reversed-numerator, −150 grade-for-slope; kc-gr-4 0.08 grade-for-slope; kc-ld-1 120 constant-rate; kc-pf-1 330 k-value; kc-pf-3 1150t k-value',
    fld('kc-sc-2', { x: 5, y: -1 }).code === 'swap-xy' && fld('kc-sc-3', { x: 4, y: -30 }).code === 'scale-count' && fld('kc-sc-3', { x: 200, y: -150 }).code === 'same-scale' && num('kc-gr-2', '1.5').code === 'reversed-numerator' && num('kc-gr-2', '-150').code === 'grade-for-slope' && num('kc-gr-4', '0.08').code === 'grade-for-slope' && num('kc-ld-1', '120').code === 'constant-rate' && num('kc-pf-1', '330').code === 'k-value' && E.checkExpression(QS['kc-pf-3'], '1150t').code === 'k-value');
  ok('New practice, Stage 2: six tables to plot, patterns up, down, varies, same, up, varies (from the data)', [0, 1, 2, 3, 4, 5].map(n => Q.tablePractice(n)['ox-pat'].options.find(o => o.correct).id).join() === 'up,down,varies,same,up,varies' && [0, 1, 2, 3, 4, 5].every(n => { const S_ = Q.tablePractice(n), T = S_['ox-plot'].targets, d = L.firstDifferences(T.map(t => [t.x, t.y])).map(Number); return (d.every(x => x === d[0]) ? (d[0] > 0 ? 'up' : d[0] < 0 ? 'down' : 'same') : 'varies') === S_['ox-pat'].options.find(o => o.correct).id; }));
  ok('New practice, Stage 4: kinds zero, undefined, positive, negative, undefined, positive (from the engine)', [0, 1, 2, 3, 4, 5].map(n => Q.linePractice(n)['tx-kind'].options.find(o => o.correct).id).join() === 'zero,undefined,positive,negative,undefined,positive');
  ok('kc-tr-3 and tx-kind are tracked to the undefined-slope skill', ['kc-tr-3', 'tx-kind'].every(id => act.tracking.questions[id].includes('alg1.positive-and-negative-slope.undefined-slope')));
  // M10: fd-graph and fd-mean
  ok('Final Task 4 gains fd-graph and fd-mean after fd-eq', Q.FINAL_IDS.join().includes('fd-eq,fd-graph,fd-mean') && /A\('fd-graph'\), A\('fd-mean'\)/.test(src('map-the-line.js')));
  ok('fd-graph: the right graph is y = b + mx through every table point; each other graph misses one; the right letter moves each round', FR.every(F => { const lr = F.set.linear.rows, L4 = F['fd-graph'].fig.lines, ok_ = L4.find(l => l.id === right2(F, 'fd-graph')); return lr.every(([x, y]) => Math.abs(Number(ok_.b) + Number(ok_.m) * x - y) < 1e-9) && L4.filter(l => l !== ok_).every(l => lr.some(([x, y]) => Math.abs(Number(l.b) + Number(l.m) * x - y) > 1e-9)); }) && new Set(FR.map(F => right2(F, 'fd-graph'))).size === 4);
  ok('fd-mean: one right option, in a different position each round', FR.every(F => F['fd-mean'].options.filter(o => o.correct).length === 1) && new Set(FR.map(F => at(F, 'fd-mean'))).size === 4);
  // option (a): badges kept for returning students
  const MT = await import(new URL('map-the-line.js', base)).catch(e => ({ error: e }));
  if (MT.error) ok('map-the-line.js loads in Node for the badge test', false, MT.error.message);
  else {
    const fresh = () => createProgress({ lesson: { id: 'slope-lab', sections: Q.MISSIONS.map(m => ({ id: m.id, graded: m.graded })), questions: Q.QUESTIONS }, storage: 'memory' });
    const prac = { scout: Q.SCOUT_PRACTICE_IDS, grade: Q.SLOPE_PRACTICE_IDS, data: Q.LIN_PRACTICE_IDS, flow: Q.PROP_PRACTICE_IDS };
    const old = fresh(); for (const [mid, Lg] of Object.entries(Q.LEGACY_STAGES)) { for (const id of Lg.graded) old.attempt(id, null, 'x', true, {}); if (prac[mid] && mid !== 'flow') for (const id of prac[mid]) old.attempt(id, 'v0', 'x', true, {}); }
    MT.keepEarlierBadges(old);
    const kept = old.getData('kept-before-addendum-1');
    ok('Option (a): a returning student keeps stages finished under the old lists (practice included where a stage had it); a stage with practice left undone isn’t kept', JSON.stringify(kept) === '["scout","plot","grade","terrain","data"]', kept);
    ok('Option (a): the record is written once (a second load changes nothing)', (() => { for (const id of prac.flow) old.attempt(id, 'v0', 'x', true, {}); MT.keepEarlierBadges(old); return old.getData('kept-before-addendum-1').length === 5; })());
    ok('Option (a): each mission counts a kept stage as complete; LAB.migrate is set', MT.LAB.missions.filter(m => m.kept(old)).map(m => m.id).join() === 'scout,plot,grade,terrain,data' && MT.LAB.migrate === MT.keepEarlierBadges);
    const nu = fresh(); MT.keepEarlierBadges(nu);
    ok('A new student’s record is empty, so the knowledge checks and new practice are needed for the badges', JSON.stringify(nu.getData('kept-before-addendum-1')) === '[]' && MT.LAB.missions.every(m => !m.kept(nu)));
    ok('Stages 2 and 4 now have practice (6 sets each), stored like the kit’s', ['plot', 'terrain'].every(id => (m => m.practice && m.practice.count === 6 && m.practice.ids.length === 2)(MT.LAB.missions.find(x => x.id === id))) && /const store = 'variant:' \+ mid|store = 'variant:' \+ mid/.test(src('map-the-line.js')));
  }
  // addendum review fixes (map-the-line-addendum-1-review.md, 2026-12-05)
  ok('Review R1: the two-views map and profile sits inside the Stage 2 prediction’s reveal, after pl-profile', (t => { const p = t.indexOf("predict(ctx, 'scale-look'"), q = t.indexOf("Q(ctx, 'pl-profile')", p), v = t.indexOf("sim('The same route, two views", p), end = t.indexOf("act(ctx, 'mt-p-3'"); return p > 0 && q > p && v > q && v < end && /routeLink\(ctx\)\)\] \}\)\),/.test(t); })(src('map-the-line.js')));
  ok('Review N1: kc-gr-2, kc-tr-1, kc-ld-2 and kc-pf-2 use the spec’s hints and solutions', QS['kc-gr-2'].hints.join('|') === 'Slope describes how much y changes for every unit of change in x.|Rise: −2 − 7.|Run: 4 − (−2).' && QS['kc-gr-2'].solution === 'm = (−2 − 7) ÷ (4 − (−2)) = −9 ÷ 6 = −1.5.' && QS['kc-tr-1'].hints.join('|') === 'Read it from left to right.|The elevation stays at 640.|Rise 0, run 200.' && QS['kc-tr-1'].solution === 'Zero: m = 0 ÷ 200 = 0. A flat, horizontal line.' && QS['kc-ld-2'].solution.startsWith('Rates 3, 3 and 3: linear.') && QS['kc-pf-2'].solution.startsWith('90/1 = 90, 190/2 = 95, 270/3 = 90:'));
  ok('Review N2: kc-pf-2’s table is labelled fictional', /^A fictional rider’s time/.test(QS['kc-pf-2'].prompt));
  ok('Review N3: the “More tables” plot uses the plain grid (no map art); kc-pl-1 keeps the map', [0, 1, 2, 3, 4, 5].every(n => Q.tablePractice(n)['ox-plot'].grid.plain === true) && !QS['kc-pl-1'].grid.plain && /map: !G\.profile && !G\.plain/.test(src('components/labs.js')));
  ok('rewards.sql: the final row lists all 16 ids, an update brings existing rows up to date, and only the old numbered ids get a difficulty', (t => Q.FINAL_IDS.every(id => (t.match(new RegExp("'slope-lab:" + id + "'", 'g')) || []).length === 2) && /update public\.reward_assessments set question_ids[^;]*where id = 'slope-lab\.final'/.test(t) && t.includes("'^slope-lab:f[0-9]+$'"))(fs.readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8')));
}

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

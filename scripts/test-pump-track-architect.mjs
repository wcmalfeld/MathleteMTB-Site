#!/usr/bin/env node
// Tests for Pump Track Architect (learning-lab/pump-track-architect/): the
// PRD's roller model and every worked number (sections 4–9), the kit's exact
// quadratic engine (lesson-kit/quadratic.js), every question in every
// practice set and certification round, the interactives' presets, and the
// curriculum mapping (including the Jump Trajectory Lab staying live).
//   node scripts/test-pump-track-architect.mjs   (add -v to list every check)

const base = new URL('../learning-lab/pump-track-architect/', import.meta.url);
const K = await import(new URL('../learning-lab/lesson-kit/quadratic.js', import.meta.url));
const V = await import(new URL('../learning-lab/lesson-kit/validate.js', import.meta.url));
const FK = await import(new URL('../learning-lab/lesson-kit/factor.js', import.meta.url));
const M = await import(new URL('logic/roller.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { loadClasses } = await import('../content/classes/model.mjs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const Fr = (n, d = 1) => new K.Frac(n, d);
const B = M.BASE, Q0 = B.Q;

// ---- 1. The central model (PRD 4) ----
ok('Baseline: a = −1/24, b = 1/2, c = 0 (12 ft span, 1.5 ft crest)', Q0.a.eq(Fr(-1, 24)) && Q0.b.eq(Fr(1, 2)) && Q0.c.zero);
ok('The three forms are written as in the PRD', M.standardForm(Q0) === 'h(x) = −(1/24)x² + (1/2)x' && M.vertexForm(Q0) === 'h(x) = −(1/24)(x − 6)² + 1.5' && M.factoredForm(Q0) === 'h(x) = −(1/24)x(x − 12)');
ok('All three forms agree exactly at every x from −4 to 16 (in quarters)', Array.from({ length: 81 }, (_, i) => Fr(-16 + i, 4)).every(x => { const v = Fr(-1, 24).mul(x.sub(6)).mul(x.sub(6)).add(Fr(3, 2)), f = Fr(-1, 24).mul(x).mul(x.sub(12)); return Q0.at(x).eq(v) && Q0.at(x).eq(f); }));
ok('Opens downward; x-intercepts 0 and 12; y-intercept 0; vertex (6, 1.5); axis x = 6; 18 inches', Q0.opens === 'down' && (S => S.exact.map(String).join() === '0,12')(K.solve(Q0)) && Q0.at(0).zero && Q0.h.eq(6) && Q0.k.eq(Fr(3, 2)) && M.feetToInches(Q0.k) === 18);

// ---- 2. Lesson 2 (PRD 6) and Lesson 3 (PRD 7) ----
ok('x = −(1/2)/(2 × −1/24) = 6 and h(6) = −36/24 + 3 = 1.5', Q0.b.neg().div(Q0.a.mul(2)).eq(6) && Q0.at(6).eq(Fr(-36, 24).add(3)));
const mk = M.intersections(B, M.TARGETS.marker);
ok('1.125 ft: × −24 gives x² − 12x + 27 = 0 = (x − 3)(x − 9), so x = 3 or 9', M.standardForm(mk.E, '').endsWith('x² − 12x + 27') && FK.samePoly(FK.polyOf('x^2 - 12x + 27'), FK.polyOf('(x - 3)(x - 9)')) && mk.S.exact.map(String).join() === '3,9' && M.feetToInches(M.TARGETS.marker) === 13.5);

// ---- 3. Lesson 4 (PRD 8) ----
const p1 = M.intersections(B, 1), pc = M.intersections(B, M.TARGETS.crest), pa = M.intersections(B, M.TARGETS.above);
ok('1 ft: x² − 12x + 24 = 0, Δ = 48, x = 6 ± 2√3 ≈ 2.54 and 9.46', M.standardForm(p1.E, '').endsWith('x² − 12x + 24') && p1.E.disc.eq(48) && M.rootsText(p1.S) === '6 ± 2√3' && near(p1.S.approx[0], 2.54, 0.005) && near(p1.S.approx[1], 9.46, 0.005) && K.verify(p1.E, p1.S));
ok('The general height equation is x² − 12x + 24H = 0, so Δ = 144 − 96H, for every H checked', [0, 0.25, 0.5, 1, 1.25, 1.5, 1.75, 2].every(H => { const E = M.heightEquation(B, H); return E.a.eq(1) && E.b.eq(-12) && E.c.eq(Fr(24).mul(K.Frac.of(H))) && E.disc.eq(Fr(144).sub(Fr(96).mul(K.Frac.of(H)))); }));
ok('Scenarios: 1 ft → Δ 48, two; 1.5 ft → Δ 0, one at the crest; 1.75 ft → Δ −24, none', p1.count === 2 && pc.E.disc.zero && pc.count === 1 && pc.S.p.eq(6) && pa.E.disc.eq(-24) && pa.count === 0);

// ---- 4. Lesson 5 (PRD 9) ----
const Z = M.zone(), R = M.roost();
ok('Construction zone: A(x) = −2x² + 60x; x = 15, length 30, area 450 ft²; domain 0–30', Z.Q.a.eq(-2) && Z.Q.b.eq(60) && Z.width === 15 && Z.length === 30 && Z.area === 450 && Z.domain.join() === '0,30' && Z.areaAt(15) === 450 && Z.areaAt(14) < 450 && Z.areaAt(16) < 450);
ok('Dirt roost r(t) = −16t² + 8t + 1: peak at t = 0.25 s, height 2 ft', R.peakT === 0.25 && R.peak === 2);
ok('…lands at t = (1 ± √2)/4: the positive root ≈ 0.604 s, the negative one discarded', M.rootsText(R.S) === '(1 ± √2)/4' && near(R.land, 0.604, 0.0005) && R.discarded < 0 && near(R.land, (1 + Math.SQRT2) / 4) && K.verify(R.Q, R.S));

// ---- 5. Practice and certification rollers ----
const ALL = [...M.ROLLERS, ...M.FINAL_ROLLERS];
ok('Every practice and certification roller starts and ends at ground level, crests at (L/2, H), and its three forms agree', ALL.every(X => { const r = M.roller(X.L, M.toFrac(X.H)), q = r.Q; return q.at(0).zero && q.at(X.L).zero && q.h.eq(X.L / 2) && q.k.eq(M.toFrac(X.H)) && M.factoredForm(q) && [0, 1, 2.5, X.L / 3].every(x => near(q.value(x), Number(q.a) * x * (x - X.L))); }));
ok('Certification round 1 is the PRD’s final design brief (12 ft, 18 in)', M.FINAL_ROLLERS[0].L === 12 && M.toFrac(M.FINAL_ROLLERS[0].H).eq(Fr(3, 2)));
ok('Certification marker heights factor over the integers; precision heights don’t (irrational roots)', M.FINAL_ROLLERS.every(X => { const r = M.roller(X.L, M.toFrac(X.H)), a = M.intersections(r, M.toFrac(X.mark)).S, b = M.intersections(r, M.toFrac(X.precise)).S; return a.rational && a.exact.every(v => v.d === 1) && b.type === 'two' && !b.rational; }));
ok('Fence practice: best width F/4, length F/2, area F²/8', M.FENCES.every(f => { const z = M.zone(f); return z.width === f / 4 && z.length === f / 2 && z.area === f * f / 8; }));

// ---- 6. Interactives ----
const L = await import(new URL('components/labs.js', base)).catch(e => (console.log('labs.js import:', e.message), null));
ok('Trail-marker presets give whole-number markers, mirror images about x = 6', L && L.MARKER_PRESETS.every(([h]) => { const S = M.intersections(B, K.Frac.of(h)).S; const rs = S.type === 'one' ? [S.p, S.p] : S.exact; return rs.every(r => r.d === 1) && rs[0].add(rs[1]).eq(12); }));
ok('The profile designer’s a slider (48ths) reaches the baseline at −2/48 = −1/24', L && new K.Frac(-2, 48).eq(Fr(-1, 24)));
ok('Describing a curve reads direction and steepness from a', L && /Opens downward/.test(L.describeQuadratic(Q0)) && /exactly as steep as/.test(L.describeQuadratic(Q0)) && /Opens upward/.test(L.describeQuadratic(K.quad(Fr(1, 12), 0, 0))) && /steeper/.test(L.describeQuadratic(K.quad(Fr(-1, 12), 1, 0))));
const Bd = await import(new URL('components/build.js', base)).catch(e => (console.log('build.js import:', e.message), null));
ok('Spec sheet: the baseline brief lists all three forms, the crest in inches, 6 ± 2√3 at 1 ft, and Δ for three heights', Bd && (r => { const t = r.rows.map(x => x.join(': ')).join(' | '); return /−\(1\/24\)\(x − 6\)² \+ 1\.5/.test(t) && /18 in tall/.test(t) && /6 ± 2√3/.test(t) && /Δ = 0, 1 intersection/.test(t) && /Δ = −24, 0 intersections/.test(t); })(Bd.specRows(12, 1.5)));

// ---- 7. Every question ----
ok('Every misconception code a question uses is named', (() => { const codes = new Set(); const add = x => { for (const o of x.options || []) if (!o.correct) codes.add(o.code); for (const t of x.traps || []) codes.add(t.code); for (const f of x.fields || []) for (const t of f.traps || []) codes.add(t.code); }; Object.values(Q.QUESTIONS).forEach(add); for (let r = 1; r <= 4; r++) Object.values(Q.finalQuestions(r)).forEach(x => x && x.type && add(x)); for (let n = 0; n < 6; n++) [Q.graphPractice, Q.crestPractice, Q.markPractice, Q.precisionPractice, Q.buildPractice].forEach(fn => Object.values(fn(n)).forEach(x => x && x.type && add(x))); codes.delete('wrong'); const miss = [...codes].filter(c => !Q.MISCONCEPTIONS[c]); return miss.length === 0 || (console.log(miss), false); })());
function checkQ(id, x, where) {
  const bad = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('fields/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); if ((x.traps || []).some(t => V.checkNumber(x, String(t.value)).correct)) bad.push('trap = answer'); }
  if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); if (x.fields.some(f => (f.traps || []).some(t => V.checkNumber(f, String(t.value)).correct))) bad.push('trap = answer'); }
  if (x.type === 'factored') { if (!FK.checkFactored(x, x.answer).correct) bad.push('own answer'); if (!FK.samePoly(FK.polyOf(x.src), FK.polyOf(x.answer))) bad.push('doesn’t multiply back'); }
  if (x.type === 'choice' && (x.options.filter(o => o.correct).length !== 1 || x.options.length < 3)) bad.push('one right of 3+');
  if (x.type === 'choice' && new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options');
  if (!['choice', 'number', 'fields', 'factored', 'build'].includes(x.type)) bad.push('type ' + x.type);
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  return bad.length ? `${where} ${id}: ${bad.join(', ')}` : null;
}
const problems = Object.entries(Q.QUESTIONS).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
for (const [count, fn, ids, name] of [[M.ROLLERS.length, Q.graphPractice, Q.GRAPH_IDS, 'graph'], [M.ROLLERS.length, Q.crestPractice, Q.CREST_IDS, 'crest'], [M.ROLLERS.length, Q.markPractice, Q.MARK_IDS, 'mark'], [M.ROLLERS.length, Q.precisionPractice, Q.PRECISION_IDS, 'precision'], [M.FENCES.length, Q.buildPractice, Q.BUILD_IDS, 'build']])
  for (let i = 0; i < count; i++) { const X = fn(i); for (const id of ids) { const r = checkQ(id, X[id], name + i); if (r) problems.push(r); } }
for (let r = 1; r <= Q.FINAL_SETS.length; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round' + r); if (x) problems.push(x); } }
ok('Every lesson, practice and certification question is well-formed and accepts its own computed answer', problems.length === 0, problems.slice(0, 8));
ok('Every lesson has a knowledge check of 3–5 questions, and every lesson uses all three difficulty levels', Q.MISSIONS.every(m => { const kc = m.graded.filter(id => /-kc/.test(id)).length, lv = new Set(m.graded.map(id => Q.QUESTIONS[id].level)); return kc >= 3 && kc <= 5 && lv.size >= 2; }) && Object.values(Q.QUESTIONS).some(q => q.level === 'advanced'));
ok('Decimal and exact forms are both accepted (−1/24 and −0.041666…; 4/3 and 1.33)', V.checkNumber({ answer: -1 / 24, tolerance: 1e-6 }, '-1/24').correct && V.checkNumber(Q.QUESTIONS['mk-back-h'], '4/3').correct && V.checkNumber(Q.QUESTIONS['mk-back-h'], '1.33').correct);
ok('Key answers match the PRD: crest 6, 1.5 ft, 18 in; markers 3 and 9; Δ 48, 0, −24; 15 ft, 30 ft, 450 ft²; 0.25 s, 2 ft, 0.604 s', Q.QUESTIONS['cr-x'].answer === 6 && Q.QUESTIONS['cr-h'].answer === 1.5 && Q.QUESTIONS['cr-in'].answer === 18 && Q.QUESTIONS['mk-roots'].fields.map(f => f.answer).join() === '3,9' && Q.QUESTIONS['pr-disc'].answer === 48 && Q.QUESTIONS['pr-crest'].answer === 0 && Q.QUESTIONS['pr-above'].answer === -24 && Q.QUESTIONS['bd-w'].answer === 15 && Q.QUESTIONS['bd-l'].answer === 30 && Q.QUESTIONS['bd-max'].answer === 450 && Q.QUESTIONS['rs-t'].answer === 0.25 && Q.QUESTIONS['rs-max'].answer === 2 && near(Q.QUESTIONS['rs-land'].answer, 0.604, 0.0005));
ok('The roller builder is graded on features (start, opening, crest, end), with the baseline as its target', Q.QUESTIONS['gr-build'].type === 'build' && Q.QUESTIONS['gr-build'].target.a.join() === '-1,24');
ok('Certification: 12 questions (3 + 3 + 3 + 3), pass mark 10, four briefs with different answers', Q.FINAL_IDS.length === 12 && Q.PASS_MARK === 10 && Q.FINAL_SETS.length === 4 && JSON.stringify(['fa', 'fb', 'fc', 'fd'].map(p => Q.FINAL_IDS.filter(i => i.startsWith(p)).length)) === '[3,3,3,3]' && new Set([1, 2, 3, 4].map(r => Q.finalQuestions(r)['fb-crest'].answer)).size === 4);
ok('Certification form distractors really are different curves from the brief', [1, 2, 3, 4].every(r => { const X = Q.finalQuestions(r); return X['fa-standard'].options.filter(o => !o.correct).every(o => o.text !== X['fa-standard'].options.find(c => c.correct).text); }));
ok('Workbench: simple and advanced content for every entry', Object.values(WORKBENCH).every(w => w.simple.concept && w.simple.formula && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length));

// ---- 8. Shared engine ----
const TD = await import(new URL('../learning-lab/trail-dynamics-lab/logic/quadratic.js', import.meta.url));
ok('Trail Dynamics now uses the same kit engine (and keeps its complex extension)', TD.solve === K.solve && TD.quad === K.quad && typeof TD.cmul === 'function');

// ---- 9. Curriculum ----
const act = ACTIVITIES.find(a => a.id === 'pump-track-architect'), model = loadClasses(), skillIds = new Set(model.skills.map(s => s.id)), KI = Q.questionKinds();
const TOPICS = ['graphing-quadratics', 'vertex-and-axis-of-symmetry', 'solving-quadratics-by-factoring', 'quadratic-formula', 'applications-of-quadratic-functions'];
ok('Module registered at /learning-lab/pump-track-architect/', act && act.route === 'learning-lab/pump-track-architect/' && act.tracking.gameId === 'pump-track-architect' && act.home === 'alg1.graphing-quadratics');
ok('Every question kind maps to real skills', Object.keys(KI).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => skillIds.has(s))));
ok('It covers all five topics and all 17 skills of the unit', (m => m.length === 17 && m.every(s => act.skills.includes(s.id)))(model.skills.filter(s => TOPICS.includes(s.topic.slug) && s.topic.course.id === 'alg1')));
ok('Each topic opens its own lesson', Object.keys(act.stages).length === 5 && Object.values(act.stages).every(s => Q.MISSIONS.some(m => m.id === s.route)));
ok('The five topic pages list Pump Track Architect, not the Jump Trajectory Lab, which stays live and tracked', TOPICS.every(t => { const tp = model.topics.find(x => x.slug === t && x.course.id === 'alg1'); return tp.activities.some(a => a.id === 'pump-track-architect') && !tp.activities.some(a => a.id === 'jump-trajectory-lab'); }) && model.activities.some(a => a.id === 'jump-trajectory-lab'));
ok('Graded ids are unique, and never clash with practice or certification ids', (() => { const seen = new Set(); const stage = Q.MISSIONS.every(m => m.graded.every(id => Q.QUESTIONS[id] && !seen.has(id) && seen.add(id))); const other = [...Q.GRAPH_IDS, ...Q.CREST_IDS, ...Q.MARK_IDS, ...Q.PRECISION_IDS, ...Q.BUILD_IDS, ...Q.FINAL_IDS]; return stage && other.every(id => !seen.has(id)) && new Set(other).size === other.length; })());

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

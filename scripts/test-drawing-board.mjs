#!/usr/bin/env node
// Tests for Drawing Board (learning-lab/drawing-board/, Mathlete MTB, Geometry
// Unit 1): every A10 value of the spec (lesson-specifications/approved/
// geometry/geometry-u1-foundations-of-geometry.md), recomputed here with the
// kit's exact fractions and compared with the spec's numbers written out
// below (this file doesn't import the spec's script); the kit's new
// angles.js; every question in every lesson, practice sheet (a large seeded
// sample) and final round; the interactives' presets; the disclaimers; and
// the curriculum mapping.
//   node scripts/test-drawing-board.mjs   (add -v to list every check)

const base = new URL('../learning-lab/drawing-board/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const AN = await kit('angles.js'), V = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const Lb = await import(new URL('components/labs.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = (n, d = 1) => new Frac(n, d);
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const P1 = M.P1, M0 = M.M0;

// ---- 1. Kit: angles.js ----
ok('angles.js: angleKind gives acute, right, obtuse, straight, reflex and none', [[65, 'acute'], [90, 'right'], [104, 'obtuse'], [180, 'straight'], [200, 'reflex'], [0, 'none'], [-5, 'none'], [360, 'none']].every(([d, k]) => AN.angleKind(d) === k));
ok('angles.js: supplement and complement are exact, and keep Frac in as Frac out', AN.supplement(65) === 115 && AN.complement(76) === 14 && AN.supplement(F(127, 2)).eq(F(233, 2)) && AN.supplement(63.5) === 116.5 && AN.complement(F(1, 3)).eq(F(269, 3)));
const T65 = AN.transversalAngles(65);
ok('angles.js: transversalAngles(65) = 65, 115, 115, 65, 65, 115, 115, 65 (A5 numbering); a second angle sets ∠5–∠8', [1, 2, 3, 4, 5, 6, 7, 8].map(n => T65[n]).join() === '65,115,115,65,65,115,115,65' && [1, 5].map(n => AN.transversalAngles(64, 65)[n]).join() === '64,65');
const PAIRS = { corresponding: [[1, 5], [2, 6], [3, 7], [4, 8]], 'alternate interior': [[3, 6], [4, 5]], 'alternate exterior': [[1, 8], [2, 7]], 'same-side interior': [[3, 5], [4, 6]], vertical: [[1, 4], [2, 3], [5, 8], [6, 7]], 'linear pair': [[1, 2], [3, 4], [1, 3], [2, 4], [5, 6], [7, 8], [5, 7], [6, 8]], 'same-side exterior': [[1, 7], [2, 8]] };
ok('angles.js: pairName names every spec pair (A5) both ways round, and calls the rest none', Object.entries(PAIRS).every(([nm, list]) => list.every(([i, j]) => AN.pairName(i, j) === nm && AN.pairName(j, i) === nm)) && AN.pairName(2, 5) === 'none' && AN.pairName(5, 5) === 'none' && AN.pairName(0, 5) === 'none');
ok('angles.js: with parallel lines, every congruent pair is equal and every supplementary pair sums to 180 (θ = 63…66, 76)', [63, 64, 65, 66, 76].every(t => { const A = AN.transversalAngles(t); return Object.values(PAIRS).flat().every(([i, j]) => { const r = AN.pairRule(AN.pairName(i, j)); return r === 'congruent' ? A[i] === A[j] : A[i] + A[j] === 180; }); }));
ok('angles.js: linearPairX and equalX solve exactly (8x + 20 = 180 → 20; 3x + 5 = 5x + 15 → −5; 4x − 15 = 2x + 25 → 20), null with no single solution', AN.linearPairX(3, 5, 5, 15).eq(20) && AN.equalX(3, 5, 5, 15).eq(-5) && AN.equalX(4, -15, 2, 25).eq(20) && AN.linearPairX(3, 5, 5, 15, 90).eq(F(35, 4)) && AN.equalX(2, 1, 2, 3) === null && AN.linearPairX(1, 0, -1, 0) === null);
const kitText = ['angles.js', 'ask.js', 'validate.js', 'missions.js', 'frac.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/drawing-board|drawing board|contour frame|prototype p1/i.test(kitText));

// ---- 2. The central model (A5, A10), recomputed here ----
ok('Prototype P1: head 65°, seat 76°, rear-centre 440, front-centre 800, trail 100, down tube 45° (drawing value), reach 480', P1.head === 65 && P1.seat === 76 && P1.rc === 440 && P1.fc === 800 && P1.trail === 100 && P1.down === 45 && P1.reach === 480);
const wb = 440 + 800, PS = wb + 100, pct = F(440).div(wb).mul(100);
ok('RF = 440 + 800 = 1240; PS = 1340; RB ÷ RF = 1100/31 % ≈ 35.48 → 35.5', M0.wheelbase === wb && wb === 1240 && M0.groundPS === PS && PS === 1340 && pct.eq(F(1100, 31)) && M0.rcPercent.eq(F(1100, 31)) && M.pct1(M0.rcPercent) === 35.5 && Math.round(Number(pct) * 100) / 100 === 35.48);
ok('∠1–∠8 = 65, 115, 115, 65, 65, 115, 115, 65; ∠HSG 115; from vertical 25; seat from vertical 14', [1, 2, 3, 4, 5, 6, 7, 8].map(n => M0.ang[n]).join() === '65,115,115,65,65,115,115,65' && M0.headSupp === 115 && M0.headComp === 25 && M0.seatComp === 14);
ok('At B: ∠TBF 104, ∠TBK 59, ∠RBK 135, and 76 + 59 + 45 = 180', M0.seatFront === 104 && M0.seatDown === 59 && M0.rbk === 135 && M.AT_B.RBT + M.AT_B.TBK + M.AT_B.KBF === 180 && M.AT_B.RBF === 180);
ok('Every P1 chart number sits inside the brief’s ranges (A9: head F2, seat F4, rear-centre and front-centre F6, wheelbase under 1,300, trail F7)', P1.head >= 63 && P1.head <= 66 && P1.seat >= 74 && P1.seat <= 77 && P1.rc >= 430 && P1.rc <= 450 && P1.fc >= 780 && P1.fc <= 820 && wb < 1300 && P1.trail >= 92 && P1.trail <= 106);
ok('The figures: R, B, F collinear; P, Q, S collinear; H, K, S collinear; R, B, H not; every point named once (A5)', M.collinear(['R', 'B', 'F']) && M.collinear(['P', 'Q', 'S']) && M.collinear(['H', 'K', 'S']) && !M.collinear(['R', 'B', 'H']) && M.LETTERS.length === 14 && new Set(M.LETTERS).size === 14);
// The drawing is for rendering only: but it must agree with the model where it's labelled.
const Lp = M.layout().p, ang = (v, a, b) => { const u = [Lp[a][0] - Lp[v][0], Lp[a][1] - Lp[v][1]], w = [Lp[b][0] - Lp[v][0], Lp[b][1] - Lp[v][1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
ok('The drawing agrees with the model (rendering only): ∠PSH 65°, ∠RBT 76°, ∠KBF 45°, ∠BVH 90°, H on the reach line at VH = 480, QS = 100, P and Q below R and F', near(ang('S', 'P', 'H'), 65, 1e-6) && near(ang('B', 'R', 'T'), 76, 1e-6) && near(ang('B', 'F', 'K'), 45, 1e-6) && near(ang('V', 'B', 'H'), 90, 1e-6) && near(Lp.H[0] - Lp.V[0], 480, 1e-6) && near(Lp.H[1], Lp.V[1], 1e-9) && near(Lp.S[0] - Lp.Q[0], 100, 1e-9) && Lp.P[0] === Lp.R[0] && Lp.Q[0] === Lp.F[0] && near(Lp.Z[1], Lp.V[1], 1e-9));
ok('The head tube has positive length across the slider (63–66°): K sits below H', [63, 63.5, 64, 64.5, 65, 65.5, 66].every(h => { const p = M.layout(h).p; return p.H[1] - p.K[1] > 40; }));

// ---- 3. Every lesson question's key (A10) ----
const QQ = Q.QUESTIONS;
const right = id => { const x = QQ[id]; return x.type === 'choice' ? x.options.find(o => o.correct).text : x.type === 'multi' ? x.options.filter(o => o.correct).map(o => o.text).sort().join(' | ') : x.type === 'fields' ? x.fields.map(f => f.answer).join(',') : x.answer; };
const KEY = {
  'pl-line-name': '↔RF', 'pl-segment': 'R̅B̅', 'pl-ray': '→BR', 'pl-collinear': 'H, K, S | P, Q, S | R, B, F', 'pl-plane': 'R, B, H', 'pl-intersect-lines': 'in one point, S', 'pl-intersect-planes': 'in a line, g', 'pl-axle-plane': 'in one point, R',
  'pl-two-points': 'exactly one', 'pl-line-in-plane': 'it lies in the frame plane', 'kc-pl-1': '↔PQ | ↔PS | ↔QS', 'kc-pl-2': 'infinitely many', 'kc-pl-3': 'in exactly one point',
  'sa-wheelbase': 1240, 'sa-front-centre': 800, 'sa-trail': 100, 'sa-algebra': '200,440', 'sa-percent': 35.5, 'sa-measure-head': 65, 'sa-classify': 'acute', 'sa-classify-2': 'straight', 'sa-angle-add': 135, 'sa-angle-missing': 59, 'sa-angle-algebra': '13,59',
  'kc-sa-1': 'obtuse', 'kc-sa-2': 790, 'kc-sa-3': 104,
  'ar-supp': 115, 'ar-comp': 25, 'ar-vertical': 65, 'ar-identify': 'vertical angles', 'ar-seat-comp': 14, 'ar-linear-eq': '20,65', 'ar-comp-eq': '20,25', 'ar-vert-eq': '20,65', 'ar-slacken': 116.5, 'kc-ar-1': 116, 'kc-ar-2': '∠5 and ∠8', 'kc-ar-3': '18,73',
  'pp-name-pair': 'alternate interior', 'pp-corresponding': 65, 'pp-alt-int': 65, 'pp-same-side': 115, 'pp-congruent': '∠1 and ∠5 | ∠2 and ∠7 | ∠3 and ∠6 | ∠4 and ∠5', 'pp-seat-alt': 76, 'pp-prove': 'alternate interior angles are equal, so the lines are parallel', 'pp-not-parallel': 'no',
  'pp-converse-eq': 30, 'pp-perp': 90, 'pp-perp-transfer': 'are perpendicular', 'pp-perp-distance': 'B̅V̅ (the stack)', 'kc-pp-1': 65, 'kc-pp-2': 'corresponding angles are equal when lines are parallel', 'kc-pp-3': 116
};
const badKeys = Object.entries(KEY).filter(([id, w]) => !QQ[id] || (typeof w === 'number' ? !near(right(id), w) : String(right(id)) !== String(w))).map(([id]) => [id, QQ[id] && right(id)]);
ok(`Every one of the spec’s ${Object.keys(KEY).length} graded lesson questions has the A10 answer`, badKeys.length === 0, badKeys);
ok('The lab has exactly the spec’s graded lesson questions (A7, with ar-why as the written response), no more', Object.keys(QQ).sort().join() === Object.keys(KEY).sort().join() && !QQ['ar-why'], Object.keys(QQ).filter(k => !(k in KEY)));
const trapVals = id => { const x = QQ[id]; return x.type === 'number' ? x.traps.map(t => t.value) : x.type === 'fields' ? x.fields.map(f => f.traps.map(t => t.value)) : []; };
const TRAPS = { 'sa-wheelbase': [360, 440], 'sa-front-centre': [1680], 'sa-trail': [2580, 1340], 'sa-percent': [55], 'sa-measure-head': [115], 'sa-angle-add': [17], 'sa-angle-missing': [149], 'kc-sa-2': [1660], 'kc-sa-3': [14],
  'ar-supp': [25, 65], 'ar-comp': [115], 'ar-vertical': [115], 'ar-seat-comp': [104], 'ar-slacken': [113.5], 'kc-ar-1': [26], 'pp-corresponding': [115], 'pp-alt-int': [115], 'pp-same-side': [65], 'pp-seat-alt': [104], 'pp-perp': [65], 'pp-converse-eq': [40 / 3], 'kc-pp-1': [115], 'kc-pp-3': [64] };
const badTraps = Object.entries(TRAPS).filter(([id, ws]) => ws.length !== trapVals(id).length || !ws.every(w => trapVals(id).some(v => near(v, w, 1e-9)))).map(([id]) => [id, trapVals(id)]);
ok('Every numeric trap the spec lists (A10) is in the lab, and no others', badTraps.length === 0, badTraps);
const FT = { 'sa-algebra': [[248, 296], [200]], 'sa-angle-algebra': [[104 / 7, 117 / 7], [13]], 'ar-linear-eq': [[-5, 35 / 4], [20]], 'ar-comp-eq': [[85 / 2], [20]], 'ar-vert-eq': [[85 / 3], [20]], 'kc-ar-3': [[36], []] };
const badFT = Object.entries(FT).filter(([id, want]) => !want.every((ws, i) => ws.length === trapVals(id)[i].length && ws.every(w => trapVals(id)[i].some(v => near(v, w, 1e-9))))).map(([id]) => [id, trapVals(id)]);
ok('Field traps (A10): sa-algebra x 248, 296 and RB 200; sa-angle-algebra x 104/7, 117/7 and 13; ar-linear-eq −5, 35/4 and 20; ar-comp-eq 85/2 and 20; ar-vert-eq 85/3 and 20; kc-ar-3 x 36', badFT.length === 0, badFT);
ok('Tick-all sets (A10): pl-collinear {RBF, PQS, HKS}; kc-pl-1 {↔PQ, ↔QS, ↔PS}; pp-congruent {(1,5), (4,5), (3,6), (2,7)}; each names its wrong option and every “missed one” set', ['pl-collinear', 'kc-pl-1', 'pp-congruent'].every(id => { const x = QQ[id], r = x.options.filter(o => o.correct).length; return x.setTraps.length === 2 ** r - 2 && x.setTraps.every(t => t.code === 'missed-one') && x.options.filter(o => !o.correct).every(o => o.code !== 'wrong'); }));
ok('Notation options carry words for screen readers (B5): ↔RF is “R F with a double-headed arrow”', QQ['pl-line-name'].options.find(o => o.correct).said === 'R F with a double-headed arrow' && QQ['pl-ray'].options.every(o => o.said) && QQ['kc-pl-1'].options.every(o => o.said));

// ---- 4. Every question is well-formed, accepts its own answer, and no trap equals it ----
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
const A8_SPEC = ['segment-line', 'ray-line', 'ray-order', 'collinear-plane', 'intersection-dim', 'postulate-count', 'line-in-plane', 'missed-one', 'segment-subtract', 'segment-add-wrong', 'segment-part', 'const-dropped', 'sign-error', 'x-not-length', 'x-not-angle', 'wrong-whole',
  'protractor-scale', 'classify-wrong', 'straight-obtuse', 'angle-subtract', 'angle-add-wrong', 'complement-for-supplement', 'supplement-for-complement', 'same-angle', 'vertical-supp', 'vertical-for-linear', 'linear-for-vertical', 'direction-slack', 'pair-name', 'pair-supp-wrong',
  'same-side-congruent', 'reason-wrong', 'close-enough', 'perp-guess', 'perp-parallel-swap', 'perp-shortest'];
ok('The misconception list is exactly the spec’s 36 codes (A8)', [...A8].sort().join() === A8_SPEC.slice().sort().join() && A8_SPEC.length === 36);
ok('Every A8 code is in one of the report’s slip groups (B4)', A8_SPEC.every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))) && Object.keys(Q.SLIP_GROUPS).length === 6);
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (/undefined|NaN|\[object/.test(x.prompt + x.solution + x.hints.join())) bad.push('text has undefined/NaN');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); for (const t of x.traps || []) { codes.push(t.code); if (V.checkNumber(x, String(t.value)).correct) bad.push('trap = answer ' + t.value); if (V.checkNumber(x, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); } }
  else if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); for (const f of x.fields) for (const t of f.traps || []) { codes.push(t.code); if (V.checkNumber(f, String(t.value)).correct) bad.push('trap = answer'); if (V.checkNumber(f, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); } }
  else if (x.type === 'choice') { if (x.options.filter(o => o.correct).length !== 1 || x.options.length < 2) bad.push('one right'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); if (!V.checkChoice(x.options, x.options.find(o => o.correct).id).correct) bad.push('own answer'); }
  else if (x.type === 'multi') { const mine = x.options.filter(o => o.correct).map(o => o.id); if (!mine.length || !V.checkMulti(x.options, mine, x.setTraps).correct) bad.push('own answer'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); for (const t of x.setTraps || []) { codes.push(t.code); if (t.ids.join() === mine.join() || V.checkMulti(x.options, t.ids, x.setTraps).code !== t.code) bad.push('set trap'); } }
  else bad.push('type ' + x.type);
  const unknown = codes.filter(c => !A8.has(c));
  if (unknown.length) bad.push('codes not in A8: ' + unknown.join(','));
  return bad.length ? `${where} ${id}: ${bad.join('; ')}` : null;
}
const problems = Object.entries(QQ).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
ok(`All ${Object.keys(QQ).length} lesson questions are well-formed, accept their own answer, every trap is reached with its code, and every code is in A8`, problems.length === 0, problems.slice(0, 6));
const SAMPLE = 400, pProblems = [];
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < SAMPLE; n++) { const X = P.questions(n); for (const id of P.ids) { const r = X[id] ? checkQ(id, X[id], `${mid} sheet ${n}`) : `${mid} sheet ${n}: ${id} missing`; if (r) pProblems.push(r); } }
ok(`Practice: ${SAMPLE} seeded sheets per lesson (${SAMPLE * 4} sheets), every question well-formed and accepting its own answer`, pProblems.length === 0, pProblems.slice(0, 6));
ok('Practice ids don’t collide with lesson or final ids, and every lesson has a set of 24', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)) && Q.MISSIONS.every(m => Q.PRACTICE[m.id] && Q.PRACTICE[m.id].count === M.PRACTICE_COUNT));
const fProblems = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round ' + r); if (x) fProblems.push(x); } }
ok('Final: all 12 items in all four rounds are well-formed, accept their own answer, and no trap equals it', fProblems.length === 0, fProblems.slice(0, 6));
ok('Final: pass mark 10 of 12 on the first try; 12 items, three per lesson, one per skill; round 5 repeats round 1', Q.PASS_MARK === 10 && Q.FINAL_IDS.length === 12 && new Set(Object.values(Q.FINAL_SKILL)).size === 12 && Object.values(Q.TOPICS).every(ids => ids.filter(i => Object.values(Q.FINAL_SKILL).includes(i)).length === 3) && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief);

// ---- 5. Practice generator rules (A6 item 9, A10) ----
let combos = 0, comboBad = 0;
for (let h = 63; h <= 66; h++) for (let s = 74; s <= 77; s++) for (let rc = 430; rc <= 450; rc += 5) for (let fc = 780; fc <= 820; fc += 5) for (let dn = 40; dn <= 50; dn++) {
  const d = M.derive({ head: h, seat: s, rc, fc, trail: 100, down: dn }); combos++;
  if (!(d.wheelbase < 1300 && d.seatDown > 0 && Number.isInteger(d.seatDown) && d.seatDown === 180 - s - dn && Number.isInteger(d.headSupp))) comboBad++;
}
ok('All 7,920 chart-sheet combinations give whole-number answers with the wheelbase under 1,300 mm (A6, A10)', combos === 7920 && comboBad === 0, { combos, comboBad });
const rulesBad = [];
for (let n = 0; n < 1000; n++) {
  const c = M.chartSheet(n), b = c.b;
  if (!(b.head >= 63 && b.head <= 66 && b.seat >= 74 && b.seat <= 77 && b.rc >= 430 && b.rc <= 450 && b.rc % 5 === 0 && b.fc >= 780 && b.fc <= 820 && b.fc % 5 === 0 && b.trail >= 92 && b.trail <= 106 && b.down >= 40 && b.down <= 50)) rulesBad.push('chart ' + n);
  const a = M.angleSheet(n), x = AN.linearPairX(3, a.c1, 5, a.c2);
  if (!(a.head >= 63 && a.head <= 66 && a.seat >= 74 && a.seat <= 77 && x.int && x.eq(a.x) && x.mul(3).add(a.c1).eq(a.head) && x.mul(5).add(a.c2).eq(180 - a.head) && a.c1 > 0 && a.c2 > 0)) rulesBad.push('angle ' + n);
  const t = M.transversalSheet(n), xp = AN.linearPairX(t.k, t.c + t.head, 0, 0);
  if (!(t.head >= 63 && t.head <= 66 && t.seat >= 74 && t.seat <= 77 && xp.int && xp.mul(t.k).add(t.c).add(t.head).eq(180) && AN.pairName(...t.pair) !== 'none')) rulesBad.push('transversal ' + n);
  const p = M.planeSheet(n), letters = Object.values(p.map);
  if (!(new Set(letters).size === 14 && letters.every(l => /^[A-Z]$/.test(l)) && p.sets.filter(s => s.right).length === 3 && p.sets.length === 4)) rulesBad.push('plane ' + n);
}
ok('1,000 seeded sheets of each kind keep the rules: chart numbers inside the ranges, angle equations with a whole x landing on the head angle, a same-side x that makes r ∥ g, a named pair, and unique random letters with three collinear sets and one not', rulesBad.length === 0, rulesBad.slice(0, 6));
// The relettered sheet's collinear sets really are collinear under the new letters.
const relBad = [];
for (let n = 0; n < 200; n++) { const p = M.planeSheet(n), inv = Object.fromEntries(Object.entries(p.map).map(([k, v]) => [v, k])); if (!p.sets.every(s => M.collinear(s.pts.map(l => inv[l])) === s.right)) relBad.push(n); }
ok('Relettered drawing sheets: every “collinear” option is checked against the original drawing', relBad.length === 0, relBad.slice(0, 5));

// ---- 6. The final's four rounds (A9, A10) ----
const RV = {
  A: { bike: 'P2', chart: [66, 77, 435, 795, 1230, 95, 1325, 44], name: 'a segment', inter: 'in a line', post: 'exactly one line', seg: 1230, segTrap: 360, cls: 'obtuse', clsV: 114, add: 59, addTrap: 147, supp: 114, suppTrap: 24, vert: 66, vertTrap: 114, eq: 20, eqTrap: -4, tn: 1, tr: 66, trTrap: 114, par: 30, parTrap: 14, perp: 13, perpTrap: 103 },
  B: { bike: 'P3', chart: [63, 77, 445, 820, 1265, 104, 1369, 46], name: 'a line', inter: 'in one point', post: 'exactly one plane', seg: 820, segTrap: 1710, cls: 'right', clsV: 90, add: 57, addTrap: 149, supp: 117, suppTrap: 27, vert: 63, vertTrap: 117, eq: 19, eqTrap: -8, tn: 3, tr: 117, trTrap: 63, par: 25, parTrap: 11.5, perp: 13, perpTrap: 103 },
  C: { bike: 'P4', chart: [64, 75, 430, 790, 1220, 98, 1318, 45], name: 'a ray', inter: 'in one point', post: 'infinitely many planes', seg: 98, segTrap: 1318, cls: 'acute', clsV: 64, add: 60, addTrap: 150, supp: 116, suppTrap: 26, vert: 64, vertTrap: 116, eq: 18, eqTrap: -8, tn: 4, tr: 64, trTrap: 116, par: 40, parTrap: 14, perp: 15, perpTrap: 105 },
  D: { bike: 'P5', chart: [65, 74, 450, 810, 1260, 92, 1352, 47], name: 'a line', inter: 'in no point: they don’t meet', post: 'the whole line lies in 𝒫', seg: 450, segTrap: 2070, cls: 'straight', clsV: 180, add: 59, addTrap: 153, supp: 115, suppTrap: 25, vert: 65, vertTrap: 115, eq: 21, eqTrap: -4, tn: 2, tr: 115, trTrap: 65, par: 25, parTrap: 15, perp: 16, perpTrap: 106 }
};
const roundBad = [];
M.ROUNDS.forEach((R0, i) => {
  const W = RV[R0.id], R = M.round(R0), d = R.d, X = Q.finalQuestions(i + 1), fails = [];
  if (R0.bike !== W.bike || [R0.head, R0.seat, R0.rc, R0.fc, d.wheelbase, R0.trail, d.groundPS, R0.down].join() !== W.chart.join()) fails.push('chart');
  const rg = M.RANGE; if (!(R0.head >= rg.head[0] && R0.head <= rg.head[1] && R0.seat >= rg.seat[0] && R0.seat <= rg.seat[1] && R0.rc >= rg.rc[0] && R0.rc <= rg.rc[1] && R0.fc >= rg.fc[0] && R0.fc <= rg.fc[1] && d.wheelbase <= rg.wb[1] && R0.trail >= rg.trail[0] && R0.trail <= rg.trail[1])) fails.push('outside the brief’s ranges');
  const opt = id => X[id].options.find(o => o.correct).text, tv = id => X[id].traps.map(t => t.value);
  if (opt('f-name') !== W.name || opt('f-intersect') !== W.inter || opt('f-postulate') !== W.post) fails.push('lesson 1 keys');
  if (X['f-segment'].answer !== W.seg || !tv('f-segment').includes(W.segTrap) || opt('f-classify') !== W.cls || M.CLASSIFY[R0.cls](R0) !== W.clsV || X['f-angle-add'].answer !== W.add || !tv('f-angle-add').includes(W.addTrap)) fails.push('lesson 2 keys');
  if (X['f-supp'].answer !== W.supp || !tv('f-supp').includes(W.suppTrap) || X['f-vertical'].answer !== W.vert || !tv('f-vertical').includes(W.vertTrap) || !near(X['f-eq'].answer, W.eq) || !tv('f-eq').some(v => near(v, W.eqTrap))) fails.push('lesson 3 keys');
  if (R0.trans !== W.tn || X['f-transversal'].answer !== W.tr || !tv('f-transversal').includes(W.trTrap) || !near(X['f-parallel'].answer, W.par) || !tv('f-parallel').some(v => near(v, W.parTrap)) || X['f-perp'].answer !== W.perp || !tv('f-perp').includes(W.perpTrap)) fails.push('lesson 4 keys');
  const [p, c1, q, c2] = R0.eq; if (!(R.x.int && R.x.mul(p).add(c1).eq(R0.head) && R.x.mul(q).add(c2).eq(180 - R0.head))) fails.push('f-eq lands on the head angle');
  if (!(R.xp.int && R.xp.mul(R0.par[0]).add(R0.par[1]).add(R0.head).eq(180))) fails.push('f-parallel');
  if (fails.length) roundBad.push(R0.id + ': ' + fails.join(', '));
});
ok('Final rounds A–D (P2–P5): every A10 value, every key and every named trap, all inside the brief’s ranges', roundBad.length === 0, roundBad);

// ---- 7. Interactives' presets and the workbench ----
ok('Protractor presets (B3): the head angle, ∠RBT, ∠TBK, ∠BVH, with readouts 65, 76, 59, 90 from the model; the other scale is 180 − the reading', Lb.MEASURE_PRESETS.join() === 'PSH,RBT,TBK,BVH' && Lb.MEASURE_PRESETS.map(id => Lb.MEASURES.find(m => m.id === id).value).join() === '65,76,59,90' && Lb.MEASURES.every(m => m.value > 0 && m.value <= 180));
ok('Protractor readouts agree with the drawing (rendering only) for every angle it measures', Lb.MEASURES.every(m => near(ang(m.vertex, m.a, m.b), m.value, 1e-6)));
ok('Ruler lengths come from the model: RB 440, BF 800, RF 1240, PQ 1240, QS 100, PS 1340', Lb.RULES.map(r => r.len).join() === '440,800,1240,1240,100,1340');
ok('Head-angle slider presets 63, 64, 65, 66 (F2’s range) and every 0.5° step keeps ∠5 + ∠6 = 180 and from-vertical + ∠5 = 90', Lb.HEAD_PRESETS.join() === '63,64,65,66' && [63, 63.5, 64, 64.5, 65, 65.5, 66].every(h => { const A = AN.transversalAngles(h); return near(A[5] + A[6], 180) && near(AN.complement(h) + A[5], 90) && A[8] === h; }));
ok('Transversal presets (4, 5), (1, 5), (3, 5) are alternate interior, corresponding and same-side interior; the intern’s draft makes ∠1 = 64 and ∠5 = 65', Lb.PAIR_PRESETS.map(([a, b]) => AN.pairName(a, b)).join() === 'alternate interior,corresponding,same-side interior' && AN.transversalAngles(64, 65)[1] === 64 && AN.transversalAngles(64, 65)[5] === 65);
ok('The seat line as a second transversal: ∠RBT and the angle at Z are alternate interior, both 76; its pair 76/104', AN.pairName(4, 5) === 'alternate interior' && AN.transversalAngles(76)[4] === 76 && AN.transversalAngles(76)[5] === 76 && AN.transversalAngles(76)[2] === 104);
ok('The explorer lists every figure kind in A5 (points, lines, segments, rays, planes) with an accessible name', ['point', 'line', 'segment', 'ray', 'plane'].every(k => M.FIGURES.some(f => f.kind === k)) && M.FIGURES.every(f => f.said && f.text && f.what) && M.FIGURES.filter(f => f.kind === 'point').length === 14);
ok('Every workbench card has its simple and advanced parts', Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length));

// ---- 8. Disclaimers (A4, B6) ----
const src = ['drawing-board.js', 'logic/model.js', 'components/labs.js', 'components/sheet.js'].map(f => readFileSync(new URL(f, base), 'utf8')).join('\n');
const B6 = ['The studio, the bike and its numbers are fictional. The measurements are simplified, but they sit within the ranges real trail bikes use.', 'This isn’t advice on choosing, sizing or setting up a bike. Fit depends on the rider, so talk to a qualified bike shop or fitter.',
  'The drawing is a model: tubes are drawn as straight lines, the ground is flat and the bike is standing still, with no rider and no suspension movement.', 'Real bike brands and magazines are mentioned as context only. Mathlete isn’t affiliated with them.'];
ok('The four B6 disclaimer strings are the model’s, word for word', B6.join('|') === M.DISCLAIMERS.join('|') && B6.every(t => src.includes(t) || src.includes(t.replace(/’/g, '\\u2019'))));
ok('The studio’s name, Frame Studio (owner, 2026-12-03), appears once, as STUDIO', (src.match(/Frame Studio/g) || []).length === 1 && M.STUDIO === 'Frame Studio');

// ---- 9. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(a => a.id === 'drawing-board');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: an MTB lab at learning-lab/drawing-board/, home Segments and Angles, gameId drawing-board, replaces nothing', act && !act.sport && act.type === 'lab' && act.route === 'learning-lab/drawing-board/' && act.home === 'geo.segments-and-angles' && act.tracking.gameId === 'drawing-board' && act.status === 'live' && act.listed !== false);
ok('All 12 of the unit’s skills are practised and tracked', SKILLS.length === 12 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 12);
ok('Every question kind (lesson, practice, final) is mapped to skills', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === Object.keys(Q.questionKinds()).length);
ok('Each lesson’s questions practise only that lesson’s skills, and each final item exactly its one skill', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }) && Q.FINAL_IDS.every(id => [1, 2, 3, 4].every(r => Q.finalQuestions(r)[id].ideas.join() === Q.FINAL_SKILL[id])));
ok('Mission routes (B1): #plane #chart #angles #parallel, one per topic', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === Object.keys(Q.TOPICS).map((t, i) => t + '#' + ['plane', 'chart', 'angles', 'parallel'][i]).join() && Q.MISSIONS.map(m => m.id).join() === 'plane,chart,angles,parallel');
ok('Badges and lesson titles are the topic names (naming 2026-12-18)', Q.MISSIONS.map(m => m.badge).join() === 'Points, Lines, and Planes,Segments and Angles,Angle Relationships,Parallel and Perpendicular Lines' && Q.MISSIONS.every(m => m.title === m.badge && m.short === m.badge));
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));

// ---- 10. Option order (review finding 1): no final choice item keeps its right answer in one place every round ----
const rightAt = x => x.options.findIndex(o => o.correct);
ok('No final choice item shows its right answer in the same position in all four rounds', Q.FINAL_IDS.filter(id => Q.finalQuestions(1)[id].type === 'choice')
  .every(id => new Set([1, 2, 3, 4].map(r => rightAt(Q.finalQuestions(r)[id]))).size > 1));
ok('Across the final, the right answer is first in at most half the choice items', (xs => xs.filter(x => rightAt(x) === 0).length * 2 <= xs.length)([1, 2, 3, 4].flatMap(r => Object.values(Q.finalQuestions(r)).filter(x => x && x.type === 'choice'))));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

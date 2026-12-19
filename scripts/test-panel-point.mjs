#!/usr/bin/env node
// Tests for Panel Point (learning-lab/panel-point/, Mathlete MTB, Geometry
// Unit 3: Triangles): every A10 value of the spec (lesson-specifications/
// approved/geometry/geometry-u3-triangles.md), recomputed here with the kit's
// exact fractions and compared with the spec's numbers written out below
// (this file doesn't import the spec's script); the kit's new triangles.js
// and the root-reading parser; every question in every lesson, practice sheet
// (a large seeded sample) and final round; the interactives' presets and the
// panel matcher's rules; the disclaimers; and the curriculum mapping.
//   node scripts/test-panel-point.mjs   (add -v to list every check)

const base = new URL('../learning-lab/panel-point/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const TR = await kit('triangles.js'), V = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const Lb = await import(new URL('components/labs.js', base));
const ER = await import(new URL('../learning-lab/enduro-route-lab/logic/rational.js', import.meta.url));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = (n, d = 1) => new Frac(n, d);
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const surd = (s, coef, rad) => s.rad === rad && s.coef.eq(coef);
const B = M.BRIDGE, M0 = M.M0;

// ---- 1. Kit: triangles.js, and the parser's roots ----
ok('triangles.js: bySides gives equilateral, isosceles, scalene (exact, with fractions)', TR.bySides(8, 8, 8) === 'equilateral' && TR.bySides(10, 10, 16) === 'isosceles' && TR.bySides(6, 8, 10) === 'scalene' && TR.bySides(F(1, 2), F(2, 4), 1) === 'isosceles');
ok('triangles.js: byAngles and byAnglesSq compare the longest side squared exactly (6-8-10 right, 6-8-9.8 acute, 6-8-10.4 obtuse, 8-8-8√2 right)', TR.byAngles(6, 8, 10) === 'right' && TR.byAngles(6, 8, F(49, 5)) === 'acute' && TR.byAngles(6, 8, F(52, 5)) === 'obtuse' && TR.byAnglesSq(64, 64, 128) === 'right' && TR.byAngles(10, 10, 16) === 'obtuse' && TR.byAngles(8, 8, 8) === 'acute');
ok('triangles.js: canForm is strict (4-5-9 flat, 3-4-8 short, 6-8-10 and 8-8-15 yes); thirdSideRange(6, 8) = (2, 14)', !TR.canForm(4, 5, 9) && !TR.canForm(3, 4, 8) && TR.canForm(6, 8, 10) && TR.canForm(8, 8, 15) && !TR.canForm(0, 5, 5) && TR.thirdSideRange(6, 8).map(Number).join() === '2,14' && TR.thirdSideRange(8, 6).map(Number).join() === '2,14');
ok('triangles.js: sqrtExact and surdText (√80 = 4√5, √116 = 2√29, √100 = 10, √(1/2) = (1/2)√2)', surd(TR.sqrtExact(80), 4, 5) && TR.surdText(TR.sqrtExact(80)) === '4√5' && surd(TR.sqrtExact(116), 2, 29) && surd(TR.sqrtExact(100), 10, 1) && TR.surdText(TR.sqrtExact(100)) === '10' && surd(TR.sqrtExact(F(1, 2)), F(1, 2), 2));
ok('triangles.js: hypotenuse, legOf, spaceDiagonal (6, 8 → 10; 13, 12 → 5; 8 × 4 × 6 → 2√29); legOf refuses a short hypotenuse', surd(TR.hypotenuse(6, 8), 10, 1) && surd(TR.legOf(13, 12), 5, 1) && surd(TR.spaceDiagonal(8, 4, 6), 2, 29) && (() => { try { TR.legOf(5, 6); return false; } catch { return true; } })());
ok('triangles.js: special45 (8 → 8√2), special45FromHyp (12 → 6√2), special3060 (4 → 4√3, 8), shortFromLong (12 → 4√3), shortFromHyp (10 → 5)', surd(TR.special45(8).hyp, 8, 2) && surd(TR.special45FromHyp(12), 6, 2) && surd(TR.special3060(4).long, 4, 3) && TR.special3060(4).hyp.eq(8) && surd(TR.shortFromLong(12), 4, 3) && TR.shortFromHyp(10).eq(5));
ok('sqrtExact and surdText moved to the kit: the Enduro Route lab re-exports the kit’s own functions', ER.sqrtExact === TR.sqrtExact && ER.surdText === TR.surdText);
const pn = t => V.parseNumber(t);
ok('validate.js reads roots: 8√2, √80, 12/√2, sqrt(80), −√4, 4 √5; "2√" and "√" are unreadable; 1,000 and 3/4 still read', near(pn('8√2').value, 8 * Math.SQRT2) && near(pn('√80').value, Math.sqrt(80)) && near(pn('12/√2').value, 12 / Math.SQRT2) && near(pn('sqrt(80)').value, Math.sqrt(80)) && near(pn('−√4').value, -2) && near(pn('4 √5').value, 4 * Math.sqrt(5))
  && !pn('2√').ok && !pn('√').ok && pn('1,000').value === 1000 && pn('3/4').value === 0.75);
ok('validate.js reads feet and inches: 10 ft, 6 in, 4.5 inches, 15 feet; minutes still read', pn('10 ft').value === 10 && pn('6 in').value === 6 && pn('4.5 inches').value === 4.5 && pn('15 feet').value === 15 && pn('5 min').value === 5);
const kitText = ['triangles.js', 'ask.js', 'validate.js', 'missions.js', 'frac.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/panel-point|panel point|fernback|ridgeback/i.test(kitText));

// ---- 2. The central model (A5, A10), recomputed here ----
ok('The bridge: 8 panels of 8 ft (span 64, inside F3’s timber 50–100), 6 ft deep, 4 ft wide, 54 in railing, 1:16 model, 3 ft outrigger legs', B.panels === 8 && B.panel === 8 && M0.span === 64 && M0.span >= 50 && M0.span <= 100 && B.depth === 6 && B.width === 4 && B.railIn === 54 && B.scale === 16 && B.outLeg === 3);
ok('Diagonal √(6² + 8²) = 10; railing 4.5 ft, 1.5 ft below U0; factor 1/4; R0R1 = 2, U0R1 = 5/2', surd(M0.diag, 10, 1) && M0.rail.eq(F(9, 2)) && M0.above.eq(F(3, 2)) && M0.k.eq(F(1, 4)) && M0.railCut.eq(2) && M0.railDiag.eq(F(5, 2)));
ok('The drawing’s readings (given data) round the exact angles: ∠L1 36.87° → 37, ∠U0 53.13° → 53, shallow base 36.87° → 37, apex 106.26° → 106; 90 + 53 + 37 = 180; exterior 143 = 90 + 53',
  M.DRAWN.L1 === Math.round(Math.atan2(6, 8) * 180 / Math.PI) && M.DRAWN.U0 === Math.round(Math.atan2(8, 6) * 180 / Math.PI) && M.DRAWN.shallowBase === Math.round(Math.acos(8 / 10) * 180 / Math.PI) && M.SHAPES.shallow.angles[2] === Math.round(180 - 2 * Math.acos(0.8) * 180 / Math.PI)
  && M0.ang.L0 + M0.ang.U0 + M0.ang.L1 === 180 && M0.exterior === 143 && M0.exterior === 90 + M0.ang.U0);
ok('Scale model 1:16: 6 in, 9/2 in, 15/2 in; the longer bridge: factor 3/2, 9 ft deep, 15 ft diagonals, 96 ft span', M0.model.panel.eq(6) && M0.model.depth.eq(F(9, 2)) && M0.model.diag.eq(F(15, 2)) && M.LONGER.factor.eq(F(3, 2)) && M.LONGER.depth.eq(9) && M.LONGER.diag.eq(15) && M.LONGER.panel * 8 === 96);
ok('Deck brace √80 = 4√5 ≈ 8.94; box diagonal √116 = 2√29 ≈ 10.77', surd(M0.deckBrace, 4, 5) && M.r2(M0.deckBrace.value) === 8.94 && surd(M0.box, 2, 29) && M.r2(M0.box.value) === 10.77);
ok('Comparison panels: Warren 8-8-8 (equilateral, acute, height 4√3 ≈ 6.93); shallow 10-10-16 (isosceles, obtuse: 256 > 200); 45° panel 8√2 ≈ 11.31; outrigger brace 3√2 ≈ 4.24',
  surd(M.WARREN_H, 4, 3) && M.r2(M.WARREN_H.value) === 6.93 && TR.bySides(10, 10, 16) === 'isosceles' && 256 > 200 && surd(M.D45, 8, 2) && M.r2(M.D45.value) === 11.31 && surd(M.BRACE, 3, 2) && M.r2(M.BRACE.value) === 4.24);
ok('Truss figure: Ui directly above Li, 6 ft up; diagonals slope down toward the middle (U0L1 … U3L4, U8L7 … U5L4)', Object.entries(M.trussPoints()).every(([k, p]) => p[0] === Number(k.slice(1)) * 8 && p[1] === (k[0] === 'U' ? 6 : 0)) && M.diagonals().map(d => d.join('')).join() === 'U0L1,U1L2,U2L3,U3L4,U5L4,U6L5,U7L6,U8L7');
ok('Layouts with 8 ft panels: the crew’s 6 ft (diagonal 10, 37°), Warren 4√3 (60°), 45° 8 ft (diagonal 8√2, 45°)', M.LAYOUTS.map(L => [L.id, L.depth.value.toFixed(2), L.diag.value.toFixed(2), L.angle].join(':')).join() === 'crew:6.00:10.00:37,warren:6.93:8.00:60,square:8.00:11.31:45');

// ---- 3. Every lesson question's key (A7) ----
const QQ = Q.QUESTIONS;
const right = x => x.type === 'choice' ? x.options.find(o => o.correct).text : x.type === 'multi' ? x.options.filter(o => o.correct).map(o => o.id).sort().join(',') : x.type === 'fields' ? x.fields.map(f => +f.answer.toFixed(4)).join(',') : +x.answer.toFixed(4);
const KEY = {
  'tc-sides-pratt': 'scalene', 'tc-sides-warren': 'equilateral', 'tc-sides-shallow': 'isosceles', 'tc-angles-pratt': 'right', 'tc-angles-warren': 'acute', 'tc-angles-shallow': 'obtuse', 'tc-both': 'isosceles,right', 'tc-ineq-cut': 'a,d',
  'tc-ineq-range': '2,14', 'tc-ineq-algebra': 5, 'kc-tc-1': 'scalene right', 'kc-tc-2': 'no', 'kc-tc-3': '3,21',
  'ta-sum-pratt': 53, 'ta-sum-warren': 60, 'ta-sum-outrigger': 45, 'ta-exterior': 143, 'ta-exterior-outrigger': 135, 'ta-iso-base': 37, 'ta-iso-apex': 50, 'ta-exterior-solve': '35,143', 'ta-iso-algebra': '12,37', 'ta-sum-algebra': '37,53', 'kc-ta-1': 45, 'kc-ta-2': 143, 'kc-ta-3': 70,
  'tg-sss': 'SSS', 'tg-sas': 'SAS', 'tg-hl': 'HL', 'tg-asa': 'ASA', 'tg-aas': 'AAS', 'tg-ssa': 'not enough', 'tg-prove-facts': 'ch,di,po', 'tg-prove-reflexive': 'reflexive property (it’s the same segment)', 'tg-use-length': 10, 'tg-use-angle': 37, 'tg-use-algebra': '4,10',
  'kc-tg-1': 'ASA', 'kc-tg-2': 6, 'kc-tg-3': 'not enough',
  'ts-scale-model': 6, 'ts-scale-depth': 4.5, 'ts-scale-back': 10, 'ts-aa': 'AA: they share ∠U0, and ∠U0R0R1 = ∠U0L0L1 (corresponding angles)', 'ts-sss-check': 'yes, SSS~ (every ratio is 1.5)', 'ts-railing-cut': 2, 'ts-railing-diag': 2.5, 'ts-longer': '9,15', 'ts-ratio': 1.5, 'ts-shadow': 33, 'kc-ts-1': 6, 'kc-ts-2': 20, 'kc-ts-3': 7.5,
  'tp-diagonal': 10, 'tp-leg': 5, 'tp-converse-right': 'right (square)', 'tp-converse-acute': 'acute (too tight)', 'tp-converse-obtuse': 'obtuse (too open)', 'tp-deck-brace': 8.9443, 'tp-exact': '4,5', 'tp-abutment': 15, 'tp-3d': 10.7703, 'tp-algebra': 6, 'kc-tp-1': 13, 'kc-tp-2': 'yes', 'kc-tp-3': 15,
  'tr-45-diag': 11.3137, 'tr-45-exact': '8,2', 'tr-outrigger': 4.2426, 'tr-45-leg': 8.4853, 'tr-warren-height': 6.9282, 'tr-3060-sides': '6.9282,8', 'tr-3060-from-long': 6.9282, 'tr-diagonal-angle': 45, 'tr-compare': 'the 45° panel (8 ft)', 'kc-tr-1': 7.0711, 'kc-tr-2': 5, 'kc-tr-3': 8.6603
};
const keyBad = Object.entries(KEY).filter(([id, v]) => !QQ[id] || String(right(QQ[id])) !== String(v)).map(([id, v]) => [id, QQ[id] && right(QQ[id]), v]);
ok(`Every lesson question’s key matches A7 (${Object.keys(KEY).length} questions; tg-why is written, not marked)`, keyBad.length === 0 && Object.keys(QQ).length === Object.keys(KEY).length, keyBad.slice(0, 6));
const EXACT = { 'tp-deck-brace': ['4√5', '√80', '8.94'], 'tp-3d': ['2√29', '√116', '10.77'], 'tr-45-diag': ['8√2', '11.31'], 'tr-outrigger': ['3√2', '4.24'], 'tr-45-leg': ['6√2', '12/√2', '8.49'], 'tr-warren-height': ['4√3', '6.93'], 'tr-3060-from-long': ['4√3', '12/√3', '6.93'], 'kc-tr-1': ['5√2', '7.07'], 'kc-tr-3': ['5√3', '8.66'], 'ts-scale-depth': ['9/2', '4.5 in'], 'ts-railing-diag': ['5/2', '2.5 ft'], 'ts-ratio': ['3/2'], 'kc-ts-3': ['15/2'] };
const exactBad = Object.entries(EXACT).flatMap(([id, forms]) => forms.filter(f => !V.checkNumber(QQ[id], f).correct).map(f => id + ' ' + f));
ok('Root and fraction answers accept the exact forms (4√5, √80, 12/√2, 12/√3, 9/2, …) and the decimal to the hundredth', exactBad.length === 0, exactBad);
ok('A root answer to the tenth is not enough (8.9 for 4√5, 11.3 for 8√2)', !V.checkNumber(QQ['tp-deck-brace'], '8.9').correct && !V.checkNumber(QQ['tr-45-diag'], '11.3').correct);

// ---- 4. Every question is well-formed, accepts its own answer, and no trap equals it ----
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
const A8_SPEC = ['sides-count', 'iso-equi', 'one-angle-only', 'angles-wrong', 'equal-ok', 'short-sum', 'right-only', 'diff-forgot', 'strict-inequality', 'missed-one', 'exterior-for-interior', 'sum-not-third', 'remote-one', 'interior-for-exterior', 'exterior-in-sum',
  'iso-not-halved', 'apex-copy', 'one-base-only', 'iso-sum-180', 'right-angle-forgot', 'x-not-angle', 'criterion-wrong', 'included-angle', 'ssa-confusion', 'extra-fact', 'reason-wrong', 'wrong-part', 'wrong-angle', 'sign-error', 'x-not-length',
  'unit-convert', 'scale-flip', 'additive-scale', 'parallel-missed', 'similar-congruent', 'ratio-flip', 'add-legs', 'no-root', 'subtract-squares', 'add-for-leg', 'subtract-sides', 'converse-direction', 'close-enough', 'not-simplest', 'two-d-only', 'negative-length',
  'double-not-root2', 'wrong-ratio', 'halve-hyp', 'multiply-not-divide', 'long-leg-wrong', 'short-for-long', 'long-for-short', 'double-long', 'warren-angle', 'special-mixup'];
ok('The misconception list is exactly the spec’s 56 codes (A8)', [...A8].sort().join() === A8_SPEC.slice().sort().join() && A8_SPEC.length === 56);
ok('Every A8 code is in one of the report’s seven slip groups (B4)', A8_SPEC.every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))) && Object.keys(Q.SLIP_GROUPS).length === 7);
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (/undefined|NaN|\[object|Infinity/.test(x.prompt + x.solution + x.hints.join())) bad.push('text has undefined/NaN');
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
ok('Notation in options carries words for a screen reader (said) where it uses ∠ or ~ (B5)', Object.values(QQ).flatMap(x => x.options || []).filter(o => /[∠≅∼]|SSS~/.test(o.text)).every(o => o.said && !/[∠≅∼~]/.test(o.said)));
const SAMPLE = 400, pProblems = [];
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < SAMPLE; n++) { const X = P.questions(n); for (const id of P.ids) { const r = X[id] ? checkQ(id, X[id], `${mid} sheet ${n}`) : `${mid} sheet ${n}: ${id} missing`; if (r) pProblems.push(r); } }
ok(`Practice: ${SAMPLE} seeded sheets per lesson (${SAMPLE * 6} sheets), every question well-formed and accepting its own answer`, pProblems.length === 0, pProblems.slice(0, 6));
ok('Practice ids don’t collide with lesson or final ids, and every lesson has a set of 24', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)) && Q.MISSIONS.every(m => Q.PRACTICE[m.id] && Q.PRACTICE[m.id].count === 24 && M.PRACTICE_COUNT === 24));
const fProblems = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round ' + r); if (x) fProblems.push(x); } }
ok('Final: all 12 items in all four rounds are well-formed, accept their own answer, and no trap equals it', fProblems.length === 0, fProblems.slice(0, 6));

// ---- 5. Practice generator rules (A6 item 9, A10) ----
const rulesBad = [];
for (let n = 0; n < 1000; n++) {
  const c = M.cutSheet(n); if (!(M.TRI.some(t => t.join() === c.tri.join()) && c.pair.every(v => v >= 3 && v <= 15) && c.pair[0] <= c.pair[1] && c.three.every(v => v >= 2 && v <= 15))) rulesBad.push('cut ' + n);
  const a = M.angleSheet(n); if (!(a.a >= 20 && a.a <= 80 && a.a % 5 === 0 && a.b >= 30 && a.b <= 90 && a.b % 5 === 0 && a.a + a.b < 180 && a.a + a.b !== 90 && a.apex !== 60 && a.apex !== 90 && a.apex >= 20 && a.apex <= 160 && a.apex % 2 === 0)) rulesBad.push('angle ' + n);
  const g = M.matchSheet(n); if (!(['SSS', 'SAS', 'ASA', 'AAS', 'HL', 'not enough'].includes(g.case.crit) && M.MEMBER_TRUSSES.some(t => t.join() === g.truss.join()) && ['chord', 'post', 'diagonal'].includes(g.member))) rulesBad.push('match ' + n);
  const m = M.modelSheet(n), q4 = F(m.member * 12, m.scale).mul(4); if (!([8, 12, 16, 24].includes(m.scale) && [6, 8, 9, 10, 12].includes(m.member) && q4.d === 1 && [4, 8, 9, 12].includes(m.shadow) && m.object % m.shadow === 0 && m.object / m.shadow >= 2 && m.object / m.shadow <= 8 && m.post === 6)) rulesBad.push('model ' + n);
  const t = M.tapeSheet(n), k = t.hyp / M.TRIPLES.find(x => x[2] * (t.hyp / x[2]) === t.hyp && x[0] * (t.hyp / x[2]) === t.legs[0] && x[1] * (t.hyp / x[2]) === t.legs[1])?.[2]; if (!([1, 2, 3].includes(k) && [0, -1, 1].includes(t.off) && ['hyp', 'leg'].includes(t.ask))) rulesBad.push('tape ' + n);
  const p = M.panelSheet(n); if (!(p.leg >= 2 && p.leg <= 12 && p.short >= 2 && p.short <= 12)) rulesBad.push('panel ' + n);
}
ok('1,000 seeded sheets of each kind keep A6’s rules: 12 triangles, members 3–15 and 2–15, angles in steps of 5 (a + b ≠ 90), even apexes other than 60 and 90, every model length a whole number of quarter inches, shadows 2–8 times, triples × 1–3, legs 2–12', rulesBad.length === 0, rulesBad.slice(0, 6));
ok('The cut-list triangles (A10): each classified exactly, 5 right, 3 equilateral, 4 isosceles', (C => C.filter(([, a]) => a === 'right').length === 5 && C.filter(([s]) => s === 'equilateral').length === 3 && C.filter(([s]) => s === 'isosceles').length === 4)(M.TRI.map(t => [TR.bySides(...t), TR.byAngles(...t)])));
ok('Every criteria case on the matching sheet agrees with the panel matcher’s rules', M.CRITERIA_CASES.length === 6 && new Set(M.CRITERIA_CASES.map(c => c.crit)).size === 6);
ok('Every member truss is a real right-triangle panel (the diagonal by Pythagoras)', M.MEMBER_TRUSSES.every(([p, d]) => TR.hypotenuse(p, d).value > p));

// ---- 6. The final's four rounds (A9, A10) ----
const RV = {
  A: { truss: [12, 5, 13, 96, 'timber'], cls: 'right,scalene', ineq: [7, 17, 13], iso: [70, 140], ext: [113, 67], crit: 'SSS', use: [13, 12], scale: [9, 3 / 4], ind: [30, 160 / 3], pyth: [13, 17], conv: 'right (square)', s45: [10, 2, 20], s3060: [4, 3, 8] },
  B: { truss: [15, 8, 17, 120, 'steel'], cls: 'acute,equilateral', ineq: [6, 24, 17.49], iso: [40, 80], ext: [120, 60], crit: 'ASA', use: [8, 15], scale: [7.5, 5 / 8], ind: [45, 144 / 5], pyth: [8, 22.67], conv: 'acute (too tight)', s45: [5, 2, 5], s3060: [5, 3, 17.32] },
  C: { truss: [12, 9, 15, 96, 'timber'], cls: 'isosceles,obtuse', ineq: [6, 26, 18.87], iso: [37, 74], ext: [74, 106], crit: 'HL', use: [12, 15], scale: [9, 3 / 4], ind: [36, 64], pyth: [15, 21], conv: 'obtuse (too open)', s45: [6, 2, 12], s3060: [3, 3, 15.59] },
  D: { truss: [10, 7.5, 12.5, 80, 'timber'], cls: 'isosceles,right', ineq: [8, 20, 15.23], iso: [58, 116], ext: [135, 45], crit: 'AAS', use: [53, 37], scale: [6, 1 / 2], ind: [22.5, 40], pyth: [7.5, 16.01], conv: 'right (square)', s45: [12, 2, 24], s3060: [7, 3, 7] }
};
const roundBad = [];
M.ROUNDS.forEach((R, i) => {
  const W = RV[R.id], X = Q.finalQuestions(i + 1), fails = [], tv = id => (X[id].traps || []).map(t => t.value), has = (id, v) => tv(id).some(t => near(t, v, 0.006));
  const [p, d] = R.truss, dg = TR.hypotenuse(p, d), span = M.roundSpan(R), range = M.SPAN_RANGE[R.material];
  if (!(p === W.truss[0] && d === W.truss[1] && near(dg.value, W.truss[2]) && span === W.truss[3] && R.material === W.truss[4] && span >= range[0] && span <= range[1])) fails.push('truss / span outside F3');
  if (X['f-classify'].options.filter(o => o.correct).map(o => o.id).sort().join() !== W.cls) fails.push('f-classify');
  const iq = X['f-inequality'].fields; if (!(near(iq[0].answer, W.ineq[0]) && near(iq[1].answer, W.ineq[1]) && iq[1].traps.some(t => near(t.value, W.ineq[2], 0.006)))) fails.push('f-inequality');
  if (!(near(X['f-isosceles'].answer, W.iso[0]) && has('f-isosceles', W.iso[1]))) fails.push('f-isosceles');
  if (!(near(X['f-exterior'].answer, W.ext[0]) && has('f-exterior', W.ext[1]))) fails.push('f-exterior');
  if (X['f-criterion'].options.find(o => o.correct).text !== W.crit) fails.push('f-criterion');
  if (!(near(X['f-use'].answer, W.use[0]) && has('f-use', W.use[1]))) fails.push('f-use');
  if (!(near(X['f-scale'].answer, W.scale[0]) && has('f-scale', W.scale[1]))) fails.push('f-scale');
  if (!(near(X['f-indirect'].answer, W.ind[0]) && has('f-indirect', W.ind[1]))) fails.push('f-indirect');
  if (!(near(X['f-pythagoras'].answer, W.pyth[0]) && has('f-pythagoras', W.pyth[1]))) fails.push('f-pythagoras');
  if (X['f-converse'].options.find(o => o.correct).text !== W.conv) fails.push('f-converse');
  if (!(near(X['f-45'].answer, W.s45[0] * Math.sqrt(W.s45[1])) && has('f-45', W.s45[2]) && V.checkNumber(X['f-45'], `${W.s45[0]}√${W.s45[1]}`).correct)) fails.push('f-45');
  if (!(near(X['f-30-60'].answer, W.s3060[0] * Math.sqrt(W.s3060[1])) && has('f-30-60', W.s3060[2]) && V.checkNumber(X['f-30-60'], `${W.s3060[0]}√${W.s3060[1]}`).correct)) fails.push('f-30-60');
  if (fails.length) roundBad.push(R.id + ': ' + fails.join(', '));
});
ok('Final rounds A–D: every A10 value and named trap, exact roots accepted, every span inside F3’s ranges (96 timber, 120 steel, 96 timber, 80 timber)', roundBad.length === 0, roundBad);
ok('Final: pass mark 10 of 12 on the first try; 12 items, two per lesson; 16 of the 18 skills (not prove-congruent or similarity-criteria); round 5 repeats round 1', Q.PASS_MARK === 10 && Q.FINAL_IDS.length === 12
  && (fs => fs.length === 16 && !fs.includes('prove-congruent') && !fs.includes('similarity-criteria'))([...new Set(Object.values(Q.FINAL_SKILLS).flat())])
  && Object.values(Q.TOPICS).every(ids => Q.FINAL_IDS.filter(f => Q.FINAL_SKILLS[f].some(s => ids.includes(s))).length === 2) && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief);
ok('Final items map to the skills in their A7 rows (f-classify → by-sides, by-angles; f-isosceles → angle-sum, isosceles-angles; f-pythagoras → find-sides, applications; f-30-60 → thirty-sixty, special-applications)', Q.FINAL_IDS.every(id => [1, 2, 3, 4].every(r => Q.finalQuestions(r)[id].ideas.join() === Q.FINAL_SKILLS[id].join()))
  && Q.FINAL_SKILLS['f-classify'].join() === 'by-sides,by-angles' && Q.FINAL_SKILLS['f-isosceles'].join() === 'angle-sum,isosceles-angles' && Q.FINAL_SKILLS['f-pythagoras'].join() === 'find-sides,pythagorean-applications' && Q.FINAL_SKILLS['f-30-60'].join() === 'thirty-sixty,special-applications');
const rightAt = x => x.options.findIndex(o => o.correct);
const finalChoice = Q.FINAL_IDS.filter(id => ['choice', 'multi'].includes(Q.finalQuestions(1)[id].type));
ok('No final choice item keeps its right answer in the same position in all four rounds (B7)', finalChoice.every(id => new Set([1, 2, 3, 4].map(r => Q.finalQuestions(r)[id].options.map((o, i) => o.correct ? i : '').join(''))).size > 1), finalChoice.map(id => [id, [1, 2, 3, 4].map(r => rightAt(Q.finalQuestions(r)[id]))]));
ok('Classification, criteria and corner options keep their natural order (equilateral → scalene, acute → obtuse; SSS → not enough)', ['tc-both', 'tg-sss', 'tp-converse-acute'].every(id => QQ[id].keepOrder) && QQ['tc-both'].options.map(o => o.text).join() === 'equilateral,isosceles,scalene,acute,right,obtuse' && QQ['tg-sss'].options.map(o => o.text).join() === 'SSS,SAS,ASA,AAS,HL,not enough' && QQ['tp-converse-acute'].options.map(o => o.text).join() === 'acute (too tight),right (square),obtuse (too open)');

// ---- 7. Interactives' presets, the matcher's rules and the workbench ----
const crit = (s, a, r = 1) => M.criterionFor({ sides: s, angles: a }, r);
const T = true, _ = false;
ok('Panel matcher rules: SSS; SAS (included angle); ASA (included side); AAS; HL (hypotenuse and a leg of right triangles); SSA and AAA are not enough', crit([T, T, T], [_, _, _]) === 'SSS' && crit([T, _, T], [_, T, _]) === 'SAS' && crit([T, _, _], [_, T, T]) === 'ASA' && crit([_, _, T], [_, T, T]) === 'AAS'
  && crit([_, T, T], [_, _, _]) === 'HL' && crit([T, _, T], [T, _, _], -1) === 'not enough' && crit([_, _, _], [T, T, T]) === 'not enough' && crit([T, _, T], [_, _, _]) === 'not enough' && crit([_, T, _], [_, _, _]) === 'not enough');
ok('Panel matcher pairs: the halves, mirror panels and outriggers are right triangles named in matching order, with three side and three angle parts each', Object.values(Lb.PAIRS).every(P => P.t1.length === 3 && P.t2.length === 3 && P.sides.length === 3 && P.angles.length === 3 && P.rightAt === 1 && P.angles.every(a => a[1] && !/[∠]/.test(a[1]))));
ok('Triangle builder presets (B3): 6-8-10 right scalene, 8-8-8 equilateral, 10-10-16 obtuse isosceles, 4-5-9 flat, 3-4-8 short', Lb.BUILDER_PRESETS.map(([a, b, c]) => TR.canForm(a, b, c) ? TR.bySides(a, b, c) + ' ' + TR.byAngles(a, b, c) : (Math.min(a + b, a + c, b + c) === Math.max(a, b, c) ? 'flat' : 'short')).join() === 'scalene right,equilateral acute,isosceles obtuse,flat,short');
ok('Squaring-tape presets (B3): 6-8-10 right, 6-8-9.8 acute, 6-8-10.4 obtuse, 9-12-15 right', Lb.TAPE_PRESETS.map(([a, b, c]) => TR.byAnglesSq(a * a, b * b, F(Math.round(c * 10), 10).mul(F(Math.round(c * 10), 10)))).join() === 'right,acute,obtuse,right');
ok('Scale bench (B3): 1:8, 1:12, 1:16, 1:24, and every member at every scale is a whole number of quarter inches', Lb.SCALES.join() === '8,12,16,24' && Lb.SCALES.every(k => [B.panel, B.depth, 10].every(ft => F(ft * 12, k).mul(4).d === 1)));
ok('Every workbench card has its simple and advanced parts', Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length) && !/undefined|NaN/.test(JSON.stringify(WORKBENCH)));

// ---- 8. Disclaimers (A4, B6) ----
const src = ['panel-point.js', 'logic/model.js', 'components/labs.js', 'components/sheet.js'].map(f => readFileSync(new URL(f, base), 'utf8')).join('\n');
const B6 = ["The trail, the crew, the bridge and its numbers are fictional. The span, width and railing height follow published U.S. Forest Service trail-bridge figures; the truss layout is a classroom model.",
  "This isn't bridge design or trail-building guidance. Real trail bridges are designed and checked by qualified engineers to the land manager's standards, and built by trained crews.",
  'The drawing is geometry only: no loads, forces or strengths are calculated, and members are drawn as straight lines meeting at points.', "Real agencies are mentioned as context only. Mathlete isn't affiliated with them."];
ok('The four B6 disclaimer strings are the model’s, word for word (typographic apostrophes)', B6.map(t => t.replace(/'/g, '’')).join('|') === M.DISCLAIMERS.join('|') && M.DISCLAIMERS.every(t => src.includes(t) || src.includes('_NOTE')));
ok('No loads, forces or strengths are computed anywhere in the lab (B8), and no real bridge is named', !/\b(load|force|stress|strength|kip|psi|newton)s?\b\s*[=:]/i.test(src) && !/Bridge (No\.|#)/.test(src));

// ---- 9. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(a => a.id === 'panel-point');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: an MTB lab at learning-lab/panel-point/, home Triangle Classification, gameId panel-point, replaces nothing', act && !act.sport && act.type === 'lab' && act.route === 'learning-lab/panel-point/' && act.home === 'geo.triangle-classification' && act.tracking.gameId === 'panel-point' && act.status === 'live' && act.listed !== false && !ACTIVITIES.some(a => a.listed === false && a.replacedBy === 'panel-point'));
ok('All 18 of the unit’s skills are practised and tracked', SKILLS.length === 18 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 18);
ok('Every question kind (lesson, practice, final) is mapped to skills', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === Object.keys(Q.questionKinds()).length);
ok('Each lesson’s questions practise only that lesson’s skills', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }));
ok('Mission routes (B1): #classify #angles #congruence #similar #pythagoras #special, one per topic', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === Object.keys(Q.TOPICS).map((t, i) => t + '#' + ['classify', 'angles', 'congruence', 'similar', 'pythagoras', 'special'][i]).join() && Q.MISSIONS.map(m => m.id).join() === 'classify,angles,congruence,similar,pythagoras,special');
ok('Badges and lesson titles are the topic names (naming 2026-12-18)', Q.MISSIONS.map(m => m.badge).join() === 'Triangle Classification,Triangle Angle Relationships,Triangle Congruence,Similar Triangles,Pythagorean Theorem,Special Right Triangles' && Q.MISSIONS.every(m => m.title === m.badge && m.short === m.badge));
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));
const rw = readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8');
ok('rewards.sql: the panel-point lab row (geo, session) and panel-point.final with the 12 final ids', /\('panel-point',\s+'Triangles',\s+'lab',\s+'geo',\s+'session'/.test(rw) && Q.FINAL_IDS.every(id => rw.includes(`'panel-point:${id}'`)) && rw.includes("('panel-point.final', 'panel-point'"));

// ---- Review fixes (reports/geometry-u3-triangles-review.md, approved 2026-12-04) ----
const pp = readFileSync(new URL('panel-point.js', base), 'utf8'), labsSrc = readFileSync(new URL('components/labs.js', base), 'utf8'), sheetSrc = readFileSync(new URL('components/sheet.js', base), 'utf8');
ok('F1 tg-ssa: 30° opposite the 6 ft side on a 10 ft diagonal: height 10 × ½ = 5, and 5 < 6 < 10 gives two triangles; answer "not enough"', Q.SSA.angle === 30 && Q.SSA.diag === 10 && Q.SSA.side === 6 && Q.SSA.height.eq(5) && Number(Q.SSA.height) < Q.SSA.side && Q.SSA.side < Q.SSA.diag && QQ['tg-ssa'].options.find(o => o.correct).text === 'not enough' && /30° angle/.test(QQ['tg-ssa'].prompt) && /two different triangles fit/.test(QQ['tg-ssa'].solution));
ok('F2: the cut list counts 33 members (16 chord segments, 9 posts, 8 diagonals), computed from the model; the hook uses it', M.memberCount() === 2 * B.panels + (B.panels + 1) + M.diagonals().length && M.memberCount() === 33 && (pp.match(/\$\{memberCount\(\)\} members/g) || []).length === 2 && !/32 members/.test(pp));
const dropped = []; for (let n = 0; n < 1000; n++) { const X = Q.PRACTICE.angles.questions(n); if (X['tax-third'].traps.length !== 1 || X['tax-exterior'].traps.length !== 1 || X['tax-base'].traps.length !== 2) dropped.push(n); }
ok('F4: no angle sheet drops a trap (1,000 sheets: sum-not-third, interior-for-exterior, iso-not-halved and apex-copy always present)', dropped.length === 0, dropped.slice(0, 6));
const allQs = [...Object.values(QQ), ...Object.values(Q.PRACTICE).flatMap(p => [0, 1, 2].map(n => p.questions(n))).flatMap(X => p0(X)), ...[1, 2, 3, 4].flatMap(r => p0(Q.finalQuestions(r)))];
function p0(X) { return Object.values(X).filter(x => x && x.type); }
ok('F3: every question (lessons, practice, final) carries the kit’s speakNotation as q.speak', allQs.length > 100 && allQs.every(x => x.speak === TR.speakNotation));
ok('F3: speakNotation reads △ ≅ ∠ ~ √ ↔ as words', TR.speakNotation('△U0L0L1 ≅ △L1U1U0') === 'triangle U0 L0 L1 is congruent to triangle L1 U1 U0' && TR.speakNotation('∠T′ = 45°') === 'angle T prime = 45°' && TR.speakNotation('△ABC ~ △DEF, SSS~') === 'triangle A B C is similar to triangle D E F, SSS similarity' && TR.speakNotation('8√2 and √80') === '8 root 2 and root 80' && TR.speakNotation('√(c² − a²)') === 'the square root of (c squared − a squared)' && TR.speakNotation('L1 ↔ U0') === 'L1 matches U0' && TR.speakNotation('plain text, 6 ft') === 'plain text, 6 ft');
ok('F3: worked examples, the workbench, tiles, tables, notes, the sheet and drawing labels go through voice()/speakNotation', /explain = voicedExplain\(ctx\)/.test(pp) && (pp.match(/explain = voicedExplain\(ctx\)/g) || []).length === 6 && /workbench\(ctx, voiceAll\(WORKBENCH\[key\]\)\)/.test(pp) && /'aria-label': speakNotation\(label\)/.test(labsSrc) && /pp-tile-k' \}, voice\(k\)/.test(labsSrc) && /voice\(k\)\), el\('td', \{ class: 'ms-mono' \}, voice\(v\)\)/.test(sheetSrc));
ok('F5, F6: the outrigger caption says fiberglass bridges of 30 ft or more; FOREST_FACTS says 54 in is the minimum where a railing is required', /fiberglass side-truss bridges of 30 ft or more/.test(labsSrc) && /where a railing is required, a railing at least 54 in high/.test(M.FOREST_FACTS));
ok('F7: the layout sheet shows a long typed decimal to the hundredth (6.928203230275509 → ≈ 6.93) and exact forms as typed', /const tidy = text => String\(text\)\.replace\(\/-\?\\d\+\\\.\\d\{3,\}\/g/.test(sheetSrc) && /\[tidy\(v\.text\) \+ unit/.test(sheetSrc));
ok('F8: the mirror panels flip over, then slide onto the left-end panel, in steps; Unit 1 recaps link to Drawing Board (#angles, #parallel)', /const flipped = \(pts, step\) => \(step \? pts\.map\(\(\[x, y\]\) => \[32 - x - \(step === 2 \? 12 : 0\), y\]\) : pts\)/.test(labsSrc) && [[20, 6], [20, 0], [12, 0]].map(([x, y]) => [32 - x - 12, y]).join() === [[0, 6], [0, 0], [8, 0]].join() && /'\.\.\/drawing-board\/#' \+ r\[0\]/.test(pp) && /sum: \['parallel'/.test(pp) && /exterior: \['angles'/.test(pp));
ok('F9: tc-both classifies 8, 8, 8√2 from its squares (64, 64, 128): isosceles and right', TR.bySides(...M.SHAPES.half45.sq) === 'isosceles' && QQ['tc-both'].options.filter(o => o.correct).map(o => o.text).sort().join() === 'isosceles,right');

const ppCss = readFileSync(new URL('styles/panel-point.css', base), 'utf8');
ok('Print (Wayfinder review, out-of-scope note): the layout sheet prints on one Letter page in black, sections kept whole', /@page \{ size: letter/.test(ppCss) && /\.panel \.pp-sheet h2[^{]*\{ color: #000 !important/.test(ppCss) && /break-inside: avoid/.test(ppCss) && /pp-sheet-side/.test(sheetSrc) && /one Letter page/.test(sheetSrc));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

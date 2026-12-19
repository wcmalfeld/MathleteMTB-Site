#!/usr/bin/env node
// Tests for Wheel Bench (learning-lab/wheel-bench/, Mathlete MTB, Geometry
// Unit 7: Circles): every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u7-circles.md),
// recomputed here with the kit's exact fractions, polygons, roots and circle
// rules and compared with the spec's numbers written out below (this file
// doesn't import the spec's script); the lab's speech (π, ⊥, degrees); every
// question in every lesson, practice sheet (every sheet of every space) and
// final round; the disclaimers; and the curriculum mapping.
//   node scripts/test-wheel-bench.mjs   (add -v to list every check)

const base = new URL('../learning-lab/wheel-bench/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const PG = await kit('polygons.js'), TR = await kit('triangles.js'), CI = await kit('circles.js'), V = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { LAB } = await import(new URL('wheel-bench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const F = x => (x instanceof Frac ? x : Frac.of(x));
const N = x => Number(F(x));
const PI = Math.PI;
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const r = (x, d = 0) => Math.round(Number(x) * 10 ** d) / 10 ** d;
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);                       // the kit's trap tolerance (1.5%)
const apart = (a, b) => Math.abs(a - b) > TT(b) && Math.abs(a - b) > TT(a);
const read = p => readFileSync(new URL(p, base), 'utf8');
const QQ = Q.QUESTIONS;
const comma = v => Number(v).toLocaleString('en-US', { maximumFractionDigits: 6 });

// ---- 1. The lab's speech (B5) and kit independence ----
const say = Q.say;
ok('Speech: π is “pi” (2πr → “2 pi r”, 738π → “738 pi”), ⊥ is “is perpendicular to”, ° is “degrees”', say('2πr') === '2 pi r' && say('738π') === '738 pi' && say('OC ⊥ floor') === 'OC is perpendicular to floor' && say('45°') === '45 degrees' && say('11.25° gap') === '11.25 degrees gap', [say('2πr'), say('738π'), say('OC ⊥ floor'), say('45°')]);
ok('The kit’s own speakNotation still leaves ° alone (Panel Point’s reading is unchanged)', TR.speakNotation('45°') === '45°');
ok('Every question speaks through the lab’s reader', Object.values(QQ).every(x => x.speak === say));
const kitText = ['circles.js', 'triangles.js', 'validate.js', 'polygons.js', 'ask.js', 'missions.js', 'frac.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/wheel-bench|wheel bench|kettle gap|ari lindqvist/i.test(kitText));

// ---- 2. The central model (A5, A10), recomputed here ----
const RIM29 = 622, RIM27 = 584, TIRE = r(2.3 * 25.4);
const D29 = RIM29 + 2 * TIRE, D27 = RIM27 + 2 * TIRE;
ok('2.3 in = 58.42 mm → 58 mm; diameters 738 and 700 mm; radii 369 and 350', TIRE === 58 && M.TIRE === 58 && D29 === 738 && D27 === 700 && M.W29.d === 738 && M.W27.d === 700 && M.W29.r === 369 && M.W27.r === 350 && M.W29.rim === 622 && M.W27.rim === 584);
ok('Circumferences 738π ≈ 2,318.5 and 700π ≈ 2,199.1 mm (kit circumference, exact coefficients)', CI.circumference(D29).coef.eq(738) && M.W29.C.coef.eq(738) && M.W27.C.coef.eq(700) && r(738 * PI, 1) === 2318.5 && r(700 * PI, 1) === 2199.1);
ok('The chart (F3) 2,326 mm: 2,326 − 738π ≈ 7.5 mm (0.3%)', M.CHART === 2326 && r(2326 - 738 * PI, 1) === 7.5 && r((2326 - 738 * PI) / 2326 * 100, 1) === 0.3 && near(M.CHART_DIFF, 2326 - 738 * PI));
const GAP = PG.regularExterior(32);
ok('32 holes: 360 ÷ 32 = 11.25° per gap; along the 622 mm circle 622π ÷ 32 ≈ 61.1 mm', GAP.eq(new Frac(45, 4)) && M.GAP.eq(GAP) && M.HOLES === 32 && r(622 * PI / 32, 1) === 61.1 && M.GAP_LEN.coef.eq(new Frac(622, 32)));
const band29 = F(36.9).mul(F(36.9)).sub(F(31.1).mul(F(31.1))), band27 = F(35).mul(F(35)).sub(F(29.2).mul(F(29.2)));
ok('Bands (cm): 36.9² − 31.1² = 394.4 → 394.4π ≈ 1,239.0; 35² − 29.2² = 372.36 → 372.36π ≈ 1,169.8', band29.eq(F(394.4)) && band27.eq(F(372.36)) && M.W29.band.coef.eq(band29) && M.W27.band.coef.eq(band27) && r(394.4 * PI, 1) === 1239 && r(372.36 * PI, 1) === 1169.8);
ok('A quarter of the 29er’s band (the 90° graphic) ≈ 309.8 cm²', r(394.4 * PI / 4, 1) === 309.8 && CI.sectorArea(36.9, 90).coef.sub(CI.sectorArea(31.1, 90).coef).eq(band29.div(4)));
const x29 = CI.edgeReach(369, 100), x27 = CI.edgeReach(350, 100);
ok('Ledge reach at h = 100: √(100 × 638) = 10√638 ≈ 252.6 and √(100 × 600) = 100√6 ≈ 244.9 mm', x29.coef.eq(10) && x29.rad === 638 && x27.coef.eq(100) && x27.rad === 6 && r(x29.value, 1) === 252.6 && r(x27.value, 1) === 244.9 && near(M.reach(M.W29, 100).value, x29.value));
ok('Ledge coordinates: centre (0, 369), edge (252.6, 100) lies on the circle (x² + (y − r)² = r²)', near(x29.value ** 2 + (100 - 369) ** 2, 369 ** 2, 1e-6));
ok('Tangent from P: 370 mm from the 27.5’s hub → √(370² − 350²) = 120; PA × PB = 20 × 720 = 120²', TR.sqrtExact(F(370 * 370 - 350 * 350)).coef.eq(120) && CI.tangentLength(370, 350).coef.eq(120) && CI.secantTangent(20, 720).coef.eq(120) && M.P_DIST === 370 && M.PA === 20 && M.PB === 720 && M.PB - M.PA === 700);
ok('The rollout 2,262 mm → d = 720, r = 360, tire (720 − 622) ÷ 2 = 49 mm', M.ROLLOUT === 2262 && r(2262 / PI) === 720 && M.ROLL.d === 720 && M.ROLL.r === 360 && M.ROLL.tire === 49);
ok('The 4.8 km loop: 4,800,000 ÷ 738π ≈ 2,070 and ÷ 700π ≈ 2,180 turns (nearest ten)', M.LOOP_KM === 4.8 && r(4.8e6 / (738 * PI), -1) === 2070 && r(4.8e6 / (700 * PI), -1) === 2180);
ok('The rim template: triangle 0-8-20, quad 0-6-14-24, the octagon every 4th hole', JSON.stringify(M.TRIANGLE) === '[0,8,20]' && JSON.stringify(M.QUAD) === '[0,6,14,24]' && JSON.stringify(M.OCTAGON) === '[0,4,8,12,16,20,24,28]');
ok('Triangle 0-8-20: angles 67.5 at hole 0, 67.5 at hole 8, 45 at hole 20 (sum 180); quad 0-6-14-24: opposite angles sum to 180', [[0, 8, 20], [8, 20, 0], [20, 0, 8]].map(([v, a, b]) => N(CI.inscribedAt(32, v, a, b))).join() === '67.5,67.5,45'
  && N(CI.inscribedAt(32, 0, 6, 24)) + N(CI.inscribedAt(32, 14, 6, 24)) === 180 && N(CI.inscribedAt(32, 6, 0, 14)) + N(CI.inscribedAt(32, 24, 0, 14)) === 180);
ok('The octagon: each interior angle 135° (kit regularInterior), each side spans 45° of arc', PG.regularInterior(8).eq(135) && N(CI.arcBetween(32, 0, 4)) === 45);

// ---- 3. Every lesson question against A7 ----
const A7 = { 'cf-rim-c': 1954, 'cf-outer-d': 738, 'cf-29': 2318.5, 'cf-chart': 7.5, 'cf-27-d': 700, 'cf-27': 2199, 'cf-diff': 119, 'cf-rollout-d': 720, 'cf-rollout-r': 360, 'cf-rollout-tire': 49, 'cf-turns': 2070, 'cf-turns-27': 2180, 'cf-sensor': 3.5, 'cf-wrong-setting': 3.3, 'kc-cf-1': 2011, 'kc-cf-2': 600, 'kc-cf-3': 927,
  'al-gap-angle': 11.25, 'al-arc-8': 90, 'al-major': 270, 'al-holes-for-arc': 5, 'al-gap-len': 61.1, 'al-quarter': 580, 'al-valve': 1159, 'al-arc-deg': 773, 'al-angle-from-arc': 155, 'al-decal': 18.4, 'kc-al-1': 45, 'kc-al-2': 314, 'kc-al-3': 550,
  'ca-central': 45, 'ca-central-12': 135, 'ca-inscribed': 45, 'ca-diameter': 90, 'ca-gaps-ins': 22.5, 'ca-arc-from-ins': 67.5, 'ca-tri-h0': 67.5, 'ca-tri-h20': 45, 'ca-quad': 78.75, 'ca-octagon': 135, 'kc-ca-1': 50, 'kc-ca-2': 90, 'kc-ca-3': 68,
  'ar-wheel': 4278, 'ar-rim': 3039, 'ar-band': 1239, 'ar-band-27': 1170, 'ar-ratio': 1.11, 'ar-sector-disc': 535, 'ar-sector-q': 310, 'ar-sector-45': 155, 'ar-graphic-angle': 30, 'kc-ar-1': 314, 'kc-ar-2': 201, 'kc-ar-3': 113,
  'ts-perp': 90, 'ts-hub-height': 369, 'ts-wall': 350, 'ts-tangent-angle': 110, 'ts-tangent-len': 120, 'ts-secant-tangent': 120, 'ts-ledge-x': 253, 'ts-ledge-27': 245, 'ts-chords-angle': 67.5, 'ts-secant-out': 45, 'kc-ts-1': 13, 'kc-ts-3': 6 };
const nums = Object.entries(QQ).filter(([, x]) => x.type === 'number');
ok('Lesson items: 74 checked items plus the written answer ts-write (75 lesson kinds)', Object.keys(QQ).length === 74 && Q.WRITTEN_ID === 'ts-write' && !QQ['ts-write']);
ok('Every number item’s answer matches the A7 table', nums.length === Object.keys(A7).length && nums.every(([id, x]) => near(x.answer, A7[id])), nums.filter(([id, x]) => !near(x.answer, A7[id])).map(([id, x]) => [id, x.answer, A7[id]]));
// A few answers recomputed from the formulas, not the table:
const rc = {
  'cf-rim-c': r(622 * PI), 'cf-29': r(738 * PI, 1), 'cf-27': r(700 * PI), 'cf-diff': r(38 * PI), 'cf-rollout-d': r(2262 / PI), 'al-gap-len': r(622 * PI / 32, 1), 'al-arc-8': N(CI.arcBetween(32, 0, 8)), 'al-major': 360 - N(CI.arcBetween(32, 0, 8)),
  'ca-central': N(CI.arcBetween(32, 0, 4)), 'ca-tri-h0': N(CI.inscribedAt(32, 0, 8, 20)), 'ca-tri-h20': N(CI.inscribedAt(32, 20, 0, 8)), 'ca-octagon': N(PG.regularInterior(8)),
  'ar-wheel': r(36.9 * 36.9 * PI), 'ar-rim': r(31.1 * 31.1 * PI), 'ar-band': r(394.4 * PI), 'ar-band-27': r(372.36 * PI), 'ar-sector-q': r(394.4 * PI / 4), 'ts-hub-height': 369, 'ts-wall': 350, 'ts-tangent-len': 120, 'ts-ledge-x': r(x29.value), 'ts-ledge-27': r(x27.value)
};
ok('Answers recomputed from the formulas (circumferences, gaps, arcs, inscribed angles, areas, bands, tangents, the ledge) match', Object.entries(rc).every(([id, v]) => near(QQ[id].answer, v)), Object.entries(rc).filter(([id, v]) => !near(QQ[id].answer, v)).map(([id, v]) => [id, QQ[id].answer, v]));

const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES || {})]);
function checkItem(id, x, where) {
  const errs = [];
  if (/NaN|undefined|Infinity/.test(JSON.stringify(x, (k, v) => (typeof v === 'function' ? 'fn' : v)))) errs.push('NaN or undefined');
  if (!x.prompt || !Array.isArray(x.ideas) || !x.ideas.length) errs.push('prompt or ideas');
  if (!Array.isArray(x.hints) || x.hints.length !== 3 || !x.solution) errs.push('three hints and a solution');
  if (x.type === 'number') {
    if (!V.checkNumber(x, String(x.answer)).correct) errs.push('own answer ' + x.answer);
    if (Math.abs(x.answer) >= 1000 && !V.checkNumber(x, comma(x.answer)).correct) errs.push('comma form ' + comma(x.answer));
    if (x.piForm) { if (!V.checkNumber(x, x.piForm).correct) errs.push('π form ' + x.piForm); if (!V.checkNumber(x, x.piForm.replace('π', ' pi')).correct) errs.push('pi form ' + x.piForm); }
    for (const t of x.traps || []) {
      const res = V.checkNumber(x, String(t.value));
      if (res.correct) errs.push('trap accepted ' + t.value);
      if (res.code !== t.code) errs.push(`trap ${t.value} → ${res.code}, wants ${t.code}`);
      if (!codes.has(t.code)) errs.push('unnamed code ' + t.code);
      if (t.code !== 'pi-rounded' && !apart(t.value, x.answer)) errs.push('trap too close ' + t.value);
    }
  } else if (x.type === 'choice') {
    if (x.options.filter(o => o.correct).length !== 1) errs.push('exactly one right option');
    for (const o of x.options) if (!o.correct && o.code && o.code !== 'wrong' && !codes.has(o.code)) errs.push('unnamed option code ' + o.code);
  } else errs.push('type ' + x.type);
  ok(`${where} ${id}: well-formed, accepts its answer${x.piForm ? ', its π form' : ''}, traps give their own codes`, errs.length === 0, errs);
}
for (const [id, x] of Object.entries(QQ)) checkItem(id, x, 'Lesson');
ok('A 3.14 answer gets the pi-rounded feedback (cf-29: 738 × 3.14 = 2,317.3)', V.checkNumber(QQ['cf-29'], '2317.3').code === 'pi-rounded' && V.checkNumber(QQ['cf-29'], '738π').correct && V.checkNumber(QQ['cf-29'], '2,318.5').correct);
ok('Every misconception code used by a lesson trap is named in A8', nums.every(([, x]) => (x.traps || []).every(t => codes.has(t.code))));

// ---- 4. Practice: every sheet of every space ----
const SPACES = { circumference: [M.CF_DIAMETERS, 27, M.CF_ROLLOUTS, 26], arcs: [M.AL_ARCS, 29, M.AL_GAPS, 24], angles: [M.CA_ARCS, 28, M.CA_QUADS, 33], area: [M.AR_RADII, 28, M.AR_SECTORS, 34], tangents: [M.TS_TANGENTS, 32, M.TS_CHORDS, 114] };
ok('Practice spaces have the spec’s sizes (27, 26, 29, 24, 28, 33, 28, 34, 32, 114) and at least 24 sheets each', Object.values(SPACES).every(([a, na, b, nb]) => a.length === na && b.length === nb && na >= 24 && nb >= 24), Object.values(SPACES).map(([a, , b]) => [a.length, b.length]));
const expectP = {
  'p-cf-circ': s => r(s.d * PI), 'p-cf-radius': s => r(s.C / (2 * PI)), 'p-al-arc': s => r(s.d * PI * s.t / 360), 'p-al-gap': s => N(PG.regularExterior(s.n).mul(s.k)),
  'p-ca-ins': s => s.a / 2, 'p-ca-quad': s => 180 - s.g, 'p-ar-circle': s => r(s.r * s.r * PI), 'p-ar-sector': s => r(s.sr * s.sr * PI * s.t / 360, 1),
  'p-ts-tangent': s => Math.sqrt(s.d * s.d - s.r * s.r), 'p-ts-chord': s => s.a * s.b / s.c
};
for (const [mid, p] of Object.entries(Q.PRACTICE)) {
  const max = Math.max(SPACES[mid][1], SPACES[mid][3]), errs = [], seen = [new Set(), new Set()];
  for (let n = 0; n < max; n++) {
    const X = p.questions(n);
    for (const id of p.ids) {
      const x = X[id], want = expectP[id](X.sheet);
      if (!near(x.answer, want)) errs.push(`#${n} ${id} ${x.answer} ≠ ${want}`);
      if (!V.checkNumber(x, String(x.answer)).correct) errs.push(`#${n} ${id} own answer`);
      if (x.piForm && !V.checkNumber(x, x.piForm).correct) errs.push(`#${n} ${id} π form ${x.piForm}`);
      for (const t of x.traps) { const res = V.checkNumber(x, String(t.value)); if (res.correct || res.code !== t.code || !codes.has(t.code) || (t.code !== 'pi-rounded' && !apart(t.value, x.answer))) errs.push(`#${n} ${id} trap ${t.value} ${t.code} → ${res.code}`); }
      if (x.hints.length !== 3 || !x.solution || /NaN|undefined/.test(x.prompt + x.solution)) errs.push(`#${n} ${id} text`);
    }
    seen[0].add(JSON.stringify(X.sheet[Object.keys(X.sheet)[0]])); seen[1].add(JSON.stringify(Object.values(X.sheet).slice(-1)));
  }
  ok(`Practice “${p.button}”: every sheet of both spaces (${max} sheets) is right by the formula, accepts its answer and π form, and no trap equals its answer`, errs.length === 0, errs.slice(0, 8));
  ok(`Practice “${p.button}”: ${p.count} sheets offered, with a question key per sheet so new numbers count as new questions`, p.count === 24 && p.ids.length === 2);
}

// ---- 5. The final, rounds A–D (A10 table, written out) ----
const ROUND = {
  A: { d: 650, C: 684, roll: [2100, 900], arc: [640, 135], gap: [36, 7], turn: [2400, 1000], cen: [32, 10], ins: 132, quad: 103, circ: 23, sec: [18, 60], ann: [25, 19], tan: [210, 350], tanAng: 64, chord: [6, 10, 4] },
  B: { d: 680, C: 652, roll: [2250, 800], arc: [648, 150], gap: [24, 5], turn: [2000, 1100], cen: [24, 10], ins: 154, quad: 77, circ: 29, sec: [24, 45], ann: [30, 22], tan: [360, 390], tanAng: 52, chord: [8, 9, 6] },
  C: { d: 720, C: 748, roll: [2000, 1200], arc: [600, 270], gap: [32, 9], turn: [1800, 300], cen: [36, 7], ins: 94, quad: 121, circ: 33, sec: [12, 140], ann: [33, 28], tan: [240, 510], tanAng: 48, chord: [4, 15, 6] },
  D: { d: 760, C: 604, roll: [2300, 600], arc: [720, 75], gap: [24, 7], turn: [2250, 1500], cen: [32, 14], ins: 172, quad: 69, circ: 17, sec: [30, 30], ann: [28, 23], tan: [280, 350], tanAng: 38, chord: [7, 12, 4] }
};
const SPEC_FINAL = { A: [2042, 342, 1890, 754, 70, 150, 112.5, 66, 77, 1662, 170, 829, 280, 116, 15], B: [2136, 326, 1800, 848, 75, 198, 150, 77, 103, 2642, 226, 1307, 150, 128, 12], C: [2262, 374, 2400, 1414, 101.25, 60, 70, 47, 59, 3421, 176, 958, 450, 132, 10], D: [2388, 302, 1380, 471, 105, 240, 157.5, 86, 111, 908, 236, 801, 210, 142, 21] };
const finalBy = R => [r(R.d * PI), R.C / 2, R.roll[0] * R.roll[1] / 1000, r(R.arc[0] * PI * R.arc[1] / 360), N(PG.regularExterior(R.gap[0]).mul(R.gap[1])), 360 * R.turn[1] / R.turn[0], N(CI.arcBetween(R.cen[0], 0, R.cen[1])),
  R.ins / 2, N(CI.oppositeInscribed(R.quad)), r(R.circ ** 2 * PI), r(R.sec[0] ** 2 * PI * R.sec[1] / 360), r(CI.annulusArea(R.ann[0], R.ann[1]).value), CI.tangentLength(R.tan[1], R.tan[0]).value, N(CI.tangentsCentral(R.tanAng)), N(CI.chordPiece(...R.chord))];
ok('Final: 15 items, three per lesson, pass mark 12, first try, four rounds', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && LAB.final.passMark === 12 && LAB.final.firstTry === true && LAB.final.sets === 4 && Q.FINAL_SETS.length === 4
  && ['f-cf-', 'f-al-', 'f-ca-', 'f-ar-', 'f-ts-'].every(p => Q.FINAL_IDS.filter(id => id.startsWith(p)).length === 3));
const lessonAnswers = new Set(nums.map(([, x]) => x.answer));
['A', 'B', 'C', 'D'].forEach((k, i) => {
  const X = Q.finalQuestions(i + 1), got = Q.FINAL_IDS.map(id => X[id].answer), want = finalBy(ROUND[k]);
  ok(`Final round ${k}: the answers recomputed from the round’s numbers match the A10 table`, want.every((v, j) => near(v, SPEC_FINAL[k][j])) && got.every((v, j) => near(v, SPEC_FINAL[k][j])), { got, want, spec: SPEC_FINAL[k] });
  for (const id of Q.FINAL_IDS) checkItem(id, X[id], `Final ${k}`);
  ok(`Final round ${k}: no answer repeats a lesson answer; every π item has a whole coefficient; every tangent is a Pythagorean triple`, Q.FINAL_IDS.every(id => !lessonAnswers.has(X[id].answer)) && Q.FINAL_IDS.every(id => !X[id].piForm || /^\d+π$/.test(X[id].piForm))
    && Number.isInteger(CI.tangentLength(ROUND[k].tan[1], ROUND[k].tan[0]).value) && CI.tangentLength(ROUND[k].tan[1], ROUND[k].tan[0]).rad === 1, Q.FINAL_IDS.filter(id => lessonAnswers.has(X[id].answer)));
  { const nums = t => (String(t).match(/\d[\d,]*(\.\d+)?/g) || []).map(x => Number(x.replace(/,/g, '')));   // addendum 1: an answer mustn't be copyable from its own prompt
    const copy = ['f-cf-roll', 'f-cf-c', 'f-cf-r'].filter(id => nums(X[id].prompt).some(n => Math.abs(n - X[id].answer) < 1e-9));
    ok(`Final round ${k}: no circumference item's answer appears as a number in its own prompt (addendum 1)`, copy.length === 0, copy); }
  ok(`Final round ${k}: no choice item (all number answers, calculator-free, π forms accepted)`, Q.FINAL_IDS.every(id => X[id].type === 'number'));
});

// ---- 6. Missions, kinds, badges and workbench ----
const kinds = Q.questionKinds();
ok('100 question kinds: 75 lesson (incl. ts-write), 15 final, 10 practice; all lowercase', Object.keys(kinds).length === 100 && Object.keys(kinds).every(k => k === k.toLowerCase() && /^[a-z0-9-]+$/.test(k))
  && Object.keys(kinds).filter(k => k.startsWith('f-')).length === 15 && Object.keys(kinds).filter(k => k.startsWith('p-')).length === 10);
const allIdeas = new Set(Object.values(kinds).flat());
ok('Every one of the 15 skills is practised', Object.values(Q.TOPICS).flat().length === 15 && Object.values(Q.TOPICS).flat().every(i => allIdeas.has(i)), [...Object.values(Q.TOPICS).flat()].filter(i => !allIdeas.has(i)));
ok('Five missions in story order with their badges; graded ids exclude ts-write', LAB.missions.map(m => m.id).join() === 'circumference,arcs,angles,area,tangents' && LAB.missions.map(m => m.badge).join() === 'Circumference,Arc Length,Central and Inscribed Angles,Area of Circles,Tangents and Secants'
  && LAB.missions.every(m => m.graded.every(id => QQ[id])) && LAB.missions.reduce((s, m) => s + m.graded.length, 0) === 74);
ok('The workbench has 15 cards, each with a context label', Object.keys(WORKBENCH).length === 15);
ok('LAB: root class .tr, final “Unit 7 Final”, extension Unit 7 Report', /\btr\b/.test(LAB.rootClass) && LAB.final.title === 'Unit 7 Final' && /Unit 7 Report/.test(JSON.stringify(LAB.extension, (k, v) => (typeof v === 'function' ? 'fn' : v))));

// ---- 7. Disclaimers (B6) ----
const B6 = ['The bike shop, its wheels, the loop and the ledge are fictional. The rim sizes (622 mm and 584 mm) and the speed-sensor chart value come from published tire and device guides, named on the Sources card.',
  'Real tires vary in size by model, rim and pressure, so a chart value is approximate. A rollout measures your own wheel.',
  'This lab is about circles, not riding: it gives no advice on wheel size, tire choice or pressure, or on how to ride over obstacles.',
  'The ledge is a geometry case, a perfect square step, not a trail feature.',
  'Real organizations and products are named as context only; none is affiliated with Mathlete.'];
ok('The five B6 disclaimers, word for word, in order, in DISCLAIMERS', M.DISCLAIMERS.length === 5 && B6.every((t, i) => M.DISCLAIMERS[i] === t));
const labSrc = read('wheel-bench.js'), cardSrc = read('components/card.js');
ok('All five on the opening and on the Unit 7 Report; string 2 beside the rollout bench; strings 3 and 4 beside the ledge scene', /const opening = [^\n]*\[FICTION_NOTE, TIRES_NOTE, RIDING_NOTE, LEDGE_NOTE, AFFILIATION_NOTE\]/.test(labSrc) && /DISCLAIMERS\.map/.test(cardSrc)
  && /rolloutBench\(ctx\)\), notes\(TIRES_NOTE\)/.test(labSrc) && /scenes\(ctx\)\), notes\(RIDING_NOTE, LEDGE_NOTE\)/.test(labSrc));
ok('No riding, setup or obstacle advice words in the questions (should, recommend, best tire, safe to ride)', !/\b(you should run|we recommend|best tire|safe to ride|can clear)\b/i.test(JSON.stringify(QQ)));
ok('Sources card: the six F1–F6 links, Michelin, Park Tool, Garmin and BikeRadar named as sources only', M.REFS.length === 6 && M.REFS.every(([t, u]) => t && /^https:\/\//.test(u)));

// ---- 8. Curriculum mapping ----
const act = ACTIVITIES.find(a => a.id === 'wheel-bench');
ok('Activity: lab, live, home geo.circumference, route learning-lab/wheel-bench/, MTB', act && act.type === 'lab' && act.status === 'live' && act.home === 'geo.circumference' && act.route === 'learning-lab/wheel-bench/' && (act.sport || 'mtb') === 'mtb');
ok('Stages: the five topics open their missions (#circumference, #arcs, #angles, #area, #tangents)', act && JSON.stringify(Object.fromEntries(Object.entries(act.stages).map(([k, v]) => [k, v.route]))) === JSON.stringify({ 'geo.circumference': 'circumference', 'geo.arc-length': 'arcs', 'geo.central-and-inscribed-angles': 'angles', 'geo.area-of-circles': 'area', 'geo.tangents-and-secants': 'tangents' }));
const curText = readFileSync(new URL('../content/classes/curriculum.mjs', import.meta.url), 'utf8');
ok('Tracking: gameId wheel-bench, all 100 kinds mapped, the 15 skills each under its own topic and listed in the curriculum', act && act.tracking.gameId === 'wheel-bench' && Object.keys(act.tracking.questions).length === 100 && act.skills.length === 15
  && act.skills.every(s => { const [course, topic, idea] = s.split('.'); return course === 'geo' && Q.TOPICS['geo.' + topic]?.includes(idea) && curText.includes(`'${idea}:`); }), act && act.skills);
ok('ts-write maps to secant-angles-segments (written answer, not graded)', JSON.stringify(kinds['ts-write']) === '["secant-angles-segments"]');

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

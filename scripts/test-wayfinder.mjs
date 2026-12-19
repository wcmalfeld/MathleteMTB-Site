#!/usr/bin/env node
// Tests for Wayfinder (learning-lab/wayfinder/, Mathlete MTB, Geometry Unit 4:
// Quadrilaterals and Polygons): every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u4-quadrilaterals-and-polygons.md),
// recomputed here with the kit's exact fractions and compared with the spec's
// numbers written out below (this file doesn't import the spec's script); the
// kit's new polygons.js; every question in every lesson, practice sheet (a
// large seeded sample) and final round; the interactives' presets and rules;
// the disclaimers; and the curriculum mapping.
//   node scripts/test-wayfinder.mjs   (add -v to list every check)

const base = new URL('../learning-lab/wayfinder/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const PG = await kit('polygons.js'), TR = await kit('triangles.js'), V = await kit('validate.js'), PT = await kit('points.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = (n, d = 1) => new Frac(n, d);
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const surd = (s, coef, rad) => s.rad === rad && s.coef.eq(coef);
const r2 = v => Math.round(Number(v) * 100) / 100;

// The components need a DOM to draw; their presets and pure helpers are read from the source here instead.
const labsSrc = readFileSync(new URL('components/labs.js', base), 'utf8'), sheetSrc = readFileSync(new URL('components/sheet.js', base), 'utf8'), labSrc = readFileSync(new URL('wayfinder.js', base), 'utf8');

// ---- 1. Kit: polygons.js ----
ok('polygons.js: interiorSum (3 → 180, 5 → 540, 8 → 1080, 20 → 3240), regularInterior (8 → 135, 7 → 900/7), regularExterior (8 → 45, 12 → 30)', PG.interiorSum(3) === 180 && PG.interiorSum(5) === 540 && PG.interiorSum(8) === 1080 && PG.interiorSum(20) === 3240 && PG.regularInterior(8).eq(135) && PG.regularInterior(7).eq(F(900, 7)) && PG.regularExterior(8).eq(45) && PG.regularExterior(12).eq(30));
ok('polygons.js: sidesFromExterior (24 → 15, 72 → 5, 50 → null, 0 → null, 180 → null, 7.5 → 48), sidesFromInterior (140 → 9, 130 → null, 60 → 3), sidesFromSum (1440 → 10, 100 → null)',
  PG.sidesFromExterior(24) === 15 && PG.sidesFromExterior(72) === 5 && PG.sidesFromExterior(50) === null && PG.sidesFromExterior(0) === null && PG.sidesFromExterior(180) === null && PG.sidesFromExterior(7.5) === 48
  && PG.sidesFromInterior(140) === 9 && PG.sidesFromInterior(130) === null && PG.sidesFromInterior(60) === 3 && PG.sidesFromSum(1440) === 10 && PG.sidesFromSum(100) === null);
ok('polygons.js: midpoint ((0,0),(10,4) → (5,2); (6,0),(4,5) → (5, 5/2)), dist2 ((6,0),(10,4) → 32), isParallel (both vertical counts)', PG.midpoint([0, 0], [10, 4]).map(Number).join() === '5,2' && PG.midpoint([6, 0], [4, 5])[1].eq(F(5, 2)) && PG.dist2([6, 0], [10, 4]).eq(32)
  && PG.isParallel([0, 0], [0, 3], [5, 1], [5, 9]) && PG.isParallel([0, 0], [6, 0], [4, 4], [10, 4]) && !PG.isParallel([0, 0], [4, 5], [6, 0], [10, 4]));
const QN = { square: [[0, 0], [4, 0], [4, 4], [0, 4]], turned: [[3, 0], [6, 3], [3, 6], [0, 3]], rectangle: [[0, 0], [18, 0], [18, 12], [0, 12]], rhombus: [[0, 0], [5, 0], [8, 4], [3, 4]], parallelogram: [[0, 0], [6, 0], [10, 4], [4, 4]],
  iso: [[0, 0], [30, 0], [24, 6], [6, 6]], trap: [[0, 0], [30, 0], [24, 6], [0, 6]], kite: [[0, 9], [3, 5], [0, 0], [-3, 5]], quad: [[0, 0], [6, 0], [10, 4], [4, 5]] };
ok('polygons.js: quadName from corners, exactly: square (also turned 45°), rectangle, rhombus, parallelogram, isosceles trapezoid, right trapezoid → trapezoid, kite, and the draft marker → quadrilateral',
  Object.entries({ square: 'square', turned: 'square', rectangle: 'rectangle', rhombus: 'rhombus', parallelogram: 'parallelogram', iso: 'isosceles trapezoid', trap: 'trapezoid', kite: 'kite', quad: 'quadrilateral' }).every(([k, v]) => PG.quadName(QN[k]) === v));
ok('polygons.js: a trapezoid has EXACTLY one parallel pair (a parallelogram is never named a trapezoid), and corner order round the shape is respected (a rhombus is not a kite)', PG.quadName(QN.parallelogram) !== 'trapezoid' && PG.quadName([[0, 0], [6, 0], [4, 4], [10, 4]]) !== 'parallelogram' && PG.quadName(QN.rhombus) === 'rhombus');
ok('polygons.js: fourthVertex (P(0,0), Q(6,0), R(10,4) → S(4,4); A(1,1), B(5,1), C(7,4) → D(3,4)); regularArea (5, 10, 6.88 → 172; 6, 8, 6.93 → 166.32)', PG.fourthVertex([0, 0], [6, 0], [10, 4]).map(Number).join() === '4,4' && PG.fourthVertex([1, 1], [5, 1], [7, 4]).map(Number).join() === '3,4' && PG.regularArea(5, 10, 6.88).eq(172) && PG.regularArea(6, 8, 6.93).eq(F(16632, 100)));
const kitText = ['polygons.js', 'triangles.js', 'line.js', 'ask.js', 'validate.js', 'points.js', 'missions.js', 'frac.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab, and polygons.js has no trigonometry, eval or DOM', !/wayfinder|basin loop/i.test(kitText) && !/Math\.(sin|cos|tan)|\beval\(|new Function|document\./.test(readFileSync(new URL('../learning-lab/lesson-kit/polygons.js', import.meta.url), 'utf8')));

// ---- 2. The central model (A5, A10), recomputed here ----
const O = M.OCT, x = 18 - 9 * Math.SQRT2;
ok('Octagon: x = 18 − 9√2 ≈ 5.27 (2x + x√2 = 18), side 18√2 − 18 ≈ 7.46, P ≈ 59.65, apothem 9, area 648√2 − 648 ≈ 268.41, both ways; 135°, 45°, sum 1080',
  near(O.corner.value, x) && near(2 * x + x * Math.SQRT2, 18) && r2(O.corner.value) === 5.27 && near(O.side.value, x * Math.SQRT2) && near(O.side.value, 18 - 2 * x) && r2(O.side.value) === 7.46 && r2(O.perimeter.value) === 59.65 && O.apothem === 9
  && near(O.area.value, 0.5 * 8 * O.side.value * 9) && near(O.area.value, 324 - 2 * x * x) && r2(O.area.value) === 268.41 && O.interior.eq(135) && O.exterior.eq(45) && O.central.eq(45) && O.sum === 1080
  && O.corner.text === '18 − 9√2' && O.side.text === '18√2 − 18' && O.area.text === '648√2 − 648');
ok('YIELD: height 9√3 ≈ 15.59, area 81√3 ≈ 140.30; diamond: diagonal 18√2 ≈ 25.46, area 324, top 4 + 1.5√2 ≈ 6.12 ft', surd(M.YIELD.height, 9, 3) && r2(M.YIELD.height.value) === 15.59 && surd(M.YIELD.area, 81, 3) && r2(M.YIELD.area.value) === 140.3
  && surd(M.DIAMOND.diag, 18, 2) && r2(M.DIAMOND.diag.value) === 25.46 && M.DIAMOND.area === 324 && near(M.DIAMOND.top.value, 4 + 1.5 * Math.SQRT2) && r2(M.DIAMOND.top.value) === 6.12 && M.DIAMOND.top.text === '4 + 1.5√2');
ok('Plaque 6√13 ≈ 21.63; board 60 (centre 30); trapezoid legs 6√2 ≈ 8.49, diagonals 6√17 ≈ 24.74 (wrong run 6√26 ≈ 30.59), midsegment 24, area 144, 45°/135°; right trapezoid area 162',
  surd(M.PLAQUE.diag, 6, 13) && r2(M.PLAQUE.diag.value) === 21.63 && surd(M.BOARD.diag, 60, 1) && M.BOARD.half.eq(30) && surd(M.TRAP.leg, 6, 2) && r2(M.TRAP.leg.value) === 8.49 && surd(M.TRAP.diag, 6, 17) && r2(M.TRAP.diag.value) === 24.74
  && surd(M.TRAP.wrongDiag, 6, 26) && r2(M.TRAP.wrongDiag.value) === 30.59 && M.TRAP.mid.eq(24) && M.TRAP.area.eq(144) && M.TRAP.base === 45 && M.TRAP.top === 135 && M.RTRAP.area.eq(162));
ok('Kite: sides 5 and √34; LM 3, TM 4, MB 5 (TB 9, LR 6); area 27; a kite by quadName', surd(M.KITE_FACTS.TR, 5, 1) && surd(M.KITE_FACTS.RB, 1, 34) && M.KITE_FACTS.LM === 3 && M.KITE_FACTS.TM === 4 && M.KITE_FACTS.MB === 5 && M.KITE_FACTS.TB === 9 && M.KITE_FACTS.LR === 6 && M.KITE_FACTS.area.eq(27)
  && PG.dist2(M.KITE.T, M.KITE.B).eq(81) && PG.dist2(M.KITE.L, M.KITE.R).eq(36) && PG.quadName([M.KITE.T, M.KITE.R, M.KITE.B, M.KITE.L]) === 'kite');
const SF = M.SLASH_FACTS;
ok('Slash: sides 6 and 4√2, slopes 1 and 1, diagonals 2√29 ≈ 10.77 and 2√5 ≈ 4.47, both midpoints (5, 2), halves √29 and √5, area 24 (base 6, height 4); 45° and 135°; a parallelogram; the draft (S at (4, 5)) isn’t',
  surd(SF.PQ, 6, 1) && surd(SF.QR, 4, 2) && SF.slopeQR.eq(1) && SF.slopePS.eq(1) && surd(SF.PR, 2, 29) && r2(SF.PR.value) === 10.77 && surd(SF.QS, 2, 5) && r2(SF.QS.value) === 4.47 && SF.midPR.map(Number).join() === '5,2' && SF.midQS.map(Number).join() === '5,2'
  && surd(SF.halfPR, 1, 29) && surd(SF.halfQS, 1, 5) && SF.area === 24 && SF.base * SF.height === 24 && SF.angP === 45 && SF.angQ === 135 && PG.quadName([M.SLASH.P, M.SLASH.Q, M.SLASH.R, M.SLASH.S]) === 'parallelogram'
  && PG.quadName([M.SLASH_DRAFT.P, M.SLASH_DRAFT.Q, M.SLASH_DRAFT.R, M.SLASH_DRAFT.S]) === 'quadrilateral' && PG.midpoint(M.SLASH_DRAFT.Q, M.SLASH_DRAFT.S).map(Number).join() === '5,2.5');
ok('Rhombus 16 and 12: side 10, area 96; loop corners 100, 120, 95, 110, 115 sum to 540, turns 80, 60, 85, 70, 65 to 360; kiosk apothem 3√3, area 54√3 ≈ 93.53 ft²', surd(M.RHOMBUS.side, 10, 1) && M.RHOMBUS.area.eq(96)
  && M.LOOP.corners.reduce((s, v) => s + v, 0) === 540 && M.LOOP.sum === 540 && M.LOOP.turns.join() === '80,60,85,70,65' && M.LOOP.turns.reduce((s, v) => s + v, 0) === 360 && surd(M.KIOSK.apothem, 3, 3) && surd(M.KIOSK.area, 54, 3) && r2(M.KIOSK.area.value) === 93.53);
ok('Sign sizes (A5, F3): STOP 18, YIELD 18, diamond 18 × 18, plaque 18 × 12; trapezoids 30/18 × 6 and 30/24 × 6; board 48 × 36; post 2 ft out, 4 ft up', M.SIGNS.stop.width === 18 && M.SIGNS.yield.side === 18 && M.SIGNS.diamond.side === 18 && M.SIGNS.plaque.w === 18 && M.SIGNS.plaque.h === 12
  && M.SIGNS.isoTrap.bottom === 30 && M.SIGNS.isoTrap.top === 18 && M.SIGNS.isoTrap.height === 6 && M.SIGNS.rightTrap.top === 24 && M.SIGNS.board.w === 48 && M.SIGNS.board.h === 36 && M.POST.lateral === 2 && M.POST.bottom === 4);
ok('The family tree: a square is a rectangle, rhombus and parallelogram; an isosceles trapezoid is a trapezoid; a kite and a parallelogram share only “quadrilateral”', [...M.familiesOf('square')].sort().join() === 'parallelogram,quadrilateral,rectangle,rhombus,square'
  && M.familiesOf('isosceles trapezoid').has('trapezoid') && !M.familiesOf('kite').has('parallelogram') && !M.familiesOf('parallelogram').has('trapezoid'));

// ---- 3. Every lesson question's key (A7) ----
const QQ = Q.QUESTIONS;
const right = x => x.type === 'choice' ? x.options.find(o => o.correct).text : x.type === 'multi' ? x.options.filter(o => o.correct).map(o => o.id).sort().join(',') : x.type === 'fields' ? x.fields.map(f => +f.answer.toFixed(4)).join(',') : x.type === 'points' ? x.answer.map(p => p.join(' ')).join(';') : +x.answer.toFixed(4);
const KEY = {
  'qp-diamond-name': 'square', 'qp-plaque-name': 'rectangle', 'qp-trap-name': 'isosceles trapezoid', 'qp-kite-name': 'kite', 'qp-hierarchy-tf': 'a,c,d', 'qp-hierarchy-props': 'h,p,r,s', 'qp-trap-midsegment': 24, 'qp-trap-angles': '135,135', 'qp-trap-diagonal': 24.7386,
  'qp-kite-diagonals': '3,4', 'qp-kite-area': 27, 'qp-algebra-iso': '18,63', 'kc-qp-1': 'trapezoid', 'kc-qp-2': 'no', 'kc-qp-3': 16,
  'pg-props-sides': '6,5.6569', 'pg-props-angles': '135,45', 'pg-diagonals': '5.3852,2.2361', 'pg-algebra-angles': '32,111,69', 'pg-algebra-sides': '4,11', 'pg-prove-choice': 'PQ and SR are parallel and equal', 'pg-prove-tick': 'a,b,c,d', 'pg-coord-slope': 1,
  'pg-coord-midpoint': '5 2', 'pg-coord-fourth': '4 4', 'pg-coord-check': 'no', 'pg-area': 24, 'kc-pg-1': 110, 'kc-pg-2': '3 4', 'kc-pg-3': 'yes',
  'rr-plaque-diag': 21.6333, 'rr-board-diag': 60, 'rr-rect-half': 30, 'rr-blank-check': 'no', 'rr-rect-algebra': '9,22', 'rr-diamond-diag': 25.4558, 'rr-diamond-height': 6.1213, 'rr-diamond-props': 'a,b,c,d,e', 'rr-rhombus-side': 10, 'rr-rhombus-area': 96,
  'rr-rhombus-angle': 60, 'rr-square-check': 'square', 'kc-rr-1': 15, 'kc-rr-2': 13, 'kc-rr-3': 'rectangle',
  'rp-name': 'octagon', 'rp-regular': 'diamond,stop,yield', 'rp-interior': 135, 'rp-central': 45, 'rp-corner': 5.2721, 'rp-side': 7.4558, 'rp-apothem': 9, 'rp-area': 268.4104, 'rp-area-check': 268.4104, 'rp-yield-area': 140.2961, 'rp-hex-area': 93.5307,
  'kc-rp-1': 120, 'kc-rp-2': 162, 'kc-rp-3': 259.8076,
  'ie-sum-pent': 540, 'ie-sum-hex': 720, 'ie-missing': 115, 'ie-turns': 65, 'ie-turn-from-int': 85, 'ie-regular-ext': 45, 'ie-find-n-ext': 15, 'ie-find-n-int': 9, 'ie-impossible': 'no', 'ie-algebra': '100,140', 'ie-sum-n': 10,
  'kc-ie-1': 900, 'kc-ie-2': 30, 'kc-ie-3': 10
};
const keyBad = Object.entries(KEY).filter(([id, v]) => !QQ[id] || String(right(QQ[id])) !== String(v)).map(([id, v]) => [id, QQ[id] && right(QQ[id]), v]);
ok(`Every lesson question’s key matches A7 (${Object.keys(KEY).length} questions; qp-why is written, not marked)`, keyBad.length === 0 && Object.keys(QQ).length === Object.keys(KEY).length && Object.keys(KEY).length === 73, keyBad.slice(0, 6));
// The spec's traps (A7), value → code, for every numbered trap.
const TRAPS = {
  'qp-trap-midsegment': [[48, 'midseg-sum'], [15, 'midseg-one-base']], 'qp-trap-diagonal': [[30.59, 'diag-wrong-run']], 'qp-kite-area': [[54, 'area-no-half']], 'kc-qp-3': [[32, 'midseg-sum'], [10, 'midseg-one-base']],
  'pg-coord-slope': [[4, 'slope-rise-only']], 'pg-area': [[33.94, 'slant-height']], 'kc-pg-1': [[70, 'consecutive-equal']],
  'rr-plaque-diag': [[30, 'add-legs']], 'rr-board-diag': [[84, 'add-legs']], 'rr-rect-half': [[60, 'half-diagonal']], 'rr-diamond-diag': [[36, 'square-diag-double']], 'rr-diamond-height': [[5.5, 'side-for-diagonal']], 'rr-rhombus-side': [[20, 'full-diagonals']], 'rr-rhombus-area': [[192, 'area-no-half']],
  'rr-rhombus-angle': [[120, 'bisect-forgot']], 'kc-rr-1': [[21, 'add-legs']], 'kc-rr-2': [[26, 'full-diagonals']],
  'rp-interior': [[1080, 'sum-not-each'], [45, 'exterior-for-interior']], 'rp-central': [[135, 'exterior-for-interior']], 'rp-corner': [[6, 'thirds']], 'rp-side': [[6, 'thirds']], 'rp-apothem': [[18, 'apothem-width']], 'rp-area': [[536.82, 'area-no-half'], [324, 'square-area']],
  'rp-area-check': [[212.82, 'area-no-half']], 'rp-yield-area': [[162, 'slant-height']], 'rp-hex-area': [[187.06, 'area-no-half']], 'kc-rp-1': [[60, 'exterior-for-interior']], 'kc-rp-2': [[18, 'exterior-for-interior']], 'kc-rp-3': [[519.62, 'area-no-half']],
  'ie-sum-pent': [[900, 'n-not-minus-2'], [360, 'sum-360']], 'ie-sum-hex': [[1080, 'n-not-minus-2']], 'ie-missing': [[295, 'n-count-wrong']], 'ie-turns': [[115, 'interior-for-exterior']], 'ie-turn-from-int': [[95, 'interior-for-exterior']], 'ie-regular-ext': [[135, 'exterior-for-interior']],
  'ie-find-n-ext': [[7.5, 'find-n-180']], 'ie-find-n-int': [[2.57, 'find-n-interior']], 'ie-sum-n': [[8, 'n-not-minus-2']], 'kc-ie-1': [[1260, 'n-not-minus-2']], 'kc-ie-2': [[150, 'exterior-for-interior']], 'kc-ie-3': [[5, 'find-n-180']]
};
const trapBad = Object.entries(TRAPS).flatMap(([id, ts]) => ts.filter(([v, c]) => V.checkNumber(QQ[id], String(v)).code !== c).map(([v, c]) => [id, v, c, V.checkNumber(QQ[id], String(v)).code]));
const FTRAPS = { 'qp-trap-angles': [['l', 45, 'trap-angle-equal']], 'qp-kite-diagonals': [['tm', 4.5, 'kite-diag-split']], 'qp-algebra-iso': [['x', 24.75, 'base-angles-supplementary']], 'pg-props-sides': [['rs', 5.66, 'opposite-consecutive']],
  'pg-props-angles': [['q', 45, 'consecutive-equal'], ['r', 135, 'opposite-consecutive']], 'pg-diagonals': [['pm', 10.77, 'diag-full-half'], ['qm', 4.47, 'diag-full-half']], 'pg-algebra-angles': [['x', 68, 'sum-360']], 'ie-algebra': [['x', 70, 'n-count-wrong']] };
const ftrapBad = Object.entries(FTRAPS).flatMap(([id, ts]) => ts.filter(([f, v, c]) => V.checkNumber(QQ[id].fields.find(z => z.id === f), String(v)).code !== c).map(t => [id, ...t]));
const PTRAPS = { 'pg-coord-midpoint': [[10, 4], 'midpoint-sum'], 'pg-coord-fourth': [[16, 4], 'vertex-order'], 'kc-pg-2': [[11, 4], 'vertex-order'] };
const ptrapBad = Object.entries(PTRAPS).filter(([id, [p, c]]) => PT.checkPoints(QQ[id], [p]).code !== c).map(([id]) => id);
ok('Every numbered trap in A7 is reached with its A8 code (number, fields and point answers)', trapBad.length === 0 && ftrapBad.length === 0 && ptrapBad.length === 0, [trapBad, ftrapBad, ptrapBad]);
const optCode = (id, text) => (QQ[id].options.find(o => o.text === text) || {}).code;
ok('Named wrong options carry the spec’s codes (qp-trap-name: parallelogram → trap-inclusive; qp-diamond-name: rhombus → name-general, kite → name-wrong; kc-qp-1; pg-coord-check; rr-blank-check; rr-square-check; rp-regular; ie-impossible)',
  optCode('qp-trap-name', 'parallelogram') === 'trap-inclusive' && optCode('qp-trap-name', 'trapezoid') === 'name-general' && optCode('qp-diamond-name', 'rhombus') === 'name-general' && optCode('qp-diamond-name', 'rectangle') === 'name-general' && optCode('qp-diamond-name', 'kite') === 'name-wrong'
  && optCode('qp-plaque-name', 'parallelogram') === 'name-general' && optCode('qp-plaque-name', 'square') === 'name-wrong' && optCode('kc-qp-1', 'parallelogram') === 'trap-inclusive' && optCode('kc-qp-1', 'kite') === 'name-wrong' && optCode('kc-qp-2', 'yes') === 'trap-inclusive'
  && optCode('pg-coord-check', 'yes') === 'prove-insufficient' && optCode('rr-blank-check', 'yes') === 'rect-eyeball' && optCode('rr-square-check', 'rectangle') === 'rhombus-not-square' && optCode('rr-square-check', 'kite') === 'name-wrong' && optCode('kc-rr-3', 'square') === 'rhombus-not-square'
  && QQ['rp-regular'].options.find(o => o.id === 'plaque').code === 'regular-equal-angles' && optCode('ie-impossible', 'yes') === 'not-whole-n' && optCode('rp-name', 'hexagon') === 'name-wrong');
ok('Tick-all set traps: a missed right option gives missed-one (rr-diamond-props: rhombus-not-square; rp-regular without the diamond: rhombus-not-square)', V.checkMulti(QQ['qp-hierarchy-tf'].options, ['a', 'c'], QQ['qp-hierarchy-tf'].setTraps).code === 'missed-one'
  && V.checkMulti(QQ['rr-diamond-props'].options, ['a', 'b', 'c', 'd'], QQ['rr-diamond-props'].setTraps).code === 'rhombus-not-square' && V.checkMulti(QQ['rp-regular'].options, ['stop', 'yield'], QQ['rp-regular'].setTraps).code === 'rhombus-not-square'
  && V.checkMulti(QQ['rp-regular'].options, ['stop', 'diamond'], QQ['rp-regular'].setTraps).code === 'missed-one' && V.checkMulti(QQ['pg-prove-tick'].options, ['a', 'b', 'c', 'd', 'e'], QQ['pg-prove-tick'].setTraps).code === 'prove-insufficient');
const EXACT = { 'qp-trap-diagonal': ['6√17', '√612', '24.74'], 'pg-diagonals': null, 'rr-plaque-diag': ['6√13', '√468', '21.63'], 'rr-diamond-diag': ['18√2', '25.46'], 'rp-yield-area': ['81√3', '140.30'], 'rp-hex-area': ['54√3', '93.53'], 'kc-rp-3': ['150√3', '259.81'],
  'rp-corner': ['5.27'], 'rp-side': ['7.46'], 'rp-area': ['268.41', '268.4'], 'rp-area-check': ['268.41'], 'rr-diamond-height': ['6.12'], 'pg-coord-slope': ['4/4', '1'] };
const exactBad = Object.entries(EXACT).filter(([, f]) => f).flatMap(([id, forms]) => forms.filter(f => !V.checkNumber(QQ[id], f).correct).map(f => id + ' ' + f));
const fieldsExact = V.checkFields(QQ['pg-props-sides'].fields, { rs: '6', sp: '4√2' }).correct && V.checkFields(QQ['pg-props-sides'].fields, { rs: '6', sp: '√32' }).correct && V.checkFields(QQ['pg-diagonals'].fields, { pm: '√29', qm: '√5' }).correct && V.checkFields(QQ['pg-diagonals'].fields, { pm: '5.39', qm: '2.24' }).correct;
ok('Root answers accept the exact forms (6√17, √612, 6√13, √468, 18√2, 81√3, 54√3, 150√3, 4√2, √32, √29) and the decimal to the hundredth', exactBad.length === 0 && fieldsExact, exactBad);
ok('A root answer to the tenth is not enough (24.7 for 6√17, 21.6 for 6√13); the octagon’s area accepts ± 0.05 only', !V.checkNumber(QQ['qp-trap-diagonal'], '24.7').correct && !V.checkNumber(QQ['rr-plaque-diag'], '21.6').correct && V.checkNumber(QQ['rp-area'], '268.45').correct && !V.checkNumber(QQ['rp-area'], '268.5').correct);

// ---- 4. Every question is well-formed, accepts its own answer, and no trap equals it ----
const A8_SPEC = ['name-general', 'name-wrong', 'trap-inclusive', 'hierarchy-reversed', 'missed-one', 'midseg-sum', 'midseg-one-base', 'trap-angle-equal', 'diag-wrong-run', 'kite-diag-split', 'area-no-half', 'base-angles-supplementary', 'opposite-consecutive', 'consecutive-equal', 'diag-full-half',
  'prove-insufficient', 'slope-rise-only', 'midpoint-sum', 'vertex-order', 'slant-height', 'add-legs', 'half-diagonal', 'rect-eyeball', 'square-diag-double', 'side-for-diagonal', 'full-diagonals', 'bisect-forgot', 'rhombus-not-square', 'regular-equal-angles', 'sum-not-each',
  'exterior-for-interior', 'interior-for-exterior', 'thirds', 'apothem-width', 'square-area', 'n-not-minus-2', 'sum-360', 'n-count-wrong', 'find-n-180', 'find-n-interior', 'not-whole-n'];
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
ok('The misconception list is exactly the spec’s 41 codes (A8)', [...A8].sort().join() === A8_SPEC.slice().sort().join() && A8_SPEC.length === 41);
ok('Every A8 code is in one of the report’s seven slip groups (B4), and every group code is an A8 or kit code', A8_SPEC.every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))) && Object.keys(Q.SLIP_GROUPS).length === 7 && Object.values(Q.SLIP_GROUPS).flatMap(G => G.codes).every(c => A8.has(c) || Q.KIT_CODES[c]));
const inGrid = (g, p) => p[0] >= g.x[0] && p[0] <= g.x[1] && p[1] >= g.y[0] && p[1] <= g.y[1] && Number.isInteger(p[0]) && Number.isInteger(p[1]);
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (/undefined|NaN|\[object|Infinity|\bnull\b/.test(x.prompt + x.solution + x.hints.join() + (x.options || []).map(o => o.text + (o.feedback || '')).join() + (x.fields || []).map(f => f.label + (f.traps || []).map(t => t.message).join()).join())) bad.push('text has undefined/NaN/null');
  if (/[∥⊥]/.test(x.prompt + x.solution + x.hints.join())) bad.push('∥ or ⊥ symbol');
  if (typeof x.speak !== 'function') bad.push('speak');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); for (const t of x.traps || []) { codes.push(t.code); if (V.checkNumber(x, String(t.value)).correct) bad.push('trap = answer ' + t.value); if (V.checkNumber(x, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); } }
  else if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); for (const f of x.fields) for (const t of f.traps || []) { codes.push(t.code); if (V.checkNumber(f, String(t.value)).correct) bad.push('trap = answer'); if (V.checkNumber(f, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); } }
  else if (x.type === 'choice') { if (x.options.filter(o => o.correct).length !== 1 || x.options.length < 2) bad.push('one right'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); if (!V.checkChoice(x.options, x.options.find(o => o.correct).id).correct) bad.push('own answer'); }
  else if (x.type === 'multi') { const mine = x.options.filter(o => o.correct).map(o => o.id); if (!mine.length || !V.checkMulti(x.options, mine, x.setTraps).correct) bad.push('own answer'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); for (const t of x.setTraps || []) { codes.push(t.code); if (t.ids.join() === mine.join() || V.checkMulti(x.options, t.ids, x.setTraps).code !== t.code) bad.push('set trap'); } }
  else if (x.type === 'points') { if (!PT.checkPoints(x, x.answer).correct || !x.answer.every(p => inGrid(x.grid, p))) bad.push('own answer / off grid'); for (const t of x.traps || []) { codes.push(t.code); if (!t.points.every(p => inGrid(x.grid, p))) bad.push('trap off grid'); if (PT.checkPoints(x, t.points).correct || PT.checkPoints(x, t.points).code !== t.code) bad.push('trap ' + JSON.stringify(t.points)); } }
  else bad.push('type ' + x.type);
  const unknown = codes.filter(c => !A8.has(c));
  if (unknown.length) bad.push('codes not in A8: ' + unknown.join(','));
  return bad.length ? `${where} ${id}: ${bad.join('; ')}` : null;
}
const problems = Object.entries(QQ).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
ok(`All ${Object.keys(QQ).length} lesson questions are well-formed, accept their own answer, every trap is reached with its code, and every code is in A8`, problems.length === 0, problems.slice(0, 6));
// Classification items: the right answer is quadName of the corners, and the options keep the natural order (A7, B2).
const NAT = ['parallelogram', 'rectangle', 'rhombus', 'square', 'trapezoid', 'isosceles trapezoid', 'kite'];
const natural = x => { const t = x.options.map(o => o.text).filter(s => NAT.includes(s)); return t.join() === NAT.filter(n => t.includes(n)).join(); };
const SHAPES = { 'qp-diamond-name': Q.SHAPE_PTS.diamond, 'qp-plaque-name': Q.SHAPE_PTS.plaque, 'qp-trap-name': Q.SHAPE_PTS.isoTrap, 'qp-kite-name': Q.SHAPE_PTS.kite };
ok('Every classification answer equals quadName of its corners, and classification options keep the natural order (parallelogram → kite)', Object.entries(SHAPES).every(([id, pts]) => right(QQ[id]) === PG.quadName(pts) && natural(QQ[id])) && ['kc-qp-1', 'rr-square-check', 'kc-rr-3'].every(id => natural(QQ[id]))
  && QQ['pg-coord-check'].options.find(o => o.correct).text === (M.familiesOf(PG.quadName(Q.SHAPE_PTS.draft)).has('parallelogram') ? 'yes' : 'no'));
ok('Non-classification choices are shuffled deterministically: the right option isn’t always first', ['pg-prove-choice', 'kc-pg-3'].some(id => QQ[id].options.findIndex(o => o.correct) !== 0) && Q.finalQuestions(1)['f-classify'].options.length === 7);
const SAMPLE = 400, pProblems = [];
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < SAMPLE; n++) { const X = P.questions(n); for (const id of P.ids) { const r = X[id] ? checkQ(id, X[id], `${mid} sheet ${n}`) : `${mid} sheet ${n}: ${id} missing`; if (r) pProblems.push(r); } }
ok(`Practice: ${SAMPLE} seeded sheets per lesson (${SAMPLE * 5} sheets), every question well-formed and accepting its own answer, every trap reached`, pProblems.length === 0, pProblems.slice(0, 6));
const nameBad = [];
for (let n = 0; n < SAMPLE; n++) { const X = Q.signPractice(n), W = X.sheet; if (right(X['qpx-name']) !== PG.quadName(W.quad) || !natural(X['qpx-name'])) nameBad.push(n); }
ok('Practice naming: every sheet’s answer is quadName of its corners, in the natural order', nameBad.length === 0, nameBad.slice(0, 6));
ok('Practice ids don’t collide with lesson or final ids, and every lesson has a set of 24', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)) && Q.MISSIONS.every(m => Q.PRACTICE[m.id] && Q.PRACTICE[m.id].count === 24 && M.PRACTICE_COUNT === 24));
const fProblems = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round ' + r); if (x) fProblems.push(x); } }
ok('Final: all 10 items in all four rounds are well-formed, accept their own answer, and no trap equals it', fProblems.length === 0, fProblems.slice(0, 6));

// ---- 5. Practice generator rules (A6 item 9, A10) ----
const rulesBad = [];
const convex = pts => { const c = pts.map((p, i) => { const a = pts[(i + 1) % pts.length], b = pts[(i + 2) % pts.length]; return (a[0] - p[0]) * (b[1] - p[1]) - (a[1] - p[1]) * (b[0] - p[0]); }); return c.every(v => v > 0) || c.every(v => v < 0); };
for (let n = 0; n < 1000; n++) {
  const s = M.signSheet(n); if (!(M.QUADS.some(q => q === s.quad) && s.bottom >= 10 && s.bottom <= 40 && s.bottom % 2 === 0 && s.top >= 6 && s.top < s.bottom && s.top % 2 === 0 && (s.bottom + s.top) % 2 === 0 && s.base >= 40 && s.base <= 85 && s.base % 5 === 0)) rulesBad.push('sign ' + n);
  const m = M.markerSheet(n), S4 = PG.fourthVertex(m.P, m.Q, m.R).map(Number), wrong = PG.fourthVertex(m.Q, m.P, m.R).map(Number);
  if (!(m.P[0] >= 0 && m.P[0] <= 4 && m.P[1] === 0 && m.Q[0] >= 5 && m.Q[0] <= 9 && m.Q[1] === 0 && m.R[0] === m.Q[0] + 3 && m.R[1] >= 2 && m.R[1] <= 6 && PG.quadName([m.P, m.Q, m.R, S4]) !== 'quadrilateral' && M.familiesOf(PG.quadName([m.P, m.Q, m.R, S4])).has('parallelogram') && wrong.join() !== S4.join()
    && m.angle >= 30 && m.angle <= 150 && m.angle % 5 === 0 && m.angle !== 90)) rulesBad.push('marker ' + n);
  const b = M.blankSheet(n), tr = t => M.TRIPLES.some(T => [1, 2, 3].some(k => T[0] * k === t[0] && T[1] * k === t[1])); if (!(tr(b.rect) && tr(b.rhombus.map(v => v / 2)) && TR.hypotenuse(...b.rect).rad === 1 && TR.hypotenuse(b.rhombus[0] / 2, b.rhombus[1] / 2).rad === 1)) rulesBad.push('blank ' + n);
  const f = M.faceSheet(n); if (!(M.REGULAR_N.includes(f.n) && PG.regularInterior(f.n).d === 1 && M.APOTHEMS.includes(f.area))) rulesBad.push('face ' + n);
  const L = M.loopSheet(n), miss = PG.interiorSum(L.k) - L.given.reduce((s2, v) => s2 + v, 0); if (!(L.k >= 4 && L.k <= 9 && L.given.length === L.k - 1 && [...L.given, miss].every(a => a > 0 && a < 180) && M.EXTERIORS.includes(L.ext) && Number.isInteger(360 / L.ext))) rulesBad.push('loop ' + n);
}
ok('1,000 seeded sheets of each kind keep A6’s rules: even trapezoid bases 10–40 (top ≥ 6, shorter), base angles 40–85, markers P(0–4, 0), Q(5–9, 0), R(q + 3, 2–6) always a parallelogram with a different wrong corner, angles 30–150 not 90, triples × 1–3, whole regular angles, convex loops of 4–9 corners', rulesBad.length === 0, rulesBad.slice(0, 6));
const allMarkers = []; for (let p = 0; p <= 4; p++) for (let q = 5; q <= 9; q++) for (let r = 2; r <= 6; r++) allMarkers.push([[p, 0], [q, 0], [q + 3, r]]);
ok('All 125 marker corner sets (A10) make a parallelogram, and the wrong-order corner always differs', allMarkers.length === 125 && allMarkers.every(([P, Qp, R]) => { const S4 = PG.fourthVertex(P, Qp, R); return M.familiesOf(PG.quadName([P, Qp, R, S4])).has('parallelogram') && PG.fourthVertex(Qp, P, R).map(Number).join() !== S4.map(Number).join(); }));
ok('The 12 classification shapes (A10) include every name, each convex, named by quadName', M.QUADS.length === 12 && NAT.every(n => M.QUADS.some(q => PG.quadName(q) === n)) && M.QUADS.every(convex));
ok('The apothem table: each measured apothem equals s ÷ (2 tan(180°/n)) to within 0.005 (checked here only; the lab never computes one)', M.APOTHEMS.length === 10 && M.APOTHEMS.every(([n, s, a]) => Math.abs(s / (2 * Math.tan(Math.PI / n)) - a) <= 0.005));
ok('Regular n of 5, 6, 8, 9, 10, 12 give whole interior angles; exterior angles 24, 30, 36, 40, 45, 60, 72 give whole n', M.REGULAR_N.join() === '5,6,8,9,10,12' && M.REGULAR_N.every(n => PG.regularInterior(n).d === 1) && M.EXTERIORS.join() === '24,30,36,40,45,60,72' && M.EXTERIORS.every(e => PG.sidesFromExterior(e) !== null));

// ---- 6. The final's four rounds (A9, A10) ----
const RV = {
  A: { cls: 'square', trap: [26, 52], par: [115, 65], coord: ['3 3', [13, 3]], rect: [40, 56], rh: [41, 82], reg: ['nonagon', 140, 40], area: [172, 344], sum: [110, 470], n: [5, 2.5] },
  B: { cls: 'isosceles trapezoid', trap: [18, 36], par: [100, 80], coord: ['5 5', [13, 5]], rect: [34, 46], rh: [39, 78], reg: ['pentagon', 108, 72], area: [166.32, 332.64], sum: [120, 480], n: [20, 10] },
  C: { cls: 'kite', trap: [30, 60], par: [122, 58], coord: ['0 5', [10, 5]], rect: [37, 47], rh: [17, 34], reg: ['decagon', 144, 36], area: [120.8, 241.6], sum: [80, 440], n: [6, 3] },
  D: { cls: 'rhombus', trap: [20, 40], par: [76, 104], coord: ['2 4', [10, 2]], rect: [29, 41], rh: [25, 50], reg: ['dodecagon', 150, 30], area: [123.2, 246.4], sum: [122, 482], n: [18, 9] }
};
const roundBad = [];
M.ROUNDS.forEach((R, i) => {
  const W = RV[R.id], X = Q.finalQuestions(i + 1), fails = [], trapCode = (id, v) => V.checkNumber(X[id], String(v)).code;
  if (!(right(X['f-classify']) === W.cls && PG.quadName(R.clsPts) === W.cls && R.cls === W.cls && natural(X['f-classify']) && convex(R.clsPts))) fails.push('f-classify');
  if (!(near(X['f-trapezoid'].answer, W.trap[0]) && trapCode('f-trapezoid', W.trap[1]) === 'midseg-sum')) fails.push('f-trapezoid');
  if (!(near(X['f-parallelogram'].answer, W.par[0]) && trapCode('f-parallelogram', W.par[1]) === 'consecutive-equal')) fails.push('f-parallelogram');
  if (!(right(X['f-coordinate']) === W.coord[0] && PT.checkPoints(X['f-coordinate'], [W.coord[1]]).code === 'vertex-order')) fails.push('f-coordinate');
  if (!(near(X['f-rectangle'].answer, W.rect[0]) && trapCode('f-rectangle', W.rect[1]) === 'add-legs')) fails.push('f-rectangle');
  if (!(near(X['f-rhombus'].answer, W.rh[0]) && trapCode('f-rhombus', W.rh[1]) === 'full-diagonals')) fails.push('f-rhombus');
  if (!(M.nameOf(R.reg) === W.reg[0] && X['f-regular-angle'].prompt.includes(W.reg[0]) && near(X['f-regular-angle'].answer, W.reg[1]) && trapCode('f-regular-angle', W.reg[2]) === 'exterior-for-interior')) fails.push('f-regular-angle');
  if (!(near(X['f-regular-area'].answer, W.area[0]) && trapCode('f-regular-area', W.area[1]) === 'area-no-half' && M.APOTHEMS.some(a => a.join() === R.area.join()))) fails.push('f-regular-area');
  if (!(near(X['f-interior-sum'].answer, W.sum[0]) && trapCode('f-interior-sum', W.sum[1]) === 'n-not-minus-2' && W.sum[0] > 0 && W.sum[0] < 180)) fails.push('f-interior-sum');
  if (!(near(X['f-find-n'].answer, W.n[0]) && trapCode('f-find-n', W.n[1]) === 'find-n-180')) fails.push('f-find-n');
  if (fails.length) roundBad.push(R.id + ': ' + fails.join(', '));
});
ok('Final rounds A–D: every A10 value and named trap (and every round shape named by quadName, every regular-area row from the apothem table)', roundBad.length === 0, roundBad);
ok('f-classify’s right answer isn’t in the same position in all four rounds (square 4th, isosceles trapezoid 6th, kite 7th, rhombus 3rd)', [1, 2, 3, 4].map(r => Q.finalQuestions(r)['f-classify'].options.findIndex(o => o.correct)).join() === '3,5,6,2');
// No final value repeats a lesson item of the same kind (A9, B7).
const LESSON = {
  midsegment: [QQ['qp-trap-midsegment'].answer, QQ['kc-qp-3'].answer], consecutive: [QQ['kc-pg-1'].answer, QQ['pg-props-angles'].fields[0].answer], fourth: [right(QQ['pg-coord-fourth']), right(QQ['kc-pg-2'])],
  rectDiag: [QQ['rr-plaque-diag'].answer, QQ['rr-board-diag'].answer, QQ['kc-rr-1'].answer, QQ['rr-rect-half'].answer], rhSide: [QQ['rr-rhombus-side'].answer, QQ['kc-rr-2'].answer],
  regInt: [QQ['rp-interior'].answer, QQ['kc-rp-1'].answer, QQ['kc-rp-2'].answer], miss: [QQ['ie-missing'].answer], n: [QQ['ie-find-n-ext'].answer, QQ['ie-find-n-int'].answer, QQ['kc-ie-3'].answer, QQ['ie-sum-n'].answer]
};
const repeats = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r);
  for (const [k, id] of [['midsegment', 'f-trapezoid'], ['consecutive', 'f-parallelogram'], ['rectDiag', 'f-rectangle'], ['rhSide', 'f-rhombus'], ['regInt', 'f-regular-angle'], ['miss', 'f-interior-sum'], ['n', 'f-find-n']]) if (LESSON[k].some(v => near(v, X[id].answer))) repeats.push(r + ' ' + id);
  if (LESSON.fourth.includes(right(X['f-coordinate']))) repeats.push(r + ' f-coordinate'); }
ok('No final value repeats a lesson item of the same kind', repeats.length === 0, repeats);
ok('Final: pass mark 8 of 10 on the first try; 10 items, two per lesson; 14 of the 15 skills (not square-properties); round 5 repeats round 1', Q.PASS_MARK === 8 && Q.FINAL_IDS.length === 10
  && (fs => fs.length === 14 && !fs.includes('square-properties'))([...new Set(Object.values(Q.FINAL_SKILLS).flat())])
  && Object.values(Q.TOPICS).every(ids => Q.FINAL_IDS.filter(f => Q.FINAL_SKILLS[f].some(s => ids.includes(s))).length === 2) && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief && /firstTry: true/.test(labSrc));
ok('Final items map to the skills in their A7 rows (f-classify → classify, hierarchy; f-coordinate → coordinate-parallelograms, prove-parallelogram; f-regular-angle → name-polygons, regular-angle-measures; f-find-n → find-n, exterior-sum)', Q.FINAL_IDS.every(id => [1, 2, 3, 4].every(r => Q.finalQuestions(r)[id].ideas.join() === Q.FINAL_SKILLS[id].join()))
  && Q.FINAL_SKILLS['f-classify'].join() === 'classify-quadrilaterals,quadrilateral-hierarchy' && Q.FINAL_SKILLS['f-coordinate'].join() === 'coordinate-parallelograms,prove-parallelogram' && Q.FINAL_SKILLS['f-regular-angle'].join() === 'name-polygons,regular-angle-measures' && Q.FINAL_SKILLS['f-find-n'].join() === 'find-n,exterior-sum');
ok('Every polygon in the lab is convex and every angle is between 0° and 180° (signs, markers, round shapes, loops)', [Q.SHAPE_PTS.diamond, Q.SHAPE_PTS.plaque, Q.SHAPE_PTS.isoTrap, Q.SHAPE_PTS.rightTrap, Q.SHAPE_PTS.kite, Q.SHAPE_PTS.slash, Q.SHAPE_PTS.rhombus, ...M.ROUNDS.map(R => R.clsPts)].every(convex)
  && M.LOOP.corners.every(a => a > 0 && a < 180) && M.ROUNDS.every(R => R.loop[1].every(a => a > 0 && a < 180)));

// ---- 7. Interactives (B3) and the workbench ----
ok('Grid builder presets (B3): slash → parallelogram, draft → quadrilateral, kite, isosceles trapezoid, rectangle (from the source, named by quadName)', (() => {
  const m = labsSrc.match(/trap: \{ name: 'Isosceles trapezoid', pts: (\[\[.*?\]\]) \}/), r = labsSrc.match(/rect: \{ name: 'Rectangle', pts: (\[\[.*?\]\]) \}/);
  return m && r && PG.quadName(JSON.parse(m[1])) === 'isosceles trapezoid' && PG.quadName(JSON.parse(r[1])) === 'rectangle' && /slash: \{ name: 'Slash marker', pts: \[SLASH\.P, SLASH\.Q, SLASH\.R, SLASH\.S\]/.test(labsSrc) && /draft: \{ name: 'Draft \(S at \(4, 5\)\)'/.test(labsSrc) && /kite: \{ name: 'Arrow kite'/.test(labsSrc);
})());
ok('Corner cutter (B3): 0–9 in steps of 0.01, Page Up/Down by 0.5, presets 5.27 and 6; “regular” only at the stepper value nearest 18 − 9√2 (5.27), not at 5.26, 5.28 or 6', /min: 0, max: 9, step: 0\.01/.test(labsSrc) && /PageUp: 0\.5, PageDown: -0\.5/.test(labsSrc) && /Thirds \(x = 6\)/.test(labsSrc)
  && (reg => reg(5.27) && !reg(5.26) && !reg(5.28) && !reg(6))(v => Math.abs(v - M.OCT.corner.value) < 0.005) && /Math\.abs\(x - OCT\.corner\.value\) < 0\.005/.test(labsSrc));
ok('Trapezoid stretcher: top 6–30 in steps of 2; at 30 the shape is a rectangle and leaves the trapezoid branch; every midsegment is whole', /min: 6, max: 30, step: 2/.test(labsSrc) && PG.quadName([[0, 0], [30, 0], [30, 6], [0, 6]]) === 'rectangle' && [6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28].every(t => PG.quadName([[0, 0], [30, 0], [30 - (30 - t) / 2, 6], [(30 - t) / 2, 6]]) === 'isosceles trapezoid' && (30 + t) % 2 === 0));
ok('Polygon fan n 3–12 and loop walker 4–9 corners (presets: Basin Loop, square loop, kiosk hexagon); diagonal tester turns in 15° steps from 0 to 45', /label: 'Number of sides n', min: 3, max: 12, step: 1/.test(labsSrc) && /label: 'Corners', min: 4, max: 9, step: 1/.test(labsSrc) && /basin: \{ name: 'Basin Loop \(pentagon\)', corners: LOOP\.corners \}/.test(labsSrc) && /\[0, 15, 30, 45\]/.test(labsSrc)
  && [4, 5, 6, 7, 8, 9].every(k => PG.regularExterior(k).mul(k).eq(360)));
ok('Shape sorter: the seven signs and symbols, placed by quadName and the family tree; the blue square and the black diamond sit in the same families', ['diamond', 'plaque', 'isoTrap', 'rightTrap', 'kite', 'blue', 'black'].every(k => new RegExp(`\\b${k}: \\{ name: '`).test(labsSrc))
  && [...M.familiesOf(PG.quadName([[0, 0], [6, 0], [6, 6], [0, 6]]))].sort().join() === [...M.familiesOf(PG.quadName([[3, 0], [6, 3], [3, 6], [0, 3]]))].sort().join());
ok('Drawing positions are for rendering only: no question, model or sheet code reads a drawn position, and the logic has no trigonometry', !/Math\.(sin|cos|tan|atan)/.test(readFileSync(new URL('logic/model.js', base), 'utf8') + readFileSync(new URL('logic/questions.js', base), 'utf8') + sheetSrc) && !/getBoundingClientRect/.test(sheetSrc));
ok('Every workbench card has its simple and advanced parts (15 cards)', Object.keys(WORKBENCH).length === 15 && Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length) && !/undefined|NaN/.test(JSON.stringify(WORKBENCH)));

// ---- 8. Disclaimers (A4, B6) ----
const src = [labSrc, readFileSync(new URL('logic/model.js', base), 'utf8'), labsSrc, sheetSrc].join('\n');
const B6 = ["The Basin Loop network, its signs and its map are fictional, a classroom example. Sign shapes and sizes follow the U.S. sign manual (MUTCD); the network's own arrow and slash markers, the map and the trapezoid dimensions are the lesson's designs, not standard signs.",
  "This isn't sign-design or trail-management guidance. Real trail signs are chosen and placed by the land manager under the MUTCD and their agency's own standards.",
  "Difficulty ratings are relative: IMBA says trails are rated against other trails in the region, and rating is not 100 percent objective. A symbol tells you how a trail compares locally, not whether it's right for you.",
  "Mathlete isn't affiliated with FHWA, IMBA or any land agency."];
ok('The four B6 disclaimer strings are the model’s, word for word (typographic apostrophes), and the sign schedule prints all four', B6.map(t => t.replace(/'/g, '’')).join('|') === M.DISCLAIMERS.join('|') && /DISCLAIMERS\.map/.test(sheetSrc));
ok('B6 placement: all four on the opening; string 3 beside the sorter and the diamond; string 2 beside the mounting-height question; string 1 in the grid builder', /const opening = [^\n]*\[FICTION_NOTE, GUIDANCE_NOTE, RATING_NOTE, AFFILIATION_NOTE\]/.test(labSrc) && /symbolsFigure\(\), notes\(RATING_NOTE\)/.test(labSrc) && /diamondFigure\(\), notes\(RATING_NOTE\)/.test(labSrc)
  && /notes\(GUIDANCE_NOTE\), Qs\(ctx, \['rr-diamond-height'/.test(labSrc) && /notes\(FICTION_NOTE\)/.test(labsSrc));
ok('No MUTCD sign faces (B8): no legends, sign codes or MUTCD colours in the drawings; no ∥ or ⊥ anywhere', !/\bR1-1\b|\bW11-15\b|\bD11-|fill: ?#(C8102E|FFCD00)/i.test(labsSrc + readFileSync(new URL('styles/wayfinder.css', base), 'utf8')) && !/[∥⊥]/.test(src + JSON.stringify(QQ)));

// ---- 9. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(a => a.id === 'wayfinder');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: an MTB lab at learning-lab/wayfinder/, home Properties of Quadrilaterals, gameId wayfinder, replaces nothing', act && !act.sport && act.type === 'lab' && act.route === 'learning-lab/wayfinder/' && act.home === 'geo.properties-of-quadrilaterals' && act.tracking.gameId === 'wayfinder' && act.status === 'live' && act.listed !== false && !ACTIVITIES.some(a => a.listed === false && a.replacedBy === 'wayfinder'));
ok('All 15 of the unit’s skills are practised and tracked', SKILLS.length === 15 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 15);
ok('Every question kind (lesson, practice, final) is mapped to skills', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === Object.keys(Q.questionKinds()).length && Object.keys(Q.questionKinds()).length === 95);
ok('Each lesson’s questions practise only that lesson’s skills', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }));
ok('Mission routes (B1): #quads #parallelograms #rectangles #regular #angles, one per topic', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === Object.keys(Q.TOPICS).map((t, i) => t + '#' + ['quads', 'parallelograms', 'rectangles', 'regular', 'angles'][i]).join() && Q.MISSIONS.map(m => m.id).join() === 'quads,parallelograms,rectangles,regular,angles');
ok('Badges and lesson titles are the topic names; the final is “Unit 4 Final” (naming 2026-12-18)', Q.MISSIONS.map(m => m.badge).join() === 'Properties of Quadrilaterals,Parallelograms,Rectangles and Rhombuses,Regular Polygons,Interior and Exterior Angles' && Q.MISSIONS.every(m => m.title === m.badge && m.short === m.badge) && /title: 'Unit 4 Final'/.test(labSrc));
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));
const rw = readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8');
ok('rewards.sql: the wayfinder lab row (geo, session) and wayfinder.final with the 10 final ids', /\('wayfinder',\s+'Quadrilaterals and Polygons',\s+'lab',\s+'geo',\s+'session'/.test(rw) && Q.FINAL_IDS.every(id => rw.includes(`'wayfinder:${id}'`)) && rw.includes("('wayfinder.final', 'wayfinder'"));
const main = readFileSync(new URL('main.js', base), 'utf8');
ok('main.js: questionId is "wayfinder:<id>", Exit goes back to ?from= (classes, ski/classes, teacher-curriculum) or Properties of Quadrilaterals', /questionId: GAME \+ ':' \+ r\.questionId/.test(main) && /const GAME = 'wayfinder'/.test(main) && /\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(main) && main.includes("'../../classes/geometry/properties-of-quadrilaterals/'"));

// Review fixes (reports/geometry-u4-quadrilaterals-and-polygons-review.md, "Fixes applied").
ok('Review F1: the 8 ft clearance applies across the path’s whole width (F6)', /at least 8 ft of clearance above it across its whole width/.test(M.PLACEMENT_FACTS));
ok('Review F6: the DNR symbols are named as off-highway vehicle trail symbols (F10)', /off-highway vehicle trails/.test(M.SYMBOL_FACTS));
ok('Review F7: the 15° diamond height is drawing data (DRAWN), not computed with trig', M.DRAWN.diamond15 === 22.05 && (h => /DRAWN\.diamond15/.test(h) && !/Math\.(cos|sin)/.test(h))((labsSrc.match(/const HEIGHT = .*/) || [''])[0]));
ok('Review F5: an()/An() pick the article by sound', ['8', '80°', '11', '18', '800', 'octagon', 'isosceles trapezoid'].every(x => M.an(x) === 'an') && ['5', '6', '100', '12', 'regular hexagon', 'square', 'one'].every(x => M.an(x) === 'a') && M.An('octagon') === 'An' && M.An('kite') === 'A');
{ const slip = /(?<![A-Za-z])[Aa] (isosceles|octagon|8|11 |18 |80|85|88)|(?<![A-Za-z])[Aa]n (5|6|7|9|10|12|regular|square|kite|rectangle|trapezoid|parallelogram|rhombus)/;
  const texts = [JSON.stringify(QQ), ...Object.values(Q.PRACTICE).flatMap(p => Array.from({ length: 200 }, (_, n) => JSON.stringify(p.questions(n)))), ...[0, 1, 2, 3].map(r => JSON.stringify(Q.finalQuestions(r)))];
  const bad = texts.map(t => t.match(slip)).filter(Boolean).map(m => m[0]);
  ok('Review F5: no a/an slips in lessons, 200 sheets of every practice set and the 4 final rounds', bad.length === 0, bad.slice(0, 5)); }
const css = readFileSync(new URL('styles/wayfinder.css', base), 'utf8');
ok('Review F3/F4: the print rules force the sign schedule to black on Letter and keep sections whole', /@page \{ size: letter/.test(css) && /\.wayf \.wf-sheet h2[^{]*\{ color: #000 !important/.test(css) && /break-inside: avoid/.test(css) && /wf-sheet-loop/.test(sheetSrc) && /one Letter page/.test(sheetSrc));

console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

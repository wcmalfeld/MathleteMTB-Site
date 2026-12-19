#!/usr/bin/env node
// Tests for Quad Sheet (learning-lab/quad-sheet/, Mathlete MTB, Geometry
// Unit 6: Similarity and Scale): every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u6-similarity-and-scale.md),
// recomputed here with the kit's exact fractions, dilation and translation and
// roots, and compared with the spec's numbers written out below (this file
// doesn't import the spec's script); the speakNotation additions; every
// question in every lesson, practice sheet (every sheet of every space) and
// final round; the disclaimers; and the curriculum mapping.
//   node scripts/test-quad-sheet.mjs   (add -v to list every check)

const base = new URL('../learning-lab/quad-sheet/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const T = await kit('transforms.js'), TR = await kit('triangles.js'), V = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = (x, d) => (d !== undefined ? new Frac(x, d) : x instanceof Frac ? x : Frac.of(x));
const N = x => Number(F(x));
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const eqP = (a, b) => a.length === b.length && a.every((v, i) => near(v, b[i]));
const r = (x, d) => Math.round(Number(x) * 10 ** d) / 10 ** d;
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);                       // the kit's trap tolerance (1.5%)
const apart = (a, b) => Math.abs(a - b) > TT(b) && Math.abs(a - b) > TT(a);
const read = p => readFileSync(new URL(p, base), 'utf8');
const labsSrc = read('components/labs.js'), sheetSrc = read('components/sheet.js'), labSrc = read('quad-sheet.js');
const QQ = Q.QUESTIONS;
const similar = (a, b) => { const A = [...a].map(N).sort((x, y) => x - y), B = [...b].map(N).sort((x, y) => x - y), k = A.map((x, i) => F(B[i]).div(F(x))); return k.every(x => x.eq(k[0])); };

// ---- 1. Kit: speakNotation additions (B5) and kit independence ----
const say = TR.speakNotation;
ok('speakNotation: ∛27 → “the cube root of 27”, k³ → “k cubed”, k² → “k squared”, SU ∥ QR → “SU is parallel to QR”, 1:24,000 → “1 to 24,000”', /the cube root of 27/.test(say('∛27')) && /k cubed/.test(say('k³')) && /k squared/.test(say('k²')) && /SU is parallel to QR/.test(say('SU ∥ QR')) && /1 to 24,000/.test(say('1:24,000')) && !/[∛³²∥]/.test(say('∛27 k³ k² SU ∥ QR')));
ok('speakNotation: the earlier rules still hold (√, △, ~, ⟨ ⟩, →, prime), and a clock time or a label colon isn’t read as a ratio', /8 root 2/.test(say('8√2')) && /triangle P S U/.test(say('△PSU')) && / is similar to /.test(say('△PSU ~ △PQR')) && /the vector 0.25, 0.5/.test(say('⟨0.25, 0.5⟩')) && / goes to /.test(say('P → P′')) && /P prime/.test(say('P′'))
  && say('Note: x') === 'Note: x' && say('Round 1: 2 trails') === 'Round 1: 2 trails');
const kitText = ['transforms.js', 'triangles.js', 'ask.js', 'validate.js', 'missions.js', 'frac.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/quad-sheet|quad sheet|cinder ridge|mara quinn/i.test(kitText));

// ---- 2. The central model (A5, A10), recomputed here ----
const SCALE = 24000, FT = F(SCALE).div(12), MILE = 5280;
const ft = x => F(x).mul(FT), mapIn = feet => F(feet).div(FT);
const P = [F(1), F(1)], Qp = [F(1), F(2.5)], R = [F(3), F(2.5)];
const len = (A, B) => TR.hypotenuse(F(B[0]).sub(A[0]), F(B[1]).sub(A[1]));
const PQ = len(P, Qp), QR = len(Qp, R), PR = len(P, R);
ok('1:24,000 → 1 in = 2,000 ft; 1:12,000 → 1,000 ft; 1:63,360 → 1 in = 1 mile', FT.eq(2000) && M.FT_PER_IN.eq(2000) && M.POCKET_FT_PER_IN.eq(1000) && M.SCALE === 24000 && M.POCKET_SCALE === 12000 && F(63360).div(12).eq(MILE));
ok('Trails: P(1, 1), Q(1, 2.5), R(3, 2.5); Creek Climb 1.5, Ridge Traverse 2, Return Run 2.5 (√(1.5² + 2²), the kit’s hypotenuse), loop 6 in', PQ.coef.eq(1.5) && QR.coef.eq(2) && PR.coef.eq(2.5) && PR.rad === 1 && M.PQ.eq(1.5) && M.QR.eq(2) && M.PR.eq(2.5) && M.LOOP.eq(6)
  && eqP(M.PTS.P, P) && eqP(M.PTS.Q, Qp) && eqP(M.PTS.R, R));
ok('Ground: 3,000, 4,000 and 5,000 ft; the loop 12,000 ft ≈ 2.27 → 2.3 mi; 1 mile = 2.64 in on the sheet', ft(1.5).eq(3000) && ft(2).eq(4000) && ft(2.5).eq(5000) && M.toFt(M.LOOP).eq(12000) && r(12000 / MILE, 1) === 2.3 && mapIn(MILE).eq(2.64) && M.toMap(MILE).eq(2.64));
const PS = F(0.6), SQ = PQ.coef.sub(PS), PU = PS.mul(PR.coef).div(PQ.coef), UR = PR.coef.sub(PU), SU = PS.mul(QR.coef).div(PQ.coef);
ok('The Middle Line: PS 0.6, SQ 0.9, PU 1.0, UR 1.5 (PS/SQ = PU/UR), SU 0.8 in = 1,600 ft; S(1, 1.6) and U(1.8, 1.6)', SQ.eq(0.9) && PU.eq(1) && UR.eq(1.5) && SU.eq(0.8) && PS.div(SQ).eq(PU.div(UR)) && ft(SU).eq(1600)
  && ['PS', 'SQ', 'PU', 'UR', 'SU'].every(k => M.MIDDLE[k].eq({ PS, SQ, PU, UR, SU }[k])) && eqP(M.PTS.S, [1, 1.6]) && eqP(M.PTS.U, [1.8, 1.6]) && len(P, M.PTS.S).coef.eq(PS) && len(P, M.PTS.U).coef.eq(PU));
const pocket = X => T.translate(T.dilate(X, 2), [F(1, 4), F(1, 2)]);
ok('Pocket map: k = 2 from O, then ⟨0.25, 0.5⟩: P → (2.25, 2.5), Q → (2.25, 5.5), R → (6.25, 5.5); 4 × 5 → 8 × 10, centred on 8.5 × 11', eqP(pocket(P), [2.25, 2.5]) && eqP(pocket(Qp), [2.25, 5.5]) && eqP(pocket(R), [6.25, 5.5])
  && ['P', 'Q', 'R'].every(n => eqP(M.POCKET[n], pocket(M.PTS[n]))) && N(M.K) === 2 && N(F(8.5).sub(8).div(2)) === 0.25 && N(F(11).sub(10).div(2)) === 0.5);
ok('The move ⟨0.25, 0.5⟩ centres the 8 × 10 map on the Letter page; the stretch to fill it is × 2.125 across and × 2.2 up (not similar)', eqP(M.MOVE, [0.25, 0.5]) && N(F(8.5).div(4)) === 2.125 && N(F(11).div(5)) === 2.2 && !similar([4, 5], [8.5, 11]));
ok('The angle at the trailhead ≈ 53° (53.13°), the angle at Q 90°', r(Math.atan2(2, 1.5) * 180 / Math.PI, 0) === 53 && M.ANGLE_P === 53 && P[0].eq(Qp[0]) && Qp[1].eq(R[1]));
ok('The loop’s area 1.5 sq in (½ × 1.5 × 2) → 6,000,000 sq ft ≈ 0.22 sq mi; the 4 × 5 window 20 → 80 sq in at k = 2', M.LOOP_AREA.eq(1.5) && F(1.5).mul(FT).mul(FT).eq(6000000) && r(6e6 / MILE ** 2, 2) === 0.22 && N(M.BOARD) === 20);
ok('The ridge: Cinder Knob 1,200 ft → 0.6 in at true scale; prism ½ × 2.5 × 0.6 × 4 = 3 cu in; × 2³ = 24, × (½)³ = 0.375; heights × 2 only → 6', F(1200).mul(12).div(SCALE).eq(0.6) && N(M.modelHeight(M.KNOB_FT)) === 0.6 && F(1, 2).mul(2.5).mul(0.6).mul(4).eq(3) && M.RIDGE_VOL.eq(3)
  && N(M.scaled(3, 2, 3)) === 24 && N(M.scaled(3, F(1, 2), 3)) === 0.375 && M.RIDGE_VOL.mul(M.EXAGGERATION).eq(6));
ok('Accuracy standard: 1/50 in × 24,000 = 480 in = 40 ft; 40 ft ÷ 2,000 = 0.02 in; half the 40 ft contour interval = 20 ft', F(1, 50).mul(SCALE).eq(480) && F(1, 50).mul(SCALE).div(12).eq(40) && mapIn(40).eq(0.02) && M.CONTOUR_FT / 2 === 20);
ok('Similar loops: Knob Loop 1.2, 1.6, 2.0 ~ the main loop (k = 0.8); Spur Loop 1, 2, 2.5 isn’t', similar([1.5, 2, 2.5], [1.2, 1.6, 2.0]) && !similar([1.5, 2, 2.5], [1, 2, 2.5]) && F(1.2).div(1.5).eq(0.8) && M.similar(M.MAIN_LOOP, M.KNOB_LOOP) && !M.similar(M.MAIN_LOOP, M.SPUR_LOOP));

// ---- 3. Every lesson answer (A7) and its traps (A10) ----
// [id, answer, spec traps]: the answers and traps recomputed here.
const NUM = [
  ['sd-scale-ft', N(FT), [24000]], ['sd-creek', N(ft(1.5)), [1.5 * 24000, r(2000 / 1.5, 1)]], ['sd-traverse', N(ft(2)), [2 * 24000]],
  ['sd-diagonal', N(PR.coef), [3.5, 6.25]], ['sd-diagonal-ft', N(ft(PR.coef)), [N(ft(3.5))]], ['sd-loop-ft', N(ft(6)), [N(ft(3.5))]], ['sd-loop-mi', r(12000 / MILE, 1), [12]],
  ['sd-mile-map', N(mapIn(MILE)), [r(2000 / MILE, 2)]], ['sd-plan', N(mapIn(1500)), [1500 * 2000]], ['sd-redraw-scale', 12000, [1000, 48000]], ['sd-redraw-creek', 3, [0.75, 1.5]], ['sd-alaska', 63360 / 12, [63360]],
  ['kc-sd-1', N(ft(3.25)), [3.25 * 24000]], ['kc-sd-2', N(mapIn(4500)), [4500 * 2000]], ['kc-sd-3', 2.5 * 1000, [N(ft(2.5))]],
  ['pr-solve-in', 1.75 * 24000, [r(1.75 / 24000, 6)]], ['pr-solve-ft', 3500, [42000]], ['pr-accuracy', 40, [480]], ['pr-accuracy-map', N(mapIn(40)), [40 * 2000]], ['pr-contour', 20, [40]],
  ['pr-ss-ur', N(UR), [r(N(PU.mul(PS).div(SQ)), 4), N(PU.mul(PQ.coef).div(PS))]], ['pr-ss-ft', N(ft(UR)), [N(ft(PU.mul(PS).div(SQ)))]], ['pr-ss-su', N(ft(SU)), [r(N(ft(QR.coef.mul(PS).div(SQ))), 1), N(SU)]],
  ['pr-gps', N(mapIn(F(2.5).mul(MILE))), [2.5 * MILE]], ['kc-pr-1', N(F(1.5).mul(0.8).div(1.2)), [r(1.5 * 1.2 / 0.8, 4), 1.5 * 2.0 / 1.2]], ['kc-pr-2', N(ft(0.25)), [0.25 * 24000]],
  ['sf-angle', 53, [106]], ['sf-side', 4, [2]], ['sf-k-upper', 0.8, [1.25, 0.3]], ['sf-upper-ft', 3200, [5000]], ['sf-window-fit', 2.125, [2.2]], ['kc-sf-2', N(F(2).mul(F(1.8).div(1.2))), [N(F(2).mul(F(1.2).div(1.8))), 2.6]],
  ['sc-k', 2, [0.5]], ['sc-k-back', 0.5, [2]], ['sc-perimeter', 12, [24]], ['sc-area-window', 80, [40]], ['sc-area-loop', 6, [3]], ['sc-ground-area', 6000000, [3000, 1.5 * 24000 ** 2]],
  ['sc-ground-sqmi', r(6e6 / MILE ** 2, 2), [r(6e6 / MILE, 1)]], ['sc-ratio-area', 24000 ** 2, [24000]], ['sc-true-height', 0.6, [14400, 0.05]],
  ['sc-ridge-vol', 3, [6, 1]], ['sc-vol-half', 0.375, [1.5, 0.75]], ['sc-vol-double', 24, [6, 12]], ['sc-vol-k', 3, [9]], ['sc-board-half', 5, [10, 2.5]], ['sc-exaggerated', 6, [24]],
  ['kc-sc-1', 9, [3]], ['kc-sc-2', 40, [10, 20]]
];
const KEY = {
  'sd-scale-ft': 2000, 'sd-creek': 3000, 'sd-traverse': 4000, 'sd-diagonal': 2.5, 'sd-diagonal-ft': 5000, 'sd-loop-ft': 12000, 'sd-loop-mi': 2.3, 'sd-mile-map': 2.64, 'sd-plan': 0.75,
  'sd-redraw-scale': 12000, 'sd-redraw-creek': 3, 'sd-alaska': 5280, 'kc-sd-1': 6500, 'kc-sd-2': 2.25, 'kc-sd-3': 2500,
  'pr-solve-in': 42000, 'pr-solve-ft': 3500, 'pr-accuracy': 40, 'pr-accuracy-map': 0.02, 'pr-contour': 20, 'pr-ss-ur': 1.5, 'pr-ss-ft': 3000, 'pr-ss-su': 1600, 'pr-gps': 6.6, 'kc-pr-1': 1, 'kc-pr-2': 500,
  'sf-angle': 53, 'sf-side': 4, 'sf-k-upper': 0.8, 'sf-upper-ft': 3200, 'sf-window-fit': 2.125, 'kc-sf-2': 3,
  'sc-k': 2, 'sc-k-back': 0.5, 'sc-perimeter': 12, 'sc-area-window': 80, 'sc-area-loop': 6, 'sc-ground-area': 6000000, 'sc-ground-sqmi': 0.22, 'sc-ratio-area': 576000000,
  'sc-true-height': 0.6, 'sc-ridge-vol': 3, 'sc-vol-half': 0.375, 'sc-vol-double': 24, 'sc-vol-k': 3, 'sc-board-half': 5, 'sc-exaggerated': 6, 'kc-sc-1': 9, 'kc-sc-2': 40
};
const numBad = [];
for (const [id, a, traps] of NUM) {
  const x = QQ[id];
  if (!x || x.type !== 'number') { numBad.push(id + ': missing or not a number item'); continue; }
  if (!near(a, KEY[id]) || !near(Number(x.answer), a, 1e-9)) numBad.push(`${id}: ${x.answer} vs ${a} vs spec ${KEY[id]}`);
  const labTraps = (x.traps || []).map(t => Number(t.value));
  const offered = traps.filter(t => apart(t, a));
  if (!offered.every(t => labTraps.some(v => near(v, t, 1e-6 + Math.abs(t) * 1e-4)))) numBad.push(`${id}: traps ${labTraps} vs spec ${traps}`);
}
ok(`All ${NUM.length} number items: the lab’s answer equals the one recomputed here and the spec’s A7 value, and it offers each spec trap`, numBad.length === 0, numBad);
ok('sc-ridge-vol’s prism-third trap is ⅓ × (½ × 2.5 × 0.6) × 4 = ⅓ × 0.75 × 4 = 1 (A7; the spec’s A10 script lists ⅓ × 2.5 × 0.6 × 4 = 2: reported)', QQ['sc-ridge-vol'].traps.some(t => t.code === 'prism-third' && near(t.value, 1)));
ok('Point items: sd-redraw-point (6, 5); sf-image-p (2.25, 2.5); sf-image-r (6.25, 5.5); kc-sf-1 (2.25, 5.5): each the kit’s dilate then translate', eqP(QQ['sd-redraw-point'].fields.map(f => f.answer), T.dilate(R, 2)) && eqP(QQ['sf-image-p'].fields.map(f => f.answer), pocket(P))
  && eqP(QQ['sf-image-r'].fields.map(f => f.answer), pocket(R)) && eqP(QQ['kc-sf-1'].fields.map(f => f.answer), pocket(Qp)));
const right = x => x.options.find(o => o.correct).text;
ok('Choice items (A7): 1:24,000 shows the most detail; 0.9/0.6 = 1.2/0.8 parallel (yes); 1.0/0.5 ≠ 1.5/1.0 (no); Knob Loop similar (yes), Spur Loop not (no), window not (no), stretch not (no), kc-sf-3 similar (yes); shading area × 4', /24,000/.test(right(QQ['sd-detail']))
  && [['kc-pr-3', F(0.9).div(0.6).eq(F(1.2).div(0.8))], ['pr-converse', F(1).div(0.5).eq(F(1.5).div(1))], ['sf-test-upper', similar([1.5, 2, 2.5], [1.2, 1.6, 2.0])], ['sf-test-spur', similar([1.5, 2, 2.5], [1, 2, 2.5])], ['sf-window', similar([4, 5], [8.5, 11])], ['sf-stretch', similar([4, 5], [4 * 2.125, 5 * 2.2])], ['kc-sf-3', similar([2, 3, 4], [3, 4.5, 6])]].every(([id, truth]) => right(QQ[id]) === (truth ? 'yes' : 'no')) && right(QQ['kc-sc-3']) === '× 4');

// ---- 4. Every question is well-formed, accepts its own answer, and every trap is reached with its code ----
const A8_SPEC = ['units-not-converted', 'divide-not-multiply', 'scale-inverted', 'scale-direction', 'ratio-vs-words', 'copied-length', 'scale-detail', 'added-legs', 'no-root', 'loop-missing-leg', 'miles-feet', 'proportion-upside-down', 'scale-not-uniform', 'half-missed',
  'ss-inverted', 'ss-part-whole', 'converse-ratio', 'missed-step', 'order-matters', 'translation-only', 'k-inverted', 'add-not-multiply', 'angle-scaled', 'ratio-check', 'one-ratio-only', 'congruent-not-similar', 'same-size-only', 'fit-not-similar', 'fit-wrong-side', 'stretch-is-similar',
  'perimeter-k-squared', 'k-not-squared', 'area-units-squared', 'cubed-for-area', 'area-unchanged', 'prism-half', 'prism-third', 'k-not-cubed', 'k-squared-for-volume', 'cube-root'];
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
ok('The misconception list is exactly the spec’s 40 codes (A8)', [...A8].sort().join() === A8_SPEC.slice().sort().join() && A8_SPEC.length === 40);
ok('Every A8 code is in one of the report’s six slip groups, and every group code is an A8 or kit code', A8_SPEC.every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))) && Object.keys(Q.SLIP_GROUPS).length === 6 && Object.values(Q.SLIP_GROUPS).flatMap(G => G.codes).every(c => A8.has(c) || Q.KIT_CODES[c]));
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x || !x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!x) return `${where} ${id}: missing`;
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (/undefined|NaN|\[object|Infinity|\bnull\b/.test(x.prompt + x.solution + x.hints.join() + (x.options || []).map(o => o.text + (o.feedback || '')).join() + (x.fields || []).map(f => f.label + (f.traps || []).map(t => t.message).join()).join() + (x.traps || []).map(t => t.message).join() + (x.comboTraps || []).map(c => c.message).join())) bad.push('text has undefined/NaN/null');
  if (typeof x.speak !== 'function') bad.push('speak');
  if (x.type === 'number') {
    if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer');
    for (const t of x.traps || []) { codes.push(t.code); const res = V.checkNumber(x, String(t.value)); if (res.correct) bad.push('trap = answer ' + t.value); if (res.code !== t.code) bad.push('trap not reached ' + t.value); }
  } else if (x.type === 'fields') {
    if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)])), x.comboTraps).correct) bad.push('own answer');
    for (const f of x.fields) for (const t of f.traps || []) { codes.push(t.code); if (V.checkNumber(f, String(t.value)).correct) bad.push('trap = answer'); }
    for (const c of x.comboTraps || []) { codes.push(c.code); const inp = Object.fromEntries(x.fields.map(f => [f.id, String(c.values[f.id] ?? f.answer)])), res = V.checkFields(x.fields, inp, x.comboTraps); if (res.correct) bad.push('combo = answer ' + JSON.stringify(c.values)); else if (res.code !== c.code) bad.push('combo not reached ' + JSON.stringify(c.values)); }
  } else if (x.type === 'choice') {
    if (x.options.filter(o => o.correct).length !== 1 || x.options.length < 2) bad.push('one right');
    if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options');
    x.options.filter(o => !o.correct).forEach(o => codes.push(o.code));
    if (!V.checkChoice(x.options, x.options.find(o => o.correct).id).correct) bad.push('own answer');
  } else bad.push('type ' + x.type);
  const unknown = codes.filter(c => c && !A8.has(c) && !Q.KIT_CODES[c]);
  if (unknown.length) bad.push('codes not in A8: ' + unknown.join(','));
  return bad.length ? `${where} ${id}: ${bad.join('; ')}` : null;
}
const problems = Object.entries(QQ).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
ok(`All ${Object.keys(QQ).length} lesson questions are well-formed, accept their own answer, every trap and combination trap is reached with its code, and every code is in A8`, problems.length === 0, problems.slice(0, 6));
ok('Number answers accept commas and fractions where A7 allows them (12,000; 3/8; 1/2), and the miles and square-mile tolerances', V.checkNumber(QQ['sd-loop-ft'], '12,000').correct && V.checkNumber(QQ['sc-vol-half'], '3/8').correct && V.checkNumber(QQ['sc-k-back'], '1/2').correct
  && V.checkNumber(QQ['sd-loop-mi'], '2.27').correct && V.checkNumber(QQ['sc-ground-sqmi'], '0.215').correct && !V.checkNumber(QQ['sd-loop-mi'], '2.5').correct);
const usedCodes = new Set(); const collect = x => { if (!x || typeof x !== 'object') return; for (const o of x.options || []) if (!o.correct && o.code) usedCodes.add(o.code); for (const f of x.fields || []) for (const t of f.traps || []) usedCodes.add(t.code); for (const t of [...(x.traps || []), ...(x.comboTraps || [])]) usedCodes.add(t.code); };
Object.values(QQ).forEach(collect); for (let k = 1; k <= 4; k++) Object.values(Q.finalQuestions(k)).forEach(collect);
for (const Pr of Object.values(Q.PRACTICE)) for (let n = 0; n < 200; n++) { const X = Pr.questions(n); Pr.ids.forEach(id => collect(X[id])); }
// Some A8 codes name a written or spoken slip the tutor looks for, not a typed trap; the spec lists where each appears.
ok('Every A8 code is used by a trap somewhere in the lab', A8_SPEC.every(c => usedCodes.has(c)), A8_SPEC.filter(c => !usedCodes.has(c)));
ok('sc-write is a written response, saved and printed on the ride map, not a graded question kind', !QQ['sc-write'] && !Q.questionKinds()['sc-write'] && /writtenResponse\(ctx, 'sc-write'/.test(labSrc) && /P\.written\('sc-write'\)/.test(sheetSrc));

// ---- 5. Practice: every sheet of every space, recomputed here (A6 item 9, A10) ----
const ans = x => (x.type === 'fields' ? x.fields.map(f => Number(f.answer)) : x.type === 'choice' ? right(x) : Number(x.answer));
const pProblems = [], pBad = [];
for (const [mid, Pr] of Object.entries(Q.PRACTICE)) for (let n = 0; n < 400; n++) { const X = Pr.questions(n); for (const id of Pr.ids) { const res = checkQ(id, X[id], `${mid} sheet ${n}`); if (res) pProblems.push(res); } }
ok('Practice: 400 seeded sheets per lesson (1,600 sheets), every question well-formed and accepting its own answer, every trap reached with its code', pProblems.length === 0, pProblems.slice(0, 6));
for (let n = 0; n < 400; n++) {
  const a = Q.PRACTICE.scale.questions(n), as = a.sheet;
  if (!near(ans(a['p-sd-real']), N(F(as.L).mul(2000))) || F(as.L).eq(1) || !near(ans(a['p-sd-pocket']), as.D / 1000)) pBad.push('scale ' + n);
  const b = Q.PRACTICE.proportion.questions(n), bs = b.sheet;
  if (!near(ans(b['p-pr-ss']), N(F(bs.PU).mul(F(bs.SQ)).div(F(bs.PS)))) || F(bs.PS).eq(F(bs.SQ)) || !F(bs.UR).mul(10).int || N(bs.UR) > 2.4 || !near(ans(b['p-pr-reverse']), bs.D / 2000)) pBad.push('proportion ' + n);
  const c = Q.PRACTICE.similar.questions(n), cs = c.sheet;
  if (!near(ans(c['p-sf-missing']), N(F(cs.X.B[cs.X.side]).mul(F(cs.X.k)))) || ans(c['p-sf-test']) !== (similar(cs.T.B, cs.T.C) ? 'similar' : 'not similar')) pBad.push('similar ' + n);
  const d = Q.PRACTICE.factors.questions(n), ds = d.sheet, ka = F(ds.A.k), kv = F(ds.V.k);
  if (!near(ans(d['p-sc-area']), N(F(ds.A.A).mul(ka).mul(ka))) || !near(ans(d['p-sc-volume']), N(F(ds.V.V).mul(kv).mul(kv).mul(kv)))) pBad.push('factors ' + n);
}
ok('400 seeded sheets of each kind: every answer recomputed here (× 2,000; ÷ 1,000; PU·SQ/PS a whole number of tenths ≤ 2.4 with PS ≠ SQ; ÷ 2,000; side × k; similar from all three ratios; × k²; × k³); 1 in skipped', pBad.length === 0, pBad.slice(0, 6));
ok('Practice spaces (A10): 24 quarter inches (0.25–6.25, not 1), 24 pocket distances 500–6,250, 24 reverse distances 500–12,000, 68 side-splitters, 60 missing sides, 80 tests (both answers), 40 area and 40 volume sheets', M.QUARTERS.length === 24 && !M.QUARTERS.some(L => L.eq(1)) && M.POCKET_FEET.length === 24 && M.POCKET_FEET[23] === 6250
  && M.REVERSE_FEET.length === 24 && M.REVERSE_FEET[23] === 12000 && M.SPLITS.length === 68 && M.MISSING.length === 60 && M.TESTS.length === 80 && M.TESTS.some(t => similar(t.B, t.C)) && M.TESTS.some(t => !similar(t.B, t.C)) && M.AREA_SHEETS.length === 40 && M.VOLUME_SHEETS.length === 40);
ok('Practice ids don’t collide with lesson or final ids, every lesson has a set of 24, and the eight practice kinds are the spec’s', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)) && Q.MISSIONS.every(m => Q.PRACTICE[m.id] && Q.PRACTICE[m.id].count === 24) && M.PRACTICE_COUNT === 24
  && Object.values(Q.PRACTICE).flatMap(p => p.ids).sort().join() === ['p-sd-real', 'p-sd-pocket', 'p-pr-ss', 'p-pr-reverse', 'p-sf-missing', 'p-sf-test', 'p-sc-area', 'p-sc-volume'].sort().join());

// ---- 6. The final's four rounds (A9, A10) ----
const ROUNDS = [
  { id: 'A', real: 2.75, miles: 15000, pocket: 4500, ss: [0.8, 1.2, 1.4], rev: 3500, conv: [0.6, 0.9, 0.8, 1.2], img: [[2, 1], 2, [1, 0]], miss: [[1.2, 1.6, 2.0], 1.5, 1], test: [[1.5, 2, 2.5], [2.4, 3.2, 4.0]], area: [2.5, 2], vol: [56, 0.5], scale: 3000 },
  { id: 'B', real: 3.75, miles: 9000, pocket: 3750, ss: [1.0, 0.6, 1.5], rev: 5500, conv: [1.0, 0.5, 1.2, 0.8], img: [[1.5, 2], 2, [0, 1]], miss: [[1.5, 2, 2.5], 1.4, 2], test: [[1.2, 1.6, 2.0], [1.8, 2.4, 2.8]], area: [6, 1.5], vol: [4, 2], scale: 20000 },
  { id: 'C', real: 3.5, miles: 20000, pocket: 5250, ss: [0.5, 0.7, 1.0], rev: 2500, conv: [0.9, 0.6, 1.5, 1.0], img: [[1, 3], 3, [0.5, 0.5]], miss: [[0.9, 1.2, 1.5], 2.5, 2], test: [[0.9, 1.2, 1.5], [2.7, 3.6, 4.5]], area: [2, 3], vol: [2, 3], scale: 60000 },
  { id: 'D', real: 4.25, miles: 18000, pocket: 6250, ss: [1.2, 0.9, 1.6], rev: 7500, conv: [0.8, 0.4, 1.0, 0.6], img: [[2.5, 1], 2, [-1, 1]], miss: [[1.5, 2, 2.5], 1.8, 1], test: [[2, 3, 4], [3, 4.5, 5.5]], area: [5, 0.5], vol: [10, 1.5], scale: 96000 }
];
const WANT = {
  A: { 'f-sd-real': 5500, 'f-sd-miles': 2.8, 'f-sd-pocket': 4.5, 'f-pr-ss': 2.1, 'f-pr-reverse': 1.75, 'f-pr-converse': true, 'f-sf-image': [5, 2], 'f-sf-missing': 2.4, 'f-sf-test': true, 'f-sc-area': 10, 'f-sc-volume': 7, 'f-sc-k': 8 },
  B: { 'f-sd-real': 7500, 'f-sd-miles': 1.7, 'f-sd-pocket': 3.75, 'f-pr-ss': 0.9, 'f-pr-reverse': 2.75, 'f-pr-converse': false, 'f-sf-image': [3, 5], 'f-sf-missing': 3.5, 'f-sf-test': false, 'f-sc-area': 13.5, 'f-sc-volume': 32, 'f-sc-k': 1.2 },
  C: { 'f-sd-real': 7000, 'f-sd-miles': 3.8, 'f-sd-pocket': 5.25, 'f-pr-ss': 1.4, 'f-pr-reverse': 1.25, 'f-pr-converse': true, 'f-sf-image': [3.5, 9.5], 'f-sf-missing': 3.75, 'f-sf-test': true, 'f-sc-area': 18, 'f-sc-volume': 54, 'f-sc-k': 0.4 },
  D: { 'f-sd-real': 8500, 'f-sd-miles': 3.4, 'f-sd-pocket': 6.25, 'f-pr-ss': 1.2, 'f-pr-reverse': 3.75, 'f-pr-converse': false, 'f-sf-image': [4, 3], 'f-sf-missing': 3.6, 'f-sf-test': false, 'f-sc-area': 1.25, 'f-sc-volume': 33.75, 'f-sc-k': 0.25 }
};
ok('The model’s rounds A–D are the spec’s', JSON.stringify(M.ROUNDS.map(X => ({ ...X }))) === JSON.stringify(ROUNDS), M.ROUNDS);
const fProblems = [], roundBad = [], repeats = [];
const LESSON_NUMS = new Set(Object.values(KEY));
ROUNDS.forEach((X, i) => {
  const W = WANT[X.id], Fq = Q.finalQuestions(i + 1), fails = [];
  for (const id of Q.FINAL_IDS) { const res = checkQ(id, Fq[id], 'round ' + X.id); if (res) fProblems.push(res); }
  const v = {
    'f-sd-real': N(ft(X.real)), 'f-sd-miles': r(X.miles / MILE, 1), 'f-sd-pocket': X.pocket / 1000, 'f-pr-ss': N(F(X.ss[2]).mul(X.ss[1]).div(X.ss[0])), 'f-pr-reverse': N(mapIn(X.rev)),
    'f-pr-converse': F(X.conv[0]).div(X.conv[1]).eq(F(X.conv[2]).div(X.conv[3])), 'f-sf-image': T.translate(T.dilate(X.img[0], X.img[1]), X.img[2]).map(N), 'f-sf-missing': N(F(X.miss[0][X.miss[2]]).mul(X.miss[1])),
    'f-sf-test': similar(...X.test), 'f-sc-area': N(F(X.area[0]).mul(X.area[1]).mul(X.area[1])), 'f-sc-volume': N(F(X.vol[0]).mul(X.vol[1]).mul(X.vol[1]).mul(X.vol[1])), 'f-sc-k': N(F(24000).div(X.scale))
  };
  for (const [id, w] of Object.entries(W)) {
    const lab = Fq[id], got = id === 'f-sf-image' ? ans(lab) : lab.type === 'choice' ? !/^(no|not)/i.test(right(lab)) : ans(lab);
    const same = Array.isArray(w) ? eqP(v[id], w) && eqP(got, w) : typeof w === 'boolean' ? v[id] === w && got === w : near(v[id], w) && near(got, w);
    if (!same) fails.push(`${id}: lab ${JSON.stringify(got)}, here ${JSON.stringify(v[id])}, spec ${JSON.stringify(w)}`);
  }
  // the image's two named traps: translation only and dilation only (missed-step)
  const combos = (Fq['f-sf-image'].comboTraps || []).map(c => [c.values.x, c.values.y].join());
  if (!combos.includes(T.translate(X.img[0], X.img[2]).map(N).join()) || !combos.includes(T.dilate(X.img[0], X.img[1]).map(N).join())) fails.push('f-sf-image traps');
  if (fails.length) roundBad.push(X.id + ': ' + fails.join('; '));
  for (const id of ['f-sd-real', 'f-sd-miles', 'f-sd-pocket', 'f-pr-ss', 'f-pr-reverse', 'f-sf-missing', 'f-sc-area', 'f-sc-volume', 'f-sc-k']) if (LESSON_NUMS.has(v[id])) repeats.push(`${X.id} ${id} = ${v[id]}`);
});
ok('Final: all 12 items in all four rounds are well-formed, accept their own answer, and every trap is reached with its code', fProblems.length === 0, fProblems.slice(0, 6));
ok('Final rounds A–D: every value recomputed here equals the lab’s and the spec’s table, and the image item names translation-only and dilation-only', roundBad.length === 0, roundBad);
ok('No computed final value repeats a lesson answer', repeats.length === 0, repeats);
ok('No final choice item keeps its right option in the same position in all four rounds (both answers occur)', Q.FINAL_IDS.every(id => Q.finalQuestions(1)[id].type !== 'choice' || new Set([1, 2, 3, 4].map(k => Q.finalQuestions(k)[id].options.findIndex(o => o.correct))).size > 1)
  && new Set(ROUNDS.map(X => WANT[X.id]['f-pr-converse'])).size === 2 && new Set(ROUNDS.map(X => WANT[X.id]['f-sf-test'])).size === 2);
ok('Final miles round cleanly to 0.1 (not near a rounding boundary)', ROUNDS.every(X => { const m = X.miles / MILE * 10; return Math.abs(m - Math.floor(m) - 0.5) > 0.05; }));
ok('Final: pass mark 10 of 12 on the first try; 12 items, three per lesson; round 5 repeats round 1; the title is “Unit 6 Final”', Q.PASS_MARK === 10 && Q.FINAL_IDS.length === 12 && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief && /firstTry: true/.test(labSrc) && /title: 'Unit 6 Final'/.test(labSrc)
  && Object.values(Q.TOPICS).every(ids => Q.FINAL_IDS.filter(f => Q.FINAL_SKILLS[f].every(s => ids.includes(s))).length === 3));
ok('Final items map to their A7 skills in every round', Q.FINAL_IDS.every(id => [1, 2, 3, 4].every(k => Q.finalQuestions(k)[id].ideas.join() === Q.FINAL_SKILLS[id].join())));

// ---- 7. Interactives (B3) and the workbench ----
ok('The five tools save their state under their own keys (table, connector, enlarger, tester, bench), and the report counts them', ['table', 'connector', 'enlarger', 'tester', 'bench'].every(k => new RegExp(`setData\\('${k}'`).test(labsSrc) && labSrc.includes(`['${k}', `)));
ok('Keyboard: the enlarger’s pad moves by the arrow keys, with buttons for each direction, and the k slider is a range input', /ArrowLeft[\s\S]*ArrowRight[\s\S]*ArrowUp[\s\S]*ArrowDown/.test(labsSrc) && /qs-arrowbtn/.test(labsSrc) && /slider\(/.test(labsSrc));
ok('Drawing positions are for rendering only: no question or sheet code reads a drawn position', !/getBoundingClientRect|offsetX|clientX/.test(read('logic/questions.js') + sheetSrc) && !/getBoundingClientRect/.test(labsSrc));
ok('Every workbench card has its simple and advanced parts (11 cards)', Object.keys(WORKBENCH).length === 11 && Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length) && !/undefined|NaN/.test(JSON.stringify(WORKBENCH)));
// Review fixes F2, F4, F5 (2026-12-06)
{ const page = read('quad-sheet.js'), labs = read('components/labs.js'), w = WORKBENCH.missing;
  ok('Lesson 3 teaches missing measures: the card (find k from one pair, then multiply; k < 1 big → small; angles unchanged) comes before sf-side', !!w && /find k from one matching pair, then multiply/.test(w.simple.concept) && /less than 1/.test(w.advanced.full) && /angle doesn’t change/.test(w.advanced.sub)
    && page.indexOf("wb(ctx, 'missing')") > -1 && page.indexOf("wb(ctx, 'missing')") < page.indexOf("'sf-side'") && !/= 4 in/.test(w.simple.example));
  ok('The map table passes the chosen scale to the drawing, which adds a 1,000 ft bar at that scale', /altScale: st\.scale/.test(labs) && /At 1:\$\{S\(alt\)\} · 1,000 ft/.test(labs));
  ok('The enlarger shows the side ratios to the sheet', /'Ratios to the sheet', sideRatios/.test(labs)); }

// ---- 8. Disclaimers (A4, B6) ----
const B6 = ['The ridge, its trails, the trail alliance and every distance in this lab are fictional, drawn in the style of a USGS 1:24,000 topographic map.',
  'Map distances are horizontal and measured along straight segments, so a real trail is a little longer than the map says.',
  'This lab is about scale, not route choice: it gives no riding, navigation-safety or trail advice. Real rides need current maps and local trail information.',
  "The relief model's 2× vertical exaggeration is a design choice made for this lesson, not a standard.",
  'Real organizations (the USGS and others) are named as context only; none is affiliated with Mathlete.'];
ok('The five B6 disclaimer strings are the model’s, word for word (typographic apostrophe), and page 1 of the ride map carries 1–3', B6.map(t => t.replace(/'/g, '’')).join('|') === M.DISCLAIMERS.join('|') && M.MAP_NOTES.join('|') === M.DISCLAIMERS.slice(0, 3).join('|'));
ok('B6 placement: all five on the opening; 2 beside the map table; 3 beside the loop items and the connector planner; 4 beside the resin bench; the ride map’s page 2 prints all five', /const opening = [^\n]*\[FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE, EXAGGERATION_NOTE, AFFILIATION_NOTE\]/.test(labSrc)
  && /mapTable\(ctx\)\), notes\(STRAIGHT_NOTE\)/.test(labSrc) && /'sd-loop-mi'\]\), notes\(ROUTE_NOTE\)/.test(labSrc) && /connectorPlanner\(ctx\)\), notes\(ROUTE_NOTE\)/.test(labSrc) && /resinBench\(ctx\)\), notes\(EXAGGERATION_NOTE/.test(labSrc)
  && /MAP_NOTES\.flatMap/.test(sheetSrc) && /qs-page2[\s\S]*DISCLAIMERS\.map/.test(sheetSrc));
ok('No real map, place or brand is presented as the alliance’s (B8): no USGS quad names, seals or brand names in the drawings or the ride map', !/Quadrangle|USGS seal|Strava|Trailforks|Garmin|Komoot|Gaia/i.test(labsSrc + sheetSrc));

// ---- 9. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(a => a.id === 'quad-sheet');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: an MTB lab at learning-lab/quad-sheet/, home Scale Drawings, gameId quad-sheet, replaces nothing', act && !act.sport && act.type === 'lab' && act.route === 'learning-lab/quad-sheet/' && act.home === 'geo.scale-drawings' && act.tracking.gameId === 'quad-sheet' && act.status === 'live' && act.listed !== false);
ok('All 12 of the unit’s skills are practised and tracked', SKILLS.length === 12 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 12);
ok('Every question kind (66 lesson, 8 practice, 12 final = 86; sc-write is written work) is mapped to skills', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === 86 && Object.keys(Q.questionKinds()).length === 86 && Object.keys(QQ).length === 66);
ok('Each lesson’s questions practise only that lesson’s skills', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }));
ok('Mission routes (B1): #scale #proportion #similar #factors, one per topic, in story order', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === 'geo.scale-drawings#scale,geo.proportional-reasoning#proportion,geo.similar-figures#similar,geo.scale-factors#factors' && Q.MISSIONS.map(m => m.id).join() === 'scale,proportion,similar,factors');
ok('Badges: Scale Drawings, Proportional Reasoning, Similar Figures, Scale Factors (the topic names)', Q.MISSIONS.map(m => m.badge).join() === 'Scale Drawings,Proportional Reasoning,Similar Figures,Scale Factors');
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));
const rw = readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8');
ok('rewards.sql: the quad-sheet lab row (geo, session) and quad-sheet.final with the 12 final ids', /\('quad-sheet',\s+'Similarity and Scale',\s+'lab',\s+'geo',\s+'session'/.test(rw) && Q.FINAL_IDS.every(id => rw.includes(`'quad-sheet:${id}'`)) && rw.includes("('quad-sheet.final', 'quad-sheet'"));
const main = read('main.js');
ok('main.js: questionId is "quad-sheet:<id>", Exit goes back to ?from= (classes, ski/classes, teacher-curriculum) or Scale Drawings', /questionId: GAME \+ ':' \+ r\.questionId/.test(main) && /const GAME = 'quad-sheet'/.test(main) && /\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(main) && main.includes("'../../classes/geometry/scale-drawings/'"));
const css = read('styles/quad-sheet.css');
ok('Print: Letter with 0.25 in margins; page 1 the 8 × 10 in map, then a page break; page 2 in black, sections kept whole; the page wrapper’s padding and min-height reset', /@page \{ size: letter; margin: 0\.25in/.test(css) && /\.qs \.qs-pocket \{ width: 8in; height: 10in/.test(css) && /\.qs-page1 \{[^}]*break-after: page/.test(css)
  && /\.qs \.qs-page2 h2[^{]*\{ color: #000 !important/.test(css) && /break-inside: avoid/.test(css) && /\.qs \.ls-wrap, \.qs \.ls-main, \.qs \.ms-mission \{ min-height: 0; padding: 0/.test(css));
ok('The ride map is drawn at 96 units per inch: an 8 × 10 in frame (768 × 960) with a 1 in scale bar for 1,000 ft', /const U = 96/.test(sheetSrc) && N(M.WINDOW.w) * 2 * 96 === 768 && N(M.WINDOW.h) * 2 * 96 === 960 && /X\(0\.3\), y1: Y\(1\.3\), x2: X\(1\.3\)/.test(sheetSrc));
ok('The symbol font covers √ ∛ ∥ ⟨ ⟩ → ≈ ′ ² ³ ∠ △ (B2)', /unicode-range: U\+221A, U\+221B, U\+2225, U\+27E8, U\+27E9, U\+2192, U\+2248, U\+2032, U\+00B2, U\+00B3, U\+2220, U\+25B3/.test(css));

console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

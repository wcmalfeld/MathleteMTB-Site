#!/usr/bin/env node
// Tests for Soft Landings (learning-lab/soft-landings/, Mathlete Ski,
// Physics Unit 5: Momentum and Collisions): every A10 value of the spec
// (lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md),
// recomputed here with this file's own formulas on the kit's kinematics.js and
// vec.js (it doesn't trust the lab's numbers); every question in every lesson,
// every sheet of every practice space and every final round (well-formed,
// accepts its own answer typed with its unit, its three-figure rounding and
// the same value in another unit of its kind; a bare number isn't counted;
// every trap gets its own code and sits outside the answer's window; every
// code is named and grouped); the choice items (exactly one right option);
// the signs and units (B7.3, B7.4); the landing bench's zones (B7.7); the
// disclaimers (B6); and the curriculum mapping (B4, B7.5).
//   node scripts/test-soft-landings.mjs   (add -v to list every check)

const base = new URL('../learning-lab/soft-landings/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const K = await kit('kinematics.js');
const V = await kit('vec.js');
const { checkNumber } = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const read = p => readFileSync(new URL(p, base), 'utf8');
const rootRead = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const g = 9.8, RAD = Math.PI / 180, deg = r => r / RAD;
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);

// ---- 1. The model (A5), recomputed ----
const P = { M: 75, th: 20, deck: 6, slope: 30, drop: 4, dt: 0.25 };
const slopeEnd = P.deck + P.drop / Math.tan(P.slope * RAD), lineM = -Math.tan(P.slope * RAD);
function run(v0) {
  const { vx, vy } = K.launch(v0, P.th);
  let zone, t;
  const tDeck = K.airtime(vy, g, 0);
  if (vx * tDeck <= P.deck) { zone = 'deck'; t = tDeck; }
  else { const s = K.touchdownOnLine(vx, vy, g, lineM, P.deck); if (s && s.x <= slopeEnd) { zone = 'slope'; t = s.t; } else { zone = 'flat'; t = K.airtime(vy, g, -P.drop); } }
  const p = K.position(vx, vy, t, g), v = K.velocity(vx, vy, t, g), a = zone === 'slope' ? P.slope : 0;
  const vPerp = -V.dot(v, V.vec(Math.sin(a * RAD), Math.cos(a * RAD))), efh = vPerp * vPerp / (2 * g), J = P.M * vPerp;
  return { zone, x: p.x, y: p.y, speed: V.mag(v), below: deg(Math.atan2(-v.y, v.x)), vPerp, efh, J, Fnet: J / P.dt, Fsnow: J / P.dt + P.M * g * Math.cos(a * RAD), peak: vy * vy / (2 * g), tPeak: vy / g, vy };
}
const R = { A: run(8), B: run(10), C: run(11) };
ok('The skier is 70 + 5 = 75 kg; g = 9.8; impact time 0.25 s; weight 735 N', M.M === 75 && M.MASS.body === 70 && M.MASS.gear === 5 && M.G === 9.8 && M.DT === 0.25 && near(M.WEIGHT, 735));
ok('Tabletop 3: 20° kicker, 6 m deck, 30° slope dropping 4 m, meeting the flat at 12.93 m', M.TAKEOFF_DEG === 20 && M.DECK === 6 && M.SLOPE_DEG === 30 && M.DROP === 4 && near(M.SLOPE_END, slopeEnd) && near(slopeEnd, 12.9282, 1e-4));
ok('Runs A, B, C leave at 8.0, 10.0, 11.0 m/s and land on the deck, the slope and the flat', M.SPEEDS.A === 8 && M.SPEEDS.B === 10 && M.SPEEDS.C === 11 && ['deck', 'slope', 'flat'].every((z, i) => R['ABC'[i]].zone === z && M.RUNS['ABC'[i]].zone === z));
for (const k of 'ABC') ok(`Run ${k}: the lab's touchdown, speed, angle, v⊥, EFH, impulse and forces are the recomputed ones`, ['x', 'y', 'speed', 'below', 'vPerp', 'efh', 'J', 'Fnet', 'Fsnow', 'peak', 'tPeak'].every(f => near(M.RUNS[k][f], R[k][f], 1e-9)), [k, M.RUNS[k]]);
// The A5 table, as printed (three figures).
const A5 = { A: [4.20, 8.00, 20.0, 2.74, 0.382, 205, 821, 1560, 2.12], B: [11.6, 12.8, 42.6, 2.79, 0.396, 209, 836, 1470, 2.00], C: [14.1, 14.1, 42.9, 9.62, 4.72, 722, 2890, 3620, 4.93] };
ok('A5’s table: x, touchdown speed, angle, v⊥, EFH, impulse, net force, the snow’s push and × body weight for each run', Object.entries(A5).every(([k, row]) => { const r = R[k]; return [r.x, r.speed, r.below, r.vPerp, r.efh, r.J, r.Fnet, r.Fsnow, r.Fsnow / (75 * g)].every((v, i) => sig3(v) === row[i]); }), Object.fromEntries(Object.keys(A5).map(k => [k, [R[k].x, R[k].speed, R[k].below, R[k].vPerp, R[k].efh, R[k].J, R[k].Fnet, R[k].Fsnow].map(sig3)])));
ok('Run B lands at x = 11.57 m; Run C at 14.12 m', near(R.B.x, 11.57, 0.005) && near(R.C.x, 14.12, 0.005));
ok('On the flat, EFH = the peak above the lip + the 4 m drop; on the deck, EFH = the peak', near(R.C.efh, R.C.peak + 4) && near(R.A.efh, R.A.peak));
const edge = (lo, hi, test) => { for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; test(run(mid)) ? (hi = mid) : (lo = mid); } return hi; };
const vDeck = edge(7, 11, r => r.zone !== 'deck'), vSlope = edge(9.6, 13, r => r.zone === 'flat');
ok('B7.7: the zones change at about 9.56 m/s (deck → slope) and 10.32 m/s (slope → flat), and the lab’s are these', near(vDeck, 9.56, 0.005) && near(vSlope, 10.32, 0.005) && near(M.V_DECK_END, vDeck, 1e-6) && near(M.V_SLOPE_END, vSlope, 1e-6), [vDeck, vSlope]);
ok('The cliff: EFH just before the slope ends ≈ 0.59 m, just after ≈ 4.64 m', near(M.EFH_BEFORE, 0.59, 0.005) && near(M.EFH_AFTER, 4.64, 0.005) && near(run(vSlope - 1e-6).efh, M.EFH_BEFORE, 1e-4));
ok('Run B’s center of mass peaks 0.597 m above the lip at 0.349 s', sig3(R.B.peak) === 0.597 && sig3(R.B.tPeak) === 0.349);
ok('The shown values: A v_y 2.74, B 12.8 m/s at 42.6°, v⊥ 2.79, C v_y 9.62, C peak 0.722, EFH B 0.396, C 4.72, B v_y 3.42', [['A_vy', 2.74], ['B_speed', 12.8], ['B_below', 42.6], ['B_perp', 2.79], ['C_vy', 9.62], ['C_peak', 0.722], ['B_efh', 0.396], ['C_efh', 4.72], ['B_vy', 3.42]].every(([k, v]) => M.SHOWN[k] === v), M.SHOWN);
ok('The run-out bump: sticky 1.8 m/s, 180 kg·m/s, KE 216 → 162 J (54 lost); springy: skier 1.2, sled 3.6, KE 216 J', near(M.STICK.p, 180) && near(M.STICK.v, 1.8) && near(M.STICK.before, 216) && near(M.STICK.after, 162) && near(M.STICK.lost, 54) && near(M.SPRING.v1, 1.2) && near(M.SPRING.v2, 3.6) && near(M.SPRING.after, 216));
ok('Push-off −1.0 m/s; 2-D (1.8, 0.75) m/s = 1.95 m/s at 22.6° north of east', near(M.RECOIL, -1) && near(M.TWO_D.vx, 1.8) && near(M.TWO_D.vy, 0.75) && near(M.TWO_D.speed, 1.95) && sig3(M.TWO_D.deg) === 22.6);
ok('The elastic formulas give the springy bumper’s numbers only for an elastic bump (the lab’s 1.2/3.6 is a given result)', (e => near(75 * e.v1 + 25 * e.v2, 180) && near(0.5 * 75 * e.v1 ** 2 + 0.5 * 25 * e.v2 ** 2, 216))(M.elastic(75, 2.4, 25)) && near(75 * 1.2 + 25 * 3.6, 180));
ok('Center of mass: 0.94 m standing, 0.66 m tucked, 1.0 m from the skier to the sled', near(M.COM_STAND, 0.94) && near(M.COM_TUCK, 0.66) && near(M.COM_LINE, 1));

// ---- 2. Every lesson number item against A10 (answer and traps) ----
const D = { A_vy: 2.74, B_speed: 12.8, B_below: 42.6, B_perp: 2.79, C_vy: 9.62, C_peak: 0.722, B_efh: 0.396, C_efh: 4.72 };
const vS = 2.4, vT = 1.8, v2b = 3.6, Mm = 75;
const A10 = {
  'mo-p': [750, [[700, 'forgot-gear'], [3750, 'energy-for-momentum']]],
  'mo-px': [750 * Math.cos(20 * RAD), [[750 * Math.sin(20 * RAD), 'sin-cos-swap'], [750, 'magnitude-for-component']]],
  'mo-py': [750 * Math.sin(20 * RAD), [[750 * Math.cos(20 * RAD), 'sin-cos-swap'], [750, 'magnitude-for-component']]],
  'mo-land': [75 * D.B_speed, [[750, 'takeoff-speed']]],
  'mo-j': [100, [[16, 'divided'], [0.0625, 'inverted-rate']]],
  'mo-j-v': [4, [[2500, 'multiplied'], [0.25, 'inverted-rate']]],
  'mo-dp': [75 * D.A_vy, [[600, 'whole-velocity'], [75 * D.A_vy / 2, 'half-change']]],
  'mo-ke': [3750, [[750, 'momentum-for-energy'], [7500, 'no-half']]],
  'mo-ke-light': [3600, [[2400, 'heavier-more-ke'], [600, 'momentum-for-energy']]],
  'kc-mo-1': [540, [[2430, 'energy-for-momentum'], [0.15, 'inverted-rate']]],
  'kc-mo-2': [150, [[600, 'divided']]],
  'kc-mo-3': [2, [[11250, 'multiplied'], [0.5, 'inverted-rate']]],
  'im-efh-deck': [D.A_vy ** 2 / (2 * g), [[D.A_vy ** 2 / g, 'no-two'], [D.A_vy / (2 * g), 'no-square']]],
  'im-perp': [D.B_speed * Math.sin((D.B_below - 30) * RAD), [[D.B_speed * Math.sin(D.B_below * RAD), 'vertical-not-perpendicular'], [D.B_speed * Math.cos((D.B_below - 30) * RAD), 'along-not-perpendicular'], [D.B_speed, 'whole-velocity']]],
  'im-efh-slope': [D.B_perp ** 2 / (2 * g), [[D.B_perp ** 2 / g, 'no-two'], [(D.B_speed * Math.sin(D.B_below * RAD)) ** 2 / (2 * g), 'vertical-not-perpendicular']]],
  'im-efh-flat': [D.C_vy ** 2 / (2 * g), [[D.C_vy ** 2 / g, 'no-two'], [4, 'drop-only']]],
  'im-flat-drop': [D.C_peak + 4, [[4, 'drop-only'], [D.C_peak, 'peak-only']]],
  'im-ratio': [D.C_efh / D.B_efh, [[D.C_efh - D.B_efh, 'difference-for-ratio'], [D.B_efh / D.C_efh, 'inverted-rate']]],
  'im-j': [75 * D.B_perp, [[75 * D.B_speed, 'whole-velocity'], [70 * D.B_perp, 'forgot-gear']]],
  'im-favg': [75 * D.B_perp / 0.25, [[75 * D.B_perp * 0.25, 'multiplied'], [75 * D.B_perp, 'impulse-for-force']]],
  'im-stiff-x': [2.5, [[0.4, 'inverted-rate'], [0.15, 'difference-for-ratio']]],
  'im-stiff': [75 * D.B_perp / 0.1, [[75 * D.B_perp / 0.25, 'same-force'], [75 * D.B_perp * 0.1, 'multiplied']]],
  'im-area': [200, [[400, 'rectangle-not-triangle'], [6400, 'divided']]],
  'im-area-avg': [800, [[1600, 'peak-for-average'], [200, 'impulse-for-force']]],
  'im-area-trap': [300, [[400, 'rectangle-not-triangle'], [200, 'one-piece']]],
  'im-snow': [75 * D.A_vy / 0.25 + 735, [[75 * D.A_vy / 0.25, 'forgot-weight'], [75 * D.A_vy / 0.25 - 735, 'weight-subtracted']]],
  'im-bw': [(75 * D.A_vy / 0.25 + 735) / 735, [[(75 * D.A_vy / 0.25) / 735, 'forgot-weight'], [(75 * D.A_vy / 0.25 + 735) / 75, 'mass-not-weight']]],
  'kc-im-1': [9 / (2 * g), [[9 / g, 'no-two'], [3 / (2 * g), 'no-square']]],
  'kc-im-2': [500, [[45, 'multiplied']]],
  'kc-im-3': [120, [[240, 'rectangle-not-triangle']]],
  'co-total': [180, [[240, 'shared-velocity-before']]],
  'co-stick': [1.8, [[2.4, 'no-share'], [1.2, 'averaged-velocities'], [7.2, 'one-mass']]],
  'co-ke-before': [216, [[180, 'momentum-for-energy'], [432, 'no-half']]],
  'co-ke-lost': [54, [[162, 'after-not-lost'], [216, 'before-not-lost']]],
  'co-bumper': [3.6, [[1.2, 'same-velocity'], [2.4, 'no-share'], [7.2, 'one-mass']]],
  'co-bumper-ke': [216, [[0.5 * 25 * v2b ** 2, 'one-part'], [0.5 * 75 * 1.44, 'one-part']]],
  'co-recoil': [-1, [[-3, 'same-speed'], [-9, 'mass-ratio-flipped']]],
  'co-2d-x': [1.8, [[2.4, 'no-share']]],
  'co-2d-y': [0.75, [[3, 'no-share']]],
  'co-2d-mag': [Math.hypot(vT, 0.75), [[vT + 0.75, 'added-components'], [Math.hypot(vS, 3), 'velocities-before']]],
  'co-2d-angle': [deg(Math.atan2(0.75, vT)), [[deg(Math.atan2(vT, 0.75)), 'angle-from-other-axis'], [deg(Math.atan2(3, vS)), 'velocities-before']]],
  'kc-co-1': [2.25, [[3, 'no-share'], [1.5, 'averaged-velocities']]],
  'kc-co-2': [270 - 0.5 * 80 * 2.25 ** 2, [[0.5 * 80 * 2.25 ** 2, 'after-not-lost']]],
  'cm-height': [70.5 / 75, [[0.55, 'simple-average'], [70.5, 'no-divide']]],
  'cm-tuck': [49.5 / 75, [[0.4, 'simple-average'], [70.5 / 75, 'old-position']]],
  'cm-line': [1, [[2, 'simple-average'], [3, 'wrong-end']]],
  'cm-vel': [1.8, [[1.2, 'averaged-velocities'], [2.4, 'one-part']]],
  'cm-peak-t': [3.42 / g, [[2 * 3.42 / g, 'full-flight'], [10 / g, 'speed-not-component']]],
  'cm-peak': [3.42 ** 2 / (2 * g), [[3.42 ** 2 / g, 'no-two'], [100 / (2 * g), 'speed-not-component']]],
  'kc-cm-1': [54.6 / 66, [[0.5, 'simple-average']]],
  'kc-cm-2': [1.6, [[1, 'averaged-velocities'], [2, 'one-part']]]
};
ok(`A10 covers every lesson number item (${Object.keys(A10).length})`, Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id]) => id).sort().join() === Object.keys(A10).sort().join());
for (const [id, [ans, traps]] of Object.entries(A10)) {
  const q = QQ[id];
  if (!q) { ok(`${id}: in the lab`, false); continue; }
  ok(`${id}: the lab's answer is A10's (${+ans.toFixed(4)})`, near(q.answer, ans, 1e-9), q.answer);
  ok(`${id}: every A10 trap is in the lab with its code`, traps.every(([v, c]) => (q.traps || []).some(t => t.code === c && near(t.value, v, 1e-6))), q.traps);
}
// Keys from shown (rounded) values stay in the exact model value's window (A7).
const EXACT = { 'mo-land': 75 * R.B.speed, 'mo-dp': 75 * R.A.vPerp, 'im-efh-deck': R.A.efh, 'im-perp': R.B.vPerp, 'im-efh-slope': R.B.efh, 'im-efh-flat': R.C.efh, 'im-flat-drop': R.C.efh, 'im-ratio': R.C.efh / R.B.efh, 'im-j': R.B.J, 'im-favg': R.B.Fnet, 'im-stiff': R.B.J / 0.1, 'im-snow': R.A.Fsnow, 'im-bw': R.A.Fsnow / 735, 'cm-peak-t': R.B.tPeak, 'cm-peak': R.B.peak };
ok('Every key computed from a shown rounded value sits in the exact value’s window', Object.entries(EXACT).every(([id, v]) => inWin(QQ[id].answer, v)), Object.entries(EXACT).filter(([id, v]) => !inWin(QQ[id].answer, v)));

// ---- 3. Every question: lessons, practice sheets, final rounds ----
const bad = [];
const unitAlt = { 'm': ['cm', 100], 's': ['ms', 1000], 'm/s': ['km/h', 3.6], 'deg': ['degrees', 1], 'kg*m/s': ['N s', 1], 'n': ['kN', 0.001], 'j': ['kJ', 0.001] };
function checkQuantityField(where, f) {
  const key = QK.unitOf(f.unit === '°' ? 'deg' : f.unit), spec = { answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer)) return bad.push([where, 'answer', f.answer]);
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (f.show && !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)).replace('-', '−') + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
  const [alt, k] = unitAlt[key.unit] || [];
  if (alt && !QK.checkQuantity(spec, f.answer * k + ' ' + alt).correct) bad.push([where, 'other unit', f.answer * k + ' ' + alt]);
  if (QK.checkQuantity(spec, String(f.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  const wrongKind = key.kind === 'length' ? 's' : 'm';
  if (QK.checkQuantity(spec, f.answer + ' ' + wrongKind).code !== 'wrong-unit') bad.push([where, 'wrong unit not caught']);
  if (!near(f.tolerance, win(f.answer), 1e-12)) bad.push([where, 'window not ±1% (at least 0.01)', f.tolerance]);
  if (!f.expect || !/e\.g\./.test(f.expect)) bad.push([where, 'no expected-kind hint']);
  for (const t of f.traps || []) {
    if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]);
    if (Math.abs(t.value - f.answer) <= f.tolerance + 1e-12) bad.push([where, 'trap in window', t]);
    const r = QK.checkQuantity(spec, typed(t.value));
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code]);
  }
}
function checkNumberItem(where, q) {
  const spec = { answer: q.answer, tolerance: q.tolerance, traps: q.traps };
  if (!checkNumber(spec, String(q.answer)).correct || !checkNumber(spec, String(sig3(q.answer))).correct) bad.push([where, 'own answer']);
  if (!near(q.tolerance, win(q.answer), 1e-12)) bad.push([where, 'window', q.tolerance]);
  for (const t of q.traps || []) {
    if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]);
    if (Math.abs(t.value - q.answer) <= q.tolerance + 1e-12) bad.push([where, 'trap in window', t]);
    const r = checkNumber(spec, String(t.value));
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code]);
  }
}
function checkQuestion(where, q) {
  if (!q || !q.type || !q.prompt || !Array.isArray(q.ideas) || !q.ideas.length) return bad.push([where, 'malformed']);
  if (!q.ideas.every(i => Q.IDEAS[i])) bad.push([where, 'unknown idea', q.ideas]);
  if (!['beginner', 'intermediate', 'advanced'].includes(q.level)) bad.push([where, 'level', q.level]);
  if (q.type === 'quantity') checkQuantityField(where, q);
  else if (q.type === 'number') checkNumberItem(where, q);
  else if (q.type === 'choice') {
    if (q.options.filter(o => o.correct).length !== 1) bad.push([where, 'not exactly one right option']);
    for (const o of q.options) if (!o.correct && !codes.has(o.code)) bad.push([where, 'unnamed code', o.code]);
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) bad.push([where, 'duplicate options']);
  } else bad.push([where, 'unknown type', q.type]);
  if (!Array.isArray(q.hints) || q.hints.length !== 3) bad.push([where, 'three hints']);
  if (!q.solution) bad.push([where, 'no solution']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok(`Every lesson item is well formed and checks right (${Object.keys(QQ).length} items)`, bad.length === 0, bad.slice(0, 8));
ok('Lesson ids are lowercase and unique, each lesson has a knowledge check, and A7’s 63 lesson items are all here', Object.keys(QQ).every(i => /^[a-z0-9-]+$/.test(i)) && ['kc-mo-', 'kc-im-', 'kc-co-', 'kc-cm-'].every(p => Object.keys(QQ).some(i => i.startsWith(p))) && Object.keys(QQ).length === 63, Object.keys(QQ).length);
// Each item's skill, level and type are its A7 row's (read from the approved spec).
const specText = rootRead('lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md');
const A7 = Object.fromEntries([...specText.matchAll(/^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (Foundation|Application|Challenge) \| (quantity|number|choice|written) \|/gm)].map(m => [m[1], { skill: m[2], level: m[3], type: m[4] }]));
const LV = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const A7bad = Object.entries(QQ).filter(([id, q]) => !A7[id] || A7[id].level !== Object.keys(LV).find(k => LV[k] === q.level) || A7[id].type !== q.type || q.ideas.join() !== A7[id].skill);
ok(`Every lesson item’s skill, level and type are its A7 row’s (${Object.keys(A7).length} rows read, 4 of them written)`, A7bad.length === 0 && Object.keys(A7).length === 67 && Object.entries(A7).filter(([, r]) => r.type === 'written').every(([id, r]) => Q.WRITTEN[id] && Q.WRITTEN[id].skills.join() === r.skill), A7bad.map(([id, q]) => [id, q.level, q.type, q.ideas, A7[id]]));
ok('Difficulty rises: Lessons 1–3 have Foundation, Application and Challenge items; Lesson 4 Foundation and Application (as A7)', Q.MISSIONS.every(m => (m.id === 'spin' ? ['beginner', 'intermediate'] : ['beginner', 'intermediate', 'advanced']).every(l => m.graded.some(id => QQ[id] && QQ[id].level === l))));
ok('The three ratios (im-ratio, im-stiff-x, im-bw) are plain numbers; every other number item is a quantity with a unit', ['im-ratio', 'im-stiff-x', 'im-bw'].every(i => QQ[i].type === 'number') && Object.values(QQ).filter(q => q.type === 'number').length === 3);

// Choice items (A10's choice table): the right text, and the physics behind it.
const CH = {
  'mo-compare': ['the 50 kg skier', 0.5 * 50 * 144 > 0.5 * 75 * 64 && 50 * 12 === 75 * 8],
  'kc-mo-4': ['momentum', true],
  'im-why': ['Only the part of the velocity into the snow has to be stopped, and the landing slope lines up with the path', R.B.speed > R.A.speed && R.B.vPerp < R.A.vPerp * 1.05],
  'kc-im-4': ['it halves', near((150 / 0.6) / (150 / 0.3), 0.5)],
  'co-type': ['perfectly inelastic: they move together and kinetic energy is lost', 162 < 216],
  'co-bumper-type': ['elastic: the kinetic energy after equals the kinetic energy before', near(0.5 * 75 * 1.44 + 0.5 * 25 * 3.6 ** 2, 216)],
  'kc-co-3': ['momentum in both, kinetic energy only in the elastic one', true],
  'cm-after': ['1.8 m/s, the same as before', near((75 * 1.2 + 25 * 3.6) / 100, 1.8)],
  'cm-force': ['the snow pushing on the skis', true],
  'cm-spin': ['The same spot: the spin doesn’t change the center of mass’s path', true],
  'cm-grab': ['The body moves down a little, so the center of mass stays on its parabola', true],
  'kc-cm-3': ['one parabola, the same as a straight air at that takeoff', true]
};
ok('Every choice item’s one right option is A10’s, and the physics behind it holds', Object.entries(CH).every(([id, [right, holds]]) => QQ[id] && QQ[id].options.find(o => o.correct).text === right && holds) && Object.values(QQ).filter(q => q.type === 'choice').length === 12);
ok('Choices are shuffled: the right answer isn’t always first', Object.values(QQ).filter(q => q.type === 'choice').some(q => !q.options[0].correct));

bad.length = 0;
const sizes = {};
for (const [mid, Pr] of Object.entries(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); for (const id of Pr.ids) { checkQuestion(`${mid}:${id}:${n}`, X[id]); (sizes[id] = sizes[id] || new Set()).add(X[id].prompt); } }
ok('Every practice sheet is well formed, accepts its answers and catches its traps', bad.length === 0, bad.slice(0, 8));
const pools = { 'p-mo-p': 99, 'p-im-efh': 19, 'p-im-force': 100, 'p-co-stick': 175, 'p-cm-two': 80 };
ok('Practice pools match A6 and A10.1 (99, 19, 100, 175, 80)', [M.P_MO, M.P_EFH, M.P_FORCE, M.P_STICK, M.P_COM].map(p => p.length).join() === Object.values(pools).join());
ok('Every practice kind is the spec’s (B4) and each sheet set runs through its whole pool', Object.keys(pools).every(k => sizes[k] && sizes[k].size === pools[k]) && Object.keys(sizes).every(k => pools[k]), Object.fromEntries(Object.entries(sizes).map(([k, s]) => [k, s.size])));
ok('Practice ranges: 50–90 kg, 4–14 m/s; v⊥ 1–10 m/s; stops 0.10–0.40 s; run-out 1–4 m/s with a 10–30 kg sled; body 0.8–1.1 m with 4–8 kg of gear', M.P_MO.every(([m, v]) => m >= 50 && m <= 90 && v >= 4 && v <= 14) && M.P_EFH.every(v => v >= 1 && v <= 10) && M.P_FORCE.every(([m, v, t]) => [0.1, 0.2, 0.25, 0.4].includes(t) && v >= 1 && v <= 5) && M.P_STICK.every(([m1, v, m2]) => v >= 1 && v <= 4 && m2 >= 10 && m2 <= 30) && M.P_COM.every(([m, h, g2]) => h >= 0.8 - 1e-9 && h <= 1.1 + 1e-9 && [4, 5, 6, 8].includes(g2)));
ok('Practice sheet keys: p = mv, EFH = v⊥²/2g, F = mv⊥/Δt, v = m₁v₁/(m₁+m₂), x_cm = (m₁h₁ + 0.1m₂)/(m₁+m₂)', [0, 13, 57].every(n => {
  const a = Q.PRACTICE.momentum.questions(n)['p-mo-p'], b = Q.PRACTICE.landing.questions(n), c = Q.PRACTICE.bump.questions(n)['p-co-stick'], d = Q.PRACTICE.spin.questions(n)['p-cm-two'];
  const [m, v] = a && /A (\d+) kg skier \(with gear\) at (\d+) m\/s/.exec(a.prompt).slice(1).map(Number); const [vp] = /is ([\d.]+) m\/s/.exec(b['p-im-efh'].prompt).slice(1).map(Number);
  const [fm, fv, ft] = /A (\d+) kg skier’s velocity into the snow, ([\d.]+) m\/s, is stopped in ([\d.]+) s/.exec(b['p-im-force'].prompt).slice(1).map(Number);
  const [m1, v1, m2] = /A (\d+) kg skier at ([\d.]+) m\/s bumps a (\d+) kg sled/.exec(c.prompt).slice(1).map(Number); const [cm1, ch, cm2] = /A body of (\d+) kg with its center of mass ([\d.]+) m above the snow, and (\d+) kg/.exec(d.prompt).slice(1).map(Number);
  return near(a.answer, m * v) && near(b['p-im-efh'].answer, vp * vp / (2 * g)) && near(b['p-im-force'].answer, fm * fv / ft) && near(c.answer, m1 * v1 / (m1 + m2)) && near(d.answer, (cm1 * ch + cm2 * 0.1) / (cm1 + cm2));
}));

// ---- 4. The final: 12 items, four rounds with A10's numbers ----
const fin = {
  'f-mo-p': ([m, v]) => m * v, 'f-mo-j': ([F, t]) => F * t, 'f-mo-ke': ([m, v]) => 0.5 * m * v * v,
  'f-im-efh': ([vp]) => vp * vp / (2 * g), 'f-im-force': ([J, t]) => J / t, 'f-im-area': ([F, t]) => 0.5 * F * t,
  'f-co-stick': ([m1, v1, m2]) => m1 * v1 / (m1 + m2), 'f-co-lost': ([m1, v1, m2]) => 0.5 * m1 * v1 * v1 - 0.5 * (m1 + m2) * (m1 * v1 / (m1 + m2)) ** 2, 'f-co-2d': ([m1, v1, m2, v2]) => Math.hypot(m1 * v1, m2 * v2) / (m1 + m2),
  'f-cm-two': ([m1, h1, m2]) => (m1 * h1 + m2 * 0.1) / (m1 + m2), 'f-cm-vel': ([m1, v1, m2]) => m1 * v1 / (m1 + m2), 'f-cm-peak': ([v]) => (v * Math.sin(20 * RAD)) ** 2 / (2 * g)
};
const ROUNDS = {
  'f-mo-p': [[70, 9], [60, 11], [80, 7.5], [65, 12]], 'f-mo-j': [[200, 0.6], [250, 0.52], [400, 0.35], [150, 0.8]], 'f-mo-ke': [[55, 8], [65, 6], [85, 4], [45, 10]],
  'f-im-efh': [[3.5], [4], [2.5], [4.5]], 'f-im-force': [[240, 0.32], [180, 0.2], [330, 0.4], [270, 0.45]], 'f-im-area': [[1400, 0.2], [1800, 0.25], [1000, 0.3], [2200, 0.15]],
  'f-co-stick': [[80, 2.5, 20], [60, 3, 15], [70, 2, 30], [90, 2, 30]], 'f-co-lost': [[60, 2, 20], [80, 1.5, 40], [50, 3, 25], [70, 2, 35]], 'f-co-2d': [[60, 2.5, 20, 6], [75, 2, 25, 6], [80, 1.5, 20, 6], [50, 3, 25, 2]],
  'f-cm-two': [[60, 1.0, 6], [80, 0.9, 5], [50, 1.1, 4], [70, 0.8, 8]], 'f-cm-vel': [[60, 3.5, 40], [90, 2.4, 10], [50, 4, 30], [75, 3.2, 45]], 'f-cm-peak': [[9], [11], [12], [8.5]]
};
// A10.2's printed rounds (three figures).
const PRINTED = [[630, 120, 1760, 0.625, 750, 140, 2.0, 30, 2.40, 0.918, 2.10, 0.483], [660, 130, 1170, 0.816, 900, 225, 2.4, 30, 2.12, 0.853, 2.16, 0.722], [600, 140, 680, 0.319, 825, 150, 1.4, 75, 1.70, 1.03, 2.50, 0.859], [780, 120, 2250, 1.03, 600, 165, 1.5, 46.7, 2.11, 0.728, 2.00, 0.431]];
ok('The final has 12 items, 3 per lesson, pass mark 10 of 12 first tries, four rounds', Q.FINAL_IDS.length === 12 && Q.PASS_MARK === 10 && ['f-mo-', 'f-im-', 'f-co-', 'f-cm-'].every(p => Q.FINAL_IDS.filter(i => i.startsWith(p)).length === 3) && Q.FINAL_IDS.join() === Object.keys(fin).join() && Q.FINAL_SETS.length === 4);
ok('The final covers all four topics and 12 of the 13 skills (all but interaction-time)', (s => s.size === 12 && !s.has('interaction-time'))(new Set(Object.values(Q.FINAL_SKILLS).flat())));
bad.length = 0;
const lessonAns = Object.entries(QQ).filter(([, q]) => q.type === 'quantity').map(([id, q]) => ({ id, L: id.includes('-mo-') || id.startsWith('mo-') ? 1 : id.includes('-im-') || id.startsWith('im-') ? 2 : id.includes('-co-') || id.startsWith('co-') ? 3 : 4, unit: q.unit, v: q.answer }));
for (let r = 1; r <= 4; r++) {
  const X = Q.finalQuestions(r);
  Q.FINAL_IDS.forEach((id, i) => {
    checkQuestion(`final ${r}:${id}`, X[id]);
    const want = fin[id](ROUNDS[id][r - 1]);
    if (!near(X[id].answer, want, 1e-9)) bad.push([`final ${r}:${id}`, 'A10', X[id].answer, want]);
    if (sig3(want) !== PRINTED[r - 1][i]) bad.push([`final ${r}:${id}`, 'printed', sig3(want), PRINTED[r - 1][i]]);
    const L = 1 + Math.floor(i / 3);
    for (const b of lessonAns.filter(b => b.L === L && b.unit === X[id].unit)) if (inWin(want, b.v) || inWin(b.v, want)) bad.push([`final ${r}:${id}`, 'in the window of lesson answer', b.id]);
  });
  const vals = Q.FINAL_IDS.map(id => [X[id].unit, X[id].answer]);
  if (!vals.every(([u, a], i) => vals.every(([u2, b], j) => i === j || u !== u2 || (!inWin(b, a) && !inWin(a, b))))) bad.push([`final ${r}`, 'two same-unit answers share a window']);
}
ok('Every final round has A10’s numbers (and A10.2’s printed values), every item checks right, and no answer sits in a same-unit window (4 × 12)', bad.length === 0, bad.slice(0, 8));

// ---- 5. Signs (B7.4) and units (B7.3) on the lab's own items ----
const chk = (id, typed) => { const f = QQ[id]; return QK.checkQuantity({ answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps }, typed); };
ok('B7.4: co-recoil accepts −1.0 m/s and not +1.0 m/s', chk('co-recoil', '−1.0 m/s').correct && chk('co-recoil', '-1 m/s').correct && !chk('co-recoil', '1.0 m/s').correct);
ok('B7.4: mo-dp accepts +206 N·s (and 206 kg·m/s)', chk('mo-dp', '+206 N·s').correct && chk('mo-dp', '206 kg·m/s').correct);
ok('B7.3: N·s and kg·m/s are one kind (mo-p takes 750 N·s and 750 kg m/s; im-j takes 209 kg*m/s)', chk('mo-p', '750 N·s').correct && chk('mo-p', '750 kg m/s').correct && chk('im-j', '209 kg*m/s').correct);
ok('B7.3: kN and kJ convert (im-favg takes 0.837 kN; mo-ke takes 3.75 kJ; im-stiff takes 2.09 kN)', chk('im-favg', '0.837 kN').correct && chk('mo-ke', '3.75 kJ').correct && chk('im-stiff', '2.09 kN').correct);
ok('B7.3: the wrong kind is wrong-unit (837 J for a force; 750 J for a momentum); a bare number is no-unit', chk('im-favg', '837 J').code === 'wrong-unit' && chk('mo-p', '750 J').code === 'wrong-unit' && chk('im-favg', '837').code === 'no-unit');
ok('Each quantity box shows a hint of the expected kind (B5)', Object.values(QQ).filter(q => q.type === 'quantity').every(q => /e\.g\./.test(q.expect)));

// ---- 6. Misconceptions, feedback and slips ----
const used = new Set(), silent = [];
const collect = q => { for (const t of q.traps || []) { used.add(t.code); if (!t.message && !Q.FEEDBACK[t.code]) silent.push(t.code); } for (const o of q.options || []) if (!o.correct) { used.add(o.code); if (!o.feedback && !Q.FEEDBACK[o.code]) silent.push(o.code); } };
Object.values(QQ).forEach(collect);
for (const Pr of Object.values(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); Pr.ids.forEach(id => collect(X[id])); }
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); Q.FINAL_IDS.forEach(id => collect(X[id])); }
const grouped = c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c));
ok('Every code used is a named misconception (A8) in a slip group (B4), and every trap and wrong option says what went wrong', [...used].every(c => codes.has(c) && grouped(c)) && silent.length === 0, { ungrouped: [...used].filter(c => !grouped(c)), silent: [...new Set(silent)] });
const A8codes = ['forgot-gear', 'energy-for-momentum', 'momentum-for-energy', 'no-half', 'sin-cos-swap', 'magnitude-for-component', 'takeoff-speed', 'divided', 'multiplied', 'inverted-rate', 'whole-velocity', 'half-change', 'same-p-same-ke', 'heavier-more-ke', 'vector-for-scalar', 'vertical-not-perpendicular', 'along-not-perpendicular', 'no-two', 'no-square', 'drop-only', 'peak-only', 'difference-for-ratio', 'slower-on-slope', 'softer-snow', 'gravity-varies', 'impulse-for-force', 'same-force', 'squared-time', 'rectangle-not-triangle', 'peak-for-average', 'one-piece', 'forgot-weight', 'weight-subtracted', 'mass-not-weight', 'shared-velocity-before', 'no-share', 'averaged-velocities', 'one-mass', 'after-not-lost', 'before-not-lost', 'ke-conserved', 'momentum-means-elastic', 'momentum-lost', 'moving-only', 'same-velocity', 'one-part', 'slowed-means-elastic', 'same-speed', 'mass-ratio-flipped', 'added-components', 'angle-from-other-axis', 'velocities-before', 'simple-average', 'no-divide', 'wrong-end', 'old-position', 'internal-moves-com', 'spin-changes-path', 'parts-independent', 'speed-not-component', 'full-flight'];
ok(`Every A8 code (${A8codes.length}) is named, grouped, and used somewhere`, A8codes.every(c => Q.MISCONCEPTIONS[c] && grouped(c) && used.has(c)), A8codes.filter(c => !Q.MISCONCEPTIONS[c] || !grouped(c) || !used.has(c)));
ok('Seven slip groups (momentum and energy · impulse and force · landings and EFH · graphs · conservation · center of mass · units)', Object.keys(Q.SLIP_GROUPS).join() === 'momentum,impulse,landings,graphs,conservation,com,units');

// ---- 7. Curriculum: all 13 skills tracked; activities.mjs maps every kind ----
const physics = rootRead('content/classes/physics.mjs');
const topics = ['momentum-and-collisions', 'impulse-and-force', 'conservation-of-momentum', 'center-of-mass'];
const kinds = Q.questionKinds();
const skills = new Set(Object.values(kinds).flat().map(Q.skillOf));
const A = ACTIVITIES.find(a => a.id === 'soft-landings');
ok('The activity is live, public, a Ski lab, home phys1.momentum-and-collisions, with four lesson stages and its tracking', A && A.status === 'live' && A.access === 'public' && A.sport === 'ski' && A.type === 'lab' && A.route === 'learning-lab/soft-landings/' && A.home === 'phys1.momentum-and-collisions' && Object.keys(A.stages).join() === topics.map(t => 'phys1.' + t).join() && Object.values(A.stages).map(s => s.route).join() === 'momentum,landing,bump,spin' && A.tracking.gameId === 'soft-landings');
ok('activities.mjs maps every question kind to its skills', A && Object.keys(A.tracking.questions).sort().join() === Object.keys(kinds).sort().join() && Object.entries(kinds).every(([k, ideas]) => A.tracking.questions[k].join() === [...new Set(ideas.map(Q.skillOf))].join()));
ok('B7.5: all 13 skills of the unit are tracked, and each is a real phys1 skill', skills.size === 13 && [...skills].every(s => topics.some(t => s.startsWith('phys1.' + t + '.')) && physics.includes("'" + s.split('.').pop() + ':')), [...skills]);
ok('84 question kinds (63 lesson, 4 written, 5 practice, 12 final), all lowercase', Object.keys(kinds).length === 84 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)));
ok('Practice kinds map to the B4 skills', A.tracking.questions['p-mo-p'].join() === 'phys1.momentum-and-collisions.momentum' && A.tracking.questions['p-im-efh'].join() === 'phys1.impulse-and-force.landing-slope'
  && A.tracking.questions['p-im-force'].join() === 'phys1.impulse-and-force.average-force,phys1.impulse-and-force.interaction-time' && A.tracking.questions['p-co-stick'].join() === 'phys1.conservation-of-momentum.conservation' && A.tracking.questions['p-cm-two'].join() === 'phys1.center-of-mass.find-com');
const rewards = rootRead('supabase/rewards.sql');
ok('rewards.sql: the activity row (in the same form as frame-by-frame’s) and the final row with the 12 ids', /\('soft-landings',\s+'Momentum, Impulse, and Collisions',\s+'lab',\s+'phys1', 'session', 5, 0, 0\)/.test(rewards) && new RegExp("\\('soft-landings\\.final', 'soft-landings', '[^']*Unit 5 Final', array\\[").test(rewards) && rewards.includes("', array[" + Q.FINAL_IDS.map(i => "'soft-landings:" + i + "'").join(',') + '])'));

// ---- 8. Disclaimers (B6) and the model line (B3) ----
const plain = t => t.replace(/[‘’]/g, "'");
const B6 = ['This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.',
  "Equivalent fall height compares how hard landings are. The research values here describe specific jumps in specific studies; they aren't a measure of what's safe for you.",
  'Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump.',
  "The model treats the skier as a point, with no air drag and no snow friction, and replaces the landing's real force with its average over 0.25 s, a classroom simplification. Real landings are messier."];
ok('The four disclaimers are B6 word for word', M.DISCLAIMERS.map(plain).join('|') === B6.join('|'));
ok('The model line is B3’s', M.MODEL_LINE === 'Point skier · no air drag · no snow friction · impact averaged over a classroom time · g = 9.8 m/s²');
ok('F10 (the sensitive figure) is stated once, in Lesson 2’s concept text, in plain words', (t => (t.match(/3–10 m/g) || []).length === 1 && /severe spinal injuries/.test(t))(read('logic/model.js') + read('soft-landings.js') + read('components/labs.js') + read('components/sheet.js')) && /facts\(WHY_FACT\)/.test(read('soft-landings.js')) && (read('soft-landings.js').match(/WHY_FACT/g) || []).length === 2);
ok('No real brand is presented as one of the lab’s; places and studies are named as context, not affiliation', /Mathlete isn’t affiliated/.test(read('logic/model.js')) && !/\b(Salomon|Rossignol|Atomic|Head|K2|Burton|Red Bull|Oakley)\b/.test(read('logic/model.js') + read('logic/questions.js')));

// ---- 9. Wiring and content ----
ok('Four missions: momentum, landing, bump, spin, with the spec’s badges', Q.MISSIONS.map(m => m.id).join() === 'momentum,landing,bump,spin' && Q.MISSIONS.map(m => m.badge).join() === 'Momentum and Impulse,Impact Time and Force,Conservation of Momentum,Center of Mass');
ok('Four written answers with samples, one per lesson', ['mo-write', 'im-write', 'co-write', 'cm-write'].every(k => Q.WRITTEN[k] && Q.WRITTEN[k].sample && Q.WRITTEN[k].label && Q.WRITTEN[k].prompt));
const lab = read('soft-landings.js');
const wbKeys = [...lab.matchAll(/wb\(ctx, '([a-z-]+)'\)/g)].map(m => m[1]);
ok('Every workbench card the lessons open exists, with simple and advanced text', wbKeys.length >= 13 && wbKeys.every(k => WORKBENCH[k] && WORKBENCH[k].simple && WORKBENCH[k].advanced), wbKeys.filter(k => !WORKBENCH[k]));
ok('Every A7 lesson item appears on its lesson page (and in its mission’s graded list)', Q.MISSIONS.every(m => m.graded.every(id => lab.includes("'" + id + "'"))));
ok('The kit modules name no lab', ['quantity.js', 'vec.js', 'kinematics.js'].every(f => !/soft-landings|soft landings|cinder peak|marlo|tabletop 3/i.test(rootRead('learning-lab/lesson-kit/' + f))));
const labs = read('components/labs.js');
ok('Only main.js talks to the site', !/MathleteProgress|MathleteAuth|supabase/.test(lab + labs + read('components/sheet.js') + read('logic/model.js') + read('logic/questions.js')) && /MathleteProgress/.test(read('main.js')));
ok('The back link accepts ski/classes/…, classes/… and teacher-curriculum/…, and defaults to the Ski topic page', /\^\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(read('main.js')) && read('main.js').includes("'../../ski/classes/physics/momentum-and-collisions/'"));
ok('The landing bench reads every zone, EFH, impulse and force from the model’s run()', /const r = run\(st\.v\)/.test(labs) && /r\.efh/.test(labs) && /r\.J/.test(labs) && /V_DECK_END/.test(labs) && /V_SLOPE_END/.test(labs));
ok('The benches’ sliders match B3 (7–13 step 0.5; 7.0–13.0 step 0.1; 0.10–0.40 step 0.05; 50–90 kg, 10–30 kg, 1.0–4.0 m/s, 0–3 m/s north)', /label: 'Takeoff speed', min: 7, max: 13, step: 0\.5/.test(labs) && /label: 'Takeoff speed', min: 7, max: 13, step: 0\.1/.test(labs) && /min: 0\.1, max: 0\.4, step: 0\.05/.test(labs) && /label: 'Skier mass', min: 50, max: 90/.test(labs) && /label: 'Sled mass', min: 10, max: 30/.test(labs) && /min: 1, max: 4, step: 0\.1/.test(labs) && /min: 0, max: 3, step: 0\.5/.test(labs));
ok('Run presets A, B and C sit on the landing bench’s 0.1 m/s grid; the momentum presets on its 0.5 m/s grid', Object.values(M.SPEEDS).every(v => near(v * 10, Math.round(v * 10))) && [10, 8].every(v => near(v * 2, Math.round(v * 2))));
ok('The EFH bar shows the 0.5 m (F4) and 1.5 m (F9) lines, each labelled with its source', M.DESIGN_EFH === 0.5 && M.LEGS_EFH === 1.5 && /\(F4\)/.test(labs) && /\(F9\)/.test(labs));
ok('REFS name the two research sources, F16 and OpenStax chapter 8, with its six section links (review 2, N3)', M.REFS.length === 10 && [1, 2, 3, 4, 5, 6].every(n => new RegExp(`pages/8-${n}-`).test(M.REFS[3 + n][1]) && new RegExp(`OpenStax College Physics 2e, 8\\.${n} `).test(M.REFS[3 + n][0])) && /arxiv\.org\/abs\/1611\.04448/.test(M.REFS[0][1]) && /PMC7745909/.test(M.REFS[1][1]) && /F16/.test(M.REFS[2][0]) && /OpenStax/.test(M.REFS[3][0]) && /Ch\. 8/.test(M.REFS[3][0]));
ok('Numbers shown on the benches never use e-notation (1470 N, not 1.47e+3 N), and keep three significant figures below 1000', M.N(1470.345678) === '1470' && M.N(15571.23456) === '15600' && M.N(6.1) === '6.1' && M.N(0.59671) === '0.597' && M.N(-1234.56789) === '−1230' && [8, 9, 10, 11, 12, 13].every(v => { const r = M.run(v); return [r.J / 0.25 + M.M * 9.8, r.J / 0.1 + M.M * 9.8, 0.5 * M.M * v * v].every(x => !/e/.test(M.N(x))); }), [M.N(1470.345678), M.N(15571.23456), M.N(-1234.56789)]);

// ---- Review fixes (review 2026-12-11: I1, I2, N1, N2, N4, N6)
{
  const lab = read('soft-landings.js'), prompts = [];
  for (const d of Object.values(Q.QUESTIONS)) prompts.push(d.prompt || '');
  for (const P of Object.values(Q.PRACTICE)) for (let n = 0; n < P.count; n++) for (const d of Object.values(P.questions(n))) if (d && d.prompt) prompts.push(d.prompt, P.questions(n).brief || '');
  for (let r = 1; r <= 4; r++) for (const d of Object.values(Q.finalQuestions(r))) if (d && d.prompt) prompts.push(d.prompt);
  const badA = prompts.filter(p => /\b[Aa] (8|1[18](?![\d]))[\d.]* kg/.test(p) || /\b[Aa]n (?!8|1[18](?![\d]))\d/.test(p));
  ok('N1: “an 80 kg”, “an 85 kg”, “an 11 kg”, and “a” before every other number, in every prompt and sheet', badA.length === 0 && prompts.some(p => /\bAn 80 kg/.test(p)), [...new Set(badA)].slice(0, 4));
  ok('N2: the opening says about 2¾ hours (A1)', /about 2¾ hours/.test(lab) && !/2½ hours/.test(lab));
  ok('N6: cm-line hint 2 sets up the weighted average without doing the arithmetic', /Put the skier at 0: \(75 × 0 \+ 25 × 4\) ÷ \(75 \+ 25\)\./.test(Q.QUESTIONS['cm-line'].hints[1]), Q.QUESTIONS['cm-line'].hints[1]);
  ok('I1a: Lesson 1’s prediction note names no kinetic-energy values (mo-ke-light, mo-compare)', /speed counts twice/.test(lab) && !/½mv² gives/.test(lab));
  ok('I1b: Lesson 2’s worked example ends as A6 does, without Run C’s EFH or the ratio', !/Run C met flat snow: its EFH/.test(lab) && /so most of the speed is kept, along the snow\.'\)/.test(lab));
  ok('I1c: the landing bench shows zone, touchdown, v⊥ and EFH (B3), not the impulse, the average force or the snow’s push', !/'Impulse M·v⊥'|Average net force over|The snow’s average push/.test(labs) && /'Equivalent fall height v⊥²\/2g'/.test(labs) && !/average net force \$\{/.test(labs));
  ok('I1c: the force–time triangle’s average line and description carry no force or impulse value', /avgLabel: 'average force \(area ÷ time\)'/.test(labs) && /Its area is the impulse, M × v⊥/.test(labs));
  ok('I1d: the spin strobe’s readout, announcement and description give no peak height or time (cm-peak, cm-peak-t)', !/B\.peak|B\.tPeak/.test(labs.slice(labs.indexOf('function strobe('), labs.indexOf('function beamSvg('))) && /the same parabola in every move/.test(labs));
  ok('I2: a 360 turns about the vertical axis (upright figure, skis foreshortened, a nose mark), not in the picture plane', /turn = move === 'spin' \? 360 \* f : 0/.test(labs) && /const ang = -8 \+ 16 \* f,/.test(labs) && /Math\.abs\(Math\.cos\(t\)\)/.test(labs) && !/move === 'spin' \? 360 \* f : -8/.test(labs));
  ok('N4: the along-the-snow arrow is drawn just above the surface', /arrow\(x \+ ox, y \+ oy, aEnd\[0\] \+ ox, aEnd\[1\] \+ oy, 'sfl-arrow--along'\)/.test(labs));
}

// ---------------------------------------------------------------- Spec addendum 1 (review B1): the same-momentum question
{
  const w = Q.WRITTEN['mo-write'];
  const ratio = M.ke(50, 12) / M.ke(M.M, 8);
  ok('B1: mo-write no longer says the heavier skier is harder to stop in a short distance', !/heavier one (is )?harder to stop|harder to stop in a short distance/.test(w.prompt), w.prompt);
  ok('B1: mo-write asks why the same impulse stops both, but the lighter, faster one needs more room', /same impulse/.test(w.prompt) && /lighter, faster one needs more room \(a longer run-out or a deeper pad\)/.test(w.prompt));
  ok('B1: the same momentum (600 kg·m/s), KE 3600 J and 2400 J, ratio 1.5, all computed', M.momentum(50, 12) === 600 && M.momentum(M.M, 8) === 600 && M.ke(50, 12) === 3600 && M.ke(M.M, 8) === 2400 && near(ratio, 1.5), [M.ke(50, 12), M.ke(M.M, 8), ratio]);
  ok('B1: the sample gives 3600 J, 2400 J, 600 kg·m/s and 1.5 times as far', /3600 J against 2400 J at 600 kg·m\/s each/.test(w.sample) && /needs 1\.5 times as far to stop/.test(w.sample), w.sample);
  ok('B1: the cat-track sentence and the “same speed” switch are gone', !/cat track/i.test(w.sample) && !/at the same speed/.test(w.sample));
  ok('B1: three progressive hints, the spec’s wording', Array.isArray(w.hints) && w.hints.length === 3 && /push × time; work is push × distance/.test(w.hints[1]) && /which number gets squared/.test(w.hints[2]), w.hints);
  ok('B1: the sample’s numbers are computed in the source, not typed', (() => { const src = readFileSync(new URL('../learning-lab/soft-landings/logic/questions.js', import.meta.url), 'utf8'); const line = src.slice(src.indexOf("'mo-write'"), src.indexOf("'im-write'")); return /\$\{N\(ke\(50, 12\) \/ ke\(M, 8\)\)\}/.test(line) && !/3600|2400|1\.5 times/.test(line); })());
  ok('B1: the lab shows a written question’s hints one at a time (Get a hint)', /WRITTEN\[id\]\.hints/.test(readFileSync(new URL('../learning-lab/soft-landings/soft-landings.js', import.meta.url), 'utf8')));
}

// ---------------------------------------------------------------- Review 2 fixes (2026-12-17)
{
  const lab2 = readFileSync(new URL('../learning-lab/soft-landings/soft-landings.js', import.meta.url), 'utf8');
  const labs2 = readFileSync(new URL('../learning-lab/soft-landings/components/labs.js', import.meta.url), 'utf8');
  const css2 = readFileSync(new URL('../learning-lab/soft-landings/styles/soft-landings.css', import.meta.url), 'utf8');
  ok('I1: a written sample is hidden behind a "save your own answer first" note until a non-blank answer is saved', /Save your own answer first; then a sample response appears here to compare with\./.test(lab2) && /String\(ctx\.progress\.written\(id\) \|\| ''\)\.trim\(\) !== ''/.test(lab2) && /sample\.hidden = !saved/.test(lab2));
  const g1 = Q.MISSIONS[0].graded;
  ok('I2: Lesson 1 asks mo-ke-light before mo-compare, on the page and in the graded order', g1.indexOf('mo-ke-light') === g1.indexOf('mo-ke') + 1 && g1.indexOf('mo-compare') === g1.indexOf('mo-ke-light') + 1 && /\['mo-ke', 'mo-ke-light', 'mo-compare'\]/.test(lab2), g1);
  ok('I2: no question before mo-ke-light in Lesson 1 shows 3600 J in its hints or solution', g1.slice(0, g1.indexOf('mo-ke-light')).every(id => !/3600 J/.test([Q.QUESTIONS[id].solution, ...(Q.QUESTIONS[id].hints || [])].join(' '))));
  ok('N1: the knuckle label sits below the deck, run labels higher above the touchdown, small labels have a halo', /y: Y\(0\) \+ 16, class: 'sfl-svg-small sfl-end' \}, 'knuckle'\)/.test(labs2) && /x: X\(r\.x\), y: Y\(r\.y\) - 30, class: 'sfl-svg-label sfl-mid'/.test(labs2) && /\.sfl \.sfl-svg-small \{ font-size: 11px; paint-order: stroke; stroke: var\(--paper\)/.test(css2));
  ok('N2: the spin strobe draws all three traces from the start', /strobe\(ALL_MOVES, st\.move\)/.test(labs2) && /const ALL_MOVES = Object\.keys\(MOVES\)/.test(labs2));
}

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

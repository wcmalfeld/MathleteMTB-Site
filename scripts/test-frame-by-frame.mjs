#!/usr/bin/env node
// Tests for Frame by Frame (learning-lab/frame-by-frame/, Mathlete MTB,
// Physics Unit 2: Kinematics): every A10 value of the spec
// (lesson-specifications/approved/physics/physics-u2-kinematics.md),
// recomputed here with this file's own formulas (it doesn't trust the model's
// numbers); every question in every lesson, every sheet of every practice
// space and every final round (well-formed, accepts its own answer typed with
// its unit, its three-figure rounding and the same value in another unit of
// its kind; a bare number isn't counted; every trap gets its own code and sits
// outside the answer's window; every code is named); the choice items (exactly
// one right option); the signs (B7.4); the Jump Lab card (B7.8) and Jump Lab's
// own missions at g = 9.8 (B7.7); the disclaimers; and the curriculum mapping.
//   node scripts/test-frame-by-frame.mjs   (add -v to list every check)

const base = new URL('../learning-lab/frame-by-frame/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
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
const g = 9.8, FPS = 240, rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);
const UNIT = { 's': 's', 'm': 'm', 'm/s': 'm/s', 'm/s²': 'm/s^2', '°': 'deg' };

// ---- 1. The model (A5), recomputed ----
const vx = 7.5 * Math.cos(rad(30)), vy = 7.5 * Math.sin(rad(30)), T = 2 * vy / g, H = vy * vy / (2 * g), RNG = vx * T;
const land = (() => { const A = g / 2, B = -(vy + 0.5 * vx), C = 0.5 * 4.5, t = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); return { t, x: vx * t, y: vy * t - A * t * t }; })();
ok('Drop-in: 2.5 m/s² for 3 s from rest → 7.5 m/s after 11.25 m (model agrees)', near(M.V_TOP, 7.5) && near(M.DROPIN.dx, 11.25));
ok('Run-in: 1.5 s at 7.5 m/s → 11.25 m; takeoff at s = 22.5 m, t = 4.5 s', near(M.RUN_IN, 11.25) && near(M.S_TAKE, 22.5) && near(M.T_TAKE, 4.5));
ok('Gates 3.0 m apart → 0.4 s = 96 frames at 240 fps', near(M.GATE_T, 0.4) && near(M.GATE_FRAMES, 96) && M.FPS === 240);
ok('Frame table s(t) = 1.25 t² on the drop-in (0, 0.5, 1, 1.5, 1.9, 2, 2.1, 2.5, 3 s)', M.FRAME_TABLE.every(r => near(r.s, 1.25 * r.t * r.t) && r.frame === Math.round(r.t * FPS)));
ok('Ramp: 11.25 m along a 4-across, 3-down ramp → (9, −6.75); 36.87° below horizontal', near(M.RAMP.x, 9) && near(M.RAMP.y, -6.75) && near(M.RAMP_DEG, deg(Math.atan(3 / 4))));
ok('Start to lip: (20.25, −6.75), 21.35 m', near(M.START_TO_LIP.x, 20.25) && near(M.START_TO_LIP.y, -6.75) && near(Math.hypot(20.25, 6.75), 21.3454, 1e-4));
ok('Braking: 7.5 → 0 at −3.75 m/s² takes 2 s and 7.5 m', near(M.STOP.t, 2) && near(M.STOP.dx, 7.5) && M.BRAKE.a === -3.75);
ok('Walk back 1.5 m in 3 s: distance 9 m, displacement 6 m, trip 5 s', near(M.DISTANCE, 9) && near(M.DISPLACEMENT, 6) && near(M.TRIP_T, 5));
ok('Takeoff 7.5 m/s at 30°: vx = 6.495, vy = 3.75 exactly', near(M.V_OUT.vx, vx) && near(M.V_OUT.vy, 3.75));
ok('Time to peak 0.383 s, airtime 0.765 s, peak 0.717 m, range 4.97 m', near(M.T_UP, vy / g) && near(M.AIR_T, T) && near(M.PEAK, H) && near(M.RANGE, RNG) && near(RNG, 4.9708, 1e-4));
ok('Touchdown on the landing (drops 1 in 2 from the 4.5 m knuckle): t 0.939 s, x 6.10 m, y −0.80 m', near(M.LAND.t, land.t) && near(M.LAND.x, land.x) && near(M.LAND.y, land.y) && near(land.x, 6.0999, 1e-4) && near(land.y, -0.79995, 1e-5));
ok('Touchdown is past the knuckle and on the landing line', land.x > 4.5 && near(land.y, -0.5 * (land.x - 4.5)));
ok('Velocity at lip height (6.495, −3.75); change Δv = (0, −7.5)', near(M.V_LIP.x, vx) && near(M.V_LIP.y, -3.75) && near(M.DV.x, 0) && near(M.DV.y, -7.5));
ok('Air table step: 48 frames = 0.2 s → 1.30 m across', near(M.AIR_STEP_T, 0.2) && M.AIR_GAP === 1.3);
ok('Glove: 1.225 m in 120 frames = 0.5 s → g = 9.8; at 0.5 s it moves at 4.9 m/s', near(M.GLOVE_T, 0.5) && near(M.G_CLIP, 9.8) && near(M.GLOVE_V, 4.9));
ok('Camera tower 4.9 m → 1.0 s fall', near(M.TOWER_T, 1));
ok('The model uses g = 9.8', M.G === 9.8);

// ---- 2. Every lesson number item against A10 (answer and traps) ----
const A10 = {
  'm-frames': [0.4, [[2.5, 'frames-inverted'], [96, 'frames-as-seconds']]],
  'm-gate': [7.5, [[1.2, 'multiplied'], [2 / 15, 'inverted-rate']]],
  'm-avg': [3.75, [[2.5, 'position-over-time'], [5, 'endpoint-position']]],
  'm-inst': [5, [[2.5, 'position-over-time'], [3.75, 'average-not-instant']]],
  'm-acc': [2.5, [[22.5, 'multiplied'], [0.4, 'inverted-rate']]],
  'm-brake-acc': [-3.75, [[3.75, 'sign-dropped'], [-15, 'multiplied']]],
  'm-flip': [3.75, [[-3.75, 'sign-unchanged']]],
  'm-distance': [9, [[6, 'displacement-for-distance']]],
  'm-displacement': [6, [[9, 'distance-for-displacement'], [-6, 'sign-flip']]],
  'm-roundtrip': [1.2, [[1.8, 'speed-for-velocity'], [3, 'one-leg']]],
  'kc-m-1': [0.2, [[5, 'frames-inverted'], [48, 'frames-as-seconds']]],
  'kc-m-2': [5, [[1.8, 'multiplied'], [0.2, 'inverted-rate']]],
  'kc-m-3': [-4, [[4, 'sign-dropped'], [-9, 'multiplied']]],
  'g-xt-slope': [7.5, [[5, 'position-over-time']]],
  'g-tangent': [5, [[2.5, 'position-over-time'], [3.75, 'chord-not-tangent']]],
  'g-vt-read': [3, [[1.2, 'read-time-axis'], [1.8, 'read-position']]],
  'g-vt-slope': [2.5, [[0.4, 'inverted-rate'], [7.5, 'height-not-slope']]],
  'g-area-dropin': [11.25, [[22.5, 'no-half'], [2.5, 'slope-not-area']]],
  'g-area-total': [22.5, [[33.75, 'rectangle-not-triangle'], [11.25, 'one-piece']]],
  'g-area-runout': [7.5, [[15, 'no-half'], [-3.75, 'slope-not-area']]],
  'kc-g-1': [9, [[15, 'position-over-time']]],
  'kc-g-2': [12, [[24, 'no-half'], [1.5, 'slope-not-area']]],
  'c-dropin-v': [7.5, [[1.2, 'inverted-rate'], [11.25, 'distance-for-velocity']]],
  'c-dropin-x': [11.25, [[22.5, 'no-half'], [7.5, 'velocity-for-distance']]],
  'c-stop': [7.5, [[15, 'forgot-2a'], [2, 'time-for-distance'], [-7.5, 'sign-flip']]],
  'c-double': [30, [[15, 'linear-in-v'], [60, 'cubed']]],
  'c-glove-t': [0.5, [[120, 'frames-as-seconds'], [2, 'frames-inverted']]],
  'c-glove-g': [9.8, [[4.9, 'no-two'], [2.45, 'v-not-a']]],
  'c-glove-v': [4.9, [[2.45, 'average-speed'], [9.8, 'g-is-speed']]],
  'c-tower': [1, [[0.5, 'no-sqrt'], [Math.sqrt(0.5), 'no-two']]],
  'c-multi-d': [18.75, [[11.25, 'one-stage'], [7.5, 'one-stage']]],
  'c-multi-t': [5, [[3, 'one-stage']]],
  'kc-c-1': [2, [[10, 'sign-dropped'], [-4, 'a-not-v']]],
  'kc-c-2': [4.5, [[9, 'forgot-2a'], [1.5, 'time-for-distance']]],
  'kc-c-3': [0.4, [[0.08, 'no-sqrt'], [Math.sqrt(0.08), 'no-two']]],
  'v-ramp-x': [9, [[6.75, 'sin-cos-swap'], [11.25, 'magnitude-for-component']]],
  'v-ramp-y': [-6.75, [[6.75, 'sign-dropped'], [-9, 'sin-cos-swap']]],
  'v-take-x': [vx, [[3.75, 'sin-cos-swap'], [7.5, 'magnitude-for-component']]],
  'v-take-y': [3.75, [[vx, 'sin-cos-swap'], [7.5, 'magnitude-for-component']]],
  'v-sum-x': [20.25, [[22.5, 'added-magnitudes'], [11.25, 'one-piece']]],
  'v-sum-mag': [Math.hypot(20.25, 6.75), [[22.5, 'added-magnitudes'], [27, 'added-components']]],
  'v-sum-angle': [deg(Math.atan(6.75 / 20.25)), [[90 - deg(Math.atan(6.75 / 20.25)), 'angle-from-vertical'], [deg(Math.atan(3 / 4)), 'one-piece']]],
  'v-land': [7.5, [[vx + 3.75, 'added-components'], [vx, 'magnitude-for-component']]],
  'v-dv': [7.5, [[0, 'speed-not-velocity'], [3.75, 'half-change']]],
  'kc-v-1': [10 * Math.cos(rad(30)), [[5, 'sin-cos-swap'], [10, 'magnitude-for-component']]],
  'kc-v-2': [10, [[14, 'added-components']]],
  'p-comp': [6.5, [[1.3 / 48, 'frames-as-seconds'], [0.26, 'multiplied'], [1.3, 'distance-for-velocity']]],
  'p-tup': [vy / g, [[T, 'full-flight'], [vy * 9.8, 'multiplied']]],
  'p-airtime': [T, [[vy / g, 'half-flight'], [15 / 9.8, 'speed-not-component']]],
  'p-peak': [H, [[vy * vy / 9.8, 'no-two'], [vy * T, 'no-gravity']]],
  'p-range': [RNG, [[RNG / 2, 'half-flight'], [7.5 * T, 'speed-not-component'], [vy * T, 'sin-cos-swap']]],
  'p-drop-t': [0.5, [[1.225 / 3, 'horizontal-sets-time'], [0.25, 'no-sqrt']]],
  'p-drop-x': [1.5, [[1.225, 'height-for-distance'], [0.75, 'half-flight']]],
  'p-clear': [RNG - 4.5, [[4.5 - RNG, 'sign-flip'], [RNG, 'range-not-margin']]],
  'p-land-x': [land.x, [[RNG, 'level-landing'], [4.5, 'knuckle-not-landing']]],
  'p-land-y': [land.y, [[-land.y, 'sign-dropped'], [0, 'level-landing']]],
  'kc-p-1': [0.5, [[1, 'full-flight'], [48.02, 'multiplied']]],
  'kc-p-2': [6, [[3, 'half-flight']]]
};
for (const [id, [ans, traps]] of Object.entries(A10)) {
  const q = QQ[id];
  if (!q) { ok(`${id}: in the lab`, false); continue; }
  const f = q.fields ? q.fields[0] : q;
  ok(`${id}: the lab's answer is A10's (${+ans.toFixed(4)})`, near(f.answer, ans, 1e-9), f.answer);
  ok(`${id}: every A10 trap is in the lab with its code`, traps.every(([v, c]) => (f.traps || []).some(t => t.code === c && near(t.value, v, 1e-6))), f.traps);
}

// ---- 3. Every question: lessons, practice sheets, final rounds ----
const bad = [];
const unitAlt = { 'm': ['cm', 100], 's': ['ms', 1000], 'm/s': ['km/h', 3.6], 'm/s^2': ['m s^-2', 1], 'deg': ['degrees', 1] };
function checkField(where, f) {
  const key = QK.unitOf(f.unit === '°' ? 'deg' : f.unit), spec = { answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer)) return bad.push([where, 'answer', f.answer]);
  const tol = f.tolerance === undefined ? win(f.answer) : f.tolerance;
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (f.show && !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)).replace('-', '−') + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
  const [alt, k] = unitAlt[key.unit] || [];
  if (alt && !QK.checkQuantity(spec, f.answer * k + ' ' + alt).correct) bad.push([where, 'other unit', f.answer * k + ' ' + alt]);
  if (QK.checkQuantity(spec, String(f.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  const wrongKind = key.kind === 'length' ? 's' : 'm';
  if (QK.checkQuantity(spec, f.answer + ' ' + wrongKind).code !== 'wrong-unit') bad.push([where, 'wrong unit not caught']);
  if (tol > win(f.answer) + 1e-12 && !(f.tolerance <= Math.max(0.01, Math.abs(f.answer) * 0.01) + 1e-12)) bad.push([where, 'window wider than 1%', tol]);
  if (!f.expect || !/e\.g\./.test(f.expect)) bad.push([where, 'no expected-kind hint']);
  for (const t of f.traps || []) {
    if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]);
    if (Math.abs(t.value - f.answer) <= tol + 1e-12) bad.push([where, 'trap in window', t]);
    const r = QK.checkQuantity(spec, typed(t.value));
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code]);
  }
}
function checkQuestion(where, q) {
  if (!q || !q.type || !q.prompt || !Array.isArray(q.ideas) || !q.ideas.length) return bad.push([where, 'malformed']);
  if (!q.ideas.every(i => Q.IDEAS[i])) bad.push([where, 'unknown idea', q.ideas]);
  if (!['beginner', 'intermediate', 'advanced'].includes(q.level)) bad.push([where, 'level', q.level]);
  if (q.type === 'quantity') (q.fields || [q]).forEach((f, i) => checkField(where + (q.fields ? '#' + (f.id || i) : ''), f));
  else if (q.type === 'choice') {
    if (q.options.filter(o => o.correct).length !== 1) bad.push([where, 'not exactly one right option']);
    for (const o of q.options) if (!o.correct && !codes.has(o.code)) bad.push([where, 'unnamed code', o.code]);
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) bad.push([where, 'duplicate options']);
  } else if (q.type === 'multi') {
    if (!q.options.some(o => o.correct) || !q.options.some(o => !o.correct)) bad.push([where, 'multi needs right and wrong options']);
    for (const o of q.options) if (!o.correct && !codes.has(o.code)) bad.push([where, 'unnamed code', o.code]);
  } else bad.push([where, 'unknown type', q.type]);
  if (q.type !== 'quantity' || !q.fields) { if (!Array.isArray(q.hints) || q.hints.length < 3) bad.push([where, 'three hints']); }
  if (!q.solution) bad.push([where, 'no solution']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok(`Every lesson item is well formed and checks right (${Object.keys(QQ).length} items)`, bad.length === 0, bad.slice(0, 8));
ok('Lesson ids are lowercase, unique, and every A7 lesson has a knowledge check', Object.keys(QQ).every(i => i === i.toLowerCase() && /^[a-z0-9-]+$/.test(i)) && ['kc-m-', 'kc-g-', 'kc-c-', 'kc-v-', 'kc-p-'].every(p => Object.keys(QQ).some(i => i.startsWith(p))));
ok('Difficulty rises: every lesson has Explore, Apply and Engineer items', Q.MISSIONS.every(m => ['beginner', 'intermediate', 'advanced'].every(l => m.graded.some(id => QQ[id] && QQ[id].level === l))));

bad.length = 0;
const sizes = {};
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < P.count; n++) { const X = P.questions(n); for (const id of P.ids) { checkQuestion(`${mid}:${id}:${n}`, X[id]); sizes[id] = (sizes[id] || new Set()).add(X[id].prompt); } }
ok('Every practice sheet is well formed, accepts its answers and catches its traps', bad.length === 0, bad.slice(0, 8));
const pools = { 'p-m-gate': 44, 'p-m-acc': 38, 'p-g-area': 84, 'p-c-stop': 38, 'p-c-fall': 10, 'p-v-comp': 40, 'p-v-sum': 24, 'p-p-flight': 35, 'p-p-drop': 42 };
ok('Practice pools match A10.1 (gate 44, acc 38, area 84, stop 38, fall 10, comp 40, sum 24, flight 35, drop 42)', [M.P_GATE, M.P_ACC, M.P_AREA, M.P_STOP, M.P_FALL, M.P_COMP, M.P_SUM, M.P_FLIGHT, M.P_DROP].map(p => p.length).join() === Object.values(pools).join(), [M.P_GATE, M.P_ACC, M.P_AREA, M.P_STOP, M.P_FALL, M.P_COMP, M.P_SUM, M.P_FLIGHT, M.P_DROP].map(p => p.length));
ok('Every practice kind is the spec\'s (B4) and each sheet set runs through its whole pool (p-v-sum: the spec’s 24 rows hold 20 distinct sheets)', Object.keys(pools).every(k => sizes[k]) && Object.keys(sizes).every(k => pools[k]) && Object.entries(pools).every(([k, n]) => sizes[k].size === new Set((({ 'p-m-gate': M.P_GATE, 'p-m-acc': M.P_ACC, 'p-g-area': M.P_AREA, 'p-c-stop': M.P_STOP, 'p-c-fall': M.P_FALL, 'p-v-comp': M.P_COMP, 'p-v-sum': M.P_SUM, 'p-p-flight': M.P_FLIGHT, 'p-p-drop': M.P_DROP })[k]).map(r => JSON.stringify(r))).size), Object.fromEntries(Object.entries(sizes).map(([k, s]) => [k, s.size])));
ok('p-m-gate sheets: whole frames, at most 480 (2 s); speed = d ÷ (frames/240)', M.P_GATE.every(([d, n, v]) => Number.isInteger(n) && n <= 480 && near(d / (n / FPS), v)));
ok('p-p-flight sheets stay inside Jump Lab\'s metric sliders (16.5–56 km/h, 5–35°)', M.P_FLIGHT.every(([k, th]) => k >= 16.5 && k <= 56 && th >= 5 && th <= 35));

// ---- 4. The final: 15 items, four rounds with A10's numbers ----
const fin = {
  'f-m-gate': ([d, n]) => d / (n / FPS), 'f-m-acc': ([v, t]) => -v / t, 'f-m-disp': ([f, b]) => f - b,
  'f-g-slope': ([t1, x1, t2, x2]) => (x2 - x1) / (t2 - t1), 'f-g-area': ([v, t1, t2]) => 0.5 * v * t1 + v * t2, 'f-g-vt': ([t, v]) => v / t,
  'f-c-stop': ([v, a]) => v * v / (2 * a), 'f-c-fall': ([h]) => Math.sqrt(2 * h / g), 'f-c-multi': ([a1, t1, a2]) => 0.5 * a1 * t1 * t1 + (a1 * t1) ** 2 / (2 * a2),
  'f-v-comp': ([s, th]) => s * Math.cos(rad(th)), 'f-v-res': ([x, y]) => Math.hypot(x, y), 'f-v-dir': ([x, y]) => deg(Math.atan(y / x)),
  'f-p-air': ([v]) => 2 * v / g, 'f-p-range': ([x, y]) => x * 2 * y / g, 'f-p-drop': ([h, v]) => v * Math.sqrt(2 * h / g)
};
const ROUNDS = {
  'f-m-gate': [[4, 120], [5, 120], [2.75, 60], [4.5, 90]], 'f-m-acc': [[8, 2.5], [10, 2], [9, 3], [12, 2.5]], 'f-m-disp': [[9, 2], [12, 2.5], [8, 2.5], [10, 3.5]],
  'f-g-slope': [[1, 4, 3, 16], [2, 5, 5, 29], [1, 2, 3, 14], [2, 8, 4, 30]], 'f-g-area': [[6, 2, 3], [8, 4, 2], [5, 2, 4], [9, 2, 2]], 'f-g-vt': [[2, 7], [4, 6], [2.5, 10], [5, 7]],
  'f-c-stop': [[10, 5], [6, 3], [12, 4], [8, 2]], 'f-c-fall': [[1.764], [3.136], [2.401], [3.969]], 'f-c-multi': [[2, 3, 4], [3, 2, 3], [2.5, 2, 2.5], [1.5, 4, 3]],
  'f-v-comp': [[10, 35], [8, 60], [12, 40], [6, 25]], 'f-v-res': [[5, 12], [8, 15], [9, 12], [7, 24]], 'f-v-dir': [[12, 5], [15, 8], [12, 9], [24, 7]],
  'f-p-air': [[4.9], [2.94], [3.92], [3.43]], 'f-p-range': [[5.5, 4.9], [7, 2.94], [6, 3.92], [8, 3.43]], 'f-p-drop': [[1.225, 4], [0.784, 6], [1.764, 3], [0.441, 7]]
};
ok('The final has 15 items, 3 per lesson, pass mark 12 of 15 first tries', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && ['f-m-', 'f-g-', 'f-c-', 'f-v-', 'f-p-'].every(p => Q.FINAL_IDS.filter(i => i.startsWith(p)).length === 3) && Q.FINAL_IDS.join() === Object.keys(fin).join(), Q.FINAL_IDS);
ok('Four rounds (A–D)', Q.FINAL_SETS.length === 4);
bad.length = 0;
for (let r = 1; r <= 4; r++) {
  const X = Q.finalQuestions(r);
  for (const id of Q.FINAL_IDS) {
    checkQuestion(`final ${r}:${id}`, X[id]);
    const want = fin[id](ROUNDS[id][r - 1]), f = (X[id].fields || [X[id]])[0];
    if (!near(f.answer, want, 1e-9)) bad.push([`final ${r}:${id}`, 'A10', f.answer, want]);
  }
  const vals = Q.FINAL_IDS.map(id => (X[id].fields || [X[id]])[0].answer);
  if (!vals.every((a, i) => vals.every((b, j) => i === j || !inWin(b, a)))) bad.push([`final ${r}`, 'two answers share a window']);
}
ok('Every final round has A10\'s numbers and every item checks right (4 × 15)', bad.length === 0, bad.slice(0, 8));

// ---- 5. Signs (B7.4) and units (B7.3) on the lab's own items ----
const chk = (id, typed) => { const f = QQ[id]; return QK.checkQuantity({ answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps }, typed); };
ok('m-brake-acc accepts −3.75 m/s² and not +3.75 m/s²', chk('m-brake-acc', '−3.75 m/s²').correct && !chk('m-brake-acc', '3.75 m/s²').correct);
ok('m-flip accepts +3.75 m/s² and not −3.75 m/s²', chk('m-flip', '3.75 m/s^2').correct && !chk('m-flip', '-3.75 m/s^2').correct);
ok('m-gate: 27 km/h is accepted as 7.5 m/s; 7.5 m is wrong-unit; 7.5 alone is no-unit', chk('m-gate', '27 km/h').correct && chk('m-gate', '7.5 m').code === 'wrong-unit' && chk('m-gate', '7.5').code === 'no-unit');
ok('c-dropin-x: 1125 cm is accepted as 11.25 m', chk('c-dropin-x', '1125 cm').correct);

// ---- 6. Misconceptions, feedback and slips ----
const used = new Set();
const silent = [];
const collect = q => { for (const f of q.fields || [q]) for (const t of f.traps || []) { used.add(t.code); if (!t.message && !Q.FEEDBACK[t.code]) silent.push(t.code); } for (const o of q.options || []) if (!o.correct) { used.add(o.code); if (!o.feedback && !Q.FEEDBACK[o.code]) silent.push(o.code); } };
Object.values(QQ).forEach(collect);
for (const P of Object.values(Q.PRACTICE)) for (let n = 0; n < P.count; n++) { const X = P.questions(n); P.ids.forEach(id => collect(X[id])); }
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); Q.FINAL_IDS.forEach(id => collect(X[id])); }
ok('Every code used is a named misconception (A8) in a slip group (B4), and every trap and wrong option says what went wrong', [...used].every(c => codes.has(c) && Object.values(Q.SLIP_GROUPS).some(g => g.codes.includes(c))) && silent.length === 0, { ungrouped: [...used].filter(c => !Object.values(Q.SLIP_GROUPS).some(g => g.codes.includes(c))), silent: [...new Set(silent)] });
ok('Eight slip groups (rates and frames, signs and directions, graphs, equations, vectors, projectiles, units; Engineer bench since addendum 1)', Object.keys(Q.SLIP_GROUPS).length === 8 && Q.SLIP_GROUPS.engineer.codes.length === 29);

// ---- 7. Curriculum: all 22 skills tracked; activities.mjs maps every kind ----
const physics = rootRead('content/classes/physics.mjs');
const unitTopics = ['kinematics', 'motion-graphs', 'accelerated-motion', 'vectors', 'projectile-motion'];
const kinds = Q.questionKinds();
const skills = new Set(Object.values(kinds).flat().map(Q.skillOf));
const { buildModel } = await import('../content/classes/model.mjs').catch(() => ({}));
const A = ACTIVITIES.find(a => a.id === 'frame-by-frame');
ok('The activity is live, public, home phys1.kinematics, with five lesson stages and its tracking', A && A.status === 'live' && A.access === 'public' && A.home === 'phys1.kinematics' && Object.keys(A.stages).join() === unitTopics.map(t => 'phys1.' + t).join() && Object.values(A.stages).map(s => s.route).join() === 'frames,graphs,brakes,vectors,air' && A.tracking.gameId === 'frame-by-frame');
ok('activities.mjs maps every question kind to its skills', A && Object.keys(A.tracking.questions).sort().join() === Object.keys(kinds).sort().join() && Object.entries(kinds).every(([k, ideas]) => A.tracking.questions[k].join() === [...new Set(ideas.map(Q.skillOf))].join()));
ok('All 22 skills of the unit are tracked (22 distinct phys1 skill ids across the five topics)', skills.size === 22 && [...skills].every(s => unitTopics.some(t => s.startsWith('phys1.' + t + '.')) && physics.includes("'" + s.split('.').pop() + ':')), [...skills]);
ok('135 question kinds (102, plus addendum 1’s 31 Engineer items and 2 Engineer written answers), all lowercase', Object.keys(kinds).length === 135 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)));
ok('Practice kinds map to the B4 skills', ['p-m-gate:average-velocity', 'p-m-acc:acceleration', 'p-g-area:area-displacement', 'p-c-stop:stopping-distance', 'p-c-fall:free-fall', 'p-v-comp:components', 'p-v-sum:resultant', 'p-p-flight:flight'].every(s => { const [k, sk] = s.split(':'); return A.tracking.questions[k].some(x => x.endsWith('.' + sk)); })
  && ['independence', 'predict-landing'].every(sk => A.tracking.questions['p-p-drop'].some(x => x.endsWith('.' + sk))) && A.tracking.questions['p-v-comp'][0] === 'phys1.vectors.components');
const rewards = rootRead('supabase/rewards.sql');
ok('rewards.sql: the activity row and the final row with the 15 ids', /\('frame-by-frame', +'Kinematics: The Science of Motion', +'lab', +'phys1', 'session', 5, 0, 0\)/.test(rewards) && rewards.includes("('frame-by-frame.final', 'frame-by-frame', 'Kinematics: The Science of Motion: Unit 2 Final', array[" + Q.FINAL_IDS.map(i => "'frame-by-frame:" + i + "'").join(',') + '])'));

// ---- 8. Disclaimers (B6), the Jump Lab card (B7.8) and Jump Lab at g = 9.8 (B7.7) ----
const plain = t => t.replace(/[‘’]/g, "'");
const B6 = ['The bike park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump.',
  "This lab is about physics, not riding. It doesn't teach you how to jump, how fast to go, or how to build or size a jump. Riding jumps takes skill, the right gear and the right place, and every real jump is different.",
  "The model leaves things out: air resistance, the rider's body moving, and the camera's perspective. Real motion is messier than the clip.",
  'Never film or measure a jump attempt for this lab. If you want to try video analysis yourself, film something safe, like a ball rolling off a table.'];
ok('The four disclaimers are B6 word for word', M.DISCLAIMERS.map(plain).join('|') === B6.join('|'));
ok('The model line: point rider · constant acceleration on each segment · g = 9.8 m/s² · no air resistance', M.MODEL_LINE === 'Point rider · constant acceleration on each segment · g = 9.8 m/s² · no air resistance');
ok('Jump Lab card from the model: metric, 27 km/h (7.5 m/s × 3.6), 30°, takeoff 0 m, landing 0 m then −0.80 m (the touchdown)', M.JUMP_LAB.units === 'metric' && M.JUMP_LAB.kmh === 27 && near(7.5 * 3.6, 27) && M.JUMP_LAB.deg === 30 && M.JUMP_LAB.takeoffElev === 0 && M.JUMP_LAB.landings[0] === 0 && near(M.JUMP_LAB.landings[1], -0.8) && M.JUMP_LAB.href === '../jump-lab/');
const labs = read('components/labs.js');
ok('The card links out in a new tab, announced, and says "horizontal distance to touchdown"', /target: '_blank', rel: 'noopener'/.test(labs) && labs.includes('(opens in a new tab)') && labs.includes('horizontal distance to touchdown'));
const jl = rootRead('learning-lab/jump-lab/index.html');
const JG = Number((/const G = ([\d.]+);/.exec(jl) || [])[1]);
ok('Jump Lab: G = 9.8, and no 9.81, 9.80665 or 32.17 remains', JG === 9.8 && !/9\.81|9\.80665|32\.17/.test(jl) && jl.includes('32.2 ft/s² or 9.8 m/s²') && /const gU = m \? 9\.8 : 32\.2/.test(jl));
// Jump Lab's own landing formula (PRD §5.3) at its G: t = [vy + √(vy² + 2g(y0 − yL))]/g, x = vx t.
const jlLand = (v, th, y0, yL) => { const a = rad(th), Vx = v * Math.cos(a), Vy = v * Math.sin(a), t = (Vy + Math.sqrt(Vy * Vy + 2 * JG * (y0 - yL))) / JG; return Vx * t; };
ok('Jump Lab with the card\'s settings reads the lab\'s answers: 4.97 m level, 6.10 m to −0.80 m (to its 0.01 m readout)', near(jlLand(27 / 3.6, 30, 0, 0), M.JUMP_LAB.expect[0], 0.005) && near(jlLand(27 / 3.6, 30, 0, -0.8), M.JUMP_LAB.expect[1], 0.005), [jlLand(27 / 3.6, 30, 0, 0), jlLand(27 / 3.6, 30, 0, -0.8)]);
// Jump Lab's missions (CHALLENGES) still accept their reference solutions at g = 9.8 (its feet and mph, converted exactly).
const chText = jl.slice(jl.indexOf('const CHALLENGES = ['), jl.indexOf('const PREDICTIONS = ['));
const CH = new Function(chText.replace('const CHALLENGES =', 'return'))();   // the page's data literal (test only)
const ft = 0.3048, mph = 0.44704;
const jlBad = [];
for (const c of CH) for (const s of c.referenceSolutions || []) {
  const set = { ...c.initial, ...c.fixed, ...s };
  if (set.speed === undefined) continue;
  const x = jlLand(set.speed * mph, set.angle, (set.takeoffElev || 0) * ft, (set.landingElev || 0) * ft) / ft;
  const start = c.zone.targetX - c.zone.width / 2, end = c.zone.targetX + c.zone.width / 2;
  if (c.type === 'calculate') { if (Math.abs(x - c.zone.targetX) > c.success.tolerance) jlBad.push([c.id, s, x]); }
  else if (x < start - 1e-9 || x > end + 1e-9 || (c.success.maxPastStart !== undefined && x - start > c.success.maxPastStart)) jlBad.push([c.id, s, x]);
}
ok(`Jump Lab's missions still accept their reference solutions at g = 9.8 (${CH.length} missions)`, CH.length > 0 && jlBad.length === 0, jlBad);

// ---- 9. Wiring and content ----
ok('Five missions: frames, graphs, brakes, vectors, air', Q.MISSIONS.map(m => m.id).join() === 'frames,graphs,brakes,vectors,air');
ok('Five written answers with samples, one per lesson', ['m-write', 'g-write', 'c-write', 'v-write', 'p-write'].every(k => Q.WRITTEN[k] && Q.WRITTEN[k].sample && Q.WRITTEN[k].label));
const lab = read('frame-by-frame.js');
const wbKeys = [...lab.matchAll(/wb\(ctx, '([a-z-]+)'\)/g)].map(m => m[1]);
ok('Every workbench card the lessons open exists, with simple and advanced text', wbKeys.length > 0 && wbKeys.every(k => WORKBENCH[k] && WORKBENCH[k].simple && WORKBENCH[k].advanced), wbKeys.filter(k => !WORKBENCH[k]));
ok('The kit modules name no lab', ['quantity.js', 'vec.js', 'kinematics.js'].every(f => !/frame-by-frame|frame by frame|copperline|avery|jump lab/i.test(rootRead('learning-lab/lesson-kit/' + f))));
ok('Only main.js talks to the site', !/MathleteProgress|MathleteAuth|supabase/.test(lab + labs + read('components/sheet.js') + read('logic/model.js') + read('logic/questions.js')) && /MathleteProgress/.test(read('main.js')));
ok('The F3 source is listed without a brand link; REFS name OpenStax chapters 2 and 3', !/apple|samsung|google pixel|iphone/i.test(read('logic/model.js')) && M.REFS.some(([t]) => /OpenStax/.test(t) && /2/.test(t)) && M.REFS.some(([t]) => /OpenStax/.test(t) && /3/.test(t)));
void buildModel;

// Review fixes (2026-12-08).
// F1: givens are shown in full, so shown arithmetic adds up: N keeps anything exact to 4 dp.
ok('F1: N shows givens exact to 4 dp in full (1.225, 1.764, 14.0625, 7.056) and other values at 3 s.f.', ['1.225', '1.764', '14.0625', '7.056', '3.75', '0.4'].every(s => M.N(Number(s)) === s) && M.N(4.9 * 0.36) === '1.764' && M.N(0.7174744897959184) === '0.717' && M.N(-1.225) === '−1.225');
{
  const prompts = [];
  for (const P of Object.values(Q.PRACTICE)) for (let n = 0; n < 30; n++) for (const d of Object.values(P.questions(n))) prompts.push(d);
  for (const r of [1, 2, 3, 4]) prompts.push(...Object.values(Q.finalQuestions(r)));
  prompts.push(...Object.values(QQ));
  const shown = prompts.map(d => JSON.stringify([d.prompt, d.hints, d.solution]));
  const rounded = shown.filter(s => /(from|off a|fell|drop:) (1\.23|1\.76|3\.14|2\.40|3\.97|7\.06|5\.93) m\b|2 × (1\.23|1\.76|3\.14|2\.40|3\.97|7\.06|5\.93)\b|14\.1 ÷/.test(s));
  ok('F1: no prompt, hint or solution shows a 4-s.f. drop height rounded (1.23 m, 1.76 m, …) or "14.1 ÷ 19.6"', rounded.length === 0, rounded.slice(0, 3));
  ok('F1: the glove item and worked example show 1.225 m (spec A6: 2(1.225) ÷ 0.25 = 9.8)', /1\.225 m/.test(QQ['c-glove-g'].prompt) && /1\.225/.test(JSON.stringify(QQ['c-glove-g'].hints)));
}
// F2: every braking-bench preset lies on its slider's grid (Clip 01's 3.75 m/s² included).
{
  const src = read('components/labs.js');
  const step = label => Number((src.match(new RegExp(`label: '${label}', min: [\\d.]+, max: [\\d.]+, step: ([\\d.]+)`)) || [])[1]);
  const on = (x, s) => Number.isFinite(s) && Math.abs(x / s - Math.round(x / s)) < 1e-9;
  ok('F2: the braking presets are on the slider grids (7.5 and 15 m/s; 3.75 m/s²)', on(M.V_TOP, step('Entry speed')) && on(2 * M.V_TOP, step('Entry speed')) && on(-M.STOP.a, step('Deceleration')), [step('Entry speed'), step('Deceleration'), -M.STOP.a]);
}

// ---- 10. Spec addendum 1: Explore, Apply and Engineer (2026-12-13) ----
// Every Engineer value recomputed here with plain formulas (A10 of the addendum), not the model's.
{
  const ENG = Object.values(Q.ENGINEER).flat(), CH = Q.CHALLENGE_IDS;
  const vxL = vx, tL = land.t, vyL = vy - g * tL, sL = Math.hypot(vxL, vyL), dL = deg(Math.atan(-vyL / vxL)), slope = deg(Math.atan(0.5));
  const into = sL * Math.sin(rad(dL - slope)), along = sL * Math.cos(rad(dL - slope));
  const roots = (() => { const A = 1.875, B = -7.5, C = 6, d = Math.sqrt(B * B - 4 * A * C); return [(-B - d) / (2 * A), (-B + d) / (2 * A)]; })();
  const vy2 = g * 96 / FPS, v2 = vy2 / 0.5, vx2 = v2 * Math.cos(rad(30));
  const land2 = (() => { const A = g / 2, B = -(vy2 + 0.5 * vx2), C = 0.5 * 4.5, t = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); return { t, x: vx2 * t, y: vy2 * t - A * t * t }; })();
  const s3 = [480, 600, 720].map(f => (f / FPS) ** 2), a3 = (s3[2] - 2 * s3[1] + s3[0]) / 0.25, v3 = a3 * 4, vx3 = v3 * Math.cos(rad(25)), vy3 = v3 * Math.sin(rad(25));
  const land3 = (() => { const A = g / 2, B = -(vy3 + 0.5 * vx3), C = 0.5 * 4.5, t = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); return { t, x: vx3 * t }; })();
  const v3L = Math.hypot(vx3, vy3 - g * land3.t), s1 = t => 1.25 * t * t;
  // [id, field index, answer, [[trap, code]]]: the addendum's A7 rows.
  const KEYS = [
    ['e-m-range', 0, 3 / (95 / FPS), [[7.5, 'nominal-only']]], ['e-m-range', 1, 3 / (97 / FPS), [[7.5, 'nominal-only']]],
    ['e-m-spread30', 0, 3 / (11 / 30) - 3 / (13 / 30), [[3 / (95 / FPS) - 3 / (97 / FPS), 'fps-ignored'], [3 / (11 / 30) - 7.5, 'one-side']]],
    ['e-m-fwd', 0, (s1(2.1) - s1(2)) / 0.1, [[5, 'centred-answer'], [s1(2.1) / 2.1, 'position-over-time'], [s1(2.1) - s1(2), 'no-divide-dt']]],
    ['e-m-cable', 0, 2.5, [[12.5, 'added-velocities'], [-2.5, 'sign-flip'], [7.5, 'ground-frame']]],
    ['e-g-mvt', 0, 2, [[2.25, 'midpoint-time'], [5, 'velocity-for-time']]],
    ['e-g-second-diff', 0, (s1(2.5) - 2 * s1(2) + s1(1.5)) / 0.25, [[1.25, 'dt-not-squared'], [0.625, 'no-divide-dt'], [5, 'velocity-for-acceleration']]],
    ['e-g-bite-v', 0, 6.25, [[5, 'no-half'], [1.25, 'change-for-velocity']]], ['e-g-bite-t', 0, 1.75, [[1.5, 'instant-brakes'], [1.25, 'one-stage']]],
    ['e-c-react', 0, 7.5 * 0.4 + 7.5 ** 2 / 7.5, [[7.5, 'no-reaction'], [3, 'one-stage']]], ['e-c-react2', 0, 15 * 0.4 + 225 / 7.5, [[42, 'all-squared'], [30, 'no-reaction'], [21, 'linear-in-v']]],
    ['e-c-zone', 0, 56.25 / 12, [[56.25 / 6, 'forgot-2a'], [1.25, 'v-not-a'], [7.5, 'distance-for-acceleration']]],
    ['e-c-quad', 0, roots[0], [[roots[1], 'later-root'], [0.8, 'no-accel'], [2, 'stop-time']]],
    ['e-c-g-unc', 0, 2 * 1.225 / (119 / FPS) ** 2, [[9.8, 'nominal-only']]], ['e-c-g-unc', 1, 2 * 1.225 / (121 / FPS) ** 2, [[9.8, 'nominal-only']]],
    ['e-v-avg-acc', 0, 7.5 / T, [[0, 'speed-not-velocity'], [7.5 / T / 2, 'half-change'], [7.5, 'change-for-acceleration']]],
    ['e-v-touch', 0, sL, [[vxL - vyL, 'added-components'], [7.5, 'same-speed'], [-vyL, 'magnitude-for-component']]], ['e-v-touch', 1, dL, [[90 - dL, 'angle-from-vertical'], [30, 'same-angle']]],
    ['e-v-perp', 0, into, [[-vyL, 'flat-not-slope'], [along, 'sin-cos-swap'], [sL, 'magnitude-for-component']]],
    ['e-p-inv-vy', 0, vy2, [[vy2 / 2, 'half-flight'], [0.4, 'frames-as-seconds']]], ['e-p-inv-v', 0, v2, [[vy2 / Math.cos(rad(30)), 'sin-cos-swap'], [vy2, 'magnitude-for-component']]],
    ['e-p-inv-land', 0, land2.x, [[vx2 * 2 * vy2 / g, 'level-landing'], [4.5, 'knuckle-not-landing'], [land.x, 'clip-01-answer']]],
    ['e-p-60', 0, 2 * 7.5 * Math.sin(rad(60)) / g, [[T, 'same-airtime'], [7.5 * Math.sin(rad(60)) / g, 'half-flight']]], ['e-p-60', 1, (7.5 * Math.sin(rad(60))) ** 2 / (2 * g), [[H, 'same-peak'], [(7.5 * Math.sin(rad(60))) ** 2 / g, 'no-two']]],
    ['e-p-max', 0, 56.25 / g, [[RNG, 'clip-01-answer'], [56.25 / g / 2, 'half-flight']]],
    ['ch-acc', 0, a3, [[a3 * 0.5, 'dt-not-squared'], [s3[1] / 2.5, 'position-over-time']]], ['ch-takeoff', 0, 8, [[16, 'distance-for-velocity']]],
    ['ch-vx', 0, vx3, [[vy3, 'sin-cos-swap'], [8, 'magnitude-for-component']]], ['ch-vy', 0, vy3, [[vx3, 'sin-cos-swap'], [8, 'magnitude-for-component']]],
    ['ch-peak', 0, vy3 * vy3 / (2 * g), [[vy3 * vy3 / g, 'no-two'], [H, 'clip-01-answer']]], ['ch-land', 0, land3.x, [[vx3 * 2 * vy3 / g, 'level-landing'], [4.5, 'knuckle-not-landing']]],
    ['ch-touch-speed', 0, v3L, [[8, 'same-speed'], [vx3 + g * land3.t - vy3, 'added-components']]], ['ch-stop', 0, 8 * 0.4 + 64 / 10, [[6.4, 'no-reaction'], [3.2 + 64 / 5, 'forgot-2a']]]
  ];
  ok('Addendum A10 spot values: 7.58/7.42, 1.26, 5.13, 1.11 (2.89 rejected), 9.97/9.64, 8.48 at 40.0°, 1.97, 7.84, 7.19, 1.33, 2.15, 5.74, 6.84, 9.32, 9.6',
    [[3 / (95 / FPS), 7.58], [3 / (97 / FPS), 7.42], [3 / (11 / 30) - 3 / (13 / 30), 1.26], [(s1(2.1) - s1(2)) / 0.1, 5.13], [roots[0], 1.11], [roots[1], 2.89], [2 * 1.225 / (119 / FPS) ** 2, 9.97], [2 * 1.225 / (121 / FPS) ** 2, 9.64],
      [sL, 8.48], [dL, 40.0], [into, 1.97], [v2, 7.84], [land2.x, 7.19], [2 * 7.5 * Math.sin(rad(60)) / g, 1.33], [(7.5 * Math.sin(rad(60))) ** 2 / (2 * g), 2.15], [56.25 / g, 5.74], [land3.x, 6.84], [v3L, 9.32], [8 * 0.4 + 6.4, 9.6]].every(([x, k]) => sig3(x) === k));
  const missing = [];
  for (const [id, i, ans, traps] of KEYS) {
    const q = QQ[id], f = q && (q.fields ? q.fields[i] : q);
    if (!f || !near(f.answer, ans, 1e-9)) missing.push([id, i, 'answer', f && f.answer, ans]);
    for (const [v, c] of traps) if (!(f && (f.traps || []).some(t => t.code === c && near(t.value, v, 1e-6)))) missing.push([id, i, 'trap', c, v]);
  }
  ok(`Every Engineer answer and trap is the addendum’s A7/A10 (${KEYS.length} answers)`, missing.length === 0, missing.slice(0, 6));
  ok('The addendum’s physics: forward difference overshoots by ½aΔt; three frames give a = 2.5; the drone sees (0, v_y); along² + into² = speed²; 30° and 60° share the range; 45° beats 30°',
    near((s1(2.1) - s1(2)) / 0.1 - 5, 0.5 * 2.5 * 0.1) && near(M.DIFF_A, 2.5) && near(M.REL_DRONE.x, 0) && near(M.REL_DRONE.y, 3.75) && near(along ** 2 + into ** 2, sL ** 2, 1e-9)
    && near(M.range(M.OUT_60.vx, M.OUT_60.vy), M.RANGE) && M.RANGE_45 > M.RANGE);
  ok('Clip 02 and Clip 03 touch down past the knuckle, on the slope’s line', land2.x > 4.5 && near(land2.y, -0.5 * (land2.x - 4.5)) && M.C2_LAND.x > 4.5 && M.C3_LAND.x > 4.5 && near(M.C3_LAND.y, -0.5 * (M.C3_LAND.x - 4.5)));
  ok('The braking quadratic: the earlier root comes before the 2.0 s stop, the later one after it', roots[0] < 2 && roots[1] > 2 && near(M.solve({ v0: 7.5, a: -3.75, t: roots[0] }).dx, 6, 1e-9));
  ok('23 graded bench items (5, 4, 5, 4, 5) and 8 challenge parts, as the addendum lists them',
    ENG.length === 23 && ['frames', 'graphs', 'brakes', 'vectors', 'air'].map(m => Q.ENGINEER[m].length).join() === '5,4,5,4,5' && CH.join() === 'ch-acc,ch-takeoff,ch-vx,ch-vy,ch-peak,ch-land,ch-touch-speed,ch-stop');
  ok('Every Engineer item is level Engineer (advanced) and in no lesson’s graded list (optional: never a badge or the final)', [...ENG, ...CH].every(id => QQ[id].level === 'advanced') && Q.MISSIONS.every(m => m.graded.every(id => !ENG.includes(id) && !CH.includes(id))) && Q.FINAL_IDS.every(id => !ENG.includes(id)));
  const SK = { 'e-m-fwd': 'instantaneous-velocity', 'e-m-centred': 'instantaneous-velocity', 'e-m-range': 'average-velocity', 'e-m-spread30': 'average-velocity', 'e-m-cable': 'reference-frames', 'e-g-mvt': 'read-xt', 'e-g-second-diff': 'read-xt',
    'e-g-bite-v': 'area-displacement', 'e-g-bite-t': 'area-displacement', 'e-c-react': 'stopping-distance', 'e-c-react2': 'stopping-distance', 'e-c-zone': 'stopping-distance', 'e-c-quad': 'kinematic-equations', 'e-c-g-unc': 'free-fall',
    'e-v-drone': 'add-vectors', 'e-v-avg-acc': 'add-vectors', 'e-v-touch': 'resultant', 'e-v-perp': 'components', 'e-p-inv-vy': 'launch-components', 'e-p-inv-v': 'launch-components', 'e-p-inv-land': 'predict-landing', 'e-p-60': 'launch-variables', 'e-p-max': 'launch-variables',
    'ch-acc': 'read-xt', 'ch-takeoff': 'kinematic-equations', 'ch-vx': 'launch-components', 'ch-vy': 'launch-components', 'ch-peak': 'flight', 'ch-land': 'predict-landing', 'ch-touch-speed': 'resultant', 'ch-stop': 'stopping-distance' };
  ok('Each Engineer item practises the skill A2 of the addendum gives it (no new skills)', Object.entries(SK).every(([id, s]) => QQ[id].ideas.join() === s) && Object.keys(SK).length === ENG.length + CH.length);
  ok('The two Engineer written answers (e-p-drag, ch-write) have prompts, samples and labels', ['e-p-drag', 'ch-write'].every(k => Q.WRITTEN[k] && Q.WRITTEN[k].sample && Q.WRITTEN[k].label && Q.WRITTEN[k].engineer) && Q.ENGINEER_WRITTEN.air.join() === 'e-p-drag');
  ok('Every A8 code of the addendum is named with its feedback', Q.ENGINEER_CODES.length === 29 && Q.ENGINEER_CODES.every(c => Q.MISCONCEPTIONS[c] && Q.FEEDBACK[c]));
  ok('Levels: Explore, Apply, Engineer (stored beginner, intermediate, advanced); the switch offers explore, apply, engineer',
    Q.LEVEL_NAMES.beginner === 'Explore' && Q.LEVEL_NAMES.intermediate === 'Apply' && Q.LEVEL_NAMES.advanced === 'Engineer' && Q.LEVELS.map(l => l.id).join() === 'explore,apply,engineer' && Q.LEVELS.every(l => l.name && l.text));
  const src = read('frame-by-frame.js') + read('logic/questions.js') + read('components/labs.js') + read('components/sheet.js');
  ok('No question, kicker or page says Foundation, Application or Challenge as a level any more', !/'Foundation'|'Application'|'Challenge'/.test(src));
  const FB = await import(new URL('frame-by-frame.js', base));
  ok('The lab passes the levels to the shell and lists Clip 03 as an optional sixth mission, after Lesson 5', FB.LAB.levels === Q.LEVELS && FB.LAB.missions.map(m => m.id + (m.optional ? '*' : '')).join() === 'frames,graphs,brakes,vectors,air,engineer*');
  // The Unit 2 Challenge badge (was Lead Analyst), with a stand-in for the kit's progress.
  const fake = (done, written) => ({ done: id => done.has(id), written: id => written[id] || '' });
  const all = new Set([...ENG, ...CH]);
  ok('Unit 2 Challenge badge: needs every bench item, e-p-drag, all 8 Clip 03 parts and the note; nothing less',
    FB.leadAnalyst(fake(all, { 'e-p-drag': 'x', 'ch-write': 'y' })) && !FB.leadAnalyst(fake(all, { 'e-p-drag': 'x' })) && !FB.leadAnalyst(fake(all, { 'ch-write': 'y' }))
    && !FB.leadAnalyst(fake(new Set([...all].filter(id => id !== 'e-c-quad')), { 'e-p-drag': 'x', 'ch-write': 'y' })) && FB.benchState(fake(new Set(Q.ENGINEER.frames), {}), 'frames').complete && !FB.benchState(fake(new Set(Q.ENGINEER.air), {}), 'air').complete);
  ok('B6: e-p-max and “Go deeper” in Lessons 4 and 5 say “This is physics, not advice on speed, angle or building jumps”; the reaction time is “a classroom number for this lab” in every item, figure and report',
    /not advice on speed, angle or building jumps/.test(QQ['e-p-max'].solution) && (read('frame-by-frame.js').match(/This is physics, not advice on speed, angle or building jumps/g) || []).length === 2
    && ['e-c-react', 'e-c-react2', 'ch-stop'].every(id => /a classroom number for this lab/.test(QQ[id].prompt)) && /a classroom number for this lab/.test(read('components/sheet.js')) && /a classroom number for this lab/.test(read('components/labs.js')));
  ok('Clip 02 is labelled fictional where it’s introduced; Clip 03’s givens say fictional', /Clip 02 \(fictional\)/.test(QQ['e-p-inv-vy'].prompt) && /Clip 03’s drop-in from rest \(fictional/.test(read('components/labs.js')));
  const kitM = rootRead('learning-lab/lesson-kit/missions.js');
  ok('Kit: missions.js offers levels (on the kit’s keyboard segmented control) and optional missions, and names no lab', /segs\('Level'/.test(kitM) && /L\.levels/.test(kitM) && /m\.optional/.test(kitM) && /levelBlock/.test(kitM) && !/frame-by-frame|frame by frame|copperline|engineer bench|clip 0/i.test(kitM));
}

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

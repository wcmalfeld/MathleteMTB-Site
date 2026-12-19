#!/usr/bin/env node
// Tests for Speed by Design (learning-lab/speed-by-design/, Mathlete MTB,
// Physics Unit 6: Circular Motion and Gravitation), against the approved spec
// (lesson-specifications/approved/physics/physics-u6-circular-motion-and-gravitation.md).
//  - The model (A5) and every key (A7) are recomputed here with this file's own
//    formulas (the spec's A10.1 script, written independently of the kit's
//    circular.js) and compared with the lab's, which come through circular.js.
//  - Every question in every lesson, every sheet of every practice space and
//    every final round is checked: well formed, accepts its own answer typed
//    with its unit and at three figures, every trap gets its own code and sits
//    outside the window, every code is named (A8) and grouped (B4).
//  - B7: units (3), skills and mapping (5), topic pages (6), no bench numbers
//    (7), disclaimers (8), the final (9), the report (10), the kit (11).
//   node scripts/test-speed-by-design.mjs   (add -v to list every check)

const base = new URL('../learning-lab/speed-by-design/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const K = await kit('kinematics.js');
const C = await kit('circular.js');
const { checkNumber } = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const rel = (a, b, r) => Math.abs(a - b) <= r * Math.max(1e-12, Math.abs(b));
const read = p => readFileSync(new URL(p, base), 'utf8');
const rootRead = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const g = K.G, RAD = Math.PI / 180, deg = r => r / RAD;
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);
const specText = rootRead('lesson-specifications/approved/physics/physics-u6-circular-motion-and-gravitation.md');

// ---- 1. Independent formulas (the spec's A10.1) and the model (A5) ----
const accC = (v, r) => v * v / r, period = (v, r) => 2 * Math.PI * r / v, omega = (v, r) => v / r;
const flatMax = (mu, r, gg = g) => Math.sqrt(mu * gg * r), lean = (v, r, gg = g) => deg(Math.atan(v * v / (r * gg)));
const bankOfGrade = pct => deg(Math.atan(pct / 100)), design = (r, th, gg = g) => Math.sqrt(gg * r * Math.tan(th * RAD)), matched = (v, r) => deg(Math.atan(v * v / (r * g)));
const bank = (m, v, r, th) => { const a = accC(v, r), c = Math.cos(th * RAD), s = Math.sin(th * RAD); return { f: m * (a * c - g * s), N: m * (g * c + a * s) }; };
const bankMax = (mu, r, th) => { const t = Math.tan(th * RAD); return Math.sqrt(r * g * (t + mu) / (1 - mu * t)); };
const crestN = (m, v, r, gg = g) => m * (gg - v * v / r), dipN = (m, v, r, gg = g) => m * (gg + v * v / r), leave = (r, gg = g) => Math.sqrt(gg * r);
const Gc = 6.67430e-11;
const BODY = { Earth: { M: 5.9722e24, R: 6371.000e3, gNASA: 9.820 }, Mars: { M: 0.64169e24, R: 3389.5e3, gNASA: 3.73 }, Moon: { M: 0.07346e24, R: 1737.4e3, gNASA: 1.62 } };
const gOf = b => Gc * BODY[b].M / BODY[b].R ** 2;
const gFact = { Earth: 9.8, Mars: 3.73, Moon: 1.62 };
const m = 85, mu = 0.6, C29 = 2.326, th3 = bankOfGrade(9);

ok('g is the kit’s 9.8; 85 kg; μ 0.6 (wet 0.3); switchback 2.4 m; wide 5.0 m; switchberm 2.4 m at 9%; berm 3.4 m at 35°; crest 6, dip 4, abrupt 2 m; wheel 2.326 m',
  g === 9.8 && M.G === 9.8 && M.MASS === m && M.MU === mu && M.MU_WET === 0.3 && M.SWITCHBACK.r === 2.4 && M.WIDE.r === 5 && M.SWITCHBERM.r === 2.4 && M.SWITCHBERM.grade === 9 && M.BERM.r === 3.4 && M.BERM.deg === 35
  && M.CREST.r === 6 && M.DIP.r === 4 && M.ABRUPT.r === 2 && M.WHEEL.C === C29 && M.V_TURN === 3 && M.V_CREST === 4 && M.V_FAST === 6 && M.V_SLOW === 3);
ok('Planets are F15–F17’s masses and radii, with the fact sheets’ g for Mars and the Moon and the course’s 9.8 on Earth (A1)', Object.entries(BODY).every(([k, b]) => M.BODY[k].M === b.M && M.BODY[k].R === b.R && M.BODY[k].g === gFact[k]) && C.GRAV === Gc);
const R = M.REVIEW, fast = bank(m, 6, 3.4, 35), slow = bank(m, 3, 3.4, 35);
const modelBad = [
  ['t1.a', R.t1.a, accC(3, 2.4)], ['t1.T', R.t1.T, period(3, 2.4)], ['t1.f', R.t1.f, 1 / period(3, 2.4)], ['t1.w', R.t1.w, omega(3, 2.4)], ['t1.F', R.t1.F, m * accC(3, 2.4)], ['t1.lean', R.t1.lean, lean(3, 2.4)],
  ['vmax.t1', R.vmax.t1, flatMax(mu, 2.4)], ['vmax.berm', R.vmax.berm, flatMax(mu, 3.4)], ['vmax.wide', R.vmax.wide, flatMax(mu, 5)], ['vmax.wet', R.vmax.wet, flatMax(0.3, 2.4)], ['leanMax', R.leanMax, deg(Math.atan(mu))],
  ['wheel.f', R.wheel.f, 4 / C29], ['wheel.r', R.wheel.r, C29 / (2 * Math.PI)], ['sb.deg', R.sb.deg, th3], ['sb.design', R.sb.design, design(2.4, th3)],
  ['berm.design', R.berm.design, design(3.4, 35)], ['berm.Ndesign', R.berm.Ndesign, m * g / Math.cos(35 * RAD)], ['berm.fast.f', R.berm.fast.friction, fast.f], ['berm.fast.N', R.berm.fast.normal, fast.N], ['berm.slow.f', R.berm.slow.friction, slow.f], ['berm.vmax', R.berm.vmax, bankMax(mu, 3.4, 35)],
  ['crest.N', R.crest.N, crestN(m, 4, 6)], ['crest.leave', R.crest.leave, leave(6)], ['dip.N', R.dip.N, dipN(m, 4, 4)], ['abrupt.leave', R.abrupt.leave, leave(2)], ['abrupt.N', R.abrupt.N, crestN(m, 4, 2)],
  ['g.Earth', R.g.Earth, gOf('Earth')], ['g.Mars', R.g.Mars, gOf('Mars')], ['g.Moon', R.g.Moon, gOf('Moon')], ['mars.ratio', R.mars.ratio, Math.sqrt(3.73 / 9.8)], ['mars.vmax', R.mars.vmax, flatMax(mu, 2.4, 3.73)], ['mars.crest', R.mars.crest, leave(6, 3.73)], ['mars.weight', R.mars.weight, 85 * 3.73]
].filter(([, a, b]) => !near(a, b, 1e-9 * Math.max(1, Math.abs(b))));
ok('B7.1: every A5 review number from the lab’s model (circular.js) equals this file’s independent formulas', modelBad.length === 0, modelBad);
// The spec's A5 table, to three figures (and whole newtons for 1017).
const A5 = [[R.t1.a, 3.75], [R.t1.T, 5.03], [R.t1.f, 0.199], [R.t1.w, 1.25], [R.t1.F, 319], [R.wheel.f, 1.72], [2 * Math.PI * R.wheel.f, 10.8], [R.wheel.r, 0.370], [R.vmax.t1, 3.76], [R.vmax.berm, 4.47], [R.vmax.wide, 5.42], [R.vmax.wet, 2.66],
  [R.t1.lean, 20.9], [R.leanMax, 31.0], [R.sb.deg, 5.14], [R.sb.design, 1.45], [R.berm.design, 4.83], [R.berm.fast.friction, 259], [R.berm.fast.needed, 0.216], [-R.berm.slow.friction, 294], [R.berm.vmax, 8.64],
  [R.crest.N, 606], [R.crest.N / (m * g), 0.728], [R.crest.leave, 7.67], [R.dip.N, 1173], [R.dip.N / (m * g), 1.41], [R.abrupt.leave, 4.43], [R.abrupt.N, 153], [R.g.Earth, 9.82], [R.g.Mars, 3.73], [R.g.Moon, 1.62], [R.mars.ratio, 0.617], [R.mars.vmax, 2.32], [R.mars.crest, 4.73], [R.mars.weight, 317]];
// Known: the spec prints 294 N for the slow-berm friction, from rounded intermediates (85 × 3.45); exact is 293.5 N, inside the ±1% answer window. Reported as a deviation.
const A5_KNOWN = new Set([294]);
const a5ok = ([a, b]) => sig3(a) === sig3(b) || Math.round(a) === b || (A5_KNOWN.has(b) && Math.abs(a - b) / b < 0.01);
ok('Every A5 review number rounds to the spec’s printed value (1017 N and 1173 N to the newton; 294 N within the answer window)', A5.every(a5ok) && Math.round(R.berm.Ndesign) === 1017, A5.filter(x => !a5ok(x)));
ok('Model facts: 8 ft = 2.44 m; 22 ft diameter = 3.35 m radius; at the grip limit tan(lean) = μ; at the design speed no friction; a crest’s N is 0 at √(gr); g agrees with NASA within 0.3%; the berm’s limit is about twice the flat one',
  near(8 * M.FT, 2.4384, 1e-4) && near(11 * M.FT, 3.3528, 1e-4) && near(Math.tan(C.leanAngle(R.vmax.t1, 2.4) * RAD), mu, 1e-12) && near(C.bankForces(m, R.berm.design, 3.4, 35).friction, 0, 1e-9)
  && near(C.crestNormal(m, R.crest.leave, 6), 0, 1e-9) && Object.keys(BODY).every(b => Math.abs(R.g[b] - BODY[b].gNASA) / BODY[b].gNASA < 0.003) && R.berm.vmax / R.vmax.berm > 1.9);
ok('Directions: 6.0 m/s on the berm needs friction down the slope, 3.0 m/s up; the switchberm at 3.0 m/s is above its design speed', R.berm.fast.friction > 0 && R.berm.slow.friction < 0 && C.bankForces(m, 3, 2.4, th3).friction > 0 && Q.frictionWay(3.4, 35, 6) === 'down' && Q.frictionWay(3.4, 35, 3) === 'up');
ok('Shown values are the spec’s: 5.03 s, 3.75, 1.72, 3.76, 5.42, 259 N, 1199 N, 606 N, 1173 N, 833 N, tan θ 0.09', ['T', 'a', 'wheelF', 'vmax', 'vmaxWide', 'fastF', 'fastN', 'crestN', 'dipN', 'W', 'sbTan'].map(k => M.SHOWN[k]).join() === '5.03,3.75,1.72,3.76,5.42,259,1199,606,1173,833,0.09');

// ---- 2. Every number key and trap against A10.1's ----
const I = {};
const it = (id, key, traps = {}) => { I[id] = { key, traps: Object.entries(traps).map(([v, c]) => [+v, c]) }; };
it('uc-acc', accC(3.0, 2.4), { 1.25: 'no-square', 7.2: 'multiplied' });
it('uc-period', period(3.0, 2.4), { 2.513: 'half-circle', 0.8: 'radius-for-circumference', 0.1989: 'frequency-for-period' });
it('uc-freq', 1 / period(3.0, 2.4), { 5.027: 'period-for-frequency', 1.25: 'omega-for-frequency' });
it('uc-omega', omega(3.0, 2.4), { 7.2: 'multiplied', 0.8: 'inverted-rate', 3.75: 'acc-for-omega' });
it('uc-half', period(3.0, 2.4) / 2, { 5.027: 'full-circle', 1.25: 'omega-for-time' });
it('uc-wide', accC(3.0, 5.0), { 3.75: 'same-acc', 0.6: 'no-square' });
it('uc-x2v', 4, { 2: 'linear-not-square', 0.5: 'inverted-rate' });
it('uc-g', accC(3.0, 2.4) / g, { 36.75: 'multiplied', 2.613: 'inverted-rate' });
it('uc-wheel-f', 4.0 / C29, { 9.304: 'multiplied', 0.5815: 'period-for-frequency', 10.8: 'rad-for-rev' });
it('uc-wheel-w', 2 * Math.PI * 4.0 / C29, { 1.72: 'rev-for-rad', 5.403: 'pi-not-2pi' });
it('uc-wheel-r', C29 / (2 * Math.PI), { 0.7404: 'diameter-for-radius', 1.163: 'half-circumference' });
it('kc-uc-1', accC(5.0, 10), { 0.5: 'no-square', 50: 'multiplied' });
it('kc-uc-2', 1 / 2.0, { 2: 'frequency-for-period' });
it('kc-uc-3', omega(6.0, 3.0), { 18: 'multiplied', 0.5: 'inverted-rate' });
it('ft-force', m * accC(3.0, 2.4), { 3.75: 'acc-for-force', 106.25: 'no-square', 833: 'weight-for-force' });
it('ft-fmax', mu * m * g, { 51: 'forgot-g', 833: 'weight-for-friction', 1388: 'divided-by-mu' });
it('ft-vmax', flatMax(mu, 2.4), { 14.11: 'no-root', 1.2: 'forgot-g', 4.85: 'forgot-mu' });
it('ft-vmax-wide', flatMax(mu, 5.0), { 29.4: 'no-root', 3.757: 'same-limit' });
it('ft-ratio', flatMax(mu, 5.0) / flatMax(mu, 2.4), { 2.083: 'linear-not-root', 0.6928: 'inverted-rate' });
it('ft-lean', lean(3.0, 2.4), { 69.06: 'angle-from-other-axis', 0.3827: 'no-inverse', [deg(Math.atan(3.0 / (2.4 * g)))]: 'no-square' });
it('ft-lean-max', deg(Math.atan(mu)), { 59.04: 'angle-from-other-axis', 0.6: 'no-inverse' });
it('ft-wet', flatMax(0.3, 2.4), { 1.878: 'linear-not-root', 3.757: 'same-limit' });
it('kc-ft-1', flatMax(0.5, 4.0), { 19.6: 'no-root', 6.261: 'forgot-mu' });
it('kc-ft-2', 70 * accC(4.0, 5.0), { 56: 'no-square', 3.2: 'acc-for-force' });
it('kc-ft-3', lean(4.0, 5.0), { 71.92: 'angle-from-other-axis', 0.3265: 'no-inverse' });
it('bk-angle', th3, { 9: 'percent-for-degrees', 84.86: 'angle-from-other-axis', 0.08976: 'radians-for-degrees' });
it('bk-design-sb', Math.sqrt(g * 2.4 * 0.09), { 2.117: 'no-root', 3.757: 'flat-limit-for-design' });
it('bk-design', design(3.4, 35), { 23.33: 'no-root', 4.471: 'flat-limit-for-design', [Math.sqrt(g * 3.4 * Math.sin(35 * RAD))]: 'sine-for-tangent' });
it('bk-match', matched(4.0, 3.4), { 64.35: 'angle-from-other-axis', 0.4802: 'no-inverse' });
it('bk-normal', m * g / Math.cos(35 * RAD), { 833: 'weight-for-normal', 682.4: 'cos-for-sec' });
it('bk-fast-f', fast.f, { 900: 'centripetal-for-friction', 1199: 'normal-for-friction' });
it('bk-fast-mu', fast.f / fast.N, { 0.6: 'available-for-needed', 0.3115: 'weight-for-normal' });
it('bk-slow-f', -slow.f, { 225: 'centripetal-for-friction', [m * g * Math.sin(35 * RAD)]: 'gravity-part-for-friction' });
it('bk-vmax', bankMax(mu, 3.4, 35), { 4.471: 'flat-limit-for-design', 4.83: 'design-for-max' });
it('kc-bk-1', design(6.0, 25), { [g * 6.0 * Math.tan(25 * RAD)]: 'no-root', [Math.sqrt(g * 6.0 * Math.sin(25 * RAD))]: 'sine-for-tangent' });
it('kc-bk-2', matched(5.0, 5.0), { 62.97: 'angle-from-other-axis', 0.5102: 'no-inverse' });
it('kc-bk-3', bankOfGrade(12), { 12: 'percent-for-degrees', 83.16: 'angle-from-other-axis' });
it('cr-weight', m * g, { 85: 'mass-for-weight', 8.673: 'divided' });
it('cr-crest', crestN(m, 4.0, 6.0), { 833: 'no-curve', 1060: 'crest-adds', 226.7: 'centripetal-for-normal' });
it('cr-crest-x', crestN(m, 4.0, 6.0) / (m * g), { 1.272: 'crest-adds', 0.2721: 'centripetal-for-normal' });
it('cr-dip', dipN(m, 4.0, 4.0), { 833: 'no-curve', 493: 'dip-subtracts', 340: 'centripetal-for-normal' });
it('cr-dip-x', dipN(m, 4.0, 4.0) / (m * g), { 0.5918: 'dip-subtracts', 0.4082: 'centripetal-for-normal' });
it('cr-leave', leave(6.0), { 58.8: 'no-root', 1.278: 'inverted-rate', [Math.sqrt(g * 6.0 / 2)]: 'half-gr' });
it('cr-abrupt', leave(2.0), { 19.6: 'no-root', 7.668: 'same-limit' });
it('cr-abrupt-n', crestN(m, 4.0, 2.0), { 1513: 'crest-adds', 680: 'centripetal-for-normal' });
it('cr-dip-2', Math.sqrt(g * 4.0), { 39.2: 'no-root', 8.854: 'double-r' });
it('kc-cr-1', crestN(70, 5.0, 10), { 861: 'crest-adds', 686: 'no-curve' });
it('kc-cr-2', dipN(70, 5.0, 5.0), { 336: 'dip-subtracts', 686: 'no-curve' });
it('kc-cr-3', leave(9.0), { 88.2: 'no-root', 1.044: 'inverted-rate' });
const notSq = b => Gc * BODY[b].M / BODY[b].R, kmR = b => Gc * BODY[b].M / (BODY[b].R / 1000) ** 2;
it('gv-earth', gOf('Earth'), { [notSq('Earth')]: 'not-squared', [kmR('Earth')]: 'km-not-m' });
it('gv-mars', gOf('Mars'), { [notSq('Mars')]: 'not-squared', [kmR('Mars')]: 'km-not-m', 9.82: 'same-g' });
it('gv-moon', 70 * 1.62, { 70: 'mass-for-weight', 686: 'same-g' });
it('gv-force', Gc * BODY.Earth.M * m / BODY.Earth.R ** 2, { [gOf('Earth')]: 'forgot-mass', [notSq('Earth') * m]: 'not-squared' });
it('gv-weight-mars', m * 3.73, { 85: 'mass-for-weight', 833: 'same-g' });
it('gv-inv-2', 1 / 4, { 0.5: 'inverse-not-square', 4: 'inverse-square-flipped' });
it('gv-inv-3', 1 / 9, { 0.3333: 'inverse-not-square', 9: 'inverse-square-flipped' });
it('gv-mars-vmax', flatMax(mu, 2.4, 3.73), { 3.757: 'same-g', 1.43: 'linear-not-root' });
it('gv-mars-ratio', Math.sqrt(3.73 / 9.8), { 0.3806: 'linear-not-root', 2.627: 'inverted-rate' });
it('gv-mars-crest', leave(6.0, 3.73), { 22.38: 'no-root', 7.668: 'same-g' });
it('kc-gv-1', 95 * 3.73, { 931: 'same-g', 95: 'mass-for-weight' });
it('kc-gv-2', 1 / 16, { 0.25: 'inverse-not-square' });
const labNumbers = Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id]) => id);
ok(`A10.1 has a key for every lesson number item (${Object.keys(I).length})`, labNumbers.slice().sort().join() === Object.keys(I).sort().join(), { notInSpec: labNumbers.filter(i => !I[i]), notInLab: Object.keys(I).filter(i => !QQ[i]) });
const keyBad = [];
for (const [id, k] of Object.entries(I)) {
  const q = QQ[id]; if (!q) continue;
  // Keys come from the value a prompt shows (A7), so a lab key may differ from A10.1's exact one inside its window.
  if (!inWin(q.answer, k.key)) keyBad.push([id, 'answer', q.answer, k.key]);
  for (const [v, c] of k.traps) if (!(q.traps || []).some(t => t.code === c && (rel(t.value, v, 0.006) || near(t.value, v, 0.0011)))) keyBad.push([id, 'trap', c, v, (q.traps || []).map(t => [t.code, +t.value.toPrecision(4)])]);
  if ((q.traps || []).length !== k.traps.length) keyBad.push([id, 'trap count', (q.traps || []).length, k.traps.length]);
}
ok('B7.1: every lesson number item’s key and traps are A10.1’s (keys within the window, every trap with its code)', keyBad.length === 0, keyBad.slice(0, 6));

// ---- 3. Every question: lessons, practice sheets, final rounds ----
const bad = [];
const unitAlt = { 'm/s': ['km/h', 3.6], m: ['cm', 100], s: ['ms', 1000], n: ['kN', 0.001], hz: ['rpm', 60], 'rev/s': ['rpm', 60] };
function checkQuantityField(where, f) {
  const key = QK.unitOf(f.unit), spec = { answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer) || f.answer <= 0) return bad.push([where, 'answer', f.answer]);
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (f.show && !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)) + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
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
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code, typed(t.value)]);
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
    if (q.options.length !== 4) bad.push([where, 'four options']);
    for (const o of q.options) if (!o.correct && !(codes.has(o.code) || o.code === 'wrong')) bad.push([where, 'unnamed code', o.code]);
    for (const o of q.options) if (!o.correct && !o.feedback) bad.push([where, 'wrong option without feedback', o.text]);
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) bad.push([where, 'duplicate options']);
  } else bad.push([where, 'unknown type', q.type]);
  if (!Array.isArray(q.hints) || q.hints.length !== 3) bad.push([where, 'three hints']);
  if (!q.solution) bad.push([where, 'no solution']);
  if (/NaN|undefined|Infinity/.test(q.prompt + q.solution + (q.hints || []).join())) bad.push([where, 'NaN/undefined in text']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok(`B7.2: every lesson item is well formed and checks right (${Object.keys(QQ).length} items)`, bad.length === 0, bad.slice(0, 8));
ok('Lesson ids are lowercase and unique, and each lesson has a knowledge check', Object.keys(QQ).every(i => /^[a-z0-9-]+$/.test(i)) && ['kc-uc-', 'kc-ft-', 'kc-bk-', 'kc-cr-', 'kc-gv-'].every(p => Object.keys(QQ).some(i => i.startsWith(p))));
const A7 = Object.fromEntries([...specText.matchAll(/^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (Foundation|Application|Challenge) \| (quantity|number|choice|written) \|/gm)].map(x => [x[1], { skill: x[2], level: x[3], type: x[4] }]));
const LV = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const A7bad = Object.entries(QQ).filter(([id, q]) => !A7[id] || LV[A7[id].level] !== q.level || q.ideas.join() !== A7[id].skill || A7[id].type !== q.type);
ok(`Every lesson item’s skill, level and type are its A7 row’s, and every A7 row is in the lab (${Object.keys(A7).length} rows read)`, A7bad.length === 0 && Object.keys(A7).every(id => QQ[id] || Q.WRITTEN[id]) && Object.entries(A7).filter(([, r]) => r.type === 'written').every(([id, r]) => Q.WRITTEN[id] && Q.WRITTEN[id].skills.join() === r.skill),
  { bad: A7bad.map(([id, q]) => [id, q.level, q.type, q.ideas, A7[id]]), missing: Object.keys(A7).filter(id => !QQ[id] && !Q.WRITTEN[id]) });
ok('Each lesson’s graded items are its A7 table’s, and difficulty rises (Foundation and Application in every lesson)', Q.MISSIONS.every((mi, i) => mi.graded.every(id => id.startsWith(['uc-', 'ft-', 'bk-', 'cr-', 'gv-'][i]) || id.startsWith('kc-' + ['uc', 'ft', 'bk', 'cr', 'gv'][i])))
  && Q.MISSIONS.every(mi => ['beginner', 'intermediate'].every(l => mi.graded.some(id => QQ[id].level === l))));
const right = id => QQ[id].options.find(o => o.correct).text.toLowerCase();
const RIGHT = { 'uc-dir': 'toward the center', 'uc-biggest': '6.0 m/s on a 5.0 m', 'kc-uc-4': 'halves', 'ft-source': 'friction from the ground', 'ft-ok': 'yes', 'ft-mass': 'the same', 'ft-design': 'a tighter radius lowers', 'kc-ft-4': 'friction from the ground',
  'bk-sb-dir': 'down the slope', 'bk-why': 'tilts the ground', 'bk-slow-dir': 'up the slope', 'kc-bk-4': 'down the slope', 'cr-why': 'part of gravity', 'kc-cr-4': 'bottom of a compression', 'gv-same-mass': 'the same 85 kg', 'kc-gv-3': 'mass and radius' };
ok('Choices: each right option is A7’s answer (16 choice items)', Object.keys(RIGHT).length === Object.values(QQ).filter(q => q.type === 'choice').length && Object.entries(RIGHT).every(([id, t]) => right(id).includes(t.toLowerCase())), Object.entries(RIGHT).filter(([id, t]) => !QQ[id] || !right(id).includes(t.toLowerCase())));
ok('Choices: the physics behind them holds (biggest v²/r, 319 N < 500 N, the dip’s N biggest, 7.0 m/s above the 4.76 design speed)', [[6, 5], [3, 2.4], [4, 5], [5, 8]].map(([v, r]) => accC(v, r)).every((a, i, A) => i === 0 || A[0] > a + win(A[0])) && m * accC(3, 2.4) < mu * m * g && dipN(m, 4, 4) > m * g && 7 > design(4, 30) && bank(70, 7, 4, 30).f > 0);
ok('Choices are shuffled: the right answer isn’t always first', Object.values(QQ).filter(q => q.type === 'choice').some(q => !q.options[0].correct));
ok('Ratios are plain numbers with no unit (uc-x2v, uc-g, ft-ratio, bk-fast-mu, cr-crest-x, cr-dip-x, gv-inv-2, gv-inv-3, gv-mars-ratio, kc-gv-2)', ['uc-x2v', 'uc-g', 'ft-ratio', 'bk-fast-mu', 'cr-crest-x', 'cr-dip-x', 'gv-inv-2', 'gv-inv-3', 'gv-mars-ratio', 'kc-gv-2'].every(i => QQ[i].type === 'number' && !QQ[i].unit));

// Practice sheets: every sheet, every n, against A10.1's spaces.
bad.length = 0;
const answers = {};
for (const [mid, Pr] of Object.entries(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); for (const id of Pr.ids) { checkQuestion(`${mid}:${id}:${n}`, X[id]); (answers[id] = answers[id] || []).push(X[id] && X[id].answer); } }
ok('B7.2: every practice sheet is well formed, accepts its answers and catches its traps', bad.length === 0, bad.slice(0, 8));
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1e6) / 1e6); return r; };
const SHEETS = {
  'p-uc-acc': range(2.0, 6.0, 0.5).flatMap(v => range(2.0, 8.0, 0.5).map(r => accC(v, r))),
  'p-ft-vmax': range(0.3, 0.8, 0.05).flatMap(u => range(2.0, 8.0, 0.5).map(r => flatMax(u, r))),
  'p-bk-design': range(3.0, 6.0, 0.5).flatMap(r => range(15, 45, 5).map(th => design(r, th))),
  'p-cr-crest': range(70, 95, 5).flatMap(mm => range(4, 10, 1).flatMap(r => range(2.0, 5.0, 0.5).filter(v => v * v < 0.8 * g * r).map(v => crestN(mm, v, r)))),
  'p-gv-inv': ['Earth', 'Mars', 'Moon'].flatMap(b => [1.5, 2, 2.5, 3, 4, 5].map(k => gFact[b] / (k * k)))
};
const uniq = a => [...new Set(a.map(v => +v.toFixed(9)))].sort((x, y) => x - y);
const sameSet = (a0, b0) => { const a = uniq(a0), b = uniq(b0); return a.length === b.length && a.every((v, i) => near(v, b[i], 1e-6)); };
const COUNTS = { 'p-uc-acc': 117, 'p-ft-vmax': 143, 'p-bk-design': 49, 'p-cr-crest': 294, 'p-gv-inv': 18 };
ok('Practice spaces are A7’s: 117, 143, 49, 294 and 18 sheets, each sheet visited once, and every key recomputed here', Object.entries(SHEETS).every(([k, list]) => list.length === COUNTS[k] && answers[k].length === COUNTS[k] && sameSet(answers[k], list)),
  Object.fromEntries(Object.entries(answers).map(([k, v]) => [k, [v.length, uniq(v).length, uniq(SHEETS[k]).length]])));
ok('Practice kinds are the five sheet ids, each tracked under its A7 skill', Object.values(Q.PRACTICE).flatMap(p => p.ids).join() === 'p-uc-acc,p-ft-vmax,p-bk-design,p-cr-crest,p-gv-inv');

// The final: four rounds, 15 items, against A10.1's formulas.
const FIN = {
  'f-uc-acc': ([v, r]) => accC(v, r), 'f-uc-omega': ([v, r]) => v / r, 'f-uc-wheel': ([v]) => v / C29, 'f-ft-force': ([mm, v, r]) => mm * v * v / r, 'f-ft-vmax': ([u, r]) => flatMax(u, r), 'f-ft-lean': ([v, r]) => lean(v, r),
  'f-bk-angle': ([pc]) => bankOfGrade(pc), 'f-bk-design': ([r, th]) => design(r, th), 'f-bk-off': ([r, th, v]) => (bank(80, v, r, th).f > 0 ? 'down' : 'up'), 'f-cr-crest': ([mm, v, r]) => crestN(mm, v, r), 'f-cr-dip': ([mm, v, r]) => dipN(mm, v, r),
  'f-cr-leave': ([r]) => leave(r), 'f-gv-force': ([b, mm]) => Gc * BODY[b].M * mm / BODY[b].R ** 2, 'f-gv-surface': ([u, r, b]) => flatMax(u, r, gFact[b]), 'f-gv-inv': ([k]) => 1 / (k * k)
};
const PRINTED = { // A7's rounds table, to three figures
  'f-uc-acc': [3.20, 8.33, 4.50, 4.00], 'f-uc-omega': [0.800, 1.67, 1.50, 0.667], 'f-uc-wheel': [1.93, 2.15, 1.29, 2.58], 'f-ft-force': [256, 270, 313, 340], 'f-ft-vmax': [4.95, 4.54, 4.85, 4.85], 'f-ft-lean': [22.4, 32.5, 17.0, 24.7],
  'f-bk-angle': [5.71, 4.57, 7.97, 3.43], 'f-bk-design': [5.05, 4.97, 5.32, 5.37], 'f-bk-off': ['down', 'up', 'down', 'up'], 'f-cr-crest': [624, 657, 600, 546], 'f-cr-dip': [1108, 1085, 1048, 966], 'f-cr-leave': [8.28, 7.00, 9.90, 5.86],
  'f-gv-force': [786, 336, 122, 933], 'f-gv-surface': [2.59, 1.80, 2.80, 1.80], 'f-gv-inv': [0.0400, 0.444, 0.160, 0.640]
};
bad.length = 0;
const finBad = [];
for (let r = 1; r <= 4; r++) {
  const X = Q.finalQuestions(r), rd = Q.roundOf(r), Kf = Q.finalKeys(rd);
  for (const id of Q.FINAL_IDS) {
    checkQuestion(`round ${r}:${id}`, X[id]);
    const want = FIN[id](rd[id]), printed = PRINTED[id][r - 1];
    if (id === 'f-bk-off') { if (Kf[id][0] !== want || want !== printed || !X[id].options.find(o => o.correct).text.startsWith(want + ' the slope')) finBad.push([r, id, Kf[id][0], want]); continue; }
    if (!near(X[id].answer, want, 1e-9 * Math.max(1, want))) finBad.push([r, id, 'key', X[id].answer, want]);
    if (!(inWin(printed, want) || Math.round(want) === printed)) finBad.push([r, id, 'printed', printed, want]);
  }
}
ok('B7.9: every final round is well formed, accepts its answers and catches its traps', bad.length === 0, bad.slice(0, 8));
ok('B7.9: every final key is A10.1’s formula on A7’s round numbers, and A7’s printed rounds sit inside each window', finBad.length === 0, finBad.slice(0, 8));
ok('B7.9: 15 items, 3 per lesson, 15 distinct skills (all but speed-and-radius), pass at 12 on the first try, four rounds', Q.FINAL_IDS.length === 15 && [1, 2, 3, 4, 5].every(L => Q.FINAL_IDS.filter(i => Q.FINAL_LESSON[i] === L).length === 3) && new Set(Object.values(Q.FINAL_SKILLS).flat()).size === 15 && !Object.values(Q.FINAL_SKILLS).flat().includes('speed-and-radius') && Q.PASS_MARK === 12 && Q.FINAL_SETS.length === 4);
const sameKindBad = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const q = X[id]; if (q.type === 'choice') continue; const kind = q.unit ? QK.unitOf(q.unit).kind : 'number', L = Q.FINAL_LESSON[id];
  for (const [lid, lq] of Object.entries(QQ)) { if (lq.type === 'choice' || Q.MISSIONS[L - 1].graded.indexOf(lid) < 0) continue; const lk = lq.unit ? QK.unitOf(lq.unit).kind : 'number'; if (lk === kind && (inWin(q.answer, lq.answer) || inWin(lq.answer, q.answer))) sameKindBad.push([r, id, lid]); } } }
ok('No final answer sits in the window of a same-kind answer from its own lesson (A9)', sameKindBad.length === 0, sameKindBad);

// ---- 4. B7.3 units ----
const wf = QQ['uc-wheel-f'], ww = QQ['uc-wheel-w'], ck = (q, t) => QK.checkQuantity({ answer: q.answer, unit: q.unit, tolerance: q.tolerance, traps: q.traps }, t);
ok('B7.3: 1.72 Hz, 1.72 rev/s and 103 rpm are accepted for uc-wheel-f; 1.72 rad/s is wrong-unit', ck(wf, '1.72 Hz').correct && ck(wf, '1.72 rev/s').correct && ck(wf, '103 rpm').correct && ck(wf, '1.72 rad/s').code === 'wrong-unit');
ok('B7.3: 10.8 rad/s is accepted for uc-wheel-w; 10.8 Hz is wrong-unit; 0.500 s for kc-uc-2', ck(ww, '10.8 rad/s').correct && ck(ww, '10.8 Hz').code === 'wrong-unit' && ck(QQ['kc-uc-2'], '0.500 s').correct);
ok('B7.3: a bare number is explained, not counted ("Add the unit")', ck(QQ['uc-acc'], '3.75').code === 'no-unit');

// ---- 5. Skills and mapping (B7.5) ----
const kinds = Q.questionKinds(), act = ACTIVITIES.find(a => a.id === 'speed-by-design');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('All 16 unit skills are tracked by questionKinds()', SKILLS.length === 16 && SKILLS.every(s => Object.values(kinds).flat().map(Q.skillOf).includes(s)));
ok('activities.mjs maps every kind (lessons, written, practice, final) to its full skill ids', act && Object.keys(kinds).every(k => act.tracking.questions[k] && act.tracking.questions[k].join() === [...new Set(kinds[k].map(Q.skillOf))].join()) && Object.keys(act.tracking.questions).length === Object.keys(kinds).length
  && [...Object.keys(QQ), ...Object.keys(Q.WRITTEN), 'p-uc-acc', 'p-ft-vmax', 'p-bk-design', 'p-cr-crest', 'p-gv-inv', ...Q.FINAL_IDS].every(k => act.tracking.questions[k]));
ok('The activity: lab, live, public, MTB, home phys1.uniform-circular-motion, five stages to the five routes, before the Banked Turns Lab (berm-lab)', act.type === 'lab' && act.status === 'live' && act.access === 'public' && !act.sport && act.home === 'phys1.uniform-circular-motion' && act.tracking.gameId === 'speed-by-design'
  && Object.entries({ 'phys1.uniform-circular-motion': 'circle', 'phys1.flat-turns': 'grip', 'phys1.banked-turns': 'berm', 'phys1.vertical-circles': 'crest', 'phys1.gravitation': 'mars' }).every(([t, r]) => act.stages[t] && act.stages[t].route === r)
  && ACTIVITIES.findIndex(a => a.id === 'speed-by-design') < ACTIVITIES.findIndex(a => a.id === 'berm-lab') && ACTIVITIES.find(a => a.id === 'berm-lab').status === 'live');
ok('Mission ids are the routes, with the spec’s badges', Q.MISSIONS.map(mi => mi.id + ':' + mi.badge).join() === 'circle:Uniform Circular Motion,grip:Flat Turns and Friction,berm:Banked Turns and Berms,crest:Crests and Compressions,mars:Universal Gravitation');
ok('Every A8 code is in exactly one slip group, and every code used is named', Object.keys(Q.MISCONCEPTIONS).every(c => Object.values(Q.SLIP_GROUPS).filter(gp => gp.codes.includes(c)).length === 1));

// ---- 6. Topic pages (B7.6) and rewards (B7.9) ----
const topics = [['uniform-circular-motion', 'circle'], ['flat-turns', 'grip'], ['banked-turns', 'berm'], ['vertical-circles', 'crest'], ['gravitation', 'mars']];
ok('B7.6: each MTB Unit 6 topic page opens its lesson, speed-by-design first; berm-lab still listed', topics.every(([t, r]) => { const h = rootRead('classes/physics/' + t + '/index.html'), mi = h.indexOf('<main'); return h.includes('speed-by-design/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', mi) === h.indexOf('learning-lab/speed-by-design/', mi); })
  && rootRead('classes/physics/banked-turns/index.html').includes('learning-lab/berm-lab/'));
ok('B7.6: the Physics course page’s Unit 6 card is speed-by-design', (h => { const i = h.indexOf('Circular Motion and Gravitation'); return i > 0 && h.indexOf('speed-by-design', i) > 0 && h.indexOf('speed-by-design', i) < (h.indexOf('Rotation, Torque', i) > 0 ? h.indexOf('Rotation, Torque', i) : Infinity); })(rootRead('classes/physics/index.html')));
const rw = rootRead('supabase/rewards.sql');
ok('B7.9: rewards.sql has the activity and the speed-by-design.final row with the 15 final ids', /\('speed-by-design',\s+'Circular Motion and Gravitation',\s+'lab',\s+'phys1'/.test(rw) && rw.includes("('speed-by-design.final', 'speed-by-design', 'Circular Motion and Gravitation: Unit 6 Final', array[" + Q.FINAL_IDS.map(i => "'speed-by-design:" + i + "'").join(',') + '])'));

// ---- 7. No bench numbers (B7.7), disclaimers (B7.8), report (B7.10), kit (B7.11) ----
const labsSrc = read('components/labs.js');
ok('B7.7: the benches print no result: no quantity text, no Q() or readout of a computed value, the bank slider in whole degrees', !/quantityText|\bQ\(|readout\(/.test(labsSrc) && /step: 1, value: st\.deg/.test(labsSrc) && /Math\.round\(bankAngleOfGrade/.test(labsSrc));
ok('B7.7: the bench text names no answer: no lesson key appears in a bench’s own words', (() => { const words = labsSrc.match(/'[^'\n]*'|`[^`\n]*`/g).join(' '); return ['3.75', '3.76', '5.42', '4.83', '1.45', '8.64', '7.67', '4.43', '606', '1173', '9.82', '3.73', '1.62', '0.617', '5.14', '20.9', '31.0'].every(n => !words.includes(n)); })());
const all = ['speed-by-design.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(read).join('\n').replace(/[‘’]/g, "'");
const B6 = [...specText.slice(specText.indexOf('## B6.'), specText.indexOf('**Where:**')).matchAll(/^\d\. "(.*)"$/gm)].map(x => x[1].replace(/[‘’]/g, "'"));
ok('B7.8: the five B6 disclaimers, read from the spec, are in the lab word for word', B6.length === 5 && B6.every(t => all.includes(t)), B6.filter(t => !all.includes(t)));
ok('The workbench examples use the worked examples’ numbers, never a final round’s answer', (() => { const ex = Object.values(WORKBENCH).map(c => c.simple.example).join(' '); return !/0\.04 of the pull|\b3\.20\b|\b8\.33\b/.test(ex) && /1\.56 m\/s²/.test(ex) && /3\.83 m\/s/.test(ex) && /4\.76 m\/s/.test(ex) && /8\.85 m\/s/.test(ex); })());
const sheetSrc = read('components/sheet.js');
ok('B7.10: the Unit 6 Report is built from saved answers with no recalculation (no model functions called), prints on one Letter page', !/centripetalAcc|flatGripLimit|designSpeed|crestNormal|dipNormal|goLightSpeed|surfaceGravity|REVIEW/.test(sheetSrc) && /@page \{ size: letter/.test(read('styles/speed-by-design.css')) && /P\.question\(id\)/.test(sheetSrc));
ok('B7.10: the Unit 6 Report carries every A9 row (uc-acc, uc-wide, ft-vmax, ft-vmax-wide, gv-mars-vmax, bk-angle, bk-design-sb, bk-design, bk-vmax, cr-crest(-x), cr-dip(-x), cr-leave, cr-abrupt, gv-earth, gv-mars) and the written answers', ['uc-acc', 'uc-wide', 'ft-vmax', 'ft-vmax-wide', 'gv-mars-vmax', 'bk-angle', 'bk-design-sb', 'bk-design', 'bk-vmax', 'cr-crest', 'cr-crest-x', 'cr-dip', 'cr-dip-x', 'cr-leave', 'cr-abrupt', 'gv-earth', 'gv-mars'].every(id => sheetSrc.includes(`A('${id}')`)) && /Object\.keys\(WRITTEN\)/.test(sheetSrc) && Object.keys(Q.WRITTEN).length === 5);
const circSrc = rootRead('learning-lab/lesson-kit/circular.js');
ok('B7.11: circular.js names no lab and is pure; the lab’s model imports it', !/speed-by-design|speed by design|wren hollow|corvid|teo varga|line review|document\.|window\./i.test(circSrc) && read('logic/model.js').includes("from '../../lesson-kit/circular.js'"));
ok('Only main.js talks to the site', !/MathleteProgress|MathleteAuth|supabase/.test(all) && /MathleteProgress/.test(read('main.js')));
ok('The CSS is scoped under .sbd', read('styles/speed-by-design.css').split('\n').filter(l => /^\s*[.#a-z][^{]*\{/.test(l) && !/^\s*@/.test(l)).every(l => /^\s*\.sbd\b/.test(l) || /^\s*(html|body|from|to)\b/.test(l)));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

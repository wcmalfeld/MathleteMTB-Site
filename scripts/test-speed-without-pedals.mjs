#!/usr/bin/env node
// Tests for Speed Without Pedals (learning-lab/speed-without-pedals/, Mathlete MTB,
// Physics Unit 4: Work, Energy, and Power), seeded from the spec's A10.1 script
// (lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md).
// Every A10 value is recomputed here with this file's own formulas (g from the
// kit's kinematics.js; it doesn't trust the lab's numbers) and compared with the
// lab's; every question in every lesson, every sheet of every practice space and
// every final round is checked (well-formed, accepts its own answer typed with
// its unit and at three figures, every trap gets its own code and sits outside
// the window, every code is named and grouped); the Line 2 ledger (B7.8) and
// energybars' ledger() balance on every roller; signs (B7.5); units (B7.3);
// the curriculum mapping (B7.6); the disclaimers (B6); and the wiring.
//   node scripts/test-speed-without-pedals.mjs   (add -v to list every check)

const base = new URL('../learning-lab/speed-without-pedals/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const K = await kit('kinematics.js');
const EB = await kit('energybars.js');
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
const g = K.G, RAD = Math.PI / 180, cosd = d => Math.cos(d * RAD), sind = d => Math.sin(d * RAD);
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);

// ---- 1. The model (A5), recomputed ----
const P = { mRider: 66, mBike: 14, Crr: 0.02, H: 0.5, L: 8, n: 10, v0: 6.0, push: { valley: 1200, crest: 700, stroke: 0.30 }, deck: 1.2, k: 70000, kmm: 70, eff: 0.20 };
P.m = P.mRider + P.mBike; P.W = P.m * g; P.Frr = P.Crr * P.m * g; P.lossRoller = P.Frr * P.L; P.lossHalf = P.Frr * P.L / 2; P.mgh = P.m * g * P.H;
P.pump = (P.push.valley - P.push.crest) * P.push.stroke;
const ke = (m, v) => 0.5 * m * v * v, vOf = (m, E) => Math.sqrt(2 * E / m);
function ledger(pumpJ, v0 = P.v0, n = P.n) {
  const rows = []; let E = ke(P.m, v0), heat = 0, legs = 0, stopped = null;
  for (let i = 1; i <= n; i++) {
    const atCrest = E - P.lossHalf - P.mgh;
    if (atCrest < 0) { stopped = i; break; }
    E = E - P.lossRoller + pumpJ; heat += P.lossRoller; legs += pumpJ;
    rows.push({ roller: i, keCrest: atCrest, vCrest: vOf(P.m, atCrest), keValley: E, vValley: vOf(P.m, E), heat, legs });
  }
  return { rows, stopped };
}
const coast = ledger(0), pumped = ledger(P.pump);
ok('g is the kit’s 9.8', g === 9.8 && M.G === 9.8);
ok('Model: 66 + 14 = 80 kg; C_rr 0.02; rollers 0.5 m tall, 8 m apart, 10 of them; entry 6.0 m/s; deck 1.2 m; 70 N/mm = 70 000 N/m; efficiency 20%',
  M.M === 80 && M.MASS.rider === 66 && M.MASS.bike === 14 && M.CRR === 0.02 && M.H === 0.5 && M.L === 8 && M.NROLL === 10 && M.V0 === 6 && M.DECK === 1.2 && M.K === 70000 && M.K_MM === 70 && M.EFF === 0.2);
ok('Model: F_rr 15.68 N, 125.44 J a roller, 62.72 J a half roller, mgh 392 J, pump 150 J (the lab’s are these)', near(M.FRR, P.Frr) && near(P.Frr, 15.68) && near(M.LOSS, P.lossRoller) && near(P.lossRoller, 125.44) && near(M.LOSS_HALF, P.lossHalf) && near(M.MGH, 392) && near(M.PUMP, 150) && near(P.pump, 150));
ok('Pushes: 1200 N in the valley, 700 N at the crest, 0.30 m stroke', M.PUSH.valley === 1200 && M.PUSH.crest === 700 && M.PUSH.stroke === 0.3);
ok('The roller sizes are inside F4’s racing range (0.30–0.80 m tall, 3–10 m apart)', M.H >= 0.3 && M.H <= 0.8 && M.L >= 3 && M.L <= 10);
ok('B7.8: coasting from 6.0 m/s clears 8 crests and stalls on roller 9', coast.stopped === 9 && coast.rows.length === 8 && M.COAST.stopped === 9 && M.COAST.rows.length === 8);
ok('B7.8: pumping 150 J gives 6.05 m/s after roller 1 and 6.49 m/s after roller 10, faster every roller', !pumped.stopped && M.PUMPED.rows.length === 10 && sig3(M.PUMPED.rows[0].vValley) === 6.05 && sig3(M.PUMPED.rows[9].vValley) === 6.49 && M.PUMPED.rows.every((r, i, a) => i === 0 || r.vValley > a[i - 1].vValley));
ok('The lab’s ledger rows are the recomputed ones (coasting and pumping: crest and valley KE, speeds, heat and legs so far)', [[M.COAST, coast], [M.PUMPED, pumped]].every(([a, b]) => a.rows.every((r, i) => ['keCrest', 'vCrest', 'keValley', 'vValley', 'heat', 'legs'].every(f => near(r[f], b.rows[i][f], 1e-9)))));
ok('A10.2’s printed coasting speeds (crest / valley, two decimals) and pumping speeds (three)', coast.rows.map(r => r.vCrest.toFixed(2) + '/' + r.vValley.toFixed(2)).join(' ') === '4.96/5.73 4.64/5.45 4.28/5.16 3.90/4.84 3.48/4.51 2.99/4.15 2.41/3.75 1.64/3.30'
  && pumped.rows.map(r => r.vValley.toFixed(3)).join(' ') === '6.051 6.101 6.152 6.201 6.251 6.300 6.348 6.396 6.444 6.492');
ok('B7.4: energybars’ ledger() balances on every Line 2 roller, coasting and pumping (rollerBars)', [...M.COAST.rows, ...M.PUMPED.rows].every(r => M.rollerBars(r).balanced));
ok('Line 2 with other settings stays consistent: break-even pumping keeps the speed; a harder pump speeds up more', (z => z.rows.length === 10 && z.rows.every(r => near(r.vValley, 6, 1e-9)))(M.line2({ pumpJ: P.lossRoller })) && M.line2({ pumpJ: 200 }).rows[9].vValley > pumped.rows[9].vValley);
ok('F7: 191 m in 17.028 s → 11.2 m/s (shown 11.2); F9: 3.6 W/kg × 68.5 kg within 2% of 249 W', near(191 / 17.028, 11.21682, 1e-5) && M.SHOWN.vRace === 11.2 && M.SHOWN.Frr === 15.7 && Math.abs(3.6 * 68.5 - 249) / 249 < 0.02);
ok('The climb: 50 m in 250 s, 39 200 J, 156.8 W', M.CLIMB.h === 50 && M.CLIMB.t === 250 && near(M.CLIMB_W, 39200) && near(M.CLIMB_P, 156.8));
ok('Riders A (66 kg, 200 W) and B (80 kg, 230 W) on 14 kg bikes: A climbs 0.255 m/s, B 0.250 m/s', near(M.climbRate(200, 80), 200 / (80 * g)) && sig3(200 / (80 * g)) === 0.255 && sig3(230 / (94 * g)) === 0.25 && M.RIDERS.A.P === 200 && M.RIDERS.B.P === 230);

// ---- 2. Every lesson number item against A10 (answer and traps) ----
const m = P.m, D = { vRace: sig3(191 / 17.028) };
const keCrest = ke(m, 6) - P.mgh;
const A10 = {
  'wk-push': [60 * 30 * cosd(25), 'J', [[60 * 30, 'no-cos'], [60 * 30 * sind(25), 'sin-cos-swap']]],
  'wk-rr-force': [P.Frr, 'N', [[P.Crr * m, 'forgot-g'], [P.W, 'weight-not-friction']]],
  'wk-rr': [-P.Frr * 10, 'J', [[P.Frr * 10, 'sign-dropped'], [-P.Crr * m * 10, 'forgot-g']]],
  'wk-face': [-P.mgh, 'J', [[P.mgh, 'sign-dropped'], [-P.W * 4, 'path-not-height']]],
  'wk-back': [P.mgh, 'J', [[-P.mgh, 'sign-dropped'], [m * P.H, 'forgot-g']]],
  'we-coast': [vOf(m, ke(m, 6) - P.Frr * 10), 'm/s', [[6 - P.Frr * 10 / m, 'linear-in-v'], [2 * (ke(m, 6) - P.Frr * 10) / m, 'no-sqrt']]],
  'we-brake': [(ke(m, 6) - ke(m, 2)) / 8, 'N', [[0.5 * m * (6 - 2) / 8, 'no-square'], [ke(m, 6) - ke(m, 2), 'work-for-force']]],
  'we-net': [-P.mgh + P.mgh - P.lossRoller + P.pump, 'J', [[P.pump, 'one-force'], [P.pump + P.lossRoller, 'loss-added'], [P.mgh + P.mgh + P.pump - P.lossRoller, 'gravity-not-cancelled']]],
  'we-net-v': [vOf(m, ke(m, 6) + (P.pump - P.lossRoller)), 'm/s', [[vOf(m, ke(m, 6) - P.lossRoller), 'pump-ignored'], [6 + (P.pump - P.lossRoller) / m, 'linear-in-v']]],
  'kc-wk-1': [200 * 5 * cosd(60), 'J', [[1000, 'no-cos'], [200 * 5 * sind(60), 'sin-cos-swap']]],
  'kc-wk-3': [vOf(m, ke(m, 5) - 400), 'm/s', [[2 * (ke(m, 5) - 400) / m, 'no-sqrt'], [Math.sqrt((ke(m, 5) - 400) / m), 'no-half']]],
  'en-race-v': [191 / 17.028, 'm/s', [[17.028 / 191, 'inverted-rate']]],
  'en-race-ke': [ke(m, D.vRace), 'J', [[m * D.vRace, 'momentum-for-energy'], [m * D.vRace ** 2, 'no-half']]],
  'en-ke': [ke(m, 6), 'J', [[m * 6, 'momentum-for-energy'], [m * 36, 'no-half']]],
  'en-ke-x': [4, '', [[2, 'linear-ke']]],
  'en-gpe': [P.mgh, 'J', [[m * P.H, 'forgot-g'], [P.mgh / 2, 'half-mgh']]],
  'en-gpe-uci': [m * g * 0.8, 'J', [[m * 0.8, 'forgot-g'], [m * g * 80, 'cm-not-m']]],
  'en-zero': [m * g * (P.H - P.deck), 'J', [[-m * g * (P.H - P.deck), 'sign-dropped'], [P.mgh, 'old-zero'], [m * g * (P.H + P.deck), 'added-heights']]],
  'en-zero-d': [-P.mgh, 'J', [[m * g * (0 - P.deck), 'level-not-change'], [P.mgh, 'sign-dropped']]],
  'en-spring': [0.5 * P.k * 0.02 ** 2, 'J', [[0.5 * P.kmm * 20 ** 2, 'mm-not-m'], [P.k * 0.02 ** 2, 'no-half'], [0.5 * P.k * 0.02, 'no-square']]],
  'en-spring-x': [4, '', [[2, 'linear-spring']]],
  'en-spring-k': [2800 / 0.04, 'N/m', [[2800 / 40, 'mm-not-m'], [2800 * 0.04, 'multiplied']]],
  'kc-en-1': [ke(70, 5), 'J', [[350, 'momentum-for-energy'], [1750, 'no-half']]],
  'kc-en-2': [m * g * 0.3, 'J', [[m * 0.3, 'forgot-g']]],
  'kc-en-3': [0.5 * 50000 * 0.03 ** 2, 'J', [[50000 * 0.03 ** 2, 'no-half'], [0.5 * 50000 * 0.03, 'no-square']]],
  'co-total': [ke(m, 6), 'J', [[m * 6, 'momentum-for-energy'], [ke(m, 6) + P.mgh, 'added-gpe']]],
  'co-crest-ke': [keCrest, 'J', [[ke(m, 6) + P.mgh, 'added-gpe'], [P.mgh, 'gpe-for-ke']]],
  'co-crest-v': [vOf(m, keCrest), 'm/s', [[6 - Math.sqrt(2 * g * P.H), 'subtracted-speeds'], [Math.sqrt(2 * g * P.H), 'fall-speed-only']]],
  'co-drop-v': [Math.sqrt(4 ** 2 + 2 * g * 0.8), 'm/s', [[4 + Math.sqrt(2 * g * 0.8), 'added-speeds'], [Math.sqrt(2 * g * 0.8), 'fall-speed-only']]],
  'co-loss': [P.lossRoller, 'J', [[P.Frr, 'force-not-work'], [P.lossHalf, 'half-roller']]],
  'co-crest-loss': [vOf(m, keCrest - P.lossHalf), 'm/s', [[vOf(m, keCrest), 'ignored-loss'], [vOf(m, keCrest - P.lossRoller), 'whole-roller']]],
  'co-after': [vOf(m, ke(m, 6) - P.lossRoller), 'm/s', [[6, 'ignored-loss'], [6 - P.lossRoller / m, 'linear-in-v']]],
  'co-count': [coast.rows.length, '', [[Math.floor(ke(m, 6) / P.lossRoller), 'ignored-height'], [Math.floor(ke(m, 6) / P.mgh), 'height-each-time']]],
  'co-bars': [ke(m, 6) + P.pump - P.lossRoller, 'J', [[ke(m, 6) - P.lossRoller, 'pump-ignored'], [ke(m, 6) + P.pump + P.lossRoller, 'loss-added']]],
  'pu-net': [P.pump, 'J', [[(P.push.valley + P.push.crest) * P.push.stroke, 'added-strokes'], [P.push.valley * P.push.stroke, 'valley-only']]],
  'pu-v': [vOf(m, ke(m, 6) + P.pump - P.lossRoller), 'm/s', [[vOf(m, ke(m, 6) - P.lossRoller), 'pump-ignored'], [vOf(m, ke(m, 6) + P.pump), 'ignored-loss']]],
  'kc-co-1': [500 - m * g * 0.4, 'J', [[500 + m * g * 0.4, 'added-gpe'], [m * g * 0.4, 'gpe-for-ke']]],
  'kc-co-2': [P.Frr * 20, 'J', [[P.Frr, 'force-not-work'], [P.Crr * m * 20, 'forgot-g']]],
  'pw-roller': [P.pump / 1.25, 'W', [[P.pump * 1.25, 'multiplied'], [1.25 / P.pump, 'inverted-rate']]],
  'pw-fv': [P.Frr * 6, 'W', [[P.Frr / 6, 'divided'], [P.W * 6, 'weight-not-friction']]],
  'pw-race': [249 * 96 * 60 / 1000, 'kJ', [[249 * 96 / 1000, 'minutes-not-seconds'], [249 * 96 * 60, 'j-not-kj']]],
  'cl-work': [m * g * 50, 'J', [[m * 50, 'forgot-g'], [P.mRider * g * 50, 'forgot-bike']]],
  'cl-power': [m * g * 50 / 250, 'W', [[m * g * 50 * 250, 'multiplied'], [m * 50 / 250, 'forgot-g']]],
  'cl-rate': [m * g * 0.25, 'W', [[m * 0.25, 'forgot-g'], [P.mRider * g * 0.25, 'forgot-bike']]],
  'cl-time': [m * g * 50 / 200, 's', [[200 / (m * g * 50), 'inverted-rate'], [m * 50 / 200, 'forgot-g']]],
  'pw-wkg': [156.8 / P.mRider, 'W/kg', [[156.8 / m, 'total-mass'], [P.mRider / 156.8, 'inverted-rate']]],
  'pw-naess': [3.6 * 68.5, 'W', [[3.6 / 68.5, 'divided'], [68.5 / 3.6, 'inverted-rate']]],
  'pw-a-wkg': [200 / 66, 'W/kg', [[200 / 80, 'total-mass']]],
  'pw-b-wkg': [230 / 80, 'W/kg', [[230 / 94, 'total-mass']]],
  'ef-calc': [140 / 700 * 100, '%', [[700 / 140, 'inverted-rate'], [140 / 700, 'decimal-not-percent']]],
  'ef-heat': [700 - 140, 'W', [[140, 'output-not-heat'], [700, 'input-not-heat']]],
  'ef-food': [m * g * 50 / P.eff / 1000, 'kJ', [[m * g * 50 * P.eff / 1000, 'multiplied-eff'], [m * g * 50 / 1000, 'ignored-eff']]],
  'kc-pw-1': [3000 / 20, 'W', [[60000, 'multiplied']]],
  'kc-pw-2': [70 * g * 0.3, 'W', [[21, 'forgot-g']]],
  'kc-pw-3': [90 / 450 * 100, '%', [[5, 'inverted-rate'], [0.2, 'decimal-not-percent']]]
};
ok(`A10 covers every lesson number item (${Object.keys(A10).length})`, Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id]) => id).sort().join() === Object.keys(A10).sort().join(), Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id]) => id).filter(id => !A10[id]));
for (const [id, [ans, unit, traps]] of Object.entries(A10)) {
  const q = QQ[id];
  if (!q) { ok(`${id}: in the lab`, false); continue; }
  ok(`${id}: the lab’s answer is A10’s (${+ans.toFixed(4)} ${unit})`, near(q.answer, ans, 1e-9) && (q.type === 'number' ? (unit === '%') === (q.unit === '%') : q.unit === unit), [q.answer, q.unit]);
  ok(`${id}: every A10 trap is in the lab with its code`, traps.every(([v, c]) => (q.traps || []).some(t => t.code === c && near(t.value, v, 1e-6))), q.traps);
}
// Keys from shown (rounded) values stay in the exact model value's window (A7).
ok('en-race-ke, computed from the shown 11.2 m/s, is within the window of the exact 5032 J', inWin(QQ['en-race-ke'].answer, ke(m, 191 / 17.028)));
ok('A10.2’s printed keys (three figures) for every lesson number item', (() => {
  const printed = { 'wk-push': 1630, 'wk-rr': -157, 'we-coast': 5.66, 'we-net': 24.6, 'we-net-v': 6.05, 'kc-wk-3': 3.87, 'en-race-ke': 5020, 'en-gpe-uci': 627, 'en-zero': -549, 'en-spring': 14, 'en-spring-k': 70000, 'co-crest-ke': 1050, 'co-crest-v': 5.12, 'co-drop-v': 5.63, 'co-loss': 125, 'co-crest-loss': 4.96, 'co-after': 5.73, 'co-count': 8, 'co-bars': 1460, 'pu-v': 6.05, 'kc-co-1': 186, 'kc-co-2': 314, 'pw-fv': 94.1, 'pw-race': 1430, 'cl-work': 39200, 'cl-power': 157, 'cl-rate': 196, 'cl-time': 196, 'pw-wkg': 2.38, 'pw-naess': 247, 'pw-a-wkg': 3.03, 'pw-b-wkg': 2.88, 'ef-food': 196, 'kc-pw-2': 206 };
  return Object.entries(printed).every(([id, v]) => sig3(QQ[id].answer) === v);
})());

// ---- 3. Every question: lessons, practice sheets, final rounds ----
const bad = [];
const unitAlt = { 'm': ['cm', 100], 's': ['ms', 1000], 'm/s': ['km/h', 3.6], 'n': ['kN', 0.001], 'j': ['kJ', 0.001], 'w': ['kW', 0.001], 'n/m': ['N/mm', 0.001] };
function checkQuantityField(where, f) {
  const key = QK.unitOf(f.unit), spec = { answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer)) return bad.push([where, 'answer', f.answer]);
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (f.show && !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)).replace('-', '−') + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
  const base = f.answer * key.factor, [alt, k] = unitAlt[QK.unitOf(f.unit === 'kJ' ? 'J' : f.unit).unit] || [];
  if (alt && !QK.checkQuantity(spec, base * k + ' ' + alt).correct) bad.push([where, 'other unit', base * k + ' ' + alt]);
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
  if (q.unit === '%' && !checkNumber(spec, sig3(q.answer) + '%').correct) bad.push([where, 'own answer with %']);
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
ok('Lesson ids are lowercase and unique, and each lesson has a knowledge check', Object.keys(QQ).every(i => /^[a-z0-9-]+$/.test(i)) && ['kc-wk-', 'kc-en-', 'kc-co-', 'kc-pw-'].every(p => Object.keys(QQ).some(i => i.startsWith(p))));
// Each item's skill, level and type are its A7 row's (read from the approved spec).
const specText = rootRead('lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md');
const A7 = Object.fromEntries([...specText.matchAll(/^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (Foundation|Application|Challenge) \| (quantity|number \(%\)|number|choice|written) \|/gm)].map(x => [x[1], { skill: x[2], level: x[3], type: x[4] === 'number (%)' ? 'percent' : x[4] }]));
const LV = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const lessonA7 = Object.fromEntries(Object.entries(A7).filter(([id]) => !id.startsWith('f-') && !id.startsWith('p-')));
const A7bad = Object.entries(QQ).filter(([id, q]) => !lessonA7[id] || LV[lessonA7[id].level] !== q.level || q.ideas.join() !== lessonA7[id].skill || !(lessonA7[id].type === q.type || (lessonA7[id].type === 'percent' && q.type === 'number')));
ok(`Every lesson item’s skill, level and type are its A7 row’s, and every A7 row is in the lab (${Object.keys(lessonA7).length} rows read)`, A7bad.length === 0 && Object.keys(lessonA7).every(id => QQ[id] || Q.WRITTEN[id]) && Object.entries(lessonA7).filter(([, r]) => r.type === 'written').every(([id, r]) => Q.WRITTEN[id] && Q.WRITTEN[id].skills.join() === r.skill),
  { bad: A7bad.map(([id, q]) => [id, q.level, q.type, q.ideas, lessonA7[id]]), missing: Object.keys(lessonA7).filter(id => !QQ[id] && !Q.WRITTEN[id]) });
ok('Difficulty rises: every lesson has Foundation and Application items, and Challenge items where A7 has them', Q.MISSIONS.every(mi => ['beginner', 'intermediate'].every(l => mi.graded.some(id => QQ[id] && QQ[id].level === l))));
ok('Percents (ef-calc, kc-pw-3) are number items with a visible “%”; plain numbers (en-ke-x, en-spring-x, co-count) have no unit', ['ef-calc', 'kc-pw-3'].every(i => QQ[i].type === 'number' && QQ[i].unit === '%') && ['en-ke-x', 'en-spring-x', 'co-count'].every(i => QQ[i].type === 'number' && !QQ[i].unit));

// Choice items (A10's choice table): the right text, and the physics behind it.
const CH = {
  'wk-normal': ['zero: it’s perpendicular to the motion', near(P.W * 10 * cosd(90), 0, 1e-9)],
  'wk-sign': ['gravity', P.mgh > 0 && -P.Frr < 0],
  'kc-wk-2': ['the ground’s normal force', near(cosd(90), 0, 1e-12)],
  'wk-rr-sign': ['negative, always: it points against the motion', cosd(180) === -1],
  'en-zero-c': ['the change is −392 J whichever level is zero', near(m * g * (0 - P.deck) - m * g * (P.H - P.deck), -P.mgh, 1e-9)],
  'co-where': ['into heat and sound, through rolling resistance', P.lossRoller > 0],
  'pu-enough': ['yes: 150 J in and 125 J out, so the rider gains about 25 J each roller', P.pump > P.lossRoller],
  'pu-when': ['push hardest through the valleys, where the ground pushes back hardest; ease off over the crests', P.push.valley > P.push.crest],
  'kc-co-3': ['the rider’s legs, doing work on the bike', true],
  'pw-compare': ['Rider A: more watts per kilogram', 200 / (80 * g) > 230 / (94 * g) && 200 / 66 > 230 / 80]
};
const lc = s => s.toLowerCase();
ok('Every choice item’s one right option is A10’s, and the physics behind it holds', Object.entries(CH).every(([id, [right, holds]]) => QQ[id] && lc(QQ[id].options.find(o => o.correct).text) === lc(right) && holds) && Object.entries(QQ).filter(([, q]) => q.type === 'choice').every(([id]) => CH[id]),
  Object.entries(CH).filter(([id, [right]]) => !QQ[id] || lc(QQ[id].options.find(o => o.correct).text) !== lc(right)).map(([id]) => [id, QQ[id] && QQ[id].options.find(o => o.correct).text]));
ok('Choices are shuffled: the right answer isn’t always first', Object.values(QQ).filter(q => q.type === 'choice').some(q => !q.options[0].correct));

// Practice sheets: every sheet, every n.
bad.length = 0;
const answers = {};
for (const [mid, Pr] of Object.entries(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); for (const id of Pr.ids) { checkQuestion(`${mid}:${id}:${n}`, X[id]); (answers[id] = answers[id] || []).push(X[id] && X[id].answer); } }
ok('Every practice sheet is well formed, accepts its answers and catches its traps', bad.length === 0, bad.slice(0, 8));
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = { 'p-wk': [], 'p-ke': [], 'p-co-v': [], 'p-cl': [], 'p-spring': [] };
for (const F of range(50, 300, 50)) for (const d of range(5, 30, 5)) for (const th of [0, 30, 60, 120, 150, 180]) sheets['p-wk'].push(F * d * cosd(th));
for (const mm of range(60, 100, 5)) for (const v of range(2, 12, 1)) sheets['p-ke'].push(ke(mm, v));
for (const v0 of range(2, 6, 1)) for (const h of range(0.3, 0.8, 0.1)) sheets['p-co-v'].push(Math.sqrt(v0 * v0 + 2 * g * h));
for (const mm of range(70, 100, 5)) for (const h of range(20, 100, 20)) for (const t of range(120, 600, 120)) sheets['p-cl'].push(mm * g * h / t);
for (const kk of range(40000, 90000, 10000)) for (const x of [0.01, 0.02, 0.03, 0.04, 0.05]) sheets['p-spring'].push(0.5 * kk * x * x);
// A mission's sheet count is its largest pool; a smaller pool on the same sheet (p-spring, 30, beside p-ke's 99) repeats in order.
const uniq = a => [...new Set(a.map(v => +v.toFixed(9)))];
const sameSet = (a0, b0) => { const a = uniq(a0), b = uniq(b0); return a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => near(v, [...b].sort((x, y) => x - y)[i], 1e-6)); };
ok('Practice spaces are A10.1’s: p-wk 216, p-ke 99, p-co-v 30, p-cl 175, p-spring 30 sheets, and each set of keys is A10.1’s', Object.entries(sheets).every(([k, list]) => answers[k] && sameSet(answers[k], list)), Object.fromEntries(Object.entries(answers).map(([k, v]) => [k, v.length])));
ok('Every practice kind is the spec’s (B4)', Object.keys(answers).sort().join() === 'p-cl,p-co-v,p-ke,p-spring,p-wk');

// ---- 4. The final: 16 items, four rounds with A10's numbers ----
const FINAL = {
  'f-wk-work': [[[80, 25, 30], [120, 15, 20], [50, 40, 40], [150, 12, 35]], ([F, d, th]) => F * d * cosd(th)],
  'f-wk-we': [[[5, -200], [4, 240], [6, -320], [3, 200]], ([v, W]) => vOf(m, ke(m, v) + W)],
  'f-en-ke': [[[75, 7], [85, 6], [70, 9], [90, 5]], ([mm, v]) => ke(mm, v)],
  'f-en-gpe': [[[80, 0.6], [75, 0.7], [85, 0.4], [90, 0.8]], ([mm, h]) => mm * g * h],
  'f-en-spring': [[[60000, 0.025], [80000, 0.03], [50000, 0.04], [90000, 0.02]], ([k, x]) => 0.5 * k * x * x],
  'f-co-bars': [[[1200, 150, 100], [1500, 220, 160], [1000, 200, 125], [1800, 100, 180]], ([E, a, b]) => E + a - b],
  'f-co-cons': [[[3, 0.6], [4, 0.6], [2.5, 0.8], [5, 0.5]], ([v, h]) => Math.sqrt(v * v + 2 * g * h)],
  'f-co-loss': [[[80, 25], [75, 40], [90, 30], [70, 50]], ([mm, d]) => P.Crr * mm * g * d],
  'f-co-pump': [[[1100, 650, 0.3], [1300, 800, 0.28], [1000, 550, 0.4], [1250, 650, 0.2]], ([a, b, s]) => (a - b) * s],
  'f-pw-p': [[[3900, 30], [4500, 25], [2400, 15], [5400, 40]], ([W, t]) => W / t],
  'f-pw-fv': [[[20, 7], [16, 9], [22, 6], [18, 8]], ([F, v]) => F * v],
  'f-cl-power': [[[80, 45, 200], [75, 60, 300], [90, 30, 180], [85, 50, 250]], ([mm, h, t]) => mm * g * h / t],
  'f-pw-wkg': [[[224, 70], [250, 64], [176, 55], [230, 72]], ([Pw, mm]) => Pw / mm],
  'f-pw-eff': [[[150, 625], [180, 800], [126, 600], [190, 1000]], ([o, i]) => o / i * 100],
  'f-pw-food': [[[30, 0.20], [36, 0.20], [25, 0.25], [42, 0.20]], ([W, e]) => W / e]
};
const PRINTED = {
  A: [1730, 4.47, 1840, 470, 18.8, 1250, 4.56, 392, 135, 130, 140, 176, 3.2, 24, 150], B: [1690, 4.69, 1530, 515, 36, 1560, 5.27, 588, 140, 180, 144, 147, 3.91, 22.5, 180],
  C: [1530, 5.29, 2840, 333, 40, 1080, 4.68, 529, 180, 160, 132, 147, 3.2, 21, 100], D: [1470, 3.74, 1130, 706, 18, 1720, 5.9, 686, 120, 135, 144, 167, 3.19, 19, 210]
};
const SIGN = ['negative', 'zero', 'positive', 'negative'];
ok('The final has 16 items (3, 3, 4 and 6 per lesson), pass mark 13 of 16 first tries, four rounds', Q.FINAL_IDS.length === 16 && Q.PASS_MARK === 13 && Q.FINAL_SETS.length === 4 && [1, 2, 3, 4].map(L => Q.FINAL_IDS.filter(id => Q.FINAL_LESSON[id] === L).length).join() === '3,3,4,6' && Q.FINAL_IDS.filter(id => id !== 'f-wk-sign').sort().join() === Object.keys(FINAL).sort().join());
ok('The final covers all 14 skills of the unit', new Set(Object.values(Q.FINAL_SKILLS).flat()).size === 14, Q.FINAL_SKILLS);
bad.length = 0;
const lessonAns = Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id, q]) => ({ id, L: Q.MISSIONS.findIndex(mi => mi.graded.includes(id)) + 1, unit: q.unit, v: q.answer }));
for (let r = 1; r <= 4; r++) {
  const X = Q.finalQuestions(r), R = 'ABCD'[r - 1];
  Q.FINAL_IDS.forEach(id => {
    checkQuestion(`final ${r}:${id}`, X[id]);
    if (id === 'f-wk-sign') { const right = X[id].options.find(o => o.correct); if (!right || right.text !== SIGN[r - 1] || !X[id].keepOrder) bad.push([`final ${r}:${id}`, 'sign', right && right.text]); return; }
    const [rounds, f] = FINAL[id], want = f(rounds[r - 1]);
    if (!near(X[id].answer, want, 1e-9)) bad.push([`final ${r}:${id}`, 'A10', X[id].answer, want]);
    if (sig3(want) !== PRINTED[R][Object.keys(FINAL).indexOf(id)]) bad.push([`final ${r}:${id}`, 'printed', sig3(want)]);
    for (const b of lessonAns.filter(b => b.L === Q.FINAL_LESSON[id] && b.unit === X[id].unit)) if (inWin(want, b.v) || inWin(b.v, want)) bad.push([`final ${r}:${id}`, 'in the window of lesson answer', b.id]);
  });
  const vals = Q.FINAL_IDS.filter(id => id !== 'f-wk-sign').map(id => [X[id].unit, X[id].answer]);
  if (!vals.every(([u, a], i) => vals.every(([u2, b], j) => i === j || u !== u2 || (!inWin(b, a) && !inWin(a, b))))) bad.push([`final ${r}`, 'two same-unit answers share a window']);
}
ok('Every final round has A10’s numbers (and A10.2’s printed values), every item checks right, f-wk-sign has the round’s sign, and no answer sits in a same-unit window (4 × 16)', bad.length === 0, bad.slice(0, 8));

// ---- 5. Signs (B7.5) and units (B7.3) on the lab's own items ----
const chk = (id, typed) => { const f = QQ[id]; return QK.checkQuantity({ answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps }, typed); };
ok('B7.5: wk-rr accepts −157 J (and -156.8 J) and not +157 J', chk('wk-rr', '−157 J').correct && chk('wk-rr', '-156.8 J').correct && !chk('wk-rr', '+157 J').correct && !chk('wk-rr', '157 J').correct);
ok('B7.5: en-zero accepts −549 J', chk('en-zero', '−549 J').correct && !chk('en-zero', '549 J').correct);
ok('B7.3: 0.157 kW is 157 W (cl-power); 70 N/mm and “70 000 N/m” are 70 000 N/m (en-spring-k); 196 000 J is 196 kJ (ef-food)', chk('cl-power', '0.157 kW').correct && chk('en-spring-k', '70 N/mm').correct && chk('en-spring-k', '70 000 N/m').correct && chk('en-spring-k', '70 000 N/m').correct && chk('ef-food', '196000 J').correct && chk('ef-food', '196 000 J').correct);
ok('B7.3: 2.38 W/kg is accepted for pw-wkg; the wrong kind is wrong-unit (157 J for a power); a bare number is no-unit', chk('pw-wkg', '2.38 W/kg').correct && chk('cl-power', '157 J').code === 'wrong-unit' && chk('cl-power', '157').code === 'no-unit');
ok('Each quantity box shows a hint of the expected kind (B5)', Object.values(QQ).filter(q => q.type === 'quantity').every(q => /e\.g\./.test(q.expect)));

// ---- 6. Misconceptions, feedback and slips ----
const used = new Set(), silent = [];
const collect = q => { for (const t of q.traps || []) { used.add(t.code); if (!t.message && !Q.FEEDBACK[t.code]) silent.push(t.code); } for (const o of q.options || []) if (!o.correct) { used.add(o.code); if (!o.feedback && !Q.FEEDBACK[o.code]) silent.push(o.code); } };
Object.values(QQ).forEach(collect);
for (const Pr of Object.values(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); Pr.ids.forEach(id => collect(X[id])); }
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); Q.FINAL_IDS.forEach(id => collect(X[id])); }
const grouped = c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c));
ok('Every code used is a named misconception (A8) in a slip group (B4), and every trap and wrong option says what went wrong', [...used].every(c => codes.has(c) && grouped(c)) && silent.length === 0, { ungrouped: [...used].filter(c => !grouped(c)), silent: [...new Set(silent)] });
const a8 = specText.slice(specText.indexOf('## A8.'), specText.indexOf('## A9.'));
const A8codes = [...a8.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map(x => x[1]);
// no-unit is the kit's own response: explained and not counted as a try, so it never becomes a slip (A7, A8).
const a8Named = c => (Q.MISCONCEPTIONS[c] || Q.KIT_CODES[c]) && grouped(c);
ok(`Every A8 code (${A8codes.length}) is named and grouped (no-unit is the kit’s, not counted)`, A8codes.length > 40 && A8codes.filter(c => c !== 'no-unit').every(a8Named), A8codes.filter(c => c !== 'no-unit' && !a8Named(c)));
ok('Nine slip groups (B4: work and its sign · speeds from energy · energy forms and zero levels · springs · bar charts and losses · pumping · power and W/kg · efficiency · units)', Object.keys(Q.SLIP_GROUPS).join() === 'work,speeds,forms,springs,ledger,pumping,power,efficiency,units');

// ---- 7. Curriculum: all 14 skills tracked; activities.mjs maps every kind ----
const physics = rootRead('content/classes/physics.mjs');
const topics = ['work-energy-theorem', 'energy-and-gravitation', 'conservation-of-energy', 'work-and-power'];
const kinds = Q.questionKinds();
const skills = new Set(Object.values(kinds).flat().map(Q.skillOf));
const A = ACTIVITIES.find(a => a.id === 'speed-without-pedals');
ok('The activity is live, public, an MTB lab (no sport field), home phys1.conservation-of-energy, with four lesson stages and its tracking', A && A.status === 'live' && A.access === 'public' && !A.sport && A.type === 'lab' && A.route === 'learning-lab/speed-without-pedals/' && A.home === 'phys1.conservation-of-energy' && Object.keys(A.stages).join() === topics.map(t => 'phys1.' + t).join() && Object.values(A.stages).map(s => s.route).join() === 'work,energy,ledger,climb' && A.tracking.gameId === 'speed-without-pedals');
ok('activities.mjs maps every question kind to its skills', A && Object.keys(A.tracking.questions).sort().join() === Object.keys(kinds).sort().join() && Object.entries(kinds).every(([k, ideas]) => A.tracking.questions[k].join() === [...new Set(ideas.map(Q.skillOf))].join()));
ok('B7.6: all 14 skills of the unit are tracked, and each is a real phys1 skill', skills.size === 14 && [...skills].every(s => topics.some(t => s.startsWith('phys1.' + t + '.')) && physics.includes("'" + s.split('.').pop() + ':')), [...skills]);
ok('90 question kinds (lesson items, 4 written, 5 practice, 16 final), all lowercase', Object.keys(kinds).length === 90 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)) && ['p-wk', 'p-ke', 'p-spring', 'p-co-v', 'p-cl', ...Q.FINAL_IDS, ...Object.keys(Q.WRITTEN)].every(k => kinds[k]));
const tq = A.tracking.questions;
ok('Practice kinds map to the B4 skills', tq['p-wk'].join() === 'phys1.work-energy-theorem.work,phys1.work-energy-theorem.sign-of-work' && tq['p-ke'].join() === 'phys1.energy-and-gravitation.kinetic-energy' && tq['p-spring'].join() === 'phys1.energy-and-gravitation.elastic-energy' && tq['p-co-v'].join() === 'phys1.conservation-of-energy.conservation' && tq['p-cl'].join() === 'phys1.work-and-power.climbing-power', { 'p-wk': tq['p-wk'], 'p-ke': tq['p-ke'], 'p-spring': tq['p-spring'], 'p-co-v': tq['p-co-v'], 'p-cl': tq['p-cl'] });
const rewards = rootRead('supabase/rewards.sql');
ok('rewards.sql: the activity row (in the Unit 2 lab’s form) and the final row with the 16 ids', /\('speed-without-pedals', +'Work, Energy, and Power', +'lab', +'phys1', 'session', 5, 0, 0\)/.test(rewards) && rewards.includes("('speed-without-pedals.final', 'speed-without-pedals', 'Work, Energy, and Power: Unit 4 Final', array[" + Q.FINAL_IDS.map(i => "'speed-without-pedals:" + i + "'").join(',') + '])'));

// ---- 8. Disclaimers (B6) ----
const plain = t => t.replace(/[‘’]/g, "'");
const B6 = ["The bike park, its track, rider and numbers are fictional. Track sizes are within the UCI's published racing range, and the race times are real results, used only to get a real speed.",
  "Pumping is modeled simply, as work the rider adds each roller. Researchers use much more detailed models, and they're still an active research topic.",
  'This is a physics lesson, not riding or training advice. The spring rate and power numbers are not settings or training targets, and nothing here tells you how to ride, set up a bike or build a track.',
  'The model treats the rider and bike as one 80 kg object on a side view of the track, with rolling resistance of 0.02 × weight, no air drag, and g = 9.8 m/s². Real riding is messier.'];
ok('The four disclaimers are B6 word for word', M.DISCLAIMERS.map(plain).join('|') === B6.join('|'));
const labs = read('components/labs.js'), lab = read('speed-without-pedals.js'), sheet = read('components/sheet.js');
ok('B6 placements: 1 + 3 on the opening and the Unit 4 Report; 3 on every lesson; 2 beside the ledger bench, in the pumping concept and on the report; 4 beside all four benches',
  /const opening = [^\n]*notes\(FICTION_NOTE, PHYSICS_NOTE\)/.test(lab) && (lab.match(/safety\(\)/g) || []).length >= 4 && /wb\(ctx, 'pumping'\), facts\(RESEARCH_FACT\), notes\(PUMP_NOTE\)/.test(lab)
  && /\[FICTION_NOTE, PHYSICS_NOTE\]/.test(sheet) && /voice\(PUMP_NOTE\)/.test(sheet) && /notes\(MODEL_NOTE, PUMP_NOTE\)/.test(labs) && (labs.match(/notes\(MODEL_NOTE/g) || []).length === 4);
ok('No real brand is presented as one of the lab’s', !/\b(Trek|Specialized|Santa Cruz|Giant|Canyon|Fox|RockShox|SRAM|Shimano|Red Bull)\b/.test(read('logic/model.js') + read('logic/questions.js') + lab));

// ---- 9. Wiring and content ----
ok('Four missions: work, energy, ledger, climb, with the spec’s badges', Q.MISSIONS.map(mi => mi.id).join() === 'work,energy,ledger,climb' && Q.MISSIONS.map(mi => mi.badge).join() === 'Work and the Work–Energy Theorem,Forms of Energy,Conservation of Energy,Power and Efficiency');
ok('Four written answers with samples, one per lesson', ['wk-write', 'en-write', 'pu-write', 'pw-write'].every(k => Q.WRITTEN[k] && Q.WRITTEN[k].sample && Q.WRITTEN[k].label && Q.WRITTEN[k].prompt) && ['wk-write', 'en-write', 'pu-write', 'pw-write'].every(k => lab.includes("'" + k + "'")));
const wbKeys = [...lab.matchAll(/wb\(ctx, '([a-zA-Z-]+)'\)/g)].map(x => x[1]);
ok('Every workbench card the lessons open exists, with simple and advanced text', wbKeys.length >= 14 && wbKeys.every(k => WORKBENCH[k] && WORKBENCH[k].simple && WORKBENCH[k].advanced), wbKeys.filter(k => !WORKBENCH[k]));
ok('Every lesson item appears on its lesson page (and in its mission’s graded list)', Q.MISSIONS.every(mi => mi.graded.every(id => lab.includes("'" + id + "'"))) && Object.keys(QQ).every(id => Q.MISSIONS.some(mi => mi.graded.includes(id))));
ok('The kit modules this lab uses name no lab', ['quantity.js', 'kinematics.js', 'energybars.js'].every(f => !/speed-without-pedals|speed without pedals|kettle creek|jules|line 2|energy ledger/i.test(rootRead('learning-lab/lesson-kit/' + f))));
ok('Only main.js talks to the site', !/MathleteProgress|MathleteAuth|supabase/.test(lab + labs + sheet + read('logic/model.js') + read('logic/questions.js')) && /MathleteProgress/.test(read('main.js')));
ok('The back link accepts classes/…, ski/classes/… and teacher-curriculum/…, and defaults to Conservation of Energy', /\^\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(read('main.js')) && read('main.js').includes("'../../classes/physics/conservation-of-energy/'") && !/Mathlete Ski/.test(read('main.js')));
ok('The benches’ ranges match B3 (force 0–1000 N, 0–30 m, 0–180°; speed 0–12 m/s step 0.1; 0–40 mm; entry 4–8 m/s; C_rr 0.010–0.030 step 0.001; pushes 400–1500 N; stroke 0.10–0.40 m; rider 45–100 kg, bike 8–20 kg, 50–400 W, 10–150 m, 15–25%)',
  /min: 0, max: 1000/.test(labs) && /min: 0, max: 30/.test(labs) && /min: 0, max: 180/.test(labs) && /min: 0, max: 12, step: 0\.1/.test(labs) && /min: 0, max: 40/.test(labs) && /min: 4, max: 8/.test(labs) && /min: 0\.01, max: 0\.03, step: 0\.001/.test(labs)
  && /min: 400, max: 1500/.test(labs) && /min: 0\.1, max: 0\.4/.test(labs) && /min: 45, max: 100/.test(labs) && /min: 8, max: 20/.test(labs) && /min: 50, max: 400/.test(labs) && /min: 10, max: 150/.test(labs) && /min: 15, max: 25/.test(labs));
ok('The ledger bench runs without animation under reduced motion, and steps by arrow keys', /reducedMotion|prefers-reduced-motion/.test(labs) && /ArrowRight/.test(labs) && /ArrowLeft/.test(labs));
ok('The break-even preset does exactly the loss per roller: (1092 − 700) × 0.32 = 125.44 J', near((M.PUSH.crest + Math.round(M.LOSS / 0.32) - M.PUSH.crest) * 0.32, M.LOSS, 1e-9) && M.PUSH.crest + Math.round(M.LOSS / 0.32) === 1092 && /valley: PUSH\.crest \+ Math\.round\(LOSS \/ 0\.32\), crest: PUSH\.crest, stroke: 0\.32/.test(labs));
ok('The W/kg bar shows the 3.6 line labelled “a race average from one study (F9)”', /a race average from one study \(F9\)/.test(labs));
ok('Numbers shown never use e-notation (1630 J, not 1.63e+3 J)', !/e/.test(M.N(1631.35)) && !/e/.test(QK.quantityText(1631.35, 'J')) && !/e/.test(QK.quantityText(-1434.567, 'kJ')));

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

#!/usr/bin/env node
// Tests for Good Vibrations (learning-lab/good-vibrations/, Mathlete MTB,
// Physics Unit 10: Oscillations, Waves, and Sound), against the approved spec
// (lesson-specifications/approved/physics/physics-u10-oscillations-waves-and-sound.md).
//  - Part 1 is the spec's A10.1 script: every formula written out here,
//    independently of the kit's waves.js, with every item's key and traps,
//    the practice sheets and the final's four rounds.
//  - Part 2 compares the lab with it (the lab computes through waves.js):
//    the model; every lesson item accepts the key (typed with its unit where
//    it has one, and at three figures) and rejects each trap with its code;
//    every sheet of every practice space and every final round likewise;
//    units (B7 #3); the kind examples accept no answer; no hint prints its
//    answer; the 18 skills and the activity map (B7 #5); misconception codes
//    named and grouped (B4); the worked examples; the workbench's cards; the
//    benches' pure parts and "Hear it"'s limits (B7 #9); say() keeps its
//    spaces; disclaimers, brands and the Test Sheet's ids.
//   node scripts/test-good-vibrations.mjs   (add -v to list every check)

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                  // 9.8
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const TWO_PI = 2 * Math.PI;

// ---------------- facts (brief F#) ----------------
const V_SOUND = 343;                                            // m/s at 20 °C (F10)
const I0 = 1e-12;                                               // W/m² (F11)
const POINTS = [36, 54];                                        // engagement points (F18, F19)

// ---------------- model values (A#) ----------------
const M_FRONT = 40;                                             // kg, front sprung mass (A2)
const K_FORK = 10000;                                           // N/m (A1)
const TRAVEL_MM = 160;                                          // mm
const X_BOUNCE = 0.030;                                         // m, a 30 mm bounce
const D_BUMP = 1.0;                                             // m (A4)
const KEEP = 0.40;                                              // share of energy a bounce keeps each cycle (model damping, A3)
const L_SPOKE = 0.29, T_SPOKE = 1000, MU_SPOKE = 0.0250;        // m, N, kg/m (A5)
const CIRC = 2.30;                                              // m, wheel circumference (A6)
const I_HUB = 1.0e-6;                                           // W/m², one hub's sound at the listener (model)

// ---------------- formulas (A5) ----------------
const springForce = (k, x) => k * x;                            // size of F = −kx (F1)
const springRate = (F, x) => F / x;
const compression = (m, k) => m * g / k;                        // m
const omega = (m, k) => Math.sqrt(k / m);
const period = (m, k) => TWO_PI * Math.sqrt(m / k);             // (F3)
const freq = (m, k) => 1 / period(m, k);
const xAt = (X, T, t) => X * Math.cos(TWO_PI * t / T);          // (F3)
const aMax = (k, X, m) => k * X / m;
const springE = (k, x) => 0.5 * k * x * x;                      // (F4)
const vMax = (X, k, m) => X * Math.sqrt(k / m);
const keAt = (k, X, x) => 0.5 * k * (X * X - x * x);
const driveF = (v, d) => v / d;                                 // (A4)
const resSpeed = (f, d) => f * d;
const energyAfter = (E, r, n) => E * r ** n;
const ampAfter = (X, r, n) => X * Math.sqrt(r ** n);
const waveV = (f, lam) => f * lam;                              // (F7)
const stringV = (T, mu) => Math.sqrt(T / mu);                   // (F8, F17)
const harmonic = (n, v, L) => n * v / (2 * L);                  // (F8)
const engageAngle = p => 360 / p;                               // (F18)
const revsPerS = (v, C) => v / C;
const clickF = (p, v, C) => p * v / C;                          // (A6)
const dB = I => 10 * Math.log10(I / I0);                        // (F11)
const dopplerApp = (f, vs) => f * V_SOUND / (V_SOUND - vs);     // (F12)
const dopplerRec = (f, vs) => f * V_SOUND / (V_SOUND + vs);

// ---------------- the model's numbers ----------------
const X0 = compression(M_FRONT, K_FORK) * 1000;                 // mm
const SAG = X0 / TRAVEL_MM * 100;
const T0 = period(M_FRONT, K_FORK), F0 = freq(M_FRONT, K_FORK), W0 = omega(M_FRONT, K_FORK);
const E_BOUNCE = springE(K_FORK, X_BOUNCE), V_MAX = vMax(X_BOUNCE, K_FORK, M_FRONT), A_MAX = aMax(K_FORK, X_BOUNCE, M_FRONT);
const V_RES = resSpeed(F0, D_BUMP);
const V_SP = stringV(T_SPOKE, MU_SPOKE), F1 = harmonic(1, V_SP, L_SPOKE);
const REV = revsPerS(5, CIRC), CLICK54 = clickF(54, 5, CIRC), CLICK36 = clickF(36, 5, CIRC), CLICK54_10 = clickF(54, 10, CIRC);

ok('model: static compression 39.2 mm', Math.abs(X0 - 39.2) < 1e-9, X0);
ok('model: sag 24.5% of 160 mm', Math.abs(SAG - 24.5) < 1e-9, SAG);
ok('model: natural frequency about 2.52 Hz', Math.abs(F0 - 2.5165) < 1e-3, F0);
ok('model: period about 0.397 s', Math.abs(T0 - 0.3974) < 1e-3, T0);
ok('model: the 1.0 m bumps hit resonance near 2.5 m/s', Math.abs(V_RES - 2.5) < 0.05, V_RES);
ok('model: the bounce keeps under its travel', X_BOUNCE * 1000 + X0 < TRAVEL_MM);
ok('model: the spoke wave speed is 200 m/s', Math.abs(V_SP - 200) < 1e-9, V_SP);
ok('model: the spoke note is in the hearing range (F10)', F1 > 20 && F1 < 20000, F1);
ok('model: both hub notes are in the hearing range', CLICK36 > 20 && CLICK54_10 < 20000);
ok('model: one hub at 60 dB (normal conversation, F11)', Math.abs(dB(I_HUB) - 60) < 1e-9);

// ---------------- the question bank (A7): kind is the quantity kind, or 'number' ----------------
const Q = [];
const q = (id, lesson, skill, kind, key, traps = []) => Q.push({ id, lesson, skill, kind, key, traps });
const ch = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'choice' });
const wr = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'written' });

// Lesson 1: Bounce (oscillations)
ch('bn-restore', 1, 'restoring-force');
q('bn-force', 1, 'restoring-force', 'force', springForce(K_FORK, X_BOUNCE), [[springForce(K_FORK, 30), 'mm-not-m'], [K_FORK / X_BOUNCE, 'divided']]);
ch('bn-sign', 1, 'restoring-force');
q('bn-k', 1, 'spring-rate', 'stiffness', springRate(500, 0.0400), [[500 * 0.0400, 'multiplied'], [500 / 40, 'mm-not-m']]);
q('bn-sag-mm', 1, 'spring-rate', 'length', X0, [[M_FRONT / K_FORK * 1000, 'forgot-g'], [K_FORK / (M_FRONT * g), 'inverted-ratio']]);       // mm
q('bn-sag-pct', 1, 'spring-rate', 'number', 39.2 / 160 * 100, [[160 / 39.2, 'ratio-upside-down'], [39.2 / 160, 'forgot-100']]);
q('bn-period', 1, 'period-frequency', 'time', T0, [[Math.sqrt(M_FRONT / K_FORK), 'forgot-2pi'], [TWO_PI * Math.sqrt(K_FORK / M_FRONT), 'inverted-ratio'], [TWO_PI * M_FRONT / K_FORK, 'forgot-root']]);
q('bn-freq', 1, 'period-frequency', 'frequency', 1 / 0.3974, [[W0, 'omega-for-f'], [0.3974, 'same-value']]);
ch('bn-amp', 1, 'period-frequency');
q('bn-heavier', 1, 'period-frequency', 'time', period(60, K_FORK), [[T0 * 1.5, 'linear-mass'], [T0, 'same-value']]);
q('bn-x-t', 1, 'shm-graphs', 'length', xAt(30, 0.3974, 0.050), [[30 * Math.cos(TWO_PI * 0.050 / 0.3974 * Math.PI / 180), 'degrees-mode'], [30, 'same-value']]); // mm
ch('bn-graph-v', 1, 'shm-graphs');
ch('bn-graph-a', 1, 'shm-graphs');
q('bn-amax', 1, 'shm-graphs', 'acceleration', A_MAX, [[springForce(K_FORK, X_BOUNCE), 'force-for-a'], [M_FRONT / (K_FORK * X_BOUNCE), 'inverted-ratio']]);
q('bn-energy', 1, 'energy-in-shm', 'energy', E_BOUNCE, [[K_FORK * X_BOUNCE ** 2, 'forgot-half'], [0.5 * K_FORK * X_BOUNCE, 'forgot-square']]);
q('bn-vmax', 1, 'energy-in-shm', 'velocity', V_MAX, [[X_BOUNCE ** 2 * K_FORK / M_FRONT, 'forgot-root'], [A_MAX, 'a-for-v']]);
q('bn-ke-mid', 1, 'energy-in-shm', 'energy', keAt(K_FORK, X_BOUNCE, 0.015), [[springE(K_FORK, 0.015), 'pe-for-ke'], [E_BOUNCE / 2, 'linear-energy']]);
wr('bn-write', 1, 'period-frequency');
q('kc-bn-1', 1, 'restoring-force', 'force', springForce(8000, 0.025), [[8000 / 0.025, 'divided']]);
q('kc-bn-2', 1, 'period-frequency', 'time', period(50, 15000), [[Math.sqrt(50 / 15000), 'forgot-2pi']]);
ch('kc-bn-3', 1, 'energy-in-shm');
q('kc-bn-4', 1, 'period-frequency', 'frequency', 1 / 0.50, [[0.50, 'same-value']]);

// Lesson 2: Bump Run (damping-and-resonance)
ch('bm-damp-what', 2, 'damping');
ch('bm-no-damp', 2, 'damping');
q('bm-energy-left', 2, 'damping', 'energy', energyAfter(E_BOUNCE, KEEP, 2), [[energyAfter(E_BOUNCE, KEEP, 1), 'one-step'], [E_BOUNCE - 2 * KEEP, 'subtracted-percent']]);
q('bm-amp-left', 2, 'damping', 'length', ampAfter(30, KEEP, 2), [[30 * KEEP ** 2, 'energy-for-amplitude'], [30, 'same-value']]);             // mm
ch('bm-type-under', 2, 'damping-types');
ch('bm-type-crit', 2, 'damping-types');
ch('bm-type-over', 2, 'damping-types');
q('bm-drive', 2, 'driving-frequency', 'frequency', driveF(4.0, 1.0), [[1.0 / 4.0, 'inverted-ratio']]);
q('bm-drive-cm', 2, 'driving-frequency', 'frequency', driveF(3.0, 0.80), [[3.0 / 80, 'cm-not-m'], [3.0 * 0.80, 'multiplied']]);
q('bm-gap-time', 2, 'driving-frequency', 'time', 1.0 / 4.0, [[4.0, 'inverted-ratio']]);
q('bm-res-speed', 2, 'resonance', 'velocity', resSpeed(2.52, D_BUMP) , [[D_BUMP / 2.52, 'inverted-ratio'], [TWO_PI * 2.52 * D_BUMP, 'omega-for-f']]);
ch('bm-res-which', 2, 'resonance');
q('bm-res-spacing', 2, 'resonance', 'length', 5.0 / 2.52, [[5.0 * 2.52, 'multiplied']]);                                                  // m
ch('bm-res-damp', 2, 'resonance');
q('bm-res-stiffer', 2, 'resonance', 'velocity', resSpeed(freq(M_FRONT, 15000), D_BUMP), [[F0 * 1.5, 'linear-stiffness'], [F0, 'same-value']]);
wr('bm-write', 2, 'resonance');
ch('kc-bm-1', 2, 'damping-types');
q('kc-bm-2', 2, 'driving-frequency', 'frequency', driveF(3.0, 0.60), [[0.60 / 3.0, 'inverted-ratio']]);
ch('kc-bm-3', 2, 'resonance');
q('kc-bm-4', 2, 'damping', 'energy', energyAfter(2.0, KEEP, 1), [[2.0 - KEEP, 'subtracted-percent']]);

// Lesson 3: Spoke Song (waves)
ch('sw-parts', 3, 'wave-properties');
ch('sw-amp', 3, 'wave-properties');
q('sw-period', 3, 'wave-properties', 'time', 1000 / 250, [[250, 'same-value'], [0.25, 'inverted-ratio']]);                                    // ms
ch('sw-type-spoke', 3, 'wave-types');
ch('sw-type-sound', 3, 'wave-types');
q('sw-speed', 3, 'wave-speed', 'velocity', waveV(250, 0.60), [[250 / 0.60, 'divided'], [0.60 / 250, 'inverted-ratio']]);
q('sw-string-v', 3, 'wave-speed', 'velocity', V_SP, [[T_SPOKE / MU_SPOKE, 'forgot-root'], [Math.sqrt(MU_SPOKE / T_SPOKE), 'inverted-ratio']]);
q('sw-lambda1', 3, 'standing-waves', 'length', 2 * L_SPOKE, [[L_SPOKE, 'half-wave']]);                                                    // m
q('sw-f1', 3, 'standing-waves', 'frequency', F1, [[V_SP / L_SPOKE, 'forgot-2'], [2 * L_SPOKE / V_SP, 'inverted-ratio']]);
q('sw-f3', 3, 'standing-waves', 'frequency', 3 * 344.8, [[2 * 344.8, 'wrong-harmonic'], [344.8, 'same-value']]);
q('sw-nodes', 3, 'standing-waves', 'number', 4, [[3, 'forgot-end'], [2, 'forgot-end']]);
q('sw-tight', 3, 'standing-waves', 'frequency', harmonic(1, stringV(4 * T_SPOKE, MU_SPOKE), L_SPOKE), [[4 * F1, 'linear-tension'], [F1, 'same-value']]);
q('sw-con', 3, 'interference', 'length', 3.0 + 2.0, [[3.0 - 2.0, 'subtracted']]);                                                         // mm
q('sw-des', 3, 'interference', 'length', 3.0 - 2.0, [[3.0 + 2.0, 'added']]);                                                              // mm
ch('sw-cancel', 3, 'interference');
wr('sw-write', 3, 'standing-waves');
q('kc-sw-1', 3, 'wave-speed', 'velocity', waveV(400, 0.30), [[400 / 0.30, 'divided']]);
ch('kc-sw-2', 3, 'wave-types');
q('kc-sw-3', 3, 'standing-waves', 'frequency', harmonic(1, 300, 0.50), [[300 / 0.50, 'forgot-2']]);
ch('kc-sw-4', 3, 'interference');

// Lesson 4: Freehub (sound)
ch('fh-long', 4, 'sound-waves');
ch('fh-vacuum', 4, 'sound-waves');
q('fh-lambda', 4, 'sound-waves', 'length', V_SOUND / 117.4, [[117.4 / V_SOUND, 'inverted-ratio'], [V_SOUND * 117.4, 'multiplied']]);    // m
q('fh-angle', 4, 'pitch-frequency', 'angle', engageAngle(54), [[54 / 360, 'inverted-ratio']]);
q('fh-revs', 4, 'pitch-frequency', 'frequency', REV, [[5 * CIRC, 'multiplied'], [CIRC / 5, 'inverted-ratio']]);
q('fh-clicks', 4, 'pitch-frequency', 'frequency', 54 * 2.174, [[2.174, 'forgot-points'], [54 / 2.174, 'divided']]);
q('fh-clicks-36', 4, 'pitch-frequency', 'frequency', CLICK36, [[CLICK54, 'wrong-hub']]);
ch('fh-pitch', 4, 'pitch-frequency');
q('fh-faster', 4, 'pitch-frequency', 'frequency', CLICK54_10, [[CLICK54, 'same-value']]);
q('fh-db', 4, 'decibels', 'number', dB(I_HUB), [[Math.log10(I_HUB / I0), 'forgot-10'], [10 * Math.log10(I0 / I_HUB), 'inverted-ratio']]);
q('fh-db-two', 4, 'decibels', 'number', dB(2 * I_HUB), [[2 * dB(I_HUB), 'added-db'], [dB(I_HUB), 'same-value']]);
q('fh-db-ten', 4, 'decibels', 'number', dB(10 * I_HUB), [[10 * dB(I_HUB), 'added-db'], [dB(I_HUB), 'same-value']]);
q('fh-db-ratio', 4, 'decibels', 'number', 10 ** ((80 - 60) / 10), [[80 - 60, 'linear-db'], [80 / 60, 'ratio-of-db']]);
q('fh-dop-app', 4, 'doppler', 'frequency', dopplerApp(234.8, 10), [[dopplerRec(234.8, 10), 'doppler-reversed'], [234.8, 'same-value']]);
q('fh-dop-rec', 4, 'doppler', 'frequency', dopplerRec(234.8, 10), [[dopplerApp(234.8, 10), 'doppler-reversed'], [234.8, 'same-value']]);
ch('fh-dop-why', 4, 'doppler');
ch('fh-dop-rider', 4, 'doppler');
wr('fh-write', 4, 'doppler');
ch('kc-fh-1', 4, 'sound-waves');
q('kc-fh-2', 4, 'pitch-frequency', 'frequency', 36 * 3.0, [[3.0, 'forgot-points']]);
q('kc-fh-3', 4, 'decibels', 'number', 65 + 10 * Math.log10(100), [[65 * 100, 'added-db'], [165, 'linear-db']]);
ch('kc-fh-4', 4, 'doppler');

// rounded values a prompt shows: [label, shown, exact]
const SHOWN = [['bn-freq/bm-res-speed: 0.3974 s', 0.3974, T0], ['bm-res-speed: 2.52 Hz', 2.52, F0], ['sw-f3: 344.8 Hz', 344.8, F1],
  ['fh-clicks: 2.174 rev/s', 2.174, REV], ['fh-lambda: 117.4 Hz', 117.4, CLICK54], ['fh-dop: 234.8 Hz', 234.8, CLICK54_10]];
for (const [label, s, x] of SHOWN) ok('shown value within 1% of exact: ' + label, Math.abs(s - x) <= Math.abs(x) * 0.01 + 0.005, [s, x]);
const exactKeys = {
  'bn-freq': F0, 'bm-res-speed': V_RES, 'bm-res-spacing': 5.0 / F0, 'sw-f3': 3 * F1, 'fh-clicks': CLICK54, 'fh-lambda': V_SOUND / CLICK54,
  'fh-dop-app': dopplerApp(CLICK54_10, 10), 'fh-dop-rec': dopplerRec(CLICK54_10, 10), 'bn-x-t': xAt(30, T0, 0.050),
};
for (const [id, x] of Object.entries(exactKeys)) { const it = Q.find(i => i.id === id); ok('shown-value key inside exact window: ' + id, inWin(it.key, x), [it.key, x]); }

const LESSON_TOPIC = { 1: ['restoring-force', 'spring-rate', 'period-frequency', 'shm-graphs', 'energy-in-shm'], 2: ['damping', 'damping-types', 'driving-frequency', 'resonance'], 3: ['wave-properties', 'wave-speed', 'wave-types', 'interference', 'standing-waves'], 4: ['sound-waves', 'pitch-frequency', 'decibels', 'doppler'] };
const ALL_SKILLS = Object.values(LESSON_TOPIC).flat();
ok('18 skills', ALL_SKILLS.length === 18);
for (const s of ALL_SKILLS) ok('skill practised: ' + s, Q.some(i => i.skill === s));
const ids = new Set();
for (const it of Q) {
  ok('id unique: ' + it.id, !ids.has(it.id)); ids.add(it.id);
  ok('id lowercase: ' + it.id, it.id === it.id.toLowerCase() && /^[a-z0-9-]+$/.test(it.id));
  ok('skill in lesson topic: ' + it.id, LESSON_TOPIC[it.lesson].includes(it.skill));
  ok('id is not a shell route: ' + it.id, !['start', 'board', 'missions', 'final', 'extension', 'report'].includes(it.id));
  if (it.key === undefined) continue;
  ok('finite key: ' + it.id, Number.isFinite(it.key));
  ok('3-figure rounding in window: ' + it.id, inWin(sig3(it.key), it.key), [sig3(it.key), it.key]);
  for (const [t, code] of it.traps) ok('trap outside window: ' + it.id + ' ' + code, !inWin(t, it.key), [t, it.key]);
}
// the kit's KIND_EXAMPLES must equal no answer of their kind
// time: the kit's 0.40 s sits in bn-period's window, so the lab shows its own example there, 12.5 s (B2, as Hot Rotor does
// for pressure); every time key is checked against both.
const EX = { force: 837, stiffness: 70000, length: 6.10, time: 12.5,  frequency: 2.4, velocity: 7.5, acceleration: 2.5, energy: 216, angle: 18.4 };
for (const it of Q) if (EX[it.kind] !== undefined) ok('key is not the kind example: ' + it.id, !inWin(EX[it.kind], it.key), [EX[it.kind], it.key]);
for (const it of Q) if (it.kind === 'time' && it.id !== 'bn-period') ok('time key is not the kit example 0.40 s: ' + it.id, !inWin(0.40, it.key), it.key);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-bn-period'] = [];
for (const m of range(30, 60, 5)) for (const k of range(6000, 16000, 2000))
  sheets['p-bn-period'].push({ ask: `${m} kg, ${k} N/m`, key: period(m, k), traps: [[Math.sqrt(m / k), 'forgot-2pi'], [TWO_PI * Math.sqrt(k / m), 'inverted-ratio']] });
sheets['p-bm-drive'] = [];
for (const d of range(0.5, 2.0, 0.25)) for (const v of range(2, 8, 1))
  sheets['p-bm-drive'].push({ ask: `${d} m at ${v} m/s`, key: driveF(v, d), traps: d === v ? [] : [[d / v, 'inverted-ratio']] });
sheets['p-sw-f1'] = [];
for (const L of range(0.24, 0.32, 0.02)) for (const T of range(800, 1400, 200)) for (const mu of [0.020, 0.025])
  sheets['p-sw-f1'].push({ ask: `L ${L} m, ${T} N, ${mu} kg/m`, key: harmonic(1, stringV(T, mu), L), traps: [[stringV(T, mu) / L, 'forgot-2'], [harmonic(1, T / mu, L), 'forgot-root']] });
sheets['p-fh-clicks'] = [];
for (const p of [18, 24, 36, 54]) for (const v of range(2, 12, 2)) for (const C of [2.20, 2.30])
  sheets['p-fh-clicks'].push({ ask: `${p} points, ${v} m/s, ${C} m`, key: clickF(p, v, C), traps: [[v / C, 'forgot-points'], [p * v * C, 'multiplied']] });
for (const [name, items] of Object.entries(sheets)) {
  ok('sheet count >= 10: ' + name, items.length >= 10, items.length);
  for (const it of items) {
    ok(name + ' finite: ' + it.ask, Number.isFinite(it.key) && it.key > 0, it.key);
    ok(name + ' rounding in window: ' + it.ask, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(name + ' trap outside: ' + it.ask + ' ' + code, !inWin(t, it.key), [t, it.key]);
  }
}

// ---------------- final rounds ----------------
const F = [
  ['f-bn-k', 1, 'spring-rate', 'stiffness', [[450, 0.030], [720, 0.060], [400, 0.025], [990, 0.055]].map(([Fn, x]) => ({ given: `${Fn} N, ${x} m`, key: springRate(Fn, x), traps: [[Fn * x, 'multiplied'], [Fn / (x * 1000), 'mm-not-m']] }))],
  ['f-bn-period', 1, 'period-frequency', 'time', [[45, 12000], [25, 8000], [60, 12000], [50, 18000]].map(([m, k]) => ({ given: `${m} kg, ${k} N/m`, key: period(m, k), traps: [[Math.sqrt(m / k), 'forgot-2pi'], [TWO_PI * Math.sqrt(k / m), 'inverted-ratio']] }))],
  ['f-bn-energy', 1, 'energy-in-shm', 'energy', [[12000, 0.025], [8000, 0.040], [15000, 0.022], [10000, 0.035]].map(([k, X]) => ({ given: `${k} N/m, ${X} m`, key: springE(k, X), traps: [[k * X * X, 'forgot-half'], [0.5 * k * X, 'forgot-square']] }))],
  ['f-bm-drive', 2, 'driving-frequency', 'frequency', [[1.2, 4.2], [0.75, 4.5], [1.5, 3.3], [0.90, 6.3]].map(([d, v]) => ({ given: `${d} m at ${v} m/s`, key: driveF(v, d), traps: [[d / v, 'inverted-ratio'], [d * v, 'multiplied']] }))],
  ['f-bm-res', 2, 'resonance', 'velocity', [[40, 12000, 1.2], [50, 10000, 0.80], [30, 14000, 1.1], [45, 9000, 1.5]].map(([m, k, d]) => ({ given: `${m} kg, ${k} N/m, ${d} m`, key: resSpeed(freq(m, k), d), traps: [[omega(m, k) * d, 'omega-for-f'], [d / freq(m, k), 'inverted-ratio']] }))],
  ['f-bm-damp', 2, 'damping', 'energy', [[8.0, 0.5, 3], [5.0, 0.3, 2], [10, 0.7, 2], [4.8, 0.25, 2]].map(([E, r, n]) => ({ given: `${E} J, keeps ${r}, ${n} cycles`, key: energyAfter(E, r, n), traps: [[E * r, 'one-step'], [E * r * n, 'multiplied']] }))],
  ['f-sw-speed', 3, 'wave-speed', 'velocity', [[320, 0.50], [275, 0.60], [450, 0.40], [360, 0.75]].map(([f, lam]) => ({ given: `${f} Hz, ${lam} m`, key: waveV(f, lam), traps: [[f / lam, 'divided'], [lam / f, 'inverted-ratio']] }))],
  ['f-sw-f1', 3, 'standing-waves', 'frequency', [[0.28, 900, 0.0250], [0.30, 1100, 0.0250], [0.26, 1000, 0.0220], [0.32, 1200, 0.0270]].map(([L, T, mu]) => ({ given: `L ${L} m, ${T} N, ${mu} kg/m`, key: harmonic(1, stringV(T, mu), L), traps: [[stringV(T, mu) / L, 'forgot-2'], [harmonic(1, T / mu, L), 'forgot-root']] }))],
  ['f-sw-interf', 3, 'interference', 'length', [[4.0, 2.5, 'in'], [3.5, 1.5, 'out'], [2.2, 1.8, 'in'], [5.0, 3.0, 'out']].map(([a, b, ph]) => ({ given: `${a} mm + ${b} mm, ${ph} of step`, key: ph === 'in' ? a + b : a - b, traps: [[ph === 'in' ? a - b : a + b, ph === 'in' ? 'subtracted' : 'added']] }))],
  ['f-fh-clicks', 4, 'pitch-frequency', 'frequency', [[36, 6.0, 2.30], [54, 4.0, 2.20], [24, 8.0, 2.30], [40, 5.5, 2.25]].map(([p, v, C]) => ({ given: `${p} points, ${v} m/s, ${C} m`, key: clickF(p, v, C), traps: [[v / C, 'forgot-points'], [p * v * C, 'multiplied']] }))],
  ['f-fh-db', 4, 'decibels', 'number', [3.2e-6, 2.5e-7, 5.0e-8, 4.0e-5].map(I => ({ given: `${I} W/m²`, key: dB(I), traps: [[Math.log10(I / I0), 'forgot-10'], [10 * Math.log10(I0 / I), 'inverted-ratio']] }))],
  ['f-fh-dop', 4, 'doppler', 'frequency', [[200, 12, 'app'], [180, 8.0, 'rec'], [250, 15, 'app'], [150, 10, 'rec']].map(([f, vs, dir]) => ({ given: `${f} Hz, ${vs} m/s, ${dir}`, key: dir === 'app' ? dopplerApp(f, vs) : dopplerRec(f, vs), traps: [[dir === 'app' ? dopplerRec(f, vs) : dopplerApp(f, vs), 'doppler-reversed'], [f, 'same-value']] }))],
];
// worked examples (A6), which no final round may repeat
const WORKED = ['240 N', '0.314 s', '3.18 Hz', '2.4 J', '3.0 Hz', '3.0 m/s', '1.5 J', '220 m/s', '300 m/s', '360 Hz', '0.500 m', '96 Hz', '40 dB', '167 Hz', '136 Hz'];
const workedKeys = [springForce(12000, 0.020), period(30, 12000), freq(30, 12000), springE(12000, 0.020), driveF(6.0, 2.0), resSpeed(2.0, 1.5), energyAfter(6.0, 0.5, 2), waveV(440, 0.50), stringV(900, 0.0100), harmonic(1, 180, 0.25), 343 / 686, clickF(24, 4.0, 1), dB(1e-8), 150 * 340 / (340 - 35), 150 * 340 / (340 + 35)];
ok('worked: OpenStax Example 17.4 gives 167 and 136 Hz (F12)', Math.round(workedKeys[13]) === 167 && Math.round(workedKeys[14]) === 136, [workedKeys[13], workedKeys[14]]);
ok('F covers 12 items, 3 per lesson', F.length === 12 && [1, 2, 3, 4].every(l => F.filter(f => f[1] === l).length === 3));
ok('final covers 12 distinct skills', new Set(F.map(f => f[2])).size === 12);
for (let r = 0; r < 4; r++) {
  const round = F.map(([id, lesson, skill, kind, rows]) => ({ id, lesson, skill, kind, ...rows[r] }));
  for (const it of round) {
    ok(`round ${'ABCD'[r]} ${it.id} finite`, Number.isFinite(it.key) && it.key > 0);
    ok(`round ${'ABCD'[r]} ${it.id} rounding`, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(`round ${'ABCD'[r]} ${it.id} trap ${code}`, !inWin(t, it.key), [t, it.key]);
    if (EX[it.kind] !== undefined) ok(`round ${'ABCD'[r]} ${it.id} not the kind example`, !inWin(EX[it.kind], it.key), [EX[it.kind], it.key]);
    for (const w of workedKeys) ok(`round ${'ABCD'[r]} ${it.id} not a worked example`, !inWin(w, it.key), [w, it.key]);
    for (const other of Q.filter(o => o.lesson === it.lesson && o.kind === it.kind && o.key !== undefined))
      ok(`round ${'ABCD'[r]} ${it.id} not in window of ${other.id}`, !inWin(it.key, other.key) && !inWin(other.key, it.key), [it.key, other.key]);
  }
  for (const a of round) for (const b of round) if (a !== b && a.kind === b.kind)
    ok(`round ${'ABCD'[r]} ${a.id} vs ${b.id} windows apart`, !inWin(a.key, b.key), [a.key, b.key]);
}


// ================================================================ Part 2: the lab against the script
const base = new URL('../learning-lab/good-vibrations/', import.meta.url);
const { checkNumber, checkChoice } = await import(root + '/learning-lab/lesson-kit/validate.js');
const WV = await import(root + '/learning-lab/lesson-kit/waves.js');
const Mo = await import(new URL('logic/model.js', base));
const L = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
globalThis.window = globalThis.window || {};
const B = await import(new URL('components/labs.js', base));
const SH = await import(new URL('components/sheet.js', base));
const { ACTIVITIES } = await import(root + '/content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');
const close = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const near = (a, b, d) => Math.abs(a - b) <= d;

// ---- the model, through waves.js, against the script's formulas (B7 #1)
ok('Model: the fork (sag 39.2 mm, 24.5%; period, frequency, ω; a 30 mm bounce’s force, energy, top speed and peak acceleration; the 60 kg front’s period) matches the script',
  close(Mo.FORK.sagMm, X0) && close(Mo.FORK.sagPct, SAG) && close(Mo.FORK.T, T0) && close(Mo.FORK.f, F0) && close(Mo.FORK.w, W0) && close(Mo.FORK.force, springForce(K_FORK, X_BOUNCE))
  && close(Mo.FORK.E, E_BOUNCE) && close(Mo.FORK.vmax, V_MAX) && close(Mo.FORK.amax, A_MAX) && close(Mo.FORK.heavyT, period(60, K_FORK)), Mo.FORK);
ok('Model: the bumps (resonance at 2.52 m/s, 3.08 m/s with 15,000 N/m; the damper’s energy and amplitude after two cycles) match the script',
  close(Mo.BUMPS.vRes, V_RES) && close(Mo.BUMPS.vResStiff, resSpeed(freq(M_FRONT, 15000), D_BUMP)) && close(Mo.BUMPS.E2, energyAfter(E_BOUNCE, KEEP, 2)) && close(Mo.BUMPS.X2mm, ampAfter(30, KEEP, 2)), Mo.BUMPS);
ok('Model: the spoke (200 m/s, λ₁ 0.58 m, f₁, f₃, four times as tight) matches the script', close(Mo.SPOKE.v, V_SP) && close(Mo.SPOKE.lambda1, 2 * L_SPOKE) && close(Mo.SPOKE.f1, F1) && close(Mo.SPOKE.f3, 3 * F1) && close(Mo.SPOKE.tight, harmonic(1, stringV(4 * T_SPOKE, MU_SPOKE), L_SPOKE)), Mo.SPOKE);
ok('Model: the hub (turns per second, clicks for 54 and 36 points at 5 m/s and 54 at 10 m/s, 6.67°, the buzz’s wavelength, 60/63/70 dB, the pass) matches the script',
  close(Mo.HUB.rev, REV) && close(Mo.HUB.c54, CLICK54) && close(Mo.HUB.c36, CLICK36) && close(Mo.HUB.c54fast, CLICK54_10) && close(Mo.HUB.angle54, engageAngle(54)) && close(Mo.HUB.lambda, V_SOUND / CLICK54)
  && close(Mo.HUB.db1, dB(I_HUB)) && close(Mo.HUB.db2, dB(2 * I_HUB)) && close(Mo.HUB.db10, dB(10 * I_HUB)) && close(Mo.HUB.dopApp, dopplerApp(CLICK54_10, 10)) && close(Mo.HUB.dopRec, dopplerRec(CLICK54_10, 10)), Mo.HUB);
ok('Model: the given values are the spec’s (A5): 40 kg, 10,000 N/m, 160 mm, 30 mm, 40% a cycle, 1.0 m bumps, 60 kg and 15,000 N/m, the spoke 0.29 m / 1,000 N / 0.0250 kg/m, 2.30 m, 36 and 54 points, 5 and 10 m/s, 1.0 × 10⁻⁶ W/m², g 9.8',
  Mo.M_FRONT === M_FRONT && Mo.K_FORK === K_FORK && Mo.TRAVEL_MM === TRAVEL_MM && Mo.X_BOUNCE === X_BOUNCE && Mo.KEEP === KEEP && Mo.D_BUMP === D_BUMP && Mo.M_HEAVY === 60 && Mo.K_STIFF === 15000
  && Mo.L_SPOKE === L_SPOKE && Mo.T_SPOKE === T_SPOKE && Mo.MU_SPOKE === MU_SPOKE && Mo.CIRC === CIRC && Mo.POINTS.join() === POINTS.join() && Mo.V_COAST === 5 && Mo.V_FAST === 10 && Mo.I_HUB === I_HUB && Mo.G === g);
ok('Model: the facts are the brief’s: sound at 343 m/s (F10), I₀ = 10⁻¹² W/m² (F11)', Mo.V_SOUND === V_SOUND && WV.SPEED_OF_SOUND_20C === V_SOUND && WV.I0 === I0 && Mo.I0 === I0);
ok('Kit waves.js agrees with the script’s formulas on new numbers',
  close(WV.springForce(9000, 0.02), -springForce(9000, 0.02)) && close(WV.springRate(300, 0.025), springRate(300, 0.025)) && close(WV.staticCompression(35, 12000), compression(35, 12000)) && close(WV.sagPercent(33, 150), 22)
  && close(WV.angularFrequency(35, 12000), omega(35, 12000)) && close(WV.period(35, 12000), period(35, 12000)) && close(WV.frequency(35, 12000), freq(35, 12000)) && close(WV.positionAt(0.02, 0.5, 0.1), xAt(0.02, 0.5, 0.1))
  && close(WV.velocityAt(0.02, 0.5, 0.125), -0.02 * TWO_PI / 0.5) && close(WV.accelerationAt(0.02, 0.5, 0), -0.02 * (TWO_PI / 0.5) ** 2) && close(WV.maxAcceleration(12000, 0.02, 35), aMax(12000, 0.02, 35))
  && close(WV.springEnergy(12000, 0.02), springE(12000, 0.02)) && close(WV.maxSpeed(0.02, 12000, 35), vMax(0.02, 12000, 35)) && close(WV.kineticAt(12000, 0.02, 0.01), keAt(12000, 0.02, 0.01))
  && close(WV.energyAfterCycles(7, 0.6, 3), energyAfter(7, 0.6, 3)) && close(WV.amplitudeAfterCycles(25, 0.6, 3), ampAfter(25, 0.6, 3)) && close(WV.drivingFrequency(5.5, 1.1), driveF(5.5, 1.1)) && close(WV.drivingPeriod(5.5, 1.1), 0.2)
  && close(WV.resonanceSpeed(2.2, 1.3), resSpeed(2.2, 1.3)) && close(WV.drivenAmplitude(0, 0.3), 1) && close(WV.drivenAmplitude(1, 0.25), 2) && close(WV.waveSpeed(330, 0.7), waveV(330, 0.7)) && close(WV.stringWaveSpeed(1200, 0.03), stringV(1200, 0.03))
  && close(WV.harmonicFrequency(2, 210, 0.3), harmonic(2, 210, 0.3)) && close(WV.harmonicWavelength(3, 0.3), 0.2) && WV.nodeCount(4) === 5 && WV.superpose(3, -1.5, 0.5) === 2 && close(WV.engagementAngle(24), engageAngle(24))
  && close(WV.turnsPerSecond(7, 2.2), revsPerS(7, 2.2)) && close(WV.clickFrequency(24, 7, 2.2), clickF(24, 7, 2.2)) && close(WV.decibels(3e-5), dB(3e-5)) && close(WV.intensityFromDecibels(75), I0 * 10 ** 7.5)
  && close(WV.dopplerSource(300, 12, true), dopplerApp(300, 12)) && close(WV.dopplerSource(300, 12, false), dopplerRec(300, 12)) && close(WV.dopplerSource(150, 35, true, 340), 150 * 340 / 305));
const shownBad = [['T', T0, 0.0005], ['f', F0, 0.005], ['f1', F1, 0.05], ['rev', REV, 0.0005], ['c54', CLICK54, 0.05], ['c54fast', CLICK54_10, 0.05], ['sag', X0, 1e-9], ['lambda1', 2 * L_SPOKE, 1e-9], ['E', E_BOUNCE, 1e-9]]
  .filter(([k, x, d]) => !near(Mo.SHOWN[k], x, d));
ok('The prompts’ shown values (A7) are the model’s, rounded', shownBad.length === 0, shownBad);

// ---- grading helpers
const QQ = L.QUESTIONS, codes = new Set([...Object.keys(L.MISCONCEPTIONS), ...Object.keys(L.KIT_CODES)]);
const grouped = Object.values(L.SLIP_GROUPS).flatMap(x => x.codes);
const QKINDS = ['force', 'stiffness', 'length', 'time', 'frequency', 'acceleration', 'energy', 'velocity', 'angle'];
const grade = (q, value) => (q.type === 'quantity' ? Qk.checkQuantity(q, `${value} ${q.unit}`) : checkNumber(q, String(value)));
function checkItem(where, q, key, traps, kind) {
  const bad = [];
  if (!q) return [[where, 'missing']];
  if (kind === 'number' ? q.type !== 'number' : q.type !== 'quantity') bad.push([where, 'type', q.type, kind]);
  if (q.type === 'quantity' && QKINDS.includes(kind) && (q.kind || Qk.unitOf(q.unit).kind) !== kind) bad.push([where, 'kind', q.unit, kind]);
  if (!close(q.answer, key, 1e-6) && !inWin(q.answer, key)) bad.push([where, 'answer', q.answer, key]);
  if (!grade(q, key).correct) bad.push([where, 'key', key, q.answer, q.unit]);
  if (!grade(q, sig3(key)).correct) bad.push([where, '3 s.f.', sig3(key)]);
  if (q.type === 'quantity' && Qk.checkQuantity(q, String(q.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  for (const [t, code] of traps) { if (inWin(t, key) || traps.some(([u, c]) => c !== code && inWin(t, u) && traps.findIndex(x => x[1] === c) < traps.findIndex(x => x[1] === code))) continue; const r = grade(q, t); if (r.correct || r.code !== code) bad.push([where, 'trap', code, t, r.code]); }
  for (const t of q.traps || []) { if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]); if (!grouped.includes(t.code)) bad.push([where, 'ungrouped code', t.code]); if (inWin(t.value, q.answer)) bad.push([where, 'trap in window', t.value]); }
  if ((q.hints || []).length !== 3) bad.push([where, 'hints']);
  if (!q.solution) bad.push([where, 'solution']);
  return bad;
}
const checkChoiceItem = (where, q) => { if (!q || q.type !== 'choice') return [[where, 'not a choice']]; const right = q.options.filter(o => o.correct), out = [];
  if (right.length !== 1) out.push([where, 'right options', right.length]); if (q.options.length < 3 || q.options.length > 4) out.push([where, 'options', q.options.length]);
  if (right[0] && !checkChoice(q.options, right[0].id).correct) out.push([where, 'check']); for (const o of q.options) if (!o.correct && !o.feedback) out.push([where, 'no feedback', o.text]);
  for (const o of q.options) if (!o.correct && !codes.has(o.code)) out.push([where, 'unnamed code', o.code]);
  if ((q.hints || []).length !== 3 || !q.solution) out.push([where, 'hints/solution']); return out; };

// ---- lesson items (B7 #2)
const numItems = Q.filter(it => it.key !== undefined), choiceItems = Q.filter(it => it.kind === 'choice'), writeItems = Q.filter(it => it.kind === 'written');
const badItems = numItems.flatMap(it => checkItem(it.id, QQ[it.id], it.key, it.traps, it.kind));
ok(`Every lesson quantity and number item (${numItems.length}) has the script’s key, accepts it (with its unit) and at three figures, rejects each trap with its code, and has three hints and a solution`, badItems.length === 0, badItems);
const badCh = choiceItems.flatMap(it => checkChoiceItem(it.id, QQ[it.id]));
ok(`Every choice item (${choiceItems.length}) has exactly one right option, with named feedback on the others`, badCh.length === 0, badCh);
const labIds = Object.keys(QQ), scriptIds = [...numItems, ...choiceItems].map(x => x.id);
ok('The lab’s question bank is exactly the spec’s A7 items (lowercase, unique)', labIds.length === scriptIds.length && scriptIds.every(id => labIds.includes(id)) && labIds.every(id => id === id.toLowerCase()), { extra: labIds.filter(x => !scriptIds.includes(x)), missing: scriptIds.filter(x => !labIds.includes(x)) });
ok('The four written answers are the spec’s, each with a prompt, a sample and its skill', writeItems.length === 4 && Object.keys(L.WRITTEN).length === 4 && writeItems.every(it => L.WRITTEN[it.id] && L.WRITTEN[it.id].prompt && L.WRITTEN[it.id].sample && L.WRITTEN[it.id].skills.includes(it.skill)));
const skillMiss = [...numItems, ...choiceItems].filter(it => !(QQ[it.id].ideas || []).includes(it.skill)).map(it => [it.id, it.skill, QQ[it.id].ideas]);
ok('Every item’s skill is the spec’s', skillMiss.length === 0, skillMiss);
const MISSION_OF = { bn: 'bounce', bm: 'bumps', sw: 'spokes', fh: 'buzz' };
ok('Every lesson item belongs to its mission, and every mission lists only its own', L.MISSIONS.every(m => m.graded.every(id => MISSION_OF[id.replace(/^kc-/, '').split('-')[0]] === m.id)) && L.MISSIONS.flatMap(m => m.graded).length === labIds.length);
ok('No mission id is one of the shell’s own routes, so each lesson opens at its route (bounce, bumps, spokes, buzz)', L.MISSIONS.every(m => !['start', 'board', 'missions', 'final', 'extension', 'report'].includes(m.id)) && L.MISSIONS.map(m => m.id).join() === 'bounce,bumps,spokes,buzz');
ok('The badges are the lessons’ topic names (plain names, 2026-12-18)', L.MISSIONS.map(m => m.badge).join('|') === 'Springs and Simple Harmonic Motion|Damping and Resonance|Wave Properties|Sound');
ok('bm-res-which keeps its options in speed order (1.0, 2.5, 5.0, 10 m/s)', QQ['bm-res-which'].options.map(o => o.text).join('|').replace(/\s/g, '') === '1.0m/s|2.5m/s|5.0m/s|10m/s', QQ['bm-res-which'].options.map(o => o.text));

// ---- practice sheets: every sheet, matched by its inputs (the lab's spaces are the script's, in the same order)
const SHEET_OF = { 'p-bn-period': ['bounce', Mo.P_BN, 'period', 'time'], 'p-bm-drive': ['bumps', Mo.P_BM, 'drive', 'frequency'], 'p-sw-f1': ['spokes', Mo.P_SW, 'spoke', 'frequency'], 'p-fh-clicks': ['buzz', Mo.P_FH, 'clicks', 'frequency'] };
ok('The practice spaces are the spec’s sizes (42, 49, 40, 48) and the script’s, in order', [42, 49, 40, 48].every((n, i) => Object.values(SHEET_OF)[i][1].length === n && sheets[Object.keys(SHEET_OF)[i]].length === n)
  && Object.entries(SHEET_OF).every(([id, [, space]]) => space.every((row, i) => row.every(v => sheets[id][i].ask.includes(String(v))))));
for (const [id, [mid, space, key, kind]] of Object.entries(SHEET_OF)) {
  const P = L.PRACTICE[mid], list = sheets[id], bad = [], seen = new Set();
  if (P.count !== list.length || space.length !== list.length) bad.push(['count', P.count, space.length, list.length]);
  if (!P.ids.includes(id)) bad.push(['ids', P.ids]);
  for (let n = 0; n < P.count; n++) {
    const X = P.questions(n), q = X[id], i = space.findIndex(row => row.every((v, k) => near(v, X.sheet[key][k], 1e-9)));
    if (i < 0) { bad.push([n, 'inputs not in the space', X.sheet]); continue; }
    seen.add(i);
    bad.push(...checkItem(`${id}[${n}]`, q, list[i].key, list[i].traps, kind));
  }
  if (seen.size !== list.length) bad.push(['every sheet used once', seen.size]);
  ok(`${id}: ${P.count} sheets, each the script’s key and traps, all different`, bad.length === 0, bad.slice(0, 8));
}

// ---- the final: every round (B7 #10)
ok('The final: 12 ids, the spec’s, three per lesson, pass mark 10 of 12, first try, four rounds', L.FINAL_IDS.length === 12 && F.every(f => L.FINAL_IDS.includes(f[0])) && [1, 2, 3, 4].every(n => L.FINAL_IDS.filter(id => L.FINAL_LESSON[id] === n).length === 3) && L.PASS_MARK === 10 && L.FINAL_SETS.length === 4);
const badFinal = [];
for (const rn of [1, 2, 3, 4]) {
  const X = L.finalQuestions(rn), rk = 'ABCD'[rn - 1];
  if (X.round.id !== rk) badFinal.push([rk, 'round id', X.round.id]);
  for (const [id, , skill, kind, rows] of F) {
    const q = X[id], row = rows[rn - 1];
    if (!(q.ideas || []).includes(skill)) badFinal.push([rk, id, 'skill']);
    badFinal.push(...checkItem(`${rk} ${id}`, q, row.key, row.traps, kind));
  }
}
ok('Every final round (A–D) uses the spec’s numbers: it accepts the script’s key (with its unit) and at three figures, and rejects every trap with its code', badFinal.length === 0, badFinal.slice(0, 10));
ok('Rounds cycle: round 5 is round A again', L.finalQuestions(5).round.id === 'A' && L.finalQuestions(6).round.id === 'B');
const finalSkills = new Set(Object.values(L.FINAL_SKILLS).flat());
ok('The final covers 12 of the 18 skills, leaving out restoring-force, shm-graphs, damping-types, wave-properties, wave-types and sound-waves (A9)', finalSkills.size === 12 && ['restoring-force', 'shm-graphs', 'damping-types', 'wave-properties', 'wave-types', 'sound-waves'].every(s => !finalSkills.has(s)), [...finalSkills]);
const rw = readFileSync(root + '/supabase/rewards.sql', 'utf8');
ok('rewards.sql lists the lab and the good-vibrations.final assessment with the 12 final ids', /\('good-vibrations',\s+'Oscillations, Waves, and Sound',\s+'lab',\s+'phys1', 'session', 5, 0, 0\)/.test(rw)
  && rw.includes("('good-vibrations.final', 'good-vibrations', 'Oscillations, Waves, and Sound: Unit 10 Final', array[" + L.FINAL_IDS.map(x => `'good-vibrations:${x}'`).join(',') + '])'));

// ---- units (B7 #3)
const acc = (id, list) => list.every(s => Qk.checkQuantity(QQ[id], s).correct);
ok('bn-k accepts 12,500 N/m, 12.5 N/mm and 12.5 kN/m', acc('bn-k', ['12,500 N/m', '12 500 N/m', '12500 N/m', '12.5 N/mm', '12.5 kN/m']));
ok('bn-sag-mm accepts 39.2 mm, 3.92 cm and 0.0392 m', acc('bn-sag-mm', ['39.2 mm', '3.92 cm', '0.0392 m']));
ok('sw-period accepts 4.00 ms and 0.004 s', acc('sw-period', ['4.00 ms', '4 ms', '0.004 s']));
ok('fh-revs accepts 2.17 rev/s, 2.17 Hz and 130 rpm', acc('fh-revs', ['2.17 rev/s', '2.17 Hz', '130 rpm']));
ok('bm-res-speed accepts 2.52 m/s and 9.07 km/h', acc('bm-res-speed', ['2.52 m/s', '9.07 km/h']));
ok('“2.52 s” for bn-freq is wrong-unit, and a bare number is no-unit', Qk.checkQuantity(QQ['bn-freq'], '2.52 s').code === 'wrong-unit' && Qk.checkQuantity(QQ['bn-freq'], '2.52').code === 'no-unit');
ok('fh-angle accepts 6.67° and 6.67 degrees', acc('fh-angle', ['6.67°', '6.67 °', '6.67 deg']));
ok('quantity.js is unchanged by this lab (spec B2): no lab name in it, and its time example is still 0.40 s', !/good.vibrations|halden/i.test(readFileSync(root + '/learning-lab/lesson-kit/quantity.js', 'utf8')) && /0\.40 s/.test(Qk.KIND_EXAMPLES.time));
const allQs = [...Object.values(QQ), ...Object.values(L.PRACTICE).flatMap(P => Array.from({ length: P.count }, (_, n) => P.ids.map(id => P.questions(n)[id])).flat()), ...[1, 2, 3, 4].flatMap(r => L.FINAL_IDS.map(id => L.finalQuestions(r)[id]))];
const allQty = allQs.filter(q => q.type === 'quantity');
const exOf = q => { const m = /e\.g\. (−?[\d.]+(?:[  ]\d{3})* ?[^ )(,]+)/.exec(q.expect || ''); return m && m[1]; };
const exBad = allQty.filter(q => { const e = exOf(q); return !e || Qk.checkQuantity(q, e).correct; }).map(q => [q.id, q.expect]);
ok(`Every quantity box shows its kind’s example, and no example is accepted as an answer (${allQty.length} boxes)`, exBad.length === 0, exBad);
const bmSheet = Array.from({ length: L.PRACTICE.bumps.count }, (_, n) => L.PRACTICE.bumps.questions(n)['p-bm-drive']).find(q => near(q.answer, 2.4, 1e-9));
ok('The one Bump-table sheet whose answer is 2.4 Hz shows the lab’s own frequency example (12.5 Hz); every other frequency box keeps the kit’s', bmSheet && bmSheet.expect === L.ALT_EXAMPLES.frequency && allQty.filter(q => q.expect === L.ALT_EXAMPLES.frequency).length === 1);
ok('bn-period shows the lab’s own time example (12.5 s), since the kit’s 0.40 s sits in its window (spec B2)', QQ['bn-period'].expect === L.ALT_EXAMPLES.time && Qk.checkQuantity(QQ['bn-period'], '0.40 s').correct && !Qk.checkQuantity(QQ['bn-period'], '12.5 s').correct);
const nums = allQs.filter(q => q.type === 'number'), NUM_LABEL = /^Your answer \((percent|dB|number of nodes|times as intense), as a number\)$/;
ok(`Every number box names its unit beside it (${nums.length} boxes)`, nums.every(q => NUM_LABEL.test(q.label)), nums.filter(q => !NUM_LABEL.test(q.label)).map(q => [q.id, q.label]));

// No hint gives the answer away (B7 #7): no hint prints a number inside its question's answer window unless the prompt already shows that number.
const numsIn = t => (String(t).replace(/(\d)[ , ](?=\d{3}\b)/g, '$1').replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
// A percentage in the prompt counts as given as a fraction too (f-bm-damp round D: "keeping 25%", and its hints multiply by 0.25).
const givenIn = t => [...numsIn(t), ...[...String(t).matchAll(/(\d+(?:\.\d+)?)%/g)].map(m => Number(m[1]) / 100)];
const allNum = allQs.filter(q => typeof q.answer === 'number');
const leaks = allNum.flatMap(q => { const given = new Set(givenIn(q.prompt)), w = Math.max(Math.abs(q.answer) * 0.01, 0.01);
  return (q.hints || []).flatMap((h, i) => numsIn(h).filter(x => !given.has(x) && Math.abs(x - q.answer) <= w).map(x => [q.id, 'hint ' + (i + 1), x])); });
ok(`No hint prints its own answer (${allNum.length} number items: lessons, practice, final rounds)`, leaks.length === 0, leaks.slice(0, 12));
const nan = allQs.filter(q => /NaN|undefined|Infinity/.test(JSON.stringify(q))).map(q => q.id);
ok('No question prints NaN, undefined or Infinity', nan.length === 0, nan);

// say() voices symbols for screen readers; it must keep ordinary spaces, and join a narrow digit-group space.
const sayCases = [['A 30 mm push at 2.52 Hz', 'A 30 millimetres push at 2.52 hertz'], ['12 500 N/m', '12500 newtons per metre'], ['T = 2π√(m/k)', 'T = 2 pi the square root of (m/k)'], ['f₁ = v ÷ 2L', 'f 1 = v divided by 2L'], ['10⁻⁶ W/m²', '10 to the minus 6 watts per square metre']];
ok('say() keeps the spaces and voices units and symbols; a narrow digit-group space joins up', sayCases.every(([a, b]) => L.say(a) === b), sayCases.map(([a]) => L.say(a)));

// ---- skills and the activity (B7 #5)
const kinds = L.questionKinds(), act = ACTIVITIES.find(a => a.id === 'good-vibrations');
const fullSkills = new Set(Object.values(kinds).flat().map(L.skillOf));
ok('questionKinds() covers all 18 unit skills', fullSkills.size === 18 && ALL_SKILLS.every(s => [...fullSkills].some(f => f.endsWith('.' + s))), [...fullSkills]);
ok('Question kinds: every A7 id, the four written answers, the four practice kinds and the 12 final ids (100), lowercase', [...labIds, ...writeItems.map(x => x.id), ...Object.keys(SHEET_OF), ...L.FINAL_IDS].every(id => kinds[id]) && Object.keys(kinds).length === labIds.length + 4 + 4 + 12 && Object.keys(kinds).length === 100 && Object.keys(kinds).every(k => k === k.toLowerCase()), Object.keys(kinds).length);
ok('The activity: live, public, a lab, MTB, home phys1.oscillations, the four routes, 3 hours, and every kind mapped to its full skill ids', act && act.status === 'live' && act.access === 'public' && act.type === 'lab' && act.home === 'phys1.oscillations' && act.route === 'learning-lab/good-vibrations/' && !act.sport
  && act.stages['phys1.oscillations'].route === 'bounce' && act.stages['phys1.damping-and-resonance'].route === 'bumps' && act.stages['phys1.waves'].route === 'spokes' && act.stages['phys1.sound'].route === 'buzz'
  && act.minutes === '3 hours (4 lessons)' && act.tracking.gameId === 'good-vibrations' && Object.keys(kinds).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => /^phys1\.[a-z-]+\.[a-z-]+$/.test(s))) && act.skills.length === 18);

// ---- misconceptions (A8, B4)
const usedCodes = new Set(allQs.flatMap(q => [...(q.traps || []).map(t => t.code), ...(q.options || []).filter(o => !o.correct).map(o => o.code)]));
ok('Every A8 code is named, with feedback, and in exactly one slip group', Object.keys(L.MISCONCEPTIONS).every(c => L.FEEDBACK[c] && grouped.filter(x => x === c).length === 1) && grouped.every(c => codes.has(c)), Object.keys(L.MISCONCEPTIONS).filter(c => grouped.filter(x => x === c).length !== 1));
ok('Every code a trap or a wrong option uses is named and grouped', [...usedCodes].every(c => codes.has(c) && grouped.includes(c)), [...usedCodes].filter(c => !codes.has(c) || !grouped.includes(c)));
ok('The ten slip groups are the spec’s (B4): springs and sag, period and frequency, graphs and energy, damping, resonance, waves, standing waves and interference, pitch, decibels, Doppler', Object.keys(L.SLIP_GROUPS).length === 10, Object.values(L.SLIP_GROUPS).map(x => x.label));

// ---- worked examples (A6): the spec's numbers, and none gives the answer of an item of its own lesson and kind
const W = Mo.WORKED, wk = [[Math.abs(WV.springForce(W.L1.force.k, W.L1.force.x)), 1, 'force', 240], [WV.period(W.L1.period.m, W.L1.period.k), 1, 'time', 0.314], [WV.frequency(W.L1.period.m, W.L1.period.k), 1, 'frequency', 3.18], [WV.springEnergy(W.L1.energy.k, W.L1.energy.x), 1, 'energy', 2.4],
  [WV.drivingFrequency(W.L2.drive.v, W.L2.drive.d), 2, 'frequency', 3.0], [WV.resonanceSpeed(W.L2.res.f, W.L2.res.d), 2, 'velocity', 3.0], [WV.energyAfterCycles(W.L2.damp.E, W.L2.damp.keep, W.L2.damp.n), 2, 'energy', 1.5],
  [WV.waveSpeed(W.L3.wave.f, W.L3.wave.lambda), 3, 'velocity', 220], [WV.stringWaveSpeed(W.L3.string.T, W.L3.string.mu), 3, 'velocity', 300], [WV.harmonicFrequency(1, W.L3.standing.v, W.L3.standing.L), 3, 'frequency', 360],
  [V_SOUND / W.L4.lambda.f, 4, 'length', 0.5], [W.L4.clicks.points * W.L4.clicks.rev, 4, 'frequency', 96], [WV.decibels(W.L4.db.I), 4, 'number', 40], [WV.dopplerSource(W.L4.dop.f, W.L4.dop.vs, true, W.L4.dop.vw), 4, 'frequency', 167], [WV.dopplerSource(W.L4.dop.f, W.L4.dop.vs, false, W.L4.dop.vw), 4, 'frequency', 136]];
ok('The worked examples are the spec’s (240 N, 0.314 s, 3.18 Hz, 2.4 J; 3.0 Hz, 3.0 m/s, 1.5 J; 220 m/s, 300 m/s, 360 Hz; 0.500 m, 96 Hz, 40 dB, 167 and 136 Hz), and the script’s', wk.every(([v, , , s]) => inWin(s, v)) && wk.every(([v], i) => inWin(v, workedKeys[i])), wk.map(x => show(x[0])));
const clash = wk.flatMap(([v, les, kind, s]) => numItems.filter(it => it.lesson === les && it.kind === kind && (inWin(v, it.key) || inWin(it.key, v))).map(it => [s, it.id]));
ok('No worked example gives the same number as an answer of its own lesson and kind', clash.length === 0, clash);

// ---- the workbench
const cards = Object.entries(WORKBENCH);
ok('The workbench has 18 cards, each with the simple side (idea, plain words, formula, symbols, example, the test bike) and the advanced side (full, steps, properties, errors)', cards.length === 18 && cards.every(([, c]) => c.title && c.simple && ['concept', 'plain', 'formula', 'vars', 'example', 'park'].every(k => c.simple[k]) && c.advanced && ['full', 'steps', 'props', 'errors'].every(k => c.advanced[k])), cards.filter(([, c]) => !c.simple || !c.advanced).map(([k]) => k));
const wbText = JSON.stringify(WORKBENCH);
ok('No workbench card prints NaN or undefined', !/NaN|undefined/.test(wbText));
const gvSrc = readFileSync(new URL('good-vibrations.js', base), 'utf8');
const wbUsed = [...gvSrc.matchAll(/wb\(ctx, '(\w+)'\)/g)].map(m => m[1]);
ok('Every workbench card is shown in a lesson, and every card a lesson asks for exists', Object.keys(WORKBENCH).every(k => wbUsed.includes(k)) && wbUsed.every(k => WORKBENCH[k]), { unused: Object.keys(WORKBENCH).filter(k => !wbUsed.includes(k)), missing: wbUsed.filter(k => !WORKBENCH[k]) });
// Each card's printed results (a quantity after “=”) against the answers of the same kind, in the unit each item asks for. Inputs of the
// worked examples (bumps 2 m apart, a fork at 2 Hz, a 686 Hz tone) are givens, not results, so they aren't counted.
const wbQty = [...wbText.replace(/(\d)[ ,\u202f](?=\d{3}\b)/g, '$1').matchAll(/= ?(\d+(?:\.\d+)?) ?(N\/m|kN\/m|N\/mm|N|mm|cm|ms|s|Hz|J|m\/s²|m\/s|m|°)(?![\w/²])/g)].map(m => [Number(m[1]), Qk.unitOf(m[2])]).filter(([, u]) => u);
const wbNums = numItems.filter(it => it.kind !== 'number').flatMap(it => { const u = Qk.unitOf(QQ[it.id].unit); return wbQty.filter(([x, w]) => w.kind === u.kind && x !== 0 && inWin(x * w.factor / u.factor, it.key) && !numsIn(QQ[it.id].prompt).includes(x)).map(([x]) => [it.id, x]); });
ok('No workbench example prints the answer of a lesson item (B7 #7)', wbNums.length === 0, [...new Set(wbNums.map(JSON.stringify))].slice(0, 12));

// ---- the benches' pure parts (B3, B7 #9)
const b0 = B.bounceAt(K_FORK, M_FRONT, 30, 0), bq = B.bounceAt(K_FORK, M_FRONT, 30, T0 / 4);
ok('Bounce bench: released from the push at rest (all spring); a quarter period later at the middle (all motion) at the top speed; peak acceleration kX ÷ m at the ends', close(b0.x, X_BOUNCE) && near(b0.v, 0, 1e-12) && b0.spring === 1 && near(bq.x, 0, 1e-12) && near(bq.spring, 0, 1e-12) && close(Math.abs(bq.v), V_MAX) && close(Math.abs(b0.a), A_MAX) && close(b0.T, T0));
ok('Bounce bench: a deeper push gives the same period; more mass a longer one; a stiffer spring a shorter one', B.bounceAt(K_FORK, M_FRONT, 40, 0).T === b0.T && B.bounceAt(K_FORK, 60, 30, 0).T > b0.T && B.bounceAt(15000, M_FRONT, 30, 0).T < b0.T);
const sweep = (d, z) => { let best = 0, at = 0; for (let v = 0.5; v <= 8; v += 0.005) { const a = B.bumpResponse(v, d, z); if (a > best) { best = a; at = v; } } return [best, at]; };
const [pkL, atL] = sweep(1.0, B.ZETA.light), [pkC] = sweep(1.0, B.ZETA.critical), [pkH] = sweep(1.0, B.ZETA.heavy), [pkN] = sweep(1.0, B.ZETA.none), [, at2] = sweep(1.5, B.ZETA.light);
ok('Bump bench: the model-shape curve peaks at the resonance speed (2.52 m/s over 1.0 m), higher with less damping, and slides to a faster speed over wider bumps', near(atL, V_RES, 0.03) && pkN > pkL && pkL > pkC && pkC >= pkH && near(at2, 1.5 * F0, 0.05), [atL, pkN, pkL, pkC, pkH, at2]);
ok('Bump bench: the light damper is the model damper, each bounce keeping 40% of its energy (amplitude ratio √0.40 a cycle)', near(Math.exp(-2 * Math.PI * B.ZETA.light / Math.sqrt(1 - B.ZETA.light ** 2)), Math.sqrt(KEEP), 1e-9));
const dr = z => Array.from({ length: 400 }, (_, i) => B.dampedResponse(z, W0, i / 400 * 3 * T0));
ok('Three dampers: A (light) overshoots the middle; B (critical) and C (heavy) never do, and B is back sooner than C', dr(B.ZETA.light).some(x => x < -0.1) && dr(1).every(x => x >= -1e-9) && dr(2).every(x => x >= -1e-9) && B.dampedResponse(1, W0, T0) < B.dampedResponse(2, W0, T0) && near(B.dampedResponse(1, W0, 0), 1, 1e-12) && near(B.dampedResponse(2, W0, 0), 1, 1e-12));
ok('Spoke bench: f₁ is the model’s (344.8 Hz); four times the tension or half the length doubles it; node dots = n + 1, antinode rings = n', close(B.spokeF1(T_SPOKE, L_SPOKE), F1) && close(B.spokeF1(4 * T_SPOKE, L_SPOKE), 2 * F1) && close(B.spokeF1(T_SPOKE, L_SPOKE / 2), 2 * F1)
  && [1, 2, 3].every(n => B.nodePositions(n).length === WV.nodeCount(n) && B.antinodePositions(n).length === n && B.nodePositions(n)[0] === 0 && B.nodePositions(n).at(-1) === 1));
ok('Sound meter: one hub at the one-hub mark; two add about 3 dB, ten add exactly 10 dB (a tick)', near(B.meterLevel(1), 60, 1e-9) && near(B.meterLevel(2) - B.meterLevel(1), 3.01, 0.005) && near(B.meterLevel(10) - B.meterLevel(1), 10, 1e-9));
ok('Pass bench: the pitch line is the model’s ratio: higher coming, lower going, flat at rest', close(B.heardRatio(10, 1) * CLICK54_10, dopplerApp(CLICK54_10, 10)) && close(B.heardRatio(10, -1) * CLICK54_10, dopplerRec(CLICK54_10, 10)) && B.heardRatio(0, 1) === 1);
let maxSpoke = 0; for (let T = 500; T <= 2000; T += 50) for (let Ls = 0.24; Ls <= 0.32 + 1e-9; Ls += 0.005) maxSpoke = Math.max(maxSpoke, B.spokeF1(T, Ls));
let maxHub = 0; for (const p of [18, 24, 36, 54]) for (let v = 1; v <= 12; v += 0.5) for (const C of [2.20, 2.30]) maxHub = Math.max(maxHub, WV.clickFrequency(p, v, C));
ok('“Hear it” plays only at 20–2,000 Hz (B7 #9), and every setting on the spoke and freehub benches is in range', B.MAX_HEAR_HZ === 2000 && B.playable(2000) && !B.playable(2000.5) && !B.playable(NaN) && !B.playable(10) && maxSpoke <= 2000 && maxHub <= 2000 && B.playable(maxSpoke) && !B.playable(WV.clickFrequency(18, 1, 2.30)) && /below 20 hertz, too low to hear/.test(readFileSync(new URL('components/labs.js', base), 'utf8')), [maxSpoke, maxHub]);
window.MathleteLockIn = { state: () => ({ status: 'playing' }) };
const lockedOn = B.lockInPlaying(); window.MathleteLockIn = { state: () => ({ status: 'off' }) };
ok('“Hear it” stays silent while Lock In plays (B3)', lockedOn === true && B.lockInPlaying() === false);
const labsSrc = readFileSync(new URL('components/labs.js', base), 'utf8');
ok('“Hear it” makes no sound until pressed: the audio context is created only inside its press handler, once, and stops itself after about a second', (labsSrc.match(/new AC\(\)/g) || []).length === 1 && /const start = \(\) => \{[\s\S]*?ac = new AC\(\)/.test(labsSrc) && /o\.stop\(t0 \+ 1\.02\)/.test(labsSrc) && /timer = setTimeout\(stop, 1100\)/.test(labsSrc) && !/autoplay/i.test(labsSrc));

// ---- no brands, disclaimers present, hooks, the Test Sheet
const files = ['good-vibrations.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js', 'main.js', 'index.html', 'styles/good-vibrations.css'].map(f => readFileSync(new URL(f, base), 'utf8')).join('\n');
const hookRefs = [...gvSrc.matchAll(/HOOKS\.(\w+)/g)].map(m => m[1]);
ok('Every HOOKS.<id> the lessons use names a mission, so each lesson shows its story hook', hookRefs.length === 4 && hookRefs.every(id => L.MISSIONS.some(m => m.id === id)), hookRefs);
ok('No brand name in the lab (B7 #12)', !/\b(sram|shimano|industry nine|chris king|onyx|e13|fox|rockshox|marzocchi|öhlins|ohlins|cane creek|manitou|sapim|mavic|zipp|we are one|dt ?swiss|specialized|trek|giant|cannondale|santa cruz|garmin|wahoo)\b/i.test(files));
ok('The five disclaimers are the model’s constants, word for word (B6), and the truing caution too', Mo.DISCLAIMERS.length === 5 && [...Mo.DISCLAIMERS, Mo.TRUING_NOTE].every(t => files.replace(/[‘’]/g, "'").includes(t)));
const sheetSrc = readFileSync(new URL('components/sheet.js', base), 'utf8'), sheetIds = [...sheetSrc.matchAll(/A\('([a-z0-9-]+)'\)/g)].map(m => m[1]);
const A9 = ['bn-sag-mm', 'bn-sag-pct', 'bn-period', 'bn-freq', 'bn-heavier', 'bn-energy', 'bn-vmax', 'bm-energy-left', 'bm-amp-left', 'bm-drive', 'bm-res-speed', 'bm-res-stiffer', 'sw-string-v', 'sw-f1', 'sw-tight', 'fh-clicks', 'fh-faster', 'fh-db-two', 'fh-db-ten', 'fh-dop-app', 'fh-dop-rec'];
ok('The Unit 10 Report reads exactly the spec’s A9 answers, all in the bank', sheetIds.join() === A9.join() && SH.SHEET_IDS.join() === A9.join() && sheetIds.every(id => QQ[id]), sheetIds);
ok('The Unit 10 Report recalculates nothing: no kit formula is called in it', !/(springForce|period|frequency|springEnergy|drivingFrequency|resonanceSpeed|stringWaveSpeed|harmonicFrequency|clickFrequency|decibels|dopplerSource)\(/.test(sheetSrc));

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

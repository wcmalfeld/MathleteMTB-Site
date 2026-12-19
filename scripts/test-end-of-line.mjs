#!/usr/bin/env node
// Tests for Electricity and Magnetism (learning-lab/end-of-line/, Mathlete MTB, Physics Unit 11), against the
// approved spec (lesson-specifications/approved/physics/physics-u11-electricity-magnetism-and-the-e-mtb.md).
//  - Part 1 is the spec's A10.1 script: every electrical formula written out here, independently of the kit's
//    electric.js, with every item's key and traps, the Engineer benches and challenge, the practice sheets, the
//    final's four rounds, the worked examples and the brief's numbers.
//  - Part 2 compares the lab with it (the lab computes through electric.js): the model; every lesson item, bench
//    item and challenge part accepts the key (typed with its unit, and at three figures) and rejects each trap with
//    its code; every sheet of every practice space and every final round likewise; units (B7 #3); the kind
//    examples accept no answer; no hint prints its answer and no answer is a number in its own prompt (B7 #7); "an"
//    before 8, 11, 18 and 80 (B7 #11); the 23 skills (B7 #5); misconception codes named and grouped (B4); the
//    worked examples; the workbench; the unlock table and the gates (B3); brands, workaround words and the five
//    disclaimers (B6); the report; the plain names; the media spaces.
//   node scripts/test-end-of-line.mjs   (add -v to list every check)
const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const C = await import(root + '/learning-lab/lesson-kit/circular.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                         // 9.8 m/s²
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };

// ================================================================ Part 1: the spec's A10.1 script
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const sind = d => Math.sin(d * Math.PI / 180);

// ---------------- facts (brief F#) ----------------
const kC = 8.99e9;            // N·m²/C² (F5)
const E_CH = 1.60e-19;        // C, electron charge magnitude (F5); also 1 eV = 1.60e-19 J (F8)
const MU0 = 4 * Math.PI * 1e-7; // T·m/A (F22)
const C_LIGHT = 3.00e8;       // m/s (F37)
const H_EV = 4.14e-15;        // eV·s (F38)
const RHO_CU = 1.72e-8, RHO_AL = 2.65e-8;   // Ω·m at 20 °C (F13)
const GUN_V = 100e3, GUN_I = 100e-6;        // the gun's output rating (F4)
const CELL_V = 3.6, CELL_AH = 4.2, CELL_G = 70;   // a real cell's ratings, used as the model cell (F10, A2)
const REAL = { V: 36, Ah: 13.4, Wh: 480, P: 4 };  // a real 10S4P pack (F11)
const RATED_W = 250;          // EU rated continuous (F27)
const CUT_KMH = 25;           // EU cut-off (F27)
const US_MPH = 20;            // US definition (F28)
const CIRC = 2.326;           // m, 29 × 2.3 (F26)
const DYN_V = 6, DYN_W = 3;   // hub dynamo rating (F34)
const BLE_LO = 2.402e9, BLE_HI = 2.480e9, BLE_STEP = 2e6;   // (F35)
const GPS_L1 = 1575.42e6;     // (F36)

// ---------------- model values (A#, and this spec) ----------------
const S = 10, P = 5;                          // 10S5P (A3)
const R_CELL = 0.020;                         // Ω (A4)
const L_CABLE = 1.0, A_THICK = 2.5e-6, A_THIN = 0.5e-6;   // m, m² (A5)
const PEAK_W = 600;                           // W (A6)
const M_RIDE = 100, V_CLIMB = 3.0, GRADE = 0.15, EFF = 0.80;   // (A7, A8)
const WH_PER_KM = 20;                         // (A9)
const DESCENT = 300;                          // m (A10)
const Q1 = 2.0e-12, Q2 = 3.0e-12, R_GRAIN = 1.0e-3;   // spec: grains of 2.0 and 3.0 pC, 1.0 mm apart (A1)
const E_TIP = 2.0e5;                          // N/C, model field near the gun tip (spec)
const COIL = { N: 50, A: 20e-4, B: 0.80, side: 0.050 };   // model motor coil (spec)
const I_COIL = 15;                            // A (spec)
const GEN = { N: 200, A: 2.0e-3, B: 0.25, w: 40 };       // model generator coil (spec)
const BACK = { V: 36, emf: 32, R: 0.50 };     // model back-emf case (spec)
const LED_NM = 450, BLE_MID = 2.44e9;         // (A12)

// ---------------- formulas ----------------
const coulomb = (q1, q2, r) => kC * q1 * q2 / (r * r);          // F5
const fieldPoint = (q, r) => kC * q / (r * r);                  // F6
const energyQV = (q, V) => q * V;                               // F8
const currentQt = (Q, t) => Q / t;                              // F9
const ahToC = Ah => Ah * 3600;
const ohmI = (V, R) => V / R, ohmV = (I, R) => I * R, ohmR = (V, I) => V / I;   // F12
const wireR = (rho, L, A) => rho * L / A;                       // F13
const series = (...R) => R.reduce((s, r) => s + r, 0);          // F14
const parallel = (...R) => 1 / R.reduce((s, r) => s + 1 / r, 0);
const packOf = (s, p) => ({ V: CELL_V * s, Ah: CELL_AH * p, Wh: CELL_V * s * CELL_AH * p, cells: s * p, kg: s * p * CELL_G / 1000, r: R_CELL * s / p });   // F15 (r)
const terminal = (emf, I, r) => emf - I * r;                    // F15
const pIV = (I, V) => I * V, pI2R = (I, R) => I * I * R, pV2R = (V, R) => V * V / R;   // F16
const whToJ = Wh => Wh * 3600;
const climbPower = (m, v, grade) => m * g * v * sind(C.bankAngleOfGrade(grade));      // U4/U7 method, θ = tan⁻¹ grade
const wireB = (I, r) => MU0 * I / (2 * Math.PI * r);            // F22
const wireF = (I, L, B, deg = 90) => I * L * B * sind(deg);    // F20
const coilTorque = (N, I, A, B, deg = 90) => N * I * A * B * sind(deg);   // F21
const faraday = (N, dPhi, dt) => N * dPhi / dt;                 // F30 (size)
const genPeak = (N, A, B, w) => N * A * B * w;                  // F31
const motorI = (V, emf, R) => (V - emf) / R;                    // F32 (back emf opposes the supply)
const lambda = f => C_LIGHT / f;                                // F37
const freqOf = lam => C_LIGHT / lam;
const photonEv = f => H_EV * f;                                 // F38
const pulseHz = (v, circ) => v / circ;                          // A11
const kmh = x => x / 3.6, mph = x => x * 0.44704;

// ---------------- the model's numbers ----------------
const PACK = packOf(S, P);
const I_PEAK = PEAK_W / PACK.V, I_RATED = RATED_W / PACK.V;
const R_THICK = wireR(RHO_CU, L_CABLE, A_THICK), R_THIN = wireR(RHO_CU, L_CABLE, A_THIN);
const P_CLIMB = climbPower(M_RIDE, V_CLIMB, GRADE), P_ELEC = RATED_W / EFF, I_CLIMB = P_ELEC / PACK.V;
const E_DESC_J = M_RIDE * g * DESCENT, E_DESC_WH = E_DESC_J / 3600;
const F_PULSE = pulseHz(kmh(CUT_KMH), CIRC);
const F_LED = freqOf(LED_NM * 1e-9), EV_LED = photonEv(F_LED);

ok('model: pack 36 V, 21 Ah, 756 Wh, 50 cells, 3.5 kg', PACK.V === 36 && Math.abs(PACK.Ah - 21) < 1e-9 && Math.abs(PACK.Wh - 756) < 1e-9 && PACK.cells === 50 && Math.abs(PACK.kg - 3.5) < 1e-9);
ok('model: pack charge 75,600 C', Math.abs(ahToC(PACK.Ah) - 75600) < 1e-6);
ok('model: pack energy 2.72 MJ', Math.abs(whToJ(PACK.Wh) - 2.7216e6) < 1);
ok('model: pack internal resistance 0.040 Ω', Math.abs(PACK.r - 0.040) < 1e-12);
ok('model: the real pack agrees: 36 × 13.4 ≈ 480 Wh (F11)', inWin(REAL.V * REAL.Ah, REAL.Wh));
ok('model: peak current under the real pack\'s 18 A continuous rating (F11, context)', I_PEAK < 18);
ok('model: 756 Wh beside real 360–800 Wh batteries (F17)', PACK.Wh >= 360 && PACK.Wh <= 800);
ok('model: climb 436 W in all, motor share 250 W below it', Math.abs(P_CLIMB - 436.1) < 0.1 && RATED_W < P_CLIMB);
ok('model: energy check at peak: emf·I = terminal·I + I²r', Math.abs(PACK.V * I_PEAK - (terminal(PACK.V, I_PEAK, PACK.r) * I_PEAK + pI2R(I_PEAK, PACK.r))) < 1e-9);
ok('model: regeneration ceiling ≈ 11% of the pack', Math.abs(E_DESC_WH / PACK.Wh * 100 - 10.8) < 0.05);
ok('model: LED photon inside the visible 1.63–3.26 eV (F38)', EV_LED > 1.63 && EV_LED < 3.26);
ok('model: 450 nm inside visible 400–750 nm (F37)', LED_NM > 400 && LED_NM < 750);
ok('model: BLE has 40 channels 2 MHz apart (F35)', Math.round((BLE_HI - BLE_LO) / BLE_STEP) + 1 === 40);
ok('model: BLE mid-band inside the band', BLE_MID > BLE_LO && BLE_MID < BLE_HI);
ok('model: OpenStax Ex 18.1, 8.19e-8 N (F5)', Math.abs(coulomb(E_CH, E_CH, 0.530e-10) - 8.19e-8) < 0.01e-8);
ok('model: OpenStax Ex 22.4, 1.50 N (F20)', Math.abs(wireF(20.0, 0.0500, 1.50) - 1.50) < 1e-9);
ok('model: OpenStax Ex 23.1, 22.6 mV (F30)', Math.abs(faraday(1, (0.250 - 0.0500) * Math.PI * 0.0600 ** 2, 0.100) * 1000 - 22.6) < 0.05);
ok('model: OpenStax Ex 23.4, about 206 V (F31)', Math.abs(genPeak(200, Math.PI * 0.0500 ** 2, 1.25, 104.7) - 206) < 0.5);
ok('model: OpenStax Ex 21.1–21.2 (F14)', Math.abs(series(1, 6, 13) - 20) < 1e-9 && Math.abs(12 / 20 - 0.6) < 1e-9 && Math.abs(parallel(1, 6, 13) - 0.804) < 0.001);
ok('model: OpenStax Ex 20.1, 180 A (F9)', currentQt(720, 4.00) === 180);
ok('model: the motor torque is a model coil, under the 85 N·m crank figure of U7', coilTorque(COIL.N, I_COIL, COIL.A, COIL.B) < 85);

// ---------------- the question bank (A7) ----------------
// kind: a quantity kind (with the unit the box asks in) or 'number'; key in that unit; traps in that unit.
const Q = [];
const q = (id, lesson, skill, kind, unit, key, traps = []) => Q.push({ id, lesson, skill, kind, unit, key, traps });
const ch = (id, lesson, skill, opts = 4) => Q.push({ id, lesson, skill, kind: 'choice', opts });
const wr = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'written' });
const nN = F => F * 1e9, mOhm = R => R * 1e3, uT = B => B * 1e6, mV = V => V * 1e3;

// Lesson 1: Paint Booth (electric-charge-and-field)
ch('pt-gun-charge', 1, 'charge');
ch('pt-like', 1, 'charge');
q('pt-electrons', 1, 'charge', 'number', 'million', Q2 / E_CH / 1e6, [[Q2 * E_CH * 1e6, 'multiplied'], [Q2 / E_CH / 1e7, 'power-slip']]);
q('pt-force', 1, 'coulombs-law', 'force', 'nN', nN(coulomb(Q1, Q2, R_GRAIN)), [[nN(kC * Q1 * Q2 / R_GRAIN), 'forgot-square'], [nN(kC * Q1 * Q2 / 1), 'mm-not-m'], [8.99, 'k-for-f']]);
q('pt-double', 1, 'coulombs-law', 'force', 'nN', nN(coulomb(Q1, Q2, 2 * R_GRAIN)), [[nN(coulomb(Q1, Q2, R_GRAIN)) / 2, 'linear-distance'], [nN(coulomb(Q1, Q2, R_GRAIN)), 'same-value']]);
ch('pt-charge-double', 1, 'coulombs-law');
q('pt-field-calc', 1, 'electric-field', 'electric field', 'kN/C', fieldPoint(Q2, R_GRAIN) / 1e3, [[kC * Q2 / R_GRAIN / 1e3, 'forgot-square'], [fieldPoint(Q2, R_GRAIN), 'kilo-slip']]);
q('pt-field-force', 1, 'electric-field', 'force', 'nN', nN(Q1 * E_TIP), [[nN(E_TIP / Q1), 'divided'], [nN(Q1 * E_TIP) / 1000, 'kilo-slip']]);
ch('pt-field-lines', 1, 'electric-field');
ch('pt-field-dir', 1, 'electric-field');
ch('pt-volt-def', 1, 'potential-difference');
q('pt-energy', 1, 'potential-difference', 'energy', 'J', energyQV(2.5, 36), [[36 / 2.5, 'divided'], [36, 'same-value']]);
q('pt-big-energy', 1, 'potential-difference', 'energy', 'MJ', energyQV(40000, 36) / 1e6, [[40000 / 36 / 1e6, 'divided'], [energyQV(40000, 36) / 1e3, 'kilo-slip']]);
ch('pt-electron', 1, 'potential-difference');
wr('pt-write', 1, 'electric-field');
q('kc-pt-1', 1, 'coulombs-law', 'force', 'nN', nN(coulomb(5e-12, 2e-12, 2e-3)), [[nN(kC * 10e-24 / 2e-3), 'forgot-square']]);
ch('kc-pt-2', 1, 'charge');
q('kc-pt-3', 1, 'electric-field', 'electric field', 'kN/C', 9.0e-7 / 3.0e-12 / 1e3, [[9.0e-7 * 3.0e-12, 'multiplied']]);
q('kc-pt-4', 1, 'potential-difference', 'energy', 'J', energyQV(4.0, 3.6), [[3.6 / 4.0, 'divided']]);

// Lesson 2: The Harness (ohms-law)
ch('hn-current-def', 2, 'current');
q('hn-current', 2, 'current', 'current', 'A', currentQt(90, 6.0), [[90 * 6.0, 'multiplied'], [6.0 / 90, 'inverted-ratio']]);
q('hn-ah-c', 2, 'current', 'charge', 'C', ahToC(PACK.Ah), [[PACK.Ah * 60, 'minutes-not-hours'], [PACK.Ah, 'same-value']]);
q('hn-time', 2, 'current', 'time', 'h', ahToC(PACK.Ah) / 10.5 / 3600, [[ahToC(PACK.Ah) * 10.5 / 3600, 'multiplied'], [10.5 / ahToC(PACK.Ah) / 3600, 'inverted-ratio']]);
q('hn-ohm-i', 2, 'ohms-law', 'current', 'A', ohmI(36, 18), [[36 * 18, 'multiplied'], [18 / 36, 'inverted-ratio']]);
q('hn-ohm-r', 2, 'ohms-law', 'resistance', 'Ω', ohmR(12, 1.5), [[12 * 1.5, 'multiplied'], [1.5 / 12, 'inverted-ratio']]);
ch('hn-ohmic', 2, 'ohms-law');
q('hn-res-thick', 2, 'resistance', 'resistance', 'mΩ', mOhm(R_THICK), [[mOhm(RHO_CU * L_CABLE / 2.5), 'mm2-not-m2'], [mOhm(RHO_CU * A_THICK / L_CABLE) , 'inverted-ratio']]);
q('hn-ohm-v', 2, 'ohms-law', 'voltage', 'mV', mV(ohmV(I_PEAK, R_THICK)), [[mV(I_PEAK / R_THICK), 'divided'], [mV(I_PEAK * mOhm(R_THICK)), 'milli-slip']]);
q('hn-res-thin', 2, 'resistance', 'resistance', 'mΩ', mOhm(R_THIN), [[mOhm(R_THICK) / 5, 'inverse-area'], [mOhm(R_THICK), 'same-value']]);
ch('hn-res-why', 2, 'resistance');
q('hn-res-al', 2, 'resistance', 'resistance', 'mΩ', mOhm(wireR(RHO_AL, L_CABLE, A_THICK)), [[mOhm(R_THICK), 'same-value'], [mOhm(RHO_AL * L_CABLE / 2.5), 'mm2-not-m2']]);
ch('hn-res-hot', 2, 'resistance');
q('hn-res-long', 2, 'resistance', 'resistance', 'mΩ', mOhm(wireR(RHO_CU, 2.0, A_THICK)), [[mOhm(R_THICK) / 2, 'inverse-length'], [mOhm(R_THICK) * 4, 'squared-length']]);
wr('hn-write', 2, 'resistance');
q('kc-hn-1', 2, 'current', 'current', 'A', currentQt(300, 25), [[300 * 25, 'multiplied']]);
q('kc-hn-2', 2, 'ohms-law', 'voltage', 'V', ohmV(2.5, 12), [[12 / 2.5, 'divided']]);
ch('kc-hn-3', 2, 'resistance');
q('kc-hn-4', 2, 'ohms-law', 'resistance', 'Ω', ohmR(24, 0.50), [[24 * 0.50, 'multiplied']]);

// Lesson 3: Pack Room (circuits)
q('pk-real-wh', 3, 'battery-pack', 'energy', 'Wh', REAL.V * REAL.Ah, [[REAL.Ah / REAL.V, 'divided'], [REAL.V + REAL.Ah, 'added']]);
q('pk-real-cell', 3, 'battery-pack', 'charge', 'Ah', REAL.Ah / REAL.P, [[REAL.Ah * REAL.P, 'multiplied'], [REAL.Ah / 10, 'series-for-parallel']]);
q('pk-v', 3, 'battery-pack', 'voltage', 'V', PACK.V, [[CELL_V, 'parallel-for-series'], [CELL_V * 50, 'all-cells']]);
q('pk-ah', 3, 'battery-pack', 'charge', 'Ah', PACK.Ah, [[CELL_AH, 'series-for-parallel'], [CELL_AH * 50, 'all-cells']]);
q('pk-wh', 3, 'battery-pack', 'energy', 'Wh', PACK.Wh, [[CELL_V * PACK.Ah, 'forgot-series'], [PACK.V * CELL_AH, 'forgot-parallel']]);
q('pk-mass', 3, 'battery-pack', 'mass', 'kg', PACK.kg, [[S * CELL_G / 1000, 'forgot-parallel'], [PACK.kg * 1000, 'g-not-kg']]);
q('pk-ser-req', 3, 'equivalent-resistance', 'resistance', 'Ω', series(4.0, 8.0), [[parallel(4.0, 8.0), 'parallel-for-series']]);
q('pk-ser-i', 3, 'series', 'current', 'A', 36 / series(4.0, 8.0), [[36 / 4 + 36 / 8, 'sum-currents'], [36 / 4, 'one-resistor']]);
q('pk-ser-v', 3, 'series', 'voltage', 'V', 36 / series(4.0, 8.0) * 8.0, [[36, 'full-voltage'], [36 / series(4.0, 8.0) * 4.0, 'wrong-resistor']]);
q('pk-par-req', 3, 'equivalent-resistance', 'resistance', 'Ω', parallel(12, 6.0), [[series(12, 6.0), 'series-for-parallel'], [1 / 12 + 1 / 6, 'forgot-invert']]);
ch('pk-par-v', 3, 'parallel');
q('pk-par-i', 3, 'parallel', 'current', 'A', 36 / 12, [[36 / 6.0, 'wrong-branch'], [36 / parallel(12, 6), 'total-for-branch']]);
q('pk-par-total', 3, 'parallel', 'current', 'A', 36 / 12 + 36 / 6.0, [[36 / series(12, 6), 'series-for-parallel'], [36 / 6.0, 'one-branch']]);
ch('pk-smaller', 3, 'equivalent-resistance');
q('pk-int-r', 3, 'battery-pack', 'resistance', 'mΩ', mOhm(PACK.r), [[mOhm(R_CELL * 50), 'all-series'], [mOhm(R_CELL * S), 'forgot-parallel'], [mOhm(R_CELL * P / S), 'inverted-ratio']]);
q('pk-sag', 3, 'battery-pack', 'voltage', 'V', terminal(PACK.V, I_PEAK, PACK.r), [[PACK.V + I_PEAK * PACK.r, 'added-sag'], [I_PEAK * PACK.r, 'sag-for-v']]);
q('pk-cell-i', 3, 'parallel', 'current', 'A', I_PEAK / P, [[I_PEAK / S, 'series-splits-current'], [I_PEAK / 50, 'all-cells']]);
wr('pk-write', 3, 'battery-pack');
q('kc-pk-1', 3, 'equivalent-resistance', 'resistance', 'Ω', series(6.0, 9.0), [[parallel(6.0, 9.0), 'parallel-for-series']]);
q('kc-pk-2', 3, 'equivalent-resistance', 'resistance', 'Ω', parallel(10, 15), [[series(10, 15), 'series-for-parallel']]);
q('kc-pk-3', 3, 'battery-pack', 'voltage', 'V', CELL_V * 14, [[CELL_V, 'parallel-for-series']]);
ch('kc-pk-4', 3, 'parallel');

// Lesson 4: Power Budget (electrical-power)
q('pw-rated-i', 4, 'electric-power', 'current', 'A', I_RATED, [[RATED_W * PACK.V, 'multiplied'], [PACK.V / RATED_W, 'inverted-ratio']]);
q('pw-peak-i', 4, 'electric-power', 'current', 'A', I_PEAK, [[PEAK_W * PACK.V, 'multiplied'], [PACK.V / PEAK_W, 'inverted-ratio']]);
q('pw-pack-heat', 4, 'electric-power', 'power', 'W', pI2R(I_PEAK, PACK.r), [[I_PEAK * PACK.r, 'forgot-square'], [I_PEAK * I_PEAK / PACK.r, 'divided']]);
q('pw-cable-thick', 4, 'electric-power', 'power', 'W', pI2R(I_PEAK, R_THICK), [[I_PEAK * R_THICK * 1000, 'forgot-square'], [pI2R(I_PEAK, R_THICK) * 1000, 'milli-slip']]);
q('pw-cable-thin', 4, 'electric-power', 'power', 'W', pI2R(I_PEAK, R_THIN), [[pI2R(I_PEAK, R_THICK), 'same-value'], [pI2R(I_PEAK, R_THICK) / 5, 'inverse-area']]);
ch('pw-where', 4, 'electric-power');
q('pw-wh-j', 4, 'watt-hours', 'energy', 'MJ', whToJ(PACK.Wh) / 1e6, [[PACK.Wh * 60 / 1e6, 'minutes-not-hours'], [PACK.Wh / 3600 / 1e6 * 1e6, 'divided']]);
q('pw-kwh', 4, 'watt-hours', 'energy', 'kWh', PACK.Wh * 10 / 1000, [[PACK.Wh * 10, 'kilo-slip'], [PACK.Wh / 1000, 'one-day']]);
q('pw-ah', 4, 'watt-hours', 'charge', 'Ah', 500 / 36, [[500 * 36, 'multiplied'], [36 / 500, 'inverted-ratio']]);
q('pw-range', 4, 'range', 'length', 'km', PACK.Wh / WH_PER_KM, [[PACK.Wh * WH_PER_KM, 'multiplied'], [WH_PER_KM / PACK.Wh, 'inverted-ratio']]);
ch('pw-range-why', 4, 'range');
q('pw-runtime', 4, 'range', 'time', 'h', PACK.Wh / RATED_W, [[PACK.Wh * RATED_W, 'multiplied'], [PACK.Wh / PEAK_W, 'peak-for-rated']]);
q('pw-climb-mech', 4, 'motor-climb', 'power', 'W', P_CLIMB, [[M_RIDE * g * V_CLIMB * GRADE, 'tan-for-sin'], [M_RIDE * g * V_CLIMB, 'forgot-grade']]);
q('pw-rider', 4, 'motor-climb', 'power', 'W', P_CLIMB - RATED_W, [[P_CLIMB, 'same-value'], [P_CLIMB + RATED_W, 'added']]);
q('pw-motor-elec', 4, 'motor-climb', 'power', 'W', P_ELEC, [[RATED_W * EFF, 'efficiency-backwards'], [RATED_W, 'same-value']]);
q('pw-motor-i', 4, 'motor-climb', 'current', 'A', I_CLIMB, [[I_RATED, 'forgot-efficiency'], [P_ELEC * PACK.V, 'multiplied']]);
q('pw-charge-750', 4, 'watt-hours', 'power', 'W', 750 / 6, [[750 * 6, 'multiplied'], [6 / 750, 'inverted-ratio']]);
q('pw-charge-500', 4, 'watt-hours', 'power', 'W', 500 / 3, [[500 * 3, 'multiplied'], [500 / 6, 'wrong-time']]);
q('pw-charge-fast', 4, 'watt-hours', 'power', 'W', 250 / 1, [[500 / 3, 'average-for-first'], [500, 'whole-battery']]);
wr('pw-write', 4, 'motor-climb');
q('kc-pw-1', 4, 'electric-power', 'power', 'W', pI2R(2.0, 6.0), [[2.0 * 6.0, 'forgot-square']]);
q('kc-pw-2', 4, 'watt-hours', 'energy', 'kJ', whToJ(2.5) / 1000, [[2.5 * 60 / 1000, 'minutes-not-hours']]);
q('kc-pw-3', 4, 'range', 'length', 'km', 600 / 15, [[600 * 15, 'multiplied']]);
q('kc-pw-4', 4, 'motor-climb', 'power', 'W', 180 / 0.75, [[180 * 0.75, 'efficiency-backwards']]);

// Lesson 5: Motor Bench (magnetism-and-induction)
ch('mt-rhr', 5, 'magnetic-field');
q('mt-cable-b', 5, 'magnetic-field', 'magnetic field', 'μT', uT(wireB(I_PEAK, 0.010)), [[uT(MU0 * I_PEAK / 0.010), 'forgot-2pi'], [uT(wireB(I_PEAK, 1.0)), 'cm-not-m']]);
q('mt-cable-2cm', 5, 'magnetic-field', 'magnetic field', 'μT', uT(wireB(I_PEAK, 0.020)), [[uT(wireB(I_PEAK, 0.010)) / 4, 'inverse-square'], [uT(wireB(I_PEAK, 0.010)), 'same-value']]);
q('mt-sensor-hz', 5, 'magnetic-field', 'frequency', 'Hz', F_PULSE, [[CUT_KMH / CIRC, 'kmh-not-ms'], [kmh(CUT_KMH) * CIRC, 'multiplied']]);
q('mt-sensor-t', 5, 'magnetic-field', 'time', 'ms', 1000 / F_PULSE, [[F_PULSE * 1000 / 1000, 'same-value'], [1000 * CIRC / CUT_KMH, 'kmh-not-ms']]);
ch('mt-honest', 5, 'magnetic-field');
q('mt-force', 5, 'motor-principle', 'force', 'mN', wireF(I_COIL, COIL.side, COIL.B) * 1000, [[I_COIL * COIL.side / COIL.B * 1000, 'divided'], [I_COIL * 5.0 * COIL.B * 1000, 'cm-not-m']]);
q('mt-force-angle', 5, 'motor-principle', 'force', 'mN', wireF(I_COIL, COIL.side, COIL.B, 30) * 1000, [[I_COIL * COIL.side * COIL.B * Math.cos(Math.PI / 6) * 1000, 'cos-for-sin'], [wireF(I_COIL, COIL.side, COIL.B) * 1000, 'same-value']]);
q('mt-torque', 5, 'motor-principle', 'torque', 'N·m', coilTorque(COIL.N, I_COIL, COIL.A, COIL.B), [[coilTorque(COIL.N, I_COIL, 20, COIL.B), 'cm2-not-m2'], [coilTorque(1, I_COIL, COIL.A, COIL.B), 'forgot-turns']]);
ch('mt-switch', 5, 'motor-principle');
ch('mt-brushless', 5, 'motor-principle');
q('mt-faraday', 5, 'induction', 'voltage', 'mV', mV(faraday(100, 4.0e-5, 0.010)), [[mV(faraday(1, 4.0e-5, 0.010)), 'forgot-turns'], [mV(100 * 4.0e-5 * 0.010), 'multiplied']]);
ch('mt-faraday-slow', 5, 'induction');
ch('mt-lenz', 5, 'induction');
q('mt-backemf', 5, 'induction', 'current', 'A', motorI(BACK.V, BACK.emf, BACK.R), [[BACK.V / BACK.R, 'forgot-back-emf'], [(BACK.V + BACK.emf) / BACK.R, 'added-emf']]);
ch('mt-start', 5, 'induction');
q('mt-gen-peak', 5, 'generators', 'voltage', 'V', genPeak(GEN.N, GEN.A, GEN.B, GEN.w), [[genPeak(GEN.N, GEN.A, GEN.B, 1), 'forgot-omega'], [genPeak(GEN.N, GEN.A, GEN.B, GEN.w / (2 * Math.PI)), 'f-for-omega']]);
ch('mt-gen-double', 5, 'generators');
q('mt-dynamo-i', 5, 'generators', 'current', 'mA', DYN_W / DYN_V * 1000, [[DYN_W * DYN_V * 1000, 'multiplied'], [DYN_V / DYN_W * 1000, 'inverted-ratio']]);
q('mt-dynamo-r', 5, 'generators', 'resistance', 'Ω', DYN_V ** 2 / DYN_W, [[DYN_V / DYN_W, 'forgot-square'], [DYN_W / DYN_V ** 2, 'inverted-ratio']]);
q('mt-regen-wh', 5, 'generators', 'energy', 'Wh', E_DESC_WH, [[E_DESC_J, 'joules-for-wh'], [M_RIDE * DESCENT / 3600, 'forgot-g']]);
q('mt-regen-pct', 5, 'generators', 'number', '%', E_DESC_WH / PACK.Wh * 100, [[E_DESC_WH / PACK.Wh, 'forgot-100'], [PACK.Wh / E_DESC_WH, 'ratio-upside-down']]);
ch('mt-regen-claim', 5, 'generators');
wr('mt-write', 5, 'generators');
q('kc-mt-1', 5, 'magnetic-field', 'magnetic field', 'μT', uT(wireB(20, 0.050)), [[uT(MU0 * 20 / 0.050), 'forgot-2pi']]);
q('kc-mt-2', 5, 'motor-principle', 'force', 'mN', wireF(8.0, 0.10, 0.50) * 1000, [[8.0 * 0.10 / 0.50 * 1000, 'divided']]);
ch('kc-mt-3', 5, 'induction');
ch('kc-mt-4', 5, 'generators');

// Lesson 6: Radio Check (electromagnetic-waves)
ch('rd-order', 6, 'spectrum');
ch('rd-band', 6, 'spectrum');
q('rd-ble-lambda', 6, 'em-wave-speed', 'length', 'cm', lambda(BLE_MID) * 100, [[C_LIGHT / 2.44 * 100, 'ghz-not-hz'], [BLE_MID / C_LIGHT * 100, 'inverted-ratio']]);
q('rd-gps-lambda', 6, 'em-wave-speed', 'length', 'cm', lambda(GPS_L1) * 100, [[C_LIGHT / 1575.42 * 100, 'mhz-not-hz'], [GPS_L1 / C_LIGHT * 100, 'inverted-ratio']]);
q('rd-led-f', 6, 'em-wave-speed', 'frequency', 'THz', F_LED / 1e12, [[C_LIGHT / LED_NM / 1e12, 'nm-not-m'], [LED_NM * 1e-9 / C_LIGHT / 1e12, 'inverted-ratio']]);
ch('rd-same-speed', 6, 'em-wave-speed');
q('rd-photon', 6, 'wave-particle', 'energy', 'eV', EV_LED, [[H_EV * F_LED / 1e12, 'thz-not-hz'], [H_EV / F_LED, 'divided']]);
ch('rd-in-range', 6, 'wave-particle');
ch('rd-red-blue', 6, 'wave-particle');
ch('rd-which-model', 6, 'wave-particle');
q('rd-ble-photon', 6, 'wave-particle', 'energy', 'μeV', photonEv(BLE_MID) * 1e6, [[photonEv(2.44) * 1e6, 'ghz-not-hz'], [photonEv(BLE_MID) * 1e3, 'micro-slip']]);
q('rd-channels', 6, 'em-devices', 'number', 'channels', Math.round((BLE_HI - BLE_LO) / BLE_STEP) + 1, [[(BLE_HI - BLE_LO) / BLE_STEP, 'fencepost']]);
ch('rd-hop', 6, 'em-devices');
ch('rd-gps-device', 6, 'em-devices');
ch('rd-energy-device', 6, 'em-devices');
wr('rd-write', 6, 'em-devices');
q('kc-rd-1', 6, 'em-wave-speed', 'length', 'cm', lambda(900e6) * 100, [[C_LIGHT / 900 * 100, 'mhz-not-hz']]);
ch('kc-rd-2', 6, 'spectrum');
q('kc-rd-3', 6, 'wave-particle', 'energy', 'eV', photonEv(freqOf(500e-9)), [[photonEv(freqOf(500e-9)) / 1e12, 'thz-not-hz']]);
ch('kc-rd-4', 6, 'em-devices');

// ---------------- Engineer benches (optional) and the Engineer challenge ----------------
const E = [];
const e = (id, lesson, skill, kind, unit, key, traps = []) => E.push({ id, lesson, skill, kind, unit, key, traps });
// L1
{ const qa = 2.0e-12, qt = 1.0e-12, xA = 0, xB = 2.0e-3, x = 0.5e-3;
  const net = coulomb(qa, qt, x - xA) - coulomb(qa, qt, xB - x);
  e('e-pt-net', 1, 'coulombs-law', 'force', 'nN', nN(net), [[nN(coulomb(qa, qt, x - xA) + coulomb(qa, qt, xB - x)), 'added-opposing'], [nN(coulomb(qa, qt, x - xA)), 'one-neighbour']]); }
{ // E = 0 between +1 pC and +4 pC, 3.0 mm apart: x²/(3−x)² = 1/4 → x = 1.0 mm from the 1 pC grain
  const d = 3.0, ratio = 4; const x = d / (1 + Math.sqrt(ratio));
  ok('e-pt-zero: fields cancel', Math.abs(fieldPoint(1e-12, x * 1e-3) - fieldPoint(4e-12, (d - x) * 1e-3)) < 1e-6);
  e('e-pt-zero', 1, 'electric-field', 'length', 'mm', x, [[d / (1 + ratio), 'forgot-root'], [d - x, 'wrong-side']]); }
e('e-pt-gun-electrons', 1, 'charge', 'number', '× 10¹⁴ per second', GUN_I / E_CH / 1e14, [[GUN_I * E_CH, 'multiplied'], [GUN_V / E_CH / 1e14, 'volt-for-amp']]);
// L2
e('e-hn-al-area', 2, 'resistance', 'area', 'mm²', A_THICK * RHO_AL / RHO_CU * 1e6, [[A_THICK * RHO_CU / RHO_AL * 1e6, 'inverted-ratio'], [2.5, 'same-value']]);
e('e-hn-drop-pct', 2, 'ohms-law', 'number', '%', ohmV(I_PEAK, R_THIN) / PACK.V * 100, [[ohmV(I_PEAK, R_THIN) / PACK.V, 'forgot-100'], [ohmV(I_PEAK, R_THICK) / PACK.V * 100, 'wrong-cable']]);
e('e-hn-climb-ah', 2, 'current', 'charge', 'Ah', I_CLIMB * 40 / 60, [[I_CLIMB * 40, 'minutes-not-hours'], [I_RATED * 40 / 60, 'forgot-efficiency']]);
// L3
e('e-pk-mixed', 3, 'equivalent-resistance', 'resistance', 'Ω', parallel(series(4.0, 8.0), 36), [[series(4.0, 8.0, 36), 'all-series'], [series(4.0, parallel(8.0, 36)), 'wrong-grouping']]);
{ const p4 = packOf(10, 4); e('e-pk-sag4p', 3, 'battery-pack', 'voltage', 'mV', mV(I_PEAK * p4.r), [[mV(I_PEAK * PACK.r), 'same-value'], [mV(I_PEAK * R_CELL * 4 / 10), 'inverted-ratio']]); }
e('e-pk-terminal-power', 3, 'battery-pack', 'power', 'W', terminal(PACK.V, I_PEAK, PACK.r) * I_PEAK, [[PEAK_W + pI2R(I_PEAK, PACK.r), 'added-loss'], [pI2R(I_PEAK, PACK.r), 'loss-for-delivered']]);
// L4
const CLIMB_H = 300, SLOPE_LEN = CLIMB_H / sind(C.bankAngleOfGrade(GRADE)), CLIMB_T = SLOPE_LEN / V_CLIMB, CLIMB_WH = P_ELEC * CLIMB_T / 3600;
e('e-pw-climb-wh', 4, 'motor-climb', 'energy', 'Wh', CLIMB_WH, [[RATED_W * CLIMB_T / 3600, 'forgot-efficiency'], [P_ELEC * (CLIMB_H / GRADE / V_CLIMB) / 3600, 'horizontal-for-slope']]);
e('e-pw-climbs', 4, 'range', 'number', 'climbs', Math.floor(PACK.Wh / CLIMB_WH), [[Math.ceil(PACK.Wh / CLIMB_WH), 'rounded-up']]);
e('e-pw-loss-pct', 4, 'electric-power', 'number', '%', (pI2R(I_PEAK, PACK.r) + pI2R(I_PEAK, R_THICK)) / PEAK_W * 100, [[pI2R(I_PEAK, PACK.r) / PEAK_W * 100, 'forgot-cable'], [(pI2R(I_PEAK, PACK.r) + pI2R(I_PEAK, R_THIN)) / PEAK_W * 100, 'wrong-cable']]);
// L5
e('e-mt-pair', 5, 'magnetic-field', 'magnetic field', 'μT', 2 * uT(wireB(I_PEAK, 0.005)), [[0.001, 'cancel-everywhere'], [uT(wireB(I_PEAK, 0.005)), 'one-wire']]);
e('e-mt-regen40', 5, 'generators', 'number', '%', 0.40 * E_DESC_WH / PACK.Wh * 100, [[E_DESC_WH / PACK.Wh * 100, 'forgot-losses'], [0.40 * 100, 'share-for-pack']]);
e('e-mt-us', 5, 'magnetic-field', 'frequency', 'Hz', pulseHz(mph(US_MPH), CIRC), [[US_MPH / CIRC, 'mph-not-ms'], [pulseHz(kmh(US_MPH), CIRC), 'kmh-for-mph']]);
// L6
e('e-rd-photons', 6, 'wave-particle', 'number', '× 10¹⁸ per second', 1.0 / (EV_LED * E_CH) / 1e18, [[1.0 / EV_LED / 1e18, 'ev-not-j'], [EV_LED * E_CH * 1e18, 'inverted-ratio']]);
e('e-rd-band-mm', 6, 'em-wave-speed', 'length', 'mm', (lambda(BLE_LO) - lambda(BLE_HI)) * 1000, [[(lambda(BLE_LO) - lambda(BLE_HI)) * 100, 'cm-for-mm'], [lambda(BLE_HI - BLE_LO) * 1000, 'lambda-of-difference']]);
e('e-rd-ratio', 6, 'spectrum', 'number', '× 10⁵', F_LED / BLE_MID / 1e5, [[BLE_MID / F_LED * 1e5, 'inverted-ratio'], [F_LED / BLE_MID / 1e4, 'power-slip']]);
// the challenge: the T-36 XL (10S6P)
const XL = packOf(10, 6), M_XL = M_RIDE + (XL.kg - PACK.kg);
const XL_CLIMB = climbPower(M_XL, V_CLIMB, GRADE), XL_DESC_WH = M_XL * g * DESCENT / 3600;
e('ch-wh', 7, 'battery-pack', 'energy', 'Wh', XL.Wh, [[PACK.Wh, 'same-value'], [CELL_V * 10 * CELL_AH, 'forgot-parallel']]);
e('ch-r', 7, 'battery-pack', 'resistance', 'mΩ', mOhm(XL.r), [[mOhm(PACK.r), 'same-value'], [mOhm(R_CELL * 6 / 10), 'inverted-ratio']]);
e('ch-sag', 7, 'battery-pack', 'voltage', 'mV', mV(I_PEAK * XL.r), [[mV(I_PEAK * PACK.r), 'same-value']]);
e('ch-heat', 7, 'electric-power', 'power', 'W', pI2R(I_PEAK, XL.r), [[pI2R(I_PEAK, PACK.r), 'same-value'], [I_PEAK * XL.r, 'forgot-square']]);
e('ch-rider', 7, 'motor-climb', 'power', 'W', XL_CLIMB - RATED_W, [[P_CLIMB - RATED_W, 'same-mass'], [XL_CLIMB, 'forgot-motor']]);
e('ch-range', 7, 'range', 'length', 'km', XL.Wh / WH_PER_KM, [[PACK.Wh / WH_PER_KM, 'same-value'], [XL.Wh * WH_PER_KM, 'multiplied']]);
e('ch-charge', 7, 'watt-hours', 'time', 'h', XL.Wh / (500 / 3), [[XL.Wh / 125, 'wrong-rate'], [(500 / 3) / XL.Wh, 'inverted-ratio']]);
e('ch-regen', 7, 'generators', 'number', '%', XL_DESC_WH / XL.Wh * 100, [[E_DESC_WH / PACK.Wh * 100, 'same-value'], [XL_DESC_WH / XL.Wh, 'forgot-100']]);
ok('challenge: XL pack heavier by 0.70 kg', Math.abs(XL.kg - PACK.kg - 0.70) < 1e-9);

// ---------------- checks on every keyed item ----------------
const LESSON_TOPIC = { 1: ['charge', 'coulombs-law', 'electric-field', 'potential-difference'], 2: ['current', 'ohms-law', 'resistance'], 3: ['series', 'parallel', 'equivalent-resistance', 'battery-pack'], 4: ['electric-power', 'watt-hours', 'range', 'motor-climb'], 5: ['magnetic-field', 'motor-principle', 'induction', 'generators'], 6: ['spectrum', 'em-wave-speed', 'wave-particle', 'em-devices'] };
const ALL_SKILLS = Object.values(LESSON_TOPIC).flat();
ok('23 skills', ALL_SKILLS.length === 23);
for (const s of ALL_SKILLS) ok('skill practised in the core: ' + s, Q.some(i => i.skill === s));
const SHELL = ['start', 'board', 'missions', 'final', 'extension', 'report'];
const ids = new Set();
for (const it of [...Q, ...E]) {
  ok('id unique: ' + it.id, !ids.has(it.id)); ids.add(it.id);
  ok('id lowercase: ' + it.id, /^[a-z0-9-]+$/.test(it.id));
  if (it.lesson <= 6) ok('skill in lesson topic: ' + it.id, LESSON_TOPIC[it.lesson].includes(it.skill));
  else ok('challenge skill is a unit skill: ' + it.id, ALL_SKILLS.includes(it.skill));
  ok('not a shell route: ' + it.id, !SHELL.includes(it.id));
  if (it.key === undefined) continue;
  ok('finite key: ' + it.id, Number.isFinite(it.key) && it.key > 0, it.key);
  ok('key at least 1 in its unit: ' + it.id, it.key >= 1 - 1e-9, it.key);
  ok('3-figure rounding in window: ' + it.id, inWin(sig3(it.key), it.key), [sig3(it.key), it.key]);
  for (const [t, code] of it.traps) ok('trap outside window: ' + it.id + ' ' + code, !inWin(t, it.key), [t, it.key]);
}
// choice items: every one is written in A7 with exactly one right option (checked by end-of-line-choices.mjs, A10.3)
// kit examples under answer boxes (quantity.js KIND_EXAMPLES, and the new kinds proposed in B2), in the unit noted
const EXAMPLES = { force: [[837, 'N']], energy: [[216, 'J']], power: [[157, 'W']], frequency: [[2.4, 'Hz']], time: [[0.40, 's']], length: [[6.10, 'm']], mass: [[75, 'kg']], torque: [[92.0, 'N·m']], area: [[15.0, 'cm²']],
  voltage: [[6.0, 'V']], current: [[0.012, 'A']], resistance: [[47, 'Ω']], charge: [[2.5e-9, 'C']], 'electric field': [[250e3, 'N/C']], 'magnetic field': [[48e-6, 'T']] };
const TO_SI = { nN: 1e-9, mN: 1e-3, N: 1, J: 1, kJ: 1e3, MJ: 1e6, Wh: 3600, kWh: 3.6e6, eV: E_CH, 'μeV': E_CH * 1e-6, W: 1, Hz: 1, THz: 1e12, s: 1, ms: 1e-3, h: 3600, m: 1, cm: 0.01, mm: 1e-3, km: 1000, kg: 1, 'N·m': 1, 'mm²': 1e-6, 'cm²': 1e-4,
  V: 1, mV: 1e-3, A: 1, mA: 1e-3, 'Ω': 1, 'mΩ': 1e-3, C: 1, Ah: 3600, 'N/C': 1, 'kN/C': 1e3, T: 1, 'μT': 1e-6 };
// compared in b's unit (b is the keyed item whose box applies): a in that unit sits in b's window, or b in a's window
const sameUnitWin = (a, ua, b, ub) => { const aB = a * TO_SI[ua] / TO_SI[ub]; return inWin(aB, b) || inWin(b, aB); };
for (const it of [...Q, ...E]) if (it.key !== undefined && EXAMPLES[it.kind]) for (const [v, u] of EXAMPLES[it.kind]) {
  ok('key is not its kind example: ' + it.id, !sameUnitWin(v, u, it.key, it.unit), [it.key, it.unit, v, u]);
}
for (const it of [...Q, ...E]) if (it.unit && !['number'].includes(it.kind)) ok('unit known: ' + it.id + ' ' + it.unit, TO_SI[it.unit] !== undefined);

// ---------------- worked examples (A6): none may repeat a bank answer of its lesson, nor a final round ----------------
const WORKED = [
  ['L1 Coulomb, OpenStax Ex 18.1', 1, 'force', coulomb(E_CH, E_CH, 0.530e-10), 'N'],
  ['L1 field of 2.0 pC at 2.0 mm', 1, 'electric field', fieldPoint(2e-12, 2e-3) / 1e3, 'kN/C'],
  ['L1 5.0 C through 3.6 V', 1, 'energy', energyQV(5.0, 3.6), 'J'],
  ['L2 OpenStax Ex 20.1', 2, 'current', currentQt(720, 4.00), 'A'],
  ['L2 24 V across 5.0 Ω', 2, 'current', ohmI(24, 5.0), 'A'],
  ['L2 aluminium 2.0 m, 1.0 mm²', 2, 'resistance', mOhm(wireR(RHO_AL, 2.0, 1.0e-6)), 'mΩ'],
  ['L3 OpenStax Ex 21.1 series', 3, 'resistance', series(1, 6, 13), 'Ω'],
  ['L3 OpenStax Ex 21.2 parallel', 3, 'resistance', parallel(1, 6, 13), 'Ω'],
  ['L3 13S3P volts', 3, 'voltage', CELL_V * 13, 'V'],
  ['L3 13S3P Ah', 3, 'charge', CELL_AH * 3, 'Ah'],
  ['L3 13S3P Wh', 3, 'energy', CELL_V * 13 * CELL_AH * 3, 'Wh'],
  ['L3 12 V, 0.10 Ω at 10 A', 3, 'voltage', terminal(12, 10, 0.10), 'V'],
  ['L4 500 W at 48 V', 4, 'current', 500 / 48, 'A'],
  ['L4 10 A in 0.050 Ω', 4, 'power', pI2R(10, 0.050), 'W'],
  ['L4 500 Wh in MJ', 4, 'energy', whToJ(500) / 1e6, 'MJ'],
  ['L4 500 Wh at 25 Wh/km', 4, 'length', 500 / 25, 'km'],
  ['L4 220 W at 80%', 4, 'power', 220 / 0.80, 'W'],
  ['L5 OpenStax Ex 22.4', 5, 'force', wireF(20.0, 0.0500, 1.50) * 1000, 'mN'],
  ['L5 10 A at 2.0 cm', 5, 'magnetic field', uT(wireB(10, 0.020)), 'μT'],
  ['L5 OpenStax Ex 23.1', 5, 'voltage', faraday(1, (0.250 - 0.0500) * Math.PI * 0.0600 ** 2, 0.100) * 1000, 'mV'],
  ['L5 OpenStax Ex 23.4', 5, 'voltage', genPeak(200, Math.PI * 0.0500 ** 2, 1.25, 104.7), 'V'],
  ['L6 phone 1.9 GHz (F37)', 6, 'length', lambda(1.9e9) * 100, 'cm'],
  ['L6 600 nm frequency', 6, 'frequency', freqOf(600e-9) / 1e12, 'THz'],
  ['L6 600 nm photon', 6, 'energy', photonEv(freqOf(600e-9)), 'eV'],
];
for (const [label, lesson, kind, val, unit] of WORKED)
  for (const it of Q.filter(i => i.lesson === lesson && i.kind === kind && i.key !== undefined))
    ok(`worked "${label}" differs from ${it.id}`, !sameUnitWin(val, unit, it.key, it.unit), [val, unit, it.key, it.unit]);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-pt-force'] = [];
for (const a of [1, 2, 3]) for (const b of [1, 2, 4]) for (const r of [0.5, 1.0, 1.5, 2.0])
  sheets['p-pt-force'].push({ ask: `${a} pC & ${b} pC, ${r} mm`, unit: 'nN', key: nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)), traps: [[nN(kC * a * b * 1e-24 / (r * 1e-3)), 'forgot-square'], [nN(kC * a * b * 1e-24 / (r * r)), 'mm-not-m']] });
sheets['p-hn-ohm'] = [];
for (const V of [12, 24, 36, 48]) for (const R of [2, 3, 4, 6, 8, 12])
  sheets['p-hn-ohm'].push({ ask: `${V} V across ${R} Ω`, unit: 'A', key: ohmI(V, R), traps: [[V * R, 'multiplied'], ...(V === R ? [] : [[R / V, 'inverted-ratio']])] });
sheets['p-pk-pack'] = [];
for (const s of [7, 10, 13, 14]) for (const p of [2, 3, 4, 5, 6]) {
  const pk = packOf(s, p);
  sheets['p-pk-pack'].push({ ask: `${s}S${p}P`, unit: 'Wh', key: pk.Wh, traps: [[CELL_V * s * CELL_AH, 'forgot-parallel'], [CELL_V * CELL_AH * p, 'forgot-series'], [CELL_V * CELL_AH * (s + p), 'added-sp']] });
}
sheets['p-pw-current'] = [];
for (const Pw of [150, 250, 350, 500, 600, 750]) for (const V of [24, 36, 48])
  sheets['p-pw-current'].push({ ask: `${Pw} W at ${V} V`, unit: 'A', key: Pw / V, traps: [[Pw * V, 'multiplied'], [V / Pw, 'inverted-ratio']] });
sheets['p-mt-wire'] = [];
for (const I of [5, 10, 15, 20]) for (const r of [0.5, 1, 2, 4])
  sheets['p-mt-wire'].push({ ask: `${I} A at ${r} cm`, unit: 'μT', key: uT(wireB(I, r / 100)), traps: [[uT(MU0 * I / (r / 100)), 'forgot-2pi'], [uT(wireB(I, r)), 'cm-not-m']] });
sheets['p-rd-lambda'] = [];
for (const f of [0.5, 0.9, 1.2, 1.5, 1.8, 2.0, 2.4, 2.5, 3.0, 5.0, 5.8])
  sheets['p-rd-lambda'].push({ ask: `${f} GHz`, unit: 'cm', key: lambda(f * 1e9) * 100, traps: [[C_LIGHT / f * 100, 'ghz-not-hz'], [f * 1e9 / C_LIGHT * 100, 'inverted-ratio']] });
for (const [name, items] of Object.entries(sheets)) {
  ok('sheet count >= 10: ' + name, items.length >= 10, items.length);
  for (const it of items) {
    ok(name + ' finite: ' + it.ask, Number.isFinite(it.key) && it.key > 0, it.key);
    ok(name + ' at least 1: ' + it.ask, it.key >= 1 - 1e-9, it.key);
    ok(name + ' rounding in window: ' + it.ask, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(name + ' trap outside: ' + it.ask + ' ' + code, !inWin(t, it.key), [t, it.key]);
  }
}

// ---------------- final rounds ----------------
const F = [
  ['f-pt-force', 1, 'coulombs-law', 'force', 'nN', [[4, 3, 1.5], [2, 5, 2.5], [6, 1, 1.2], [3, 3, 2.0]].map(([a, b, r]) => ({ given: `${a} pC & ${b} pC, ${r} mm`, key: nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)), traps: [[nN(kC * a * b * 1e-24 / (r * 1e-3)), 'forgot-square'], [nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)) * r, 'linear-distance']] }))],
  ['f-pt-energy', 1, 'potential-difference', 'energy', 'J', [[3.0, 36], [5.0, 48], [12, 3.6], [2.0, 42]].map(([qq, V]) => ({ given: `${qq} C through ${V} V`, key: energyQV(qq, V), traps: [[V / qq, 'divided'], [qq + V, 'added']] }))],
  ['f-hn-ohm', 2, 'ohms-law', 'current', 'A', [[36, 9.0], [48, 16], [24, 3.2], [12, 1.5]].map(([V, R]) => ({ given: `${V} V across ${R} Ω`, key: ohmI(V, R), traps: [[V * R, 'multiplied'], [R / V, 'inverted-ratio']] }))],
  ['f-hn-res', 2, 'resistance', 'resistance', 'mΩ', [[2.0, 1.5], [0.80, 4.0], [1.2, 0.75], [3.0, 2.5]].map(([L, Amm]) => ({ given: `copper ${L} m, ${Amm} mm²`, key: mOhm(wireR(RHO_CU, L, Amm * 1e-6)), traps: [[mOhm(RHO_CU * Amm * 1e-6 / L) + 0, 'inverted-ratio'], [mOhm(RHO_CU * L / Amm), 'mm2-not-m2']] }))],
  ['f-pk-eq', 3, 'equivalent-resistance', 'resistance', 'Ω', [[10, 40], [12, 4.0], [45, 30], [14, 35]].map(([a, b]) => ({ given: `${a} Ω ∥ ${b} Ω`, key: parallel(a, b), traps: [[series(a, b), 'series-for-parallel'], [1 / a + 1 / b, 'forgot-invert']] }))],
  ['f-pk-pack', 3, 'battery-pack', 'energy', 'Wh', [[13, 4], [7, 3], [14, 5], [10, 3]].map(([s, p]) => ({ given: `${s}S${p}P`, key: packOf(s, p).Wh, traps: [[CELL_V * s * CELL_AH, 'forgot-parallel'], [CELL_V * CELL_AH * (s + p), 'added-sp']] }))],
  ['f-pw-current', 4, 'electric-power', 'current', 'A', [[500, 36], [350, 48], [720, 36], [450, 24]].map(([Pw, V]) => ({ given: `${Pw} W at ${V} V`, key: Pw / V, traps: [[Pw * V, 'multiplied'], [V / Pw, 'inverted-ratio']] }))],
  ['f-pw-climb', 4, 'motor-climb', 'power', 'W', [[300, 0.80], [240, 0.75], [180, 0.90], [270, 0.85]].map(([Pm, ef]) => ({ given: `${Pm} W out at ${Math.round(ef * 100)}%`, key: Pm / ef, traps: [[Pm * ef, 'efficiency-backwards'], [Pm, 'same-value']] }))],
  ['f-mt-field', 5, 'magnetic-field', 'magnetic field', 'μT', [[12, 1.5], [25, 2.0], [8.0, 0.80], [30, 4.0]].map(([I, r]) => ({ given: `${I} A at ${r} cm`, key: uT(wireB(I, r / 100)), traps: [[uT(MU0 * I / (r / 100)), 'forgot-2pi'], [uT(wireB(I, r)), 'cm-not-m']] }))],
  ['f-mt-emf', 5, 'induction', 'voltage', 'mV', [[50, 60, 20], [200, 15, 10], [120, 25, 15], [80, 45, 30]].map(([N, phi, ms]) => ({ given: `${N} turns, ${phi} μWb in ${ms} ms`, key: mV(faraday(N, phi * 1e-6, ms * 1e-3)), traps: [[mV(faraday(1, phi * 1e-6, ms * 1e-3)), 'forgot-turns'], [mV(N * phi * 1e-6 * ms * 1e-3) + 0.0001, 'multiplied']] }))],
  ['f-rd-lambda', 6, 'em-wave-speed', 'length', 'cm', [[868e6, '868 MHz'], [5.8e9, '5.8 GHz'], [1.2e9, '1.2 GHz'], [3.5e9, '3.5 GHz']].map(([f, lab]) => ({ given: lab, key: lambda(f) * 100, traps: [[f / C_LIGHT * 100, 'inverted-ratio'], [lambda(f), 'm-for-cm']] }))],
  ['f-rd-photon', 6, 'wave-particle', 'energy', 'eV', [620, 410, 530, 700].map(nm => ({ given: `${nm} nm`, key: photonEv(freqOf(nm * 1e-9)), traps: [[photonEv(freqOf(nm * 1e-9)) / 1e12, 'thz-not-hz'], [H_EV * nm, 'wavelength-for-f']] }))],
];
ok('final: 12 items, 2 per lesson', F.length === 12 && [1, 2, 3, 4, 5, 6].every(l => F.filter(f => f[1] === l).length === 2));
ok('final: 12 distinct skills', new Set(F.map(f => f[2])).size === 12);
for (let r = 0; r < 4; r++) {
  const round = F.map(([id, lesson, skill, kind, unit, rows]) => ({ id, lesson, skill, kind, unit, ...rows[r] }));
  for (const it of round) {
    const R = 'ABCD'[r];
    ok(`round ${R} ${it.id} finite and ≥ 1`, Number.isFinite(it.key) && it.key >= 1, it.key);
    ok(`round ${R} ${it.id} rounding`, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(`round ${R} ${it.id} trap ${code}`, !inWin(t, it.key), [t, it.key]);
    for (const [label, , kind, val, unit] of WORKED) if (kind === it.kind) ok(`round ${R} ${it.id} not worked "${label}"`, !sameUnitWin(val, unit, it.key, it.unit), [val, it.key]);
    for (const other of Q.filter(o => o.lesson === it.lesson && o.kind === it.kind && o.key !== undefined))
      ok(`round ${R} ${it.id} not in window of ${other.id}`, !sameUnitWin(it.key, it.unit, other.key, other.unit), [it.key, other.key]);
    if (EXAMPLES[it.kind]) for (const [v, u] of EXAMPLES[it.kind]) ok(`round ${R} ${it.id} not the kind example`, !sameUnitWin(v, u, it.key, it.unit));
  }
  for (const a of round) for (const b of round) if (a !== b && a.kind === b.kind) ok(`round ${'ABCD'[r]} ${a.id} vs ${b.id} apart`, !sameUnitWin(a.key, a.unit, b.key, b.unit), [a.key, b.key]);
}

// ---------------- the brief's proposed classroom numbers, recomputed (§6) ----------------
const BRIEF = [
  ['grains 1.0 pC each at 1.0 mm: 8.99e-9 N', coulomb(1e-12, 1e-12, 1e-3), 8.99e-9],
  ['electron through 100 kV: 1.60e-14 J', E_CH * GUN_V, 1.60e-14],
  ['pack 2.72 MJ', whToJ(PACK.Wh), 2.72e6],
  ['peak 16.7 A', I_PEAK, 16.7], ['sag 0.67 V', I_PEAK * PACK.r, 0.667], ['pack heat 11.1 W', pI2R(I_PEAK, PACK.r), 11.1],
  ['cable 6.88 mΩ', R_THICK, 6.88e-3], ['cable 1.9 W', pI2R(I_PEAK, R_THICK), 1.91], ['thin 34.4 mΩ', R_THIN, 34.4e-3], ['thin 9.6 W', pI2R(I_PEAK, R_THIN), 9.56],
  ['climb about 436 W', P_CLIMB, 436], ['312.5 W electrical', P_ELEC, 312.5], ['about 8.7 A', I_CLIMB, 8.68],
  ['125 W', 750 / 6, 125], ['167 W', 500 / 3, 167], ['250 W', 250, 250],
  ['B = 3.3e-4 T at 1.0 cm', wireB(I_PEAK, 0.01), 3.33e-4],
  ['2.99 pulses per second', F_PULSE, 2.99], ['0.335 s', 1 / F_PULSE, 0.335],
  ['81.7 Wh', E_DESC_WH, 81.7], ['about 11%', E_DESC_WH / PACK.Wh * 100, 10.8],
  ['0.5 A', DYN_W / DYN_V, 0.5], ['12 Ω', DYN_V ** 2 / DYN_W, 12],
  ['12.3 cm', lambda(BLE_MID) * 100, 12.3], ['19.0 cm', lambda(GPS_L1) * 100, 19.0], ['6.67e14 Hz', F_LED, 6.67e14], ['2.76 eV', EV_LED, 2.76],
];
for (const [label, x, b] of BRIEF) ok('brief number agrees: ' + label, Math.abs(x - b) <= Math.abs(b) * 0.006, [x, b]);



// ================================================================ Part 2: the lab against the script
const base = new URL('../learning-lab/end-of-line/', import.meta.url);
const { readFileSync } = await import('node:fs');
const { checkNumber, checkChoice } = await import(root + '/learning-lab/lesson-kit/validate.js');
const EL = await import(root + '/learning-lab/lesson-kit/electric.js');
const WV = await import(root + '/learning-lab/lesson-kit/waves.js');
const Mo = await import(new URL('logic/model.js', base));
const L = await import(new URL('logic/questions.js', base));
const U = await import(new URL('logic/unlock.js', base));
const { WORKBENCH, PREFIX_CARD } = await import(new URL('logic/workbench.js', base));
const close = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const src = f => readFileSync(new URL(f, base), 'utf8');

// ---- the model, through electric.js, against the script's formulas (B7 #1)
const MP = Mo.PACK;
ok('Model: the pack matches the script (36 V, 21 Ah, 756 Wh, 50 cells, 3.5 kg, 0.040 Ω)', close(MP.V, PACK.V) && close(MP.Ah, PACK.Ah) && close(MP.Wh, PACK.Wh) && MP.cells === PACK.cells && close(MP.kg, PACK.kg) && close(MP.r, PACK.r), MP);
ok('Model: currents, sag, cables, the climb, the descent, the pulse, the LED and the cable field match the script',
  close(Mo.I_PEAK, I_PEAK) && close(Mo.I_RATED, I_RATED) && close(Mo.V_TERM, terminal(PACK.V, I_PEAK, PACK.r)) && close(Mo.R_THICK, R_THICK) && close(Mo.R_THIN, R_THIN) && close(Mo.P_CLIMB, P_CLIMB) && close(Mo.P_ELEC, P_ELEC) && close(Mo.I_CLIMB, I_CLIMB)
  && close(Mo.E_DESC_J, E_DESC_J) && close(Mo.E_DESC_WH, E_DESC_WH) && close(Mo.F_PULSE, F_PULSE) && close(Mo.F_LED, F_LED) && close(Mo.EV_LED, EV_LED) && close(Mo.B_CABLE, wireB(I_PEAK, 0.010)),
  { I_PEAK: Mo.I_PEAK, V_TERM: Mo.V_TERM, P_CLIMB: Mo.P_CLIMB, F_PULSE: Mo.F_PULSE });
ok('Model: the Engineer climb and the T-36 XL match the script (slope, time, Wh; 10S6P Wh, r, kg; mass, climb, descent)', close(Mo.SLOPE_LEN, SLOPE_LEN) && close(Mo.CLIMB_T, CLIMB_T) && close(Mo.CLIMB_WH, CLIMB_WH)
  && close(Mo.XL.Wh, XL.Wh) && close(Mo.XL.r, XL.r) && close(Mo.XL.kg, XL.kg) && close(Mo.M_XL, M_XL) && close(Mo.XL_CLIMB, XL_CLIMB) && close(Mo.XL_DESC_WH, XL_DESC_WH));
ok('Model: the given values are the spec’s (A1–A12): 10S5P, 0.020 Ω, 1.0 m of 2.5 and 0.5 mm², 600 W, 100 kg at 3.0 m/s up 15%, 80%, 20 Wh/km, 300 m, 2.0 and 3.0 pC at 1.0 mm, 2.0 × 10⁵ N/C, the coils, 450 nm, g 9.8',
  Mo.S === S && Mo.P === P && Mo.CELL.r === R_CELL && Mo.CELL.V === CELL_V && Mo.CELL.Ah === CELL_AH && Mo.CELL.g === CELL_G && Mo.L_CABLE === L_CABLE && Mo.A_THICK === A_THICK && Mo.A_THIN === A_THIN && Mo.PEAK_W === PEAK_W
  && Mo.M_RIDE === M_RIDE && Mo.V_CLIMB === V_CLIMB && Mo.GRADE === GRADE && Mo.EFF === EFF && Mo.WH_PER_KM === WH_PER_KM && Mo.DESCENT === DESCENT && Mo.Q1 === Q1 && Mo.Q2 === Q2 && Mo.R_GRAIN === R_GRAIN && Mo.E_TIP === E_TIP
  && ['N', 'A', 'B', 'side'].every(k => Mo.COIL[k] === COIL[k]) && Mo.COIL.I === I_COIL && ['N', 'A', 'B', 'w'].every(k => Mo.GEN[k] === GEN[k]) && ['V', 'emf', 'R'].every(k => Mo.BACK[k] === BACK[k]) && Mo.LED_NM === LED_NM && Mo.G === g);
ok('Model: the facts are the brief’s (F4, F10, F11, F26, F27, F28, F34–F36)', Mo.GUN_V === GUN_V && Mo.GUN_I === GUN_I && Mo.REAL.V === REAL.V && Mo.REAL.Ah === REAL.Ah && Mo.REAL.Wh === REAL.Wh && Mo.RATED_W === RATED_W && Mo.CUT_KMH === CUT_KMH && Mo.US_MPH === US_MPH
  && Mo.CIRC === CIRC && Mo.DYN.V === DYN_V && Mo.DYN.W === DYN_W && Mo.BLE.lo === BLE_LO && Mo.BLE.hi === BLE_HI && Mo.BLE.step === BLE_STEP && Mo.BLE.mid === BLE_MID && Mo.GPS_L1 === GPS_L1 && Mo.CHANNELS === 40);
ok('Kit electric.js: its constants are the brief’s (k, e, μ₀, c, h, ρ)', EL.K_COULOMB === kC && EL.E_CHARGE === E_CH && close(EL.MU_0, MU0) && EL.C_LIGHT === C_LIGHT && EL.H_EV === H_EV && EL.RESISTIVITY.copper === RHO_CU && EL.RESISTIVITY.aluminum === RHO_AL);
ok('Kit electric.js agrees with the script’s formulas on new numbers', close(EL.coulombForce(3e-9, 5e-9, 0.02), coulomb(3e-9, 5e-9, 0.02)) && close(EL.pointChargeField(4e-9, 0.03), fieldPoint(4e-9, 0.03)) && close(EL.energyFromVoltage(7, 12), energyQV(7, 12))
  && close(EL.currentFromCharge(90, 12), currentQt(90, 12)) && close(EL.ahToCoulombs(2.5), ahToC(2.5)) && close(EL.ohmCurrent(9, 4), ohmI(9, 4)) && close(EL.ohmVoltage(3, 7), ohmV(3, 7)) && close(EL.ohmResistance(9, 2), ohmR(9, 2))
  && close(EL.wireResistance(RHO_AL, 3, 2e-6), wireR(RHO_AL, 3, 2e-6)) && close(EL.series(2, 5, 9), series(2, 5, 9)) && close(EL.parallel(3, 6, 9), parallel(3, 6, 9)) && close(EL.terminalVoltage(48, 12, 0.07), terminal(48, 12, 0.07))
  && close(EL.powerIV(4, 36), pIV(4, 36)) && close(EL.powerI2R(7, 0.3), pI2R(7, 0.3)) && close(EL.powerV2R(12, 8), pV2R(12, 8)) && close(EL.whToJoules(42), whToJ(42)) && close(EL.wireField(7, 0.03), wireB(7, 0.03))
  && close(EL.wireForce(6, 0.04, 0.3, 50), wireF(6, 0.04, 0.3, 50)) && close(EL.coilTorque(30, 4, 1e-3, 0.5, 70), coilTorque(30, 4, 1e-3, 0.5, 70)) && close(Math.abs(EL.faradayEmf(80, 3e-5, 0.02)), faraday(80, 3e-5, 0.02))
  && close(EL.generatorPeakEmf(120, 3e-3, 0.4, 55), genPeak(120, 3e-3, 0.4, 55)) && close(EL.motorCurrent(48, 40, 0.8), motorI(48, 40, 0.8)) && close(EL.wavelength(915e6), lambda(915e6)) && close(EL.frequencyOf(500e-9), freqOf(500e-9))
  && close(EL.photonEnergyEv(5e14), photonEv(5e14)) && close(EL.pulseRate(6, 2.1), pulseHz(6, 2.1)));
ok('Kit waves.js cross-check: f × λ for the LED, Bluetooth and GPS gives c (A10)', [Mo.F_LED, BLE_MID, GPS_L1].every(f => close(WV.waveSpeed(f, EL.wavelength(f)), C_LIGHT)));
const SCRIPT_WORKED = Object.fromEntries(WORKED.map(([label, , , v]) => [label, v]));
const W = Mo.WORKED, labWorked = [
  ['L1 Coulomb, OpenStax Ex 18.1', EL.coulombForce(W.L1.coulomb.q, W.L1.coulomb.q, W.L1.coulomb.r)], ['L1 field of 2.0 pC at 2.0 mm', EL.pointChargeField(W.L1.field.q, W.L1.field.r) / 1e3], ['L1 5.0 C through 3.6 V', EL.energyFromVoltage(W.L1.energy.q, W.L1.energy.V)],
  ['L2 OpenStax Ex 20.1', EL.currentFromCharge(W.L2.current.Q, W.L2.current.t)], ['L2 24 V across 5.0 Ω', EL.ohmCurrent(W.L2.ohm.V, W.L2.ohm.R)], ['L2 aluminium 2.0 m, 1.0 mm²', EL.wireResistance(RHO_AL, W.L2.res.L, W.L2.res.A) * 1e3],
  ['L3 OpenStax Ex 21.1 series', EL.series(...W.L3.net.R)], ['L3 OpenStax Ex 21.2 parallel', EL.parallel(...W.L3.net.R)], ['L3 13S3P volts', Mo.packOf(W.L3.pack.s, W.L3.pack.p).V], ['L3 13S3P Ah', Mo.packOf(W.L3.pack.s, W.L3.pack.p).Ah],
  ['L3 13S3P Wh', Mo.packOf(W.L3.pack.s, W.L3.pack.p).Wh], ['L3 12 V, 0.10 Ω at 10 A', EL.terminalVoltage(W.L3.term.emf, W.L3.term.I, W.L3.term.r)],
  ['L4 500 W at 48 V', W.L4.current.P / W.L4.current.V], ['L4 10 A in 0.050 Ω', EL.powerI2R(W.L4.heat.I, W.L4.heat.R)], ['L4 500 Wh in MJ', EL.whToJoules(W.L4.energy.Wh) / 1e6], ['L4 500 Wh at 25 Wh/km', W.L4.range.Wh / W.L4.range.use], ['L4 220 W at 80%', EL.inputPower(W.L4.eff.out, W.L4.eff.e)],
  ['L5 OpenStax Ex 22.4', EL.wireForce(W.L5.force.I, W.L5.force.L, W.L5.force.B) * 1000], ['L5 10 A at 2.0 cm', EL.wireField(W.L5.wire.I, W.L5.wire.r) * 1e6],
  ['L5 OpenStax Ex 23.1', Math.abs(EL.faradayEmf(1, (W.L5.faraday.B1 - W.L5.faraday.B0) * Math.PI * W.L5.faraday.r ** 2, W.L5.faraday.dt)) * 1000], ['L5 OpenStax Ex 23.4', EL.generatorPeakEmf(W.L5.gen.N, Math.PI * W.L5.gen.r ** 2, W.L5.gen.B, W.L5.gen.w)],
  ['L6 phone 1.9 GHz (F37)', EL.wavelength(W.L6.phone.f) * 100], ['L6 600 nm frequency', EL.frequencyOf(W.L6.light.nm * 1e-9) / 1e12], ['L6 600 nm photon', EL.photonEnergyEv(EL.frequencyOf(W.L6.light.nm * 1e-9))]];
const wkBad = labWorked.filter(([label, v]) => !close(v, SCRIPT_WORKED[label], 1e-9));
ok(`The lab’s worked examples (model.js WORKED, ${labWorked.length}) give the script’s A6 numbers`, labWorked.length === WORKED.length && wkBad.length === 0, wkBad);

// ---- grading helpers
const QQ = L.QUESTIONS, codes = new Set([...Object.keys(L.MISCONCEPTIONS), ...Object.keys(L.KIT_CODES)]);
const grouped = Object.values(L.SLIP_GROUPS).flatMap(x => x.codes);
// A number box takes plain decimals only, so a trap too small or too large to type there (4.8 × 10⁻²⁵, say) is checked
// in its trap list instead; a quantity box also reads e-notation (4.8e-25 J).
const typeable = v => Math.abs(v) >= 1e-4 && Math.abs(v) < 1e15;
const grade = (q, value, unit) => (q.type === 'quantity' ? Qk.checkQuantity(q, `${value} ${unit || q.unit}`)
  : typeable(value) ? checkNumber(q, String(value)) : ((q.traps || []).find(t => Math.abs(t.value - value) <= Math.abs(value) * 1e-6) || { code: 'untypeable' }));
const sameUnit = (a, b) => { const x = Qk.unitOf(a), y = Qk.unitOf(b); return x && y && x.kind === y.kind && close(x.factor, y.factor, 1e-12); };
function checkItem(where, q, key, traps, kind, unit) {
  const bad = [];
  if (!q) return [[where, 'missing']];
  if (kind === 'number' ? q.type !== 'number' : q.type !== 'quantity') bad.push([where, 'type', q.type, kind]);
  if (q.type === 'quantity' && !sameUnit(q.unit, unit)) bad.push([where, 'unit', q.unit, unit]);
  if (!close(q.answer, key, 1e-6) && !inWin(q.answer, key)) bad.push([where, 'answer', q.answer, key]);
  if (!grade(q, key).correct) bad.push([where, 'key', key, q.answer, q.unit]);
  if (!grade(q, sig3(key)).correct) bad.push([where, '3 s.f.', sig3(key)]);
  if (q.type === 'quantity' && Qk.checkQuantity(q, String(q.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  for (const [t, code] of traps) {
    if (inWin(t, key) || traps.some(([u, c], j) => j < traps.findIndex(x => x[1] === code) && inWin(t, u))) continue;
    const r = grade(q, t); if (r.correct || r.code !== code) bad.push([where, 'trap', code, t, r.code]);
  }
  for (const t of q.traps || []) { if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]); if (!grouped.includes(t.code)) bad.push([where, 'ungrouped code', t.code]); if (inWin(t.value, q.answer)) bad.push([where, 'trap in window', t.value]); if (!t.message) bad.push([where, 'trap without feedback', t.code]); }
  const nh = (q.hints || []).length; if (nh < (HINTLESS.includes(q.id) ? 0 : 1) || nh > 3) bad.push([where, 'hints', nh]);
  if (!q.solution) bad.push([where, 'solution']);
  return bad;
}
const checkChoiceItem = (where, q) => { if (!q || q.type !== 'choice') return [[where, 'not a choice']]; const right = q.options.filter(o => o.correct), out = [];
  if (right.length !== 1) out.push([where, 'right options', right.length]); if (q.options.length !== 4) out.push([where, 'options', q.options.length]);
  if (right[0] && !checkChoice(q.options, right[0].id).correct) out.push([where, 'check']);
  for (const o of q.options) if (!o.correct && !o.feedback) out.push([where, 'no feedback', o.text]);
  for (const o of q.options) if (!o.correct && (!codes.has(o.code) || !grouped.includes(o.code))) out.push([where, 'unnamed or ungrouped code', o.code]);
  if (new Set(q.options.filter(o => !o.correct).map(o => o.feedback)).size !== 3) out.push([where, 'each wrong option its own feedback']);
  const nh = (q.hints || []).length; if (nh < (HINTLESS.includes(q.id) ? 0 : 1) || nh > 3 || !q.solution) out.push([where, 'hints/solution']); return out; };
// kc-rd-4: A7 gives it no hints ("1. — 2. — 3. —").
var HINTLESS = ['kc-rd-4'];
const kindOf = it => (it.kind === 'number' ? 'number' : 'quantity');

// ---- lesson items, Engineer benches and the challenge (B7 #4)
const numItems = Q.filter(it => it.key !== undefined), choiceItems = Q.filter(it => it.kind === 'choice'), writeItems = Q.filter(it => it.kind === 'written');
const badItems = numItems.flatMap(it => checkItem(it.id, QQ[it.id], it.key, it.traps, kindOf(it), it.unit));
ok(`Every lesson quantity and number item (${numItems.length}) has the script’s key in the prompt’s unit, accepts it (with its unit) and at three figures, rejects each trap with its code, and has hints and a solution`, badItems.length === 0, badItems);
const badCh = choiceItems.flatMap(it => checkChoiceItem(it.id, QQ[it.id]));
ok(`Every choice item (${choiceItems.length}) has one right option and three wrong ones, each with its own feedback and a named code`, badCh.length === 0, badCh);
const badE = E.flatMap(it => checkItem(it.id, QQ[it.id], it.key, it.traps, kindOf(it), it.unit));
ok(`Every Engineer bench item and challenge part (${E.length}) likewise`, badE.length === 0, badE);
const labIds = Object.keys(QQ), scriptIds = [...numItems, ...choiceItems, ...E].map(x => x.id);
ok('The lab’s question bank is exactly the spec’s A7 items, benches and challenge (lowercase, unique)', labIds.length === scriptIds.length && scriptIds.every(id => labIds.includes(id)) && labIds.every(id => /^[a-z0-9-]+$/.test(id)), { extra: labIds.filter(x => !scriptIds.includes(x)), missing: scriptIds.filter(x => !labIds.includes(x)) });
ok('The benches are the script’s, by lesson, and the challenge’s eight parts', L.MISSION_IDS.every((m, i) => L.ENGINEER[m].join() === E.filter(it => it.lesson === i + 1).map(it => it.id).join()) && L.CHALLENGE_IDS.join() === E.filter(it => it.lesson === 7).map(it => it.id).join(), [L.ENGINEER, L.CHALLENGE_IDS]);
const WR = L.WRITTEN;
ok('The written answers are the spec’s six and the challenge note, each with a prompt, a sample and its skill', writeItems.length === 6 && Object.keys(WR).length === 7 && writeItems.every(it => WR[it.id] && WR[it.id].prompt && WR[it.id].sample && WR[it.id].skills.includes(it.skill)) && WR['ch-write'] && WR['ch-write'].engineer);
const skillMiss = [...numItems, ...choiceItems, ...E].filter(it => !(QQ[it.id].ideas || []).includes(it.skill)).map(it => [it.id, it.skill, QQ[it.id].ideas]);
ok('Every item’s skill is the spec’s', skillMiss.length === 0, skillMiss);
const MISSION_OF = { pt: 'paint', hn: 'harness', pk: 'pack', pw: 'power', mt: 'motor', rd: 'radio' };
ok('Every lesson item belongs to its mission, every mission lists only its own core items, and no bench or challenge part counts toward a badge', L.MISSIONS.every(m => m.graded.every(id => MISSION_OF[id.replace(/^kc-/, '').split('-')[0]] === m.id)) && L.MISSIONS.flatMap(m => m.graded).length === numItems.length + choiceItems.length && L.MISSIONS.every(m => m.graded.every(id => !id.startsWith('e-') && !id.startsWith('ch-'))));
ok('No mission id is one of the shell’s own routes (paint, harness, pack, power, motor, radio)', L.MISSIONS.every(m => !SHELL.includes(m.id)) && L.MISSIONS.map(m => m.id).join() === 'paint,harness,pack,power,motor,radio');
ok('Plain names (2026-12-18): the lessons and badges are the topic titles', L.MISSIONS.map(m => m.badge).join('|') === 'Charge and Electric Fields|Current, Resistance, and Ohm’s Law|Series and Parallel Circuits|Electrical Power and Energy|Magnetism, Motors, and Generators|Electromagnetic Waves and Light' && L.MISSIONS.every(m => m.title === m.badge));

// ---- practice sheets: every sheet, matched by its inputs
const SHEET_OF = { 'p-pt-force': ['paint', Mo.P_PT], 'p-hn-ohm': ['harness', Mo.P_HN], 'p-pk-pack': ['pack', Mo.P_PK], 'p-pw-current': ['power', Mo.P_PW], 'p-mt-wire': ['motor', Mo.P_MT], 'p-rd-lambda': ['radio', Mo.P_RD] };
ok('The practice spaces are the spec’s sizes (36, 24, 20, 18, 16, 11)', Object.entries(SHEET_OF).every(([id, [, space]]) => space.length === sheets[id].length) && Object.values(SHEET_OF).map(x => x[1].length).join() === '36,24,20,18,16,11');
for (const [id, [mid, space]] of Object.entries(SHEET_OF)) {
  const PR = L.PRACTICE[mid], list = sheets[id], bad = [], seen = new Set();
  if (PR.count !== list.length) bad.push(['count', PR.count, list.length]);
  if (!PR.ids.includes(id)) bad.push(['ids', PR.ids]);
  for (let n = 0; n < PR.count; n++) {
    const X = PR.questions(n), q = X[id], i = space.findIndex(row => row.every((v, k) => v === X.sheet[id][k]));
    if (i < 0) { bad.push([n, 'inputs not in the space', X.sheet]); continue; }
    seen.add(i);
    bad.push(...checkItem(`${id}[${n}]`, q, list[i].key, list[i].traps, 'quantity', list[i].unit));
  }
  if (seen.size !== list.length) bad.push(['every sheet used once', seen.size]);
  ok(`${id}: ${PR.count} sheets, each the script’s key and traps, all different`, bad.length === 0, bad.slice(0, 8));
}

// ---- the final: every round (B7 #10)
ok('The final: 12 ids, the spec’s, two per lesson, pass mark 10 of 12, four rounds', L.FINAL_IDS.length === 12 && F.every((f, i) => L.FINAL_IDS[i] === f[0]) && [1, 2, 3, 4, 5, 6].every(n => L.FINAL_IDS.filter(id => L.FINAL_LESSON[id] === n).length === 2) && L.PASS_MARK === 10 && L.FINAL_SETS.length === 4);
const badFinal = [];
for (const rn of [1, 2, 3, 4]) {
  const X = L.finalQuestions(rn), rk = 'ABCD'[rn - 1];
  if (X.round.id !== rk) badFinal.push([rk, 'round id', X.round.id]);
  for (const [id, , skill, kind, unit, rows] of F) {
    const q = X[id], row = rows[rn - 1];
    if (!(q.ideas || []).includes(skill)) badFinal.push([rk, id, 'skill']);
    badFinal.push(...checkItem(`${rk} ${id}`, q, row.key, row.traps, kind === 'number' ? 'number' : 'quantity', unit));
  }
}
ok('Every final round (A–D) uses the spec’s numbers: it accepts the script’s key (with its unit) and at three figures, and rejects every trap with its code', badFinal.length === 0, badFinal.slice(0, 10));
ok('Rounds cycle: round 5 is round A again', L.finalQuestions(5).round.id === 'A' && L.finalQuestions(6).round.id === 'B');
ok('The final covers 12 of the 23 skills, two per lesson (A9)', new Set(Object.values(L.FINAL_SKILLS).flat()).size === 12);

// ---- units (B7 #3)
const acc = (id, list) => list.every(s => Qk.checkQuantity(QQ[id], s).correct);
ok('53.9 nN is 0.0539 μN (pt-force)', acc('pt-force', ['53.9 nN', '0.0539 μN', '0.0539 µN']));
ok('6.88 mΩ is 0.00688 Ω (hn-res-thick)', acc('hn-res-thick', ['6.88 mΩ', '0.00688 Ω', '6.88 milliohm']));
ok('75.6 kC is 75,600 C (hn-ah-c)', acc('hn-ah-c', ['75.6 kC', '75,600 C', '75600 C']));
ok('333 μT is 0.333 mT (mt-cable-b)', acc('mt-cable-b', ['333 μT', '0.333 mT']));
ok('2.76 eV is 4.42 × 10⁻¹⁹ J (rd-photon)', acc('rd-photon', ['2.76 eV', '4.42e-19 J']));
ok('667 THz is 6.67 × 10¹⁴ Hz (rd-led-f)', acc('rd-led-f', ['667 THz', '6.67e14 Hz']));
ok('500 mA is 0.5 A (mt-dynamo-i)', acc('mt-dynamo-i', ['500 mA', '0.5 A']));
ok('“8.68 W” for a current is wrong-unit (pw-motor-i)', Qk.checkQuantity(QQ['pw-motor-i'], '8.68 W').code === 'wrong-unit');
ok('“21 Ah” for hn-ah-c is other-unit', Qk.checkQuantity(QQ['hn-ah-c'], '21 Ah').code === 'other-unit', Qk.checkQuantity(QQ['hn-ah-c'], '21 Ah'));

// ---- every question in the lab: lessons, benches, challenge, practice, final rounds
const practiceQs = Object.values(L.PRACTICE).flatMap(PR => Array.from({ length: PR.count }, (_, n) => { const X = PR.questions(n); return PR.ids.map(id => ({ ...X[id], brief: X.brief })); }).flat());
const finalQs = [1, 2, 3, 4].flatMap(r => { const X = L.finalQuestions(r); return L.FINAL_IDS.map(id => ({ ...X[id], brief: X.brief })); });
const allQs = [...Object.values(QQ), ...practiceQs, ...finalQs];
const allQty = allQs.filter(q => q.type === 'quantity');
const exBad = allQty.filter(q => { const k = q.kind || Qk.unitOf(q.unit).kind, ex = Qk.KIND_EXAMPLES[k], m = ex && /e\.g\. (.*?)(?: \(or .*\))?$/.exec(ex); return !m || Qk.checkQuantity(q, m[1]).correct; }).map(q => [q.id, q.unit]);
ok(`Every quantity box has its kind’s example, and no example is accepted as an answer (${allQty.length} boxes)`, exBad.length === 0, exBad);
const nums = allQs.filter(q => q.type === 'number');
ok(`Every number box names what it counts beside it (${nums.length} boxes)`, nums.every(q => /^Your answer \(.+, as a number\)$/.test(q.label)), nums.filter(q => !/^Your answer \(.+, as a number\)$/.test(q.label)).map(q => [q.id, q.label]));

// No hint prints its own answer, and no answer is a number in its own prompt (B7 #7).
const numsIn = t => (String(t).replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/−/g, '-').replace(/× 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, ' ').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const allNum = allQs.filter(q => typeof q.answer === 'number');
const wOf = q => Math.max(Math.abs(q.answer) * 0.01, 0.01);
const leaks = allNum.flatMap(q => { const given = new Set(numsIn(q.prompt));
  return (q.hints || []).flatMap((h, i) => numsIn(h).filter(x => !given.has(x) && Math.abs(x - q.answer) <= wOf(q)).map(x => [q.id, 'hint ' + (i + 1), x])); });
ok(`No hint prints its own answer (${allNum.length} number items: lessons, benches, challenge, practice, final rounds)`, leaks.length === 0, leaks.slice(0, 12));
// Three coincidences in the spec's own numbers are kept as written and reported: e-pt-zero's answer (1.0 mm) and its
// 1 pC grain; the three grain sheets whose force is 8.99 nN, the digits of k in the prompt (1 & 1 pC at 1.0 mm, 2 & 2
// and 1 & 4 pC at 2.0 mm); the 36 V across 6 Ω sheet (6 A).
const PROMPT_EXEMPT = [['e-pt-zero', 1, 1], ['p-pt-force', 8.99, 3], ['p-hn-ohm', 6, 1]];
const inPrompt = allNum.flatMap(q => numsIn(q.prompt).filter(x => Math.abs(x - q.answer) <= wOf(q) && !PROMPT_EXEMPT.some(([id, v]) => id === q.id && v === x)).map(x => [q.id, x]));
ok('No answer is a number in its own prompt (three spec coincidences noted)', inPrompt.length === 0, inPrompt.slice(0, 12));
const exemptSeen = PROMPT_EXEMPT.map(([id, v, n]) => [n, allNum.filter(q => q.id === id && numsIn(q.prompt).includes(v) && Math.abs(v - q.answer) <= wOf(q)).map(q => q.prompt)]);
ok('The noted coincidences are exactly those prompts (so no new one hides behind them)', exemptSeen.every(([n, x]) => x.length === n), exemptSeen);

// "an" before 8, 11, 18 and 80 (B7 #11): every article before a number, in every prompt, hint, brief and solution.
const wantAn = d => /^(8|11(?![\d,])|18(?![\d,])|11,\d{3}(?!,)|18,\d{3}(?!,))/.test(d);
const texts = [...allQs.flatMap(q => [q.prompt, q.brief, q.solution, ...(q.hints || []), ...(q.options || []).map(o => o.text)]), ...Object.values(WR).map(w => w.prompt)].filter(Boolean);
const artBad = texts.flatMap(t => [...String(t).matchAll(/\b(a|an|A|An) (\d[\d,.]*)/g)].filter(m => (m[1].toLowerCase() === 'an') !== wantAn(m[2])).map(m => m[0] + ' … ' + String(t).slice(0, 60)));
ok(`“a” or “an” before every number is right (${texts.length} texts)`, artBad.length === 0, artBad.slice(0, 10));
ok('an() and An() choose "an" for 8, 11, 18, 80, 800, 8.68, 11.1 and 18.8, and "a" for 1, 110, 180, 36 and 2.5', ['8', '11', '18', '80', '800', '8.68', '11.1', '18.8'].every(x => Mo.an(x) === 'an') && ['1', '110', '180', '36', '2.5'].every(x => Mo.an(x) === 'a') && Mo.An(8) === 'An' && Mo.An(36) === 'A');

// say() voices symbols and keeps ordinary spaces.
ok('say() keeps the spaces and voices units: "6.88 mΩ" → "6.88 milliohms", "333 μT" → "333 microtesla", "4.50 kN/C"', L.say('6.88 mΩ') === '6.88 milliohms' && L.say('333 μT') === '333 microtesla' && L.say('A field of 4.50 kN/C') === 'A field of 4.50 kilonewtons per coulomb', [L.say('6.88 mΩ'), L.say('333 μT'), L.say('A field of 4.50 kN/C')]);

// ---- skills (B7 #5)
const kinds = L.questionKinds();
const fullSkills = new Set(Object.values(kinds).flat().map(L.skillOf));
ok('questionKinds() covers all 23 unit skills, each a full phys1 skill id', fullSkills.size === 23 && ALL_SKILLS.every(s => [...fullSkills].some(f => f && f.endsWith('.' + s))) && [...fullSkills].every(f => /^phys1\.[a-z-]+\.[a-z-]+$/.test(f)), [...fullSkills]);
ok('Question kinds: every bank id, the seven written answers, the six practice kinds and the 12 final ids, lowercase', [...labIds, ...Object.keys(WR), ...Object.keys(SHEET_OF), ...L.FINAL_IDS].every(id => kinds[id]) && Object.keys(kinds).length === labIds.length + 7 + 6 + 12 && Object.keys(kinds).every(k => k === k.toLowerCase()), Object.keys(kinds).length);
const { ACTIVITIES } = await import(root + '/content/classes/activities.mjs');
const act = ACTIVITIES.find(a => a.id === 'end-of-line');
const STAGES = [['phys1.electric-charge-and-field', 'paint'], ['phys1.ohms-law', 'harness'], ['phys1.circuits', 'pack'], ['phys1.electrical-power', 'power'], ['phys1.magnetism-and-induction', 'motor'], ['phys1.electromagnetic-waves', 'radio']];
ok('The activity (B4): live, public, a lab, MTB, home phys1.electrical-power, the six routes, 4 hours, and every kind mapped to its full skill ids (23 skills)', act && act.title === 'Electricity and Magnetism' && act.status === 'live' && act.access === 'public' && act.type === 'lab' && !act.sport && act.home === 'phys1.electrical-power'
  && act.route === 'learning-lab/end-of-line/' && STAGES.every(([t, r]) => act.stages[t] && act.stages[t].route === r) && Object.keys(act.stages).length === 6 && act.minutes === '4 hours (6 lessons)' && act.objectives.length === 6
  && act.tracking.gameId === 'end-of-line' && Object.keys(kinds).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(x => /^phys1\.[a-z-]+\.[a-z-]+$/.test(x))) && act.skills.length === 23);
ok('The six topics are the course’s Unit 11 topics, four or three skills each', Object.keys(L.TOPICS).join() === 'phys1.electric-charge-and-field,phys1.ohms-law,phys1.circuits,phys1.electrical-power,phys1.magnetism-and-induction,phys1.electromagnetic-waves' && Object.values(L.TOPICS).every((s, i) => s.join() === LESSON_TOPIC[i + 1].join()));

// ---- misconceptions (A8, B4)
const usedCodes = new Set(allQs.flatMap(q => [...(q.traps || []).map(t => t.code), ...(q.options || []).filter(o => !o.correct).map(o => o.code)]));
ok('Every A8 code is named, with feedback, and in exactly one slip group', Object.keys(L.MISCONCEPTIONS).every(c => L.FEEDBACK[c] && grouped.filter(x => x === c).length === 1) && grouped.every(c => codes.has(c)), Object.keys(L.MISCONCEPTIONS).filter(c => grouped.filter(x => x === c).length !== 1));
ok('Every code a trap or a wrong option uses is named and grouped', [...usedCodes].every(c => codes.has(c) && grouped.includes(c)), [...usedCodes].filter(c => !codes.has(c) || !grouped.includes(c)));
ok('The kit’s own codes (sign, wrong-unit) are grouped; no-unit and other-unit are explained but not counted', grouped.includes('sign') && grouped.includes('wrong-unit') && !grouped.includes('no-unit') && !grouped.includes('other-unit'));
ok('The nine slip groups (B4)', Object.keys(L.SLIP_GROUPS).length === 9 && Object.values(L.SLIP_GROUPS).every(x => x.label && x.codes.length), Object.values(L.SLIP_GROUPS).map(x => x.label));

// ---- the workbench
const cards = Object.entries(WORKBENCH);
ok('The workbench has 23 cards, each with the simple side (idea, plain words, formula, symbols, example, the line) and the advanced side (full, steps, properties, errors)', cards.length === 23 && cards.every(([, c]) => c.title && c.simple && ['concept', 'plain', 'formula', 'vars', 'example', 'park'].every(k => c.simple[k]) && c.advanced && ['full', 'steps', 'props', 'errors'].every(k => c.advanced[k])), cards.filter(([, c]) => !c.simple || !c.advanced || !['concept', 'plain', 'formula', 'vars', 'example', 'park'].every(k => c.simple[k]) || !['full', 'steps', 'props', 'errors'].every(k => c.advanced[k])).map(([k]) => k));
ok('No workbench card prints NaN or undefined; the prefix card is there', !/NaN|undefined/.test(JSON.stringify(WORKBENCH)) && /1 mΩ = 0\.001 Ω/.test(PREFIX_CARD));
const labSrc = src('end-of-line.js');
const wbUsed = [...labSrc.matchAll(/wb\(ctx, '(\w+)'\)/g)].map(m => m[1]);
ok('Every workbench card is shown in a lesson, and every card a lesson asks for exists', Object.keys(WORKBENCH).every(k => wbUsed.includes(k)) && wbUsed.every(k => WORKBENCH[k]), { unused: Object.keys(WORKBENCH).filter(k => !wbUsed.includes(k)), missing: wbUsed.filter(k => !WORKBENCH[k]) });
// No card gives an answer away: a number in a card that sits in an item's window (in the item's unit) must be one its prompt shows.
// A card belongs to the lesson whose page shows it; its numbers are compared with that lesson's items and bench.
const PAGES = ['paintPage', 'harnessPage', 'packPage', 'powerPage', 'motorPage', 'radioPage', 'challengePage'].map(f => labSrc.indexOf('function ' + f));
const lessonAt = i => PAGES.filter(p => p >= 0 && p <= i).length;
const cardLesson = Object.fromEntries(Object.keys(WORKBENCH).map(k => [k, lessonAt(labSrc.indexOf(`wb(ctx, '${k}')`))]));
const LESSON_OF_ID = id => ({ pt: 1, hn: 2, pk: 3, pw: 4, mt: 5, rd: 6 })[id.replace(/^(kc|e)-/, '').split('-')[0]];
const wbNums = c => numsIn(JSON.stringify(c).replace(/\b(Examples?|Ex|F|A)\s?\d+(\.\d+)?/g, ' ')).filter(x => !(Number.isInteger(x) && Math.abs(x) < 100));
// Numbers of another kind that sit in a window, kept and reported: the pack card's 13S3P example, 590 Wh, beside
// e-pk-terminal-power (589 W); the rated 250 W (F27), shown all through Lesson 4, beside pw-charge-fast (250 W, F19).
const WB_UNRELATED = [['pack', 590, 'e-pk-terminal-power'], ['power', 250, 'pw-charge-fast'], ['climb', 250, 'pw-charge-fast']];
const wbLeaks = cards.flatMap(([k, c]) => wbNums(c).flatMap(x => Object.values(QQ).filter(q => typeof q.answer === 'number' && LESSON_OF_ID(q.id) === cardLesson[k]
  && Math.abs(x - q.answer) <= wOf(q) && !numsIn(q.prompt).includes(x) && !WB_UNRELATED.some(([a, v, b]) => a === k && v === x && b === q.id)).map(q => [k, x, q.id])));
ok('Every card sits in one lesson, and no card prints a number (other than a small whole number or a source label) an item or bench of its lesson asks for, unless that item’s prompt shows it', Object.values(cardLesson).every(n => n >= 1 && n <= 6) && wbLeaks.length === 0, wbLeaks.slice(0, 12));

// ---- the unlock table and the gates (B3, B7 #7)
const fakeP = done => ({ done: id => done.has(id) });
const none = fakeP(new Set()), all = fakeP(new Set(labIds));
const ulIds = Object.values(Mo.UNLOCK).flat();
ok('Every id in the unlock table is a bank item', ulIds.every(id => QQ[id]), ulIds.filter(id => !QQ[id]));
const lockBad = [];
for (const [bench, ids] of Object.entries(Mo.UNLOCK)) for (const id of ids) {
  const q = QQ[id], unit = q.type === 'quantity' ? q.unit : null;
  if (!U.lockedBy(none, bench, q.answer, unit)) lockBad.push([bench, id, 'not locked']);
  if (q.type === 'quantity') { const f = Qk.unitOf(q.unit).factor, si = Object.entries({ N: 'force', 'N/C': 'electric field', 'Ω': 'resistance', V: 'voltage', A: 'current', Ah: 'charge', C: 'charge', Wh: 'energy', J: 'energy', W: 'power', 'N·m': 'torque', Hz: 'frequency', s: 'time', m: 'length', T: 'magnetic field', kg: 'mass' }).find(([u, k]) => Qk.unitOf(u).kind === Qk.unitOf(q.unit).kind && (k !== 'charge' || u === 'C'));
    if (si && !U.lockedBy(none, bench, q.answer * f / Qk.unitOf(si[0]).factor, si[0])) lockBad.push([bench, id, 'not locked in ' + si[0]]); }
  const only = fakeP(new Set(labIds.filter(x => x !== id))), by = U.lockedBy(only, bench, q.answer, unit);
  if (by !== id) lockBad.push([bench, id, 'locked by', by]);
  if (U.lockedBy(all, bench, q.answer, unit)) lockBad.push([bench, id, 'still locked when done']);
}
ok(`Every bench reading that equals an unanswered item’s answer (in its unit or in SI) is locked, by that item, and unlocks once it is answered (${ulIds.length} items, 7 benches)`, lockBad.length === 0, lockBad.slice(0, 10));
const presetBad = [];
const chk = (bench, v, unit, want) => { const by = U.lockedBy(none, bench, v, unit); if (by !== want) presetBad.push([bench, v, unit, by, want]); };
chk('paint', coulomb(Q1, Q2, R_GRAIN), 'N', 'pt-force'); chk('paint', coulomb(Q1, Q2, 2 * R_GRAIN), 'N', 'pt-double'); chk('paint', fieldPoint(Q2, R_GRAIN), 'N/C', 'pt-field-calc');
chk('harness', R_THICK, 'Ω', 'hn-res-thick'); chk('harness', R_THIN, 'Ω', 'hn-res-thin');
chk('pack', PACK.V, 'V', 'pk-v'); chk('pack', PACK.Ah, 'Ah', 'pk-ah'); chk('pack', PACK.Wh, 'Wh', 'pk-wh'); chk('pack', PACK.r, 'Ω', 'pk-int-r'); chk('pack', terminal(PACK.V, I_PEAK, PACK.r), 'V', 'pk-sag'); chk('pack', PACK.kg, 'kg', 'pk-mass');
chk('power', I_PEAK, 'A', 'pw-peak-i'); chk('power', I_RATED, 'A', 'pw-rated-i'); chk('power', pI2R(I_PEAK, PACK.r), 'W', 'pw-pack-heat'); chk('power', pI2R(I_PEAK, R_THICK), 'W', 'pw-cable-thick'); chk('power', P_CLIMB, 'W', 'pw-climb-mech'); chk('power', P_ELEC, 'W', 'pw-motor-elec');
chk('motor', wireB(I_PEAK, 0.010), 'T', 'mt-cable-b'); chk('motor', F_PULSE, 'Hz', 'mt-sensor-hz'); chk('motor', coilTorque(COIL.N, I_COIL, COIL.A, COIL.B), 'N·m', 'mt-torque'); chk('motor', E_DESC_J, 'J', 'mt-regen-wh'); chk('motor', E_DESC_WH / PACK.Wh * 100, null, 'mt-regen-pct');
chk('radio', F_LED, 'Hz', 'rd-led-f'); chk('radio', EV_LED * E_CH, 'J', 'rd-photon'); chk('radio', lambda(BLE_MID), 'm', 'rd-ble-lambda'); chk('radio', lambda(GPS_L1), 'm', 'rd-gps-lambda');
ok('The benches’ own model readings (the T-36’s pack, cable, climb, coil, wheel, descent and LED) are locked by the right item before it is answered', presetBad.length === 0, presetBad);
ok('A reading no item asks for is shown (36 V across 20 Ω, 1.8 A, on the network board; 10 km/h pulses on the wheel)', !U.lockedBy(none, 'network', 1.8, 'A') && !U.lockedBy(none, 'motor', pulseHz(kmh(10), CIRC), 'Hz') && U.reading(none, 'motor', 1.19, 'Hz', 'x') === 'x' && U.reading(none, 'motor', F_PULSE, 'Hz', 'x') === U.LOCKED);
const gateIds = Object.entries(L.GATES);
ok('Every gated question and every item it waits for exists; waitingFor() lists what is still to do', gateIds.every(([id, w]) => (QQ[id] || WR[id]) && w.every(x => QQ[x])) && U.waitingFor(none, 'pk-wh').join() === 'pk-v,pk-ah' && U.waitingFor(all, 'pk-wh').length === 0, gateIds.filter(([id, w]) => !(QQ[id] || WR[id]) || !w.every(x => QQ[x])));
// Unrelated numbers that happen to sit in a window: hn-time's 10.5 A (hn-res-al is 10.6 mΩ); pk-mass's 50 cells (kc-pk-3 is 50.4 V).
const GATE_UNRELATED = [['hn-time', 'hn-res-al'], ['pk-mass', 'kc-pk-3']];
const gateMiss = allNum.filter(q => QQ[q.id] === q).flatMap(q => Object.values(QQ).filter(o => o !== q && LESSON_OF_ID(o.id) === LESSON_OF_ID(q.id) && typeof o.answer === 'number' && Math.abs(o.answer) >= 10 && !Number.isInteger(o.answer) && numsIn([q.prompt, ...(q.hints || [])].join(' ')).some(x => Math.abs(x - o.answer) <= wOf(o)) && !numsIn(o.prompt).some(x => Math.abs(x - o.answer) <= wOf(o)))
  .filter(o => !(L.GATES[q.id] || []).includes(o.id) && !GATE_UNRELATED.some(([a, b]) => a === q.id && b === o.id)).map(o => [q.id, 'shows', o.id, o.answer]));
ok('A prompt or hint that shows another same-lesson item’s (non-whole, 10 or more) answer waits for it (GATES)', gateMiss.length === 0, gateMiss.slice(0, 12));

// ---- the plain names, the lab, the report
const LAB = (await import(new URL('end-of-line.js', base))).LAB;
ok('The lab’s title is the one constant, "Electricity and Magnetism", and the final, report and challenge use the plain names', Mo.TITLE === 'Electricity and Magnetism' && LAB.title === Mo.TITLE && Mo.STORY.final === 'Unit 11 Final' && Mo.STORY.report === 'Unit 11 Report' && Mo.STORY.challenge === 'Unit 11 Challenge'
  && /title: STORY\.final/.test(labSrc) && /title: STORY\.report/.test(labSrc) && /label: 'Engineer challenge'/.test(labSrc) && !/Sign-Off Sheet|Line Certified|Line Engineer|Line Change|Paint Booth|Pack Room|Power Budget|Motor Bench|Radio Check|Field Reader|Harness Tester|Pack Builder|Power Budgeter|Motor Mind|Signal Checker/.test(labSrc + src('logic/questions.js') + src('components/sheet.js') + src('components/labs.js') + src('main.js') + src('index.html')));
const sheetSrc = src('components/sheet.js');
const reportIds = [...sheetSrc.matchAll(/A\('([a-z0-9-]+)'\)/g)].map(m => m[1]);
ok('The Unit 11 Report reads only saved answers that exist in the bank (A9), and never recalculates', reportIds.length >= 25 && reportIds.every(id => QQ[id]) && !/coulombForce|wireResistance|packOf|climbPower|photonEnergy/.test(sheetSrc), reportIds.filter(id => !QQ[id]));

// ---- brands, workaround words, disclaimers (B6)
const LAB_FILES = ['end-of-line.js', 'main.js', 'index.html', 'styles/end-of-line.css', 'logic/model.js', 'logic/questions.js', 'logic/unlock.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'];
const labText = LAB_FILES.map(src).join('\n'), spaceText = readFileSync(root + '/learning-lab/video-spaces/labs/end-of-line.js', 'utf8');
const modelSrc = src('logic/model.js'), refsStart = modelSrc.indexOf('export const REFS'), refsEnd = modelSrc.indexOf('export const GUN_V');
const outsideRefs = labText.replace(modelSrc.slice(refsStart, refsEnd), '') + '\n' + spaceText;
const BRANDS = /\b(bosch|powertube|molicel|bmz|conger|nordson|encore|gema|ppg|schmidt|garmin|shimano|cyclingnews)\b|\bSON\b/i;
const brandHit = (outsideRefs.match(new RegExp(BRANDS.source, 'gi')) || []).filter(w => w === 'SON' || w.toUpperCase() !== 'SON');
ok('No brand outside the lab’s REFS (B6): not in a prompt, card, drawing label, the report or a media space', refsStart > 0 && refsEnd > refsStart && brandHit.length === 0, brandHit);
const WORKAROUND = /tuning kit|\bchips?\b|derestrict|unlock the limit|bypass|remove the limit|dongle|fool the sensor|move the magnet|sensor gap/i;
ok('No speed-limit workaround word anywhere in the lab or its media spaces (B6)', !WORKAROUND.test(labText + spaceText), (labText + spaceText).match(WORKAROUND));
const flat = s => s.replace(/[‘’]/g, "'");
const restText = flat(LAB_FILES.filter(f => f !== 'logic/model.js').map(src).join('\n'));
ok('The five disclaimers are the model’s constants, word for word, and each is shown (B6)', Mo.DISCLAIMERS.length === 5 && Mo.DISCLAIMERS.every(t => flat(modelSrc).includes(flat(t))) && ['FICTION_NOTE', 'BATTERY_NOTE', 'LIMIT_NOTE', 'GUN_NOTE', 'MODEL_NOTE'].every(n => restText.includes(n)) && /DISCLAIMERS/.test(sheetSrc + labSrc));
ok('The wheel bench has no control that changes the speed signal (B6, B7 #9)', (b => /speed sensor/.test(b) && !/signal'?\s*[,:]\s*(range|seg|slider|toggle)/i.test(b) && !/(range|segs?|slider|toggle)\([^)]*signal/i.test(b))(src('components/labs.js').slice(src('components/labs.js').indexOf('export function wheelBench'), src('components/labs.js').indexOf('export function motorBench'))));
ok('No innerHTML in the lab', !/innerHTML/.test(labText));
ok('Only main.js talks to the site', LAB_FILES.filter(f => f !== 'main.js' && f !== 'index.html').every(f => !/js\/(progress|auth|supabase)|\/js\/|supabase/i.test(src(f))));

// ---- the media spaces (B5)
const VS = (await import(root + '/learning-lab/video-spaces/labs/end-of-line.js')).default;
const routes = ['start', ...L.MISSION_IDS, 'xl'];
const anchorOk = a => a === null || (a.startsWith('eol-wb-') ? wbUsed.includes(a.slice(7)) : labSrc.includes(`'${a}'`));
ok('Eight media spaces: the opening page, one per lesson and the Engineer challenge, each after an element the lab draws', VS.lab === 'end-of-line' && VS.sport === 'mtb' && VS.spaces.length === 8 && routes.every(r => VS.spaces.filter(s => s.route === r).length === 1) && VS.spaces.every(s => s.title && s.watch && s.film && anchorOk(s.after)), VS.spaces.map(s => [s.route, s.after, anchorOk(s.after)]));
const spaceData = JSON.stringify(VS.spaces), NOT_SHOWN = /charging|charger|charge (the|a|its) (battery|pack|bike)|open(ed|ing)? (the |a )?(battery|pack|panel)(?!s opened)|speed sensor|sensor('s)? (mount|magnet|gap)|wheel magnet|speed limit|km\/h|cut-?off/i;
ok('No media space shows charging, an opened battery, a sensor’s mounting or a speed limit', !NOT_SHOWN.test(spaceData), spaceData.match(NOT_SHOWN));

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

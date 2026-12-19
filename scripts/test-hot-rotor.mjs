#!/usr/bin/env node
// Tests for Hot Rotor (learning-lab/hot-rotor/, Mathlete MTB, Physics Unit 9:
// Thermal Physics), against the approved spec
// (lesson-specifications/approved/physics/physics-u9-thermal-physics.md).
//  - Part 1 is the spec's A10.1 script: every thermal formula written out
//    here, independently of the kit's thermal.js, with every item's key and
//    traps, the practice sheets and the final's four rounds.
//  - Part 2 compares the lab with it (the lab computes through thermal.js):
//    the model; every lesson item accepts the key (typed with its unit where
//    it has one, and at three figures) and rejects each trap with its code;
//    every sheet of every practice space and every final round likewise;
//    units (B7 #3); the kind examples accept no answer; no hint prints its
//    answer; the 15 skills and the activity map (B7 #5); misconception codes
//    named and grouped (B4); the worked examples; the workbench's cards; the
//    benches' pure parts; say() keeps its spaces.
//   node scripts/test-hot-rotor.mjs   (add -v to list every check)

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


// ---------------- facts (brief F#) ----------------
const C = { steel: 452, al: 900, cu: 387, water: 4186 };        // J/(kg·°C) (F5)
const KC = { al: 220, steel: 80, stainless: 14 };               // W/(m·°C) (F10)
const SIGMA = 5.67e-8;                                          // (F11)
const R = 8.31;                                                 // J/(mol·K) (F8)
const ABS0 = 273.15;                                            // (F6)
const EFF = { rider: 0.20, gasoline: 0.30, diesel: 0.35, motor: 0.98 };   // (F12)
const CDA = 0.357;                                              // m² (F4)
const T_HALT_K = 550, T_PEAK_K = 408, DOT4_DRY = 230, DOT4_WET = 155;      // F2, F3, F9
const H_VAL = 700, H_TOP = 3330;                                // m (F17)
const P_VAL = 93.28, P_TOP = 67.31;                             // kPa, Glacier to Valley's NASA values (F17), shown to students

// ---------------- model values (A#) ----------------
const M = 100;                                                  // rider and bike, kg
const SPLIT = 0.6;                                              // front share (A3)
const M_RING = 0.100, M_CTR = 0.046;                            // kg steel ring (A2); aluminium centre (spec: 146 g − 100 g, F7)
const V_STOP = 15;                                              // m/s
const GRADE = 0.20, V_SEC = 10, T_SEC = 20;                     // the steep section (A4)
const RHO_AIR = 1.15;                                           // kg/m³ (U8)
const H_COOL = { 0: 0.8, 5: 2.4, 10: 4.0, 15: 5.6 };            // W/°C, the model cooling coefficient (A5)
const E_RING = 0.50;                                            // emissivity, model value (A5)
const R_OUT = 0.090, R_IN = 0.070;                              // m, the braking band (model)
const A_ARMS = 60e-6, D_ARMS = 0.015;                           // m², m: the conduction path to the centre (model)
const T_TENT = 20, SET = 180, V_TIRE = 0.0070, T_WARM = 35;     // °C, kPa gauge, m³ (7.0 L), °C (A6, model)

// ---------------- formulas (A5) ----------------
const cToK = c => c + ABS0, kToC = k => k - ABS0;
const cToF = c => 1.8 * c + 32, fToC = f => (f - 32) / 1.8;
const nasaT = h => 15.04 - 0.00649 * h;                          // °C (F17)
const heatQ = (m, c, dT) => m * c * dT;
const riseOf = (Q, m, c) => Q / (m * c);
const ke = (m, v) => 0.5 * m * v * v;
const mix = (C1, T1, C2, T2) => (C1 * T1 + C2 * T2) / (C1 + C2);
const sinOfGrade = gr => gr / Math.sqrt(1 + gr * gr);
const dragP = v => 0.5 * RHO_AIR * CDA * v ** 3;
const conduction = (k, A, dT, d) => k * A * dT / d;
const radiation = (e, A, Tk) => SIGMA * e * A * Tk ** 4;
const convection = (h, T, Tair) => h * (T - Tair);
const steady = (P, h, Tair) => Tair + P / h;
const atFixedV = (Pabs, T1c, T2c) => Pabs * cToK(T2c) / cToK(T1c);
const moles = (PkPa, Vm3, Tc) => PkPa * 1000 * Vm3 / (R * cToK(Tc));
const firstLaw = (Q, W) => Q - W;
const dS = (Q, Tk) => Q / Tk;

// ---------------- the model's numbers ----------------
const T_VAL = nasaT(H_VAL), T_TOP = nasaT(H_TOP);
const KE = ke(M, V_STOP), Q_FRONT = SPLIT * KE, Q_REAR = (1 - SPLIT) * KE;
const C_RING = M_RING * C.steel, C_CTR = M_CTR * C.al;
const DT_STOP = riseOf(Q_FRONT, M_RING, C.steel);
const sinT = sinOfGrade(GRADE), DROP = V_SEC * sinT;
const P_PE = M * g * DROP, P_DRAG = dragP(V_SEC), P_BRAKE = P_PE - P_DRAG, P_FRONT = SPLIT * P_BRAKE;
const Q_SEC = P_FRONT * T_SEC, DT_SEC = Q_SEC / C_RING;
const T_HALT_C = kToC(T_HALT_K);
const Q_TO_HALT = heatQ(M_RING, C.steel, T_HALT_C - T_VAL);
const V_TO_HALT = Math.sqrt(2 * Q_TO_HALT / (SPLIT * M));
const A_RING = 2 * Math.PI * (R_OUT ** 2 - R_IN ** 2);
const RAD_HALT = radiation(E_RING, A_RING, T_HALT_K);
const STEADY = steady(P_FRONT, H_COOL[10], T_VAL);
const P_ABS_TENT = SET + P_VAL, P_ABS_TOP = atFixedV(P_ABS_TENT, T_TENT, T_TOP), GAUGE_TOP = P_ABS_TOP - P_TOP;
const N_TIRE = moles(P_ABS_TENT, V_TIRE, T_TENT);
const GAUGE_WARM = atFixedV(P_ABS_TENT, T_TENT, T_WARM) - P_VAL;
const PE_DROP = M * g * (H_TOP - H_VAL);

ok('model: KE 11 250 J', Math.abs(KE - 11250) < 1e-9);
ok('model: one stop warms the ring about 149 °C', Math.abs(DT_STOP - 149.34) < 0.01, DT_STOP);
ok('model: the ring and centre hold similar energy per degree', C_CTR / C_RING > 0.85 && C_CTR < C_RING);
ok('model: steep section brake power about 1.72 kW', Math.abs(P_BRAKE - 1716.7) < 1, P_BRAKE);
ok('model: 20 s with no cooling passes the 550 K halt', T_VAL + DT_SEC > T_HALT_C);
ok('model: steady temperature just under the 550 K halt', STEADY < T_HALT_C && STEADY > T_HALT_C - 15, STEADY);
ok('model: steady temperature above DOT 4 dry minimum (context)', STEADY > DOT4_DRY);
ok('model: radiation small beside the brake power at 550 K', RAD_HALT < 0.1 * P_FRONT, RAD_HALT);
ok('model: cold nearly cancels the altitude for the tire', Math.abs(GAUGE_TOP - SET) < 5, GAUGE_TOP);
ok('model: the start is colder than the tent', T_TOP < 0 && T_TOP > -7);
ok('model: one-stop speed to the halt about 20 m/s', Math.abs(V_TO_HALT - 20.03) < 0.01, V_TO_HALT);

// ---------------- the question bank (A7): [id, lesson, skill, kind, key, traps, shown] ----------------
const Q = [];
const q = (id, lesson, skill, kind, key, traps = [], shown) => Q.push({ id, lesson, skill, kind, key, traps, shown });
const ch = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'choice' });
const wr = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'written' });

// Lesson 1: The Readout (temperature-and-heat)
q('rd-k-c', 1, 'temperature-scales', 'number', kToC(T_HALT_K), [[T_HALT_K + ABS0, 'added-273'], [T_HALT_K, 'same-value']]);
q('rd-peak', 1, 'temperature-scales', 'number', kToC(T_PEAK_K), [[T_PEAK_K + ABS0, 'added-273'], [T_PEAK_K, 'same-value']]);
q('rd-c-k', 1, 'temperature-scales', 'number', cToK(DOT4_DRY), [[DOT4_DRY - ABS0, 'subtracted-273'], [DOT4_DRY, 'same-value']]);
q('rd-c-f', 1, 'temperature-scales', 'number', cToF(DOT4_DRY), [[1.8 * DOT4_DRY, 'forgot-32'], [DOT4_DRY * 5 / 9 + 32, 'inverted-scale'], [fToC(DOT4_DRY), 'inverted-scale']]);
q('rd-start-k', 1, 'temperature-scales', 'number', cToK(T_TOP), [[ABS0 - T_TOP, 'sign-slip'], [T_TOP - ABS0, 'subtracted-273']], -6.57);
q('rd-start-f', 1, 'temperature-scales', 'number', cToF(-6.57), [[1.8 * -6.57, 'forgot-32'], [-6.57 * 5 / 9 + 32, 'inverted-scale']]);
q('rd-diff-k', 1, 'temperature-scales', 'number', 150, [[150 + ABS0, 'added-273']]);
q('rd-diff-f', 1, 'temperature-scales', 'number', 1.8 * 150, [[1.8 * 150 + 32, 'added-32-to-change'], [150, 'same-value']]);
ch('rd-heat-def', 1, 'temperature-heat');
ch('rd-energy-vs-temp', 1, 'temperature-heat');
ch('rd-equil', 1, 'thermal-equilibrium');
q('rd-equil-num', 1, 'thermal-equilibrium', 'number', mix(45.2, 150, 41.4, 20), [[(150 + 20) / 2, 'simple-average'], [150, 'same-value']]);
wr('rd-write', 1, 'temperature-heat');
q('kc-rd-1', 1, 'temperature-scales', 'number', kToC(300), [[300 + ABS0, 'added-273']]);
ch('kc-rd-2', 1, 'temperature-heat');
q('kc-rd-3', 1, 'temperature-scales', 'number', fToC(68), [[68 * 1.8 + 32, 'inverted-scale'], [68 - 32, 'forgot-ratio']]);
ch('kc-rd-4', 1, 'thermal-equilibrium');

// Lesson 2: One Hard Stop (specific-heat)
q('sp-ke', 2, 'braking-heat', 'energy', KE, [[0.5 * M * V_STOP, 'forgot-square'], [M * V_STOP ** 2, 'forgot-half']]);
q('sp-front', 2, 'braking-heat', 'energy', Q_FRONT, [[Q_REAR, 'swapped-brakes'], [KE, 'whole-energy']]);
q('sp-dt', 2, 'specific-heat', 'number', DT_STOP, [[Q_FRONT / (100 * C.steel), 'grams-for-kg'], [KE / C_RING, 'whole-energy'], [riseOf(Q_FRONT, M_RING, C.al), 'wrong-material']]);
q('sp-final', 2, 'specific-heat', 'number', 10.5 + DT_STOP, [[DT_STOP, 'forgot-start'], [DT_STOP - 10.5, 'subtracted-start']]);
q('sp-rear', 2, 'braking-heat', 'number', riseOf(Q_REAR, M_RING, C.steel), [[DT_STOP, 'swapped-brakes']]);
q('sp-al', 2, 'heat-capacity', 'number', riseOf(Q_FRONT, M_RING, C.al), [[DT_STOP, 'same-value'], [riseOf(Q_FRONT, M_RING, C.steel) * 900 / 452, 'inverse-flipped']]);
q('sp-water', 2, 'heat-capacity', 'number', riseOf(Q_FRONT, M_RING, C.water), [[DT_STOP, 'same-value']]);
q('sp-cap-ring', 2, 'heat-capacity', 'heat capacity', C_RING, [[C.steel, 'forgot-mass'], [M_RING * 1000 * C.steel, 'grams-for-kg']]);
q('sp-cap-ctr', 2, 'heat-capacity', 'heat capacity', C_CTR, [[C.al, 'forgot-mass'], [M_CTR * C.steel, 'wrong-material']]);
ch('sp-compare', 2, 'heat-capacity');
q('sp-find-c', 2, 'specific-heat', 'specific heat', 5650 / (0.250 * 50.0), [[5650 / 0.250, 'forgot-dt'], [5650 * 0.250 * 50, 'multiplied']]);
ch('sp-which', 2, 'specific-heat');
q('sp-to-halt', 2, 'specific-heat', 'energy', heatQ(M_RING, C.steel, T_HALT_C - 10.5), [[heatQ(M_RING, C.steel, T_HALT_C), 'forgot-start'], [heatQ(M_RING, C.steel, T_HALT_K - 10.5), 'kelvin-minus-celsius']], undefined);
q('sp-speed', 2, 'braking-heat', 'velocity', Math.sqrt(2 * 12000 / (SPLIT * M)), [[Math.sqrt(2 * 12000 / M), 'whole-energy'], [2 * 12000 / (SPLIT * M), 'forgot-root']]);
q('sp-drop', 2, 'braking-heat', 'power', M * g * 1.96, [[M * 1.96, 'forgot-g'], [M * g * V_SEC, 'whole-speed']]);
q('sp-drag', 2, 'braking-heat', 'power', P_DRAG, [[RHO_AIR * CDA * V_SEC ** 3, 'forgot-half'], [0.5 * RHO_AIR * CDA * V_SEC ** 2, 'v-squared']]);
q('sp-brake-p', 2, 'braking-heat', 'power', 1922 - 205, [[1922, 'forgot-drag'], [1922 + 205, 'added-drag']]);
q('sp-section', 2, 'braking-heat', 'number', SPLIT * 1717 * T_SEC / C_RING, [[1717 * T_SEC / C_RING, 'whole-energy'], [SPLIT * 1717 / C_RING, 'forgot-time']]);
wr('sp-write', 2, 'braking-heat');
q('kc-sp-1', 2, 'specific-heat', 'energy', heatQ(0.5, C.water, 10), [[heatQ(500, C.water, 10), 'grams-for-kg']]);
ch('kc-sp-2', 2, 'heat-capacity');
q('kc-sp-3', 2, 'specific-heat', 'number', riseOf(3000, 0.080, C.steel), [[3000 / (80 * C.steel), 'grams-for-kg']]);
ch('kc-sp-4', 2, 'braking-heat');

// Lesson 3: Cool Down (heat-transfer)
ch('ht-mode-pads', 3, 'transfer-modes');
ch('ht-mode-air', 3, 'transfer-modes');
ch('ht-mode-glow', 3, 'transfer-modes');
q('ht-cond-al', 3, 'cooling-factors', 'power', conduction(KC.al, A_ARMS, 100, D_ARMS), [[conduction(KC.al, 60, 100, D_ARMS), 'mm2-not-m2'], [conduction(KC.al, A_ARMS, 100, 15), 'mm-not-m']]);
q('ht-cond-ss', 3, 'cooling-factors', 'power', conduction(KC.stainless, A_ARMS, 100, D_ARMS), [[conduction(KC.al, A_ARMS, 100, D_ARMS), 'wrong-material']]);
q('ht-cond-ratio', 3, 'cooling-design', 'number', KC.al / KC.stainless, [[KC.stainless / KC.al, 'ratio-upside-down']]);
q('ht-rad', 3, 'transfer-modes', 'power', radiation(E_RING, A_RING, T_HALT_K), [[radiation(E_RING, A_RING, T_HALT_C), 'celsius-for-kelvin'], [radiation(1, A_RING, T_HALT_K), 'forgot-e']]);
q('ht-rad-double', 3, 'cooling-factors', 'number', 16, [[2, 'linear-t4'], [4, 'squared-t4']]);
q('ht-conv', 3, 'cooling-factors', 'power', convection(4.0, 200, 10.5), [[4.0 * 200, 'forgot-air'], [4.0 * (200 + 10.5), 'added-air']]);
q('ht-conv-slow', 3, 'cooling-factors', 'power', convection(2.4, 200, 10.5), [[convection(4.0, 200, 10.5), 'wrong-speed']]);
q('ht-rate', 3, 'cooling-factors', 'number', convection(4.0, 250, 10.5) / C_RING, [[convection(4.0, 250, 10.5), 'power-for-rate'], [4.0 * 250 / C_RING, 'forgot-air']]);
q('ht-steady', 3, 'cooling-design', 'number', steady(1030, 4.0, 10.5), [[1030 / 4.0, 'forgot-air'], [10.5 + 1030 * 4.0, 'multiplied']]);
q('ht-steady-big', 3, 'cooling-design', 'number', steady(1030, 5.0, 10.5), [[steady(1030, 4.0, 10.5), 'same-value'], [1030 / 5.0, 'forgot-air']]);
ch('ht-heavier', 3, 'cooling-design');
wr('ht-write', 3, 'cooling-design');
ch('kc-ht-1', 3, 'transfer-modes');
q('kc-ht-2', 3, 'cooling-factors', 'power', convection(3.0, 160, 10), [[3.0 * 160, 'forgot-air']]);
ch('kc-ht-3', 3, 'cooling-factors');
q('kc-ht-4', 3, 'cooling-factors', 'power', conduction(KC.steel, 1.0e-4, 50, 0.020), [[conduction(KC.steel, 1.0e-4, 50, 20), 'mm-not-m']]);

// Lesson 4: Cold Start (thermodynamics)
q('gl-abs', 4, 'gas-law', 'pressure', P_ABS_TENT, [[SET, 'same-value'], [SET - P_VAL, 'subtracted']]);
q('gl-moles', 4, 'gas-law', 'number', moles(273.3, V_TIRE, T_TENT), [[moles(273.3, V_TIRE, T_TENT) / 1000, 'kpa-for-pa'], [273.3e3 * V_TIRE / (R * T_TENT), 'celsius-for-kelvin'], [moles(SET, V_TIRE, T_TENT), 'gauge-in-gas-law']]);
q('gl-top-abs', 4, 'pressure-temperature', 'pressure', atFixedV(273.3, T_TENT, -6.57), [[273.3 * -6.57 / T_TENT, 'celsius-ratio'], [273.3 * cToK(T_TENT) / cToK(-6.57), 'inverted-ratio']]);
q('gl-top-gauge', 4, 'pressure-temperature', 'pressure', 248.5 - P_TOP, [[206.0, 'forgot-cold'], [248.5, 'absolute-for-gauge'], [SET * cToK(-6.57) / cToK(T_TENT), 'gauge-in-gas-law']]);
q('gl-warm', 4, 'pressure-temperature', 'pressure', atFixedV(273.3, T_TENT, T_WARM) - P_VAL, [[SET * cToK(T_WARM) / cToK(T_TENT), 'gauge-in-gas-law'], [273.3 * T_WARM / T_TENT - P_VAL, 'celsius-ratio'], [atFixedV(273.3, T_TENT, T_WARM), 'absolute-for-gauge']]);
ch('gl-why-k', 4, 'gas-law');
q('fl-ring', 4, 'first-law', 'energy', firstLaw(6750, 0), [[-6750, 'sign-slip']]);
q('fl-cool', 4, 'first-law', 'energy', firstLaw(-958, 0), [[958, 'sign-slip']]);
q('fl-spring', 4, 'first-law', 'energy', firstLaw(-10, -40), [[-50, 'sign-slip'], [50, 'sign-slip'], [-30, 'sign-slip']]);
ch('fl-tire', 4, 'first-law');
wr('gl-write', 4, 'pressure-temperature');
ch('kc-gl-1', 4, 'pressure-temperature');
q('kc-gl-2', 4, 'pressure-temperature', 'pressure', 200 * 330 / 300, [[200 * 300 / 330, 'inverted-ratio']]);
q('kc-gl-3', 4, 'first-law', 'energy', firstLaw(500, 200), [[700, 'sign-slip']]);
ch('kc-gl-4', 4, 'gas-law');

// Lesson 5: One Way Down (entropy)
q('en-pe', 5, 'efficiency-limit', 'energy', PE_DROP, [[M * (H_TOP - H_VAL), 'forgot-g'], [M * g * H_TOP, 'wrong-height']]);
q('en-food', 5, 'efficiency-limit', 'energy', 2.577e6 / EFF.rider, [[2.577e6 * EFF.rider, 'multiplied']]);
q('en-heat', 5, 'efficiency-limit', 'energy', 2.577e6 / EFF.rider - 2.577e6, [[2.577e6 / EFF.rider, 'input-for-heat']]);
q('en-input', 5, 'efficiency-limit', 'power', 250 / EFF.rider, [[250 * EFF.rider, 'multiplied']]);
q('en-body-heat', 5, 'efficiency-limit', 'power', 250 / EFF.rider - 250, [[250 / EFF.rider, 'input-for-heat'], [250 * 0.8, 'heat-of-output']]);
q('en-motor-heat', 5, 'efficiency-limit', 'power', 250 / EFF.motor - 250, [[250 * 0.02, 'heat-of-output'], [250 / EFF.motor, 'input-for-heat']]);
ch('en-why', 5, 'efficiency-limit');
ch('en-flow', 5, 'second-law');
ch('en-back', 5, 'second-law');
q('en-ds-ring', 5, 'entropy', 'heat capacity', dS(-1000, cToK(250)), [[1000 / cToK(250), 'sign-slip'], [-1000 / 250, 'celsius-for-kelvin']]);
q('en-ds-air', 5, 'entropy', 'heat capacity', dS(1000, cToK(10.5)), [[1000 / 10.5, 'celsius-for-kelvin'], [-1000 / cToK(10.5), 'sign-slip']]);
q('en-ds-total', 5, 'entropy', 'heat capacity', dS(1000, cToK(10.5)) - dS(1000, cToK(250)), [[dS(1000, cToK(10.5)) + dS(1000, cToK(250)), 'sign-slip'], [0, 'conserved-entropy']]);
ch('en-spread', 5, 'entropy');
wr('en-write', 5, 'second-law');
q('kc-en-1', 5, 'efficiency-limit', 'energy', 600 * EFF.gasoline, [[600 / EFF.gasoline, 'inverted-rate']]);
ch('kc-en-2', 5, 'entropy');
q('kc-en-3', 5, 'entropy', 'heat capacity', 600 / 300, [[600 * 300, 'multiplied']]);
ch('kc-en-4', 5, 'second-law');

// rounded values a prompt shows: [label, shown, exact]
const SHOWN = [['rd-start-k: −6.57 °C', -6.57, T_TOP], ['rd-equil-num: 45.2 J/°C', 45.2, C_RING], ['rd-equil-num: 41.4 J/°C', 41.4, C_CTR],
  ['sp-final: 10.5 °C', 10.5, T_VAL], ['sp-to-halt: 276.85 °C', 276.85, T_HALT_C], ['sp-speed: 12 000 J', 12000, Q_TO_HALT],
  ['sp-drop: 1.96 m/s', 1.96, DROP], ['sp-brake-p: 1922 W', 1922, P_PE], ['sp-brake-p: 205 W', 205, P_DRAG], ['sp-section: 1717 W', 1717, P_BRAKE],
  ['ht-steady: 1030 W', 1030, P_FRONT], ['ht-rate/fl-cool: 958 W', 958, convection(4.0, 250, T_VAL)],
  ['gl-moles: 273.3 kPa', 273.3, P_ABS_TENT], ['gl-top-gauge: 248.5 kPa', 248.5, P_ABS_TOP], ['en-food: 2.577 MJ', 2.577e6, PE_DROP],
  ['fl-ring: 6750 J', 6750, Q_FRONT]];
for (const [label, s, x] of SHOWN) ok('shown value within 1% of exact: ' + label, Math.abs(s - x) <= Math.abs(x) * 0.01 + 0.005, [s, x]);
// keys computed from shown values stay inside the exact key's window
const exactKeys = {
  'rd-start-k': cToK(T_TOP), 'sp-final': T_VAL + DT_STOP, 'sp-speed': V_TO_HALT, 'sp-drop': P_PE, 'sp-brake-p': P_BRAKE, 'sp-section': DT_SEC,
  'ht-steady': STEADY, 'gl-moles': N_TIRE, 'gl-top-abs': P_ABS_TOP, 'gl-top-gauge': GAUGE_TOP, 'gl-warm': GAUGE_WARM,
  'en-food': PE_DROP / EFF.rider, 'en-heat': PE_DROP / EFF.rider - PE_DROP, 'rd-equil-num': mix(C_RING, 150, C_CTR, 20),
  'sp-to-halt': Q_TO_HALT, 'fl-cool': -convection(4.0, 250, T_VAL),
};
for (const [id, x] of Object.entries(exactKeys)) { const it = Q.find(i => i.id === id); ok('shown-value key inside exact window: ' + id, inWin(it.key, x), [it.key, x]); }

const LESSON_TOPIC = { 1: ['temperature-heat', 'temperature-scales', 'thermal-equilibrium'], 2: ['specific-heat', 'braking-heat', 'heat-capacity'], 3: ['transfer-modes', 'cooling-factors', 'cooling-design'], 4: ['gas-law', 'pressure-temperature', 'first-law'], 5: ['second-law', 'efficiency-limit', 'entropy'] };
const ALL_SKILLS = Object.values(LESSON_TOPIC).flat();
ok('15 skills', ALL_SKILLS.length === 15);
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

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-rd-convert'] = [];
for (const c of range(0, 300, 20)) sheets['p-rd-convert'].push({ ask: `${c} °C → K`, key: cToK(c), traps: [[c - ABS0, 'subtracted-273']] });
for (const k of range(300, 600, 20)) sheets['p-rd-convert'].push({ ask: `${k} K → °C`, key: kToC(k), traps: [[k + ABS0, 'added-273']] });
for (const c of range(0, 300, 20)) sheets['p-rd-convert'].push({ ask: `${c} °C → °F`, key: cToF(c), traps: c ? [[1.8 * c, 'forgot-32']] : [] });
sheets['p-sp-stop'] = [];
for (const v of range(8, 18, 2)) for (const m of [0.080, 0.100, 0.120]) for (const s of [0.5, 0.6, 0.7])
  sheets['p-sp-stop'].push({ ask: `${v} m/s, ring ${m} kg, front ${s}`, key: s * ke(M, v) / (m * C.steel), traps: [[ke(M, v) / (m * C.steel), 'whole-energy'], [s * 0.5 * M * v / (m * C.steel), 'forgot-square']] });
sheets['p-ht-steady'] = [];
for (const P of range(400, 1200, 100)) for (const h of [2.4, 3.2, 4.0, 4.8]) for (const Ta of [0, 10, 20])
  sheets['p-ht-steady'].push({ ask: `${P} W, ${h} W/°C, air ${Ta} °C`, key: steady(P, h, Ta), traps: Ta ? [[P / h, 'forgot-air']] : [[Ta + P * h, 'multiplied']] });
sheets['p-gl-gauge'] = [];
for (const s of range(150, 230, 20)) for (const T1 of [15, 20, 25]) for (const T2 of [-10, -5, 0, 35, 45])
  sheets['p-gl-gauge'].push({ ask: `${s} kPa at ${T1} °C → ${T2} °C`, key: atFixedV(s + P_VAL, T1, T2) - P_VAL, traps: [[s * cToK(T2) / cToK(T1), 'gauge-in-gas-law'], [s, 'same-value']] });
sheets['p-en-entropy'] = [];
for (const Qh of range(200, 1000, 200)) for (const Th of [400, 450, 500, 550]) for (const Tc of [270, 280, 290])
  sheets['p-en-entropy'].push({ ask: `${Qh} J, ${Th} K → ${Tc} K`, key: Qh / Tc - Qh / Th, traps: [[Qh / Tc + Qh / Th, 'sign-slip'], [Qh / Th - Qh / Tc, 'sign-slip']] });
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
  ['f-rd-kelvin', 1, 'temperature-scales', 'number', [520, 480, 600, 450].map(k => ({ given: `${k} K`, key: kToC(k), traps: [[k + ABS0, 'added-273']] }))],
  ['f-rd-fahr', 1, 'temperature-scales', 'number', [180, 120, 250, 95].map(c => ({ given: `${c} °C`, key: cToF(c), traps: [[1.8 * c, 'forgot-32'], [(c - 32) / 1.8, 'inverted-scale']] }))],
  ['f-rd-equil', 1, 'thermal-equilibrium', 'number', [[45.2, 180, 41.4, 20], [36.2, 160, 27.6, 15], [54.2, 130, 45.0, 25], [40.0, 200, 60.0, 20]].map(([a, b, c, d]) => ({ given: `${a} J/°C at ${b} °C + ${c} J/°C at ${d} °C`, key: mix(a, b, c, d), traps: [[(b + d) / 2, 'simple-average']] }))],
  ['f-sp-c', 2, 'specific-heat', 'specific heat', [[0.150, 3390, 50], [0.080, 2160, 30], [0.200, 1935, 25], [0.050, 4186, 20]].map(([m, Qq, dT]) => ({ given: `${m} kg, ${Qq} J, ${dT} °C`, key: Qq / (m * dT), traps: [[Qq / m, 'forgot-dt'], [Qq / dT, 'forgot-mass']] }))],
  ['f-sp-dt', 2, 'heat-capacity', 'number', [[5000, 0.090, 'steel'], [8000, 0.120, 'steel'], [4000, 0.080, 'al'], [6000, 0.110, 'cu']].map(([Qq, m, mat]) => ({ given: `${Qq} J, ${m} kg ${mat}`, key: riseOf(Qq, m, C[mat]), traps: [[Qq / (m * 1000 * C[mat]), 'grams-for-kg'], [riseOf(Qq, m, mat === 'steel' ? C.al : C.steel), 'wrong-material']] }))],
  ['f-sp-stop', 2, 'braking-heat', 'number', [[14, 0.6, 0.100], [16, 0.6, 0.120], [10, 0.7, 0.080], [18, 0.5, 0.110]].map(([v, s, m]) => ({ given: `${v} m/s, ${s}, ${m} kg`, key: s * ke(M, v) / (m * C.steel), traps: [[ke(M, v) / (m * C.steel), 'whole-energy'], [s * M * v * v / (m * C.steel), 'forgot-half']] }))],
  ['f-ht-cond', 3, 'cooling-factors', 'power', [['al', 50, 80, 20], ['steel', 100, 120, 15], ['al', 40, 150, 25], ['stainless', 200, 100, 10]].map(([mat, Amm, dT, dmm]) => ({ given: `${mat} ${Amm} mm², ${dT} °C, ${dmm} mm`, key: conduction(KC[mat], Amm * 1e-6, dT, dmm / 1000), traps: [[conduction(KC[mat], Amm * 1e-6, dT, dmm), 'mm-not-m'], [KC[mat] * Amm * 1e-6 * dT * dmm / 1000, 'multiplied']] }))],
  ['f-ht-rad', 3, 'transfer-modes', 'power', [[0.5, 0.020, 500], [0.6, 0.015, 600], [0.4, 0.025, 450], [0.5, 0.018, 550]].map(([e, A, T]) => ({ given: `e ${e}, ${A} m², ${T} K`, key: radiation(e, A, T), traps: [[radiation(e, A, kToC(T)), 'celsius-for-kelvin'], [radiation(1, A, T), 'forgot-e']] }))],
  ['f-ht-steady', 3, 'cooling-design', 'number', [[900, 4.0, 10], [700, 3.2, 5], [1200, 4.8, 15], [600, 2.4, 0]].map(([P, h, Ta]) => ({ given: `${P} W, ${h} W/°C, air ${Ta} °C`, key: steady(P, h, Ta), traps: Ta ? [[P / h, 'forgot-air'], [Ta + P * h, 'multiplied']] : [[Ta + P * h, 'multiplied']] }))],
  ['f-gl-press', 4, 'pressure-temperature', 'pressure', [[210, 20, -5], [160, 25, 40], [220, 18, 35], [180, 22, 45]].map(([s, T1, T2]) => ({ given: `${s} kPa gauge at ${T1} °C → ${T2} °C, air 93.28 kPa`, key: atFixedV(s + P_VAL, T1, T2) - P_VAL, traps: [[s * cToK(T2) / cToK(T1), 'gauge-in-gas-law'], [atFixedV(s + P_VAL, T1, T2), 'absolute-for-gauge'], [s, 'same-value']] }))],
  ['f-gl-moles', 4, 'gas-law', 'number', [[250, 6.0, 20], [280, 7.5, 10], [300, 5.0, 25], [260, 8.0, 0]].map(([P, L, T]) => ({ given: `${P} kPa abs, ${L} L, ${T} °C`, key: moles(P, L / 1000, T), traps: [[moles(P, L / 1000, T) / 1000, 'kpa-for-pa']].concat(T ? [[P * 1000 * L / 1000 / (R * T), 'celsius-for-kelvin']] : []) }))],
  ['f-gl-first', 4, 'first-law', 'energy', [[-120, -300], [500, 150], [-200, -50], [60, -110]].map(([Qq, W]) => ({ given: `Q ${Qq} J, W ${W} J`, key: firstLaw(Qq, W), traps: [[Qq + W, 'sign-slip']] }))],
  ['f-en-input', 5, 'efficiency-limit', 'power', [220, 300, 170, 260].map(W => ({ given: `${W} W at 20%`, key: W / EFF.rider, traps: [[W * EFF.rider, 'multiplied'], [W / EFF.rider - W, 'heat-for-input']] }))],
  ['f-en-heat', 5, 'efficiency-limit', 'energy', [['gasoline', 5000], ['diesel', 4000], ['motor', 2000], ['rider', 3000]].map(([d, E]) => ({ given: `${d} ${E} J`, key: E * (1 - EFF[d]), traps: [[E * EFF[d], 'work-for-heat']] }))],
  ['f-en-entropy', 5, 'entropy', 'heat capacity', [[800, 500, 290], [600, 450, 280], [1200, 550, 285], [400, 400, 270]].map(([Qq, Th, Tc]) => ({ given: `${Qq} J, ${Th} K → ${Tc} K`, key: Qq / Tc - Qq / Th, traps: [[Qq / Tc + Qq / Th, 'sign-slip'], [0, 'conserved-entropy']] }))],
];
// worked examples (A6), which no final round may repeat
const WORKED = ['350 K', '25 °C', '1350 J', '5070 J', '110 W', '300 W', '215 °C', '267.7 kPa', '0.401 mol', '150 J', '0.417 J/K'];
const workedKeys = [kToC(350), cToF(25), 1350 / (0.050 * 30), riseOf(5070, 0.1, C.steel), conduction(KC.al, 1e-4, 50, 0.010), convection(2.0, 160, 10), steady(600, 3.0, 15), atFixedV(250, 10, 30), moles(200, 0.005, 27), firstLaw(200, 50), 500 / 300 - 500 / 400, 0.3 * 1000];
ok('F covers 15 items, 3 per lesson', F.length === 15 && [1, 2, 3, 4, 5].every(l => F.filter(f => f[1] === l).length === 3));
ok('final covers 13 distinct skills', new Set(F.map(f => f[2])).size === 13, [...new Set(F.map(f => f[2]))].length);
for (let r = 0; r < 4; r++) {
  const round = F.map(([id, lesson, skill, kind, rows]) => ({ id, lesson, skill, kind, ...rows[r] }));
  const TABLE_ANSWER = ["f-sp-c"];  // its answer is a table value of c (F5): the numbers differ from every lesson item
  for (const it of round) {
    ok(`round ${'ABCD'[r]} ${it.id} finite`, Number.isFinite(it.key));
    ok(`round ${'ABCD'[r]} ${it.id} rounding`, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(`round ${'ABCD'[r]} ${it.id} trap ${code}`, !inWin(t, it.key), [t, it.key]);
    if (!TABLE_ANSWER.includes(it.id)) for (const w of workedKeys) ok(`round ${'ABCD'[r]} ${it.id} not a worked example`, !inWin(w, it.key), [w, it.key]);
    if (!TABLE_ANSWER.includes(it.id))
      for (const other of Q.filter(o => o.lesson === it.lesson && o.kind === it.kind && o.key !== undefined))
      ok(`round ${'ABCD'[r]} ${it.id} not in window of ${other.id}`, !inWin(it.key, other.key) && !inWin(other.key, it.key), [it.key, other.key]);
  }
  for (const a of round) for (const b of round) if (a !== b && a.kind === b.kind)
    ok(`round ${'ABCD'[r]} ${a.id} vs ${b.id} windows apart`, !inWin(a.key, b.key), [a.key, b.key]);
}


// ================================================================ Part 2: the lab against the script
const base = new URL('../learning-lab/hot-rotor/', import.meta.url);
const { checkNumber, checkChoice } = await import(root + '/learning-lab/lesson-kit/validate.js');
const TH = await import(root + '/learning-lab/lesson-kit/thermal.js');
const Mo = await import(new URL('logic/model.js', base));
const L = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const B = await import(new URL('components/labs.js', base));
const { ACTIVITIES } = await import(root + '/content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');
const close = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const near = (a, b, d) => Math.abs(a - b) <= d;

// ---- the model, through thermal.js and fluids.js, against the script's formulas (B7 #1)
ok('Model: the air (NASA, through fluids.js): valley 93.28 kPa, start 67.31 kPa, 10.5 °C and −6.57 °C', near(Mo.AIR.valley, P_VAL, 0.005) && near(Mo.AIR.top, P_TOP, 0.005) && close(Mo.AIR.tValley, T_VAL) && close(Mo.AIR.tTop, T_TOP), Mo.AIR);
ok('Model: one stop matches the script (KE, front and rear heat, ring and centre heat capacities, the rise)', close(Mo.STOP.ke, KE) && close(Mo.STOP.front, Q_FRONT) && close(Mo.STOP.rear, Q_REAR) && close(Mo.RING.C, C_RING) && close(Mo.RING.centre, C_CTR) && close(Mo.STOP.rise, DT_STOP), [Mo.STOP, Mo.RING]);
ok('Model: the steep section matches the script (drop, PE, drag, brake and front power, 20 s rise, plateau, seconds to the halt)', close(Mo.SECTION.drop, DROP) && close(Mo.SECTION.pe, P_PE) && close(Mo.SECTION.drag, P_DRAG) && close(Mo.SECTION.brake, P_BRAKE) && close(Mo.SECTION.front, P_FRONT)
  && close(Mo.SECTION.rise, DT_SEC) && close(Mo.SECTION.steady, STEADY) && close(Mo.SECTION.toHalt, (T_HALT_C - T_VAL) * C_RING / P_FRONT), Mo.SECTION);
ok('Model: the halt in °C, the band’s area and the descent’s PE match the script', close(Mo.T_HALT_C, T_HALT_C) && close(Mo.RING.area, A_RING) && close(Mo.DESCENT.pe, PE_DROP) && close(Mo.DESCENT.food, PE_DROP / EFF.rider));
ok('Model: the tire (absolute in the tent, moles, at the start, gauge there, warm in the valley, Unit 8’s answer) matches the script within the 93.28 kPa rounding', near(Mo.TIRE.abs, P_ABS_TENT, 0.005) && near(Mo.TIRE.n, N_TIRE, 1e-4)
  && near(Mo.TIRE.topAbs, P_ABS_TOP, 0.01) && near(Mo.TIRE.topGauge, GAUGE_TOP, 0.01) && near(Mo.TIRE.warmGauge, GAUGE_WARM, 0.01) && near(Mo.TIRE.unit8, 206.0, 0.05), Mo.TIRE);
ok('Model: the given values are the spec’s (A5): 100 kg, 60%, 0.100 kg steel ring, 0.046 kg aluminium centre, 15 m/s, 20% at 10 m/s for 20 s, C_dA 0.357, h 0.8/2.4/4.0/5.6, e 0.50, band 70–90 mm, arms 60 mm² × 15 mm, tent 20 °C, 180 kPa, 7.0 L, 35 °C, g 9.8',
  Mo.MASS === M && Mo.SPLIT === SPLIT && Mo.M_RING === M_RING && Mo.M_CTR === M_CTR && Mo.V_STOP === V_STOP && Mo.GRADE === GRADE && Mo.V_SEC === V_SEC && Mo.T_SEC === T_SEC && Mo.CDA === CDA && Mo.RHO_AIR === RHO_AIR
  && [0, 5, 10, 15].every(v => Mo.H_COOL[v] === H_COOL[v]) && Mo.E_RING === E_RING && Mo.R_OUT === R_OUT && Mo.R_IN === R_IN && Mo.A_ARMS === A_ARMS && Mo.D_ARMS === D_ARMS
  && Mo.T_TENT === T_TENT && Mo.SET === SET && Mo.V_TIRE === V_TIRE && Mo.T_WARM === T_WARM && Mo.G === g && Mo.T_HALT_K === T_HALT_K && Mo.T_PEAK_K === T_PEAK_K && Mo.DOT.dry[4] === DOT4_DRY && Mo.DOT.wet[4] === DOT4_WET);
ok('Model: the facts are the brief’s (F5, F10, F12): specific heats, conductivities, efficiencies', Mo.C.steel === C.steel && Mo.C.aluminum === C.al && Mo.C.copper === C.cu && Mo.C.water === C.water && Mo.K.aluminum === KC.al && Mo.K.steel === KC.steel && Mo.K.stainless === KC.stainless
  && Object.entries(EFF).every(([k, v]) => Mo.EFF[k] === v) && Object.isFrozen(TH.SPECIFIC_HEAT) && Object.isFrozen(TH.CONDUCTIVITY));
ok('Kit thermal.js agrees with the script’s formulas on new numbers', close(TH.cToK(37), cToK(37)) && close(TH.kToC(312), kToC(312)) && close(TH.cToF(-12), cToF(-12)) && close(TH.fToC(98.6), fToC(98.6)) && close(TH.changeCToF(25), 45)
  && close(TH.heat(0.3, 387, 12), heatQ(0.3, 387, 12)) && close(TH.riseFrom(7000, 0.13, 452), riseOf(7000, 0.13, 452)) && close(TH.specificHeatFrom(2000, 0.2, 25), 2000 / (0.2 * 25)) && close(TH.heatCapacity(0.3, 900), 270)
  && close(TH.equilibriumTemp(12, 90, 30, 15), mix(12, 90, 30, 15)) && close(TH.conductionRate(80, 3e-5, 70, 0.02), conduction(80, 3e-5, 70, 0.02)) && close(TH.radiationPower(0.7, 0.03, 480), radiation(0.7, 0.03, 480))
  && close(TH.convectionPower(3.3, 140, 12), convection(3.3, 140, 12)) && close(TH.steadyTemp(750, 3.3, 12), steady(750, 3.3, 12)) && close(TH.coolingRate(300, 45), 300 / 45)
  && close(TH.pressureAtFixedVolume(250, 12, 31), atFixedV(250, 12, 31)) && close(TH.moles(240, 0.006, 17), moles(240, 0.006, 17)) && close(TH.firstLaw(-80, -25), firstLaw(-80, -25))
  && close(TH.efficiency(60, 240), 0.25) && close(TH.heatFromEfficiency(800, 0.35), 520) && close(TH.inputFromEfficiency(90, 0.3), 300) && close(TH.entropyChange(-450, 500), dS(-450, 500)) && TH.ABS_ZERO_C === -ABS0 && TH.SIGMA === SIGMA && TH.R_GAS === R);
const shownOk = [['tValley', T_VAL, 0.05], ['tTop', T_TOP, 0.005], ['ringC', C_RING, 0.05], ['centreC', C_CTR, 0.05], ['halt', T_HALT_C, 1e-9], ['toHaltJ', Q_TO_HALT, 50], ['drop', DROP, 0.005], ['pe', P_PE, 0.5], ['drag', P_DRAG, 0.5],
  ['brake', P_BRAKE, 0.5], ['front', P_FRONT, 0.5], ['cool250', convection(4.0, 250, T_VAL), 0.5], ['abs', P_ABS_TENT, 0.05], ['topAbs', P_ABS_TOP, 0.05], ['pValley', P_VAL, 1e-9], ['pTop', P_TOP, 1e-9], ['descent', PE_DROP, 500], ['stopFront', Q_FRONT, 1e-9]]
  .filter(([k, x, d]) => !near(Mo.SHOWN[k], x, d));
ok('The prompts’ shown values (A7) are the model’s, rounded', shownOk.length === 0, shownOk);

// ---- grading helpers
const QQ = L.QUESTIONS, codes = new Set([...Object.keys(L.MISCONCEPTIONS), ...Object.keys(L.KIT_CODES)]);
const grouped = Object.values(L.SLIP_GROUPS).flatMap(x => x.codes);
const KIND_OF = { energy: 'energy', power: 'power', pressure: 'pressure', velocity: 'velocity', 'heat capacity': 'heat capacity', 'specific heat': 'specific heat' };
const grade = (q, value) => (q.type === 'quantity' ? Qk.checkQuantity(q, `${value} ${q.unit}`) : checkNumber(q, String(value)));
function checkItem(where, q, key, traps, kind) {
  const bad = [];
  if (!q) return [[where, 'missing']];
  if (kind === 'number' ? q.type !== 'number' : q.type !== 'quantity') bad.push([where, 'type', q.type, kind]);
  if (q.type === 'quantity' && KIND_OF[kind] && (q.kind || Qk.unitOf(q.unit).kind) !== KIND_OF[kind]) bad.push([where, 'kind', q.unit, kind]);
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
// The four 'which way does heat move?' items have three options by design (A7: conduction, convection, radiation).
const THREE_WAY = ['ht-mode-pads', 'ht-mode-air', 'ht-mode-glow', 'kc-ht-1'];
const checkChoiceItem = (where, q) => { if (!q || q.type !== 'choice') return [[where, 'not a choice']]; const right = q.options.filter(o => o.correct), out = [];
  if (right.length !== 1) out.push([where, 'right options', right.length]); if (q.options.length !== (THREE_WAY.includes(q.id) ? 3 : 4)) out.push([where, 'options', q.options.length]);
  if (right[0] && !checkChoice(q.options, right[0].id).correct) out.push([where, 'check']); for (const o of q.options) if (!o.correct && !o.feedback) out.push([where, 'no feedback', o.text]);
  for (const o of q.options) if (!o.correct && !codes.has(o.code)) out.push([where, 'unnamed code', o.code]);
  if ((q.hints || []).length !== 3 || !q.solution) out.push([where, 'hints/solution']); return out; };

// ---- lesson items (B7 #2)
const numItems = Q.filter(it => it.key !== undefined), choiceItems = Q.filter(it => it.kind === 'choice'), writeItems = Q.filter(it => it.kind === 'written');
const badItems = numItems.flatMap(it => checkItem(it.id, QQ[it.id], it.key, it.traps, it.kind === 'number' ? 'number' : it.kind));
ok(`Every lesson quantity and number item (${numItems.length}) has the script’s key, accepts it (with its unit) and at three figures, rejects each trap with its code, and has three hints and a solution`, badItems.length === 0, badItems);
const badCh = choiceItems.flatMap(it => checkChoiceItem(it.id, QQ[it.id]));
ok(`Every choice item (${choiceItems.length}) has exactly one right option (of four, or of the three modes), with named feedback on the others`, badCh.length === 0, badCh);
const labIds = Object.keys(QQ), scriptIds = [...numItems, ...choiceItems].map(x => x.id);
ok('The lab’s question bank is exactly the spec’s A7 items (lowercase, unique)', labIds.length === scriptIds.length && scriptIds.every(id => labIds.includes(id)) && labIds.every(id => id === id.toLowerCase()), { extra: labIds.filter(x => !scriptIds.includes(x)), missing: scriptIds.filter(x => !labIds.includes(x)) });
ok('The five written answers are the spec’s, each with a prompt, a sample and its skill', writeItems.length === 5 && Object.keys(L.WRITTEN).length === 5 && writeItems.every(it => L.WRITTEN[it.id] && L.WRITTEN[it.id].prompt && L.WRITTEN[it.id].sample && L.WRITTEN[it.id].skills.includes(it.skill)));
const skillMiss = [...numItems, ...choiceItems].filter(it => !(QQ[it.id].ideas || []).includes(it.skill)).map(it => [it.id, it.skill, QQ[it.id].ideas]);
ok('Every item’s skill is the spec’s', skillMiss.length === 0, skillMiss);
const MISSION_OF = { rd: 'readout', sp: 'stop', ht: 'cool', gl: 'cold', fl: 'cold', en: 'oneway' };
ok('Every lesson item belongs to its mission, and every mission lists only its own', L.MISSIONS.every(m => m.graded.every(id => MISSION_OF[id.replace(/^kc-/, '').split('-')[0]] === m.id)) && L.MISSIONS.flatMap(m => m.graded).length === labIds.length);
ok('No mission id is one of the shell’s own routes, so each lesson opens at its route (readout, stop, cool, cold, oneway)', L.MISSIONS.every(m => !['start', 'board', 'missions', 'final', 'extension', 'report'].includes(m.id)) && L.MISSIONS.map(m => m.id).join() === 'readout,stop,cool,cold,oneway');
ok('The badges are the lessons’ topic names (plain names, 2026-12-18)', L.MISSIONS.map(m => m.badge).join('|') === 'Temperature, Heat, and Thermal Energy|Specific Heat|Heat Transfer|Gas Laws and the First Law|Efficiency and Entropy');

// ---- practice sheets: every sheet, matched by its inputs (the lab's spaces are the script's, in the same order)
const SHEET_OF = { 'p-rd-convert': ['readout', Mo.P_RD, 'convert', 'number'], 'p-sp-stop': ['stop', Mo.P_SP, 'stop', 'number'], 'p-ht-steady': ['cool', Mo.P_HT, 'steady', 'number'], 'p-gl-gauge': ['cold', Mo.P_GL, 'gauge', 'pressure'], 'p-en-entropy': ['oneway', Mo.P_EN, 'entropy', 'heat capacity'] };
ok('The practice spaces are the spec’s sizes (48, 54, 108, 75, 60)', [48, 54, 108, 75, 60].every((n, i) => Object.values(SHEET_OF)[i][1].length === n && sheets[Object.keys(SHEET_OF)[i]].length === n));
for (const [id, [mid, space, key, kind]] of Object.entries(SHEET_OF)) {
  const P = L.PRACTICE[mid], list = sheets[id], bad = [], seen = new Set();
  if (P.count !== list.length || space.length !== list.length) bad.push(['count', P.count, space.length, list.length]);
  if (!P.ids.includes(id)) bad.push(['ids', P.ids]);
  for (let n = 0; n < P.count; n++) {
    const X = P.questions(n), q = X[id], i = space.findIndex(row => row.every((v, k) => v === X.sheet[key][k]));
    if (i < 0) { bad.push([n, 'inputs not in the space', X.sheet]); continue; }
    seen.add(i);
    bad.push(...checkItem(`${id}[${n}]`, q, list[i].key, list[i].traps, kind));
  }
  if (seen.size !== list.length) bad.push(['every sheet used once', seen.size]);
  ok(`${id}: ${P.count} sheets, each the script’s key and traps, all different`, bad.length === 0, bad.slice(0, 8));
}

// ---- the final: every round (B7 #9)
ok('The final: 15 ids, the spec’s, three per lesson, pass mark 12 of 15, first try, four rounds', L.FINAL_IDS.length === 15 && F.every(f => L.FINAL_IDS.includes(f[0])) && [1, 2, 3, 4, 5].every(n => L.FINAL_IDS.filter(id => L.FINAL_LESSON[id] === n).length === 3) && L.PASS_MARK === 12 && L.FINAL_SETS.length === 4);
const badFinal = [];
for (const rn of [1, 2, 3, 4]) {
  const X = L.finalQuestions(rn), rk = 'ABCD'[rn - 1];
  if (X.round.id !== rk) badFinal.push([rk, 'round id', X.round.id]);
  for (const [id, , skill, kind, rows] of F) {
    const q = X[id], row = rows[rn - 1];
    if (!(q.ideas || []).includes(skill)) badFinal.push([rk, id, 'skill']);
    badFinal.push(...checkItem(`${rk} ${id}`, q, row.key, row.traps, kind === 'number' ? 'number' : kind));
  }
}
ok('Every final round (A–D) uses the spec’s numbers: it accepts the script’s key (with its unit) and at three figures, and rejects every trap with its code', badFinal.length === 0, badFinal.slice(0, 10));
ok('Rounds cycle: round 5 is round A again', L.finalQuestions(5).round.id === 'A' && L.finalQuestions(6).round.id === 'B');
ok('The final covers 13 of the 15 skills, leaving out temperature-heat and second-law (A9)', (s => s.size === 13 && !s.has('temperature-heat') && !s.has('second-law'))(new Set(Object.values(L.FINAL_SKILLS).flat())));

// ---- units (B7 #3)
const acc = (id, list) => list.every(s => Qk.checkQuantity(QQ[id], s).correct);
ok('sp-find-c accepts 452 J/(kg·°C), 452 J/(kg·K) and 0.452 kJ/(kg·K)', acc('sp-find-c', ['452 J/(kg·°C)', '452 J/(kg·K)', '0.452 kJ/(kg·K)', '452 J/(kg*K)', '452 J/kg/K']));
ok('sp-cap-ring accepts 45.2 J/°C and 45.2 J/K', acc('sp-cap-ring', ['45.2 J/°C', '45.2 J/K']));
ok('en-ds-total accepts 1.61 J/K', acc('en-ds-total', ['1.61 J/K']));
ok('sp-to-halt accepts 12.0 kJ and 12 040 J', acc('sp-to-halt', ['12.0 kJ', '12 040 J', '12040 J']));
ok('en-pe accepts 2.58 MJ', acc('en-pe', ['2.58 MJ', '2 580 000 J']));
ok('fl-cool accepts −958 J and -958 J', acc('fl-cool', ['−958 J', '-958 J']));
ok('“149 °C” in a quantity box is wrong-unit, not unreadable', ['°C', 'K', '°F'].every(u => Qk.checkQuantity(QQ['sp-ke'], '149 ' + u).code === 'wrong-unit'));
ok('“6 mm” is still a length and “70 000 N/m” still a stiffness', Qk.unitOf('mm').kind === 'length' && Qk.unitOf('N/m').kind === 'stiffness' && Qk.checkQuantity({ type: 'quantity', answer: 70000, unit: 'N/m', tolerance: 700 }, '70 000 N/m').correct);
const allQs = [...Object.values(QQ), ...Object.values(L.PRACTICE).flatMap(P => Array.from({ length: P.count }, (_, n) => P.ids.map(id => P.questions(n)[id])).flat()), ...[1, 2, 3, 4].flatMap(r => L.FINAL_IDS.map(id => L.finalQuestions(r)[id]))];
const allQty = allQs.filter(q => q.type === 'quantity');
const exBad = allQty.filter(q => { const m = /e\.g\. (−?[\d.]+ [^ )(,]+(?:\([^)]*\))?)/.exec(q.expect || ''); return !m || Qk.checkQuantity(q, m[1]).correct; }).map(q => [q.id, q.expect]);
ok(`Every quantity box shows its kind’s example, and no example is accepted as an answer (${allQty.length} boxes)`, exBad.length === 0, exBad);
const nums = allQs.filter(q => q.type === 'number');
ok(`Every number box names its unit beside it (${nums.length} boxes)`, nums.every(q => /^Your answer \((number of (°C|K|kelvin|°F|mol|°C per second)|ratio)/.test(q.label)), nums.filter(q => !/^Your answer \((number of (°C|K|kelvin|°F|mol|°C per second)|ratio)/.test(q.label)).map(q => [q.id, q.label]));

// No hint gives the answer away (B7 #7): no hint prints a number inside its question's answer window unless the prompt already shows that number.
const numsIn = t => (String(t).replace(/(\d)[ , ](?=\d{3}\b)/g, '$1').replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
// gl-top-gauge is exempt: its third hint is the spec's own (A7: "Compare with 180."), the setting the student compares with.
const allNum = allQs.filter(q => typeof q.answer === 'number' && q.id !== 'gl-top-gauge');
const leaks = allNum.flatMap(q => { const given = new Set(numsIn(q.prompt)), w = Math.max(Math.abs(q.answer) * 0.01, 0.01);
  return (q.hints || []).flatMap((h, i) => numsIn(h).filter(x => !given.has(x) && Math.abs(x - q.answer) <= w).map(x => [q.id, 'hint ' + (i + 1), x])); });
ok(`No hint prints its own answer (${allNum.length} number items: lessons, practice, final rounds)`, leaks.length === 0, leaks.slice(0, 12));

// say() voices symbols for screen readers; it must keep ordinary spaces, and join a narrow digit-group space.
ok('say() keeps the spaces and voices units: "A hot ring at 250 degrees Celsius", "45.2 joules per kelvin"; a narrow digit-group space joins up', L.say('A hot ring at 250 °C') === 'A hot ring at 250 degrees Celsius' && L.say('45.2 J/K') === '45.2 joules per kelvin' && L.say('12 040 J') === '12040 joules', [L.say('A hot ring at 250 °C'), L.say('45.2 J/K'), L.say('12 040 J')]);

// ---- skills and the activity (B7 #5)
const kinds = L.questionKinds(), act = ACTIVITIES.find(a => a.id === 'hot-rotor');
const fullSkills = new Set(Object.values(kinds).flat().map(L.skillOf));
ok('questionKinds() covers all 15 unit skills', fullSkills.size === 15 && ALL_SKILLS.every(s => [...fullSkills].some(f => f.endsWith('.' + s))), [...fullSkills]);
ok('Question kinds: every A7 id, the five practice kinds and the 15 final ids, lowercase', [...labIds, ...writeItems.map(x => x.id), ...Object.keys(SHEET_OF), ...L.FINAL_IDS].every(id => kinds[id]) && Object.keys(kinds).length === labIds.length + 5 + 5 + 15 && Object.keys(kinds).every(k => k === k.toLowerCase()), Object.keys(kinds).length);
ok('The activity: live, public, a lab, MTB, home phys1.specific-heat, the five routes, and every kind mapped to its full skill ids', act && act.status === 'live' && act.access === 'public' && act.type === 'lab' && act.home === 'phys1.specific-heat' && act.route === 'learning-lab/hot-rotor/' && !act.sport
  && act.stages['phys1.temperature-and-heat'].route === 'readout' && act.stages['phys1.specific-heat'].route === 'stop' && act.stages['phys1.heat-transfer'].route === 'cool' && act.stages['phys1.thermodynamics'].route === 'cold' && act.stages['phys1.entropy'].route === 'oneway'
  && act.minutes === '3½ hours (5 lessons)' && act.tracking.gameId === 'hot-rotor' && Object.keys(kinds).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => /^phys1\.[a-z-]+\.[a-z-]+$/.test(s))) && act.skills.length === 15);

// ---- misconceptions (A8, B4)
const usedCodes = new Set(allQs.flatMap(q => [...(q.traps || []).map(t => t.code), ...(q.options || []).filter(o => !o.correct).map(o => o.code)]));
ok('Every A8 code is named, with feedback, and in exactly one slip group', Object.keys(L.MISCONCEPTIONS).every(c => L.FEEDBACK[c] && grouped.filter(x => x === c).length === 1) && grouped.every(c => codes.has(c)), Object.keys(L.MISCONCEPTIONS).filter(c => grouped.filter(x => x === c).length !== 1));
ok('Every code a trap or a wrong option uses is named and grouped', [...usedCodes].every(c => codes.has(c) && grouped.includes(c)), [...usedCodes].filter(c => !codes.has(c) || !grouped.includes(c)));
ok('The eight slip groups are the spec’s (B4)', Object.keys(L.SLIP_GROUPS).length === 8, Object.values(L.SLIP_GROUPS).map(x => x.label));

// ---- worked examples (A6): the spec's numbers, and none gives the answer of an item of its own lesson and kind
const W = Mo.WORKED, wk = [[TH.kToC(W.L1.k), 1, 'number', 76.85], [TH.cToF(W.L1.c), 1, 'number', 77], [TH.equilibriumTemp(...W.L1.eq1), 1, 'number', 60], [TH.equilibriumTemp(...W.L1.eq2), 1, 'number', 80],
  [TH.riseFrom(Mo.SPLIT * 0.5 * Mo.MASS * W.L2.v ** 2, Mo.M_RING, Mo.C.steel), 2, 'number', 112.2], [TH.specificHeatFrom(W.L2.cFind.Q, W.L2.cFind.m, W.L2.cFind.dT), 2, 'specific heat', 900], [0.5 * Mo.RHO_AIR * Mo.CDA * W.L2.vDrag ** 3, 2, 'power', 105],
  [TH.conductionRate(W.L3.cond.k, W.L3.cond.A, W.L3.cond.dT, W.L3.cond.d), 3, 'power', 110], [TH.convectionPower(W.L3.conv.h, W.L3.conv.T, W.L3.conv.Tair), 3, 'power', 300], [TH.steadyTemp(W.L3.steady.P, W.L3.steady.h, W.L3.steady.Tair), 3, 'number', 215],
  [TH.pressureAtFixedVolume(W.L4.fixed.P, W.L4.fixed.T1, W.L4.fixed.T2), 4, 'pressure', 267.7], [TH.moles(W.L4.moles.P, W.L4.moles.V, W.L4.moles.T), 4, 'number', 0.401], [TH.firstLaw(W.L4.first.Q, W.L4.first.W), 4, 'energy', 150],
  [W.L5.eff.E * W.L5.eff.e, 5, 'energy', 300], [TH.heatFromEfficiency(W.L5.eff.E, W.L5.eff.e), 5, 'energy', 700], [TH.entropyChange(-W.L5.entropy.Q, W.L5.entropy.Th) + TH.entropyChange(W.L5.entropy.Q, W.L5.entropy.Tc), 5, 'heat capacity', 0.417]];
ok('The worked examples are the spec’s, with Addendum 1’s 77 °F and 13 m/s (76.85, 77, 60, 80, 112.2, 900, 105, 110, 300, 215, 267.7, 0.401, 150, 300, 700, 0.417)', wk.every(([v, , , s]) => inWin(s, v)), wk.map(x => show(x[0])));
// ht-steady-big (A7: h = 5.0 → 216.5 °C) sits 1.5 °C from the worked plateau (215 °C), inside its 1% window: both numbers are the spec's, kept as written and reported.
const WK_EXEMPT = [['ht-steady-big', 215]];
const clash = wk.flatMap(([v, les, kind, s]) => numItems.filter(it => it.lesson === les && it.kind === kind && (inWin(v, it.key) || inWin(it.key, v)) && !WK_EXEMPT.some(([id, w]) => id === it.id && w === s)).map(it => [s, it.id]));
ok('No worked example gives the same number as an answer of its own lesson and kind (one spec overlap noted: ht-steady-big)', clash.length === 0, clash);

// ---- the workbench
const cards = Object.entries(WORKBENCH);
ok('The workbench has 18 cards, each with the simple side (idea, plain words, formula, symbols, example, the team bike) and the advanced side (full, steps, properties, errors)', cards.length === 18 && cards.every(([, c]) => c.title && c.simple && ['concept', 'plain', 'formula', 'vars', 'example', 'park'].every(k => c.simple[k]) && c.advanced && ['full', 'steps', 'props', 'errors'].every(k => c.advanced[k])), cards.filter(([, c]) => !c.simple || !c.advanced).map(([k]) => k));
const wbText = JSON.stringify(WORKBENCH);
ok('No workbench card prints NaN or undefined', !/NaN|undefined/.test(wbText));
const hrSrc = readFileSync(new URL('hot-rotor.js', base), 'utf8');
const wbUsed = [...hrSrc.matchAll(/wb\(ctx, '(\w+)'\)/g)].map(m => m[1]);
ok('Every workbench card is shown in a lesson, and every card a lesson asks for exists', Object.keys(WORKBENCH).every(k => wbUsed.includes(k)) && wbUsed.every(k => WORKBENCH[k]), { unused: Object.keys(WORKBENCH).filter(k => !wbUsed.includes(k)), missing: wbUsed.filter(k => !WORKBENCH[k]) });

// ---- the benches' pure parts (B3)
const tr10 = B.coolTrace({ v: 10, m: Mo.M_RING, fins: false, brake: true }), last = tr10.pts.at(-1)[1];
ok('Cooling bench: with the brake on at 10 m/s the trace settles at the lesson’s plateau (268 °C)', near(last, Mo.SECTION.steady, 0.5), [last, Mo.SECTION.steady]);
const heavy = B.coolTrace({ v: 10, m: 0.15, fins: false, brake: true }), light = B.coolTrace({ v: 10, m: 0.06, fins: false, brake: true });
ok('Cooling bench: a heavier ring climbs more slowly to the same plateau; more fin area lowers it', heavy.pts[40][1] < light.pts[40][1] && near(heavy.pts.at(-1)[1], light.pts.at(-1)[1], 1) && B.coolTrace({ v: 10, m: Mo.M_RING, fins: true, brake: true }).pts.at(-1)[1] < last - 40);
const off = B.coolTrace({ v: 10, m: Mo.M_RING, fins: false, brake: false }).pts;
ok('Cooling bench: with the brake off the ring cools towards the air, fastest at first', off[0][1] === 250 && off.at(-1)[1] < 15 && off[0][1] - off[4][1] > off[200][1] - off[204][1]);
const r1 = B.rng(42), r2 = B.rng(42), seq1 = Array.from({ length: 5 }, r1), seq2 = Array.from({ length: 5 }, r2);
const spread = B.hop(B.startPackets(), B.rng(20261215), 600);
ok('One-way bench: seeded, repeatable; 40 packets start in the ring and spread out', seq1.join() === seq2.join() && B.inRing(B.startPackets()) === 40 && B.inRing(spread) < 12, B.inRing(spread));

// ---- no brands, disclaimers present, hooks
const files = ['hot-rotor.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js', 'main.js', 'index.html', 'styles/hot-rotor.css'].map(f => readFileSync(new URL(f, base), 'utf8')).join('\n');
const hookRefs = [...hrSrc.matchAll(/HOOKS\.(\w+)/g)].map(m => m[1]);
ok('Every HOOKS.<id> the lessons use names a mission, so each lesson shows its story hook', hookRefs.length === 5 && hookRefs.every(id => L.MISSIONS.some(m => m.id === id)), hookRefs);
ok('No brand name in the lab (B7 #11)', !/\b(sram|shimano|magura|hope tech|tektro|hayes|trp|galfer|swissstop|fox|rockshox|dt ?swiss|michelin|maxxis|schwalbe|continental|garmin|wahoo|specialized|trek|giant|cannondale|santa cruz)\b/i.test(files));
ok('The six disclaimers are the model’s constants, word for word (B6), and the DOT note too', Mo.DISCLAIMERS.length === 6 && [...Mo.DISCLAIMERS, Mo.DOT_NOTE].every(t => files.replace(/[‘’]/g, "'").includes(t)));
ok('The Unit 9 Report reads only saved answers that exist in the bank (A9)', [...readFileSync(new URL('components/sheet.js', base), 'utf8').matchAll(/A\('([a-z0-9-]+)'\)/g)].map(m => m[1]).every(id => QQ[id]));

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

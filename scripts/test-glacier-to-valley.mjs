#!/usr/bin/env node
// Tests for Glacier to Valley (learning-lab/glacier-to-valley/, Mathlete MTB,
// Physics Unit 8: Fluids, Pressure, and Hydraulics), against the approved
// spec (lesson-specifications/approved/physics/physics-u8-fluids-pressure-and-hydraulics.md).
//  - Part 1 is the spec's A10.1 script: every formula written out here,
//    independently of the kit's fluids.js, with every item's key and traps,
//    the practice sheets and the final's four rounds.
//  - Part 2 compares the lab with it (the lab computes through fluids.js):
//    every lesson item accepts the key typed with its unit and at three
//    figures, and rejects each trap with its code; every sheet of every
//    practice space and every final round likewise; units (B7 #3); the kind
//    examples accept no answer; the 15 skills and the activity map (B7 #5);
//    misconception codes named and grouped (B4); the worked examples repeat
//    no answer; the workbench's 15 cards.
//   node scripts/test-glacier-to-valley.mjs   (add -v to list every check)

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                               // 9.8 (A1)
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const VERBOSE = process.argv.includes('-v');

// ---------------- facts and model values ----------------
const BAR = 100, PSI = 6.894757, ATM = 101.325;               // kPa (F5)
const RHO = { Al: 2.699, Ti: 4.540, Fe: 7.874 };               // g/cm³ (F6)
const RHO_W = 1.00;                                            // g/cm³ (F7, A9)
const DM = 9, DC = 18, NC = 4;                                 // mm: master piston, caliper pistons (F8)
const LEVER = 4, FINGER = 100, MU = 0.4, R_PAD = 0.090;        // A10, A11 (model)
const C29 = 2.326, RW = C29 / (2 * Math.PI);                    // F13, A14
const M = 100, WT = M * g, REAR = 0.6;                         // A3 (model)
const SET = 180;                                               // kPa gauge at the valley (A4, model)
const H_VAL = 700, H_TOP = 3330, H_MID = 1860;                  // m (F1, F2, A6; mid-station: a worked example)
const RHO_AIR = 1.15;                                          // kg/m³, shown rounded (A8)
const D_PISTON = 16, N_PORT = 4, D_PORT = 1.5;                 // mm (A13, model)

// ---------------- formulas (A5) ----------------
const nasaT = h => 15.04 - 0.00649 * h;                              // °C (F3)
const nasaP = h => 101.29 * Math.pow((nasaT(h) + 273.1) / 288.08, 5.256);   // kPa (F3)
const circleArea = d => Math.PI * (d / 2) ** 2;                         // d in mm → mm²
const pressureKPa = (F, Am2) => F / Am2 / 1000;
const patchCm2 = (F, PkPa) => F / (PkPa * 1000) * 1e4;
const absolute = (gauge, atm) => gauge + atm;
const gaugeAfter = (gauge, atm1, atm2) => gauge + atm1 - atm2;          // A7: absolute unchanged
const pascalOut = (F, a1, a2) => F * a2 / a1;
const travelEach = (s, aMaster, aEach, n) => s * aMaster / (aEach * n);
const depthKPa = (rhoKgM3, h) => rhoKgM3 * g * h / 1000;
const continuity = (A1, v1, A2) => A1 * v1 / A2;

// ---------------- the model's numbers ----------------
const pVal = nasaP(H_VAL), pTop = nasaP(H_TOP), pMid = nasaP(H_MID);
const aM = circleArea(DM), aC = circleArea(DC);
const push = FINGER * LEVER, lineMPa = push / aM;                   // N/mm² = MPa
const pistonF = lineMPa * aC, clamp = 2 * pistonF;                  // two pistons per side
const padFriction = 2 * MU * clamp, rotorT = padFriction * R_PAD, tireF = rotorT / RW, decel = tireF / M;
const aP = circleArea(D_PISTON), aPorts = N_PORT * circleArea(D_PORT), flowRatio = aP / aPorts;

ok('model: valley pressure 93.28 kPa', Math.abs(pVal - 93.28) < 0.01, pVal);
ok('model: top pressure 67.31 kPa', Math.abs(pTop - 67.31) < 0.01, pTop);
ok('model: mid-station 80.98 kPa', Math.abs(pMid - 80.98) < 0.01, pMid);
ok('model: area ratio 4 per piston, 8 per side, 16 for all four', Math.abs(aC / aM - 4) < 1e-9 && Math.abs(2 * aC / aM - 8) < 1e-9 && Math.abs(NC * aC / aM - 16) < 1e-9);
ok('model: clamp 3200 N per side', Math.abs(clamp - 3200) < 1e-6, clamp);
ok('model: deceleration below F14 pitch-over 0.70 g', decel / g < 0.70 && decel / g > 0.6, decel / g);
ok('model: gauge rises on the lift', gaugeAfter(SET, pVal, pTop) > SET);
ok('model: rho g h matches the NASA model over 100 m', Math.abs(depthKPa(RHO_AIR, 100) - (pVal - nasaP(H_VAL + 100))) < 0.02);
ok('model: rho g h overshoots over the whole drop', depthKPa(RHO_AIR, H_TOP - H_VAL) > (pVal - pTop) + 2);
ok('model: titanium, iron, aluminium densities 10% apart or more', RHO.Ti / RHO.Al > 1.1 && RHO.Fe / RHO.Ti > 1.1);
ok('model: summit colder than the valley by about 17 °C', Math.abs(nasaT(H_VAL) - nasaT(H_TOP) - 17.07) < 0.01);

// ---------------- the question bank (A7): [id, lesson, skill, kind, key, traps[[value, code]]] ----------------
// kind: number | pressure (kPa) | area (cm² or mm², as the prompt asks) | volume | density (g/cm³) | force (N) | torque | accel | speed
const Q = [];
const q = (id, lesson, skill, kind, key, traps = [], shown) => Q.push({ id, lesson, skill, kind, key, traps, shown });
// Lesson 1: Start Gate (pressure-and-density)
q('sg-bar-kpa', 1, 'pressure-units', 'number', 1.80 * BAR, [[1.8, 'same-value'], [0.018, 'inverted-conversion'], [180000, 'pa-for-kpa']]);
q('sg-psi', 1, 'pressure-units', 'number', 180 / PSI, [[180 * PSI, 'inverted-conversion'], [180, 'same-value']]);
q('sg-psi-bar', 1, 'pressure-units', 'number', 30 * PSI / BAR, [[30 / PSI, 'inverted-conversion'], [30 * PSI, 'kpa-for-bar']]);
q('sg-pressure', 1, 'pressure', 'pressure', pressureKPa(WT * REAR, 30e-4), [[WT * REAR * 30 / 1000, 'multiplied'], [WT * REAR / 30 / 1000, 'cm2-not-m2']]);
q('sg-patch', 1, 'pressure', 'area', patchCm2(WT * REAR, SET), [[WT * REAR / SET, 'units-skipped'], [WT * REAR * SET * 1e4 / 1e7, 'multiplied']]);
q('sg-patch-front', 1, 'pressure', 'area', patchCm2(WT * (1 - REAR), SET), [[patchCm2(WT * REAR, SET), 'swapped-wheels'], [patchCm2(WT, SET), 'whole-weight']]);
q('sg-abs', 1, 'gauge-absolute', 'pressure', absolute(200, ATM), [[200 - ATM, 'subtracted'], [200, 'same-value']]);
q('sg-oil', 1, 'density', 'density', 17.0 / 20.0, [[20.0 / 17.0, 'inverted-rate'], [17.0 * 20.0, 'multiplied']]);
q('sg-al', 1, 'density', 'density', 54.0 / 20.0, [[20.0 / 54.0, 'inverted-rate'], [54.0 * 20.0, 'multiplied']]);
q('sg-kgm3', 1, 'density', 'number', 2.70 * 1000, [[2.7, 'same-value'], [0.0027, 'inverted-conversion']]);
q('sg-ti-mass', 1, 'density', 'mass', RHO.Ti * 2.50, [[2.50 / RHO.Ti, 'inverted-rate'], [RHO.Ti, 'same-value']]);
q('kc-sg-1', 1, 'pressure', 'pressure', pressureKPa(500, 25e-4), [[500 * 25 / 1000, 'multiplied']]);
q('kc-sg-2', 1, 'pressure-units', 'number', 2.5 * BAR, [[0.025, 'inverted-conversion']]);
q('kc-sg-3', 1, 'gauge-absolute', 'pressure', absolute(150, 101.3), [[150 - 101.3, 'subtracted']]);
q('kc-sg-4', 1, 'density', 'density', 60.0 / 50.0, [[50.0 / 60.0, 'inverted-rate']]);
// Lesson 2: The Squeeze (fluids)
q('sq-push', 2, 'brake-chain', 'force', push, [[FINGER / LEVER, 'divided'], [FINGER, 'same-value']]);
q('sq-master-area', 2, 'pascal', 'area', aM, [[circleArea(2 * DM), 'diameter-for-radius'], [Math.PI * DM, 'circumference-for-area']]);
q('sq-pressure', 2, 'pascal', 'pressure', lineMPa * 1000, [[push * aM / 1000, 'multiplied'], [lineMPa, 'mpa-for-kpa']], 63.6);
q('sq-caliper-area', 2, 'hydraulic-advantage', 'area', aC, [[circleArea(2 * DC), 'diameter-for-radius'], [Math.PI * DC, 'circumference-for-area']]);
q('sq-ratio', 2, 'hydraulic-advantage', 'number', aC / aM, [[DC / DM, 'diameter-ratio'], [aM / aC, 'ratio-upside-down']]);
q('sq-piston-f', 2, 'hydraulic-advantage', 'force', pistonF, [[push, 'same-value'], [push * DC / DM, 'diameter-ratio'], [push / 4, 'ratio-upside-down']]);
q('sq-clamp', 2, 'hydraulic-advantage', 'force', clamp, [[pistonF, 'one-piston'], [2 * clamp, 'both-sides']]);
q('sq-ma', 2, 'hydraulic-advantage', 'number', clamp / FINGER, [[clamp / push, 'forgot-lever'], [aC / aM, 'one-piston']]);
q('sq-friction', 2, 'brake-chain', 'force', padFriction, [[MU * clamp, 'one-pad'], [clamp / MU, 'divided']]);
q('sq-torque', 2, 'brake-chain', 'torque', rotorT, [[padFriction * 0.200, 'diameter-for-radius'], [padFriction / R_PAD, 'divided']]);
q('sq-tire', 2, 'brake-chain', 'force', tireF, [[rotorT * RW, 'multiplied'], [rotorT / C29, 'circumference-for-radius']], 230.4);
q('sq-decel', 2, 'brake-chain', 'accel', decel, [[decel / g, 'g-for-ms2'], [tireF * M / 1000, 'multiplied']], 622);
q('sq-volume', 2, 'piston-travel', 'volume-mm3', aM * 8.0, [[aM, 'forgot-distance'], [aC * 8.0, 'wrong-piston']]);
q('sq-travel', 2, 'piston-travel', 'length-mm', travelEach(8.0, aM, aC, NC), [[aM * 8.0 / aC, 'one-piston'], [8.0 * 16, 'ratio-upside-down'], [8.0, 'same-value']]);
q('sq-220', 2, 'brake-chain', 'force', padFriction * 0.100 / RW, [[tireF, 'same-value'], [padFriction * 0.110 / RW, 'rotor-edge']]);
q('kc-sq-1', 2, 'hydraulic-advantage', 'force', pascalOut(50, 10, 40), [[50 * 10 / 40, 'ratio-upside-down']]);
q('kc-sq-2', 2, 'hydraulic-advantage', 'number', 9, [[3, 'diameter-ratio']]);
q('kc-sq-3', 2, 'pascal', 'pressure', 300 / 50 * 1000, [[300 * 50 / 1000, 'multiplied']]);
q('kc-sq-4', 2, 'piston-travel', 'length-mm', 12.0 / 6, [[12.0 * 6, 'ratio-upside-down']]);
// Lesson 3: The Lift (fluid-statics)
q('lf-t-valley', 3, 'altitude', 'number', nasaT(H_VAL), [[15.04 + 0.00649 * H_VAL, 'added'], [0.00649 * H_VAL, 'forgot-start']]);
q('lf-p-valley', 3, 'altitude', 'pressure', pVal, [[101.29, 'sea-level'], [ATM, 'sea-level']]);
q('lf-p-top', 3, 'altitude', 'pressure', pTop, [[pVal, 'same-value'], [101.29, 'sea-level']]);
q('lf-drop', 3, 'altitude', 'pressure', pVal - pTop, [[pVal + pTop, 'added']]);
q('lf-abs', 3, 'altitude', 'pressure', absolute(SET, pVal), [[SET - pVal, 'subtracted'], [SET, 'same-value']], 93.28);
q('lf-top-gauge', 3, 'altitude', 'pressure', gaugeAfter(SET, pVal, pTop), [[SET, 'same-value'], [SET - (pVal - pTop), 'wrong-direction'], [absolute(SET, pVal), 'absolute-for-gauge']], 273.3);
q('lf-top-bar', 3, 'altitude', 'number', gaugeAfter(SET, pVal, pTop) / BAR, [[gaugeAfter(SET, pVal, pTop), 'kpa-for-bar'], [1.8, 'same-value']]);
q('lf-rhogh', 3, 'pressure-depth', 'pressure', depthKPa(RHO_AIR, 100), [[RHO_AIR * 100 / 1000, 'forgot-g'], [depthKPa(RHO_AIR, 100) * 1000, 'pa-for-kpa']]);
q('lf-rhogh-long', 3, 'pressure-depth', 'pressure', depthKPa(RHO_AIR, H_TOP - H_VAL), [[pVal - pTop, 'model-for-rhogh'], [depthKPa(RHO_AIR, H_TOP), 'wrong-height']]);
q('lf-tank', 3, 'pressure-depth', 'pressure', depthKPa(1000, 0.30), [[1000 * 0.30 / 1000, 'forgot-g'], [depthKPa(1000, 0.30) * 1000, 'pa-for-kpa']]);
q('lf-tank-abs', 3, 'pressure-depth', 'pressure', pVal + depthKPa(1000, 0.30), [[depthKPa(1000, 0.30), 'gauge-for-absolute'], [ATM + depthKPa(1000, 0.30), 'sea-level']], 2.94);
q('lf-buoy-v', 3, 'buoyancy', 'volume', (90.80 - 70.80) / RHO_W, [[90.80, 'air-mass'], [70.80, 'apparent-mass']]);
q('lf-buoy-rho', 3, 'buoyancy', 'density', 90.80 / 20.0, [[70.80 / 20.0, 'apparent-mass'], [20.0 / 90.80, 'inverted-rate']]);
q('lf-buoy-f', 3, 'buoyancy', 'force', 20.0 / 1000 * g, [[20.0 / 1000, 'mass-for-force'], [20.0 * g, 'g-not-kg']]);
q('lf-steel', 3, 'buoyancy', 'density', 157.5 / (157.5 - 137.5), [[137.5 / 20.0, 'apparent-mass'], [20.0 / 157.5, 'inverted-rate']]);
q('kc-lf-1', 3, 'altitude', 'pressure', absolute(150, 80.0), [[150 - 80.0, 'subtracted']]);
q('kc-lf-2', 3, 'pressure-depth', 'pressure', depthKPa(1000, 2.0), [[2.0, 'forgot-g']]);
q('kc-lf-3', 3, 'buoyancy', 'force', 50.0 / 1000 * g, [[0.050, 'mass-for-force']]);
// Lesson 4: The Fork (fluid-flow)
q('fk-piston-a', 4, 'continuity', 'area', aP, [[circleArea(2 * D_PISTON), 'diameter-for-radius'], [Math.PI * D_PISTON, 'circumference-for-area']]);
q('fk-port-a', 4, 'continuity', 'area', aPorts, [[circleArea(D_PORT), 'one-port'], [N_PORT * circleArea(2 * D_PORT), 'diameter-for-radius']]);
q('fk-ratio', 4, 'continuity', 'number', flowRatio, [[1 / flowRatio, 'ratio-upside-down'], [D_PISTON / D_PORT, 'diameter-ratio']]);
q('fk-slow', 4, 'damper-flow', 'speed', 0.20 * flowRatio, [[0.20 / flowRatio, 'ratio-upside-down'], [0.20, 'same-value']], 28.4);
q('fk-fast', 4, 'damper-flow', 'speed', 2.0 * flowRatio, [[2.0 / flowRatio, 'ratio-upside-down'], [2.0 * flowRatio * N_PORT, 'one-port']], 28.4);
q('fk-q', 4, 'continuity', 'number', aP * 1e-6 * 2.0 * 1e6, [[aP * 2.0 * 1000, 'unit-slip'], [aPorts * 2.0, 'wrong-area'], [circleArea(2 * D_PISTON) * 2.0, 'diameter-for-radius']]);
q('fk-three', 4, 'damper-flow', 'speed', 2.0 * aP / (3 * circleArea(D_PORT)), [[2.0 * flowRatio, 'same-value'], [2.0 * flowRatio * 3 / 4, 'inverse-flipped']]);
q('kc-fk-1', 4, 'continuity', 'speed', continuity(4.0, 1.5, 1.0), [[1.5 / 4, 'ratio-upside-down']]);
q('kc-fk-3', 4, 'continuity', 'speed', continuity(300, 0.50, 10.0), [[0.50 * 10 / 300, 'ratio-upside-down']]);

// The written and choice items (no number key): checked for presence and skill only.
const CHOICE = [['sg-flat', 1, 'gauge-absolute'], ['sg-wide', 1, 'pressure'], ['sq-pascal', 2, 'pascal'], ['sq-air', 2, 'piston-travel'], ['sq-po', 2, 'brake-chain'],
  ['lf-why', 3, 'altitude'], ['lf-cold', 3, 'altitude'], ['lf-limit', 3, 'pressure-depth'], ['lf-which', 3, 'buoyancy'], ['kc-lf-4', 3, 'altitude'],
  ['fk-viscosity', 4, 'viscosity'], ['fk-thick', 4, 'viscosity'], ['fk-force', 4, 'damper-flow'], ['fk-shaft', 4, 'damper-flow'], ['fk-orifice', 4, 'damper-flow'], ['fk-bernoulli', 4, 'bernoulli'], ['kc-fk-2', 4, 'viscosity'],
  ['sg-write', 1, 'gauge-absolute'], ['sq-write', 2, 'pascal'], ['lf-write', 3, 'altitude'], ['fk-write', 4, 'bernoulli']];

for (const it of Q) {
  ok(it.id + ': finite and positive', Number.isFinite(it.key) && it.key > 0, it.key);
  ok(it.id + ': 3-figure rounding in its window', inWin(sig3(it.key), it.key), [it.key, sig3(it.key)]);
  for (const [v, code] of it.traps) ok(`${it.id}: trap ${code} outside the window`, !inWin(v, it.key), [v, it.key]);
}
// Keys computed from a rounded value shown in the prompt stay inside the exact key's window.
const shownChecks = [
  ['sq-pressure', 400 / 63.6 * 1000], ['sq-tire', 230.4 / RW], ['sq-decel', 622 / M], ['lf-abs', SET + 93.28], ['lf-top-gauge', 273.3 - pTop],
  ['lf-tank-abs', pVal + 2.94], ['fk-slow', 0.20 * 28.4], ['fk-fast', 2.0 * 28.4]];
for (const [id, v] of shownChecks) { const it = Q.find(x => x.id === id); ok(`${id}: key from the shown value inside the exact window`, inWin(v, it.key), [v, it.key]); }

// Ids unique and lowercase; every skill practised.
const ids = [...Q.map(x => x.id), ...CHOICE.map(x => x[0])];
ok('ids unique', new Set(ids).size === ids.length);
ok('ids lowercase', ids.every(x => x === x.toLowerCase()));
const SKILLS = {
  'pressure-and-density': ['density', 'pressure', 'pressure-units', 'gauge-absolute'],
  'fluids': ['pascal', 'hydraulic-advantage', 'piston-travel', 'brake-chain'],
  'fluid-statics': ['pressure-depth', 'altitude', 'buoyancy'],
  'fluid-flow': ['continuity', 'viscosity', 'damper-flow', 'bernoulli']
};
const LESSON_TOPIC = { 1: 'pressure-and-density', 2: 'fluids', 3: 'fluid-statics', 4: 'fluid-flow' };
const practised = new Set([...Q.map(x => LESSON_TOPIC[x.lesson] + '.' + x.skill), ...CHOICE.map(x => LESSON_TOPIC[x[1]] + '.' + x[2])]);
const allSkills = Object.entries(SKILLS).flatMap(([t, s]) => s.map(x => t + '.' + x));
ok('all 15 skills practised', allSkills.length === 15 && allSkills.every(s => practised.has(s)), allSkills.filter(s => !practised.has(s)));
ok('every item skill belongs to its lesson topic', [...Q.map(x => [x.lesson, x.skill]), ...CHOICE.map(x => [x[1], x[2]])].every(([l, s]) => SKILLS[LESSON_TOPIC[l]].includes(s)));

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const o = []; for (let x = a; x <= b + 1e-9; x += s) o.push(Math.round(x * 1e6) / 1e6); return o; };
const SHEETS = {
  'p-sg-patch': { lesson: 1, skill: 'pressure', items: range(400, 700, 50).flatMap(F => range(140, 240, 20).map(P => ({ key: patchCm2(F, P), traps: [[F / P, 'units-skipped'], [F / (P * 1000), 'm2-for-cm2']] }))) },
  'p-sq-clamp': { lesson: 2, skill: 'hydraulic-advantage', items: range(60, 140, 20).flatMap(f => [3, 4, 5].flatMap(L => [8, 9, 10].map(d => { const p = f * L / circleArea(d); return { key: 2 * p * aC, traps: [[p * aC, 'one-piston'], [2 * f * L * DC / d, 'diameter-ratio'], [2 * f * aC / circleArea(d), 'forgot-lever']] }; }))) },
  'p-lf-gauge': { lesson: 3, skill: 'altitude', items: range(1.4, 2.4, 0.2).flatMap(s => [500, 700, 900].flatMap(h1 => [2000, 2500, 3330].map(h2 => ({ key: gaugeAfter(s * BAR, nasaP(h1), nasaP(h2)) / BAR, traps: [[(s * BAR - (nasaP(h1) - nasaP(h2))) / BAR, 'wrong-direction'], [s, 'same-value']] })))) },
  'p-fk-flow': { lesson: 4, skill: 'continuity', items: [14, 16, 18].flatMap(d => [3, 4, 5].flatMap(n => range(0.5, 3.0, 0.5).map(v => { const r = circleArea(d) / (n * circleArea(1.5)); return { key: v * r, traps: [[v / r, 'ratio-upside-down'], [v * r * n, 'one-port']] }; }))) }
};
for (const [name, sh] of Object.entries(SHEETS)) {
  ok(`${name}: at least 10 items`, sh.items.length >= 10, sh.items.length);
  for (const [i, it] of sh.items.entries()) {
    ok(`${name}[${i}] finite, positive, rounding in window`, Number.isFinite(it.key) && it.key > 0 && inWin(sig3(it.key), it.key), it.key);
    for (const [v, code] of it.traps) ok(`${name}[${i}] trap ${code} outside`, !inWin(v, it.key), [v, it.key]);
  }
}

// ---------------- final certification ----------------
const FINAL = [
  ['f-sg-units', 1, 'pressure-units', 'number', r => r.bar * BAR / PSI, r => [[r.bar * BAR * PSI, 'inverted-conversion'], [r.bar * BAR, 'kpa-for-psi']]],
  ['f-sg-patch', 1, 'pressure', 'area', r => patchCm2(r.F, r.P), r => [[r.F / r.P, 'units-skipped'], [r.F * r.P / 1000, 'multiplied']]],
  ['f-sg-density', 1, 'density', 'density', r => r.m / r.V, r => [[r.V / r.m, 'inverted-rate'], [r.m * r.V, 'multiplied']]],
  ['f-sq-force', 2, 'hydraulic-advantage', 'force', r => r.F * (r.dc / r.dm) ** 2, r => [[r.F * r.dc / r.dm, 'diameter-ratio'], [r.F * (r.dm / r.dc) ** 2, 'ratio-upside-down']]],
  ['f-sq-travel', 2, 'piston-travel', 'length-mm', r => r.s * r.dm ** 2 / (r.n * r.dc ** 2), r => [[r.s * r.dm ** 2 / r.dc ** 2, 'one-piston'], [r.s * r.n * r.dc ** 2 / r.dm ** 2, 'ratio-upside-down']]],
  ['f-sq-chain', 2, 'brake-chain', 'force', r => 2 * MU * r.C * r.r / 1000 / RW, r => [[MU * r.C * r.r / 1000 / RW, 'one-pad'], [2 * MU * r.C * r.r / 1000 * RW, 'multiplied']]],
  ['f-lf-gauge', 3, 'altitude', 'pressure', r => gaugeAfter(r.g, r.p1, r.p2), r => [[r.g - r.p1 + r.p2, 'wrong-direction'], [r.g + r.p1, 'absolute-for-gauge']]],
  ['f-lf-depth', 3, 'pressure-depth', 'pressure', r => r.p0 + depthKPa(1000, r.h), r => [[depthKPa(1000, r.h), 'gauge-for-absolute'], [r.p0 + r.h, 'forgot-g']]],
  ['f-lf-buoy', 3, 'buoyancy', 'density', r => r.m / (r.m - r.m2), r => [[r.m2 / (r.m - r.m2), 'apparent-mass'], [(r.m - r.m2) / r.m, 'inverted-rate']]],
  ['f-fk-cont', 4, 'continuity', 'speed', r => continuity(r.A1, r.v1, r.A2), r => [[r.v1 * r.A2 / r.A1, 'ratio-upside-down'], [r.v1, 'same-value']]],
  ['f-fk-port', 4, 'damper-flow', 'speed', r => r.v * r.d ** 2 / (r.n * r.dp ** 2), r => [[r.v * r.d ** 2 / r.dp ** 2, 'one-port'], [r.v * r.d / (r.n * r.dp), 'diameter-ratio']]],
  ['f-fk-bern', 4, 'bernoulli', 'choice', null, null]
];
const ROUNDS = {
  A: { 'f-sg-units': { bar: 2.00 }, 'f-sg-patch': { F: 600, P: 200 }, 'f-sg-density': { m: 44.5, V: 5.00 }, 'f-sq-force': { F: 300, dm: 10, dc: 20 }, 'f-sq-travel': { s: 9.0, dm: 10, n: 4, dc: 15 }, 'f-sq-chain': { C: 3000, r: 80 }, 'f-lf-gauge': { g: 200, p1: 95.0, p2: 70.0 }, 'f-lf-depth': { h: 1.50, p0: 93.0 }, 'f-lf-buoy': { m: 52.8, m2: 32.8 }, 'f-fk-cont': { A1: 5.0, v1: 1.2, A2: 2.0 }, 'f-fk-port': { d: 14, v: 1.0, n: 3, dp: 1.2 } },
  B: { 'f-sg-units': { bar: 1.60 }, 'f-sg-patch': { F: 450, P: 160 }, 'f-sg-density': { m: 22.7, V: 5.00 }, 'f-sq-force': { F: 450, dm: 9, dc: 18 }, 'f-sq-travel': { s: 6.0, dm: 9, n: 4, dc: 18 }, 'f-sq-chain': { C: 2500, r: 90 }, 'f-lf-gauge': { g: 150, p1: 90.0, p2: 75.0 }, 'f-lf-depth': { h: 0.80, p0: 101.3 }, 'f-lf-buoy': { m: 89.6, m2: 79.6 }, 'f-fk-cont': { A1: 3.0, v1: 0.80, A2: 0.50 }, 'f-fk-port': { d: 16, v: 0.50, n: 4, dp: 1.5 } },
  C: { 'f-sg-units': { bar: 2.40 }, 'f-sg-patch': { F: 700, P: 220 }, 'f-sg-density': { m: 39.4, V: 5.00 }, 'f-sq-force': { F: 350, dm: 8, dc: 16 }, 'f-sq-travel': { s: 12, dm: 10, n: 2, dc: 20 }, 'f-sq-chain': { C: 3500, r: 100 }, 'f-lf-gauge': { g: 250, p1: 100.0, p2: 80.0 }, 'f-lf-depth': { h: 2.50, p0: 80.0 }, 'f-lf-buoy': { m: 27.0, m2: 17.0 }, 'f-fk-cont': { A1: 8.0, v1: 0.50, A2: 1.0 }, 'f-fk-port': { d: 18, v: 1.5, n: 5, dp: 1.6 } },
  D: { 'f-sg-units': { bar: 1.20 }, 'f-sg-patch': { F: 520, P: 140 }, 'f-sg-density': { m: 27.6, V: 30.0 }, 'f-sq-force': { F: 200, dm: 10, dc: 25 }, 'f-sq-travel': { s: 10, dm: 8, n: 4, dc: 16 }, 'f-sq-chain': { C: 2000, r: 70 }, 'f-lf-gauge': { g: 200, p1: 70.0, p2: 93.0 }, 'f-lf-depth': { h: 4.00, p0: 67.3 }, 'f-lf-buoy': { m: 63.0, m2: 53.0 }, 'f-fk-cont': { A1: 6.0, v1: 2.0, A2: 1.5 }, 'f-fk-port': { d: 12, v: 2.0, n: 2, dp: 1.0 } }
};
// Worked examples (A6): no final round may repeat one.
const WORKED = [{ id: 'f-sg-patch', F: 770, P: 220 }, { id: 'f-sg-units', bar: 2.2 }, { id: 'f-sg-density', m: 22.4, V: 8.0 }, { id: 'f-sq-force', F: 400, dm: 10, dc: 25 }, { id: 'f-lf-buoy', m: 14.0, m2: 4.0 }];
const finalTable = {};
ok('final: 12 items, 3 per lesson, 12 distinct skills', FINAL.length === 12 && [1, 2, 3, 4].every(l => FINAL.filter(f => f[1] === l).length === 3) && new Set(FINAL.map(f => f[2])).size === 12);
for (const [rk, R] of Object.entries(ROUNDS)) {
  finalTable[rk] = {};
  const sameKind = {};
  for (const [id, lesson, skill, kind, keyFn, trapFn] of FINAL) {
    if (!keyFn) continue;
    const r = R[id], key = keyFn(r);
    finalTable[rk][id] = key;
    ok(`${rk} ${id}: finite positive, rounding in window`, Number.isFinite(key) && key > 0 && inWin(sig3(key), key), key);
    for (const [v, code] of trapFn(r)) ok(`${rk} ${id}: trap ${code} outside`, !inWin(v, key), [v, key]);
    ok(`${rk} ${id}: not a worked example`, !WORKED.some(w => w.id === id && Object.keys(r).every(k => r[k] === w[k])));
    // no final answer in the window of a same-kind answer from its own lesson
    for (const it of Q.filter(x => x.lesson === lesson && x.kind === kind)) ok(`${rk} ${id}: not in the window of ${it.id}`, !inWin(key, it.key) && !inWin(it.key, key), [key, it.key]);
    (sameKind[kind] = sameKind[kind] || []).push([id, key]);
  }
  for (const [kind, arr] of Object.entries(sameKind)) for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++)
    ok(`${rk}: ${arr[i][0]} and ${arr[j][0]} don't share a window`, !inWin(arr[i][1], arr[j][1]) && !inWin(arr[j][1], arr[i][1]), [arr[i], arr[j]]);
}

// ================================================================ Part 2: the lab against the script
const base = new URL('../learning-lab/glacier-to-valley/', import.meta.url);
const { checkNumber, checkChoice } = await import(root + '/learning-lab/lesson-kit/validate.js');
const F = await import(root + '/learning-lab/lesson-kit/fluids.js');
const Mo = await import(new URL('logic/model.js', base));
const L = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import(root + '/content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');
const close = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));

// ---- the model, through fluids.js, against the script's formulas
ok('Model: the air at the valley, start and mid-station match the script (NASA, F3)', close(Mo.AIR.valley, pVal) && close(Mo.AIR.top, pTop) && close(Mo.AIR.mid, pMid) && close(Mo.AIR.tValley, nasaT(H_VAL)) && close(Mo.AIR.tTop, nasaT(H_TOP)), [Mo.AIR, pVal, pTop]);
ok('Model: the brake chain matches the script (push, areas, MPa, piston force, clamp, friction, torque, tire force, deceleration)',
  close(Mo.BRAKE.push, push) && close(Mo.BRAKE.aMaster, aM) && close(Mo.BRAKE.aCaliper, aC) && close(Mo.BRAKE.pressureMPa, lineMPa) && close(Mo.BRAKE.pistonForce, pistonF) && close(Mo.BRAKE.clamp, clamp)
  && close(Mo.BRAKE.friction, padFriction) && close(Mo.BRAKE.torque, rotorT) && close(Mo.BRAKE.tireForce, tireF) && close(Mo.BRAKE.decel, decel), Mo.BRAKE);
ok('Model: the tire (absolute, at the top, both patches) and the damper (areas, ratio) match the script',
  close(Mo.TIRE.abs, absolute(SET, pVal)) && close(Mo.TIRE.top, gaugeAfter(SET, pVal, pTop)) && close(Mo.TIRE.rearPatch, patchCm2(WT * REAR, SET)) && close(Mo.TIRE.frontPatch, patchCm2(WT * (1 - REAR), SET))
  && close(Mo.DAMPER.aPiston, aP) && close(Mo.DAMPER.aPorts, aPorts) && close(Mo.DAMPER.ratio, flowRatio), [Mo.TIRE, Mo.DAMPER]);
ok('Model: the given values are the spec’s (A5): 100 kg, 40/60, 1.80 bar, 9 / 18 mm, lever 4, 100 N, μ 0.4, pads at 90 mm, 16 mm piston, four 1.5 mm ports, tire radius from 2.326 m',
  Mo.MASS === M && Mo.REAR === REAR && Mo.SET === SET && Mo.D_MASTER === DM && Mo.D_CALIPER === DC && Mo.CALIPERS === NC && Mo.LEVER === LEVER && Mo.FINGER === FINGER && Mo.MU === MU && Mo.R_PAD === R_PAD
  && Mo.D_PISTON === D_PISTON && Mo.PORTS === N_PORT && Mo.D_PORT === D_PORT && close(Mo.RW, RW) && Mo.RHO_AIR === RHO_AIR && Mo.G === g);
ok('Kit fluids.js agrees with the script’s formulas on new numbers', close(F.nasaPressure(1234), nasaP(1234)) && close(F.circleArea(7), circleArea(7)) && close(F.contactPatch(500, 150), patchCm2(500, 150))
  && close(F.gaugeAfterMove(170, 95, 70), gaugeAfter(170, 95, 70)) && close(F.pressureAtDepth(90, 1000, 1.7), 90 + depthKPa(1000, 1.7)) && close(F.hydraulicForce(250, 8, 20), pascalOut(250, circleArea(8), circleArea(20)))
  && close(F.pistonTravel(7, 9, 15, 3), travelEach(7, circleArea(9), circleArea(15), 3)) && close(F.continuitySpeed(5, 2, 0.7), continuity(5, 2, 0.7)) && close(F.densityFromWeighing(40, 30), 40 / 10) && close(F.buoyantForce(30), 0.030 * g));
ok('The prompts’ shown values (A7) are the model’s, rounded: 63.6, 230.4, 622, 93.28, 273.3, 67.31, 2.94, 28.4',
  Math.abs(Mo.SHOWN.aMaster - aM) < 0.05 && Math.abs(Mo.SHOWN.torque - rotorT) < 0.05 && Math.abs(Mo.SHOWN.tire - tireF) < 0.5 && Math.abs(Mo.SHOWN.pValley - pVal) < 0.005 && Math.abs(Mo.SHOWN.abs - absolute(SET, pVal)) < 0.05
  && Math.abs(Mo.SHOWN.pTop - pTop) < 0.005 && Math.abs(Mo.SHOWN.tank - depthKPa(1000, 0.30)) < 0.005 && Math.abs(Mo.SHOWN.ratio - flowRatio) < 0.05, Mo.SHOWN);

// ---- grading helpers
const QQ = L.QUESTIONS, codes = new Set([...Object.keys(L.MISCONCEPTIONS), ...Object.keys(L.KIT_CODES)]);
const grouped = Object.values(L.SLIP_GROUPS).flatMap(x => x.codes);
const KIND_OF = { pressure: 'pressure', area: 'area', volume: 'volume', 'volume-mm3': 'volume', density: 'density', force: 'force', torque: 'torque', accel: 'acceleration', speed: 'velocity', 'length-mm': 'length', mass: 'mass' };
const grade = (q, value) => (q.type === 'quantity' ? Qk.checkQuantity(q, `${value} ${q.unit}`) : checkNumber(q, String(value)));
function checkItem(where, q, key, traps, kind) {
  const bad = [];
  if (!q) return [[where, 'missing']];
  if (kind === 'number' ? q.type !== 'number' : q.type !== 'quantity') bad.push([where, 'type', q.type, kind]);
  if (q.type === 'quantity' && KIND_OF[kind] && (q.kind || Qk.unitOf(q.unit).kind) !== KIND_OF[kind]) bad.push([where, 'kind', q.unit, kind]);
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
  if (right.length !== 1) out.push([where, 'right options', right.length]); if (q.options.length !== 4) out.push([where, 'four options', q.options.length]);
  if (right[0] && !checkChoice(q.options, right[0].id).correct) out.push([where, 'check']); for (const o of q.options) if (!o.correct && !o.feedback) out.push([where, 'no feedback', o.text]);
  if ((q.hints || []).length !== 3 || !q.solution) out.push([where, 'hints/solution']); return out; };

// ---- lesson items
const badItems = Q.flatMap(it => checkItem(it.id, QQ[it.id], it.key, it.traps, it.kind));
ok(`Every lesson quantity and number item (${Q.length}) has the script’s key, accepts it with its unit and at three figures, rejects each trap with its code, and has three hints and a solution`, badItems.length === 0, badItems);
const writeIds = CHOICE.filter(c => c[0].endsWith('-write')).map(c => c[0]), choiceIds = CHOICE.filter(c => !c[0].endsWith('-write')).map(c => c[0]);
const badCh = choiceIds.flatMap(id => checkChoiceItem(id, QQ[id]));
ok(`Every choice item (${choiceIds.length}) has exactly one right option of four, with feedback on the others`, badCh.length === 0, badCh);
const labIds = Object.keys(QQ), scriptIds = [...Q.map(x => x.id), ...choiceIds];
ok('The lab’s question bank is exactly the spec’s A7 items (lowercase, unique)', labIds.length === scriptIds.length && scriptIds.every(id => labIds.includes(id)) && labIds.every(id => id === id.toLowerCase()), { extra: labIds.filter(x => !scriptIds.includes(x)), missing: scriptIds.filter(x => !labIds.includes(x)) });
ok('The four written answers are the spec’s, each with a prompt, a sample and its skill', writeIds.length === 4 && writeIds.every(id => L.WRITTEN[id] && L.WRITTEN[id].prompt && L.WRITTEN[id].sample && L.WRITTEN[id].skills.includes(CHOICE.find(c => c[0] === id)[2])) && Object.keys(L.WRITTEN).length === 4);
const skillMiss = [...Q.map(x => [x.id, x.skill]), ...CHOICE.filter(c => !c[0].endsWith('-write')).map(c => [c[0], c[2]])].filter(([id, s]) => !(QQ[id].ideas || []).includes(s));
ok('Every item’s skill is the spec’s', skillMiss.length === 0, skillMiss);
const MISSION_OF = { sg: 'gate', sq: 'squeeze', lf: 'lift', fk: 'fork' };
ok('Every lesson item belongs to its mission (Start Gate, The Squeeze, The Lift, The Fork), and every mission lists only its own', L.MISSIONS.every(m => m.graded.every(id => MISSION_OF[id.replace(/^kc-/, '').split('-')[0]] === m.id)) && L.MISSIONS.flatMap(m => m.graded).length === labIds.length);

ok('No mission id is one of the shell’s own routes (start, board, final, extension, report), so each lesson opens at its route', L.MISSIONS.every(m => !['start', 'board', 'final', 'extension', 'report'].includes(m.id)) && L.MISSIONS.map(m => m.id).join() === 'gate,squeeze,lift,fork');

// ---- practice sheets: every sheet, matched by its inputs (the lab's spaces are the script's, in the same order)
const SHEET_OF = { 'p-sg-patch': ['gate', Mo.P_SG, 'patch', null], 'p-sq-clamp': ['squeeze', Mo.P_SQ, 'clamp', null], 'p-lf-gauge': ['lift', Mo.P_LF, 'gauge', 'number'], 'p-fk-flow': ['fork', Mo.P_FK, 'flow', null] };
for (const [id, [mid, space, key, kind]] of Object.entries(SHEET_OF)) {
  const P = L.PRACTICE[mid], list = SHEETS[id].items, bad = [], seen = new Set();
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

// ---- the final: every round
ok('The final: 12 ids, the spec’s, three per lesson, pass mark 10 of 12, first try, four rounds', L.FINAL_IDS.length === 12 && FINAL.every(f => L.FINAL_IDS.includes(f[0])) && [1, 2, 3, 4].every(n => L.FINAL_IDS.filter(id => L.FINAL_LESSON[id] === n).length === 3) && L.PASS_MARK === 10 && L.FINAL_SETS.length === 4);
const badFinal = [];
for (const [rn, rk] of [[1, 'A'], [2, 'B'], [3, 'C'], [4, 'D']]) {
  const X = L.finalQuestions(rn), R = ROUNDS[rk];
  if (X.round.id !== rk) badFinal.push([rk, 'round id', X.round.id]);
  for (const [id, , skill, kind, keyFn, trapFn] of FINAL) {
    const q = X[id];
    if (!(q.ideas || []).includes(skill)) badFinal.push([rk, id, 'skill']);
    if (!keyFn) { badFinal.push(...checkChoiceItem(rk + ' ' + id, q)); continue; }
    for (const k of Object.keys(R[id])) if (X.round[id][k] !== R[id][k]) badFinal.push([rk, id, 'numbers', k]);
    badFinal.push(...checkItem(`${rk} ${id}`, q, keyFn(R[id]), trapFn(R[id]), kind === 'number' ? 'number' : kind));
  }
}
ok('Every final round (A–D) uses the spec’s numbers, accepts the script’s key with its unit and at three figures, and rejects every trap with its code', badFinal.length === 0, badFinal.slice(0, 10));
ok('Rounds cycle: round 5 is round A again', L.finalQuestions(5).round.id === 'A' && L.finalQuestions(6).round.id === 'B');
ok('f-fk-bern has a different flow each round (port, hose, back, thumb)', new Set([1, 2, 3, 4].map(r => L.finalQuestions(r)['f-fk-bern'].prompt)).size === 4);

// ---- units (B7 #3)
const acc = (id, list) => list.every(s => Qk.checkQuantity(QQ[id], s).correct);
ok('sg-abs accepts 301 kPa, 3.01 bar, 43.7 psi and 0.301 MPa; “301 N” is wrong-unit', acc('sg-abs', ['301 kPa', '3.01 bar', '43.7 psi', '0.301 MPa']) && Qk.checkQuantity(QQ['sg-abs'], '301 N').code === 'wrong-unit');
ok('sq-pressure accepts 6.29 MPa, 6290 kPa, 62.9 bar and 6.29 N/mm²', acc('sq-pressure', ['6.29 MPa', '6290 kPa', '62.9 bar', '6.29 N/mm²', '6.29 N/mm2']));
ok('sg-patch accepts 32.7 cm² (and cm2) and 0.00327 m²', acc('sg-patch', ['32.7 cm²', '32.7 cm2', '0.00327 m²', '0.00327 m^2']));
ok('lf-buoy-v accepts 20 cm³, 20 mL and 20 cc', acc('lf-buoy-v', ['20 cm³', '20 mL', '20 cc', '20 cm3']));
ok('sg-oil accepts 0.85 g/cm³, 0.85 g/mL and 850 kg/m³', acc('sg-oil', ['0.85 g/cm³', '0.85 g/mL', '850 kg/m³', '850 kg/m3']));
ok('“6 mm” is still a length, “70 000 N/m” still a stiffness, “mm²” an area and “N/mm²” a pressure', Qk.unitOf('mm').kind === 'length' && Qk.unitOf('N/m').kind === 'stiffness' && Qk.unitOf('mm²').kind === 'area' && Qk.unitOf('N/mm²').kind === 'pressure');
ok('sq-torque takes N·m and refuses joules', Qk.checkQuantity(QQ['sq-torque'], '230 N·m').correct && Qk.checkQuantity(QQ['sq-torque'], '230 J').code === 'wrong-unit');
const allQty = [...Object.values(QQ), ...Object.values(L.PRACTICE).flatMap(P => Array.from({ length: P.count }, (_, n) => P.ids.map(id => P.questions(n)[id])).flat()), ...[1, 2, 3, 4].flatMap(r => L.FINAL_IDS.map(id => L.finalQuestions(r)[id]))].filter(q => q.type === 'quantity');
const exBad = allQty.filter(q => { const m = /e\.g\. ([\d.]+ [^ )(]+)/.exec(q.expect || ''); return !m || Qk.checkQuantity(q, m[1]).correct; }).map(q => [q.id, q.expect]);
ok(`Every quantity box shows its kind’s example, and no example is accepted as an answer (${allQty.length} boxes)`, exBad.length === 0, exBad);

// No hint gives the answer away: a hinted first try counts on the final (missions.js), so no hint may print a
// number inside its question's answer window unless the prompt already shows that number.
const numsIn = t => (String(t).replace(/(\d)[ ,](?=\d{3}\b)/g, '$1').match(/\d+(?:\.\d+)?/g) || []).map(Number);
const allNum = [...Object.values(QQ), ...Object.values(L.PRACTICE).flatMap(P => Array.from({ length: P.count }, (_, n) => P.ids.map(id => P.questions(n)[id])).flat()), ...[1, 2, 3, 4].flatMap(r => L.FINAL_IDS.map(id => L.finalQuestions(r)[id]))].filter(q => typeof q.answer === 'number');
// sg-al is exempt: its third hint is the spec's own (A7: "Compare F6: 2.699"), NIST's reference value to compare with.
const leaks = allNum.filter(q => q.id !== 'sg-al').flatMap(q => { const given = new Set(numsIn(q.prompt)), w = Math.max(Math.abs(q.answer) * 0.01, 0.01);
  return (q.hints || []).flatMap((h, i) => numsIn(h).filter(x => !given.has(x) && Math.abs(x - q.answer) <= w).map(x => [q.id, 'hint ' + (i + 1), x])); });
ok(`No hint prints its own answer (${allNum.length} number items: lessons, practice, final rounds)`, leaks.length === 0, leaks.slice(0, 12));

// The damper's illustrative force bar runs the right way (F10): fewer open ports, a faster shaft or thicker oil make it longer.
const { damperForce } = await import(new URL('components/labs.js', base));
const dfOk = [0.2, 1, 2, 3].every(v => [1, 2, 3].every(p => damperForce({ v, ports: p, thick: false }) > damperForce({ v, ports: p + 1, thick: false }) || damperForce({ v, ports: p, thick: false }) === 1)
  && damperForce({ v, ports: 4, thick: true }) > damperForce({ v, ports: 4, thick: false }) && (v === 0.2 || damperForce({ v, ports: 4, thick: false }) > damperForce({ v: 0.2, ports: 4, thick: false })));
ok('The damper force bar grows with fewer ports, a faster shaft and thicker oil', dfOk);

// say() voices symbols for screen readers; it must keep ordinary spaces (it once removed every space).
ok('say() keeps the spaces: "A damper cut away at 2 metres per second", "pi times 9 squared"; a narrow digit-group space joins up', L.say('A damper cut away at 2 m/s') === 'A damper cut away at 2 metres per second' && /^\s*pi\s+times 9 squared$/.test(L.say('π × 9²').replace(/\s+/g, ' ')) && L.say('70\u202f000') === '70000');

// ---- skills and the activity (B7 #5)
const kinds = L.questionKinds(), act = ACTIVITIES.find(a => a.id === 'glacier-to-valley');
const fullSkills = new Set(Object.values(kinds).flat().map(L.skillOf));
ok('questionKinds() covers all 15 unit skills', fullSkills.size === 15 && allSkills.every(s => fullSkills.has('phys1.' + s)), [...fullSkills]);
ok('Question kinds: every A7 id, the four practice kinds and the 12 final ids, lowercase', [...labIds, ...writeIds, ...Object.keys(SHEET_OF), ...L.FINAL_IDS].every(id => kinds[id]) && Object.keys(kinds).length === labIds.length + writeIds.length + 4 + 12 && Object.keys(kinds).every(k => k === k.toLowerCase()), Object.keys(kinds).length);
ok('The activity: live, public, a lab, home phys1.fluids, the four routes, and every kind mapped to its full skill ids', act && act.status === 'live' && act.access === 'public' && act.type === 'lab' && act.home === 'phys1.fluids' && act.route === 'learning-lab/glacier-to-valley/'
  && act.stages['phys1.pressure-and-density'].route === 'gate' && act.stages['phys1.fluids'].route === 'squeeze' && act.stages['phys1.fluid-statics'].route === 'lift' && act.stages['phys1.fluid-flow'].route === 'fork'
  && act.tracking.gameId === 'glacier-to-valley' && Object.keys(kinds).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => /^phys1\.[a-z-]+\.[a-z-]+$/.test(s))) && act.skills.length === 15 && !act.sport);

// ---- misconceptions (A8, B4)
const usedCodes = new Set([...Object.values(QQ), ...allQty].flatMap(q => (q.traps || []).map(t => t.code)));
ok('Every A8 code is named, with feedback, and in exactly one slip group', Object.keys(L.MISCONCEPTIONS).every(c => L.FEEDBACK[c] && grouped.filter(x => x === c).length === 1) && grouped.every(c => codes.has(c)), Object.keys(L.MISCONCEPTIONS).filter(c => grouped.filter(x => x === c).length !== 1));
ok('Every code a trap uses is named and grouped', [...usedCodes].every(c => codes.has(c) && grouped.includes(c)), [...usedCodes].filter(c => !codes.has(c) || !grouped.includes(c)));
ok('The seven slip groups are the spec’s (units, pressure and area, gauges, hydraulics, air and depth, buoyancy, flow)', Object.values(L.SLIP_GROUPS).map(g2 => g2.label).join('|') === 'Units|Pressure and area|Gauges|Hydraulics|Air and depth|Buoyancy|Flow');

// ---- worked examples (A6) repeat no answer
const W = Mo.WORKED, worked = [F.contactPatch(W.L1.F, W.L1.P), W.L1.bar * BAR / PSI, W.L1.m / W.L1.V, W.L2.finger * W.L2.lever / F.circleArea(W.L2.dm), F.hydraulicForce(W.L2.finger * W.L2.lever, W.L2.dm, W.L2.dc),
  F.nasaPressure(W.L3.h), F.gaugeAfterMove(W.L3.set, pVal, F.nasaPressure(W.L3.h)), F.volumeFromWeighing(W.L3.clip.air, W.L3.clip.water), F.densityFromWeighing(W.L3.clip.air, W.L3.clip.water), W.L4.v * F.circleArea(W.L4.d) / (W.L4.n * F.circleArea(W.L4.dp))];
ok('The worked examples are the spec’s (35.0 cm², 31.9 psi, 2.80, 5.09 MPa, 2500 N, 80.98 kPa, 212 kPa, 10.0 cm³, 1.40, 50.0 m/s)', [35.0, 31.9, 2.80, 5.09, 2500, 80.98, 212.3, 10.0, 1.40, 50.0].every((v, i) => inWin(v, worked[i])), worked.map(show));
// Compare within a lesson and a kind: quantities by unit kind, plain numbers by skill (31.9 psi is not sq-ma's 32 times).
const kindKey = q => (q.type === 'quantity' ? q.kind || Qk.unitOf(q.unit).kind : 'n:' + q.ideas[0]);
const lessonOf = id => ({ sg: 1, sq: 2, lf: 3, fk: 4 })[id.replace(/^kc-/, '').split('-')[0]];
const workedK = [[1, 'area'], [1, 'n:pressure-units'], [1, 'density'], [2, 'pressure', 1000], [2, 'force'], [3, 'pressure'], [3, 'pressure'], [3, 'volume'], [3, 'density'], [4, 'velocity']];
const clash = worked.flatMap((w, i) => { const [les, kk, f = 1] = workedK[i], v = w * f; return Object.values(QQ).filter(q => q.answer !== undefined && lessonOf(q.id) === les && kindKey(q) === kk && (inWin(v, q.answer) || inWin(q.answer, v))).map(q => [show(v), q.id]); });
ok('No worked example gives the same number as an answer of its own lesson and kind', clash.length === 0, clash);

// ---- the workbench
const cards = Object.values(WORKBENCH);
ok('The workbench has 15 cards, each with the simple side (idea, plain words, formula, symbols, example, the team bike) and the advanced side (full, steps, properties, errors)', cards.length === 15 && cards.every(c => c.title && c.simple && ['concept', 'plain', 'formula', 'vars', 'example', 'park'].every(k => c.simple[k]) && c.advanced && ['full', 'steps', 'props', 'errors'].every(k => c.advanced[k])));

// ---- no brands, disclaimers present
const files = ['glacier-to-valley.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js', 'main.js', 'index.html', 'styles/glacier-to-valley.css'].map(f => readFileSync(new URL(f, base), 'utf8')).join('\n');
const hookRefs = [...readFileSync(new URL('glacier-to-valley.js', base), 'utf8').matchAll(/HOOKS\.(\w+)/g)].map(m => m[1]);
ok('Every HOOKS.<id> the lessons use names a mission, so each lesson shows its story hook', hookRefs.length === 4 && hookRefs.every(id => L.MISSIONS.some(m => m.id === id)), hookRefs);
ok('No brand name in the lab (B7 #11)', !/\b(sram|shimano|magura|hope tech|tektro|hayes|fox|rockshox|ohlins|öhlins|marzocchi|dt ?swiss|michelin|maxxis|schwalbe|garmin|wahoo|specialized|trek|giant|cannondale|santa cruz)\b/i.test(files));
ok('The six disclaimers are the model’s constants, word for word (B6)', Mo.DISCLAIMERS.length === 6 && Mo.DISCLAIMERS.every(t => files.replace(/[‘’]/g, "'").includes(t)));

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

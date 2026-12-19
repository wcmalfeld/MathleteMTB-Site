#!/usr/bin/env node
// Tests for the lesson kit's electricity and magnetism module (learning-lab/lesson-kit/electric.js), on neutral numbers
// and OpenStax College Physics 2e's worked examples: every function, a 10s4p and a 10S5P pack, terminal voltage, the three
// power formulas agreeing on one resistor, a wire's field, and that the module is pure and names no lab or sport. Offline.
//   node scripts/test-electric.mjs   (add -v to list every check)
import { readFileSync } from 'node:fs';
const E = await import(new URL('../learning-lab/lesson-kit/electric.js', import.meta.url));

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const rel = (a, b, t = 1e-9) => Math.abs(a - b) <= Math.abs(b) * t + 1e-300;
const within = (a, b, frac) => Math.abs(a - b) <= Math.abs(b) * frac;

// ---- constants
ok('Constants: k = 8.99e9, c = 3.00e8, μ₀ = 4π × 10⁻⁷, e = 1.60e-19, h = 4.14e-15 eV·s, 3600 s per hour', E.K_COULOMB === 8.99e9 && E.C_LIGHT === 3.00e8 && rel(E.MU_0, 4 * Math.PI * 1e-7) && E.E_CHARGE === 1.60e-19 && E.H_EV === 4.14e-15 && E.SECONDS_PER_HOUR === 3600);
ok('Resistivity: copper 1.72e-8, aluminum 2.65e-8 Ω·m, frozen', E.RESISTIVITY.copper === 1.72e-8 && E.RESISTIVITY.aluminum === 2.65e-8 && Object.isFrozen(E.RESISTIVITY));

// ---- charge and fields
ok('OpenStax Example 18.1: an electron and a proton 0.530 × 10⁻¹⁰ m apart attract with 8.19 × 10⁻⁸ N (signed: negative = attract)', within(-E.coulombForce(-E.E_CHARGE, E.E_CHARGE, 0.530e-10), 8.19e-8, 0.002) && E.coulombForce(-1, 1, 1) < 0 && E.coulombForce(1, 1, 1) > 0);
ok('Coulomb: double the distance, a quarter of the force; double a charge, double the force', rel(E.coulombForce(2e-12, 3e-12, 2e-3), E.coulombForce(2e-12, 3e-12, 1e-3) / 4) && rel(E.coulombForce(4e-12, 3e-12, 1e-3), 2 * E.coulombForce(2e-12, 3e-12, 1e-3)));
ok('A custom k is used when given', rel(E.coulombForce(1, 1, 1, 9e9), 9e9));
ok('pointChargeField(2.0 pC, 2.0 mm) = 4.50 kN/C, and fieldFromForce(F, q) = F/q matches it', within(E.pointChargeField(2e-12, 2e-3), 4495, 1e-9) && rel(E.fieldFromForce(E.coulombForce(2e-12, 1e-12, 2e-3), 1e-12), E.pointChargeField(2e-12, 2e-3)));
ok('Energy and voltage: 5.0 C through 3.6 V is 18 J, and 18 J ÷ 5.0 C is 3.6 V', rel(E.energyFromVoltage(5.0, 3.6), 18) && rel(E.voltageFromEnergy(18, 5.0), 3.6));

// ---- current and Ohm's law
ok('OpenStax Example 20.1: 720 C in 4.00 s is 180 A; chargeFromCurrent undoes it', E.currentFromCharge(720, 4.00) === 180 && E.chargeFromCurrent(180, 4.00) === 720);
ok('Amp-hours: 21 Ah is 75,600 C, and back', E.ahToCoulombs(21) === 75600 && E.coulombsToAh(75600) === 21);
ok('Ohm’s law: V = IR, I = V/R, R = V/I agree (2.5 A, 12 Ω, 30 V)', E.ohmVoltage(2.5, 12) === 30 && E.ohmCurrent(30, 12) === 2.5 && E.ohmResistance(30, 2.5) === 12);
ok('scaleResistance: twice the length doubles R, a fifth of the area makes it five times', rel(E.scaleResistance(6.88, 2, 1), 13.76) && rel(E.scaleResistance(6.88, 1, 0.2), 34.4));
ok('wireResistance: copper, 1.0 m, 2.5 mm² is 6.88 mΩ; aluminum, 2.0 m, 1.0 mm² is 53.0 mΩ', rel(E.wireResistance(E.RESISTIVITY.copper, 1.0, 2.5e-6), 6.88e-3) && rel(E.wireResistance(E.RESISTIVITY.aluminum, 2.0, 1.0e-6), 0.053));

// ---- networks and packs
ok('OpenStax Examples 21.1–21.2: 1.00, 6.00 and 13.0 Ω are 20.0 Ω in series (0.600 A on 12.0 V) and 0.804 Ω in parallel', rel(E.series(1, 6, 13), 20) && rel(E.ohmCurrent(12, E.series(1, 6, 13)), 0.6) && within(E.parallel(1, 6, 13), 0.804, 0.001));
ok('Parallel is below its smallest branch; adding a branch lowers it', E.parallel(12, 6) < 6 && E.parallel(12, 6, 40) < E.parallel(12, 6) && rel(E.parallel(12, 6), 4));
ok('seriesDrops share the voltage in proportion and add to it (36 V on 4 + 8 Ω: 12 V and 24 V)', E.seriesDrops(36, 4, 8).every((v, i) => rel(v, [12, 24][i])) && rel(E.seriesDrops(36, 1, 6, 13).reduce((a, b) => a + b), 36));
ok('parallelCurrents: 36 V on 12 Ω and 6 Ω is 3 A and 6 A, adding to 36 ÷ 4 Ω', rel(E.parallelCurrents(36, 12, 6)[0], 3) && rel(E.parallelCurrents(36, 12, 6)[1], 6) && rel(E.parallelCurrents(36, 12, 6).reduce((a, b) => a + b), 36 / E.parallel(12, 6)));
const p104 = E.pack(3.6, 3.35, 10, 4);
ok('A 10s4p pack of 3.6 V, 3.35 Ah cells: 36 V, 13.4 Ah (4 × the cell), 482 Wh; with no rCell it has no r', rel(p104.V, 36) && rel(p104.Ah, 13.4) && rel(p104.Wh, 482.4) && !('r' in p104));
const p105 = E.pack(3.6, 4.2, 10, 5, 0.020);
ok('The 10S5P pack of 3.6 V, 4.2 Ah, 0.020 Ω cells: 36 V, 21 Ah, 756 Wh, 0.040 Ω', rel(p105.V, 36) && rel(p105.Ah, 21) && rel(p105.Wh, 756) && rel(p105.r, 0.040));
ok('pack() keeps its three fields when rCell is given, and p defaults to 1', ['V', 'Ah', 'Wh'].every(k => p105[k] === E.pack(3.6, 4.2, 10, 5)[k]) && E.pack(3.6, 4.2, 10).Ah === 4.2);
ok('packInternalResistance: series adds, parallel divides (10 × 0.020 ÷ 5 = 0.040; ÷ 4 = 0.050; ÷ 6 = 0.0333)', rel(E.packInternalResistance(0.020, 10, 5), 0.04) && rel(E.packInternalResistance(0.020, 10, 4), 0.05) && rel(E.packInternalResistance(0.020, 10, 6), 0.2 / 6));
const I_PEAK = 600 / 36;
ok('Terminal voltage at 16.7 A: 36 − 16.67 × 0.040 = 35.33 V; a 12 V source with 0.10 Ω at 10 A gives 11 V', within(E.terminalVoltage(36, I_PEAK, 0.040), 35.333, 1e-4) && rel(E.terminalVoltage(12, 10, 0.10), 11));
ok('Energy is conserved at the terminals: emf × I = V_terminal × I + I²r', rel(36 * I_PEAK, E.terminalVoltage(36, I_PEAK, 0.04) * I_PEAK + E.powerI2R(I_PEAK, 0.04)));

// ---- power and energy
const Ir = 2.5, Rr = 12, Vr = E.ohmVoltage(Ir, Rr);
ok('P = IV = I²R = V²/R on one resistor (2.5 A, 12 Ω: 75 W)', rel(E.powerIV(Ir, Vr), 75) && rel(E.powerI2R(Ir, Rr), 75) && rel(E.powerV2R(Vr, Rr), 75));
ok('Watt-hours: 36 V × 21 Ah = 756 Wh = 2.7216 MJ, and back', rel(E.wattHours(36, 21), 756) && rel(E.whToJoules(756), 2721600) && rel(E.joulesToWh(2721600), 756) && rel(E.whToJoules(1000), 3.6e6));
ok('runTimeHours: 756 Wh at 250 W is 3.024 h', rel(E.runTimeHours(756, 250), 3.024));
ok('Duty cycle and average power: 100 ms on of 1000 ms is 0.1; 150 mW then averages 15 mW', rel(E.dutyCycle(100, 1000), 0.1) && rel(E.averagePower(0.150, 0.1), 0.015));
ok('liftPower: 3600 masses an hour of 100 kg up 10 m is 9800 W (g = 9.8), and g can be given', rel(E.liftPower(3600, 100, 10), 9800) && rel(E.liftPower(3600, 100, 10, 10), 10000));
ok('Efficiency: 220 W out at 80% needs 275 W in; 275 W in at 80% gives 220 W', rel(E.inputPower(220, 0.80), 275) && rel(E.outputPower(275, 0.80), 220));
ok('heightEnergy: 100 kg dropping 300 m is 294 kJ (81.7 Wh)', rel(E.heightEnergy(100, 300), 294000) && within(E.joulesToWh(E.heightEnergy(100, 300)), 81.67, 1e-3) && rel(E.heightEnergy(1, 1, 10), 10));

// ---- magnetism and induction
ok('wireField(16.67 A, 1.0 cm) ≈ 3.33 × 10⁻⁴ T; twice as far, half the field; 10 A at 2.0 cm is 100 μT', within(E.wireField(16.67, 0.01), 3.33e-4, 0.002) && within(E.wireField(10, 0.04), E.wireField(10, 0.02) / 2, 1e-9) && within(E.wireField(10, 0.02), 1e-4, 1e-9));
ok('OpenStax Example 22.4: 20.0 A, 0.0500 m, 1.50 T at 90° is 1.50 N; at 30° half that', rel(E.wireForce(20.0, 0.0500, 1.50), 1.5) && rel(E.wireForce(20.0, 0.0500, 1.50, 30), 0.75) && E.wireForce(1, 1, 1, 0) === 0);
ok('coilTorque: 50 turns, 15 A, 20 cm², 0.80 T is 1.20 N·m; zero at 0°', rel(E.coilTorque(50, 15, 20e-4, 0.80), 1.2) && E.coilTorque(50, 15, 20e-4, 0.80, 0) === 0);
ok('dipoleField falls as 1/r³ (twice as far, an eighth), and dipoleRange inverts it', rel(E.dipoleField(2.23, 10, 20), 2.23 / 8) && rel(E.dipoleRange(2.23, 10, E.dipoleField(2.23, 10, 23.2)), 23.2));
ok('OpenStax Example 23.1: a 6.00 cm loop, B cos θ from 0.0500 to 0.250 T in 0.100 s, 22.6 mV; signed (Lenz: opposes the increase)', within(Math.abs(E.faradayEmf(1, (0.250 - 0.0500) * Math.PI * 0.06 ** 2, 0.100)), 0.0226, 0.002) && E.faradayEmf(100, 4e-5, 0.01) < 0 && rel(-E.faradayEmf(100, 4e-5, 0.01), 0.4));
ok('OpenStax Example 23.4: 200 turns, 5.00 cm radius, 1.25 T at 104.7 rad/s is about 206 V; 200 turns, 2.0e-3 m², 0.25 T, 40 rad/s is 4.00 V', within(E.generatorPeakEmf(200, Math.PI * 0.05 ** 2, 1.25, 104.7), 206, 0.003) && rel(E.generatorPeakEmf(200, 2e-3, 0.25, 40), 4));
ok('motorCurrent: 36 V supply, 32 V back emf, 0.50 Ω is 8.0 A; at a standstill (no back emf) 72 A', rel(E.motorCurrent(36, 32, 0.5), 8) && rel(E.motorCurrent(36, 0, 0.5), 72));
ok('pulseRate: 25 km/h on a 2.326 m wheel is 2.99 pulses a second', within(E.pulseRate(25 / 3.6, 2.326), 2.986, 1e-3));

// ---- waves and photons
ok('wavelength and frequencyOf invert each other (2.44 GHz: 12.3 cm); a custom c is used', within(E.wavelength(2.44e9), 0.1230, 1e-3) && rel(E.frequencyOf(E.wavelength(2.44e9)), 2.44e9) && rel(E.wavelength(10, 340), 34));
ok('nearFieldLimitFrequency(10 m) ≈ 4.77 MHz, and nearFieldDistance inverts it', within(E.nearFieldLimitFrequency(10), 4.775e6, 1e-3) && rel(E.nearFieldDistance(E.nearFieldLimitFrequency(10)), 10));
ok('partsPerMillion: 0.457 Hz off 457 kHz is 1 ppm', rel(E.partsPerMillion(0.457, 457000), 1));
ok('photonEnergyEv: 600 nm is 2.07 eV; 450 nm is 2.76 eV, inside visible light’s 1.63–3.26 eV', within(E.photonEnergyEv(E.frequencyOf(600e-9)), 2.07, 0.001) && within(E.photonEnergyEv(E.frequencyOf(450e-9)), 2.76, 0.001));

// ---- the module itself
const src = readFileSync(new URL('../learning-lab/lesson-kit/electric.js', import.meta.url), 'utf8');
ok('electric.js is pure: no DOM, no imports, no fetch, no storage', !/\b(document|window|localStorage|fetch|import\s)/.test(src));
ok('electric.js names no lab and no sport', !/end.of.line|beacon|tarnwell|t-36|mtb|mountain|e-?bike|ski\b|snow|avalanche|lift|cinder/i.test(src.replace(/liftPower|lifting/g, '')));
const API = ['K_COULOMB', 'C_LIGHT', 'SECONDS_PER_HOUR', 'MU_0', 'E_CHARGE', 'H_EV', 'RESISTIVITY', 'coulombForce', 'pointChargeField', 'fieldFromForce', 'voltageFromEnergy', 'energyFromVoltage', 'currentFromCharge', 'chargeFromCurrent', 'ahToCoulombs', 'coulombsToAh', 'ohmVoltage', 'ohmCurrent', 'ohmResistance', 'scaleResistance', 'wireResistance', 'series', 'parallel', 'seriesDrops', 'parallelCurrents', 'pack', 'packInternalResistance', 'terminalVoltage', 'powerIV', 'powerI2R', 'powerV2R', 'wattHours', 'whToJoules', 'joulesToWh', 'runTimeHours', 'dutyCycle', 'averagePower', 'liftPower', 'inputPower', 'outputPower', 'heightEnergy', 'wireField', 'wireForce', 'coilTorque', 'dipoleField', 'dipoleRange', 'faradayEmf', 'generatorPeakEmf', 'motorCurrent', 'pulseRate', 'wavelength', 'frequencyOf', 'nearFieldDistance', 'nearFieldLimitFrequency', 'partsPerMillion', 'photonEnergyEv'];
ok(`The API is complete (${API.length} names: Beacon Bench’s spec plus End of Line’s additions), and nothing else is exported`, API.every(n => n in E) && Object.keys(E).every(n => API.includes(n)), { missing: API.filter(n => !(n in E)), extra: Object.keys(E).filter(n => !API.includes(n)) });

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

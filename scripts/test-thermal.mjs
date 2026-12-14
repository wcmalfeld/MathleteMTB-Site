// Unit tests for the lesson kit's thermal module (learning-lab/lesson-kit/thermal.js).
// Run: node scripts/test-thermal.mjs
import * as T from '../learning-lab/lesson-kit/thermal.js';

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { if (cond) pass++; else { fail++; console.log('FAIL', name, detail === undefined ? '' : JSON.stringify(detail)); } };
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

ok('Constants: −273.15, σ 5.67e-8, R 8.31', T.ABS_ZERO_C === -273.15 && T.SIGMA === 5.67e-8 && T.R_GAS === 8.31);
ok('OpenStax tables: c aluminum 900, steel 452, copper 387, water 4186, air 721; k 220, 80, 14', T.SPECIFIC_HEAT.aluminum === 900 && T.SPECIFIC_HEAT.steel === 452 && T.SPECIFIC_HEAT.copper === 387 && T.SPECIFIC_HEAT.water === 4186 && T.SPECIFIC_HEAT.air === 721
  && T.CONDUCTIVITY.aluminum === 220 && T.CONDUCTIVITY.steel === 80 && T.CONDUCTIVITY.stainless === 14);
ok('Tables are frozen', Object.isFrozen(T.SPECIFIC_HEAT) && Object.isFrozen(T.CONDUCTIVITY));
ok('Scales: 550 K = 276.85 °C; 230 °C = 503.15 K = 446 °F; 68 °F = 20 °C; a change of 150 °C = 270 °F', near(T.kToC(550), 276.85) && near(T.cToK(230), 503.15) && near(T.cToF(230), 446) && near(T.fToC(68), 20) && near(T.changeCToF(150), 270));
ok('Scales round-trip', [-40, 0, 37, 276.85].every(c => near(T.kToC(T.cToK(c)), c) && near(T.fToC(T.cToF(c)), c)) && near(T.cToF(-40), -40));
ok('Q = mcΔT: 0.50 kg water by 10 °C = 20 930 J; 6750 J into 0.100 kg steel rises 149.3 °C', near(T.heat(0.5, 4186, 10), 20930) && near(T.riseFrom(6750, 0.1, 452), 149.336, 1e-4));
ok('c from Q, m, ΔT: 1350 J, 0.050 kg, 30 °C → 900', near(T.specificHeatFrom(1350, 0.05, 30), 900));
ok('Heat capacity: 0.100 kg steel = 45.2 J/°C', near(T.heatCapacity(0.1, 452), 45.2));
ok('Equilibrium: equal parts average; the bigger part wins; energy balances', near(T.equilibriumTemp(50, 100, 50, 20), 60) && near(T.equilibriumTemp(30, 100, 10, 20), 80)
  && (() => { const Te = T.equilibriumTemp(45.2, 150, 41.4, 20); return near(45.2 * (150 - Te), 41.4 * (Te - 20)); })());
ok('Conduction: 220 × 6.0e-5 × 100 ÷ 0.015 = 88 W', near(T.conductionRate(220, 6e-5, 100, 0.015), 88));
ok('Radiation: σ × 0.5 × 0.0201 × 550⁴ ≈ 52.1 W; doubling T multiplies by 16', near(T.radiationPower(0.5, 0.0201, 550), 52.15, 1e-3) && near(T.radiationPower(1, 1, 600) / T.radiationPower(1, 1, 300), 16));
ok('Convection and steady temperature: 4.0 × (200 − 10.5) = 758 W; 10.5 + 1030 ÷ 4 = 268 °C; at the steady T, convection = P', near(T.convectionPower(4, 200, 10.5), 758) && near(T.steadyTemp(1030, 4, 10.5), 268)
  && near(T.convectionPower(4, T.steadyTemp(1030, 4, 10.5), 10.5), 1030));
ok('Cooling rate: 958 W from 45.2 J/°C ≈ 21.2 °C/s', near(T.coolingRate(958, 45.2), 21.195, 1e-4));
ok('Fixed volume: OpenStax 7.00e5 Pa at 18 °C → 7.41e5 at 35 °C', Math.abs(T.pressureAtFixedVolume(7.00e5, 18, 35) - 7.41e5) < 0.005e5);
ok('Moles: 200 kPa, 5.0 L, 27 °C ≈ 0.401 mol', near(T.moles(200, 0.005, 27), 0.40094, 1e-4));
ok('First law: Q − W; work done on the gas is negative W', T.firstLaw(500, 200) === 300 && T.firstLaw(-10, -40) === 30);
ok('Efficiency: 300 of 1000 = 0.3; heat 700; 250 W at 20% needs 1250 W', near(T.efficiency(300, 1000), 0.3) && near(T.heatFromEfficiency(1000, 0.3), 700) && near(T.inputFromEfficiency(250, 0.2), 1250));
ok('Entropy: 600 J at 300 K = 2.00 J/K; heat leaving is negative; hot → cold raises the total', near(T.entropyChange(600, 300), 2) && T.entropyChange(-1000, 523.15) < 0
  && T.entropyChange(1000, 283.65) + T.entropyChange(-1000, 523.15) > 0);
ok('Pure: no DOM, no eval, names no lab', (src => !/document\.|window\.|\beval\(|new Function/.test(src) && !/hot.rotor|ardoise|glacier/i.test(src))(await (await import('node:fs/promises')).readFile(new URL('../learning-lab/lesson-kit/thermal.js', import.meta.url), 'utf8')));

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

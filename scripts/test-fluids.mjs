#!/usr/bin/env node
// Tests for the lesson kit's fluids module (learning-lab/lesson-kit/fluids.js),
// on neutral numbers (no lab's data): each formula against its textbook form,
// the identities that tie them together (Pascal: equal pressure, force × travel
// conserved; continuity: equal flow; buoyancy from weighing; NASA's model at
// sea level), g as a parameter, and that the module stays pure and names no
// lab. Offline.
//   node scripts/test-fluids.mjs   (add -v to list every check)

const F = await import(new URL('../learning-lab/lesson-kit/fluids.js', import.meta.url));
const { G } = await import(new URL('../learning-lab/lesson-kit/kinematics.js', import.meta.url));
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---- units and pressure
ok('Unit constants: bar 100 kPa, psi 6.894757 kPa, atm 101.325 kPa', F.BAR_KPA === 100 && F.PSI_KPA === 6.894757 && F.ATM_KPA === 101.325);
ok('circleArea: a 2 mm diameter is π mm²; a 10 mm diameter is 25π', near(F.circleArea(2), Math.PI) && near(F.circleArea(10), 25 * Math.PI));
ok('pressure: 50 N on 0.5 m² is 100 Pa', near(F.pressure(50, 0.5), 100));
ok('density: 30 g in 12 cm³ is 2.5 g/cm³', near(F.density(30, 12), 2.5));
ok('contactPatch: 500 N at 250 kPa is 0.002 m² = 20 cm²; halving the pressure doubles it', near(F.contactPatch(500, 250), 20) && near(F.contactPatch(500, 125), 40));
ok('Gauge and absolute: 150 gauge + 100 air = 250; back again', near(F.toAbsolute(150, 100), 250) && near(F.toGauge(250, 100), 150));
ok('gaugeAfterMove: the absolute is fixed, so the gauge rises by the drop in the air outside', near(F.gaugeAfterMove(150, 100, 80), 170) && near(F.gaugeAfterMove(150, 80, 100), 130));

// ---- the air (NASA)
ok('nasaTemperature: 15.04 °C at 0 m; 15.04 − 6.49 at 1000 m', near(F.nasaTemperature(0), 15.04) && near(F.nasaTemperature(1000), 8.55));
ok('nasaPressure: about 101.3 kPa at sea level, and it falls with height', Math.abs(F.nasaPressure(0) - 101.29 * Math.pow(288.14 / 288.08, 5.256)) < 1e-9 && F.nasaPressure(2000) < F.nasaPressure(1000) && F.nasaPressure(1000) < F.nasaPressure(0));
ok('nasaPressure at 5500 m is about half of sea level (the textbook rule of thumb)', Math.abs(F.nasaPressure(5500) / F.nasaPressure(0) - 0.5) < 0.02);

// ---- statics and buoyancy
ok('pressureAtDepth: 10 m of water adds 98 kPa at g = 9.8; g is a parameter', near(F.pressureAtDepth(100, 1000, 10), 100 + 98) && near(F.pressureAtDepth(0, 1000, 10, 10), 100) && G === 9.8);
ok('buoyantForce: 1000 cm³ of water pushes up 9.8 N; in a fluid twice as dense, 19.6 N', near(F.buoyantForce(1000, 1), 9.8) && near(F.buoyantForce(1000, 2), 19.6));
ok('Weighing: 30 g in air, 20 g in water → 10 cm³ → 3 g/cm³; in a 2 g/cm³ fluid → 5 cm³ → 6', near(F.volumeFromWeighing(30, 20), 10) && near(F.densityFromWeighing(30, 20), 3) && near(F.volumeFromWeighing(30, 20, 2), 5) && near(F.densityFromWeighing(30, 20, 2), 6));

// ---- hydraulics
ok('hydraulicForce: twice the diameter is four times the force; same size, same force', near(F.hydraulicForce(10, 5, 10), 40) && near(F.hydraulicForce(10, 5, 5), 10));
ok('Pascal: the pressure on both pistons is the same', near(10 / F.circleArea(5), F.hydraulicForce(10, 5, 10) / F.circleArea(10)));
ok('pistonTravel: 4 × the area moves 1/4 as far; shared by 2 pistons, 1/8', near(F.pistonTravel(8, 5, 10), 2) && near(F.pistonTravel(8, 5, 10, 2), 1));
ok('Force × travel is the same in and out (no losses)', near(10 * 8, F.hydraulicForce(10, 5, 10) * 2 * F.pistonTravel(8, 5, 10, 2)));
const B = F.brakeChain({ finger: 50, lever: 2, dMaster: 10, dCaliper: 20, perSide: 2, mu: 0.5, pads: 2, rPad: 0.1, rTire: 0.5, mass: 50 });
ok('brakeChain: 100 N push → ×4 per piston → 800 N clamp → 800 N friction → 80 N·m → 160 N → 3.2 m/s²',
  near(B.push, 100) && near(B.pistonForce, 400) && near(B.clamp, 800) && near(B.friction, 800) && near(B.torque, 80) && near(B.tireForce, 160) && near(B.decel, 3.2) && near(B.pressureMPa, 100 / F.circleArea(10)), B);
ok('brakeChain with no mass gives no deceleration', F.brakeChain({ finger: 1, lever: 1, dMaster: 1, dCaliper: 1, mu: 1, rPad: 1, rTire: 1 }).decel === undefined);
ok('KGF_CM2_KPA is 98.0665 (NIST SP 811)', F.KGF_CM2_KPA === 98.0665);
ok('voidFraction: 70 in 917 kg/m³ leaves 92.4% not solid; a solid has none', near(F.voidFraction(70, 917), 1 - 70 / 917) && F.voidFraction(917, 917) === 0);
ok('submergedFraction: ice 917 in water 1000 floats 91.7% under', near(F.submergedFraction(917, 1000), 0.917));
ok('holdPressure: 14 700 N on two 80 mm pistons is 1.462 MPa, and one piston needs twice that', near(F.holdPressure(14700, 80, 2), 14700 / (2 * F.circleArea(80))) && near(F.holdPressure(14700, 80, 1), 2 * F.holdPressure(14700, 80, 2)));
const HC = F.hydraulicChain({ input: 300, dIn: 25, dOut: 75, n: 2, stroke: 90 });
ok('hydraulicChain agrees with hydraulicForce and pistonTravel, and force × travel is the same in and out', near(HC.forceEach, F.hydraulicForce(300, 25, 75)) && near(HC.forceTotal, 2 * HC.forceEach) && near(HC.advantage, 18) && near(HC.travelEach, F.pistonTravel(90, 25, 75, 2)) && near(HC.volume, F.circleArea(25) * 90) && near(300 * 90, HC.forceTotal * HC.travelEach) && near(HC.pressureMPa, 300 / F.circleArea(25)), HC);
ok('holdPressure inverts hydraulicChain: the pressure that holds the chain’s total force is the chain’s pressure', near(F.holdPressure(HC.forceTotal, 75, 2), HC.pressureMPa));
ok('hydraulicChain defaults: one output piston, no stroke', (c => c.forceTotal === c.forceEach && c.volume === 0 && c.travelEach === 0)(F.hydraulicChain({ input: 100, dIn: 10, dOut: 20 })));

// ---- flow
ok('continuitySpeed: 10 → 2 cm² at 1 m/s is 5 m/s; the flow rates match', near(F.continuitySpeed(10, 1, 2), 5) && near(F.flowRate(10, 1), F.flowRate(2, F.continuitySpeed(10, 1, 2))));
ok('flowRate: 0.01 m² at 2 m/s is 0.02 m³/s', near(F.flowRate(0.01, 2), 0.02));

// ---- purity
const src = readFileSync(new URL('../learning-lab/lesson-kit/fluids.js', import.meta.url), 'utf8');
ok('fluids.js is pure: no DOM, no window or document, no eval', !/\b(document|window|innerHTML)\b|eval\(|new Function/.test(src.replace(/^\/\/.*$/gm, '')));
ok('fluids.js imports only the kit (kinematics.js)', [...src.matchAll(/from '([^']+)'/g)].every(m => m[1] === './kinematics.js'));

console.log(`\nfluids.js: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

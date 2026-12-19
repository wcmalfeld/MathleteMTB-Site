#!/usr/bin/env node
// Tests for the lesson kit's quantity module (learning-lab/lesson-kit/quantity.js),
// on neutral numbers (no lab's data): every unit form a student may type, the
// conversion to SI, the kinds, the answer window, and checkQuantity's codes
// (no-unit, unreadable and empty aren't counted; wrong-unit is). Also that
// ask.js grades the quantity type through it. Offline.
//   node scripts/test-quantity.mjs   (add -v to list every check)

const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const Q = await kit('quantity.js');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;

// ---- unit forms (spec B2) and their kinds ----
const forms = [
  ['m', 'length', 1], ['cm', 'length', 0.01], ['km', 'length', 1000],
  ['s', 'time', 1], ['ms', 'time', 0.001],
  ['m/s', 'velocity', 1], ['m s^-1', 'velocity', 1], ['m·s⁻¹', 'velocity', 1], ['m s⁻¹', 'velocity', 1], ['km/h', 'velocity', 1 / 3.6],
  ['m/s²', 'acceleration', 1], ['m/s^2', 'acceleration', 1], ['m s^-2', 'acceleration', 1], ['m·s⁻²', 'acceleration', 1], ['m/s2', 'acceleration', 1],
  ['°', 'angle', 1], ['deg', 'angle', 1], ['degrees', 'angle', 1]
];
for (const [u, kind, f] of forms) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('Unit case and spacing don’t matter: "M/S", " m / s ", "KM/H"', ['M/S', ' m / s ', 'KM/H'].every(u => Q.unitOf(u) && Q.unitOf(u).kind === 'velocity'));
ok('Unknown units are null: "ft", "lb", "m/s^3", ""', ['ft', 'lb', 'm/s^3', ''].every(u => Q.unitOf(u) === null));
// ---- mass, momentum, force and energy (added for momentum and collisions) ----
for (const [u, kind, f] of [['kg', 'mass', 1], ['g', 'mass', 0.001], ['kg·m/s', 'momentum', 1], ['kg m/s', 'momentum', 1], ['kg*m/s', 'momentum', 1], ['kgm/s', 'momentum', 1], ['N·s', 'momentum', 1], ['N s', 'momentum', 1], ['Ns', 'momentum', 1], ['N', 'force', 1], ['kN', 'force', 1000], ['J', 'energy', 1], ['kJ', 'energy', 1000]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('"1.2 kN" is 1200 N; "750 N·s" is 750 kg·m/s; "216 J" is 0.216 kJ', near(Q.parseQuantity('1.2 kN').si, 1200) && Q.checkQuantity({ answer: 750, unit: 'kg·m/s' }, '750 N·s').correct && Q.checkQuantity({ answer: 0.216, unit: 'kJ' }, '216 J').correct);
ok('A force answered in joules is wrong-unit (837 J for 837 N)', Q.checkQuantity({ answer: 837, unit: 'N' }, '837 J').code === 'wrong-unit');
ok('The new units don’t take over old ones: "m", "s", "ms", "m/s", "km/h", "deg" keep their kinds', [['m', 'length'], ['s', 'time'], ['ms', 'time'], ['m/s', 'velocity'], ['km/h', 'velocity'], ['deg', 'angle']].every(([u, k]) => Q.unitOf(u).kind === k));
ok('quantityText shows the new units in their usual spelling', Q.quantityText(750, 'kg·m/s') === '750 kg·m/s' && Q.quantityText(208.927, 'N·s') === '209 N·s' && Q.quantityText(837, 'N') === '837 N' && Q.quantityText(216, 'J') === '216 J');
// ---- power, power per mass and stiffness (added for work, energy and power) ----
for (const [u, kind, f] of [['W', 'power', 1], ['kW', 'power', 1000], ['watt', 'power', 1], ['watts', 'power', 1], ['W/kg', 'power per mass', 1], ['W kg⁻¹', 'power per mass', 1],
  ['N/m', 'stiffness', 1], ['N/mm', 'stiffness', 1000], ['kN/m', 'stiffness', 1000], ['N m^-1', 'stiffness', 1]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('"0.157 kW" is 157 W; "70 N/mm" is 70 000 N/m', Q.checkQuantity({ answer: 157, unit: 'W' }, '0.157 kW').correct && Q.checkQuantity({ answer: 70000, unit: 'N/m' }, '70 N/mm').correct);
ok('A power answered in joules is wrong-unit (157 J for 157 W)', (r => r.code === 'wrong-unit' && /power/.test(r.message))(Q.checkQuantity({ answer: 157, unit: 'W' }, '157 J')));
ok('W/kg isn’t a power, and N/m isn’t a force', Q.checkQuantity({ answer: 2.38, unit: 'W/kg' }, '2.38 W').code === 'wrong-unit' && Q.checkQuantity({ answer: 70, unit: 'N' }, '70 N/m').code === 'wrong-unit');
ok('Lower-casing makes no collision: "mm" stays a length, "m" a length, "N" a force, "kN" a force, "ms" a time', [['mm', 'length'], ['m', 'length'], ['N', 'force'], ['kN', 'force'], ['ms', 'time']].every(([u, k]) => Q.unitOf(u).kind === k));
ok('Thousands typed with spaces: "70 000 N/m", "39 200 J", thin and no-break spaces, "1 434 240 J"', near(Q.parseQuantity('70 000 N/m').si, 70000) && near(Q.parseQuantity('39 200 J').value, 39200) && near(Q.parseQuantity('39 200 J').value, 39200) && near(Q.parseQuantity('39 200 J').value, 39200) && near(Q.parseQuantity('1 434 240 J').value, 1434240));
ok('Spaced groups only join in threes: "5 m" is 5 m, "12 34 m" is unreadable, "−39 200 J" is −39200', Q.parseQuantity('5 m').value === 5 && Q.parseQuantity('12 34 m').ok === false && Q.parseQuantity('−39 200 J').value === -39200);
ok('quantityText: from 1000 up, three figures with no exponent (1630 J, −1430 kJ)', Q.quantityText(1631.354, 'J') === '1630 J' && Q.quantityText(-1434.567, 'kJ') === '−1430 kJ' && Q.quantityText(39200, 'J') === '39200 J');
ok('quantityText: 156.8 W (exact), 2.38 W/kg, 70000 N/m, 1.5 kW', [Q.quantityText(156.8, 'W'), Q.quantityText(2.37576, 'W/kg'), Q.quantityText(70000, 'N/m'), Q.quantityText(1.5, 'kW')].join('|') === '156.8 W|2.38 W/kg|70000 N/m|1.5 kW');
// ---- a joule is a newton-metre, a watt a joule per second; minutes and megajoules convert ----
for (const [u, kind, f] of [['N·m', 'energy', 1], ['N m', 'energy', 1], ['Nm', 'energy', 1], ['N*m', 'energy', 1], ['N.m', 'energy', 1], ['MJ', 'energy', 1e6], ['J/s', 'power', 1], ['min', 'time', 60], ['minutes', 'time', 60]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('"1630 N·m", "1630 N m", "1630 Nm" are 1630 J; "157 J/s" is 157 W', ['1630 N·m', '1630 N m', '1630 Nm'].every(x => Q.checkQuantity({ answer: 1630, unit: 'J' }, x).correct) && Q.checkQuantity({ answer: 157, unit: 'W' }, '157 J/s').correct);
ok('"3.27 min" is 196 s; "1.43 MJ" is 1 430 000 J', Q.checkQuantity({ answer: 196, unit: 's' }, '3.27 min').correct && Q.checkQuantity({ answer: 1430000, unit: 'J' }, '1.43 MJ').correct);
ok('N·m stays apart from N, N/m and N·s: each is wrong-unit for the others', Q.checkQuantity({ answer: 70, unit: 'N' }, '70 N·m').code === 'wrong-unit' && Q.checkQuantity({ answer: 70, unit: 'N/m' }, '70 N m').code === 'wrong-unit' && Q.checkQuantity({ answer: 70, unit: 'N·s' }, '70 Nm').code === 'wrong-unit' && Q.checkQuantity({ answer: 70, unit: 'J' }, '70 N m^-1').code === 'wrong-unit');
ok('J/s isn’t an energy and J isn’t a power', Q.checkQuantity({ answer: 157, unit: 'J' }, '157 J/s').code === 'wrong-unit' && Q.checkQuantity({ answer: 157, unit: 'W' }, '157 J').code === 'wrong-unit');

// ---- parsing ----
const P = Q.parseQuantity;
ok('"7.5 m/s" → 7.5, velocity', (p => p.ok && p.value === 7.5 && p.kind === 'velocity' && p.si === 7.5)(P('7.5 m/s')));
ok('"−3.75 m/s^2" (a real minus) → −3.75, acceleration', (p => p.ok && p.value === -3.75 && p.kind === 'acceleration')(P('−3.75 m/s^2')));
ok('"-3.75 m/s²" (a hyphen) → −3.75', (p => p.ok && p.value === -3.75)(P('-3.75 m/s²')));
ok('"27 km/h" → 7.5 m/s in SI (spec B7.3)', (p => p.ok && near(p.si, 7.5))(P('27 km/h')));
ok('"750 cm" → 7.5 m in SI (spec B7.3)', (p => p.ok && near(p.si, 7.5))(P('750 cm')));
ok('"18.4°" → 18.4, angle', (p => p.ok && p.value === 18.4 && p.kind === 'angle')(P('18.4°')));
ok('"6.10m" (no space) → 6.1 m', (p => p.ok && p.value === 6.1 && p.unit === 'm')(P('6.10m')));
ok('"0.4 s" and ".4 s" → 0.4 s', [P('0.4 s'), P('.4 s')].every(p => p.ok && p.value === 0.4 && p.kind === 'time'));
ok('"400 ms" → 0.4 s in SI', near(P('400 ms').si, 0.4));
ok('"1,225 m" → 1225 (thousands comma)', P('1,225 m').value === 1225);
ok('"2.5e1 m" → 25', P('2.5e1 m').value === 25);
ok('A bare number has no unit: "7.5" → { ok, unit: null }', (p => p.ok && p.unit === null && p.value === 7.5)(P('7.5')));
ok('Text is unreadable: "fast", "m/s", "7.5 furlongs"', ['fast', 'm/s', '7.5 furlongs'].every(t => P(t).ok === false && !P(t).empty));
ok('Empty input is empty: "", "  "', P('').empty && P('  ').empty);

// ---- the window ----
ok('windowOf: ±1% of the answer, at least ±0.01', near(Q.windowOf(7.5), 0.075) && near(Q.windowOf(0.4), 0.01) && near(Q.windowOf(-3.75), 0.0375) && near(Q.windowOf(0), 0.01));

// ---- checkQuantity ----
const C = Q.checkQuantity;
const speed = { answer: 7.5, unit: 'm/s', traps: [{ value: 15, code: 'double', message: 'Doubled.' }] };
ok('Accepts the answer typed with its unit: "7.5 m/s"', C(speed, '7.5 m/s').correct);
ok('Accepts the same speed in another unit: "27 km/h"', C(speed, '27 km/h').correct);
ok('Accepts inside the ±1% window (7.56 m/s) and rejects outside it (7.6 m/s)', C(speed, '7.56 m/s').correct && !C(speed, '7.6 m/s').correct);
ok('A bare number gives no-unit (not counted) with the unit suggested', (r => !r.correct && r.code === 'no-unit' && /m\/s/.test(r.message))(C(speed, '7.5')));
ok('A length for a speed gives wrong-unit (spec B7.3: 7.5 m)', (r => !r.correct && r.code === 'wrong-unit' && /length/.test(r.message) && /velocity/.test(r.message))(C(speed, '7.5 m')));
ok('Text gives unreadable; nothing gives empty', C(speed, 'fast').code === 'unreadable' && C(speed, '').code === 'empty');
ok('A trap gives its own code and message', (r => r.code === 'double' && r.message === 'Doubled.')(C(speed, '15 m/s')));
ok('The wrong sign gives sign', C(speed, '−7.5 m/s').code === 'sign');
ok('A near miss says to check the rounding', (r => r.code === 'wrong' && /rounding/.test(r.message))(C(speed, '7.7 m/s')));
ok('A far miss is plain wrong', (r => r.code === 'wrong' && r.message === null)(C(speed, '12 m/s')));
const acc = { answer: -3.75, unit: 'm/s^2' };
ok('Signs (spec B7.4): −3.75 m/s² is right for −3.75 and +3.75 isn’t', C(acc, '−3.75 m/s²').correct && C(acc, '3.75 m/s^2').code === 'sign');
ok('A trap inside the answer’s window is never reported as the trap', C({ answer: 10, unit: 'm', traps: [{ value: 10.05, code: 'near' }] }, '10.05 m').correct);
ok('An explicit tolerance overrides the window', C({ answer: 1, unit: 's', tolerance: 0.2 }, '1.15 s').correct && !C({ answer: 1, unit: 's', tolerance: 0.1 }, '1.15 s').correct);
ok('An angle accepts °, deg and degrees', ['36.9°', '36.9 deg', '36.9 degrees'].every(t => C({ answer: 36.87, unit: 'deg' }, t).correct));
let threw = false; try { C({ answer: 1, unit: 'furlong' }, '1 m'); } catch (e) { threw = true; }
ok('An unknown key unit is a programming error (throws)', threw);

// ---- frequency and angular velocity (added for circular motion) ----
for (const [u, kind, f] of [['Hz', 'frequency', 1], ['hz', 'frequency', 1], ['rev/s', 'frequency', 1], ['rps', 'frequency', 1], ['1/s', 'frequency', 1], ['s^-1', 'frequency', 1], ['s⁻¹', 'frequency', 1], ['rpm', 'frequency', 1 / 60], ['rev/min', 'frequency', 1 / 60], ['rad/s', 'angular velocity', 1], ['rad s^-1', 'angular velocity', 1], ['rad·s⁻¹', 'angular velocity', 1]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('"1.5 Hz", "1.5 rev/s" and "90 rpm" are the same frequency', ['1.5 Hz', '1.5 rev/s', '90 rpm'].every(t => C({ answer: 1.5, unit: 'Hz' }, t).correct));
ok('A frequency typed in rad/s is wrong-unit; an angular velocity in Hz or rpm is wrong-unit', C({ answer: 1.5, unit: 'Hz' }, '1.5 rad/s').code === 'wrong-unit' && C({ answer: 9.42, unit: 'rad/s' }, '9.42 Hz').code === 'wrong-unit' && C({ answer: 9.42, unit: 'rad/s' }, '90 rpm').code === 'wrong-unit');
ok('"s" alone is still a time, not a frequency', Q.unitOf('s').kind === 'time');
ok('quantityText shows Hz and rad/s', Q.quantityText(1.5, 'hz') === '1.5 Hz' && Q.quantityText(9.4248, 'rad/s') === '9.42 rad/s');

// ---- text ----
const T = Q.quantityText;
ok('quantityText: 7.5 m/s, 11.25 m, 0.4 s, −3.75 m/s², 36.9°, 0.639 s, 6.10 m', [T(7.5, 'm/s'), T(11.25, 'm'), T(0.4, 's'), T(-3.75, 'm/s^2'), T(36.8699, 'deg'), T(0.63888, 's'), T(6.0999, 'm')].join('|') === '7.5 m/s|11.25 m|0.4 s|−3.75 m/s²|36.9°|0.639 s|6.10 m',
  [T(7.5, 'm/s'), T(11.25, 'm'), T(0.4, 's'), T(-3.75, 'm/s^2'), T(36.8699, 'deg'), T(0.63888, 's'), T(6.0999, 'm')]);
ok('Every kind has a word and an example for the answer box', Q.KINDS.every(k => Q.KIND_WORDS[k] && Q.KIND_EXAMPLES[k]));

// ---- ask.js uses it ----
const ask = readFileSync(new URL('../learning-lab/lesson-kit/ask.js', import.meta.url), 'utf8');
ok('ask.js grades the quantity type with checkQuantity and doesn’t count no-unit', ask.includes("q.type === 'quantity'") && ask.includes('checkQuantity') && /no-unit/.test(ask));
const src = readFileSync(new URL('../learning-lab/lesson-kit/quantity.js', import.meta.url), 'utf8');
ok('quantity.js is pure (no DOM, no eval)', !/document\.|window\.|\beval\(|new Function/.test(src));

// ---- rotation (added for torque and rotation): torque, angular acceleration, moment of inertia, angular momentum, mph ----
for (const [u, kind, f] of [['mph', 'velocity', 0.44704], ['mi/h', 'velocity', 0.44704], ['rad/s²', 'angular acceleration', 1], ['rad/s^2', 'angular acceleration', 1], ['rad s^-2', 'angular acceleration', 1],
  ['kg·m²', 'moment of inertia', 1], ['kg m^2', 'moment of inertia', 1], ['kg*m^2', 'moment of inertia', 1], ['kg·m²/s', 'angular momentum', 1], ['kg m^2/s', 'angular momentum', 1], ['kg*m^2/s', 'angular momentum', 1]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('N·m is still filed as an energy by unitOf (torque is a key’s kind, not a unit’s)', ['N·m', 'N m', 'Nm'].every(u => Q.unitOf(u).kind === 'energy'));
const TQ = { answer: 68, unit: 'N·m', kind: 'torque' };
ok('A torque key accepts "68 N·m", "68 N m", "68 Nm"', ['68 N·m', '68 N m', '68 Nm', '68 N*m'].every(x => Q.checkQuantity(TQ, x).correct));
ok('A torque key: "68 J" is wrong-unit with "Torque is in N·m, not joules."', Q.checkQuantity(TQ, '68 J').code === 'wrong-unit' && /Torque is in N·m, not joules/.test(Q.checkQuantity(TQ, '68 J').message));
ok('A torque key: a force or a power is wrong-unit; a bare number is no-unit', Q.checkQuantity(TQ, '68 N').code === 'wrong-unit' && Q.checkQuantity(TQ, '68 W').code === 'wrong-unit' && Q.checkQuantity(TQ, '68').code === 'no-unit');
ok('An energy key still accepts N·m (and J), as before', ['216 N·m', '216 N m', '216 Nm', '216 J'].every(x => Q.checkQuantity({ answer: 216, unit: 'J' }, x).correct));
ok('kind: "torque" on a non-N·m key changes nothing', Q.checkQuantity({ answer: 5, unit: 'N', kind: 'torque' }, '5 N').correct);
ok('"10.6 mph" and "17.0 km/h" are 4.73 m/s; "4.73 m/s" is 10.6 mph', Q.checkQuantity({ answer: 4.73, unit: 'm/s' }, '10.6 mph').correct && Q.checkQuantity({ answer: 4.73, unit: 'm/s' }, '17.0 km/h').correct && Q.checkQuantity({ answer: 10.58, unit: 'mph' }, '4.73 m/s').correct);
ok('Angular acceleration, moment of inertia and angular momentum stay apart', Q.checkQuantity({ answer: 3.13, unit: 'rad/s²' }, '3.13 rad/s').code === 'wrong-unit' && Q.checkQuantity({ answer: 0.12, unit: 'kg·m²' }, '0.12 kg·m²/s').code === 'wrong-unit' && Q.checkQuantity({ answer: 2, unit: 'kg·m²/s' }, '2 kg·m/s').code === 'wrong-unit');
ok('rpm is a frequency, not an angular velocity (unchanged)', Q.checkQuantity({ answer: 2.986, unit: 'Hz' }, '179 rpm').correct && Q.checkQuantity({ answer: 2.986, unit: 'Hz' }, '18.8 rad/s').code === 'wrong-unit');
ok('quantityText: "0.12 kg·m²", "3.13 rad/s²", "2 kg·m²/s", "68 N·m", "10.6 mph"', Q.quantityText(0.12, 'kg·m²') === '0.12 kg·m²' && Q.quantityText(3.1268, 'rad/s²') === '3.13 rad/s²' && Q.quantityText(2, 'kg·m²/s') === '2 kg·m²/s' && Q.quantityText(68, 'N·m') === '68 N·m' && Q.quantityText(10.583, 'mph') === '10.6 mph');
ok('ask.js passes a quantity item’s kind to the checker (a torque item)', /kind: q\.kind/.test(readFileSync(new URL('../learning-lab/lesson-kit/ask.js', import.meta.url), 'utf8')));

// ---- fluids: pressure, area, volume and density (Physics Unit 8)
const PK = { answer: 301.3, unit: 'kPa' };
ok('A pressure key in kPa accepts kPa, bar, psi, MPa, Pa, N/m², N/mm² and atm', ['301 kPa', '3.01 bar', '43.7 psi', '0.301 MPa', '301300 Pa', '301 300 N/m²', '0.3013 N/mm²', '2.974 atm'].every(x => Q.checkQuantity(PK, x).correct), ['301 kPa', '3.01 bar', '43.7 psi', '0.301 MPa', '301300 Pa', '0.3013 N/mm²', '2.974 atm'].map(x => [x, Q.checkQuantity(PK, x).code]));
ok('A pressure key: a force is wrong-unit; a bare number is no-unit', Q.checkQuantity(PK, '301 N').code === 'wrong-unit' && Q.checkQuantity(PK, '301').code === 'no-unit');
ok('0.0726 kgf/cm² is 7.12 kPa ("kgf/cm²", "kgf/cm2" and "kgf/cm^2" are one unit; 1 kgf/cm² = 98.0665 kPa, NIST SP 811)', ['0.0726 kgf/cm²', '0.0726 kgf/cm2', '0.0726 kgf/cm^2', '0.0726 ksc'].every(x => Q.checkQuantity({ answer: 7.12, unit: 'kPa' }, x).correct) && Q.unitOf('kgf/cm²').factor === 98066.5 && Q.unitOf('kgf/cm²').kind === 'pressure');
ok('1 ksc is 98.07 kPa; the new spellings collide with no other unit (kg, cm², N/mm² keep their kinds)', Q.checkQuantity({ answer: 98.07, unit: 'kPa' }, '1 ksc').correct && Q.unitOf('ksc').factor === 98066.5 && Q.unitOf('kg').kind === 'mass' && Q.unitOf('cm²').kind === 'area' && Q.unitOf('N/mm²').factor === 1e6);
ok('quantityText shows kgf/cm²', Q.quantityText(0.0726, 'kgf/cm²') === '0.0726 kgf/cm²');
ok('1 psi = 6.894 757 kPa and 1 bar = 100 kPa exactly (NIST SP 811)', Q.unitOf('psi').factor === 6894.757 && Q.unitOf('bar').factor === 1e5 && Q.unitOf('atm').factor === 101325);
ok('Areas: 32.7 cm² = 0.003 27 m² = 3270 mm²; "cm2" and "sq cm" read as cm²', ['32.7 cm²', '0.00327 m²', '3270 mm²', '32.7 cm2', '32.7 cm^2', '32.7 sq cm'].every(x => Q.checkQuantity({ answer: 32.67, unit: 'cm²' }, x).correct));
ok('Volumes: 20 cm³ = 20 mL = 20 cc = 0.02 L = 20 000 mm³', ['20 cm³', '20 mL', '20 ml', '20 cc', '0.02 L', '20 000 mm³', '20 cm3'].every(x => Q.checkQuantity({ answer: 20, unit: 'cm³' }, x).correct));
ok('Densities: 0.85 g/cm³ = 0.85 g/mL = 850 kg/m³ = 0.85 kg/L; "kg/m3" reads as kg/m³', ['0.85 g/cm³', '0.85 g/mL', '850 kg/m³', '0.85 kg/L', '850 kg/m3', '0.85 g/cc'].every(x => Q.checkQuantity({ answer: 0.85, unit: 'g/cm³' }, x).correct));
ok('The fluid kinds stay apart from each other and from length, mass and stiffness', Q.checkQuantity({ answer: 509, unit: 'mm³' }, '509 mm²').code === 'wrong-unit' && Q.checkQuantity({ answer: 509, unit: 'mm²' }, '509 mm').code === 'wrong-unit'
  && Q.checkQuantity({ answer: 4.54, unit: 'g/cm³' }, '4.54 g').code === 'wrong-unit' && Q.checkQuantity({ answer: 6.29, unit: 'MPa' }, '6.29 N/mm').code === 'wrong-unit' && Q.unitOf('mm').kind === 'length' && Q.unitOf('N/mm').kind === 'stiffness');
ok('A plain digit after a unit reads as a power, and the old spellings still work (m/s2, kg m2, rad/s2)', Q.unitOf('m/s2').kind === 'acceleration' && Q.unitOf('kg m2').kind === 'moment of inertia' && Q.unitOf('rad/s2').kind === 'angular acceleration' && Q.unitOf('kg*m2/s').kind === 'angular momentum');
ok('quantityText: "206 kPa", "32.7 cm²", "509 mm³", "4.54 g/cm³", "6.29 MPa"', Q.quantityText(206.017, 'kPa') === '206 kPa' && Q.quantityText(32.667, 'cm²') === '32.7 cm²' && Q.quantityText(508.938, 'mm³') === '509 mm³' && Q.quantityText(4.54, 'g/cm³') === '4.54 g/cm³' && Q.quantityText(6.288, 'MPa') === '6.29 MPa');
ok('Decimals grouped in threes join up: "0.003 27 m²" (and with a thin space), "3.141 592 6", "1 234.567 8 J"; "0.5 2 m" is not read as 0.52', near(Q.parseQuantity('0.003 27 m²').value, 0.00327) && near(Q.parseQuantity('0.003\u200927 m²').value, 0.00327) && near(Q.parseQuantity('3.141 592 6').value, 3.1415926) && near(Q.parseQuantity('1 234.567 8 J').value, 1234.5678) && !Q.parseQuantity('0.5 2 m').ok && Q.checkQuantity({ answer: 0.00327, unit: 'm²' }, '0.003 27 m²').correct);
// heat: specific heat and heat capacity (entropy changes share J/K); temperatures are never a key's kind
const SH = { answer: 452, unit: 'J/(kg·°C)' }, HC = { answer: 45.2, unit: 'J/°C' };
ok('A specific-heat key accepts J/(kg·°C), J/(kg·K), J/kg/K, J/(kg K), J kg⁻¹ K⁻¹ and kJ/(kg·K)', ['452 J/(kg·°C)', '452 J/(kg·K)', '452 J/kg/K', '452 J/(kg K)', '452 J kg⁻¹ K⁻¹', '0.452 kJ/(kg·K)', '452 J/(kg°C)', '452 J/kg·K'].every(x => Q.checkQuantity(SH, x).correct));
ok('A heat-capacity key accepts J/°C, J/K and kJ/K; an entropy change takes a minus sign (- or −)', ['45.2 J/°C', '45.2 J/K', '0.0452 kJ/K'].every(x => Q.checkQuantity(HC, x).correct) && Q.checkQuantity({ answer: -1.911, unit: 'J/K' }, '-1.91 J/K').correct && Q.checkQuantity({ answer: -1.911, unit: 'J/K' }, '−1.91 J/K').correct);
ok('Heat kinds stay apart from energy and each other; a temperature typed into a quantity box is wrong-unit', Q.checkQuantity(SH, '452 J').code === 'wrong-unit' && Q.checkQuantity(HC, '45.2 J/(kg·K)').code === 'wrong-unit'
  && Q.checkQuantity({ answer: 6750, unit: 'J' }, '149 °C').code === 'wrong-unit' && Q.checkQuantity({ answer: 6750, unit: 'J' }, '422 K').code === 'wrong-unit' && Q.unitOf('°C').kind === 'temperature' && !Q.KINDS.includes('temperature'));
ok('quantityText: "45.2 J/°C", "452 J/(kg·°C)", "1.61 J/K"', Q.quantityText(45.2, 'J/°C') === '45.2 J/°C' && Q.quantityText(452, 'J/(kg·°C)') === '452 J/(kg·°C)' && Q.quantityText(1.614, 'J/K') === '1.61 J/K');
ok('Run-together and spelled-out forms: J/kgK, J/kg°C, kJ/kgK, "J per °C", "J per kg per °C"; "per" also reads for other kinds (m per s)', ['452 J/kgK', '452 J/kg°C', '0.452 kJ/kgK', '452 J per kg per °C'].every(x => Q.checkQuantity(SH, x).correct) && Q.checkQuantity(HC, '45.2 J per °C').correct && Q.unitOf('m per s').kind === 'velocity' && Q.checkQuantity(SH, '452 J per °C').code === 'wrong-unit');
ok('The new kinds have words and examples', ['specific heat', 'heat capacity'].every(k => Q.KINDS.includes(k) && Q.KIND_WORDS[k] && Q.KIND_EXAMPLES[k]));

ok('Spelled-out unit names read like their symbols: joules, newtons, hertz, millimetres, kilograms, newtons per metre, metres per second',
  Q.checkQuantity({ answer: 4.5, unit: 'J' }, '4.5 joules').correct && Q.checkQuantity({ answer: 4.5, unit: 'J' }, '4.5 Joule').correct
  && Q.checkQuantity({ answer: 300, unit: 'N' }, '300 newtons').correct && Q.checkQuantity({ answer: 2.52, unit: 'Hz' }, '2.52 hertz').correct
  && Q.checkQuantity({ answer: 39.2, unit: 'mm' }, '39.2 millimetres').correct && Q.checkQuantity({ answer: 39.2, unit: 'mm' }, '3.92 centimeters').correct
  && Q.checkQuantity({ answer: 75, unit: 'kg' }, '75 kilograms').correct && Q.checkQuantity({ answer: 12500, unit: 'N/m' }, '12500 newtons per metre').correct
  && Q.checkQuantity({ answer: 2.52, unit: 'm/s' }, '2.52 metres per second').correct && Q.checkQuantity({ answer: 0.397, unit: 's' }, '397 milliseconds').correct);
ok('A spelled-out unit of the wrong kind is still wrong-unit ("4.5 newtons" for an energy)', Q.checkQuantity({ answer: 4.5, unit: 'J' }, '4.5 newtons').code === 'wrong-unit');

// ---- kN·m (added for a lift's bullwheel torque) ----
ok('kN·m, "kN m" and "kNm" are kN·m (filed as an energy, × 1000), and "kN" alone is still a force', ['kN·m', 'kN m', 'kNm', 'kn*m'].every(u => Q.unitOf(u) && Q.unitOf(u).kind === 'energy' && Q.unitOf(u).factor === 1000) && Q.unitOf('kN').kind === 'force' && Q.unitOf('Nm').factor === 1);
const TQK = { answer: 150000, unit: 'N·m', kind: 'torque' };
ok('A torque key in N·m accepts "150 kN·m", "150 kN m", "150 kNm" and "150000 N·m"', ['150 kN·m', '150 kN m', '150 kNm', '150000 N·m'].every(x => Q.checkQuantity(TQK, x).correct));
ok('A torque key: "150 kJ" is wrong-unit ("Torque is in N·m, not joules."), "150 kN" is wrong-unit', Q.checkQuantity(TQK, '150 kJ').code === 'wrong-unit' && /Torque is in N·m, not joules/.test(Q.checkQuantity(TQK, '150 kJ').message) && Q.checkQuantity(TQK, '150 kN').code === 'wrong-unit');
ok('A torque key in kN·m accepts "150 kN·m" and "150000 N·m"; quantityText shows kN·m', Q.checkQuantity({ answer: 150, unit: 'kN·m', kind: 'torque' }, '150 kN·m').correct && Q.checkQuantity({ answer: 150, unit: 'kN·m', kind: 'torque' }, '150000 N·m').correct && Q.quantityText(150, 'kN·m') === '150 kN·m');
ok('An energy key still takes kN·m as kJ (as it takes N·m as J)', Q.checkQuantity({ answer: 2000, unit: 'J' }, '2 kN·m').correct);

// ---- electricity and magnetism (added for the Physics Unit 11 labs; electric.js's kinds) ----
for (const [u, kind, f] of [['V', 'voltage', 1], ['mV', 'voltage', 1e-3], ['kV', 'voltage', 1e3], ['μV', 'voltage', 1e-6], ['uV', 'voltage', 1e-6], ['volts', 'voltage', 1],
  ['A', 'current', 1], ['mA', 'current', 1e-3], ['μA', 'current', 1e-6], ['µA', 'current', 1e-6], ['amps', 'current', 1], ['ampere', 'current', 1],
  ['Ω', 'resistance', 1], ['Ω', 'resistance', 1], ['kΩ', 'resistance', 1e3], ['mΩ', 'resistance', 1e-3], ['ohms', 'resistance', 1], ['milliohms', 'resistance', 1e-3],
  ['C', 'charge', 1], ['nC', 'charge', 1e-9], ['μC', 'charge', 1e-6], ['kC', 'charge', 1e3], ['Ah', 'charge', 3600], ['mAh', 'charge', 3.6], ['coulombs', 'charge', 1],
  ['Wh', 'energy', 3600], ['kWh', 'energy', 3.6e6], ['eV', 'energy', 1.60e-19], ['keV', 'energy', 1.60e-16], ['μeV', 'energy', 1.60e-25], ['electronvolts', 'energy', 1.60e-19],
  ['mW', 'power', 1e-3], ['kHz', 'frequency', 1e3], ['MHz', 'frequency', 1e6], ['GHz', 'frequency', 1e9], ['THz', 'frequency', 1e12], ['h', 'time', 3600], ['hours', 'time', 3600],
  ['mN', 'force', 1e-3], ['μN', 'force', 1e-6], ['nN', 'force', 1e-9], ['nanonewtons', 'force', 1e-9],
  ['A/m', 'magnetic field strength', 1], ['nA/m', 'magnetic field strength', 1e-9], ['μA/m', 'magnetic field strength', 1e-6],
  ['T', 'magnetic field', 1], ['mT', 'magnetic field', 1e-3], ['μT', 'magnetic field', 1e-6], ['uT', 'magnetic field', 1e-6], ['tesla', 'magnetic field', 1],
  ['N/C', 'electric field', 1], ['kN/C', 'electric field', 1e3], ['V/m', 'electric field', 1], ['kV/m', 'electric field', 1e3],
  ['Wb', 'magnetic flux', 1], ['mWb', 'magnetic flux', 1e-3], ['μWb', 'magnetic flux', 1e-6], ['webers', 'magnetic flux', 1]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${r && r.kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f, f * 1e-12), r); }
const accE = (spec, list) => list.every(x => Q.checkQuantity(spec, x).correct);
ok('53.9 nN is 0.0539 μN', accE({ answer: 0.0539, unit: 'μN' }, ['53.9 nN']) && accE({ answer: 53.9, unit: 'nN' }, ['0.0539 μN', '5.39e-8 N']));
ok('6.88 mΩ is 0.00688 Ω', accE({ answer: 0.00688, unit: 'Ω' }, ['6.88 mΩ', '6.88 milliohms']) && accE({ answer: 6.88, unit: 'mΩ' }, ['0.00688 Ω', '0.00688 ohm']));
ok('75.6 kC is 75,600 C (and 21 Ah)', accE({ answer: 75600, unit: 'C' }, ['75.6 kC', '75,600 C', '75 600 C', '21 Ah']));
ok('333 μT is 0.333 mT (and 333 µT with the micro sign, 333 uT)', accE({ answer: 0.333, unit: 'mT' }, ['333 μT', '333 µT', '333 uT', '3.33e-4 T']));
ok('2.76 eV is 4.42 × 10⁻¹⁹ J', accE({ answer: 4.416e-19, unit: 'J', tolerance: 0.01 * 4.416e-19 }, ['2.76 eV']) && accE({ answer: 2.76, unit: 'eV' }, ['4.416e-19 J', '4.416 × 10^-19 J'.replace(' × 10^', 'e')]));
ok('667 THz is 6.67 × 10¹⁴ Hz', accE({ answer: 667, unit: 'THz' }, ['6.67e14 Hz', '667 THz', '667 terahertz']));
ok('500 mA is 0.5 A', accE({ answer: 0.5, unit: 'A' }, ['500 mA']) && accE({ answer: 500, unit: 'mA' }, ['0.5 A', '0.50 amps']));
ok('"8.68 W" for a current is wrong-unit, with a current’s words', Q.checkQuantity({ answer: 8.68, unit: 'A' }, '8.68 W').code === 'wrong-unit' && /a current/.test(Q.checkQuantity({ answer: 8.68, unit: 'A' }, '8.68 W').message));
const ONLY_C = { answer: 75600, unit: 'C', only: ['C', 'kC'] };
ok('only: "21 Ah" for a C/kC-only key is other-unit ("Give it in C or kC."), and C and kC are accepted', Q.checkQuantity(ONLY_C, '21 Ah').code === 'other-unit' && Q.checkQuantity(ONLY_C, '21 Ah').message === 'Give it in C or kC.' && accE(ONLY_C, ['75600 C', '75.6 kC']));
ok('only: a unit of the wrong kind is still wrong-unit, and a bare number still no-unit', Q.checkQuantity(ONLY_C, '75600 J').code === 'wrong-unit' && Q.checkQuantity(ONLY_C, '75600').code === 'no-unit');
ok('only: one unit gives "Give it in kWh."', Q.checkQuantity({ answer: 7.56, unit: 'kWh', only: ['kWh'] }, '7560 Wh').message === 'Give it in kWh.');
ok('ask.js treats other-unit as explained, not counted (like no-unit), and passes only through', (() => { const a = readFileSync(new URL('../learning-lab/lesson-kit/ask.js', import.meta.url), 'utf8'); return (a.match(/'other-unit'/g) || []).length >= 3 && /only: q\.only/.test(a); })());
ok('mistakes.js names other-unit as carrying no reason', (await kit('mistakes.js')).NO_REASON.includes('other-unit'));
ok('Lower case loses a prefix’s capital: mV, mA, mW, mN, mT, mΩ are milli; MHz is mega (no megavolt, megaohm, MWh or MeV)', ['mV', 'mA', 'mW', 'mN', 'mT', 'mΩ'].every(u => near(Q.unitOf(u).factor, 1e-3, 1e-15)) && Q.unitOf('MHz').factor === 1e6 && Q.unitOf('MWh') === null && Q.unitOf('MeV') === null);
ok('"nm" is still N·m (an energy), "36 J/C" is still a heat capacity (wrong-unit for a voltage), "c" alone is a charge and °C a temperature', Q.unitOf('nm').kind === 'energy' && Q.checkQuantity({ answer: 36, unit: 'V' }, '36 J/C').code === 'wrong-unit' && Q.unitOf('C').kind === 'charge' && Q.unitOf('°C').kind === 'temperature');
ok('The new kinds have words and examples (a magnetic field, e.g. 48 μT; a voltage, e.g. 6.0 V)', ['voltage', 'current', 'resistance', 'charge', 'magnetic field strength', 'magnetic field', 'electric field', 'magnetic flux'].every(k => Q.KINDS.includes(k) && Q.KIND_WORDS[k] && Q.KIND_EXAMPLES[k]) && Q.KIND_EXAMPLES['magnetic field'] === 'a magnetic field, e.g. 48 μT' && Q.KIND_EXAMPLES.voltage === 'a voltage, e.g. 6.0 V');
ok('quantityText shows nN, mΩ, kC, μT, eV, μeV, THz, kWh, kN/C', Q.quantityText(53.94, 'nN') === '53.9 nN' && Q.quantityText(6.88, 'mΩ') === '6.88 mΩ' && Q.quantityText(75.6, 'kC') === '75.6 kC' && Q.quantityText(333.3, 'μT') === '333 μT' && Q.quantityText(2.76, 'eV') === '2.76 eV' && Q.quantityText(10.1, 'μeV') === '10.1 μeV' && Q.quantityText(666.7, 'THz') === '667 THz' && Q.quantityText(7.56, 'kWh') === '7.56 kWh' && Q.quantityText(26.97, 'kN/C') === '27.0 kN/C');
{ // no spelling in the table resolves to two kinds
  const src = readFileSync(new URL('../learning-lab/lesson-kit/quantity.js', import.meta.url), 'utf8'), seen = new Map(), two = [];
  const units = [...src.matchAll(/\['([^']+)', '([a-z ]+)', [-\d.e/ ]+\]/g)].map(m => [m[1], m[2]]);
  for (const [u, k] of units) { if (Q.unitOf(u) && Q.unitOf(u).kind !== k && !(k === 'energy' && Q.unitOf(u).kind === 'energy')) two.push([u, k, Q.unitOf(u).kind]); if (seen.has(u) && seen.get(u) !== k) two.push([u, seen.get(u), k]); seen.set(u, k); }
  ok(`No spelling in the unit table resolves to two kinds (${units.length} listed with their kind)`, two.length === 0 && units.length > 100, two);
}

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

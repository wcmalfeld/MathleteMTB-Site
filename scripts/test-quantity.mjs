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
ok('Unknown units are null: "ft", "mph", "lb", "m/s^3", ""', ['ft', 'mph', 'lb', 'm/s^3', ''].every(u => Q.unitOf(u) === null));
// ---- mass, momentum, force and energy (added for momentum and collisions) ----
for (const [u, kind, f] of [['kg', 'mass', 1], ['g', 'mass', 0.001], ['kg·m/s', 'momentum', 1], ['kg m/s', 'momentum', 1], ['kg*m/s', 'momentum', 1], ['kgm/s', 'momentum', 1], ['N·s', 'momentum', 1], ['N s', 'momentum', 1], ['Ns', 'momentum', 1], ['N', 'force', 1], ['kN', 'force', 1000], ['J', 'energy', 1], ['kJ', 'energy', 1000]]) { const r = Q.unitOf(u); ok(`unitOf("${u}") is ${kind}, × ${f} to SI`, r && r.kind === kind && near(r.factor, f), r); }
ok('"1.2 kN" is 1200 N; "750 N·s" is 750 kg·m/s; "216 J" is 0.216 kJ', near(Q.parseQuantity('1.2 kN').si, 1200) && Q.checkQuantity({ answer: 750, unit: 'kg·m/s' }, '750 N·s').correct && Q.checkQuantity({ answer: 0.216, unit: 'kJ' }, '216 J').correct);
ok('A force answered in joules is wrong-unit (837 J for 837 N)', Q.checkQuantity({ answer: 837, unit: 'N' }, '837 J').code === 'wrong-unit');
ok('The new units don’t take over old ones: "m", "s", "ms", "m/s", "km/h", "deg" keep their kinds', [['m', 'length'], ['s', 'time'], ['ms', 'time'], ['m/s', 'velocity'], ['km/h', 'velocity'], ['deg', 'angle']].every(([u, k]) => Q.unitOf(u).kind === k));
ok('quantityText shows the new units in their usual spelling', Q.quantityText(750, 'kg·m/s') === '750 kg·m/s' && Q.quantityText(208.927, 'N·s') === '209 N·s' && Q.quantityText(837, 'N') === '837 N' && Q.quantityText(216, 'J') === '216 J');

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

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

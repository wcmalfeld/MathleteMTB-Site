// Lesson kit: quantities, a number with its unit ("7.5 m/s", "−3.75 m/s^2",
// "27 km/h", "18.4°", "6.10m", "0.4 s", "75 kg", "750 kg·m/s", "209 N·s",
// "837 N", "216 J"). Physics answers carry their units:
// a bare number is explained and not counted, a unit of the wrong kind (a
// length for a speed) is marked wrong, and any unit of the right kind is
// converted before the value is checked (27 km/h is 7.5 m/s; 750 cm is 7.5 m).
// Pure: no DOM.
//
//   parseQuantity(raw)        -> { empty } | { ok: false } | { ok: true, value, unit: null } (no unit)
//                                | { ok: true, value, unit, kind, si }   (si: the value in SI)
//   unitOf(name)              -> { unit, kind, factor } | null   (a unit's kind and its factor to SI)
//   checkQuantity(spec, raw)  -> { correct, code, message, value }
//     spec: { answer, unit, tolerance?, traps?: [{ value, code, message }] }, answer and traps in spec.unit.
//     code: 'correct', 'empty', 'unreadable', 'no-unit' (none of these three count as a try),
//           'wrong-unit' (a counted wrong answer), a trap's code, 'sign' or 'wrong'.
//   windowOf(answer)          -> the accepted half-width: ±1% of the answer, at least ±0.01
//   quantityText(value, unit) -> "6.5 m/s", "0.639 s" (three significant figures; up to two decimals when exact)
//   KIND_WORDS: { length: 'a length', … } and KIND_EXAMPLES: { velocity: 'a speed, e.g. 7.5 m/s', … }

// Each unit (canonical spelling, see normUnit: m s^-1, m·s⁻¹ → m/s; m/s², m s^-2 → m/s^2; ° → deg): its kind and its factor to the SI unit of that kind (degrees stay degrees).
const UNITS = [
  ['m', 'length', 1], ['cm', 'length', 0.01], ['km', 'length', 1000], ['mm', 'length', 0.001],
  ['meter', 'length', 1], ['meters', 'length', 1], ['metre', 'length', 1], ['metres', 'length', 1],
  ['s', 'time', 1], ['ms', 'time', 0.001], ['sec', 'time', 1], ['secs', 'time', 1], ['second', 'time', 1], ['seconds', 'time', 1],
  ['m/s', 'velocity', 1], ['km/h', 'velocity', 1 / 3.6], ['km/hr', 'velocity', 1 / 3.6],
  ['m/s^2', 'acceleration', 1], ['m/s/s', 'acceleration', 1],
  ['deg', 'angle', 1], ['degree', 'angle', 1], ['degrees', 'angle', 1],
  // mass, momentum (an impulse in N·s is the same kind), force, energy
  ['kg', 'mass', 1], ['g', 'mass', 0.001],
  ['kg*m/s', 'momentum', 1], ['kg m/s', 'momentum', 1], ['kgm/s', 'momentum', 1], ['n*s', 'momentum', 1], ['n s', 'momentum', 1], ['ns', 'momentum', 1],
  ['n', 'force', 1], ['kn', 'force', 1000],
  ['j', 'energy', 1], ['kj', 'energy', 1000]
];
const TABLE = new Map(UNITS.map(([u, kind, factor]) => [u, { unit: u, kind, factor }]));
export const KINDS = ['length', 'time', 'velocity', 'acceleration', 'angle', 'mass', 'momentum', 'force', 'energy'];
export const KIND_WORDS = { length: 'a length', time: 'a time', velocity: 'a velocity', acceleration: 'an acceleration', angle: 'an angle', mass: 'a mass', momentum: 'a momentum (or impulse)', force: 'a force', energy: 'an energy' };
export const KIND_EXAMPLES = { length: 'a length, e.g. 6.10 m', time: 'a time, e.g. 0.40 s', velocity: 'a speed, e.g. 7.5 m/s', acceleration: 'an acceleration, e.g. 2.5 m/s²', angle: 'an angle, e.g. 18.4°', mass: 'a mass, e.g. 75 kg', momentum: 'a momentum, e.g. 750 kg·m/s (or N·s)', force: 'a force, e.g. 837 N', energy: 'an energy, e.g. 216 J' };
const SUP = { '⁻': '-', '¹': '1', '²': '2', '³': '3', '⁰': '0' };

// A unit as typed → its canonical spelling: lower case, one space, ^ for powers, * for a product.
function normUnit(u) {
  let t = u.toLowerCase().replace(/[⁻¹²³⁰]+/g, m => '^' + [...m].map(c => SUP[c]).join('')).replace(/\s+/g, ' ').trim();
  if (t === '°' || t === 'º') return 'deg';
  t = t.replace(/\s*[·•⋅*.]\s*/g, '*').replace(/\s*\/\s*/g, '/').replace(/\s*\^\s*/g, '^').replace(/\^\(?(-?\d)\)?/g, '^$1');
  t = t.replace(/\/s(\d)$/, '/s^$1').replace(/\^1(?!\d)/g, '').replace(/^m\s?\*?s\^-1$/, 'm/s').replace(/^m\s?\*?s\^-2$/, 'm/s^2');
  return t;
}
export function unitOf(name) { return name ? TABLE.get(normUnit(String(name))) || null : null; }

const NUM = /^([+\-−–]?)\s*(\d+(?:\.\d*)?|\.\d+)(?:\s*[eE]\s*([+\-−]?\d+))?/;
export function parseQuantity(raw) {
  const s = String(raw == null ? '' : raw).replace(/ /g, ' ').trim();
  if (!s) return { empty: true, ok: false };
  const m = s.replace(/,(?=\d{3}\b)/g, '').match(NUM);
  if (!m) return { ok: false };
  const value = (m[1] && m[1] !== '+' ? -1 : 1) * Number(m[2] + (m[3] ? 'e' + m[3].replace('−', '-') : ''));
  if (!isFinite(value)) return { ok: false };
  const rest = s.replace(/,(?=\d{3}\b)/g, '').slice(m[0].length).trim();
  if (!rest) return { ok: true, value, unit: null };
  const u = unitOf(rest);
  if (!u) return { ok: false };
  return { ok: true, value, unit: u.unit, kind: u.kind, si: value * u.factor };
}

export const windowOf = answer => Math.max(0.01, Math.abs(answer) * 0.01);
const close = (x, a, tol) => Math.abs(x - a) <= tol + 1e-12;

export function checkQuantity(spec, raw) {
  const key = unitOf(spec.unit);
  if (!key) throw new Error('checkQuantity: unknown key unit ' + spec.unit);
  const p = parseQuantity(raw), eg = KIND_EXAMPLES[key.kind].replace(/^[^,]*, e\.g\. /, '');
  if (p.empty) return { correct: false, code: 'empty', message: 'Type an answer first, with its unit.' };
  if (!p.ok) return { correct: false, code: 'unreadable', message: `Type a number and its unit, like ${eg}.` };
  if (!p.unit) return { correct: false, code: 'no-unit', message: `Add the unit (for example ${spec.unit}).`, value: p.value };
  if (p.kind !== key.kind) return { correct: false, code: 'wrong-unit', message: `That’s a unit of ${p.kind}. This answer is ${KIND_WORDS[key.kind]}.`, value: p.value };
  const x = p.si / key.factor, tol = spec.tolerance === undefined ? windowOf(spec.answer) : spec.tolerance;
  if (close(x, spec.answer, tol)) return { correct: true, code: 'correct', value: x };
  for (const t of spec.traps || []) if (close(x, t.value, windowOf(t.value)) && !close(t.value, spec.answer, tol)) return { correct: false, code: t.code, message: t.message || null, value: x };
  if (spec.answer !== 0 && close(x, -spec.answer, tol)) return { correct: false, code: 'sign', message: 'Right size, wrong sign. Check which way is positive.', value: x };
  const nearly = Math.abs(x - spec.answer) <= Math.max(tol * 3, Math.abs(spec.answer) * 0.03);
  return { correct: false, code: 'wrong', message: nearly ? 'Close. Check your rounding: give three significant figures.' : null, value: x };
}

// "6.5 m/s": exact values with up to two decimals as they are (11.25, 0.4), others to three significant figures (6.10, 0.639).
const SHOW = { 'm/s^2': 'm/s²', deg: '°', 'kg*m/s': 'kg·m/s', 'kg m/s': 'kg·m/s', 'n*s': 'N·s', 'n s': 'N·s', ns: 'N·s', n: 'N', kn: 'kN', j: 'J', kj: 'kJ' };
export function quantityText(value, unit) {
  const v = Math.abs(value) < 1e-12 ? 0 : value, exact2 = Math.abs(v * 100 - Math.round(v * 100)) < 1e-9;
  const t = (exact2 ? String(Math.round(v * 100) / 100) : v.toPrecision(3)).replace('-', '−');
  const u = SHOW[normUnit(unit)] || unit;
  return u === '°' ? t + '°' : t + ' ' + u;
}

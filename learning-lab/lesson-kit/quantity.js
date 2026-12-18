// Lesson kit: quantities, a number with its unit ("7.5 m/s", "−3.75 m/s^2",
// "27 km/h", "18.4°", "6.10m", "0.4 s", "75 kg", "750 kg·m/s", "209 N·s",
// "837 N", "216 J" (or N·m), "157 W" (or J/s), "2.38 W/kg", "70 000 N/m", "1.72 Hz" (or rev/s,
// 103 rpm), "10.8 rad/s", "68 N·m" or "150 kN·m" (a torque), "3.13 rad/s²", "0.12 kg·m²", "2.0 kg·m²/s",
// "10.6 mph", "206 kPa" (or bar, psi, MPa, N/mm²), "32.7 cm²", "509 mm³" (or mL), "4.54 g/cm³" (or kg/m³)).
// Physics answers carry their units:
// a bare number is explained and not counted, a unit of the wrong kind (a
// length for a speed) is marked wrong, and any unit of the right kind is
// converted before the value is checked (27 km/h is 7.5 m/s; 750 cm is 7.5 m).
// Pure: no DOM.
//
//   parseQuantity(raw)        -> { empty } | { ok: false } | { ok: true, value, unit: null } (no unit)
//                                | { ok: true, value, unit, kind, si }   (si: the value in SI)
//   unitOf(name)              -> { unit, kind, factor } | null   (a unit's kind and its factor to SI)
//   checkQuantity(spec, raw)  -> { correct, code, message, value }
//     spec: { answer, unit, kind?, tolerance?, traps?: [{ value, code, message }] }, answer and traps in spec.unit.
//     kind: 'torque' marks an N·m key as a torque. N·m (also "N m", "Nm", and kN·m, "kN m", "kNm") is filed as an energy, so an energy key
//     takes it as before; a torque key takes it too, and a joule is wrong-unit for a torque.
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
  ['min', 'time', 60], ['mins', 'time', 60], ['minute', 'time', 60], ['minutes', 'time', 60],
  ['m/s', 'velocity', 1], ['km/h', 'velocity', 1 / 3.6], ['km/hr', 'velocity', 1 / 3.6], ['mph', 'velocity', 0.44704], ['mi/h', 'velocity', 0.44704],
  ['m/s^2', 'acceleration', 1], ['m/s/s', 'acceleration', 1],
  ['deg', 'angle', 1], ['degree', 'angle', 1], ['degrees', 'angle', 1],
  // mass, momentum (an impulse in N·s is the same kind), force, energy
  ['kg', 'mass', 1], ['g', 'mass', 0.001],
  ['kg*m/s', 'momentum', 1], ['kg m/s', 'momentum', 1], ['kgm/s', 'momentum', 1], ['n*s', 'momentum', 1], ['n s', 'momentum', 1], ['ns', 'momentum', 1],
  ['n', 'force', 1], ['kn', 'force', 1000],
  ['j', 'energy', 1], ['kj', 'energy', 1000], ['mj', 'energy', 1e6],
  // a joule is a newton-metre ("N·m", "N m", "Nm"; no nanometres here), and a watt a joule per second
  ['n*m', 'energy', 1], ['n m', 'energy', 1], ['nm', 'energy', 1], ['j/s', 'power', 1],
  ['kn*m', 'energy', 1000], ['kn m', 'energy', 1000], ['knm', 'energy', 1000],   // kN·m: a torque (or energy) in thousands of N·m
  // power, power per (body) mass, and a spring's stiffness ("w" is new, so no clash; "mm" on its own stays a length)
  ['w', 'power', 1], ['kw', 'power', 1000], ['watt', 'power', 1], ['watts', 'power', 1],
  ['w/kg', 'power per mass', 1], ['w*kg^-1', 'power per mass', 1], ['w kg^-1', 'power per mass', 1],
  ['n/m', 'stiffness', 1], ['n/mm', 'stiffness', 1000], ['kn/m', 'stiffness', 1000], ['n*m^-1', 'stiffness', 1], ['n m^-1', 'stiffness', 1],
  // frequency (turns or laps per second: a revolution per second is a hertz; rpm is per minute) and angular velocity
  // (radians per second; rpm isn't accepted here, so turns per second and radians per second stay apart)
  ['hz', 'frequency', 1], ['rev/s', 'frequency', 1], ['revs/s', 'frequency', 1], ['rps', 'frequency', 1], ['1/s', 'frequency', 1], ['s^-1', 'frequency', 1], ['/s', 'frequency', 1],
  ['rpm', 'frequency', 1 / 60], ['rev/min', 'frequency', 1 / 60],
  ['rad/s', 'angular velocity', 1], ['rad*s^-1', 'angular velocity', 1], ['rad s^-1', 'angular velocity', 1], ['radians/s', 'angular velocity', 1], ['radian/s', 'angular velocity', 1],
  // rotation: angular acceleration, moment of inertia and angular momentum (a torque is typed in N·m, above; see checkQuantity)
  ['rad/s^2', 'angular acceleration', 1], ['rad/s/s', 'angular acceleration', 1], ['rad*s^-2', 'angular acceleration', 1], ['rad s^-2', 'angular acceleration', 1],
  ['kg*m^2', 'moment of inertia', 1], ['kg m^2', 'moment of inertia', 1], ['kgm^2', 'moment of inertia', 1],
  ['kg*m^2/s', 'angular momentum', 1], ['kg m^2/s', 'angular momentum', 1], ['kgm^2/s', 'angular momentum', 1], ['kg*m^2*s^-1', 'angular momentum', 1], ['kg m^2 s^-1', 'angular momentum', 1],
  // fluids: pressure (a pascal is a newton per square metre; a bar is 100 kPa, a psi 6.894 757 kPa, an atmosphere 101.325 kPa:
  // NIST SP 811; a kgf/cm² 98.0665 kPa), area, volume (a millilitre is a cubic centimetre) and density. "mm" alone stays a length and "N/mm" a stiffness.
  ['pa', 'pressure', 1], ['kpa', 'pressure', 1000], ['mpa', 'pressure', 1e6], ['bar', 'pressure', 1e5], ['psi', 'pressure', 6894.757], ['atm', 'pressure', 101325],
  ['n/m^2', 'pressure', 1], ['n/mm^2', 'pressure', 1e6], ['n*m^-2', 'pressure', 1], ['n m^-2', 'pressure', 1],
  // a kilogram-force per square centimetre ("ksc", as groomer guides write it) is 98.0665 kPa (NIST SP 811)
  ['kgf/cm^2', 'pressure', 98066.5], ['ksc', 'pressure', 98066.5],
  ['m^2', 'area', 1], ['cm^2', 'area', 1e-4], ['mm^2', 'area', 1e-6], ['sq m', 'area', 1], ['sq cm', 'area', 1e-4], ['sq mm', 'area', 1e-6],
  ['m^3', 'volume', 1], ['cm^3', 'volume', 1e-6], ['cc', 'volume', 1e-6], ['mm^3', 'volume', 1e-9], ['ml', 'volume', 1e-6], ['l', 'volume', 1e-3], ['litre', 'volume', 1e-3], ['litres', 'volume', 1e-3], ['liter', 'volume', 1e-3], ['liters', 'volume', 1e-3],
  ['kg/m^3', 'density', 1], ['g/cm^3', 'density', 1000], ['g/cc', 'density', 1000], ['g/ml', 'density', 1000], ['kg/l', 'density', 1000], ['g/l', 'density', 1], ['kg*m^-3', 'density', 1], ['kg m^-3', 'density', 1],
  // heat: a specific heat in joules per kilogram per degree (a degree Celsius and a kelvin are the same size, so °C and K
  // are one unit here), and a heat capacity, which entropy changes share (J/K). A temperature on its own ("°C", "K") isn't a
  // unit here: temperature scales have offsets, so a lab asks for a temperature as a plain number.
  ...['j/(kg*k)', 'j/(kg k)', 'j/(kgk)', 'j/kg/k', 'j/kg*k', 'j/kg k', 'j kg^-1 k^-1', 'j*kg^-1*k^-1', 'j/(kg*°c)', 'j/(kg °c)', 'j/(kg°c)', 'j/kg/°c', 'j/kg*°c', 'j/kg °c', 'j/(kg*ºc)', 'j/kg/ºc', 'j/(kg*c)', 'j/kg/c', 'j/kgk', 'j/kg°c', 'j/kgºc']
    .map(u => [u, 'specific heat', 1]),
  ...['kj/(kg*k)', 'kj/kg/k', 'kj/(kg*°c)', 'kj/kg/°c', 'kj/(kg k)', 'kj/kg*k', 'kj/kgk', 'kj/kg°c'].map(u => [u, 'specific heat', 1000]),
  ['j/k', 'heat capacity', 1], ['j/°c', 'heat capacity', 1], ['j/ºc', 'heat capacity', 1], ['j/c', 'heat capacity', 1], ['j*k^-1', 'heat capacity', 1], ['j k^-1', 'heat capacity', 1], ['kj/k', 'heat capacity', 1000], ['kj/°c', 'heat capacity', 1000],
  // Spelled-out names ("4.5 joules", "300 newtons", "2.5 hertz", "39 millimetres", "200 newtons per metre"): a unit written as
  // a word reads like its symbol. (metre(s), second(s), minute(s), degree(s), watt(s) and litre(s) are above.)
  ...[['millimetre', 'length', 0.001], ['millimeter', 'length', 0.001], ['centimetre', 'length', 0.01], ['centimeter', 'length', 0.01],
    ['kilometre', 'length', 1000], ['kilometer', 'length', 1000], ['millisecond', 'time', 0.001],
    ['kilogram', 'mass', 1], ['gram', 'mass', 0.001], ['newton', 'force', 1], ['kilonewton', 'force', 1000],
    ['joule', 'energy', 1], ['kilojoule', 'energy', 1000], ['megajoule', 'energy', 1e6], ['kilowatt', 'power', 1000]]
    .flatMap(([u, kind, f]) => [[u, kind, f], [u + 's', kind, f]]),
  ['hertz', 'frequency', 1],
  ...['metre', 'meter'].flatMap(m => [['metres/second', 'velocity', 1], ['meters/second', 'velocity', 1], ['metre/second', 'velocity', 1], ['meter/second', 'velocity', 1],
    ['newtons/' + m, 'stiffness', 1], ['newton/' + m, 'stiffness', 1]]),
  // A temperature typed into a quantity box is read only so it can be called the wrong kind ("That's a unit of temperature"):
  // no key is ever a temperature (scales have offsets, so labs ask for temperatures as plain numbers).
  ...['°c', 'ºc', 'deg c', 'degc', 'celsius', '°f', 'ºf', 'fahrenheit', 'k', 'kelvin', 'kelvins'].map(u => [u, 'temperature', 1])
];
// Units of two kinds: N·m is an energy (a joule) and also a torque. unitOf files them as energy; a torque key accepts them.
const TORQUE_UNITS = new Set(['n*m', 'n m', 'nm', 'kn*m', 'kn m', 'knm']);
const TABLE = new Map(UNITS.map(([u, kind, factor]) => [u, { unit: u, kind, factor }]));
export const KINDS = ['length', 'time', 'velocity', 'acceleration', 'angle', 'mass', 'momentum', 'force', 'energy', 'power', 'power per mass', 'stiffness', 'frequency', 'angular velocity', 'torque', 'angular acceleration', 'moment of inertia', 'angular momentum', 'pressure', 'area', 'volume', 'density', 'specific heat', 'heat capacity'];
export const KIND_WORDS = { length: 'a length', time: 'a time', velocity: 'a velocity', acceleration: 'an acceleration', angle: 'an angle', mass: 'a mass', momentum: 'a momentum (or impulse)', force: 'a force', energy: 'an energy', power: 'a power', 'power per mass': 'a power per kilogram', stiffness: 'a stiffness', frequency: 'a frequency', 'angular velocity': 'an angular velocity', torque: 'a torque', 'angular acceleration': 'an angular acceleration', 'moment of inertia': 'a moment of inertia', 'angular momentum': 'an angular momentum', pressure: 'a pressure', area: 'an area', volume: 'a volume', density: 'a density', 'specific heat': 'a specific heat', 'heat capacity': 'a heat capacity or entropy change (J/K)' };
// The examples show under every answer box of their kind, so none may equal a lab's answer (each lab's
// tests check its own keys against them).
export const KIND_EXAMPLES = { length: 'a length, e.g. 6.10 m', time: 'a time, e.g. 0.40 s', velocity: 'a speed, e.g. 7.5 m/s', acceleration: 'an acceleration, e.g. 2.5 m/s²', angle: 'an angle, e.g. 18.4°', mass: 'a mass, e.g. 75 kg', momentum: 'a momentum, e.g. 750 kg·m/s (or N·s)', force: 'a force, e.g. 837 N', energy: 'an energy, e.g. 216 J', power: 'a power, e.g. 157 W', 'power per mass': 'a power per kilogram, e.g. 2.38 W/kg', stiffness: 'a stiffness, e.g. 70 000 N/m', frequency: 'a frequency, e.g. 2.4 Hz (or rev/s)', 'angular velocity': 'an angular velocity, e.g. 2.5 rad/s', torque: 'a torque, e.g. 92.0 N·m', 'angular acceleration': 'an angular acceleration, e.g. 1.80 rad/s²', 'moment of inertia': 'a moment of inertia, e.g. 0.350 kg·m²', 'angular momentum': 'an angular momentum, e.g. 4.50 kg·m²/s', pressure: 'a pressure, e.g. 125 kPa (or bar, psi)', area: 'an area, e.g. 15.0 cm²', volume: 'a volume, e.g. 45.0 cm³ (or mL)', density: 'a density, e.g. 1.50 g/cm³', 'specific heat': 'a specific heat, e.g. 500 J/(kg·°C)', 'heat capacity': 'a heat capacity or entropy change, e.g. 12.5 J/K' };
const SUP = { '⁻': '-', '¹': '1', '²': '2', '³': '3', '⁰': '0' };

// A unit as typed → its canonical spelling: lower case, one space, ^ for powers, * for a product.
function normUnit(u) {
  let t = u.toLowerCase().replace(/[⁻¹²³⁰]+/g, m => '^' + [...m].map(c => SUP[c]).join('')).replace(/\s+/g, ' ').trim();
  if (t === '°' || t === 'º') return 'deg';
  t = t.replace(/\s+per\s+/g, '/');   // "J per °C", as the labs write it in words
  t = t.replace(/\s*[·•⋅*.]\s*/g, '*').replace(/\s*\/\s*/g, '/').replace(/\s*\^\s*/g, '^').replace(/\^\(?(-?\d)\)?/g, '^$1');
  // A power typed as a plain digit after a unit's letters (cm2, kg/m3, m/s2) reads as ^2 or ^3.
  t = t.replace(/([a-z])([23])(?!\d)/g, '$1^$2');
  t = t.replace(/\/s(\d)$/, '/s^$1').replace(/\^1(?!\d)/g, '').replace(/^m\s?\*?s\^-1$/, 'm/s').replace(/^m\s?\*?s\^-2$/, 'm/s^2');
  return t;
}
export function unitOf(name) { return name ? TABLE.get(normUnit(String(name))) || null : null; }

// Thousands typed with spaces ("70 000", "39 200", also thin or no-break spaces) join up; the first group has 1–3 digits.
const GROUPED = /^([+\-−–]?\s*\d{1,3})((?:[ \u00a0\u2009\u202f]\d{3})+)(?=\D|$)/;
// Decimals grouped in threes after the point ("0.003 27", "3.141 592 6", as SI style writes them) join up too:
// the group right after the point has exactly 3 digits, any middle groups 3, the last 1–3.
const DEC_GROUPED = /^([+\-−–]?\s*\d*\.\d{3})((?:[ \u00a0\u2009\u202f]\d{3})*[ \u00a0\u2009\u202f]\d{1,3})(?=\D|$)/;
const NUM = /^([+\-−–]?)\s*(\d+(?:\.\d*)?|\.\d+)(?:\s*[eE]\s*([+\-−]?\d+))?/;
export function parseQuantity(raw) {
  const s = String(raw == null ? '' : raw).replace(/ /g, ' ').trim().replace(GROUPED, (m, a, b) => a + b.replace(/[ \u00a0\u2009\u202f]/g, ''))
    .replace(DEC_GROUPED, (m, a, b) => a + b.replace(/[ \u00a0\u2009\u202f]/g, ''));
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

// A key's kind: its unit's, unless spec.kind says it's a torque (and the unit is N·m).
const keyKind = (spec, key) => (spec.kind === 'torque' && TORQUE_UNITS.has(key.unit) ? 'torque' : key.kind);
const kindOf = (p, want) => (want === 'torque' && TORQUE_UNITS.has(p.unit) ? 'torque' : p.kind);
export function checkQuantity(spec, raw) {
  const key0 = unitOf(spec.unit);
  if (!key0) throw new Error('checkQuantity: unknown key unit ' + spec.unit);
  const key = { ...key0, kind: keyKind(spec, key0) };
  const p = parseQuantity(raw), eg = KIND_EXAMPLES[key.kind].replace(/^[^,]*, e\.g\. /, '');
  if (p.empty) return { correct: false, code: 'empty', message: 'Type an answer first, with its unit.' };
  if (!p.ok) return { correct: false, code: 'unreadable', message: `Type a number and its unit, like ${eg}.` };
  if (!p.unit) return { correct: false, code: 'no-unit', message: `Add the unit (for example ${spec.unit}).`, value: p.value };
  const pk = kindOf(p, key.kind);
  if (pk !== key.kind) return { correct: false, code: 'wrong-unit', message: key.kind === 'torque' && pk === 'energy' ? 'Torque is in N·m, not joules.' : `That’s a unit of ${pk}. This answer is ${KIND_WORDS[key.kind]}.`, value: p.value };
  const x = p.si / key.factor, tol = spec.tolerance === undefined ? windowOf(spec.answer) : spec.tolerance;
  if (close(x, spec.answer, tol)) return { correct: true, code: 'correct', value: x };
  for (const t of spec.traps || []) if (close(x, t.value, windowOf(t.value)) && !close(t.value, spec.answer, tol)) return { correct: false, code: t.code, message: t.message || null, value: x };
  if (spec.answer !== 0 && close(x, -spec.answer, tol)) return { correct: false, code: 'sign', message: 'Right size, wrong sign. Check which way is positive.', value: x };
  const nearly = Math.abs(x - spec.answer) <= Math.max(tol * 3, Math.abs(spec.answer) * 0.03);
  return { correct: false, code: 'wrong', message: nearly ? 'Close. Check your rounding: give three significant figures.' : null, value: x };
}

// "6.5 m/s": exact values with up to two decimals as they are (11.25, 0.4), others to three significant figures (6.10, 0.639).
const SHOW = { 'm/s^2': 'm/s²', deg: '°', 'kg*m/s': 'kg·m/s', 'kg m/s': 'kg·m/s', 'n*s': 'N·s', 'n s': 'N·s', ns: 'N·s', n: 'N', kn: 'kN', j: 'J', kj: 'kJ', mj: 'MJ', 'n*m': 'N·m', 'kn*m': 'kN·m', 'kn m': 'kN·m', knm: 'kN·m', 'j/s': 'J/s', min: 'min', w: 'W', kw: 'kW', 'w/kg': 'W/kg', 'n/m': 'N/m', 'n/mm': 'N/mm', 'kn/m': 'kN/m', hz: 'Hz', 'rev/s': 'rev/s', 'rad/s': 'rad/s', 'rad/s^2': 'rad/s²', 'kg*m^2': 'kg·m²', 'kg m^2': 'kg·m²', 'kg*m^2/s': 'kg·m²/s', 'kg m^2/s': 'kg·m²/s', mph: 'mph', rpm: 'rpm',
  pa: 'Pa', kpa: 'kPa', mpa: 'MPa', bar: 'bar', psi: 'psi', atm: 'atm', 'n/m^2': 'N/m²', 'n/mm^2': 'N/mm²', 'kgf/cm^2': 'kgf/cm²', ksc: 'ksc', 'm^2': 'm²', 'cm^2': 'cm²', 'mm^2': 'mm²', 'm^3': 'm³', 'cm^3': 'cm³', 'mm^3': 'mm³', ml: 'mL', l: 'L', 'kg/m^3': 'kg/m³', 'g/cm^3': 'g/cm³', 'g/ml': 'g/mL', 'j/(kg*°c)': 'J/(kg·°C)', 'j/(kg*k)': 'J/(kg·K)', 'kj/(kg*k)': 'kJ/(kg·K)', 'j/k': 'J/K', 'j/°c': 'J/°C', 'kj/k': 'kJ/K' };
export function quantityText(value, unit) {
  const v = Math.abs(value) < 1e-12 ? 0 : value, exact2 = Math.abs(v * 100 - Math.round(v * 100)) < 1e-9;
  // From 1000 up, three significant figures as a plain number (1630, not toPrecision's 1.63e+3).
  const t = (exact2 ? String(Math.round(v * 100) / 100) : Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3)).replace('-', '−');
  const u = SHOW[normUnit(unit)] || unit;
  return u === '°' ? t + '°' : t + ' ' + u;
}

// Glacier to Valley: every graded question (spec A7), computed from the model
// (logic/model.js, which uses the kit's fluids.js), never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) with feedback that names the mistake. Number
// answers are quantities (the kit's quantity ask type, lesson-kit/quantity.js):
// typed with a unit and accepted within ±1% (at least ±0.01) in any unit of
// the right kind: Pa, kPa, MPa, bar, psi, atm and N/mm² are one kind
// (pressure); m², cm² and mm² area; m³, cm³, mm³, mL and L volume; g/cm³,
// g/mL and kg/m³ density. A bare number is explained and not counted. Unit
// conversions where typing the given value with a unit would otherwise be
// "right", ratios, a temperature and a flow rate are plain numbers. Where a
// prompt shows a rounded model value (63.6 mm², 230.4 N·m, 622 N, 93.28 kPa,
// 273.3 kPa, 2.94 kPa, 28.4), the key is computed from the value shown (A7).
// Practice sheets and the final's rounds are built from the same model
// functions with new numbers. Levels: Foundation, Application, Challenge
// (stored as beginner, intermediate, advanced). The tests
// (scripts/test-glacier-to-valley.mjs) recompute every value. Pure; no DOM.

import { windowOf, unitOf, KIND_EXAMPLES } from '../../lesson-kit/quantity.js';
import { G, STORY, BAR_KPA, PSI_KPA, ATM_KPA, WT, FRONT, REAR, SET_BAR, SET, H_VAL, H_TOP, RHO_AIR, RHO_WATER, RHO_W, RHO, C29, RW, D_MASTER, D_CALIPER, CALIPERS, PER_SIDE, LEVER, FINGER, MU, PADS, R_PAD, R_PAD_220,
  D_PISTON, PORTS, D_PORT, V_SLOW, V_FAST, OIL, SPACER, BOLTS, TANK, STROKE, AIR, BRAKE, TIRE, DAMPER, SHOWN, MASS,
  circleArea, pressure, density, contactPatch, toAbsolute, gaugeAfterMove, nasaTemperature, nasaPressure, pressureAtDepth, buoyantForce, volumeFromWeighing, densityFromWeighing, hydraulicForce, pistonTravel, continuitySpeed,
  N, N1, N2, Q, pick, P_SG, P_SQ, P_LF, P_FK, ROUNDS } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['g/cm³', ' grams per cubic centimetre'], ['kg/m³', ' kilograms per cubic metre'], ['g/mL', ' grams per millilitre'], ['N/mm²', ' newtons per square millimetre'], ['cm³/s', ' cubic centimetres per second'],
  ['m/s²', ' metres per second squared'], ['N·m', ' newton metres'], ['m/s', ' metres per second'], ['km/h', ' kilometres per hour'],
  ['cm²', ' square centimetres'], ['mm²', ' square millimetres'], ['m²', ' square metres'], ['cm³', ' cubic centimetres'], ['mm³', ' cubic millimetres'], ['m³', ' cubic metres'],
  ['P_abs', 'P absolute'], ['P_gauge', 'P gauge'], ['P_atm', 'P atmospheric'], ['F_out', 'F out'], ['F_in', 'F in'], ['A_out', 'A out'], ['A_in', 'A in'], ['F_b', 'F buoyant'], ['r_pad', 'r pad'], ['r_tire', 'r tire'],
  ['A₁', 'A 1'], ['A₂', 'A 2'], ['v₁', 'v 1'], ['v₂', 'v 2'], ['P₀', 'P nought'], ['p₀', 'p nought'],
  ['ρ', 'rho'], ['μ', 'mu'], ['Δ', 'change in '], ['π', ' pi '], ['²', ' squared'], ['³', ' cubed'], ['°C', ' degrees Celsius'], ['°', ' degrees'],
  ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['·', ' '], ['\u202f', '']];   // \u202f: the narrow space between digit groups, written as an escape so it can't turn into a plain space
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kPa\b/g, '$1 kilopascals').replace(/(\d)\s?MPa\b/g, '$1 megapascals').replace(/(\d)\s?Pa\b/g, '$1 pascals').replace(/(\d)\s?psi\b/g, '$1 p s i').replace(/(\d)\s?mL\b/g, '$1 millilitres')
  .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?mm\b/g, '$1 millimetres').replace(/(\d)\s?cm\b/g, '$1 centimetres').replace(/(\d)\s?g\b/g, '$1 grams')
  .replace(/(\d)\s?m\b(?![/²³])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8)
const F_UNITS = '1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 N/mm² = 1 MPa = 1000 kPa.', F_RATE = 'Check the formula: P = F ÷ A, ρ = m ÷ V, a = F ÷ m.', F_AREA = '1 m² = 10 000 cm²; pressures in Pa for N ÷ m².';
const F_LOAD = 'Front 40%, rear 60% (model).', F_GAUGE = 'Absolute = gauge + air outside.', F_CIRC = 'A = π(d/2)²; areas scale with diameter squared.', F_RATIO = 'Bigger piston, bigger force; smaller opening, faster flow.';
const F_COUNT = 'Two pistons per side; count the lever too.', F_VOL = 'Volume = the master piston’s area × its stroke.', F_CHAIN = 'Two pads; the pads’ radius; F = τ ÷ r_tire; m/s², not g.';
const F_NASA = 'T = 15.04 − 0.00649h; use the right altitude.', F_DEPTH = 'ρ × g × h, with h the height change.', F_BUOY = 'Volume = mass lost in water ÷ 1.00 g/cm³; density uses the mass in air; force = kg × g.', F_FLOW = 'All the ports share the flow; Q = A × v, in matching units.';
const A8 = [
  ['same-value', 'Repeats a given or earlier number', 'Something changed: work it through.'],
  ['inverted-conversion', 'Converts the wrong way', F_UNITS], ['pa-for-kpa', 'Gives pascals where kPa are asked', F_UNITS], ['kpa-for-bar', 'Gives kPa where bar are asked', F_UNITS], ['kpa-for-psi', 'Gives kPa where psi are asked', F_UNITS], ['mpa-for-kpa', 'Reads N/mm² as kPa', F_UNITS],
  ['multiplied', 'Multiplies where it should divide', F_RATE], ['divided', 'Divides where it should multiply', F_RATE], ['inverted-rate', 'Flips a rate', F_RATE],
  ['cm2-not-m2', 'Uses cm² as if they were m²', F_AREA], ['units-skipped', 'Skips the kPa → Pa and m² → cm² steps', F_AREA], ['m2-for-cm2', 'Gives m² where cm² are asked', F_AREA],
  ['swapped-wheels', 'Uses the other wheel’s load', F_LOAD], ['whole-weight', 'Uses the whole weight for one wheel', F_LOAD],
  ['subtracted', 'Subtracts the air pressure instead of adding it', F_GAUGE], ['gauge-for-absolute', 'Leaves out the air above', F_GAUGE], ['absolute-for-gauge', 'Gives the absolute pressure for the gauge', F_GAUGE],
  ['diameter-for-radius', 'Uses the diameter as the radius', F_CIRC], ['circumference-for-area', 'Uses πd (the distance round) for the area', F_CIRC], ['diameter-ratio', 'Uses the ratio of diameters, not areas', F_CIRC],
  ['ratio-upside-down', 'Uses a ratio the wrong way round', F_RATIO], ['inverse-flipped', 'Flips an inverse relationship', F_RATIO],
  ['one-piston', 'Counts one piston where several share the work', F_COUNT], ['both-sides', 'Adds both sides’ clamp for one pad', F_COUNT], ['forgot-lever', 'Leaves the lever out', F_COUNT],
  ['forgot-distance', 'Forgets to multiply by the stroke', F_VOL], ['wrong-piston', 'Uses the caliper piston’s area for the master’s', F_VOL],
  ['one-pad', 'Counts one pad of two', F_CHAIN], ['rotor-edge', 'Uses the rotor’s edge for the pads’ radius', F_CHAIN], ['circumference-for-radius', 'Uses the circumference for the radius', F_CHAIN], ['g-for-ms2', 'Gives g’s where m/s² are asked', F_CHAIN],
  ['added', 'Adds where the model subtracts', F_NASA], ['forgot-start', 'Forgets the starting value', F_NASA], ['sea-level', 'Uses sea-level air', F_NASA], ['wrong-direction', 'Moves the gauge the wrong way', 'Less air outside, higher gauge.'],
  ['forgot-g', 'Leaves g out of ρgh', F_DEPTH], ['model-for-rhogh', 'Gives NASA’s model for ρgh', F_DEPTH], ['wrong-height', 'Uses an altitude for the height change', F_DEPTH],
  ['air-mass', 'Gives the mass in air for the volume', F_BUOY], ['apparent-mass', 'Uses the mass in water', F_BUOY], ['mass-for-force', 'Gives a mass for a force', F_BUOY], ['g-not-kg', 'Uses grams for kilograms', F_BUOY],
  ['one-port', 'Uses one port where several share the flow', F_FLOW], ['unit-slip', 'Mixes mm³ and cm³', F_FLOW], ['wrong-area', 'Uses the wrong area with the speed', F_FLOW],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never needed from a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  units: { label: 'Units', codes: ['inverted-conversion', 'pa-for-kpa', 'kpa-for-bar', 'kpa-for-psi', 'mpa-for-kpa', 'g-for-ms2', 'g-not-kg', 'unit-slip', 'wrong-unit', 'sign'] },
  pressure: { label: 'Pressure and area', codes: ['same-value', 'multiplied', 'divided', 'inverted-rate', 'cm2-not-m2', 'units-skipped', 'm2-for-cm2', 'swapped-wheels', 'whole-weight'] },
  gauges: { label: 'Gauges', codes: ['subtracted', 'gauge-for-absolute', 'absolute-for-gauge', 'wrong-direction'] },
  hydraulics: { label: 'Hydraulics', codes: ['diameter-for-radius', 'circumference-for-area', 'diameter-ratio', 'ratio-upside-down', 'one-piston', 'both-sides', 'forgot-lever', 'forgot-distance', 'wrong-piston', 'one-pad', 'rotor-edge', 'circumference-for-radius'] },
  air: { label: 'Air and depth', codes: ['added', 'forgot-start', 'sea-level', 'forgot-g', 'model-for-rhogh', 'wrong-height'] },
  buoyancy: { label: 'Buoyancy', codes: ['air-mass', 'apparent-mass', 'mass-for-force'] },
  flow: { label: 'Flow', codes: ['one-port', 'wrong-area', 'inverse-flipped'] }
};

// ---------------------------------------------------------------- question builders
const expectOf = unit => { const u = unitOf(unit); return u ? KIND_EXAMPLES[u.kind] : undefined; };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution }); a unit of 'N·m' is a torque.
function qty(v, unit, o) {
  const { traps = [], ...rest } = o, kind = unit === 'N·m' ? 'torque' : undefined;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, kind, tolerance: rest.tolerance ?? windowOf(v), show: rest.show || Q(v, unit), expect: kind === 'torque' ? KIND_EXAMPLES.torque : expectOf(unit), traps: trapsFor(v, traps) };
}
// A plain number (a conversion, a ratio, a temperature), with the same window.
function num(v, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, feedback] wrongs.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, 'wrong', w[1]))], hints: o.hints, solution: o.solution });
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'phys1.pressure-and-density': ['density', 'pressure', 'pressure-units', 'gauge-absolute'],
  'phys1.fluids': ['pascal', 'hydraulic-advantage', 'piston-travel', 'brake-chain'],
  'phys1.fluid-statics': ['pressure-depth', 'altitude', 'buoyancy'],
  'phys1.fluid-flow': ['continuity', 'viscosity', 'damper-flow', 'bernoulli']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  density: 'Density, ρ = m ÷ V', pressure: 'Pressure, P = F ÷ A, and the contact patch', 'pressure-units': 'Pressure units: Pa, kPa, bar, psi', 'gauge-absolute': 'Gauge and absolute pressure',
  pascal: 'Pascal’s principle', 'hydraulic-advantage': 'Hydraulic force multiplication', 'piston-travel': 'Piston travel: the force–travel trade-off', 'brake-chain': 'The brake chain, lever to tire',
  'pressure-depth': 'Pressure with depth, P = P₀ + ρgh', altitude: 'Air pressure with altitude, and the tire gauge', buoyancy: 'Archimedes: volume and density by weighing',
  continuity: 'Continuity, A₁v₁ = A₂v₂', viscosity: 'Viscosity', 'damper-flow': 'How a damper uses oil flow', bernoulli: 'Bernoulli: faster flow, lower pressure'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'gate', name: 'Density and Pressure', ideas: TOPICS['phys1.pressure-and-density'] },
  { id: 'squeeze', name: 'Pascal’s Principle and Hydraulic Brakes', ideas: TOPICS['phys1.fluids'] },
  { id: 'lift', name: 'Fluid Statics, Altitude, and Buoyancy', ideas: TOPICS['phys1.fluid-statics'] },
  { id: 'fork', name: 'Fluid Flow and Damping', ideas: TOPICS['phys1.fluid-flow'] }
];

const S = SHOWN, PI = Math.PI, aM = circleArea(D_MASTER), aC = circleArea(D_CALIPER), REARN = WT * REAR, FRONTN = WT * FRONT;
const pV = AIR.valley, pT = AIR.top, DROP = H_TOP - H_VAL, aP = DAMPER.aPiston, aPorts = DAMPER.aPorts, ratio = DAMPER.ratio;
const T0 = STORY.first;

// ================================================================ Lesson 1: Start Gate
const L1 = {
  'sg-bar-kpa': num(SET_BAR * BAR_KPA, { ideas: ['pressure-units'], level: 'beginner', label: 'Your answer (kPa, as a number)', prompt: `${T0}’s gauge reads ${N2(SET_BAR)} bar (a number for the physics, not a setting). 1 bar = 100 kPa (F5). How many kPa? (Type the number.)`,
    traps: [tr(SET_BAR, 'same-value', 'Convert: × 100.'), tr(SET_BAR / 100, 'inverted-conversion', 'Bar to kPa is × 100, not ÷.'), tr(SET_BAR * 1e5, 'pa-for-kpa', 'That’s pascals. The question asks for kPa.')],
    hints: Hn('One bar is 100 kPa.', 'Multiply.', `${N2(SET_BAR)} × 100.`), solution: `${N2(SET_BAR)} × 100 = ${N(SET)} kPa.` }),
  'sg-psi': num(SET / PSI_KPA, { ideas: ['pressure-units'], level: 'beginner', label: 'Your answer (psi, as a number)', prompt: `${N(SET)} kPa in psi? 1 psi = 6.895 kPa (F5). (Type the number.)`,
    traps: [tr(SET * PSI_KPA, 'inverted-conversion', 'Fewer psi than kPa: divide.'), tr(SET, 'same-value')], hints: Hn('A psi is bigger than a kPa.', 'Divide by 6.895.', `${N(SET)} ÷ 6.895.`), solution: `${N(SET)} ÷ 6.895 ≈ ${N(SET / PSI_KPA)} psi.` }),
  'sg-psi-bar': num(30 * PSI_KPA / BAR_KPA, { ideas: ['pressure-units'], label: 'Your answer (bar, as a number)', prompt: 'A rider’s gauge reads 30 psi. In bar? (Type the number.)',
    traps: [tr(30 / PSI_KPA, 'inverted-conversion'), tr(30 * PSI_KPA, 'kpa-for-bar', 'That’s kPa. ÷ 100 for bar.')], hints: Hn('psi → kPa first.', '30 × 6.895 kPa.', '÷ 100 for bar.'), solution: `30 × 6.895 = ${N(30 * PSI_KPA)} kPa = ${N(30 * PSI_KPA / 100)} bar.` }),
  'sg-pressure': qty(pressure(REARN, 30e-4) / 1000, 'kPa', { ideas: ['pressure'], level: 'beginner', prompt: `${STORY.rider} and the bike put ${N(REARN)} N on the rear tire (60% of a model ${N(WT)} N). If that sat on 30.0 cm² of ground, the average pressure?`,
    traps: [tr(REARN * 30 / 1000, 'multiplied', 'Pressure is force ÷ area.'), tr(REARN / 30 / 1000, 'cm2-not-m2', 'Turn cm² into m² first (÷ 10 000).')],
    hints: Hn('P = F ÷ A.', '30.0 cm² = 0.003 00 m².', `${N(REARN)} ÷ 0.003 00 Pa.`), solution: `${N(REARN)} ÷ 0.003 00 = ${N(pressure(REARN, 30e-4))} Pa ≈ ${Q(pressure(REARN, 30e-4) / 1000, 'kPa')}.` }),
  'sg-patch': qty(TIRE.rearPatch, 'cm²', { ideas: ['pressure'], prompt: `The model patch: area ≈ load ÷ gauge pressure (A2). ${N(REARN)} N at ${N(SET)} kPa. The rear patch, in cm²?`,
    traps: [tr(REARN / SET, 'units-skipped', 'Pressure in Pa (× 1000), area from m² to cm² (× 10 000).'), tr(REARN * SET / 1000, 'multiplied')],
    hints: Hn('A = F ÷ P.', `${N(SET)} kPa = ${N(SET * 1000)} Pa.`, 'm² × 10 000 = cm².'), solution: `${N(REARN)} ÷ ${N(SET * 1000)} ≈ ${N(REARN / (SET * 1000))} m² ≈ ${Q(TIRE.rearPatch, 'cm²')}.` }),
  'sg-patch-front': qty(TIRE.frontPatch, 'cm²', { ideas: ['pressure'], prompt: `The front tire carries the other 40%, ${N(FRONTN)} N, at the same ${N(SET)} kPa. Its patch?`,
    traps: [tr(TIRE.rearPatch, 'swapped-wheels', 'That’s the rear.'), tr(contactPatch(WT, SET), 'whole-weight', 'Only the front’s share.')],
    hints: Hn(`Front load: ${N(WT)} − ${N(REARN)}.`, 'A = F ÷ P.', `${N(FRONTN)} ÷ ${N(SET * 1000)} m².`), solution: `${N(FRONTN / (SET * 1000))} m² ≈ ${Q(TIRE.frontPatch, 'cm²')}.` }),
  'sg-wide': choice('Same load, lower gauge pressure. The model’s patch is…', 'bigger: A = F ÷ P', [['smaller', 'A = F ÷ P: lower P, bigger A.'], ['the same', 'A = F ÷ P: lower P, bigger A.'], ['it depends only on the load', 'A = F ÷ P: lower P, bigger A.']],
    { ideas: ['pressure'], level: 'beginner', hints: Hn('Look at A = F ÷ P.', 'P is in the bottom.', 'Smaller bottom, bigger answer.'), solution: 'Lower P → bigger A.' }),
  'sg-flat': choice('A tire with its valve open reads 0 on the gauge. The air inside pushes with…', 'about the air pressure outside, roughly 1 atm', [['nothing at all', 'A gauge reads inside minus outside.'], [`${N2(SET_BAR)} bar`, 'A gauge reads inside minus outside.'], ['a negative pressure', 'A gauge reads inside minus outside.']],
    { ideas: ['gauge-absolute'], level: 'beginner', hints: Hn('What does a gauge measure?', 'The difference from outside.', 'Zero difference.'), solution: 'Gauge 0 means absolute = atmospheric (F4).' }),
  'sg-abs': qty(toAbsolute(200, ATM_KPA), 'kPa', { ideas: ['gauge-absolute'], level: 'beginner', prompt: `At sea level (${N(ATM_KPA)} kPa), a gauge reads 200 kPa. The absolute pressure?`,
    traps: [tr(200 - ATM_KPA, 'subtracted', 'Add the air pressure.'), tr(200, 'same-value')], hints: Hn('Absolute = gauge + air.', `200 + ${N(ATM_KPA)}.`, 'kPa.'), solution: `${Q(toAbsolute(200, ATM_KPA), 'kPa')} (F4).` }),
  'sg-oil': qty(density(OIL.m, OIL.V), 'g/cm³', { ideas: ['density'], level: 'beginner', prompt: `A model mineral oil: ${N1(OIL.V)} mL weighs ${N1(OIL.m)} g. Its density?`,
    traps: [tr(OIL.V / OIL.m, 'inverted-rate', 'Mass ÷ volume.'), tr(OIL.m * OIL.V, 'multiplied')], hints: Hn('ρ = m ÷ V.', `${N1(OIL.m)} ÷ ${N1(OIL.V)}.`, '1 mL = 1 cm³.'), solution: `${N(density(OIL.m, OIL.V))} g/mL = ${N(density(OIL.m, OIL.V))} g/cm³ (a model value).` }),
  'sg-al': qty(density(SPACER.m, SPACER.V), 'g/cm³', { ideas: ['density'], level: 'beginner', prompt: `An aluminium spacer from the parts box: ${N1(SPACER.m)} g, ${N1(SPACER.V)} cm³. Its density?`,
    traps: [tr(SPACER.V / SPACER.m, 'inverted-rate'), tr(SPACER.m * SPACER.V, 'multiplied')], hints: Hn('m ÷ V.', `${N1(SPACER.m)} ÷ ${N1(SPACER.V)}.`, `Compare NIST’s ${RHO.Al} (F6).`), solution: `${Q(density(SPACER.m, SPACER.V), 'g/cm³')}, matching F6.` }),
  'sg-kgm3': num(density(SPACER.m, SPACER.V) * 1000, { ideas: ['density'], level: 'beginner', label: 'Your answer (kg/m³, as a number)', prompt: `${N2(density(SPACER.m, SPACER.V))} g/cm³ in kg/m³? (1 g/cm³ = 1000 kg/m³, F5. Type the number.)`,
    traps: [tr(density(SPACER.m, SPACER.V), 'same-value'), tr(density(SPACER.m, SPACER.V) / 1000, 'inverted-conversion')], hints: Hn('× 1000.', `${N2(density(SPACER.m, SPACER.V))} × 1000.`, 'kg/m³.'), solution: `${N(density(SPACER.m, SPACER.V) * 1000)} kg/m³.` }),
  'sg-ti-mass': qty(RHO.Ti * 2.50, 'g', { ideas: ['density'], prompt: `Titanium is ${N2(RHO.Ti)} g/cm³ (F6). A 2.50 cm³ titanium bolt’s mass?`, show: `${N(RHO.Ti * 2.5)} g`,
    traps: [tr(2.50 / RHO.Ti, 'inverted-rate', 'm = ρ × V.'), tr(RHO.Ti, 'same-value')], hints: Hn('m = ρV.', `${N2(RHO.Ti)} × 2.50.`, 'grams.'), solution: `${N2(RHO.Ti)} × 2.50 = ${N(RHO.Ti * 2.5)} g.` }),
  'kc-sg-1': qty(pressure(500, 25e-4) / 1000, 'kPa', { ideas: ['pressure'], level: 'beginner', prompt: '500 N on 25.0 cm². Pressure?', traps: [tr(500 * 25 / 1000, 'multiplied')],
    hints: Hn('P = F ÷ A.', '25.0 cm² = 0.002 50 m².', '500 ÷ 0.002 50 Pa.'), solution: `500 ÷ 0.002 50 = ${Q(pressure(500, 25e-4) / 1000, 'kPa')}.` }),
  'kc-sg-2': num(2.5 * BAR_KPA, { ideas: ['pressure-units'], level: 'beginner', label: 'Your answer (kPa, as a number)', prompt: '2.50 bar in kPa? (Type the number.)', traps: [tr(0.025, 'inverted-conversion')],
    hints: Hn('1 bar = 100 kPa.', 'Multiply.', '2.50 × 100.'), solution: '2.50 × 100 = 250 kPa.' }),
  'kc-sg-3': qty(toAbsolute(150, 101.3), 'kPa', { ideas: ['gauge-absolute'], level: 'beginner', prompt: 'Gauge 150 kPa, air 101.3 kPa. Absolute?', traps: [tr(150 - 101.3, 'subtracted')],
    hints: Hn('Absolute = gauge + air.', '150 + 101.3.', 'kPa.'), solution: `150 + 101.3 = ${Q(toAbsolute(150, 101.3), 'kPa')}.` }),
  'kc-sg-4': qty(density(60, 50), 'g/cm³', { ideas: ['density'], level: 'beginner', prompt: '60.0 g in 50.0 cm³. Density?', traps: [tr(50 / 60, 'inverted-rate')],
    hints: Hn('ρ = m ÷ V.', '60.0 ÷ 50.0.', 'g/cm³.'), solution: `60.0 ÷ 50.0 = ${Q(density(60, 50), 'g/cm³')}.` })
};

// ================================================================ Lesson 2: The Squeeze
const fric = BRAKE.friction, t220 = fric * R_PAD_220;
const L2 = {
  'sq-push': qty(FINGER * LEVER, 'N', { ideas: ['brake-chain'], level: 'beginner', prompt: `The lever multiplies the finger’s force ${LEVER} times (model, A10). A ${FINGER} N squeeze (model) pushes the master piston with what force?`,
    traps: [tr(FINGER / LEVER, 'divided', 'The lever multiplies.'), tr(FINGER, 'same-value')], hints: Hn('The lever multiplies.', `${FINGER} × ${LEVER}.`, 'newtons.'), solution: `${FINGER} × ${LEVER} = ${Q(FINGER * LEVER, 'N')}.` }),
  'sq-master-area': qty(aM, 'mm²', { ideas: ['pascal'], level: 'beginner', prompt: `The master piston is ${D_MASTER} mm across (F8). Its area in mm²?`,
    traps: [tr(circleArea(2 * D_MASTER), 'diameter-for-radius', 'Halve the diameter first.'), tr(PI * D_MASTER, 'circumference-for-area', 'That’s πd, the distance round.')],
    hints: Hn('A = πr².', `r = ${N1(D_MASTER / 2)} mm.`, `π × ${N1(D_MASTER / 2)}².`), solution: `π × ${N1(D_MASTER / 2)}² ≈ ${Q(aM, 'mm²')}.` }),
  'sq-pressure': qty(FINGER * LEVER / S.aMaster * 1000, 'kPa', { ideas: ['pascal'], prompt: `${FINGER * LEVER} N on ${N1(S.aMaster)} mm². The line pressure? (1 N/mm² = 1 MPa)`, show: `${N(FINGER * LEVER / S.aMaster)} MPa (${N(FINGER * LEVER / S.aMaster * 1000)} kPa, ${N(FINGER * LEVER / S.aMaster * 10)} bar)`,
    traps: [tr(FINGER * LEVER * S.aMaster / 1000, 'multiplied'), tr(FINGER * LEVER / S.aMaster, 'mpa-for-kpa', '1 N/mm² is 1 MPa, a thousand kPa.')],
    hints: Hn('P = F ÷ A.', `${FINGER * LEVER} ÷ ${N1(S.aMaster)} N/mm².`, 'N/mm² = MPa.'), solution: `${FINGER * LEVER} ÷ ${N1(S.aMaster)} ≈ ${N(FINGER * LEVER / S.aMaster)} N/mm² = ${N(FINGER * LEVER / S.aMaster)} MPa.` }),
  'sq-pascal': choice('With the oil still (A12), the pressure at the caliper compared with at the master piston is…', 'the same', [['bigger', 'Pascal: the pressure is the same everywhere in a still, enclosed fluid.'], ['smaller', 'Pascal: the pressure is the same everywhere in a still, enclosed fluid.'], ['zero', 'Pascal: the pressure is the same everywhere in a still, enclosed fluid.']],
    { ideas: ['pascal'], level: 'beginner', hints: Hn('Pascal: pressure passes everywhere.', 'It’s the force that changes.', 'Same pressure, different areas.'), solution: 'Equal pressure throughout.' }),
  'sq-caliper-area': qty(aC, 'mm²', { ideas: ['hydraulic-advantage'], level: 'beginner', prompt: `Each caliper piston is ${D_CALIPER} mm across (F8). Its area?`,
    traps: [tr(circleArea(2 * D_CALIPER), 'diameter-for-radius'), tr(PI * D_CALIPER, 'circumference-for-area')], hints: Hn(`r = ${D_CALIPER / 2} mm.`, `π × ${D_CALIPER / 2}².`, 'mm².'), solution: `π × ${D_CALIPER / 2}² ≈ ${Q(aC, 'mm²')}.` }),
  'sq-ratio': num(aC / aM, { ideas: ['hydraulic-advantage'], prompt: 'Caliper piston area ÷ master piston area? (Type the number.)',
    traps: [tr(D_CALIPER / D_MASTER, 'diameter-ratio', 'Area goes with diameter squared.'), tr(aM / aC, 'ratio-upside-down')], hints: Hn(`${N(aC)} ÷ ${N1(S.aMaster)}.`, `Or (${D_CALIPER} ÷ ${D_MASTER})².`, 'Twice the diameter.'), solution: `(${D_CALIPER}/${D_MASTER})² = ${N(aC / aM)}.` }),
  'sq-piston-f': qty(BRAKE.pistonForce, 'N', { ideas: ['hydraulic-advantage'], prompt: 'The force on one caliper piston?',
    traps: [tr(FINGER * LEVER, 'same-value', 'Same pressure, bigger area: more force.'), tr(FINGER * LEVER * D_CALIPER / D_MASTER, 'diameter-ratio'), tr(FINGER * LEVER / 4, 'ratio-upside-down')],
    hints: Hn('F = P × A.', `Or ${FINGER * LEVER} × ${N(aC / aM)}.`, 'newtons.'), solution: `${N(BRAKE.pressureMPa)} MPa × ${N(aC)} mm² = ${Q(BRAKE.pistonForce, 'N')}.` }),
  'sq-clamp': qty(BRAKE.clamp, 'N', { ideas: ['hydraulic-advantage'], prompt: `Two pistons push each pad (F8: ${CALIPERS} in all, ${PER_SIDE} per side). The clamp force on each side?`,
    traps: [tr(BRAKE.pistonForce, 'one-piston'), tr(2 * BRAKE.clamp, 'both-sides', 'One side’s pad.')], hints: Hn('Two pistons per side.', `2 × ${N(BRAKE.pistonForce)}.`, 'One side.'), solution: `${Q(BRAKE.clamp, 'N')}.` }),
  'sq-ma': num(BRAKE.clamp / FINGER, { ideas: ['hydraulic-advantage'], level: 'advanced', prompt: `Finger ${FINGER} N → clamp ${N(BRAKE.clamp)} N per side. By how many times did the force grow? (Type the number.)`,
    traps: [tr(BRAKE.clamp / (FINGER * LEVER), 'forgot-lever', 'Count the lever too.'), tr(aC / aM, 'one-piston')], hints: Hn('Clamp ÷ finger.', `Lever ${LEVER} × pistons ${N(PER_SIDE * aC / aM)}.`, `${N(BRAKE.clamp)} ÷ ${FINGER}.`), solution: `${N(BRAKE.clamp / FINGER)}.` }),
  'sq-air': choice('Why does the model need an oil that doesn’t squash (A12)?', 'Air would squash, so the lever would move without pushing the pistons out as far',
    [['oil is heavier than air', 'Volume in = volume out works only if the fluid doesn’t squash.'], ['air would boil', 'Volume in = volume out works only if the fluid doesn’t squash.'], ['air would make more force', 'Volume in = volume out works only if the fluid doesn’t squash.']],
    { ideas: ['piston-travel'], hints: Hn('What does volume in = volume out need?', 'A gas changes volume.', 'Squashed volume isn’t passed on.'), solution: 'The push is passed on only if the fluid keeps its volume.' }),
  'sq-volume': qty(S.aMaster * STROKE, 'mm³', { ideas: ['piston-travel'], level: 'beginner', prompt: `The master piston (${N1(S.aMaster)} mm²) moves ${N1(STROKE)} mm. Volume of oil pushed?`,
    traps: [tr(S.aMaster, 'forgot-distance'), tr(aC * STROKE, 'wrong-piston', 'Use the master piston’s area.')], hints: Hn('V = A × distance.', `${N1(S.aMaster)} × ${N1(STROKE)}.`, 'mm³.'), solution: `${Q(S.aMaster * STROKE, 'mm³')} (about half a millilitre).` }),
  'sq-travel': qty(pistonTravel(STROKE, D_MASTER, D_CALIPER, CALIPERS), 'mm', { ideas: ['piston-travel'], prompt: `That ${N(S.aMaster * STROKE)} mm³ shares among the four caliper pistons (${N(aC)} mm² each). How far does each move?`,
    traps: [tr(pistonTravel(STROKE, D_MASTER, D_CALIPER, 1), 'one-piston', 'Four pistons share the oil.'), tr(STROKE * CALIPERS * (D_CALIPER / D_MASTER) ** 2, 'ratio-upside-down'), tr(STROKE, 'same-value')],
    hints: Hn(`Total caliper area: 4 × ${N(aC)}.`, 'distance = V ÷ area.', `${N(S.aMaster * STROKE)} ÷ ${N(CALIPERS * aC)}.`), solution: `${Q(pistonTravel(STROKE, D_MASTER, D_CALIPER, CALIPERS), 'mm')}: 1/16 of the stroke.` }),
  'sq-friction': qty(fric, 'N', { ideas: ['brake-chain'], level: 'beginner', prompt: `Pad friction μ = ${MU} (model, A11), two pads, clamp ${N(BRAKE.clamp)} N. Total friction on the rotor?`,
    traps: [tr(MU * BRAKE.clamp, 'one-pad'), tr(BRAKE.clamp / MU, 'divided')], hints: Hn('One pad: μ × clamp.', 'Two pads.', `2 × ${MU} × ${N(BRAKE.clamp)}.`), solution: `${Q(fric, 'N')}.` }),
  'sq-torque': qty(BRAKE.torque, 'N·m', { ideas: ['brake-chain'], prompt: `That friction acts ${Math.round(R_PAD * 1000)} mm from the hub (A11, on a 200 mm rotor, F8). The braking torque?`,
    traps: [tr(fric * 0.200, 'diameter-for-radius'), tr(fric / R_PAD, 'divided')], hints: Hn('τ = rF.', `${Math.round(R_PAD * 1000)} mm = ${N(R_PAD)} m.`, `${N(R_PAD)} × ${N(fric)}.`), solution: `${N(R_PAD)} × ${N(fric)} = ${N(BRAKE.torque)} N·m.` }),
  'sq-tire': qty(S.torque / RW, 'N', { ideas: ['brake-chain'], prompt: `${N(S.torque)} N·m on a wheel of tire radius ${N(RW)} m (F13). The force at the tire?`,
    traps: [tr(S.torque * RW, 'multiplied'), tr(S.torque / C29, 'circumference-for-radius', `Use the radius, ${N(RW)} m.`)], hints: Hn('F = τ ÷ r.', `${N(S.torque)} ÷ ${N(RW)}.`, 'newtons.'), solution: `${Q(S.torque / RW, 'N')}.` }),
  'sq-decel': qty(S.tire / MASS, 'm/s²', { ideas: ['brake-chain'], prompt: `${S.tire} N slows ${MASS} kg (model). Its deceleration?`,
    traps: [tr(S.tire / MASS / G, 'g-for-ms2', 'That’s in g’s. The question asks m/s².'), tr(S.tire * MASS / 1000, 'multiplied')], hints: Hn('a = F ÷ m.', `${S.tire} ÷ ${MASS}.`, 'm/s².'), solution: `${Q(S.tire / MASS, 'm/s²')} (${N(S.tire / MASS / G)} g).` }),
  'sq-po': choice(`${N(BRAKE.decel)} m/s² is ${N(BRAKE.decel / G)} g. NIST’s 1975 test bicycles pitched over at about 0.70 g (F14). What does that say about the brake?`, 'The hydraulics can make more force than the rider’s balance can use: the limit is pitch-over or grip, not the brake',
    [['the brake is too weak to stop a bike', 'The brake can out-squeeze the tire and the balance.'], ['0.70 g is a target', 'The brake can out-squeeze the tire and the balance. It’s physics, never a target.'], ['bigger pistons always stop faster', 'The brake can out-squeeze the tire and the balance.']],
    { ideas: ['brake-chain'], level: 'advanced', hints: Hn(`Compare ${N(BRAKE.decel / G)} and 0.70.`, 'A harder squeeze makes more force.', 'What stops the bike first?'), solution: 'Force multiplication isn’t the limit.' }),
  'sq-220': qty(t220 / RW, 'N', { ideas: ['brake-chain'], level: 'advanced', prompt: `Same ${N(fric)} N of friction on a 220 mm rotor (F8, F9), pads ${Math.round(R_PAD_220 * 1000)} mm from the hub (model). Force at the tire?`,
    traps: [tr(BRAKE.tireForce, 'same-value'), tr(fric * 0.110 / RW, 'rotor-edge', 'Use the pads’ radius, 100 mm, not the rotor’s edge.')], hints: Hn(`τ = ${N(R_PAD_220)} × ${N(fric)}.`, `÷ ${N(RW)}.`, 'N.'), solution: `${N(t220)} N·m → ${Q(t220 / RW, 'N')}.` }),
  'kc-sq-1': qty(hydraulicForce(50, Math.sqrt(10), Math.sqrt(40)), 'N', { ideas: ['hydraulic-advantage'], level: 'beginner', prompt: '50 N on a 10 cm² piston; the output piston is 40 cm². Output force?', traps: [tr(50 * 10 / 40, 'ratio-upside-down')],
    hints: Hn('F_out = F_in × A_out ÷ A_in.', '50 × 40 ÷ 10.', 'newtons.'), solution: '50 × 40 ÷ 10 = 200 N.' }),
  'kc-sq-2': num(3 ** 2, { ideas: ['hydraulic-advantage'], level: 'beginner', prompt: 'The output piston is 3 × the diameter of the input. Area ratio? (Type the number.)', traps: [tr(3, 'diameter-ratio')],
    hints: Hn('Area goes with diameter squared.', '3².', 'A number.'), solution: '3² = 9.' }),
  'kc-sq-3': qty(300 / 50 * 1000, 'kPa', { ideas: ['pascal'], level: 'beginner', prompt: '300 N on 50 mm². Pressure?', show: '6.00 MPa', traps: [tr(300 * 50 / 1000, 'multiplied')],
    hints: Hn('P = F ÷ A.', '300 ÷ 50 N/mm².', 'N/mm² = MPa.'), solution: '300 ÷ 50 = 6 N/mm² = 6.00 MPa.' }),
  'kc-sq-4': qty(12 / 6, 'mm', { ideas: ['piston-travel'], level: 'beginner', prompt: 'The master piston moves 12 mm; the caliper pistons have 6 × its area in all. Each moves…', traps: [tr(12 * 6, 'ratio-upside-down')],
    hints: Hn('Volume in = volume out.', '6 × the area, 1/6 the distance.', '12 ÷ 6.'), solution: '12 ÷ 6 = 2.00 mm.' })
};

// ================================================================ Lesson 3: The Lift
const tV = nasaTemperature(H_VAL), dT = 0.00649 * H_VAL, rgh100 = RHO_AIR * G * 100 / 1000, rghLong = RHO_AIR * G * DROP / 1000, tank = RHO_WATER * G * TANK / 1000;
const Bt = BOLTS.ti, Bf = BOLTS.fe, vTi = volumeFromWeighing(Bt.air, Bt.water, RHO_W), vFe = volumeFromWeighing(Bf.air, Bf.water, RHO_W);
const L3 = {
  'lf-t-valley': num(tV, { ideas: ['altitude'], level: 'beginner', label: 'Your answer (°C, as a number)', prompt: `NASA’s model: T = 15.04 − 0.00649h (F3). The temperature at the valley, ${H_VAL} m, in °C? (Type the number.)`,
    traps: [tr(15.04 + dT, 'added', 'Higher is colder: subtract.'), tr(dT, 'forgot-start', 'Start from 15.04.')], hints: Hn(`h = ${H_VAL}.`, `0.00649 × ${H_VAL} = ${N(dT)}.`, 'Subtract.'), solution: `15.04 − ${N(dT)} = ${N(tV)} °C.` }),
  'lf-p-valley': qty(pV, 'kPa', { ideas: ['altitude'], prompt: `p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 kPa (F3). At ${H_VAL} m (T = ${N2(tV)} °C)?`,
    traps: [tr(101.29, 'sea-level', 'That’s sea level.')], hints: Hn(`T + 273.1 = ${N(tV + 273.1)}.`, '÷ 288.08, then ^5.256.', '× 101.29.'), solution: `${N2(pV)} kPa.` }),
  'lf-p-top': qty(pT, 'kPa', { ideas: ['altitude'], prompt: `The same at the start, ${N(H_TOP)} m?`,
    traps: [tr(pV, 'same-value'), tr(101.29, 'sea-level')], hints: Hn(`T first: 15.04 − 0.00649 × ${H_TOP}.`, `${N2(nasaTemperature(H_TOP))} °C.`, 'Then p.'), solution: `${N2(pT)} kPa.` }),
  'lf-drop': qty(pV - pT, 'kPa', { ideas: ['altitude'], level: 'beginner', prompt: 'How much lower is the air pressure at the start than at the valley?',
    traps: [tr(pV + pT, 'added')], hints: Hn('Subtract.', `${N2(pV)} − ${N2(pT)}.`, 'kPa.'), solution: `${N2(pV - pT)} kPa (${N(((pV - pT) / PSI_KPA))} psi).` }),
  'lf-why': choice('Why is the air pressure lower at the start?', 'There’s less air above, pushing down', [['it’s colder', 'Air pressure is the weight of the air above.'], ['the glacier pulls air down', 'Air pressure is the weight of the air above.'], ['the wind is faster', 'Air pressure is the weight of the air above.']],
    { ideas: ['altitude'], level: 'beginner', hints: Hn('What makes air pressure?', 'The weight of air above.', 'Higher: less above.'), solution: 'Less air above.' }),
  'lf-abs': qty(SET + S.pValley, 'kPa', { ideas: ['altitude'], prompt: `The tire is set to ${N(SET)} kPa gauge in the valley, where the air is ${N(S.pValley)} kPa. The absolute pressure inside?`,
    traps: [tr(SET - S.pValley, 'subtracted'), tr(SET, 'same-value')], hints: Hn('Absolute = gauge + air.', `${N(SET)} + ${N(S.pValley)}.`, 'kPa.'), solution: `${N(SET + S.pValley)} kPa.` }),
  'lf-top-gauge': qty(S.abs - S.pTop, 'kPa', { ideas: ['altitude'], level: 'advanced', prompt: `On the lift the tire’s absolute pressure stays ${N(S.abs)} kPa (A7). At the top the air is ${N(S.pTop)} kPa. What does the gauge read?`,
    traps: [tr(SET, 'same-value', 'The air outside changed.'), tr(SET - (pV - pT), 'wrong-direction', 'Less air outside means a higher gauge.'), tr(S.abs, 'absolute-for-gauge')],
    hints: Hn('Gauge = absolute − air.', `${N(S.abs)} − ${N(S.pTop)}.`, 'kPa.'), solution: `${N(S.abs - S.pTop)} kPa.` }),
  'lf-top-bar': num(TIRE.top / BAR_KPA, { ideas: ['altitude'], label: 'Your answer (bar, as a number)', prompt: `${N1(TIRE.top)} kPa in bar? (Type the number.)`,
    traps: [tr(TIRE.top, 'kpa-for-bar'), tr(SET_BAR, 'same-value')], hints: Hn('÷ 100.', `${N1(TIRE.top)} ÷ 100.`, 'bar.'), solution: `${N(TIRE.top / BAR_KPA)} bar: ${T0}’s reading.` }),
  'lf-cold': choice(`NASA’s model puts the start about ${Math.round(tV - nasaTemperature(H_TOP))} °C colder than the valley. What does this lesson’s model leave out?`, 'Cooling would lower the tire’s pressure a little; this model holds the temperature fixed (gas laws, Unit 9)',
    [['the cold has no effect on air', 'The model holds temperature fixed; Unit 9 adds it.'], ['the cold makes the gauge read 0', 'The model holds temperature fixed; Unit 9 adds it.'], ['the tire freezes solid', 'The model holds temperature fixed; Unit 9 adds it.']],
    { ideas: ['altitude'], level: 'advanced', hints: Hn('Look at A7.', 'What does cold do to trapped air?', 'It’s next unit’s topic.'), solution: 'Temperature is held fixed.' }),
  'lf-rhogh': qty(rgh100, 'kPa', { ideas: ['pressure-depth'], prompt: `Air near the valley is about ${RHO_AIR} kg/m³ (A8). By ρgh, how much does the pressure change over 100 m?`,
    traps: [tr(RHO_AIR * 100 / 1000, 'forgot-g'), tr(rgh100 * 1000, 'pa-for-kpa')], hints: Hn('ρgh in Pa.', `${RHO_AIR} × ${G} × 100.`, '÷ 1000 for kPa.'), solution: `${N(rgh100 * 1000)} Pa = ${Q(rgh100, 'kPa')} (NASA’s model: ${N(pV - nasaPressure(H_VAL + 100))}).` }),
  'lf-rhogh-long': qty(rghLong, 'kPa', { ideas: ['pressure-depth'], level: 'advanced', prompt: `The same ρgh over the whole ${N(DROP)} m from the valley to the start?`,
    traps: [tr(pV - pT, 'model-for-rhogh', 'That’s NASA’s model. Use ρgh.'), tr(RHO_AIR * G * H_TOP / 1000, 'wrong-height', `Use the climb, ${N(DROP)} m.`)], hints: Hn(`h = ${H_TOP} − ${H_VAL}.`, `${RHO_AIR} × ${G} × ${DROP}.`, 'kPa.'), solution: `${Q(rghLong, 'kPa')}, more than the model’s ${N1(pV - pT)}.` }),
  'lf-limit': choice('ρgh overshoots NASA’s model across the whole climb. Why?', 'The air thins as you go up, so ρ isn’t constant', [['g changes a lot', 'ρgh needs a constant density.'], ['the glacier is cold', 'ρgh needs a constant density.'], ['ρgh only works upward', 'ρgh needs a constant density.']],
    { ideas: ['pressure-depth'], level: 'advanced', hints: Hn('Which number in ρgh did we hold fixed?', `Is the air at ${N(H_TOP)} m as dense?`, 'Less dense: less pressure per metre.'), solution: 'ρ isn’t constant in air.' }),
  'lf-tank': qty(tank, 'kPa', { ideas: ['pressure-depth'], level: 'beginner', prompt: `The team’s pit water tank is ${N2(TANK)} m deep (model; water ${RHO_WATER} kg/m³). The water’s pressure at the bottom?`,
    traps: [tr(RHO_WATER * TANK / 1000, 'forgot-g'), tr(tank * 1000, 'pa-for-kpa')], hints: Hn('ρgh.', `${RHO_WATER} × ${G} × ${N2(TANK)}.`, 'Pa → kPa.'), solution: `${N(tank * 1000)} Pa = ${Q(tank, 'kPa')}.` }),
  'lf-tank-abs': qty(pV + S.tank, 'kPa', { ideas: ['pressure-depth'], prompt: `At the valley (${N(S.pValley)} kPa), the absolute pressure at the bottom of the tank?`,
    traps: [tr(S.tank, 'gauge-for-absolute', 'Add the air above the water.'), tr(ATM_KPA + S.tank, 'sea-level', 'Use the valley’s air.')], hints: Hn('P = P₀ + ρgh.', `${N(S.pValley)} + ${N(S.tank)}.`, 'kPa.'), solution: `${N2(pV + S.tank)} kPa.` }),
  'lf-buoy-v': qty(vTi, 'cm³', { ideas: ['buoyancy'], level: 'beginner', prompt: `A bolt from the parts box weighs ${N2(Bt.air)} g in air and ${N2(Bt.water)} g hanging in water. Water is ${N2(RHO_W)} g/cm³ (A9). The bolt’s volume?`,
    traps: [tr(Bt.air, 'air-mass'), tr(Bt.water, 'apparent-mass')], hints: Hn('The difference is the water moved aside.', `${N2(Bt.air)} − ${N2(Bt.water)} g.`, '1 g of water = 1 cm³.'), solution: `${Q(vTi, 'cm³')}.` }),
  'lf-buoy-rho': qty(densityFromWeighing(Bt.air, Bt.water, RHO_W), 'g/cm³', { ideas: ['buoyancy'], prompt: 'The bolt’s density?',
    traps: [tr(Bt.water / vTi, 'apparent-mass', 'Use the mass in air.'), tr(vTi / Bt.air, 'inverted-rate')], hints: Hn('Mass in air ÷ volume.', `${N2(Bt.air)} ÷ ${N1(vTi)}.`, 'g/cm³.'), solution: `${Q(densityFromWeighing(Bt.air, Bt.water, RHO_W), 'g/cm³')}.` }),
  'lf-which': choice(`NIST’s table (F6): aluminium ${RHO.Al}, titanium ${N(RHO.Ti)}, iron ${RHO.Fe} g/cm³. The bolt is…`, 'titanium', [['aluminium', `${N(densityFromWeighing(Bt.air, Bt.water))} matches titanium.`], ['iron', `${N(densityFromWeighing(Bt.air, Bt.water))} matches titanium.`], ['can’t tell', `${N(densityFromWeighing(Bt.air, Bt.water))} matches titanium.`]],
    { ideas: ['buoyancy'], level: 'beginner', hints: Hn(`Compare ${N(densityFromWeighing(Bt.air, Bt.water))}.`, 'Nearest value.', 'F6.'), solution: 'Titanium (A9 treats it as pure).' }),
  'lf-buoy-f': qty(buoyantForce(vTi, RHO_W), 'N', { ideas: ['buoyancy'], prompt: `The bolt moves ${N1(vTi)} cm³ (${N1(vTi)} g) of water aside. The buoyant force?`,
    traps: [tr(vTi / 1000, 'mass-for-force', '× g for a force.'), tr(vTi * G, 'g-not-kg', `${N1(vTi)} g = ${N(vTi / 1000)} kg.`)], hints: Hn('F = weight of the water.', `${N(vTi / 1000)} kg × ${G}.`, 'newtons.'), solution: `${Q(buoyantForce(vTi, RHO_W), 'N')}.` }),
  'lf-steel': qty(densityFromWeighing(Bf.air, Bf.water, RHO_W), 'g/cm³', { ideas: ['buoyancy'], level: 'advanced', prompt: `A second bolt: ${N1(Bf.air)} g in air, ${N1(Bf.water)} g in water. Its density?`,
    traps: [tr(Bf.water / vFe, 'apparent-mass'), tr(vFe / Bf.air, 'inverted-rate')], hints: Hn(`Volume = ${N1(Bf.air)} − ${N1(Bf.water)}.`, `${N1(vFe)} cm³.`, `${N1(Bf.air)} ÷ ${N1(vFe)}.`), solution: `${Q(densityFromWeighing(Bf.air, Bf.water, RHO_W), 'g/cm³')}: iron or steel (F6).` }),
  'kc-lf-1': qty(toAbsolute(150, 80.0), 'kPa', { ideas: ['altitude'], level: 'beginner', prompt: 'Gauge 150 kPa where the air is 80.0 kPa. Absolute?', traps: [tr(150 - 80, 'subtracted')],
    hints: Hn('Absolute = gauge + air.', '150 + 80.0.', 'kPa.'), solution: '150 + 80.0 = 230 kPa.' }),
  'kc-lf-2': qty(pressureAtDepth(0, RHO_WATER, 2.0), 'kPa', { ideas: ['pressure-depth'], level: 'beginner', prompt: `2.0 m of water (${RHO_WATER} kg/m³). ρgh?`, traps: [tr(2.0, 'forgot-g')],
    hints: Hn('ρ × g × h.', `${RHO_WATER} × ${G} × 2.0.`, 'Pa → kPa.'), solution: `${Q(pressureAtDepth(0, RHO_WATER, 2.0), 'kPa')}.` }),
  'kc-lf-3': qty(buoyantForce(50, RHO_W), 'N', { ideas: ['buoyancy'], level: 'beginner', prompt: 'A part moves 50.0 g of water aside. Buoyant force?', traps: [tr(0.050, 'mass-for-force')],
    hints: Hn('Weight of the water.', `0.050 kg × ${G}.`, 'newtons.'), solution: `${Q(buoyantForce(50, RHO_W), 'N')}.` }),
  'kc-lf-4': choice('A tire set at the start is ridden down to the valley. Its gauge reads…', 'lower at the bottom', [['higher', 'More air outside: a lower gauge.'], ['the same', 'More air outside: a lower gauge.'], ['zero', 'More air outside: a lower gauge.']],
    { ideas: ['altitude'], level: 'beginner', hints: Hn('Gauge = inside − outside.', 'The outside air rises on the way down.', 'Inside stays the same.'), solution: 'The outside air rises, so the gauge drops.' })
};

// ================================================================ Lesson 4: The Fork
const kRatio = S.ratio, aP3 = 3 * circleArea(D_PORT);
const L4 = {
  'fk-piston-a': qty(aP, 'mm²', { ideas: ['continuity'], level: 'beginner', prompt: `The model damper’s piston is ${D_PISTON} mm across (A13). Its area?`,
    traps: [tr(circleArea(2 * D_PISTON), 'diameter-for-radius'), tr(PI * D_PISTON, 'circumference-for-area')], hints: Hn(`r = ${D_PISTON / 2} mm.`, `π × ${D_PISTON / 2}².`, 'mm².'), solution: `${Q(aP, 'mm²')}.` }),
  'fk-port-a': qty(aPorts, 'mm²', { ideas: ['continuity'], level: 'beginner', prompt: `Oil leaves through ${PORTS} ports, each ${N1(D_PORT)} mm across. Their total area?`,
    traps: [tr(circleArea(D_PORT), 'one-port'), tr(PORTS * circleArea(2 * D_PORT), 'diameter-for-radius')], hints: Hn(`One port: π × ${N2(D_PORT / 2)}².`, `${PORTS} of them.`, 'mm².'), solution: `${PORTS} × ${N(circleArea(D_PORT))} = ${Q(aPorts, 'mm²')}.` }),
  'fk-ratio': num(ratio, { ideas: ['continuity'], prompt: 'Piston area ÷ total port area? (Type the number.)',
    traps: [tr(1 / ratio, 'ratio-upside-down'), tr(D_PISTON / D_PORT, 'diameter-ratio', 'Areas, not diameters.')], hints: Hn(`${N(aP)} ÷ ${N(aPorts)}.`, 'Big ÷ small.', 'About 28.'), solution: `${N(ratio)}.` }),
  'fk-slow': qty(V_SLOW * kRatio, 'm/s', { ideas: ['damper-flow'], prompt: `The shaft moves at ${N2(V_SLOW)} m/s (a slow push, model). How fast does the oil go through the ports? (ratio ${kRatio})`,
    traps: [tr(V_SLOW / kRatio, 'ratio-upside-down'), tr(V_SLOW, 'same-value')], hints: Hn('A₁v₁ = A₂v₂.', `v₂ = v₁ × ${kRatio}.`, 'm/s.'), solution: `${N2(V_SLOW)} × ${kRatio} = ${Q(V_SLOW * kRatio, 'm/s')} (${N(V_SLOW * ratio)} with the unrounded ratio).` }),
  'fk-fast': qty(V_FAST * kRatio, 'm/s', { ideas: ['damper-flow'], prompt: `A hard hit: ${N1(V_FAST)} m/s at the shaft. The oil’s speed in the ports?`,
    traps: [tr(V_FAST / kRatio, 'ratio-upside-down'), tr(V_FAST * kRatio * PORTS, 'one-port', 'All four ports share the flow.')], hints: Hn('Same ratio.', `${N1(V_FAST)} × ${kRatio}.`, 'm/s.'), solution: `${N1(V_FAST)} × ${kRatio} = ${Q(V_FAST * kRatio, 'm/s')}, about ${Math.round(V_FAST * kRatio * 3.6)} km/h (${N(V_FAST * ratio)} unrounded).` }),
  'fk-q': num(aP * V_FAST * 1000 / 1000, { ideas: ['continuity'], level: 'advanced', label: 'Your answer (cm³ per second, as a number)', prompt: `At ${N1(V_FAST)} m/s, how much oil does the ${N(aP)} mm² piston push per second, in cm³/s? (Type the number.)`,
    traps: [tr(aP * V_FAST * 1000, 'unit-slip', 'That’s mm³/s.'), tr(aPorts * V_FAST, 'wrong-area', 'Use the piston’s area with the piston’s speed.'), tr(circleArea(2 * D_PISTON) * V_FAST, 'diameter-for-radius')],
    hints: Hn('Q = Av.', `${N(aP)} mm² × ${N(V_FAST * 1000)} mm/s.`, '1 cm³ = 1000 mm³.'), solution: `${N(aP * V_FAST * 1000)} mm³/s = ${N(aP * V_FAST)} cm³/s.` }),
  'fk-three': qty(continuitySpeed(aP, V_FAST, aP3), 'm/s', { ideas: ['damper-flow'], level: 'advanced', prompt: `One port is blocked; three stay open. At ${N1(V_FAST)} m/s, the oil’s speed now?`,
    traps: [tr(V_FAST * ratio, 'same-value'), tr(V_FAST * ratio * 3 / 4, 'inverse-flipped', 'Less area, faster oil.')], hints: Hn(`Port area: 3 × ${N(circleArea(D_PORT))}.`, `Ratio ${N(aP)} ÷ ${N(aP3)}.`, `× ${N1(V_FAST)}.`), solution: `${Q(continuitySpeed(aP, V_FAST, aP3), 'm/s')}.` }),
  'fk-viscosity': choice('Viscosity is a fluid’s…', 'resistance to flowing', [['density', 'Viscosity is how much a fluid resists flowing.'], ['temperature', 'Viscosity is how much a fluid resists flowing.'], ['pressure', 'Viscosity is how much a fluid resists flowing.']],
    { ideas: ['viscosity'], level: 'beginner', hints: Hn('Honey vs water.', 'Which pours slower?', 'Not how heavy.'), solution: 'Resistance to flow.' }),
  'fk-thick': choice('Two oils, one much more viscous, through the same port at the same speed. Which needs more pressure behind it?', 'the more viscous oil', [['the thinner oil', 'More resistance to flow takes more push.'], ['the same', 'More resistance to flow takes more push.'], ['neither needs any', 'More resistance to flow takes more push.']],
    { ideas: ['viscosity'], hints: Hn('Viscous: resists flow.', 'More resistance needs more push.', 'Same speed, same port.'), solution: 'The more viscous one.' }),
  'fk-force': choice('F10: “As you increase Velocity, you also increase Force.” Why?', 'A faster shaft forces the oil faster through the same ports, which takes more pressure',
    [['the oil gets heavier', 'Faster oil through the same ports takes more pressure.'], ['the ports grow', 'Faster oil through the same ports takes more pressure.'], ['the spring is stiffer', 'Faster oil through the same ports takes more pressure.']],
    { ideas: ['damper-flow'], hints: Hn('Continuity: faster shaft, faster oil.', 'Faster oil through a small hole needs more push.', 'Pressure × piston area = force.'), solution: 'The ports resist faster flow more.' }),
  'fk-shaft': choice('In a damper, “high speed” means (F11)…', 'the damper shaft moving fast', [['the bike going fast', 'High and low speed refer to the shaft.'], ['the oil being hot', 'High and low speed refer to the shaft.'], ['a fast lap', 'High and low speed refer to the shaft.']],
    { ideas: ['damper-flow'], level: 'beginner', hints: Hn('F11 defines it.', 'Not the bike.', 'The shaft.'), solution: 'The shaft’s speed.' }),
  'fk-orifice': choice('A smaller orifice, at the same pressure, lets through… (F10)', 'less oil', [['more oil', 'The orifice’s size sets how much oil gets through.'], ['the same', 'The orifice’s size sets how much oil gets through.'], ['no oil at all', 'The orifice’s size sets how much oil gets through.']],
    { ideas: ['damper-flow'], level: 'beginner', hints: Hn('F10.', 'Smaller hole.', 'Less gets through.'), solution: 'Less oil.' }),
  'fk-bernoulli': choice('Where the oil speeds up through a port, its pressure is…', 'lower than in the slow oil', [['higher', 'Faster fluid, lower pressure.'], ['the same', 'Faster fluid, lower pressure.'], ['zero', 'Faster fluid, lower pressure.']],
    { ideas: ['bernoulli'], hints: Hn('Bernoulli.', 'Fast flow, low pressure.', 'Along the flow.'), solution: 'Lower.' }),
  'kc-fk-1': qty(continuitySpeed(4.0, 1.5, 1.0), 'm/s', { ideas: ['continuity'], level: 'beginner', prompt: '4.0 cm² at 1.5 m/s into 1.0 cm². Speed?', traps: [tr(1.5 / 4, 'ratio-upside-down')],
    hints: Hn('A₁v₁ = A₂v₂.', '4.0 × 1.5 ÷ 1.0.', 'm/s.'), solution: '4.0 × 1.5 ÷ 1.0 = 6.00 m/s.' }),
  'kc-fk-2': choice('Which flows more slowly: a liquid with high viscosity or low?', 'high viscosity', [['low viscosity', 'High viscosity resists flow.'], ['the same', 'High viscosity resists flow.'], ['it depends only on density', 'High viscosity resists flow.']],
    { ideas: ['viscosity'], level: 'beginner', hints: Hn('Viscosity resists flow.', 'More of it, slower.', 'Honey.'), solution: 'High viscosity.' }),
  'kc-fk-3': qty(continuitySpeed(300, 0.50, 10.0), 'm/s', { ideas: ['continuity'], level: 'beginner', prompt: '300 mm² at 0.50 m/s through 10.0 mm². Speed?', traps: [tr(0.50 * 10 / 300, 'ratio-upside-down')],
    hints: Hn('A₁v₁ = A₂v₂.', '300 × 0.50 ÷ 10.0.', 'm/s.'), solution: '300 × 0.50 ÷ 10.0 = 15.0 m/s.' })
};

// ================================================================ independent practice (A7)
export function gatePractice(n) {
  const [F, P] = pick(P_SG, n, 7), a = contactPatch(F, P);
  return arrange({ brief: `A new load and pressure: ${F} N at ${P} kPa.`, sheet: { patch: [F, P] },
    'p-sg-patch': qty(a, 'cm²', { ideas: ['pressure'], prompt: `${F} N on a tire at ${P} kPa gauge. The model patch (load ÷ gauge pressure), in cm²?`,
      traps: [tr(F / P, 'units-skipped'), tr(F / (P * 1000), 'm2-for-cm2', 'That’s in m². × 10 000 for cm².')], hints: Hn('A = F ÷ P.', `${P} kPa = ${P * 1000} Pa.`, 'm² × 10 000 = cm².'), solution: `${F} ÷ ${P * 1000} = ${N(F / (P * 1000))} m² ≈ ${Q(a, 'cm²')}.` }) }, 'v' + n);
}
export function squeezePractice(n) {
  const [f, L, d] = pick(P_SQ, n, 7), am = circleArea(d), p = f * L / am, c = PER_SIDE * p * aC;
  return arrange({ brief: `A new squeeze: ${f} N (model) on a ${L} : 1 lever, a ${d} mm master piston, two ${D_CALIPER} mm caliper pistons per side.`, sheet: { clamp: [f, L, d] },
    'p-sq-clamp': qty(c, 'N', { ideas: ['hydraulic-advantage'], prompt: `A ${f} N squeeze on a ${L} : 1 lever pushes a ${d} mm master piston; two ${D_CALIPER} mm caliper pistons push each pad. The clamp per side?`,
      traps: [tr(p * aC, 'one-piston'), tr(PER_SIDE * f * L * D_CALIPER / d, 'diameter-ratio'), tr(PER_SIDE * f * aC / am, 'forgot-lever')],
      hints: Hn(`Push: ${f} × ${L} = ${f * L} N.`, `× (${D_CALIPER} ÷ ${d})² per piston.`, '× 2 pistons.'), solution: `${f * L} × ${N(aC / am)} × 2 ≈ ${Q(c, 'N')}.` }) }, 'v' + n);
}
export function liftPractice(n) {
  const [s, h1, h2] = pick(P_LF, n, 7), p1 = nasaPressure(h1), p2 = nasaPressure(h2), g2 = gaugeAfterMove(s * BAR_KPA, p1, p2) / BAR_KPA;
  return arrange({ brief: `A tire set to ${N1(s)} bar at ${h1} m, read at ${h2} m (NASA’s model).`, sheet: { gauge: [s, h1, h2] },
    'p-lf-gauge': num(g2, { ideas: ['altitude'], label: 'Your answer (bar, as a number)', prompt: `A tire set to ${N1(s)} bar gauge at ${h1} m (air ${N2(p1)} kPa) goes up to ${h2} m (air ${N2(p2)} kPa). Its gauge there, in bar? (Type the number.)`,
      traps: [tr((s * BAR_KPA - (p1 - p2)) / BAR_KPA, 'wrong-direction'), tr(s, 'same-value')], hints: Hn('Absolute stays the same.', `${N(s * BAR_KPA)} + ${N2(p1)} − ${N2(p2)} kPa.`, '÷ 100 for bar.'), solution: `${N(s * BAR_KPA + p1 - p2)} kPa ≈ ${N(g2)} bar.` }) }, 'v' + n);
}
export function forkPractice(n) {
  const [d, k, v] = pick(P_FK, n, 7), r = circleArea(d) / (k * circleArea(D_PORT)), u = v * r;
  return arrange({ brief: `A new damper: a ${d} mm piston, ${k} ports of ${N1(D_PORT)} mm, the shaft at ${N1(v)} m/s.`, sheet: { flow: [d, k, v] },
    'p-fk-flow': qty(u, 'm/s', { ideas: ['continuity'], prompt: `A ${d} mm piston at ${N1(v)} m/s pushes oil through ${k} ports, each ${N1(D_PORT)} mm across. The oil’s speed in the ports?`,
      traps: [tr(v / r, 'ratio-upside-down'), tr(u * k, 'one-port')], hints: Hn('A₁v₁ = A₂v₂.', `Area ratio: ${d}² ÷ (${k} × ${N1(D_PORT)}²).`, `Multiply the ratio by ${N1(v)} m/s.`), solution: `${N1(v)} × ${N(r)} ≈ ${Q(u, 'm/s')}.` }) }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Pressure Sheet
const SAVED = `(Saved for your tutor and printed on the ${STORY.report}.)`;
export const WRITTEN = {
  'sg-write': { skills: ['gauge-absolute'], label: 'What the gauge says (Lesson 1)', prompt: `${T0} asks: “The gauge says ${N2(SET_BAR)} bar. Is that how hard the air inside pushes?” Explain gauge and absolute pressure, and one thing the patch estimate leaves out. ${SAVED}`,
    sample: `Not quite. A gauge reads how far the inside is above the air outside. The air inside pushes with ${N2(SET_BAR)} bar plus the outside air, about 1 bar more at sea level: that’s the absolute pressure. The patch estimate, load ÷ gauge pressure, leaves out the tire itself: its casing, type and width change the patch too (F12).` },
  'sq-write': { skills: ['pascal'], label: 'How a squeeze stops the bike (Lesson 2)', prompt: `${T0} asked: “How does a two-finger squeeze stop a rider and a bike?” Follow the force from finger to tire, and say what the brake gives up for that force. ${SAVED}`,
    sample: `The lever multiplies ${FINGER} N by ${LEVER} to ${FINGER * LEVER} N on the master piston. The oil carries the same pressure, about ${N(BRAKE.pressureMPa)} MPa, everywhere (Pascal). Each caliper piston has 4 × the area, so 4 × the force, and two push each pad: ${N(BRAKE.clamp)} N of clamp, 32 × the finger. Friction on two pads makes a torque on the rotor and a force at the tire, about ${N(BRAKE.tireForce)} N. The price is travel: the pads move only 1/16 as far as the master piston.` },
  'lf-write': { skills: ['altitude'], label: 'The tire on the lift (Lesson 3)', prompt: `${T0} asked: “${N(TIRE.top / BAR_KPA)} bar at the top, and nobody touched it. Which is right, the gauge or me?” Explain. ${SAVED}`,
    sample: `Both. The tire is sealed, so its absolute pressure didn’t change. But a gauge reads inside minus outside, and the air outside is about ${N(pV - pT)} kPa lower at the start (NASA’s model). So the gauge reads ${N(pV - pT)} kPa more: ${N(TIRE.top)} kPa instead of ${N(SET)}. On the way down it falls back.` },
  'fk-write': { skills: ['bernoulli'], label: 'Why a faster hit pushes back (Lesson 4)', prompt: `${T0} asked: “Why does a faster hit push back harder?” Explain with continuity, and say where the oil’s pressure is lowest. ${SAVED}`,
    sample: `The piston pushes oil through ports with about 1/${Math.round(ratio)} of its area, so the oil goes about ${Math.round(ratio)} × faster (A₁v₁ = A₂v₂). Push the shaft faster and the oil has to rush faster through the same ports, which takes more pressure behind the piston, so more force (F10). The oil’s pressure is lowest where it moves fastest, in the ports (Bernoulli).` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'gate', n: 1, title: 'Density and Pressure', short: 'Density and Pressure', minutes: '35', focus: 'Density and Pressure', badge: 'Density and Pressure', blurb: 'The tire’s numbers: pressure as force over area, the contact patch, kPa, bar and psi, gauge and absolute pressure, and the densities in the parts box.', graded: Object.keys(L1) },
  { id: 'squeeze', n: 2, title: 'Pascal’s Principle and Hydraulic Brakes', short: 'Pascal’s Principle and Hydraulic Brakes', minutes: '35', focus: 'Pascal’s Principle and Hydraulic Brakes', badge: 'Pascal’s Principle and Hydraulic Brakes', blurb: 'How a two-finger squeeze stops a bike: Pascal’s principle, piston areas, the force–travel trade-off, and the brake chain from lever to tire.', graded: Object.keys(L2) },
  { id: 'lift', n: 3, title: 'Fluid Statics, Altitude, and Buoyancy', short: 'Fluid Statics, Altitude, and Buoyancy', minutes: '35', focus: 'Fluid Statics, Altitude, and Buoyancy', badge: 'Fluid Statics, Altitude, and Buoyancy', blurb: 'Why the tire gauge climbs on the cable car: air pressure with altitude, P = P₀ + ρgh and its limits, and Archimedes in the parts box.', graded: Object.keys(L3) },
  { id: 'fork', n: 4, title: 'Fluid Flow and Damping', short: 'Fluid Flow and Damping', minutes: '35', focus: 'Fluid Flow and Damping', badge: 'Fluid Flow and Damping', blurb: 'Oil through a damper’s ports: continuity, viscosity, why a faster hit pushes back harder, and Bernoulli without numbers.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  gate: { ids: ['p-sg-patch'], questions: gatePractice, count: P_SG.length, button: 'New tire', note: 'A new load and pressure: the patch table.' },
  squeeze: { ids: ['p-sq-clamp'], questions: squeezePractice, count: P_SQ.length, button: 'New squeeze', note: 'A new finger force, lever and master piston: the clamp table.' },
  lift: { ids: ['p-lf-gauge'], questions: liftPractice, count: P_LF.length, button: 'New lift', note: 'A new setting and two altitudes: the lift table.' },
  fork: { ids: ['p-fk-flow'], questions: forkPractice, count: P_FK.length, button: 'New damper', note: 'A new piston, ports and shaft speed: the port table.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-sg-units', 'f-sg-patch', 'f-sg-density', 'f-sq-force', 'f-sq-travel', 'f-sq-chain', 'f-lf-gauge', 'f-lf-depth', 'f-lf-buoy', 'f-fk-cont', 'f-fk-port', 'f-fk-bern'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-sg-units': ['pressure-units'], 'f-sg-patch': ['pressure'], 'f-sg-density': ['density'],
  'f-sq-force': ['hydraulic-advantage'], 'f-sq-travel': ['piston-travel'], 'f-sq-chain': ['brake-chain'],
  'f-lf-gauge': ['altitude'], 'f-lf-depth': ['pressure-depth'], 'f-lf-buoy': ['buoyancy'],
  'f-fk-cont': ['continuity'], 'f-fk-port': ['damper-flow'], 'f-fk-bern': ['bernoulli']
};
const FINAL_LEVEL = { 'f-sg-units': 'beginner', 'f-sg-patch': 'intermediate', 'f-sg-density': 'beginner', 'f-sq-force': 'intermediate', 'f-sq-travel': 'intermediate', 'f-sq-chain': 'advanced',
  'f-lf-gauge': 'intermediate', 'f-lf-depth': 'intermediate', 'f-lf-buoy': 'advanced', 'f-fk-cont': 'beginner', 'f-fk-port': 'intermediate', 'f-fk-bern': 'intermediate' };
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { sg: 1, sq: 2, lf: 3, fk: 4 }[id.split('-')[1]]]));
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]]. Units: null for a plain number.
export function finalKeys(X) {
  const u = X['f-sg-units'], p = X['f-sg-patch'], dn = X['f-sg-density'], f = X['f-sq-force'], t = X['f-sq-travel'], c = X['f-sq-chain'], g = X['f-lf-gauge'], d = X['f-lf-depth'], b = X['f-lf-buoy'], ct = X['f-fk-cont'], po = X['f-fk-port'];
  const chain = r => PADS * MU * c.C * r / 1000;
  return {
    'f-sg-units': [u.bar * BAR_KPA / PSI_KPA, null, [[u.bar * BAR_KPA * PSI_KPA, 'inverted-conversion'], [u.bar * BAR_KPA, 'kpa-for-psi']]],
    'f-sg-patch': [contactPatch(p.F, p.P), 'cm²', [[p.F / p.P, 'units-skipped'], [p.F * p.P / 1000, 'multiplied']]],
    'f-sg-density': [density(dn.m, dn.V), 'g/cm³', [[dn.V / dn.m, 'inverted-rate'], [dn.m * dn.V, 'multiplied']]],
    'f-sq-force': [hydraulicForce(f.F, f.dm, f.dc), 'N', [[f.F * f.dc / f.dm, 'diameter-ratio'], [hydraulicForce(f.F, f.dc, f.dm), 'ratio-upside-down']]],
    'f-sq-travel': [pistonTravel(t.s, t.dm, t.dc, t.n), 'mm', [[pistonTravel(t.s, t.dm, t.dc, 1), 'one-piston'], [t.s * t.n * t.dc ** 2 / t.dm ** 2, 'ratio-upside-down']]],
    'f-sq-chain': [chain(c.r) / RW, 'N', [[chain(c.r) / PADS / RW, 'one-pad'], [chain(c.r) * RW, 'multiplied']]],
    'f-lf-gauge': [gaugeAfterMove(g.g, g.p1, g.p2), 'kPa', [[g.g - g.p1 + g.p2, 'wrong-direction'], [g.g + g.p1, 'absolute-for-gauge']]],
    'f-lf-depth': [pressureAtDepth(d.p0, RHO_WATER, d.h), 'kPa', [[pressureAtDepth(0, RHO_WATER, d.h), 'gauge-for-absolute'], [d.p0 + d.h, 'forgot-g']]],
    'f-lf-buoy': [densityFromWeighing(b.m, b.m2, RHO_W), 'g/cm³', [[b.m2 / (b.m - b.m2), 'apparent-mass'], [(b.m - b.m2) / b.m, 'inverted-rate']]],
    'f-fk-cont': [continuitySpeed(ct.A1, ct.v1, ct.A2), 'm/s', [[ct.v1 * ct.A2 / ct.A1, 'ratio-upside-down'], [ct.v1, 'same-value']]],
    'f-fk-port': [po.v * po.d ** 2 / (po.n * po.dp ** 2), 'm/s', [[po.v * po.d ** 2 / po.dp ** 2, 'one-port'], [po.v * po.d / (po.n * po.dp), 'diameter-ratio']]]
  };
}
// f-fk-bern: a different flow each round, the same idea (A7).
const BERN = {
  port: 'Oil leaves a damper’s piston through a small port. Where is its pressure lowest?',
  hose: 'Brake fluid flows along a hose that narrows at a fitting. Where is its pressure lowest?',
  back: 'Air flows over a rider’s back, faster over the top of the curve than beside it. Where is the air’s pressure lowest?',
  thumb: 'A pit crew member puts a thumb over the end of a water hose, so the water leaves faster. Where is the water’s pressure lowest?'
};
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), U = id => Q(K[id][0], K[id][1]);
  const F = (id, prompt, hints, solution, extra = {}) => { const [v, unit, traps] = K[id], o = { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id], prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)), ...extra }; return unit ? qty(v, unit, o) : num(v, o); };
  const u = X['f-sg-units'], p = X['f-sg-patch'], dn = X['f-sg-density'], f = X['f-sq-force'], t = X['f-sq-travel'], c = X['f-sq-chain'], g = X['f-lf-gauge'], d = X['f-lf-depth'], b = X['f-lf-buoy'], ct = X['f-fk-cont'], po = X['f-fk-port'];
  return arrange({
    brief: `Round ${X.id}: new numbers for the ${STORY.report}. Type each answer with its unit, to three significant figures where it isn’t exact. Conversions asked “as a number” are plain numbers.`,
    round: X,
    'f-sg-units': F('f-sg-units', `A gauge reads ${N2(u.bar)} bar. In psi? (Type the number.)`, Hn('Bar → kPa: × 100.', '÷ 6.895 for psi.', `${N(u.bar * 100)} ÷ 6.895.`), `${N(u.bar * 100)} ÷ 6.895 ≈ ${N(K['f-sg-units'][0])} psi.`, { label: 'Your answer (psi, as a number)' }),
    'f-sg-patch': F('f-sg-patch', `${p.F} N at ${p.P} kPa gauge. The model patch?`, Hn('A = F ÷ P.', `${p.P} kPa = ${p.P * 1000} Pa.`, '× 10 000 for cm².'), `${p.F} ÷ ${p.P * 1000} m² ≈ ${U('f-sg-patch')}.`),
    'f-sg-density': F('f-sg-density', `A part: ${N1(dn.m)} g, ${N2(dn.V)} cm³. Its density?`, Hn('ρ = m ÷ V.', `${N1(dn.m)} ÷ ${N2(dn.V)}.`, 'g/cm³.'), `${N1(dn.m)} ÷ ${N2(dn.V)} ≈ ${U('f-sg-density')}.`),
    'f-sq-force': F('f-sq-force', `${f.F} N on a ${f.dm} mm piston; the output piston is ${f.dc} mm. Output force?`, Hn('Same pressure on both.', `Area ratio (${f.dc} ÷ ${f.dm})².`, `${f.F} × ${N((f.dc / f.dm) ** 2)}.`), `${f.F} × ${N((f.dc / f.dm) ** 2)} = ${U('f-sq-force')}.`),
    'f-sq-travel': F('f-sq-travel', `A ${t.dm} mm master piston moves ${N1(t.s)} mm; ${t.n} caliper pistons of ${t.dc} mm share the oil. How far does each move?`, Hn('Volume in = volume out.', `${t.dm}² × ${N1(t.s)} = ${t.n} × ${t.dc}² × s.`, 'Solve for s.'), `${N1(t.s)} × ${t.dm}² ÷ (${t.n} × ${t.dc}²) = ${U('f-sq-travel')}.`),
    'f-sq-chain': F('f-sq-chain', `Clamp ${c.C} N per side, μ ${MU} (model), two pads at ${c.r} mm from the hub, tire radius ${N(RW)} m. Force at the tire?`, Hn(`Friction: 2 × ${MU} × ${c.C}.`, `× ${N(c.r / 1000)} m for the torque.`, `÷ ${N(RW)} m.`), `${N(PADS * MU * c.C)} N × ${N(c.r / 1000)} = ${N(PADS * MU * c.C * c.r / 1000)} N·m → ${U('f-sq-chain')}.`),
    'f-lf-gauge': F('f-lf-gauge', `A sealed tire set to ${g.g} kPa gauge where the air is ${N1(g.p1)} kPa is read where the air is ${N1(g.p2)} kPa. Its gauge?`, Hn('Absolute stays the same.', `${g.g} + ${N1(g.p1)} = ${N1(g.g + g.p1)} absolute.`, `− ${N1(g.p2)}.`), `${N1(g.g + g.p1)} − ${N1(g.p2)} = ${U('f-lf-gauge')}.`),
    'f-lf-depth': F('f-lf-depth', `${N2(d.h)} m of water (${RHO_WATER} kg/m³) under air at ${N1(d.p0)} kPa. Absolute pressure at the bottom?`, Hn('P = P₀ + ρgh.', `ρgh = ${RHO_WATER} × ${G} × ${N2(d.h)} Pa.`, `+ ${N1(d.p0)} kPa.`), `${N1(d.p0)} + ${N(RHO_WATER * G * d.h / 1000)} = ${U('f-lf-depth')}.`),
    'f-lf-buoy': F('f-lf-buoy', `A part weighs ${N1(b.m)} g in air and ${N1(b.m2)} g hanging in water (${N2(RHO_W)} g/cm³). Its density?`, Hn('Volume = mass lost in water.', `${N1(b.m)} − ${N1(b.m2)} = ${N1(b.m - b.m2)} cm³.`, `${N1(b.m)} ÷ ${N1(b.m - b.m2)}.`), `${N1(b.m)} ÷ ${N1(b.m - b.m2)} ≈ ${U('f-lf-buoy')}.`),
    'f-fk-cont': F('f-fk-cont', `Oil at ${N2(ct.v1)} m/s through ${N1(ct.A1)} cm² flows into ${N2(ct.A2)} cm². Its speed there?`, Hn('A₁v₁ = A₂v₂.', `${N1(ct.A1)} × ${N2(ct.v1)} ÷ ${N2(ct.A2)}.`, 'm/s.'), `${U('f-fk-cont')}.`),
    'f-fk-port': F('f-fk-port', `A ${po.d} mm piston moves at ${N2(po.v)} m/s, pushing oil through ${po.n} ports of ${N1(po.dp)} mm. The oil’s speed in the ports?`, Hn('Areas go as diameter squared.', `Ratio: ${po.d}² ÷ (${po.n} × ${N1(po.dp)}²).`, `Multiply the ratio by ${N2(po.v)} m/s.`), `${N2(po.v)} × ${N(po.d ** 2 / (po.n * po.dp ** 2))} ≈ ${U('f-fk-port')}.`),
    'f-fk-bern': choice(BERN[X['f-fk-bern']], 'where the flow is fastest', [['where the flow is slowest', 'Faster fluid, lower pressure.'], ['the same everywhere', 'Faster fluid, lower pressure.'], ['where the flow is widest', 'Faster fluid, lower pressure.']],
      { ideas: FINAL_SKILLS['f-fk-bern'], level: FINAL_LEVEL['f-fk-bern'], hints: Hn('Bernoulli.', 'Where does it speed up?', 'Fast flow, low pressure.'), solution: 'Where the flow is fastest, the pressure is lowest.' })
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r2 = 1; r2 <= FINAL_SETS.length; r2++) { const X = finalQuestions(r2); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

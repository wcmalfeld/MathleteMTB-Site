// Float: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers are quantities (the kit's quantity
// ask type, lesson-kit/quantity.js): typed with a unit ("7.12 kPa"), accepted
// within ±1% (at least ±0.01) in any unit of the right kind (kPa, Pa, MPa,
// bar, psi, N/mm² and kgf/cm² are one kind); a bare number is explained and
// not counted, a unit of the wrong kind is marked wrong. Plain conversions,
// ratios, counts, percentages and the NASA temperature are plain numbers;
// ai-ksc has its own ±1% window (A7). Where a prompt shows a rounded model
// value, the key is computed from the value shown (A7). Practice sheets and
// the final's rounds are built from the same model functions with new
// numbers. Levels: Foundation, Application, Challenge (stored as beginner,
// intermediate, advanced). The tests (scripts/test-float.mjs) recompute every
// value. Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import { G, BAR_KPA, PSI_KPA, KGF_CM2_KPA, circleArea, pressure, density, voidFraction, submergedFraction, toAbsolute, nasaTemperature, nasaPressure,
  pressureAtDepth, hydraulicForce, pistonTravel, holdPressure, continuitySpeed, CREW, RHO, CORE_V, CORE_M, W, FEET, footArea, CAT, CAT_W, CAT_A, CAT_P,
  BLADE, BLADE_W, HOLD_P, PUMP_F, OIL, STROKES, LINE, COLUMN, AIR_BASE, AIR_TOP, PUMP_BAR, SKIER_V, GUN, Q_M3S, A_HOSE, A_NOZ, V_HOSE, V_NOZ, DAMP, DAMP_RATIO,
  buoy, topGauge, nozzleSpeed, N, C, Q, pick, P_AI, P_BL, P_LN, P_SQ, ROUNDS } from './model.js';
// “an 80 mm cylinder”, “an 18 m…”: the article goes with how the number is said (spec: “an” before 8, 11 and 18).
export const an = x => (/^(8|1[18](?!\d)|18\d\d(?!\d))/.test(String(x)) ? 'an' : 'a');
export const An = x => (an(x) === 'an' ? 'An' : 'A');

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['kgf/cm²', ' kilogram-force per square centimetre'], ['kg/m³', ' kilograms per cubic metre'], ['g/cm³', ' grams per cubic centimetre'], ['N/mm²', ' newtons per square millimetre'], ['m³/s', ' cubic metres per second'],
  ['L/min', ' litres per minute'], ['L/s', ' litres per second'], ['m/s²', ' metres per second squared'], ['m/s', ' metres per second'], ['mm²', ' square millimetres'], ['cm²', ' square centimetres'], ['m²', ' square metres'], ['mm³', ' cubic millimetres'], ['m³', ' cubic metres'],
  ['ρ_snow', 'rho snow'], ['ρ_ice', 'rho ice'], ['ρ_water', 'rho water'], ['ρ_body', 'rho body'], ['ρ_fluid', 'rho fluid'], ['A_out', 'A out'], ['A_in', 'A in'], ['F_out', 'F out'], ['F_in', 'F in'], ['P₀', 'P nought'],
  ['A₁', 'A 1'], ['A₂', 'A 2'], ['v₁', 'v 1'], ['v₂', 'v 2'], ['d₁', 'd 1'], ['d₂', 'd 2'], ['Δp', 'change in p'], ['ρ', 'rho'], ['π', 'pi'], ['²', ' squared'], ['°C', ' degrees Celsius'], ['°', ' degrees'],
  ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['≥', ' at least '], ['^5.256', ' to the power 5.256']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kPa\b/g, '$1 kilopascals').replace(/(\d)\s?MPa\b/g, '$1 megapascals').replace(/(\d)\s?Pa\b/g, '$1 pascals').replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?mm\b/g, '$1 millimetres')
  .replace(/(\d)\s?cm\b/g, '$1 centimetres').replace(/(\d)\s?m\b/g, '$1 metres').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/(\d)\s?J\b/g, '$1 joules').replace(/(\d)\s?L\b/g, '$1 litres').replace(/(\d)\s?mL\b/g, '$1 millilitres')
  .replace(/(\d)\s?s\b/g, '$1 seconds').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const LV = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const H3 = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word; a shared row covers each of its codes)
const A8 = [
  [['same-value'], 'Repeats a given or earlier number', 'Something changed: work it through.'],
  [['inverted-conversion', 'pa-for-kpa', 'mpa-for-kpa', 'mpa-for-bar', 'kpa-for-bar', 'unit-slip', 'per-minute', 'kpa-not-pa'], 'Unit slips', '1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 kgf/cm² = 98.07 kPa; 1 MPa = 1 N/mm² = 1,000 kPa; 1 L/min = 1/60,000 m³/s.'],
  [['multiplied', 'inverted-rate'], 'Multiplies where it should divide, or flips a rate', 'ρ = m ÷ V; P = F ÷ A; v = Q ÷ A.'],
  [['difference-for-ratio'], 'Subtracts for “how many times”', '‘How many times’ divides.'],
  [['fraction-flipped', 'decimal-for-percent'], 'Percent and share slips', 'Air is the rest; × 100 for a percent.'],
  [['forgot-volume'], 'Gives the density for a mass', 'm = ρ × V.'],
  [['mass-not-weight'], 'Uses kg for N', 'Weight = m × 9.8, in N.'],
  [['one-foot', 'one-ski', 'one-track', 'forgot-length'], 'Footprint slips', 'Add every footprint; area is width × length.'],
  [['smaller-area-less', 'force-is-pressure'], 'Confuses force and pressure', 'Same force on more area: less pressure.'],
  [['gauge-is-absolute', 'subtracted', 'gauge-for-absolute'], 'Gauge–absolute slips', 'Absolute = gauge + the air around it.'],
  [['diameter-for-radius', 'circumference-for-area', 'diameter-ratio'], 'Circle-area slips', 'A = π(d/2)²; areas go with the diameter squared.'],
  [['ratio-upside-down'], 'Uses a ratio the wrong way round', 'Bigger piston, bigger force; smaller opening, faster flow.'],
  [['one-cylinder', 'both-cylinders', 'wrong-piston'], 'Counts the wrong pistons', 'Two cylinders hold the blade; the pump piston makes the pressure.'],
  [['same-force', 'pressure-lost', 'pressure-down-only'], 'Pascal slips', 'Pressure is passed on everywhere; force = P × A.'],
  [['air-is-light', 'air-incompressible'], 'Air in the line', 'Air squashes, so part of the push is lost in it.'],
  [['forgot-area', 'free-energy'], 'Travel slips', 'Compare volumes; force × distance is the same in and out.'],
  [['chain-order', 'forgot-weight', 'added-weight'], 'Chain slips', 'Lever → valve → pump → pressure → cylinders → blade; net = up − down.'],
  [['forgot-g', 'forgot-top', 'forgot-column', 'added', 'whole-height', 'column-only', 'air-included'], 'ρgh slips', 'Δp = ρgh; the pump must make the top’s pressure plus the column.'],
  [['sea-level', 'wrong-direction', 'air-ignored', 'water-for-air'], 'Air and altitude slips', 'Less air above, less pressure; over the same height water changes far more than air.'],
  [['mass-for-force', 'water-for-snow', 'buoyancy-not-float', 'density-slip'], 'Buoyancy slips', 'Buoyant force = ρVg of the fluid; in light powder it’s only a small share of a skier’s weight.'],
  [['one-nozzle', 'one-port'], 'Continuity slips', 'All the openings share the flow.'],
  [['faster-higher-pressure', 'same-everywhere', 'water-compresses'], 'Bernoulli slips', 'Faster flow, lower pressure.'],
  [['viscosity-is-density', 'viscosity-ignored'], 'Viscosity slips', 'Viscosity is resistance to flow, not heaviness.'],
  [['thicker-faster'], 'Thinks a thicker fluid flows faster', 'Thicker means more viscous: more resistance, so less flow for the same push.'],
  [['powder-traps-more'], 'Thinks fresh powder traps more air', 'Open pores let the air escape.'],
  [['wrong-cause'], 'Picks an unrelated cause', 'Look for the cause the lesson’s model gives.'],
  [['wrong-unit'], 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.flatMap(([codes, m]) => codes.map(c => [c, m])));
export const FEEDBACK = Object.fromEntries(A8.flatMap(([codes, , f]) => codes.map(c => [c, f])));
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind', 'no-unit': 'No unit typed (not counted)' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  units: { label: 'Units', codes: ['same-value', 'inverted-conversion', 'pa-for-kpa', 'mpa-for-kpa', 'mpa-for-bar', 'kpa-for-bar', 'unit-slip', 'per-minute', 'kpa-not-pa', 'wrong-unit', 'no-unit', 'sign'] },
  density: { label: 'Density and percentages', codes: ['multiplied', 'inverted-rate', 'difference-for-ratio', 'fraction-flipped', 'decimal-for-percent', 'forgot-volume'] },
  pressure: { label: 'Pressure and area', codes: ['mass-not-weight', 'one-foot', 'one-ski', 'one-track', 'forgot-length', 'smaller-area-less', 'force-is-pressure'] },
  gauges: { label: 'Gauges', codes: ['gauge-is-absolute', 'subtracted', 'gauge-for-absolute'] },
  hydraulics: { label: 'Hydraulics', codes: ['diameter-for-radius', 'circumference-for-area', 'diameter-ratio', 'ratio-upside-down', 'one-cylinder', 'both-cylinders', 'wrong-piston', 'same-force', 'pressure-lost', 'pressure-down-only', 'air-is-light', 'air-incompressible', 'forgot-area', 'free-energy', 'chain-order', 'forgot-weight', 'added-weight'] },
  height: { label: 'Height and air', codes: ['forgot-g', 'forgot-top', 'forgot-column', 'added', 'whole-height', 'column-only', 'air-included', 'sea-level', 'wrong-direction', 'air-ignored', 'water-for-air'] },
  buoyancy: { label: 'Buoyancy', codes: ['mass-for-force', 'water-for-snow', 'buoyancy-not-float', 'density-slip'] },
  flow: { label: 'Flow', codes: ['one-nozzle', 'one-port', 'faster-higher-pressure', 'same-everywhere', 'water-compresses', 'viscosity-is-density', 'viscosity-ignored', 'thicker-faster', 'powder-traps-more', 'wrong-cause'] }
};

// ---------------------------------------------------------------- question builders
// Each quantity box shows a hint of the expected kind (B5). The examples are chosen not to be any answer (the tests check).
export const EXPECT = {
  'kg/m³': 'a density, e.g. 125 kg/m³ (or g/cm³)', kg: 'a mass, e.g. 125 kg', kPa: 'a pressure, e.g. 125 kPa (or bar, psi)', MPa: 'a pressure, e.g. 1.25 MPa (or bar, kPa)', bar: 'a pressure, e.g. 12.5 bar (or kPa)',
  N: 'a force, e.g. 125 N', 'mm²': 'an area, e.g. 125 mm²', L: 'a volume, e.g. 1.25 L (or mL)', m: 'a length, e.g. 1.25 m', mm: 'a length, e.g. 12.5 mm', 'm/s': 'a speed, e.g. 1.25 m/s'
};
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps, tol = windowOf(answer)) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > tol)
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
export function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) };
}
// A plain number (a conversion, a ratio, a count, a percentage, the NASA temperature), with the same window unless tol is given.
export function num(v, o) {
  const { traps = [], tol, ...rest } = o, t = tol === undefined ? windowOf(v) : tol;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, answer: v, tolerance: t, traps: trapsFor(v, traps, t) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then the wrong ones as [text, code, feedback].
export const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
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
// The item shapes the spec's A7 table uses: q (a number with a unit, or a plain number when unit is null), ch (a choice whose
// wrong options are [text, code, feedback]: each names its own mistake).
const q = (skill, level, prompt, v, unit, traps, hints, solution, extra = {}) => (unit ? qty : num)(v, ...(unit ? [unit] : []), { ideas: [skill], level: LV[level], prompt, traps, hints, solution, ...extra });
const ch = (skill, level, prompt, right, wrongs, hints, solution) => choice(prompt, right, wrongs, { ideas: [skill], level: LV[level], hints, solution });

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'phys1.pressure-and-density': ['density', 'pressure', 'pressure-units', 'gauge-absolute'],
  'phys1.fluids': ['pascal', 'hydraulic-advantage', 'piston-travel', 'brake-chain'],
  'phys1.fluid-statics': ['pressure-depth', 'altitude', 'buoyancy'],
  'phys1.fluid-flow': ['continuity', 'viscosity', 'damper-flow', 'bernoulli']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  density: 'Density and air share', pressure: 'Pressure, P = F ÷ A', 'pressure-units': 'Pressure units', 'gauge-absolute': 'Gauge and absolute pressure',
  pascal: 'Pascal’s principle', 'hydraulic-advantage': 'Hydraulic force multiplication', 'piston-travel': 'Piston travel and its cost', 'brake-chain': 'From the lever to the blade',
  'pressure-depth': 'Pressure and height, P = P₀ + ρgh', altitude: 'The air at altitude', buoyancy: 'Buoyancy, and why it isn’t float',
  continuity: 'Continuity, A₁v₁ = A₂v₂', viscosity: 'Viscosity', 'damper-flow': 'Dampers and trapped air', bernoulli: 'Bernoulli, without numbers'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'air', name: 'Density and Pressure', ideas: TOPICS['phys1.pressure-and-density'] },
  { id: 'blade', name: 'Pascal’s Principle and Hydraulics', ideas: TOPICS['phys1.fluids'] },
  { id: 'line', name: 'Fluid Statics, Altitude, and Buoyancy', ideas: TOPICS['phys1.fluid-statics'] },
  { id: 'squeeze', name: 'Fluid Flow and Damping', ideas: TOPICS['phys1.fluid-flow'] }
];

// ================================================================ Lesson 1: Density and Pressure
const sig3 = x => Number(x.toPrecision(3));
const P = k => pressure(W, footArea(k)) / 1000;            // kPa
const AIRPCT = rho => 100 * voidFraction(rho, RHO.ice);
const CATP3 = sig3(CAT_P);                                 // 7.12, as the prompts show it
const L1 = {
  'ai-core': q('density', 'Foundation', `This morning’s core: ${CREW.lab}’s tube holds 2.50 L (0.00250 m³) of new snow, which weighs 0.175 kg. Density?`, density(CORE_M.snow, CORE_V), 'kg/m³',
    [tr(CORE_V / CORE_M.snow, 'inverted-rate', 'That’s volume ÷ mass. Density is mass ÷ volume.'), tr(CORE_M.snow * CORE_V, 'multiplied', 'Divide the mass by the volume.'), tr(0.07, 'unit-slip', '0.07 is in g/cm³. In kg/m³ it’s 1,000 times bigger.')],
    H3('Density is mass ÷ volume.', 'Use kg and m³.', '0.175 ÷ 0.00250.'), `0.175 kg ÷ 0.00250 m³ = ${Q(density(CORE_M.snow, CORE_V), 'kg/m³')}.`),
  'ai-air': q('density', 'Application', 'Ice is about 917 kg/m³ (USGS and FAO, F6, F7). What percentage of the 70 kg/m³ snow is air? (The air’s own mass is ignored.)', AIRPCT(RHO.snow), null,
    [tr(100 * RHO.snow / RHO.ice, 'fraction-flipped', 'That’s the ice share. Air is the rest.'), tr(voidFraction(RHO.snow, RHO.ice), 'decimal-for-percent', 'As a percentage, × 100.')],
    H3('The share that’s ice is ρ_snow ÷ ρ_ice.', 'The rest is air.', '1 − 70 ÷ 917, as a percent.'), `70 ÷ 917 = ${N(RHO.snow / RHO.ice)} is ice, so 1 − ${N(RHO.snow / RHO.ice)} = ${N(voidFraction(RHO.snow, RHO.ice))}: ${N(AIRPCT(RHO.snow))}% air.`),
  'ai-water': q('density', 'Foundation', 'A university snow course’s shortcut (F5): divide the density in kg/m³ by 10 to get the % water content. This morning’s snow is what % water?', RHO.snow / 10, null,
    [tr(70, 'same-value', 'Divide by 10.'), tr(700, 'multiplied', 'Divide, don’t multiply.')],
    H3('Use the shortcut.', 'Divide the density by 10.', '70 ÷ 10, then add a percent sign.'), '70 ÷ 10 = 7%: a little lighter than the “about 8-11%” the course calls average, and inside the common 50–100 kg/m³ band (F4).'),
  'ai-machine': q('density', 'Foundation', 'A core of machine-made snow from the guns: 0.00250 m³ weighs 1.05 kg. Density?', density(CORE_M.machine, CORE_V), 'kg/m³',
    [tr(CORE_V / CORE_M.machine, 'inverted-rate', 'That’s volume ÷ mass. Density is mass ÷ volume.'), tr(CORE_M.machine * CORE_V, 'multiplied', 'Divide the mass by the volume.')],
    H3('Mass ÷ volume.', '1.05 ÷ 0.00250.', 'Compare the 400–450 kg/m³ one snow gun’s maker lists (F8).'), `1.05 ÷ 0.00250 = ${Q(density(CORE_M.machine, CORE_V), 'kg/m³')}, inside the 400–450 kg/m³ one snow gun’s maker lists (F8).`),
  'ai-machine-air': q('density', 'Application', 'What percentage of the machine-made snow is air?', AIRPCT(RHO.machine), null,
    [tr(100 * RHO.machine / RHO.ice, 'fraction-flipped', 'That’s the ice share. Air is the rest.'), tr(voidFraction(RHO.machine, RHO.ice), 'decimal-for-percent', 'As a percentage, × 100.')],
    H3('Ice share: 420 ÷ 917.', 'Air: the rest.', 'As a percent.'), `1 − 420 ÷ 917 = ${N(voidFraction(RHO.machine, RHO.ice))}: ${N(AIRPCT(RHO.machine))}%. Still more than half air.`),
  'ai-mass': q('density', 'Application', `${CREW.t}’s question: how much does a 1.00 m × 1.00 m patch of this morning’s snow, 0.30 m deep, weigh? (Give the mass.)`, RHO.snow * 1 * 1 * 0.30, 'kg',
    [tr(70, 'forgot-volume', 'That’s a whole cubic metre. This patch is 0.30 m³.'), tr(0.30 / 70, 'inverted-rate', 'm = ρ × V.')],
    H3('Volume first.', '1.00 × 1.00 × 0.30 m³.', 'm = ρV.'), `0.30 m³ × 70 kg/m³ = ${Q(RHO.snow * 0.30, 'kg')}.`),
  'ai-boots': q('pressure', 'Foundation', 'A model skier, 80 kg with gear (784 N), stands still in ski boots. Each sole is 0.32 m × 0.10 m (model sizes). Pressure on the snow, in kPa?', P('boot'), 'kPa',
    [tr(pressure(W, footArea('boot') / 2) / 1000, 'one-foot', 'They stand on two boots: double the area.'), tr(W * footArea('boot') / 1000, 'multiplied', 'Pressure is force ÷ area.'), tr(pressure(80, footArea('boot')) / 1000, 'mass-not-weight', 'Use the weight, 784 N, not the mass.')],
    H3('P = F ÷ A, with F the weight in N.', 'Two soles: add the areas.', '784 ÷ 0.0640 Pa.'), `A = 2 × 0.32 × 0.10 = 0.0640 m²; 784 ÷ 0.0640 = 12,250 Pa = ${Q(P('boot'), 'kPa')}.`),
  'ai-skis': q('pressure', 'Application', 'The same 784 N on narrow skis, each 1.70 m × 0.070 m (model). Pressure?', P('narrow'), 'kPa',
    [tr(pressure(W, footArea('narrow') / 2) / 1000, 'one-ski', 'Two skis share the weight.'), tr(pressure(80, footArea('narrow')) / 1000, 'mass-not-weight', 'Use the weight, 784 N, not the mass.')],
    H3('Area of one ski.', 'Two skis.', '784 ÷ 0.238.'), `A = 2 × 1.70 × 0.070 = 0.238 m²; 784 ÷ 0.238 = ${C(P('narrow') * 1000)} Pa ≈ ${Q(P('narrow'), 'kPa')}.`),
  'ai-powder': q('pressure', 'Application', 'And on powder skis, each 1.85 m × 0.115 m (model)?', P('powder'), 'kPa',
    [tr(pressure(W, footArea('powder') / 2) / 1000, 'one-ski', 'Two skis share the weight.'), tr(pressure(80, footArea('powder')) / 1000, 'mass-not-weight', 'Use the weight, 784 N, not the mass.')],
    H3('Same method.', 'Area: 2 × 1.85 × 0.115.', '784 ÷ that.'), `A = 0.4255 m²; 784 ÷ 0.4255 ≈ ${C(P('powder') * 1000)} Pa = ${Q(P('powder'), 'kPa')}.`),
  'ai-ratio': q('pressure', 'Application', 'From your answers, 12.25 kPa in boots and 1.84 kPa on powder skis: how many times less pressure on the powder skis?', 12.25 / sig3(P('powder')), null,
    [tr(sig3(P('powder')) / 12.25, 'inverted-rate', 'Bigger ÷ smaller.'), tr(12.25 - sig3(P('powder')), 'difference-for-ratio', '‘How many times’ divides.')],
    H3('“How many times” divides.', 'Bigger ÷ smaller.', '12.25 ÷ 1.84.'), `12.25 ÷ 1.84 ≈ ${N(12.25 / sig3(P('powder')))}. The same weight on ${N(footArea('powder') / footArea('boot'))} times the area.`),
  'ai-cat': q('pressure', 'Challenge', `${CREW.cat} weighs 10,780 kg (in this model, the working weight one maker publishes for a large groomer, F13). Its two tracks are 1.648 m wide each (F13), and in this model 4.5 m of each touches the snow. Pressure on the snow?`, CAT_P, 'kPa',
    [tr(pressure(CAT_W, CAT_A / 2) / 1000, 'one-track', 'Two tracks carry the cat.'), tr(pressure(CAT.m, CAT_A) / 1000, 'mass-not-weight', 'Use the weight, m × 9.8, not the mass.'), tr(pressure(CAT_W, 2 * CAT.track) / 1000, 'forgot-length', 'Area is width × length.')],
    H3('Weight = mg.', 'Area = 2 × 1.648 × 4.5.', 'P = F ÷ A, then ÷ 1,000 for kPa.'), `W = ${C(CAT_W)} N; A = ${N(CAT_A)} m²; P = ${C(CAT_P * 1000)} Pa ≈ ${Q(CAT_P, 'kPa')}.`),
  'ai-cat-vs-boots': q('pressure', 'Application', 'How many times greater is the pressure under the skier’s boots (12.25 kPa) than under the snowcat (7.12 kPa)?', 12.25 / CATP3, null,
    [tr(CATP3 / 12.25, 'inverted-rate', 'Bigger ÷ smaller.'), tr(12.25 - CATP3, 'difference-for-ratio', '‘How many times’ divides.')],
    H3('Bigger ÷ smaller.', '12.25 ÷ 7.12.', 'Three figures.'), `12.25 ÷ 7.12 ≈ ${N(12.25 / CATP3)}: the boots press about 1.7 times as hard as the ten-tonne cat.`),
  'ai-psi': q('pressure-units', 'Foundation', 'The cat’s 7.12 kPa in psi? (1 psi = 6.895 kPa, NIST, F15)', CATP3 / PSI_KPA, null,
    [tr(CATP3 * PSI_KPA, 'inverted-conversion', 'Fewer psi than kPa: divide.'), tr(CATP3, 'same-value', 'Convert: ÷ 6.895.')],
    H3('A psi is bigger than a kPa.', 'So divide.', '7.12 ÷ 6.895.'), `7.12 ÷ 6.895 ≈ ${N(CATP3 / PSI_KPA)} psi.`),
  'ai-ksc': q('pressure-units', 'Application', 'A groomer guide gives ground pressures in kgf/cm² (“ksc”, F12). 1 kgf/cm² = 98.07 kPa (F15). The cat’s 7.12 kPa in kgf/cm²?', CATP3 / KGF_CM2_KPA, null,
    [tr(CATP3 * KGF_CM2_KPA, 'inverted-conversion', 'Fewer kgf/cm² than kPa: divide.'), tr(CATP3, 'same-value', 'Convert: ÷ 98.07.')],
    H3('A kgf/cm² is much bigger than a kPa.', 'Divide.', '7.12 ÷ 98.07.'), `7.12 ÷ 98.07 ≈ ${N(CATP3 / KGF_CM2_KPA)} kgf/cm², inside the guide’s 0.056–0.084 (F12).`, { tol: 0.01 * CATP3 / KGF_CM2_KPA }),
  'ai-range': ch('pressure-units', 'Application', 'The guide’s typical groomers press 0.8 to 1.2 psi (F12). In kPa, that range is…', `${(0.8 * PSI_KPA).toFixed(2)} to ${(1.2 * PSI_KPA).toFixed(2)} kPa`,
    [[`${(0.8 / PSI_KPA).toFixed(3)} to ${(1.2 / PSI_KPA).toFixed(3)} kPa`, 'inverted-conversion', 'That divides by 6.895. A kPa is smaller than a psi, so there are more of them: multiply.'],
      ['80 to 120 kPa', 'kpa-for-bar', 'That treats a psi as a bar.'], [`${(0.8 * PSI_KPA).toFixed(2)} to ${(1.2 * PSI_KPA).toFixed(2)} Pa`, 'pa-for-kpa', 'Right numbers, wrong unit: × 6.895 gives kPa, not Pa.']],
    H3('× 6.895 for psi → kPa.', '0.8 × 6.895.', '1.2 × 6.895.'), `${(0.8 * PSI_KPA).toFixed(2)} to ${(1.2 * PSI_KPA).toFixed(2)} kPa, and the model cat’s 7.12 kPa sits inside it.`),
  'ai-bar': q('pressure-units', 'Foundation', 'The pump house gauge reads 3,500 kPa (a model reading). In bar? (1 bar = 100 kPa)', 3500 / BAR_KPA, null,
    [tr(3500 * BAR_KPA, 'inverted-conversion', 'A bar is bigger than a kPa: divide.'), tr(3.5, 'mpa-for-bar', 'That’s MPa (÷ 1,000). A bar is 100 kPa.')],
    H3('A bar is bigger than a kPa.', 'Divide.', '3,500 ÷ 100.'), '3,500 ÷ 100 = 35 bar.'),
  'ai-gauge-0': ch('gauge-absolute', 'Foundation', 'With the cat parked and its engine off, the hydraulic gauge reads 0. The oil inside pushes with…', 'about the same pressure as the air around it: the gauge reads the difference',
    [['nothing at all', 'gauge-is-absolute', 'A gauge reads inside minus outside, not the total. The air still presses on the oil.'], ['a negative pressure', 'gauge-is-absolute', 'Zero on a gauge means no difference from the air, not less than nothing.'], ['1 bar more than the air', 'gauge-for-absolute', 'A gauge already shows how much more than the air: here, none.']],
    H3('What does a gauge compare?', 'Inside vs outside (F16).', 'A difference of zero.'), 'Gauge 0 means absolute = the air’s pressure (F16).'),
  'ai-abs': q('gauge-absolute', 'Application', `${CREW.Lab}’s barometer reads 85.0 kPa this morning (a model reading). A water gauge in the lab reads 150 kPa. Absolute pressure?`, toAbsolute(150, LINE.baro), 'kPa',
    [tr(150 - LINE.baro, 'subtracted', 'Add the air pressure.'), tr(150, 'same-value', 'That’s the gauge. Add the air.')],
    H3('Absolute = gauge + air (F16).', 'Both in kPa.', '150 + 85.0.'), `150 + 85.0 = ${Q(toAbsolute(150, LINE.baro), 'kPa')}.`),
  'kc-ai-1': q('density', 'Foundation', '3.00 kg of snow fills 0.0250 m³. Density?', density(3.00, 0.0250), 'kg/m³',
    [tr(0.0250 / 3.00, 'inverted-rate', 'That’s volume ÷ mass. Density is mass ÷ volume.'), tr(3.00 * 0.0250, 'multiplied', 'Divide the mass by the volume.')],
    H3('m ÷ V.', '3.00 ÷ 0.0250.', 'kg/m³.'), `3.00 ÷ 0.0250 = ${Q(120, 'kg/m³')}.`),
  'kc-ai-2': q('pressure', 'Foundation', '600 N on 0.150 m². Pressure, in kPa?', pressure(600, 0.150) / 1000, 'kPa',
    [tr(600 * 0.150 / 1000, 'multiplied', 'Pressure is force ÷ area.'), tr(pressure(600, 0.150), 'pa-for-kpa', '4,000 is in Pa.')],
    H3('F ÷ A.', '600 ÷ 0.150 Pa.', '÷ 1,000.'), '600 ÷ 0.150 = 4,000 Pa = 4.00 kPa.'),
  'kc-ai-3': q('pressure-units', 'Foundation', '500 kPa in psi?', 500 / PSI_KPA, null,
    [tr(500 * PSI_KPA, 'inverted-conversion', 'Fewer psi than kPa: divide.'), tr(5.0, 'kpa-for-bar', 'That divides by 100, as if a psi were a bar. 1 psi = 6.895 kPa: ÷ 6.895.')],
    H3('÷ 6.895.', '500 ÷ 6.895.', 'Three figures.'), `500 ÷ 6.895 ≈ ${N(500 / PSI_KPA)} psi.`),
  'kc-ai-4': q('gauge-absolute', 'Foundation', 'Gauge 200 kPa; air 95.0 kPa. Absolute?', toAbsolute(200, 95.0), 'kPa',
    [tr(200 - 95.0, 'subtracted', 'Add the air pressure.'), tr(200, 'same-value', 'That’s the gauge. Add the air.')],
    H3('Gauge + air.', '200 + 95.0.', 'kPa.'), `200 + 95.0 = ${Q(295, 'kPa')}.`),
  'kc-ai-5': ch('pressure', 'Foundation', 'The same skier stands on boots, narrow skis or powder skis. Which presses on the snow least?', 'the powder skis',
    [['the narrow skis', 'smaller-area-less', 'The narrow skis have less area than the powder skis, so the same force presses harder.'], ['the boots', 'smaller-area-less', 'The boots have the smallest area: they press hardest, not least.'], ['all the same: the skier weighs the same', 'force-is-pressure', 'Same force, different area, different pressure.']],
    H3('Same force.', 'Which area is biggest?', 'P = F ÷ A.'), 'The biggest area gives the smallest pressure: the powder skis.')
};
export const AI_IDS = ['p-ai-pressure'];
export function airPractice(n) {
  const [F, k] = pick(P_AI, n, 7), A = footArea(k), v = pressure(F, A) / 1000, f = FEET[k];
  return arrange({
    brief: `New footprint: a load of ${F} N (a model value) on ${f.name}, each ${f.L.toFixed(2)} m × ${String(f.w)} m (model sizes).`,
    sheet: { load: F, foot: k },
    'p-ai-pressure': qty(v, 'kPa', { ideas: ['pressure'], level: 'beginner', prompt: `${F} N on two ${f.one}s, each ${f.L.toFixed(2)} m × ${String(f.w)} m. Pressure on the snow, in kPa?`,
      traps: [tr(pressure(F, A / 2) / 1000, k === 'boot' ? 'one-foot' : 'one-ski'), tr(F * A / 1000, 'multiplied')],
      hints: H3(`Area of one ${f.one}: length × width.`, 'Two of them: double it.', `${F} ÷ that area, then ÷ 1,000.`), solution: `A = 2 × ${f.L.toFixed(2)} × ${String(f.w)} = ${N(A)} m²; ${F} ÷ ${N(A)} ≈ ${Q(v, 'kPa')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Pascal’s Principle and Hydraulics
const A20 = circleArea(BLADE.dPump), A80 = circleArea(BLADE.dCyl);
const LIFT = 1.80 * 2 * A80;
const L2 = {
  'bl-a-pump': q('hydraulic-advantage', 'Foundation', 'The model pump piston is 20 mm across. Its area, in mm²?', A20, 'mm²',
    [tr(Math.PI * 20 ** 2, 'diameter-for-radius', 'Halve the diameter first.'), tr(Math.PI * 20, 'circumference-for-area', 'That’s π × d, the distance round.')],
    H3('A = π r².', 'The radius is half the diameter.', 'π × 10².'), `π × 10² ≈ ${Q(A20, 'mm²')}.`),
  'bl-a-cyl': q('hydraulic-advantage', 'Foundation', 'Each lift cylinder is 80 mm across. Its area?', A80, 'mm²',
    [tr(Math.PI * 80 ** 2, 'diameter-for-radius', 'Halve the diameter first.'), tr(Math.PI * 80, 'circumference-for-area', 'That’s π × d, the distance round.')],
    H3('π r².', 'r = 40 mm.', 'π × 40².'), `π × 40² ≈ ${Q(A80, 'mm²')}.`),
  'bl-ratio': q('hydraulic-advantage', 'Foundation', 'One cylinder’s area ÷ the pump piston’s area?', A80 / A20, null,
    [tr(80 / 20, 'diameter-ratio', 'Areas grow with the diameter squared.'), tr(A20 / A80, 'ratio-upside-down', 'Big ÷ small: the cylinder’s area on top.'), tr(2 * A80 / A20, 'both-cylinders', 'That counts both cylinders; this asks for one.')],
    H3('Big ÷ small.', '5,026.5 ÷ 314.16.', 'Or (80 ÷ 20)².'), '16. Four times the diameter, sixteen times the area.'),
  'bl-pascal': ch('pascal', 'Foundation', 'The pump is pushing and the blade is still. The pressure in the oil at the pump piston and at each cylinder is…', 'the same everywhere in the oil',
    [['bigger at the cylinders', 'force-is-pressure', 'The force is bigger there, not the pressure.'], ['bigger at the pump piston', 'pressure-lost', 'Pressure isn’t used up along the line: it’s passed on undiminished.'], ['zero at the cylinders until the blade moves', 'pressure-lost', 'Pressure is passed on at once.']],
    H3('The oil is trapped.', 'Pascal’s principle.', 'Pressure is passed on undiminished.'), 'The same everywhere (heights in the machine ignored). The forces differ because the areas do.'),
  'bl-hold-p': q('pascal', 'Application', 'The blade assembly is 1,500 kg (a model value) and rests on the two cylinders. What line pressure holds it still? Give MPa (1 N/mm² = 1 MPa).', HOLD_P, 'MPa',
    [tr(holdPressure(BLADE_W, BLADE.dCyl, 1), 'one-cylinder', 'Two cylinders share the weight.'), tr(BLADE_W / A20, 'wrong-piston', 'Use the cylinders’ area: they hold the blade.'), tr(HOLD_P / 1000, 'mpa-for-kpa', '1 N/mm² is 1 MPa, not 1 kPa.'), tr(holdPressure(BLADE.m, BLADE.dCyl, 2), 'mass-not-weight', 'Use the weight, 1,500 × 9.8 N, not the mass.')],
    H3('Weight first: mg.', 'Two cylinders share it.', 'P = W ÷ (2 × 5,026.5 mm²).'), `14,700 ÷ ${C(2 * A80)} ≈ ${N(HOLD_P)} N/mm² = ${Q(HOLD_P, 'MPa')}.`),
  'bl-pump-f': q('hydraulic-advantage', 'Application', 'To make that 1.46 MPa, how hard must the pump piston (314.16 mm²) push?', 1.46 * A20, 'N',
    [tr(BLADE_W, 'same-force', 'Pascal passes on the pressure, not the force.'), tr(BLADE_W / 16, 'one-cylinder', 'Two cylinders share the blade: the pump pushes half as hard as for one.'), tr(BLADE_W / 4 / 2, 'diameter-ratio', 'Areas go with the diameter squared: use the area ratio, 16, not 4.')],
    H3('F = P × A.', 'The pump piston’s area.', '1.46 × 314.16.'), `1.46 N/mm² × 314.16 mm² ≈ ${Q(1.46 * A20, 'N')}.`),
  'bl-ma': q('hydraulic-advantage', 'Application', 'The blade’s 14,700 N ÷ the pump’s 459.4 N: the overall force multiplication?', BLADE_W / PUMP_F, null,
    [tr(16, 'one-cylinder', 'Both cylinders push the blade.'), tr(4, 'diameter-ratio', 'Areas go with the diameter squared.'), tr(8, 'diameter-ratio', 'Areas go with the diameter squared: 16 per cylinder.'), tr(PUMP_F / BLADE_W, 'ratio-upside-down', 'Big ÷ small: the blade’s force on top.')],
    H3('Divide.', 'Or 2 × 16.', 'Both cylinders count.'), '14,700 ÷ 459.4 = 32 = 2 cylinders × 16.'),
  'bl-air': ch('pascal', 'Application', 'A bubble of air gets into the line. What happens when the pump pushes?', 'the push squashes the bubble first, so the blade rises less for each stroke',
    [['the blade rises faster, because air is lighter', 'air-is-light', 'How heavy the air is doesn’t matter: air squashes, so part of each push is lost in it.'], ['nothing changes: pressure is still passed on fully at once', 'air-incompressible', 'Air squashes; oil barely does.'], ['the blade lifts higher than before', 'air-is-light', 'The bubble takes up some of each stroke: the blade rises less, not more.']],
    H3('Can oil be squashed?', 'Can air?', 'Where does the pump’s push go?'), 'Air compresses, so part of each stroke squashes it instead of moving the cylinders. That’s why the model needs an incompressible fluid.'),
  'bl-volume': q('piston-travel', 'Application', 'To raise the blade 0.30 m, each cylinder extends 300 mm. How much oil goes into the two cylinders, in L? (1 L = 1,000,000 mm³)', OIL / 1e6, 'L',
    [tr(OIL / 2e6, 'one-cylinder', 'Both cylinders fill.'), tr(A20 * 300 / 1e6, 'wrong-piston', 'The oil fills the cylinders.'), tr(OIL / 1e3, 'unit-slip', 'That’s in mL (cm³).')],
    H3('Volume = area × distance.', 'Both cylinders.', '2 × 5,026.5 × 300 mm³.'), `${C(OIL)} mm³ ≈ ${Q(OIL / 1e6, 'L')}.`),
  'bl-strokes': q('piston-travel', 'Challenge', 'Each pump stroke pushes the 20 mm piston 25 mm. How many strokes put that oil in?', STROKES, null,
    [tr(STROKES / 2, 'one-cylinder', 'The oil fills both cylinders.'), tr(300 / 25, 'forgot-area', 'Compare volumes, not distances.'), tr(STROKES * 2, 'both-cylinders', 'The volume already counts both cylinders: don’t double it again.')],
    H3('One stroke’s volume: 314.16 × 25 mm³.', 'Total ÷ one stroke.', '3,015,929 ÷ 7,854.'), `${C(OIL)} ÷ ${C(A20 * 25)} = ${C(STROKES)} strokes.`),
  'bl-travel': q('piston-travel', 'Application', 'In all, how far does the pump piston travel to lift the blade 0.30 m?', STROKES * 25 / 1000, 'm',
    [tr(0.30, 'same-value', 'That’s the blade’s rise. The pump piston moves much further.'), tr(STROKES * 25 / 2000, 'one-cylinder', 'The oil fills both cylinders.'), tr(0.30 / 32, 'ratio-upside-down', 'The small piston moves further.')],
    H3('Strokes × stroke length.', '384 × 25 mm.', 'In m.'), `${C(STROKES * 25)} mm = ${Q(STROKES * 25 / 1000, 'm')}: 32 times the blade’s 0.30 m.`),
  'bl-work': ch('piston-travel', 'Challenge', 'Compare the pump’s force × its travel (459.4 N × 9.60 m) with the blade’s weight × its lift (14,700 N × 0.30 m).', 'they are equal: the pump trades distance for force',
    [['the pump does 32 times less work', 'free-energy', 'Work out both products: they match.'], ['the blade gets 32 times more work', 'free-energy', 'Work out both products: they match. No machine gives energy for free.'], ['the pump does 32 times more work', 'free-energy', 'Work out both products: they match. With no losses, nothing is wasted.']],
    H3('Multiply each.', '459.4 × 9.60.', '14,700 × 0.30.'), `Both are ${C(BLADE_W * 0.30)} J. Force multiplied, distance divided, no energy for free (no losses in the model).`),
  'bl-chain': ch('brake-chain', 'Foundation', 'The workshop’s floor jack works the same way as the blade. Put its chain in order.', 'the handle pushes the small piston → the pressure rises everywhere in the oil → the ram pushes P × A → the load rises',
    [['the ram pushes → the pressure rises → the handle moves → the load rises', 'chain-order', 'Start at the hand: the handle drives the small piston, and the ram comes later.'], ['the handle pushes the load directly → the oil follows', 'chain-order', 'The handle only drives the small piston: the oil carries the push.'], ['the handle pushes the small piston → the ram pushes → the pressure rises only at the small piston', 'chain-order', 'The pressure comes before the ram pushes, and it rises everywhere in the oil.']],
    H3('What does the hand actually move?', 'What does that piston do to the oil?', 'Where is the pressure felt, and what does it push?'), 'The handle drives the small piston; the oil’s pressure rises everywhere (Pascal); the ram pushes P × its area; the load rises. The blade’s chain is the same, with a pump and two cylinders.'),
  'bl-lift': q('brake-chain', 'Application', 'When the blade lifts, the pump holds the line at 1.80 MPa (a model value). The two cylinders’ total upward push?', LIFT, 'N',
    [tr(1.80 * A80, 'one-cylinder', 'Two cylinders push.'), tr(1.80 * A20, 'wrong-piston', 'Use the cylinders’ area: they push the blade.'), tr(1.80 * 2 * Math.PI * 80 ** 2, 'diameter-for-radius', 'Halve the diameter first.')],
    H3('F = P × A for one cylinder.', 'Two cylinders.', '1.80 × 5,026.5 × 2.'), `1.80 N/mm² × ${C(2 * A80)} mm² ≈ ${Q(LIFT, 'N')}.`),
  'bl-net': q('brake-chain', 'Challenge', 'With 18,100 N pushing up and the 14,700 N blade, what net force acts on the blade (positive up)?', 18100 - 14700, 'N',
    [tr(18100, 'forgot-weight', 'The blade’s weight pulls down.'), tr(18100 + 14700, 'added-weight', 'They point opposite ways: subtract.')],
    H3('Two forces, opposite ways.', 'Up − down.', '18,100 − 14,700.'), '18,100 − 14,700 = 3,400 N up: the blade rises.'),
  'kc-bl-1': q('hydraulic-advantage', 'Foundation', '200 N on a 10 mm piston; output piston 40 mm. Output force?', hydraulicForce(200, 10, 40), 'N',
    [tr(200 * 4, 'diameter-ratio', 'Areas go with the diameter squared.'), tr(200 / 16, 'ratio-upside-down', 'The bigger piston pushes harder.')],
    H3('Area ratio.', '(40 ÷ 10)² = 16.', '200 × 16.'), `200 × 16 = ${Q(3200, 'N')}.`),
  'kc-bl-2': q('piston-travel', 'Foundation', 'That 10 mm piston moves 64 mm. How far does the 40 mm piston move?', pistonTravel(64, 10, 40, 1), 'mm',
    [tr(64 / 4, 'diameter-ratio', 'Areas go with the diameter squared.'), tr(64 * 16, 'ratio-upside-down', 'The bigger piston moves less.')],
    H3('Volumes match.', 'Divide by the area ratio.', '64 ÷ 16.'), `64 ÷ 16 = ${Q(4, 'mm')}.`),
  'kc-bl-3': ch('pascal', 'Foundation', 'Pascal’s principle says a pressure change in a trapped liquid…', 'is passed on undiminished to every part of the liquid',
    [['is bigger where the liquid is wider', 'force-is-pressure', 'The force is bigger on a wider piston, not the pressure.'], ['is lost along the line', 'pressure-lost', 'Pressure is passed on undiminished.'], ['only acts downward', 'pressure-down-only', 'Pressure in a liquid pushes every way.']],
    H3('Trapped liquid.', 'Every part.', 'Same change.'), 'Passed on undiminished everywhere.'),
  'kc-bl-4': q('brake-chain', 'Application', 'A line at 2.0 MPa feeds two 50 mm cylinders. Their total push?', 2.0 * 2 * circleArea(50), 'N',
    [tr(2.0 * circleArea(50), 'one-cylinder', 'Two cylinders push.'), tr(2.0 * 2 * Math.PI * 50 ** 2, 'diameter-for-radius', 'Halve the diameter first.')],
    H3('One area: π × 25².', '× 2.0 N/mm².', '× 2 cylinders.'), `2 × ${N(circleArea(50))} × 2.0 ≈ ${Q(2.0 * 2 * circleArea(50), 'N')}.`)
};
export const BL_IDS = ['p-bl-force'];
export function bladePractice(n) {
  const [F, d1, d2] = pick(P_BL, n, 11), v = hydraulicForce(F, d1, d2);
  return arrange({
    brief: `New circuit: ${F} N on ${an(d1)} ${d1} mm piston, with ${an(d2)} ${d2} mm output cylinder (model values).`,
    sheet: { circuit: [F, d1, d2] },
    'p-bl-force': qty(v, 'N', { ideas: ['hydraulic-advantage'], level: 'beginner', prompt: `${F} N on ${an(d1)} ${d1} mm piston; output cylinder ${d2} mm. Force on the cylinder?`,
      traps: [tr(F * d2 / d1, 'diameter-ratio'), tr(F * (d1 / d2) ** 2, 'ratio-upside-down')],
      hints: H3('F_out = F_in × A_out ÷ A_in.', `Area ratio = (${d2} ÷ ${d1})².`, `${F} × that ratio.`), solution: `(${d2} ÷ ${d1})² = ${N((d2 / d1) ** 2)}; ${F} × ${N((d2 / d1) ** 2)} ≈ ${Q(v, 'N')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Fluid Statics, Altitude, and Buoyancy
const COLBAR = COLUMN / BAR_KPA;                     // 49 bar
const PB3 = sig3(AIR_BASE), PT3 = sig3(AIR_TOP);    // 81.6, 76.7 as shown
const BOOST = 20 + pressureAtDepth(0, RHO.water, LINE.top - LINE.booster) / BAR_KPA;
const L3 = {
  'ln-column': q('pressure-depth', 'Foundation', 'Still water fills the line from the pump house (1,800 m) to the top hydrant (2,300 m). How much pressure does 500 m of water cost? (ρ = 1,000 kg/m³)', COLUMN, 'kPa',
    [tr(1000 * 500 / 1000, 'forgot-g', 'ρgh: multiply by g too.'), tr(COLUMN / 1000, 'pa-for-kpa', '4,900,000 Pa is 4,900 kPa.')],
    H3('Δp = ρgh.', '1,000 × 9.8 × 500 Pa.', '÷ 1,000 for kPa.'), `1,000 × 9.8 × 500 = 4,900,000 Pa = ${Q(COLUMN, 'kPa')} = ${N(COLBAR)} bar.`),
  'ln-psi': q('pressure-depth', 'Application', '4,900 kPa in psi?', 4900 / PSI_KPA, null,
    [tr(4900 * PSI_KPA, 'inverted-conversion', 'Fewer psi than kPa: divide.'), tr(4900, 'same-value', 'Convert: ÷ 6.895.')],
    H3('÷ 6.895.', '4,900 ÷ 6.895.', 'Three figures.'), `4,900 ÷ 6.895 ≈ ${N(4900 / PSI_KPA)} psi: close to the 720 psi one resort lists for its booster pumps (F10).`),
  'ln-pump': q('pressure-depth', 'Application', 'The guns at the top hydrant need at least 20 bar (gauge): two makers list 20–60 bar working pressures (F8, F9). With still water and no losses, what must the pump house gauge read? Ignore the small change in the air for now.', 20 + 49, 'bar',
    [tr(49 - 20, 'subtracted', 'The column adds to what the pump must make.'), tr(49, 'forgot-top', 'The top still needs its 20 bar.'), tr(20, 'same-value', 'The pump also has to lift the water 500 m.')],
    H3('The pump must make the top’s pressure plus the column.', '20 + 49.', 'bar.'), `20 + 49 = ${Q(69, 'bar')} (6,900 kPa, about 1,000 psi).`),
  'ln-720': q('pressure-depth', 'Challenge', 'One resort lists booster pumps rated at 720 psi (F10). If a pump at Cinder Peak’s pump house delivered 720 psi, what would the top hydrant read, with still water? (Ignore the air’s change.) Give kPa.', 720 * PSI_KPA - 4900, 'kPa',
    [tr(720 * PSI_KPA, 'forgot-column', 'The water still has to climb 500 m: subtract the column.'), tr(720 * PSI_KPA + 4900, 'added', 'Going up costs pressure.'), tr(720 * PSI_KPA - 4900 + (AIR_BASE - AIR_TOP), 'air-included', 'This question ignores the air’s change.')],
    H3('720 psi in kPa.', 'Subtract the 4,900 kPa column.', '4,964 − 4,900.'), `720 × 6.895 = ${C(720 * PSI_KPA)} kPa; ${C(720 * PSI_KPA)} − 4,900 ≈ ${Q(720 * PSI_KPA - 4900, 'kPa')}. Far below 20 bar. At Sipapu, mid-mountain pumps “boost water pressure to the upper mountain” (F11).`),
  'ln-boost': q('pressure-depth', 'Challenge', `${CREW.j}’s plan (model): a booster pump halfway up, at 2,050 m. To give 20 bar at the top hydrant (still water), what must the booster’s outlet gauge read?`, BOOST, 'bar',
    [tr(BOOST - 20, 'forgot-top', 'The top still needs its 20 bar.'), tr(20 + 49, 'whole-height', 'The booster only lifts the top half.'), tr(BOOST - 2 * 20, 'subtracted', 'The column adds to what the booster must make.')],
    H3('It lifts water 250 m.', 'ρgh for 250 m, in bar.', '+ 20.'), `250 m costs ${N(BOOST - 20)} bar; 20 + ${N(BOOST - 20)} = ${Q(BOOST, 'bar')}.`),
  'ln-t-base': q('altitude', 'Foundation', 'NASA’s model (F14): T = 15.04 − 0.00649h. The temperature, in °C, at the pump house (1,800 m)?', nasaTemperature(LINE.base), null,
    [tr(15.04 + 0.00649 * 1800, 'added', 'T falls with height: subtract.'), tr(15.04, 'sea-level', 'That’s sea level. Use h = 1,800 m.')],
    H3('Multiply first.', '0.00649 × 1,800 = 11.68.', 'Subtract from 15.04.'), `15.04 − 11.68 = ${N(nasaTemperature(LINE.base))} °C.`),
  'ln-p-base': q('altitude', 'Application', 'p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 (F14). With T = 3.36 °C, the air pressure at the pump house?', 101.29 * ((3.36 + 273.1) / 288.08) ** 5.256, 'kPa',
    [tr(101.29, 'sea-level', 'That’s sea level. Use T at 1,800 m.'), tr(101.29 * ((15.04 + 0.00649 * 1800 + 273.1) / 288.08) ** 5.256, 'added', 'T falls with height: use 3.36 °C.')],
    H3('Add 273.1 to T.', 'Divide by 288.08, then raise to 5.256.', '× 101.29.'), `276.46 ÷ 288.08 = ${N(276.46 / 288.08)}; that to the power 5.256 is ${N((276.46 / 288.08) ** 5.256)}; × 101.29 ≈ ${Q(101.29 * (276.46 / 288.08) ** 5.256, 'kPa')}.`),
  'ln-p-top': q('altitude', 'Application', 'The air pressure at the top hydrant, 2,300 m?', AIR_TOP, 'kPa',
    [tr(101.29, 'sea-level', 'That’s sea level. Use 2,300 m.'), tr(PB3, 'same-value', 'That’s the pump house. Use 2,300 m.')],
    H3('T first: 15.04 − 0.00649 × 2,300.', 'Then the pressure formula.', 'T = 0.113 °C.'), `T = ${N(nasaTemperature(LINE.top))} °C; p ≈ ${Q(AIR_TOP, 'kPa')}.`),
  'ln-air-drop': q('altitude', 'Application', 'From 81.6 kPa to 76.7 kPa: how much does the air pressure change over the same 500 m?', PB3 - PT3, 'kPa',
    [tr(4900, 'water-for-air', 'That’s the water. This is the air.'), tr(PB3 + PT3, 'added', 'A change subtracts.')],
    H3('A change is a difference.', 'The bigger value minus the smaller.', '81.6 − 76.7, in kPa.'), `81.6 − 76.7 ≈ ${Q(PB3 - PT3, 'kPa')}.`),
  'ln-ratio': q('altitude', 'Application', 'How many times bigger is the water’s change (4,900 kPa) than the air’s (4.91 kPa)?', 4900 / 4.91, null,
    [tr(4.91 / 4900, 'inverted-rate', 'Bigger ÷ smaller.'), tr(4900 - 4.91, 'difference-for-ratio', '‘How many times’ divides.')],
    H3('Divide.', '4,900 ÷ 4.91.', 'Three figures.'), `4,900 ÷ 4.91 ≈ ${N(4900 / 4.91)}: about a thousand times.`),
  'ln-air-rho': q('altitude', 'Challenge', 'If the air’s 4,910 Pa change came from ρgh over 500 m, what would the air’s average density be?', 4910 / (G * 500), 'kg/m³',
    [tr(4.91 / (G * 500), 'kpa-not-pa', 'Use Pa: 4.91 kPa = 4,910 Pa.'), tr(1000, 'water-for-air', 'That’s water. Work out the air’s.'), tr(4910 / 500, 'forgot-g', 'ρ = Δp ÷ (gh): divide by g too.')],
    H3('ρ = Δp ÷ (gh).', 'Use Pa.', '4,910 ÷ (9.8 × 500).'), `4,910 ÷ (9.8 × 500) ≈ ${Q(4910 / (G * 500), 'kg/m³')}: water is about 1,000 times denser than the air up here, which is why its pressure changes so much more.`),
  'ln-gauge-air': ch('altitude', 'Challenge', 'Each gauge reads its water pressure minus the air around it. Compared with “pump gauge − ρgh”, the top hydrant’s gauge reads…', 'slightly higher, by about 0.05 bar',
    [['slightly lower, by about 0.05 bar', 'wrong-direction', 'Less air outside: the gauge reads more.'], ['exactly the same', 'air-ignored', 'The air outside is different at the top: the gauges subtract different amounts.'], ['much higher, by about 49 bar', 'water-for-air', '49 bar is the water column. The air’s change is a thousand times smaller.']],
    H3('The water’s absolute pressure falls by ρgh.', 'The top gauge subtracts less air.', '81.6 − 76.7 kPa.'), 'The top gauge subtracts 76.7 kPa instead of 81.6, so it reads 4.9 kPa (0.05 bar) higher.'),
  'ln-top-abs': q('altitude', 'Foundation', 'The top hydrant’s gauge reads 20.0 bar (2,000 kPa); the air there is 76.7 kPa. Its absolute pressure?', toAbsolute(2000, 76.7), 'kPa',
    [tr(2000 - 76.7, 'subtracted', 'Add the air pressure.'), tr(2000, 'same-value', 'That’s the gauge. Add the air.')],
    H3('Absolute = gauge + air (F16).', 'In kPa.', '2,000 + 76.7.'), `2,000 + 76.7 = 2,076.7 ≈ ${Q(toAbsolute(2000, 76.7), 'kPa')}.`),
  'ln-pond': q('pressure-depth', 'Application', 'The pump’s intake sits 4.0 m under the pond’s surface (a model value). The air at the pond is 81.6 kPa. Absolute pressure at the intake?', pressureAtDepth(81.6, RHO.water, LINE.pond), 'kPa',
    [tr(pressureAtDepth(0, RHO.water, LINE.pond), 'gauge-for-absolute', 'Add the air above the water.'), tr(81.6 + 4.0, 'forgot-g', 'ρgh: 1,000 × 9.8 × 4.0 Pa.')],
    H3('P = P₀ + ρgh.', 'ρgh = 1,000 × 9.8 × 4.0 Pa.', '81.6 + 39.2 kPa.'), `81.6 + 39.2 = ${Q(pressureAtDepth(81.6, RHO.water, LINE.pond), 'kPa')}.`),
  'ln-buoy-water': q('buoyancy', 'Foundation', 'Archimedes: a body in a fluid is pushed up by the weight of the fluid it moves aside. The model skier’s body and gear take up 0.080 m³. If all of it were under water (1,000 kg/m³), the buoyant force?', buoy(SKIER_V, RHO.water), 'N',
    [tr(SKIER_V * RHO.water, 'mass-for-force', 'That’s the water’s mass. Multiply by g.')],
    H3('Mass of water moved aside: ρV.', 'Weight: × g.', '1,000 × 0.080 × 9.8.'), `80 kg of water, weighing ${Q(buoy(SKIER_V, RHO.water), 'N')}: as much as the model skier’s weight.`),
  'ln-buoy-snow': q('buoyancy', 'Application', 'Now a thought experiment: treat 70 kg/m³ powder as if it were a fluid, and bury the same 0.080 m³. Buoyant force?', buoy(SKIER_V, RHO.snow), 'N',
    [tr(SKIER_V * RHO.snow, 'mass-for-force', 'That’s the snow’s mass. Multiply by g.'), tr(W, 'water-for-snow', 'Use the snow’s density, 70 kg/m³.')],
    H3('Same formula.', 'ρ = 70.', '70 × 0.080 × 9.8.'), `70 × 0.080 × 9.8 ≈ ${Q(buoy(SKIER_V, RHO.snow), 'N')}.`),
  'ln-buoy-pct': q('buoyancy', 'Application', '54.9 N is what percentage of the skier’s 784 N weight?', 100 * 54.9 / 784, null,
    [tr(784 / 54.9, 'inverted-rate', 'Part ÷ whole.'), tr(54.9 / 784, 'decimal-for-percent', 'As a percentage, × 100.')],
    H3('Part ÷ whole.', '54.9 ÷ 784.', '× 100.'), `54.9 ÷ 784 × 100 ≈ ${N(100 * 54.9 / 784)}%.`),
  'ln-not-buoy': ch('buoyancy', 'Foundation', 'So what keeps a skier near the top of powder?', 'the weight spread over a big area, the packed snow under the skis, and, when moving, air trapped in the snow',
    [['buoyancy, like a boat', 'buoyancy-not-float', 'Buoyancy in powder is only about 7% of the weight.'], ['the snow is denser than the skier', 'density-slip', 'Powder at 70 kg/m³ is far lighter than a skier: a skier would sink in it as a fluid.'], ['the skis are lighter than the snow', 'density-slip', 'Lightness isn’t it: the model skier and skis weigh 784 N, and buoyancy only gave 7% of that.']],
    H3('Buoyancy gave 7%.', 'What did Lesson 1 show?', 'What does the research add (F1)?'), 'Not buoyancy: pressure spread over the skis (Lesson 1), the compressed snow (F1), and trapped air when moving (F1–F3).'),
  'ln-ice': q('buoyancy', 'Application', 'A block of ice floats in the snowmaking pond. What percentage of it sits below the waterline? (ice 917, water 1,000 kg/m³)', 100 * submergedFraction(RHO.ice, RHO.water), null,
    [tr(100 * (1 - RHO.ice / RHO.water), 'fraction-flipped', 'That’s the share above the water.'), tr(100 * RHO.water / RHO.ice, 'inverted-rate', 'ρ_ice ÷ ρ_water: the ice on top.')],
    H3('A floating body moves aside its own weight of water.', 'Share under = ρ_ice ÷ ρ_water.', 'As a percent.'), `917 ÷ 1,000 = ${N(100 * submergedFraction(RHO.ice, RHO.water))}%.`),
  'kc-ln-1': q('pressure-depth', 'Foundation', '100 m of still water. Pressure difference?', pressureAtDepth(0, RHO.water, 100), 'kPa',
    [tr(100, 'forgot-g', 'ρgh: multiply by g too.'), tr(980000, 'pa-for-kpa', '980,000 is in Pa.')],
    H3('ρgh.', '1,000 × 9.8 × 100.', 'kPa.'), `1,000 × 9.8 × 100 = 980,000 Pa = ${Q(980, 'kPa')}.`),
  'kc-ln-2': ch('altitude', 'Foundation', 'Higher up a mountain, the air pressure is…', 'lower, because there is less air above',
    [['higher, because it is colder', 'wrong-direction', 'The pressure comes from the air above you: higher up, there’s less of it.'], ['the same everywhere', 'air-ignored', 'Air is a fluid: its pressure changes with height too.'], ['higher, because the air is thinner', 'wrong-direction', 'Thinner air means less air above, so lower pressure.']],
    H3('What’s pressing down?', 'How much air is above?', 'NASA’s curve.'), 'Lower: less air above.'),
  'kc-ln-3': q('buoyancy', 'Foundation', '0.040 m³ held fully under water. Buoyant force?', buoy(0.040, RHO.water), 'N',
    [tr(40, 'mass-for-force', 'That’s the water’s mass. Multiply by g.')],
    H3('ρVg.', '1,000 × 0.040 × 9.8.', 'N.'), `1,000 × 0.040 × 9.8 = ${Q(buoy(0.040, RHO.water), 'N')}.`),
  'kc-ln-4': q('altitude', 'Application', 'NASA’s model at 3,000 m. Air pressure?', nasaPressure(3000), 'kPa',
    [tr(101.29, 'sea-level', 'That’s sea level. Use h = 3,000 m.')],
    H3('T = 15.04 − 0.00649 × 3,000.', 'Then the formula.', 'kPa.'), `T = ${N(nasaTemperature(3000))} °C; p ≈ ${Q(nasaPressure(3000), 'kPa')}.`)
};
export const LN_IDS = ['p-ln-pump'];
export function linePractice(n) {
  const [h, top] = pick(P_LN, n, 7), col = pressureAtDepth(0, RHO.water, h) / BAR_KPA, v = top + col;
  return arrange({
    brief: `New hydrant: ${h} m above the pump house, needing ${top} bar (a model hydrant; still water, no losses).`,
    sheet: { hydrant: [h, top] },
    'p-ln-pump': qty(v, 'bar', { ideas: ['pressure-depth'], level: 'beginner', prompt: `A hydrant ${h} m above the pump needs ${top} bar. With still water, what must the pump gauge read, in bar?`,
      traps: [tr(col, 'forgot-top'), tr(Math.abs(col - top), 'subtracted')],
      hints: H3('The pump makes the top’s pressure plus the column.', `ρgh for ${h} m: 1,000 × 9.8 × ${h} Pa, in bar (÷ 100,000).`, `${top} + that.`), solution: `${h} m costs ${N(col)} bar; ${top} + ${N(col)} ≈ ${Q(v, 'bar')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: Fluid Flow and Damping
const VH3 = 0.849, R3 = 133.3, VN3 = 113;
const L4 = {
  'sq-q': q('continuity', 'Foundation', `${CREW.j}’s model snow gun takes 100 L/min (inside the 30–461 L/min one maker lists, F8). How many litres per second?`, GUN.lpm / 60, null,
    [tr(GUN.lpm * 60, 'inverted-conversion', 'A second is shorter than a minute: fewer litres. Divide.'), tr(GUN.lpm, 'same-value', 'Convert: ÷ 60.')],
    H3('1 min = 60 s.', 'Divide.', '100 ÷ 60.'), `100 ÷ 60 ≈ ${N(GUN.lpm / 60)} L/s (0.001 667 m³/s).`),
  'sq-hose-a': q('continuity', 'Foundation', 'The feed hose is 50 mm across (model). Its area, in mm²?', A_HOSE, 'mm²',
    [tr(Math.PI * 50 ** 2, 'diameter-for-radius', 'Halve the diameter first.'), tr(Math.PI * 50, 'circumference-for-area', 'That’s π × d, the distance round.')],
    H3('π r².', 'r = 25 mm.', 'π × 25².'), `π × 25² ≈ ${Q(A_HOSE, 'mm²')}.`),
  'sq-hose-v': q('continuity', 'Application', '0.001 667 m³/s flows through 1,963 mm² (0.001 963 m²). How fast is the water in the hose?', 0.001667 / 0.001963, 'm/s',
    [tr(0.001963 / 0.001667, 'inverted-rate', 'v = Q ÷ A.'), tr(0.1 / 0.001963, 'per-minute', 'Turn L/min into m³/s first.')],
    H3('v = Q ÷ A.', 'Both in m.', '0.001 667 ÷ 0.001 963.'), `0.001 667 ÷ 0.001 963 ≈ ${Q(0.001667 / 0.001963, 'm/s')}: a slow walk.`),
  'sq-noz-a': q('continuity', 'Foundation', 'Three water nozzles, each 2.5 mm across (model; one maker’s gun has “3 water-nozzles”, F8). Their total area?', A_NOZ, 'mm²',
    [tr(circleArea(GUN.dNoz), 'one-nozzle', 'All three share the flow.'), tr(3 * Math.PI * 2.5 ** 2, 'diameter-for-radius', 'Halve the diameter first.')],
    H3('One nozzle: π × 1.25².', 'Three of them.', '× 3.'), `3 × ${N(circleArea(GUN.dNoz))} ≈ ${Q(A_NOZ, 'mm²')}.`),
  'sq-ratio': q('continuity', 'Application', 'The hose’s area ÷ the three nozzles’ total area?', A_HOSE / A_NOZ, null,
    [tr(50 / 2.5, 'diameter-ratio', 'Areas go with the diameter squared.'), tr(A_HOSE / circleArea(GUN.dNoz), 'one-nozzle', 'All three nozzles share the flow: use their total area.'), tr(A_NOZ / A_HOSE, 'ratio-upside-down', 'Big ÷ small: the hose’s area on top.')],
    H3('Big ÷ small.', '1,963.5 ÷ 14.73.', 'Or 400 ÷ 3.'), `1,963.5 ÷ 14.73 ≈ ${N(A_HOSE / A_NOZ)}.`),
  'sq-noz-v': q('continuity', 'Application', 'Hose water at 0.849 m/s; area ratio 133.3. Speed in the nozzles?', VH3 * R3, 'm/s',
    [tr(VH3 * 400, 'one-nozzle', 'All three nozzles share the flow.'), tr(VH3 / R3, 'ratio-upside-down', 'The water speeds up in the small opening.'), tr(VH3 * 20, 'diameter-ratio', 'Use the area ratio, not the diameter ratio.')],
    H3('A₁v₁ = A₂v₂.', 'Smaller area, faster water.', '0.849 × 133.3.'), `0.849 × 133.3 ≈ ${Q(VH3 * R3, 'm/s')}: more than a hundred times faster than in the hose.`),
  'sq-block': q('continuity', 'Challenge', 'Ice blocks one nozzle, and in this model the same 100 L/min still flows through the other two. Their speed now? (Use 113 m/s for three nozzles.)', VN3 * 3 / 2, 'm/s',
    [tr(VN3, 'same-value', 'Less area for the same flow: the speed changes.'), tr(VN3 * 2 / 3, 'ratio-upside-down', 'Less area means faster, not slower.')],
    H3('Same flow, less area.', 'Two-thirds of the area.', '113 × 3 ÷ 2.'), `113 × 3 ÷ 2 ≈ ${Q(VN3 * 3 / 2, 'm/s')}.`),
  'sq-bern': ch('bernoulli', 'Foundation', 'Where is the water’s pressure lowest?', 'in the fast jet in the nozzle',
    [['in the slow water in the hose', 'faster-higher-pressure', 'Faster flow, lower pressure: the hose water is the slowest.'], ['the same everywhere', 'same-everywhere', 'The water speeds up into the nozzle, so its pressure changes.'], ['where the hose is widest', 'faster-higher-pressure', 'The widest place has the slowest water, so the highest pressure.']],
    H3('Where is it fastest?', 'Bernoulli: faster, lower pressure.', 'Find the fastest water: that’s where the pressure is lowest.'), 'In the nozzle, where it moves fastest.'),
  'sq-bern-why': ch('bernoulli', 'Application', 'Why does the pressure drop as the water enters the nozzle?', 'the water speeds up, and the push that speeds it up comes from the higher pressure behind it',
    [['water squashes smaller in the nozzle', 'water-compresses', 'Water barely compresses.'], ['the nozzle is colder', 'wrong-cause', 'Temperature isn’t the cause here: look at the speed.'], ['gravity pulls harder in the nozzle', 'wrong-cause', 'Gravity is the same in the hose and the nozzle: look at the speed.']],
    H3('Something must push the water faster.', 'A push needs a pressure difference.', 'Higher behind, lower ahead.'), 'The pressure difference is what speeds the water up.'),
  'sq-visc': ch('viscosity', 'Foundation', 'Viscosity is…', 'how strongly a fluid resists flowing',
    [['how heavy a fluid is for its volume', 'viscosity-is-density', 'That’s density. Honey and water have similar densities but very different viscosities.'], ['how hot a fluid is', 'wrong-cause', 'That’s temperature. Temperature can change viscosity, but it isn’t viscosity.'], ['how fast a fluid is moving', 'wrong-cause', 'That’s its speed. Viscosity is how much it resists flowing.']],
    H3('Honey vs water.', 'Not weight.', 'Resistance to flow.'), 'Viscosity is a fluid’s resistance to flowing.'),
  'sq-cold-oil': ch('viscosity', 'Application', 'On a cold night the cat’s hydraulic oil is thicker (more viscous). Through the same valve at the same pressure, it flows…', 'more slowly',
    [['faster', 'thicker-faster', 'Thicker means more viscous: more resistance, so less flow.'], ['at the same rate', 'viscosity-ignored', 'Viscosity resists flow: a thicker oil flows less for the same push.'], ['not at all, whatever the pressure', 'wrong-cause', 'Thick oil still flows; just more slowly.']],
    H3('More viscous = more resistance.', 'Same push.', 'Less flow.'), 'More slowly. (One maker lists a hydraulic oil preheater as an option on its groomer, F13.)'),
  'sq-damp-ratio': q('damper-flow', 'Application', 'A model damper: a 24 mm piston pushes oil through three 2.0 mm ports. The piston’s area ÷ the ports’ total area?', DAMP_RATIO, null,
    [tr(24 / 2, 'diameter-ratio', 'Areas go with the diameter squared.'), tr(circleArea(24) / circleArea(2), 'one-port', 'All three ports share the flow.'), tr(1 / DAMP_RATIO, 'ratio-upside-down', 'Big ÷ small: the piston’s area on top.')],
    H3('Areas go with d².', '24² ÷ (3 × 2²).', '576 ÷ 12.'), `24² ÷ (3 × 2²) = 576 ÷ 12 = ${N(DAMP_RATIO)}.`),
  'sq-damp-slow': q('damper-flow', 'Application', 'The shaft moves at 0.25 m/s. How fast is the oil in the ports?', DAMP.slow * DAMP_RATIO, 'm/s',
    [tr(DAMP.slow / DAMP_RATIO, 'ratio-upside-down', 'The oil speeds up in the small ports.'), tr(DAMP.slow * 144, 'one-port', 'All three ports share the flow.'), tr(DAMP.slow * 12, 'diameter-ratio', 'Use the area ratio, not the diameter ratio.')],
    H3('Continuity.', '× the area ratio.', '0.25 × 48.'), `0.25 × 48 = ${Q(DAMP.slow * DAMP_RATIO, 'm/s')}.`),
  'sq-damp-fast': q('damper-flow', 'Application', 'Now a sharp jolt pushes the shaft at 1.5 m/s. Oil speed?', DAMP.fast * DAMP_RATIO, 'm/s',
    [tr(DAMP.slow * DAMP_RATIO, 'same-value', 'The shaft is faster now: work it through again.'), tr(DAMP.fast * 144, 'one-port', 'All three ports share the flow.')],
    H3('Same ratio.', 'Faster shaft.', '1.5 × 48.'), `1.5 × 48 = ${Q(DAMP.fast * DAMP_RATIO, 'm/s')}: six times faster through the same ports.`),
  'sq-damp-why': ch('damper-flow', 'Foundation', 'Why does the damper push back harder when the shaft moves faster?', 'the oil must go faster through the same ports, which takes more pressure on the piston',
    [['the oil gets denser', 'viscosity-is-density', 'The oil’s density doesn’t change: its speed through the ports does.'], ['the ports open wider', 'wrong-cause', 'The ports stay the same size: that’s why the oil has to go faster.'], ['the oil cools down', 'wrong-cause', 'Nothing here cools the oil: look at how fast it has to go.']],
    H3('What did continuity give?', '12 → 72 m/s.', 'Faster flow through a small hole needs a bigger push.'), 'Faster oil through the same ports takes more pressure, so more force on the piston.'),
  'sq-air': ch('damper-flow', 'Application', 'Researchers modelled a moving ski and found part of its lift comes from air trapped in the snow as it’s squeezed (F1). Which is it most like?', 'oil squeezed through a damper’s small ports',
    [['a boat floating on a lake', 'buoyancy-not-float', 'Lesson 3 showed buoyancy is far too small.'], ['a steel spring', 'wrong-cause', 'The push here comes from a fluid’s pressure.'], ['ice floating in the pond', 'buoyancy-not-float', 'Floating is buoyancy, and Lesson 3 showed buoyancy is far too small.']],
    H3('Air in the pores has to escape.', 'Through small gaps.', 'What else pushes back when squeezed through small gaps?'), 'Like a damper: the fluid can’t escape fast enough, so its pressure rises and pushes back.'),
  'sq-air-snow': ch('damper-flow', 'Challenge', 'In the researchers’ model (straight running, 20 m/s), where does trapped air carry the bigger share of a ski’s lift?', 'fine, wind-packed snow',
    [['highly permeable fresh powder', 'powder-traps-more', 'Fresh powder’s open pores let the air escape.'], ['the same in both', 'wrong-cause', 'The model finds very different shares: about 40% in one, under 20% in the other.'], ['neither: the model finds no trapped-air lift', 'wrong-cause', 'The model does find trapped-air lift (F1): the question is where it’s bigger.']],
    H3('“Permeable” means air passes through easily.', 'Where can air escape more easily?', 'Read the research’s numbers above.'), 'Wind-packed: about 40% for skiing (F2). In highly permeable fresh powder it “drops substantially” (F2), to under 20% (F3), because the air escapes more easily. These are a model’s predictions, and 20 m/s is not a speed to ski.'),
  'kc-sq-1': q('continuity', 'Foundation', 'Water at 0.50 m/s in 4.0 cm² flows into 1.0 cm². Speed there?', continuitySpeed(4.0, 0.50, 1.0), 'm/s',
    [tr(0.50 / 4, 'ratio-upside-down', 'The water speeds up in the small opening.'), tr(0.50, 'same-value', 'Less area: the speed changes.')],
    H3('A₁v₁ = A₂v₂.', 'Ratio 4.', '0.50 × 4.'), `0.50 × 4 = ${Q(2.0, 'm/s')}.`),
  'kc-sq-2': ch('viscosity', 'Foundation', 'Which is true?', 'thicker oil flows more slowly through the same port at the same pressure',
    [['thicker oil flows faster', 'thicker-faster', 'Thicker means more viscous: more resistance, so less flow.'], ['thickness does not change flow', 'viscosity-ignored', 'Viscosity resists flow: thickness matters.'], ['thicker oil is always less dense', 'viscosity-is-density', 'Thickness is viscosity, not density: they are different properties.']],
    H3('Viscosity resists flow.', 'Thicker oil is more viscous.', 'Same push, more resistance: what happens to the flow?'), 'More viscous, slower.'),
  'kc-sq-3': ch('bernoulli', 'Foundation', 'In a flowing fluid, the pressure is…', 'lower where it moves faster',
    [['higher where it moves faster', 'faster-higher-pressure', 'Faster flow, lower pressure.'], ['the same everywhere in a flow', 'same-everywhere', 'Where the fluid speeds up, its pressure drops.'], ['lower where it moves slower', 'faster-higher-pressure', 'The slow water is at the higher pressure.']],
    H3('Bernoulli.', 'Think of the hose and the nozzle.', 'Where the water was fastest, was the pressure higher or lower?'), 'Lower where faster.')
};
export const SQ_IDS = ['p-sq-nozzle'];
export function squeezePractice(n) {
  const [lpm, k] = pick(P_SQ, n, 5), v = nozzleSpeed(lpm, k), one = circleArea(GUN.dNoz);
  return arrange({
    brief: `New nozzle set: ${lpm} L/min through ${k} nozzles of 2.5 mm (a model gun).`,
    sheet: { nozzles: [lpm, k] },
    'p-sq-nozzle': qty(v, 'm/s', { ideas: ['continuity'], level: 'beginner', prompt: `${lpm} L/min flows out through ${k} nozzles, each 2.5 mm across. Speed of the water in the nozzles?`,
      traps: [tr(nozzleSpeed(lpm, 1), 'one-nozzle'), tr((lpm / 1000) / (k * one * 1e-6), 'per-minute')],
      hints: H3('v = Q ÷ A, in m³/s and m².', `Q = ${lpm} ÷ 60,000 m³/s; one nozzle is π × 1.25² mm².`, `Total area: ${k} × ${N(one)} mm² = ${N(k * one)} × 10⁻⁶ m².`), solution: `${lpm} ÷ 60,000 = ${N(lpm / 60000)} m³/s; ÷ ${N(k * one * 1e-6)} m² ≈ ${Q(v, 'm/s')}.` })
  }, 'v' + n);
}

// ================================================================ written answers (A7)
const SAVE = `(Saved for your tutor and printed in the ${CREW.notebook}.)`;
export const WRITTEN = {
  'ai-write': { skills: ['pressure'], needs: ['ai-boots', 'ai-cat', 'ai-cat-vs-boots'], label: 'Ten tonnes on top, a person sinking (Lesson 1)', prompt: `${CREW.t} asks: “My cat weighs over ten tonnes and floats over the new snow, but I sank to my knees in boots. Why?” Explain with pressure and your numbers. Then: name one thing P = F ÷ A leaves out about how skis really float. ${SAVE}`,
    sample: `Pressure is weight ÷ area. The cat’s ${C(CAT_W)} N is spread over two tracks, about ${N(CAT_A)} m², so it presses only about ${N(CAT_P)} kPa. The model skier’s 784 N in boots sits on just 0.0640 m², about ${N(P('boot'))} kPa: about ${N(P('boot') / CAT_P)} times harder, so boots sink. P = F ÷ A leaves out the snow’s own strength and how it packs, and motion: a moving ski also gets lift from air trapped in the snow (F1).` },
  'bl-write': { skills: ['pascal'], needs: ['bl-ratio', 'bl-hold-p', 'bl-pump-f', 'bl-ma', 'bl-travel', 'bl-work'], label: 'Where’s the catch? (Lesson 2)', prompt: `${CREW.t} asks: “So the pump pushes with about 460 newtons and lifts 14,700. Where’s the catch?” Explain with Pascal’s principle and the trade-off. Then reflect: where else have you seen a small push do a big job, and what did it cost? ${SAVE}`,
    sample: `Pascal’s principle: the pump makes about ${N(HOLD_P)} MPa, and that same pressure acts everywhere in the oil. Force = P × A, so each 80 mm cylinder, with 16 times the pump piston’s area, pushes 16 times harder, and two of them give 32 times. The catch is distance: the oil the pump pushes out has to fill the cylinders, so the pump piston travels 32 times as far (${N(STROKES * 25 / 1000)} m for a 0.30 m lift). Force × distance is the same in and out (${C(BLADE_W * 0.30)} J), so no energy comes for free. A car jack is the same: lots of pumps for a small lift.` },
  'ln-write': { skills: ['pressure-depth'], needs: ['ln-column', 'ln-pump', 'ln-air-drop', 'ln-ratio', 'ln-buoy-pct'], label: 'Water, air and float (Lesson 3)', prompt: `${CREW.j} asks: “Why does the water line need extra pumps partway up, when the air outside hardly changes over the same 500 m?” Explain with ρgh and density. Then reflect: why might buoyancy feel like the obvious answer to float, and why isn’t it? ${SAVE}`,
    sample: `Δp = ρgh, and water is about 1,000 times denser than the air up here, so 500 m of water costs ${N(COLBAR)} bar (${C(COLUMN)} kPa) while the air changes by only about ${N(PB3 - PT3)} kPa. One pump at the bottom would have to make about ${N(PUMP_BAR)} bar to leave 20 bar at the top, so resorts add pumps partway up. Buoyancy feels obvious because skis “float”, but in powder it would only hold up about ${N(100 * 54.9 / 784)}% of a skier’s weight: float comes from spreading the weight, the snow packing and trapped air.` },
  'sq-write': { skills: ['damper-flow'], needs: ['sq-air', 'sq-air-snow', 'ln-buoy-pct'], label: 'A boat, a snowshoe or a damper? (Lesson 4)', prompt: `${CREW.t} asks: “So is a powder ski a boat, a snowshoe or a damper?” Use all four lessons. Then reflect: what surprised you most about the snow this morning? ${SAVE}`,
    sample: `Not a boat: buoyancy in powder is only about ${N(100 * 54.9 / 784)}% of the weight. Partly a snowshoe: spreading the weight over a big area lowers the pressure (Lesson 1). And when it’s moving, partly a damper: the air in the snow is squeezed and can’t escape fast enough, so it pushes back, more in wind-packed snow than in fresh powder, where it escapes easily. That last part is a computer model’s prediction, not a measurement.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'air', n: 1, title: 'Density and Pressure', short: 'Density and Pressure', minutes: '35', focus: 'Density and Pressure', badge: 'Density and Pressure', blurb: 'New snow’s density and how much of it is air; the pressure under boots, skis and Tavi’s snowcat; psi, bar and kgf/cm²; and gauge and absolute pressure.', graded: Object.keys(L1) },
  { id: 'blade', n: 2, title: 'Pascal’s Principle and Hydraulics', short: 'Pascal’s Principle and Hydraulics', minutes: '35', focus: 'Pascal’s Principle and Hydraulics', badge: 'Pascal’s Principle and Hydraulics', blurb: 'How a small pump and some oil lift the snowcat’s 1,500 kg blade: Pascal’s principle, force multiplication, the oil and the strokes it costs, and the chain from joystick to blade.', graded: Object.keys(L2) },
  { id: 'line', n: 3, title: 'Fluid Statics, Altitude, and Buoyancy', short: 'Fluid Statics, Altitude, and Buoyancy', minutes: '35', focus: 'Fluid Statics, Altitude, and Buoyancy', badge: 'Fluid Statics, Altitude, and Buoyancy', blurb: 'The snowmaking line from the pump house to the top hydrant: ρgh, the pump’s gauge, the thin air at altitude, and why buoyancy can’t explain float.', graded: Object.keys(L3) },
  { id: 'squeeze', n: 4, title: 'Fluid Flow and Damping', short: 'Fluid Flow and Damping', minutes: '35', focus: 'Fluid Flow and Damping', badge: 'Fluid Flow and Damping', blurb: 'A snow gun’s nozzles and continuity, Bernoulli without numbers, viscosity, a model damper, and the air squeezed out of snow under a moving ski.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  air: { ids: AI_IDS, questions: airPractice, count: P_AI.length, button: 'New footprint', note: 'A new load on a new footprint.' },
  blade: { ids: BL_IDS, questions: bladePractice, count: P_BL.length, button: 'New circuit', note: 'A new push, pump piston and cylinder.' },
  line: { ids: LN_IDS, questions: linePractice, count: P_LN.length, button: 'New hydrant', note: 'A new hydrant height and pressure.' },
  squeeze: { ids: SQ_IDS, questions: squeezePractice, count: P_SQ.length, button: 'New nozzle set', note: 'A new flow and number of nozzles.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-ai-density', 'f-ai-pressure', 'f-ai-units', 'f-bl-force', 'f-bl-travel', 'f-bl-chain', 'f-ln-column', 'f-ln-air', 'f-ln-buoy', 'f-sq-cont', 'f-sq-port', 'f-sq-bern'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-ai-density': ['density'], 'f-ai-pressure': ['pressure'], 'f-ai-units': ['pressure-units'],
  'f-bl-force': ['hydraulic-advantage'], 'f-bl-travel': ['piston-travel'], 'f-bl-chain': ['brake-chain'],
  'f-ln-column': ['pressure-depth'], 'f-ln-air': ['altitude'], 'f-ln-buoy': ['buoyancy'],
  'f-sq-cont': ['continuity'], 'f-sq-port': ['damper-flow'], 'f-sq-bern': ['bernoulli']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]] (unit null: a plain number; 'choice').
export function finalKeys(X) {
  const [dm, dV] = X['f-ai-density'], [pF, pA] = X['f-ai-pressure'], [uk] = X['f-ai-units'], [hF, h1, h2] = X['f-bl-force'], [t1, ts, tn, t2] = X['f-bl-travel'], [cm, cd, cp] = X['f-bl-chain'];
  const [gb, gh] = X['f-ln-column'], [ah] = X['f-ln-air'], [bV, bR] = X['f-ln-buoy'], [a1, v1, a2] = X['f-sq-cont'], [pd, pv, pn, pp] = X['f-sq-port'];
  const cW = cm * G, cP = holdPressure(cW, cd, 2), col = pressureAtDepth(0, RHO.water, gh) / BAR_KPA;
  return {
    'f-ai-density': [density(dm, dV), 'kg/m³', [[dV / dm, 'inverted-rate'], [dm * dV, 'multiplied']]],
    'f-ai-pressure': [pressure(pF, pA) / 1000, 'kPa', [[pF * pA / 1000, 'multiplied'], [pressure(pF, pA), 'pa-for-kpa']]],
    'f-ai-units': [uk / PSI_KPA, null, [[uk * PSI_KPA, 'inverted-conversion'], [uk, 'same-value']]],
    'f-bl-force': [hydraulicForce(hF, h1, h2), 'N', [[hF * h2 / h1, 'diameter-ratio'], [hF * (h1 / h2) ** 2, 'ratio-upside-down']]],
    'f-bl-travel': [pistonTravel(ts, t1, t2, tn), 'mm', [[pistonTravel(ts, t1, t2, 1), 'one-cylinder'], [ts * (t2 / t1) ** 2 / tn, 'ratio-upside-down']]],
    'f-bl-chain': [cP * circleArea(cp), 'N', [[2 * cP * circleArea(cp), 'one-cylinder'], [cW / (2 * cd / cp), 'diameter-ratio'], [cm / (2 * (cd / cp) ** 2), 'mass-not-weight']]],
    'f-ln-column': [topGauge(gb, gh), 'bar', [[gb + col, 'added'], [col, 'column-only']]],
    'f-ln-air': [nasaPressure(ah), 'kPa', [[101.29, 'sea-level'], [101.29 * ((15.04 + 0.00649 * ah + 273.1) / 288.08) ** 5.256, 'added']]],
    'f-ln-buoy': [buoy(bV, bR), 'N', [[bV * bR, 'mass-for-force']]],
    'f-sq-cont': [continuitySpeed(a1, v1, a2), 'm/s', [[continuitySpeed(a2, v1, a1), 'ratio-upside-down'], [v1, 'same-value']]],
    'f-sq-port': [pv * pd ** 2 / (pn * pp ** 2), 'm/s', [[pv * pd ** 2 / pp ** 2, 'one-port'], [pv * pd / (pn * pp), 'diameter-ratio']]],
    'f-sq-bern': [X['f-sq-bern'][0], 'choice', []]
  };
}
// f-sq-bern: one flow per round (A7), the fastest place listed first.
const BERN = {
  gun: ['A snow gun: a wide hose feeds three tiny nozzles.', 'in the nozzles, where the water is fastest', 'in the hose, where the water is slowest', 'at the hose’s widest point'],
  fitting: ['A water line narrows at a fitting, then widens again.', 'in the narrow fitting, where the water is fastest', 'in the wide pipe before the fitting, where the water is slowest', 'where the pipe is widest'],
  port: ['Oil is pushed from a damper’s wide body through a small port.', 'in the port, where the oil is fastest', 'in the damper’s wide body, where the oil is slowest', 'where the body is widest'],
  thumb: ['A thumb half covers the end of a garden hose.', 'under the thumb, where the water squirts out fastest', 'back in the hose, where the water is slowest', 'where the hose is widest']
};
const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), ideas = id => FINAL_SKILLS[id];
  const F = (id, level, prompt, hints, solution) => { const [v, unit, traps] = K[id], t = traps.map(([x, code]) => tr(x, code)); return unit ? qty(v, unit, { ideas: ideas(id), level, prompt, hints, solution, traps: t }) : num(v, { ideas: ideas(id), level, prompt, hints, solution, traps: t }); };
  const [dm, dV] = X['f-ai-density'], [pF, pA] = X['f-ai-pressure'], [uk] = X['f-ai-units'], [hF, h1, h2] = X['f-bl-force'], [t1, ts, tn, t2] = X['f-bl-travel'], [cm, cd, cp] = X['f-bl-chain'];
  const [gb, gh] = X['f-ln-column'], [ah] = X['f-ln-air'], [bV, bR] = X['f-ln-buoy'], [a1, v1, a2] = X['f-sq-cont'], [pd, pv, pn, pp] = X['f-sq-port'];
  const U = k => (K[k][1] ? Q(K[k][0], K[k][1]) : N(K[k][0])), col = pressureAtDepth(0, RHO.water, gh) / BAR_KPA, inWater = bR === RHO.water;
  const [flowText, right, slow, wide] = BERN[X['f-sq-bern'][0]];
  const bern = choice(`${flowText} Where is the pressure lowest?`, right,
    [[slow, 'faster-higher-pressure', 'The slowest place has the highest pressure.'], ['the same everywhere', 'same-everywhere', 'Where the flow speeds up, its pressure drops.'], [wide, 'faster-higher-pressure', 'The widest place has the slowest flow, so the highest pressure.']],
    { ideas: ideas('f-sq-bern'), level: 'intermediate', hints: H3('Where is the flow fastest?', 'Bernoulli: faster flow, lower pressure.', 'The narrowest opening has the fastest flow.'), solution: `Lowest ${right}.` });
  return arrange({
    brief: `Round ${X.id}: new snow, new circuits, new lines and new flows at ${CREW.resort}, with new numbers. Type each answer with its unit, to three significant figures where it isn’t exact.`,
    round: X,
    'f-ai-density': F('f-ai-density', 'beginner', `A snow core: ${f3(dm)} kg in ${dV.toFixed(5)} m³. Density?`, H3('Density is mass ÷ volume.', 'kg ÷ m³.', `${f3(dm)} ÷ ${dV.toFixed(5)}.`), `${f3(dm)} ÷ ${dV.toFixed(5)} = ${U('f-ai-density')}.`),
    'f-ai-pressure': F('f-ai-pressure', 'intermediate', `${pF} N on ${pA < 0.1 ? pA.toFixed(4) : f3(pA)} m². Pressure, in kPa?`, H3('P = F ÷ A.', 'In Pa first.', '÷ 1,000 for kPa.'), `${pF} ÷ ${pA} = ${C(pressure(pF, pA))} Pa = ${U('f-ai-pressure')}.`),
    'f-ai-units': F('f-ai-units', 'beginner', `${uk.toPrecision(3)} kPa in psi? (1 psi = 6.895 kPa)`, H3('A psi is bigger than a kPa.', 'So divide.', `${uk.toPrecision(3)} ÷ 6.895.`), `${uk.toPrecision(3)} ÷ 6.895 ≈ ${U('f-ai-units')} psi.`),
    'f-bl-force': F('f-bl-force', 'intermediate', `${hF} N on ${an(h1)} ${h1} mm piston; output cylinder ${h2} mm. Output force?`, H3('F_out = F_in × A_out ÷ A_in.', `Area ratio = (${h2} ÷ ${h1})².`, `${hF} × ${N((h2 / h1) ** 2)}.`), `${hF} × (${h2} ÷ ${h1})² = ${U('f-bl-force')}.`),
    'f-bl-travel': F('f-bl-travel', 'intermediate', `${An(t1)} ${t1} mm pump piston moves ${ts} mm into two ${t2} mm cylinders. How far does each move?`, H3('The oil’s volume is the same in and out.', `Two cylinders share it: each gets ${ts} × ${t1}² ÷ (2 × ${t2}²).`, `${ts} × ${t1 * t1} ÷ ${2 * t2 * t2}.`), `${ts} × ${t1}² ÷ (2 × ${t2}²) ≈ ${U('f-bl-travel')}.`),
    'f-bl-chain': F('f-bl-chain', 'advanced', `A blade of ${C(cm)} kg rests on two ${cd} mm cylinders, fed by ${an(cp)} ${cp} mm pump piston. What force must the pump piston push with to hold it?`, H3(`Weight first: ${C(cm)} × 9.8 N.`, `Pressure = weight ÷ (2 × the area of ${an(cd)} ${cd} mm cylinder).`, 'Pump force = that pressure × the pump piston’s area.'), `W = ${C(cm * G)} N; P = W ÷ (2 × ${N(circleArea(cd))} mm²) ≈ ${N(holdPressure(cm * G, cd, 2))} MPa; × ${N(circleArea(cp))} mm² ≈ ${U('f-bl-chain')}.`),
    'f-ln-column': F('f-ln-column', 'intermediate', `The pump gauge reads ${gb} bar; a hydrant ${gh} m higher, still water. Its gauge? (Ignore the air.)`, H3('Going up costs ρgh.', `ρgh for ${gh} m = ${N(col)} bar.`, `${gb} − ${N(col)}.`), `${gb} − ${N(col)} = ${U('f-ln-column')}.`),
    'f-ln-air': F('f-ln-air', 'intermediate', `NASA’s model (F14) at ${C(ah)} m. Air pressure?`, H3(`T = 15.04 − 0.00649 × ${C(ah)}.`, 'p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256.', `T = ${N(nasaTemperature(ah))} °C.`), `T = ${N(nasaTemperature(ah))} °C; p ≈ ${U('f-ln-air')}.`),
    'f-ln-buoy': F('f-ln-buoy', 'advanced', inWater ? `${f3(bV)} m³ held fully under water (${C(bR)} kg/m³). Buoyant force?` : `A thought experiment: ${f3(bV)} m³ fully buried in powder of ${bR} kg/m³, treated as a fluid. Buoyant force?`, H3('Archimedes: the weight of the fluid moved aside.', 'Its mass is ρV.', '× 9.8 for the weight.'), `${C(bR)} × ${f3(bV)} × 9.8 = ${U('f-ln-buoy')}.`),
    'f-sq-cont': F('f-sq-cont', 'beginner', `Water at ${f2(v1)} m/s in ${a1.toFixed(1)} cm² flows into ${f2(a2)} cm². Speed there?`, H3('A₁v₁ = A₂v₂.', `Area ratio ${a1.toFixed(1)} ÷ ${f2(a2)}.`, `${f2(v1)} × ${N(a1 / a2)}.`), `${f2(v1)} × ${a1.toFixed(1)} ÷ ${f2(a2)} = ${U('f-sq-cont')}.`),
    'f-sq-port': F('f-sq-port', 'intermediate', `${An(pd)} ${pd} mm damper piston at ${f2(pv)} m/s pushes oil through ${pn} ports of ${pp.toFixed(1)} mm. Oil speed?`, H3('Continuity: the oil’s volume per second is the same.', `Area ratio = ${pd}² ÷ (${pn} × ${pp.toFixed(1)}²).`, `${f2(pv)} × ${N(pd ** 2 / (pn * pp ** 2))}.`), `${f2(pv)} × ${pd}² ÷ (${pn} × ${pp.toFixed(1)}²) = ${U('f-sq-port')}.`),
    'f-sq-bern': bern
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

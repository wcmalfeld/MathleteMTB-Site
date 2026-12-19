// Hot Rotor: every graded question (spec A7), computed from the model
// (logic/model.js, which uses the kit's thermal.js), never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) with feedback that names the mistake. Energies,
// powers, pressures, speeds, specific heats and J/K quantities are quantities
// (the kit's quantity ask type, lesson-kit/quantity.js): typed with a unit and
// accepted within ±1% (at least ±0.01) in any unit of the right kind. Every
// temperature and temperature change (°C, K or °F), the cooling rate, the
// amount of gas (mol) and the ratios are plain numbers with their unit named
// in the prompt, because temperature scales have offsets. Where a prompt
// shows a rounded model value (45.2 and 41.4 J/°C, 10.5 °C, −6.57 °C,
// 276.85 °C, 12,000 J, 1.96 m/s, 1,922 W, 205 W, 1,717 W, 1,030 W, 958 W,
// 273.3 kPa, 248.5 kPa, 2.577 MJ), the key is computed from the value shown
// (A7). Practice sheets and the final's rounds are built from the same model
// functions with new numbers. Levels: Foundation, Application, Challenge
// (stored as beginner, intermediate, advanced). No hint prints its own
// answer. The tests (scripts/test-hot-rotor.mjs) recompute every value.
// Pure; no DOM.

import { windowOf, unitOf, KIND_EXAMPLES } from '../../lesson-kit/quantity.js';
import { G, STORY, MASS, SPLIT, C, K, M_RING, M_CTR, ROTOR_G, V_STOP, V_SEC, T_SEC, RHO_AIR, CDA, H_COOL, E_RING, A_ARMS, D_ARMS, T_HALT_K, T_PEAK_K, DOT, H_VAL, H_TOP,
  T_TENT, SET, V_TIRE, T_WARM, EFF, CRANK, Q_ENTROPY, T_RING_HOT, SHOWN, R_GAS, SIGMA,
  cToK, kToC, cToF, fToC, changeCToF, heat, riseFrom, specificHeatFrom, heatCapacity, equilibriumTemp, conductionRate, radiationPower, convectionPower, steadyTemp, coolingRate,
  pressureAtFixedVolume, moles, firstLaw, heatFromEfficiency, inputFromEfficiency, entropyChange,
  N, N1, N2, C0, Q, pick, P_RD, P_SP, P_HT, P_GL, P_EN, ROUNDS, P_VALLEY_SHOWN } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['J/(kg·°C)', ' joules per kilogram per degree Celsius'], ['J/(kg·K)', ' joules per kilogram per kelvin'], ['J/°C', ' joules per degree Celsius'], ['J/K', ' joules per kelvin'], ['W/°C', ' watts per degree Celsius'],
  ['J/(mol·K)', ' joules per mole per kelvin'], ['kg/m³', ' kilograms per cubic metre'], ['m/s²', ' metres per second squared'], ['m/s', ' metres per second'],
  ['m²', ' square metres'], ['mm²', ' square millimetres'], ['m³', ' cubic metres'], ['°C', ' degrees Celsius'], ['°F', ' degrees Fahrenheit'],
  ['ΔE_int', 'change in internal energy'], ['E_int', 'internal energy'], ['T_air', 'T air'], ['P_in', 'P in'], ['P_out', 'P out'], ['W_out', 'W out'], ['E_in', 'E in'], ['C_dA', 'C d A'], ['P_PE', 'P potential'], ['P_drag', 'P drag'], ['P_brake', 'P brake'],
  ['T₁', 'T 1'], ['T₂', 'T 2'], ['P₁', 'P 1'], ['P₂', 'P 2'], ['C₁', 'C 1'], ['C₂', 'C 2'], ['⁻¹', ' to the minus 1'], ['⁻⁸', ' to the minus 8'], ['⁻⁵', ' to the minus 5'], ['⁻⁴', ' to the minus 4'], ['⁵', ' to the 5'], ['¹⁰', ' to the 10'], ['⁴', ' to the fourth'],
  ['σ', 'sigma'], ['ρ', 'rho'], ['Δ', 'change in '], ['π', ' pi '], ['²', ' squared'], ['³', ' cubed'], ['°', ' degrees'],
  ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['·', ' '], ['∝', ' is proportional to '], [' ', '']];   //  : the narrow space between digit groups, written as an escape so it can't turn into a plain space
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kPa\b/g, '$1 kilopascals').replace(/(\d)\s?Pa\b/g, '$1 pascals').replace(/(\d)\s?kJ\b/g, '$1 kilojoules').replace(/(\d)\s?MJ\b/g, '$1 megajoules').replace(/(\d)\s?J\b/g, '$1 joules')
  .replace(/(\d)\s?kW\b/g, '$1 kilowatts').replace(/(\d)\s?W\b/g, '$1 watts').replace(/(\d)\s?mol\b/g, '$1 moles').replace(/(\d)\s?K\b/g, '$1 kelvin')
  .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?mm\b/g, '$1 millimetres').replace(/(\d)\s?L\b/g, '$1 litres').replace(/(\d)\s?g\b/g, '$1 grams')
  .replace(/(\d)\s?m\b(?![/²³])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8)
const F_SCALE = 'K = °C + 273.15; °F = 1.8 × °C + 32.', F_HEAT = 'Mass in kg; the right c; ΔT is a change; one scale throughout.', F_KE = 'KE = ½mv².', F_SHARE = 'Front 60%, rear 40% (model).';
const F_SEC = 'PE per second = mg × drop per second; drag power ½ρC_dAv³; brakes get what’s left; energy = power × time.', F_COND = 'Area in m², length in m; Q/t = kAΔT ÷ d.', F_RAD = 'Kelvin, to the fourth power, times e.';
const F_CONV = 'Use T − T_air; the h for that speed; °C per second = W ÷ (J per °C).', F_GAS = 'Absolute pressure in Pa, temperature in K; subtract the outside air at the end.', F_SIGN = 'Heat in is +Q; work by the system is +W; heat leaving gives a negative ΔS.';
const F_EFF = 'Eff = out ÷ in; heat = in − out.', F_2ND = 'Energy is conserved; it spreads out, heat flows hot to cold, and total entropy rises.';
const A8 = [
  ['same-value', 'Repeats a given or earlier number', 'Something changed: work it through.'],
  ['heat-is-temperature', 'Mixes up heat and temperature', 'Temperature: how hot. Thermal energy: how much. Heat: energy moving.'], ['more-stuff-hotter', 'Thinks hotter means more thermal energy', 'Hotter isn’t more energy. Count the mass too.'],
  ['added-273', 'Adds 273.15 going from K to °C', 'Kelvin numbers are bigger: subtract to get °C.'], ['subtracted-273', 'Subtracts 273.15 going from °C to K', 'Kelvin is the bigger number: add.'],
  ['forgot-32', 'Leaves out the + 32', 'Add the 32.'], ['inverted-scale', 'Converts °C and °F the wrong way', 'From °C to °F: × 1.8, then + 32. Back: − 32, then ÷ 1.8.'], ['forgot-ratio', 'Subtracts 32 but doesn’t divide by 1.8', 'Now divide by 1.8.'],
  ['added-32-to-change', 'Adds 32 to a temperature change', 'The 32 cancels in a change: × 1.8 only.'], ['simple-average', 'Averages without weighting by J per °C', 'They don’t hold the same per degree: weight them.'],
  ['grams-for-kg', 'Uses grams where kg belong', F_HEAT], ['forgot-mass', 'Leaves the mass out', 'That’s per kilogram. Multiply (or divide) by the mass.'], ['forgot-dt', 'Leaves ΔT out', F_HEAT], ['wrong-material', 'Uses another material’s c or k', 'Use the right material’s value from the table.'],
  ['forgot-start', 'Forgets the starting temperature', 'That’s the rise. Add it to where it started.'], ['subtracted-start', 'Subtracts the start instead of adding it', 'A rise adds to the start.'], ['kelvin-minus-celsius', 'Mixes kelvin and °C in one difference', 'Use one scale for both temperatures.'],
  ['inverse-flipped', 'Thinks a bigger c means a bigger rise', 'A bigger c means a smaller rise for the same energy.'], ['capacity-mixup', 'Thinks heat capacity depends on temperature, size or conductivity', 'Heat capacity is m × c.'],
  ['no-difference', 'Thinks heat flows without a temperature difference', 'No temperature difference, no net heat flow.'], ['estimate-direction', 'Misjudges which way a model’s estimate leans', 'Some heat leaves during the stop, so the real rise is smaller: an upper estimate.'],
  ['forgot-half', 'Leaves out a ½', 'Don’t forget the ½.'], ['forgot-square', 'Doesn’t square the speed', 'Square the speed.'], ['forgot-root', 'Gives v² for v', 'That’s v². Take the square root.'],
  ['whole-energy', 'Gives one brake the whole energy', 'Only the front’s share.'], ['swapped-brakes', 'Uses the other brake’s share', F_SHARE],
  ['forgot-g', 'Leaves g out', F_SEC], ['whole-speed', 'Uses the whole speed as the drop', 'Only the drop counts, not the whole speed along the slope.'], ['v-squared', 'Uses v² for drag power', 'Power is force × speed: v³.'],
  ['forgot-drag', 'Gives the brakes all the PE', 'Drag takes some away from the brakes.'], ['added-drag', 'Adds drag instead of subtracting it', 'Drag takes some away from the brakes.'], ['forgot-time', 'Leaves the time out', 'Power is per second: × the seconds.'],
  ['mode-mixup', 'Confuses conduction, convection and radiation', 'Touching: conduction. Flowing: convection. Light: radiation.'],
  ['mm2-not-m2', 'Uses mm² as m²', '1 mm² = 10⁻⁶ m².'], ['mm-not-m', 'Uses mm as m', 'Length in metres.'], ['ratio-upside-down', 'Uses a ratio the wrong way round', 'Which is bigger? Put it on top.'], ['multiplied', 'Multiplies where it should divide', 'Check the formula: which goes on the bottom?'],
  ['celsius-for-kelvin', 'Uses °C where kelvin is needed', 'This formula needs kelvin.'], ['forgot-e', 'Leaves out the emissivity', 'Multiply by e.'], ['linear-t4', 'Treats T⁴ as T', F_RAD], ['squared-t4', 'Treats T⁴ as T²', F_RAD],
  ['forgot-air', 'Leaves out the air’s temperature', 'Use the difference from the air.'], ['added-air', 'Adds the air’s temperature', 'Use the difference from the air.'], ['wrong-speed', 'Uses another speed’s h', 'Use the cooling coefficient for that speed.'], ['power-for-rate', 'Gives the power for the cooling rate', 'That’s joules per second. Divide by J per °C.'],
  ['mass-sets-steady', 'Thinks a heavier ring settles cooler', 'Mass isn’t in T_air + P ÷ h. It only slows the climb.'], ['cooling-factor-missed', 'Misses what sets a cooling rate', 'That one does speed cooling: it raises A, h or ΔT.'],
  ['gauge-in-gas-law', 'Puts gauge pressure into the gas law', 'The gas law needs absolute pressure.'], ['kpa-for-pa', 'Uses kPa where Pa belong', 'Pressure in Pa: × 1000.'], ['celsius-ratio', 'Uses a ratio of °C temperatures', '°C ratios break at zero. Use kelvin.'],
  ['inverted-ratio', 'Uses the temperature ratio upside down', 'Colder: smaller. Warmer: bigger.'], ['absolute-for-gauge', 'Gives the absolute pressure for the gauge', 'Gauge = absolute − the air outside.'], ['subtracted', 'Subtracts the air instead of adding it', 'Absolute = gauge + the air outside.'], ['forgot-cold', 'Leaves out the cold (Unit 8’s answer)', 'That’s Unit 8’s answer, without the cold.'],
  ['sign-slip', 'Gets a sign wrong', F_SIGN],
  ['inverted-rate', 'Flips an efficiency', F_EFF], ['input-for-heat', 'Gives the input for the heat', F_EFF], ['heat-of-output', 'Takes the heat as a share of the output', '80% of the input, not the output.'], ['work-for-heat', 'Gives the work for the heat', F_EFF], ['heat-for-input', 'Gives the heat for the input', F_EFF],
  ['wrong-height', 'Uses an altitude for a drop', 'Use the drop, 3,330 − 700.'],
  ['energy-lost', 'Thinks energy is destroyed', 'Energy isn’t destroyed. It spreads out.'], ['cold-flows-in', 'Thinks heat flows from cold to hot', 'Never cold to hot on its own.'], ['conserved-entropy', 'Thinks entropy is conserved', 'Energy is conserved; entropy isn’t. It goes up.'],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never needed from a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  scales: { label: 'Scales', codes: ['added-273', 'subtracted-273', 'forgot-32', 'inverted-scale', 'forgot-ratio', 'added-32-to-change', 'simple-average', 'heat-is-temperature', 'more-stuff-hotter', 'no-difference', 'wrong-unit'] },
  heat: { label: 'Heat and Q = mcΔT', codes: ['same-value', 'grams-for-kg', 'forgot-mass', 'forgot-dt', 'wrong-material', 'forgot-start', 'subtracted-start', 'kelvin-minus-celsius', 'inverse-flipped', 'capacity-mixup'] },
  braking: { label: 'Braking energy', codes: ['forgot-half', 'forgot-square', 'forgot-root', 'whole-energy', 'swapped-brakes', 'forgot-g', 'whole-speed', 'v-squared', 'forgot-drag', 'added-drag', 'forgot-time', 'wrong-height', 'estimate-direction'] },
  transfer: { label: 'Conduction and radiation', codes: ['mode-mixup', 'mm2-not-m2', 'mm-not-m', 'ratio-upside-down', 'multiplied', 'celsius-for-kelvin', 'forgot-e', 'linear-t4', 'squared-t4'] },
  cooling: { label: 'Convection and plateaus', codes: ['forgot-air', 'added-air', 'wrong-speed', 'power-for-rate', 'mass-sets-steady', 'cooling-factor-missed'] },
  gas: { label: 'Gas law', codes: ['gauge-in-gas-law', 'kpa-for-pa', 'celsius-ratio', 'inverted-ratio', 'absolute-for-gauge', 'subtracted', 'forgot-cold'] },
  first: { label: 'First law and signs', codes: ['sign-slip', 'sign'] },
  entropy: { label: 'Efficiency and entropy', codes: ['inverted-rate', 'input-for-heat', 'heat-of-output', 'work-for-heat', 'heat-for-input', 'energy-lost', 'cold-flows-in', 'conserved-entropy'] }
};

// ---------------------------------------------------------------- question builders
// The box's example is its kind's (quantity.js), unless that example would land in this answer's window (the
// tent-to-trail table reaches 125 kPa): then a lab example of the same kind, so no example is ever an answer.
const ALT_EXAMPLES = { pressure: 'a pressure, e.g. 3.5 bar (or kPa, psi)' };
const exampleHits = (ex, v, unit) => { const m = /e\.g\. (−?[\d.]+) ([^ )(,]+(?:\([^)]*\))?)/.exec(ex || ''), u = m && unitOf(m[2]), a = unitOf(unit); return !!(u && a && Math.abs(Number(m[1]) * u.factor - v * a.factor) <= windowOf(v) * a.factor); };
const expectOf = (unit, v) => { const u = unitOf(unit); if (!u) return undefined; const ex = KIND_EXAMPLES[u.kind]; return exampleHits(ex, v, unit) && ALT_EXAMPLES[u.kind] ? ALT_EXAMPLES[u.kind] : ex; };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: rest.tolerance ?? windowOf(v), show: rest.show || Q(v, unit), expect: expectOf(unit, v), traps: trapsFor(v, traps) };
}
// A plain number (a temperature, a change, a rate, moles, a ratio), with the same window. unit names it in the label.
function num(v, unitWord, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: `Your answer (${unitWord}, as a number)`, ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, code] wrongs (the code's feedback is shown).
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1] || 'wrong', w[2]))], hints: o.hints, solution: o.solution });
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
  'phys1.temperature-and-heat': ['temperature-heat', 'temperature-scales', 'thermal-equilibrium'],
  'phys1.specific-heat': ['specific-heat', 'braking-heat', 'heat-capacity'],
  'phys1.heat-transfer': ['transfer-modes', 'cooling-factors', 'cooling-design'],
  'phys1.thermodynamics': ['gas-law', 'pressure-temperature', 'first-law'],
  'phys1.entropy': ['second-law', 'efficiency-limit', 'entropy']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'temperature-heat': 'Temperature, thermal energy and heat', 'temperature-scales': 'Celsius, kelvin and Fahrenheit', 'thermal-equilibrium': 'Thermal equilibrium',
  'specific-heat': 'Q = mcΔT and specific heat', 'braking-heat': 'Braking energy into the rotor', 'heat-capacity': 'Heat capacity: materials and masses',
  'transfer-modes': 'Conduction, convection and radiation', 'cooling-factors': 'What sets a cooling rate', 'cooling-design': 'Judging a cooling design by its plateau',
  'gas-law': 'The ideal gas law, PV = nRT', 'pressure-temperature': 'A sealed tire’s pressure and temperature', 'first-law': 'The first law, ΔE_int = Q − W',
  'second-law': 'The second law: hot to cold, one way', 'efficiency-limit': 'Efficiency and why it’s never 100%', entropy: 'Entropy, ΔS = Q ÷ T'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'readout', name: 'Temperature, Heat, and Thermal Energy', ideas: TOPICS['phys1.temperature-and-heat'] },
  { id: 'stop', name: 'Specific Heat', ideas: TOPICS['phys1.specific-heat'] },
  { id: 'cool', name: 'Heat Transfer', ideas: TOPICS['phys1.heat-transfer'] },
  { id: 'cold', name: 'Gas Laws and the First Law', ideas: TOPICS['phys1.thermodynamics'] },
  { id: 'oneway', name: 'Efficiency and Entropy', ideas: TOPICS['phys1.entropy'] }
];

const S = SHOWN, T0 = STORY.first, R = STORY.rider;
const L = { b: 'beginner', i: 'intermediate', a: 'advanced' };
const deg = 'number of °C', kel = 'number of K', fah = 'number of °F';

// ================================================================ Lesson 1: The Readout
const L1 = {
  'rd-heat-def': choice('In physics, heat is…', 'energy moving from a hotter thing to a colder one',
    [['how hot something is', 'heat-is-temperature', 'That’s temperature. Heat is energy on the move.'], ['the energy stored in an object', 'heat-is-temperature', 'That’s thermal energy. Heat is energy on the move.'], ['a kind of fuel', 'heat-is-temperature']],
    { ideas: ['temperature-heat'], level: L.b, hints: Hn('Is heat something an object has?', 'Or something that flows?', 'What makes it flow?'), solution: 'Heat is energy in transfer, driven by a temperature difference.' }),
  'rd-energy-vs-temp': choice(`A 0.100 kg rotor at 200 °C and the team’s 50 kg water tank at 20 °C. Which holds more thermal energy?`, 'the water tank: far more stuff, even though it’s cooler',
    [['the rotor, because it’s hotter', 'more-stuff-hotter'], ['the same', 'more-stuff-hotter'], ['neither has any', 'more-stuff-hotter', 'Anything above absolute zero holds thermal energy.']],
    { ideas: ['temperature-heat'], hints: Hn('Temperature isn’t the amount.', 'Thermal energy grows with mass.', 'Compare the masses.'), solution: 'Thermal energy depends on how much there is, not just how hot: the tank has 500 times the mass.' }),
  'rd-k-c': num(kToC(T_HALT_K), deg, { ideas: ['temperature-scales'], level: L.b, prompt: `The study stopped its tests at about ${T_HALT_K} K (F3). In °C? (Type the number.)`,
    traps: [tr(T_HALT_K + 273.15, 'added-273'), tr(T_HALT_K, 'same-value')], hints: Hn('K = °C + 273.15.', 'Go the other way.', 'Subtract 273.15.'), solution: `${T_HALT_K} − 273.15 = ${N2(kToC(T_HALT_K))} °C.` }),
  'rd-peak': num(kToC(T_PEAK_K), deg, { ideas: ['temperature-scales'], level: L.b, prompt: `The study’s pads gripped best near ${T_PEAK_K} K (F2: between 406 and 410 K). In °C? (Type the number.)`,
    traps: [tr(T_PEAK_K + 273.15, 'added-273'), tr(T_PEAK_K, 'same-value')], hints: Hn('Same rule as before.', 'K → °C: subtract.', `${T_PEAK_K} − 273.15.`), solution: `${T_PEAK_K} − 273.15 = ${N2(kToC(T_PEAK_K))} °C.` }),
  'rd-c-k': num(cToK(DOT.dry[4]), kel, { ideas: ['temperature-scales'], level: L.b, prompt: `The US standard’s DOT 4 fluid must boil no lower than ${DOT.dry[4]} °C (F9). In K? (Type the number.)`,
    traps: [tr(DOT.dry[4] - 273.15, 'subtracted-273'), tr(DOT.dry[4], 'same-value')], hints: Hn('°C → K.', 'Add.', '+ 273.15.'), solution: `${DOT.dry[4]} + 273.15 = ${N2(cToK(DOT.dry[4]))} K.` }),
  'rd-c-f': num(cToF(DOT.dry[4]), fah, { ideas: ['temperature-scales'], prompt: `${DOT.dry[4]} °C in °F, for the team’s US sponsor? (Type the number.)`,
    traps: [tr(1.8 * DOT.dry[4], 'forgot-32'), tr(DOT.dry[4] * 5 / 9 + 32, 'inverted-scale'), tr(fToC(DOT.dry[4]), 'inverted-scale')], hints: Hn('°F = 1.8 × °C + 32.', 'Multiply first.', 'Then add 32.'), solution: `1.8 × ${DOT.dry[4]} + 32 = ${N(cToF(DOT.dry[4]))} °F (F9 lists 446 °F).` }),
  'rd-start-k': num(cToK(S.tTop), kel, { ideas: ['temperature-scales'], prompt: `NASA’s model puts the start’s air at ${N2(S.tTop)} °C (F17). In K? (Type the number.)`,
    traps: [tr(273.15 - S.tTop, 'sign-slip', `${N2(S.tTop)} is below zero: the kelvin value is below 273.15.`), tr(S.tTop - 273.15, 'subtracted-273')], hints: Hn('Add 273.15.', 'Adding a negative is subtracting.', `273.15 − ${N2(-S.tTop)}.`), solution: `273.15 − ${N2(-S.tTop)} = ${N2(cToK(S.tTop))} K.` }),
  'rd-start-f': num(cToF(S.tTop), fah, { ideas: ['temperature-scales'], prompt: `${N2(S.tTop)} °C in °F? (Type the number.)`,
    traps: [tr(1.8 * S.tTop, 'forgot-32'), tr(S.tTop * 5 / 9 + 32, 'inverted-scale')], hints: Hn('× 1.8 first.', `${N2(S.tTop)} × 1.8 is negative.`, 'Then + 32.'), solution: `${N2(1.8 * S.tTop)} + 32 = ${N2(cToF(S.tTop))} °F.` }),
  'rd-diff-k': num(150, 'number of kelvin', { ideas: ['temperature-scales'], prompt: 'One hard stop warms the ring by 150 °C. By how many kelvin? (Type the number.)',
    traps: [tr(150 + 273.15, 'added-273', 'That’s for a temperature, not a change.')], hints: Hn('Is this a temperature or a change?', 'A kelvin is the same size as a degree Celsius.', 'Offsets cancel in a change.'), solution: 'A change of 150 °C is a change of 150 K.' }),
  'rd-diff-f': num(changeCToF(150), 'number of °F', { ideas: ['temperature-scales'], level: L.a, prompt: '…and by how many °F? (Type the number.)',
    traps: [tr(changeCToF(150) + 32, 'added-32-to-change'), tr(150, 'same-value')], hints: Hn('A change, not a temperature.', 'The + 32 cancels.', '× 1.8 only.'), solution: `150 × 1.8 = ${N(changeCToF(150))} °F.` }),
  'rd-equil': choice('The bike is parked in the valley after the descent. Much later, the rotor is…', 'at the air’s temperature, and no more net heat flows',
    [['a little hotter than the air, forever', 'no-difference', 'Heat keeps flowing while there’s a difference.'], ['colder than the air', 'no-difference', 'Heat keeps flowing while there’s a difference.'], ['still at its descent temperature', 'no-difference', 'Heat keeps flowing while there’s a difference.']],
    { ideas: ['thermal-equilibrium'], level: L.b, hints: Hn('Which way does heat flow?', 'Until when?', 'What’s left to drive it?'), solution: 'Heat flows until the temperatures match: thermal equilibrium (F6).' }),
  'rd-equil-num': num(equilibriumTemp(S.ringC, 150, S.centreC, 20), deg, { ideas: ['thermal-equilibrium'], level: L.a, prompt: `Just after a stop the ring (${S.ringC} J per °C) is at 150 °C and its centre (${S.centreC} J per °C) at 20 °C. Pretend no heat leaves the rotor (model). What temperature do they settle at, in °C? (Type the number.)`,
    traps: [tr((150 + 20) / 2, 'simple-average'), tr(150, 'same-value')], hints: Hn('What one loses, the other gains.', 'Weight each temperature by its J per °C.', `(${S.ringC} × 150 + ${S.centreC} × 20) ÷ (${S.ringC} + ${S.centreC}).`), solution: `${N(S.ringC * 150 + S.centreC * 20)} ÷ ${N1(S.ringC + S.centreC)} = ${N(equilibriumTemp(S.ringC, 150, S.centreC, 20))} °C.` }),
  'kc-rd-1': num(kToC(300), deg, { ideas: ['temperature-scales'], level: L.b, prompt: '300 K in °C? (Type the number.)', traps: [tr(300 + 273.15, 'added-273')], hints: Hn('Subtract.', '273.15.', '300 − 273.15.'), solution: `${N2(kToC(300))} °C.` }),
  'kc-rd-2': choice('Heat flows between two things when…', 'they are at different temperatures', [['one has more thermal energy', 'heat-is-temperature'], ['they touch at all', 'heat-is-temperature'], ['one is heavier', 'heat-is-temperature']],
    { ideas: ['temperature-heat'], level: L.b, hints: Hn('What drives heat?', 'Not the amount of energy.', 'A difference.'), solution: 'Heat flows from hotter to colder.' }),
  'kc-rd-3': num(fToC(68), deg, { ideas: ['temperature-scales'], prompt: '68 °F in °C? (Type the number.)', traps: [tr(68 * 1.8 + 32, 'inverted-scale'), tr(68 - 32, 'forgot-ratio')], hints: Hn('Undo the + 32 first.', 'Then ÷ 1.8.', '(68 − 32) ÷ 1.8.'), solution: `36 ÷ 1.8 = ${N(fToC(68))} °C.` }),
  'kc-rd-4': choice('Two parts that can swap energy are at the same temperature. Then…', 'no net heat flows between them', [['the heavier one heats the lighter', 'no-difference'], ['they keep swapping more each way', 'no-difference', 'Energy can jiggle both ways, but with no temperature difference there’s no net flow.'], ['heat flows to the colder room only', 'no-difference', 'Between these two parts there’s no difference, so no net flow between them.']],
    { ideas: ['thermal-equilibrium'], level: L.b, hints: Hn('What drives heat?', 'Is there a difference?', 'No difference, no net flow.'), solution: 'That’s thermal equilibrium.' })
};

// ================================================================ Lesson 2: One Hard Stop
const RING_C = S.ringC, KE = 0.5 * MASS * V_STOP ** 2, FRONTQ = SPLIT * KE, REARQ = (1 - SPLIT) * KE, RISE = riseFrom(FRONTQ, M_RING, C.steel);
const TO_HALT = heat(M_RING, C.steel, S.halt - S.tValley), SPEED = Math.sqrt(2 * S.toHaltJ / (SPLIT * MASS));
const L2 = {
  'sp-ke': qty(KE, 'J', { ideas: ['braking-heat'], level: L.b, prompt: `${R} and the bike, ${MASS} kg (model), at ${V_STOP} m/s. Kinetic energy?`,
    traps: [tr(0.5 * MASS * V_STOP, 'forgot-square'), tr(MASS * V_STOP ** 2, 'forgot-half')], hints: Hn('KE = ½mv².', 'Square the speed first.', `½ × ${MASS} × ${V_STOP ** 2}.`), solution: `½ × ${MASS} × ${V_STOP}² = ${Q(KE, 'J')}.` }),
  'sp-front': qty(FRONTQ, 'J', { ideas: ['braking-heat'], level: L.b, prompt: `She stops; the front brake does ${SPLIT * 100}% (model). Energy into the front brake?`,
    traps: [tr(REARQ, 'swapped-brakes', 'That’s the rear’s 40%.'), tr(KE, 'whole-energy')], hints: Hn('60% of the KE.', '× 0.6.', `${C0(KE)} × 0.6.`), solution: `${C0(KE)} × 0.6 = ${Q(FRONTQ, 'J')}.` }),
  'sp-dt': num(RISE, deg, { ideas: ['specific-heat'], prompt: `All ${C0(FRONTQ)} J goes into the ${N(M_RING)} kg steel ring at first (c = ${C.steel} J/(kg·°C), OpenStax). Its temperature rise, in °C? (Type the number.)`,
    traps: [tr(FRONTQ / (M_RING * 1000 * C.steel), 'grams-for-kg', 'Mass in kg: 0.100.'), tr(KE / RING_C, 'whole-energy'), tr(riseFrom(FRONTQ, M_RING, C.aluminum), 'wrong-material', 'Steel’s c is 452.')],
    hints: Hn('Q = mcΔT, so ΔT = Q ÷ (mc).', 'mc for the ring.', `${C0(FRONTQ)} ÷ (${N(M_RING)} × ${C.steel}).`), solution: `${C0(FRONTQ)} ÷ ${RING_C} = ${N(RISE)} °C (an upper estimate).` }),
  'sp-final': num(S.tValley + RISE, deg, { ideas: ['specific-heat'], level: L.b, prompt: `The ring started at the valley air’s ${N1(S.tValley)} °C. Its temperature after the stop, in °C? (Type the number.)`,
    traps: [tr(RISE, 'forgot-start'), tr(RISE - S.tValley, 'subtracted-start')], hints: Hn('A rise adds to the start.', 'Start + ΔT.', `${N1(S.tValley)} + ${N1(RISE)}.`), solution: `${N1(S.tValley)} + ${N1(RISE)} = ${N(S.tValley + RISE)} °C.` }),
  'sp-rear': num(riseFrom(REARQ, M_RING, C.steel), deg, { ideas: ['braking-heat'], prompt: `The rear ring, also ${N(M_RING)} kg of steel, takes the other 40%. Its rise, in °C? (Type the number.)`,
    traps: [tr(RISE, 'swapped-brakes')], hints: Hn(`Rear energy: 40% of ${C0(KE)}.`, `${C0(REARQ)} J.`, `÷ ${RING_C}.`), solution: `${C0(REARQ)} ÷ ${RING_C} = ${N(riseFrom(REARQ, M_RING, C.steel))} °C.` }),
  'sp-al': num(riseFrom(FRONTQ, M_RING, C.aluminum), deg, { ideas: ['heat-capacity'], prompt: `The same ${C0(FRONTQ)} J into ${N(M_RING)} kg of aluminium (c = ${C.aluminum}). Its rise, in °C? (Type the number.)`,
    traps: [tr(RISE, 'same-value'), tr(RISE * C.aluminum / C.steel, 'inverse-flipped')], hints: Hn('Same formula.', 'Different c.', `${C0(FRONTQ)} ÷ (${N(M_RING)} × ${C.aluminum}).`), solution: `${N(riseFrom(FRONTQ, M_RING, C.aluminum))} °C: half steel’s rise.` }),
  'sp-water': num(riseFrom(FRONTQ, M_RING, C.water), deg, { ideas: ['heat-capacity'], prompt: `…into ${N(M_RING)} kg of water (c = ${C.water})? (Type the number of °C.)`,
    traps: [tr(RISE, 'same-value')], hints: Hn('Same formula.', 'Water’s c.', `${C0(FRONTQ)} ÷ ${N(M_RING * C.water)}.`), solution: `${N(riseFrom(FRONTQ, M_RING, C.water))} °C.` }),
  'sp-cap-ring': qty(heatCapacity(M_RING, C.steel), 'J/°C', { ideas: ['heat-capacity'], level: L.b, prompt: `The ring’s heat capacity, C = mc: joules per degree for the whole ${N(M_RING)} kg ring?`,
    traps: [tr(C.steel, 'forgot-mass'), tr(M_RING * 1000 * C.steel, 'grams-for-kg')], hints: Hn('C = m × c.', 'kg × J/(kg·°C).', `${N(M_RING)} × ${C.steel}.`), solution: `${N(M_RING)} × ${C.steel} = ${Q(heatCapacity(M_RING, C.steel), 'J/°C')}.` }),
  'sp-cap-ctr': qty(heatCapacity(M_CTR, C.aluminum), 'J/°C', { ideas: ['heat-capacity'], prompt: `One maker’s 180 mm two-part rotor weighs ${ROTOR_G} g in all (F7). If the ring is ${M_RING * 1000} g, the aluminium centre is ${N(M_CTR * 1000)} g. Its heat capacity?`,
    traps: [tr(C.aluminum, 'forgot-mass'), tr(M_CTR * C.steel, 'wrong-material', 'The centre is aluminium.')], hints: Hn('C = mc.', `${N(M_CTR)} kg.`, `Aluminium’s ${C.aluminum}.`), solution: `${N(M_CTR)} × ${C.aluminum} = ${Q(heatCapacity(M_CTR, C.aluminum), 'J/°C')}.` }),
  'sp-compare': choice('The centre is under half the ring’s mass, but its heat capacity is nearly the same. Why?', 'aluminium’s c is about twice steel’s',
    [['it’s hotter', 'capacity-mixup', 'Heat capacity is m × c, not temperature.'], ['it’s bigger', 'capacity-mixup', 'Heat capacity is m × c, not size.'], ['aluminium conducts better', 'capacity-mixup', 'Heat capacity is m × c, not conductivity.']],
    { ideas: ['heat-capacity'], level: L.a, hints: Hn('C = mc.', 'Smaller m…', '…bigger c.'), solution: `${N(M_CTR)} × ${C.aluminum} ≈ ${N(M_RING)} × ${C.steel}.` }),
  'sp-find-c': qty(specificHeatFrom(5650, 0.250, 50.0), 'J/(kg·°C)', { ideas: ['specific-heat'], prompt: 'A 0.250 kg sample of rotor metal takes 5,650 J to warm 50.0 °C. Its specific heat?',
    traps: [tr(5650 / 0.250, 'forgot-dt'), tr(5650 * 0.250 * 50, 'multiplied')], hints: Hn('c = Q ÷ (mΔT).', 'm × ΔT first.', '5,650 ÷ 12.5.'), solution: `5,650 ÷ (0.250 × 50.0) = ${Q(specificHeatFrom(5650, 0.250, 50.0), 'J/(kg·°C)')}.` }),
  'sp-which': choice('Which material is it, from OpenStax’s table (F5)?', 'iron or steel', [['aluminium', 'wrong-material'], ['copper', 'wrong-material'], ['water', 'wrong-material']],
    { ideas: ['specific-heat'], level: L.b, hints: Hn('Look up your answer.', 'In the table.', 'Which row matches?'), solution: '452 J/(kg·°C) is iron and steel.' }),
  'sp-to-halt': qty(TO_HALT, 'J', { ideas: ['specific-heat'], level: L.a, prompt: `Energy to take the ring from ${N1(S.tValley)} °C to the study’s halt, ${N2(S.halt)} °C? Three figures, in kJ or J.`,
    traps: [tr(heat(M_RING, C.steel, S.halt), 'forgot-start'), tr(heat(M_RING, C.steel, T_HALT_K - S.tValley), 'kelvin-minus-celsius')], hints: Hn('ΔT first.', `${N2(S.halt)} − ${N1(S.tValley)}.`, `× ${RING_C}.`), solution: `${RING_C} × ${N2(S.halt - S.tValley)} = ${C0(TO_HALT)} J ≈ ${N(TO_HALT / 1000)} kJ.`, show: `${N(TO_HALT / 1000)} kJ` }),
  'sp-speed': qty(SPEED, 'm/s', { ideas: ['braking-heat'], level: L.a, prompt: `One stop puts 60% of ½ × ${MASS} × v² into that ring. What speed would give it ${C0(S.toHaltJ)} J?`,
    traps: [tr(Math.sqrt(2 * S.toHaltJ / MASS), 'whole-energy'), tr(2 * S.toHaltJ / (SPLIT * MASS), 'forgot-root')], hints: Hn(`0.6 × ½ × ${MASS} × v² = ${C0(S.toHaltJ)}.`, `${SPLIT * MASS / 2}v² = ${C0(S.toHaltJ)}.`, 'Solve for v², then take the square root.'), solution: `v² = ${C0(S.toHaltJ)} ÷ ${SPLIT * MASS / 2} = ${N(SPEED ** 2)}, so v = ${Q(SPEED, 'm/s')}.` }),
  'sp-drop': qty(MASS * G * S.drop, 'W', { ideas: ['braking-heat'], prompt: `The steep section: a 20% grade at a steady ${V_SEC} m/s. She drops ${S.drop} m every second. Potential energy lost per second?`,
    traps: [tr(MASS * S.drop, 'forgot-g'), tr(MASS * G * V_SEC, 'whole-speed')], hints: Hn('PE = mgh, per second.', `h = ${S.drop} m each second.`, `${MASS} × ${G} × ${S.drop}.`), solution: `${MASS} × ${G} × ${S.drop} = ${Q(MASS * G * S.drop, 'W')} (joules each second).` }),
  'sp-drag': qty(0.5 * RHO_AIR * CDA * V_SEC ** 3, 'W', { ideas: ['braking-heat'], prompt: `Drag takes energy too: P = ½ρC_dAv³, with C_dA = ${CDA} m² (the study, F4) and air at ${RHO_AIR} kg/m³. At ${V_SEC} m/s?`,
    traps: [tr(RHO_AIR * CDA * V_SEC ** 3, 'forgot-half'), tr(0.5 * RHO_AIR * CDA * V_SEC ** 2, 'v-squared')], hints: Hn(`v³ = ${V_SEC ** 3}.`, `½ × ${RHO_AIR} × ${CDA}.`, `× ${V_SEC ** 3}.`), solution: `½ × ${RHO_AIR} × ${CDA} × ${V_SEC ** 3} = ${Q(0.5 * RHO_AIR * CDA * V_SEC ** 3, 'W')}.` }),
  'sp-brake-p': qty(S.pe - S.drag, 'W', { ideas: ['braking-heat'], prompt: `Speed isn’t changing, so the brakes take the rest (rolling losses left out: a model choice). PE ${C0(S.pe)} W, drag ${S.drag} W. Brake power?`,
    traps: [tr(S.pe, 'forgot-drag'), tr(S.pe + S.drag, 'added-drag')], hints: Hn('What’s left after drag?', 'Subtract.', `${C0(S.pe)} − ${S.drag}.`), solution: `${C0(S.pe)} − ${S.drag} = ${Q(S.pe - S.drag, 'W')}.` }),
  'sp-section': num(SPLIT * S.brake * T_SEC / RING_C, deg, { ideas: ['braking-heat'], level: L.a, prompt: `60% of ${C0(S.brake)} W into the front ring for ${T_SEC} s, with no cooling at all. Its rise, in °C? (Type the number.)`,
    traps: [tr(S.brake * T_SEC / RING_C, 'whole-energy'), tr(SPLIT * S.brake / RING_C, 'forgot-time')], hints: Hn('Energy = power × time.', `0.6 × ${C0(S.brake)} × ${T_SEC}.`, `÷ ${RING_C}.`), solution: `${C0(SPLIT * S.brake * T_SEC)} ÷ ${RING_C} = ${N(SPLIT * S.brake * T_SEC / RING_C)} °C: past the study’s halt. Something must cool it (Lesson 3).` }),
  'kc-sp-1': qty(heat(0.5, C.water, 10), 'J', { ideas: ['specific-heat'], level: L.b, prompt: 'Energy to warm 0.50 kg of water by 10 °C?', traps: [tr(heat(500, C.water, 10), 'grams-for-kg')], hints: Hn('Q = mcΔT.', `Water’s c is ${C.water}.`, `0.50 × ${C.water} × 10.`), solution: `${Q(heat(0.5, C.water, 10), 'J')}.` }),
  'kc-sp-2': choice('The same energy into equal masses of steel and aluminium. Which warms more?', 'steel, because its c is smaller', [['aluminium', 'inverse-flipped'], ['the same', 'inverse-flipped'], ['it depends on the colour', 'inverse-flipped']],
    { ideas: ['heat-capacity'], level: L.b, hints: Hn('ΔT = Q ÷ (mc).', 'Smaller c…', '…bigger ΔT.'), solution: 'Steel (452) warms about twice as much as aluminium (900).' }),
  'kc-sp-3': num(riseFrom(3000, 0.080, C.steel), deg, { ideas: ['specific-heat'], prompt: '3,000 J into a 0.080 kg steel ring. Its rise, in °C? (Type the number.)', traps: [tr(3000 / (80 * C.steel), 'grams-for-kg')], hints: Hn('ΔT = Q ÷ (mc).', `0.080 × ${C.steel} = ${N(0.08 * C.steel)}.`, `3,000 ÷ ${N(0.08 * C.steel)}.`), solution: `${N(riseFrom(3000, 0.080, C.steel))} °C.` }),
  'kc-sp-4': choice('Assuming all the stop’s energy stays in the ring makes the answer…', 'an upper estimate: some heat leaves during the stop', [['exact', 'estimate-direction'], ['a lower estimate', 'estimate-direction'], ['random', 'estimate-direction', 'It isn’t random: the model leaves heat out in one direction, so it errs high.']],
    { ideas: ['braking-heat'], hints: Hn('Where else could heat go?', 'Pads, centre, air.', 'So the real rise is…'), solution: 'Less heat stays, so the real rise is smaller (the model puts all the heat in the ring at first).' })
};

// ================================================================ Lesson 3: Cool Down
const COND_AL = conductionRate(K.aluminum, A_ARMS, 100, D_ARMS), COND_SS = conductionRate(K.stainless, A_ARMS, 100, D_ARMS), A_BAND = 0.0201, RAD = radiationPower(E_RING, A_BAND, T_HALT_K);
const L3 = {
  'ht-mode-pads': choice('Heat passes from the hot ring into the pads pressed against it. That’s…', 'conduction', [['convection', 'mode-mixup', 'Touching solids: conduction.'], ['radiation', 'mode-mixup', 'Touching solids: conduction.']],
    { ideas: ['transfer-modes'], level: L.b, hints: Hn('Are they touching?', 'Does anything flow?', 'Through the material.'), solution: 'Conduction (F10).' }),
  'ht-mode-air': choice('Air streaming past the spinning ring carries heat away. That’s…', 'convection', [['conduction', 'mode-mixup'], ['radiation', 'mode-mixup']],
    { ideas: ['transfer-modes'], level: L.b, hints: Hn('What moves?', 'The air itself.', 'Flow of matter.'), solution: 'Convection (F11).' }),
  'ht-mode-glow': choice('A hot ring would lose heat even in a vacuum. That’s…', 'radiation', [['conduction', 'mode-mixup'], ['convection', 'mode-mixup']],
    { ideas: ['transfer-modes'], level: L.b, hints: Hn('No air, no contact.', 'What’s left?', 'Light, mostly infrared.'), solution: 'Radiation (F11).' }),
  'ht-cond-al': qty(COND_AL, 'W', { ideas: ['cooling-factors'], prompt: `Six aluminium arms (k = ${K.aluminum}) join the ring to the centre: 60 mm² of cross-section in all, 15 mm long (model). With the ring 100 °C hotter than the centre, the conduction rate?`,
    traps: [tr(conductionRate(K.aluminum, 60, 100, D_ARMS), 'mm2-not-m2'), tr(conductionRate(K.aluminum, A_ARMS, 100, 15), 'mm-not-m')], hints: Hn('Q/t = kAΔT ÷ d.', '60 mm² = 6.0 × 10⁻⁵ m²; 15 mm = 0.015 m.', `${K.aluminum} × 6.0 × 10⁻⁵ × 100 ÷ 0.015.`), solution: `${Q(COND_AL, 'W')}.` }),
  'ht-cond-ss': qty(COND_SS, 'W', { ideas: ['cooling-factors'], level: L.b, prompt: `The same arms in stainless steel (k = ${K.stainless})?`,
    traps: [tr(COND_AL, 'wrong-material')], hints: Hn('Same formula.', 'Different k.', `${K.stainless} instead of ${K.aluminum}.`), solution: `${Q(COND_SS, 'W')}.` }),
  'ht-cond-ratio': num(K.aluminum / K.stainless, 'ratio', { ideas: ['cooling-design'], prompt: 'How many times faster do aluminium arms carry the heat? (Type the number.)',
    traps: [tr(K.stainless / K.aluminum, 'ratio-upside-down')], hints: Hn('Only k changed.', 'Ratio of k.', `${K.aluminum} ÷ ${K.stainless}.`), solution: `${N(K.aluminum / K.stainless)} times: the “heat sink” idea (F7).` }),
  'ht-rad': qty(RAD, 'W', { ideas: ['transfer-modes'], level: L.a, prompt: `At the study’s ${T_HALT_K} K, the ring’s two faces (${A_BAND} m², model) radiate with e = ${N2(E_RING)} (model). P = σeAT⁴, σ = 5.67 × 10⁻⁸. Power?`,
    traps: [tr(radiationPower(E_RING, A_BAND, kToC(T_HALT_K)), 'celsius-for-kelvin', 'Radiation needs kelvin.'), tr(radiationPower(1, A_BAND, T_HALT_K), 'forgot-e')], hints: Hn('T in kelvin.', `${T_HALT_K}⁴ = 9.15 × 10¹⁰.`, `× 5.67 × 10⁻⁸ × ${N2(E_RING)} × ${A_BAND}.`), solution: `${Q(RAD, 'W')}: small beside the ${C0(S.front)} W going in.` }),
  'ht-rad-double': num(16, 'ratio', { ideas: ['cooling-factors'], prompt: 'If the kelvin temperature doubled, the radiated power would be how many times as much? (Type the number.)',
    traps: [tr(2, 'linear-t4'), tr(4, 'squared-t4')], hints: Hn('T⁴.', 'Raise 2 to the same power.', 'Multiply four 2s together.'), solution: '2⁴ = 16 times.' }),
  'ht-conv': qty(convectionPower(H_COOL[10], 200, S.tValley), 'W', { ideas: ['cooling-factors'], prompt: `At ${V_SEC} m/s the model cooling coefficient is ${N1(H_COOL[10])} W/°C (a model value). The ring is at 200 °C, the air ${N1(S.tValley)} °C. Convection power?`,
    traps: [tr(H_COOL[10] * 200, 'forgot-air'), tr(H_COOL[10] * (200 + S.tValley), 'added-air')], hints: Hn('P = h(T − T_air).', 'The difference first.', `${N1(H_COOL[10])} × ${N1(200 - S.tValley)}.`), solution: `${Q(convectionPower(H_COOL[10], 200, S.tValley), 'W')}.` }),
  'ht-conv-slow': qty(convectionPower(H_COOL[5], 200, S.tValley), 'W', { ideas: ['cooling-factors'], prompt: `The same ring at 5 m/s, where h = ${N1(H_COOL[5])} W/°C?`,
    traps: [tr(convectionPower(H_COOL[10], 200, S.tValley), 'wrong-speed')], hints: Hn('Same difference.', 'Smaller h.', `${N1(H_COOL[5])} × ${N1(200 - S.tValley)}.`), solution: `${Q(convectionPower(H_COOL[5], 200, S.tValley), 'W')}.` }),
  'ht-rate': num(coolingRate(S.cool250, RING_C), 'number of °C per second', { ideas: ['cooling-factors'], level: L.a, prompt: `Off the brakes at ${V_SEC} m/s, the ring at 250 °C loses ${S.cool250} W (${N1(H_COOL[10])} × ${N1(250 - S.tValley)}). How fast does its temperature fall, in °C per second? (Type the number.)`,
    traps: [tr(S.cool250, 'power-for-rate'), tr(H_COOL[10] * 250 / RING_C, 'forgot-air')], hints: Hn(`Each second it loses ${S.cool250} J.`, `It holds ${RING_C} J per °C.`, `${S.cool250} ÷ ${RING_C}.`), solution: `${N(coolingRate(S.cool250, RING_C))} °C each second.` }),
  'ht-steady': num(steadyTemp(S.front, H_COOL[10], S.tValley), deg, { ideas: ['cooling-design'], prompt: `Back on the steep section: ${C0(S.front)} W into the front ring (60% of ${C0(S.brake)}), h = ${N1(H_COOL[10])} W/°C, air ${N1(S.tValley)} °C, convection only. Where does it settle, in °C? (Type the number.)`,
    traps: [tr(S.front / H_COOL[10], 'forgot-air'), tr(S.tValley + S.front * H_COOL[10], 'multiplied')], hints: Hn('In = out.', `${C0(S.front)} = ${N1(H_COOL[10])} × (T − ${N1(S.tValley)}).`, `T = ${N1(S.tValley)} + ${C0(S.front)} ÷ ${N1(H_COOL[10])}.`), solution: `${N(steadyTemp(S.front, H_COOL[10], S.tValley))} °C: just under the study’s 550 K (277 °C).` }),
  'ht-steady-big': num(steadyTemp(S.front, 5.0, S.tValley), deg, { ideas: ['cooling-design'], prompt: 'A design with more cooling area gives h = 5.0 W/°C. Where does it settle, in °C? (Type the number.)',
    traps: [tr(steadyTemp(S.front, H_COOL[10], S.tValley), 'same-value'), tr(S.front / 5.0, 'forgot-air')], hints: Hn('Same balance.', 'Bigger h.', `${N1(S.tValley)} + ${C0(S.front)} ÷ 5.0.`), solution: `${N(steadyTemp(S.front, 5.0, S.tValley))} °C: about ${Math.round(steadyTemp(S.front, H_COOL[10], S.tValley) - steadyTemp(S.front, 5.0, S.tValley))} °C cooler.` }),
  'ht-heavier': choice('A ring twice as heavy, the same shape and h, on the same long section. In the end it settles…', 'at the same temperature, but gets there more slowly',
    [['cooler', 'mass-sets-steady'], ['hotter', 'mass-sets-steady'], ['it never settles', 'mass-sets-steady']],
    { ideas: ['cooling-design'], level: L.a, hints: Hn('What sets the plateau?', 'T = T_air + P ÷ h.', 'Is mass in it?'), solution: 'Mass slows the climb; only h (and P) set the plateau.' }),
  'kc-ht-1': choice('Which way of moving heat needs no material at all?', 'radiation', [['conduction', 'mode-mixup'], ['convection', 'mode-mixup']],
    { ideas: ['transfer-modes'], level: L.b, hints: Hn('Think of sunlight.', 'Through space.', 'Light.'), solution: 'Radiation.' }),
  'kc-ht-2': qty(convectionPower(3.0, 160, 10), 'W', { ideas: ['cooling-factors'], level: L.b, prompt: 'h = 3.0 W/°C, a part at 160 °C, air 10 °C. Convection power?', traps: [tr(3.0 * 160, 'forgot-air')], hints: Hn('Difference first.', '160 − 10.', '× 3.0.'), solution: `${Q(convectionPower(3.0, 160, 10), 'W')}.` }),
  'kc-ht-3': choice('Which change would not make a ring cool faster?', 'painting a number on it', [['more area', 'cooling-factor-missed'], ['faster air', 'cooling-factor-missed'], ['a hotter ring', 'cooling-factor-missed']],
    { ideas: ['cooling-factors'], level: L.b, hints: Hn('What’s in each formula?', 'Area, ΔT, h, k.', 'Which is none of these?'), solution: 'Area, airflow and a bigger difference all help; a label doesn’t.' }),
  'kc-ht-4': qty(conductionRate(K.steel, 1.0e-4, 50, 0.020), 'W', { ideas: ['cooling-factors'], prompt: `Steel (k = ${K.steel}), 1.0 × 10⁻⁴ m², ΔT 50 °C, 0.020 m long. Conduction rate?`, traps: [tr(conductionRate(K.steel, 1.0e-4, 50, 20), 'mm-not-m')], hints: Hn('kAΔT ÷ d.', 'Metres.', `${K.steel} × 1.0 × 10⁻⁴ × 50 ÷ 0.020.`), solution: `${Q(conductionRate(K.steel, 1.0e-4, 50, 0.020), 'W')}.` })
};

// ================================================================ Lesson 4: Cold Start
const ABS = S.abs, TOP_ABS = pressureAtFixedVolume(ABS, T_TENT, S.tTop);
const L4 = {
  'gl-abs': qty(SET + S.pValley, 'kPa', { ideas: ['gas-law'], level: L.b, prompt: `The tire reads ${SET} kPa gauge in the valley tent, where the air is ${S.pValley} kPa (Unit 8). Absolute pressure?`,
    traps: [tr(SET, 'same-value'), tr(SET - S.pValley, 'subtracted')], hints: Hn('Absolute = gauge + outside.', 'Unit 8’s rule.', `${SET} + ${S.pValley}.`), solution: `${SET} + ${S.pValley} = ${N2(SET + S.pValley)} kPa.` }),
  'gl-moles': num(moles(ABS, V_TIRE, T_TENT), 'number of mol', { ideas: ['gas-law'], prompt: `The tire holds 7.0 L (${V_TIRE} m³, model) at ${ABS} kPa absolute and ${T_TENT} °C. How many moles of air? PV = nRT, R = ${R_GAS}. (Type the number.)`,
    traps: [tr(moles(ABS, V_TIRE, T_TENT) / 1000, 'kpa-for-pa'), tr(ABS * 1000 * V_TIRE / (R_GAS * T_TENT), 'celsius-for-kelvin'), tr(moles(SET, V_TIRE, T_TENT), 'gauge-in-gas-law')],
    hints: Hn('n = PV ÷ RT.', `Pa and K: ${C0(ABS * 1000)} Pa; ${N2(cToK(T_TENT))} K.`, `${C0(ABS * 1000)} × ${V_TIRE} ÷ (${R_GAS} × ${N2(cToK(T_TENT))}).`), solution: `${N(moles(ABS, V_TIRE, T_TENT))} mol.` }),
  'gl-why-k': choice('Why must T be in kelvin in PV = nRT?', 'air at 0 °C still has pressure: only at 0 K would it have none',
    [['°C is only for Europe', 'celsius-for-kelvin', 'Kelvin starts at true zero, so P ÷ T works; °C’s zero is just water freezing.'], ['it gives bigger numbers', 'celsius-for-kelvin', 'Kelvin starts at true zero, so P ÷ T works; °C’s zero is just water freezing.'], ['it doesn’t matter', 'celsius-for-kelvin', 'Try 0 °C: P ÷ T would blow up. Kelvin starts at true zero.']],
    { ideas: ['gas-law'], level: L.b, hints: Hn('What happens at 0 °C?', 'Does the pressure vanish?', 'Where does it start from zero?'), solution: 'The law is proportional from absolute zero.' }),
  'gl-top-abs': qty(TOP_ABS, 'kPa', { ideas: ['pressure-temperature'], prompt: `Sealed, it rides the lift from ${T_TENT} °C to the start’s ${N2(S.tTop)} °C. Its absolute pressure there?`,
    traps: [tr(ABS * S.tTop / T_TENT, 'celsius-ratio'), tr(ABS * cToK(T_TENT) / cToK(S.tTop), 'inverted-ratio')], hints: Hn('P₂ = P₁ × T₂ ÷ T₁.', `Both in K: ${N2(cToK(T_TENT))} and ${N2(cToK(S.tTop))}.`, `${ABS} × ${N2(cToK(S.tTop))} ÷ ${N2(cToK(T_TENT))}.`), solution: `${N(TOP_ABS)} kPa absolute.` }),
  'gl-top-gauge': qty(S.topAbs - S.pTop, 'kPa', { ideas: ['pressure-temperature'], level: L.a, prompt: `The start’s air is ${S.pTop} kPa (Unit 8). What does the gauge read now?`,
    traps: [tr(206.0, 'forgot-cold'), tr(S.topAbs, 'absolute-for-gauge'), tr(SET * cToK(S.tTop) / cToK(T_TENT), 'gauge-in-gas-law')], hints: Hn('Gauge = absolute − outside.', `${S.topAbs} − ${S.pTop}.`, `Compare with ${SET}.`), solution: `${S.topAbs} − ${S.pTop} = ${N(S.topAbs - S.pTop)} kPa: the cold nearly cancels the thin air.` }),
  'gl-warm': qty(pressureAtFixedVolume(ABS, T_TENT, T_WARM) - S.pValley, 'kPa', { ideas: ['pressure-temperature'], level: L.a, prompt: `Back in the valley (${S.pValley} kPa air), the tire’s air is now ${T_WARM} °C (model). Starting from the tent’s ${ABS} kPa at ${T_TENT} °C, what does the gauge read?`,
    traps: [tr(SET * cToK(T_WARM) / cToK(T_TENT), 'gauge-in-gas-law'), tr(ABS * T_WARM / T_TENT - S.pValley, 'celsius-ratio'), tr(pressureAtFixedVolume(ABS, T_TENT, T_WARM), 'absolute-for-gauge')],
    hints: Hn(`Absolute first: ${ABS} × ${N2(cToK(T_WARM))} ÷ ${N2(cToK(T_TENT))}.`, `That’s about ${N1(pressureAtFixedVolume(ABS, T_TENT, T_WARM))} kPa.`, `− ${S.pValley}.`), solution: `${N1(pressureAtFixedVolume(ABS, T_TENT, T_WARM))} − ${S.pValley} = ${N(pressureAtFixedVolume(ABS, T_TENT, T_WARM) - S.pValley)} kPa.` }),
  'fl-ring': qty(firstLaw(S.stopFront, 0), 'J', { ideas: ['first-law'], level: L.b, prompt: `The ring takes in ${C0(S.stopFront)} J of heat in the stop and does no work. ΔE_int?`,
    traps: [tr(-S.stopFront, 'sign-slip', 'Heat in is positive Q.')], hints: Hn('ΔE = Q − W.', 'Heat in: Q is positive.', 'W = 0.'), solution: `ΔE_int = +${Q(firstLaw(S.stopFront, 0), 'J')}.` }),
  'fl-cool': qty(firstLaw(-S.cool250, 0), 'J', { ideas: ['first-law'], prompt: `Off the brakes, the ring loses ${S.cool250} J of heat in one second, with no work. ΔE_int?`,
    traps: [tr(S.cool250, 'sign-slip', 'Heat out: Q is negative.')], hints: Hn('Heat out: Q is negative.', 'W = 0.', 'ΔE = Q.'), solution: `ΔE_int = ${Q(firstLaw(-S.cool250, 0), 'J')}.` }),
  'fl-spring': qty(firstLaw(-10, -40), 'J', { ideas: ['first-law'], level: L.a, prompt: 'The fork’s air spring is squeezed: the fork does 40.0 J of work on the air, and 10.0 J of heat leaks out. ΔE_int of the air?',
    traps: [tr(-50, 'sign-slip', 'Work done on the gas is negative W.'), tr(50, 'sign-slip', 'Work done on the gas is negative W.'), tr(-30, 'sign-slip', 'Work done on the gas is negative W.')], hints: Hn('W is work by the air: −40.0 J.', 'Q = −10.0 J.', 'ΔE = −10.0 − (−40.0).'), solution: `+${Q(firstLaw(-10, -40), 'J')}: the air warms.` }),
  'fl-tire': choice('The tire’s air warms in the sun at fixed volume. In ΔE_int = Q − W…', 'W = 0, so all the heat raises its internal energy', [['Q = 0', 'sign-slip', 'The sun puts heat in, so Q > 0. At fixed volume it’s W that is 0.'], ['ΔE_int = 0', 'sign-slip', 'Fixed volume: no push, so W = 0 and ΔE_int = Q.'], ['W = Q', 'sign-slip', 'Fixed volume: no push, so W = 0 and ΔE_int = Q.']],
    { ideas: ['first-law'], hints: Hn('Does the volume change?', 'No push, no work.', 'ΔE = Q.'), solution: 'W = 0 at fixed volume.' }),
  'kc-gl-1': choice('A sealed, rigid tank of air goes from 300 K to 600 K. Its absolute pressure…', 'doubles', [['halves', 'inverted-ratio'], ['stays the same', 'inverted-ratio', 'Sealed and rigid: P ÷ T stays fixed, so P follows T.'], ['rises by 300 kPa', 'inverted-ratio', 'Kelvin and kPa aren’t the same thing: P scales by 600 ÷ 300.']],
    { ideas: ['pressure-temperature'], level: L.b, hints: Hn('P ÷ T is fixed.', 'T doubles.', 'So does P.'), solution: 'It doubles.' }),
  'kc-gl-2': qty(pressureAtFixedVolume(200, kToC(300), kToC(330)), 'kPa', { ideas: ['pressure-temperature'], prompt: '200 kPa absolute at 300 K, warmed to 330 K at fixed volume. Pressure?', traps: [tr(200 * 300 / 330, 'inverted-ratio')], hints: Hn('× T₂ ÷ T₁.', '330 ÷ 300 = 1.1.', '200 × 1.1.'), solution: `${Q(200 * 330 / 300, 'kPa')}.` }),
  'kc-gl-3': qty(firstLaw(500, 200), 'J', { ideas: ['first-law'], prompt: 'Q = +500 J, W = +200 J (work done by the system). ΔE_int?', traps: [tr(700, 'sign-slip')], hints: Hn('Q − W.', 'Both are positive here.', '500 − 200.'), solution: `${Q(firstLaw(500, 200), 'J')}.` }),
  'kc-gl-4': choice('Which pressure goes into PV = nRT?', 'absolute pressure', [['gauge pressure', 'gauge-in-gas-law'], ['either', 'gauge-in-gas-law'], ['the outside air’s', 'gauge-in-gas-law']],
    { ideas: ['gas-law'], level: L.b, hints: Hn('A gauge reads a difference.', 'The gas pushes with all of it.', 'Absolute.'), solution: 'Absolute.' })
};

// ================================================================ Lesson 5: One Way Down
const PE = MASS * G * (H_TOP - H_VAL), FOOD = inputFromEfficiency(S.descent, EFF.rider), THOT = cToK(T_RING_HOT), TAIR = cToK(S.tValley);
const L5 = {
  'en-pe': qty(PE, 'J', { ideas: ['efficiency-limit'], level: L.b, prompt: `${MASS} kg from ${C0(H_TOP)} m to ${H_VAL} m (F17). Potential energy released?`, show: `${N(PE / 1e6)} MJ`,
    traps: [tr(MASS * (H_TOP - H_VAL), 'forgot-g'), tr(MASS * G * H_TOP, 'wrong-height')], hints: Hn('mgh.', `h = ${C0(H_TOP)} − ${H_VAL}.`, `${MASS} × ${G} × ${C0(H_TOP - H_VAL)}.`), solution: `${C0(PE)} J ≈ ${N(PE / 1e6)} MJ.` }),
  'en-food': qty(FOOD, 'J', { ideas: ['efficiency-limit'], prompt: `If ${R} pedalled that ${S.descent / 1e6} MJ back up at 20% efficiency (OpenStax’s representative value, F12), how much food energy would her body use?`, show: `${N(FOOD / 1e6)} MJ`,
    traps: [tr(S.descent * EFF.rider, 'multiplied', 'Input is bigger than output: divide.')], hints: Hn('Eff = out ÷ in.', 'In = out ÷ Eff.', `${S.descent / 1e6} ÷ 0.20.`), solution: `${S.descent / 1e6} ÷ 0.20 = ${N(FOOD / 1e6)} MJ.` }),
  'en-heat': qty(FOOD - S.descent, 'J', { ideas: ['efficiency-limit'], prompt: 'How much of that becomes heat?', show: `${N((FOOD - S.descent) / 1e6)} MJ`,
    traps: [tr(FOOD, 'input-for-heat')], hints: Hn('In − useful out.', `${(FOOD / 1e6).toFixed(3)} − ${S.descent / 1e6}.`, 'In MJ.'), solution: `${(FOOD / 1e6).toFixed(3)} − ${S.descent / 1e6} = ${N((FOOD - S.descent) / 1e6)} MJ.` }),
  'en-input': qty(inputFromEfficiency(CRANK, EFF.rider), 'W', { ideas: ['efficiency-limit'], level: L.b, prompt: `${CRANK} W at the cranks, at 20%. Power her body uses?`, traps: [tr(CRANK * EFF.rider, 'multiplied')], hints: Hn('In = out ÷ Eff.', '÷ 0.20.', `${CRANK} ÷ 0.20.`), solution: `${Q(inputFromEfficiency(CRANK, EFF.rider), 'W')}.` }),
  'en-body-heat': qty(inputFromEfficiency(CRANK, EFF.rider) - CRANK, 'W', { ideas: ['efficiency-limit'], prompt: 'And the heat her body makes each second?', traps: [tr(inputFromEfficiency(CRANK, EFF.rider), 'input-for-heat'), tr(CRANK * 0.8, 'heat-of-output')],
    hints: Hn('In − out.', 'Use your last answer.', `Subtract ${CRANK}.`), solution: `${C0(inputFromEfficiency(CRANK, EFF.rider))} − ${CRANK} = ${Q(inputFromEfficiency(CRANK, EFF.rider) - CRANK, 'W')}.` }),
  'en-motor-heat': qty(inputFromEfficiency(CRANK, EFF.motor) - CRANK, 'W', { ideas: ['efficiency-limit'], level: L.a, prompt: `A 98% electric motor (F12) giving the same ${CRANK} W. Heat it makes?`, traps: [tr(CRANK * 0.02, 'heat-of-output', `2% of the input (${CRANK} ÷ 0.98), not 2% of the output.`), tr(inputFromEfficiency(CRANK, EFF.motor), 'input-for-heat')],
    hints: Hn(`In = ${CRANK} ÷ 0.98.`, `${inputFromEfficiency(CRANK, EFF.motor).toFixed(1)} W.`, `− ${CRANK}.`), solution: `${inputFromEfficiency(CRANK, EFF.motor).toFixed(1)} − ${CRANK} = ${Q(inputFromEfficiency(CRANK, EFF.motor) - CRANK, 'W')}.` }),
  'en-why': choice('Why does no engine, motor or body reach 100%?', 'some energy always spreads out as heat', [['engineers haven’t tried', 'energy-lost'], ['energy is destroyed', 'energy-lost'], ['it’s only friction', 'energy-lost']],
    { ideas: ['efficiency-limit'], level: L.b, hints: Hn('Where does the rest go?', 'Can it all be collected?', 'The second law.'), solution: 'Some heat always leaves to the surroundings.' }),
  'en-flow': choice(`The ring is at ${T_RING_HOT} °C, the air ${N1(S.tValley)} °C. Heat flows…`, 'from the ring to the air, until they match', [['from the air to the ring', 'cold-flows-in'], ['both ways equally', 'cold-flows-in', 'Only with no difference. Here the ring is hotter, so net heat flows out of it.'], ['not at all', 'cold-flows-in', 'There’s a temperature difference, so heat flows: hot to cold, until they match.']],
    { ideas: ['second-law'], level: L.b, hints: Hn('Which is hotter?', 'Which way does heat go on its own?', 'Hot to cold, until they match.'), solution: 'Hot to cold, until equal (F15).' }),
  'en-back': choice(`Could the ring’s heat ever, on its own, spin the wheel and push ${R} back up the hill?`, 'no: the energy is still there, but spread out as heat it can’t all turn back into work',
    [['yes, energy is conserved', 'energy-lost', 'Conserved, yes, but spread out: it can’t all do work again.'], ['yes, if the rotor is hot enough', 'energy-lost', 'Never on its own.'], ['no, because the energy was destroyed', 'energy-lost']],
    { ideas: ['second-law'], level: L.a, hints: Hn('Is energy conserved?', 'Is it still useful?', 'Which way does nature go?'), solution: 'Energy is conserved, but spread-out heat can’t all do work again (F15, F16).' }),
  'en-ds-ring': qty(entropyChange(-Q_ENTROPY, THOT), 'J/K', { ideas: ['entropy'], prompt: `${C0(Q_ENTROPY)} J leaves the ring at ${T_RING_HOT} °C (${N2(THOT)} K). The ring’s entropy change? ΔS = Q ÷ T.`,
    traps: [tr(Q_ENTROPY / THOT, 'sign-slip'), tr(-Q_ENTROPY / T_RING_HOT, 'celsius-for-kelvin')], hints: Hn('Heat out: Q is negative.', 'Kelvin.', `−${C0(Q_ENTROPY)} ÷ ${N2(THOT)}.`), solution: `${Q(entropyChange(-Q_ENTROPY, THOT), 'J/K')}.` }),
  'en-ds-air': qty(entropyChange(Q_ENTROPY, TAIR), 'J/K', { ideas: ['entropy'], prompt: `The same ${C0(Q_ENTROPY)} J enters the air at ${N1(S.tValley)} °C (${N2(TAIR)} K). The air’s entropy change?`,
    traps: [tr(Q_ENTROPY / S.tValley, 'celsius-for-kelvin'), tr(-Q_ENTROPY / TAIR, 'sign-slip')], hints: Hn('Heat in: positive.', 'Kelvin.', `${C0(Q_ENTROPY)} ÷ ${N2(TAIR)}.`), solution: `+${Q(entropyChange(Q_ENTROPY, TAIR), 'J/K')}.` }),
  'en-ds-total': qty(entropyChange(Q_ENTROPY, TAIR) + entropyChange(-Q_ENTROPY, THOT), 'J/K', { ideas: ['entropy'], level: L.a, prompt: 'The total, ring plus air?',
    traps: [tr(Q_ENTROPY / TAIR + Q_ENTROPY / THOT, 'sign-slip'), tr(0, 'conserved-entropy')], hints: Hn('Add the two.', 'Keep the signs.', 'One negative, one positive.'), solution: `${N(entropyChange(Q_ENTROPY, TAIR))} − ${N(-entropyChange(-Q_ENTROPY, THOT))} = +${Q(entropyChange(Q_ENTROPY, TAIR) + entropyChange(-Q_ENTROPY, THOT), 'J/K')}: it went up.` }),
  'en-spread': choice('Entropy is best described as…', 'how spread out energy is, and so how little of it is available to do work', [['the total energy', 'conserved-entropy'], ['how hot something is', 'conserved-entropy', 'That’s temperature. Entropy is how spread out energy is.'], ['a kind of friction', 'conserved-entropy', 'Friction can make entropy, but entropy itself is how spread out energy is.']],
    { ideas: ['entropy'], level: L.b, hints: Hn('OpenStax’s words (F16).', 'Think of the descent’s energy, spread through the valley air.', 'Spread out, and less able to do work.'), solution: 'Entropy measures energy no longer available to do work (F16).' }),
  'kc-en-1': qty(600 * EFF.gasoline, 'J', { ideas: ['efficiency-limit'], level: L.b, prompt: 'A 30% engine (F12) burns 600 J of fuel. Useful work?', traps: [tr(600 / EFF.gasoline, 'inverted-rate')], hints: Hn('Out = Eff × in.', '× 0.30.', '600 × 0.30.'), solution: `${Q(600 * EFF.gasoline, 'J')}.` }),
  'kc-en-2': choice('When heat flows from hot to cold, the total entropy…', 'goes up', [['goes down', 'conserved-entropy'], ['stays the same', 'conserved-entropy'], ['depends on the material', 'conserved-entropy']],
    { ideas: ['entropy'], level: L.b, hints: Hn('The cold side divides by a smaller T.', 'It gains more.', 'So the total…'), solution: 'It increases.' }),
  'kc-en-3': qty(entropyChange(600, 300), 'J/K', { ideas: ['entropy'], prompt: '600 J enters something at 300 K. Its entropy change?', traps: [tr(600 * 300, 'multiplied')], hints: Hn('Q ÷ T.', 'Heat in: positive.', '600 ÷ 300.'), solution: `${Q(entropyChange(600, 300), 'J/K')}.` }),
  'kc-en-4': choice('Which happens on its own?', 'a hot ring warming cool air', [['cool air heating a hot ring', 'cold-flows-in'], ['a warm ring getting colder than the air', 'cold-flows-in', 'Heat stops when they match; it never overshoots to colder than the air.'], ['heat collecting back into the ring', 'cold-flows-in']],
    { ideas: ['second-law'], level: L.b, hints: Hn('In each, which is hotter?', 'Which way does heat go on its own?', 'Hot to cold, never the reverse.'), solution: 'Only hot to cold.' })
};

// ================================================================ practice sheets (A7)
export function readoutPractice(n) {
  const [dir, t] = pick(P_RD, n, 7);
  // At 0 °C the working is the offset itself, so those hints describe it rather than print the answer.
  const spec = { 'c-k': [cToK(t), kel, `${t} °C in K?`, [tr(t - 273.15, 'subtracted-273')], t ? Hn('°C → K.', 'Add.', `${t} + 273.15.`) : Hn('°C → K.', 'Add the offset.', 'Zero plus the offset is just the offset.')],
    'k-c': [kToC(t), deg, `${t} K in °C?`, [tr(t + 273.15, 'added-273')], Hn('K → °C.', 'Subtract.', `${t} − 273.15.`)],
    'c-f': [cToF(t), fah, `${t} °C in °F?`, t ? [tr(1.8 * t, 'forgot-32')] : [], t ? Hn('× 1.8.', 'Then + 32.', `1.8 × ${t} + 32.`) : Hn('× 1.8 first: that gives 0.', 'Then add the Fahrenheit offset.', 'Water freezes at this temperature.')] }[dir];
  return arrange({ brief: `A new reading: ${spec[2]}`, sheet: { convert: [dir, t] },
    'p-rd-convert': num(spec[0], spec[1], { ideas: ['temperature-scales'], prompt: `${spec[2]} (Type the number.)`, traps: spec[3], hints: spec[4], solution: `${N2(spec[0])}.` }) }, 'v' + n);
}
export function stopPractice(n) {
  const [v, m, s] = pick(P_SP, n, 7), r = s * 0.5 * MASS * v * v / (m * C.steel);
  return arrange({ brief: `A new stop: ${v} m/s, a ${N(m)} kg steel ring, front ${s * 100}%.`, sheet: { stop: [v, m, s] },
    'p-sp-stop': num(r, deg, { ideas: ['braking-heat'], prompt: `${MASS} kg stops from ${v} m/s; the front takes ${s * 100}%, into a ${N(m)} kg steel ring (c = ${C.steel}). Its rise, in °C (an upper estimate)? (Type the number.)`,
      traps: [tr(0.5 * MASS * v * v / (m * C.steel), 'whole-energy'), tr(s * 0.5 * MASS * v / (m * C.steel), 'forgot-square')], hints: Hn('KE = ½mv².', `× ${s} for the front.`, `÷ (${N(m)} × ${C.steel}).`), solution: `${C0(s * 0.5 * MASS * v * v)} J ÷ ${N(m * C.steel)} ≈ ${N(r)} °C.` }) }, 'v' + n);
}
export function coolPractice(n) {
  const [P, h, Ta] = pick(P_HT, n, 7), T = steadyTemp(P, h, Ta);
  return arrange({ brief: `A new plateau: ${P} W in, h = ${N1(h)} W/°C, air ${Ta} °C.`, sheet: { steady: [P, h, Ta] },
    'p-ht-steady': num(T, deg, { ideas: ['cooling-design'], prompt: `${P} W goes into a ring cooled at h = ${N1(h)} W/°C in air at ${Ta} °C. Where does it settle, in °C? (Type the number.)`,
      traps: Ta ? [tr(P / h, 'forgot-air')] : [tr(Ta + P * h, 'multiplied')], hints: Hn('In = out.', `${P} = ${N1(h)} × (T − ${Ta}).`, `T = ${Ta} + ${P} ÷ ${N1(h)}.`), solution: `${N(T)} °C.` }) }, 'v' + n);
}
export function coldPractice(n) {
  const [s, T1, T2] = pick(P_GL, n, 7), g2 = pressureAtFixedVolume(s + P_VALLEY_SHOWN, T1, T2) - P_VALLEY_SHOWN;
  return arrange({ brief: `A new tire: ${s} kPa gauge at ${T1} °C, now at ${T2} °C.`, sheet: { gauge: [s, T1, T2] },
    'p-gl-gauge': qty(g2, 'kPa', { ideas: ['pressure-temperature'], prompt: `A sealed tire set to ${s} kPa gauge at ${T1} °C is now at ${T2} °C, in the same valley air (${P_VALLEY_SHOWN} kPa). What does the gauge read?`,
      traps: [tr(s * cToK(T2) / cToK(T1), 'gauge-in-gas-law'), tr(s, 'same-value')], hints: Hn(`Absolute: ${s} + ${P_VALLEY_SHOWN}.`, `× ${N2(cToK(T2))} ÷ ${N2(cToK(T1))}.`, `− ${P_VALLEY_SHOWN}.`), solution: `${N1(pressureAtFixedVolume(s + P_VALLEY_SHOWN, T1, T2))} − ${P_VALLEY_SHOWN} ≈ ${Q(g2, 'kPa')}.` }) }, 'v' + n);
}
export function onewayPractice(n) {
  const [q, Th, Tc] = pick(P_EN, n, 7), dS = q / Tc - q / Th;
  return arrange({ brief: `A new flow: ${q} J from ${Th} K into ${Tc} K.`, sheet: { entropy: [q, Th, Tc] },
    'p-en-entropy': qty(dS, 'J/K', { ideas: ['entropy'], prompt: `${q} J of heat flows from a part at ${Th} K into air at ${Tc} K. The total entropy change?`,
      traps: [tr(q / Tc + q / Th, 'sign-slip'), tr(q / Th - q / Tc, 'sign-slip')], hints: Hn('Hot part: −Q ÷ T_hot.', 'Air: +Q ÷ T_cold.', 'Add them.'), solution: `${N(q / Tc)} − ${N(q / Th)} ≈ ${Q(dS, 'J/K')}.` }) }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Heat Sheet
const SAVED = `(Saved for your tutor and printed on the ${STORY.report}.)`;
export const WRITTEN = {
  'rd-write': { skills: ['temperature-heat'], label: 'Temperature, energy and heat (Lesson 1)', prompt: `Explain to ${T0} the difference between the ring’s temperature, the thermal energy in it and the heat that flowed into it during the stop. ${SAVED}`,
    sample: 'The temperature is how hot the ring is, read on a thermometer. Its thermal energy is the energy of its jiggling atoms, which depends on how much ring there is as well as how hot it is. Heat is energy moving: during the stop, energy flowed from the pads’ rubbing into the ring, and later it flows out of the ring into the cooler air.' },
  'sp-write': { skills: ['braking-heat'], label: 'Specific heat (Lesson 2)', prompt: `Why does a light steel ring heat so fast? And why is your one-stop answer an upper estimate? ${SAVED}`,
    sample: `The ring has a small mass (${N(M_RING)} kg) and steel has a small specific heat (452), so it only takes ${RING_C} J to warm it one degree: ${C0(FRONTQ)} J warms it about ${Math.round(RISE)} °C. It’s an upper estimate because I put all the energy into the ring (a model choice), but during the stop some heat already flows into the centre, the pads and the air.` },
  'ht-write': { skills: ['cooling-design'], label: 'Choosing a rotor (Lesson 3)', prompt: `${T0} has two rotors to compare: one heavier, one with an aluminium centre and more area. Which model design settles cooler on the model section, and why? Use your numbers. ${SAVED}`,
    sample: `The one with more area and the aluminium centre settles cooler on the model section. On a long section the ring settles where heat out equals heat in, T = T_air + P ÷ h, and mass isn’t in that: the heavier ring only gets there more slowly. More area raises h from 4.0 to 5.0 W/°C, which drops the plateau from about ${Math.round(steadyTemp(S.front, 4, S.tValley))} °C to about ${Math.round(steadyTemp(S.front, 5, S.tValley))} °C, and aluminium arms carry heat about 16 times faster than stainless ones.` },
  'gl-write': { skills: ['pressure-temperature'], label: 'Gas laws (Lesson 4)', prompt: `${T0} asks: “So which wins at the top, the thin air or the cold?” Answer with your numbers. ${SAVED}`,
    sample: `They nearly cancel. The thin air outside makes the gauge read higher: Unit 8 said ${N1(206.0)} kPa. But the cold lowers the air inside: its absolute pressure drops from ${ABS} to about ${N1(TOP_ABS)} kPa. Gauge = absolute − outside = about ${Math.round(S.topAbs - S.pTop)} kPa, almost the ${SET} kPa it was set to. The thin air wins, but only just: the cold takes back most of its gain.` },
  'en-write': { skills: ['second-law'], label: 'Efficiency and entropy (Lesson 5)', prompt: `For the ${STORY.report}: where did the descent’s 2.58 MJ go, and why can’t it come back to push ${R} up? ${SAVED}`,
    sample: 'Most of it went into the brakes and the air drag, and from the brakes into the rotors, then into the air as heat. Energy is conserved, so it’s all still there, but it’s spread out as slightly warmer air. Heat flows only from hot to cold on its own, and spread-out energy can’t all gather back to do work: the total entropy went up, so it’s one way down.' }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'readout', n: 1, title: 'Temperature, Heat, and Thermal Energy', short: 'Temperature, Heat, and Thermal Energy', minutes: '35', focus: 'Temperature, Heat, and Thermal Energy', badge: 'Temperature, Heat, and Thermal Energy', blurb: 'The study’s numbers in kelvin, Celsius and Fahrenheit; heat versus temperature; and where a hot ring and its centre settle.', graded: Object.keys(L1) },
  { id: 'stop', n: 2, title: 'Specific Heat', short: 'Specific Heat', minutes: '35', focus: 'Specific Heat', badge: 'Specific Heat', blurb: 'One hard stop into a light steel ring: Q = mcΔT, steel against aluminium and water, and the brake power on a steep section.', graded: Object.keys(L2) },
  { id: 'cool', n: 3, title: 'Heat Transfer', short: 'Heat Transfer', minutes: '35', focus: 'Heat Transfer', badge: 'Heat Transfer', blurb: 'Conduction, convection and radiation, and the temperature a ring settles at when heat out equals heat in.', graded: Object.keys(L3) },
  { id: 'cold', n: 4, title: 'Gas Laws and the First Law', short: 'Gas Laws and the First Law', minutes: '35', focus: 'Gas Laws and the First Law', badge: 'Gas Laws and the First Law', blurb: 'The sealed tire from the warm tent to the glacier: PV = nRT, the cold against the thin air, and the first law with its signs.', graded: Object.keys(L4) },
  { id: 'oneway', n: 5, title: 'Efficiency and Entropy', short: 'Efficiency and Entropy', minutes: '35', focus: 'Efficiency and Entropy', badge: 'Efficiency and Entropy', blurb: 'Where the descent’s energy goes, why no body or motor is 100% efficient, and why heat never comes back on its own.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  readout: { ids: ['p-rd-convert'], questions: readoutPractice, count: P_RD.length, button: 'New reading', note: 'A new temperature to convert: the scale table.' },
  stop: { ids: ['p-sp-stop'], questions: stopPractice, count: P_SP.length, button: 'New stop', note: 'A new speed, ring and front share: the stop table.' },
  cool: { ids: ['p-ht-steady'], questions: coolPractice, count: P_HT.length, button: 'New plateau', note: 'A new heat input, cooling coefficient and air: the plateau table.' },
  cold: { ids: ['p-gl-gauge'], questions: coldPractice, count: P_GL.length, button: 'New tire', note: 'A new setting and two temperatures: the tent-to-trail table.' },
  oneway: { ids: ['p-en-entropy'], questions: onewayPractice, count: P_EN.length, button: 'New flow', note: 'A new heat and two temperatures: the one-way table.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-rd-kelvin', 'f-rd-fahr', 'f-rd-equil', 'f-sp-c', 'f-sp-dt', 'f-sp-stop', 'f-ht-cond', 'f-ht-rad', 'f-ht-steady', 'f-gl-press', 'f-gl-moles', 'f-gl-first', 'f-en-input', 'f-en-heat', 'f-en-entropy'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-rd-kelvin': ['temperature-scales'], 'f-rd-fahr': ['temperature-scales'], 'f-rd-equil': ['thermal-equilibrium'],
  'f-sp-c': ['specific-heat'], 'f-sp-dt': ['heat-capacity'], 'f-sp-stop': ['braking-heat'],
  'f-ht-cond': ['cooling-factors'], 'f-ht-rad': ['transfer-modes'], 'f-ht-steady': ['cooling-design'],
  'f-gl-press': ['pressure-temperature'], 'f-gl-moles': ['gas-law'], 'f-gl-first': ['first-law'],
  'f-en-input': ['efficiency-limit'], 'f-en-heat': ['efficiency-limit'], 'f-en-entropy': ['entropy']
};
const FINAL_LEVEL = { 'f-rd-kelvin': 'beginner', 'f-rd-fahr': 'beginner', 'f-rd-equil': 'advanced', 'f-sp-c': 'intermediate', 'f-sp-dt': 'intermediate', 'f-sp-stop': 'advanced',
  'f-ht-cond': 'intermediate', 'f-ht-rad': 'intermediate', 'f-ht-steady': 'intermediate', 'f-gl-press': 'advanced', 'f-gl-moles': 'intermediate', 'f-gl-first': 'intermediate',
  'f-en-input': 'beginner', 'f-en-heat': 'intermediate', 'f-en-entropy': 'advanced' };
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { rd: 1, sp: 2, ht: 3, gl: 4, en: 5 }[id.split('-')[1]]]));
// f-sp-c's answers are table values of c (F5), so they may equal sp-find-c (452) and the worked example (900) by design (A7).
export const TABLE_ANSWER = ['f-sp-c'];
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
const MAT = { steel: 'steel', aluminum: 'aluminium', copper: 'copper', stainless: 'stainless steel' };
const DEVICE = { gasoline: ['gasoline engine', 30], diesel: ['diesel engine', 35], motor: ['electric motor', 98], rider: ['rider (cycling)', 20] };
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]], numberUnitWord?]. Units: null for a plain number.
export function finalKeys(X) {
  const k = X['f-rd-kelvin'], f = X['f-rd-fahr'], e = X['f-rd-equil'], c = X['f-sp-c'], d = X['f-sp-dt'], s = X['f-sp-stop'], cd = X['f-ht-cond'], r = X['f-ht-rad'], st = X['f-ht-steady'], p = X['f-gl-press'], mo = X['f-gl-moles'], fl = X['f-gl-first'], ei = X['f-en-input'], eh = X['f-en-heat'], en = X['f-en-entropy'];
  const stop = s.s * 0.5 * MASS * s.v * s.v / (s.m * C.steel), effH = EFF[eh.d];
  return {
    'f-rd-kelvin': [kToC(k.K), null, [[k.K + 273.15, 'added-273']], deg],
    'f-rd-fahr': [cToF(f.c), null, [[1.8 * f.c, 'forgot-32'], [fToC(f.c), 'inverted-scale']], fah],
    'f-rd-equil': [equilibriumTemp(e.C1, e.T1, e.C2, e.T2), null, [[(e.T1 + e.T2) / 2, 'simple-average']], deg],
    'f-sp-c': [specificHeatFrom(c.Q, c.m, c.dT), 'J/(kg·°C)', [[c.Q / c.m, 'forgot-dt'], [c.Q / c.dT, 'forgot-mass']]],
    'f-sp-dt': [riseFrom(d.Q, d.m, C[d.mat]), null, [[d.Q / (d.m * 1000 * C[d.mat]), 'grams-for-kg'], [riseFrom(d.Q, d.m, d.mat === 'steel' ? C.aluminum : C.steel), 'wrong-material']], deg],
    'f-sp-stop': [stop, null, [[0.5 * MASS * s.v * s.v / (s.m * C.steel), 'whole-energy'], [s.s * MASS * s.v * s.v / (s.m * C.steel), 'forgot-half']], deg],
    'f-ht-cond': [conductionRate(K[cd.mat], cd.A * 1e-6, cd.dT, cd.d / 1000), 'W', [[conductionRate(K[cd.mat], cd.A * 1e-6, cd.dT, cd.d), 'mm-not-m'], [K[cd.mat] * cd.A * 1e-6 * cd.dT * cd.d / 1000, 'multiplied']]],
    'f-ht-rad': [radiationPower(r.e, r.A, r.T), 'W', [[radiationPower(r.e, r.A, kToC(r.T)), 'celsius-for-kelvin'], [radiationPower(1, r.A, r.T), 'forgot-e']]],
    'f-ht-steady': [steadyTemp(st.P, st.h, st.Ta), null, st.Ta ? [[st.P / st.h, 'forgot-air'], [st.Ta + st.P * st.h, 'multiplied']] : [[st.Ta + st.P * st.h, 'multiplied']], deg],
    'f-gl-press': [pressureAtFixedVolume(p.s + P_VALLEY_SHOWN, p.T1, p.T2) - P_VALLEY_SHOWN, 'kPa', [[p.s * cToK(p.T2) / cToK(p.T1), 'gauge-in-gas-law'], [pressureAtFixedVolume(p.s + P_VALLEY_SHOWN, p.T1, p.T2), 'absolute-for-gauge'], [p.s, 'same-value']]],
    'f-gl-moles': [moles(mo.P, mo.L / 1000, mo.T), null, [[moles(mo.P, mo.L / 1000, mo.T) / 1000, 'kpa-for-pa']].concat(mo.T ? [[mo.P * mo.L / (R_GAS * mo.T), 'celsius-for-kelvin']] : []), 'number of mol'],
    'f-gl-first': [firstLaw(fl.Q, fl.W), 'J', [[fl.Q + fl.W, 'sign-slip']]],
    'f-en-input': [inputFromEfficiency(ei.W, EFF.rider), 'W', [[ei.W * EFF.rider, 'multiplied'], [inputFromEfficiency(ei.W, EFF.rider) - ei.W, 'heat-for-input']]],
    'f-en-heat': [heatFromEfficiency(eh.E, effH), 'J', [[eh.E * effH, 'work-for-heat']]],
    'f-en-entropy': [en.Q / en.Tc - en.Q / en.Th, 'J/K', [[en.Q / en.Tc + en.Q / en.Th, 'sign-slip'], [0, 'conserved-entropy']]]
  };
}
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + C0(Math.abs(x));
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), Kf = finalKeys(X), U = id => Q(Kf[id][0], Kf[id][1]);
  const F = (id, prompt, hints, solution, extra = {}) => { const [v, unit, traps, word] = Kf[id], o = { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id], prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)), ...extra }; return unit ? qty(v, unit, o) : num(v, word, o); };
  const k = X['f-rd-kelvin'], f = X['f-rd-fahr'], e = X['f-rd-equil'], c = X['f-sp-c'], d = X['f-sp-dt'], s = X['f-sp-stop'], cd = X['f-ht-cond'], r = X['f-ht-rad'], st = X['f-ht-steady'], p = X['f-gl-press'], mo = X['f-gl-moles'], fl = X['f-gl-first'], ei = X['f-en-input'], eh = X['f-en-heat'], en = X['f-en-entropy'];
  const V = id => N(Kf[id][0]);
  return arrange({
    brief: `Round ${X.id}: new numbers for the ${STORY.report}. Type energies, powers, pressures, specific heats and J/K answers with their unit; temperatures, moles and changes as plain numbers. Three significant figures where it isn’t exact.`,
    round: X,
    'f-rd-kelvin': F('f-rd-kelvin', `A rotor reads ${k.K} K. In °C? (Type the number.)`, Hn('K = °C + 273.15.', 'Go the other way.', `${k.K} − 273.15.`), `${k.K} − 273.15 = ${V('f-rd-kelvin')} °C.`),
    'f-rd-fahr': F('f-rd-fahr', `${f.c} °C in °F? (Type the number.)`, Hn('× 1.8.', 'Then + 32.', `1.8 × ${f.c} + 32.`), `${V('f-rd-fahr')} °F.`),
    'f-rd-equil': F('f-rd-equil', `A ring (${N1(e.C1)} J/°C) at ${e.T1} °C and a centre (${N1(e.C2)} J/°C) at ${e.T2} °C settle together, with no heat lost (model). Their temperature, in °C? (Type the number.)`,
      Hn('What one loses, the other gains.', 'Weight each temperature by its J per °C.', `(${N1(e.C1)} × ${e.T1} + ${N1(e.C2)} × ${e.T2}) ÷ ${N1(e.C1 + e.C2)}.`), `${N(e.C1 * e.T1 + e.C2 * e.T2)} ÷ ${N1(e.C1 + e.C2)} = ${V('f-rd-equil')} °C.`),
    'f-sp-c': F('f-sp-c', `${N(c.m)} kg of a metal takes ${C0(c.Q)} J to warm ${c.dT} °C. Its specific heat?`, Hn('c = Q ÷ (mΔT).', `${N(c.m)} × ${c.dT} first.`, `${C0(c.Q)} ÷ ${N(c.m * c.dT)}.`), `${C0(c.Q)} ÷ ${N(c.m * c.dT)} = ${U('f-sp-c')}.`),
    'f-sp-dt': F('f-sp-dt', `${C0(d.Q)} J into ${N(d.m)} kg of ${MAT[d.mat]} (c = ${C[d.mat]}). Its rise, in °C? (Type the number.)`, Hn('ΔT = Q ÷ (mc).', `${N(d.m)} × ${C[d.mat]}.`, `${C0(d.Q)} ÷ ${N(d.m * C[d.mat])}.`), `${C0(d.Q)} ÷ ${N(d.m * C[d.mat])} = ${V('f-sp-dt')} °C.`),
    'f-sp-stop': F('f-sp-stop', `${MASS} kg stops from ${s.v} m/s; the front takes ${s.s * 100}%; its steel ring is ${N(s.m)} kg. The ring’s rise, in °C (an upper estimate)? (Type the number.)`, Hn('KE = ½mv².', `× ${s.s} for the front.`, `÷ (${N(s.m)} × ${C.steel}).`), `${C0(s.s * 0.5 * MASS * s.v * s.v)} J ÷ ${N(s.m * C.steel)} = ${V('f-sp-stop')} °C.`),
    'f-ht-cond': F('f-ht-cond', `${MAT[cd.mat][0].toUpperCase() + MAT[cd.mat].slice(1)} (k = ${K[cd.mat]}), ${cd.A} mm² of cross-section, ΔT ${cd.dT} °C, ${cd.d} mm long. Conduction rate?`, Hn('Q/t = kAΔT ÷ d.', 'mm² → m²: × 10⁻⁶; mm → m: ÷ 1000.', `${K[cd.mat]} × ${N(cd.A * 1e-6)} × ${cd.dT} ÷ ${N(cd.d / 1000)}.`), `${U('f-ht-cond')}.`),
    'f-ht-rad': F('f-ht-rad', `e = ${N2(r.e)}, A = ${N(r.A)} m², T = ${r.T} K. Radiated power? σ = 5.67 × 10⁻⁸.`, Hn('P = σeAT⁴.', `${r.T}⁴ first.`, `× 5.67 × 10⁻⁸ × ${N2(r.e)} × ${N(r.A)}.`), `${U('f-ht-rad')}.`),
    'f-ht-steady': F('f-ht-steady', `${st.P} W in, h = ${N1(st.h)} W/°C, air ${st.Ta} °C. Where does it settle, in °C? (Type the number.)`, Hn('In = out.', `${st.P} = ${N1(st.h)} × (T − ${st.Ta}).`, `T = ${st.Ta} + ${st.P} ÷ ${N1(st.h)}.`), `${V('f-ht-steady')} °C.`),
    'f-gl-press': F('f-gl-press', `A sealed tire set to ${p.s} kPa gauge at ${p.T1} °C is now at ${p.T2} °C, in the same place (air ${P_VALLEY_SHOWN} kPa). What does the gauge read?`, Hn(`Absolute: ${p.s} + ${P_VALLEY_SHOWN}.`, `× ${N2(cToK(p.T2))} ÷ ${N2(cToK(p.T1))}.`, `− ${P_VALLEY_SHOWN}.`), `${N1(pressureAtFixedVolume(p.s + P_VALLEY_SHOWN, p.T1, p.T2))} − ${P_VALLEY_SHOWN} = ${U('f-gl-press')}.`),
    'f-gl-moles': F('f-gl-moles', `${mo.P} kPa absolute, ${N1(mo.L)} L, ${mo.T} °C. How many moles of gas? R = ${R_GAS}. (Type the number.)`, Hn('n = PV ÷ RT.', `Pa, m³ and K: ${C0(mo.P * 1000)} Pa, ${N(mo.L / 1000)} m³, ${N2(cToK(mo.T))} K.`, `${C0(mo.P * 1000)} × ${N(mo.L / 1000)} ÷ (${R_GAS} × ${N2(cToK(mo.T))}).`), `${V('f-gl-moles')} mol.`),
    'f-gl-first': F('f-gl-first', `Q = ${sgn(fl.Q)} J, W = ${sgn(fl.W)} J (work done by the system). ΔE_int?`, Hn('ΔE_int = Q − W.', 'Keep both signs.', `${sgn(fl.Q)} − (${sgn(fl.W)}).`), `${sgn(fl.Q)} − (${sgn(fl.W)}) = ${sgn(firstLaw(fl.Q, fl.W))} J.`),
    'f-en-input': F('f-en-input', `A rider gives ${ei.W} W at the cranks at 20% efficiency (F12). Power the body uses?`, Hn('Eff = out ÷ in.', 'In = out ÷ Eff.', `${ei.W} ÷ 0.20.`), `${U('f-en-input')}.`),
    'f-en-heat': F('f-en-heat', `${/^[aeiou]/i.test(DEVICE[eh.d][0]) ? 'An' : 'A'} ${DEVICE[eh.d][0]} (${DEVICE[eh.d][1]}%, F12) takes in ${C0(eh.E)} J. How much becomes heat?`, Hn('Useful work = Eff × in.', 'Heat = in − work.', `${C0(eh.E)} × (1 − ${N2(EFF[eh.d])}).`), `${U('f-en-heat')}.`),
    'f-en-entropy': F('f-en-entropy', `${C0(en.Q)} J of heat flows from a part at ${en.Th} K into air at ${en.Tc} K. The total entropy change?`, Hn('Hot part: −Q ÷ T_hot.', 'Air: +Q ÷ T_cold.', 'Add them.'), `${N(en.Q / en.Tc)} − ${N(en.Q / en.Th)} = ${U('f-en-entropy')}.`)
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

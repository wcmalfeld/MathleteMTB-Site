// Soft Landings: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers are quantities (the kit's quantity
// ask type, lesson-kit/quantity.js): typed with a unit ("750 kg·m/s"),
// accepted within ±1% (at least ±0.01) in any unit of the right kind (N·s and
// kg·m/s are the same kind); a bare number is explained and not counted, a
// unit of the wrong kind is marked wrong. Three ratios are plain numbers.
// Where a prompt shows a rounded model value, the key is computed from the
// value shown (A7). Practice sheets and the final's rounds are built from the
// same model functions with new numbers. Levels: Foundation, Application,
// Challenge (stored as beginner, intermediate, advanced). The tests
// (scripts/test-soft-landings.mjs) recompute every value. Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import { G, CREW, MASS, M, TAKEOFF_DEG, DT, SLOPE_DEG, DROP, RUNS, SHOWN, SLED, BUMP, STICK, SPRING, RECOIL, TWO_D, COM, COM_STAND, COM_TUCK, COM_LINE, WEIGHT,
  momentum, ke, efh, together, com, launch, peakHeight, timeToPeak, N, Q, pick, P_MO, P_EFH, P_FORCE, P_STICK, P_COM, ROUNDS } from './model.js';
// “an 80 kg skier”, “an 11 kg sled”: the article goes with how the number is said (N1).
const an = x => (/^(8|1[18](?!\d))/.test(N(x)) ? 'an' : 'a'), An = x => (an(x) === 'an' ? 'An' : 'A');

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['kg·m/s', ' kilogram metres per second'], ['N·s', ' newton seconds'], ['m/s²', ' metres per second squared'], ['m/s', ' metres per second'], ['km/h', ' kilometres per hour'],
  ['v⊥', 'v perpendicular'], ['v_y', 'v y'], ['vₓ', 'v x'], ['v_cm', 'v center of mass'], ['x_cm', 'x center of mass'], ['m₁', 'm 1'], ['m₂', 'm 2'], ['v₁', 'v 1'], ['v₂', 'v 2'], ['x₁', 'x 1'], ['x₂', 'x 2'], ['′', ' after'],
  ['Δp', 'change in p'], ['Δt', 'change in t'], ['Δv', 'change in v'], ['tan⁻¹', 'inverse tan'], ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to ']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/(\d)\s?J\b/g, '$1 joules').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const H = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
const A8 = [
  ['forgot-gear', 'Leaves the skis and boots out of the mass', 'The system is skier + gear: 75 kg.'],
  ['energy-for-momentum', 'Computes ½mv² for momentum', 'Momentum is mv.'],
  ['momentum-for-energy', 'Computes mv for kinetic energy', 'Kinetic energy is ½mv².'],
  ['no-half', 'Leaves out the ½ in ½mv²', 'KE has a ½.'],
  ['sin-cos-swap', 'Swaps sine and cosine', 'cos goes with the side next to the angle.'],
  ['magnitude-for-component', 'Gives the whole for a component', 'A component is one leg of the triangle.'],
  ['takeoff-speed', 'Uses the takeoff speed at touchdown', 'The skier sped up falling.'],
  ['divided', 'Divides where impulse multiplies', 'J = F × Δt.'],
  ['multiplied', 'Multiplies where the rule divides', 'Δv = J ÷ m; F = J ÷ Δt.'],
  ['inverted-rate', 'Divides the wrong way round', 'Check which quantity goes on top.'],
  ['whole-velocity', 'Stops the whole velocity, not the part into the snow', 'Only the part into the snow is stopped.'],
  ['half-change', 'Halves a change', 'From 2.74 m/s down to 0 is the whole 2.74.'],
  ['same-p-same-ke', 'Thinks equal momentum means equal energy', 'Speed is squared in KE.'],
  ['heavier-more-ke', 'Thinks the heavier skier has more energy', 'Speed counts twice in KE.'],
  ['vector-for-scalar', 'Calls a scalar a vector', 'Does it have a direction?'],
  ['vertical-not-perpendicular', 'Uses the vertical velocity on a slope', 'On a slope, “into the snow” is tilted with it.'],
  ['along-not-perpendicular', 'Uses the part along the snow', 'That part rides on; the part into the snow is stopped.'],
  ['no-two', 'Leaves out a 2 (v²/2g)', 'Divide by 2g.'],
  ['no-square', 'Forgets to square the speed', 'EFH uses v⊥².'],
  ['drop-only', 'Uses only the drop below the lip', 'The skier fell from the top of the flight.'],
  ['peak-only', 'Uses only the height above the lip', 'Add the drop below the lip.'],
  ['difference-for-ratio', 'Subtracts for “how many times”', '“How many times” divides.'],
  ['slower-on-slope', 'Thinks the slope landing was slower', 'It hits the snow faster than Run A.'],
  ['softer-snow', 'Credits the snow, not the angle', 'The model’s snow is the same everywhere.'],
  ['gravity-varies', 'Thinks gravity changes on a slope', 'g is 9.8 m/s² everywhere here.'],
  ['impulse-for-force', 'Gives an impulse for a force', 'That’s N·s. Divide by the time.'],
  ['same-force', 'Thinks the time doesn’t change the force', 'Same impulse, less time: more force.'],
  ['squared-time', 'Thinks force goes with time squared', 'F = J/Δt: double the time, half the force.'],
  ['rectangle-not-triangle', 'Uses the full rectangle under a triangle', 'A triangle is half the rectangle.'],
  ['peak-for-average', 'Gives the peak for the average force', 'Average = area ÷ time.'],
  ['one-piece', 'Leaves a piece out of an area', 'Add every piece.'],
  ['forgot-weight', 'Leaves the weight out of the snow’s push', 'The snow also holds up mg.'],
  ['weight-subtracted', 'Subtracts the weight', 'The snow pushes up for both: net + mg.'],
  ['mass-not-weight', 'Divides by the mass for “times body weight”', 'Weight is mg, in N.'],
  ['shared-velocity-before', 'Gives the sled the skier’s speed before the bump', 'The sled starts at rest.'],
  ['no-share', 'Keeps the skier’s speed after a sticky bump', 'The sled shares the momentum now.'],
  ['averaged-velocities', 'Averages velocities instead of weighting by mass', 'Divide the total momentum by the total mass.'],
  ['one-mass', 'Divides by one mass', 'Use the mass of whatever’s moving.'],
  ['after-not-lost', 'Gives the energy after for the energy lost', 'Lost = before − after.'],
  ['before-not-lost', 'Gives the energy before for the energy lost', 'Subtract what’s left.'],
  ['ke-conserved', 'Thinks kinetic energy is always conserved', 'Only in an elastic bump.'],
  ['momentum-means-elastic', 'Uses momentum to call a bump elastic', 'Momentum is conserved in every bump.'],
  ['momentum-lost', 'Thinks momentum is lost in a bump', 'Momentum is never lost without an outside push.'],
  ['moving-only', 'Thinks a bump needs both to move', 'A bump is any push between them.'],
  ['same-velocity', 'Gives the sled the skier’s new speed', 'Find what’s left of the momentum.'],
  ['one-part', 'Counts one part of the system', 'Add both parts.'],
  ['slowed-means-elastic', 'Calls it elastic because the skier slowed', 'Compare total KE before and after.'],
  ['same-speed', 'Gives equal speeds in a push-off', 'Equal momenta, not equal speeds.'],
  ['mass-ratio-flipped', 'Uses the mass ratio upside down', 'The heavier one moves slower.'],
  ['added-components', 'Adds components for a magnitude', 'Use Pythagoras.'],
  ['angle-from-other-axis', 'Measures from the wrong axis', 'Measure from east.'],
  ['velocities-before', 'Uses the velocities from before', 'Use the components after.'],
  ['simple-average', 'Takes a plain average', 'Weight each part by its mass.'],
  ['no-divide', 'Forgets to divide by the total mass', 'Divide by the total mass.'],
  ['wrong-end', 'Measures from the wrong end', 'Measure from the skier.'],
  ['old-position', 'Keeps the standing position', 'The tuck moved the body.'],
  ['internal-moves-com', 'Thinks an inside push moves the center of mass', 'Inside pushes cancel. Only outside forces count.'],
  ['spin-changes-path', 'Thinks a spin changes the center of mass’s path', 'Only gravity acts in the air.'],
  ['parts-independent', 'Thinks one part can move alone', 'When the skis go up, the body goes down.'],
  ['speed-not-component', 'Uses the speed for its up part', 'v_y = v sin 20°.'],
  ['full-flight', 'Gives the whole flight for the time up', 'At the peak v_y = 0: halfway.'],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  momentum: { label: 'Momentum and energy', codes: ['forgot-gear', 'energy-for-momentum', 'momentum-for-energy', 'no-half', 'sin-cos-swap', 'magnitude-for-component', 'takeoff-speed', 'same-p-same-ke', 'heavier-more-ke', 'vector-for-scalar'] },
  impulse: { label: 'Impulse and force', codes: ['divided', 'multiplied', 'inverted-rate', 'whole-velocity', 'half-change', 'impulse-for-force', 'same-force', 'squared-time', 'forgot-weight', 'weight-subtracted', 'mass-not-weight', 'sign'] },
  landings: { label: 'Landings and EFH', codes: ['vertical-not-perpendicular', 'along-not-perpendicular', 'no-two', 'no-square', 'drop-only', 'peak-only', 'difference-for-ratio', 'slower-on-slope', 'softer-snow', 'gravity-varies'] },
  graphs: { label: 'Force–time graphs', codes: ['rectangle-not-triangle', 'peak-for-average', 'one-piece'] },
  conservation: { label: 'Conservation', codes: ['shared-velocity-before', 'no-share', 'averaged-velocities', 'one-mass', 'after-not-lost', 'before-not-lost', 'ke-conserved', 'momentum-means-elastic', 'momentum-lost', 'moving-only', 'same-velocity', 'one-part', 'slowed-means-elastic', 'same-speed', 'mass-ratio-flipped', 'added-components', 'angle-from-other-axis', 'velocities-before'] },
  com: { label: 'Center of mass', codes: ['simple-average', 'no-divide', 'wrong-end', 'old-position', 'internal-moves-com', 'spin-changes-path', 'parts-independent', 'speed-not-component', 'full-flight'] },
  units: { label: 'Units', codes: ['wrong-unit'] }
};

// ---------------------------------------------------------------- question builders
const EXPECT = { 'kg·m/s': 'a momentum, e.g. 750 kg·m/s', 'N·s': 'an impulse, e.g. 100 N·s (or kg·m/s)', N: 'a force, e.g. 837 N', J: 'an energy, e.g. 216 J', 'm/s': 'a speed, e.g. 1.8 m/s', m: 'a length, e.g. 0.94 m', s: 'a time, e.g. 0.349 s', '°': 'an angle, e.g. 22.6°' };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) };
}
// A plain number (a ratio), with the same window.
function num(v, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, code, feedback] wrongs.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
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

// ---------------------------------------------------------------- ideas = the unit's 13 skills (spec A2)
export const TOPICS = {
  'phys1.momentum-and-collisions': ['momentum', 'impulse', 'momentum-vs-energy'],
  'phys1.impulse-and-force': ['interaction-time', 'average-force', 'force-time-graphs', 'landing-slope'],
  'phys1.conservation-of-momentum': ['conservation', 'collision-types', 'two-d'],
  'phys1.center-of-mass': ['find-com', 'com-motion', 'com-in-air']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  momentum: 'Momentum and its components', impulse: 'Impulse, J = FΔt = Δp', 'momentum-vs-energy': 'Momentum vs kinetic energy',
  'interaction-time': 'Interaction time', 'average-force': 'Average force', 'force-time-graphs': 'Force–time graphs', 'landing-slope': 'Landing slopes and EFH',
  conservation: 'Conservation of momentum', 'collision-types': 'Elastic and inelastic', 'two-d': 'Collisions in two dimensions',
  'find-com': 'Finding the center of mass', 'com-motion': 'How the center of mass moves', 'com-in-air': 'The center of mass in the air'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'momentum', name: 'Momentum and Impulse', ideas: TOPICS['phys1.momentum-and-collisions'] },
  { id: 'landing', name: 'Impact Time and Force', ideas: TOPICS['phys1.impulse-and-force'] },
  { id: 'bump', name: 'Conservation of Momentum', ideas: TOPICS['phys1.conservation-of-momentum'] },
  { id: 'spin', name: 'Center of Mass', ideas: TOPICS['phys1.center-of-mass'] }
];

// ================================================================ Lesson 1: Momentum and Impulse
const RAD = Math.PI / 180, cos20 = Math.cos(TAKEOFF_DEG * RAD), sin20 = Math.sin(TAKEOFF_DEG * RAD);
const P10 = momentum(M, 10), A_vy = SHOWN.A_vy, B_speed = SHOWN.B_speed;
const L1 = {
  'mo-p': qty(P10, 'kg·m/s', { ideas: ['momentum'], level: 'beginner', prompt: `The test skier (${MASS.body} kg) with ${MASS.gear} kg of skis and boots leaves the kicker at 10.0 m/s. Momentum?`,
    traps: [tr(momentum(MASS.body, 10), 'forgot-gear', `Add the skis and boots: ${M} kg.`), tr(ke(M, 10), 'energy-for-momentum', 'That’s ½mv², the kinetic energy.')],
    hints: H('p = mv.', 'The system is skier + gear.', `${M} × 10.0.`), solution: `${M} kg × 10.0 m/s = ${Q(P10, 'kg·m/s')}.` }),
  'mo-px': qty(P10 * cos20, 'kg·m/s', { ideas: ['momentum'], prompt: `That ${N(P10)} kg·m/s points ${TAKEOFF_DEG}° above horizontal. Its across component?`,
    traps: [tr(P10 * sin20, 'sin-cos-swap', 'That’s the up part. Across goes with cos.'), tr(P10, 'magnitude-for-component', 'That’s the whole arrow.')],
    hints: H('A component is one leg of the triangle.', `Across is next to the ${TAKEOFF_DEG}° angle.`, `${N(P10)} cos ${TAKEOFF_DEG}°.`), solution: `${N(P10)} cos ${TAKEOFF_DEG}° ≈ ${Q(P10 * cos20, 'kg·m/s')}.` }),
  'mo-py': qty(P10 * sin20, 'kg·m/s', { ideas: ['momentum'], prompt: 'And its up component?',
    traps: [tr(P10 * cos20, 'sin-cos-swap'), tr(P10, 'magnitude-for-component')],
    hints: H('The side opposite the angle.', `sin ${TAKEOFF_DEG}°.`, `${N(P10)} sin ${TAKEOFF_DEG}°.`), solution: `${N(P10)} sin ${TAKEOFF_DEG}° ≈ ${Q(P10 * sin20, 'kg·m/s')}.` }),
  'mo-land': qty(M * B_speed, 'kg·m/s', { ideas: ['momentum'], prompt: `Run B touches down at ${N(B_speed)} m/s. Its momentum then?`,
    traps: [tr(P10, 'takeoff-speed', 'That’s at takeoff. Use the touchdown speed.')],
    hints: H('p = mv at touchdown.', 'It sped up falling.', `${M} × ${N(B_speed)}.`), solution: `${M} × ${N(B_speed)} = ${Q(M * B_speed, 'kg·m/s')}.` }),
  'mo-j': qty(40 * 2.5, 'N·s', { ideas: ['impulse'], level: 'beginner', prompt: `${CREW.first} pulls the ${SLED} kg gear sled from rest with a steady 40 N for 2.5 s (net, along the flat). Impulse?`,
    traps: [tr(40 / 2.5, 'divided', 'Multiply the force by the time.'), tr(2.5 / 40, 'inverted-rate', 'That’s time ÷ force.')],
    hints: H('J = FΔt.', '40 × 2.5.', 'In N·s.'), solution: `40 N × 2.5 s = ${Q(100, 'N·s')}.` }),
  'mo-j-v': qty(100 / SLED, 'm/s', { ideas: ['impulse'], prompt: `That 100 N·s on the ${SLED} kg sled from rest. Its speed after?`,
    traps: [tr(100 * SLED, 'multiplied', 'Divide the impulse by the mass.'), tr(SLED / 100, 'inverted-rate', 'That’s m ÷ J.')],
    hints: H('J = Δp = mΔv.', 'Δv = J ÷ m.', `100 ÷ ${SLED}.`), solution: `100 ÷ ${SLED} = ${Q(100 / SLED, 'm/s')}.` }),
  'mo-dp': qty(M * A_vy, 'N·s', { ideas: ['impulse'], level: 'advanced', prompt: `Run A lands on the flat deck at ${N(RUNS.A.speed)} m/s, moving ${N(A_vy)} m/s downward. The snow stops the downward motion; the skier keeps sliding forward. Impulse from the snow, positive up?`,
    traps: [tr(M * RUNS.A.speed, 'whole-velocity', 'Only the part into the snow is stopped; the skier keeps the forward part.'), tr(M * A_vy / 2, 'half-change', `It goes from ${N(A_vy)} m/s down to 0: the whole ${N(A_vy)}.`)],
    hints: H('Only the downward part is stopped.', `Δp = m × ${N(A_vy)}.`, 'The snow pushes up: positive.'), solution: `${M} × ${N(A_vy)} = ${N(M * A_vy)} ≈ ${Q(M * A_vy, 'N·s')}, upward.` }),
  'mo-ke': qty(ke(M, 10), 'J', { ideas: ['momentum-vs-energy'], level: 'beginner', prompt: `The ${M} kg skier at 10.0 m/s: kinetic energy?`,
    traps: [tr(P10, 'momentum-for-energy', 'That’s mv, the momentum.'), tr(M * 100, 'no-half', 'KE has a ½.')],
    hints: H('KE = ½mv².', 'Square the speed.', `½ × ${M} × 100.`), solution: `½ × ${M} × 10.0² = ${Q(ke(M, 10), 'J')}.` }),
  // Review 2, I2: mo-ke-light comes before mo-compare, so mo-compare's solution (3600 J > 2400 J) confirms an answer already worked out.
  'mo-ke-light': qty(ke(50, 12), 'J', { ideas: ['momentum-vs-energy'], prompt: 'The 50 kg skier at 12 m/s: kinetic energy?',
    traps: [tr(ke(M, 8), 'heavier-more-ke', `That’s the ${M} kg skier’s.`), tr(momentum(50, 12), 'momentum-for-energy')],
    hints: H('½mv².', '12² = 144.', '½ × 50 × 144.'), solution: `${Q(ke(50, 12), 'J')}.` }),
  'mo-compare': choice(`A 50 kg skier at 12 m/s and the ${M} kg skier at 8.0 m/s both have ${N(momentum(50, 12))} kg·m/s. Which has more kinetic energy?`, 'the 50 kg skier',
    [[`the ${M} kg skier`, 'heavier-more-ke', 'Speed counts twice in KE.'], ['they have the same kinetic energy', 'same-p-same-ke', 'Equal momentum doesn’t mean equal energy.'], ['it can’t be told from momentum', 'same-p-same-ke', 'Work out ½mv² for each.']],
    { ideas: ['momentum-vs-energy'], level: 'beginner', hints: H('KE = ½mv².', 'Speed is squared.', `Compare ${N(ke(50, 12))} J and ${N(ke(M, 8))} J.`), solution: `½·50·12² = ${N(ke(50, 12))} J > ½·${M}·8² = ${N(ke(M, 8))} J.` }),
  'kc-mo-1': qty(momentum(60, 9), 'kg·m/s', { ideas: ['momentum'], level: 'beginner', prompt: 'A 60 kg skier at 9.0 m/s. Momentum?',
    traps: [tr(ke(60, 9), 'energy-for-momentum'), tr(9 / 60, 'inverted-rate')], hints: H('p = mv.', '60 × 9.0.', 'kg·m/s.'), solution: `${Q(momentum(60, 9), 'kg·m/s')}.` }),
  'kc-mo-2': qty(300 * 0.5, 'N·s', { ideas: ['impulse'], level: 'beginner', prompt: 'A 300 N push for 0.50 s. Impulse?',
    traps: [tr(300 / 0.5, 'divided')], hints: H('FΔt.', '300 × 0.50.', 'N·s.'), solution: `${Q(150, 'N·s')}.` }),
  'kc-mo-3': qty(150 / M, 'm/s', { ideas: ['impulse'], prompt: `That 150 N·s on the ${M} kg skier. Change in speed?`,
    traps: [tr(150 * M, 'multiplied'), tr(M / 150, 'inverted-rate')], hints: H('Δv = J/m.', `150 ÷ ${M}.`, 'm/s.'), solution: `${Q(150 / M, 'm/s')}.` }),
  'kc-mo-4': choice('Which is a vector?', 'momentum', [['kinetic energy', 'vector-for-scalar', 'That has no direction.'], ['mass', 'vector-for-scalar', 'That has no direction.'], ['speed', 'vector-for-scalar', 'That has no direction.']],
    { ideas: ['momentum'], level: 'beginner', hints: H('Which needs a direction?', 'p = mv.', 'v has a direction.'), solution: 'Momentum has the velocity’s direction.' })
};
export const MO_IDS = ['p-mo-p'];
export function momentumPractice(n) {
  const [m, v] = pick(P_MO, n, 7), p = momentum(m, v);
  return arrange({
    brief: `A new skier: ${N(m)} kg (with their gear) at ${N(v)} m/s.`,
    sheet: { skier: [m, v] },
    'p-mo-p': qty(p, 'kg·m/s', { ideas: ['momentum'], level: 'beginner', prompt: `${An(m)} ${N(m)} kg skier (with gear) at ${N(v)} m/s. Momentum?`,
      traps: [tr(ke(m, v), 'energy-for-momentum'), tr(v / m, 'inverted-rate')], hints: H('p = mv.', `${N(m)} × ${N(v)}.`, 'kg·m/s.'), solution: `${N(m)} × ${N(v)} = ${Q(p, 'kg·m/s')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Impact Time and Force
const B_below = SHOWN.B_below, B_perp = SHOWN.B_perp, C_vy = SHOWN.C_vy, C_peak = SHOWN.C_peak, B_efh = SHOWN.B_efh, C_efh = SHOWN.C_efh;
const between = B_below - SLOPE_DEG, J_B = M * B_perp, J_A = M * A_vy, SNOW_A = J_A / DT + WEIGHT;
const TRI = { peak: 1600, t: 0.25 }, TRAP = { peak: 2000, ramp: 0.05, hold: 0.1 };
const triArea = 0.5 * TRI.peak * TRI.t, trapArea = 0.5 * TRAP.peak * TRAP.ramp * 2 + TRAP.peak * TRAP.hold;
const L2 = {
  'im-efh-deck': qty(efh(A_vy), 'm', { ideas: ['landing-slope'], level: 'beginner', prompt: `Run A lands on the flat deck moving ${N(A_vy)} m/s downward. Equivalent fall height?`,
    traps: [tr(A_vy * A_vy / G, 'no-two', 'Divide by 2g, not g.'), tr(A_vy / (2 * G), 'no-square', 'Square the speed.')],
    hints: H('EFH = v⊥²/(2g).', 'On flat snow v⊥ is the downward speed.', `${N(A_vy)}² ÷ ${N(2 * G)}.`), solution: `${N(A_vy)}² ÷ (2 × ${N(G)}) ≈ ${Q(efh(A_vy), 'm')}.` }),
  'im-perp': qty(B_speed * Math.sin(between * RAD), 'm/s', { ideas: ['landing-slope'], level: 'advanced', prompt: `Run B touches down at ${N(B_speed)} m/s, ${N(B_below)}° below horizontal, on the ${SLOPE_DEG}° landing slope. The velocity component into the snow?`,
    traps: [tr(B_speed * Math.sin(B_below * RAD), 'vertical-not-perpendicular', 'That’s the vertical part. On a slope, “into the snow” is tilted.'), tr(B_speed * Math.cos(between * RAD), 'along-not-perpendicular', 'That’s the part along the slope.'), tr(B_speed, 'whole-velocity')],
    hints: H('The angle between the path and the slope.', `${N(B_below)}° − ${SLOPE_DEG}° = ${N(between)}°.`, `v sin ${N(between)}°.`), solution: `${N(B_speed)} sin ${N(between)}° ≈ ${Q(B_speed * Math.sin(between * RAD), 'm/s')}.` }),
  'im-efh-slope': qty(efh(B_perp), 'm', { ideas: ['landing-slope'], prompt: `Run B’s v⊥ is ${N(B_perp)} m/s. Equivalent fall height?`,
    traps: [tr(B_perp * B_perp / G, 'no-two'), tr(efh(B_speed * Math.sin(B_below * RAD)), 'vertical-not-perpendicular', `Use the part into the slope, ${N(B_perp)} m/s.`)],
    hints: H('v⊥²/(2g).', `${N(B_perp)}².`, `÷ ${N(2 * G)}.`), solution: `${N(B_perp)}² ÷ ${N(2 * G)} ≈ ${Q(efh(B_perp), 'm')}.` }),
  'im-efh-flat': qty(efh(C_vy), 'm', { ideas: ['landing-slope'], prompt: `Run C overshoots onto the flat run-out, moving ${N(C_vy)} m/s downward. Equivalent fall height?`,
    traps: [tr(C_vy * C_vy / G, 'no-two'), tr(DROP, 'drop-only', 'The skier also fell from the top of the flight, above the lip.')],
    hints: H('Flat snow: v⊥ is the downward speed.', `${N(C_vy)}².`, `÷ ${N(2 * G)}.`), solution: `${N(C_vy)}² ÷ ${N(2 * G)} ≈ ${Q(efh(C_vy), 'm')}.` }),
  'im-flat-drop': qty(C_peak + DROP, 'm', { ideas: ['landing-slope'], level: 'advanced', prompt: `Run C peaks ${N(C_peak)} m above the lip and lands on flat snow ${DROP} m below it. Without its speed: what’s its EFH?`,
    traps: [tr(DROP, 'drop-only'), tr(C_peak, 'peak-only')],
    hints: H('On flat snow only the vertical motion is stopped.', 'The vertical motion is a fall from the peak.', 'Peak + drop.'), solution: `From rest (vertically) at the peak, it falls ${N(C_peak)} + ${DROP} = ${N(C_peak + DROP)} m, so EFH = ${Q(C_peak + DROP, 'm')}.` }),
  'im-ratio': num(C_efh / B_efh, { ideas: ['landing-slope'], prompt: `Run C’s EFH is ${N(C_efh)} m; Run B’s is ${N(B_efh)} m. How many times harder (by EFH) is C?`,
    traps: [tr(C_efh - B_efh, 'difference-for-ratio'), tr(B_efh / C_efh, 'inverted-rate')],
    hints: H('A ratio divides.', `${N(C_efh)} ÷ ${N(B_efh)}.`, 'Three figures.'), solution: `${N(C_efh)} ÷ ${N(B_efh)} ≈ ${N(C_efh / B_efh)}.` }),
  'im-why': choice(`Why is Run B’s landing soft though it hits the snow faster than Run A?`, 'Only the part of the velocity into the snow has to be stopped, and the landing slope lines up with the path',
    [['The skier is going slower when they reach the slope', 'slower-on-slope', `It hits the snow at ${N(B_speed)} m/s, faster than Run A’s ${N(RUNS.A.speed)}.`], ['Snow on a slope is softer than snow on the flat', 'softer-snow'], ['Gravity is weaker on a slope', 'gravity-varies']],
    { ideas: ['landing-slope'], level: 'beginner', hints: H('Which part is stopped?', 'Compare the path and the slope.', `${N(between)}° apart.`), solution: 'The slope meets the path at a shallow angle, so v⊥ is small.' }),
  'im-j': qty(J_B, 'N·s', { ideas: ['average-force'], prompt: `Run B: v⊥ = ${N(B_perp)} m/s; ${M} kg. The impulse the snow gives?`,
    traps: [tr(M * B_speed, 'whole-velocity'), tr(MASS.body * B_perp, 'forgot-gear')],
    hints: H('J = Δp.', 'Only v⊥ is stopped.', `${M} × ${N(B_perp)}.`), solution: `${M} × ${N(B_perp)} ≈ ${Q(J_B, 'N·s')}.` }),
  'im-favg': qty(J_B / DT, 'N', { ideas: ['average-force'], prompt: `That ${N(J_B)} N·s over the model’s ${N(DT)} s (simplified). Average net force?`,
    traps: [tr(J_B * DT, 'multiplied', 'Divide by the time.'), tr(J_B, 'impulse-for-force', 'That’s the impulse, in N·s.')],
    hints: H('F = Δp/Δt.', `${N(J_B)} ÷ ${N(DT)}.`, 'In N.'), solution: `${N(J_B)} ÷ ${N(DT)} ≈ ${Q(J_B / DT, 'N')}.` }),
  'im-stiff-x': num(DT / 0.1, { ideas: ['interaction-time'], level: 'beginner', prompt: `Same impulse, but a stiff landing stops in 0.10 s instead of ${N(DT)} s. How many times bigger is the average force?`,
    traps: [tr(0.1 / DT, 'inverted-rate'), tr(DT - 0.1, 'difference-for-ratio')],
    hints: H('F = J/Δt.', 'Same J.', `${N(DT)} ÷ 0.10.`), solution: `${N(DT / 0.1)} times.` }),
  'im-stiff': qty(J_B / 0.1, 'N', { ideas: ['interaction-time'], prompt: 'Run B’s impulse over 0.10 s. Average net force?',
    traps: [tr(J_B / DT, 'same-force', 'A shorter time means a bigger force.'), tr(J_B * 0.1, 'multiplied')],
    hints: H('Same J, shorter time.', `${N(J_B)} ÷ 0.10.`, 'In N.'), solution: `${N(J_B)} ÷ 0.10 ≈ ${Q(J_B / 0.1, 'N')}.` }),
  'im-area': qty(triArea, 'N·s', { ideas: ['force-time-graphs'], level: 'beginner', fig: 'tri', prompt: `A simulated F–t trace: a triangle rising to ${TRI.peak} N and back to 0 over ${N(TRI.t)} s. Impulse?`,
    traps: [tr(TRI.peak * TRI.t, 'rectangle-not-triangle', 'A triangle is half the rectangle.'), tr(TRI.peak / TRI.t, 'divided')],
    hints: H('Impulse = area.', 'A triangle.', `½ × ${TRI.peak} × ${N(TRI.t)}.`), solution: `${Q(triArea, 'N·s')}.` }),
  'im-area-avg': qty(triArea / TRI.t, 'N', { ideas: ['force-time-graphs'], fig: 'tri', prompt: 'Same trace. Average force?',
    traps: [tr(TRI.peak, 'peak-for-average', 'That’s the peak.'), tr(triArea, 'impulse-for-force')],
    hints: H('Average = area ÷ time.', `${N(triArea)} ÷ ${N(TRI.t)}.`, 'N.'), solution: `${Q(triArea / TRI.t, 'N')}, half the peak.` }),
  'im-area-trap': qty(trapArea, 'N·s', { ideas: ['force-time-graphs'], level: 'advanced', fig: 'trap', prompt: `A trace rises to ${TRAP.peak} N in ${N(TRAP.ramp)} s, holds ${N(TRAP.hold)} s, falls to 0 in ${N(TRAP.ramp)} s. Impulse?`,
    traps: [tr(TRAP.peak * (2 * TRAP.ramp + TRAP.hold), 'rectangle-not-triangle'), tr(TRAP.peak * TRAP.hold, 'one-piece', 'Add the ramps too.')],
    hints: H('Split it: two triangles and a rectangle.', `½·${TRAP.peak}·${N(TRAP.ramp)} twice.`, `+ ${TRAP.peak}·${N(TRAP.hold)}.`), solution: `${N(0.5 * TRAP.peak * TRAP.ramp)} + ${N(TRAP.peak * TRAP.hold)} + ${N(0.5 * TRAP.peak * TRAP.ramp)} = ${Q(trapArea, 'N·s')}.` }),
  'im-snow': qty(SNOW_A, 'N', { ideas: ['average-force'], level: 'advanced', prompt: `Run A on the deck: impulse ${N(J_A)} N·s over ${N(DT)} s, ${M} kg. The snow must also hold up the skier’s weight. The snow’s average push?`,
    traps: [tr(J_A / DT, 'forgot-weight', 'The snow also carries the weight, mg.'), tr(J_A / DT - WEIGHT, 'weight-subtracted')],
    hints: H('Net force = J/Δt.', 'Snow − weight = net.', `+ ${M} × ${N(G)}.`), solution: `${N(J_A / DT)} + ${N(WEIGHT)} ≈ ${Q(SNOW_A, 'N')}.` }),
  'im-bw': num(SNOW_A / WEIGHT, { ideas: ['average-force'], level: 'advanced', prompt: `That ${N(SNOW_A)} N is how many times the skier’s weight (${M} × ${N(G)} N)?`,
    traps: [tr(J_A / DT / WEIGHT, 'forgot-weight'), tr(SNOW_A / M, 'mass-not-weight', 'Divide by the weight in N, not the mass.')],
    hints: H('Weight = mg.', `${N(SNOW_A)} ÷ ${N(WEIGHT)}.`, 'Compare F11’s about 2.'), solution: `≈ ${N(SNOW_A / WEIGHT)}, the same order as the measured about 2 × body weight (F11).` }),
  'kc-im-1': qty(efh(3), 'm', { ideas: ['landing-slope'], level: 'beginner', prompt: 'v⊥ = 3.0 m/s on flat snow. EFH?',
    traps: [tr(9 / G, 'no-two'), tr(3 / (2 * G), 'no-square')], hints: H('v²/(2g).', `9 ÷ ${N(2 * G)}.`, 'm.'), solution: `${Q(efh(3), 'm')}.` }),
  'kc-im-2': qty(150 / 0.3, 'N', { ideas: ['average-force'], level: 'beginner', prompt: 'Δp = 150 N·s over 0.30 s. Average force?',
    traps: [tr(150 * 0.3, 'multiplied')], hints: H('Δp/Δt.', '150 ÷ 0.30.', 'N.'), solution: `${Q(500, 'N')}.` }),
  'kc-im-3': qty(0.5 * 1200 * 0.2, 'N·s', { ideas: ['force-time-graphs'], level: 'beginner', prompt: 'A triangle F–t trace, peak 1200 N, over 0.20 s. Impulse?',
    traps: [tr(1200 * 0.2, 'rectangle-not-triangle')], hints: H('Area.', 'Triangle.', '½ × 1200 × 0.20.'), solution: `${Q(120, 'N·s')}.` }),
  'kc-im-4': choice('The same impulse over twice the time: the average force…', 'it halves', [['it doubles', 'inverted-rate'], ['it stays the same', 'same-force'], ['it quarters', 'squared-time']],
    { ideas: ['interaction-time'], level: 'beginner', hints: H('F = J/Δt.', 'Δt doubles.', 'Divide by twice as much.'), solution: 'It halves.' })
};
export const IM_IDS = ['p-im-efh', 'p-im-force'];
export function landingPractice(n) {
  const vp = pick(P_EFH, n, 5), [m, vf, t] = pick(P_FORCE, n, 7), F = m * vf / t;
  return arrange({
    brief: `A new landing: ${N(vp)} m/s into flat snow. And a new impact: ${an(m)} ${N(m)} kg skier stopped from ${N(vf)} m/s (into the snow) in ${N(t)} s.`,
    sheet: { landing: [vp], impact: [m, vf, t] },
    'p-im-efh': qty(efh(vp), 'm', { ideas: ['landing-slope'], prompt: `A landing’s velocity into the snow is ${N(vp)} m/s. Equivalent fall height?`,
      traps: [tr(vp * vp / G, 'no-two'), tr(vp / (2 * G), 'no-square')], hints: H('EFH = v⊥²/(2g).', `${N(vp)}².`, `÷ ${N(2 * G)}.`), solution: `${N(vp)}² ÷ ${N(2 * G)} ≈ ${Q(efh(vp), 'm')}.` }),
    'p-im-force': qty(F, 'N', { ideas: ['average-force', 'interaction-time'], prompt: `${An(m)} ${N(m)} kg skier’s velocity into the snow, ${N(vf)} m/s, is stopped in ${N(t)} s. Average net force?`,
      traps: [tr(m * vf * t, 'multiplied'), tr(m * vf, 'impulse-for-force')], hints: H('Δp = m × v⊥.', `${N(m)} × ${N(vf)} = ${N(m * vf)} N·s.`, `÷ ${N(t)}.`), solution: `${N(m * vf)} ÷ ${N(t)} = ${Q(F, 'N')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Conservation of Momentum
const vS = BUMP.v;
const L3 = {
  'co-total': qty(STICK.p, 'kg·m/s', { ideas: ['conservation'], level: 'beginner', prompt: `The skier (${M} kg) glides at ${N(vS)} m/s towards the stopped ${SLED} kg sled. Total momentum, positive forward?`,
    traps: [tr(momentum(M + SLED, vS), 'shared-velocity-before', 'The sled isn’t moving yet.')],
    hints: H('Add each momentum.', 'The sled’s is 0.', `${M} × ${N(vS)}.`), solution: `${Q(STICK.p, 'kg·m/s')}.` }),
  'co-stick': qty(STICK.v, 'm/s', { ideas: ['conservation'], level: 'beginner', prompt: 'They bump and move off together. Their speed?',
    traps: [tr(vS, 'no-share', 'The sled shares the momentum now.'), tr(vS / 2, 'averaged-velocities', 'Weight by mass: divide the momentum by the total mass.'), tr(STICK.p / SLED, 'one-mass')],
    hints: H('Momentum after = before.', `Total mass ${M + SLED} kg.`, `${N(STICK.p)} ÷ ${M + SLED}.`), solution: `${Q(STICK.v, 'm/s')}.` }),
  'co-ke-before': qty(STICK.before, 'J', { ideas: ['collision-types'], level: 'beginner', prompt: 'Kinetic energy before the bump?',
    traps: [tr(STICK.p, 'momentum-for-energy'), tr(M * vS * vS, 'no-half')],
    hints: H('½mv² for each.', 'The sled has none.', `½ × ${M} × ${N(vS)}².`), solution: `${Q(STICK.before, 'J')}.` }),
  'co-ke-lost': qty(STICK.lost, 'J', { ideas: ['collision-types'], prompt: `After, ${M + SLED} kg at ${N(STICK.v)} m/s. Kinetic energy lost?`,
    traps: [tr(STICK.after, 'after-not-lost', 'That’s after. Subtract it from before.'), tr(STICK.before, 'before-not-lost')],
    hints: H('KE after.', `½ × ${M + SLED} × ${N(STICK.v)}² = ${N(STICK.after)}.`, 'Before − after.'), solution: `${N(STICK.before)} − ${N(STICK.after)} = ${Q(STICK.lost, 'J')}.` }),
  'co-type': choice('What kind of bump was it?', 'perfectly inelastic: they move together and kinetic energy is lost',
    [['elastic: kinetic energy is the same before and after', 'ke-conserved'], ['elastic: momentum is the same before and after', 'momentum-means-elastic', 'Momentum is conserved in every bump.'], ['not a collision, because the sled wasn’t moving', 'moving-only']],
    { ideas: ['collision-types'], level: 'beginner', hints: H('Did they stick?', 'Was KE lost?', `${N(STICK.lost)} J.`), solution: `They moved together and lost ${N(STICK.lost)} J.` }),
  'co-bumper': qty(SPRING.v2, 'm/s', { ideas: ['conservation'], prompt: `With the springy bumper fitted, the skier carries on at ${N(SPRING.v1)} m/s after the same bump. The sled’s velocity, positive forward?`,
    traps: [tr(SPRING.v1, 'same-velocity'), tr(vS, 'no-share'), tr(STICK.p / SLED, 'one-mass')],
    hints: H(`Momentum before: ${N(STICK.p)}.`, `Skier after: ${M} × ${N(SPRING.v1)} = ${N(M * SPRING.v1)}.`, 'The sled has the rest.'), solution: `(${N(STICK.p)} − ${N(M * SPRING.v1)}) ÷ ${SLED} = ${Q(SPRING.v2, 'm/s')}.` }),
  'co-bumper-ke': qty(SPRING.after, 'J', { ideas: ['collision-types'], prompt: 'Total kinetic energy after the springy bump?',
    traps: [tr(ke(SLED, SPRING.v2), 'one-part', 'Add both parts’ KE.'), tr(ke(M, SPRING.v1), 'one-part', 'Add both parts’ KE.')],
    hints: H('Both move.', `½·${M}·${N(SPRING.v1)}² + ½·${SLED}·${N(SPRING.v2)}².`, 'Add.'), solution: `${N(ke(M, SPRING.v1))} + ${N(ke(SLED, SPRING.v2))} = ${Q(SPRING.after, 'J')}.` }),
  'co-bumper-type': choice('So the springy bump was…', 'elastic: the kinetic energy after equals the kinetic energy before',
    [['perfectly inelastic: they move together', 'ke-conserved', 'They didn’t move together.'], ['inelastic: momentum was lost', 'momentum-lost', 'Momentum is never lost in a bump.'], ['elastic: the skier slowed down', 'slowed-means-elastic']],
    { ideas: ['collision-types'], hints: H('Compare KE.', `${N(STICK.before)} J and ${N(SPRING.after)} J.`, 'Same total.'), solution: 'Elastic (an idealized bumper).' }),
  'co-recoil': qty(RECOIL, 'm/s', { ideas: ['conservation'], level: 'advanced', prompt: `The skier (${M} kg) stands still and shoves the ${SLED} kg sled forward at ${N(BUMP.push)} m/s. The skier’s velocity, positive forward?`,
    traps: [tr(-BUMP.push, 'same-speed', 'Equal momenta, not speeds.'), tr(-(M * BUMP.push) / SLED, 'mass-ratio-flipped')],
    hints: H('Total before: 0.', `Sled ${N(SLED * BUMP.push)} kg·m/s forward.`, `Skier −${N(SLED * BUMP.push)} ÷ ${M}.`), solution: `${Q(RECOIL, 'm/s')} (backward).` }),
  'co-2d-x': qty(TWO_D.vx, 'm/s', { ideas: ['two-d'], prompt: `On the run-out the skier glides ${N(vS)} m/s east; the sled slides ${N(BUMP.north)} m/s north (a crew member shoved it). They meet and move together. East component of their velocity?`,
    traps: [tr(vS, 'no-share')], hints: H('Conserve east momentum alone.', `Only the skier has some: ${N(STICK.p)}.`, `÷ ${M + SLED} kg.`), solution: `${Q(TWO_D.vx, 'm/s')}.` }),
  'co-2d-y': qty(TWO_D.vy, 'm/s', { ideas: ['two-d'], prompt: 'North component?',
    traps: [tr(BUMP.north, 'no-share')], hints: H(`Only the sled: ${SLED} × ${N(BUMP.north)}.`, `${N(SLED * BUMP.north)} kg·m/s.`, `÷ ${M + SLED}.`), solution: `${Q(TWO_D.vy, 'm/s')}.` }),
  'co-2d-mag': qty(TWO_D.speed, 'm/s', { ideas: ['two-d'], prompt: 'Their speed after?',
    traps: [tr(TWO_D.vx + TWO_D.vy, 'added-components'), tr(Math.hypot(vS, BUMP.north), 'velocities-before')],
    hints: H('Pythagoras.', `√(${N(TWO_D.vx)}² + ${N(TWO_D.vy)}²).`, 'm/s.'), solution: `${Q(TWO_D.speed, 'm/s')}.` }),
  'co-2d-angle': qty(TWO_D.deg, '°', { ideas: ['two-d'], level: 'advanced', prompt: 'Direction, in degrees north of east?',
    traps: [tr(90 - TWO_D.deg, 'angle-from-other-axis'), tr(Math.atan2(BUMP.north, vS) / RAD, 'velocities-before')],
    hints: H('tan θ = north ÷ east.', `${N(TWO_D.vy)} ÷ ${N(TWO_D.vx)}.`, 'tan⁻¹.'), solution: `${Q(TWO_D.deg, '°')}.` }),
  'kc-co-1': qty(together(60, 3, 20), 'm/s', { ideas: ['conservation'], level: 'beginner', prompt: 'A 60 kg skier at 3.0 m/s bumps a 20 kg sled at rest; they move together. Speed?',
    traps: [tr(3, 'no-share'), tr(1.5, 'averaged-velocities')], hints: H('180 kg·m/s.', '÷ 80.', 'm/s.'), solution: `${Q(together(60, 3, 20), 'm/s')}.` }),
  'kc-co-2': qty(ke(60, 3) - ke(80, together(60, 3, 20)), 'J', { ideas: ['collision-types'], prompt: 'Kinetic energy lost there?',
    traps: [tr(ke(80, together(60, 3, 20)), 'after-not-lost')], hints: H(`Before ${N(ke(60, 3))} J.`, `After ½·80·${N(together(60, 3, 20))}².`, 'Subtract.'), solution: `${N(ke(60, 3))} − ${N(ke(80, together(60, 3, 20)))} = ${Q(ke(60, 3) - ke(80, together(60, 3, 20)), 'J')}.` }),
  'kc-co-3': choice('What’s conserved in an elastic bump, and in an inelastic one?', 'momentum in both, kinetic energy only in the elastic one',
    [['kinetic energy in both, momentum only in the elastic one', 'ke-conserved'], ['both in both', 'ke-conserved'], ['momentum only in the elastic one', 'momentum-lost']],
    { ideas: ['collision-types'], level: 'beginner', hints: H('Momentum is conserved in every bump.', 'Kinetic energy only sometimes.', 'Which kind keeps KE?'), solution: 'Momentum is conserved in both; KE only in the elastic one.' })
};
export const CO_IDS = ['p-co-stick'];
export function bumpPractice(n) {
  const [m1, v1, m2] = pick(P_STICK, n, 11), v = together(m1, v1, m2);
  return arrange({
    brief: `A new bump: ${an(m1)} ${N(m1)} kg skier at ${N(v1)} m/s and ${an(m2)} ${N(m2)} kg sled at rest; they move together.`,
    sheet: { bump: [m1, v1, m2] },
    'p-co-stick': qty(v, 'm/s', { ideas: ['conservation'], prompt: `${An(m1)} ${N(m1)} kg skier at ${N(v1)} m/s bumps ${an(m2)} ${N(m2)} kg sled at rest, and they move off together. Their speed?`,
      traps: [tr(v1, 'no-share'), tr(v1 / 2, 'averaged-velocities'), tr(m1 * v1 / m2, 'one-mass')], hints: H(`Momentum before: ${N(m1)} × ${N(v1)}.`, `Total mass ${N(m1 + m2)} kg.`, 'Divide.'), solution: `${N(m1 * v1)} ÷ ${N(m1 + m2)} = ${Q(v, 'm/s')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: Center of Mass
const B_vy = SHOWN.B_vy, peakB = peakHeight(B_vy), tPeakB = timeToPeak(B_vy);
const L4 = {
  'cm-height': qty(COM_STAND, 'm', { ideas: ['find-com'], level: 'beginner', prompt: `Body ${MASS.body} kg with its center of mass ${N(COM.body)} m above the snow; skis and boots ${MASS.gear} kg at ${N(COM.gear)} m. The skier’s center of mass?`,
    traps: [tr((COM.body + COM.gear) / 2, 'simple-average', 'Weight each by its mass.'), tr(MASS.body * COM.body + MASS.gear * COM.gear, 'no-divide', 'Divide by the total mass.')],
    hints: H('Weighted average.', `${MASS.body} × ${N(COM.body)} + ${MASS.gear} × ${N(COM.gear)}.`, `÷ ${M}.`), solution: `${N(MASS.body * COM.body + MASS.gear * COM.gear)} ÷ ${M} = ${Q(COM_STAND, 'm')}.` }),
  'cm-tuck': qty(COM_TUCK, 'm', { ideas: ['find-com'], prompt: `In a tuck the body’s center of mass is at ${N(COM.tuck)} m. The skier’s now?`,
    traps: [tr((COM.tuck + COM.gear) / 2, 'simple-average'), tr(COM_STAND, 'old-position')],
    hints: H('Same method.', `${MASS.body} × ${N(COM.tuck)} + ${N(MASS.gear * COM.gear)}.`, `÷ ${M}.`), solution: `${N(MASS.body * COM.tuck + MASS.gear * COM.gear)} ÷ ${M} = ${Q(COM_TUCK, 'm')}.` }),
  'cm-line': qty(COM_LINE, 'm', { ideas: ['find-com'], prompt: `The skier (${M} kg) at x = 0 and the sled (${SLED} kg) at x = ${N(COM.sledX)} m. Center of mass?`,
    traps: [tr(COM.sledX / 2, 'simple-average'), tr(COM.sledX - COM_LINE, 'wrong-end', 'That’s from the sled; the heavier skier pulls it close.')],
    hints: H('(m₁x₁ + m₂x₂)/(m₁ + m₂).', `Put the skier at 0: (${M} × 0 + ${SLED} × ${N(COM.sledX)}) ÷ (${M} + ${SLED}).`, 'Measure it from the skier.'), solution: `${Q(COM_LINE, 'm')} from the skier.` }),
  'cm-vel': qty(STICK.p / (M + SLED), 'm/s', { ideas: ['com-motion'], prompt: `Before the run-out bump: skier ${M} kg at ${N(vS)} m/s, sled ${SLED} kg at rest. Velocity of their center of mass?`,
    traps: [tr(vS / 2, 'averaged-velocities'), tr(vS, 'one-part')],
    hints: H('v_cm = total p ÷ total m.', `${N(STICK.p)} ÷ ${M + SLED}.`, 'm/s.'), solution: `${Q(STICK.p / (M + SLED), 'm/s')}.` }),
  'cm-after': choice(`After the springy bump (skier ${N(SPRING.v1)} m/s, sled ${N(SPRING.v2)} m/s), the center of mass moves at…`, `${N(STICK.v)} m/s, the same as before`,
    [['0 m/s', 'internal-moves-com'], [`${N(SPRING.v1)} m/s`, 'one-part'], [`${N(vS)} m/s`, 'one-part']],
    { ideas: ['com-motion'], level: 'beginner', hints: H('The bump’s pushes are inside the system.', 'Total momentum is the same.', `(${N(M * SPRING.v1)} + ${N(SLED * SPRING.v2)}) ÷ ${M + SLED}.`), solution: `Inside pushes cancel, so v_cm stays ${N(STICK.v)} m/s.` }),
  'cm-force': choice('Which of these can change the path of the skier’s center of mass?', 'the snow pushing on the skis',
    [['the skier swinging their arms', 'internal-moves-com', 'That’s the skier pushing on themselves.'], ['the skier bending their knees', 'internal-moves-com', 'That’s the skier pushing on themselves.'], ['the skier pulling their skis up in a grab', 'internal-moves-com', 'That’s the skier pushing on themselves.']],
    { ideas: ['com-motion'], level: 'beginner', hints: H('Outside or inside?', 'Only outside forces count.', 'Which comes from outside the skier?'), solution: 'Only the snow (and gravity) act from outside.' }),
  'cm-peak-t': qty(tPeakB, 's', { ideas: ['com-in-air'], level: 'beginner', prompt: `Run B leaves at 10.0 m/s, ${TAKEOFF_DEG}° above horizontal (v_y = ${N(B_vy)} m/s). Time to its center of mass’s peak?`,
    traps: [tr(2 * tPeakB, 'full-flight'), tr(10 / G, 'speed-not-component')],
    hints: H('At the peak v_y = 0.', 't = v_y/g.', `${N(B_vy)} ÷ ${N(G)}.`), solution: `${Q(tPeakB, 's')}.` }),
  'cm-peak': qty(peakB, 'm', { ideas: ['com-in-air'], prompt: 'How high above the lip does Run B’s center of mass rise?',
    traps: [tr(B_vy * B_vy / G, 'no-two'), tr(100 / (2 * G), 'speed-not-component')],
    hints: H('v_y²/(2g).', `v_y = 10.0 sin ${TAKEOFF_DEG}°.`, 'Square it.'), solution: `${N(B_vy)}² ÷ ${N(2 * G)} ≈ ${Q(peakB, 'm')}.` }),
  'cm-spin': choice('Run B again, with a 360. Where does the center of mass land?', 'The same spot: the spin doesn’t change the center of mass’s path',
    [['Shorter: spinning uses up speed', 'spin-changes-path'], ['Further: spinning adds speed', 'spin-changes-path'], ['It depends on the direction of the spin', 'spin-changes-path']],
    { ideas: ['com-in-air'], level: 'beginner', hints: H('What acts in the air?', 'Only gravity, from outside.', 'The spin is inside the skier.'), solution: 'The center of mass follows the same parabola.' }),
  'cm-grab': choice('In the air, the skier pulls their skis up into a grab. What happens?', 'The body moves down a little, so the center of mass stays on its parabola',
    [['The whole skier rises, like a jump in the air', 'internal-moves-com'], ['Nothing moves except the skis', 'parts-independent'], ['The center of mass rises by the height of the grab', 'internal-moves-com']],
    { ideas: ['com-in-air'], hints: H('Inside push.', 'The skis go up, so…', 'The center of mass can’t move.'), solution: 'The parts move about a center of mass that stays on its parabola.' }),
  'kc-cm-1': qty(com(60, 0.9, 6, 0.1), 'm', { ideas: ['find-com'], level: 'beginner', prompt: '60 kg at 0.90 m and 6 kg at 0.10 m. Center of mass?',
    traps: [tr(0.5, 'simple-average')], hints: H('Weighted.', `${N(60 * 0.9 + 6 * 0.1)} ÷ 66.`, 'm.'), solution: `${Q(com(60, 0.9, 6, 0.1), 'm')}.` }),
  'kc-cm-2': qty(together(80, 2, 20), 'm/s', { ideas: ['com-motion'], level: 'beginner', prompt: '80 kg at 2.0 m/s and 20 kg at rest. Velocity of their center of mass?',
    traps: [tr(1, 'averaged-velocities'), tr(2, 'one-part')], hints: H('Total p ÷ total m.', '160 ÷ 100.', 'm/s.'), solution: `${Q(together(80, 2, 20), 'm/s')}.` }),
  'kc-cm-3': choice('In a spinning jump, the center of mass follows…', 'one parabola, the same as a straight air at that takeoff',
    [['a lower parabola', 'spin-changes-path'], ['a wobbly path that follows the spin', 'spin-changes-path'], ['a straight line', 'spin-changes-path']],
    { ideas: ['com-in-air'], level: 'beginner', hints: H('Only gravity.', 'The same takeoff.', 'The same parabola.'), solution: 'One parabola, set at takeoff.' })
};
export const CM_IDS = ['p-cm-two'];
export function spinPractice(n) {
  const [m1, h1, m2] = pick(P_COM, n, 9), c = com(m1, h1, m2, COM.gear);
  return arrange({
    brief: `A new balance: ${an(m1)} ${N(m1)} kg body with its center of mass at ${N(h1)} m, and ${N(m2)} kg of gear at ${N(COM.gear)} m.`,
    sheet: { balance: [m1, h1, m2] },
    'p-cm-two': qty(c, 'm', { ideas: ['find-com'], prompt: `A body of ${N(m1)} kg with its center of mass ${N(h1)} m above the snow, and ${N(m2)} kg of skis and boots at ${N(COM.gear)} m. The skier’s center of mass?`,
      traps: [tr((h1 + COM.gear) / 2, 'simple-average'), tr(m1 * h1 + m2 * COM.gear, 'no-divide')], hints: H('Weighted average.', `${N(m1)} × ${N(h1)} + ${N(m2)} × ${N(COM.gear)}.`, `÷ ${N(m1 + m2)}.`), solution: `${N(m1 * h1 + m2 * COM.gear)} ÷ ${N(m1 + m2)} = ${Q(c, 'm')}.` })
  }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Unit 5 Report
export const WRITTEN = {
  'mo-write': { skills: ['momentum-vs-energy'], label: 'Same momentum, different energy (Lesson 1)', prompt: `${CREW.first} asks: “Two skiers have the same momentum. Why does stopping each one take the same impulse, but the lighter, faster one needs more room (a longer run-out or a deeper pad) to stop with the same push?” Explain with p and KE. Then reflect: where in skiing have you noticed mass and speed mattering differently? (Saved for your tutor and printed on the Unit 5 Report.)`,
    // Spec addendum 1 (review B1): same p means the same impulse, but KE = p² ÷ 2m, so the lighter skier needs more distance for the same push.
    hints: ['What does stopping each one take: what has to change, and by how much?', 'Impulse is push × time; work is push × distance. Which one does each quantity decide?', 'Compare ½mv² for each skier: which number gets squared?'],
    sample: `The same momentum needs the same impulse to stop, so the same push for the same time. But KE = ½mv², and speed is squared, so the lighter, faster skier carries more energy: ${N(ke(50, 12))} J against ${N(ke(M, 8))} J at ${N(momentum(50, 12))} kg·m/s each. A push takes energy away over a distance, so with the same push the lighter skier needs ${N(ke(50, 12) / ke(M, 8))} times as far to stop. That’s why a run-out or a crash pad has to be sized for energy, not just momentum.` },
  'im-write': { skills: ['landing-slope'], label: 'One metre per second, ten times harder (Lesson 2)', prompt: `${CREW.first} asks: “Run C was only 1 m/s faster off the lip than Run B. Why was it over ten times harder?” Explain with v⊥ and EFH. Then reflect: why would park designers care more about where you land than how far you fly? (Saved for your tutor and printed on the Unit 5 Report.)`,
    sample: `Run B landed on the slope, which runs only about ${N(between)}° steeper than its path, so only ${N(B_perp)} m/s pointed into the snow and the rest rode on along the slope: EFH ${N(B_efh)} m. Run C missed the slope and met flat snow, which has to stop all ${N(C_vy)} m/s of its downward motion: EFH ${N(C_efh)} m, the whole fall from its peak. EFH goes with v⊥², so that’s about ${N(C_efh / B_efh)} times as hard. Designers shape where you land because that’s what decides how much has to be stopped.` },
  'co-write': { skills: ['collision-types'], label: 'Where did the energy go? (Lesson 3)', prompt: `${CREW.first} asks: “In the sticky bump, ${N(STICK.lost)} J went missing but the momentum didn’t. Where did the energy go, and why can’t momentum go missing the same way?” Then reflect: where have you seen a bump that bounced and one that stuck? (Saved for your tutor and printed on the Unit 5 Report.)`,
    sample: `The ${N(STICK.lost)} J went into squashing the sled’s side and the skier’s legs, a bit of sound and a little heat. Momentum can’t disappear like that because the skier and the sled push on each other with equal and opposite forces for the same time, so the impulses cancel: what one loses, the other gains. A snowball that sticks to a jacket is a sticky bump; a ball bouncing off a wall is close to elastic.` },
  'cm-write': { skills: ['com-in-air'], label: 'What does a spin change? (Lesson 4)', prompt: `${CREW.first} asks: “Then what does a spin change, if not the landing spot?” Explain with the center of mass. Then reflect: why do the research teams in F11 and F15 find a 180 and a switch 180 land with about the same force? (Saved for your tutor and printed on the Unit 5 Report.)`,
    sample: 'A spin turns the body’s parts around the center of mass, which changes how the skier faces and lands, but in the air only gravity acts from outside, so the center of mass follows the same parabola as a straight air. Where the skier comes down, and how fast into the snow, is set at takeoff. A 180 and a switch 180 off the same jump share that path, so it makes sense that their landing forces were about the same.' }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'momentum', n: 1, title: 'Momentum and Impulse', short: 'Momentum and Impulse', minutes: '35', focus: 'Momentum and Impulse', badge: 'Momentum and Impulse', blurb: 'The skier’s momentum off the kicker and its components, impulse as a change in momentum, and why momentum isn’t energy.', graded: Object.keys(L1) },
  { id: 'landing', n: 2, title: 'Impact Time and Force', short: 'Impact Time and Force', minutes: '35', focus: 'Impact Time and Force', badge: 'Impact Time and Force', blurb: 'The part of the velocity into the snow, equivalent fall height, the average force, force–time graphs, and why the landing slope is soft.', graded: Object.keys(L2) },
  { id: 'bump', n: 3, title: 'Conservation of Momentum', short: 'Conservation of Momentum', minutes: '35', focus: 'Conservation of Momentum', badge: 'Conservation of Momentum', blurb: 'A slow bump with the gear sled: conservation of momentum, sticky and springy bumps, the energy lost, a push-off and a bump in two dimensions.', graded: Object.keys(L3) },
  { id: 'spin', n: 4, title: 'Center of Mass', short: 'Center of Mass', minutes: '35', focus: 'Center of Mass', badge: 'Center of Mass', blurb: 'Find the skier’s center of mass, see how it moves, and check whether a 360 or a grab can change its path through the air.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  momentum: { ids: MO_IDS, questions: momentumPractice, count: P_MO.length, button: 'New skier', note: 'A new skier and a new speed.' },
  landing: { ids: IM_IDS, questions: landingPractice, count: Math.max(P_EFH.length, P_FORCE.length), button: 'New landing and impact', note: 'A new velocity into the snow, and a new stop.' },
  bump: { ids: CO_IDS, questions: bumpPractice, count: P_STICK.length, button: 'New bump', note: 'A new skier, speed and sled.' },
  spin: { ids: CM_IDS, questions: spinPractice, count: P_COM.length, button: 'New balance', note: 'A new body and a new load of gear.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-mo-p', 'f-mo-j', 'f-mo-ke', 'f-im-efh', 'f-im-force', 'f-im-area', 'f-co-stick', 'f-co-lost', 'f-co-2d', 'f-cm-two', 'f-cm-vel', 'f-cm-peak'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-mo-p': ['momentum'], 'f-mo-j': ['impulse'], 'f-mo-ke': ['momentum-vs-energy'],
  'f-im-efh': ['landing-slope'], 'f-im-force': ['average-force'], 'f-im-area': ['force-time-graphs'],
  'f-co-stick': ['conservation'], 'f-co-lost': ['collision-types'], 'f-co-2d': ['two-d'],
  'f-cm-two': ['find-com'], 'f-cm-vel': ['com-motion'], 'f-cm-peak': ['com-in-air']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]].
export function finalKeys(X) {
  const [pm, pv] = X['f-mo-p'], [jF, jt] = X['f-mo-j'], [km, kv] = X['f-mo-ke'], [vp] = X['f-im-efh'], [fJ, ft] = X['f-im-force'], [aF, at] = X['f-im-area'];
  const [s1, sv, s2] = X['f-co-stick'], [l1, lv, l2] = X['f-co-lost'], [d1, dv1, d2, dv2] = X['f-co-2d'], [c1, ch, c2] = X['f-cm-two'], [g1, gv, g2] = X['f-cm-vel'], [kv0] = X['f-cm-peak'];
  const lvAfter = together(l1, lv, l2), vy = launch(kv0, TAKEOFF_DEG).vy;
  return {
    'f-mo-p': [momentum(pm, pv), 'kg·m/s', [[ke(pm, pv), 'energy-for-momentum'], [pv / pm, 'inverted-rate']]],
    'f-mo-j': [jF * jt, 'N·s', [[jF / jt, 'divided']]],
    'f-mo-ke': [ke(km, kv), 'J', [[momentum(km, kv), 'momentum-for-energy'], [km * kv * kv, 'no-half']]],
    'f-im-efh': [efh(vp), 'm', [[vp * vp / G, 'no-two'], [vp / (2 * G), 'no-square']]],
    'f-im-force': [fJ / ft, 'N', [[fJ * ft, 'multiplied']]],
    'f-im-area': [0.5 * aF * at, 'N·s', [[aF * at, 'rectangle-not-triangle']]],
    'f-co-stick': [together(s1, sv, s2), 'm/s', [[sv, 'no-share'], [sv / 2, 'averaged-velocities']]],
    'f-co-lost': [ke(l1, lv) - ke(l1 + l2, lvAfter), 'J', [[ke(l1 + l2, lvAfter), 'after-not-lost'], [ke(l1, lv), 'before-not-lost']]],
    'f-co-2d': [Math.hypot(d1 * dv1, d2 * dv2) / (d1 + d2), 'm/s', [[(d1 * dv1 + d2 * dv2) / (d1 + d2), 'added-components']]],
    'f-cm-two': [com(c1, ch, c2, COM.gear), 'm', [[(ch + COM.gear) / 2, 'simple-average']]],
    'f-cm-vel': [together(g1, gv, g2), 'm/s', [[gv / 2, 'averaged-velocities'], [gv, 'one-part']]],
    'f-cm-peak': [peakHeight(vy), 'm', [[kv0 * kv0 / (2 * G), 'speed-not-component'], [vy * vy / G, 'no-two']]]
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), ideas = id => FINAL_SKILLS[id];
  const F = (id, level, prompt, hints, solution) => { const [v, unit, traps] = K[id]; return qty(v, unit, { ideas: ideas(id), level, prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)) }); };
  const [pm, pv] = X['f-mo-p'], [jF, jt] = X['f-mo-j'], [km, kv] = X['f-mo-ke'], [vp] = X['f-im-efh'], [fJ, ft] = X['f-im-force'], [aF, at] = X['f-im-area'];
  const [s1, sv, s2] = X['f-co-stick'], [l1, lv, l2] = X['f-co-lost'], [d1, dv1, d2, dv2] = X['f-co-2d'], [c1, ch, c2] = X['f-cm-two'], [g1, gv, g2] = X['f-cm-vel'], [kv0] = X['f-cm-peak'];
  const U = id => Q(K[id][0], K[id][1]), vy = launch(kv0, TAKEOFF_DEG).vy, lvAfter = together(l1, lv, l2);
  return arrange({
    brief: `Round ${X.id}: new skiers and new landings at ${CREW.park}, with new numbers. Type each answer with its unit, to three significant figures where it isn’t exact. Positive is forward (or up) unless a question says otherwise.`,
    round: X,
    'f-mo-p': F('f-mo-p', 'beginner', `${An(pm)} ${N(pm)} kg skier at ${N(pv)} m/s. Momentum?`, H('p = mv.', `${N(pm)} × ${N(pv)}.`, 'kg·m/s.'), `${N(pm)} × ${N(pv)} = ${U('f-mo-p')}.`),
    'f-mo-j': F('f-mo-j', 'beginner', `${An(jF)} ${N(jF)} N push for ${N(jt)} s. Impulse?`, H('J = FΔt.', `${N(jF)} × ${N(jt)}.`, 'N·s.'), `${N(jF)} × ${N(jt)} = ${U('f-mo-j')}.`),
    'f-mo-ke': F('f-mo-ke', 'intermediate', `${An(km)} ${N(km)} kg skier at ${N(kv)} m/s. Kinetic energy?`, H('KE = ½mv².', `${N(kv)}² = ${N(kv * kv)}.`, `½ × ${N(km)} × ${N(kv * kv)}.`), `½ × ${N(km)} × ${N(kv)}² = ${U('f-mo-ke')}.`),
    'f-im-efh': F('f-im-efh', 'intermediate', `A landing’s velocity into the snow is ${N(vp)} m/s. EFH?`, H('EFH = v⊥²/(2g).', `${N(vp)}².`, `÷ ${N(2 * G)}.`), `${N(vp)}² ÷ ${N(2 * G)} ≈ ${U('f-im-efh')}.`),
    'f-im-force': F('f-im-force', 'intermediate', `Δp = ${N(fJ)} N·s over ${N(ft)} s. Average net force?`, H('F = Δp/Δt.', `${N(fJ)} ÷ ${N(ft)}.`, 'N.'), `${N(fJ)} ÷ ${N(ft)} = ${U('f-im-force')}.`),
    'f-im-area': F('f-im-area', 'intermediate', `A triangular F–t trace, peak ${N(aF)} N, lasting ${N(at)} s. Impulse?`, H('Impulse = area.', 'A triangle.', `½ × ${N(aF)} × ${N(at)}.`), `½ × ${N(aF)} × ${N(at)} = ${U('f-im-area')}.`),
    'f-co-stick': F('f-co-stick', 'beginner', `${An(s1)} ${N(s1)} kg skier at ${N(sv)} m/s bumps ${an(s2)} ${N(s2)} kg sled at rest; they move together. Speed?`, H(`Momentum before: ${N(s1 * sv)}.`, `Total mass ${N(s1 + s2)} kg.`, 'Divide.'), `${N(s1 * sv)} ÷ ${N(s1 + s2)} = ${U('f-co-stick')}.`),
    'f-co-lost': F('f-co-lost', 'intermediate', `Same kind of sticky bump: ${N(l1)} kg at ${N(lv)} m/s and ${N(l2)} kg at rest. Kinetic energy lost?`, H(`Before: ½ × ${N(l1)} × ${N(lv)}² = ${N(ke(l1, lv))} J.`, `After: ${N(l1 + l2)} kg at ${N(lvAfter)} m/s.`, 'Before − after.'), `${N(ke(l1, lv))} − ${N(ke(l1 + l2, lvAfter))} = ${U('f-co-lost')}.`),
    'f-co-2d': F('f-co-2d', 'advanced', `${N(d1)} kg at ${N(dv1)} m/s east meets ${N(d2)} kg at ${N(dv2)} m/s north; they move together. Speed after?`, H(`East: ${N(d1 * dv1)} ÷ ${N(d1 + d2)}.`, `North: ${N(d2 * dv2)} ÷ ${N(d1 + d2)}.`, 'Pythagoras.'), `√(${N(d1 * dv1 / (d1 + d2))}² + ${N(d2 * dv2 / (d1 + d2))}²) ≈ ${U('f-co-2d')}.`),
    'f-cm-two': F('f-cm-two', 'beginner', `Body ${N(c1)} kg with its center of mass at ${N(ch)} m; gear ${N(c2)} kg at ${N(COM.gear)} m. Center of mass height?`, H('Weighted average.', `${N(c1)} × ${N(ch)} + ${N(c2)} × ${N(COM.gear)}.`, `÷ ${N(c1 + c2)}.`), `${N(c1 * ch + c2 * COM.gear)} ÷ ${N(c1 + c2)} ≈ ${U('f-cm-two')}.`),
    'f-cm-vel': F('f-cm-vel', 'intermediate', `${N(g1)} kg at ${N(gv)} m/s and ${N(g2)} kg at rest. Velocity of their center of mass?`, H('Total p ÷ total m.', `${N(g1 * gv)} ÷ ${N(g1 + g2)}.`, 'm/s.'), `${N(g1 * gv)} ÷ ${N(g1 + g2)} = ${U('f-cm-vel')}.`),
    'f-cm-peak': F('f-cm-peak', 'intermediate', `A skier leaves a ${TAKEOFF_DEG}° kicker at ${N(kv0)} m/s and spins a 360. How high above the lip does their center of mass rise?`, H(`v_y = ${N(kv0)} sin ${TAKEOFF_DEG}° ≈ ${N(vy)} m/s.`, 'Peak = v_y²/(2g).', 'The spin doesn’t change it.'), `${N(vy)}² ÷ ${N(2 * G)} ≈ ${U('f-cm-peak')}.`)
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

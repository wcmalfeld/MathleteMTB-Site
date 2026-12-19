// Two Bodies: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers are quantities (the kit's quantity
// ask type, lesson-kit/quantity.js): typed with a unit ("345 kg·m/s",
// "277 N·s", "3190 N", "0.924 m", "17.5°"), accepted within ±1% (at least
// ±0.01) in any unit of the right kind (N·s and kg·m/s are the same kind;
// 3.19 kN is 3190 N); a bare number is explained and not counted, a unit of
// the wrong kind is marked wrong. Three ratios are plain numbers. Where a
// prompt names a positive direction, the sign is part of the answer. Where a
// prompt shows a rounded model value (2.35 m/s, 3.07 m/s, 90.3 kg), the key is
// computed from the value shown (A7). Practice sheets and the final's rounds
// are built from the same model functions with new numbers. Levels:
// Foundation, Application, Challenge (stored as beginner, intermediate,
// advanced). The tests (scripts/test-two-bodies.mjs) recompute every value.
// Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import { G, LAB_STORY, MASS, M, VX, AIR, BOX, H, SHIFT, TUCK, STUDY, STOP, STIFF, TRI, SLOPE, PUSH, CART, L1_PULL, TWO_D, HOP, YCM, TUCKED, DROPS, SHOWN, AIRP, CART_PULL, PULL1, TWO_D_R,
  fallSpeed, momentum, dv, ke, impulse, avgForce, triangleArea, com, recoil, riderAfter, together, intoSlope, tuckSplit, deg, N, N1, N2, Q, pick, P_MO, P_DROP, P_FORCE, P_RECOIL, P_CM, ROUNDS, an, An } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['kg·m/s', ' kilogram metres per second'], ['N·s', ' newton seconds'], ['m/s²', ' metres per second squared'], ['m/s', ' metres per second'], ['tan⁻¹', 'inverse tan '],
  ['v⊥', 'v perpendicular'], ['y_cm', 'y c m'], ['v_cm', 'v c m'], ['m_R', 'm R'], ['m_B', 'm B'], ['v_R', 'v R'], ['v_B', 'v B'], ['y_R', 'y R'], ['y_B', 'y B'], ['v_up', 'v up'], ['v_down', 'v down'], ['v_fwd', 'v forward'], ['t_peak', 't peak'], ['t_air', 't air'], ['F_avg', 'F average'], ['vₓ', 'v x'], ['v_y', 'v y'], ['′', ' after'],
  ['Δp', 'change in p'], ['Δt', 'change in t'], ['Δv', 'change in v'], ['Δy', 'change in y'], ['θ', 'theta'], ['α', 'alpha'], ['φ', 'phi'], ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], [' ', '']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?kN\b/g, '$1 kilonewtons').replace(/(\d)\s?kJ\b/g, '$1 kilojoules').replace(/(\d)\s?cm\b/g, '$1 centimetres').replace(/(\d)\s?mm\b/g, '$1 millimetres')
  .replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/(\d)\s?J\b/g, '$1 joules').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
const A8 = [
  ['energy-for-momentum', 'Computes ½mv² for momentum', 'Momentum is mv.'],
  ['momentum-for-energy', 'Computes mv for kinetic energy', 'Kinetic energy is ½mv².'],
  ['no-half', 'Leaves out the ½ in ½mv²', 'KE has a ½.'],
  ['forgot-bike', 'Leaves the bike out of the pair', 'The pair is rider + bike: 87 kg.'],
  ['system-for-part', 'Uses the pair for one body', 'Just the rider.'],
  ['wrong-body', 'Uses the other body’s mass', 'Check which body moved.'],
  ['averaged-masses', 'Averages masses instead of adding', 'Add the masses.'],
  ['horizontal-for-vertical', 'Uses the forward part for the up part', 'Use the 2.35 m/s up.'],
  ['angle-from-other-axis', 'Measures from the wrong axis', 'Measure from the horizontal.'],
  ['vector-for-scalar', 'Calls a scalar a vector, or a vector directionless', 'Does it have a direction?'],
  ['divided', 'Divides where impulse multiplies', 'J = F × Δt.'],
  ['multiplied', 'Multiplies where the rule divides', 'Δv = J ÷ m; F = Δp ÷ Δt.'],
  ['inverted-rate', 'Divides the wrong way round', 'Check which quantity goes on top.'],
  ['whole-system', 'Divides one body’s impulse by the pair’s mass', 'Only the bike gets this impulse.'],
  ['same-speed', 'Gives equal speeds for equal impulses', 'Equal momenta, not equal speeds.'],
  ['same-p-same-ke', 'Thinks equal momentum means equal energy', 'KE = p²/2m: same p, smaller m, more KE.'],
  ['heavier-more-ke', 'Thinks the heavier body has more energy', 'Speed counts twice in KE.'],
  ['cancel-means-none', 'Thinks cancelling momenta means no energy', 'The momenta cancel; the energies add.'],
  ['no-root', 'Forgets the square root in √(2gh)', 'That’s v². Take the square root.'],
  ['no-two', 'Leaves out a 2 (√(2gh), v²/2g, g t²/8)', 'Check the 2.'],
  ['weight-times-g', 'Multiplies a weight by g for a mass', 'm = W ÷ g.'],
  ['weight-for-mass', 'Uses the weight in N as a mass', 'Use the mass in kg.'],
  ['half-change', 'Halves a change', 'From 3.07 m/s down to 0 is the whole 3.07.'],
  ['impulse-for-force', 'Gives an impulse for a force', 'That’s N·s. Divide by the time.'],
  ['forgot-weight', 'Leaves the weight out of the ground’s push, or its impulse', 'The ground also holds up the weight.'],
  ['weight-subtracted', 'Subtracts the weight', 'Ground = net + weight.'],
  ['mass-not-weight', 'Divides by the mass for “times the weight”', 'Weight is mg, in N.'],
  ['difference-for-ratio', 'Subtracts for “how many times”', '‘How many times’ divides.'],
  ['cant-compare', 'Dismisses the model-vs-study comparison', 'Same system and drop: the study’s own weight.'],
  ['same-force', 'Thinks the time doesn’t change the force', 'Same Δp, less time: more force.'],
  ['squared-time', 'Thinks force goes with time squared', 'F = Δp/Δt.'],
  ['rectangle-not-triangle', 'Uses the full rectangle under a triangle', 'A triangle is half the rectangle.'],
  ['peak-for-average', 'Gives the peak for the average', 'Average = area ÷ time.'],
  ['vertical-not-perpendicular', 'Uses the vertical velocity on a slope', 'On a slope, ‘into the ground’ is tilted with it.'],
  ['along-not-perpendicular', 'Uses the part along the ground', 'That part is kept; the part into the ground is stopped.'],
  ['whole-velocity', 'Stops the whole velocity', 'Only the part into the ground is stopped.'],
  ['slower-on-slope', 'Thinks the slope landing was slower', 'Same velocity in both cases.'],
  ['softer-ground', 'Credits the ground, not the angle', 'The model’s ground is the same.'],
  ['gravity-varies', 'Thinks gravity changes on a slope', 'g is 9.8 m/s² everywhere here.'],
  ['sign', 'Drops a direction’s sign', 'Which way did it move?'],
  ['mass-ratio-flipped', 'Uses the mass ratio upside down', 'The heavier one moves slower.'],
  ['ke-conserved', 'Thinks kinetic energy is always conserved', 'Only in an elastic interaction.'],
  ['one-part', 'Counts one body of the pair', 'Add both bodies.'],
  ['moving-together', 'Calls bodies set moving in opposite directions “moving together”', 'They moved in opposite directions, not at one speed.'],
  ['momentum-lost', 'Thinks momentum is created or lost', 'Momentum is conserved without an outside push.'],
  ['no-share', 'Keeps the old velocity after a push or catch', 'The other body shares the momentum now.'],
  ['change-for-velocity', 'Gives the change for the new velocity', 'Add the change to the old velocity.'],
  ['one-mass', 'Divides by the wrong mass', 'Divide by the mass of the body you want.'],
  ['averaged-velocities', 'Averages velocities instead of weighting by mass', 'Divide the total momentum by the total mass.'],
  ['after-not-lost', 'Gives the energy after for the energy lost', 'Lost = before − after.'],
  ['before-not-lost', 'Gives the energy before for the energy lost', 'Subtract what’s left.'],
  ['explosion-for-catch', 'Calls the catch an explosion', 'Nothing pushed them apart.'],
  ['added-components', 'Adds components for a magnitude', 'Use Pythagoras.'],
  ['velocities-before', 'Uses the velocities from before', 'Use the components after.'],
  ['sign-dropped', 'Drops a component’s sign', 'Down is negative.'],
  ['simple-average', 'Takes a plain average', 'Weight each part by its mass.'],
  ['no-divide', 'Forgets to divide by the total mass', 'Divide by the total mass.'],
  ['whole-shift', 'Moves the center of mass by the whole shift', 'Only part of the mass moved.'],
  ['internal-moves-com', 'Thinks a push between rider and bike moves the center of mass', 'Inside pushes cancel. Only outside forces count.'],
  ['full-flight', 'Gives the whole flight for the time up', 'At the peak the up speed is 0: halfway.'],
  ['no-square', 'Forgets to square the speed', 'h = v²/2g.'],
  ['com-for-bike', 'Uses the center of mass’s rise for the bike’s', 'That’s the center of mass’s rise.'],
  ['whole-box', 'Ignores the rise the center of mass gives', 'The center of mass already gives 0.282 m.'],
  ['tuck-changes-path', 'Thinks a tuck changes the parabola', 'Only gravity acts from outside in the air.'],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never needed from a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  momentum: { label: 'Momentum and energy', codes: ['energy-for-momentum', 'momentum-for-energy', 'no-half', 'forgot-bike', 'system-for-part', 'wrong-body', 'averaged-masses', 'horizontal-for-vertical', 'angle-from-other-axis', 'vector-for-scalar', 'same-p-same-ke', 'heavier-more-ke', 'cancel-means-none'] },
  impulse: { label: 'Impulse', codes: ['divided', 'multiplied', 'inverted-rate', 'whole-system', 'same-speed'] },
  landing: { label: 'Landings and force', codes: ['no-root', 'no-two', 'weight-times-g', 'weight-for-mass', 'half-change', 'impulse-for-force', 'forgot-weight', 'weight-subtracted', 'mass-not-weight', 'difference-for-ratio', 'cant-compare', 'same-force', 'squared-time'] },
  graphs: { label: 'Force–time graphs', codes: ['rectangle-not-triangle', 'peak-for-average'] },
  slopes: { label: 'Slopes', codes: ['vertical-not-perpendicular', 'along-not-perpendicular', 'whole-velocity', 'slower-on-slope', 'softer-ground', 'gravity-varies'] },
  conservation: { label: 'Conservation', codes: ['sign', 'mass-ratio-flipped', 'momentum-lost', 'no-share', 'change-for-velocity', 'one-mass', 'averaged-velocities', 'added-components', 'velocities-before', 'sign-dropped'] },
  interactions: { label: 'Energy in interactions', codes: ['ke-conserved', 'one-part', 'moving-together', 'after-not-lost', 'before-not-lost', 'explosion-for-catch'] },
  com: { label: 'Center of mass', codes: ['simple-average', 'no-divide', 'whole-shift', 'internal-moves-com', 'full-flight', 'no-square', 'com-for-bike', 'whole-box', 'tuck-changes-path'] },
  units: { label: 'Units', codes: ['wrong-unit'] }
};

// ---------------------------------------------------------------- question builders
const EXPECT = { 'kg·m/s': 'a momentum, e.g. 750 kg·m/s (or N·s)', 'N·s': 'an impulse, e.g. 150 N·s (or kg·m/s)', N: 'a force, e.g. 1500 N', J: 'an energy, e.g. 52 J', 'm/s': 'a velocity, e.g. 3.25 m/s', m: 'a length, e.g. 0.75 m', s: 'a time, e.g. 0.35 s', kg: 'a mass, e.g. 64 kg', '°': 'an angle, e.g. 35.5°' };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: rest.tolerance ?? windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) };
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
  momentum: 'Momentum, p = mv, with its direction', impulse: 'Impulse, J = FΔt = Δp', 'momentum-vs-energy': 'Momentum vs kinetic energy',
  'interaction-time': 'Interaction time and force', 'average-force': 'Average force from Δp and Δt', 'force-time-graphs': 'Force–time graphs', 'landing-slope': 'Landing on a downslope',
  conservation: 'Conservation of momentum', 'collision-types': 'Explosions, elastic and inelastic', 'two-d': 'Pushes in two dimensions',
  'find-com': 'Finding the center of mass', 'com-motion': 'How the center of mass moves', 'com-in-air': 'The center of mass in the air'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'momentum', name: 'Momentum and Impulse', ideas: TOPICS['phys1.momentum-and-collisions'] },
  { id: 'landing', name: 'Impact Time and Force', ideas: TOPICS['phys1.impulse-and-force'] },
  { id: 'pull', name: 'Conservation of Momentum', ideas: TOPICS['phys1.conservation-of-momentum'] },
  { id: 'box', name: 'Center of Mass', ideas: TOPICS['phys1.center-of-mass'] }
];

const RAD = Math.PI / 180, sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);
const { rider: mR, bike: mB } = MASS;
const W = STUDY.W, S = SHOWN;

// ================================================================ Lesson 1: Two Momenta
const angShown = deg(Math.atan2(S.pUp, S.pX));
const L1 = {
  'mo-p-rider': qty(momentum(mR, VX), 'kg·m/s', { ideas: ['momentum'], level: 'beginner', prompt: `The test rider (${mR} kg) rolls in at ${N1(VX)} m/s (F1, F4). The rider’s momentum?`,
    traps: [tr(ke(mR, VX), 'energy-for-momentum', 'That’s ½mv², the kinetic energy.'), tr(momentum(M, VX), 'system-for-part', 'That’s rider and bike together. Just the rider.'), tr(mR / VX, 'inverted-rate', 'Multiply mass by speed.')],
    hints: Hn('p = mv.', 'Just the rider.', `${mR} × ${N1(VX)}.`), solution: `${mR} × ${N1(VX)} = ${Q(momentum(mR, VX), 'kg·m/s')}.` }),
  'mo-p-bike': qty(momentum(mB, VX), 'kg·m/s', { ideas: ['momentum'], level: 'beginner', prompt: `The ${N1(mB)} kg bike at the same ${N1(VX)} m/s (F2). Its momentum?`,
    traps: [tr(momentum(mR, VX), 'wrong-body', `That’s the rider’s. Use the bike’s ${mB} kg.`), tr(ke(mB, VX), 'energy-for-momentum')],
    hints: Hn('p = mv.', 'The bike’s mass.', `${mB} × ${N1(VX)}.`), solution: `${mB} × ${N1(VX)} = ${Q(momentum(mB, VX), 'kg·m/s')}.` }),
  'mo-p-total': qty(momentum(M, VX), 'kg·m/s', { ideas: ['momentum'], prompt: `Rider and bike roll in together at ${N1(VX)} m/s. The pair’s total momentum?`,
    traps: [tr(momentum(mR, VX), 'forgot-bike', `Add the bike’s ${N(momentum(mB, VX))}.`), tr(momentum(M / 2, VX), 'averaged-masses', 'Add the masses; don’t average them.')],
    hints: Hn('Add the two.', 'Or use the total mass.', `${M} × ${N1(VX)}.`), solution: `${N(momentum(mR, VX))} + ${N(momentum(mB, VX))} = ${Q(momentum(M, VX), 'kg·m/s')}.` }),
  'mo-p-up': qty(momentum(M, S.vUp), 'kg·m/s', { ideas: ['momentum'], prompt: `At takeoff the pair’s center of mass is rising at ${N(S.vUp)} m/s. The pair’s upward momentum?`,
    traps: [tr(momentum(M, VX), 'horizontal-for-vertical', `That’s the forward part. Use the ${N(S.vUp)} m/s up.`), tr(momentum(mR, S.vUp), 'forgot-bike')],
    hints: Hn('Only the up part.', 'The whole pair rises.', `${M} × ${N(S.vUp)}.`), solution: `${M} × ${N(S.vUp)} ≈ ${Q(momentum(M, S.vUp), 'kg·m/s')}.` }),
  'mo-angle': qty(angShown, '°', { ideas: ['momentum'], level: 'advanced', prompt: `At takeoff the pair has ${N(S.pX)} kg·m/s forward and ${N(S.pUp)} kg·m/s up. The momentum’s direction, in degrees above horizontal?`,
    traps: [tr(90 - angShown, 'angle-from-other-axis', 'That’s from the vertical. Measure from the horizontal.')],
    hints: Hn('The two parts are legs of a right triangle.', 'tan θ = up ÷ forward.', `tan⁻¹(${N(S.pUp)} ÷ ${N(S.pX)}).`), solution: `tan⁻¹(${N(S.pUp)} ÷ ${N(S.pX)}) ≈ ${Q(angShown, '°')}.` }),
  'mo-dir': choice('Which way does the pair’s momentum point at takeoff?', `up and forward, ${Math.round(HOP.angle)}° above horizontal`,
    [['straight up', 'horizontal-for-vertical', 'They’re still moving forward.'], ['straight forward', 'horizontal-for-vertical', 'They’re rising too.'], ['it has no direction', 'vector-for-scalar', 'Momentum has a direction; energy doesn’t.']],
    { ideas: ['momentum'], level: 'beginner', hints: Hn('Momentum points like the velocity.', 'They move forward and up.', 'Use both parts.'), solution: `Momentum is a vector; at takeoff it points ${Math.round(HOP.angle)}° above horizontal.` }),
  'mo-j': qty(impulse(PUSH.F, PUSH.t), 'N·s', { ideas: ['impulse'], level: 'beginner', prompt: `In the final push before takeoff, the net upward force on the pair averages ${PUSH.F} N for ${N2(PUSH.t)} s (a model value). Impulse?`,
    traps: [tr(PUSH.F / PUSH.t, 'divided', 'Multiply the force by the time.'), tr(PUSH.t / PUSH.F, 'inverted-rate')],
    hints: Hn('J = FΔt.', 'Multiply the average force by how long it pushes.', `${PUSH.F} × ${N2(PUSH.t)}, in N·s.`), solution: `${PUSH.F} × ${N2(PUSH.t)} = ${Q(impulse(PUSH.F, PUSH.t), 'N·s')}.` })
};
const J0 = impulse(PUSH.F, PUSH.t);
Object.assign(L1, {
  'mo-j-v': qty(dv(J0, M), 'm/s', { ideas: ['impulse'], prompt: `That ${N(J0)} N·s on the ${M} kg pair, from no upward speed. Their upward speed after?`,
    traps: [tr(J0 * M, 'multiplied', 'Divide the impulse by the mass.'), tr(dv(J0, mR), 'forgot-bike', `The whole pair rises: ${M} kg.`), tr(M / J0, 'inverted-rate')],
    hints: Hn('J = Δp = mΔv.', 'Δv = J ÷ m.', `${N(J0)} ÷ ${M}.`), solution: `${N(J0)} ÷ ${M} ≈ ${Q(dv(J0, M), 'm/s')}: the hop’s launch speed, near enough.` }),
  'mo-pull-bike': qty(PULL1.vB, 'm/s', { ideas: ['impulse'], prompt: `On the lab’s carts, at rest, the rider gives the ${mB} kg bike ${an(L1_PULL)} ${L1_PULL} N·s pull. The bike’s speed after?`,
    traps: [tr(L1_PULL * mB, 'multiplied'), tr(dv(L1_PULL, M), 'whole-system', 'Only the bike gets this impulse.')],
    hints: Hn('Δv = J ÷ m.', 'The bike’s mass.', `${L1_PULL} ÷ ${mB}.`), solution: `${L1_PULL} ÷ ${mB} = ${Q(PULL1.vB, 'm/s')}.` }),
  'mo-pull-rider': qty(PULL1.vR, 'm/s', { ideas: ['impulse'], level: 'advanced', prompt: `The bike pulls back on the rider with the same ${L1_PULL} N·s, the other way. The rider’s velocity after, positive in the bike’s direction?`,
    traps: [tr(PULL1.vB, 'same-speed', `Equal impulses, not equal speeds: the rider is ${mR} kg.`), tr(-PULL1.vB, 'same-speed', `Equal impulses, not equal speeds: the rider is ${mR} kg.`), tr(-PULL1.vR, 'sign', 'Right size, wrong direction: the rider moves the other way, so the velocity is negative.')],
    hints: Hn(`Equal and opposite impulse: −${L1_PULL} N·s.`, 'Divide by the rider’s mass.', `−${L1_PULL} ÷ ${mR}.`), solution: `−${L1_PULL} ÷ ${mR} = ${Q(PULL1.vR, 'm/s')}.` }),
  'mo-ke-bike': qty(PULL1.keB, 'J', { ideas: ['momentum-vs-energy'], prompt: `The bike at ${N(PULL1.vB)} m/s after the pull. Its kinetic energy?`,
    traps: [tr(momentum(mB, PULL1.vB), 'momentum-for-energy', 'That’s mv, the momentum.'), tr(mB * PULL1.vB ** 2, 'no-half', 'KE has a ½.')],
    hints: Hn('KE = ½mv².', 'Square the speed first, then multiply by half the mass.', `½ × ${mB} × ${N(PULL1.vB)}², in J.`), solution: `½ × ${mB} × ${N(PULL1.vB ** 2)} = ${Q(PULL1.keB, 'J')}.` }),
  'mo-ke-rider': qty(PULL1.keR, 'J', { ideas: ['momentum-vs-energy'], prompt: `The rider at ${N(-PULL1.vR)} m/s the other way. Kinetic energy?`,
    traps: [tr(momentum(mR, -PULL1.vR), 'momentum-for-energy'), tr(PULL1.keB, 'same-p-same-ke', 'Same momentum, different energy.'), tr(mR * PULL1.vR ** 2, 'no-half')],
    hints: Hn('½mv².', 'Speed squared; the sign doesn’t matter.', `½ × ${mR} × ${N(-PULL1.vR)}².`), solution: `½ × ${mR} × ${N(PULL1.vR ** 2)} = ${Q(PULL1.keR, 'J')}.` }),
  'mo-compare': choice('After the pull, bike and rider have equal and opposite momentum. Which has more kinetic energy?', 'the bike: the same size momentum at a higher speed means more kinetic energy',
    [['the rider: more mass means more kinetic energy', 'heavier-more-ke', 'Speed counts twice in KE.'], ['the same: equal momentum means equal energy', 'same-p-same-ke', 'Equal momentum doesn’t mean equal energy.'], ['neither has kinetic energy, because the momenta cancel', 'cancel-means-none', 'The momenta cancel; the energies add.']],
    { ideas: ['momentum-vs-energy'], level: 'beginner', hints: Hn('KE = p² ÷ 2m.', 'Same p, smaller m.', `${N(PULL1.keB)} J vs ${N1(PULL1.keR)} J.`), solution: `The lighter bike has ${N(PULL1.keB / PULL1.keR)} times the energy.` }),
  'kc-mo-1': qty(momentum(80, 5.5), 'kg·m/s', { ideas: ['momentum'], level: 'beginner', prompt: 'An 80 kg rider at 5.5 m/s. Momentum?',
    traps: [tr(ke(80, 5.5), 'energy-for-momentum'), tr(80 / 5.5, 'inverted-rate')], hints: Hn('p = mv.', 'Multiply the mass by the speed.', '80 × 5.5, in kg·m/s.'), solution: `${Q(momentum(80, 5.5), 'kg·m/s')}.` }),
  'kc-mo-2': qty(impulse(450, 0.40), 'N·s', { ideas: ['impulse'], level: 'beginner', prompt: 'A 450 N push for 0.40 s. Impulse?',
    traps: [tr(450 / 0.40, 'divided')], hints: Hn('J = FΔt.', 'Multiply the force by the time.', '450 × 0.40, in N·s.'), solution: `${Q(impulse(450, 0.40), 'N·s')}.` }),
  'kc-mo-3': qty(dv(impulse(450, 0.40), 80), 'm/s', { ideas: ['impulse'], prompt: `That ${N(impulse(450, 0.40))} N·s on 80 kg, from rest. Speed after?`,
    traps: [tr(impulse(450, 0.40) * 80, 'multiplied'), tr(80 / impulse(450, 0.40), 'inverted-rate')], hints: Hn('Δv = J ÷ m.', 'Divide the impulse by the mass.', `${N(impulse(450, 0.40))} ÷ 80, in m/s.`), solution: `${Q(dv(impulse(450, 0.40), 80), 'm/s')}.` }),
  'kc-mo-4': choice('Which is a vector?', 'momentum', [['kinetic energy', 'vector-for-scalar', 'That has no direction.'], ['mass', 'vector-for-scalar', 'That has no direction.'], ['speed', 'vector-for-scalar', 'That has no direction.']],
    { ideas: ['momentum'], level: 'beginner', hints: Hn('Which needs a direction?', 'p = mv.', 'v has a direction.'), solution: 'Momentum has the velocity’s direction.' })
});

// ================================================================ Lesson 2: Drop Test (the drop study's own system: 884.8 N, F13)
const V48 = fallSpeed(0.48, G), FAVG = S.dp / STOP, GROUND = FAVG + W, AREA = triangleArea(S.peak48, TRI), SL = intoSlope(VX, S.v48, SLOPE);
const L2 = {
  'im-v': qty(V48, 'm/s', { ideas: ['average-force'], level: 'beginner', prompt: 'The middle drop is 48 cm (F9). Falling from rest, how fast is the pair moving down at touchdown?',
    traps: [tr(2 * G * 0.48, 'no-root', 'That’s v². Take the square root.'), tr(Math.sqrt(G * 0.48), 'no-two', 'It’s √(2gh).')],
    hints: Hn('v = √(2gh).', `2 × ${N(G)} × 0.48.`, 'Then the square root.'), solution: `√(${N(2 * G * 0.48)}) ≈ ${Q(V48, 'm/s')}.` }),
  'im-mass': qty(W / G, 'kg', { ideas: ['average-force'], level: 'beginner', prompt: `The study’s riders and bike weighed ${N(W)} N together (F13). Their mass?`,
    traps: [tr(W * G, 'weight-times-g', 'Divide the weight by g.'), tr(W, 'weight-for-mass', 'That’s the weight, in N.')],
    hints: Hn('W = mg.', 'm = W ÷ g.', `${N(W)} ÷ ${N(G)}.`), solution: `${N(W)} ÷ ${N(G)} ≈ ${Q(W / G, 'kg')}.` }),
  'im-dp': qty(S.m * S.v48, 'N·s', { ideas: ['average-force'], prompt: `${N(S.m)} kg moving down at ${N(S.v48)} m/s, stopped by the ground. Δp (the momentum the ground takes away)?`,
    traps: [tr(W * S.v48, 'weight-for-mass', `Use the mass, ${N(S.m)} kg, not the weight.`), tr(S.m * S.v48 / 2, 'half-change', `From ${N(S.v48)} to 0 is the whole ${N(S.v48)}.`)],
    hints: Hn('Δp = m × Δv.', `From ${N(S.v48)} m/s down to 0.`, `${N(S.m)} × ${N(S.v48)}.`), solution: `${N(S.m)} × ${N(S.v48)} ≈ ${Q(S.m * S.v48, 'N·s')}.` }),
  'im-favg': qty(FAVG, 'N', { ideas: ['average-force'], prompt: `If that stop takes ${N2(STOP)} s (a model value, not a measurement), what’s the average net force?`,
    traps: [tr(S.dp * STOP, 'multiplied', 'Divide by the time.'), tr(S.dp, 'impulse-for-force', 'That’s the impulse, in N·s.')],
    hints: Hn('F = Δp ÷ Δt.', 'Divide the momentum stopped by the stop time.', `${N(S.dp)} ÷ ${N2(STOP)}, in N.`), solution: `${N(S.dp)} ÷ ${N2(STOP)} ≈ ${Q(FAVG, 'N')}.` }),
  'im-ground': qty(GROUND, 'N', { ideas: ['average-force'], level: 'advanced', prompt: `The ground also has to hold up the ${N(W)} N weight. Its average push?`,
    traps: [tr(FAVG, 'forgot-weight', 'The ground also holds up the weight.'), tr(FAVG - W, 'weight-subtracted', 'Add the weight: the ground pushes up for both.')],
    hints: Hn('Net = ground − weight.', 'So ground = net + weight.', `${Math.round(FAVG)} + ${N(W)}.`), solution: `${Math.round(FAVG)} + ${N(W)} ≈ ${Q(GROUND, 'N')}.` }),
  'im-peak-x': num(S.peak48 / W, { ideas: ['average-force'], prompt: `The study rounds this ratio to 7.6 (F13). Check it: the force plates measured a summed peak of ${N(S.peak48)} N at 48 cm (F11). How many times the ${N(W)} N weight is that, to three significant figures?`,
    traps: [tr(S.peak48 / S.m, 'mass-not-weight', 'Divide by the weight in N, not the mass.'), tr(S.peak48 - W, 'difference-for-ratio', '‘How many times’ divides.'), tr(W / S.peak48, 'inverted-rate')],
    hints: Hn('A ratio divides.', 'Both in N.', `${N(S.peak48)} ÷ ${N(W)}.`), solution: `≈ ${N(S.peak48 / W)}, the study’s “7.6” (F13).` }),
  'im-why-peak': choice(`The measured peak (${N(S.peak48)} N) is about twice the model’s average push (${N(GROUND)} N). Why?`, 'the force rises and falls during the stop, so its peak is higher than its average',
    [['the study measured a different rider, so the numbers can’t be compared', 'cant-compare', 'Same system, same drop: the study’s own weight.'], ['the average leaves out the weight', 'forgot-weight', `The ${N(GROUND)} N already includes it.`], ['the peak is the impulse, not a force', 'impulse-for-force']],
    { ideas: ['average-force'], level: 'beginner', hints: Hn('Is the force steady?', 'What’s an average?', 'Picture a triangle.'), solution: 'A force that rises and falls has a peak above its average.' }),
  'im-stiff-x': num(STOP / STIFF, { ideas: ['interaction-time'], level: 'beginner', prompt: `The same Δp stopped in ${N2(STIFF)} s instead of ${N2(STOP)} s. How many times bigger is the average force?`,
    traps: [tr(STIFF / STOP, 'inverted-rate'), tr((STOP / STIFF) ** 2, 'squared-time', 'F = Δp/Δt: half the time, twice the force.')],
    hints: Hn('F = Δp ÷ Δt.', 'Same Δp.', `${N2(STOP)} ÷ ${N2(STIFF)}.`), solution: `${N(STOP / STIFF)} times.` }),
  'im-stiff': qty(S.dp / STIFF, 'N', { ideas: ['interaction-time'], prompt: `${N(S.dp)} N·s over ${N2(STIFF)} s. Average net force?`,
    traps: [tr(S.dp / STOP, 'same-force', 'A shorter time means a bigger force.'), tr(S.dp * STIFF, 'multiplied')],
    hints: Hn('Same Δp, less time.', 'Divide the same Δp by the shorter time.', `${N(S.dp)} ÷ ${N2(STIFF)}, in N.`), solution: `≈ ${Q(S.dp / STIFF, 'N')}.` }),
  'im-area': qty(AREA, 'N·s', { ideas: ['force-time-graphs'], level: 'beginner', prompt: `A simulated trace of the ground’s push (the graph above): a triangle rising to ${N(S.peak48)} N and back to 0 over ${N2(TRI)} s. Impulse?`,
    traps: [tr(S.peak48 * TRI, 'rectangle-not-triangle', 'A triangle is half the rectangle.'), tr(S.peak48 / TRI, 'divided')],
    hints: Hn('Impulse = area.', 'A triangle.', `½ × ${N(S.peak48)} × ${N2(TRI)}.`), solution: `${Q(AREA, 'N·s')}.` }),
  'im-area-net': qty(AREA - W * TRI, 'N·s', { ideas: ['force-time-graphs'], level: 'advanced', prompt: `Part of that ${N(AREA)} N·s just held up the ${N(W)} N weight for the ${N2(TRI)} s. What’s left to stop the fall?`,
    traps: [tr(AREA, 'forgot-weight', 'Take off the weight’s share.'), tr(S.peak48 * TRI - W * TRI, 'rectangle-not-triangle')],
    hints: Hn('The weight’s impulse is W × Δt.', `${N(W)} × ${N2(TRI)} = ${N(W * TRI)}.`, `${N(AREA)} − ${N(W * TRI)}.`), solution: `≈ ${Q(AREA - W * TRI, 'N·s')}: the Δp the fall needed.` }),
  'im-area-avg': qty(AREA / TRI, 'N', { ideas: ['force-time-graphs'], prompt: 'The same triangle: its average force?',
    traps: [tr(S.peak48, 'peak-for-average', 'That’s the peak.'), tr(AREA, 'impulse-for-force')],
    hints: Hn('Average = area ÷ time.', 'Divide the impulse you found by how long the push lasts.', `${N(AREA)} ÷ ${N2(TRI)}, in N.`), solution: `${Q(AREA / TRI, 'N')}, half the peak.` }),
  'im-perp': qty(S.v48 * cosd(SLOPE) - VX * sind(SLOPE), 'm/s', { ideas: ['landing-slope'], level: 'advanced', prompt: `Now the pair touches down on ${an(SLOPE)} ${SLOPE}° downslope (a model transition, not a measurement) moving ${N1(VX)} m/s forward and ${N(S.v48)} m/s down (the drawing above). The velocity component into the ground?`,
    traps: [tr(S.v48, 'vertical-not-perpendicular', 'That’s the vertical part. On a slope, ‘into the ground’ is tilted.'), tr(SL.along, 'along-not-perpendicular', 'That’s the part along the slope.'), tr(SL.speed, 'whole-velocity')],
    hints: Hn('Split against the slope.', 'Into the ground: v_down cos 25° − v_fwd sin 25°.', `${N(S.v48)} cos 25° − ${N1(VX)} sin 25°.`), solution: `${N(S.v48 * cosd(SLOPE))} − ${N(VX * sind(SLOPE))} ≈ ${Q(S.v48 * cosd(SLOPE) - VX * sind(SLOPE), 'm/s')}.` }),
  'im-slope-dp': qty(S.m * S.perp, 'N·s', { ideas: ['landing-slope'], prompt: `${N(S.m)} kg, ${N(S.perp)} m/s into the ground. The momentum the ground has to stop?`,
    traps: [tr(S.m * S.v48, 'vertical-not-perpendicular'), tr(S.m * SL.speed, 'whole-velocity')],
    hints: Hn('Only v⊥ is stopped.', 'Δp = m v⊥.', `${N(S.m)} × ${N(S.perp)}.`), solution: `≈ ${Q(S.m * S.perp, 'N·s')}.` }),
  'im-slope-x': num(S.dp / S.dpSlope, { ideas: ['landing-slope'], prompt: `Flat: ${N(S.dp)} N·s to stop. Downslope: ${N(S.dpSlope)} N·s. How many times less on the slope?`,
    traps: [tr(S.dp - S.dpSlope, 'difference-for-ratio'), tr(S.dpSlope / S.dp, 'inverted-rate')],
    hints: Hn('“How many times” divides.', 'Put the bigger momentum (flat) on top.', `${N(S.dp)} ÷ ${N(S.dpSlope)}, to three figures.`), solution: `≈ ${N(S.dp / S.dpSlope)} times.` }),
  'im-why': choice('Why does the downslope landing stop less momentum, at the same touchdown velocity?', 'only the part of the velocity into the ground has to be stopped, and the downslope lines up with the path',
    [['the rider is going slower on a slope', 'slower-on-slope', 'Same velocity in both cases.'], ['dirt on a slope is softer', 'softer-ground', 'The model’s ground is the same.'], ['gravity is weaker on a slope', 'gravity-varies']],
    { ideas: ['landing-slope'], level: 'beginner', hints: Hn('Which part is stopped?', 'Compare the path and the slope.', `${N(SL.below)}° vs ${SLOPE}°.`), solution: `The slope meets the path at only ${N(SL.below - SLOPE)}°, so v⊥ is small.` }),
  'kc-im-1': qty(avgForce(240, 0.15), 'N', { ideas: ['average-force'], level: 'beginner', prompt: 'Δp = 240 N·s over 0.15 s. Average force?',
    traps: [tr(240 * 0.15, 'multiplied'), tr(240, 'impulse-for-force')], hints: Hn('F = Δp ÷ Δt.', 'Divide the change in momentum by the time.', '240 ÷ 0.15, in N.'), solution: `${Q(avgForce(240, 0.15), 'N')}.` }),
  'kc-im-2': qty(triangleArea(4400, 0.12), 'N·s', { ideas: ['force-time-graphs'], level: 'beginner', prompt: 'A triangle F–t trace, peak 4400 N, over 0.12 s. Impulse?',
    traps: [tr(4400 * 0.12, 'rectangle-not-triangle')], hints: Hn('Area.', 'Triangle.', '½ × 4400 × 0.12.'), solution: `${Q(triangleArea(4400, 0.12), 'N·s')}.` }),
  'kc-im-3': qty(fallSpeed(0.20, G), 'm/s', { ideas: ['average-force'], level: 'beginner', prompt: 'A 20 cm drop. Touchdown speed?',
    traps: [tr(2 * G * 0.20, 'no-root'), tr(Math.sqrt(G * 0.20), 'no-two')], hints: Hn('√(2gh).', `2 × ${N(G)} × 0.20.`, 'Root.'), solution: `√${N(2 * G * 0.20)} ≈ ${Q(fallSpeed(0.20, G), 'm/s')}.` }),
  'kc-im-4': choice('The same Δp over twice the time: the average force…', 'it halves', [['it doubles', 'inverted-rate'], ['it stays the same', 'same-force'], ['it quarters', 'squared-time']],
    { ideas: ['interaction-time'], level: 'beginner', hints: Hn('F = Δp/Δt.', 'Δt doubles.', 'So F…'), solution: 'It halves.' })
};

// ================================================================ Lesson 3: Push and Pull
const KC2 = { p: 10 * 5.0 + 50 * 1.0 }; KC2.v = together(KC2.p, 60); KC2.before = ke(10, 5.0) + ke(50, 1.0); KC2.after = ke(60, KC2.v);
const L3 = {
  'co-recoil': qty(CART_PULL.vR, 'm/s', { ideas: ['conservation'], level: 'beginner', prompt: `On the carts, at rest: the rider (${mR} kg) pulls the bike (${mB} kg), which rolls towards them at ${N1(CART.u)} m/s. The rider’s velocity, positive in the bike’s direction?`,
    traps: [tr(-CART.u, 'same-speed', 'Equal momenta, not speeds.'), tr(-CART.u * mR / mB, 'mass-ratio-flipped', 'The heavier rider moves slower.'), tr(-CART_PULL.vR, 'sign', 'The rider moves the other way.')],
    hints: Hn('Total before: 0.', `Bike: ${mB} × ${N1(CART.u)} = ${N(mB * CART.u)} kg·m/s.`, `Rider: −${N(mB * CART.u)} ÷ ${mR}.`), solution: `${Q(CART_PULL.vR, 'm/s')}.` }),
  'co-ke-cart': qty(CART_PULL.ke, 'J', { ideas: ['collision-types'], prompt: 'Total kinetic energy after that pull (it was 0 before)?',
    traps: [tr(ke(mB, CART.u), 'one-part', 'Add the rider’s too.'), tr(0, 'ke-conserved', 'Kinetic energy isn’t conserved here: the muscles added it.')],
    hints: Hn('Both move now.', `½·${mB}·${N1(CART.u)}² + ½·${mR}·${N(-CART_PULL.vR)}².`, 'Add.'), solution: `${N(ke(mB, CART.u))} + ${N(ke(mR, CART_PULL.vR))} = ${Q(CART_PULL.ke, 'J')}.` }),
  'co-type-pull': choice('What kind of interaction was the cart pull?', 'an explosion: from rest, the two are set moving in opposite directions and kinetic energy is gained, from the rider’s muscles',
    [['elastic: kinetic energy is the same before and after', 'ke-conserved'], ['perfectly inelastic: they move together', 'moving-together', 'They moved in opposite directions, not at one speed.'], ['momentum was created by the pull', 'momentum-lost', 'Momentum stayed 0.']],
    { ideas: ['collision-types'], level: 'beginner', hints: Hn('Compare KE before and after.', 'From 0 to something.', 'Where did it come from?'), solution: 'An explosion: momentum stays 0, KE goes up.' }),
  'co-total-up': qty(AIRP.p, 'kg·m/s', { ideas: ['conservation'], level: 'beginner', prompt: `Just after takeoff both rise at ${N(AIRP.v0)} m/s. Total upward momentum?`,
    traps: [tr(momentum(mR, AIRP.v0), 'forgot-bike'), tr(ke(M, AIRP.v0), 'energy-for-momentum', 'That’s ½mv², the kinetic energy.')],
    hints: Hn('Add the two.', 'Same speed.', `${M} × ${N(AIRP.v0)}.`), solution: `≈ ${Q(AIRP.p, 'kg·m/s')}.` }),
  'co-rider-up': qty(AIRP.vR, 'm/s', { ideas: ['conservation'], prompt: `The rider pulls the bike up to ${N1(AIRP.vB)} m/s. The rider’s upward velocity now?`,
    traps: [tr(AIRP.v0, 'no-share', 'The bike took some of the momentum.'), tr(AIRP.vR - AIRP.v0, 'change-for-velocity', `That’s the change. Add it to ${N(AIRP.v0)}.`), tr((AIRP.p - mB * AIRP.vB) / M, 'one-mass', 'Divide by the rider’s mass.')],
    hints: Hn(`The total stays ${N(AIRP.p)}.`, `The bike has ${mB} × ${N1(AIRP.vB)} = ${N(mB * AIRP.vB)}.`, `(${N(AIRP.p)} − ${N(mB * AIRP.vB)}) ÷ ${mR}.`), solution: `${N(AIRP.p - mB * AIRP.vB)} ÷ ${mR} ≈ ${Q(AIRP.vR, 'm/s')}: still rising, but slower.` }),
  'co-catch': qty(AIRP.vC, 'm/s', { ideas: ['conservation'], prompt: 'Then the rider’s legs catch the bike, and they rise together. Their velocity?',
    traps: [tr((AIRP.vB + AIRP.vR) / 2, 'averaged-velocities', 'Divide the total momentum by the total mass.'), tr(AIRP.vB, 'no-share')],
    hints: Hn(`Total momentum: still ${N(AIRP.p)}.`, `Total mass ${M}.`, 'Divide.'), solution: `${Q(AIRP.vC, 'm/s')}, as before the pull.` }),
  'co-ke-before': qty(AIRP.keBefore, 'J', { ideas: ['collision-types'], prompt: `Kinetic energy of the up motion just before the catch (bike ${N1(AIRP.vB)} m/s, rider ${N(AIRP.vR)} m/s)?`,
    traps: [tr(ke(mB, AIRP.vB), 'one-part'), tr(2 * AIRP.keBefore, 'no-half')],
    hints: Hn('½mv² each.', `${N(ke(mB, AIRP.vB))} + ${N(ke(mR, AIRP.vR))}.`, 'Add.'), solution: `≈ ${Q(AIRP.keBefore, 'J')}.` }),
  'co-ke-lost': qty(AIRP.keBefore - AIRP.keAfter, 'J', { ideas: ['collision-types'], level: 'advanced', prompt: `After the catch: ${M} kg rising at ${N(AIRP.vC)} m/s. Kinetic energy lost in the catch?`,
    traps: [tr(AIRP.keAfter, 'after-not-lost', 'That’s after. Subtract it from before.'), tr(AIRP.keBefore, 'before-not-lost')],
    hints: Hn(`KE after: ½ × ${M} × ${N(AIRP.vC)}².`, `${N(AIRP.keAfter)} J.`, 'Before − after.'), solution: `${N(AIRP.keBefore)} − ${N(AIRP.keAfter)} ≈ ${Q(AIRP.keBefore - AIRP.keAfter, 'J')}.` }),
  'co-type-catch': choice('What kind of interaction is the catch?', 'perfectly inelastic: they end up moving together and kinetic energy is lost',
    [['elastic: no kinetic energy is lost', 'ke-conserved'], ['an explosion: kinetic energy is gained', 'explosion-for-catch', 'Nothing pushed them apart.'], ['momentum is lost in the catch', 'momentum-lost']],
    { ideas: ['collision-types'], level: 'beginner', hints: Hn('Did they move together?', 'Was KE lost?', 'Before vs after.'), solution: 'Perfectly inelastic: the legs took the lost kinetic energy.' }),
  'co-2d-x': qty(TWO_D_R.r.x, 'm/s', { ideas: ['two-d'], prompt: `Both moving ${N1(TWO_D.v0.x)} m/s forward and ${N1(TWO_D.v0.y)} m/s up. The rider pushes the bike to ${N1(TWO_D.bike.x)} m/s forward and ${N1(-TWO_D.bike.y)} m/s down (the drawing above). The rider’s forward velocity after?`,
    traps: [tr(TWO_D.v0.x, 'no-share'), tr((M * TWO_D.v0.x - mB * TWO_D.bike.x) / M, 'one-mass')],
    hints: Hn(`Forward momentum: ${M} × ${N1(TWO_D.v0.x)} = ${N(M * TWO_D.v0.x)}.`, `The bike has ${mB} × ${N1(TWO_D.bike.x)} = ${N(mB * TWO_D.bike.x)}.`, `(${N(M * TWO_D.v0.x)} − ${N(mB * TWO_D.bike.x)}) ÷ ${mR}.`), solution: `${N(M * TWO_D.v0.x - mB * TWO_D.bike.x)} ÷ ${mR} = ${Q(TWO_D_R.r.x, 'm/s')}.` }),
  'co-2d-y': qty(TWO_D_R.r.y, 'm/s', { ideas: ['two-d'], prompt: 'The rider’s upward velocity after?',
    traps: [tr(TWO_D.v0.y, 'no-share'), tr((M * TWO_D.v0.y + mB * TWO_D.bike.y) / mR, 'sign-dropped', `The bike’s goes down: ${N(mB * TWO_D.bike.y)}.`)],
    hints: Hn(`Up momentum: ${M} × ${N1(TWO_D.v0.y)} = ${N(M * TWO_D.v0.y)}.`, `The bike’s: ${mB} × (${N1(TWO_D.bike.y)}) = ${N(mB * TWO_D.bike.y)}.`, `(${N(M * TWO_D.v0.y)} + ${N(-mB * TWO_D.bike.y)}) ÷ ${mR}.`), solution: `${N(M * TWO_D.v0.y - mB * TWO_D.bike.y)} ÷ ${mR} = ${Q(TWO_D_R.r.y, 'm/s')}.` })
};
const RX = TWO_D_R.r.x, RY = TWO_D_R.r.y;
Object.assign(L3, {
  'co-2d-mag': qty(Math.hypot(RX, RY), 'm/s', { ideas: ['two-d'], prompt: 'The rider’s speed after?',
    traps: [tr(RX + RY, 'added-components', 'Use Pythagoras.'), tr(Math.hypot(TWO_D.v0.x, TWO_D.v0.y), 'velocities-before', 'Use the velocities after.')],
    hints: Hn('Pythagoras.', 'Square the two parts, add, then take the square root.', `√(${N(RX)}² + ${N2(RY)}²), in m/s.`), solution: `≈ ${Q(Math.hypot(RX, RY), 'm/s')}.` }),
  'co-2d-angle': qty(deg(Math.atan2(RY, RX)), '°', { ideas: ['two-d'], level: 'advanced', prompt: 'Its direction, degrees above horizontal?',
    traps: [tr(90 - deg(Math.atan2(RY, RX)), 'angle-from-other-axis'), tr(deg(Math.atan2(TWO_D.v0.y, TWO_D.v0.x)), 'velocities-before')],
    hints: Hn('tan θ = up ÷ forward.', `${N2(RY)} ÷ ${N(RX)}.`, 'tan⁻¹.'), solution: `≈ ${Q(deg(Math.atan2(RY, RX)), '°')}.` }),
  'kc-co-1': qty(recoil(60, 10, 3.0), 'm/s', { ideas: ['conservation'], level: 'beginner', prompt: 'On carts at rest: a 60 kg rider pulls a 10 kg bike, which rolls at 3.0 m/s. The rider’s velocity, positive in the bike’s direction?',
    traps: [tr(-3.0, 'same-speed'), tr(-3.0 * 60 / 10, 'mass-ratio-flipped')], hints: Hn('Total 0.', 'Bike 30 kg·m/s.', '−30 ÷ 60.'), solution: `${Q(recoil(60, 10, 3.0), 'm/s')}.` }),
  'kc-co-2': qty(KC2.before - KC2.after, 'J', { ideas: ['collision-types'], prompt: 'A 10 kg bike rising at 5.0 m/s and a 50 kg rider at 1.0 m/s; the legs catch it and they move together. Kinetic energy lost?',
    traps: [tr(KC2.after, 'after-not-lost'), tr(KC2.before, 'before-not-lost')],
    hints: Hn(`Together: ${N(KC2.p)} ÷ 60 = ${N(KC2.v)} m/s.`, `Before ${N(KC2.before)} J; after ${N(KC2.after)} J.`, 'Subtract.'), solution: `≈ ${Q(KC2.before - KC2.after, 'J')}.` }),
  'kc-co-3': choice('What’s conserved?', 'momentum in every case; kinetic energy only in an elastic one',
    [['kinetic energy in every case; momentum only in an elastic one', 'ke-conserved'], ['both, in every case', 'ke-conserved'], ['neither, when the bodies stick', 'momentum-lost']],
    { ideas: ['collision-types'], level: 'beginner', hints: Hn('Momentum: always, with no outside push.', 'Kinetic energy: sometimes.', 'When?'), solution: 'Momentum always; KE only in an elastic interaction.' })
});

// ================================================================ Lesson 4: Clear the Box
const CM_BACK = mR * SHIFT / M, VCM = (mB * AIRP.vB + mR * AIRP.vR) / M;
const L4 = {
  'cm-height': qty(YCM, 'm', { ideas: ['find-com'], level: 'beginner', prompt: `The rider (${mR} kg) has their center of mass ${N2(H.rider)} m up; the bike (${mB} kg) has its at ${N2(H.bike)} m (model values). The pair’s center of mass height?`,
    traps: [tr((H.rider + H.bike) / 2, 'simple-average', 'Weight each by its mass.'), tr(mR * H.rider + mB * H.bike, 'no-divide', 'Divide by the total mass.')],
    hints: Hn('Weighted average.', `${mR} × ${N2(H.rider)} + ${mB} × ${N2(H.bike)}.`, `÷ ${M}.`), solution: `${N(mR * H.rider + mB * H.bike)} ÷ ${M} ≈ ${Q(YCM, 'm')}.` }),
  'cm-back': qty(CM_BACK, 'm', { ideas: ['find-com'], prompt: `The rider shifts their body ${N2(SHIFT)} m back; the bike stays put. How far back does the pair’s center of mass move?`,
    traps: [tr(SHIFT, 'whole-shift', 'Only part of the mass moved.'), tr(SHIFT / 2, 'simple-average'), tr(mB * SHIFT / M, 'wrong-body', 'It’s the rider’s mass that moved.')],
    hints: Hn('Only the rider moved.', `Their share of the mass: ${mR} ÷ ${M}.`, `× ${N2(SHIFT)}.`), solution: `${mR} × ${N2(SHIFT)} ÷ ${M} ≈ ${Q(CM_BACK, 'm')}.` }),
  'cm-vel': qty(VCM, 'm/s', { ideas: ['com-motion'], prompt: `After the in-air pull: bike rising at ${N1(AIRP.vB)} m/s, rider at ${N(AIRP.vR)} m/s. The upward velocity of their center of mass?`,
    traps: [tr((AIRP.vB + AIRP.vR) / 2, 'averaged-velocities'), tr(AIRP.vB, 'one-part')],
    hints: Hn('v_cm = total p ÷ total m.', `${N(mB * AIRP.vB)} + ${N(mR * AIRP.vR)}.`, `÷ ${M}.`), solution: `${Q(VCM, 'm/s')}, unchanged.` }),
  'cm-after': choice(`Before the pull, the center of mass rose at ${N(AIRP.v0)} m/s. After it?`, `${N(AIRP.v0)} m/s up, the same as before the pull`,
    [[`${N1(AIRP.vB)} m/s up, the bike’s speed`, 'one-part'], [`${N(Number(AIRP.vR.toPrecision(3)))} m/s up, the rider’s speed`, 'one-part'], [`${N((AIRP.vB + AIRP.vR) / 2)} m/s up, the average`, 'averaged-velocities']],
    { ideas: ['com-motion'], level: 'beginner', hints: Hn('The pull is inside the system.', 'Total momentum is unchanged.', 'So is v_cm.'), solution: 'A push between rider and bike can’t change it.' }),
  'cm-force': choice('Which of these can change the path of the pair’s center of mass?', 'the ground pushing up on the wheels',
    [['the rider pulling up on the handlebars', 'internal-moves-com', 'That’s the rider pushing on their own bike: inside the system.'], ['the rider tucking their knees', 'internal-moves-com', 'That’s the rider pushing on their own bike: inside the system.'], ['the rider pushing the bike forward', 'internal-moves-com', 'That’s the rider pushing on their own bike: inside the system.']],
    { ideas: ['com-motion'], level: 'beginner', hints: Hn('Outside or inside?', 'Only outside forces count.', 'Which comes from outside the pair?'), solution: 'Only the ground (and gravity) act from outside.' }),
  'cm-peak-t': qty(AIR / 2, 's', { ideas: ['com-in-air'], level: 'beginner', prompt: `The hop’s airtime is ${N2(AIR)} s (F3), with takeoff and landing at the same height. Time to the center of mass’s peak?`,
    traps: [tr(AIR, 'full-flight', 'That’s up and down.')], hints: Hn('Up and down take equal times.', 'Half the airtime.', `${N2(AIR)} ÷ 2.`), solution: `${Q(AIR / 2, 's')}.` }),
  'cm-vup': qty(G * (AIR / 2), 'm/s', { ideas: ['com-in-air'], prompt: `Gravity slows the center of mass to 0 in ${N2(AIR / 2)} s. Its upward speed at takeoff?`,
    traps: [tr(G * AIR, 'full-flight'), tr((AIR / 2) / G, 'inverted-rate')], hints: Hn('v = g t.', 'Multiply g by the time to the peak.', `${N(G)} × ${N2(AIR / 2)}, in m/s.`), solution: `≈ ${Q(G * AIR / 2, 'm/s')}.` }),
  'cm-rise': qty(S.vUp ** 2 / (2 * G), 'm', { ideas: ['com-in-air'], prompt: 'How high does the center of mass rise?',
    traps: [tr(S.vUp ** 2 / G, 'no-two'), tr(S.vUp / (2 * G), 'no-square')], hints: Hn('h = v² ÷ 2g.', `${N(S.vUp)}².`, `÷ ${N(2 * G)}.`), solution: `${N(S.vUp ** 2)} ÷ ${N(2 * G)} ≈ ${Q(S.vUp ** 2 / (2 * G), 'm')}.` }),
  'cm-clear': qty(BOX - S.rise, 'm', { ideas: ['com-in-air'], level: 'advanced', tolerance: 0.002, prompt: `The box is ${N2(BOX)} m (F1). Using the center of mass’s rise you found, at least how much higher than that rise must the bike lift to clear the box?`,
    traps: [tr(S.rise, 'com-for-bike', 'That’s how far the center of mass rises.'), tr(BOX, 'whole-box', `The center of mass already gives ${N(S.rise)} m.`)],
    hints: Hn('The wheels start on the ground.', `They need ${N2(BOX)} m; the center of mass gives them its rise.`, `${N2(BOX)} − ${N(S.rise)}.`), solution: `${Q(BOX - S.rise, 'm')} more than the center of mass gives.` }),
  'cm-tuck': qty(TUCKED.bike, 'm', { ideas: ['com-motion'], level: 'advanced', prompt: `Before the peak, the rider pulls the bike ${N2(TUCK)} m closer to their body. The tuck can’t move the center of mass. How far does the bike rise relative to it?`,
    traps: [tr(TUCK, 'whole-shift', 'The body moves a little too.'), tr(TUCK / 2, 'simple-average'), tr(TUCKED.body, 'wrong-body', 'That’s how far the body drops.')],
    hints: Hn(`${mB} × (bike’s move) = ${mR} × (body’s move).`, `The two moves add to ${N2(TUCK)}.`, `Bike: ${N2(TUCK)} × ${mR} ÷ ${M}.`), solution: `≈ ${Q(TUCKED.bike, 'm')} up; the body drops ≈ ${Q(TUCKED.body, 'm')}.` }),
  'cm-in-air': choice('With the tuck, the pair’s center of mass follows…', 'the same parabola: the tuck moves the bike and the body about a center of mass that doesn’t change',
    [['a higher parabola: the tuck lifts everything', 'tuck-changes-path', 'Only gravity acts from outside in the air.'], ['a lower parabola: the tuck uses up energy', 'tuck-changes-path', 'Only gravity acts from outside in the air.'], ['a straight line, because the bike is pulled up', 'tuck-changes-path', 'Only gravity acts from outside in the air.']],
    { ideas: ['com-in-air'], level: 'beginner', hints: Hn('What acts from outside in the air?', 'Only gravity.', 'Set at takeoff.'), solution: 'One parabola; the parts move about it.' }),
  'kc-cm-1': qty(com([[60, 1.0], [12, 0.4]]), 'm', { ideas: ['find-com'], level: 'beginner', prompt: '60 kg at 1.0 m and 12 kg at 0.4 m. Center of mass height?',
    traps: [tr(0.7, 'simple-average'), tr(60 * 1.0 + 12 * 0.4, 'no-divide')], hints: Hn('A weighted average.', 'Multiply each mass by its height, add, then divide by the total mass.', '(60 × 1.0 + 12 × 0.4) ÷ 72, in m.'), solution: `${Q(com([[60, 1.0], [12, 0.4]]), 'm')}.` }),
  'kc-cm-2': qty(com([[20, 3.0], [80, 1.0]]), 'm/s', { ideas: ['com-motion'], level: 'beginner', prompt: '20 kg at 3.0 m/s and 80 kg at 1.0 m/s. Velocity of their center of mass?',
    traps: [tr(2.0, 'averaged-velocities'), tr(3.0, 'one-part')], hints: Hn('Total momentum ÷ total mass.', 'Multiply each mass by its velocity, add, then divide by the total mass.', '(20 × 3.0 + 80 × 1.0) ÷ 100, in m/s.'), solution: `${Q(com([[20, 3.0], [80, 1.0]]), 'm/s')}.` }),
  'kc-cm-3': choice('In the air, the center of mass of rider and bike follows…', 'one parabola, set at takeoff',
    [['a path that rises when the rider tucks', 'tuck-changes-path'], ['a path that follows the bike', 'tuck-changes-path'], ['a straight line', 'tuck-changes-path']],
    { ideas: ['com-in-air'], level: 'beginner', hints: Hn('Only gravity acts from outside.', 'Gravity alone makes a parabola.', 'When is it set?'), solution: 'One parabola, set at takeoff: only gravity acts from outside.' })
};

// ================================================================ practice (spec A6 §9; A10.1's spaces)
export const MO_IDS = ['p-mo-p'];
export function momentumPractice(n) {
  const [r, b, v] = pick(P_MO, n, 7), p = (r + b) * v;
  return arrange({
    brief: `A new pair: ${an(r)} ${r} kg rider on ${an(b)} ${b} kg bike at ${N1(v)} m/s.`,
    sheet: { pair: [r, b, v] },
    'p-mo-p': qty(p, 'kg·m/s', { ideas: ['momentum'], prompt: `${An(r)} ${r} kg rider on ${an(b)} ${b} kg bike at ${N1(v)} m/s. The pair’s momentum?`,
      traps: [tr(r * v, 'forgot-bike'), tr(0.5 * (r + b) * v * v, 'energy-for-momentum')], hints: Hn('Add the masses.', `${r} + ${b} = ${r + b} kg.`, `× ${N1(v)}.`), solution: `${r + b} × ${N1(v)} = ${Q(p, 'kg·m/s')}.` })
  }, 'v' + n);
}
export const IM_IDS = ['p-im-drop', 'p-im-force'];
export function landingPractice(n) {
  const [h] = pick(P_DROP, n, 5), [m, v, t] = pick(P_FORCE, n, 7), vh = fallSpeed(h, G), F = m * v / t;
  return arrange({
    brief: `A new drop of ${N2(h)} m, and a new stop: ${m} kg at ${N1(v)} m/s, stopped in ${N2(t)} s.`,
    sheet: { drop: [h], stop: [m, v, t] },
    'p-im-drop': qty(vh, 'm/s', { ideas: ['average-force'], prompt: `A drop of ${N2(h)} m, from rest. How fast is the pair moving down at touchdown?`,
      traps: [tr(2 * G * h, 'no-root'), tr(Math.sqrt(G * h), 'no-two')], hints: Hn('v = √(2gh).', `2 × ${N(G)} × ${N2(h)} = ${N(2 * G * h)}.`, 'Take the square root.'), solution: `√${N(2 * G * h)} ≈ ${Q(vh, 'm/s')}.` }),
    'p-im-force': qty(F, 'N', { ideas: ['average-force', 'interaction-time'], prompt: `${m} kg moving down at ${N1(v)} m/s is stopped in ${N2(t)} s. Average net force?`,
      traps: [tr(m * v * t, 'multiplied'), tr(m * v, 'impulse-for-force')], hints: Hn('Δp = m v.', `${m} × ${N1(v)} = ${N(m * v)} N·s.`, `÷ ${N2(t)} s.`), solution: `${N(m * v)} ÷ ${N2(t)} ≈ ${Q(F, 'N')}.` })
  }, 'v' + n);
}
export const CO_IDS = ['p-co-recoil'];
export function pullPractice(n) {
  const [r, b, u] = pick(P_RECOIL, n, 7), v = recoil(r, b, u);
  return arrange({
    brief: `A new pull on the carts: ${an(r)} ${r} kg rider and ${an(b)} ${b} kg bike; the bike rolls at ${N1(u)} m/s.`,
    sheet: { pull: [r, b, u] },
    'p-co-recoil': qty(v, 'm/s', { ideas: ['conservation'], prompt: `On the carts at rest, ${an(r)} ${r} kg rider pulls ${an(b)} ${b} kg bike, which rolls at ${N1(u)} m/s. The rider’s velocity, positive in the bike’s direction?`,
      traps: [tr(-u, 'same-speed'), tr(-u * r / b, 'mass-ratio-flipped'), tr(-v, 'sign', 'The rider moves the other way.')], hints: Hn('Total momentum: 0.', `Bike: ${b} × ${N1(u)} = ${N(b * u)} kg·m/s.`, `Rider: −${N(b * u)} ÷ ${r}.`), solution: `−${N(b * u)} ÷ ${r} ≈ ${Q(v, 'm/s')}.` })
  }, 'v' + n);
}
export const CM_IDS = ['p-cm-two'];
export function boxPractice(n) {
  const [r, h, b] = pick(P_CM, n, 7), y = com([[r, h], [b, H.bike]]);
  return arrange({
    brief: `A new pair: ${an(r)} ${r} kg rider with their center of mass at ${N2(h)} m, and ${an(b)} ${b} kg bike at ${N2(H.bike)} m.`,
    sheet: { pair: [r, h, b] },
    'p-cm-two': qty(y, 'm', { ideas: ['find-com'], prompt: `${An(r)} ${r} kg rider with their center of mass at ${N2(h)} m, and ${an(b)} ${b} kg bike with its at ${N2(H.bike)} m. The pair’s center of mass height?`,
      traps: [tr((h + H.bike) / 2, 'simple-average')], hints: Hn('Weighted average.', `${r} × ${N2(h)} + ${b} × ${N2(H.bike)} = ${N(r * h + b * H.bike)}.`, `÷ ${r + b}.`), solution: `${N(r * h + b * H.bike)} ÷ ${r + b} ≈ ${Q(y, 'm')}.` })
  }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Hop Report
const SAVED = `(Saved for your tutor and printed on the ${LAB_STORY.report}.)`;
export const WRITTEN = {
  'mo-write': { skills: ['momentum-vs-energy'], label: 'Why the bike gets the energy (Lesson 1)', prompt: `${LAB_STORY.first} asks: “When the rider and the bike push on each other, they get the same size of momentum. Why does the bike end up with most of the kinetic energy?” Explain with p = mv and KE = ½mv². Then reflect: where have you felt a light thing move a lot when you pushed against a heavy one? ${SAVED}`,
    sample: `A push between them gives each the same impulse the opposite way, so each gets the same size of Δp. Δv = J ÷ m, so the ${mB} kg bike’s speed changes ${N(mR / mB)} times as much as the ${mR} kg rider’s. Kinetic energy has v², so KE = p² ÷ 2m: with the same p, the smaller mass has the bigger energy, ${N(mR / mB)} times as much here. Pushing off a heavy wall on skates, I move and the wall doesn’t.` },
  'im-write': { skills: ['interaction-time'], label: 'Two ways to a softer landing (Lesson 2)', prompt: `${LAB_STORY.first} asks: “The study found the force rose with drop height, and that the forces go through both the suspension and the rider (F14). Using Δp and Δt, explain two ways a landing’s force can be lower for the same drop.” Then reflect: why can’t a study like this tell anyone how to land? ${SAVED}`,
    sample: 'The average force is F = Δp ÷ Δt. First, a longer stop: if the suspension and the rider’s legs spread the same Δp over more time, the force is smaller (half the time, twice the force). Second, less Δp: on a downslope only the part of the velocity into the ground has to be stopped, so Δp is much smaller than on flat ground. The study measured the peak forces of eight riders on one bike from three heights; it describes what they measured, not how anyone should land, and it says it doesn’t know how the force split between the bike and the rider.' },
  'co-write': { skills: ['conservation'], label: 'How a pull in the air works (Lesson 3)', prompt: `${LAB_STORY.first} asks: “In the air, nothing outside pushes the pair sideways, and gravity pulls both the same way. So how can pulling the bike up change anything?” Explain with conservation of momentum. Then reflect: the study says the bike moved up more than the body moved down (F6). Why does that fit? ${SAVED}`,
    sample: `The pull is a push between the rider and their own bike, inside the system, so the pair’s total momentum doesn’t change. Whatever upward momentum the bike gains, the rider’s body loses: after the pull the bike rises faster and the body slower. The total, and so the center of mass’s motion, stays the same. The bike is ${mB} kg and the rider ${mR} kg, so the same momentum change moves the light bike much more than the heavy body, which is what F6 saw.` },
  'cm-write': { skills: ['com-in-air'], label: 'How the bike clears the box (Lesson 4)', prompt: `${LAB_STORY.first} asks the lab’s question: “The center of mass rises less than the box. How did the bike clear ${an(N2(BOX))} ${N2(BOX)} m box?” Answer with the center of mass and the tuck. Then reflect: the study says the body’s move “must be done prior to the vertical peak” (F7). Why might timing matter? ${SAVED}`,
    sample: `At takeoff the center of mass’s path is set: in the air only gravity acts from outside, so it follows one parabola and rises ${N(S.rise)} m, less than the box. The rider can’t change that, but they can move the bike and their body about it. Pulling the bike closer moves the bike up and the body down; the light bike moves ${N(mR / mB)} times as far as the heavy body, so the bike gains about ${N(TUCKED.bike)} m and its wheels peak near ${N(TUCKED.bike + HOP.rise)} m, above the box. Timing matters because the bike has to be highest as it passes over the box, near the top of the hop.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'momentum', n: 1, title: 'Momentum and Impulse', short: 'Momentum and Impulse', minutes: '35', focus: 'Momentum and Impulse', badge: 'Momentum and Impulse', blurb: 'The momentum the test rider and the bike each carry into the hop, its direction at takeoff, the impulse of a push, and why equal momenta mean very unequal energies.', graded: Object.keys(L1) },
  { id: 'landing', n: 2, title: 'Impact Time and Force', short: 'Impact Time and Force', minutes: '35', focus: 'Impact Time and Force', badge: 'Impact Time and Force', blurb: 'Eight riders’ landings on force plates: the momentum the ground takes away, the average force over a stop, the area under a force–time graph, and what a downslope changes.', graded: Object.keys(L2) },
  { id: 'pull', n: 3, title: 'Conservation of Momentum', short: 'Conservation of Momentum', minutes: '35', focus: 'Conservation of Momentum', badge: 'Conservation of Momentum', blurb: 'Rider and bike pushing on each other, on the lab’s carts and in the air: conservation of momentum, the pull and the catch, and a push in two dimensions.', graded: Object.keys(L3) },
  { id: 'box', n: 4, title: 'Center of Mass', short: 'Center of Mass', minutes: '35', focus: 'Center of Mass', badge: 'Center of Mass', blurb: 'The pair’s center of mass, why pushes between rider and bike can’t move it, its parabola in the air, and how the bike clears a box the center of mass can’t.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  momentum: { ids: MO_IDS, questions: momentumPractice, count: P_MO.length, button: 'New pair', note: 'A new rider, bike and speed.' },
  landing: { ids: IM_IDS, questions: landingPractice, count: Math.max(P_DROP.length, P_FORCE.length), button: 'New drop and stop', note: 'A new drop height, and a new stop.' },
  pull: { ids: CO_IDS, questions: pullPractice, count: P_RECOIL.length, button: 'New pull', note: 'A new rider, bike and pull on the carts.' },
  box: { ids: CM_IDS, questions: boxPractice, count: P_CM.length, button: 'New pair, new middle', note: 'A new rider and bike.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-mo-p', 'f-mo-j', 'f-mo-ke', 'f-im-force', 'f-im-area', 'f-im-slope', 'f-co-recoil', 'f-co-lost', 'f-co-2d', 'f-cm-two', 'f-cm-vel', 'f-cm-rise'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-mo-p': ['momentum'], 'f-mo-j': ['impulse'], 'f-mo-ke': ['momentum-vs-energy'],
  'f-im-force': ['average-force'], 'f-im-area': ['force-time-graphs'], 'f-im-slope': ['landing-slope'],
  'f-co-recoil': ['conservation'], 'f-co-lost': ['collision-types'], 'f-co-2d': ['two-d'],
  'f-cm-two': ['find-com'], 'f-cm-vel': ['com-motion'], 'f-cm-rise': ['com-in-air']
};
const FINAL_LEVEL = { 'f-mo-p': 'beginner', 'f-mo-j': 'beginner', 'f-mo-ke': 'intermediate', 'f-im-force': 'intermediate', 'f-im-area': 'intermediate', 'f-im-slope': 'advanced', 'f-co-recoil': 'beginner', 'f-co-lost': 'intermediate', 'f-co-2d': 'advanced', 'f-cm-two': 'beginner', 'f-cm-vel': 'intermediate', 'f-cm-rise': 'intermediate' };
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { mo: 1, im: 2, co: 3, cm: 4 }[id.split('-')[1]]]));
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]].
export function finalKeys(X) {
  const [mr, mb, v] = X['f-mo-p'], [J, m] = X['f-mo-j'], [km, kv] = X['f-mo-ke'], [fm, fv, ft] = X['f-im-force'], [aF, at] = X['f-im-area'], [sx, sy, sa] = X['f-im-slope'];
  const [rr, rb, ru] = X['f-co-recoil'], [lb, lvb, lr, lvr] = X['f-co-lost'], [tm, tb, [vx0, vy0], [bx, by]] = X['f-co-2d'], [cm, ch, cb] = X['f-cm-two'], [vb, vvb, vr, vvr] = X['f-cm-vel'], t = X['f-cm-rise'];
  const lp = lb * lvb + lr * lvr, lk0 = ke(lb, lvb) + ke(lr, lvr), lk1 = ke(lb + lr, together(lp, lb + lr));
  const rx = riderAfter(tm, tb, vx0, bx), ry = riderAfter(tm, tb, vy0, by), slope = intoSlope(sx, sy, sa);
  return {
    'f-mo-p': [momentum(mr + mb, v), 'kg·m/s', [[momentum(mr, v), 'forgot-bike'], [ke(mr + mb, v), 'energy-for-momentum']]],
    'f-mo-j': [dv(J, m), 'm/s', [[J * m, 'multiplied'], [m / J, 'inverted-rate']]],
    'f-mo-ke': [ke(km, kv), 'J', [[momentum(km, kv), 'momentum-for-energy'], [km * kv * kv, 'no-half']]],
    'f-im-force': [avgForce(fm * fv, ft), 'N', [[fm * fv * ft, 'multiplied'], [fm * fv, 'impulse-for-force']]],
    'f-im-area': [triangleArea(aF, at), 'N·s', [[aF * at, 'rectangle-not-triangle'], [aF / at, 'divided']]],
    'f-im-slope': [slope.perp, 'm/s', [[sy, 'vertical-not-perpendicular'], [slope.along, 'along-not-perpendicular'], [slope.speed, 'whole-velocity']]],
    'f-co-recoil': [recoil(rr, rb, ru), 'm/s', [[-ru, 'same-speed'], [-ru * rr / rb, 'mass-ratio-flipped'], [-recoil(rr, rb, ru), 'sign']]],
    'f-co-lost': [lk0 - lk1, 'J', [[lk1, 'after-not-lost'], [lk0, 'before-not-lost']]],
    'f-co-2d': [Math.hypot(rx, ry), 'm/s', [[Math.abs(rx) + Math.abs(ry), 'added-components'], [Math.hypot(vx0, vy0), 'velocities-before']]],
    'f-cm-two': [com([[cm, ch], [cb, H.bike]]), 'm', [[(ch + H.bike) / 2, 'simple-average']]],
    'f-cm-vel': [com([[vb, vvb], [vr, vvr]]), 'm/s', [[(vvb + vvr) / 2, 'averaged-velocities'], [vvb, 'one-part']]],
    'f-cm-rise': [G * t * t / 8, 'm', [[G * t * t / 2, 'full-flight'], [G * t * t / 4, 'no-two']]]
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), U = id => Q(K[id][0], K[id][1]);
  const F = (id, prompt, hints, solution) => { const [v, unit, traps] = K[id]; return qty(v, unit, { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id], prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)) }); };
  const [mr, mb, v] = X['f-mo-p'], [J, m] = X['f-mo-j'], [km, kv] = X['f-mo-ke'], [fm, fv, ft] = X['f-im-force'], [aF, at] = X['f-im-area'], [sx, sy, sa] = X['f-im-slope'];
  const [rr, rb, ru] = X['f-co-recoil'], [lb, lvb, lr, lvr] = X['f-co-lost'], [tm, tb, [vx0, vy0], [bx, by]] = X['f-co-2d'], [cm, ch, cb] = X['f-cm-two'], [vb, vvb, vr, vvr] = X['f-cm-vel'], t = X['f-cm-rise'];
  const lp = lb * lvb + lr * lvr, lv = together(lp, lb + lr), rx = riderAfter(tm, tb, vx0, bx), ry = riderAfter(tm, tb, vy0, by);
  return arrange({
    brief: `Round ${X.id}: new riders, bikes and numbers for the ${LAB_STORY.lab}. Type each answer with its unit, to three significant figures where it isn’t exact. Where a positive direction is named, the sign is part of the answer.`,
    round: X,
    'f-mo-p': F('f-mo-p', `${An(mr)} ${mr} kg rider on ${an(mb)} ${mb} kg bike at ${N1(v)} m/s. The pair’s momentum?`, Hn('p = mv, with the whole pair.', `${mr} + ${mb} = ${mr + mb} kg.`, `× ${N1(v)}.`), `${mr + mb} × ${N1(v)} = ${U('f-mo-p')}.`),
    'f-mo-j': F('f-mo-j', `On the carts, ${an(J)} ${J} N·s pull on ${an(m)} ${m} kg bike at rest. Its speed after?`, Hn('Δv = J ÷ m.', 'The bike’s mass.', `${J} ÷ ${m}.`), `${J} ÷ ${m} = ${U('f-mo-j')}.`),
    'f-mo-ke': F('f-mo-ke', `${An(km)} ${km} kg bike at ${N1(kv)} m/s. Kinetic energy?`, Hn('KE = ½mv².', `${N1(kv)}² = ${N(kv * kv)}.`, `½ × ${km} × ${N(kv * kv)}.`), `½ × ${km} × ${N1(kv)}² = ${U('f-mo-ke')}.`),
    'f-im-force': F('f-im-force', `${fm} kg moving down at ${N1(fv)} m/s is stopped in ${N2(ft)} s. Average net force?`, Hn('Δp = m v.', `${fm} × ${N1(fv)} = ${N(fm * fv)} N·s.`, `÷ ${N2(ft)} s.`), `${N(fm * fv)} ÷ ${N2(ft)} ≈ ${U('f-im-force')}.`),
    'f-im-area': F('f-im-area', `A triangular F–t trace, peak ${aF} N, lasting ${N2(at)} s. Impulse?`, Hn('Impulse = area.', 'A triangle: ½ × base × height.', `½ × ${aF} × ${N2(at)}.`), `½ × ${aF} × ${N2(at)} = ${U('f-im-area')}.`),
    'f-im-slope': F('f-im-slope', `Touching down at ${N1(sx)} m/s forward and ${N1(sy)} m/s down on ${an(sa)} ${sa}° downslope. Velocity component into the ground?`, Hn('Split against the slope.', `Into the ground: v_down cos ${sa}° − v_fwd sin ${sa}°.`, `${N1(sy)} cos ${sa}° − ${N1(sx)} sin ${sa}°.`), `${N(sy * cosd(sa))} − ${N(sx * sind(sa))} ≈ ${U('f-im-slope')}.`),
    'f-co-recoil': F('f-co-recoil', `On carts at rest, ${an(rr)} ${rr} kg rider pulls ${an(rb)} ${rb} kg bike, which rolls at ${N1(ru)} m/s. Rider’s velocity, positive in the bike’s direction?`, Hn('Total momentum: 0.', `Bike: ${rb} × ${N1(ru)} = ${N(rb * ru)} kg·m/s.`, `Rider: −${N(rb * ru)} ÷ ${rr}.`), `−${N(rb * ru)} ÷ ${rr} = ${U('f-co-recoil')}.`),
    'f-co-lost': F('f-co-lost', `${An(lb)} ${lb} kg bike rising at ${N1(lvb)} m/s and ${an(lr)} ${lr} kg rider at ${N1(lvr)} m/s; the legs catch it. Kinetic energy lost?`, Hn(`Together: ${N(lp)} ÷ ${lb + lr} = ${N(lv)} m/s.`, `KE before ${N(ke(lb, lvb) + ke(lr, lvr))} J; after ${N(ke(lb + lr, lv))} J.`, 'Before − after.'), `${N(ke(lb, lvb) + ke(lr, lvr))} − ${N(ke(lb + lr, lv))} ≈ ${U('f-co-lost')}.`),
    'f-co-2d': F('f-co-2d', `${An(tm)} ${tm} kg rider and ${an(tb)} ${tb} kg bike move together at ${N1(vx0)} m/s forward and ${N1(vy0)} m/s up. The rider pushes the bike to ${N1(bx)} m/s forward and ${N1(-by)} m/s down. The rider’s speed after?`, Hn('Conserve forward and up momentum separately.', `Forward: (${tm + tb} × ${N1(vx0)} − ${tb} × ${N1(bx)}) ÷ ${tm} = ${N(rx)}; up: (${tm + tb} × ${N1(vy0)} + ${tb} × ${N1(-by)}) ÷ ${tm} = ${N(ry)}.`, 'Pythagoras.'), `√(${N(rx)}² + ${N(ry)}²) ≈ ${U('f-co-2d')}.`),
    'f-cm-two': F('f-cm-two', `${An(cm)} ${cm} kg rider with their center of mass at ${N2(ch)} m and ${an(cb)} ${cb} kg bike at ${N2(H.bike)} m. The pair’s center of mass height?`, Hn('Weighted average.', `${cm} × ${N2(ch)} + ${cb} × ${N2(H.bike)} = ${N(cm * ch + cb * H.bike)}.`, `÷ ${cm + cb}.`), `${N(cm * ch + cb * H.bike)} ÷ ${cm + cb} ≈ ${U('f-cm-two')}.`),
    'f-cm-vel': F('f-cm-vel', `${An(vb)} ${vb} kg bike rising at ${N1(vvb)} m/s and ${an(vr)} ${vr} kg rider at ${N1(vvr)} m/s. Velocity of their center of mass?`, Hn('Total momentum ÷ total mass.', `${N(vb * vvb)} + ${N(vr * vvr)} = ${N(vb * vvb + vr * vvr)}.`, `÷ ${vb + vr}.`), `${N(vb * vvb + vr * vvr)} ÷ ${vb + vr} ≈ ${U('f-cm-vel')}.`),
    'f-cm-rise': F('f-cm-rise', `A hop’s airtime is ${N2(t)} s, taking off and landing at the same height. How high does the center of mass rise?`, Hn('Time up = half the airtime.', `v_up = ${N(G)} × ${N2(t / 2)} = ${N(G * t / 2)} m/s.`, 'h = v² ÷ 2g.'), `${N(G * t / 2)}² ÷ ${N(2 * G)} ≈ ${U('f-cm-rise')}.`)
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

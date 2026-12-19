// Frame by Frame: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers are quantities (the kit's quantity
// ask type, lesson-kit/quantity.js): typed with a unit ("7.5 m/s"), accepted
// within ±1% (at least ±0.01) in any unit of the right kind; a bare number is
// explained and not counted, a unit of the wrong kind is marked wrong. Where a
// prompt names a positive direction, the sign is part of the answer.
// Practice sheets and the final's rounds are built from the same model
// functions with new numbers. Levels: Explore, Apply, Engineer (spec
// addendum 1; stored as beginner, intermediate, advanced). Each lesson also
// has an optional Engineer bench, and the unit an optional Engineer
// challenge (Clip 03); neither counts toward a lesson badge or the final. The tests
// (scripts/test-frame-by-frame.mjs) recompute every value. Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import { G, FPS, CREW, DROP, RUN, GATES, TAKEOFF, KNUCKLE, LAND_SLOPE, BRAKE, WALK, GLOVE, TOWER, AIR_FRAMES,
  DROPIN, V_TOP, GROUND, RUN_IN, S_TAKE, T_TAKE, GATE_T, GATE_FRAMES, sAt, STOP, DISTANCE, DISPLACEMENT, TRIP_T,
  RAMP, RUN_VEC, START_TO_LIP, RAMP_DEG, V_OUT, T_UP, AIR_T, PEAK, RANGE, LAND, V_LIP, DV, AIR_STEP_T, AIR_GAP,
  GLOVE_T, G_CLIP, GLOVE_V, TOWER_T, JUMP_LAB, V_LAND, LAND_DEG,
  FPS_SLOW, CABLE_V, BITE, REACT, ZONE, CLIP02, CLIP03, GATE_FAST, GATE_SLOW, SLOW_FRAMES, SLOW_FAST, SLOW_SLOW, SPREAD_240, SPREAD_30, FWD_STEP, FWD_V, V_480, CABLE_REL,
  V_AVG_RUN, T_AVG, DIFF, DIFF_S, DIFF_A, BITE_LOST, BITE_V, BITE_T, totalStop, REACT_D, REACT_D2, ZONE_A, ZONE_ROOTS, G_HIGH, G_LOW, DRONE_V, AVG_ACC, SLOPE_DEG, slopeParts,
  C2_TPEAK, C2_VY, C2_V, C2_OUT, C2_LAND, C2_LEVEL, OUT_60, AIR_60, PEAK_60, RANGE_45, C3_STEP, C3_S, C3_A, C3_V, C3_OUT, C3_PEAK, C3_LAND, C3_V_LAND, C3_STOP, solve, launch, timeToPeak, peakHeight, airtime, range, stoppingDistance, fallTime, frameTime, equationFor, EQUATIONS,
  vec, mag, below, fromPolar, N, Q, R, pick, P_GATE, P_ACC, P_AREA, P_STOP, P_FALL, P_COMP, P_SUM, P_FLIGHT, P_DROP, ROUNDS } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
// Units and symbols a screen reader hears as words; the symbols stay on screen.
const WORDS = [['m/s²', ' metres per second squared'], ['m/s^2', ' metres per second squared'], ['km/h', ' kilometres per hour'], ['m/s', ' metres per second'], ['ft/s²', ' feet per second squared'],
  ['v₀', 'v nought'], ['vₓ', 'v x'], ['v_y', 'v y'], ['t_up', 't up'], ['Δx', 'change in x'], ['Δs', 'change in s'], ['Δt', 'change in t'], ['Δv', 'change in v'], ['Δy', 'change in y'],
  ['tan⁻¹', 'inverse tan'], ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to ']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?ft\b/g, '$1 feet').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Explore', intermediate: 'Apply', advanced: 'Engineer' };
// The level switch (spec addendum 1, A1): the student's level only decides which panels start open.
export const LEVELS = [
  { id: 'explore', name: 'Explore', text: 'New to physics? “In plain words” and the key words open in every lesson.' },
  { id: 'apply', name: 'Apply', text: 'The standard lesson. The extra panels stay folded; open any of them.' },
  { id: 'engineer', name: 'Engineer', text: 'More mathematical depth: “Go deeper” and the Engineer bench open in every lesson, then the Engineer challenge.' }
];
const H = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'frames-inverted': 'Divides 240 by the frame count', 'frames-as-seconds': 'Treats a frame count as seconds', multiplied: 'Multiplies where the rate divides', 'inverted-rate': 'Divides the wrong way round',
  'position-over-time': 'Uses a position ÷ a clock time from the start, not a change over a change', 'endpoint-position': 'Gives a position for a velocity', 'average-not-instant': 'Gives an average when asked for an instant',
  'sign-dropped': 'Leaves out a negative sign', 'sign-unchanged': 'Keeps a sign after flipping the positive direction', 'sign-flip': 'Gives the wrong sign',
  'displacement-for-distance': 'Gives displacement for distance', 'distance-for-displacement': 'Gives distance for displacement', 'speed-for-velocity': 'Gives average speed for average velocity', 'one-leg': 'Uses only one part of the trip’s time',
  'chord-not-tangent': 'Uses a chord’s slope for the velocity at an instant', 'read-time-axis': 'Reads the time for the velocity', 'read-position': 'Reads the position for the velocity', 'height-not-slope': 'Gives a graph’s height for its slope',
  'no-half': 'Forgets a ½ (triangle area, ½at²)', 'slope-not-area': 'Gives the slope when asked for the area', 'rectangle-not-triangle': 'Uses the top speed for the whole time', 'one-piece': 'Leaves a piece out of an area or a sum', 'wrong-graph': 'Picks a graph of the wrong shape',
  'wrong-equation': 'Picks an equation that needs an unknown', 'distance-for-velocity': 'Gives a distance for a velocity', 'velocity-for-distance': 'Gives a velocity for a distance', 'forgot-2a': 'Divides v² by a, not 2a',
  'time-for-distance': 'Gives the time (v ÷ a, or a fall time) for a distance', 'linear-in-v': 'Thinks stopping distance grows in step with speed', cubed: 'Over-scales (× 8)', 'no-two': 'Leaves out a 2 (g = 2h/t², t = √(2h/g), peak v_y²/2g)',
  'no-sqrt': 'Forgets the square root', 'v-not-a': 'Divides distance by time for an acceleration', 'average-speed': 'Gives the average speed of a fall for its final speed', 'g-is-speed': 'Treats g as a speed',
  'one-stage': 'Answers one stage of a two-stage run', 'a-not-v': 'Gives at for v, forgetting v₀', 'scalar-for-vector': 'Calls a scalar a vector', 'vector-for-scalar': 'Calls a vector a scalar', 'wrong-quantity': 'Names the wrong kind of quantity',
  'sin-cos-swap': 'Swaps sine and cosine', 'magnitude-for-component': 'Gives the vector’s size for a component', 'added-magnitudes': 'Adds the sizes of vectors pointing different ways', 'added-components': 'Adds components for a magnitude',
  'angle-from-vertical': 'Measures the angle from the wrong axis', 'speed-not-velocity': 'Says no change in velocity because the speed matches', 'half-change': 'Halves a change in velocity',
  'motion-needs-force': 'Thinks the across speed changes in the air', 'horizontal-sets-time': 'Lets the across speed set the fall time', 'heavier-falls-faster': 'Thinks one object falls faster',
  'half-flight': 'Stops at the peak', 'full-flight': 'Gives the whole flight for the time up', 'speed-not-component': 'Uses the takeoff speed for a component', 'no-gravity': 'Ignores gravity slowing the rise',
  'height-for-distance': 'Gives a height for a distance across', 'range-not-margin': 'Gives the range for the margin', 'level-landing': 'Assumes a level landing on a slope', 'knuckle-not-landing': 'Gives the knuckle for the touchdown',
  'range-linear-in-v': 'Thinks range grows in step with speed', 'higher-is-farther': 'Thinks a steeper takeoff always goes further', 'wrong-unit': 'Types a unit of the wrong kind',
  // Engineer level (spec addendum 1, A8)
  'nominal-only': 'Gives the measured value when asked for its range', 'fps-ignored': 'Keeps the old frame rate', 'one-side': 'Gives only one side of a range',
  'centred-answer': 'Gives the centred estimate when asked for a forward one', 'no-divide-dt': 'Stops before dividing by the time step', 'interval-size': 'Thinks a longer interval explains the centred result',
  'measurement-not-method': 'Blames measurement for a method’s error', 'always-exact': 'Thinks centred differences are always exact', 'added-velocities': 'Adds velocities when finding a relative velocity',
  'ground-frame': 'Gives the ground’s view when asked for another frame’s', 'midpoint-time': 'Assumes the average velocity happens at the middle time', 'velocity-for-time': 'Gives a velocity for a time',
  'dt-not-squared': 'Divides a second difference by Δt, not Δt²', 'velocity-for-acceleration': 'Gives a velocity for an acceleration', 'change-for-velocity': 'Gives a change in velocity for the velocity',
  'instant-brakes': 'Ignores the time brakes take to bite', 'no-reaction': 'Leaves out the reaction distance', 'all-squared': 'Scales the reaction distance by v² too',
  'distance-for-acceleration': 'Gives a distance for an acceleration', 'later-root': 'Keeps the root the model doesn’t cover', 'no-accel': 'Ignores the acceleration over a stretch', 'stop-time': 'Gives the stopping time for another time',
  'change-for-acceleration': 'Gives Δv for an acceleration', 'same-speed': 'Thinks the touchdown speed equals the takeoff speed', 'same-angle': 'Thinks the touchdown angle equals the takeoff angle',
  'flat-not-slope': 'Uses the vertical part when asked for the part into a slope', 'clip-01-answer': 'Reuses Clip 01’s answer for another clip or angle', 'same-airtime': 'Thinks a steeper lip keeps the same airtime',
  'same-peak': 'Thinks a steeper lip keeps the same peak'
};
export const ENGINEER_CODES = ['nominal-only', 'fps-ignored', 'one-side', 'centred-answer', 'no-divide-dt', 'interval-size', 'measurement-not-method', 'always-exact', 'added-velocities', 'ground-frame',
  'midpoint-time', 'velocity-for-time', 'dt-not-squared', 'velocity-for-acceleration', 'change-for-velocity', 'instant-brakes', 'no-reaction', 'all-squared', 'distance-for-acceleration', 'later-root',
  'no-accel', 'stop-time', 'change-for-acceleration', 'same-speed', 'same-angle', 'flat-not-slope', 'clip-01-answer', 'same-airtime', 'same-peak'];
// The A8 feedback, used where A7 gives a trap only its code.
export const FEEDBACK = {
  'frames-inverted': 'Time = frames ÷ 240.', 'frames-as-seconds': 'Turn frames into seconds first.', multiplied: 'A rate is one quantity divided by another.', 'inverted-rate': 'Velocity is distance ÷ time; acceleration is velocity ÷ time.',
  'position-over-time': 'Use Δs ÷ Δt, the change over the interval.', 'sign-dropped': 'Check the positive direction: is it pointing the other way?', 'sign-flip': 'Which way did it end up, compared with your positive direction?',
  'distance-for-displacement': 'Displacement is where you ended up, from where you started.', 'displacement-for-distance': 'Distance counts every bit of travel.', 'height-not-slope': 'Acceleration is the slope of v–t.',
  'no-half': 'A triangle is half the rectangle; Δx = ½at² from rest.', 'slope-not-area': 'Displacement is the area under v–t.', 'rectangle-not-triangle': 'Split the area: triangle while speeding up.', 'one-piece': 'Add every piece.',
  'wrong-graph': 'Match the slope: curve, line or level.', 'forgot-2a': 'Stopping distance is v² ÷ 2a.', 'time-for-distance': 'That’s a time. Use the distance equation.', 'no-two': 'Check the equation’s 2.', 'no-sqrt': 'That’s t². Take the square root.',
  'one-stage': 'Carry the speed on, and add both stages.', 'a-not-v': 'v = v₀ + at.', 'sin-cos-swap': 'cos goes with the side next to the angle.', 'magnitude-for-component': 'A component is one leg of the triangle.', 'added-components': 'Use Pythagoras.',
  'angle-from-vertical': 'Measure from the horizontal.', 'half-flight': 'Up and back down: double it.', 'full-flight': 'At the peak, v_y = 0: halfway.', 'speed-not-component': 'Split the speed into components first.', 'no-gravity': 'v_y changes by g every second.',
  'height-for-distance': 'Across = vₓ × time.', 'horizontal-sets-time': 'The fall time comes from the height.', 'heavier-falls-faster': 'Everything falls with the same g in the model.', 'wrong-quantity': 'Check the unit.', 'motion-needs-force': 'In the model, nothing acts across.',
  // The rest of A8's fixes, word for word.
  'endpoint-position': 'Subtract the starting position, then divide by the time.', 'average-not-instant': 'Use a short interval centred on the instant.', 'sign-unchanged': 'A new positive direction flips every sign.',
  'speed-for-velocity': 'Velocity uses displacement.', 'one-leg': 'Use the whole trip.', 'chord-not-tangent': 'The tangent’s slope is the velocity at that instant.', 'read-time-axis': 'Read across to the velocity axis.',
  'read-position': 'Use the v–t graph.', 'wrong-equation': 'Use the equation without the quantity you don’t know.', 'distance-for-velocity': 'Use v = v₀ + at, or divide by the time.', 'velocity-for-distance': 'Use Δx = v₀t + ½at².',
  'linear-in-v': 'Speed is squared: double it, × 4.', cubed: 'Squared: × 4.', 'v-not-a': 'Divide by t².', 'average-speed': 'It speeds up the whole way: v = gt.', 'g-is-speed': 'g is how fast the speed changes.',
  'scalar-for-vector': 'Does it need a direction?', 'vector-for-scalar': 'It has a direction, so it’s a vector.', 'added-magnitudes': 'Add components.', 'speed-not-velocity': 'Direction counts: subtract the vectors.',
  'half-change': 'From +3.75 to −3.75 is 7.5.', 'range-not-margin': 'Subtract the deck.', 'level-landing': 'Find where the path meets the slope.', 'knuckle-not-landing': 'That’s where the slope starts.',
  'range-linear-in-v': 'Airtime grows too: range × 4.', 'higher-is-farther': 'Range depends on sin 2θ.',
  // Engineer level (spec addendum 1, A8, word for word)
  'nominal-only': 'Use the counts one frame either side.', 'fps-ignored': 'Redo it with the new frames per second.', 'one-side': 'Subtract the smallest from the largest.',
  'centred-answer': 'Use only the frames named.', 'no-divide-dt': 'Divide by Δt (or Δt²).', 'interval-size': 'Where the interval sits matters, not its length.', 'measurement-not-method': 'It’s the method.',
  'always-exact': 'Only for constant acceleration.', 'added-velocities': 'Subtract the watcher’s velocity.', 'ground-frame': 'Subtract the watcher’s velocity.', 'midpoint-time': 'Solve for when v equals the average.',
  'velocity-for-time': 'When does it happen?', 'dt-not-squared': 'Divide by Δt².', 'velocity-for-acceleration': 'That’s a velocity.', 'change-for-velocity': 'Subtract it from the starting velocity.',
  'instant-brakes': 'Use the a–t graph’s real shape.', 'no-reaction': 'Add the distance before braking.', 'all-squared': 'Only the braking part goes with v².', 'distance-for-acceleration': 'That’s a distance.',
  'later-root': 'Take the root that fits the motion.', 'no-accel': 'The speed is changing.', 'stop-time': 'That’s the time to stop.', 'change-for-acceleration': 'Divide by the time.',
  'same-speed': 'They land lower, so faster.', 'same-angle': 'That’s only true at lip height.', 'flat-not-slope': 'Use the slope’s own axes.', 'clip-01-answer': 'Use this clip’s numbers.',
  'same-airtime': 'More of the speed goes up.', 'same-peak': 'v_y is bigger at 60°.'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  rates: { label: 'Rates and frames', codes: ['frames-inverted', 'frames-as-seconds', 'multiplied', 'inverted-rate', 'position-over-time', 'endpoint-position', 'average-not-instant', 'one-leg', 'speed-for-velocity'] },
  signs: { label: 'Signs and directions', codes: ['sign', 'sign-dropped', 'sign-unchanged', 'sign-flip', 'distance-for-displacement', 'displacement-for-distance'] },
  graphs: { label: 'Graphs', codes: ['chord-not-tangent', 'read-time-axis', 'read-position', 'height-not-slope', 'no-half', 'slope-not-area', 'rectangle-not-triangle', 'wrong-graph'] },
  equations: { label: 'Equations', codes: ['wrong-equation', 'distance-for-velocity', 'velocity-for-distance', 'forgot-2a', 'time-for-distance', 'linear-in-v', 'cubed', 'no-two', 'no-sqrt', 'v-not-a', 'average-speed', 'g-is-speed', 'one-stage', 'a-not-v'] },
  vectors: { label: 'Vectors', codes: ['scalar-for-vector', 'vector-for-scalar', 'wrong-quantity', 'sin-cos-swap', 'magnitude-for-component', 'added-magnitudes', 'added-components', 'angle-from-vertical', 'speed-not-velocity', 'half-change', 'one-piece'] },
  projectiles: { label: 'Projectiles', codes: ['motion-needs-force', 'horizontal-sets-time', 'heavier-falls-faster', 'half-flight', 'full-flight', 'speed-not-component', 'no-gravity', 'height-for-distance', 'range-not-margin', 'level-landing', 'knuckle-not-landing', 'range-linear-in-v', 'higher-is-farther'] },
  units: { label: 'Units', codes: ['wrong-unit'] },
  engineer: { label: 'Engineer bench', codes: ENGINEER_CODES }
};

// ---------------------------------------------------------------- question builders
const EXPECT = { 's': 'a time, e.g. 0.40 s', 'm': 'a length, e.g. 6.10 m', 'm/s': 'a speed, e.g. 7.5 m/s', 'm/s²': 'an acceleration, e.g. 2.5 m/s²', '°': 'an angle, e.g. 18.4°' };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
const field = (id, label, v, unit, traps = []) => ({ id, label, answer: v, unit, tolerance: windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) });
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution, fig })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) };
}
// Several boxes on one question (practice sheets): fields [[id, label, value, unit, traps]].
function qtys(fields, o) { return { type: 'quantity', level: 'intermediate', ...o, fields: fields.map(f => field(...f)) }; }
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, code, feedback] wrongs.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder, fig: o.fig,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if ((x.type !== 'choice' && x.type !== 'multi') || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 22 skills (spec A2)
// Two topics share the skill name "components", so the projectile one is tracked as launch-components.
export const TOPICS = {
  'phys1.kinematics': ['distance-displacement', 'average-velocity', 'instantaneous-velocity', 'acceleration', 'reference-frames'],
  'phys1.motion-graphs': ['read-xt', 'read-vt', 'area-displacement', 'sketch-graphs'],
  'phys1.accelerated-motion': ['kinematic-equations', 'stopping-distance', 'free-fall', 'multi-stage'],
  'phys1.vectors': ['scalars-vectors', 'components', 'add-vectors', 'resultant'],
  'phys1.projectile-motion': ['launch-components', 'independence', 'flight', 'predict-landing', 'launch-variables']
};
const SKILL_NAME = { 'launch-components': 'components' };
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + (SKILL_NAME[idea] || idea))[0];
export const IDEAS = {
  'distance-displacement': 'Distance and displacement', 'average-velocity': 'Average velocity', 'instantaneous-velocity': 'Instantaneous velocity', acceleration: 'Acceleration', 'reference-frames': 'Reference frames and signs',
  'read-xt': 'Reading x–t graphs', 'read-vt': 'Reading v–t graphs', 'area-displacement': 'Area under v–t', 'sketch-graphs': 'Matching motion graphs',
  'kinematic-equations': 'The constant-acceleration equations', 'stopping-distance': 'Stopping distance', 'free-fall': 'Free fall', 'multi-stage': 'Two-stage motion',
  'scalars-vectors': 'Scalars and vectors', components: 'Vector components', 'add-vectors': 'Adding and subtracting vectors', resultant: 'Resultants',
  'launch-components': 'Takeoff components', independence: 'Independence of x and y', flight: 'Airtime, peak and range', 'predict-landing': 'Predicting the landing', 'launch-variables': 'Speed and angle'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'frames', name: 'Motion in One Dimension', ideas: TOPICS['phys1.kinematics'] },
  { id: 'graphs', name: 'Motion Graphs', ideas: TOPICS['phys1.motion-graphs'] },
  { id: 'brakes', name: 'Constant Acceleration and Free Fall', ideas: TOPICS['phys1.accelerated-motion'] },
  { id: 'vectors', name: 'Vectors', ideas: TOPICS['phys1.vectors'] },
  { id: 'air', name: 'Projectile Motion', ideas: TOPICS['phys1.projectile-motion'] }
];

// ================================================================ Lesson 1: Frame Count
const s1 = sAt(1), s2 = sAt(2), s19 = sAt(1.9), s21 = sAt(2.1);
const ACC = solve({ v0: 0, v: V_TOP, t: DROP.t }).a, BRAKE_A = solve({ v0: V_TOP, v: 0, t: STOP.t }).a;
const kcM3 = solve({ v0: 6, v: 0, t: 1.5 }).a;
const L1 = {
  'm-frames': qty(frameTime(GATE_FRAMES, FPS), 's', { ideas: ['average-velocity'], level: 'beginner', prompt: `The rider crosses the two run-in gates ${GATE_FRAMES} frames apart. The clip is ${FPS} frames per second. How long is that?`,
    traps: [tr(FPS / GATE_FRAMES, 'frames-inverted', `That’s ${FPS} ÷ ${GATE_FRAMES}. Divide the frames by ${FPS}.`), tr(GATE_FRAMES, 'frames-as-seconds', `${GATE_FRAMES} is a frame count, not seconds.`)],
    hints: H('Frames ÷ frames per second.', `${GATE_FRAMES} ÷ ${FPS}.`, 'In seconds.'), solution: `${GATE_FRAMES} ÷ ${FPS} = ${Q(GATE_T, 's')}.` }),
  'm-gate': qty(GATES.d / GATE_T, 'm/s', { ideas: ['average-velocity'], level: 'beginner', prompt: `The gates are ${N(GATES.d)} m apart, crossed ${N(GATE_T)} s apart. The rider’s average velocity, positive forward?`,
    traps: [tr(GATES.d * GATE_T, 'multiplied', 'Divide the distance by the time.'), tr(GATE_T / GATES.d, 'inverted-rate', 'That’s time ÷ distance: s per m, not m/s.')],
    hints: H('Displacement ÷ time.', `${N(GATES.d)} ÷ ${N(GATE_T)}.`, 'Forward is positive.'), solution: `${N(GATES.d)} m ÷ ${N(GATE_T)} s = +${Q(V_TOP, 'm/s')}. The frames and the gates agree.` }),
  'm-avg': qty((s2 - s1) / (2 - 1), 'm/s', { ideas: ['average-velocity'], fig: 'frames', prompt: `From the frame table: s = ${N(s1)} m at frame 240 (1.0 s) and ${N(s2)} m at frame 480 (2.0 s). Average velocity between them?`,
    traps: [tr(s2 / 2, 'position-over-time', `That’s ${N(s2)} ÷ 2.0, from the start. Use the change in position over the change in time.`), tr(s2, 'endpoint-position', `${N(s2)} m is a position. Subtract the starting position.`)],
    hints: H('Change in position.', 'Change in time.', 'Divide.'), solution: `(${N(s2)} − ${N(s1)}) ÷ (2.0 − 1.0) = ${Q(s2 - s1, 'm/s')}.` }),
  'm-inst': qty((s21 - s19) / 0.2, 'm/s', { ideas: ['instantaneous-velocity'], fig: 'frames', prompt: `The frames either side of frame 480: s = ${R(s19, 4)} m at frame 456 (1.9 s) and ${R(s21, 4)} m at frame 504 (2.1 s). Estimate the velocity at frame 480.`,
    traps: [tr(s2 / 2, 'position-over-time', `Use the change in position over the change in time, not ${N(s2)} ÷ 2.0.`), tr(s2 - s1, 'average-not-instant', 'That’s the average over the whole second before. Use the frames close on either side.')],
    hints: H('A short interval centred on frame 480.', `Δs = ${N(s21 - s19)} m.`, 'Δt = 0.2 s.'), solution: `${N(s21 - s19)} m ÷ 0.20 s = ${Q((s21 - s19) / 0.2, 'm/s')}.` }),
  'm-inst-choice': choice('Which is an instantaneous velocity?', 'The speedometer reading at frame 480, direction forward',
    [[`The gates’ ${N(V_TOP)} m/s`, 'average-not-instant', 'That’s averaged over an interval.'], [`The run to the lip’s ${N(S_TAKE)} m ÷ ${N(T_TAKE)} s`, 'average-not-instant', 'That’s averaged over an interval.'], [`The stop’s ${N(STOP.dx)} m ÷ ${N(STOP.t)} s`, 'average-not-instant', 'That’s averaged over an interval.']],
    { ideas: ['instantaneous-velocity'], level: 'beginner', hints: H('“Instantaneous” means at one instant.', 'Which isn’t an average over an interval?', 'A reading at one frame.'), solution: 'Only a reading at one moment is instantaneous; the other three are averages over an interval.' }),
  'm-acc': qty(ACC, 'm/s²', { ideas: ['acceleration'], level: 'beginner', prompt: `The rider goes from rest to ${N(V_TOP)} m/s in the drop-in’s ${N(DROP.t)} s. Acceleration?`,
    traps: [tr(V_TOP * DROP.t, 'multiplied', 'Divide the change in velocity by the time.'), tr(DROP.t / V_TOP, 'inverted-rate', 'That’s time ÷ velocity.')],
    hints: H('Change in velocity ÷ time.', `${N(V_TOP)} − 0.`, `÷ ${N(DROP.t)}.`), solution: `(${N(V_TOP)} − 0) ÷ ${N(DROP.t)} = ${Q(ACC, 'm/s²')}.` }),
  'm-brake-acc': qty(BRAKE_A, 'm/s²', { ideas: ['acceleration'], prompt: `On the run-out the rider brakes from ${N(V_TOP)} m/s to rest in ${N(STOP.t)} s. Positive is forward. Acceleration?`,
    traps: [tr(-BRAKE_A, 'sign-dropped', 'The velocity is getting smaller in the positive direction, so a is negative.'), tr(-V_TOP * STOP.t, 'multiplied', 'Divide by the time.')],
    hints: H('(v − v₀) ÷ t.', `v = 0, v₀ = ${N(V_TOP)}.`, 'Slowing while moving forward: negative.'), solution: `(0 − ${N(V_TOP)}) ÷ ${N(STOP.t)} = ${Q(BRAKE_A, 'm/s²')}.` }),
  'm-frame': choice('Positive is forward (downhill along the trail). While braking on the run-out, what are the signs of the velocity and the acceleration?', 'v +, a −',
    [['v +, a +', 'sign-dropped', 'Braking points backward.'], ['v −, a −', 'sign-flip', 'The rider still moves forward.'], ['v −, a +', 'sign-flip', 'The rider still moves forward.']],
    { ideas: ['reference-frames'], level: 'beginner', keepOrder: true, hints: H('Which way is the rider moving?', 'Is the velocity growing or shrinking?', 'Shrinking in the positive direction.'), solution: 'Moving forward, so v is positive; slowing, so a points backward: negative.' }),
  'm-flip': qty(-BRAKE_A, 'm/s²', { ideas: ['reference-frames'], prompt: `${CREW.coach} redraws the run-out with positive pointing uphill (backward). What’s the braking acceleration now?`,
    traps: [tr(BRAKE_A, 'sign-unchanged', 'The direction you call positive changed, so the sign changes too.')],
    hints: H('The motion is the same.', 'Every sign flips.', `Was ${N(BRAKE_A)}.`), solution: `Flipping the positive direction flips the sign: +${Q(-BRAKE_A, 'm/s²')}.` }),
  'm-distance': qty(DISTANCE, 'm', { ideas: ['distance-displacement'], level: 'beginner', prompt: `From the brake marker the rider stops ${N(STOP.dx)} m further on, then walks the bike ${N(WALK.d)} m back. Distance travelled from the marker?`,
    traps: [tr(DISPLACEMENT, 'displacement-for-distance', 'That’s the displacement. Distance counts the walk back too.')],
    hints: H('Distance adds every bit of travel.', `Forward ${N(STOP.dx)}, back ${N(WALK.d)}.`, 'Add them.'), solution: `${N(STOP.dx)} + ${N(WALK.d)} = ${Q(DISTANCE, 'm')}.` }),
  'm-displacement': qty(DISPLACEMENT, 'm', { ideas: ['distance-displacement'], level: 'beginner', prompt: 'Same trip, positive forward. Displacement from the marker?',
    traps: [tr(DISTANCE, 'distance-for-displacement', 'That’s the distance. Displacement is where you ended up.'), tr(-DISPLACEMENT, 'sign-flip', 'The rider ends up forward of the marker.')],
    hints: H('Final position − starting position.', `Ends ${N(STOP.dx)} − ${N(WALK.d)} from the marker.`, 'Forward of it: positive.'), solution: `${N(STOP.dx)} − ${N(WALK.d)} = +${Q(DISPLACEMENT, 'm')}.` }),
  'm-roundtrip': qty(DISPLACEMENT / TRIP_T, 'm/s', { ideas: ['distance-displacement'], level: 'advanced', prompt: `The braking took ${N(STOP.t)} s and the walk back ${N(WALK.t)} s. Average velocity over the whole ${N(TRIP_T)} s, positive forward?`,
    traps: [tr(DISTANCE / TRIP_T, 'speed-for-velocity', 'That’s the average speed: distance ÷ time. Velocity uses displacement.'), tr(DISPLACEMENT / STOP.t, 'one-leg', `Use the whole trip’s time, ${N(TRIP_T)} s.`)],
    hints: H('Velocity uses displacement.', `+${N(DISPLACEMENT)} m.`, `÷ ${N(TRIP_T)} s.`), solution: `${N(DISPLACEMENT)} ÷ ${N(TRIP_T)} = +${Q(DISPLACEMENT / TRIP_T, 'm/s')} (the average speed is ${N(DISTANCE)} ÷ ${N(TRIP_T)} = ${Q(DISTANCE / TRIP_T, 'm/s')}).` }),
  'kc-m-1': qty(frameTime(48, FPS), 's', { ideas: ['average-velocity'], level: 'beginner', prompt: `48 frames at ${FPS} frames per second is how long?`,
    traps: [tr(FPS / 48, 'frames-inverted'), tr(48, 'frames-as-seconds')], hints: H('Divide.', `48 ÷ ${FPS}.`, 'Seconds.'), solution: `48 ÷ ${FPS} = ${Q(48 / FPS, 's')}.` }),
  'kc-m-2': qty(GATES.d / 0.6, 'm/s', { ideas: ['average-velocity'], level: 'beginner', prompt: `A slower rider takes 0.60 s between the gates, ${N(GATES.d)} m apart. Average velocity, positive forward?`,
    traps: [tr(GATES.d * 0.6, 'multiplied'), tr(0.6 / GATES.d, 'inverted-rate')], hints: H('Displacement ÷ time.', `${N(GATES.d)} ÷ 0.60.`, 'Forward.'), solution: `${N(GATES.d)} ÷ 0.60 = +${Q(GATES.d / 0.6, 'm/s')}.` }),
  'kc-m-3': qty(kcM3, 'm/s²', { ideas: ['acceleration'], prompt: 'A rider brakes from 6.0 m/s to rest in 1.5 s, positive forward. Acceleration?',
    traps: [tr(-kcM3, 'sign-dropped'), tr(-6 * 1.5, 'multiplied')], hints: H('(v − v₀) ÷ t.', '(0 − 6.0) ÷ 1.5.', 'Negative.'), solution: `(0 − 6.0) ÷ 1.5 = ${Q(kcM3, 'm/s²')}.` }),
  'kc-m-4': choice(`Which pair is distance and displacement for “${N(STOP.dx)} m forward, then ${N(WALK.d)} m back”?`, `${N(DISTANCE)} m and +${N(DISPLACEMENT)} m`,
    [[`${N(DISPLACEMENT)} m and +${N(DISTANCE)} m`, 'distance-for-displacement', 'Those are swapped: distance counts all the travel.'], [`${N(DISTANCE)} m and +${N(DISTANCE)} m`, 'distance-for-displacement'], [`${N(DISPLACEMENT)} m and +${N(DISPLACEMENT)} m`, 'displacement-for-distance']],
    { ideas: ['distance-displacement'], level: 'beginner', hints: H('Distance adds all travel.', 'Displacement is the change in position.', 'One of each.'), solution: `Distance ${N(DISTANCE)} m; displacement +${N(DISPLACEMENT)} m.` })
};

export const M_IDS = ['p-m-gate', 'p-m-acc'];
export function framesPractice(n) {
  const [d, frames, v] = pick(P_GATE, n, 7), [v0, t, a] = pick(P_ACC, n, 11), tt = frameTime(frames, FPS);
  return arrange({
    brief: `New readings: gates ${N(d)} m apart, crossed ${frames} frames apart; and a rider braking from ${N(v0)} m/s to rest in ${N(t)} s.`,
    sheet: { gate: [d, frames], brake: [v0, t] },
    'p-m-gate': qtys([['t', 'Time between the gates', tt, 's', [[FPS / frames, 'frames-inverted'], [frames, 'frames-as-seconds']]], ['v', 'Average velocity (positive forward)', d / tt, 'm/s', [[d * tt, 'multiplied'], [tt / d, 'inverted-rate'], [d / frames, 'frames-as-seconds']]]],
      { ideas: ['average-velocity'], prompt: `Gates ${N(d)} m apart, crossed ${frames} frames apart at ${FPS} frames per second. Turn the frames into seconds, then find the average velocity.`,
        hints: H(`Time = ${frames} ÷ ${FPS}.`, 'Velocity = displacement ÷ time.', `${N(d)} ÷ ${N(tt)}.`), solution: `${frames} ÷ ${FPS} = ${Q(tt, 's')}; ${N(d)} ÷ ${N(tt)} = +${Q(v, 'm/s')}.` }),
    'p-m-acc': qty(a, 'm/s²', { ideas: ['acceleration'], prompt: `A rider brakes from ${N(v0)} m/s to rest in ${N(t)} s, positive forward. Acceleration?`,
      traps: [tr(-a, 'sign-dropped'), tr(-v0 * t, 'multiplied')], hints: H('(v − v₀) ÷ t.', `(0 − ${N(v0)}) ÷ ${N(t)}.`, 'Slowing while moving forward: negative.'), solution: `(0 − ${N(v0)}) ÷ ${N(t)} = ${Q(a, 'm/s²')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: The Graphs
const TAN_T = 2, TAN_V = GROUND.at(TAN_T).v, TAN = [[TAN_T - 1, s2 - TAN_V], [TAN_T + 1, s2 + TAN_V]];   // the tangent at 2.0 s through two points
const V12 = GROUND.at(1.2).v;
const L2 = {
  'g-xt-shape': choice(`On the x–t graph of the drop-in (0–${N(DROP.t)} s), the line…`, 'curves upward, getting steeper',
    [['is straight', 'wrong-graph', 'Straight means constant velocity.'], ['curves, getting flatter', 'wrong-graph', 'Flatter means slowing down.'], ['is level', 'wrong-graph', 'Level means stopped.']],
    { ideas: ['read-xt'], level: 'beginner', fig: 'xt', hints: H('Slope is velocity.', 'Was the rider speeding up?', 'A growing slope.'), solution: 'Speeding up means a growing slope: a curve getting steeper.' }),
  'g-xt-slope': qty((S_TAKE - DROPIN.dx) / RUN.t, 'm/s', { ideas: ['read-xt'], level: 'beginner', fig: 'xt', prompt: `The x–t graph’s run-in is a straight line from (${N(DROP.t)} s, ${N(DROPIN.dx)} m) to (${N(T_TAKE)} s, ${N(S_TAKE)} m). Velocity?`,
    traps: [tr(S_TAKE / T_TAKE, 'position-over-time', `That’s ${N(S_TAKE)} ÷ ${N(T_TAKE)} from the origin. Use the line’s own rise and run.`)],
    hints: H('Slope = rise ÷ run.', `${N(RUN_IN)} m over ${N(RUN.t)} s.`, 'Divide.'), solution: `(${N(S_TAKE)} − ${N(DROPIN.dx)}) ÷ (${N(T_TAKE)} − ${N(DROP.t)}) = ${Q(RUN_IN / RUN.t, 'm/s')}.` }),
  'g-tangent': qty((TAN[1][1] - TAN[0][1]) / (TAN[1][0] - TAN[0][0]), 'm/s', { ideas: ['read-xt'], fig: 'xt-tangent', prompt: `The tangent to the x–t curve at ${N(TAN_T)} s passes through (${N(TAN[0][0])} s, ${N(TAN[0][1])} m) and (${N(TAN[1][0])} s, ${N(TAN[1][1])} m). Velocity at ${N(TAN_T)} s?`,
    traps: [tr(s2 / TAN_T, 'position-over-time', 'Use the tangent’s slope.'), tr(s2 - s1, 'chord-not-tangent', 'That’s the chord from 1.0 s to 2.0 s: an average. Use the tangent.')],
    hints: H('A tangent’s slope is the velocity at that instant.', `Rise ${N(TAN[1][1] - TAN[0][1])} m.`, `Run ${N(TAN[1][0] - TAN[0][0])} s.`), solution: `${N(TAN[1][1] - TAN[0][1])} ÷ ${N(TAN[1][0] - TAN[0][0])} = ${Q(TAN_V, 'm/s')}. It matches the frames’ estimate.` }),
  'g-vt-read': qty(V12, 'm/s', { ideas: ['read-vt'], level: 'beginner', fig: 'vt', prompt: 'Read the v–t graph of the drop-in at t = 1.2 s. Velocity?',
    traps: [tr(1.2, 'read-time-axis', 'That’s the time. Read the velocity axis.'), tr(sAt(1.2), 'read-position', `${N(sAt(1.2))} m is the position at 1.2 s, from the x–t graph.`)],
    hints: H('Find 1.2 s on the time axis.', 'Go up to the line.', 'Read across.'), solution: `v = ${N(DROP.a)} × 1.2 = ${Q(V12, 'm/s')}.` }),
  'g-vt-slope': qty(V_TOP / DROP.t, 'm/s²', { ideas: ['read-vt'], level: 'beginner', fig: 'vt', prompt: `The v–t graph rises from (0 s, 0 m/s) to (${N(DROP.t)} s, ${N(V_TOP)} m/s). Acceleration?`,
    traps: [tr(DROP.t / V_TOP, 'inverted-rate', 'Rise over run, not run over rise.'), tr(V_TOP, 'height-not-slope', 'That’s the velocity at the end. Acceleration is the slope.')],
    hints: H('Slope of v–t.', `Rise ${N(V_TOP)} m/s.`, `Run ${N(DROP.t)} s.`), solution: `${N(V_TOP)} ÷ ${N(DROP.t)} = ${Q(V_TOP / DROP.t, 'm/s²')}.` }),
  'g-area-dropin': qty(0.5 * DROP.t * V_TOP, 'm', { ideas: ['area-displacement'], fig: 'vt', prompt: `Area under that v–t line from 0 to ${N(DROP.t)} s, as a displacement?`,
    traps: [tr(DROP.t * V_TOP, 'no-half', 'It’s a triangle: halve the rectangle.'), tr(V_TOP / DROP.t, 'slope-not-area', 'That’s the slope. Displacement is the area.')],
    hints: H('A triangle.', '½ × base × height.', `${N(DROP.t)} s × ${N(V_TOP)} m/s.`), solution: `½ × ${N(DROP.t)} × ${N(V_TOP)} = ${Q(DROPIN.dx, 'm')}.` }),
  'g-area-total': qty(0.5 * DROP.t * V_TOP + RUN.t * V_TOP, 'm', { ideas: ['area-displacement'], fig: 'vt', prompt: `From 0 to ${N(T_TAKE)} s (the drop-in, then ${N(V_TOP)} m/s held to ${N(T_TAKE)} s). Displacement?`,
    traps: [tr(V_TOP * T_TAKE, 'rectangle-not-triangle', `The rider wasn’t at ${N(V_TOP)} m/s the whole time.`), tr(DROPIN.dx, 'one-piece', 'Add the run-in’s rectangle.')],
    hints: H('A triangle and a rectangle.', `${N(DROPIN.dx)} + …`, `${N(RUN.t)} × ${N(V_TOP)}.`), solution: `${N(DROPIN.dx)} + ${N(RUN_IN)} = ${Q(S_TAKE, 'm')}: where the lip is.` }),
  'g-area-runout': qty(0.5 * STOP.t * V_TOP, 'm', { ideas: ['area-displacement'], fig: 'vt-runout', prompt: `The run-out’s v–t graph falls from ${N(V_TOP)} m/s to 0 in ${N(STOP.t)} s. Braking distance from the graph?`,
    traps: [tr(STOP.t * V_TOP, 'no-half'), tr(BRAKE.a, 'slope-not-area', 'That’s the slope (the acceleration).')],
    hints: H('A triangle.', `Base ${N(STOP.t)} s, height ${N(V_TOP)} m/s.`, 'Halve.'), solution: `½ × ${N(STOP.t)} × ${N(V_TOP)} = ${Q(STOP.dx, 'm')}.` }),
  'g-at': choice(`Which a–t graph matches the ground run from 0 to ${N(T_TAKE)} s?`, `level at ${N(DROP.a)} m/s² to ${N(DROP.t)} s, then level at 0`,
    [[`a line rising to ${N(V_TOP)}`, 'wrong-graph', 'That’s the v–t graph.'], [`level at ${N(DROP.a)} all the way`, 'wrong-graph', 'The run-in has no acceleration.'], [`level at 0, then ${N(DROP.a)}`, 'wrong-graph', 'That’s the wrong way round: the speeding up comes first.']],
    { ideas: ['sketch-graphs'], hints: H('Constant acceleration on the drop-in.', 'Constant velocity on the run-in.', 'Steady speed means zero acceleration.'), solution: `a = ${N(DROP.a)} m/s² for 0–${N(DROP.t)} s, then 0.` }),
  'g-sketch': choice('Run-out and walk back (positive forward): braking to rest, a pause, then walking slowly back. Which v–t graph?', 'falls to 0, level at 0, then level below 0',
    [['falls to 0, then rises again above 0', 'sign-flip', 'Walking back is the negative direction.'], ['falls below 0 in one line', 'wrong-graph', 'There’s a pause at rest.'], ['level, then falls to 0', 'wrong-graph', 'The braking comes first, then the pause and the walk.']],
    { ideas: ['sketch-graphs'], level: 'advanced', hints: H('Braking: v falls to 0.', 'Pausing: v = 0.', 'Walking back: v negative and steady.'), solution: 'Falling line to 0, level at 0, then level at a small negative velocity.' }),
  'kc-g-1': qty((30 - 12) / (4 - 2), 'm/s', { ideas: ['read-xt'], level: 'beginner', prompt: 'A straight x–t line from (2.0 s, 12 m) to (4.0 s, 30 m). Velocity?',
    traps: [tr(30 / (4 - 2), 'position-over-time')], hints: H('Rise over run.', '18 m over 2.0 s.', 'Divide.'), solution: `18 ÷ 2.0 = ${Q(9, 'm/s')}.` }),
  'kc-g-2': qty(0.5 * 4 * 6, 'm', { ideas: ['area-displacement'], level: 'beginner', prompt: 'A v–t line falls from 6.0 m/s to 0 in 4.0 s. Displacement?',
    traps: [tr(4 * 6, 'no-half'), tr(6 / 4, 'slope-not-area')], hints: H('Triangle.', '½ × 4.0 × 6.0.', 'Metres.'), solution: `½ × 4.0 × 6.0 = ${Q(12, 'm')}.` }),
  'kc-g-3': choice('Which x–t graph shows braking to a stop?', 'a curve getting flatter until level',
    [['a curve getting steeper', 'wrong-graph'], ['a straight sloped line', 'wrong-graph'], ['a level line throughout', 'wrong-graph']],
    { ideas: ['sketch-graphs'], hints: H('Slope is velocity.', 'Velocity falls to 0.', 'Slope falls to 0.'), solution: 'The slope shrinks to zero: a curve flattening out.' })
};
export const G_IDS = ['p-g-area'];
export function graphsPractice(n) {
  const [v, t1, t2, dx] = pick(P_AREA, n, 13);
  return arrange({
    brief: `A new run graph: from rest to ${N(v)} m/s in ${N(t1)} s, then holding ${N(v)} m/s for ${N(t2)} s.`,
    sheet: { v, t1, t2 },
    'p-g-area': qty(dx, 'm', { ideas: ['area-displacement'], fig: 'vt-sheet', sheetVals: { v, t1, t2 }, prompt: `A v–t graph rises from (0 s, 0 m/s) to (${N(t1)} s, ${N(v)} m/s), then stays level until ${N(t1 + t2)} s. Displacement from the area?`,
      traps: [tr(v * (t1 + t2), 'rectangle-not-triangle'), tr(v * t2, 'one-piece'), tr(0.5 * v * t1, 'one-piece')], hints: H('A triangle, then a rectangle.', `Triangle: ½ × ${N(t1)} × ${N(v)}.`, `Rectangle: ${N(t2)} × ${N(v)}.`),
      solution: `½ × ${N(t1)} × ${N(v)} + ${N(t2)} × ${N(v)} = ${N(0.5 * v * t1)} + ${N(v * t2)} = ${Q(dx, 'm')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Speed Up, Slow Down
const CHOOSE = equationFor(['v0', 'v', 'a'], 'dx');
const D2 = stoppingDistance(2 * V_TOP, -BRAKE.a);
const KC1 = solve({ v0: 6, a: -4, t: 1 }).v;
const L3 = {
  'c-choose': choice('You know v₀, v and a and want Δx (no time). Which equation?', CHOOSE.text, EQUATIONS.filter(e => e !== CHOOSE).map(e => [e.text, 'wrong-equation', 'That one needs t, which you don’t know.']),
    { ideas: ['kinematic-equations'], level: 'beginner', fig: 'picker', hints: H('Which quantity is missing?', 't.', 'The equation without t.'), solution: `Only ${CHOOSE.text} leaves out t.` }),
  'c-dropin-v': qty(DROPIN.v, 'm/s', { ideas: ['kinematic-equations'], level: 'beginner', prompt: `From rest at ${N(DROP.a)} m/s² for ${N(DROP.t)} s. Final velocity?`,
    traps: [tr(DROP.t / DROP.a, 'inverted-rate'), tr(DROPIN.dx, 'distance-for-velocity', 'That’s the distance. Use v = v₀ + at.')],
    hints: H('v = v₀ + at.', 'v₀ = 0.', `${N(DROP.a)} × ${N(DROP.t)}.`), solution: `0 + ${N(DROP.a)} × ${N(DROP.t)} = ${Q(DROPIN.v, 'm/s')}.` }),
  'c-dropin-x': qty(DROPIN.dx, 'm', { ideas: ['kinematic-equations'], prompt: 'Same drop-in: how far down the ramp?',
    traps: [tr(2 * DROPIN.dx, 'no-half'), tr(DROPIN.v, 'velocity-for-distance', 'That’s the speed. Use Δx = ½at².')],
    hints: H('Δx = v₀t + ½at².', 'v₀ = 0.', `½ × ${N(DROP.a)} × ${N(DROP.t)}².`), solution: `½ × ${N(DROP.a)} × ${N(DROP.t * DROP.t)} = ${Q(DROPIN.dx, 'm')}.` }),
  'c-stop': qty(stoppingDistance(V_TOP, BRAKE.a), 'm', { ideas: ['stopping-distance'], fig: 'brake', prompt: `Braking from ${N(V_TOP)} m/s at ${N(-BRAKE.a)} m/s² to rest. Stopping distance?`,
    traps: [tr(V_TOP * V_TOP / -BRAKE.a, 'forgot-2a', 'It’s v² ÷ 2a.'), tr(V_TOP / -BRAKE.a, 'time-for-distance', 'v ÷ a is the time to stop.'), tr(-STOP.dx, 'sign-flip', 'The distance is forward: positive.')],
    hints: H('No time given.', `v² = v₀² + 2aΔx, with v = 0 and a = ${N(BRAKE.a)}.`, `Δx = v₀² ÷ (2 × ${N(-BRAKE.a)}).`), solution: `${N(V_TOP * V_TOP)} ÷ ${N(-2 * BRAKE.a)} = ${Q(STOP.dx, 'm')}.` }),
  'c-double': qty(D2, 'm', { ideas: ['stopping-distance'], prompt: `Same brakes (${N(-BRAKE.a)} m/s²) from ${N(2 * V_TOP)} m/s. Stopping distance?`,
    traps: [tr(2 * STOP.dx, 'linear-in-v', 'Speed is squared: double it and the distance is × 4.'), tr(8 * STOP.dx, 'cubed', '× 4, not × 8.')],
    hints: H('d = v²/2a.', `${N(2 * V_TOP)}² = ${N(4 * V_TOP * V_TOP)}.`, `÷ ${N(-2 * BRAKE.a)}.`), solution: `${N(4 * V_TOP * V_TOP)} ÷ ${N(-2 * BRAKE.a)} = ${Q(D2, 'm')}: four times ${N(STOP.dx)} m.` }),
  'c-why': choice('Why does doubling the speed quadruple the stopping distance?', 'd = v²/2a, so d grows with v²',
    [['the brakes work half as well', 'linear-in-v', 'Same brakes: a doesn’t change.'], ['it takes twice the time at the same average speed', 'linear-in-v', 'Starting twice as fast, the average speed doubles too.'], ['it doesn’t, it doubles', 'linear-in-v']],
    { ideas: ['stopping-distance'], hints: H('Look at the equation.', 'Where’s v?', 'Squared.'), solution: 'v is squared, so 2v gives 4 × the distance. (On the v–t graph: twice the time and twice the average speed.)' }),
  'c-glove-t': qty(GLOVE_T, 's', { ideas: ['free-fall'], level: 'beginner', prompt: `The glove falls for ${GLOVE.frames} frames. How long, in seconds?`,
    traps: [tr(GLOVE.frames, 'frames-as-seconds'), tr(FPS / GLOVE.frames, 'frames-inverted')], hints: H(`Frames ÷ ${FPS}.`, `${GLOVE.frames} ÷ ${FPS}.`, 'Seconds.'), solution: `${GLOVE.frames} ÷ ${FPS} = ${Q(GLOVE_T, 's')}.` }),
  'c-glove-g': qty(G_CLIP, 'm/s²', { ideas: ['free-fall'], fig: 'drop', prompt: `It fell ${N(GLOVE.h)} m from rest in ${N(GLOVE_T)} s. Using Δy = ½gt², what does the clip give for g?`,
    traps: [tr(GLOVE.h / (GLOVE_T * GLOVE_T), 'no-two', 'Δy = ½gt², so g = 2Δy/t².'), tr(GLOVE.h / GLOVE_T, 'v-not-a', 'Divide by t², not t.')],
    hints: H('Rearrange: g = 2Δy/t².', `2 × ${N(GLOVE.h)}.`, `÷ ${N(GLOVE_T * GLOVE_T)}.`), solution: `${N(2 * GLOVE.h)} ÷ ${N(GLOVE_T * GLOVE_T)} = ${Q(G_CLIP, 'm/s²')}.` }),
  'c-glove-v': qty(GLOVE_V, 'm/s', { ideas: ['free-fall'], prompt: 'How fast is the glove falling when it hits the ground?',
    traps: [tr(GLOVE.h / GLOVE_T, 'average-speed', 'That’s the average speed over the fall. It speeds up all the way.'), tr(G, 'g-is-speed', 'g is an acceleration, not the speed.')],
    hints: H('v = gt.', `${N(G)} × ${N(GLOVE_T)}.`, 'm/s.'), solution: `${N(G)} × ${N(GLOVE_T)} = ${Q(GLOVE_V, 'm/s')} (downward).` }),
  'c-tower': qty(TOWER_T, 's', { ideas: ['free-fall'], level: 'advanced', prompt: `Something dropped from the ${N(TOWER)} m camera tower. How long does it take to land?`,
    traps: [tr(TOWER / G, 'no-sqrt', 'That’s t², not t.'), tr(Math.sqrt(TOWER / G), 'no-two', 't = √(2h/g).')],
    hints: H('Δy = ½gt².', 't = √(2Δy/g).', `√(${N(2 * TOWER)} ÷ ${N(G)}).`), solution: `√(2 × ${N(TOWER)} ÷ ${N(G)}) = ${Q(TOWER_T, 's')}.` }),
  'c-multi-d': qty(DROPIN.dx + STOP.dx, 'm', { ideas: ['multi-stage'], level: 'advanced', prompt: `A practice run on the flat with no jump: the drop-in (rest, ${N(DROP.a)} m/s² for ${N(DROP.t)} s), then straight onto the brakes at ${N(-BRAKE.a)} m/s² to a stop. Total distance?`,
    traps: [tr(DROPIN.dx, 'one-stage', 'Add the braking stage.'), tr(STOP.dx, 'one-stage', 'Add the drop-in.')],
    hints: H(`Stage 1 ends at ${N(DROPIN.v)} m/s.`, `Stage 1: ${N(DROPIN.dx)} m.`, `Stage 2: ${N(STOP.dx)} m.`), solution: `${N(DROPIN.dx)} + ${N(STOP.dx)} = ${Q(DROPIN.dx + STOP.dx, 'm')}.` }),
  'c-multi-t': qty(DROP.t + STOP.t, 's', { ideas: ['multi-stage'], prompt: 'Same practice run. Total time?',
    traps: [tr(DROP.t, 'one-stage', 'Add the braking time.')], hints: H(`Stage 1: ${N(DROP.t)} s.`, `Stage 2: ${N(V_TOP)} ÷ ${N(-BRAKE.a)}.`, 'Add.'), solution: `${N(DROP.t)} + ${N(STOP.t)} = ${Q(DROP.t + STOP.t, 's')}.` }),
  'kc-c-1': qty(KC1, 'm/s', { ideas: ['kinematic-equations'], level: 'beginner', prompt: 'Braking from 6.0 m/s at −4.0 m/s² for 1.0 s. Velocity then?',
    traps: [tr(6 + 4 * 1, 'sign-dropped'), tr(-4 * 1, 'a-not-v', 'That’s the acceleration × time only. Add v₀.')], hints: H('v = v₀ + at.', '6.0 + (−4.0)(1.0).', 'm/s.'), solution: `6.0 + (−4.0)(1.0) = ${Q(KC1, 'm/s')}.` }),
  'kc-c-2': qty(stoppingDistance(6, 4), 'm', { ideas: ['stopping-distance'], prompt: 'Stopping from 6.0 m/s at 4.0 m/s². Distance?',
    traps: [tr(36 / 4, 'forgot-2a'), tr(6 / 4, 'time-for-distance')], hints: H('v²/2a.', '36 ÷ 8.', 'm.'), solution: `36 ÷ 8 = ${Q(stoppingDistance(6, 4), 'm')}.` }),
  'kc-c-3': qty(fallTime(0.784), 's', { ideas: ['free-fall'], prompt: 'A dropped object falls 0.784 m. How long?',
    traps: [tr(0.784 / G, 'no-sqrt'), tr(Math.sqrt(0.784 / G), 'no-two')], hints: H('t = √(2h/g).', `1.568 ÷ ${N(G)}.`, '√0.16.'), solution: `√(1.568 ÷ ${N(G)}) = ${Q(fallTime(0.784), 's')}.` })
};
export const C_IDS = ['p-c-stop', 'p-c-fall'];
export function brakesPractice(n) {
  const [v, a, d] = pick(P_STOP, n, 7), [h, t] = pick(P_FALL, n, 3);
  return arrange({
    brief: `A new braking zone: ${N(v)} m/s, braking at ${N(a)} m/s². And a new drop: ${N(h)} m.`,
    sheet: { stop: [v, a], fall: h },
    'p-c-stop': qty(d, 'm', { ideas: ['stopping-distance'], prompt: `Braking from ${N(v)} m/s at ${N(a)} m/s² to rest. Stopping distance?`,
      traps: [tr(v * v / a, 'forgot-2a'), tr(v / a, 'time-for-distance')], hints: H('No time: use v² = v₀² + 2aΔx.', 'd = v² ÷ 2a.', `${N(v * v)} ÷ ${N(2 * a)}.`), solution: `${N(v * v)} ÷ ${N(2 * a)} = ${Q(d, 'm')}.` }),
    'p-c-fall': qty(fallTime(h), 's', { ideas: ['free-fall'], prompt: `Something is dropped from ${N(h)} m (no air resistance). How long does it fall?`,
      traps: [tr(h / G, 'no-sqrt'), tr(Math.sqrt(h / G), 'no-two')], hints: H('Δy = ½gt².', 't = √(2h/g).', `√(${N(2 * h)} ÷ ${N(G)}).`), solution: `√(2 × ${N(h)} ÷ ${N(G)}) = ${Q(t, 's')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: Arrows
const SUM_MAG = mag(START_TO_LIP), SUM_DEG = below(START_TO_LIP), LIP_MAG = mag(V_LIP), KCV1 = fromPolar(10, 30).x, KCV2 = mag(vec(6, -8));
const L4 = {
  'v-scalar': { type: 'multi', ideas: ['scalars-vectors'], level: 'beginner', prompt: 'Tick every vector.',
    options: [opt('disp', 'displacement', true), opt('vel', 'velocity', true), opt('acc', 'acceleration', true), opt('dist', 'distance', false, 'scalar-for-vector', 'Distance is a size only: a scalar.'),
      opt('speed', 'speed', false, 'scalar-for-vector', 'Speed is a size only: a scalar. Velocity is speed with a direction.'), opt('time', 'time', false, 'scalar-for-vector', 'Time has no direction: a scalar.'), opt('mass', 'mass', false, 'scalar-for-vector', 'Mass has no direction: a scalar.')],
    setTraps: [{ ids: ['disp', 'vel'], code: 'vector-for-scalar', message: 'Acceleration has a direction too: it’s a vector.' }, { ids: ['vel', 'acc'], code: 'vector-for-scalar', message: 'Displacement has a direction: it’s a vector.' }, { ids: ['disp', 'acc'], code: 'vector-for-scalar', message: 'Velocity has a direction: it’s a vector.' }],
    keepOrder: true, hints: H('Does it need a direction?', `“${N(V_TOP)} m/s forward” vs “${N(V_TOP)} m/s”.`, 'Three of them.'), solution: 'Displacement, velocity and acceleration have directions; distance, speed, time and mass are sizes only.' },
  'v-ramp-x': qty(RAMP.x, 'm', { ideas: ['components'], level: 'beginner', fig: 'ramp', prompt: `The drop-in: ${N(DROPIN.dx)} m down a ramp that drops ${DROP.down} m for every ${DROP.across} m across. Horizontal component?`,
    traps: [tr(-RAMP.y, 'sin-cos-swap', 'That’s the vertical part (3/5).'), tr(DROPIN.dx, 'magnitude-for-component', 'That’s the whole length.')],
    hints: H('A 3-4-5 triangle.', 'Across is 4/5 of the length.', `${N(DROPIN.dx)} × 0.8.`), solution: `${N(DROPIN.dx)} × 4/5 = ${Q(RAMP.x, 'm')}.` }),
  'v-ramp-y': qty(RAMP.y, 'm', { ideas: ['components'], level: 'beginner', fig: 'ramp', prompt: 'Its vertical component, with up positive?',
    traps: [tr(-RAMP.y, 'sign-dropped', 'The ramp goes down: negative.'), tr(-RAMP.x, 'sin-cos-swap')],
    hints: H('3/5 of the length.', `${N(DROPIN.dx)} × 0.6.`, 'Down is negative.'), solution: `−(${N(DROPIN.dx)} × 3/5) = ${Q(RAMP.y, 'm')}.` }),
  'v-take-x': qty(V_OUT.vx, 'm/s', { ideas: ['components'], prompt: `Takeoff: ${N(TAKEOFF.speed)} m/s at ${TAKEOFF.deg}° above horizontal. Horizontal component? (three significant figures)`,
    traps: [tr(V_OUT.vy, 'sin-cos-swap', 'That’s v sin θ, the vertical part.'), tr(TAKEOFF.speed, 'magnitude-for-component')],
    hints: H('Across = v cos θ.', `cos ${TAKEOFF.deg}° ≈ ${Math.cos(TAKEOFF.deg * Math.PI / 180).toFixed(3)}.`, `${N(TAKEOFF.speed)} × ${Math.cos(TAKEOFF.deg * Math.PI / 180).toFixed(3)}.`), solution: `${N(TAKEOFF.speed)} cos ${TAKEOFF.deg}° ≈ ${Q(V_OUT.vx, 'm/s')}.` }),
  'v-take-y': qty(V_OUT.vy, 'm/s', { ideas: ['components'], prompt: 'Its vertical component (up positive)?',
    traps: [tr(V_OUT.vx, 'sin-cos-swap'), tr(TAKEOFF.speed, 'magnitude-for-component')], hints: H('Up = v sin θ.', `sin ${TAKEOFF.deg}° = 0.5.`, `${N(TAKEOFF.speed)} × 0.5.`), solution: `${N(TAKEOFF.speed)} sin ${TAKEOFF.deg}° = ${Q(V_OUT.vy, 'm/s')}.` }),
  'v-sum-x': qty(START_TO_LIP.x, 'm', { ideas: ['add-vectors'], fig: 'sum', prompt: `Add the drop-in (${N(RAMP.x)}, ${N(RAMP.y)}) m and the run-in (${N(RUN_VEC.x)}, 0) m. Horizontal part of the sum?`,
    traps: [tr(DROPIN.dx + RUN_IN, 'added-magnitudes', 'Add components, not lengths.'), tr(RUN_VEC.x, 'one-piece')],
    hints: H('Add the across parts.', `${N(RAMP.x)} + ${N(RUN_VEC.x)}.`, 'm.'), solution: `${N(RAMP.x)} + ${N(RUN_VEC.x)} = ${Q(START_TO_LIP.x, 'm')}.` }),
  'v-sum-mag': qty(SUM_MAG, 'm', { ideas: ['resultant'], level: 'advanced', fig: 'sum', prompt: `The sum is (${N(START_TO_LIP.x)}, ${N(START_TO_LIP.y)}) m. How far is the lip from the start in a straight line?`,
    traps: [tr(DROPIN.dx + RUN_IN, 'added-magnitudes', 'That’s the distance ridden. The straight line is shorter.'), tr(START_TO_LIP.x - START_TO_LIP.y, 'added-components', `Use Pythagoras, not ${N(START_TO_LIP.x)} + ${N(-START_TO_LIP.y)}.`)],
    hints: H('Pythagoras.', `${N(START_TO_LIP.x)}² + ${N(-START_TO_LIP.y)}².`, 'Square root.'), solution: `√(${N(START_TO_LIP.x ** 2)} + ${N(START_TO_LIP.y ** 2)}) ≈ ${Q(SUM_MAG, 'm')}.` }),
  'v-sum-angle': qty(SUM_DEG, '°', { ideas: ['resultant'], level: 'advanced', fig: 'sum', prompt: 'Its direction: how many degrees below horizontal?',
    traps: [tr(90 - SUM_DEG, 'angle-from-vertical', 'That’s from the vertical.'), tr(RAMP_DEG, 'one-piece', 'That’s the ramp alone.')],
    hints: H('tan θ = down ÷ across.', `${N(-START_TO_LIP.y)} ÷ ${N(START_TO_LIP.x)}.`, 'tan⁻¹.'), solution: `tan⁻¹(${N(-START_TO_LIP.y)} ÷ ${N(START_TO_LIP.x)}) ≈ ${Q(SUM_DEG, '°')} below horizontal.` }),
  'v-land': qty(LIP_MAG, 'm/s', { ideas: ['resultant'], prompt: `Back at lip height, the velocity is (${N(V_LIP.x)}, ${N(V_LIP.y)}) m/s. Its magnitude?`,
    traps: [tr(V_LIP.x - V_LIP.y, 'added-components'), tr(V_LIP.x, 'magnitude-for-component')],
    hints: H('Pythagoras.', `${N(V_LIP.x)}² + ${N(-V_LIP.y)}².`, 'Square root.'), solution: `√(${N(V_LIP.x ** 2)} + ${N(V_LIP.y ** 2)}) = ${Q(LIP_MAG, 'm/s')}: the same speed as takeoff.` }),
  'v-dv': qty(mag(DV), 'm/s', { ideas: ['add-vectors'], level: 'advanced', fig: 'dv', prompt: `Takeoff velocity (${N(V_OUT.vx)}, ${N(V_OUT.vy)}) m/s; at lip height (${N(V_LIP.x)}, ${N(V_LIP.y)}) m/s. Size of the change in velocity?`,
    traps: [tr(0, 'speed-not-velocity', 'The speeds match, but the direction changed.'), tr(V_OUT.vy, 'half-change', `From +${N(V_OUT.vy)} to ${N(V_LIP.y)} is a change of ${N(-DV.y)}.`)],
    hints: H('Δv = v_final − v_initial.', 'Subtract parts.', `(0, ${N(DV.y)}).`), solution: `(${N(V_LIP.x)} − ${N(V_OUT.vx)}, ${N(V_LIP.y)} − ${N(V_OUT.vy)}) = (0, ${N(DV.y)}): ${Q(mag(DV), 'm/s')} downward. (It’s g × airtime: ${N(G)} × ${N(AIR_T)}.)` }),
  'kc-v-1': qty(KCV1, 'm/s', { ideas: ['components'], level: 'beginner', prompt: '10.0 m/s at 30° above horizontal. Horizontal component?',
    traps: [tr(fromPolar(10, 30).y, 'sin-cos-swap'), tr(10, 'magnitude-for-component')], hints: H('v cos θ.', 'cos 30°.', '× 10.0.'), solution: `10.0 cos 30° = ${Q(KCV1, 'm/s')}.` }),
  'kc-v-2': qty(KCV2, 'm/s', { ideas: ['resultant'], level: 'beginner', prompt: 'Components 6.0 m/s across and 8.0 m/s down. Magnitude?',
    traps: [tr(6 + 8, 'added-components')], hints: H('Pythagoras.', '36 + 64.', '√100.'), solution: `√(36 + 64) = ${Q(KCV2, 'm/s')}.` }),
  'kc-v-3': choice(`“${N(TAKEOFF.speed)} m/s at ${TAKEOFF.deg}° above horizontal” is…`, 'a velocity (vector)',
    [['a speed (scalar)', 'vector-for-scalar', 'It has a direction, so it’s a vector.'], ['a distance (scalar)', 'wrong-quantity'], ['an acceleration (vector)', 'wrong-quantity']],
    { ideas: ['scalars-vectors'], level: 'beginner', hints: H('Units m/s.', 'It has a direction.', 'A speed with a direction.'), solution: 'A velocity: a size and a direction.' })
};
export const V_IDS = ['p-v-comp', 'p-v-sum'];
export function vectorsPractice(n) {
  const [s, th] = pick(P_COMP, n, 7), [a, b] = pick(P_SUM, n, 5), c = fromPolar(s, th), r = vec(a, -b), rm = mag(r), rd = below(r);
  return arrange({
    brief: `A new arrow: ${N(s)} m/s at ${th}°. And a new sum: ${N(a)} m across and ${N(b)} m down.`,
    sheet: { comp: [s, th], sum: [a, b] },
    'p-v-comp': qtys([['x', 'Horizontal component', c.x, 'm/s', [[c.y, 'sin-cos-swap'], [s, 'magnitude-for-component']]], ['y', 'Vertical component (up positive)', c.y, 'm/s', [[c.x, 'sin-cos-swap'], [s, 'magnitude-for-component'], [-c.y, 'sign-dropped']]]],
      { ideas: ['components'], prompt: `A velocity of ${N(s)} m/s at ${th}° above horizontal. Its components? (three significant figures)`,
        hints: H('Across = v cos θ; up = v sin θ.', `${N(s)} cos ${th}°.`, `${N(s)} sin ${th}°.`), solution: `${N(s)} cos ${th}° ≈ ${Q(c.x, 'm/s')}; ${N(s)} sin ${th}° ≈ ${Q(c.y, 'm/s')}.` }),
    'p-v-sum': qtys([['m', 'Size', rm, 'm', [[a + b, 'added-components']]], ['d', 'Degrees below horizontal', rd, '°', [[90 - rd, 'angle-from-vertical']]]],
      { ideas: ['resultant'], prompt: `A displacement of ${N(a)} m across, then ${N(b)} m straight down. The resultant’s size and its angle below horizontal?`,
        hints: H('Size: Pythagoras.', `√(${N(a)}² + ${N(b)}²).`, `Angle: tan⁻¹(${N(b)} ÷ ${N(a)}).`), solution: `√(${N(a * a)} + ${N(b * b)}) = ${Q(rm, 'm')}, at tan⁻¹(${N(b)} ÷ ${N(a)}) ≈ ${Q(rd, '°')} below horizontal.` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: Air Time
const P_COMP_V = AIR_GAP / AIR_STEP_T, DROP_T = fallTime(GLOVE.h), DROP_V = 3, DROP_X = DROP_V * DROP_T;
const KCP1 = timeToPeak(4.9), KCP2 = range(6, 4.9);
const L5 = {
  'p-indep': choice(`In the air frames, x moves the same amount every ${AIR_FRAMES} frames, but y doesn’t. Why?`, 'In the model nothing acts across, and gravity acts only up and down',
    [['The rider pedals in the air', 'motion-needs-force'], ['Air resistance pushes forward', 'motion-needs-force'], ['The camera is panning', 'motion-needs-force']],
    { ideas: ['independence'], level: 'beginner', fig: 'air', hints: H('What acts in the air (A5)?', 'Which way does it point?', 'Nothing across.'), solution: 'Only g acts, straight down, so vₓ stays the same and v_y changes.' }),
  'p-comp': qty(P_COMP_V, 'm/s', { ideas: ['launch-components'], level: 'beginner', fig: 'air', prompt: `In the air frames the rider moves ${N(AIR_GAP)} m across every ${AIR_FRAMES} frames. Horizontal velocity?`,
    traps: [tr(AIR_GAP / AIR_FRAMES, 'frames-as-seconds', `Turn ${AIR_FRAMES} frames into seconds first.`), tr(AIR_GAP * AIR_STEP_T, 'multiplied'), tr(AIR_GAP, 'distance-for-velocity', 'That’s a distance. Divide by the time.')],
    hints: H(`${AIR_FRAMES} frames = ${N(AIR_STEP_T)} s.`, `${N(AIR_GAP)} ÷ ${N(AIR_STEP_T)}.`, 'm/s.'), solution: `${N(AIR_GAP)} ÷ ${N(AIR_STEP_T)} = ${Q(P_COMP_V, 'm/s')}, matching ${N(TAKEOFF.speed)} cos ${TAKEOFF.deg}°.` }),
  'p-drop-t': qty(DROP_T, 's', { ideas: ['independence'], level: 'beginner', prompt: `On another line, a rider rolls straight off a ${N(GLOVE.h)} m drop at ${N(DROP_V)} m/s. How long until they land?`,
    traps: [tr(GLOVE.h / DROP_V, 'horizontal-sets-time', `${N(GLOVE.h)} ÷ ${N(DROP_V)} mixes the across speed with the fall. The fall time comes from the height.`), tr(2 * GLOVE.h / G, 'no-sqrt')],
    hints: H('The fall doesn’t care about the across speed.', 'Like the glove.', '√(2h/g).'), solution: `√(2 × ${N(GLOVE.h)} ÷ ${N(G)}) = ${Q(DROP_T, 's')}: the same as the glove.` }),
  'p-drop-x': qty(DROP_X, 'm', { ideas: ['predict-landing'], level: 'beginner', prompt: 'How far out from the drop’s edge do they land?',
    traps: [tr(GLOVE.h, 'height-for-distance', 'That’s the height.'), tr(DROP_X / 2, 'half-flight')],
    hints: H(`Across at a steady ${N(DROP_V)} m/s.`, `For ${N(DROP_T)} s.`, 'Multiply.'), solution: `${N(DROP_V)} × ${N(DROP_T)} = ${Q(DROP_X, 'm')}.` }),
  'p-tup': qty(T_UP, 's', { ideas: ['flight'], prompt: `v_y = ${N(V_OUT.vy)} m/s at takeoff. Time to the peak? (three significant figures)`,
    traps: [tr(AIR_T, 'full-flight', 'That’s up and back down.'), tr(V_OUT.vy * G, 'multiplied', 'Divide by g.')],
    hints: H('At the peak v_y = 0.', 't = v_y/g.', `${N(V_OUT.vy)} ÷ ${N(G)}.`), solution: `${N(V_OUT.vy)} ÷ ${N(G)} ≈ ${Q(T_UP, 's')}.` }),
  'p-airtime': qty(AIR_T, 's', { ideas: ['flight'], prompt: 'Airtime until the rider is back at lip height?',
    traps: [tr(T_UP, 'half-flight', 'That’s only to the peak.'), tr(2 * TAKEOFF.speed / G, 'speed-not-component', 'Use v_y, not the takeoff speed.')],
    hints: H('Up and down take equal times.', `2 × ${N(T_UP)}.`, 'Or 2v_y/g.'), solution: `2 × ${N(V_OUT.vy)} ÷ ${N(G)} ≈ ${Q(AIR_T, 's')} (about ${Math.round(AIR_T * FPS)} frames).` }),
  'p-peak': qty(PEAK, 'm', { ideas: ['flight'], prompt: 'How high above the lip is the peak?',
    traps: [tr(V_OUT.vy ** 2 / G, 'no-two', 'Divide by 2g.'), tr(V_OUT.vy * AIR_T, 'no-gravity', 'v_y × airtime ignores gravity slowing the rise.')],
    hints: H('v_y² = 2gh at the top.', 'h = v_y²/2g.', `${N(V_OUT.vy ** 2)} ÷ ${N(2 * G)}.`), solution: `${V_OUT.vy ** 2 % 1 ? (V_OUT.vy ** 2).toFixed(4) : N(V_OUT.vy ** 2)} ÷ ${N(2 * G)} ≈ ${Q(PEAK, 'm')}.` }),
  'p-range': qty(RANGE, 'm', { ideas: ['flight'], fig: 'air', prompt: 'How far across is the rider when back at lip height?',
    traps: [tr(RANGE / 2, 'half-flight'), tr(TAKEOFF.speed * AIR_T, 'speed-not-component', `Use vₓ, not ${N(TAKEOFF.speed)}.`), tr(V_OUT.vy * AIR_T, 'sin-cos-swap', 'That used v_y.')],
    hints: H('Across is steady.', 'vₓ × airtime.', `${N(V_OUT.vx)} × ${N(AIR_T)}.`), solution: `${V_OUT.vx.toFixed(3)} × ${AIR_T.toFixed(3)} ≈ ${Q(RANGE, 'm')}.` }),
  'p-clear': qty(RANGE - KNUCKLE, 'm', { ideas: ['predict-landing'], fig: 'air', prompt: `The knuckle is ${N(KNUCKLE)} m from the lip. By how much does the rider clear it, measured across at lip height?`,
    traps: [tr(KNUCKLE - RANGE, 'sign-flip', 'The range is longer than the deck.'), tr(RANGE, 'range-not-margin', 'Subtract the deck’s length.')],
    hints: H(`Compare the range with ${N(KNUCKLE)}.`, `${N(RANGE)} − ${N(KNUCKLE)}.`, 'm.'), solution: `${N(RANGE)} − ${N(KNUCKLE)} ≈ ${Q(RANGE - KNUCKLE, 'm')}: the rider passes the knuckle.` }),
  'p-double': choice(`Same ${TAKEOFF.deg}° lip, takeoff speed doubled. What happens to the range at lip height (no air resistance)?`, '× 4',
    [['× 2', 'range-linear-in-v', 'The airtime doubles too.'], ['× 8', 'cubed', 'Squared: × 4.'], ['it stays the same', 'motion-needs-force', 'A faster takeoff goes further across.']],
    { ideas: ['launch-variables'], keepOrder: true, hints: H('Both components double.', 'Airtime doubles.', 'Range = vₓ × airtime.'), solution: '2vₓ × 2(airtime) = 4 × the range.' }),
  'p-angle': choice(`Same ${N(TAKEOFF.speed)} m/s, lip at 60° instead of ${TAKEOFF.deg}°. At lip height, the range is…`, 'the same, with more airtime and a higher peak',
    [['twice as far', 'higher-is-farther', 'Range depends on sin 2θ.'], ['shorter, with less airtime', 'higher-is-farther', 'Range depends on sin 2θ, and more of the speed goes up.'], ['the same, with the same airtime', 'speed-not-component', 'More of the speed goes up at 60°, so v_y is bigger.']],
    { ideas: ['launch-variables'], level: 'advanced', hints: H('Range = v² sin 2θ / g.', 'sin 60° = sin 120°.', 'v_y is bigger at 60°.'), solution: 'sin(2 × 30°) = sin(2 × 60°), so the same range; more of the speed goes up, so more airtime and height.' }),
  'p-land-x': qty(LAND.x, 'm', { ideas: ['predict-landing'], level: 'advanced', fig: 'landing', prompt: `The landing slope drops 1 m for every 2 m across, starting at the knuckle ${N(KNUCKLE)} m from the lip. Where does the rider touch down, measured across from the lip?`,
    traps: [tr(RANGE, 'level-landing', 'The landing slopes down, so they fall further.'), tr(KNUCKLE, 'knuckle-not-landing', 'That’s where the slope starts.')],
    hints: H(`Rider: y = ${N(V_OUT.vy)}t − ${N(G / 2)}t², x = ${V_OUT.vx.toFixed(3)}t.`, `Slope: y = −½(x − ${N(KNUCKLE)}).`, `Set them equal: ${N(G / 2)}t² − ${(V_OUT.vy - LAND_SLOPE * V_OUT.vx).toFixed(3)}t + ${N(-LAND_SLOPE * KNUCKLE)} = 0; take the later root.`),
    solution: `t ≈ ${LAND.t.toFixed(3)} s, so x ≈ ${V_OUT.vx.toFixed(3)} × ${LAND.t.toFixed(3)} ≈ ${Q(LAND.x, 'm')}.` }),
  'p-land-y': qty(LAND.y, 'm', { ideas: ['predict-landing'], level: 'advanced', fig: 'landing', prompt: 'How far below the lip is that touchdown (up positive)?',
    traps: [tr(-LAND.y, 'sign-dropped'), tr(0, 'level-landing')], hints: H(`y at t ≈ ${LAND.t.toFixed(3)} s.`, `Or −½(${N(LAND.x)} − ${N(KNUCKLE)}).`, 'Negative: below.'), solution: `−½(${N(LAND.x)} − ${N(KNUCKLE)}) ≈ ${Q(LAND.y, 'm')}.` }),
  'kc-p-1': qty(KCP1, 's', { ideas: ['flight'], level: 'beginner', prompt: 'A takeoff with v_y = 4.9 m/s. Time to the peak?',
    traps: [tr(2 * KCP1, 'full-flight'), tr(4.9 * G, 'multiplied')], hints: H('v_y/g.', `4.9 ÷ ${N(G)}.`, 's.'), solution: `4.9 ÷ ${N(G)} = ${Q(KCP1, 's')}.` }),
  'kc-p-2': qty(KCP2, 'm', { ideas: ['flight'], prompt: 'vₓ = 6.0 m/s and v_y = 4.9 m/s. Range back at lip height?',
    traps: [tr(KCP2 / 2, 'half-flight')], hints: H(`Airtime 2v_y/g = ${N(airtime(4.9))} s.`, '× vₓ.', 'm.'), solution: `6.0 × ${N(airtime(4.9))} = ${Q(KCP2, 'm')}.` }),
  'kc-p-3': choice('A glove is dropped and a rider rolls off the same height at the same moment. Which lands first (no air resistance)?', 'They land at the same time',
    [['The rider', 'heavier-falls-faster'], ['The glove', 'heavier-falls-faster'], ['It depends on the rider’s speed', 'horizontal-sets-time']],
    { ideas: ['independence'], level: 'beginner', hints: H('Vertical motion is the same for both.', 'Both start with v_y = 0.', 'Same height, same g.'), solution: 'Both fall the same height from v_y = 0: same time.' })
};
export const P_IDS = ['p-p-flight', 'p-p-drop'];
export function airPractice(n) {
  const [kmh, th] = pick(P_FLIGHT, n, 4), [h, vx, t] = pick(P_DROP, n, 5);
  const v = kmh / 3.6, L = launch(v, th), T = airtime(L.vy), Hh = peakHeight(L.vy), Rr = range(L.vx, L.vy), X = vx * fallTime(h);
  return arrange({
    brief: `A new takeoff: ${N(kmh)} km/h at ${th}°, with a level landing. And a new drop: ${N(h)} m at ${N(vx)} m/s.`,
    sheet: { flight: [kmh, th], drop: [h, vx] },
    'p-p-flight': qtys([['t', 'Airtime', T, 's', [[T / 2, 'half-flight'], [2 * v / G, 'speed-not-component']]], ['h', 'Peak above the lip', Hh, 'm', [[L.vy ** 2 / G, 'no-two'], [L.vy * T, 'no-gravity']]],
      ['r', 'Range at lip height', Rr, 'm', [[Rr / 2, 'half-flight'], [v * T, 'speed-not-component'], [L.vy * T, 'sin-cos-swap']]]],
      { ideas: ['flight'], level: 'advanced', prompt: `A takeoff at ${N(kmh)} km/h, ${th}° above horizontal, landing level with the lip. Airtime, peak and range? (Turn km/h into m/s first: ÷ 3.6. Three significant figures.)`,
        hints: H(`v = ${N(kmh)} ÷ 3.6 = ${N(v)} m/s; vₓ = v cos ${th}°, v_y = v sin ${th}°.`, 'Airtime 2v_y/g; peak v_y²/2g.', 'Range = vₓ × airtime.'),
        solution: `vₓ ≈ ${N(L.vx)}, v_y ≈ ${N(L.vy)} m/s. Airtime ≈ ${Q(T, 's')}; peak ≈ ${Q(Hh, 'm')}; range ≈ ${Q(Rr, 'm')}.` }),
    'p-p-drop': qtys([['t', 'Fall time', fallTime(h), 's', [[h / vx, 'horizontal-sets-time'], [2 * h / G, 'no-sqrt']]], ['x', 'Landing distance from the edge', X, 'm', [[h, 'height-for-distance'], [X / 2, 'half-flight']]]],
      { ideas: ['independence', 'predict-landing'], prompt: `A rider rolls straight off a ${N(h)} m drop at ${N(vx)} m/s (horizontal). Fall time, and landing distance from the edge?`,
        hints: H('The fall time comes from the height only.', `t = √(2 × ${N(h)} ÷ ${N(G)}).`, `Across = ${N(vx)} × t.`), solution: `t = √(${N(2 * h)} ÷ ${N(G)}) = ${Q(t, 's')}; ${N(vx)} × ${N(t)} = ${Q(X, 'm')}.` })
  }, 'v' + n);
}

// ================================================================ the Engineer level (spec addendum 1, A7)
// Optional at every level: never part of a lesson's graded list, a badge or the final.
// Every number comes from the model (logic/model.js); level 'advanced' (Engineer) throughout.
const E = o => ({ level: 'advanced', ...o });
const LAND_PARTS = slopeParts(V_LAND), LAND_SPEED = mag(V_LAND), LAND_VY = V_LAND.y, TO_SLOPE = LAND_DEG - SLOPE_DEG;
const E1 = {
  'e-m-range': qtys([['fast', `Gate speed from ${GATE_FRAMES - 1} frames`, GATE_FAST, 'm/s', [[V_TOP, 'nominal-only', `That’s the ${GATE_FRAMES}-frame value. Use ${GATE_FRAMES - 1} and ${GATE_FRAMES + 1}.`]]],
    ['slow', `Gate speed from ${GATE_FRAMES + 1} frames`, GATE_SLOW, 'm/s', [[V_TOP, 'nominal-only', `That’s the ${GATE_FRAMES}-frame value. Use ${GATE_FRAMES - 1} and ${GATE_FRAMES + 1}.`]]]],
    E({ ideas: ['average-velocity'], prompt: `Each gate crossing is read to the nearest frame, so the ${GATE_FRAMES}-frame count could really be ${GATE_FRAMES - 1} or ${GATE_FRAMES + 1}. What gate speeds do ${GATE_FRAMES - 1} and ${GATE_FRAMES + 1} frames give? (three significant figures)`,
      hints: H('Turn each count into seconds.', `${GATE_FRAMES - 1} ÷ ${FPS} and ${GATE_FRAMES + 1} ÷ ${FPS}.`, `${N(GATES.d)} m ÷ each time.`),
      solution: `${N(GATES.d)} ÷ (${GATE_FRAMES - 1}/${FPS}) ≈ ${Q(GATE_FAST, 'm/s')}; ${N(GATES.d)} ÷ (${GATE_FRAMES + 1}/${FPS}) ≈ ${Q(GATE_SLOW, 'm/s')}. The true speed is somewhere in between.` })),
  'e-m-spread30': qty(SPREAD_30, 'm/s', E({ ideas: ['average-velocity'], prompt: `Suppose the same run were filmed at ${FPS_SLOW} frames per second. The gates would be ${SLOW_FRAMES} frames apart, and the count could be ${SLOW_FRAMES - 1} or ${SLOW_FRAMES + 1}. How far apart are the two speed estimates now (largest − smallest)?`,
    traps: [tr(SPREAD_240, 'fps-ignored', `That’s the spread at ${FPS} fps. Redo it with ${FPS_SLOW} frames per second.`), tr(SLOW_FAST - V_TOP, 'one-side', `That’s only one side of ${N(V_TOP)}. Subtract the slow estimate from the fast one.`)],
    hints: H(`${SLOW_FRAMES - 1}/${FPS_SLOW} s and ${SLOW_FRAMES + 1}/${FPS_SLOW} s.`, `${N(GATES.d)} ÷ each: ${N(SLOW_FAST)} and ${N(SLOW_SLOW)}.`, 'Subtract.'),
    solution: `${N(SLOW_FAST)} − ${N(SLOW_SLOW)} ≈ ${Q(SPREAD_30, 'm/s')}, about ${Math.round(SPREAD_30 / SPREAD_240)} times the ${N(SPREAD_240)} m/s spread at ${FPS} fps. That’s why video analysis films fast.` })),
  'e-m-fwd': qty(FWD_V, 'm/s', E({ ideas: ['instantaneous-velocity'], fig: 'frames', prompt: `Estimate the velocity at frame 480 using only frame 480 (s = ${N(s2)} m) and frame 504 (s = ${R(s21, 4)} m): a forward difference.`,
    traps: [tr(V_480, 'centred-answer', 'That’s the centred estimate. Use only frames 480 and 504.'), tr(s21 / 2.1, 'position-over-time', 'Use the change in position over the change in time.'), tr(s21 - s2, 'no-divide-dt', `That’s Δs. Divide by Δt = ${N(FWD_STEP)} s.`)],
    hints: H('Δs over Δt.', `Δs = ${N(s21 - s2)} m.`, `Δt = 24 frames = ${N(FWD_STEP)} s.`),
    solution: `${N(s21 - s2)} ÷ ${N(FWD_STEP)} = ${N(FWD_V)} m/s. It overshoots the true ${Q(V_480, 'm/s')} by ½aΔt = ½(${N(DROP.a)})(${N(FWD_STEP)}) = ${N(FWD_V - V_480)} m/s.` })),
  'e-m-centred': choice(`Why did the centred estimate (frames 456 and 504) give exactly ${N(V_480)} m/s when the forward one didn’t?`, 'With constant acceleration, the speed gained after the instant matches the speed below it before, so a centred average lands on the instant',
    [['The centred interval is longer', 'interval-size', `Both are ${N(2 * FWD_STEP)} s or less. Where the interval sits matters, not its length.`], ['Frame 456 was measured more carefully', 'measurement-not-method', 'The frames are exact here. It’s the method.'],
      ['Centred estimates are always exact, for any motion', 'always-exact', 'Only when the acceleration is constant.']],
    E({ ideas: ['instantaneous-velocity'], hints: H('Is the rider speeding up steadily?', 'Compare the speed just before and just after.', 'They balance around the middle.'),
      solution: 'With a constant acceleration, v rises in a straight line, so the average over a centred interval is the value in the middle. A forward interval only sees the faster half.' })),
  'e-m-cable': qty(CABLE_REL, 'm/s', E({ ideas: ['reference-frames'], prompt: `The crew’s cable camera (fictional) runs along a wire beside the run-in at ${N(CABLE_V)} m/s, forward. What’s the rider’s velocity relative to the camera, positive forward?`,
    traps: [tr(V_TOP + CABLE_V, 'added-velocities', 'They move the same way: subtract.'), tr(-CABLE_REL, 'sign-flip', 'That’s the camera relative to the rider.'), tr(V_TOP, 'ground-frame', 'That’s relative to the ground.')],
    hints: H('Relative velocity = v_rider − v_camera.', `${N(V_TOP)} − ${N(CABLE_V)}.`, 'Still forward.'),
    solution: `${N(V_TOP)} − ${N(CABLE_V)} = +${Q(CABLE_REL, 'm/s')}: in the camera’s picture the rider creeps ahead.` }))
};
const E2 = {
  'e-g-mvt': qty(T_AVG, 's', E({ ideas: ['read-xt'], fig: 'xt', prompt: `Over the whole ground run (0 to ${N(T_TAKE)} s, ${N(S_TAKE)} m), at what time is the rider’s instantaneous velocity equal to their average velocity?`,
    traps: [tr(T_TAKE / 2, 'midpoint-time', `The middle of the time isn’t where the speed is average. Solve ${N(DROP.a)}t = ${N(V_AVG_RUN)}.`), tr(V_AVG_RUN, 'velocity-for-time', 'That’s the average velocity. When is v equal to it?')],
    hints: H(`Average = ${N(S_TAKE)} ÷ ${N(T_TAKE)}.`, `That’s ${N(V_AVG_RUN)} m/s.`, `On the drop-in, v = ${N(DROP.a)}t.`),
    solution: `Average ${N(V_AVG_RUN)} m/s; ${N(DROP.a)}t = ${N(V_AVG_RUN)} gives t = ${Q(T_AVG, 's')} (frame ${Math.round(T_AVG * FPS)}). On the x–t graph, the tangent there is parallel to the chord from start to lip.` })),
  'e-g-second-diff': qty(DIFF_A, 'm/s²', E({ ideas: ['read-xt'], fig: 'frames', prompt: `Using only the frame table: s = ${N(DIFF_S[0])} m at frame ${DIFF.frames[0]}, ${N(DIFF_S[1])} m at frame ${DIFF.frames[1]} and ${N(DIFF_S[2])} m at frame ${DIFF.frames[2]} (each ${N(DIFF.dt)} s apart). Find the acceleration from the positions alone.`,
    traps: [tr((DIFF_S[2] - 2 * DIFF_S[1] + DIFF_S[0]) / DIFF.dt, 'dt-not-squared', 'Divide by Δt², not Δt.'), tr(DIFF_S[2] - 2 * DIFF_S[1] + DIFF_S[0], 'no-divide-dt', 'That’s in metres. Divide by Δt².'), tr(V_480, 'velocity-for-acceleration', `That’s the velocity at frame ${DIFF.frames[1]}.`)],
    hints: H(`Changes: ${N(DIFF_S[1] - DIFF_S[0])} m, then ${N(DIFF_S[2] - DIFF_S[1])} m.`, `Change in the changes: ${N(DIFF_S[2] - 2 * DIFF_S[1] + DIFF_S[0])} m.`, `÷ Δt² = ${N(DIFF.dt * DIFF.dt)} s².`),
    solution: `(${N(DIFF_S[2])} − 2(${N(DIFF_S[1])}) + ${N(DIFF_S[0])}) ÷ ${N(DIFF.dt)}² = ${N(DIFF_S[2] - 2 * DIFF_S[1] + DIFF_S[0])} ÷ ${N(DIFF.dt * DIFF.dt)} = ${Q(DIFF_A, 'm/s²')}, the drop-in’s acceleration, from positions only.` })),
  'e-g-bite-v': qty(BITE_V, 'm/s', E({ ideas: ['area-displacement'], fig: 'bite', prompt: `On another stop (fictional), the brakes take ${N(BITE.t)} s to bite: the a–t graph falls in a straight line from 0 to −${N(BITE.a)} m/s² over ${N(BITE.t)} s, then stays at −${N(BITE.a)} m/s². Entry speed ${N(V_TOP)} m/s. What’s the speed at ${N(BITE.t)} s?`,
    traps: [tr(V_TOP - BITE.t * BITE.a, 'no-half', 'It’s a triangle: halve it.'), tr(BITE_LOST, 'change-for-velocity', `That’s the change. Subtract it from ${N(V_TOP)}.`)],
    hints: H('Area under a–t is Δv.', `A triangle: ½ × ${N(BITE.t)} × ${N(BITE.a)}.`, `${N(V_TOP)} − ${N(BITE_LOST)}.`),
    solution: `Δv = −½(${N(BITE.t)})(${N(BITE.a)}) = −${N(BITE_LOST)} m/s, so v = ${Q(BITE_V, 'm/s')}.` })),
  'e-g-bite-t': qty(BITE_T, 's', E({ ideas: ['area-displacement'], fig: 'bite', prompt: 'Same stop. How long from the brakes going on until the rider stops?',
    traps: [tr(V_TOP / BITE.a, 'instant-brakes', `That’s if the brakes bit at once. Add the first ${N(BITE.t)} s properly.`), tr(BITE_V / BITE.a, 'one-stage', `Add the first ${N(BITE.t)} s.`)],
    hints: H(`First ${N(BITE.t)} s: down to ${N(BITE_V)} m/s.`, `Then ${N(BITE_V)} ÷ ${N(BITE.a)}.`, 'Add.'),
    solution: `${N(BITE.t)} + ${N(BITE_V / BITE.a)} = ${Q(BITE_T, 's')}, longer than ${N(V_TOP)} ÷ ${N(BITE.a)} = ${N(V_TOP / BITE.a)} s with instant brakes.` }))
};
const E3 = {
  'e-c-react': qty(REACT_D, 'm', E({ ideas: ['stopping-distance'], fig: 'brake', prompt: `Before braking, the rider rolls on for a reaction time of ${N(REACT)} s (a classroom number for this lab). Then the brakes give ${N(-BRAKE.a)} m/s². Total distance to stop from ${N(V_TOP)} m/s?`,
    traps: [tr(STOP.dx, 'no-reaction', 'Add the distance rolled before the brakes go on.'), tr(V_TOP * REACT, 'one-stage', 'Add the braking distance.')],
    hints: H(`Reaction: v × ${N(REACT)}.`, 'Braking: v²/2a.', 'Add.'),
    solution: `${N(V_TOP * REACT)} + ${N(STOP.dx)} = ${Q(REACT_D, 'm')}.` })),
  'e-c-react2': qty(REACT_D2, 'm', E({ ideas: ['stopping-distance'], prompt: `Same reaction time (${N(REACT)} s, a classroom number for this lab) and brakes, from ${N(2 * V_TOP)} m/s. Total distance?`,
    traps: [tr(4 * REACT_D, 'all-squared', 'Only the braking part grows with v². The reaction part doubles.'), tr(D2, 'no-reaction'), tr(2 * REACT_D, 'linear-in-v', 'The braking part is × 4.')],
    hints: H(`Reaction: ${N(2 * V_TOP)} × ${N(REACT)}.`, `Braking: ${N(4 * V_TOP * V_TOP)} ÷ ${N(-2 * BRAKE.a)}.`, 'Add.'),
    solution: `${N(2 * V_TOP * REACT)} + ${N(D2)} = ${Q(REACT_D2, 'm')}: about ${(REACT_D2 / REACT_D).toFixed(1)} × ${N(REACT_D)} m, not 4 ×, because the reaction part only doubles.` })),
  'e-c-zone': qty(ZONE_A, 'm/s²', E({ ideas: ['stopping-distance'], prompt: `What steady deceleration would stop the rider from ${N(V_TOP)} m/s in ${N(ZONE)} m? (three significant figures)`,
    traps: [tr(V_TOP * V_TOP / ZONE, 'forgot-2a', 'Divide by 2Δx.'), tr(V_TOP / ZONE, 'v-not-a', 'v ÷ Δx isn’t an acceleration.'), tr(STOP.dx, 'distance-for-acceleration')],
    hints: H('v² = v₀² + 2aΔx with v = 0.', 'a = v₀² ÷ 2Δx.', `${N(V_TOP * V_TOP)} ÷ ${N(2 * ZONE)}.`),
    solution: `${N(V_TOP * V_TOP)} ÷ ${N(2 * ZONE)} ≈ ${Q(ZONE_A, 'm/s²')} (as a deceleration; −${N(ZONE_A)} m/s² with positive forward).` })),
  'e-c-quad': qty(ZONE_ROOTS[0], 's', E({ ideas: ['kinematic-equations'], prompt: `Braking from ${N(V_TOP)} m/s at ${N(-BRAKE.a)} m/s² (positive forward). When has the rider covered ${N(ZONE)} m? (three significant figures)`,
    traps: [tr(ZONE_ROOTS[1], 'later-root', `That’s after the stop at ${N(STOP.t)} s. Take the root that fits the motion.`), tr(ZONE / V_TOP, 'no-accel', `${N(ZONE)} ÷ ${N(V_TOP)} ignores the braking.`), tr(STOP.t, 'stop-time', `That’s when they stop, at ${N(STOP.dx)} m.`)],
    hints: H(`${N(ZONE)} = ${N(V_TOP)}t − ${N(-BRAKE.a / 2)}t².`, `${N(-BRAKE.a / 2)}t² − ${N(V_TOP)}t + ${N(ZONE)} = 0.`, `Quadratic formula; which root is before the stop at ${N(STOP.t)} s?`),
    solution: `t ≈ ${Q(ZONE_ROOTS[0], 's')}. The other root, ${N(ZONE_ROOTS[1])} s, is after the rider has stopped, when the equation would run them backwards, so it’s rejected.` })),
  'e-c-g-unc': qtys([['high', `g from ${GLOVE.frames - 1} frames`, G_HIGH, 'm/s²', [[G, 'nominal-only', `That’s ${GLOVE.frames} frames. Use ${GLOVE.frames - 1} and ${GLOVE.frames + 1}.`]]],
    ['low', `g from ${GLOVE.frames + 1} frames`, G_LOW, 'm/s²', [[G, 'nominal-only', `That’s ${GLOVE.frames} frames. Use ${GLOVE.frames - 1} and ${GLOVE.frames + 1}.`]]]],
    E({ ideas: ['free-fall'], fig: 'drop', prompt: `The glove’s ${GLOVE.frames} frames could really be ${GLOVE.frames - 1} or ${GLOVE.frames + 1}. What values of g does each give? (three significant figures)`,
      hints: H(`t = frames ÷ ${FPS}.`, 'g = 2h/t².', `h = ${N(GLOVE.h)} m.`),
      solution: `2(${N(GLOVE.h)}) ÷ (${GLOVE.frames - 1}/${FPS})² ≈ ${Q(G_HIGH, 'm/s²')}; 2(${N(GLOVE.h)}) ÷ (${GLOVE.frames + 1}/${FPS})² ≈ ${Q(G_LOW, 'm/s²')}. A ±${(100 / GLOVE.frames).toFixed(1)}% timing error makes about ±${(100 * (G_HIGH - G_LOW) / 2 / G).toFixed(1)}% in g.` }))
};
const E4 = {
  'e-v-drone': choice(`The crew’s camera drone (fictional) flies level at ${N(DRONE_V.x)} m/s, keeping pace with the rider across the jump. In the drone’s picture, what path does the rider follow?`, 'Straight up and back down',
    [['The same arc the ground camera sees', 'ground-frame', 'That’s the ground’s view. Subtract the drone’s velocity.'], ['A straight diagonal line', 'added-velocities'], ['A level line', 'sin-cos-swap', 'It’s the across part that cancels.']],
    E({ ideas: ['add-vectors'], fig: 'dv', hints: H('Rider’s velocity minus the drone’s.', `(${N(V_OUT.vx)}, v_y) − (${N(DRONE_V.x)}, 0).`, 'Nothing across.'),
      solution: 'Relative velocity is (0, v_y): the drone sees only the up-and-down motion, rising and falling like a tossed glove.' })),
  'e-v-avg-acc': qty(AVG_ACC, 'm/s²', E({ ideas: ['add-vectors'], fig: 'dv', prompt: `From takeoff (${N(V_OUT.vx)}, ${N(V_OUT.vy)}) m/s to lip height (${N(V_LIP.x)}, ${N(V_LIP.y)}) m/s takes ${N(AIR_T)} s. Size of the average acceleration?`,
    traps: [tr(0, 'speed-not-velocity', 'The speed is the same; the velocity isn’t.'), tr(AVG_ACC / 2, 'half-change', `The change is ${N(mag(DV))}, not ${N(mag(DV) / 2)}.`), tr(mag(DV), 'change-for-acceleration', 'That’s Δv. Divide by the time.')],
    hints: H('Δv first.', `(0, ${N(DV.y)}) m/s.`, `÷ ${N(AIR_T)} s.`),
    solution: `${N(mag(DV))} ÷ ${N(AIR_T)} ≈ ${Q(AVG_ACC, 'm/s²')}, straight down: g, from vectors alone.` })),
  'e-v-touch': qtys([['speed', 'Speed at touchdown', LAND_SPEED, 'm/s', [[V_OUT.vx + Math.abs(LAND_VY), 'added-components'], [TAKEOFF.speed, 'same-speed', `They’re ${N(-LAND.y)} m lower, so faster.`], [Math.abs(LAND_VY), 'magnitude-for-component']]],
    ['angle', 'Angle below horizontal', LAND_DEG, '°', [[90 - LAND_DEG, 'angle-from-vertical'], [TAKEOFF.deg, 'same-angle']]]],
    E({ ideas: ['resultant'], fig: 'landing', prompt: `At touchdown (${N(LAND.t)} s after takeoff), vₓ = ${N(V_OUT.vx)} m/s and v_y = ${N(V_OUT.vy)} − ${N(G)}(${N(LAND.t)}) m/s. Find the speed, and the angle below horizontal. (three significant figures)`,
      hints: H(`v_y ≈ ${N(LAND_VY)} m/s.`, 'Pythagoras.', `tan⁻¹(${N(-LAND_VY)} ÷ ${N(V_OUT.vx)}).`),
      solution: `√(${N(V_OUT.vx)}² + ${N(-LAND_VY)}²) ≈ ${Q(LAND_SPEED, 'm/s')} at ${Q(LAND_DEG, '°')} below horizontal: faster than takeoff, because the rider fell ${N(-LAND.y)} m.` })),
  'e-v-perp': qty(LAND_PARTS.into, 'm/s', E({ ideas: ['components'], fig: 'slope', prompt: `The landing slope is ${N(SLOPE_DEG)}° below horizontal (1 m down for every 2 m across). How much of the ${N(LAND_SPEED)} m/s touchdown velocity goes into the slope (the component perpendicular to it)? (three significant figures)`,
    traps: [tr(Math.abs(LAND_VY), 'flat-not-slope', 'That’s into a flat landing. Use the slope’s own axes.'), tr(LAND_PARTS.along, 'sin-cos-swap', 'That’s along the slope.'), tr(LAND_SPEED, 'magnitude-for-component')],
    hints: H(`Angle between the velocity and the slope: ${N(LAND_DEG)}° − ${N(SLOPE_DEG)}°.`, `≈ ${N(TO_SLOPE)}°.`, `Into the slope = speed × sin(${N(TO_SLOPE)}°).`),
    solution: `${N(LAND_SPEED)} × sin ${N(TO_SLOPE)}° ≈ ${Q(LAND_PARTS.into, 'm/s')}. On a flat landing it would be the whole ${N(-LAND_VY)} m/s vertical part. (Along the slope: ${N(LAND_SPEED)} × cos ${N(TO_SLOPE)}° ≈ ${N(LAND_PARTS.along)} m/s.) This is physics, not advice on building landings.` }))
};
const E5 = {
  'e-p-inv-vy': qty(C2_VY, 'm/s', E({ ideas: ['launch-components'], prompt: `Clip 02 (fictional): another rider, the same ${CLIP02.deg}° lip. The frames show the peak ${CLIP02.peakFrames} frames after takeoff. What was v_y at takeoff?`,
    traps: [tr(C2_VY / 2, 'half-flight', `${N(C2_TPEAK)} s is already the time up.`), tr(C2_TPEAK, 'frames-as-seconds', 'That’s the time. Multiply by g.')],
    hints: H('At the peak, v_y = 0.', `${CLIP02.peakFrames} frames = ${N(C2_TPEAK)} s.`, 'v_y = g·t.'),
    solution: `${N(G)} × ${N(C2_TPEAK)} = ${Q(C2_VY, 'm/s')}.` })),
  'e-p-inv-v': qty(C2_V, 'm/s', E({ ideas: ['launch-components'], prompt: 'So what was Clip 02’s takeoff speed? (three significant figures)',
    traps: [tr(C2_VY / Math.cos(CLIP02.deg * Math.PI / 180), 'sin-cos-swap', 'v_y goes with sin.'), tr(C2_VY, 'magnitude-for-component')],
    hints: H(`v_y = v sin ${CLIP02.deg}°.`, `v = v_y ÷ sin ${CLIP02.deg}°.`, `${N(C2_VY)} ÷ ${N(Math.sin(CLIP02.deg * Math.PI / 180))}.`),
    solution: `${Q(C2_V, 'm/s')}, found with no speed gun.` })),
  'e-p-inv-land': qty(C2_LAND.x, 'm', E({ ideas: ['predict-landing'], fig: 'clip02', prompt: `Where does the Clip 02 rider touch down on the landing slope (knuckle ${N(KNUCKLE)} m out, 1 m down for every 2 m across), measured across from the lip? (three significant figures)`,
    traps: [tr(C2_LEVEL, 'level-landing', 'The landing slopes down.'), tr(KNUCKLE, 'knuckle-not-landing'), tr(LAND.x, 'clip-01-answer', 'That’s Clip 01. Use Clip 02’s speed.')],
    hints: H(`vₓ = ${N(C2_V)} cos ${CLIP02.deg}° ≈ ${N(C2_OUT.vx)}.`, `${N(C2_VY)}t − ${N(G / 2)}t² = −½(${N(C2_OUT.vx)}t − ${N(KNUCKLE)}).`, `Later root: t ≈ ${N(C2_LAND.t)} s.`),
    solution: `t ≈ ${N(C2_LAND.t)} s, x ≈ ${Q(C2_LAND.x, 'm')}, about ${N(-C2_LAND.y)} m below the lip.` })),
  'e-p-60': qtys([['air', 'Airtime back to lip height', AIR_60, 's', [[AIR_T, 'same-airtime'], [AIR_60 / 2, 'half-flight']]], ['peak', 'Peak height above the lip', PEAK_60, 'm', [[PEAK, 'same-peak'], [2 * PEAK_60, 'no-two']]]],
    E({ ideas: ['launch-variables'], prompt: `In the model, the same ${N(TAKEOFF.speed)} m/s at 60° instead of ${TAKEOFF.deg}°. Airtime back to lip height, and peak height? (three significant figures)`,
      hints: H(`v_y = ${N(TAKEOFF.speed)} sin 60° ≈ ${N(OUT_60.vy)}.`, 'Airtime 2v_y/g.', 'Peak v_y²/2g.'),
      solution: `${Q(AIR_60, 's')} and ${Q(PEAK_60, 'm')}, against ${N(AIR_T)} s and ${N(PEAK)} m at ${TAKEOFF.deg}°. The range is the same ${N(RANGE)} m.` })),
  'e-p-max': qty(RANGE_45, 'm', E({ ideas: ['launch-variables'], prompt: `In the model (no air resistance), the range at lip height is largest at 45°. What’s that range at ${N(TAKEOFF.speed)} m/s? (three significant figures)`,
    traps: [tr(RANGE, 'clip-01-answer', `That’s ${TAKEOFF.deg}°.`), tr(RANGE_45 / 2, 'half-flight')],
    hints: H('R = v² sin 2θ / g.', 'sin 90° = 1.', `${N(TAKEOFF.speed ** 2)} ÷ ${N(G)}.`),
    solution: `${Q(RANGE_45, 'm')}. Real jumps are not built or ridden this way; the Projectile Motion Lab stops at 35°. This is physics, not advice on speed, angle or building jumps.` }))
};
const CH = {
  'ch-acc': qty(C3_A, 'm/s²', E({ ideas: ['read-xt'], prompt: `From the drop-in frames (${CLIP03.frames[0]}: ${Q(C3_S[0], 'm')}; ${CLIP03.frames[1]}: ${Q(C3_S[1], 'm')}; ${CLIP03.frames[2]}: ${Q(C3_S[2], 'm')}), find the acceleration.`,
    traps: [tr((C3_S[2] - 2 * C3_S[1] + C3_S[0]) / C3_STEP, 'dt-not-squared'), tr(C3_S[1] / frameTime(CLIP03.frames[1], FPS), 'position-over-time')],
    hints: H(`${CLIP03.frames[1] - CLIP03.frames[0]} frames = ${N(C3_STEP)} s.`, 'Change in the changes.', '÷ Δt².'),
    solution: `(${N(C3_S[2])} − ${N(2 * C3_S[1])} + ${N(C3_S[0])}) ÷ ${N(C3_STEP * C3_STEP)} = ${Q(C3_A, 'm/s²')}.` })),
  'ch-takeoff': qty(C3_V, 'm/s', E({ ideas: ['kinematic-equations'], prompt: `The drop-in lasts ${N(CLIP03.t)} s from rest, then the run-in holds the speed to the lip. Takeoff speed?`,
    traps: [tr(solve({ v0: 0, a: C3_A, t: CLIP03.t }).dx, 'distance-for-velocity')],
    hints: H('v = v₀ + at.', `0 + ${N(C3_A)} × ${N(CLIP03.t)}.`, 'Held on the run-in.'), solution: `${Q(C3_V, 'm/s')}.` })),
  'ch-vx': qty(C3_OUT.vx, 'm/s', E({ ideas: ['launch-components'], prompt: `At ${CLIP03.deg}° above horizontal: vₓ? (three significant figures)`,
    traps: [tr(C3_OUT.vy, 'sin-cos-swap'), tr(C3_V, 'magnitude-for-component')],
    hints: H('v cos θ.', `cos ${CLIP03.deg}° ≈ ${Math.cos(CLIP03.deg * Math.PI / 180).toFixed(3)}.`, `× ${N(C3_V)}.`), solution: `${Q(C3_OUT.vx, 'm/s')}.` })),
  'ch-vy': qty(C3_OUT.vy, 'm/s', E({ ideas: ['launch-components'], prompt: 'And v_y? (three significant figures)',
    traps: [tr(C3_OUT.vx, 'sin-cos-swap'), tr(C3_V, 'magnitude-for-component')],
    hints: H('v sin θ.', `sin ${CLIP03.deg}° ≈ ${Math.sin(CLIP03.deg * Math.PI / 180).toFixed(3)}.`, `× ${N(C3_V)}.`), solution: `${Q(C3_OUT.vy, 'm/s')}.` })),
  'ch-peak': qty(C3_PEAK, 'm', E({ ideas: ['flight'], prompt: 'Peak height above the lip? (three significant figures)',
    traps: [tr(2 * C3_PEAK, 'no-two'), tr(PEAK, 'clip-01-answer')],
    hints: H('v_y²/2g.', `${N(C3_OUT.vy ** 2)} ÷ ${N(2 * G)}.`, 'm.'), solution: `${Q(C3_PEAK, 'm')}.` })),
  'ch-land': qty(C3_LAND.x, 'm', E({ ideas: ['predict-landing'], prompt: 'Touchdown on the landing slope, across from the lip? (three significant figures)',
    traps: [tr(range(C3_OUT.vx, C3_OUT.vy), 'level-landing'), tr(KNUCKLE, 'knuckle-not-landing')],
    hints: H(`y = ${N(C3_OUT.vy)}t − ${N(G / 2)}t²; x = ${N(C3_OUT.vx)}t.`, `Slope: y = −½(x − ${N(KNUCKLE)}).`, `Later root: t ≈ ${N(C3_LAND.t)} s.`),
    solution: `t ≈ ${N(C3_LAND.t)} s; x ≈ ${Q(C3_LAND.x, 'm')}, ${N(-C3_LAND.y)} m below the lip.` })),
  'ch-touch-speed': qty(mag(C3_V_LAND), 'm/s', E({ ideas: ['resultant'], prompt: 'Speed at touchdown? (three significant figures)',
    traps: [tr(C3_V, 'same-speed'), tr(C3_OUT.vx + Math.abs(C3_V_LAND.y), 'added-components')],
    hints: H(`v_y = ${N(C3_OUT.vy)} − ${N(G)}(${N(C3_LAND.t)}).`, `≈ ${N(C3_V_LAND.y)} m/s.`, 'Pythagoras with vₓ.'),
    solution: `√(${N(C3_OUT.vx)}² + ${N(-C3_V_LAND.y)}²) ≈ ${Q(mag(C3_V_LAND), 'm/s')}.` })),
  'ch-stop': qty(C3_STOP, 'm', E({ ideas: ['stopping-distance'], prompt: `On the flat run-out the frames show ${N(CLIP03.roll)} m/s. After a ${N(REACT)} s reaction (a classroom number for this lab), the rider brakes at ${N(CLIP03.brake)} m/s². Distance from the reaction starting to the stop?`,
    traps: [tr(stoppingDistance(CLIP03.roll, CLIP03.brake), 'no-reaction'), tr(CLIP03.roll * REACT + CLIP03.roll ** 2 / CLIP03.brake, 'forgot-2a')],
    hints: H(`Reaction: ${N(CLIP03.roll)} × ${N(REACT)}.`, `Braking: ${N(CLIP03.roll ** 2)} ÷ ${N(2 * CLIP03.brake)}.`, 'Add.'),
    solution: `${N(CLIP03.roll * REACT)} + ${N(stoppingDistance(CLIP03.roll, CLIP03.brake))} = ${Q(C3_STOP, 'm')}.` }))
};
// The benches, by lesson, and the challenge (graded parts in order).
export const ENGINEER = { frames: Object.keys(E1), graphs: Object.keys(E2), brakes: Object.keys(E3), vectors: Object.keys(E4), air: Object.keys(E5) };
export const ENGINEER_WRITTEN = { air: ['e-p-drag'] };
export const CHALLENGE_IDS = Object.keys(CH);
export const ENGINEER_MINUTES = { frames: 15, graphs: 12, brakes: 15, vectors: 12, air: 18, challenge: 25 };

// ================================================================ written answers (A7), saved for the Run Report
export const WRITTEN = {
  'm-write': { skills: ['instantaneous-velocity'], label: 'Average or instantaneous? (Lesson 1)', prompt: `${CREW.coach} asks: “Why isn’t the speed at 2.0 s just ${N(s2)} m ÷ 2.0 s?” Explain using the frames. Then reflect: where have you felt the difference between average and instantaneous speed on a ride? (Saved for your tutor and printed on the Unit 2 Report.)`,
    sample: `${N(s2)} ÷ 2.0 = ${N(s2 / 2)} m/s is an average over the whole two seconds from the start. The rider was speeding up the whole time, so at 2.0 s they were going faster than that average. Frames close on either side of frame 480 (1.9 s and 2.1 s) give ${N(s21 - s19)} m in 0.2 s, which is ${N((s21 - s19) / 0.2)} m/s. On a ride, the average for a whole descent can be much lower than how fast you are going at the bottom.` },
  'g-write': { skills: ['read-vt'], label: 'The level part of v–t (Lesson 2)', prompt: 'Explain to a new crew member what the level part of the v–t graph means, and why its area is a rectangle. Then reflect: where on a ride have you held a steady speed? (Saved for your tutor and printed on the Unit 2 Report.)',
    sample: `Level means the velocity isn’t changing: constant velocity, so the acceleration is zero. The area under a level line is velocity × time, which is a rectangle: ${N(V_TOP)} m/s × ${N(RUN.t)} s = ${N(RUN_IN)} m on the run-in. On a ride, a flat fire road at a steady pace is a level line.` },
  'c-write': { skills: ['stopping-distance'], label: 'Twice as fast, four times the zone (Lesson 3)', prompt: `${CREW.coach} asks: “Why does coming in twice as fast need four times the braking zone?” Explain with the equation and the v–t graph. Then reflect: where on a ride have you noticed it takes much longer to stop from higher speed? (Saved for your tutor and printed on the Unit 2 Report.)`,
    sample: `The stopping distance is d = v²/2a. The speed is squared, so twice the speed gives 2² = 4 times the distance with the same brakes: ${N(STOP.dx)} m becomes ${N(D2)} m. On the v–t graph the braking is a triangle: twice the speed doubles its height, and with the same deceleration it takes twice as long, so the base doubles too. Twice the height and twice the base make four times the area.` },
  'v-write': { skills: ['resultant'], label: 'Same speed, new direction (Lesson 4)', prompt: `${CREW.coach} asks: “If the speed at takeoff and at lip height is the same, did anything change?” Explain with the arrows. Then reflect: where on a ride have you changed direction without changing speed? (Saved for your tutor and printed on the Unit 2 Report.)`,
    sample: `Yes: the velocity changed. Velocity is a vector, so its direction counts. At takeoff the arrow points ${TAKEOFF.deg}° up; at lip height it points ${TAKEOFF.deg}° down, with the same size, ${N(TAKEOFF.speed)} m/s. Subtracting the arrows gives a change of ${N(mag(DV))} m/s straight down, which is g × the airtime. Going round a berm at a steady speed also changes direction.` },
  'p-write': { skills: ['launch-variables'], label: 'Your Projectile Motion Lab readings (Lesson 5)', prompt: `Open the Projectile Motion Lab with ${CREW.clip}’s settings (${N(JUMP_LAB.kmh)} km/h, ${JUMP_LAB.deg}°, takeoff 0 m, landing 0 m, then ${N(JUMP_LAB.landings[1])} m). Record its landing distances and compare them with yours. Then reflect: why can a takeoff’s speed matter more than its angle? (Saved for your tutor and printed on the Unit 2 Report.)`,
    sample: `The Projectile Motion Lab gave about ${N(RANGE)} m with a level landing and about ${N(LAND.x)} m with the landing at ${N(JUMP_LAB.landings[1])} m, the same as my calculations (${N(RANGE)} m and ${N(LAND.x)} m). The range at lip height is v² sin 2θ / g, so it grows with the square of the speed: a small change in speed changes the range a lot, while 30° and 60° give the same range. (That’s physics, not advice on how fast to ride.)` }
};
// The Engineer level's two written answers (spec addendum 1, A7), saved for the Run Report's Engineer page.
WRITTEN['e-p-drag'] = { skills: ['independence'], engineer: true, label: 'If the air pushed back (Engineer, Lesson 5)',
  prompt: `${CREW.coach} asks: “If air resistance were in the model, how would ${CREW.clip}’s path change?” Explain for vₓ, the peak, the range and the shape. Then say which of the model’s assumptions (the point rider, constant acceleration on each segment, only g in the air) you’d test first, and how. (Saved for the Unit 2 Report.)`,
  sample: `Air resistance pushes against the velocity, so in the air it has a backward part and, on the way up, a downward part. vₓ would fall during the flight instead of staying at ${N(V_OUT.vx)} m/s, so the air frames’ x-gaps would shrink. The rider would rise less than ${N(PEAK)} m and land short of ${N(LAND.x)} m. The way down would be steeper than the way up, so the path wouldn’t be a symmetric parabola. I’d test “only g in the air” first: compare the x-gaps between the air frames early and late in the flight. If they shrink, something acts across.` };
WRITTEN['ch-write'] = { skills: ['launch-variables'], engineer: true, label: 'Your note on Clip 03 (Engineer challenge)',
  prompt: `Write ${CREW.coach} a short note: which single assumption in your Clip 03 chain is most likely to make the prediction wrong, and would the real touchdown be nearer or further than ${N(C3_LAND.x)} m? Then reflect: what did the frames let you find that a stopwatch couldn’t? (Saved for the Unit 2 Report.)`,
  sample: `The assumption I trust least is that the rider leaves the lip at the full ${N(C3_V)} m/s with no air resistance. Drag acts for the whole flight and the lip takes a little speed, and both make the real takeoff and flight slower, so the real touchdown would be nearer than ${N(C3_LAND.x)} m. The frames gave me what a stopwatch can’t: the acceleration from three positions, the speed at one instant and the exact moment of the peak.` };
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'frames', n: 1, title: 'Motion in One Dimension', short: 'Motion in One Dimension', minutes: '35', focus: 'Motion in One Dimension', badge: 'Motion in One Dimension', blurb: 'Turn frames into seconds, check the timing gates, estimate a speed at one instant, and keep the signs straight on the run-out.', graded: Object.keys(L1) },
  { id: 'graphs', n: 2, title: 'Motion Graphs', short: 'Motion Graphs', minutes: '35', focus: 'Motion Graphs', badge: 'Motion Graphs', blurb: 'Read the ground run’s x–t, v–t and a–t graphs: slopes, tangents and the area that tells you how far.', graded: Object.keys(L2) },
  { id: 'brakes', n: 3, title: 'Constant Acceleration and Free Fall', short: 'Constant Acceleration and Free Fall', minutes: '35', focus: 'Constant Acceleration and Free Fall', badge: 'Constant Acceleration and Free Fall', blurb: 'Choose the right equation, work out the braking zone and why it grows with v², and measure g from a dropped glove.', graded: Object.keys(L3) },
  { id: 'vectors', n: 4, title: 'Vectors', short: 'Vectors', minutes: '35', focus: 'Vectors', badge: 'Vectors', blurb: 'Split the ramp and the takeoff into components, add the start-to-lip arrows, and find a change in velocity.', graded: Object.keys(L4) },
  { id: 'air', n: 5, title: 'Projectile Motion', short: 'Projectile Motion', minutes: '35', focus: 'Projectile Motion', badge: 'Projectile Motion', blurb: 'From the takeoff frames, predict the airtime, the peak, the range and the touchdown, then check it in the Projectile Motion Lab.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5), ...arrange(E1), ...arrange(E2), ...arrange(E3), ...arrange(E4), ...arrange(E5), ...arrange(CH) };
export const PRACTICE = {
  frames: { ids: M_IDS, questions: framesPractice, count: Math.max(P_GATE.length, P_ACC.length), button: 'New gate reading and braking zone', note: 'New gates, a new frame count and a new braking zone.' },
  graphs: { ids: G_IDS, questions: graphsPractice, count: P_AREA.length, button: 'New run graph', note: 'A new run: speeding up from rest, then holding speed.' },
  brakes: { ids: C_IDS, questions: brakesPractice, count: Math.max(P_STOP.length, P_FALL.length), button: 'New braking zone and drop', note: 'A new entry speed and deceleration, and a new drop.' },
  vectors: { ids: V_IDS, questions: vectorsPractice, count: Math.max(P_COMP.length, P_SUM.length), button: 'New arrow and sum', note: 'A new velocity to split, and two new legs to add.' },
  air: { ids: P_IDS, questions: airPractice, count: Math.max(P_FLIGHT.length, P_DROP.length), button: 'New takeoff and drop', note: 'A new takeoff inside the Projectile Motion Lab’s sliders, and a new roll-off drop.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-m-gate', 'f-m-acc', 'f-m-disp', 'f-g-slope', 'f-g-area', 'f-g-vt', 'f-c-stop', 'f-c-fall', 'f-c-multi', 'f-v-comp', 'f-v-res', 'f-v-dir', 'f-p-air', 'f-p-range', 'f-p-drop'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-m-gate': ['average-velocity'], 'f-m-acc': ['acceleration'], 'f-m-disp': ['distance-displacement'],
  'f-g-slope': ['read-xt'], 'f-g-area': ['area-displacement'], 'f-g-vt': ['read-vt'],
  'f-c-stop': ['stopping-distance'], 'f-c-fall': ['free-fall'], 'f-c-multi': ['multi-stage'],
  'f-v-comp': ['components'], 'f-v-res': ['resultant'], 'f-v-dir': ['resultant'],
  'f-p-air': ['flight'], 'f-p-range': ['flight'], 'f-p-drop': ['predict-landing']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]].
export function finalKeys(X) {
  const [d, fr] = X['f-m-gate'], [mv, mt] = X['f-m-acc'], [f, b] = X['f-m-disp'], [t1, x1, t2, x2] = X['f-g-slope'], [av, at1, at2] = X['f-g-area'], [vt, vv] = X['f-g-vt'];
  const [sv, sa] = X['f-c-stop'], [h] = X['f-c-fall'], [a1, mt1, a2] = X['f-c-multi'], [cs, cth] = X['f-v-comp'], [rx, ry] = X['f-v-res'], [dx, dy] = X['f-v-dir'], [pvy] = X['f-p-air'], [rvx, rvy] = X['f-p-range'], [dh, dvx] = X['f-p-drop'];
  const ft = frameTime(fr, FPS), c = fromPolar(cs, cth), dir = below(vec(dx, -dy)), mv1 = solve({ v0: 0, a: a1, t: mt1 }), st2 = stoppingDistance(mv1.v, a2), dt = fallTime(dh);
  return {
    'f-m-gate': [d / ft, 'm/s', [[d * ft, 'multiplied'], [ft / d, 'inverted-rate'], [d / fr, 'frames-as-seconds']]],
    'f-m-acc': [solve({ v0: mv, v: 0, t: mt }).a, 'm/s²', [[mv / mt, 'sign-dropped'], [-mv * mt, 'multiplied']]],
    'f-m-disp': [f - b, 'm', [[f + b, 'distance-for-displacement'], [b - f, 'sign-flip']]],
    'f-g-slope': [(x2 - x1) / (t2 - t1), 'm/s', [[x2 / t2, 'position-over-time']]],
    'f-g-area': [0.5 * av * at1 + av * at2, 'm', [[av * (at1 + at2), 'rectangle-not-triangle'], [av * at2, 'one-piece']]],
    'f-g-vt': [vv / vt, 'm/s²', [[vt / vv, 'inverted-rate'], [vv, 'height-not-slope']]],
    'f-c-stop': [stoppingDistance(sv, sa), 'm', [[sv * sv / sa, 'forgot-2a'], [sv / sa, 'time-for-distance']]],
    'f-c-fall': [fallTime(h), 's', [[h / G, 'no-sqrt'], [Math.sqrt(h / G), 'no-two']]],
    'f-c-multi': [mv1.dx + st2, 'm', [[mv1.dx, 'one-stage'], [st2, 'one-stage']]],
    'f-v-comp': [c.x, 'm/s', [[c.y, 'sin-cos-swap'], [cs, 'magnitude-for-component']]],
    'f-v-res': [mag(vec(rx, -ry)), 'm/s', [[rx + ry, 'added-components']]],
    'f-v-dir': [dir, '°', [[90 - dir, 'angle-from-vertical']]],
    'f-p-air': [airtime(pvy), 's', [[timeToPeak(pvy), 'half-flight']]],
    'f-p-range': [range(rvx, rvy), 'm', [[range(rvx, rvy) / 2, 'half-flight'], [rvy * airtime(rvy), 'sin-cos-swap']]],
    'f-p-drop': [dvx * dt, 'm', [[dt, 'time-for-distance'], [dh, 'height-for-distance']]]
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), ideas = id => FINAL_SKILLS[id];
  const F = (id, level, prompt, hints, solution, msgs = {}) => { const [v, unit, traps] = K[id]; return qty(v, unit, { ideas: ideas(id), level, prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code, msgs[code])) }); };
  const [d, fr] = X['f-m-gate'], [mv, mt] = X['f-m-acc'], [f, b] = X['f-m-disp'], [t1, x1, t2, x2] = X['f-g-slope'], [av, at1, at2] = X['f-g-area'], [vt, vv] = X['f-g-vt'];
  const [sv, sa] = X['f-c-stop'], [h] = X['f-c-fall'], [a1, mt1, a2] = X['f-c-multi'], [cs, cth] = X['f-v-comp'], [rx, ry] = X['f-v-res'], [dx, dy] = X['f-v-dir'], [pvy] = X['f-p-air'], [rvx, rvy] = X['f-p-range'], [dh, dvx] = X['f-p-drop'];
  const v = id => K[id][0], U = id => Q(K[id][0], K[id][1]);
  return arrange({
    brief: `Round ${X.id}: a new clip from ${CREW.park}, with new numbers. Type each answer with its unit, to three significant figures where it isn’t exact. Positive is forward (or up) unless a question says otherwise.`,
    round: X,
    'f-m-gate': F('f-m-gate', 'beginner', `Gates ${N(d)} m apart, crossed ${fr} frames apart at ${FPS} fps. Average velocity, positive forward?`, H(`Time = ${fr} ÷ ${FPS}.`, 'Displacement ÷ time.', `${N(d)} ÷ ${N(fr / FPS)}.`), `${fr} ÷ ${FPS} = ${N(fr / FPS)} s; ${N(d)} ÷ ${N(fr / FPS)} = +${U('f-m-gate')}.`),
    'f-m-acc': F('f-m-acc', 'intermediate', `Braking from ${N(mv)} m/s to rest in ${N(mt)} s, positive forward. Acceleration?`, H('(v − v₀) ÷ t.', `(0 − ${N(mv)}) ÷ ${N(mt)}.`, 'Slowing while moving forward: negative.'), `(0 − ${N(mv)}) ÷ ${N(mt)} = ${U('f-m-acc')}.`),
    'f-m-disp': F('f-m-disp', 'beginner', `${N(f)} m forward, then ${N(b)} m back. Displacement, positive forward?`, H('Final − start.', `${N(f)} − ${N(b)}.`, 'Which side of the start?'), `${N(f)} − ${N(b)} = +${U('f-m-disp')}.`),
    'f-g-slope': F('f-g-slope', 'beginner', `A straight x–t line from (${N(t1)} s, ${N(x1)} m) to (${N(t2)} s, ${N(x2)} m). Velocity?`, H('Slope = rise ÷ run.', `${N(x2 - x1)} m over ${N(t2 - t1)} s.`, 'Divide.'), `${N(x2 - x1)} ÷ ${N(t2 - t1)} = ${U('f-g-slope')}.`),
    'f-g-area': F('f-g-area', 'intermediate', `v–t: from rest to ${N(av)} m/s in ${N(at1)} s, then level for ${N(at2)} s. Displacement?`, H('Triangle, then rectangle.', `½ × ${N(at1)} × ${N(av)}.`, `+ ${N(at2)} × ${N(av)}.`), `${N(0.5 * av * at1)} + ${N(av * at2)} = ${U('f-g-area')}.`),
    'f-g-vt': F('f-g-vt', 'beginner', `v–t from (0 s, 0 m/s) to (${N(vt)} s, ${N(vv)} m/s). Acceleration?`, H('Slope of v–t.', `Rise ${N(vv)} m/s.`, `Run ${N(vt)} s.`), `${N(vv)} ÷ ${N(vt)} = ${U('f-g-vt')}.`),
    'f-c-stop': F('f-c-stop', 'intermediate', `Braking from ${N(sv)} m/s at ${N(sa)} m/s² to rest. Stopping distance?`, H('No time given.', 'd = v² ÷ 2a.', `${N(sv * sv)} ÷ ${N(2 * sa)}.`), `${N(sv * sv)} ÷ ${N(2 * sa)} = ${U('f-c-stop')}.`),
    'f-c-fall': F('f-c-fall', 'intermediate', `Dropped from ${N(h)} m (no air resistance). Fall time?`, H('Δy = ½gt².', 't = √(2h/g).', `√(${N(2 * h)} ÷ ${N(G)}).`), `√(${N(2 * h)} ÷ ${N(G)}) = ${U('f-c-fall')}.`),
    'f-c-multi': F('f-c-multi', 'advanced', `From rest at ${N(a1)} m/s² for ${N(mt1)} s, then braking at ${N(a2)} m/s² to a stop. Total distance?`, H(`Stage 1 ends at ${N(a1 * mt1)} m/s.`, `Stage 1: ½ × ${N(a1)} × ${N(mt1)}².`, `Stage 2: ${N(a1 * mt1)}² ÷ ${N(2 * a2)}.`), `${N(0.5 * a1 * mt1 * mt1)} + ${N((a1 * mt1) ** 2 / (2 * a2))} = ${U('f-c-multi')}.`),
    'f-v-comp': F('f-v-comp', 'intermediate', `${N(cs)} m/s at ${cth}° above horizontal. Horizontal component? (three significant figures)`, H('Across = v cos θ.', `cos ${cth}°.`, `${N(cs)} × cos ${cth}°.`), `${N(cs)} cos ${cth}° ≈ ${U('f-v-comp')}.`),
    'f-v-res': F('f-v-res', 'beginner', `Components ${N(rx)} m/s across and ${N(ry)} m/s down. Magnitude?`, H('Pythagoras.', `${N(rx)}² + ${N(ry)}².`, 'Square root.'), `√(${N(rx * rx)} + ${N(ry * ry)}) = ${U('f-v-res')}.`),
    'f-v-dir': F('f-v-dir', 'intermediate', `A displacement ${N(dx)} m across and ${N(dy)} m down. Degrees below horizontal? (three significant figures)`, H('tan θ = down ÷ across.', `${N(dy)} ÷ ${N(dx)}.`, 'tan⁻¹.'), `tan⁻¹(${N(dy)} ÷ ${N(dx)}) ≈ ${U('f-v-dir')} below horizontal.`),
    'f-p-air': F('f-p-air', 'intermediate', `v_y = ${N(pvy)} m/s at takeoff; level landing. Airtime?`, H('Up and back down.', '2v_y/g.', `2 × ${N(pvy)} ÷ ${N(G)}.`), `2 × ${N(pvy)} ÷ ${N(G)} = ${U('f-p-air')}.`),
    'f-p-range': F('f-p-range', 'intermediate', `vₓ = ${N(rvx)} m/s, v_y = ${N(rvy)} m/s; level landing. Range?`, H(`Airtime 2v_y/g = ${N(airtime(rvy))} s.`, '× vₓ.', 'm.'), `${N(rvx)} × ${N(airtime(rvy))} = ${U('f-p-range')}.`),
    'f-p-drop': F('f-p-drop', 'intermediate', `Rolling straight off a ${N(dh)} m drop at ${N(dvx)} m/s. Landing distance from the edge?`, H('Fall time from the height.', `√(${N(2 * dh)} ÷ ${N(G)}) = ${N(fallTime(dh))} s.`, `× ${N(dvx)}.`), `${N(dvx)} × ${N(fallTime(dh))} = ${U('f-p-drop')}.`, { 'time-for-distance': 'That’s the fall time. Multiply it by the across speed.' })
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

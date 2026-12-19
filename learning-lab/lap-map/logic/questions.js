// Lap Map: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers accept the exact form (a whole
// number, a fraction such as 4/3, or a root such as 200√13 or sqrt(520000))
// or a decimal within 0.1% of the value (at least 0.01); points are two boxes;
// lines are typed equations checked by the kit's equation.js checkLine (any
// equation of the right line, unless the item asks for a form). Practice
// sheets and the final's rounds are built from the same model with new
// numbers. The tests (scripts/test-lap-map.mjs) recompute every value. Pure; no DOM.

import { speakNotation } from '../../lesson-kit/triangles.js';
import { Frac, F, S, PT, DT, R2, eqPt, num as N, slopeText, slopeBetween, midpoint, dist2, isParallel, quadName, sqrtExact, surdText, bySides, byAnglesSq,
  distance, endpoint, perpSlope, lineThrough, lineText, pointSlopeText, ascii, perpBisector, sameLine, onLine, placeAtOrigin, classifyBySlopes,
  REAL0, real, B, L, E, W1, W2, W3, W4, J, K, ARROW_BEFORE, ARROW_AFTER, ARROW_XCC, J2, J2_AFTER, J3, J3_AFTER, BOX, BOX_PTS, BOX_PLACED, STAKE1, FZ, FL, FIN, X2P, X3P, X4P, MED, TOWER, N as NPT,
  PAD_SQ, PAD_RH, RIGHT_T, SIDES, LAP_LEN, XCC_LEN, BOX_W, BOX_L, BOX_PER, W1W3, JN, START_LINE, CLIMB_LINE, DESC1_LINE, BOTTOM_LINE, CUT_LINE, X1_LINE, X2_LINE, X3_LINE, X4_LINE, TOWER_LINE, DESC2_LINE,
  pick, DIST_FROM, P_DIST, P_PERIM, perimLoop, loopLength, P_PAIRS, P_END, P_LINE, P_PERP, P_CLASS, ROUNDS } from './model.js';

// The kit's notation reader, with √ as "the square root of", ⟂ and ∥ in words, Δ as "the change in", and metres in full (spec B5).
export const say = t => speakNotation(String(t)
  .replace(/(\d)√/g, '$1 times the square root of ').replace(/√/g, 'the square root of ')
  .replace(/\s*⟂\s*/g, ' is perpendicular to ').replace(/Δx/g, 'the change in x').replace(/Δy/g, 'the change in y').replace(/Δ/g, 'the change ')
  .replace(/(\d)\s?m\b/g, '$1 metres').replace(/\bin m\b/g, 'in metres').replace(/\bkm\b/g, 'kilometres'))
  .replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
export const TOL = v => Math.max(0.01, Math.abs(v) * 0.001);           // 0.1% of the value, at least 0.01 (A7)
export const WINDOW = v => Math.max(0.01, Math.abs(v) * 0.016);       // a trap inside this window of the answer is dropped
export const PT_TOL = 0.1;                                             // point boxes: coordinates are whole or halves
const valueOf = v => (typeof v === 'number' ? v : v && v.rad !== undefined ? v.value : Number(v));
const tr = (v, code, message) => [v, code, message];

// num(value, { traps: [[value, code, message]], … }): value is a number, a Frac or an exact root ({ coef, rad, value }).
function num(v, o) {
  const answer = valueOf(v), { traps = [], ...rest } = o;
  return { type: 'number', unit: 'm', ...rest, answer, tolerance: TOL(answer), exact: o.exact || (v && v.rad !== undefined ? DT(v) : S(v)),
    traps: traps.map(([t, code, message]) => ({ value: valueOf(t), code, message })).filter(t => Math.abs(t.value - answer) > WINDOW(answer))
      .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= WINDOW(t.value))) };
}
// A point: two boxes, x and y. Traps are whole points ([x, y], code, message).
function point(p, o) {
  const { traps = [], ...rest } = o, [x, y] = p.map(N);
  return { type: 'fields', ...rest, exact: PT(p), answer: [x, y],
    fields: [{ id: 'x', label: 'x (east, m)', answer: x, tolerance: PT_TOL }, { id: 'y', label: 'y (north, m)', answer: y, tolerance: PT_TOL }],
    comboTraps: traps.map(([t, code, message]) => ({ values: { x: N(t[0]), y: N(t[1]) }, code, message, point: t })).filter(t => !(Math.abs(t.values.x - x) <= PT_TOL && Math.abs(t.values.y - y) <= PT_TOL)) };
}
// Two numbers in labelled boxes, each with its own traps: [[label, id, value, traps]].
function pair(rows, o) {
  return { type: 'fields', ...o, unit: undefined, exact: rows.map(([l, , v]) => `${l} ${S(v)}`).join(', '),
    fields: rows.map(([label, id, v, traps = []]) => { const a = N(v); return { id, label, answer: a, tolerance: TOL(a), unit: o.unit,
      traps: traps.map(([t, code, message]) => ({ value: N(t), code, message })).filter(t => Math.abs(t.value - a) > WINDOW(a)) }; }),
    comboTraps: (o.combo || []).map(([vals, code, message]) => ({ values: vals, code, message })) };
}
// A line, typed: the answer is a line ({ m, b } or { vertical }); traps are equations (text) with codes.
function line(Lans, o) {
  const { traps = [], form, point: P, ...rest } = o, ans = lineText(Lans);
  return { type: 'line', label: 'Your equation', ...rest, answer: ascii(form === 'point-slope' ? pointSlopeText(Lans, P) : ans), line: Lans, exact: form === 'point-slope' ? pointSlopeText(Lans, P) : ans,
    x: 'x', y: 'y', form: form || undefined, point: form === 'point-slope' && P ? P.map(F) : undefined,
    traps: traps.map(([eq, code, message]) => ({ eq: ascii(typeof eq === 'string' ? eq : lineText(eq)), code, message })) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: null });
// A choice: the right text (computed by the caller), then [text, code, feedback] wrongs; any wrong equal to the right one is dropped.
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

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'geo.distance-formula': ['use-distance', 'distance-and-pythagoras', 'perimeter-on-grid'],
  'geo.midpoint-formula': ['find-midpoint', 'find-endpoint', 'midpoint-applications'],
  'geo.slope-review': ['calculate-slope', 'parallel-perpendicular-slopes', 'classify-with-slope'],
  'geo.equations-of-lines': ['write-line-equations', 'parallel-perpendicular-lines', 'perpendicular-bisectors'],
  'geo.coordinate-proofs': ['place-figures', 'prove-with-coordinates', 'classify-on-grid']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'use-distance': 'Distance between two points', 'distance-and-pythagoras': 'Distance as Pythagoras', 'perimeter-on-grid': 'Perimeters on the grid',
  'find-midpoint': 'Midpoints', 'find-endpoint': 'Endpoints from a midpoint', 'midpoint-applications': 'Using midpoints',
  'calculate-slope': 'Slope from two points', 'parallel-perpendicular-slopes': 'Parallel and perpendicular slopes', 'classify-with-slope': 'Classifying with slopes',
  'write-line-equations': 'Equations of lines', 'parallel-perpendicular-lines': 'Parallel and perpendicular lines', 'perpendicular-bisectors': 'Perpendicular bisectors',
  'place-figures': 'Placing figures', 'prove-with-coordinates': 'Coordinate proofs', 'classify-on-grid': 'Classifying on the grid'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'lap', name: 'Distance Formula', ideas: TOPICS['geo.distance-formula'] },
  { id: 'arrows', name: 'Midpoint Formula', ideas: TOPICS['geo.midpoint-formula'] },
  { id: 'headings', name: 'Slope Review', ideas: TOPICS['geo.slope-review'] },
  { id: 'crossings', name: 'Equations of Lines', ideas: TOPICS['geo.equations-of-lines'] },
  { id: 'start-box', name: 'Coordinate Proofs', ideas: TOPICS['geo.coordinate-proofs'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8)
export const MISCONCEPTIONS = {
  'added-legs': 'Adds the legs instead of using Pythagoras', 'no-root': 'Gives d² (forgets the square root)',
  'no-square': 'Takes the root of the sum of the changes, unsquared', 'subtracted-legs': 'Subtracts the legs', 'added-coords': 'Adds coordinates instead of subtracting',
  'coords-not-change': 'Uses a point’s coordinates as the legs', 'swapped-coords': 'Mixes up x and y', 'one-line-only': 'Thinks the formula needs a shared grid line',
  'missed-side': 'Leaves a side out of a perimeter', 'half-perimeter': 'Adds only half the sides', 'area-not-perimeter': 'Gives the area', 'wrong-loop': 'Uses the XCO lap for the XCC loop',
  'straight-is-ridden': 'Treats the map length as the ridden length', 'cut-corners': 'Thinks riders can beat the straight line',
  'half-difference': 'Halves the difference instead of averaging', 'forgot-halve': 'Adds without halving', 'midpoint-not-endpoint': 'Takes the midpoint again for a missing end',
  'added-not-doubled': 'Adds the midpoint and the known end', 'wrong-direction': 'Steps toward the known end', 'bend-midpoint': 'Applies the midpoint rule where the course turns',
  'arrows-not-10': 'Doubts the 10 m without checking', 'too-strong': 'Claims more than equal midpoints show', 'every-quad': 'Thinks every quadrilateral’s diagonals bisect',
  'side-not-diagonal': 'Uses a side’s midpoint for the centre', 'run-over-rise': 'Divides Δx by Δy', 'sign-slip': 'Loses a negative sign', 'zero-undefined': 'Mixes up 0 and undefined',
  'no-divide': 'Gives a change instead of the slope', 'slope-is-steepness': 'Reads the map slope as a grade', 'wrong-parallel': 'Picks a section with a different slope',
  'reciprocal-only': 'Flips without changing the sign', 'negative-only': 'Changes the sign without flipping', 'parallel-not-perp': 'Confuses the parallel and perpendicular tests',
  'needs-protractor': 'Thinks angles need measuring', 'too-many-pairs': 'Sees two parallel pairs where there’s one', 'missed-parallel': 'Misses a parallel pair',
  'slopes-no-angles': 'Thinks slopes can’t show right angles', 'rectangle-is-square': 'Calls a rectangle (or rhombus) a square',
  intercept: 'The right slope, the wrong intercept', slope: 'The right intercept, the wrong slope', sign: 'The slope’s sign is wrong', 'y-as-intercept': 'Uses a point’s y as b',
  'point-slope-signs': 'Adds the point’s coordinates in point-slope form', 'vertical-horizontal': 'Writes y = for a vertical line, or x = for a level one',
  'par-for-perp': 'Uses the section’s slope for a crossing', 'perp-for-par': 'Uses the perpendicular slope for a parallel line', 'same-line': 'Gives the original line again',
  'not-midpoint': 'Draws the perpendicular through an end, not the midpoint', 'wrong-shift': 'Adds the corner instead of subtracting', 'shifted-one': 'Shifts only one coordinate',
  skewed: 'A placement that changes the size or shape', 'at-least': 'Reads “at least” as “exactly”', 'added-width': 'Adds the width to the length',
  'tilt-matters': 'Thinks a tilted figure’s lengths change', 'length-for-slope': 'Uses equal lengths to claim parallel', 'not-enough': 'Stops a proof short (one right angle alone; parallelogram only)',
  'whole-not-half': 'Gives the third side for the midsegment', 'wrong-angle-type': 'The wrong angle type', 'missed-equal': 'Misses equal sides', 'not-most-exact': 'A true but less exact name',
  'wrong-class': 'A name that doesn’t fit'
};
// Codes the kit's checkers add on their own (intercept, slope and sign are in A8 too).
export const KIT_CODES = {};
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  distance: { label: 'Distances and roots', codes: ['added-legs', 'no-root', 'no-square', 'subtracted-legs', 'added-coords', 'coords-not-change', 'one-line-only', 'straight-is-ridden', 'cut-corners'] },
  perimeter: { label: 'Perimeters', codes: ['missed-side', 'half-perimeter', 'area-not-perimeter', 'wrong-loop'] },
  midpoint: { label: 'Midpoints and endpoints', codes: ['half-difference', 'forgot-halve', 'swapped-coords', 'midpoint-not-endpoint', 'added-not-doubled', 'wrong-direction', 'bend-midpoint', 'arrows-not-10', 'too-strong', 'every-quad', 'side-not-diagonal'] },
  slope: { label: 'Slopes and signs', codes: ['run-over-rise', 'sign-slip', 'zero-undefined', 'no-divide', 'slope-is-steepness', 'sign'] },
  perp: { label: 'Parallel and perpendicular', codes: ['wrong-parallel', 'reciprocal-only', 'negative-only', 'parallel-not-perp', 'needs-protractor', 'par-for-perp', 'perp-for-par'] },
  lines: { label: 'Equations and intercepts', codes: ['intercept', 'slope', 'y-as-intercept', 'point-slope-signs', 'vertical-horizontal', 'same-line', 'not-midpoint'] },
  proving: { label: 'Placing and proving', codes: ['wrong-shift', 'shifted-one', 'skewed', 'at-least', 'added-width', 'tilt-matters', 'length-for-slope', 'not-enough', 'whole-not-half'] },
  naming: { label: 'Naming shapes', codes: ['too-many-pairs', 'missed-parallel', 'slopes-no-angles', 'rectangle-is-square', 'wrong-angle-type', 'missed-equal', 'not-most-exact', 'wrong-class'] }
};

const d2 = (a, b) => N(dist2(a, b));
const legs = (a, b) => [N(b[0]) - N(a[0]), N(b[1]) - N(a[1])];
const addLegs = (a, b) => legs(a, b).reduce((t, v) => t + Math.abs(v), 0);
const m = slopeBetween;
const Fr = (a, b) => new Frac(a, b);

// ================================================================ Lesson 1: The Lap
const rW2 = real(W2), rW3 = real(W3), dW1W2 = distance(W1, W2), dW3W4 = distance(W3, W4), dW4B = distance(W4, B), dMB = distance(MED, B), dBL = distance(B, L);
const L1 = {
  'd-real': num(distance(rW2, rW3), { ideas: ['use-distance'], level: 'beginner', prompt: `On the real grid, W2 is at ${S(rW2[0])} E, ${S(rW2[1])} N and W3 at ${S(rW3[0])} E, ${S(rW3[1])} N. How far apart are they, in m?`,
    traps: [tr(addLegs(rW2, rW3), 'added-legs', 'You added the legs. They’re the sides of a right triangle: use Pythagoras.'), tr(d2(rW2, rW3), 'no-root', 'That’s d². Take the square root.')],
    hints: H('Subtract the eastings.', 'Subtract the northings; the sign won’t matter once you square it.', `√(${S(Math.abs(legs(rW2, rW3)[0]))}² + ${S(Math.abs(legs(rW2, rW3)[1]))}²).`),
    solution: `Δ = (${S(legs(rW2, rW3)[0])}, ${S(legs(rW2, rW3)[1])}). √(${S(legs(rW2, rW3)[0] ** 2)} + ${S(legs(rW2, rW3)[1] ** 2)}) = √${S(d2(rW2, rW3))} = ${DT(distance(rW2, rW3))} m.` }),
  'd-legs': pair([['east', 'east', legs(W1, W2)[0]], ['north', 'north', legs(W1, W2)[1]]], { ideas: ['distance-and-pythagoras'], level: 'beginner', unit: 'm',
    prompt: `Draw the right triangle under the climb, W1 ${PT(W1)} → W2 ${PT(W2)}, with its legs along the grid lines. How long is each leg, in m?`,
    combo: [[{ east: W1[0], north: W1[1] }, 'coords-not-change', 'Those are W1’s coordinates. The legs are the changes.'], [{ east: legs(W1, W2)[1], north: legs(W1, W2)[0] }, 'swapped-coords', `East is the change in x: ${W2[0]} − ${W1[0]}.`]],
    hints: H('The east leg is the change in x.', `${W2[0]} − ${W1[0]}.`, `The north leg is ${W2[1]} − ${W1[1]}.`),
    solution: `${legs(W1, W2)[0]} m east and ${legs(W1, W2)[1]} m north. The grid lines are perpendicular, so these are a right triangle’s legs.` }),
  'd-w1w2': num(dW1W2, { ideas: ['use-distance'], level: 'beginner', prompt: 'So how long is the climb W1 → W2 in a straight line, in m?',
    traps: [tr(addLegs(W1, W2), 'added-legs', 'Square the legs, add them, then take the root.'), tr(d2(W1, W2), 'no-root', 'That’s d². Take the square root.')],
    hints: H(`The legs are ${legs(W1, W2)[0]} and ${legs(W1, W2)[1]}.`, `${legs(W1, W2)[0]}² + ${legs(W1, W2)[1]}² = ${S(d2(W1, W2))}.`, 'Take the root.'), solution: `√${S(d2(W1, W2))} = ${DT(dW1W2)} m.` }),
  'd-why': choice('Why can you use the distance formula on this map?', 'The grid lines are perpendicular, so the changes in x and y are a right triangle’s legs and the distance is its hypotenuse.', [
    ['The grid is in metres, so you add the changes in x and y.', 'added-legs', 'Adding the legs gives a path along the grid lines, not the straight line.'],
    ['A map distance is the distance you ride.', 'straight-is-ridden', 'The ridden distance is longer: the course bends and climbs.'],
    ['It only works for two points on the same grid line.', 'one-line-only', 'It works for any two points; on one line, one change is zero.']],
    { ideas: ['distance-and-pythagoras'], hints: H('What shape do the two changes make?', 'What do the map-grid facts say about the grid lines?', 'Which theorem gives a hypotenuse?'), solution: 'Perpendicular grid lines make a right angle, and Pythagoras gives the hypotenuse.' }),
  'd-w3w4': num(dW3W4, { ideas: ['use-distance'], level: 'intermediate', prompt: `The descent from W3 ${PT(W3)} to W4 ${PT(W4)}: both changes are negative. The distance, in m?`,
    traps: [tr(addLegs(W3, W4), 'added-legs', 'Square the legs, add them, then take the root.'), tr(Math.abs(Math.abs(legs(W3, W4)[0]) - Math.abs(legs(W3, W4)[1])), 'subtracted-legs', 'Square the legs and add them, then take the root.')],
    hints: H(`Δx = ${W4[0]} − ${W3[0]} = ${S(legs(W3, W4)[0])}.`, `Δy = ${W4[1]} − ${W3[1]} = ${S(legs(W3, W4)[1])}.`, `Squares are positive: ${S(legs(W3, W4)[0] ** 2)} + ${S(legs(W3, W4)[1] ** 2)}.`), solution: `√${S(d2(W3, W4))} = ${DT(dW3W4)} m.` }),
  'd-w4b': num(dW4B, { ideas: ['use-distance'], level: 'beginner', prompt: `The bottom straight, W4 ${PT(W4)} → B ${PT(B)}. The distance, in m?`,
    traps: [tr(W4[0] + B[0], 'added-coords', `Subtract the x’s: ${W4[0]} − ${B[0]}.`)],
    hints: H('Look at the y’s.', 'Only x changes.', `${W4[0]} − ${B[0]}.`), solution: `${DT(dW4B)} m: one change is zero, so the distance is the other change.` }),
  'd-lap': num(LAP_LEN, { ideas: ['perimeter-on-grid'], level: 'intermediate', prompt: 'The lap is B → W1 → W2 → W3 → W4 → B. Its perimeter on the map, in m?',
    traps: [tr(LAP_LEN - SIDES[4].value, 'missed-side', `Count every side: the bottom straight back to B is ${S(SIDES[4].value)} m.`), tr(LAP_LEN - SIDES[0].value, 'missed-side', `Don’t forget the start straight, ${S(SIDES[0].value)} m.`)],
    hints: H('Five sides.', `${SIDES.slice(0, 4).map(s => S(s.value)).join(', ')}…`, `…and the bottom straight, ${S(SIDES[4].value)}.`), solution: `${SIDES.map(s => S(s.value)).join(' + ')} = ${S(LAP_LEN)} m.` }),
  'd-xcc': num(XCC_LEN, { ideas: ['perimeter-on-grid'], level: 'intermediate', prompt: `The short-track (XCC) loop turns off at J ${PT(J)} and drops down the cut-through to K ${PT(K)}: B → W1 → J → K → B. Its map length, in m? (The UCI limit for XCC is 2 km.)`,
    traps: [tr(XCC_LEN - distance(K, B).value, 'missed-side', 'Go all the way round: K back to B is a side too.'), tr(LAP_LEN, 'wrong-loop', 'That’s the XCO lap. The short track cuts down at J.')],
    hints: H(`B → W1 is ${S(SIDES[0].value)}.`, `W1 → J is half the climb: ${S(distance(W1, J).value)}.`, `J → K and K → B are both ${S(distance(J, K).value)}.`),
    solution: `${[B, W1, J, K].map((p, i, a) => S(distance(p, a[(i + 1) % 4]).value)).join(' + ')} = ${S(XCC_LEN)} m. The ridden loop is longer (map distances are straight lines), so the map length alone can’t prove the limit is met.` }),
  'd-box': num(BOX_PER, { ideas: ['perimeter-on-grid'], level: 'beginner', prompt: `The start box’s stakes: P ${PT(BOX.P)}, Q ${PT(BOX.Q)}, R ${PT(BOX.R)}, S ${PT(BOX.S)}. Its perimeter, in m?`,
    traps: [tr(BOX_L.value + BOX_W.value, 'half-perimeter', 'That’s two sides. Go all the way round.'), tr(BOX_L.value * BOX_W.value, 'area-not-perimeter', 'That’s the area. Perimeter adds the sides.')],
    hints: H(`PQ: Δ(${legs(BOX.P, BOX.Q).join(', ')}).`, `QR: Δ(${legs(BOX.Q, BOX.R).map(S).join(', ')}).`, 'A rectangle has two of each.'), solution: `PQ = ${S(BOX_L.value)}, QR = ${S(BOX_W.value)}; 2(${S(BOX_L.value)} + ${S(BOX_W.value)}) = ${S(BOX_PER)} m.` }),
  'd-w1w3': num(W1W3, { ideas: ['use-distance'], level: 'advanced', prompt: `A marshal walks straight from W1 ${PT(W1)} to W3 ${PT(W3)}. How far, in m? (An exact root or a decimal.)`,
    traps: [tr(addLegs(W1, W3), 'added-legs', 'Square the legs, add them, then take the root.'), tr(d2(W1, W3), 'no-root', 'That’s d². Take the square root.')],
    hints: H(`Δ = (${legs(W1, W3).join(', ')}).`, `${S(legs(W1, W3)[0] ** 2)} + ${S(legs(W1, W3)[1] ** 2)} = ${S(d2(W1, W3))}.`, `√${S(d2(W1, W3))} = √(${S(N(W1W3.coef) ** 2)} × ${W1W3.rad}).`), solution: `${DT(W1W3)} m.` }),
  'd-longer': choice(`The map lap is ${S(LAP_LEN)} m. The lap a rider rides is…`, 'longer: it bends, climbs and descends.', [
    ['shorter: riders cut the corners.', 'cut-corners', 'The course is taped: the straight line is the shortest possible.'], ['the same: the map is to scale.', 'straight-is-ridden', 'The map shows straight lines; the ridden course bends and climbs, so it’s longer.']],
    { ideas: ['perimeter-on-grid'], hints: H('What do straight lines leave out?', 'Is a curve longer or shorter than the straight line between its ends?', 'Read the map note beside the lap total.'), solution: 'Straight lines are the shortest way between points, and a climb is longer along the ground than on the map.' }),
  'kc-d-1': num(dMB, { ideas: ['use-distance'], level: 'beginner', prompt: `The medical post M ${PT(MED)} to B ${PT(B)}, in m?`,
    traps: [tr(addLegs(MED, B), 'added-legs', 'Square the legs, add them, then take the root.')], hints: H(`Δ = (${legs(MED, B).map(S).join(', ')}).`, `${S(legs(MED, B)[0] ** 2)} + ${S(legs(MED, B)[1] ** 2)}.`, 'Root.'), solution: `√${S(d2(MED, B))} = ${DT(dMB)} m.` }),
  'kc-d-2': num(dMB.value + SIDES[0].value + distance(W1, MED).value, { ideas: ['perimeter-on-grid'], level: 'intermediate', prompt: `Triangle M ${PT(MED)}, B ${PT(B)}, W1 ${PT(W1)}. Its perimeter, in m?`,
    traps: [tr(dMB.value + SIDES[0].value, 'missed-side', 'Go all the way round: W1 back to M is a side too.')], hints: H(`MB = ${S(dMB.value)}.`, `BW1 = ${S(SIDES[0].value)}.`, 'W1M: same y.'),
    solution: `${S(dMB.value)} + ${S(SIDES[0].value)} + ${S(distance(W1, MED).value)} = ${S(dMB.value + SIDES[0].value + distance(W1, MED).value)} m.` }),
  'kc-d-3': num(dBL, { ideas: ['distance-and-pythagoras'], level: 'beginner', prompt: `From B ${PT(B)} to the start line’s centre L ${PT(L)}, the legs are ${legs(B, L)[0]} and ${legs(B, L)[1]}. How far, in m?`,
    traps: [tr(addLegs(B, L), 'added-legs', 'Square the legs, add them, then take the root.')], hints: H('A right triangle.', `${legs(B, L)[0]}² + ${legs(B, L)[1]}².`, 'Root.'), solution: `√${S(d2(B, L))} = ${DT(dBL)} m: L is 50 m in, as the start-zone rule needs.` })
};

// ================================================================ Lesson 2: The Arrows
const halfDiff = (a, b) => [Math.abs(N(b[0]) - N(a[0])) / 2, Math.abs(N(b[1]) - N(a[1])) / 2];
const sums = (a, b) => [N(a[0]) + N(b[0]), N(a[1]) + N(b[1])];
const MH = (a, b) => H('Average the x’s.', `(${S(a[0])} + ${S(b[0])}) ÷ 2.`, `Then the y’s: (${S(a[1])} + ${S(b[1])}) ÷ 2.`);
const MID_TRAPS = (a, b) => [tr(halfDiff(a, b), 'half-difference', 'That’s half the gap. Add, then halve.'), tr(sums(a, b), 'forgot-halve', 'Halve the sums.')];
const END_TRAPS = (M, A) => [tr(midpoint(M, A), 'midpoint-not-endpoint', 'That’s halfway to the arrow. Go past the midpoint by the same step.'), tr(sums(M, A), 'added-not-doubled', 'Double the midpoint, then subtract the known end.')];
const step = (from, to) => legs(from, to).map(S).join(', ');
const L2 = {
  'm-arrows': point(midpoint(ARROW_BEFORE, ARROW_AFTER), { ideas: ['find-midpoint'], level: 'beginner', prompt: `At junction J, the arrow before it is at ${PT(ARROW_BEFORE)} and the arrow after it at ${PT(ARROW_AFTER)}. Where’s the midpoint of the arrows?`,
    traps: MID_TRAPS(ARROW_BEFORE, ARROW_AFTER), hints: MH(ARROW_BEFORE, ARROW_AFTER), solution: `${PT(midpoint(ARROW_BEFORE, ARROW_AFTER))}: J itself, as the arrow rule makes it on a straight.` }),
  'm-fz': point(midpoint(W4, B), { ideas: ['find-midpoint'], level: 'beginner', prompt: `The double feed and tech zone goes halfway along the bottom straight, W4 ${PT(W4)} → B ${PT(B)} (the crew’s survey marks it flat, fictional). Where?`,
    traps: MID_TRAPS(W4, B), hints: H('Average the x’s.', `The y’s are both ${B[1]}.`, `(${W4[0]} + ${B[0]}) ÷ 2.`), solution: `${PT(midpoint(W4, B))}.` }),
  'm-diag': point(midpoint(BOX.P, BOX.R), { ideas: ['find-midpoint'], level: 'intermediate', prompt: `The start box’s diagonal from P ${PT(BOX.P)} to R ${PT(BOX.R)}. Its midpoint?`,
    traps: [...MID_TRAPS(BOX.P, BOX.R), tr([...midpoint(BOX.P, BOX.R)].reverse(), 'swapped-coords', 'x first: the average of the x’s.')], hints: MH(BOX.P, BOX.R), solution: `${PT(midpoint(BOX.P, BOX.R))}.` }),
  'm-end-1': point(endpoint(J2, J2_AFTER), { ideas: ['find-endpoint'], level: 'beginner', prompt: `A second junction, J₂ ${PT(J2)}, is on the descent W3 → W4. Its after-arrow is at ${PT(J2_AFTER)}. Where does the before-arrow go?`,
    traps: [...END_TRAPS(J2, J2_AFTER), tr(endpoint(J2_AFTER, J2), 'wrong-direction', 'Step away from the known arrow, through the junction.')],
    hints: H('J₂ is the midpoint of its arrows.', `The step from the after-arrow to J₂ is (${step(J2_AFTER, J2)}).`, 'Take the same step again past J₂.'), solution: `${PT(endpoint(J2, J2_AFTER))}: 2 × J₂ − the after-arrow.` }),
  'm-end-2': point(endpoint(E, B), { ideas: ['find-endpoint'], level: 'intermediate', prompt: `The start zone ends at E ${PT(E)}, exactly halfway up the start straight, which begins at B ${PT(B)}. Where does the start straight end (W1)?`,
    traps: END_TRAPS(E, B), hints: H('E is the midpoint of B and W1.', '2 × E.', 'Minus B.'), solution: `(${2 * E[0]} − ${B[0]}, ${2 * E[1]} − ${B[1]}) = ${PT(endpoint(E, B))}.` }),
  'm-end-3': point(endpoint(L, STAKE1), { ideas: ['find-endpoint'], level: 'advanced', prompt: `The start line’s centre is L ${PT(L)}. One end stake is at ${PT(STAKE1)}. Where’s the other?`,
    traps: [...END_TRAPS(L, STAKE1), tr(endpoint(STAKE1, L), 'wrong-direction', 'Step away from the known stake, through L.')],
    hints: H('L is the midpoint of the stakes.', `The step from the stake to L is (${step(STAKE1, L)}).`, 'Again past L.'), solution: `${PT(endpoint(L, STAKE1))}. The stakes are ${S(distance(STAKE1, endpoint(L, STAKE1)).value)} m apart, the box’s width.` }),
  'm-bend': choice(`For the short track, the after-arrow is on the cut-through at ${PT(ARROW_XCC)}; the before-arrow is at ${PT(ARROW_BEFORE)}. Is J ${PT(J)} their midpoint?`,
    `No: their midpoint is ${PT(midpoint(ARROW_BEFORE, ARROW_XCC))}. The route turns at J, so the midpoint rule only works on a straight.`, [
    ['Yes: a junction is always the midpoint of its arrows.', 'bend-midpoint', 'Only on a straight. Here the route turns down the cut-through.'], ['No: the arrows aren’t 10 m from J.', 'arrows-not-10', 'Both are 10 m from J: check with the distance formula.']],
    { ideas: ['midpoint-applications'], hints: H('Find their midpoint.', 'Is it J?', 'What’s different about this route at J?'), solution: `Both arrows are ${S(distance(ARROW_XCC, J).value)} m from J, but the route bends, so J isn’t halfway between them in a straight line.` }),
  'm-qs': point(midpoint(BOX.Q, BOX.S), { ideas: ['midpoint-applications'], level: 'intermediate', prompt: `The box’s other diagonal, Q ${PT(BOX.Q)} to S ${PT(BOX.S)}. Its midpoint?`,
    traps: [tr(halfDiff(BOX.Q, BOX.S), 'half-difference', 'That’s half the gap. Add, then halve.')], hints: H('Average the x’s.', 'Average the y’s.', 'Compare it with the other diagonal’s midpoint.'), solution: `${PT(midpoint(BOX.Q, BOX.S))}: the same point as PR’s midpoint.` }),
  'm-what': choice(`Both diagonals have the midpoint ${PT(midpoint(BOX.P, BOX.R))}. What does that show about the box?`, 'The diagonals bisect each other, so it’s a parallelogram.', [
    ['It’s a square.', 'too-strong', 'Midpoints alone can’t show equal sides or right angles.'], ['The diagonals are perpendicular.', 'too-strong', 'Midpoints alone can’t show the diagonals’ angle.'],
    ['Nothing: every quadrilateral’s diagonals share a midpoint.', 'every-quad', 'Not every quadrilateral: try a kite.']],
    { ideas: ['midpoint-applications'], hints: H('“Same midpoint” means each diagonal cuts the other in half.', 'Which quadrilaterals have that?', 'Diagonals that bisect each other make a parallelogram (CO.C.11).'), solution: 'A parallelogram. It doesn’t yet show a rectangle: that’s Lesson 5.' }),
  'm-announcer': point(midpoint(L, FL), { ideas: ['midpoint-applications'], level: 'advanced', prompt: `The announcer wants to stand halfway between the start line L ${PT(L)} and the finish line F ${PT(FL)}. Where?`,
    traps: [tr(legs(L, FL).map(v => v / 2), 'half-difference', 'That’s half the change. Add, then halve.')], hints: H('Average the x’s.', 'Average the y’s.', 'Write the point.'), solution: `${PT(midpoint(L, FL))}.` }),
  'kc-m-1': point(midpoint(W2, W3), { ideas: ['find-midpoint'], level: 'beginner', prompt: `The point halfway down W2 ${PT(W2)} → W3 ${PT(W3)}?`,
    traps: [tr(legs(W2, W3).map(v => v / 2), 'half-difference', 'That’s half the change. Add, then halve.')], hints: MH(W2, W3), solution: `${PT(midpoint(W2, W3))}.` }),
  'kc-m-2': point(endpoint(J3, J3_AFTER), { ideas: ['find-endpoint'], level: 'intermediate', prompt: `A junction at ${PT(J3)} on the climb has its after-arrow at ${PT(J3_AFTER)}. The before-arrow?`,
    traps: [tr(midpoint(J3, J3_AFTER), 'midpoint-not-endpoint', 'That’s halfway to the arrow. Go past the junction by the same step.')], hints: H('The step from the arrow to the junction.', `(${step(J3_AFTER, J3)}).`, 'Again past it.'), solution: `${PT(endpoint(J3, J3_AFTER))}.` }),
  'kc-m-3': point(midpoint(FL, K), { ideas: ['midpoint-applications'], level: 'intermediate', prompt: `A water point (fictional) goes halfway between the finish line F ${PT(FL)} and K ${PT(K)}. Where?`,
    traps: [tr(halfDiff(FL, K), 'half-difference', 'That’s half the gap. Add, then halve.')], hints: H('The y’s match.', 'Average the x’s.', `(${FL[0]} + ${K[0]}) ÷ 2.`), solution: `${PT(midpoint(FL, K))}.` })
};

// ================================================================ Lesson 3: The Headings
const mBW1 = m(B, W1), mW1W2 = m(W1, W2), mW2W3 = m(W2, W3), mW3W4 = m(W3, W4), mMB = m(MED, B);
const flip = x => Fr(1, 1).div(x);
const SLOPE_TRAPS = (s, a, b) => [tr(flip(s), 'run-over-rise', 'North over east: Δy ÷ Δx.'), tr(s.neg(), 'sign-slip', 'Keep the signs of the changes.')];
const L3 = {
  's-bw1': num(mBW1, { unit: undefined, ideas: ['calculate-slope'], level: 'beginner', prompt: `The start straight runs from B ${PT(B)} to W1 ${PT(W1)}. Its slope on the map (north change ÷ east change)?`,
    traps: [tr(flip(mBW1), 'run-over-rise', 'North over east: Δy ÷ Δx.')], hints: H(`Δy = ${legs(B, W1)[1]}.`, `Δx = ${legs(B, W1)[0]}.`, 'Divide and simplify.'), solution: `${legs(B, W1)[1]} ÷ ${legs(B, W1)[0]} = ${S(mBW1)}: 4 m north for every 3 m east.` }),
  's-w2w3': num(mW2W3, { unit: undefined, ideas: ['calculate-slope'], level: 'beginner', prompt: `The descent W2 ${PT(W2)} → W3 ${PT(W3)}?`,
    traps: [tr(mW2W3.neg(), 'sign-slip', 'y goes down: the slope is negative.'), tr(flip(mW2W3), 'run-over-rise', 'North over east: Δy ÷ Δx.')], hints: H(`Δy = ${S(legs(W2, W3)[1])}.`, `Δx = ${legs(W2, W3)[0]}.`, 'Keep the sign.'), solution: `${S(legs(W2, W3)[1])} ÷ ${legs(W2, W3)[0]} = ${S(mW2W3)}.` }),
  's-flat': choice(`The bottom straight W4 ${PT(W4)} → B ${PT(B)}. Its slope?`, S(m(W4, B)), [['undefined', 'zero-undefined', 'Undefined is for Δx = 0. Here Δy = 0.'], ['1', 'zero-undefined', 'A level line doesn’t rise at all.'], [S(legs(W4, B)[0]), 'no-divide', 'Divide Δy by Δx.']],
    { ideas: ['calculate-slope'], level: 'beginner', hints: H('What’s Δy?', `0 ÷ (${S(legs(W4, B)[0])}).`, 'A level line across the map.'), solution: `0 ÷ (${S(legs(W4, B)[0])}) = 0: due west.` }),
  's-vert': choice(`The cut-through J ${PT(J)} → K ${PT(K)}. Its slope?`, `${slopeText(m(J, K))}: it runs due south`, [['0', 'zero-undefined', '0 is for a level line. Here Δx = 0.'], [S(legs(J, K)[1]), 'no-divide', 'Divide Δy by Δx, if you can.']],
    { ideas: ['calculate-slope'], hints: H('What’s Δx?', 'You can’t divide by 0.', 'A north–south line.'), solution: 'Δx = 0, so the slope is undefined.' }),
  's-grade': choice(`In Algebra 1’s Linear Relationships lab, slope was a trail’s grade. What does the start straight’s ${S(mBW1)} mean here?`, `It heads ${mBW1.n} m north for every ${mBW1.d} m east on the map; it says nothing about steepness.`, [
    [`It climbs ${mBW1.n} m for every ${mBW1.d} m ridden: very steep.`, 'slope-is-steepness', 'A map is a view from above: it can’t show height.'], [`It’s a ${Math.round(100 * Number(mBW1))}% grade.`, 'slope-is-steepness', 'A map is a view from above: its slope is a direction, not a grade.']],
    { ideas: ['calculate-slope'], hints: H('What view is a map?', 'What view is a grade?', 'Same formula, different picture.'), solution: 'A map is a view from above, and its slope is a direction. A grade is a side view (Algebra 1, Linear Relationships).' }),
  's-par': choice(`Find the slope of the descent W3 ${PT(W3)} → W4 ${PT(W4)}. Which section is it parallel to?`, 'The start straight B → W1', [
    ['The climb W1 → W2', 'wrong-parallel', `The climb is ${S(mW1W2)}.`], ['The descent W2 → W3', 'sign-slip', `${S(mW2W3)} isn’t ${S(mW3W4)}.`], ['None', 'sign-slip', 'Two negative changes make a positive slope.']],
    { ideas: ['parallel-perpendicular-slopes'], hints: H(`Δy = ${S(legs(W3, W4)[1])}, Δx = ${S(legs(W3, W4)[0])}.`, `Two negatives: ${S(mW3W4)}.`, 'Which slope matches?'), solution: `${S(mW3W4)}, the same as the start straight: parallel.` }),
  's-perp': num(perpSlope(mW1W2), { unit: undefined, ideas: ['parallel-perpendicular-slopes'], level: 'beginner', prompt: `A spectator crossing must be perpendicular to the climb, slope ${S(mW1W2)}. The crossing’s slope?`,
    traps: [tr(flip(mW1W2), 'reciprocal-only', 'Flip and change the sign.'), tr(mW1W2.neg(), 'negative-only', 'Change the sign and flip.')], hints: H('Flip it.', 'Change the sign.', 'Check: the product is −1.'), solution: `${S(perpSlope(mW1W2))}, since ${S(mW1W2)} × (${S(perpSlope(mW1W2))}) = −1.` }),
  's-right': choice(`At W2 the climb (slope ${S(mW1W2)}) meets the descent (slope ${S(mW2W3)}). Is W2 a right angle on the map?`, `Yes: ${S(mW1W2)} × (${S(mW2W3)}) = ${S(mW1W2.mul(mW2W3))}.`, [
    ['No: the slopes aren’t equal.', 'parallel-not-perp', 'Equal slopes would make them parallel.'], ['No: one slope is negative.', 'parallel-not-perp', 'Perpendicular slopes multiply to −1, so one is always negative.'], ['You can’t tell without a protractor.', 'needs-protractor', 'Slopes prove it without measuring.']],
    { ideas: ['parallel-perpendicular-slopes'], hints: H('Perpendicular slopes multiply to…', 'Multiply them.', 'Compare.'), solution: 'The product is −1, so the sections are perpendicular.' }),
  's-class-1': choice(`Four course points: B ${PT(B)}, W1 ${PT(W1)}, W3 ${PT(W3)}, W4 ${PT(W4)}. Using slopes, what quadrilateral is B W1 W3 W4?`, `A ${classifyBySlopes([B, W1, W3, W4])}`, [
    ['A parallelogram', 'too-many-pairs', `W1W3 (${S(m(W1, W3))}) and W4B (${S(m(W4, B))}) aren’t parallel.`], ['A rectangle', 'too-many-pairs', 'Only one pair of sides is parallel.'], ['No parallel sides', 'missed-parallel', 'Compare BW1 with W3W4.']],
    { ideas: ['classify-with-slope'], hints: H('Find all four slopes.', `BW1 ${S(mBW1)}, W1W3 ${S(m(W1, W3))}, W3W4 ${S(mW3W4)}, W4B ${S(m(W4, B))}.`, 'How many parallel pairs?'), solution: 'One pair of parallel sides (BW1 and W3W4): a trapezoid.' }),
  's-class-2': choice(`The start box P ${PT(BOX.P)}, Q ${PT(BOX.Q)}, R ${PT(BOX.R)}, S ${PT(BOX.S)}. Using slopes only, what can you prove?`, `Both pairs of opposite sides are parallel and the sides meet at right angles: a ${classifyBySlopes(BOX_PTS)}.`, [
    ['A parallelogram, but slopes can’t show the right angles.', 'slopes-no-angles', 'A product of −1 proves the right angle.'], ['A square.', 'rectangle-is-square', `Slopes don’t show equal sides, and these are ${S(BOX_L.value)} and ${S(BOX_W.value)}.`], ['A trapezoid.', 'missed-parallel', 'Compare both pairs of opposite sides.']],
    { ideas: ['classify-with-slope'], level: 'advanced', hints: H(`PQ and RS: ${S(m(BOX.P, BOX.Q))}.`, `QR and SP: ${S(m(BOX.Q, BOX.R))}.`, `Multiply ${S(m(BOX.P, BOX.Q))} and ${S(m(BOX.Q, BOX.R))}.`), solution: `A rectangle. Slopes can’t show equal sides, and the sides are ${S(BOX_L.value)} and ${S(BOX_W.value)}, so it isn’t a square.` }),
  'kc-s-1': num(mMB, { unit: undefined, ideas: ['calculate-slope'], level: 'beginner', prompt: `M ${PT(MED)} → B ${PT(B)}. The slope?`, traps: SLOPE_TRAPS(mMB).reverse(),
    hints: H(`Δy = ${S(legs(MED, B)[1])}.`, `Δx = ${legs(MED, B)[0]}.`, 'Simplify.'), solution: `${S(legs(MED, B)[1])} ÷ ${legs(MED, B)[0]} = ${S(mMB)}.` }),
  'kc-s-2': num(perpSlope(mMB), { unit: undefined, ideas: ['parallel-perpendicular-slopes'], level: 'intermediate', prompt: `The slope perpendicular to ${S(mMB)}?`,
    traps: [tr(flip(mMB), 'reciprocal-only', 'Flip and change the sign.'), tr(mMB.neg(), 'negative-only', 'Change the sign and flip.')], hints: H('Flip.', 'Change the sign.', 'Check the product.'), solution: `${S(perpSlope(mMB))}, since ${S(mMB)} × ${S(perpSlope(mMB))} = −1.` }),
  'kc-s-3': choice(`Triangle W1 ${PT(W1)}, W2 ${PT(W2)}, W3 ${PT(W3)}. What do the slopes show?`, 'It’s a right triangle', [['It’s acute', 'wrong-angle-type', 'Look at the slopes at W2.'], ['It’s obtuse', 'wrong-angle-type', 'Look at the slopes at W2.'], ['Nothing about its angles', 'needs-protractor', 'Slopes that multiply to −1 prove a right angle.']],
    { ideas: ['classify-with-slope'], hints: H(`Slopes at W2: ${S(mW1W2)} and ${S(mW2W3)}.`, 'Product?', 'A right angle.'), solution: 'The slopes at W2 multiply to −1: a right triangle.' })
};

// ================================================================ Lesson 4: The Crossings
const yAt = (Ln, x) => Ln.m.mul(x).add(Ln.b);
const bSolve = (Ln, P) => `${S(P[1])} = ${S(Ln.m)} × ${S(P[0])} + b = ${S(Ln.m.mul(P[0]))} + b, so b = ${S(Ln.b)}`;
const L4 = {
  'l-start-si': line(START_LINE, { ideas: ['write-line-equations'], level: 'beginner', form: 'slope-intercept', prompt: `The start straight has slope ${S(mBW1)} and passes through B ${PT(B)}. Its equation in slope-intercept form?`,
    traps: [[lineThrough([0, START_LINE.b], flip(mBW1)), 'run-over-rise', `The slope is north over east: ${S(mBW1)}.`], [{ m: mBW1, b: START_LINE.b.neg() }, 'intercept', `Solve ${B[1]} = ${S(mBW1.mul(B[0]))} + b carefully.`]],
    hints: H(`y = ${S(mBW1)}x + b.`, `Put B in: ${B[1]} = ${S(mBW1)} × ${B[0]} + b.`, `${B[1]} = ${S(mBW1.mul(B[0]))} + b.`), solution: `b = ${S(START_LINE.b)}, so ${lineText(START_LINE)}.` }),
  'l-climb-ps': line(CLIMB_LINE, { ideas: ['write-line-equations'], level: 'beginner', form: 'point-slope', point: W1, prompt: `The climb has slope ${S(mW1W2)} and starts at W1 ${PT(W1)}. Write its equation in point-slope form, using W1.`,
    traps: [[`y - ${W1[1]} = ${flip(mW1W2)}(x - ${W1[0]})`, 'run-over-rise', `North over east: the climb’s slope is ${S(mW1W2)}.`], [`y + ${W1[1]} = ${mW1W2}(x + ${W1[0]})`, 'point-slope-signs', 'Subtract the point’s coordinates.']],
    hints: H('y − y₁ = m(x − x₁).', `m = ${S(mW1W2)}.`, `(x₁, y₁) = ${PT(W1)}.`), solution: `${pointSlopeText(CLIMB_LINE, W1)} (the same line as ${lineText(CLIMB_LINE)}).` }),
  'l-w2w3': line(DESC1_LINE, { ideas: ['write-line-equations'], level: 'intermediate', form: 'slope-intercept', prompt: `The descent from W2 ${PT(W2)} to W3 ${PT(W3)}. Its equation in slope-intercept form?`,
    traps: [[{ m: mW2W3.neg(), b: DESC1_LINE.b }, 'sign', 'The descent heads south as it goes east: the slope is negative.'], [{ m: mW2W3, b: F(W2[1]) }, 'y-as-intercept', `${W2[1]} is W2’s y, not the value at x = 0.`]],
    hints: H(`The slope is ${S(mW2W3)}.`, `${W2[1]} = ${S(mW2W3)} × ${W2[0]} + b.`, `${W2[1]} = ${S(mW2W3.mul(W2[0]))} + b.`), solution: `b = ${S(DESC1_LINE.b)}: ${lineText(DESC1_LINE)}. Check W3: ${S(mW2W3.mul(W3[0]))} + ${S(DESC1_LINE.b)} = ${S(yAt(DESC1_LINE, W3[0]))}.` }),
  'l-flat': line(BOTTOM_LINE, { ideas: ['write-line-equations'], level: 'beginner', prompt: `The bottom straight, through W4 ${PT(W4)} and B ${PT(B)}. Its equation?`,
    traps: [[`x = ${B[1]}`, 'vertical-horizontal', `x = ${B[1]} is a north–south line.`]], hints: H('The slope is 0.', `Every point has y = ${B[1]}.`, 'A level line is y = (a number).'), solution: `${lineText(BOTTOM_LINE)}.` }),
  'l-par': line(lineThrough(W3, mBW1), { ideas: ['parallel-perpendicular-lines'], level: 'intermediate', form: 'slope-intercept', prompt: `A line through W3 ${PT(W3)}, parallel to the start straight (${lineText(START_LINE)})?`,
    traps: [[START_LINE, 'same-line', 'That’s the start straight. Move it to W3.'], [lineThrough(W3, perpSlope(mBW1)), 'perp-for-par', 'Parallel keeps the slope.']],
    hints: H('Parallel: the same slope.', `${W3[1]} = ${S(mBW1)} × ${W3[0]} + b.`, `${W3[1]} = ${S(mBW1.mul(W3[0]))} + b.`), solution: `${lineText(lineThrough(W3, mBW1))}. It passes through W4 too: it’s the descent’s line.` }),
  'l-x1': line(X1_LINE, { ideas: ['parallel-perpendicular-lines'], level: 'intermediate', form: 'slope-intercept', prompt: `Crossing X₁ crosses the start straight at E ${PT(E)}, perpendicular to it. Its equation?`,
    traps: [[START_LINE, 'par-for-perp', 'That’s the straight itself. A crossing is perpendicular.'], [lineThrough(E, flip(mBW1)), 'reciprocal-only', 'Flip and change the sign.'], [{ m: X1_LINE.m, b: F(E[1]) }, 'y-as-intercept', `${E[1]} is E’s y, not the value at x = 0.`]],
    hints: H(`The straight’s slope is ${S(mBW1)}.`, `Perpendicular: ${S(X1_LINE.m)}.`, `${bSolve(X1_LINE, E).split(', so')[0]}.`), solution: `${bSolve(X1_LINE, E)}: ${lineText(X1_LINE)}.` }),
  'l-x2': line(X2_LINE, { ideas: ['parallel-perpendicular-lines'], level: 'advanced', form: 'slope-intercept', prompt: `Crossing X₂ at ${PT(X2P)} on the descent W2 → W3 (slope ${S(mW2W3)}). Its equation?`,
    traps: [[DESC1_LINE, 'par-for-perp', 'That’s the descent itself. A crossing is perpendicular.'], [lineThrough(X2P, flip(mW2W3)), 'negative-only', 'Change the sign and flip.']],
    hints: H(`The perpendicular slope is ${S(X2_LINE.m)}.`, `${X2P[1]} = ${S(X2_LINE.m.mul(X2P[0]))} + b.`, `b = ${S(X2_LINE.b)}.`), solution: `${lineText(X2_LINE)}.` }),
  'l-x3': line(X3_LINE, { ideas: ['parallel-perpendicular-lines'], level: 'intermediate', prompt: `Crossing X₃ at ${PT(X3P)} on the bottom straight (${lineText(BOTTOM_LINE)}). Its equation?`,
    traps: [[BOTTOM_LINE, 'par-for-perp', 'That’s the straight itself. A crossing is perpendicular.'], [`y = ${X3P[0]}`, 'vertical-horizontal', `y = ${X3P[0]} is a level line. North–south is x = …`]],
    hints: H('The straight is level.', 'Perpendicular to level is north–south.', 'A north–south line is x = (a number).'), solution: `${lineText(X3_LINE)}.` }),
  'l-bis-1': choice(`Which line is the perpendicular bisector of the start straight, B ${PT(B)} → W1 ${PT(W1)}?`, `${lineText(perpBisector(B, W1))}, which is X₁`, [
    [lineText(START_LINE), 'par-for-perp', 'That’s the straight itself.'], [lineText(lineThrough(B, perpSlope(mBW1))), 'not-midpoint', 'That’s the perpendicular through B. Use the midpoint.'], [lineText(lineThrough(E, flip(mBW1))), 'reciprocal-only', 'Flip and change the sign.']],
    { ideas: ['perpendicular-bisectors'], hints: H('The midpoint of B and W1.', `It’s E ${PT(E)}.`, 'Which perpendicular line goes through E?'), solution: `Perpendicular (${S(X1_LINE.m)}) and through the midpoint E, so crossing X₁ is the bisector.` }),
  'l-med': num(yAt(X1_LINE, MED[0]), { ideas: ['perpendicular-bisectors'], level: 'intermediate', prompt: `The medical post M sits on X₁ at x = ${MED[0]}, so it’s the same distance from B and W1. Its y?`,
    traps: [tr(X1_LINE.m.neg().mul(MED[0]).add(X1_LINE.b), 'sign', `The slope is ${S(X1_LINE.m)}: ${S(X1_LINE.m)} × ${MED[0]} = ${S(X1_LINE.m.mul(MED[0]))}.`)],
    hints: H(`${lineText(X1_LINE)}.`, `x = ${MED[0]}.`, `${S(X1_LINE.m.mul(MED[0]))} + ${S(X1_LINE.b)}.`), solution: `y = ${S(yAt(X1_LINE, MED[0]))}. Check: MB = MW1 = ${S(distance(MED, B).value)} m.` }),
  'l-bis-2': line(TOWER_LINE, { ideas: ['perpendicular-bisectors'], level: 'advanced', form: 'slope-intercept', prompt: `The announcer’s tower must be the same distance from the start line L ${PT(L)} and the finish line F ${PT(FL)}. The line of possible spots?`,
    traps: [[lineThrough(L, m(L, FL)), 'par-for-perp', 'That’s the line through L and F. The bisector is perpendicular to it.'], [lineThrough(L, TOWER_LINE.m), 'not-midpoint', 'A bisector goes through the midpoint, not through L.']],
    hints: H(`The midpoint: ${PT(midpoint(L, FL))}.`, `LF’s slope is ${S(m(L, FL))}, so the perpendicular is ${S(TOWER_LINE.m)}.`, `${S(midpoint(L, FL)[1])} = ${S(TOWER_LINE.m.mul(midpoint(L, FL)[0]))} + b.`), solution: `${lineText(TOWER_LINE)}. The tower T ${PT(TOWER)} is on it.` }),
  'kc-l-1': line(CUT_LINE, { ideas: ['write-line-equations'], level: 'beginner', prompt: `The cut-through, J ${PT(J)} → K ${PT(K)}. Its equation?`,
    traps: [[`y = ${J[0]}`, 'vertical-horizontal', `y = ${J[0]} is a level line. North–south is x = …`]], hints: H('Its slope is undefined.', `Every point has x = ${J[0]}.`, 'x = (a number).'), solution: `${lineText(CUT_LINE)}.` }),
  'kc-l-2': line(X4_LINE, { ideas: ['parallel-perpendicular-lines'], level: 'intermediate', form: 'slope-intercept', prompt: `Crossing X₄ at ${PT(X4P)} on the descent W3 → W4 (slope ${S(mW3W4)}). Its equation?`,
    traps: [[DESC2_LINE, 'par-for-perp', 'That’s the descent itself. A crossing is perpendicular.']], hints: H(`The perpendicular slope is ${S(X4_LINE.m)}.`, `${X4P[1]} = ${S(X4_LINE.m.mul(X4P[0]))} + b.`, `b = ${S(X4_LINE.b)}.`), solution: `${lineText(X4_LINE)}, parallel to X₁.` }),
  'kc-l-3': line(perpBisector(W4, K), { ideas: ['perpendicular-bisectors'], level: 'intermediate', prompt: `A marshal post must be the same distance from W4 ${PT(W4)} and K ${PT(K)}. The line of possible spots?`,
    traps: [[`y = ${N(midpoint(W4, K)[0])}`, 'vertical-horizontal', 'Perpendicular to a level segment is north–south: x = …'], [`x = ${halfDiff(W4, K)[0]}`, 'half-difference', 'That’s half the gap. Add, then halve.']],
    hints: H(`The midpoint is ${PT(midpoint(W4, K))}.`, 'The segment is level.', 'Perpendicular to level is north–south.'), solution: `${lineText(perpBisector(W4, K))}.` })
};

// ================================================================ Lesson 5: The Start Box
const [p0, q0, r0, s0] = BOX_PLACED;
const shiftAdd = (a, b) => [N(a[0]) + N(b[0]), N(a[1]) + N(b[1])];
const REASONS = { par: 'Lines with equal slopes are parallel', pgram: 'A quadrilateral with both pairs of opposite sides parallel is a parallelogram', perp: 'Lines whose slopes multiply to −1 are perpendicular',
  rect: 'A parallelogram with a right angle is a rectangle', lenPar: 'Segments with equal lengths are parallel', oneRight: 'A quadrilateral with one right angle is a rectangle', eqPerp: 'Lines with equal slopes are perpendicular' };
export const PROOF_BANK = Object.values(REASONS);
const COMMON = { [REASONS.lenPar]: ['length-for-slope', 'parallel comes from slopes, not lengths.'], [REASONS.oneRight]: ['not-enough', 'one right angle alone doesn’t make a rectangle: it has to be a parallelogram first.'], [REASONS.eqPerp]: ['parallel-not-perp', 'equal slopes make lines parallel, not perpendicular.'] };
const prow = (statement, reason, extra = {}) => ({ statement, reason, blank: 'reason', traps: { ...COMMON, ...extra } });
const slopeRS = m(r0, s0), slopePQ = m(p0, q0), slopeQR = m(q0, r0), slopeSP = m(s0, p0);
const FL_ = distance(FIN[0], FIN[1]).value, FW_ = distance(FIN[1], FIN[2]).value;   // the finish zone's length and width (the c-place-2 wrong placements)
const L5 = {
  'c-place-1': point(r0, { ideas: ['place-figures'], level: 'beginner', prompt: `Slide the start box so stake P ${PT(BOX.P)} sits at the origin: subtract ${PT(BOX.P)} from every stake. Where does R ${PT(BOX.R)} land?`,
    traps: [tr(shiftAdd(BOX.R, BOX.P), 'wrong-shift', 'Subtract P’s coordinates; don’t add them.'), tr([r0[0], BOX.R[1]], 'shifted-one', 'Shift the y too.'), tr([BOX.R[0], r0[1]], 'shifted-one', 'Shift the x too.')],
    hints: H(`${BOX.R[0]} − ${BOX.P[0]}.`, `${BOX.R[1]} − ${BOX.P[1]}.`, 'Write the point.'), solution: `${PT(r0)}. Q lands at ${PT(q0)} and S at ${PT(s0)}.` }),
  'c-place-2': choice(`The finish zone is a rectangle ${S(distance(FIN[0], FIN[1]).value)} m along the bottom straight and ${S(distance(FIN[1], FIN[2]).value)} m wide. Which placement keeps its size and shape?`,
    placeAtOrigin(FIN).map(PT).join(', '), [[[[0, 0], [FL_, 0], [FL_, FL_], [0, FL_]].map(PT).join(', '), 'skewed', 'The size changed.'], [[[0, 0], [FW_, 0], [FW_, FW_], [0, FW_]].map(PT).join(', '), 'skewed', 'The size changed.'], [[[0, 0], [FL_, 0], [FL_ + FW_, FW_], [FW_, FW_]].map(PT).join(', '), 'skewed', 'The corners aren’t right angles any more.']],
    { ideas: ['place-figures'], hints: H('Which has sides 80 and 8?', 'Which has right angles?', 'Both.'), solution: 'A corner at the origin, sides on the axes, 80 by 8.' }),
  'c-slopes': pair([['slope PQ', 'pq', slopePQ, [tr(flip(slopePQ), 'run-over-rise', 'North over east: Δy ÷ Δx.')]], ['slope QR', 'qr', slopeQR, [tr(slopeQR.neg(), 'sign-slip', `Δx is ${S(legs(q0, r0)[0])}: keep the sign.`)]]],
    { ideas: ['prove-with-coordinates'], level: 'beginner', prompt: `With P at the origin: P ${PT(p0)}, Q ${PT(q0)}, R ${PT(r0)}, S ${PT(s0)}. The slopes of PQ and QR?`,
      hints: H(`PQ: ${S(q0[1])} ÷ ${S(q0[0])}.`, `QR: (${S(r0[1])} − ${S(q0[1])}) ÷ (${S(r0[0])} − ${S(q0[0])}).`, 'Simplify both.'), solution: `PQ ${S(slopePQ)}, QR ${S(legs(q0, r0)[1])} ÷ (${S(legs(q0, r0)[0])}) = ${S(slopeQR)}.` }),
  'c-product': num(slopePQ.mul(slopeQR), { unit: undefined, ideas: ['prove-with-coordinates'], level: 'intermediate', prompt: 'Multiply the two slopes. What do you get?',
    traps: [tr(slopePQ.mul(slopeQR).neg(), 'sign-slip', 'Keep the sign: one slope is negative.')], hints: H(`${S(slopePQ)} × (${S(slopeQR)}).`, '12 ÷ 12.', 'Keep the sign.'), solution: `${S(slopePQ.mul(slopeQR))}, so PQ ⟂ QR: a right angle at Q.` }),
  'c-sides': pair([['PQ', 'pq', distance(p0, q0).value, [tr(addLegs(p0, q0), 'added-legs', 'Square the legs, add them, then take the root.')]], ['QR', 'qr', distance(q0, r0).value, [tr(addLegs(q0, r0), 'added-legs', 'Square the legs, add them, then take the root.')]]],
    { ideas: ['prove-with-coordinates'], level: 'intermediate', unit: 'm', prompt: 'The lengths of PQ and QR, in m?', hints: H(`PQ: √(${S(q0[0])}² + ${S(q0[1])}²).`, `QR: √(${S(Math.abs(legs(q0, r0)[0]))}² + ${S(legs(q0, r0)[1])}²).`, 'Both whole.'),
      solution: `PQ = ${S(distance(p0, q0).value)} m, QR = ${S(distance(q0, r0).value)} m.` }),
  'c-meets': choice('World Championships and World Cups need a start zone at least 8 m wide for at least 50 m before the line and 100 m after it. Does this box meet that, with the start line 50 m in?', `Yes: it’s ${S(BOX_W.value)} m wide and ${S(BOX_L.value)} m long.`, [
    ['No: it must be exactly 8 m wide.', 'at-least', '“At least 8 m”: wider is fine.'], ['No: it needs 50 + 100 + 8 = 158 m.', 'added-width', 'The width isn’t a length along the course.'], ['You can’t tell, because the box is tilted.', 'tilt-matters', 'Lengths don’t change when a figure is turned or slid.']],
    { ideas: ['prove-with-coordinates'], hints: H('“At least” means…', '50 + 100 = ?', 'Tilting changes no length.'), solution: `${S(BOX_W.value)} ≥ 8 and ${S(BOX_L.value)} ≥ 50 + 100.` }),
  'c-proof': { type: 'proof', ideas: ['prove-with-coordinates'], level: 'advanced', prompt: 'Prove PQRS is a rectangle. Choose the reason for each row.', given: `P ${PT(p0)}, Q ${PT(q0)}, R ${PT(r0)}, S ${PT(s0)}.`, prove: 'PQRS is a rectangle.',
    bank: PROOF_BANK, defaultCode: 'not-enough', defaultMessage: 'that reason is true, but it doesn’t justify this row. Look at what the row claims.',
    rows: [prow(`slope PQ = slope RS = ${S(slopeRS)}, so PQ ∥ RS`, REASONS.par, { [REASONS.perp]: ['parallel-not-perp', 'equal slopes give parallel lines; the −1 test is for perpendicular.'] }),
      prow(`slope QR = slope SP = ${S(slopeSP)}, so QR ∥ SP`, REASONS.par, { [REASONS.perp]: ['parallel-not-perp', 'equal slopes give parallel lines; the −1 test is for perpendicular.'] }),
      prow('PQRS is a parallelogram', REASONS.pgram), prow(`${S(slopePQ)} × (${S(slopeQR)}) = −1, so PQ ⟂ QR`, REASONS.perp, { [REASONS.par]: ['parallel-not-perp', 'a product of −1 shows perpendicular, not parallel.'] }),
      prow('PQRS is a rectangle', REASONS.rect, { [REASONS.pgram]: ['not-enough', 'that only shows a parallelogram: the right angle is what makes it a rectangle.'] })],
    hints: H('Which slope fact gives parallel?', 'What makes a parallelogram?', 'What one more thing makes a rectangle?'), solution: 'Equal slopes are parallel (rows 1 and 2); both pairs parallel make a parallelogram; slopes multiplying to −1 are perpendicular; a parallelogram with a right angle is a rectangle.' },
  'c-diag': num(distance(p0, r0), { ideas: ['prove-with-coordinates'], level: 'advanced', prompt: 'The diagonals PR and QS. How long is each, in m? (They’re equal: give the length.)',
    traps: [tr(addLegs(p0, r0), 'added-legs', 'Square the legs, add them, then take the root.'), tr(d2(p0, r0), 'no-root', 'That’s d². Take the square root.')],
    hints: H(`PR: Δ(${legs(p0, r0).map(S).join(', ')}).`, `QS: Δ(${legs(q0, s0).map(S).join(', ')}).`, `Both give √${S(d2(p0, r0))}.`), solution: `Both are √${S(d2(p0, r0))} = ${DT(distance(p0, r0))} m. A parallelogram with equal diagonals is a rectangle (CO.C.11): a second proof.` }),
  'c-midseg': num(JN, { ideas: ['prove-with-coordinates'], level: 'advanced', prompt: `J is the midpoint of W1W2, and N ${PT(NPT)} the midpoint of W2W3. How long is JN, in m? (Compare it with W1W3 from Lesson 1.)`,
    traps: [tr(W1W3, 'whole-not-half', 'That’s W1W3. The midsegment is half of it.'), tr(addLegs(J, NPT), 'added-legs', 'Square the legs, add them, then take the root.')],
    hints: H(`J is ${PT(J)}.`, `Δ(${legs(J, NPT).join(', ')}).`, `√${S(d2(J, NPT))}.`), solution: `${DT(JN)} m: half of W1W3 (${surdText(W1W3)}), and both have slope ${S(m(J, NPT))}. The midsegment theorem (CO.C.10).` }),
  'c-tri': choice(`Triangle M ${PT(MED)}, B ${PT(B)}, W1 ${PT(W1)}. Classify it by sides and by angles.`, `${bySides(distance(MED, B).value, distance(B, W1).value, distance(W1, MED).value)} and ${byAnglesSq(dist2(MED, B), dist2(B, W1), dist2(W1, MED))}`.replace(/^./, c => c.toUpperCase()), [
    ['Isosceles and right', 'wrong-angle-type', 'Compare the longest side squared with the other two.'], ['Scalene and acute', 'missed-equal', 'Compare all three lengths.'], ['Equilateral', 'missed-equal', 'Compare all three lengths.']],
    { ideas: ['classify-on-grid'], hints: H(`MB = ${S(distance(MED, B).value)}, BW1 = ${S(distance(B, W1).value)}, W1M = ${S(distance(W1, MED).value)}.`, 'Two equal sides.', `${S(distance(MED, B).value)}² + ${S(distance(W1, MED).value)}² against ${S(distance(B, W1).value)}².`),
      solution: `Two sides are ${S(distance(MED, B).value)}; ${S(d2(MED, B) + d2(W1, MED))} > ${S(d2(B, W1))}, so every angle is acute.` }),
  'c-tri-2': choice(`Triangle W1 ${PT(W1)}, W2 ${PT(W2)}, W3 ${PT(W3)}.`, `${bySides(dW1W2.value, distance(W2, W3).value, W1W3.value)} and ${byAnglesSq(dist2(W1, W2), dist2(W2, W3), dist2(W3, W1))}`.replace(/^./, c => c.toUpperCase()), [
    ['Isosceles and right', 'missed-equal', 'Compare all three lengths.'], ['Scalene and obtuse', 'wrong-angle-type', 'Look at the slopes at W2 (Lesson 3).'], ['Scalene and acute', 'wrong-angle-type', 'Look at the slopes at W2 (Lesson 3).']],
    { ideas: ['classify-on-grid'], hints: H(`Sides ${S(dW1W2.value)}, ${S(distance(W2, W3).value)}, ${surdText(W1W3)}.`, 'All different.', 'The right angle at W2 (Lesson 3).'), solution: 'Scalene and right.' }),
  'c-quad': choice(`A grandstand pad (fictional) is staked at ${PAD_SQ.map(PT).join(', ')}. Its most exact name?`, quadName(PAD_SQ).replace(/^./, c => c.toUpperCase()), [
    ['Rhombus', 'not-most-exact', 'True, but there’s a more exact name.'], ['Rectangle', 'not-most-exact', 'True, but there’s a more exact name.'], ['Parallelogram', 'not-most-exact', 'True, but there’s a more exact name.']],
    { ideas: ['classify-on-grid'], level: 'advanced', hints: H(`All four sides: ${S(distance(PAD_SQ[0], PAD_SQ[1]).value)}.`, `Slopes ${S(m(PAD_SQ[0], PAD_SQ[1]))} and ${S(m(PAD_SQ[1], PAD_SQ[2]))}.`, 'Equal sides and right angles.'), solution: 'Four equal sides and right angles: a square.' }),
  'kc-c-1': point(placeAtOrigin(FIN)[2], { ideas: ['place-figures'], level: 'beginner', prompt: `The finish zone’s stakes: ${FIN.map(PT).join(', ')}. Slide ${PT(FIN[0])} to the origin. Where does ${PT(FIN[2])} land?`,
    traps: [tr(shiftAdd(FIN[2], FIN[0]), 'wrong-shift', 'Subtract the corner’s coordinates; don’t add them.')], hints: H(`${FIN[2][0]} − ${FIN[0][0]}.`, `${FIN[2][1]} − ${FIN[0][1]}.`, 'Write the point.'), solution: `${PT(placeAtOrigin(FIN)[2])}.` }),
  'kc-c-2': choice(`A second pad (fictional) at ${PAD_RH.map(PT).join(', ')}. Its most exact name?`, quadName(PAD_RH).replace(/^./, c => c.toUpperCase()), [
    ['Square', 'rectangle-is-square', 'Its angles aren’t right.'], ['Parallelogram', 'not-most-exact', 'True, but there’s a more exact name.'], ['Rectangle', 'wrong-class', 'Check the angles: the slopes don’t multiply to −1.']],
    { ideas: ['classify-on-grid'], hints: H(`All sides: ${S(distance(PAD_RH[0], PAD_RH[1]).value)}.`, `Slopes ${S(m(PAD_RH[0], PAD_RH[1]))} and ${S(m(PAD_RH[1], PAD_RH[2]))}.`, 'Not perpendicular.'), solution: 'Four equal sides, no right angles: a rhombus.' }),
  'kc-c-3': choice(`Is the triangle ${RIGHT_T.map(PT).join(', ')} right-angled at the origin?`, `Yes: the slopes ${S(m(RIGHT_T[0], RIGHT_T[1]))} and ${S(m(RIGHT_T[0], RIGHT_T[2]))} multiply to ${S(m(RIGHT_T[0], RIGHT_T[1]).mul(m(RIGHT_T[0], RIGHT_T[2])))}.`, [
    ['No: the slopes aren’t equal.', 'parallel-not-perp', 'Equal slopes are the parallel test. Perpendicular is a product of −1.'], ['Only if the sides are equal.', 'not-enough', 'A right angle comes from the slopes alone.']],
    { ideas: ['prove-with-coordinates'], hints: H('Both slopes from the origin.', 'Multiply.', '−1?'), solution: 'The slopes multiply to −1, so the sides from the origin are perpendicular.' })
};

// ================================================================ practice (A6 item 9): new numbers on every sheet
const hyp = (from, to) => `√(${S(legs(from, to)[0])}² + ${S(legs(from, to)[1])}²)`;
export const LAP_IDS = ['p-d-dist', 'p-d-perim'];
export function lapPractice(n) {
  const q = pick(P_DIST, n), [k, j] = pick(P_PERIM, n), loop = perimLoop(k, j), sides = loop.map((p, i) => distance(p, loop[(i + 1) % 3]).value), d = distance(DIST_FROM, q);
  return arrange({ brief: 'A new stake and a new loop on the venue grid (fictional map coordinates).', sheet: { q, loop },
    'p-d-dist': num(d, { ideas: ['use-distance'], level: 'intermediate', prompt: `A new course stake at ${PT(q)}. How far is it from the timing tent at ${PT(DIST_FROM)} (fictional), in m?`,
      traps: [tr(addLegs(DIST_FROM, q), 'added-legs', 'Square the legs, add them, then take the root.'), tr(d2(DIST_FROM, q), 'no-root', 'That’s d². Take the square root.')],
      hints: H(`Δ = (${legs(DIST_FROM, q).map(S).join(', ')}).`, 'Square both and add.', 'Take the root.'), solution: `${hyp(DIST_FROM, q)} = √${S(d2(DIST_FROM, q))} = ${DT(d)} m.` }),
    'p-d-perim': num(loopLength(loop), { ideas: ['perimeter-on-grid'], level: 'intermediate', prompt: `A warm-up loop (fictional) runs ${loop.map(PT).join(' → ')} → back to the start. Its perimeter on the map, in m?`,
      traps: [tr(sides[0] + sides[1], 'missed-side', 'Go all the way round: three sides.')],
      hints: H(`Side 1: ${hyp(loop[0], loop[1])}.`, `Side 2: ${hyp(loop[1], loop[2])}.`, `Side 3: ${hyp(loop[2], loop[0])}.`), solution: `${sides.map(S).join(' + ')} = ${S(loopLength(loop))} m.` })
  }, 'v' + n);
}
export const ARROW_IDS = ['p-m-mid', 'p-m-end'];
export function arrowsPractice(n) {
  const [a, b] = pick(P_PAIRS, n), [jn, ar] = pick(P_END, n);
  return arrange({ brief: 'A new straight and a missing arrow (fictional map coordinates).', sheet: { a, b, jn, ar },
    'p-m-mid': point(midpoint(a, b), { ideas: ['find-midpoint'], level: 'beginner', prompt: `A straight runs from ${PT(a)} to ${PT(b)}. Where’s its midpoint?`, traps: MID_TRAPS(a, b), hints: MH(a, b), solution: `${PT(midpoint(a, b))}.` }),
    'p-m-end': point(endpoint(jn, ar), { ideas: ['find-endpoint'], level: 'intermediate', prompt: `A junction at ${PT(jn)} has one arrow at ${PT(ar)}, 10 m along its straight. Where does the other arrow go?`,
      traps: [...END_TRAPS(jn, ar), tr(endpoint(ar, jn), 'wrong-direction', 'Step away from the known arrow, through the junction.')], hints: H('The junction is the midpoint of its arrows.', `The step from the arrow to the junction is (${step(ar, jn)}).`, 'Take it again past the junction.'),
      solution: `${PT(endpoint(jn, ar))}: 2 × the junction − the known arrow.` })
  }, 'v' + n);
}
export const HEADING_IDS = ['p-s-slope', 'p-s-perp'];
export function headingsPractice(n) {
  const [a, b] = pick(P_PAIRS, n), s = m(a, b), p = perpSlope(s);
  return arrange({ brief: 'A new section and a new crossing (fictional map coordinates).', sheet: { a, b },
    'p-s-slope': num(s, { unit: undefined, ideas: ['calculate-slope'], level: 'beginner', prompt: `A section runs from ${PT(a)} to ${PT(b)}. Its slope on the map?`, traps: SLOPE_TRAPS(s),
      hints: H(`Δy = ${S(legs(a, b)[1])}.`, `Δx = ${S(legs(a, b)[0])}.`, 'Divide and simplify; keep the sign.'), solution: `${S(legs(a, b)[1])} ÷ ${S(legs(a, b)[0])} = ${S(s)}.` }),
    'p-s-perp': num(p, { unit: undefined, ideas: ['parallel-perpendicular-slopes'], level: 'intermediate', prompt: `A crossing goes straight across that section, ${PT(a)} → ${PT(b)} (slope ${S(s)}), perpendicular to it. The crossing’s slope?`,
      traps: [tr(flip(s), 'reciprocal-only', 'Flip and change the sign.'), tr(s.neg(), 'negative-only', 'Change the sign and flip.')], hints: H('Flip the slope.', 'Change the sign.', 'Check: the product is −1.'), solution: `${S(p)}, since ${S(s)} × (${S(p)}) = −1.` })
  }, 'v' + n);
}
export const CROSSING_IDS = ['p-l-line', 'p-l-perp'];
export function crossingsPractice(n) {
  const [pa, sa] = pick(P_LINE, n), [pb, sb] = pick(P_PERP, n), La = lineThrough(pa, sa), Lsec = lineThrough(pb, sb), Lb = lineThrough(pb, perpSlope(sb));
  return arrange({ brief: 'A new section line and a new crossing line (fictional map coordinates).', sheet: { pa, sa: String(sa), pb, sb: String(sb) },
    'p-l-line': line(La, { ideas: ['write-line-equations'], level: 'intermediate', form: 'slope-intercept', prompt: `A section has slope ${S(sa)} and passes through ${PT(pa)}. Its equation in slope-intercept form?`,
      traps: [[{ m: sa, b: F(pa[1]) }, 'y-as-intercept', `${S(pa[1])} is the point’s y, not the value at x = 0.`]],
      hints: H(`y = ${S(sa)}x + b.`, `${S(pa[1])} = ${S(sa)} × ${S(pa[0])} + b.`, `${S(pa[1])} = ${S(sa.mul(pa[0]))} + b.`), solution: `b = ${S(La.b)}: ${lineText(La)}.` }),
    'p-l-perp': line(Lb, { ideas: ['parallel-perpendicular-lines'], level: 'intermediate', form: 'slope-intercept', prompt: `A section through ${PT(pb)} has the equation ${lineText(Lsec)}. A crossing goes through ${PT(pb)}, perpendicular to it. The crossing’s equation?`,
      traps: [[Lsec, 'par-for-perp', 'That’s the section itself. A crossing is perpendicular.'], [lineThrough(pb, flip(sb)), 'reciprocal-only', 'Flip and change the sign.'], [lineThrough(pb, sb.neg()), 'negative-only', 'Change the sign and flip.']],
      hints: H(`The perpendicular slope is ${S(Lb.m)}.`, `${S(pb[1])} = ${S(Lb.m.mul(pb[0]))} + b.`, `b = ${S(Lb.b)}.`), solution: `${lineText(Lb)}.` })
  }, 'v' + n);
}
// The most exact name, and three other names with their codes (a true but less exact name, or one that doesn't fit).
const NAME_WRONGS = {
  square: [['rectangle', 'not-most-exact'], ['rhombus', 'not-most-exact'], ['parallelogram', 'not-most-exact']],
  rectangle: [['square', 'rectangle-is-square'], ['parallelogram', 'not-most-exact'], ['rhombus', 'wrong-class']],
  rhombus: [['square', 'rectangle-is-square'], ['parallelogram', 'not-most-exact'], ['rectangle', 'wrong-class']],
  parallelogram: [['rectangle', 'wrong-class'], ['rhombus', 'wrong-class'], ['trapezoid', 'wrong-class']],
  kite: [['rhombus', 'wrong-class'], ['parallelogram', 'wrong-class'], ['trapezoid', 'wrong-class']]
};
const NAME_MSG = { 'not-most-exact': 'True, but there’s a more exact name.', 'rectangle-is-square': 'A square needs equal sides and right angles.', 'wrong-class': 'Check sides, slopes and angles again.' };
const nameQ = (prompt, quad, o) => { const right = quadName(quad); return choice(prompt, right, NAME_WRONGS[right].map(([w, c]) => [w, c, NAME_MSG[c]]),
  { ...o, hints: H('Compare the four sides’ slopes: how many parallel pairs?', 'Do adjacent slopes multiply to −1?', 'Compare the side lengths.'), solution: o.solution || `Its most exact name is ${right}.` }); };
export const BOX_IDS = ['p-c-class'];
export function startBoxPractice(n) {
  const [, quad] = pick(P_CLASS, n);
  return arrange({ brief: 'A new grandstand pad (fictional) staked on the grid.', sheet: { quad },
    'p-c-class': nameQ(`A pad is staked at ${quad.map(PT).join(', ')}. Its most exact name?`, quad, { ideas: ['classify-on-grid'], level: 'intermediate' }) }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Venue Map Sheet
const saved = '(Saved for your tutor and printed on the Unit 9 Report.)';
export const WRITTEN = {
  'd-write': { skills: ['distance-and-pythagoras'], label: 'Why the distance formula is Pythagoras (Lesson 1)', prompt: `Explain to Marisol why the distance formula is the Pythagorean theorem on the map grid. ${saved}`,
    sample: 'The change in x and the change in y run along the grid lines, and the grid lines are perpendicular, so the two changes are the legs of a right triangle. The straight line between the points is that triangle’s hypotenuse, so its length is the square root of the sum of the squares of the changes.' },
  'm-write': { skills: ['midpoint-applications'], label: 'Why a junction is the arrows’ midpoint (Lesson 2)', prompt: `Explain why a junction is the midpoint of its two arrows on a straight section, but not where the course turns. ${saved}`,
    sample: 'The arrows are 10 m before and 10 m after the junction. On a straight, those two equal steps line up, so the junction is exactly halfway along the line between them. Where the route turns, the second step goes off in a new direction, so the point halfway between the arrows is off the course, not at the junction.' },
  's-write': { skills: ['calculate-slope'], label: 'Map slope versus grade (Lesson 3)', prompt: `Explain how a section’s slope on this map differs from its grade in Algebra 1’s Linear Relationships lab. ${saved}`,
    sample: 'The map is a view from above, so its slope (north change over east change) tells you which direction a section heads. A grade is a side view: rise over run, so it tells you how steep the trail is. Same formula, different picture: a section with a big map slope can be flat ground.' },
  'l-write': { skills: ['perpendicular-bisectors'], label: 'Why X₁ is equidistant from B and W1 (Lesson 4)', prompt: `Explain why every point on X₁ is the same distance from B and W1. ${saved}`,
    sample: 'X₁ goes through E, the midpoint of B and W1, and it is perpendicular to BW1. Take any point on X₁ and join it to B and to W1. The two right triangles share the leg along X₁ and have equal legs EB and EW1, so their hypotenuses are equal: the point is the same distance from B and W1.' },
  'c-write': { skills: ['prove-with-coordinates'], label: 'The start-box proof (Lesson 5)', prompt: `Write the start-box proof in your own words, as you’d explain it to the race officials. ${saved}`,
    sample: `I slid the box so P is at (0, 0), which keeps every length and slope. PQ and RS both have slope ${S(m(BOX.P, BOX.Q))}, and QR and SP both have slope ${S(m(BOX.Q, BOX.R))}, so both pairs of opposite sides are parallel: a parallelogram. ${S(m(BOX.P, BOX.Q))} × (${S(m(BOX.Q, BOX.R))}) = ${S(m(BOX.P, BOX.Q).mul(m(BOX.Q, BOX.R)))}, so the corner at Q is a right angle, which makes it a rectangle. It is ${S(BOX_L.value)} m long and ${S(BOX_W.value)} m wide, so it is at least 8 m wide for 50 m before the line and 100 m after it, as the rules ask.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'lap', n: 1, title: 'Distance Formula', short: 'Distance Formula', minutes: '30', focus: 'Distance Formula', badge: 'Distance Formula', blurb: 'Read the map grid, turn every section into a right triangle and measure the lap, the short-track loop and the start box.', graded: Object.keys(L1) },
  { id: 'arrows', n: 2, title: 'Midpoint Formula', short: 'Midpoint Formula', minutes: '30', focus: 'Midpoint Formula', badge: 'Midpoint Formula', blurb: 'Place the junction arrows, find a lost stake from its partner, and see why the midpoint rule needs a straight.', graded: Object.keys(L2) },
  { id: 'headings', n: 3, title: 'Slope Review', short: 'Slope Review', minutes: '30', focus: 'Slope Review', badge: 'Slope Review', blurb: 'Read each section’s heading as a slope, find the parallel and perpendicular ones, and classify shapes with slopes.', graded: Object.keys(L3) },
  { id: 'crossings', n: 4, title: 'Equations of Lines', short: 'Equations of Lines', minutes: '30', focus: 'Equations of Lines', badge: 'Equations of Lines', blurb: 'Write each section’s equation, draw the spectator crossings perpendicular to the course, and place posts on perpendicular bisectors.', graded: Object.keys(L4) },
  { id: 'start-box', n: 5, title: 'Coordinate Proofs', short: 'Coordinate Proofs', minutes: '30', focus: 'Coordinate Proofs', badge: 'Coordinate Proofs', blurb: 'Slide the start box to the origin, prove it’s a rectangle big enough for the rules, and classify shapes on the grid.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  lap: { ids: LAP_IDS, questions: lapPractice, count: Math.max(P_DIST.length, P_PERIM.length), button: 'New stake and loop', note: 'A new stake to measure and a new loop to walk.' },
  arrows: { ids: ARROW_IDS, questions: arrowsPractice, count: Math.max(P_PAIRS.length, P_END.length), button: 'New straight and arrow', note: 'A new straight to halve and a new missing arrow.' },
  headings: { ids: HEADING_IDS, questions: headingsPractice, count: P_PAIRS.length, button: 'New section', note: 'A new section’s slope and its crossing’s slope.' },
  crossings: { ids: CROSSING_IDS, questions: crossingsPractice, count: Math.max(P_LINE.length, P_PERP.length), button: 'New section and crossing', note: 'A new section line and a new crossing line.' },
  'start-box': { ids: BOX_IDS, questions: startBoxPractice, count: P_CLASS.length, button: 'New pad', note: 'A new pad to name.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-d-dist', 'f-d-perim', 'f-d-pyth', 'f-m-mid', 'f-m-end', 'f-m-centre', 'f-s-slope', 'f-s-perp', 'f-s-class', 'f-l-si', 'f-l-perp', 'f-l-bis', 'f-c-place', 'f-c-prove', 'f-c-classify'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-d-dist': ['use-distance'], 'f-d-perim': ['perimeter-on-grid'], 'f-d-pyth': ['distance-and-pythagoras'],
  'f-m-mid': ['find-midpoint'], 'f-m-end': ['find-endpoint'], 'f-m-centre': ['midpoint-applications'],
  'f-s-slope': ['calculate-slope'], 'f-s-perp': ['parallel-perpendicular-slopes'], 'f-s-class': ['classify-with-slope'],
  'f-l-si': ['write-line-equations'], 'f-l-perp': ['parallel-perpendicular-lines'], 'f-l-bis': ['perpendicular-bisectors'],
  'f-c-place': ['place-figures'], 'f-c-prove': ['prove-with-coordinates'], 'f-c-classify': ['classify-on-grid']
};
export const PERP_FROM = [200, 200];   // the f-s-perp section starts here; only its change (A10) matters
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
const CLASS_TEXT = { rectangle: 'a rectangle', parallelogram: 'a parallelogram, not a rectangle', trapezoid: 'a trapezoid (one pair of parallel sides)', none: 'no parallel sides' };
const CLASS_RANK = { none: 0, trapezoid: 1, parallelogram: 2, rectangle: 3 };
const sq = v => (v < 0 ? `(−${-v})²` : `${v}²`);
export function finalValues(X) {
  const [tA, tB, tC] = X.midseg, [[gn, gd], [cn, cd], q] = X.perpLine, given = { m: Fr(gn, gd), b: Fr(cn, cd) };
  return {
    'f-d-dist': distance(...X.dist).value, 'f-d-perim': loopLength(perimLoop(...X.perim)), 'f-d-pyth': distance(...X.pyth).value,
    'f-m-mid': midpoint(...X.mid), 'f-m-end': endpoint(...X.end), 'f-m-centre': midpoint(X.centre[0], X.centre[2]),
    'f-s-slope': m(...X.slope), 'f-s-perp': perpSlope(m(PERP_FROM, shiftAdd(PERP_FROM, X.perp))), 'f-s-class': classifyBySlopes(X.cls),
    'f-l-si': lineThrough(X.si[0], Fr(...X.si[1])), 'f-l-perp': lineThrough(q, perpSlope(given.m)), 'f-l-bis': perpBisector(...X.bis),
    'f-c-place': placeAtOrigin(X.place)[2], 'f-c-prove': distance(midpoint(tA, tB), midpoint(tA, tC)).value, 'f-c-classify': quadName(X.quad)
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), V = finalValues(X), ideas = id => FINAL_SKILLS[id];
  const [a1, a2] = X.dist, loop = perimLoop(...X.perim), side = loop.map((p, i) => distance(p, loop[(i + 1) % 3]).value), [b1, b2] = X.pyth, [dx, dy] = legs(b1, b2);
  const [mA, mB] = X.mid, [jn, ar] = X.end, c = X.centre, [s1, s2] = X.slope, sm = V['f-s-slope'], pEnd = shiftAdd(PERP_FROM, X.perp), ps = m(PERP_FROM, pEnd);
  const [siP, [sn, sd]] = X.si, siM = Fr(sn, sd), [[gn, gd], [cn, cd], qP] = X.perpLine, given = { m: Fr(gn, gd), b: Fr(cn, cd) }, [e1, e2] = X.bis, [tA, tB, tC] = X.midseg;
  const cls = V['f-s-class'], clsWrongs = Object.keys(CLASS_TEXT).filter(k => k !== cls).map(k => cls === 'parallelogram' && k === 'rectangle' ? [CLASS_TEXT[k], 'wrong-class', 'Both pairs are parallel, but adjacent slopes don\u2019t multiply to \u22121: there\u2019s no right angle to claim.']
    : CLASS_RANK[k] > CLASS_RANK[cls] ? [CLASS_TEXT[k], 'too-many-pairs', 'Check every pair\u2019s slopes: claim only what they show.']
    : cls === 'rectangle' && k === 'parallelogram' ? [CLASS_TEXT[k], 'slopes-no-angles', 'A product of \u22121 is a right angle.'] : [CLASS_TEXT[k], 'missed-parallel', 'Compare opposite sides\u2019 slopes.']);
  const pyth = `√(${sq(dx)} + ${sq(dy)})`;
  return arrange({
    brief: `Round ${X.id}: a new venue on a new map, with new numbers (fictional map coordinates, in metres). Give roots exactly (like 200√13) or as decimals.`,
    round: X,
    'f-d-dist': num(V['f-d-dist'], { ideas: ideas('f-d-dist'), level: 'beginner', prompt: `From ${PT(a1)} to ${PT(a2)}, in m?`,
      traps: [tr(addLegs(a1, a2), 'added-legs', 'Square the legs, add them, then take the root.'), tr(d2(a1, a2), 'no-root', 'That’s d². Take the square root.')], hints: H(`Δ = (${legs(a1, a2).map(S).join(', ')}).`, 'Square both and add.', 'Root.'), solution: `${hyp(a1, a2)} = ${S(V['f-d-dist'])} m.` }),
    'f-d-perim': num(V['f-d-perim'], { ideas: ideas('f-d-perim'), level: 'intermediate', prompt: `A loop ${loop.map(PT).join(' → ')} → ${PT(loop[0])}. Its perimeter, in m?`,
      traps: [tr(side[0] + side[1], 'missed-side', 'Go all the way round: three sides.')], hints: H(`Side 1: ${S(side[0])}.`, `Side 2: ${S(side[1])}.`, 'Side 3, then add.'), solution: `${side.map(S).join(' + ')} = ${S(V['f-d-perim'])} m.` }),
    'f-d-pyth': choice(`Which calculation gives the distance from ${PT(b1)} to ${PT(b2)}?`, pyth, [[`${Math.abs(dx)} + ${Math.abs(dy)}`, 'added-legs', 'Adding the changes walks along the grid lines.'], [`√(${Math.abs(dx)} + ${Math.abs(dy)})`, 'no-square', 'Square each change first.'], [`${sq(dx)} + ${sq(dy)}`, 'no-root', 'That’s d². Take the square root.']],
      { ideas: ideas('f-d-pyth'), hints: H('The changes are the legs.', 'Square, add, root.', 'A negative change squares to a positive.'), solution: `${pyth} = ${S(V['f-d-pyth'])} m.` }),
    'f-m-mid': point(V['f-m-mid'], { ideas: ideas('f-m-mid'), level: 'beginner', prompt: `The midpoint of ${PT(mA)} and ${PT(mB)}?`, traps: MID_TRAPS(mA, mB), hints: MH(mA, mB), solution: `${PT(V['f-m-mid'])}.` }),
    'f-m-end': point(V['f-m-end'], { ideas: ideas('f-m-end'), level: 'intermediate', prompt: `A junction at ${PT(jn)}, its after-arrow at ${PT(ar)}. The before-arrow?`, traps: END_TRAPS(jn, ar),
      hints: H('The junction is the midpoint of its arrows.', `The step from the arrow to the junction is (${step(ar, jn)}).`, 'Again past it.'), solution: `${PT(V['f-m-end'])}.` }),
    'f-m-centre': point(V['f-m-centre'], { ideas: ideas('f-m-centre'), level: 'intermediate', prompt: `A rectangular tech zone (fictional) is staked at ${c.map(PT).join(', ')}. Where’s its centre?`,
      traps: [tr(midpoint(c[0], c[1]), 'side-not-diagonal', 'That’s a side’s midpoint. The centre is the diagonals’ midpoint.')], hints: H('The centre is where the diagonals cross.', `Use the diagonal ${PT(c[0])} to ${PT(c[2])}.`, 'Average the x’s and the y’s.'), solution: `${PT(V['f-m-centre'])}, the midpoint of both diagonals.` }),
    'f-s-slope': num(sm, { unit: undefined, ideas: ideas('f-s-slope'), level: 'beginner', prompt: `The slope from ${PT(s1)} to ${PT(s2)}?`, traps: SLOPE_TRAPS(sm),
      hints: H(`Δy = ${S(legs(s1, s2)[1])}.`, `Δx = ${S(legs(s1, s2)[0])}.`, 'Divide and simplify.'), solution: `${S(legs(s1, s2)[1])} ÷ ${S(legs(s1, s2)[0])} = ${S(sm)}.` }),
    'f-s-perp': num(V['f-s-perp'], { unit: undefined, ideas: ideas('f-s-perp'), level: 'intermediate', prompt: `A crossing perpendicular to the section ${PT(PERP_FROM)} → ${PT(pEnd)}. Its slope?`,
      traps: [tr(flip(ps), 'reciprocal-only', 'Flip and change the sign.'), tr(ps.neg(), 'negative-only', 'Change the sign and flip.')], hints: H(`The section’s slope: ${S(ps)}.`, 'Flip it and change the sign.', 'Check: the product is −1.'), solution: `${S(V['f-s-perp'])}, since ${S(ps)} × (${S(V['f-s-perp'])}) = −1.` }),
    'f-s-class': choice(`Using slopes only, ${X.cls.map(PT).join(', ')} is…`, CLASS_TEXT[cls], clsWrongs,
      { ideas: ideas('f-s-class'), hints: H('Find all four slopes.', 'Compare opposite sides.', 'Do adjacent slopes multiply to −1?'), solution: `It’s ${CLASS_TEXT[cls]}: the slopes are ${X.cls.map((p, i) => slopeText(m(p, X.cls[(i + 1) % 4]))).join(', ')}.` }),
    'f-l-si': line(V['f-l-si'], { ideas: ideas('f-l-si'), level: 'intermediate', form: 'slope-intercept', prompt: `The line through ${PT(siP)} with slope ${S(siM)}? (Slope-intercept form.)`,
      traps: [[{ m: siM, b: V['f-l-si'].b.neg() }, 'intercept', 'Put the point in and solve for b carefully.']], hints: H(`y = ${S(siM)}x + b.`, `${S(siP[1])} = ${S(siM.mul(siP[0]))} + b.`, 'Solve for b.'), solution: `${lineText(V['f-l-si'])}.` }),
    'f-l-perp': line(V['f-l-perp'], { ideas: ideas('f-l-perp'), level: 'intermediate', form: 'slope-intercept', prompt: `The crossing through ${PT(qP)}, perpendicular to ${lineText(given)}? (Slope-intercept form.)`,
      traps: [[lineThrough(qP, given.m), 'par-for-perp', 'That’s parallel to the given line. A crossing is perpendicular.'], [lineThrough(qP, flip(given.m)), 'reciprocal-only', 'Flip and change the sign.'], [lineThrough(qP, given.m.neg()), 'negative-only', 'Change the sign and flip.']],
      hints: H(`The given slope is ${S(given.m)}.`, `Perpendicular: ${S(V['f-l-perp'].m)}.`, `${S(qP[1])} = ${S(V['f-l-perp'].m.mul(qP[0]))} + b.`), solution: `${lineText(V['f-l-perp'])}.` }),
    'f-l-bis': line(V['f-l-bis'], { ideas: ideas('f-l-bis'), level: 'advanced', prompt: `The line of points equidistant from ${PT(e1)} and ${PT(e2)}?`,
      traps: [[lineThrough(e1, perpSlope(m(e1, e2))), 'not-midpoint', 'A bisector goes through the midpoint, not through an end.']],
      hints: H(`The midpoint: ${PT(midpoint(e1, e2))}.`, `The segment’s slope is ${slopeText(m(e1, e2))}; take the perpendicular.`, 'Through the midpoint.'), solution: `${lineText(V['f-l-bis'])}.` }),
    'f-c-place': point(V['f-c-place'], { ideas: ideas('f-c-place'), level: 'intermediate', prompt: `Slide the rectangle P ${PT(X.place[0])}, Q ${PT(X.place[1])}, R ${PT(X.place[2])}, S ${PT(X.place[3])} so P is at the origin. Where does R land?`,
      traps: [tr(shiftAdd(X.place[2], X.place[0]), 'wrong-shift', 'Subtract P’s coordinates; don’t add them.')], hints: H('Subtract P from R.', 'x first.', 'Then y.'), solution: `${PT(V['f-c-place'])}.` }),
    'f-c-prove': num(V['f-c-prove'], { ideas: ideas('f-c-prove'), level: 'advanced', prompt: `In triangle A ${PT(tA)}, B ${PT(tB)}, C ${PT(tC)}, M is the midpoint of AB and N of AC. How long is MN, in m?`,
      traps: [tr(distance(tB, tC).value, 'whole-not-half', 'That’s BC. The midsegment is half of it.')], hints: H(`M ${PT(midpoint(tA, tB))}, N ${PT(midpoint(tA, tC))}.`, 'The distance formula, or half of BC.', 'The midsegment theorem.'), solution: `${S(V['f-c-prove'])} m: half of BC (${S(distance(tB, tC).value)}).` }),
    'f-c-classify': nameQ(`${X.quad.map(PT).join(', ')}: its most exact name?`, X.quad, { ideas: ideas('f-c-classify'), level: 'intermediate' })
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

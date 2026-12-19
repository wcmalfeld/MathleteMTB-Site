// Lift Line: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) and feedback
// that names the mistake. Practice sheets and the final's rounds are built
// from the same functions with new numbers. Levels: Beginner, Intermediate,
// Advanced (neutral labels, so difficulty is never confused with a trail
// rating). The tests (scripts/test-lift-line.mjs) recompute every value.
// Pure; no DOM.

import { SUMMIT, M0, LANDMARKS, landmark, TOWERS, tower, towerRise, groundSteps, SEGMENTS, TABLE_A, TABLE_SLOW, TABLE_QUEUE, PROPS, REAL_LIFTS, realLift, JORDAN_PUBLISHED_S,
  ROUNDS, round, PRACTICE_COUNT, mapSheet, surveySheet, slopeSheet, segmentSheet, rideSheet, capacitySheet, quadrant, slopeBetween, slopeKind, tableRate, proportionalK,
  Frac, S, frac, D, dp, pair, thousands, mapDistance } from './model.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
const N = v => Number(v);
const opt = (id, text, correct, code, feedback) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null });
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, fig: o.fig, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: N(value), code, message });
const num = (answer, o) => ({ type: 'number', tolerance: 1e-6, ...o, answer: N(answer) });
const fields = (fs, o) => ({ type: 'fields', ...o, fields: fs.map(f => ({ tolerance: 1e-6, ...f, answer: N(f.answer) })) });
const line = (answer, x, y, o) => ({ type: 'line', label: 'Your equation', ...o, answer, x, y });
const multi = (options, o) => ({ type: 'multi', ...o, options: options.map(([id, text, correct, code, fb]) => opt(id, text, correct, code, fb)) });
const points = (answer, grid, o) => ({ type: 'points', ...o, answer, grid });
// Choices are shown in a fixed shuffle (the right answer isn't always first).
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || (x.type !== 'choice' && x.type !== 'multi') || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 19 skills (spec A2)
export const TOPICS = {
  'alg1.coordinate-plane': ['read-axes', 'name-points', 'scales'],
  'alg1.graphing-ordered-pairs': ['plot-points', 'table-to-graph', 'describe-patterns'],
  'alg1.slope-and-rate-of-change': ['slope-as-rate', 'calculate-two-points', 'interpret-sign', 'real-world-slope'],
  'alg1.positive-and-negative-slope': ['classify-slope', 'direction', 'undefined-slope'],
  'alg1.linear-relationships': ['constant-rate', 'linear-from-table', 'compare-representations'],
  'alg1.proportional-relationships': ['constant-of-proportionality', 'proportional-or-not', 'write-y-equals-kx']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'read-axes': 'Axes, origin and quadrants', 'name-points': 'Reading coordinates, including negative ones', scales: 'Reading axes with different scales',
  'plot-points': 'Plotting ordered pairs', 'table-to-graph': 'Graphing a table', 'describe-patterns': 'Describing and extending a pattern',
  'slope-as-rate': 'Slope as a rate: rise over run', 'calculate-two-points': 'Slope from any two points', 'interpret-sign': 'What a positive slope means', 'real-world-slope': 'Percent grade and real lifts',
  'classify-slope': 'Positive, negative, zero or undefined', direction: 'Slope and direction', 'undefined-slope': 'Why a vertical line has no slope',
  'constant-rate': 'Constant rate of change', 'linear-from-table': 'Linear or not, from a table', 'compare-representations': 'Words, tables, graphs and equations',
  'constant-of-proportionality': 'The constant of proportionality', 'proportional-or-not': 'Proportional or not', 'write-y-equals-kx': 'Writing and using y = kx'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'map', name: 'Coordinate Plane', ideas: TOPICS['alg1.coordinate-plane'] },
  { id: 'towers', name: 'Graphing Ordered Pairs', ideas: TOPICS['alg1.graphing-ordered-pairs'] },
  { id: 'grade', name: 'Slope and Rate of Change', ideas: TOPICS['alg1.slope-and-rate-of-change'] },
  { id: 'signs', name: 'Positive and Negative Slope', ideas: TOPICS['alg1.positive-and-negative-slope'] },
  { id: 'speed', name: 'Linear Relationships', ideas: TOPICS['alg1.linear-relationships'] },
  { id: 'capacity', name: 'Proportional Relationships', ideas: TOPICS['alg1.proportional-relationships'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'axis-confusion': 'Doesn’t know where the origin or axes are', 'coord-swap': 'Writes (y, x) instead of (x, y)', 'sign-dropped': 'Loses a negative sign',
  'subtract-negative': 'Treats 2 − (−4) as 2 − 4', 'units-forgot': 'Gives grid squares instead of metres', 'scale-ignored': 'Counts squares without reading the scale',
  'scale-x-for-y': 'Uses the horizontal scale on the vertical axis', 'count-off': 'Counts one step too many or too few', 'pattern-swap': 'Describes the pattern as run per rise',
  'pattern-curve': 'Misreads equal steps as a curve, or unequal steps as a line', 'run-over-rise': 'Computes run ÷ rise', 'order-mixed': 'Subtracts in different orders top and bottom',
  'grade-not-percent': 'Gives the slope as the grade', 'incline-not-run': 'Divides the rise by the inclined length for grade', 'rate-inverted': 'Divides the wrong way for a rate',
  'wrong-quantity': 'Uses a different number from the model', 'sign-meaning': 'Misreads what a positive or negative slope means', 'slope-is-speed': 'Thinks slope means speeding up',
  'bigger-is-steeper': 'Thinks the bigger lift must be steeper', 'zero-undefined-swap': 'Swaps zero and undefined slopes', 'run-ignored': 'Gives the rise as the slope',
  'missed-one': 'Ticks some but not all correct options', 'start-forgotten': 'Leaves out the starting value', 'rate-start-swap': 'Puts the start with t and the rate alone',
  'units-mixed': 'Mixes minutes and seconds', 'line-means-proportional': 'Thinks every straight line is proportional', 'proportional-backwards': 'Rejects a proportional relationship',
  'unit-rate-time': 'Uses the per-hour figure as per-minute', 'seats-ignored': 'Treats riders and chairs as the same', 'added-not-multiplied': 'Adds the rate and time'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', intercept: 'The right slope with the wrong starting value', slope: 'The right starting value with the wrong rate' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  coordinates: { label: 'Coordinates', codes: ['axis-confusion', 'coord-swap', 'sign-dropped', 'subtract-negative', 'units-forgot', 'scale-ignored', 'scale-x-for-y', 'count-off', 'pattern-swap'] },
  arithmetic: { label: 'Slope arithmetic', codes: ['run-over-rise', 'order-mixed', 'grade-not-percent', 'incline-not-run', 'run-ignored', 'sign'] },
  meaning: { label: 'Slope meaning', codes: ['sign-meaning', 'slope-is-speed', 'bigger-is-steeper', 'zero-undefined-swap', 'missed-one'] },
  rates: { label: 'Rates', codes: ['rate-inverted', 'wrong-quantity', 'pattern-curve', 'start-forgotten', 'rate-start-swap', 'units-mixed', 'intercept', 'slope'] },
  proportion: { label: 'Proportionality', codes: ['line-means-proportional', 'proportional-backwards', 'unit-rate-time', 'seats-ignored', 'added-not-multiplied'] }
};

// ---------------------------------------------------------------- grids for plotting (Lesson 2)
export const SURVEY_GRID = { x: [0, SUMMIT.run], y: [SUMMIT.base, M0.top], xStep: 60, yStep: 50, snap: [30, 25], xLabel: 'Horizontal distance from the bottom terminal (m)', yLabel: 'Elevation (m)', xUnit: 'm', yUnit: 'm', label: 'The Summit Express profile: horizontal distance 0 to 600 m, elevation 2,400 to 2,650 m' };

const T = TOWERS, B = landmark('bottom').p, TT = landmark('top').p, PH = landmark('patrol').p, PU = landmark('pump').p;
const QUADS = ['I', 'II', 'III', 'IV'];
const gs = slopeBetween([0, SUMMIT.base], [SUMMIT.run, M0.top]), g27 = slopeBetween([T[1].x, T[1].top], [T[6].x, T[6].top]);
const colter = realLift('colter'), disc = realLift('disciples'), jordan = realLift('jordan');
const bowl = SEGMENTS.find(s => s.id === 'B'), ramp = SEGMENTS.find(s => s.id === 'C'), t5 = SEGMENTS.find(s => s.id === 'D'), up = SEGMENTS.find(s => s.id === 'A');
const seg = id => SEGMENTS.find(s => s.id === id);

// ================================================================ Lesson 1: Read the Mountain Map
const L1 = {
  'map-origin': choice('The base lodge is at the origin of the map. What are its coordinates?', '(0, 0)', [['(0, 1)', 'axis-confusion', 'That point is one square up the y-axis. The origin is where both axes cross.'], ['(1, 1)', 'axis-confusion', 'The origin is 0 across and 0 up, not 1 and 1.']],
    { ideas: ['read-axes'], level: 'beginner', hints: H('The origin is where the axes cross.', 'You go 0 across and 0 up.', 'It’s (0, 0).'), solution: 'Where the x-axis and y-axis cross: x = 0, y = 0.' }),
  'map-quadrant': choice(`Which quadrant is the snowmaking pump house at ${pair(PU)} in?`, quadrant(PU), [['I', 'sign-dropped', `x is ${S(PU[0])}, so it’s left of the y-axis, not right.`], ['III', 'sign-dropped', `y is +${S(PU[1])}, above the x-axis.`], ['IV', 'coord-swap', `${pair([PU[1], PU[0]])} would be in IV; this point is ${pair(PU)}.`]],
    { ideas: ['read-axes'], level: 'beginner', fig: 'map', hints: H('Look at the signs: x is negative, y is positive.', 'Left of the y-axis, above the x-axis.', '(−, +) is Quadrant II.'), solution: 'x < 0 and y > 0 put it top left: Quadrant II.' }),
  'map-read': fields([{ id: 'x', label: 'x', answer: PH[0], traps: [trap(PH[1], 'coord-swap', 'That’s up first. Coordinates are (across, up).')] }, { id: 'y', label: 'y', answer: PH[1], traps: [trap(PH[0], 'coord-swap', 'That’s up first. Coordinates are (across, up).')] }],
    { ideas: ['name-points'], level: 'beginner', fig: 'map', prompt: `Read the coordinates of the patrol hut. (It’s ${PH[0]} squares east and ${PH[1]} north of the lodge.)`, hints: H('Across first, then up.', `Across: ${PH[0]}.`, `Up: ${PH[1]}, so ${pair(PH)}.`), solution: `x = ${PH[0]} across, y = ${PH[1]} up: ${pair(PH)}.` }),
  'map-terminal': fields([{ id: 'x', label: 'x', answer: B[0], traps: [trap(B[1], 'coord-swap', 'Across first: it’s 4 left, then 1 down.'), trap(-B[0], 'sign-dropped', 'Left and down make both coordinates negative.')] }, { id: 'y', label: 'y', answer: B[1], traps: [trap(B[0], 'coord-swap', 'Across first: it’s 4 left, then 1 down.'), trap(-B[1], 'sign-dropped', 'Left and down make both coordinates negative.')] }],
    { ideas: ['name-points'], level: 'intermediate', fig: 'map', prompt: 'Read the coordinates of the bottom terminal B.', hints: H('It’s left of and below the lodge, so both are negative.', '4 squares west.', `1 square south: ${pair(B)}.`), solution: `4 left, 1 down: ${pair(B)}.` }),
  'map-distance': num(mapDistance(), { ideas: ['name-points', 'scales'], level: 'intermediate', unit: 'm', prompt: `The top terminal T is at ${pair(TT)}. One square is 100 m. How far is it from B to T across the map, in metres?`,
    traps: [trap(TT[0] - B[0], 'units-forgot', 'That’s 6 squares. Each square is 100 m.'), trap((TT[0] + B[0]) * 100 * -1, 'subtract-negative', '2 − (−4) is 2 + 4, not 2 − 4.')],
    hints: H('Both have y = −1, so just compare x.', '2 − (−4) = 6 squares.', '6 × 100 = 600 m.'), solution: '2 − (−4) = 2 + 4 = 6 squares; 6 × 100 = 600 m.' }),
  'map-scale': num(SUMMIT.base + 5 * 50, { ideas: ['scales'], level: 'intermediate', unit: 'm', prompt: 'On the profile, the vertical gridlines are every 50 m starting at 2,400 m. The top terminal is 5 gridlines up. What’s its elevation?',
    traps: [trap(SUMMIT.base + 5, 'scale-ignored', 'Each gridline is 50 m, not 1 m.'), trap(SUMMIT.base + 5 * 100, 'scale-x-for-y', '100 m is the across scale. Up is 50 m per line.')],
    hints: H('Each gridline is 50 m.', '5 × 50 = 250 m above 2,400.', '2,400 + 250.'), solution: '2,400 + 5 × 50 = 2,650 m.' }),
  'map-scales': choice('On the profile, one square across is 100 m and one square up is 50 m. Compared with a drawing that uses 100 m both ways, the lift line looks:', 'steeper (twice as steep)', [['less steep', 'scale-ignored', 'A smaller number of metres per square up makes rises taller.'], ['the same', 'scale-ignored', 'The slope number is the same, but the picture isn’t.']],
    { ideas: ['scales'], level: 'advanced', hints: H('Which axis is stretched?', '50 m up now takes a whole square instead of half.', 'Every rise is drawn twice as tall.'), solution: `Halving the metres per square on the vertical axis doubles how tall every rise is drawn, so the line looks twice as steep. Its slope, ${frac(M0.m)}, doesn’t change.` }),
  'kc-map-1': choice(`Which quadrant is the top terminal ${pair(TT)} in?`, quadrant(TT), [['I', 'sign-dropped', 'y = −1 is below the x-axis.'], ['III', 'sign-dropped', 'x = 2 is right of the y-axis.']],
    { ideas: ['read-axes'], level: 'beginner', hints: H('x positive, y negative.', 'Right of the y-axis, below the x-axis.', 'Quadrant IV.'), solution: '(+, −) is Quadrant IV.' }),
  'kc-map-2': fields([{ id: 'x', label: 'x', answer: 0, traps: [trap(-1, 'coord-swap', 'x is 0 on the y-axis; y stays −1.')] }, { id: 'y', label: 'y', answer: -1, traps: [] }],
    { ideas: ['read-axes', 'name-points'], level: 'intermediate', prompt: 'The lift line on the map is the line y = −1. Where does it cross the y-axis?', hints: H('On the y-axis, x = 0.', 'On the lift line, y = −1.', '(0, −1).'), solution: 'The y-axis is x = 0; the line is y = −1; they meet at (0, −1). This point is on an axis, so it’s in no quadrant.' }),
  'kc-map-3': fields([{ id: 'x', label: 'Horizontal distance', unit: 'm', answer: 300, traps: [trap(3, 'scale-ignored', 'Use the scales: each square is metres, not 1.'), trap(2500, 'coord-swap', 'Distance across comes first.')] }, { id: 'e', label: 'Elevation', unit: 'm', answer: 2500, traps: [trap(2, 'scale-ignored', 'Use the scales: each square is metres, not 1.'), trap(300, 'coord-swap', 'Distance across comes first.')] }],
    { ideas: ['scales'], level: 'intermediate', prompt: 'On the profile (100 m per square across, 50 m per square up from 2,400 m), a point is 3 squares across and 2 squares up. Give its (horizontal distance, elevation).', hints: H('Across: 3 × 100.', 'Up: 2 × 50 above 2,400.', '(300, 2500).'), solution: '3 × 100 = 300; 2,400 + 2 × 50 = 2,500.' })
};
export const MAP_IDS = ['mpx-quad', 'mpx-read', 'mpx-axis', 'mpx-elev'];
export function mapPractice(n) {
  const W = mapSheet(n), qd = quadrant(W.quad.p), wrongQ = QUADS.filter(x => x !== qd);
  const swapQ = quadrant([W.quad.p[1], W.quad.p[0]]);
  const others = W.marks.filter(m => m !== W.axisMark);
  return arrange({
    brief: `New map sheet: five landmarks at new coordinates (1 square = 100 m), and a profile with gridlines every ${W.step} m up from ${thousands(W.base)} m.`,
    sheet: W,
    'mpx-quad': choice(`Which quadrant is the ${W.quad.name.toLowerCase()} at ${pair(W.quad.p)} in?`, qd, wrongQ.map(x => [x, x === swapQ ? 'coord-swap' : 'sign-dropped', x === swapQ ? `${pair([W.quad.p[1], W.quad.p[0]])} would be in ${x}; this point is ${pair(W.quad.p)}.` : 'Check the sign of each coordinate: x tells left or right, y tells up or down.']),
      { ideas: ['read-axes'], level: 'beginner', keepOrder: true, hints: H('Look at the sign of x, then the sign of y.', 'x > 0 is right of the y-axis; y > 0 is above the x-axis.', `${pair(W.quad.p)} has signs (${W.quad.p[0] > 0 ? '+' : '−'}, ${W.quad.p[1] > 0 ? '+' : '−'}).`), solution: `The signs (${W.quad.p[0] > 0 ? '+' : '−'}, ${W.quad.p[1] > 0 ? '+' : '−'}) put it in Quadrant ${qd}.` }),
    'mpx-read': fields([{ id: 'x', label: 'x', answer: W.read.p[0], traps: W.read.p[1] !== W.read.p[0] ? [trap(W.read.p[1], 'coord-swap', 'Coordinates are (across, up): x first.'), ...(W.read.p[0] !== -W.read.p[1] ? [] : [])] : [] }, { id: 'y', label: 'y', answer: W.read.p[1], traps: W.read.p[1] !== W.read.p[0] ? [trap(W.read.p[0], 'coord-swap', 'Coordinates are (across, up): x first.')] : [] }],
      { ideas: ['name-points'], level: 'beginner', fig: { kind: 'map', marks: W.marks }, prompt: `Read the coordinates of the ${W.read.name.toLowerCase()} on the new map.`, hints: H('Across first, then up.', `Count the squares left or right of the y-axis: ${Math.abs(W.read.p[0])} ${W.read.p[0] > 0 ? 'east' : 'west'}.`, `Then up or down: ${Math.abs(W.read.p[1])} ${W.read.p[1] > 0 ? 'north' : 'south'}.`), solution: `${pair(W.read.p)}.` }),
    'mpx-axis': choice('Which landmark on the new map lies on an axis, in no quadrant?', `${W.axisMark.name} ${pair(W.axisMark.p)}`, others.slice(0, 3).map(m => [`${m.name} ${pair(m.p)}`, 'axis-confusion', `${pair(m.p)} has no 0 coordinate, so it’s inside Quadrant ${quadrant(m.p)}.`]),
      { ideas: ['read-axes'], level: 'intermediate', hints: H('A point on an axis has a 0 coordinate.', 'x = 0 is on the y-axis; y = 0 is on the x-axis.', 'Find the pair with a 0 in it.'), solution: `${W.axisMark.name} ${pair(W.axisMark.p)} has a 0 coordinate, so it’s on an axis and in no quadrant.` }),
    'mpx-elev': num(W.elev, { ideas: ['scales'], level: 'intermediate', unit: 'm', prompt: `On the new profile the gridlines up are every ${W.step} m, starting at ${thousands(W.base)} m. A point is ${W.lines} gridlines up. What’s its elevation?`,
      traps: [trap(W.base + W.lines, 'scale-ignored', `Each gridline is ${W.step} m, not 1 m.`), ...(W.step !== 100 ? [trap(W.base + W.lines * 100, 'scale-x-for-y', `100 m is the across scale. Up is ${W.step} m per line.`)] : [])],
      hints: H(`Each gridline is ${W.step} m.`, `${W.lines} × ${W.step} = ${W.lines * W.step} m.`, `${thousands(W.base)} + ${W.lines * W.step}.`), solution: `${thousands(W.base)} + ${W.lines} × ${W.step} = ${thousands(W.elev)} m.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Survey the Towers
const towerPts = ts => ts.map(t => [t.x, t.top]);
const L2 = {
  'tow-plot': points(towerPts([T[0]]), SURVEY_GRID, { ideas: ['plot-points'], level: 'beginner', prompt: `Plot tower T1: ${T[0].x} m across, elevation ${thousands(T[0].top)} m.`, traps: [{ points: [[T[0].top, T[0].x]], code: 'coord-swap', message: 'Across is the horizontal distance, 60 m.' }],
    hints: H('Across first: 60 m.', 'Then up to 2,425 m.', 'Half a square above the 2,400 line.'), solution: `Start at (0, 2400), go across ${T[0].x}, up ${T[0].top - SUMMIT.base} to ${pair([T[0].x, T[0].top])}.` }),
  'tow-table': points(towerPts(T.slice(0, 4)), SURVEY_GRID, { ideas: ['table-to-graph', 'plot-points'], level: 'intermediate', prompt: `Plot the survey table: ${T.slice(0, 4).map(t => `${t.name} ${pair([t.x, t.top])}`).join(', ')}.`, traps: [{ points: T.slice(0, 4).map(t => [t.top, t.x]), code: 'coord-swap', message: 'Each row is (across, elevation).' }],
    hints: H('One row is one point.', 'Each is 60 m further across.', 'And 25 m higher.'), solution: 'Plot each (x, E) pair: ' + T.slice(0, 4).map(t => pair([t.x, t.top])).join(', ') + '.' }),
  'tow-next': num(T[5].top, { ideas: ['describe-patterns'], level: 'beginner', unit: 'm', prompt: `T5 is at ${pair([T[4].x, T[4].top])}. Following the pattern, what’s T6’s elevation?`, traps: [trap(T[5].top + N(towerRise()), 'count-off', 'That’s two steps. T6 is one step after T5.')],
    hints: H('Each tower is 60 m further across.', 'And how much higher?', `${thousands(T[4].top)} + ${S(towerRise())}.`), solution: `+${S(towerRise())} m per tower: ${thousands(T[4].top)} + ${S(towerRise())} = ${thousands(T[5].top)} m.` }),
  'tow-pattern': choice('Which describes the tower tops?', `a straight line, ${S(towerRise())} m up for every 60 m across`, [[`60 m up for every ${S(towerRise())} m across`, 'pattern-swap', 'Across is 60, up is 25.'], ['a curve that gets steeper', 'pattern-curve', 'The steps are all equal, so it’s straight.']],
    { ideas: ['describe-patterns'], level: 'intermediate', hints: H('Compare T1 and T2.', 'Across 60, up 25.', 'It’s the same for every pair.'), solution: 'Every step is +60 across, +25 up, so the points are on one line.' }),
  'tow-ground': choice(`The ground points are ${T.map(t => `${t.name} ${thousands(t.ground)}`).join(', ')} (every 60 m). Do they lie on one straight line?`, 'no', [['yes', 'pattern-curve', `Check the steps: ${groundSteps()[0]}, then ${groundSteps()[1]}. They aren’t equal.`]],
    { ideas: ['describe-patterns', 'table-to-graph'], level: 'intermediate', keepOrder: true, hints: H('Find each step up.', groundSteps().join(', ') + '.', 'Are the steps equal?'), solution: 'The steps up aren’t equal, so the ground isn’t a line. The towers have different heights so that their tops line up.' }),
  'tow-top': num(SUMMIT.run, { ideas: ['describe-patterns'], level: 'advanced', unit: 'm', prompt: `Continue the pattern past T9 ${pair([T[8].x, T[8].top])}. At what horizontal distance does it reach the top terminal’s ${thousands(M0.top)} m?`, traps: [trap(T[8].x, 'count-off', 'That’s T9, at 2,625 m. One more step.')],
    hints: H(`${thousands(M0.top)} − ${thousands(T[8].top)} = ${M0.top - T[8].top} m more.`, '25 m up takes 60 m across.', `${T[8].x} + 60.`), solution: `One more step: ${T[8].x} + 60 = ${SUMMIT.run} m. (Or solve 2400 + (5/12)x = 2650.)` }),
  'kc-tow-1': points(towerPts([T[7]]), SURVEY_GRID, { ideas: ['plot-points'], level: 'beginner', prompt: `Plot T8 at ${pair([T[7].x, T[7].top])}.`, traps: [{ points: [[T[7].top, T[7].x]], code: 'coord-swap', message: 'Across first.' }],
    hints: H('Across 480.', 'Up to 2,600.', '4 lines above 2,400 at 50 m per line.'), solution: `${pair([T[7].x, T[7].top])}.` }),
  'kc-tow-2': num(T[2].top, { ideas: ['describe-patterns'], level: 'beginner', unit: 'm', prompt: `T2 is at ${thousands(T[1].top)} m. What’s T3’s elevation?`, traps: [trap(T[3].top, 'count-off', 'That’s T4.')],
    hints: H('One step.', `+${S(towerRise())} m.`, `${thousands(T[1].top)} + ${S(towerRise())}.`), solution: `${thousands(T[2].top)} m.` }),
  'kc-tow-3': choice('Are T1–T9 collinear (on one straight line)?', `yes: ${S(towerRise())} m higher every 60 m`, [['no', 'pattern-curve', 'Every step is the same, so they’re on one line.']],
    { ideas: ['describe-patterns'], level: 'intermediate', keepOrder: true, hints: H('Check the steps.', 'Always +60, +25.', 'Equal steps → one line.'), solution: 'Equal steps across and up, so yes.' })
};
export const SURVEY_IDS = ['twx-plot', 'twx-next'];
export function surveyPractice(n) {
  const W = surveySheet(n), grid = { ...W.grid, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', xUnit: 'm', yUnit: 'm', label: `New lift profile: 0 to ${6 * W.dx} m across, ${thousands(W.base)} to ${thousands(W.base + 6 * W.climb)} m` };
  return {
    brief: `New survey sheet: a new lift from ${thousands(W.base)} m, with a tower every ${W.dx} m across, each ${W.climb} m higher than the last.`,
    sheet: W,
    'twx-plot': points(W.towers, grid, { ideas: ['table-to-graph', 'plot-points'], level: 'intermediate', prompt: `Plot the four towers: ${W.towers.map((p, i) => `T${i + 1} ${pair(p)}`).join(', ')}.`, traps: [{ points: W.towers.map(p => [p[1], p[0]]), code: 'coord-swap', message: 'Each row is (across, elevation).' }],
      hints: H('One row is one point: across first.', `Each tower is ${W.dx} m further across.`, `And ${W.climb} m higher.`), solution: 'Plot each (x, E) pair: ' + W.towers.map(pair).join(', ') + '.' }),
    'twx-next': num(W.next[1], { ideas: ['describe-patterns'], level: 'beginner', unit: 'm', prompt: `Predict the fifth tower, ${W.next[0]} m across. What’s its elevation?`, traps: [trap(W.next[1] + W.climb, 'count-off', 'That’s two steps on. The fifth tower is one step after T4.'), ...(Math.abs(W.dx - 2 * W.climb) > Math.max(0.01, (W.next[1] + W.climb) * 0.015) ? [trap(W.towers[3][1] + W.dx, 'pattern-swap', `${W.dx} m is the step across; the step up is ${W.climb} m.`)] : [])],
      hints: H(`Each tower is ${W.dx} m further across.`, `And ${W.climb} m higher.`, `${thousands(W.towers[3][1])} + ${W.climb}.`), solution: `${thousands(W.towers[3][1])} + ${W.climb} = ${thousands(W.next[1])} m.` })
  };
}

// ================================================================ Lesson 3: How Steep Is the Line?
const L3 = {
  'gr-rise-run': fields([{ id: 'rise', label: 'Rise', unit: 'm', answer: SUMMIT.rise, traps: [trap(SUMMIT.run, 'run-over-rise', 'Rise is up (elevation); run is across.')] }, { id: 'run', label: 'Run', unit: 'm', answer: SUMMIT.run, traps: [trap(SUMMIT.rise, 'run-over-rise', 'Rise is up (elevation); run is across.')] }],
    { ideas: ['slope-as-rate'], level: 'beginner', prompt: `From the bottom terminal ${pair([0, SUMMIT.base])} to the top terminal ${pair([SUMMIT.run, M0.top])}, what are the rise and the run?`, hints: H('Rise is the change up.', '2,650 − 2,400.', 'Run is the change across: 600 − 0.'), solution: `Rise ${SUMMIT.rise} m, run ${SUMMIT.run} m.` }),
  'gr-slope': num(gs, { ideas: ['slope-as-rate', 'calculate-two-points'], level: 'beginner', tolerance: 0.001, label: 'Slope', prompt: 'What’s the slope of the lift line?', traps: [trap(q12(SUMMIT.run, SUMMIT.rise), 'run-over-rise', 'That’s run ÷ rise. Slope is rise ÷ run.')],
    hints: H('Slope = rise ÷ run.', '250 ÷ 600.', `Simplify: ${frac(gs)}.`), solution: `250/600 = ${frac(gs)} ≈ ${D(gs, 3)}.` }),
  'gr-two-towers': num(g27, { ideas: ['calculate-two-points'], level: 'intermediate', tolerance: 0.001, label: 'Slope', prompt: `Find the slope between tower T2 ${pair([T[1].x, T[1].top])} and tower T7 ${pair([T[6].x, T[6].top])}.`,
    traps: [trap(g27.neg(), 'order-mixed', 'Subtract in the same order top and bottom: T7 − T2 both times.'), trap(q12(T[6].x - T[1].x, T[6].top - T[1].top), 'run-over-rise', 'Rise over run.')],
    hints: H(`Rise: ${thousands(T[6].top)} − ${thousands(T[1].top)}.`, `Run: ${T[6].x} − ${T[1].x}.`, `${T[6].top - T[1].top} ÷ ${T[6].x - T[1].x}.`), solution: `${T[6].top - T[1].top}/${T[6].x - T[1].x} = ${frac(g27)}, the same as between the terminals: any two points on a line give the same slope.` }),
  'gr-grade': num(M0.grade, { ideas: ['real-world-slope'], level: 'intermediate', tolerance: 0.05, unit: '%', label: 'Percent grade', prompt: 'What’s the lift line’s percent grade, to the nearest tenth?',
    traps: [trap(dp(M0.m, 3), 'grade-not-percent', 'That’s the slope. Multiply by 100 for percent.'), trap(dp(M0.perCable.mul(100), 1), 'incline-not-run', 'That’s 250 ÷ 650, the climb per metre of cable. Grade uses the run, 600.')],
    hints: H('Grade = slope × 100.', `${frac(M0.m)} × 100.`, `≈ ${D(M0.grade, 2)}.`), solution: `${frac(M0.m)} × 100 = ${frac(M0.grade)} ≈ ${D(M0.grade, 1)}%.` }),
  'gr-rate': num(M0.climb, { ideas: ['slope-as-rate'], level: 'intermediate', unit: 'm/s', prompt: `The ride takes ${S(M0.T)} s and climbs ${SUMMIT.rise} m. How many metres does the chair climb each second?`,
    traps: [trap(new Frac(1).div(M0.climb), 'rate-inverted', 'That’s seconds per metre. Divide metres by seconds.'), trap(SUMMIT.v, 'wrong-quantity', '5.2 m/s is the speed along the cable. The climb is slower.')],
    hints: H('A rate is “per second”.', 'Metres ÷ seconds.', `${SUMMIT.rise} ÷ ${S(M0.T)}.`), solution: `${SUMMIT.rise} ÷ ${S(M0.T)} = ${S(M0.climb)} m/s.` }),
  'gr-sign': choice('The slope is positive. What does that tell you about the lift?', 'elevation rises moving away from the bottom terminal', [['elevation falls', 'sign-meaning', 'Falling would be a negative slope.'], ['the lift is speeding up', 'slope-is-speed', 'Slope here is steepness, not acceleration.']],
    { ideas: ['interpret-sign'], level: 'beginner', hints: H('Positive means up from left to right.', 'Left is the bottom terminal.', 'So elevation increases.'), solution: 'A positive slope means E increases as x increases.' }),
  'gr-compare': choice(`Real lifts (F3, F4): ${colter.name} at Grand Targhee climbs ${colter.rise} m over ${thousands(colter.incl)} m of cable; ${disc.name} at Boyne Mountain climbs ${disc.rise} m over ${disc.incl} m of cable. Which climbs more for each metre of cable?`, colter.name, [[disc.name, 'bigger-is-steeper', 'Disciples 8 is shorter, but it climbs much less per metre.']],
    { ideas: ['real-world-slope'], level: 'advanced', keepOrder: true, hints: H('Divide the climb by the cable length.', `${colter.rise} ÷ ${thousands(colter.incl)} and ${disc.rise} ÷ ${disc.incl}.`, `≈ ${D(colter.perCable, 3)} vs ≈ ${D(disc.perCable, 3)}.`), solution: `${colter.name}: ≈ ${D(colter.perCable, 3)} m per metre of cable; ${disc.name}: ≈ ${D(disc.perCable, 3)}.` }),
  'gr-compare-num': num(colter.perCable.mul(100), { ideas: ['real-world-slope'], level: 'advanced', tolerance: 0.1, unit: 'm', prompt: `About how many metres does ${colter.name} climb for every 100 m of cable, to the nearest tenth?`,
    traps: [trap(dp(disc.perCable.mul(100), 0), 'wrong-quantity', 'That’s Disciples 8.'), trap(dp(new Frac(colter.incl).div(colter.rise), 2), 'rate-inverted', 'That’s cable per metre climbed.')],
    hints: H(`${colter.rise} ÷ ${thousands(colter.incl)} per metre.`, '× 100.', `≈ ${D(colter.perCable.mul(100), 1)}.`), solution: `${colter.rise} ÷ ${thousands(colter.incl)} × 100 ≈ ${D(colter.perCable.mul(100), 1)} m. (Ours: 250 ÷ 650 × 100 ≈ ${D(M0.perCable.mul(100), 1)} m.)` }),
  'kc-gr-1': num(slopeBetween([0, 2400], [300, 2525]), { ideas: ['calculate-two-points'], level: 'beginner', tolerance: 0.001, label: 'Slope', prompt: 'Find the slope from (0, 2400) to (300, 2525).', traps: [trap(q12(300, 125), 'run-over-rise', 'Rise over run.')],
    hints: H('Rise 125.', 'Run 300.', 'Simplify.'), solution: `125/300 = ${frac(slopeBetween([0, 2400], [300, 2525]))}.` }),
  'kc-gr-2': num(new Frac(1, 4).mul(100), { ideas: ['real-world-slope'], level: 'intermediate', unit: '%', label: 'Percent grade', prompt: 'A line has slope 1/4. What’s its percent grade?', traps: [trap(0.25, 'grade-not-percent', 'Multiply by 100.')],
    hints: H('Grade = slope × 100.', '0.25 × 100.', '25%.'), solution: '25%.' }),
  'kc-gr-3': num(M0.climb.mul(50), { ideas: ['slope-as-rate'], level: 'intermediate', unit: 'm', prompt: `At ${S(M0.climb)} m/s, how many metres does the chair climb in 50 s?`, traps: [trap(new Frac(50).div(M0.climb), 'rate-inverted', 'Multiply the rate by the time.')],
    hints: H('Rate × time.', `${S(M0.climb)} × 50.`, `${S(M0.climb.mul(50))}.`), solution: `${S(M0.climb)} × 50 = ${S(M0.climb.mul(50))} m.` })
};
function q12(a, b) { return new Frac(a).div(b); }
export const SLOPE_IDS = ['grx-rise-run', 'grx-slope', 'grx-grade'];
export function slopePractice(n) {
  const W = slopeSheet(n);
  return {
    brief: `New slope sheet: a new lift line from ${pair(W.p1)} to ${pair(W.p2)} (horizontal distance and elevation, in metres).`,
    sheet: W,
    'grx-rise-run': fields([{ id: 'rise', label: 'Rise', unit: 'm', answer: W.rise, traps: [trap(W.run, 'run-over-rise', 'Rise is up (elevation); run is across.')] }, { id: 'run', label: 'Run', unit: 'm', answer: W.run, traps: [trap(W.rise, 'run-over-rise', 'Rise is up (elevation); run is across.')] }],
      { ideas: ['slope-as-rate'], level: 'beginner', prompt: `From ${pair(W.p1)} to ${pair(W.p2)}, what are the rise and the run?`, hints: H('Rise is the change in elevation.', `${thousands(W.p2[1])} − ${thousands(W.p1[1])}.`, `Run is the change across: ${W.p2[0]} − ${W.p1[0]}.`), solution: `Rise ${W.rise} m, run ${W.run} m.` }),
    'grx-slope': num(W.m, { ideas: ['calculate-two-points', 'slope-as-rate'], level: 'intermediate', tolerance: 0.001, label: 'Slope', prompt: 'What’s the slope, as a fraction in lowest terms (or a decimal)?', traps: [trap(new Frac(W.run).div(W.rise), 'run-over-rise', 'That’s run ÷ rise. Slope is rise ÷ run.')],
      hints: H('Slope = rise ÷ run.', `${W.rise} ÷ ${W.run}.`, `Simplify: divide both by ${W.rise / W.m.n}.`), solution: `${W.rise}/${W.run} = ${frac(W.m)} ≈ ${D(W.m, 3)}.` }),
    'grx-grade': num(W.grade, { ideas: ['real-world-slope'], level: 'intermediate', tolerance: 0.05, unit: '%', label: 'Percent grade', prompt: 'What’s its percent grade, to the nearest tenth?', traps: [trap(dp(W.m, 3), 'grade-not-percent', 'That’s the slope. Multiply by 100 for percent.')],
      hints: H('Grade = slope × 100.', `${frac(W.m)} × 100.`, `≈ ${D(W.grade, 2)}.`), solution: `${frac(W.m)} × 100 ≈ ${D(W.grade, 1)}%.` })
  };
}

// ================================================================ Lesson 4: Up, Down, Flat, Straight Up
const segText = s => `${s.id} ${pair(s.p1)}→${pair(s.p2)}`;
const L4 = {
  'sg-up': choice(`The ride up goes from ${pair(up.p1)} to ${pair(up.p2)}. Its slope is:`, up.kind, [['negative', 'sign-meaning', 'It goes up from left to right.'], ['zero', 'zero-undefined-swap', 'Zero is flat. The ride up climbs.'], ['undefined', 'zero-undefined-swap', 'Undefined is vertical. The ride up moves across as it climbs.']],
    { ideas: ['classify-slope', 'direction'], level: 'beginner', keepOrder: true, hints: H('Left to right.', 'Does it go up or down?', 'Up.'), solution: `Rise +${up.rise}, run +${up.run}: positive.` }),
  'sg-run': num(bowl.m, { ideas: ['direction', 'classify-slope'], level: 'intermediate', tolerance: 0.001, label: 'Slope', fig: 'run', prompt: `The Ptarmigan Bowl run goes from ${pair(bowl.p1)} to ${pair(bowl.p2)} on its own profile. What’s its slope?`,
    traps: [trap(bowl.m.neg(), 'sign-dropped', 'Going down, the rise is negative.'), trap(new Frac(bowl.run).div(bowl.rise), 'run-over-rise', 'Rise over run.')],
    hints: H(`Rise: ${thousands(bowl.p2[1])} − ${thousands(bowl.p1[1])}.`, `That’s ${S(bowl.rise)}.`, `${S(bowl.rise)} ÷ ${bowl.run}.`), solution: `${S(bowl.rise)}/${bowl.run} = ${frac(bowl.m)}.` }),
  'sg-ramp': choice(`The unload ramp goes from ${pair(ramp.p1)} to ${pair(ramp.p2)}. Its slope is:`, ramp.kind, [['undefined', 'zero-undefined-swap', 'Undefined is vertical. This is flat: rise 0, run 20.'], ['positive', 'sign-meaning', 'It doesn’t go up: the elevation stays 2,650.']],
    { ideas: ['classify-slope'], level: 'beginner', keepOrder: true, hints: H('Rise: 2,650 − 2,650.', '0.', '0 ÷ 20.'), solution: '0 ÷ 20 = 0: a flat segment has slope 0.' }),
  'sg-tower': choice(`Tower T5 goes from the ground ${pair(t5.p1)} to its top ${pair(t5.p2)}. Its slope is:`, t5.kind, [['zero', 'zero-undefined-swap', 'Zero is flat. A tower is vertical.'], [String(t5.rise), 'run-ignored', `${t5.rise} is the rise. Slope needs the run too.`]],
    { ideas: ['undefined-slope', 'classify-slope'], level: 'intermediate', keepOrder: true, hints: H('Run: 300 − 300.', '0.', `${t5.rise} ÷ 0?`), solution: 'Run 0, so the slope is undefined.' }),
  'sg-why': choice('Why does the tower have no slope?', 'the run is 0, and dividing by 0 is undefined', [['the slope is 0 because the run is 0', 'zero-undefined-swap', `0 ÷ ${t5.rise} would be 0. Here it’s ${t5.rise} ÷ 0.`]],
    { ideas: ['undefined-slope'], level: 'advanced', keepOrder: true, hints: H('What’s the run?', `What’s ${t5.rise} ÷ 0?`, `No number times 0 is ${t5.rise}.`), solution: `Slope = rise ÷ run = ${t5.rise} ÷ 0, which has no answer.` }),
  'sg-direction': choice('A line has slope −1/3. Reading left to right, it goes:', 'down', [['up', 'sign-meaning', 'That’s a positive slope.']],
    { ideas: ['direction'], level: 'intermediate', keepOrder: true, hints: H('Negative slope.', 'Rise is negative for a positive run.', 'Down.'), solution: 'A negative slope goes down from left to right.' }),
  'sg-sort': { ...multi(SEGMENTS.map(s => [s.id.toLowerCase(), segText(s), s.kind === 'negative', s.id === 'A' ? 'sign-meaning' : s.id === 'C' ? 'sign-meaning' : 'run-ignored',
    s.id === 'A' ? 'A goes up.' : s.id === 'C' ? 'C is flat: rise 0, so its slope is zero.' : 'D is vertical: run 0, so its slope is undefined.']),
    { ideas: ['classify-slope', 'direction'], level: 'advanced', keepOrder: true, prompt: 'Tick every segment with a negative slope: ' + SEGMENTS.map(segText).join('; ') + '.',
      hints: H('Compute rise ÷ run for each.', 'Negative means down left to right.', 'B and E go down.'), solution: SEGMENTS.map(s => `${s.id} ${s.kind}`).join(', ') + '.' }),
  setTraps: [{ ids: ['a', 'b'], code: 'sign-meaning', message: 'A goes up.' }, { ids: ['b'], code: 'missed-one', message: 'Check E: it goes from 2,500 down to 2,450.' }] },
  'kc-sg-1': choice('Classify the segment (−2, 3) → (4, 3):', slopeKind([-2, 3], [4, 3]), [['undefined', 'zero-undefined-swap', 'Flat is zero.'], ['positive', 'sign-meaning', 'It doesn’t go up: y stays 3.'], ['negative', 'sign-meaning', 'It doesn’t go down: y stays 3.']],
    { ideas: ['classify-slope'], level: 'beginner', keepOrder: true, hints: H('Rise?', '3 − 3 = 0.', 'Flat.'), solution: 'Rise 0: zero.' }),
  'kc-sg-2': choice('Classify the segment (5, 1) → (5, 7):', slopeKind([5, 1], [5, 7]), [['zero', 'zero-undefined-swap', 'Vertical is undefined.'], ['positive', 'run-ignored', 'It rises, but the run is 0: you can’t divide by 0.'], ['negative', 'sign-meaning', 'It doesn’t go down, and the run is 0.']],
    { ideas: ['undefined-slope', 'classify-slope'], level: 'beginner', keepOrder: true, hints: H('Run?', '5 − 5 = 0.', 'Vertical.'), solution: 'Run 0: undefined.' }),
  'kc-sg-3': num(slopeBetween([100, 2600], [400, 2500]), { ideas: ['direction'], level: 'intermediate', tolerance: 0.001, label: 'Slope', prompt: 'Find the slope from (100, 2600) to (400, 2500).', traps: [trap(slopeBetween([100, 2600], [400, 2500]).neg(), 'sign-dropped', 'It goes down.')],
    hints: H('Rise −100.', 'Run 300.', 'Simplify.'), solution: `−100/300 = ${frac(slopeBetween([100, 2600], [400, 2500]))}.` })
};
export const SEGMENT_IDS = ['sgx-1', 'sgx-2', 'sgx-3', 'sgx-4', 'sgx-m'];
export function segmentPractice(n) {
  const W = segmentSheet(n), kinds = ['positive', 'negative', 'zero', 'undefined'];
  const fb = (k, right) => (k === 'zero' || k === 'undefined') && (right === 'zero' || right === 'undefined') ? ['zero-undefined-swap', 'Flat (rise 0) is zero; vertical (run 0) is undefined.']
    : k === 'zero' || k === 'undefined' ? ['zero-undefined-swap', 'Check the rise and the run: neither is 0 here.'] : right === 'undefined' ? ['run-ignored', 'The run is 0, so there’s no rise ÷ run.'] : ['sign-meaning', 'Positive goes up from left to right; negative goes down.'];
  const out = { brief: 'New segment sheet: four segments with whole-number endpoints, one of each kind, in a random order.', sheet: W };
  W.segs.forEach((s, i) => {
    const rise = s.p2[1] - s.p1[1], run = s.p2[0] - s.p1[0];
    out['sgx-' + (i + 1)] = choice(`Classify segment ${i + 1}: ${pair(s.p1)} → ${pair(s.p2)}.`, s.kind, kinds.filter(k => k !== s.kind).map(k => [k, ...fb(k, s.kind)]),
      { ideas: ['classify-slope', s.kind === 'undefined' ? 'undefined-slope' : 'direction'], level: 'beginner', keepOrder: true, hints: H(`Rise: ${S(s.p2[1])} − ${S(s.p1[1])} = ${S(rise)}.`, `Run: ${S(s.p2[0])} − ${S(s.p1[0])} = ${S(run)}.`, 'Rise 0 is zero; run 0 is undefined; otherwise the sign of rise ÷ run.'), solution: `Rise ${S(rise)}, run ${S(run)}: ${s.kind}${s.m ? ` (slope ${frac(s.m)})` : ''}.` });
  });
  const pos = W.segs.find(s => s.kind === 'positive'), neg = W.segs.find(s => s.kind === 'negative'), ip = W.segs.indexOf(pos) + 1, ineg = W.segs.indexOf(neg) + 1;
  out['sgx-m'] = fields([{ id: 'pos', label: `Slope of segment ${ip}`, answer: pos.m, tolerance: 0.001, traps: [trap(new Frac(pos.p2[0] - pos.p1[0]).div(pos.p2[1] - pos.p1[1]), 'run-over-rise', 'Rise over run.')].filter(t => Math.abs(t.value - N(pos.m)) > 0.001) },
    { id: 'neg', label: `Slope of segment ${ineg}`, answer: neg.m, tolerance: 0.001, traps: [trap(neg.m.neg(), 'sign-dropped', 'It goes down, so the slope is negative.')] }],
    { ideas: ['direction', 'classify-slope'], level: 'intermediate', prompt: `Give the slope of the positive segment (${ip}) and the negative one (${ineg}), as fractions or decimals.`, hints: H('Slope = rise ÷ run.', `Segment ${ip}: ${S(pos.p2[1] - pos.p1[1])} ÷ ${S(pos.p2[0] - pos.p1[0])}.`, `Segment ${ineg}: ${S(neg.p2[1] - neg.p1[1])} ÷ ${S(neg.p2[0] - neg.p1[0])}.`), solution: `Segment ${ip}: ${frac(pos.m)}; segment ${ineg}: ${frac(neg.m)}.` });
  return out;
}

// ================================================================ Lesson 5: Constant Cable Speed
const tableText = rows => rows.map(r => pair(r)).join(', ');
const jt = new Frac(jordan.incl).div(jordan.v), jdiff = new Frac(JORDAN_PUBLISHED_S).sub(jt);
const L5 = {
  'ln-table': fields([25, 50, 100].map(t => ({ id: 't' + t, label: `t = ${t} s`, unit: 'm', answer: M0.d(t), traps: [trap(5 * t, 'wrong-quantity', 'Use 5.2 m/s, not 5.')] })),
    { ideas: ['constant-rate'], level: 'beginner', prompt: `The chair moves at ${S(SUMMIT.v)} m/s. Complete the table of distance along the cable: t = 25 s, 50 s, 100 s.`, hints: H('Distance = speed × time.', `${S(SUMMIT.v)} × 25.`, 'Then 50 and 100.'), solution: [25, 50, 100].map(t => S(M0.d(t))).join(', ') + ' m.' }),
  'ln-constant': choice(`In the table ${TABLE_A.map(r => r[1]).join(', ')} m at t = ${TABLE_A.map(r => r[0]).join(', ')} s, is the change constant?`, `yes, +${TABLE_A[1][1]} m every ${TABLE_A[1][0]} s`, [['no', 'pattern-curve', `Every change is ${TABLE_A[1][1]}.`]],
    { ideas: ['constant-rate', 'linear-from-table'], level: 'beginner', keepOrder: true, hints: H('Find each change.', '130, 130, 130.', 'All equal.'), solution: '+130 m every 25 s: a constant rate, so linear.' }),
  'ln-which': choice(`Which table is linear? A: ${tableText(TABLE_A)}. B (fictional, a chair slowing in the terminal): ${tableText(TABLE_SLOW)}. C (fictional, a lift-line queue): ${tableText(TABLE_QUEUE)}.`, 'A', [['B', 'pattern-curve', 'B’s changes are 20, 40, 52.'], ['C', 'pattern-curve', 'C’s changes are 8, 4, 2.']],
    { ideas: ['linear-from-table'], level: 'intermediate', keepOrder: true, hints: H('Find the differences in each.', 'A: 130, 130, 130.', 'B and C change by different amounts.'), solution: 'Only A has equal differences for equal steps.' }),
  'ln-eq': line('E = 2t + 2400', 't', 'e', { ideas: ['compare-representations', 'constant-rate'], level: 'intermediate', prompt: 'Write an equation for the elevation E after t seconds.',
    traps: [{ eq: 'E = 2t', code: 'start-forgotten', message: 'That’s metres climbed. Add the starting elevation.' }, { eq: 'E = 2400t + 2', code: 'rate-start-swap', message: 'The rate goes with t; the start stands alone.' }],
    hints: H('Where does the chair start?', '2,400 m, climbing 2 m/s.', 'E = start + rate × t.'), solution: 'E = 2400 + 2t.' }),
  'ln-match': choice('Which graph matches “starts at 2,400 m and climbs 2 m each second”?', 'a line through (0, 2400) with slope 2', [['a line through (0, 0) with slope 2', 'start-forgotten', 'It starts at 2,400 m, not 0.'], ['a line through (0, 2400) with slope 5.2', 'wrong-quantity', '5.2 is the cable speed, not the climb rate.']],
    { ideas: ['compare-representations'], level: 'intermediate', hints: H('The start is where the graph meets the vertical axis.', 'The rate is the slope.', '(0, 2400), slope 2.'), solution: 'Start → intercept; rate → slope.' }),
  'ln-real': num(jdiff, { ideas: ['constant-rate', 'linear-from-table'], level: 'advanced', tolerance: 0.2, unit: 's', prompt: `${jordan.name} (F1, F7): ${thousands(jordan.incl)} m of cable at ${jordan.v.toFixed(1)} m/s; Sunday River says the ride takes 4.5 minutes. How many seconds longer is the real ride than the constant-speed model, to the nearest tenth?`,
    traps: [trap(4.5 - dp(jt.div(60), 1), 'units-mixed', 'Convert 4.5 minutes to seconds first.'), trap(dp(jt, 1), 'wrong-quantity', 'That’s the model’s time. Subtract it from 270.')],
    hints: H(`Model: ${thousands(jordan.incl)} ÷ 6.0.`, `≈ ${D(jt, 1)} s.`, '4.5 min = 270 s.'), solution: `270 − ${D(jt, 2)} ≈ ${D(jdiff, 1)} s, the time chairs spend slowed down in the terminals (A3).` }),
  'kc-ln-1': num(tableRate([[0, 2400], [30, 2460]]), { ideas: ['constant-rate'], level: 'beginner', unit: 'm/s', prompt: 'From (0, 2400) to (30, 2460), what’s the rate of change?', traps: [trap(30, 'rate-inverted', 'Divide the change in E by the change in t.')],
    hints: H('Change in E.', '60 m.', '÷ 30 s.'), solution: '60 ÷ 30 = 2 m/s.' }),
  'kc-ln-2': choice('Is the table (0, 5), (1, 8), (2, 11), (3, 15) linear?', tableRate([[0, 5], [1, 8], [2, 11], [3, 15]]) ? 'yes' : 'no', [['yes', 'pattern-curve', 'Check the last step: 11 to 15 is 4.']],
    { ideas: ['linear-from-table'], level: 'intermediate', keepOrder: true, hints: H('Differences.', '3, 3, 4.', 'Not all equal.'), solution: 'The last change is 4, so it isn’t linear.' }),
  'kc-ln-3': num(M0.Et(100), { ideas: ['compare-representations'], level: 'beginner', unit: 'm', prompt: 'Using E = 2400 + 2t, what’s the elevation at t = 100 s?', traps: [trap(M0.h(100), 'start-forgotten', 'Add the starting elevation.')],
    hints: H('Substitute 100.', '2 × 100 = 200.', '2,400 + 200.'), solution: `${thousands(N(M0.Et(100)))} m.` })
};
export const RIDE_IDS = ['lnx-table', 'lnx-eq', 'lnx-linear'];
export function ridePractice(n) {
  const W = rideSheet(n), eq = `E = ${S(W.climb)}t + ${W.base}`;
  return {
    brief: `New ride sheet: a new lift whose chair moves at ${S(W.v)} m/s along the cable, leaving the bottom terminal at ${thousands(W.base)} m and climbing ${S(W.climb)} m each second.`,
    sheet: W,
    'lnx-table': fields(W.table.map(([t, d]) => ({ id: 't' + t, label: `t = ${t} s`, unit: 'm', answer: d, traps: [trap(N(W.climb) * t, 'wrong-quantity', `That’s metres climbed. Distance along the cable uses ${S(W.v)} m/s.`)] })),
      { ideas: ['constant-rate'], level: 'beginner', prompt: `Complete the table of distance along the cable: t = ${W.times.join(' s, ')} s.`, hints: H('Distance = speed × time.', `${S(W.v)} × ${W.times[0]}.`, `Then ${W.times[1]} and ${W.times[2]}.`), solution: W.table.map(r => S(r[1])).join(', ') + ' m.' }),
    'lnx-eq': line(eq, 't', 'e', { ideas: ['compare-representations'], level: 'intermediate', prompt: 'Write an equation for the elevation E after t seconds.',
      traps: [{ eq: `E = ${S(W.climb)}t`, code: 'start-forgotten', message: 'That’s metres climbed. Add the starting elevation.' }, { eq: `E = ${W.base}t + ${S(W.climb)}`, code: 'rate-start-swap', message: 'The rate goes with t; the start stands alone.' }, { eq: `E = ${S(W.v)}t + ${W.base}`, code: 'wrong-quantity', message: `${S(W.v)} m/s is the speed along the cable, not the climb rate.` }],
      hints: H('Where does the chair start?', `${thousands(W.base)} m, climbing ${S(W.climb)} m/s.`, 'E = rate × t + start.'), solution: eq + '.' }),
    'lnx-linear': choice(`A second table of elevation: ${tableText(W.second)}. Is it linear?`, W.linear ? 'yes' : 'no', [[W.linear ? 'no' : 'yes', 'pattern-curve', 'Check every difference: equal steps make a line.']],
      { ideas: ['linear-from-table'], level: 'intermediate', keepOrder: true, hints: H('Find each change in E.', W.second.slice(1).map((r, i) => r[1] - W.second[i][1]).join(', ') + '.', 'Are they all equal?'), solution: W.linear ? 'Every change is the same, so it’s linear.' : 'The last change is different, so it isn’t linear.' })
  };
}

// ================================================================ Lesson 6: Riders per Minute
const L6 = {
  'pr-k': num(M0.k, { ideas: ['constant-of-proportionality'], level: 'beginner', label: 'Riders per minute', prompt: `The Summit Express can carry ${thousands(SUMMIT.cap)} riders per hour. How many riders per minute is that?`,
    traps: [trap(SUMMIT.cap, 'unit-rate-time', 'That’s per hour. Divide by 60.'), trap(M0.chairsPerHour, 'wrong-quantity', '600 is chairs per hour.')],
    hints: H('An hour is 60 minutes.', '2,400 ÷ 60.', '40.'), solution: `${S(M0.k)} riders per minute: k = ${S(M0.k)}.` }),
  'pr-eq': line('R = 40m', 'm', 'r', { ideas: ['write-y-equals-kx'], level: 'intermediate', prompt: 'Write an equation for the riders R carried in m minutes.', traps: [{ eq: 'R = 2400m', code: 'unit-rate-time', message: 'm is minutes, so use riders per minute.' }],
    hints: H('Proportional: R = km.', `k = ${S(M0.k)}.`, `R = ${S(M0.k)}m.`), solution: `R = ${S(M0.k)}m.` }),
  'pr-use': num(M0.R(15), { ideas: ['write-y-equals-kx'], level: 'beginner', label: 'Riders', prompt: 'How many riders in 15 minutes?', traps: [trap(SUMMIT.cap * 15, 'unit-rate-time', 'Use 40 per minute, not 2,400.')],
    hints: H('R = 40m.', 'm = 15.', '40 × 15.'), solution: `${S(M0.R(15))} riders.` }),
  'pr-test': choice('Is elevation proportional to time on the ride (E = 2400 + 2t)?', 'no: it doesn’t start at 0', [['yes: it’s a straight line', 'line-means-proportional', 'Straight isn’t enough: a proportional line passes through (0, 0).']],
    { ideas: ['proportional-or-not'], level: 'intermediate', keepOrder: true, hints: H('What’s E at t = 0?', '2,400.', 'A proportional graph goes through (0, 0).'), solution: 'At t = 0, E = 2,400, so it isn’t proportional, though it’s linear.' }),
  'pr-which': { ...multi(Object.entries(PROPS).map(([k, p]) => [k.toLowerCase(), `${p.name} at ${p.x} = ${p.rows.map(r => r[0]).join(', ')}: ${p.rows.map(r => thousands(r[1])).join(', ')}`, proportionalK(p.rows) !== null, 'line-means-proportional', `${k} is linear but starts at 2,400.`]),
    { ideas: ['proportional-or-not', 'constant-of-proportionality'], level: 'advanced', keepOrder: true, prompt: 'Tick every proportional relationship:', hints: H('Which start at 0?', 'Is y ÷ x the same in every row?', 'E starts at 2,400.'),
      solution: Object.entries(PROPS).filter(([, p]) => proportionalK(p.rows)).map(([k, p]) => `${k} (k = ${S(proportionalK(p.rows))})`).join(', ') + ' are proportional; E isn’t.' }),
    setTraps: [{ ids: ['d', 'h', 'r', 'e'], code: 'line-means-proportional', message: 'E is linear but starts at 2,400.' }, { ids: ['e'], code: 'proportional-backwards', message: 'Proportional ones start at 0.' }] },
  'pr-k-table': num(proportionalK([[2, 80], [5, 200], [8, 320]]), { ideas: ['constant-of-proportionality'], level: 'intermediate', label: 'k', prompt: 'A tally shows (minutes, riders): (2, 80), (5, 200), (8, 320). What’s the constant of proportionality?', traps: [trap(new Frac(2).div(80), 'rate-inverted', 'Divide riders by minutes.'), trap(2, 'rate-inverted', 'Divide riders by minutes.')],
    hints: H('y ÷ x.', '80 ÷ 2.', 'Check the other rows.'), solution: '40 in every row: k = 40.' }),
  'pr-gap': num(M0.gap, { ideas: ['constant-of-proportionality', 'write-y-equals-kx'], level: 'advanced', unit: 's', prompt: 'If every seat on the four-seat chairs is full (A5), how many seconds apart are the chairs?', traps: [trap(new Frac(3600).div(SUMMIT.cap), 'seats-ignored', 'That treats each rider as a chair. Each chair carries 4.')],
    hints: H('Chairs per hour = riders ÷ seats.', '2,400 ÷ 4 = 600.', '3,600 s ÷ 600.'), solution: `${S(M0.gap)} s.` }),
  'pr-point': choice('On the graph of R = 40m, what does the point (1, 40) mean?', '40 riders in the first minute (the unit rate)', [['40 minutes for 1 rider', 'coord-swap', 'x is minutes, y is riders.']],
    { ideas: ['constant-of-proportionality'], level: 'intermediate', keepOrder: true, hints: H('x is minutes.', 'y is riders.', '(1, 40): 1 minute, 40 riders.'), solution: 'The unit rate k = 40 riders per minute.' }),
  'kc-pr-1': num(new Frac(1800).div(60), { ideas: ['constant-of-proportionality'], level: 'beginner', label: 'k', prompt: 'A lift carries 1,800 riders per hour. What’s k in riders per minute?', traps: [trap(1800, 'unit-rate-time', 'Divide by 60.')],
    hints: H('÷ 60.', '1,800 ÷ 60.', '30.'), solution: '30.' }),
  'kc-pr-2': choice('Is (0, 0), (2, 10), (4, 20) proportional?', proportionalK([[0, 0], [2, 10], [4, 20]]) ? 'yes' : 'no', [['no', 'proportional-backwards', 'It starts at 0 and the ratio is always 5.']],
    { ideas: ['proportional-or-not'], level: 'intermediate', keepOrder: true, hints: H('Starts at 0.', '10 ÷ 2 = 5.', '20 ÷ 4 = 5.'), solution: 'Yes, k = 5.' }),
  'kc-pr-3': num(M0.R(12), { ideas: ['write-y-equals-kx'], level: 'beginner', label: 'Riders', prompt: 'At 40 riders per minute, how many riders in 12 minutes?', traps: [trap(N(M0.k) + 12, 'added-not-multiplied', 'Multiply 40 by 12.')],
    hints: H('R = 40m.', '40 × 12.', '480.'), solution: '480.' })
};
export const CAPACITY_IDS = ['prx-k', 'prx-eq', 'prx-which'];
export function capacityPractice(n) {
  const W = capacitySheet(n), right = W.tables.find(([k]) => k === 'P');
  const label = i => 'Table ' + 'ABC'[i];
  return {
    brief: `New capacity sheet: a lift that carries ${thousands(W.cap)} riders per hour, counted over a ${W.w}-minute window.`,
    sheet: W,
    'prx-k': num(W.k, { ideas: ['constant-of-proportionality'], level: 'beginner', label: 'Riders per minute', prompt: `What’s k, the riders per minute?`, traps: [trap(W.cap, 'unit-rate-time', 'That’s per hour. Divide by 60.')],
      hints: H('An hour is 60 minutes.', `${thousands(W.cap)} ÷ 60.`, `${W.k}.`), solution: `${thousands(W.cap)} ÷ 60 = ${W.k} riders per minute.` }),
    'prx-eq': line(`R = ${W.k}m`, 'm', 'r', { ideas: ['write-y-equals-kx'], level: 'intermediate', prompt: 'Write an equation for the riders R carried in m minutes.', traps: [{ eq: `R = ${W.cap}m`, code: 'unit-rate-time', message: 'm is minutes, so use riders per minute.' }],
      hints: H('Proportional: R = km.', `k = ${W.k}.`, `R = ${W.k}m.`), solution: `R = ${W.k}m.` }),
    'prx-which': choice(`Which table of (minutes, riders) is proportional? ${W.tables.map(([, rows], i) => `${label(i)}: ${tableText(rows)}`).join('. ')}.`, label(W.tables.indexOf(right)),
      W.tables.map(([k], i) => [k, i]).filter(([k]) => k !== 'P').map(([k, i]) => [label(i), k === 'L' ? 'line-means-proportional' : 'pattern-curve', k === 'L' ? 'Its ratio changes: riders ÷ minutes isn’t the same in every row, because it doesn’t start from 0.' : 'Riders ÷ minutes changes from row to row.']),
      { ideas: ['proportional-or-not'], level: 'intermediate', keepOrder: true, hints: H('Divide riders by minutes in every row.', 'A proportional table gives the same k every time.', `Look for ${W.k} in every row.`), solution: `${label(W.tables.indexOf(right))}: riders ÷ minutes is ${W.k} in every row.` })
  };
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'map', n: 1, title: 'Coordinate Plane', short: 'Coordinate Plane', minutes: '25–30', focus: 'Coordinate Plane', badge: 'Coordinate Plane', blurb: 'Find the terminals, the patrol hut and the pump house on the map, and read a profile whose two axes use different scales.', graded: Object.keys(L1) },
  { id: 'towers', n: 2, title: 'Graphing Ordered Pairs', short: 'Graphing Ordered Pairs', minutes: '25–30', focus: 'Graphing Ordered Pairs', badge: 'Graphing Ordered Pairs', blurb: 'Plot the survey crew’s tower table, read its pattern, and see why the ground under the towers isn’t a line.', graded: Object.keys(L2) },
  { id: 'grade', n: 3, title: 'Slope and Rate of Change', short: 'Slope and Rate of Change', minutes: '25–30', focus: 'Slope and Rate of Change', badge: 'Slope and Rate of Change', blurb: 'Rise over run between any two points, the percent grade, the climb rate, and real lifts compared.', graded: Object.keys(L3) },
  { id: 'signs', n: 4, title: 'Positive and Negative Slope', short: 'Positive and Negative Slope', minutes: '25–30', focus: 'Positive and Negative Slope', badge: 'Positive and Negative Slope', blurb: 'The ride up, the run down, the unload ramp and a tower: positive, negative, zero and undefined.', graded: Object.keys(L4) },
  { id: 'speed', n: 5, title: 'Linear Relationships', short: 'Linear Relationships', minutes: '25–30', focus: 'Linear Relationships', badge: 'Linear Relationships', blurb: 'A steady 5.2 m/s as a table, a graph, an equation and words, and where the model breaks.', graded: Object.keys(L5) },
  { id: 'capacity', n: 6, title: 'Proportional Relationships', short: 'Proportional Relationships', minutes: '25–30', focus: 'Proportional Relationships', badge: 'Proportional Relationships', blurb: 'How many skiers the lift moves: k, y = kx, and why a straight line isn’t always proportional.', graded: Object.keys(L6) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5), ...arrange(L6) };
export const PRACTICE = {
  map: { ids: MAP_IDS, questions: mapPractice, button: 'New map sheet', note: 'Quadrants, coordinates and scales.' },
  towers: { ids: SURVEY_IDS, questions: surveyPractice, button: 'New survey sheet', note: 'Plot four towers, predict the fifth.' },
  grade: { ids: SLOPE_IDS, questions: slopePractice, button: 'New slope sheet', note: 'Rise, run, slope and grade.' },
  signs: { ids: SEGMENT_IDS, questions: segmentPractice, button: 'New segment sheet', note: 'One of each kind.' },
  speed: { ids: RIDE_IDS, questions: ridePractice, button: 'New ride sheet', note: 'A table, an equation and a linearity check.' },
  capacity: { ids: CAPACITY_IDS, questions: capacityPractice, button: 'New capacity sheet', note: 'k, R = km, and a proportional table.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-quad', 'f-scale', 'f-plot', 'f-pattern', 'f-slope', 'f-grade', 'f-classify', 'f-sign', 'f-linear', 'f-notlinear', 'f-k', 'f-prop'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_TOPIC = { 'f-quad': 'alg1.coordinate-plane', 'f-scale': 'alg1.coordinate-plane', 'f-plot': 'alg1.graphing-ordered-pairs', 'f-pattern': 'alg1.graphing-ordered-pairs', 'f-slope': 'alg1.slope-and-rate-of-change', 'f-grade': 'alg1.slope-and-rate-of-change',
  'f-classify': 'alg1.positive-and-negative-slope', 'f-sign': 'alg1.positive-and-negative-slope', 'f-linear': 'alg1.linear-relationships', 'f-notlinear': 'alg1.linear-relationships', 'f-k': 'alg1.proportional-relationships', 'f-prop': 'alg1.proportional-relationships' };
export function finalQuestions(roundNo) {
  const R = round(ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]), k = R.k, ideas = id => TOPICS[FINAL_TOPIC[id]];
  const qd = quadrant(R.P), swapQ = quadrant([R.P[1], R.P[0]]);
  const kinds = ['positive', 'negative', 'zero', 'undefined'];
  const grid = { ...R.grid, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', xUnit: 'm', yUnit: 'm', label: `${R.name} profile: 0 to ${R.run} m across, ${thousands(R.base)} to ${thousands(R.top)} m` };
  const tables = [['lin', R.linTable], ['c1', R.curves[0]], ['c2', R.curves[1]]];
  const order = [0, 1, 2].map(i => tables[(i + ROUNDS.indexOf(ROUNDS.find(x => x.id === R.id))) % 3]);
  const tl = i => 'Table ' + 'ABC'[i];
  const eqE = `E = ${thousands(R.base)} + ${S(k.climb)}t`;
  return arrange({
    brief: `Round ${R.id}: the ${R.name} (fictional), rising ${R.rise} m over ${R.run} m across (${R.incl} m of cable) at ${S(R.v)} m/s, carrying ${thousands(R.cap)} riders an hour.`,
    round: R,
    'f-quad': choice(`On the ${R.name}’s resort map, which quadrant is the point ${pair(R.P)} in?`, qd, QUADS.filter(x => x !== qd).map(x => [x, x === swapQ ? 'coord-swap' : 'sign-dropped', x === swapQ ? `${pair([R.P[1], R.P[0]])} would be in ${x}; this point is ${pair(R.P)}.` : 'Check the sign of each coordinate: x tells left or right, y tells up or down.']),
      { ideas: ideas('f-quad'), level: 'beginner', keepOrder: true, hints: H('Look at the sign of x, then the sign of y.', 'x > 0 is right of the y-axis; y > 0 is above the x-axis.', `${pair(R.P)} has signs (${R.P[0] > 0 ? '+' : '−'}, ${R.P[1] > 0 ? '+' : '−'}).`), solution: `(${R.P[0] > 0 ? '+' : '−'}, ${R.P[1] > 0 ? '+' : '−'}) is Quadrant ${qd}.` }),
    'f-scale': num(R.base + R.lines * R.step, { ideas: ideas('f-scale'), level: 'intermediate', unit: 'm', prompt: `On the ${R.name}’s profile the gridlines up are every ${R.step} m from ${thousands(R.base)} m. The top terminal is ${R.lines} lines up. What’s its elevation?`, traps: [trap(R.base + R.lines, 'scale-ignored', `Each gridline is ${R.step} m, not 1 m.`)],
      hints: H(`Each gridline is ${R.step} m.`, `${R.lines} × ${R.step} = ${R.lines * R.step} m.`, `${thousands(R.base)} + ${R.lines * R.step}.`), solution: `${thousands(R.base)} + ${R.lines} × ${R.step} = ${thousands(R.base + R.lines * R.step)} m.` }),
    'f-plot': points([R.plot], grid, { ideas: ideas('f-plot'), level: 'intermediate', prompt: `The ${R.name}’s cable line is E = ${R.base} + (${frac(k.m)})x. Plot the tower at ${R.plotX} m across, on the line.`, traps: [{ points: [[R.plot[1], R.plot[0]]], code: 'coord-swap', message: 'Across first: the horizontal distance, then the elevation.' }],
      hints: H(`Find E at x = ${R.plotX}: ${R.base} + (${frac(k.m)}) × ${R.plotX}.`, `(${frac(k.m)}) × ${R.plotX} = ${S(k.m.mul(R.plotX))}.`, `Plot ${pair(R.plot)}.`), solution: `E = ${R.base} + ${S(k.m.mul(R.plotX))} = ${thousands(R.plot[1])}, so the point is ${pair(R.plot)}.` }),
    'f-pattern': num(R.pattern, { ideas: ideas('f-pattern'), level: 'intermediate', tolerance: 1e-6, unit: 'm', prompt: `Towers on the ${R.name} stand every ${R.dx} m across, their tops on the cable line (slope ${frac(k.m)}). How much higher is each tower than the last?`, traps: [trap(R.dx, 'pattern-swap', `${R.dx} m is the step across. The step up is slope × ${R.dx}.`)],
      hints: H('Each step is the same: slope × the step across.', `(${frac(k.m)}) × ${R.dx}.`, `= ${S(R.pattern)} m.`), solution: `${R.rise}/${R.run} × ${R.dx} = ${S(R.pattern)} m higher every ${R.dx} m across.` }),
    'f-slope': num(k.m, { ideas: ideas('f-slope'), level: 'intermediate', tolerance: 0.001, label: 'Slope', prompt: `The ${R.name}’s terminals are at (0, ${R.base}) and (${R.run}, ${R.top}). What’s the slope of the lift line?`, traps: [trap(new Frac(R.run).div(R.rise), 'run-over-rise', 'That’s run ÷ rise. Slope is rise ÷ run.')],
      hints: H(`Rise: ${R.top} − ${R.base}.`, `Run: ${R.run} − 0.`, `${R.rise} ÷ ${R.run}, simplified.`), solution: `${R.rise}/${R.run} = ${frac(k.m)} ≈ ${D(k.m, 3)}.` }),
    'f-grade': num(k.grade, { ideas: ideas('f-grade'), level: 'intermediate', tolerance: 0.05, unit: '%', label: 'Percent grade', prompt: `What’s the ${R.name}’s percent grade, to the nearest tenth?`, traps: [trap(dp(k.m, 3), 'grade-not-percent', 'That’s the slope. Multiply by 100 for percent.'), trap(dp(k.perCable.mul(100), 1), 'incline-not-run', `That’s ${R.rise} ÷ ${R.incl}, the climb per metre of cable. Grade uses the run, ${R.run}.`)],
      hints: H('Grade = slope × 100.', `${frac(k.m)} × 100.`, `≈ ${D(k.grade, 2)}.`), solution: `${frac(k.m)} × 100 ≈ ${D(k.grade, 1)}%.` }),
    'f-classify': choice(`Classify the segment ${pair(R.seg[0])} → ${pair(R.seg[1])}.`, R.segKind, kinds.filter(x => x !== R.segKind).map(x => [x, x === 'zero' || x === 'undefined' ? 'zero-undefined-swap' : 'sign-meaning', x === 'zero' || x === 'undefined' ? 'Flat (rise 0) is zero; vertical (run 0) is undefined.' : 'Positive goes up from left to right; negative goes down.']),
      { ideas: ideas('f-classify'), level: 'beginner', keepOrder: true, hints: H(`Rise: ${R.seg[1][1]} − ${R.seg[0][1]} = ${S(R.seg[1][1] - R.seg[0][1])}.`, `Run: ${R.seg[1][0]} − ${R.seg[0][0]} = ${S(R.seg[1][0] - R.seg[0][0])}.`, 'Rise 0 is zero; run 0 is undefined; otherwise the sign of rise ÷ run.'), solution: `Rise ${S(R.seg[1][1] - R.seg[0][1])}, run ${S(R.seg[1][0] - R.seg[0][0])}: ${R.segKind}.` }),
    'f-sign': num(R.downSlope, { ideas: ideas('f-sign'), level: 'intermediate', tolerance: 0.001, label: 'Slope', prompt: `A run goes from the top, (0, ${R.top}), to (${R.down}, ${R.base}) on its own profile. What’s its slope?`, traps: [trap(R.downSlope.neg(), 'sign-dropped', 'Going down, the rise is negative.')],
      hints: H(`Rise: ${R.base} − ${R.top} = ${S(R.base - R.top)}.`, `Run: ${R.down}.`, `${S(R.base - R.top)} ÷ ${R.down}, simplified.`), solution: `${S(R.base - R.top)}/${R.down} = ${frac(R.downSlope)}.` }),
    'f-linear': num(tableRate(R.linTable), { ideas: ideas('f-linear'), level: 'intermediate', tolerance: 1e-6, unit: 'm/s', prompt: `A distance table for the ${R.name}’s chair at t = 0, 20, 40, 60 s: ${R.linTable.map(r => S(r[1])).join(', ')} m. What’s the constant rate?`, traps: [trap(new Frac(1).div(tableRate(R.linTable)), 'rate-inverted', 'That’s seconds per metre. Divide the change in distance by the change in time.')],
      hints: H('Find the change in distance each step.', `${S(R.linTable[1][1])} m every 20 s.`, `${S(R.linTable[1][1])} ÷ 20.`), solution: `${S(R.linTable[1][1])} ÷ 20 = ${S(tableRate(R.linTable))} m/s, the same every step.` }),
    'f-notlinear': choice(`Which table is linear? ${order.map(([, rows], i) => `${tl(i)}: ${tableText(rows)}`).join('. ')}. (Two are fictional, non-steady rides.)`, tl(order.findIndex(([k2]) => k2 === 'lin')), order.map(([k2], i) => [k2, i]).filter(([k2]) => k2 !== 'lin').map(([, i]) => [tl(i), 'pattern-curve', 'Check every difference: this table’s changes aren’t equal.']),
      { ideas: ideas('f-notlinear'), level: 'intermediate', keepOrder: true, hints: H('Find the differences in each table.', 'The time steps are all 20 s.', 'Only one table changes by the same amount every step.'), solution: `${tl(order.findIndex(([k2]) => k2 === 'lin'))}: +${S(R.linTable[1][1])} m every 20 s.` }),
    'f-k': num(k.k, { ideas: ideas('f-k'), level: 'beginner', label: 'Riders per minute', prompt: `The ${R.name} carries ${thousands(R.cap)} riders per hour. What’s k in riders per minute?`, traps: [trap(R.cap, 'unit-rate-time', 'That’s per hour. Divide by 60.')],
      hints: H('An hour is 60 minutes.', `${thousands(R.cap)} ÷ 60.`, `${S(k.k)}.`), solution: `${thousands(R.cap)} ÷ 60 = ${S(k.k)} riders per minute.` }),
    'f-prop': choice(`Which is NOT proportional to time on the ${R.name}?`, `elevation, ${eqE}`, [['distance along the cable', 'line-means-proportional', 'Distance starts at 0 with a constant ratio: proportional.'], ['metres climbed', 'line-means-proportional', 'Metres climbed start at 0 with a constant ratio: proportional.'], ['riders carried', 'line-means-proportional', 'Riders start at 0 with a constant ratio: proportional.']],
      { ideas: ideas('f-prop'), level: 'intermediate', hints: H('A proportional relationship starts at (0, 0).', `What’s E at t = 0?`, `${thousands(R.base)}, not 0.`), solution: `${eqE} is linear but starts at ${thousands(R.base)}, so it isn’t proportional.` })
  }, 'r' + R.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}
export { M0, SUMMIT, SEGMENTS, TOWERS };

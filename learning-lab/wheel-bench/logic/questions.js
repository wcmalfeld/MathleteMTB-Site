// Wheel Bench: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Circle answers are accepted in terms of π ("738π")
// as well as decimals (the kit's validate.js reads a π form as its value),
// and every π item also names the 3.14 slip (`pi-rounded`) when that lands
// outside the item's rounding: that trap has a tight tolerance of its own so
// it only fires on the 3.14 value. Practice sheets and the final's rounds are
// built from the same functions with new numbers. Levels: Beginner,
// Intermediate, Advanced. The tests (scripts/test-wheel-bench.mjs) recompute
// every value. Pure; no DOM.

import { q, S, R, rd, PT, PI_314, W29, W27, CHART, ROLLOUT, ROLL, LOOP_KM, MM_PER_KM, MM_PER_M, SENSOR_TURNS, SETTING, HOLES, GAP, GAP_LEN, P_DIST, PA, PB, LEDGE, reach,
  circumference, arcLength, circleArea, sectorArea, annulusArea, piText, diameterFrom, radiusFrom, turnAngle, arcBetween, inscribedAt, oppositeInscribed, chordsAngle, secantsAngle, tangentsCentral,
  tangentLength, chordPiece, secantTangent, edgeReach, hypotenuse, regularInterior, PRACTICE_COUNT, CF_DIAMETERS, CF_ROLLOUTS, AL_ARCS, AL_GAPS, CA_ARCS, CA_QUADS, AR_RADII, AR_SECTORS, TS_TANGENTS, TS_CHORDS, pick, ROUNDS } from './model.js';
import { speakNotation } from '../../lesson-kit/triangles.js';
// The kit's notation reader, plus degrees said as a word (spec B5). Kept in the lab so other labs' speech is unchanged.
export const say = t => speakNotation(String(t)).replace(/(\d)\s*°/g, '$1 degrees').replace(/°/g, ' degrees').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
// Rounding places (A7): ± half a step, with a hair of slack for floating point.
const PLACES = { exact: null, whole: 0, tenth: 1, hundredth: 2, ten: -1 };
const tolOf = place => (PLACES[place] === null ? 1e-6 : 0.5 * 10 ** -PLACES[place] + 1e-9);
export const PI_MSG = 'That’s π as 3.14. Use the π key and round at the end.';
const opt = (id, text, correct, code, feedback) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: null });
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
// A two-option question in a fixed order, with the right one computed.
const pair = (prompt, first, second, firstRight, code, feedback, o) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: true,
  options: [opt('a', first, firstRight, code, feedback), opt('b', second, !firstRight, code, feedback)], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: Number(value), code, message });
// num(value, { place, pi: coef (a π item), with314: the answer worked with 3.14 (a π item without a π form), traps, … })
// The answer is the value rounded to its place; the 3.14 trap is added first, only when it rounds outside the tolerance.
function num(value, o) {
  const place = o.place || 'exact', d = PLACES[place], tol = tolOf(place);
  const answer = d === null ? Number(value) : rd(value, d);
  const traps = [...(o.traps || [])];
  const raw314 = o.pi !== undefined ? Number(q(o.pi)) * PI_314 : o.with314;
  if (raw314 !== undefined) {
    const v = d === null ? raw314 : rd(raw314, d);
    if (Math.abs(v - answer) > tol && !traps.some(t => t.code === 'pi-rounded' && Math.abs(t.value - v) < 1e-9)) traps.unshift({ value: v, code: 'pi-rounded', message: PI_MSG, tolerance: tol });
  }
  const { pi, with314, ...rest } = o;
  return { type: 'number', ...rest, tolerance: tol, answer, traps, piForm: pi !== undefined ? piText(pi) : null };
}
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id;
    x.speak = say;
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'geo.circumference': ['find-circumference', 'find-radius', 'rolling-distance'],
  'geo.arc-length': ['arc-length-degrees', 'arc-measure', 'arc-applications'],
  'geo.central-and-inscribed-angles': ['central-angles', 'inscribed-angles', 'inscribed-polygons'],
  'geo.area-of-circles': ['circle-area', 'sector-area', 'composite-circles'],
  'geo.tangents-and-secants': ['tangent-properties', 'tangent-segments', 'secant-angles-segments']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'find-circumference': 'Finding a circumference', 'find-radius': 'Working back to the radius', 'rolling-distance': 'Rolling distance',
  'arc-length-degrees': 'Arc length from degrees', 'arc-measure': 'Arc measure', 'arc-applications': 'Arcs in wheel problems',
  'central-angles': 'Central angles', 'inscribed-angles': 'Inscribed angles', 'inscribed-polygons': 'Inscribed polygons',
  'circle-area': 'Area of a circle', 'sector-area': 'Sector area', 'composite-circles': 'Bands and composite circles',
  'tangent-properties': 'Tangent properties', 'tangent-segments': 'Tangent segments', 'secant-angles-segments': 'Chords and secants'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'circumference', name: 'Circumference', ideas: TOPICS['geo.circumference'] },
  { id: 'arcs', name: 'Arc Length', ideas: TOPICS['geo.arc-length'] },
  { id: 'angles', name: 'Central and Inscribed Angles', ideas: TOPICS['geo.central-and-inscribed-angles'] },
  { id: 'area', name: 'Area of Circles', ideas: TOPICS['geo.area-of-circles'] },
  { id: 'tangents', name: 'Tangents and Secants', ideas: TOPICS['geo.tangents-and-secants'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'half-circumference': 'Uses πr for a circumference (or r where d belongs in an arc)', 'c-2pi-d': 'Uses 2πd', 'pi-rounded': 'Uses 3.14 (or 3) for π and gets a rounded-off answer',
  'one-side-only': 'Adds the tire height once (or forgets to halve both sides)', 'tire-four-times': 'Adds the tire height four times', 'rim-not-tire': 'Uses the rim’s circle for the whole wheel',
  'label-is-measure': 'Treats “29 inches” as a measurement', 'diff-no-pi': 'Subtracts diameters when the distance per turn is asked for', 'd-vs-r': 'Gives the diameter for the radius or the reverse',
  'multiply-not-divide': 'Multiplies by π going from C to d', 'turns-units': 'Mixes km, m and mm', 'setting-ignored': 'Gives the true distance when the sensor’s setting is asked for',
  'kept-pi': 'Leaves π in when the answer has none (C = kπ → r = k ÷ 2)', 'semicircle-180': 'Divides by 180 instead of 360', 'gap-inverted': 'Divides gaps by degrees',
  'count-not-degrees': 'Gives the number of gaps as the angle', 'minor-major': 'Mixes the minor and major arcs', 'whole-not-part': 'Gives the whole circle when a part is asked for',
  'straight-not-arc': 'Uses the straight line instead of the arc rolled', 'turns-not-degrees': 'Gives the fraction of a turn as the angle', 'inscribed-equals-arc': 'Takes an inscribed angle as equal to its arc',
  'inscribed-double': 'Doubles instead of halving (or halves going from angle to arc)', 'vertex-position': 'Thinks moving the vertex along the circle changes the angle', 'diameter-angle': 'Doesn’t see that an angle on a diameter is 90°',
  'opposite-equal': 'Thinks opposite angles of an inscribed quadrilateral are equal', 'opposite-360': 'Thinks they add to 360°', 'opposite-pairs': 'Checks adjacent angles instead of opposite ones',
  'interior-vs-central': 'Confuses a polygon’s central angle with its interior angle', 'angle-sum-polygon': 'Gives the sum of the angles instead of one', 'c-for-area': 'Uses the circumference for an area',
  'd-for-r-area': 'Squares the diameter', 'annulus-difference-first': 'Computes π(R − r)²', 'area-ratio-not-squared': 'Uses the radius ratio for areas',
  'tangent-not-perpendicular': 'Thinks the radius meets the tangent at another angle', 'tangent-angle-same': 'Takes the tangents’ angle as the central angle', 'tangent-angle-complement': 'Uses 90° instead of 180°',
  'no-right-angle': 'Subtracts d − r for the tangent', 'added-lengths': 'Adds lengths instead of using the Pythagorean theorem', 'tangents-unequal': 'Thinks two tangents from one point differ',
  'secant-average': 'Averages the secant’s pieces', 'secant-difference': 'Subtracts the secant’s pieces', 'no-root': 'Stops at x²', 'chord-whole-diameter': 'Uses 2r instead of 2r − h',
  'chord-radius-only': 'Uses r instead of 2r − h', 'ledge-compare': 'Thinks the smaller wheel reaches the edge farther ahead', 'chord-angle-not-halved': 'Adds the arcs without halving',
  'outside-rule-inside': 'Uses the difference for chords crossing inside', 'inside-rule-outside': 'Uses the sum (or no halving) for secants from outside', 'chord-segments-swapped': 'Multiplies the wrong pieces',
  'chord-add': 'Adds or subtracts pieces'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  pi: { label: 'π and circumference', codes: ['half-circumference', 'c-2pi-d', 'pi-rounded', 'one-side-only', 'tire-four-times', 'rim-not-tire', 'label-is-measure', 'diff-no-pi', 'd-vs-r', 'multiply-not-divide', 'kept-pi'] },
  units: { label: 'Units and rolling', codes: ['turns-units', 'setting-ignored', 'sign'] },
  arcs: { label: 'Arcs and degrees', codes: ['semicircle-180', 'gap-inverted', 'count-not-degrees', 'minor-major', 'whole-not-part', 'straight-not-arc', 'turns-not-degrees'] },
  inscribed: { label: 'Inscribed angles and polygons', codes: ['inscribed-equals-arc', 'inscribed-double', 'vertex-position', 'diameter-angle', 'opposite-equal', 'opposite-360', 'opposite-pairs', 'interior-vs-central', 'angle-sum-polygon'] },
  areas: { label: 'Areas and bands', codes: ['c-for-area', 'd-for-r-area', 'annulus-difference-first', 'area-ratio-not-squared'] },
  tangents: { label: 'Tangents', codes: ['tangent-not-perpendicular', 'tangent-angle-same', 'tangent-angle-complement', 'no-right-angle', 'added-lengths', 'tangents-unequal'] },
  chords: { label: 'Chords and secants', codes: ['secant-average', 'secant-difference', 'no-root', 'chord-whole-diameter', 'chord-radius-only', 'ledge-compare', 'chord-angle-not-halved', 'outside-rule-inside', 'inside-rule-outside', 'chord-segments-swapped', 'chord-add'] }
};

const pv = c => Number(q(c)) * Math.PI;                         // coef·π as a number
const D29 = W29.d, D27 = W27.d, C29 = W29.C, C27 = W27.C;
const LOOP_MM = LOOP_KM * MM_PER_KM;

// ================================================================ Lesson 1: What "29" Means
const L1 = {
  'cf-rim-c': num(W29.rimC.value, { ideas: ['find-circumference'], level: 'beginner', place: 'whole', unit: 'mm', pi: W29.rim, prompt: `The 29er’s rim has a bead seat diameter of ${W29.rim} mm (Michelin). What’s the circumference of that circle, to the nearest mm?`,
    traps: [trap(rd(pv(W29.rim / 2)), 'half-circumference', 'That’s πr. With the diameter, C = πd.'), trap(rd(pv(2 * W29.rim)), 'c-2pi-d', '2π goes with the radius; with d it’s just π.'), trap(3 * W29.rim, 'pi-rounded', `That’s 3 × ${W29.rim}. Use the π key.`)],
    hints: H('C = πd.', `d = ${W29.rim}.`, `${W29.rim} × π.`), solution: `${PT(W29.rimC)} ≈ ${R(W29.rimC.value, 1)} → ${R(W29.rimC.value)} mm.` }),
  'cf-outer-d': num(D29, { ideas: ['find-circumference'], level: 'beginner', unit: 'mm', prompt: `The tire stands ${58} mm above the rim’s bead seat. How big is the whole wheel across, in mm?`,
    traps: [trap(W29.rim + 58, 'one-side-only', 'Across the wheel you pass through the tire twice.'), trap(W29.rim + 4 * 58, 'tire-four-times', 'Twice is enough: once at the top, once at the bottom.')],
    hints: H('The tire is on both sides.', 'Top and bottom.', `${W29.rim} + 58 + 58.`), solution: `${W29.rim} + 2 × 58 = ${D29} mm.` }),
  'cf-29': num(C29.value, { ideas: ['find-circumference'], level: 'beginner', place: 'tenth', unit: 'mm', pi: D29, prompt: 'So what’s the 29er’s circumference, to the nearest 0.1 mm?',
    traps: [trap(rd(pv(D29 / 2), 1), 'half-circumference', 'That’s πr.'), trap(rd(pv(2 * D29), 1), 'c-2pi-d', 'With d, C = πd.'), trap(rd(W29.rimC.value, 1), 'rim-not-tire', 'That’s the rim’s circle. Use the whole wheel.')],
    hints: H('C = πd.', `d = ${D29}.`, `${D29} × π.`), solution: `${PT(C29)} ≈ ${R(C29.value, 1)} mm.` }),
  'cf-chart': num(CHART - C29.value, { ideas: ['find-circumference'], level: 'intermediate', place: 'tenth', unit: 'mm', prompt: `A speed-sensor chart lists ${S(CHART)} mm for a 29 × 2.3 (Garmin). How many mm more than your ${R(C29.value, 1)} is that, to the nearest 0.1?`,
    traps: [trap(rd(CHART - W29.rimC.value, 1), 'rim-not-tire', `Compare with the whole wheel, ${R(C29.value, 1)}.`)],
    hints: H('Subtract.', `${S(CHART)} − ${R(C29.value, 1)}.`, 'mm.'), solution: `${S(CHART)} − ${PT(C29)} ≈ ${R(CHART - C29.value, 1)} mm, about ${R((CHART - C29.value) / CHART * 100, 1)}%. Real tires vary.` }),
  'cf-why-label': choice('Why isn’t “29 inches” a measurement of the rim?', 'the inch size is only a code for the approximate outside diameter',
    [['it’s the rim’s radius', 'label-is-measure', `${W29.rim} mm is about ${R(W29.rim / 25.4, 1)} in, and a 29-inch circumference would be under a metre. The label is a code (Park Tool).`],
      ['it’s the circumference', 'label-is-measure', `${W29.rim} mm is about ${R(W29.rim / 25.4, 1)} in, and a 29-inch circumference would be under a metre. The label is a code (Park Tool).`],
      ['it’s the rim’s bead seat in inches', 'label-is-measure', `${W29.rim} mm is about ${R(W29.rim / 25.4, 1)} in, and a 29-inch circumference would be under a metre. The label is a code (Park Tool).`]],
    { ideas: ['find-circumference'], level: 'intermediate', hints: H('What does Park Tool say?', `${W29.rim} mm is about ${R(W29.rim / 25.4, 1)} in.`, '“Vaguely approximate outside tire diameter”.'), solution: `The inch size is “a code of the vaguely approximate outside tire diameter” (Park Tool); the rim is ${W29.rim} mm (Michelin).` }),
  'cf-27-d': num(D27, { ideas: ['find-circumference'], level: 'beginner', unit: 'mm', prompt: `The 27.5 has a ${W27.rim} mm bead seat (Park Tool) and the same 58 mm tire. Outer diameter, in mm?`,
    traps: [trap(W27.rim + 58, 'one-side-only', 'The tire is on both sides.')], hints: H('Same method.', 'Both sides.', `${W27.rim} + 116.`), solution: `${W27.rim} + 2 × 58 = ${D27} mm.` }),
  'cf-27': num(C27.value, { ideas: ['find-circumference'], level: 'intermediate', place: 'whole', unit: 'mm', pi: D27, prompt: 'The 27.5’s circumference, to the nearest mm?',
    traps: [trap(rd(pv(D27 / 2)), 'half-circumference', 'That’s πr.'), trap(rd(pv(2 * D27)), 'c-2pi-d', 'With d, C = πd.')],
    hints: H('C = πd.', `d = ${D27}.`, `${D27}π.`), solution: `${PT(C27)} ≈ ${R(C27.value, 1)} → ${R(C27.value)} mm.` }),
  'cf-diff': num(pv(D29 - D27), { ideas: ['rolling-distance'], level: 'intermediate', place: 'whole', unit: 'mm', pi: D29 - D27, prompt: 'How much farther does the 29er roll than the 27.5 in one turn, to the nearest mm?',
    traps: [trap(D29 - D27, 'diff-no-pi', 'That’s the difference in diameters. Each turn rolls a circumference: multiply by π.'), trap(rd(pv((D29 - D27) / 2)), 'half-circumference', 'Use the diameters with π.')],
    hints: H('Each turn rolls one circumference.', `${PT(C29)} − ${PT(C27)}.`, `${D29 - D27}π.`), solution: `${D29 - D27}π ≈ ${R(pv(D29 - D27), 1)} → ${R(pv(D29 - D27))} mm.` }),
  'cf-rollout-d': num(diameterFrom(ROLLOUT), { ideas: ['find-radius'], level: 'intermediate', place: 'whole', unit: 'mm', with314: ROLLOUT / PI_314, prompt: `A customer’s 29er rolls ${S(ROLLOUT)} mm in one turn (a rollout). What’s its diameter, to the nearest mm?`,
    traps: [trap(rd(radiusFrom(ROLLOUT)), 'd-vs-r', 'That’s the radius. The diameter is C ÷ π.'), trap(rd(ROLLOUT * Math.PI), 'multiply-not-divide', 'Working back from C, divide by π.')],
    hints: H('C = πd.', 'd = C ÷ π.', `${S(ROLLOUT)} ÷ π.`), solution: `${S(ROLLOUT)} ÷ π ≈ ${R(diameterFrom(ROLLOUT), 1)} → ${ROLL.d} mm.` }),
  'cf-rollout-r': num(radiusFrom(ROLLOUT), { ideas: ['find-radius'], level: 'beginner', place: 'whole', unit: 'mm', with314: ROLLOUT / (2 * PI_314), prompt: 'And its radius?',
    traps: [trap(ROLL.d, 'd-vs-r', 'That’s the diameter: halve it.')], hints: H('r = d ÷ 2.', 'Or C ÷ 2π.', `${ROLL.d} ÷ 2.`), solution: `${S(ROLLOUT)} ÷ 2π ≈ ${ROLL.r} mm.` }),
  'cf-rollout-tire': num(ROLL.tire, { ideas: ['find-radius'], level: 'advanced', unit: 'mm', prompt: `The rim is ${W29.rim} mm. How high does this customer’s tire stand, in mm?`,
    traps: [trap(ROLL.d - W29.rim, 'one-side-only', `${ROLL.d - W29.rim} mm is both sides together. Halve it.`)],
    hints: H('d = rim + 2 × tire.', `${ROLL.d} − ${W29.rim} = ${ROLL.d - W29.rim}.`, 'Half of it.'), solution: `(${ROLL.d} − ${W29.rim}) ÷ 2 = ${ROLL.tire} mm.` }),
  'cf-turns': num(LOOP_MM / C29.value, { ideas: ['rolling-distance'], level: 'intermediate', place: 'ten', unit: 'turns', with314: LOOP_MM / (D29 * PI_314), prompt: `A fictional loop is ${LOOP_KM} km. About how many turns does the 29er make, to the nearest 10? (1 km = 1,000,000 mm)`,
    traps: [trap(rd(LOOP_MM / pv(D29 / 2), -1), 'half-circumference', 'One turn is πd, not πr.'), { value: rd(LOOP_KM / (C29.value / MM_PER_M), 2), code: 'turns-units', message: `Change ${LOOP_KM} km to mm first.`, tolerance: 0.5 }],
    hints: H('Distance ÷ circumference.', `Same units: ${S(LOOP_MM)} mm.`, `÷ ${R(C29.value, 1)}.`), solution: `${S(LOOP_MM)} ÷ ${PT(C29)} ≈ ${R(LOOP_MM / C29.value)} → ${R(LOOP_MM / C29.value, -1)} turns.` }),
  'cf-turns-27': num(LOOP_MM / C27.value, { ideas: ['rolling-distance'], level: 'intermediate', place: 'ten', unit: 'turns', with314: LOOP_MM / (D27 * PI_314), prompt: 'And the 27.5, to the nearest 10?',
    traps: [trap(rd(LOOP_MM / pv(D27 / 2)), 'half-circumference', 'Use πd.')],
    hints: H('Same distance.', `÷ ${R(C27.value, 1)}.`, 'Smaller wheel, more turns.'), solution: `${S(LOOP_MM)} ÷ ${PT(C27)} ≈ ${R(LOOP_MM / C27.value)} → ${R(LOOP_MM / C27.value, -1)} turns.` }),
  'cf-sensor': num(SENSOR_TURNS * C29.value / MM_PER_KM, { ideas: ['rolling-distance'], level: 'advanced', place: 'tenth', unit: 'km', with314: SENSOR_TURNS * D29 * PI_314 / MM_PER_KM, prompt: `A sensor counts ${S(SENSOR_TURNS)} turns of the 29er. How far did it go, in km to the nearest 0.1?`,
    traps: [trap(rd(SENSOR_TURNS * pv(D29 / 2) / MM_PER_KM, 1), 'half-circumference', 'One turn is πd.'), trap(rd(SENSOR_TURNS * D29 / MM_PER_KM, 1), 'diff-no-pi', 'Each turn rolls the circumference, not the diameter.')],
    hints: H('Turns × circumference.', `${S(SENSOR_TURNS)} × ${R(C29.value, 1)} mm.`, '÷ 1,000,000.'), solution: `${S(SENSOR_TURNS)} × ${PT(C29)} ≈ ${R(SENSOR_TURNS * C29.value)} mm ≈ ${R(SENSOR_TURNS * C29.value / MM_PER_KM, 1)} km.` }),
  'cf-wrong-setting': num(SENSOR_TURNS * SETTING / MM_PER_KM, { ideas: ['rolling-distance'], level: 'advanced', place: 'tenth', unit: 'km', prompt: `The sensor was set to ${S(SETTING)} mm, the 27.5’s circumference, but it’s on the 29er. What does it show for those ${S(SENSOR_TURNS)} turns, in km to the nearest 0.1?`,
    traps: [trap(rd(SENSOR_TURNS * C29.value / MM_PER_KM, 1), 'setting-ignored', 'That’s the true distance. The sensor uses the number it’s set to.')],
    hints: H('The sensor multiplies turns by its setting.', `${S(SENSOR_TURNS)} × ${S(SETTING)}.`, '÷ 1,000,000.'), solution: `${S(SENSOR_TURNS)} × ${S(SETTING)} = ${S(SENSOR_TURNS * SETTING)} mm ≈ ${R(SENSOR_TURNS * SETTING / MM_PER_KM, 1)} km. It reads short: the bike really went ${R(SENSOR_TURNS * C29.value / MM_PER_KM, 1)} km.` }),
  'kc-cf-1': num(pv(640), { ideas: ['find-circumference'], level: 'beginner', place: 'whole', unit: 'mm', pi: 640, prompt: 'A wheel is 640 mm across. Circumference, to the nearest mm?',
    traps: [trap(rd(pv(320)), 'half-circumference', 'With d, C = πd.'), trap(rd(pv(1280)), 'c-2pi-d', 'With d, C = πd.')], hints: H('πd.', '640π.', 'Round.'), solution: `640π ≈ ${R(pv(640), 1)} → ${R(pv(640))} mm.` }),
  'kc-cf-2': num(diameterFrom(1885), { ideas: ['find-radius'], level: 'beginner', place: 'whole', unit: 'mm', with314: 1885 / PI_314, prompt: 'A rollout measures 1,885 mm. Diameter, to the nearest mm?',
    traps: [trap(rd(radiusFrom(1885)), 'd-vs-r', 'That’s the radius.')], hints: H('d = C ÷ π.', '1,885 ÷ π.', 'Round.'), solution: `1,885 ÷ π ≈ ${R(diameterFrom(1885), 1)} → ${R(diameterFrom(1885))} mm.` }),
  'kc-cf-3': num(400 * 2318 / MM_PER_M, { ideas: ['rolling-distance'], level: 'intermediate', place: 'whole', unit: 'm', prompt: 'The 29er rolls 2,318 mm per turn. How far is 400 turns, in metres to the nearest metre?',
    traps: [trap(rd(200 * 2318 / MM_PER_M), 'half-circumference', 'One turn is the whole circumference.'), trap(400 * 2318, 'turns-units', 'That’s mm. ÷ 1,000 for metres.')],
    hints: H('400 × 2,318 mm.', `${S(400 * 2318)} mm.`, '÷ 1,000.'), solution: `400 × 2,318 = ${S(400 * 2318)} mm ≈ ${R(400 * 2318 / MM_PER_M)} m.` })
};
export const CF_IDS = ['p-cf-circ', 'p-cf-radius'];
export function circumferencePractice(n) {
  const d = pick(CF_DIAMETERS, n, 7), C = pick(CF_ROLLOUTS, n, 11), c = circumference(d);
  return arrange({
    brief: `More wheels on the bench: one ${d} mm across, and a rollout of ${S(C)} mm.`,
    sheet: { d, C },
    'p-cf-circ': num(c.value, { ideas: ['find-circumference'], level: 'beginner', place: 'whole', unit: 'mm', pi: d, prompt: `A wheel is ${d} mm across. Its circumference, to the nearest mm?`,
      traps: [trap(rd(pv(d / 2)), 'half-circumference', 'That’s πr. With the diameter, C = πd.'), trap(rd(pv(2 * d)), 'c-2pi-d', '2π goes with the radius; with d it’s just π.')],
      hints: H('C = πd.', `d = ${d}.`, `${d}π.`), solution: `${PT(c)} ≈ ${R(c.value, 1)} → ${R(c.value)} mm.` }),
    'p-cf-radius': num(radiusFrom(C), { ideas: ['find-radius'], level: 'intermediate', place: 'whole', unit: 'mm', with314: C / (2 * PI_314), prompt: `A wheel rolls ${S(C)} mm in one turn. Its radius, to the nearest mm?`,
      traps: [trap(rd(diameterFrom(C)), 'd-vs-r', 'That’s the diameter, C ÷ π. Halve it.'), trap(rd(C / (4 * Math.PI)), 'c-2pi-d', 'C = 2πr, so r = C ÷ 2π.')],
      hints: H('C = 2πr.', 'r = C ÷ 2π.', `${S(C)} ÷ 2π.`), solution: `${S(C)} ÷ 2π ≈ ${R(radiusFrom(C), 1)} → ${R(radiusFrom(C))} mm.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Part of a Turn
const quarter = arcLength(D29, 90), half = arcLength(D29, 180), third = arcLength(D29, 120);
const L2 = {
  'al-gap-angle': num(GAP, { ideas: ['arc-measure'], level: 'beginner', unit: '°', prompt: `${HOLES} spoke holes are evenly spaced round the rim. What’s the central angle of one gap, in degrees?`,
    traps: [trap(q(180).div(HOLES), 'semicircle-180', 'A whole circle is 360°, not 180°.'), trap(rd(HOLES / 360, 4), 'gap-inverted', 'Degrees ÷ gaps: 360 ÷ 32.')],
    hints: H('A full turn is 360°.', `${HOLES} equal gaps.`, `360 ÷ ${HOLES}.`), solution: `360 ÷ ${HOLES} = ${S(GAP)}°.` }),
  'al-arc-8': num(arcBetween(HOLES, 0, 8), { ideas: ['arc-measure'], level: 'beginner', unit: '°', prompt: 'What’s the measure of the arc from hole 0 clockwise to hole 8, in degrees?',
    traps: [trap(8, 'count-not-degrees', `8 is the number of gaps. Each is ${S(GAP)}°.`), trap(arcBetween(HOLES, 8, 0), 'minor-major', 'Clockwise from 0 to 8 is the short way.')],
    hints: H('8 gaps.', `${S(GAP)}° each.`, `8 × ${S(GAP)}.`), solution: `8 × ${S(GAP)} = ${S(arcBetween(HOLES, 0, 8))}°.` }),
  'al-major': num(arcBetween(HOLES, 8, 0), { ideas: ['arc-measure'], level: 'intermediate', unit: '°', prompt: 'And the major arc from hole 0 to hole 8 (the long way round)?',
    traps: [trap(arcBetween(HOLES, 0, 8), 'minor-major', 'That’s the minor arc. The major arc is the rest.')], hints: H('The whole circle is 360°.', 'Minus the minor arc.', '360 − 90.'), solution: `360 − 90 = ${S(arcBetween(HOLES, 8, 0))}°.` }),
  'al-holes-for-arc': num(q(56.25).div(GAP), { ideas: ['arc-measure'], level: 'intermediate', unit: 'gaps', prompt: 'An arc measures 56.25°. How many gaps does it span?',
    traps: [trap(rd(56.25 / HOLES, 2), 'gap-inverted', `Divide by the gap’s angle, ${S(GAP)}°.`)], hints: H(`Each gap is ${S(GAP)}°.`, `56.25 ÷ ${S(GAP)}.`, 'Gaps.'), solution: `56.25 ÷ ${S(GAP)} = ${S(q(56.25).div(GAP))} gaps.` }),
  'al-gap-len': num(GAP_LEN.value, { ideas: ['arc-length-degrees'], level: 'intermediate', place: 'tenth', unit: 'mm', pi: GAP_LEN.coef, prompt: `How long is one gap along the ${W29.rim} mm rim circle, to the nearest 0.1 mm?`,
    traps: [trap(rd(GAP_LEN.value / 2, 1), 'half-circumference', 'Use the diameter with π.'), trap(rd(GAP_LEN.value * 2, 1), 'c-2pi-d', 'With d, C = πd.')],
    hints: H(`1/${HOLES} of the circumference.`, `${W29.rim}π ÷ ${HOLES}.`, `Or (${S(GAP)} ÷ 360) × ${W29.rim}π.`), solution: `${W29.rim}π ÷ ${HOLES} = ${PT(GAP_LEN)} ≈ ${R(GAP_LEN.value, 2)} → ${R(GAP_LEN.value, 1)} mm.` }),
  'al-quarter': num(quarter.value, { ideas: ['arc-applications'], level: 'beginner', place: 'whole', unit: 'mm', pi: quarter.coef, prompt: 'The 29er turns a quarter of a turn. How far does the bike roll, to the nearest mm?',
    traps: [trap(rd(C29.value), 'whole-not-part', 'That’s a whole turn.'), trap(rd(quarter.value / 2), 'half-circumference', 'Use πd.')],
    hints: H('A quarter of the circumference.', `${PT(C29)} ÷ 4.`, 'Round.'), solution: `${PT(C29)} ÷ 4 = ${PT(quarter)} ≈ ${R(quarter.value, 1)} → ${R(quarter.value)} mm.` }),
  'al-valve': num(half.value, { ideas: ['arc-applications'], level: 'intermediate', place: 'whole', unit: 'mm', pi: half.coef, prompt: 'The valve starts at the top. The 29er rolls until the valve touches the ground. How far has the bike rolled, to the nearest mm?',
    traps: [trap(D29, 'straight-not-arc', 'That’s the straight line through the hub. The tire rolls along its arc.'), trap(rd(C29.value), 'whole-not-part', 'Top to bottom is half a turn.')],
    hints: H('Top to bottom is half a turn.', `Half of ${PT(C29)}.`, `${PT(half)}.`), solution: `${PT(C29)} ÷ 2 = ${PT(half)} ≈ ${R(half.value, 1)} → ${R(half.value)} mm.` }),
  'al-arc-deg': num(third.value, { ideas: ['arc-length-degrees'], level: 'intermediate', place: 'whole', unit: 'mm', pi: third.coef, prompt: 'The 29er turns 120°. How far does it roll, to the nearest mm?',
    traps: [trap(rd(arcLength(D29, 240).value), 'semicircle-180', 'A full turn is 360°: 120 ÷ 360 = ⅓.'), trap(rd(arcLength(D29 / 2, 120).value), 'half-circumference', 'Use the diameter with π.')],
    hints: H('(120 ÷ 360) × C.', `⅓ × ${PT(C29)}.`, `${PT(third)}.`), solution: `${PT(C29)} ÷ 3 = ${PT(third)} ≈ ${R(third.value, 1)} → ${R(third.value)} mm.` }),
  'al-angle-from-arc': num(turnAngle(MM_PER_M, C29.value), { ideas: ['arc-applications'], level: 'advanced', place: 'whole', unit: '°', with314: turnAngle(MM_PER_M, D29 * PI_314), prompt: 'The 29er rolls exactly 1 m. Through what angle does the wheel turn, to the nearest degree?',
    traps: [trap(rd(turnAngle(MM_PER_M, C29.value) / 2), 'semicircle-180', 'A full turn is 360°.'), trap(rd(MM_PER_M / C29.value, 2), 'turns-not-degrees', 'That’s the fraction of a turn. × 360 for degrees.')],
    hints: H(`1,000 mm out of ${R(C29.value, 1)} mm per turn.`, 'That fraction of 360°.', `360 × 1,000 ÷ ${R(C29.value, 1)}.`), solution: `360 × 1,000 ÷ ${PT(C29)} ≈ ${R(turnAngle(MM_PER_M, C29.value), 1)} → ${R(turnAngle(MM_PER_M, C29.value))}°.` }),
  'al-decal': num(turnAngle(100, W29.rimC.value), { ideas: ['arc-length-degrees'], level: 'advanced', place: 'tenth', unit: '°', with314: turnAngle(100, W29.rim * PI_314), prompt: `A 100 mm logo runs along the ${W29.rim} mm rim circle. What central angle does it cover, to the nearest 0.1°?`,
    traps: [trap(rd(turnAngle(100, W29.rimC.value / 2), 1), 'half-circumference', `The rim circle’s length is ${W29.rim}π, not ${W29.rim / 2}π.`)],
    hints: H(`100 mm of ${W29.rim}π.`, '× 360.', `360 × 100 ÷ ${W29.rim}π.`), solution: `360 × 100 ÷ ${W29.rim}π ≈ ${R(turnAngle(100, W29.rimC.value), 2)} → ${R(turnAngle(100, W29.rimC.value), 1)}°.` }),
  'kc-al-1': num(arcBetween(HOLES, 0, 4), { ideas: ['arc-measure'], level: 'beginner', unit: '°', prompt: `An arc spans 4 gaps of the ${HOLES}-hole rim. Its measure, in degrees?`,
    traps: [trap(4, 'count-not-degrees', `Each gap is ${S(GAP)}°.`)], hints: H(`${S(GAP)}° per gap.`, '× 4.', 'Degrees.'), solution: `4 × ${S(GAP)} = ${S(arcBetween(HOLES, 0, 4))}°.` }),
  'kc-al-2': num(arcLength(600, 60).value, { ideas: ['arc-length-degrees'], level: 'intermediate', place: 'whole', unit: 'mm', pi: arcLength(600, 60).coef, prompt: 'A circle is 600 mm across. How long is a 60° arc, to the nearest mm?',
    traps: [trap(rd(arcLength(600, 120).value), 'semicircle-180', 'Divide by 360, not 180.'), trap(rd(arcLength(300, 60).value), 'half-circumference', 'Use the diameter with π.')],
    hints: H('(60 ÷ 360) × 600π.', '⅙ × 600π.', `${PT(arcLength(600, 60))}.`), solution: `600π ÷ 6 = ${PT(arcLength(600, 60))} ≈ ${R(arcLength(600, 60).value, 1)} → ${R(arcLength(600, 60).value)} mm.` }),
  'kc-al-3': num(arcLength(D27, 90).value, { ideas: ['arc-applications'], level: 'intermediate', place: 'whole', unit: 'mm', pi: arcLength(D27, 90).coef, prompt: 'How far does the 27.5 roll in a quarter turn, to the nearest mm?',
    traps: [trap(rd(arcLength(D27 / 2, 90).value), 'half-circumference', 'Use πd.')], hints: H(`¼ of ${PT(C27)}.`, `${PT(arcLength(D27, 90))}.`, 'Round.'), solution: `${PT(C27)} ÷ 4 ≈ ${R(arcLength(D27, 90).value, 1)} → ${R(arcLength(D27, 90).value)} mm.` })
};
export const AL_IDS = ['p-al-arc', 'p-al-gap'];
export function arcPractice(n) {
  const X = pick(AL_ARCS, n, 7), G = pick(AL_GAPS, n, 11), a = arcLength(X.d, X.t), g = q(360).div(G.n).mul(G.k);
  return arrange({
    brief: `Turn and roll: a ${X.t}° turn of a circle ${X.d} mm across, and ${G.k} gap${G.k > 1 ? 's' : ''} of a ${G.n}-hole rim.`,
    sheet: { ...X, ...G },
    'p-al-arc': num(a.value, { ideas: ['arc-length-degrees'], level: 'intermediate', place: 'whole', unit: 'mm', pi: a.coef, prompt: `A circle is ${X.d} mm across. How long is a ${X.t}° arc, to the nearest mm?`,
      traps: [trap(rd(arcLength(X.d, 2 * X.t).value), 'semicircle-180', 'A full turn is 360°: divide by 360.'), trap(rd(arcLength(X.d / 2, X.t).value), 'half-circumference', 'Use the diameter with π.')],
      hints: H(`(${X.t} ÷ 360) × πd.`, `${S(q(X.t).div(360))} × ${X.d}π.`, `${PT(a)}.`), solution: `(${X.t} ÷ 360) × ${X.d}π = ${PT(a)} ≈ ${R(a.value, 1)} → ${R(a.value)} mm.` }),
    'p-al-gap': num(g, { ideas: ['arc-measure'], level: 'beginner', unit: '°', prompt: `A rim has ${G.n} evenly spaced holes. What’s the measure of an arc spanning ${G.k} gap${G.k > 1 ? 's' : ''}, in degrees?`,
      traps: [trap(q(180).div(G.n).mul(G.k), 'semicircle-180', 'A whole circle is 360°.'), trap(G.k, 'count-not-degrees', 'That’s the number of gaps. × the angle per gap.')],
      hints: H(`One gap is 360 ÷ ${G.n}.`, `${S(q(360).div(G.n))}°.`, `× ${G.k}.`), solution: `${G.k} × ${S(q(360).div(G.n))} = ${S(g)}°.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Angles in the Rim
const insQuad6 = inscribedAt(HOLES, 6, 0, 14);
const L3 = {
  'ca-central': num(arcBetween(HOLES, 0, 4), { ideas: ['central-angles'], level: 'beginner', unit: '°', prompt: 'What’s the central angle at the hub between hole 0 and hole 4, in degrees?',
    traps: [trap(4, 'count-not-degrees', `Each gap is ${S(GAP)}°.`)], hints: H('A central angle equals its arc.', '4 gaps.', `4 × ${S(GAP)}.`), solution: `4 × ${S(GAP)} = ${S(arcBetween(HOLES, 0, 4))}°.` }),
  'ca-central-12': num(arcBetween(HOLES, 0, 12), { ideas: ['central-angles'], level: 'beginner', unit: '°', prompt: 'And between hole 0 and hole 12 (the short way)?',
    traps: [trap(12, 'count-not-degrees', `Gaps × ${S(GAP)}°.`), trap(arcBetween(HOLES, 12, 0), 'minor-major', `The short way is ${S(arcBetween(HOLES, 0, 12))}°.`)],
    hints: H('12 gaps.', `12 × ${S(GAP)}.`, 'Less than 180°.'), solution: `12 × ${S(GAP)} = ${S(arcBetween(HOLES, 0, 12))}°.` }),
  'ca-inscribed': num(inscribedAt(HOLES, 16, 0, 8), { ideas: ['inscribed-angles'], level: 'intermediate', unit: '°', prompt: 'What’s the angle at hole 16 to holes 0 and 8?',
    traps: [trap(arcBetween(HOLES, 0, 8), 'inscribed-equals-arc', 'That’s the central angle. An inscribed angle is half its arc.'), trap(arcBetween(HOLES, 0, 8).mul(2), 'inscribed-double', 'Halve the arc, don’t double it.')],
    hints: H('The vertex is on the circle.', 'The arc from hole 0 to hole 8 is 90°.', 'Half of it.'), solution: `Inscribed angle = ½ × 90 = ${S(inscribedAt(HOLES, 16, 0, 8))}°.` }),
  'ca-same-arc': (() => { const same = inscribedAt(HOLES, 20, 0, 8).eq(inscribedAt(HOLES, 16, 0, 8)); return choice('Now move the vertex to hole 20, still to holes 0 and 8. The angle is…', same ? `the same, ${S(inscribedAt(HOLES, 20, 0, 8))}°` : 'different',
    [['bigger', 'vertex-position', 'Any vertex on the far side of the arc sees the same arc, so the same angle.'], ['smaller', 'vertex-position', 'Any vertex on the far side of the arc sees the same arc, so the same angle.']],
    { ideas: ['inscribed-angles'], level: 'intermediate', hints: H('Which arc does it intercept?', 'Still the arc from hole 0 to hole 8.', 'Same arc, same angle.'), solution: `Inscribed angles on the same arc are equal: ${S(inscribedAt(HOLES, 20, 0, 8))}°.` }); })(),
  'ca-diameter': num(inscribedAt(HOLES, 5, 0, 16), { ideas: ['inscribed-angles'], level: 'intermediate', unit: '°', prompt: 'Holes 0 and 16 are opposite each other. What’s the angle at hole 5 to holes 0 and 16?',
    traps: [trap(180, 'inscribed-equals-arc', 'Halve the arc.'), trap(45, 'diameter-angle', 'The arc is a semicircle, 180°: half is 90°.')],
    hints: H('0 to 16 is a diameter.', 'Its arc is 180°.', 'Half.'), solution: `½ × 180 = ${S(inscribedAt(HOLES, 5, 0, 16))}°: an angle on a diameter is a right angle.` }),
  'ca-gaps-ins': num(inscribedAt(HOLES, 0, 10, 14), { ideas: ['inscribed-angles'], level: 'advanced', unit: '°', prompt: 'What’s the angle at hole 0 to holes 10 and 14?',
    traps: [trap(arcBetween(HOLES, 10, 14), 'inscribed-equals-arc', 'Half the arc.'), trap(GAP, 'count-not-degrees', 'The arc is 4 gaps: 45°.')],
    hints: H('The arc from hole 10 to hole 14 doesn’t contain hole 0.', '4 gaps = 45°.', 'Half.'), solution: `½ × 45 = ${S(inscribedAt(HOLES, 0, 10, 14))}°.` }),
  'ca-arc-from-ins': num(q(33.75).mul(2), { ideas: ['inscribed-angles'], level: 'advanced', unit: '°', prompt: 'An inscribed angle measures 33.75°. What’s the measure of its arc, in degrees?',
    traps: [trap(q(33.75).div(2), 'inscribed-double', 'Going from the angle to the arc, double it.'), trap(33.75, 'inscribed-equals-arc', 'The arc is twice the inscribed angle.')],
    hints: H('Inscribed = ½ arc.', 'Arc = 2 × angle.', '2 × 33.75.'), solution: `2 × 33.75 = ${S(q(33.75).mul(2))}° (${S(q(33.75).mul(2).div(GAP))} gaps).` }),
  'ca-tri-h0': num(inscribedAt(HOLES, 0, 8, 20), { ideas: ['inscribed-polygons'], level: 'intermediate', unit: '°', prompt: 'Triangle 0-8-20 is inscribed in the rim. What’s its angle at hole 0?',
    traps: [trap(arcBetween(HOLES, 8, 20), 'inscribed-equals-arc', 'Half the arc.')], hints: H('The arc opposite hole 0 runs from hole 8 to hole 20.', '12 gaps = 135°.', 'Half.'), solution: `½ × 135 = ${S(inscribedAt(HOLES, 0, 8, 20))}°.` }),
  'ca-tri-h20': num(inscribedAt(HOLES, 20, 0, 8), { ideas: ['inscribed-polygons'], level: 'intermediate', unit: '°', prompt: 'And its angle at hole 20?',
    traps: [trap(arcBetween(HOLES, 0, 8), 'inscribed-equals-arc', 'Half the arc.')], hints: H('The arc opposite runs from hole 0 to hole 8.', '90°.', 'Half.'),
    solution: `½ × 90 = ${S(inscribedAt(HOLES, 20, 0, 8))}°. Check: ${S(inscribedAt(HOLES, 0, 8, 20))} + ${S(inscribedAt(HOLES, 8, 20, 0))} + ${S(inscribedAt(HOLES, 20, 0, 8))} = ${S(inscribedAt(HOLES, 0, 8, 20).add(inscribedAt(HOLES, 8, 20, 0)).add(inscribedAt(HOLES, 20, 0, 8)))} ✓.` }),
  'ca-quad': num(oppositeInscribed(insQuad6), { ideas: ['inscribed-polygons'], level: 'advanced', unit: '°', prompt: `Quadrilateral 0-6-14-24 is inscribed. Its angle at hole 6 is ${S(insQuad6)}°. What’s its angle at hole 24?`,
    traps: [trap(insQuad6, 'opposite-equal', 'Opposite angles of an inscribed quadrilateral add to 180°; they aren’t equal.'), trap(q(360).sub(insQuad6), 'opposite-360', 'They add to 180°, not 360°.')],
    hints: H('Holes 6 and 24 are opposite corners.', 'Opposite angles add to 180°.', `180 − ${S(insQuad6)}.`), solution: `180 − ${S(insQuad6)} = ${S(oppositeInscribed(insQuad6))}° (half the ${S(arcBetween(HOLES, 0, 14))}° arc from hole 0 to hole 14).` }),
  'ca-quad-test': (() => { const A = [100, 75, 80, 105], yes = A[0] + A[2] === 180 && A[1] + A[3] === 180; return pair(`A quadrilateral’s angles, in order round it, are ${A.join('°, ').replace(/, (\d+)$/, ' and $1')}°. Can it be inscribed in a circle?`, 'yes', 'no', yes, 'opposite-pairs', `Add the opposite angles: ${A[0]} + ${A[2]} = ${A[0] + A[2]} and ${A[1]} + ${A[3]} = ${A[1] + A[3]}.`,
    { ideas: ['inscribed-polygons'], level: 'advanced', hints: H('Check opposite pairs.', `${A[0]} + ${A[2]}.`, `${A[1]} + ${A[3]}.`), solution: yes ? 'Both opposite pairs add to 180°, so it can be inscribed.' : 'The opposite pairs don’t both add to 180°, so it can’t be inscribed.' }); })(),
  'ca-octagon': num(inscribedAt(HOLES, 4, 0, 8), { ideas: ['inscribed-polygons'], level: 'intermediate', unit: '°', prompt: 'Join every 4th hole: 0, 4, 8, … 28. It’s a regular octagon. What’s each interior angle?',
    traps: [trap(arcBetween(HOLES, 0, 4), 'interior-vs-central', '45° is the central angle. The interior angle is 135°.'), trap(regularInterior(8).mul(8), 'angle-sum-polygon', 'That’s all eight angles together.')],
    hints: H('Each side spans a 45° arc.', 'The interior angle intercepts the rest: 360 − 90 = 270°.', 'Half.'), solution: `½ × 270 = ${S(inscribedAt(HOLES, 4, 0, 8))}° (or (8 − 2) × 180 ÷ 8 = ${S(regularInterior(8))}).` }),
  'kc-ca-1': num(50, { ideas: ['inscribed-angles'], level: 'beginner', unit: '°', prompt: 'An inscribed angle intercepts a 100° arc. Its measure?',
    traps: [trap(100, 'inscribed-equals-arc', 'Half the arc.'), trap(200, 'inscribed-double', 'Halve, don’t double.')], hints: H('Half the arc.', '100 ÷ 2.', 'Degrees.'), solution: '½ × 100 = 50°.' }),
  'kc-ca-2': num(inscribedAt(HOLES, 8, 0, 16), { ideas: ['inscribed-angles'], level: 'beginner', unit: '°', prompt: 'An inscribed angle stands on a diameter. Its measure?',
    traps: [trap(180, 'inscribed-equals-arc', 'Half the arc.')], hints: H('A diameter’s arc is 180°.', 'Half.', 'A right angle.'), solution: '½ × 180 = 90°.' }),
  'kc-ca-3': num(oppositeInscribed(112), { ideas: ['inscribed-polygons'], level: 'intermediate', unit: '°', prompt: 'An inscribed quadrilateral has a 112° angle. What’s the angle opposite it?',
    traps: [trap(112, 'opposite-equal', 'They add to 180°.'), trap(248, 'opposite-360', '180°, not 360°.')], hints: H('Opposite angles add to 180°.', '180 − 112.', 'Degrees.'), solution: `180 − 112 = ${S(oppositeInscribed(112))}°.` }),
  'kc-ca-quad': (() => { const A = [95, 80, 90, 95], yes = A[0] + A[2] === 180 && A[1] + A[3] === 180; return pair(`Angles in order ${A.join('°, ').replace(/, (\d+)$/, ', $1')}°. Can it be inscribed?`, 'no', 'yes', !yes, 'opposite-pairs', 'Opposite angles must add to exactly 180°.',
    { ideas: ['inscribed-polygons'], level: 'intermediate', hints: H('Opposite pairs.', `${A[0]} + ${A[2]} = ${A[0] + A[2]}.`, `${A[1]} + ${A[3]} = ${A[1] + A[3]}.`), solution: `The opposite pairs add to ${A[0] + A[2]}° and ${A[1] + A[3]}°, not 180°: it can’t be inscribed.` }); })()
};
export const CA_IDS = ['p-ca-ins', 'p-ca-quad'];
export function anglePractice(n) {
  const a = pick(CA_ARCS, n, 7), g = pick(CA_QUADS, n, 11);
  return arrange({
    brief: `Template drills: an inscribed angle on a ${a}° arc, and the angle opposite ${g}° in an inscribed quadrilateral.`,
    sheet: { a, g },
    'p-ca-ins': num(q(a).div(2), { ideas: ['inscribed-angles'], level: 'beginner', unit: '°', prompt: `An inscribed angle intercepts a ${a}° arc. Its measure?`,
      traps: [trap(a, 'inscribed-equals-arc', 'An inscribed angle is half its arc.'), trap(2 * a, 'inscribed-double', 'Halve, don’t double.')], hints: H('Half the arc.', `${a} ÷ 2.`, 'Degrees.'), solution: `½ × ${a} = ${S(q(a).div(2))}°.` }),
    'p-ca-quad': num(oppositeInscribed(g), { ideas: ['inscribed-polygons'], level: 'intermediate', unit: '°', prompt: `An inscribed quadrilateral has a ${g}° angle. What’s the angle opposite it?`,
      traps: [trap(g, 'opposite-equal', 'Opposite angles add to 180°; they aren’t equal.'), trap(360 - g, 'opposite-360', 'They add to 180°, not 360°.')], hints: H('Opposite angles add to 180°.', `180 − ${g}.`, 'Degrees.'), solution: `180 − ${g} = ${S(oppositeInscribed(g))}°.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: The Sidewall Band
const r29 = W29.rcm, rim29 = W29.rimRcm, r27 = W27.rcm, rim27 = W27.rimRcm, band29 = W29.band, band27 = W27.band;
const sectorOf = (P, deg) => ({ coef: q(P.coef).mul(deg).div(360), value: P.value * deg / 360 });
const qBand = sectorOf(band29, 90), eBand = sectorOf(band29, 45), eDisc = sectorOf(W29.disc, 45), GRAPHIC_AREA = 103.3;
const gap = q(r29).sub(rim29);
const L4 = {
  'ar-wheel': num(W29.disc.value, { ideas: ['circle-area'], level: 'beginner', place: 'whole', unit: 'cm²', pi: W29.disc.coef, prompt: `The 29er’s side view is a circle of radius ${S(r29)} cm. Its area, to the nearest cm²?`,
    traps: [trap(rd(pv(q(r29).mul(2))), 'c-for-area', 'That’s the circumference, 2πr. Area is πr².'), trap(rd(pv(q(r29).mul(r29).mul(4))), 'd-for-r-area', 'Square the radius, not the diameter.'), trap(rd(pv(r29)), 'half-circumference', 'Square the radius.')],
    hints: H('A = πr².', `${S(r29)}² = ${S(W29.disc.coef)}.`, '× π.'), solution: `${PT(W29.disc)} ≈ ${R(W29.disc.value, 1)} → ${R(W29.disc.value)} cm².` }),
  'ar-rim': num(W29.rimDisc.value, { ideas: ['circle-area'], level: 'beginner', place: 'whole', unit: 'cm²', pi: W29.rimDisc.coef, prompt: `The rim circle has radius ${S(rim29)} cm. Its area, to the nearest cm²?`,
    traps: [trap(rd(pv(q(rim29).mul(rim29).mul(4))), 'd-for-r-area', `Use the radius, ${S(rim29)}.`), trap(rd(pv(q(rim29).mul(2))), 'c-for-area', 'That’s 2πr.')],
    hints: H('πr².', `${S(rim29)}² = ${S(W29.rimDisc.coef)}.`, '× π.'), solution: `${PT(W29.rimDisc)} ≈ ${R(W29.rimDisc.value, 1)} → ${R(W29.rimDisc.value)} cm².` }),
  'ar-band': num(band29.value, { ideas: ['composite-circles'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: band29.coef, prompt: 'The sidewall band is the 29er’s disc minus the rim circle. Its area, to the nearest cm²?',
    traps: [trap(rd(pv(gap.mul(gap))), 'annulus-difference-first', `Square each radius first, then subtract: (${S(r29)} − ${S(rim29)})² isn’t ${S(r29)}² − ${S(rim29)}².`), trap(rd(W29.disc.value), 'whole-not-part', 'Take away the rim circle.')],
    hints: H('Big circle − small circle.', `π(${S(r29)}² − ${S(rim29)}²).`, `${PT(band29)}.`), solution: `π(${S(W29.disc.coef)} − ${S(W29.rimDisc.coef)}) = ${PT(band29)} ≈ ${R(band29.value, 1)} cm².` }),
  'ar-band-27': num(band27.value, { ideas: ['composite-circles'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: band27.coef, prompt: `The 27.5’s band (radii ${S(r27)} and ${S(rim27)} cm), to the nearest cm²?`,
    traps: [trap(rd(pv(q(r27).sub(rim27).mul(q(r27).sub(rim27)))), 'annulus-difference-first', 'Square each radius first.')],
    hints: H('π(R² − r²).', `${S(W27.disc.coef)} − ${S(W27.rimDisc.coef)}.`, `${PT(band27)}.`), solution: `${PT(band27)} ≈ ${R(band27.value, 1)} → ${R(band27.value)} cm².` }),
  'ar-ratio': num(q(r29).div(r27).mul(q(r29).div(r27)), { ideas: ['circle-area'], level: 'advanced', place: 'hundredth', prompt: `How many times the 27.5’s side area is the 29er’s, to the nearest 0.01? (Radii ${S(r29)} and ${S(r27)} cm.)`,
    traps: [trap(rd(q(r29).div(r27), 2), 'area-ratio-not-squared', 'That’s the radius ratio. Areas use its square.')],
    hints: H('Areas of similar figures scale by k².', `k = ${S(r29)} ÷ ${S(r27)}.`, 'Square it.'), solution: `(${S(r29)} ÷ ${S(r27)})² ≈ ${R(q(r29).div(r27).mul(q(r29).div(r27)), 4)} → ${R(q(r29).div(r27).mul(q(r29).div(r27)), 2)}, about ${R((Number(q(r29).div(r27).mul(q(r29).div(r27))) - 1) * 100)}% more.` }),
  'ar-sector-disc': num(eDisc.value, { ideas: ['sector-area'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: eDisc.coef, prompt: 'A 45° sector of the 29er’s whole disc, to the nearest cm²?',
    traps: [trap(rd(sectorOf(W29.disc, 90).value), 'semicircle-180', 'Divide by 360: 45° is ⅛ of a turn.')], hints: H('45 ÷ 360 = ⅛.', `⅛ × ${R(W29.disc.value, 1)}.`, 'Round.'), solution: `${PT(W29.disc)} ÷ 8 ≈ ${R(eDisc.value, 1)} → ${R(eDisc.value)} cm².` }),
  'ar-sector-q': num(qBand.value, { ideas: ['sector-area'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: qBand.coef, prompt: 'The graphic fills a 90° sector of the 29er’s band. Its area, to the nearest cm²?',
    traps: [trap(rd(band29.value), 'whole-not-part', 'Only a quarter of the band.'), trap(rd(sectorOf(band29, 180).value), 'semicircle-180', '90 ÷ 360 = ¼.')], hints: H('¼ of the band.', `${PT(band29)} ÷ 4.`, `${PT(qBand)}.`), solution: `${PT(qBand)} ≈ ${R(qBand.value, 1)} → ${R(qBand.value)} cm².` }),
  'ar-sector-45': num(eBand.value, { ideas: ['sector-area'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: eBand.coef, prompt: 'A smaller graphic fills a 45° sector of the band. Area, to the nearest cm²?',
    traps: [trap(rd(qBand.value), 'semicircle-180', '45 ÷ 360 = ⅛.')], hints: H('⅛ of the band.', `${PT(band29)} ÷ 8.`, 'Round.'), solution: `${PT(eBand)} ≈ ${R(eBand.value, 1)} → ${R(eBand.value)} cm².` }),
  'ar-graphic-angle': num(360 * GRAPHIC_AREA / band29.value, { ideas: ['sector-area'], level: 'advanced', place: 'whole', unit: '°', with314: 360 * GRAPHIC_AREA / (Number(band29.coef) * PI_314), prompt: `A graphic covers ${S(GRAPHIC_AREA)} cm² of the 29er’s band. What angle does its sector span, to the nearest degree?`,
    traps: [trap(rd(180 * GRAPHIC_AREA / band29.value), 'semicircle-180', 'Multiply the fraction by 360.')], hints: H('Fraction of the band.', `${S(GRAPHIC_AREA)} ÷ ${R(band29.value, 1)}.`, '× 360.'), solution: `360 × ${S(GRAPHIC_AREA)} ÷ ${PT(band29)} ≈ ${R(360 * GRAPHIC_AREA / band29.value, 1)}°.` }),
  'kc-ar-1': num(circleArea(10).value, { ideas: ['circle-area'], level: 'beginner', place: 'whole', unit: 'cm²', pi: circleArea(10).coef, prompt: 'A circle has radius 10 cm. Area, to the nearest cm²?',
    traps: [trap(rd(pv(20)), 'c-for-area', 'That’s 2πr.'), trap(rd(pv(400)), 'd-for-r-area', 'Square the radius.')], hints: H('πr².', '100π.', 'Round.'), solution: `100π ≈ ${R(pv(100), 1)} → ${R(pv(100))} cm².` }),
  'kc-ar-2': num(annulusArea(10, 6).value, { ideas: ['composite-circles'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: annulusArea(10, 6).coef, prompt: 'A band between circles of radius 10 and 6 cm. Area, to the nearest cm²?',
    traps: [trap(rd(pv(16)), 'annulus-difference-first', 'Square first: 100 − 36.')], hints: H('π(R² − r²).', '100 − 36.', '64π.'), solution: `64π ≈ ${R(pv(64), 1)} → ${R(pv(64))} cm².` }),
  'kc-ar-3': num(sectorArea(12, 90).value, { ideas: ['sector-area'], level: 'intermediate', place: 'whole', unit: 'cm²', pi: sectorArea(12, 90).coef, prompt: 'A 90° sector of a circle of radius 12 cm. Area, to the nearest cm²?',
    traps: [trap(rd(sectorArea(12, 180).value), 'semicircle-180', '90 ÷ 360 = ¼.')], hints: H('¼ of πr².', '144π ÷ 4.', '36π.'), solution: `36π ≈ ${R(pv(36), 1)} → ${R(pv(36))} cm².` })
};
export const AR_IDS = ['p-ar-circle', 'p-ar-sector'];
export function areaPractice(n) {
  const r = pick(AR_RADII, n, 7), X = pick(AR_SECTORS, n, 11), A = circleArea(r), sct = sectorArea(X.r, X.t);
  return arrange({
    brief: `Area drills: a circle of radius ${r} cm, and a ${X.t}° sector of a circle of radius ${X.r} cm.`,
    sheet: { r, sr: X.r, t: X.t },
    'p-ar-circle': num(A.value, { ideas: ['circle-area'], level: 'beginner', place: 'whole', unit: 'cm²', pi: A.coef, prompt: `A circle has radius ${r} cm. Its area, to the nearest cm²?`,
      traps: [trap(rd(pv(2 * r)), 'c-for-area', 'That’s the circumference, 2πr. Area is πr².'), trap(rd(pv(4 * r * r)), 'd-for-r-area', 'Square the radius, not the diameter.')],
      hints: H('A = πr².', `${r}² = ${r * r}.`, `${r * r}π.`), solution: `${PT(A)} ≈ ${R(A.value, 1)} → ${R(A.value)} cm².` }),
    'p-ar-sector': num(sct.value, { ideas: ['sector-area'], level: 'intermediate', place: 'tenth', unit: 'cm²', pi: sct.coef, prompt: `A ${X.t}° sector of a circle of radius ${X.r} cm. Its area, to the nearest 0.1 cm²?`,
      traps: [trap(rd(sectorArea(X.r, 2 * X.t).value, 1), 'semicircle-180', 'Divide by 360: a full turn is 360°.'), trap(rd(arcLength(2 * X.r, X.t).value, 1), 'c-for-area', 'That’s the arc length. A sector’s area uses πr².')],
      hints: H(`(${X.t} ÷ 360) × πr².`, `${X.r}² = ${X.r * X.r}.`, `${PT(sct)}.`), solution: `(${X.t} ÷ 360) × ${X.r * X.r}π = ${PT(sct)} ≈ ${R(sct.value, 2)} → ${R(sct.value, 1)} cm².` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: Ground, Wall and Ledge
const tanP = tangentLength(P_DIST, W27.r), x29 = reach(W29), x27 = reach(W27);
const L5 = {
  'ts-perp': num(90, { ideas: ['tangent-properties'], level: 'beginner', unit: '°', prompt: 'The floor is tangent to the tire at C. What’s the angle between the radius OC and the floor, in degrees?',
    traps: [trap(180, 'tangent-not-perpendicular', 'The radius meets the tangent at a right angle.'), trap(45, 'tangent-not-perpendicular', 'It’s a right angle.')],
    hints: H('A tangent and the radius at its point.', 'Perpendicular: OC ⊥ floor.', 'Degrees.'), solution: 'A tangent is perpendicular to the radius at the point of contact: 90°.' }),
  'ts-hub-height': num(W29.r, { ideas: ['tangent-properties'], level: 'beginner', unit: 'mm', prompt: 'So how high above a flat floor is the 29er’s hub, in mm?',
    traps: [trap(D29, 'd-vs-r', 'The hub is the centre: one radius up.')], hints: H('Straight up from C.', 'That’s a radius.', `${D29} ÷ 2.`), solution: `The radius: ${W29.r} mm.` }),
  'ts-wall': num(W27.r, { ideas: ['tangent-segments'], level: 'intermediate', unit: 'mm', prompt: `The 27.5 (r = ${W27.r} mm) leans against the shop wall, touching the floor and the wall. How far from the corner is the point where it touches the floor?`,
    traps: [trap(D27, 'd-vs-r', 'The square’s side is the radius.')], hints: H('Both radii are perpendicular to their tangents.', 'Four right angles: a square.', 'Side = r.'),
    solution: `The radii and the two tangent segments make a square, so ${W27.r} mm. Both tangent segments from the corner are equal.` }),
  'ts-tangent-angle': num(tangentsCentral(70), { ideas: ['tangent-properties'], level: 'intermediate', unit: '°', prompt: 'Two tangents from a point meet at 70°. What’s the central angle between their contact points?',
    traps: [trap(70, 'tangent-angle-same', 'The angles at the point and at the centre add to 180°.'), trap(20, 'tangent-angle-complement', 'They’re supplementary, not complementary.')],
    hints: H('The shape has two right angles.', 'Its angles add to 360°.', '360 − 90 − 90 − 70.'), solution: `180 − 70 = ${S(tangentsCentral(70))}°.` }),
  'ts-tangent-len': num(tanP.coef, { ideas: ['tangent-segments'], level: 'advanced', unit: 'mm', prompt: `A work-stand foot P is ${P_DIST} mm from the 27.5’s hub. How long is the tangent from P to the tire?`,
    traps: [trap(P_DIST - W27.r, 'no-right-angle', `Use the right triangle: ${P_DIST}² − ${W27.r}².`), trap(P_DIST + W27.r, 'added-lengths', 'The tangent is a leg of a right triangle.')],
    hints: H('The radius meets the tangent at 90°.', `A right triangle: hypotenuse ${P_DIST}, leg ${W27.r}.`, `√(${P_DIST}² − ${W27.r}²).`), solution: `√(${S(P_DIST * P_DIST)} − ${S(W27.r * W27.r)}) = √${S(P_DIST * P_DIST - W27.r * W27.r)} = ${S(tanP.coef)} mm.` }),
  'ts-equal': choice('From P, a second tangent touches the other side of the tire. How long is it?', `${S(tanP.coef)} mm, the same`,
    [['longer', 'tangents-unequal', 'Both tangents from P are the same length.'], ['shorter', 'tangents-unequal', 'Both tangents from P are the same length.'], ['you can’t tell', 'tangents-unequal', 'Both tangents from P are the same length.']],
    { ideas: ['tangent-segments'], level: 'intermediate', hints: H('Two tangents from one point.', 'Same right triangle, mirrored.', 'Equal.'), solution: `Tangent segments from the same point are equal: ${S(tanP.coef)} mm.` }),
  'ts-secant-tangent': num(secantTangent(PA, PB).coef, { ideas: ['secant-angles-segments'], level: 'advanced', unit: 'mm', prompt: `From P, a line through the hub crosses the tire at A (${PA} mm from P) and B (${PB} mm from P). Use tangent² = PA × PB to find the tangent, in mm.`,
    traps: [trap((PA + PB) / 2, 'secant-average', 'Multiply the pieces, then take the root.'), trap(PB - PA, 'secant-difference', 'Multiply PA × PB.')],
    hints: H('PA × PB.', `${PA} × ${PB} = ${S(PA * PB)}.`, '√.'), solution: `√(${PA} × ${PB}) = ${S(secantTangent(PA, PB).coef)} mm, the same as before ✓.` }),
  'ts-ledge-x': num(x29.value, { ideas: ['secant-angles-segments'], level: 'advanced', place: 'whole', unit: 'mm', prompt: `The 29er (diameter ${D29} mm) touches the ground and the top edge of a ${LEDGE} mm square ledge. How far ahead of the contact point is the edge, to the nearest mm? Use x² = h(2r − h).`,
    traps: [trap(LEDGE * (D29 - LEDGE), 'no-root', 'That’s x². Take the square root.'), trap(rd(Math.sqrt(LEDGE * D29)), 'chord-whole-diameter', `The other piece is 2r − h = ${D29 - LEDGE}, not ${D29}.`), trap(rd(Math.sqrt(LEDGE * W29.r)), 'chord-radius-only', 'Use 2r − h, from the whole diameter.')],
    hints: H(`Two chords cross: x × x = ${LEDGE} × (${D29} − ${LEDGE}).`, `${S(LEDGE * (D29 - LEDGE))}.`, '√.'), solution: `x = √(${LEDGE} × ${D29 - LEDGE}) = √${S(LEDGE * (D29 - LEDGE))} ≈ ${R(x29.value, 1)} → ${R(x29.value)} mm.` }),
  'ts-ledge-27': num(x27.value, { ideas: ['secant-angles-segments'], level: 'advanced', place: 'whole', unit: 'mm', prompt: `And the 27.5 (diameter ${D27} mm)?`,
    traps: [trap(LEDGE * (D27 - LEDGE), 'no-root', 'Take the square root.'), trap(rd(Math.sqrt(LEDGE * D27)), 'chord-whole-diameter', `Use 2r − h = ${D27 - LEDGE}.`)],
    hints: H(`x² = ${LEDGE} × ${D27 - LEDGE}.`, `${S(LEDGE * (D27 - LEDGE))}.`, '√.'), solution: `√${S(LEDGE * (D27 - LEDGE))} ≈ ${R(x27.value, 1)} → ${R(x27.value)} mm.` }),
  'ts-ledge-compare': (() => { const big = x29.value > x27.value ? 'the 29er' : x27.value > x29.value ? 'the 27.5' : 'the same'; return choice('Which wheel meets the edge farther ahead, so its path up the edge is less steep?', big,
    ['the 29er', 'the 27.5', 'the same'].filter(o => o !== big).map(o => [o, 'ledge-compare', 'The bigger radius gives the bigger x.']),
    { ideas: ['secant-angles-segments'], level: 'intermediate', hints: H(`Compare ${R(x29.value)} and ${R(x27.value)}.`, 'Farther ahead.', 'Less steep.'), solution: `${R(x29.value)} > ${R(x27.value)}: the 29er, about ${R(x29.value - x27.value)} mm farther. That’s BikeRadar’s “angle of curve”, in numbers.` }); })(),
  'ts-chords-angle': num(chordsAngle(arcBetween(HOLES, 0, 4), arcBetween(HOLES, 12, 20)), { ideas: ['secant-angles-segments'], level: 'intermediate', unit: '°', prompt: 'On the rim template, chords 0–12 and 4–20 cross inside the circle. What angle do they make, facing the arc from hole 0 to hole 4?',
    traps: [trap(arcBetween(HOLES, 0, 4).add(arcBetween(HOLES, 12, 20)), 'chord-angle-not-halved', 'Halve the sum.'), trap(secantsAngle(arcBetween(HOLES, 12, 20), arcBetween(HOLES, 0, 4)), 'outside-rule-inside', 'Inside the circle, add the arcs; the difference is for outside.')],
    hints: H('Half the sum of the two arcs.', 'The arc from hole 0 to hole 4 is 45°; from hole 12 to hole 20, 90°.', '½(45 + 90).'), solution: `½(45 + 90) = ${S(chordsAngle(45, 90))}°.` }),
  'ts-secant-out': num(secantsAngle(135, 45), { ideas: ['secant-angles-segments'], level: 'advanced', unit: '°', prompt: 'Two secants from an outside point cut arcs of 135° (far) and 45° (near). The angle between them?',
    traps: [trap(135 - 45, 'inside-rule-outside', 'Outside the circle, halve the difference: ½ × 90.'), trap(135 + 45, 'inside-rule-outside', 'Outside, subtract the arcs.')],
    hints: H('Outside: half the difference.', '135 − 45 = 90.', 'Half.'), solution: `½(135 − 45) = ${S(secantsAngle(135, 45))}°.` }),
  'kc-ts-1': num(hypotenuse(5, 12).coef, { ideas: ['tangent-segments'], level: 'beginner', prompt: 'A circle has radius 5. A tangent from P is 12 long. How far is P from the centre?',
    traps: [trap(17, 'added-lengths', 'Use the Pythagorean theorem.'), trap(7, 'no-right-angle', 'Use the Pythagorean theorem.')], hints: H('Right angle at the contact point.', '5² + 12².', '√169.'), solution: `√(25 + 144) = ${S(hypotenuse(5, 12).coef)}.` }),
  'kc-ts-2': choice('Two tangents from P: one is 15 long. The other?', '15', [['30', 'tangents-unequal', 'They’re equal, not doubled.']],
    { ideas: ['tangent-segments'], level: 'beginner', hints: H('Tangents from one point.', 'Equal.', '15.'), solution: 'Equal tangent segments: 15.' }),
  'kc-ts-3': num(chordPiece(4, 9, 6), { ideas: ['secant-angles-segments'], level: 'intermediate', prompt: 'Two chords cross. One is cut into 4 and 9. The other has a piece of 6. Its other piece?',
    traps: [trap(chordPiece(9, 6, 4), 'chord-segments-swapped', 'Multiply the first chord’s two pieces: 4 × 9.'), trap(4 + 9 - 6, 'chord-add', 'Multiply, don’t add.')], hints: H('a × b = c × d.', '4 × 9 = 36.', '36 ÷ 6.'), solution: `4 × 9 = 6 × d, so d = ${S(chordPiece(4, 9, 6))}.` })
};
export const WRITTEN_ID = 'ts-write';
export const WRITTEN_SKILLS = { 'ts-write': ['secant-angles-segments'] };
export const TS_IDS = ['p-ts-tangent', 'p-ts-chord'];
export function tangentPractice(n) {
  const T = pick(TS_TANGENTS, n, 7), C = pick(TS_CHORDS, n, 11), t = tangentLength(T.d, T.r), x = chordPiece(C.a, C.b, C.c);
  return arrange({
    brief: `Tangent and chord drills: a point ${T.d} from the centre of a circle of radius ${T.r}, and chords cut into ${C.a} and ${C.b}.`,
    sheet: { ...T, ...C },
    'p-ts-tangent': num(t.coef, { ideas: ['tangent-segments'], level: 'intermediate', unit: 'mm', prompt: `A circle has radius ${T.r} mm. P is ${T.d} mm from its centre. How long is the tangent from P?`,
      traps: [trap(T.d - T.r, 'no-right-angle', 'The tangent is a leg of a right triangle: √(d² − r²).'), trap(T.d + T.r, 'added-lengths', 'Use the Pythagorean theorem, not a sum.')],
      hints: H('The radius meets the tangent at 90°.', `Hypotenuse ${T.d}, leg ${T.r}.`, `√(${T.d}² − ${T.r}²).`), solution: `√(${S(T.d * T.d)} − ${S(T.r * T.r)}) = √${S(T.d * T.d - T.r * T.r)} = ${S(t.coef)} mm.` }),
    'p-ts-chord': num(x, { ideas: ['secant-angles-segments'], level: 'intermediate', prompt: `Two chords cross. One is cut into ${C.a} and ${C.b}. The other has a piece of ${C.c}. Its other piece?`,
      traps: [trap(chordPiece(C.b, C.c, C.a), 'chord-segments-swapped', `Multiply the first chord’s two pieces: ${C.a} × ${C.b}.`), trap(C.a + C.b - C.c, 'chord-add', 'Multiply, don’t add.')],
      hints: H('a × b = c × d.', `${C.a} × ${C.b} = ${C.a * C.b}.`, `${C.a * C.b} ÷ ${C.c}.`), solution: `${C.a} × ${C.b} = ${C.c} × d, so d = ${S(x)}.` })
  }, 'v' + n);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'circumference', n: 1, title: 'Circumference', short: 'Circumference', minutes: '30', focus: 'Circumference', badge: 'Circumference', blurb: 'Rebuild each wheel’s size from its rim and tire, check it against a speed-sensor chart and a rollout, and count the turns on a loop.', graded: Object.keys(L1) },
  { id: 'arcs', n: 2, title: 'Arc Length', short: 'Arc Length', minutes: '30', focus: 'Arc Length', badge: 'Arc Length', blurb: 'Measure the arcs between spoke holes, and how far the bike rolls in part of a turn.', graded: Object.keys(L2) },
  { id: 'angles', n: 3, title: 'Central and Inscribed Angles', short: 'Central and Inscribed Angles', minutes: '30', focus: 'Central and Inscribed Angles', badge: 'Central and Inscribed Angles', blurb: 'Read the angles between spoke holes on the rim template: central, inscribed, and the corners of inscribed shapes.', graded: Object.keys(L3) },
  { id: 'area', n: 4, title: 'Area of Circles', short: 'Area of Circles', minutes: '30', focus: 'Area of Circles', badge: 'Area of Circles', blurb: 'Size the tire’s sidewall band and a sector of it for the shop’s graphic, on both wheels.', graded: Object.keys(L4) },
  { id: 'tangents', n: 5, title: 'Tangents and Secants', short: 'Tangents and Secants', minutes: '30', focus: 'Tangents and Secants', badge: 'Tangents and Secants', blurb: 'The wheel on the floor, against the wall and at a square step: tangents, chords and what “angle of curve” means in numbers.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  circumference: { ids: CF_IDS, questions: circumferencePractice, button: 'Wheels on the bench', note: 'A new wheel to measure and a new rollout to work back from.' },
  arcs: { ids: AL_IDS, questions: arcPractice, button: 'Turn and roll', note: 'A new arc to measure and a new rim to divide.' },
  angles: { ids: CA_IDS, questions: anglePractice, button: 'Template drills', note: 'A new inscribed angle and a new inscribed quadrilateral.' },
  area: { ids: AR_IDS, questions: areaPractice, button: 'Area drills', note: 'A new circle and a new sector.' },
  tangents: { ids: TS_IDS, questions: tangentPractice, button: 'Tangent and chord drills', note: 'A new tangent and a new pair of crossing chords.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-cf-c', 'f-cf-r', 'f-cf-roll', 'f-al-len', 'f-al-measure', 'f-al-app', 'f-ca-central', 'f-ca-ins', 'f-ca-quad', 'f-ar-circle', 'f-ar-sector', 'f-ar-annulus', 'f-ts-tangent', 'f-ts-angle', 'f-ts-chord'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-cf-c': ['find-circumference'], 'f-cf-r': ['find-radius'], 'f-cf-roll': ['rolling-distance'],
  'f-al-len': ['arc-length-degrees'], 'f-al-measure': ['arc-measure'], 'f-al-app': ['arc-applications'],
  'f-ca-central': ['central-angles'], 'f-ca-ins': ['inscribed-angles'], 'f-ca-quad': ['inscribed-polygons'],
  'f-ar-circle': ['circle-area'], 'f-ar-sector': ['sector-area'], 'f-ar-annulus': ['composite-circles'],
  'f-ts-tangent': ['tangent-segments', 'tangent-properties'], 'f-ts-angle': ['tangent-properties'], 'f-ts-chord': ['secant-angles-segments']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
const FINAL_FORM = 'in terms of π or to the nearest';
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), ideas = id => FINAL_SKILLS[id];
  const c = circumference(X.d), [Cr, nr] = X.roll, [ad, at] = X.arc, al = arcLength(ad, at), [gn, gk] = X.gap, gm = q(360).div(gn).mul(gk);
  const [Ct, st] = X.turn, ta = q(360).mul(st).div(Ct), [cn, cj] = X.cen, cen = q(360).div(cn).mul(cj);
  const ca = circleArea(X.circ), [sr, sd] = X.sec, sa = sectorArea(sr, sd), [aR, ar] = X.ann, an = annulusArea(aR, ar);
  const [tr, tdist] = X.tan, tl = tangentLength(tdist, tr), [ch1, ch2, ch3] = X.chord, cp = chordPiece(ch1, ch2, ch3);
  return arrange({
    brief: `Round ${X.id}: a new batch of jobs from the wheel bench, with new numbers. No calculator here: give circle answers in terms of π, or work them out by hand.`,
    round: X,
    'f-cf-c': num(c.value, { ideas: ideas('f-cf-c'), level: 'beginner', place: 'whole', unit: 'mm', pi: X.d, prompt: `A wheel is ${X.d} mm across. Its circumference, ${FINAL_FORM} mm?`,
      traps: [trap(rd(pv(X.d / 2)), 'half-circumference', 'That’s πr. With the diameter, C = πd.'), trap(rd(pv(2 * X.d)), 'c-2pi-d', '2π goes with the radius; with d it’s just π.')],
      hints: H('C = πd.', `d = ${X.d}.`, `${X.d}π.`), solution: `C = ${PT(c)} ≈ ${R(c.value)} mm.` }),
    'f-cf-r': num(q(X.C).div(2), { ideas: ideas('f-cf-r'), level: 'intermediate', unit: 'mm', prompt: `A wheel’s circumference is ${X.C}π mm. Its radius, in mm?`,
      traps: [trap(X.C, 'd-vs-r', `That’s the diameter: ${X.C}π = πd. Halve it.`), trap(rd(X.C * Math.PI / 2, 1), 'kept-pi', `${X.C}π = 2πr, so the π cancels: r = ${X.C} ÷ 2.`)],
      hints: H('C = 2πr.', `${X.C}π = 2πr.`, `r = ${X.C} ÷ 2.`), solution: `${X.C}π = 2πr, so r = ${X.C} ÷ 2 = ${S(q(X.C).div(2))} mm.` }),
    'f-cf-roll': num(q(Cr * nr).div(MM_PER_M), { ideas: ideas('f-cf-roll'), level: 'intermediate', unit: 'm', prompt: `A wheel rolls ${S(Cr)} mm per turn. How far does it go in ${S(nr)} turns, in metres?`,
      traps: [trap(q(Cr * nr).div(2 * MM_PER_M), 'half-circumference', 'One turn rolls the whole circumference.'), trap(Cr * nr, 'turns-units', 'That’s mm. ÷ 1,000 for metres.')],
      hints: H('Turns × distance per turn.', `${S(Cr)} × ${S(nr)} mm.`, '÷ 1,000.'), solution: `${S(Cr)} × ${S(nr)} = ${S(Cr * nr)} mm = ${S(q(Cr * nr).div(MM_PER_M))} m.` }),
    'f-al-len': num(al.value, { ideas: ideas('f-al-len'), level: 'intermediate', place: 'whole', unit: 'mm', pi: al.coef, prompt: `On a circle ${ad} mm across, how long is a ${at}° arc, ${FINAL_FORM} mm?`,
      traps: [trap(rd(arcLength(ad, 2 * at).value), 'semicircle-180', 'A full turn is 360°: divide by 360.'), trap(rd(arcLength(ad / 2, at).value), 'half-circumference', 'Use the diameter with π.')],
      hints: H(`(${at} ÷ 360) × πd.`, `${S(q(at).div(360))} × ${ad}π.`, `${PT(al)}.`), solution: `(${at} ÷ 360) × ${ad}π = ${PT(al)} ≈ ${R(al.value)} mm.` }),
    'f-al-measure': num(gm, { ideas: ideas('f-al-measure'), level: 'beginner', unit: '°', prompt: `A rim has ${gn} evenly spaced holes. What’s the measure of an arc spanning ${gk} gaps, in degrees?`,
      traps: [trap(q(180).div(gn).mul(gk), 'semicircle-180', 'A whole circle is 360°.'), trap(gk, 'count-not-degrees', 'That’s the number of gaps. × the angle per gap.')],
      hints: H(`One gap is 360 ÷ ${gn}.`, `${S(q(360).div(gn))}°.`, `× ${gk}.`), solution: `${gk} × ${S(q(360).div(gn))} = ${S(gm)}°.` }),
    'f-al-app': num(ta, { ideas: ideas('f-al-app'), level: 'intermediate', unit: '°', prompt: `A wheel rolls ${S(Ct)} mm per turn. It rolls ${S(st)} mm. Through what angle does it turn, in degrees?`,
      traps: [trap(q(180).mul(st).div(Ct), 'semicircle-180', 'A full turn is 360°.'), trap(rd(st / Ct, 2), 'turns-not-degrees', 'That’s the fraction of a turn. × 360 for degrees.')],
      hints: H(`${S(st)} out of ${S(Ct)} mm per turn.`, `That fraction of 360°.`, `360 × ${S(st)} ÷ ${S(Ct)}.`), solution: `360 × ${S(st)} ÷ ${S(Ct)} = ${S(ta)}°.` }),
    'f-ca-central': num(cen, { ideas: ideas('f-ca-central'), level: 'beginner', unit: '°', prompt: `A rim has ${cn} evenly spaced holes. What’s the central angle between hole 0 and hole ${cj} (clockwise)?`,
      traps: [trap(cj, 'count-not-degrees', 'That’s the number of gaps. Gaps × the angle per gap.'), trap(q(360).sub(cen), 'minor-major', 'Clockwise from 0 to ' + cj + ' is the short way.')],
      hints: H('A central angle equals its arc.', `${cj} gaps of ${S(q(360).div(cn))}°.`, `${cj} × ${S(q(360).div(cn))}.`), solution: `${cj} × ${S(q(360).div(cn))} = ${S(cen)}°.` }),
    'f-ca-ins': num(q(X.insArc).div(2), { ideas: ideas('f-ca-ins'), level: 'intermediate', unit: '°', prompt: `An inscribed angle intercepts a ${X.insArc}° arc. Its measure?`,
      traps: [trap(X.insArc, 'inscribed-equals-arc', 'An inscribed angle is half its arc.'), trap(2 * X.insArc, 'inscribed-double', 'Halve, don’t double.')], hints: H('Half the arc.', `${X.insArc} ÷ 2.`, 'Degrees.'), solution: `½ × ${X.insArc} = ${S(q(X.insArc).div(2))}°.` }),
    'f-ca-quad': num(oppositeInscribed(X.quad), { ideas: ideas('f-ca-quad'), level: 'intermediate', unit: '°', prompt: `An inscribed quadrilateral has a ${X.quad}° angle. The angle opposite it?`,
      traps: [trap(X.quad, 'opposite-equal', 'Opposite angles add to 180°; they aren’t equal.'), trap(360 - X.quad, 'opposite-360', 'They add to 180°, not 360°.')], hints: H('Opposite angles add to 180°.', `180 − ${X.quad}.`, 'Degrees.'), solution: `180 − ${X.quad} = ${S(oppositeInscribed(X.quad))}°.` }),
    'f-ar-circle': num(ca.value, { ideas: ideas('f-ar-circle'), level: 'beginner', place: 'whole', unit: 'cm²', pi: ca.coef, prompt: `A circle has radius ${X.circ} cm. Its area, ${FINAL_FORM} cm²?`,
      traps: [trap(rd(pv(2 * X.circ)), 'c-for-area', 'That’s the circumference, 2πr. Area is πr².'), trap(rd(pv(4 * X.circ * X.circ)), 'd-for-r-area', 'Square the radius, not the diameter.')],
      hints: H('A = πr².', `${X.circ}² = ${X.circ * X.circ}.`, `${PT(ca)}.`), solution: `${PT(ca)} ≈ ${R(ca.value)} cm².` }),
    'f-ar-sector': num(sa.value, { ideas: ideas('f-ar-sector'), level: 'intermediate', place: 'whole', unit: 'cm²', pi: sa.coef, prompt: `A ${sd}° sector of a circle of radius ${sr} cm. Its area, ${FINAL_FORM} cm²?`,
      traps: [trap(rd(sectorArea(sr, 2 * sd).value), 'semicircle-180', 'Divide by 360: a full turn is 360°.'), trap(rd(arcLength(2 * sr, sd).value, 1), 'c-for-area', 'That’s the arc length. A sector’s area uses πr².')],
      hints: H(`(${sd} ÷ 360) × πr².`, `${sr}² = ${sr * sr}.`, `${PT(sa)}.`), solution: `(${sd} ÷ 360) × ${sr * sr}π = ${PT(sa)} ≈ ${R(sa.value)} cm².` }),
    'f-ar-annulus': num(an.value, { ideas: ideas('f-ar-annulus'), level: 'intermediate', place: 'whole', unit: 'cm²', pi: an.coef, prompt: `A band between circles of radius ${aR} and ${ar} cm. Its area, ${FINAL_FORM} cm²?`,
      traps: [trap(rd(pv((aR - ar) ** 2), 1), 'annulus-difference-first', `Square each radius first: ${aR}² − ${ar}².`), trap(rd(pv(aR * aR), 1), 'whole-not-part', 'Take away the inside circle.')],
      hints: H('π(R² − r²).', `${aR * aR} − ${ar * ar}.`, `${PT(an)}.`), solution: `π(${aR * aR} − ${ar * ar}) = ${PT(an)} ≈ ${R(an.value)} cm².` }),
    'f-ts-tangent': num(tl.coef, { ideas: ideas('f-ts-tangent'), level: 'intermediate', unit: 'mm', prompt: `A circle has radius ${tr} mm. P is ${tdist} mm from its centre. How long is the tangent from P?`,
      traps: [trap(tdist - tr, 'no-right-angle', 'Right triangle: √(d² − r²).'), trap(tdist + tr, 'added-lengths', 'Use a² + b² = c².')],
      hints: H('The radius meets the tangent at 90°.', `Hypotenuse ${tdist}, leg ${tr}.`, `√(${tdist}² − ${tr}²).`), solution: `√(${S(tdist * tdist)} − ${S(tr * tr)}) = √${S(tdist * tdist - tr * tr)} = ${S(tl.coef)} mm.` }),
    'f-ts-angle': num(tangentsCentral(X.tanAng), { ideas: ideas('f-ts-angle'), level: 'intermediate', unit: '°', prompt: `Two tangents from a point meet at ${X.tanAng}°. The central angle between the contact points?`,
      traps: [trap(X.tanAng, 'tangent-angle-same', 'They add to 180°.'), trap(90 - X.tanAng, 'tangent-angle-complement', 'Supplementary, not complementary.')], hints: H('Two right angles at the contact points.', 'The four angles add to 360°.', `180 − ${X.tanAng}.`), solution: `180 − ${X.tanAng} = ${S(tangentsCentral(X.tanAng))}°.` }),
    'f-ts-chord': num(cp, { ideas: ideas('f-ts-chord'), level: 'intermediate', prompt: `Two chords cross. One is cut into ${ch1} and ${ch2}. The other has a piece of ${ch3}. Its other piece?`,
      traps: [trap(rd(chordPiece(ch2, ch3, ch1), 2), 'chord-segments-swapped', `The two pieces of one chord multiply: ${ch1} × ${ch2}.`), trap(ch1 + ch2 - ch3, 'chord-add', 'a × b = c × d.')],
      hints: H('a × b = c × d.', `${ch1} × ${ch2} = ${ch1 * ch2}.`, `${ch1 * ch2} ÷ ${ch3}.`), solution: `${ch1} × ${ch2} = ${ch3} × d, so d = ${S(cp)}.` })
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

// Quad Sheet: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Points are typed as two numbers, x and y, and a
// wrong point is read as a whole (the kit's comboTraps). Practice sheets and
// the final's rounds are built from the same functions with new numbers.
// Levels: Beginner, Intermediate, Advanced. The tests
// (scripts/test-quad-sheet.mjs) recompute every value. Pure; no DOM.

import { Frac, q, S, r1, r2, pt, vec, FR, SCALE, POCKET_SCALE, ALASKA, MILE, IN_PER_FT, FT_PER_IN, POCKET_FT_PER_IN, ftPerIn, toFt, toMap, toMiles, WINDOW, PAGE, PTS, TRAIL, PQ, QR, PR, LOOP, MIDDLE, ANGLE_P, LOOP_AREA,
  KNOB_LOOP, SPUR_LOOP, MAIN_LOOP, splitOther, isParallel, ratios, similar, K, MOVE, pocket, POCKET, FIT_K, STRETCH, KNOB_FT, RIDGE, RIDGE_VOL, BOARD, EXAGGERATION, scaled, CONTOUR_FT,
  PRACTICE_COUNT, QUARTERS, POCKET_FEET, REVERSE_FEET, SPLITS, MISSING, TESTS, SIDE_NAMES, AREA_SHEETS, VOLUME_SHEETS, pick, ROUNDS, translate, dilate } from './model.js';
import { speakNotation } from '../../lesson-kit/triangles.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
const N = v => Number(q(v));
const EXACT = 1e-6;
const opt = (id, text, correct, code, feedback) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: null });
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
// A two-option question in a fixed order (yes before no): rounds whose answers alternate put the right option in alternating places (B7).
const pair = (prompt, first, second, firstRight, code, feedback, o) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: true,
  options: [opt('a', first, firstRight, code, feedback), opt('b', second, !firstRight, code, feedback)], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: N(value), code, message });
// Rounded answers: A7's accepted ranges are inclusive (2.25–2.35 for 2.3, 0.215–0.225 for 0.22), so the half-step gets a hair of slack for floating point.
const TENTH = 0.05 + 1e-9, HUNDREDTH = 0.005 + 1e-9;
const num = (answer, o) => ({ type: 'number', tolerance: EXACT, ...o, answer: N(answer) });
const fields = (fs, o) => ({ type: 'fields', ...o, combos: undefined, comboTraps: (o.combos || []).map(c => ({ ...c, values: Object.fromEntries(Object.entries(c.values).map(([k, v]) => [k, N(v)])) })),
  fields: fs.map(f => ({ tolerance: EXACT, traps: [], ...f, answer: N(f.answer) })) });
// A point typed as x and y; traps: [{ p, code, message }].
const point = (P, o) => fields([{ id: 'x', label: 'x', answer: P[0] }, { id: 'y', label: 'y', answer: P[1] }], { ...o, traps: undefined, combos: (o.traps || []).map(t => ({ values: { x: t.p[0], y: t.p[1] }, code: t.code, message: t.message })) });
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id;
    x.speak = speakNotation;
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}
const sides = a => a.map(S).join(', ');

// ---------------------------------------------------------------- ideas = the unit's 12 skills (spec A2)
export const TOPICS = {
  'geo.scale-drawings': ['read-scale', 'make-scale-drawing', 'map-distances'],
  'geo.proportional-reasoning': ['set-up-proportions', 'side-splitter', 'proportion-applications'],
  'geo.similar-figures': ['test-similarity', 'missing-measures', 'similarity-transformations'],
  'geo.scale-factors': ['find-scale-factor', 'perimeter-area-ratios', 'volume-ratios']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'read-scale': 'Reading a map scale', 'make-scale-drawing': 'Making a scale drawing', 'map-distances': 'Distances on maps',
  'set-up-proportions': 'Setting up proportions', 'side-splitter': 'The triangle proportionality theorem', 'proportion-applications': 'Proportions in map problems',
  'test-similarity': 'Deciding whether figures are similar', 'missing-measures': 'Missing sides and angles', 'similarity-transformations': 'Similarity transformations',
  'find-scale-factor': 'Finding a scale factor', 'perimeter-area-ratios': 'Perimeter and area ratios', 'volume-ratios': 'Volume ratios'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'scale', name: 'Scale Drawings', ideas: TOPICS['geo.scale-drawings'] },
  { id: 'proportion', name: 'Proportional Reasoning', ideas: TOPICS['geo.proportional-reasoning'] },
  { id: 'similar', name: 'Similar Figures', ideas: TOPICS['geo.similar-figures'] },
  { id: 'factors', name: 'Scale Factors', ideas: TOPICS['geo.scale-factors'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'units-not-converted': 'Leaves an answer in inches (or feet) when the prompt asks for another unit', 'divide-not-multiply': 'Divides by the map length instead of multiplying',
  'scale-inverted': 'Multiplies going ground → map (or divides going map → ground)', 'scale-direction': 'Uses the wrong map’s scale, or thinks a bigger drawing has a bigger scale number',
  'ratio-vs-words': 'Confuses the ratio 1:12,000 with “1 in = 1,000 ft”', 'copied-length': 'Keeps the old length on a redrawn map', 'scale-detail': 'Thinks a bigger scale number shows more detail',
  'added-legs': 'Adds the legs for a diagonal', 'no-root': 'Stops at c²', 'loop-missing-leg': 'Leaves a leg out of a loop', 'miles-feet': 'Divides by 1,000 for miles',
  'proportion-upside-down': 'Flips one side of a proportion', 'scale-not-uniform': 'Thinks the scale depends on the trail', 'half-missed': 'Uses the whole contour interval',
  'ss-inverted': 'Flips one ratio in the side-splitter', 'ss-part-whole': 'Mixes a part with a whole side', 'converse-ratio': 'Calls a connector parallel (or not) without equal ratios',
  'missed-step': 'Does only the dilation or only the translation', 'order-matters': 'Thinks the order of dilation and translation doesn’t matter', 'translation-only': 'Thinks a translation can change size',
  'k-inverted': 'Uses old ÷ new for k, or divides by k', 'add-not-multiply': 'Adds or subtracts instead of multiplying by k', 'angle-scaled': 'Scales an angle',
  'ratio-check': 'Decides without dividing every pair', 'one-ratio-only': 'Stops when two pairs match', 'congruent-not-similar': 'Confuses similar with congruent', 'same-size-only': 'Expects equal sides for similarity',
  'fit-not-similar': 'Thinks two rectangles are similar because one fits the other', 'fit-wrong-side': 'Takes the larger of the two fitting factors', 'stretch-is-similar': 'Thinks a one-direction stretch keeps similarity',
  'perimeter-k-squared': 'Squares k for a perimeter', 'k-not-squared': 'Uses k for an area', 'area-units-squared': 'Converts square units with the linear factor', 'cubed-for-area': 'Uses k³ for an area',
  'area-unchanged': 'Thinks areas don’t change on a bigger map', 'prism-half': 'Forgets the ½ in a triangle’s area', 'prism-third': 'Uses the pyramid’s ⅓ for a prism',
  'k-not-cubed': 'Uses k for a volume', 'k-squared-for-volume': 'Uses k² for a volume', 'cube-root': 'Takes a square root for k from a volume ratio'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  units: { label: 'Units and conversions', codes: ['units-not-converted', 'miles-feet', 'area-units-squared', 'ratio-vs-words', 'sign'] },
  direction: { label: 'Scale direction', codes: ['divide-not-multiply', 'scale-inverted', 'scale-direction', 'copied-length', 'scale-detail', 'scale-not-uniform'] },
  distances: { label: 'Distances and loops', codes: ['added-legs', 'no-root', 'loop-missing-leg'] },
  proportions: { label: 'Proportions and the side-splitter', codes: ['proportion-upside-down', 'half-missed', 'ss-inverted', 'ss-part-whole', 'converse-ratio'] },
  similarity: { label: 'Similarity and transformations', codes: ['missed-step', 'order-matters', 'translation-only', 'angle-scaled', 'ratio-check', 'one-ratio-only', 'congruent-not-similar', 'same-size-only', 'fit-not-similar', 'fit-wrong-side', 'stretch-is-similar', 'add-not-multiply'] },
  factors: { label: 'Scale factors for area and volume', codes: ['k-inverted', 'perimeter-k-squared', 'k-not-squared', 'cubed-for-area', 'area-unchanged', 'prism-half', 'prism-third', 'k-not-cubed', 'k-squared-for-volume', 'cube-root'] }
};

const P = PTS.P, Qp = PTS.Q, R = PTS.R, { PS, SQ, PU, UR, SU } = MIDDLE;
const FT = S(FT_PER_IN), creekFt = toFt(PQ), travFt = toFt(QR), loopFt = toFt(LOOP);

// ================================================================ Lesson 1: Read the Sheet
const L1 = {
  'sd-scale-ft': num(FT_PER_IN, { ideas: ['read-scale'], level: 'beginner', unit: 'ft', prompt: `The sheet’s scale is 1:${S(SCALE)}. 1 inch on the sheet is how many feet on the ground?`,
    traps: [trap(SCALE, 'units-not-converted', 'That’s inches. 12 inches make a foot.')],
    hints: H(`1:${S(SCALE)} compares inches with inches.`, `${S(SCALE)} inches.`, 'Divide by 12 for feet.'), solution: `${S(SCALE)} in ÷ 12 = ${FT} ft (USGS).` }),
  'sd-creek': num(creekFt, { ideas: ['read-scale', 'map-distances'], level: 'beginner', unit: 'ft', prompt: `Creek Climb measures ${S(PQ)} in on the sheet. How long is it on the ground, in feet?`,
    traps: [trap(PQ.mul(SCALE), 'units-not-converted', `${S(PQ)} × ${S(SCALE)} is inches; use ${FT} ft per inch.`), trap(r1(FT_PER_IN.div(PQ)), 'divide-not-multiply', 'More map inches means more feet: multiply.')],
    hints: H(`1 in = ${FT} ft.`, `${S(PQ)} inches.`, `${S(PQ)} × ${FT}.`), solution: `${S(PQ)} × ${FT} = ${S(creekFt)} ft.` }),
  'sd-traverse': num(travFt, { ideas: ['map-distances'], level: 'beginner', unit: 'ft', prompt: `Ridge Traverse is ${S(QR)} in on the sheet. Ground length in feet?`,
    traps: [trap(QR.mul(SCALE), 'units-not-converted', `Feet, not inches: ${FT} ft per map inch.`)],
    hints: H('Same scale.', `${S(QR)} inches.`, `${S(QR)} × ${FT}.`), solution: `${S(QR)} × ${FT} = ${S(travFt)} ft.` }),
  'sd-diagonal': num(PR, { ideas: ['map-distances'], level: 'intermediate', unit: 'in', prompt: `Return Run goes straight from P${pt(P)} to R${pt(R)}. Creek Climb (${S(PQ)} in, north) and Ridge Traverse (${S(QR)} in, east) meet at a right angle. How long is Return Run on the sheet, in inches?`,
    traps: [trap(PQ.add(QR), 'added-legs', 'The diagonal is shorter than the two legs together: use a² + b² = c².'), trap(PQ.mul(PQ).add(QR.mul(QR)), 'no-root', 'That’s c². Take the square root.')],
    hints: H('It’s the hypotenuse.', `Legs ${S(PQ)} and ${S(QR)}.`, `√(${S(PQ)}² + ${S(QR)}²).`), solution: `√(${S(PQ.mul(PQ))} + ${S(QR.mul(QR))}) = √${S(PQ.mul(PQ).add(QR.mul(QR)))} = ${S(PR)} in (a 3-4-5 shape).` }),
  'sd-diagonal-ft': num(toFt(PR), { ideas: ['map-distances'], level: 'intermediate', unit: 'ft', prompt: 'So how long is Return Run on the ground, in feet?',
    traps: [trap(toFt(PQ.add(QR)), 'added-legs', `Return Run is the diagonal, ${S(PR)} in, not ${S(PQ)} + ${S(QR)}.`)],
    hints: H(`${S(PR)} in.`, `× ${FT}.`, 'Feet.'), solution: `${S(PR)} × ${FT} = ${S(toFt(PR))} ft.` }),
  'sd-loop-ft': num(loopFt, { ideas: ['map-distances'], level: 'intermediate', unit: 'ft', prompt: 'The loop is Creek Climb, Ridge Traverse and Return Run. How long is it on the ground, in feet?',
    traps: [trap(toFt(PQ.add(QR)), 'loop-missing-leg', 'A loop comes back to the start: include Return Run.')],
    hints: H('Add the three map lengths.', `${S(PQ)} + ${S(QR)} + ${S(PR)} = ${S(LOOP)} in.`, `× ${FT}.`), solution: `${S(LOOP)} × ${FT} = ${S(loopFt)} ft (or ${S(creekFt)} + ${S(travFt)} + ${S(toFt(PR))}).` }),
  'sd-loop-mi': num(r1(toMiles(loopFt)), { ideas: ['map-distances'], level: 'intermediate', unit: 'mi', tolerance: TENTH, prompt: `And in miles, to the nearest 0.1? (${S(MILE)} ft = 1 mi)`,
    traps: [trap(loopFt.div(1000), 'miles-feet', `A mile is ${S(MILE)} ft, not 1,000.`)],
    hints: H(`Feet ÷ ${S(MILE)}.`, `${S(loopFt)} ÷ ${S(MILE)}.`, `≈ ${r2(toMiles(loopFt))}.`), solution: `${S(loopFt)} ÷ ${S(MILE)} ≈ ${r2(toMiles(loopFt))} → ${r1(toMiles(loopFt))} mi.` }),
  'sd-mile-map': num(toMap(MILE), { ideas: ['read-scale'], level: 'advanced', unit: 'in', prompt: 'How long is one mile on the sheet, in inches?',
    traps: [trap(r2(FT_PER_IN.div(MILE)), 'scale-inverted', `Feet ÷ feet-per-inch gives inches: ${S(MILE)} ÷ ${FT}.`)],
    hints: H(`One mile is ${S(MILE)} ft.`, `Each map inch is ${FT} ft.`, `${S(MILE)} ÷ ${FT}.`), solution: `${S(MILE)} ÷ ${FT} = ${S(toMap(MILE))} in.` }),
  'sd-plan': num(toMap(1500), { ideas: ['make-scale-drawing'], level: 'intermediate', unit: 'in', prompt: 'The alliance plans a 1,500-ft trail. How long should it be drawn on the sheet, in inches?',
    traps: [trap(q(1500).mul(FT_PER_IN), 'scale-inverted', `Going from the ground to the map, divide by ${FT}.`)],
    hints: H('Ground → map: divide.', `${FT} ft per inch.`, `1,500 ÷ ${FT}.`), solution: `1,500 ÷ ${FT} = ${S(toMap(1500))} in.` }),
  'sd-redraw-scale': num(q(SCALE).div(K), { ideas: ['make-scale-drawing'], level: 'intermediate', prompt: 'Mara wants the map redrawn twice as big. What’s the new scale, 1 : ?',
    traps: [trap(q(SCALE).mul(K), 'scale-direction', 'A bigger drawing has a smaller scale number.'), trap(POCKET_FT_PER_IN, 'ratio-vs-words', `1:${S(POCKET_SCALE)} compares inches with inches; 1 in = ${S(POCKET_FT_PER_IN)} ft is the same scale in words.`)],
    hints: H('Each ground inch now gets twice the paper.', '1 in of paper covers half as much ground.', `${S(SCALE)} ÷ 2.`), solution: `${S(SCALE)} ÷ 2 = ${S(POCKET_SCALE)}, so 1:${S(POCKET_SCALE)} (1 in = ${S(POCKET_FT_PER_IN)} ft).` }),
  'sd-redraw-creek': num(toMap(creekFt, POCKET_SCALE), { ideas: ['make-scale-drawing'], level: 'beginner', unit: 'in', prompt: `At 1:${S(POCKET_SCALE)}, how long is Creek Climb (${S(creekFt)} ft) on the new map, in inches?`,
    traps: [trap(toMap(creekFt, SCALE * 2), 'scale-direction', 'The new map is bigger, so the line is longer.'), trap(PQ, 'copied-length', 'That’s the old map’s length; the new one is twice as big.')],
    hints: H(`1 in = ${S(POCKET_FT_PER_IN)} ft now.`, `${S(creekFt)} ÷ ${S(POCKET_FT_PER_IN)}.`, `Or double ${S(PQ)} in.`), solution: `${S(creekFt)} ÷ ${S(POCKET_FT_PER_IN)} = ${S(toMap(creekFt, POCKET_SCALE))} in (twice ${S(PQ)}).` }),
  'sd-redraw-point': point(dilate(R, K), { ideas: ['make-scale-drawing'], level: 'intermediate', prompt: `On the twice-as-big drawing (measured from the same corner O), where does Ash Saddle R${pt(R)} go?`,
    traps: [{ p: R, code: 'copied-length', message: 'Twice as big moves every point twice as far from O.' }, { p: dilate(R, q(1, 2)), code: 'scale-direction', message: 'Bigger, not smaller: multiply by 2.' }],
    hints: H('Twice as big: both coordinates × 2.', `${S(R[0])} × 2.`, `${S(R[1])} × 2.`), solution: `(${S(R[0])} × 2, ${S(R[1])} × 2) = ${pt(dilate(R, K))}.` }),
  'sd-detail': choice('Which map shows more detail of Cinder Ridge?', `a 1:${S(SCALE)} sheet`, [['a 1:100,000 map', 'scale-detail', 'A bigger number after the colon means a smaller scale: less paper for the same ground.'], ['a 1:250,000 map', 'scale-detail', 'A bigger number after the colon means a smaller scale: less paper for the same ground.'], ['all the same', 'scale-detail', 'A bigger number after the colon means a smaller scale: less paper for the same ground.']],
    { ideas: ['read-scale'], level: 'beginner', hints: H('Which gives the ridge the most paper?', `1/${S(SCALE)} is the biggest fraction.`, '“The larger the map scale, the more detail shown.”'), solution: `1/${S(SCALE)} is the largest scale, and “the larger the map scale, the more detail shown” (USGS).` }),
  'sd-alaska': num(ftPerIn(ALASKA), { ideas: ['read-scale'], level: 'advanced', unit: 'ft', prompt: `Alaska’s primary scale is 1:${S(ALASKA)} (USGS). 1 inch is how many feet?`,
    traps: [trap(ALASKA, 'units-not-converted', 'That’s inches. Divide by 12.')],
    hints: H(`${S(ALASKA)} inches.`, '÷ 12.', 'Recognise the number.'), solution: `${S(ALASKA)} ÷ 12 = ${S(ftPerIn(ALASKA))} ft: 1 inch represents 1 mile (USGS).` }),
  'kc-sd-1': num(toFt(3.25), { ideas: ['map-distances'], level: 'beginner', unit: 'ft', prompt: 'A trail is 3.25 in on the sheet. Ground length in feet?',
    traps: [trap(q(3.25).mul(SCALE), 'units-not-converted', `${FT} ft per inch, not ${S(SCALE)}.`)], hints: H(`× ${FT}.`, `3.25 × ${FT}.`, 'Feet.'), solution: `3.25 × ${FT} = ${S(toFt(3.25))} ft.` }),
  'kc-sd-2': num(toMap(4500), { ideas: ['make-scale-drawing'], level: 'beginner', unit: 'in', prompt: 'A 4,500-ft trail is drawn on the sheet. How many inches?',
    traps: [trap(q(4500).mul(FT_PER_IN), 'scale-inverted', 'Divide to go from the ground to the map.')], hints: H('Ground → map.', `÷ ${FT}.`, `4,500 ÷ ${FT}.`), solution: `4,500 ÷ ${FT} = ${S(toMap(4500))} in.` }),
  'kc-sd-3': num(toFt(2.5, POCKET_SCALE), { ideas: ['read-scale', 'map-distances'], level: 'intermediate', unit: 'ft', prompt: `On the 1:${S(POCKET_SCALE)} map a trail measures 2.5 in. Ground length in feet?`,
    traps: [trap(toFt(2.5), 'scale-direction', `That’s the 1:${S(SCALE)} scale. This map is 1:${S(POCKET_SCALE)}.`)],
    hints: H(`1:${S(POCKET_SCALE)} → 1 in = ${S(POCKET_FT_PER_IN)} ft.`, `2.5 × ${S(POCKET_FT_PER_IN)}.`, 'Feet.'), solution: `${S(POCKET_SCALE)} ÷ 12 = ${S(POCKET_FT_PER_IN)} ft per inch; 2.5 × ${S(POCKET_FT_PER_IN)} = ${S(toFt(2.5, POCKET_SCALE))} ft.` })
};
export const SHEET_IDS = ['p-sd-real', 'p-sd-pocket'];
export function sheetPractice(n) {
  const L = pick(QUARTERS, n, 7), D = pick(POCKET_FEET, n, 11), a = toFt(L), b = toMap(D, POCKET_SCALE);
  return arrange({
    brief: `More trails on the sheet: a ${S(L)}-in segment, and a ${S(D)}-ft trail for the pocket map.`,
    sheet: { L, D },
    'p-sd-real': num(a, { ideas: ['read-scale', 'map-distances'], level: 'beginner', unit: 'ft', prompt: `A trail segment measures ${S(L)} in on the 1:${S(SCALE)} sheet. How long is it on the ground, in feet?`,
      traps: [trap(L.mul(SCALE), 'units-not-converted', `That’s inches. Use ${FT} ft per map inch.`), trap(r1(FT_PER_IN.div(L)), 'divide-not-multiply', 'More map inches means more feet: multiply.')],
      hints: H(`1 in = ${FT} ft.`, `${S(L)} × ${FT}.`, 'Feet.'), solution: `${S(L)} × ${FT} = ${S(a)} ft.` }),
    'p-sd-pocket': num(b, { ideas: ['make-scale-drawing', 'map-distances'], level: 'intermediate', unit: 'in', prompt: `How long is a ${S(D)}-ft trail on the 1:${S(POCKET_SCALE)} pocket map, in inches?`,
      traps: [trap(toMap(D), 'scale-direction', `That’s the 1:${S(SCALE)} sheet. The pocket map has ${S(POCKET_FT_PER_IN)} ft per inch.`), trap(q(D).div(4000), 'scale-direction', 'The pocket map is bigger than the sheet, not smaller.')],
      hints: H(`1:${S(POCKET_SCALE)} → 1 in = ${S(POCKET_FT_PER_IN)} ft.`, 'Ground → map: divide.', `${S(D)} ÷ ${S(POCKET_FT_PER_IN)}.`), solution: `${S(D)} ÷ ${S(POCKET_FT_PER_IN)} = ${S(b)} in.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Set Up the Proportion
const inv = PU.mul(PS).div(SQ);
const L2 = {
  'pr-setup': choice(`A segment is 1.75 in on the sheet. Which proportion gives its ground length g, in feet?`, `1/${FT} = 1.75/g`,
    [[`1/${FT} = g/1.75`, 'proportion-upside-down', 'Keep map over ground on both sides.'], [`1/${S(SCALE)} = 1.75/g`, 'units-not-converted', `With ${S(SCALE)}, g comes out in inches, not feet.`], [`g = 1.75 ÷ ${S(SCALE)} × 12`, 'scale-inverted', 'Map to ground multiplies.']],
    { ideas: ['set-up-proportions'], level: 'beginner', hints: H('Map over ground on both sides.', 'Feet with feet.', `1 in : ${FT} ft.`), solution: `Inches over feet on both sides: 1/${FT} = 1.75/g, so g = ${S(toFt(1.75))} ft.` }),
  'pr-solve-in': num(q(1.75).mul(SCALE), { ideas: ['set-up-proportions'], level: 'beginner', unit: 'in', prompt: `Solve 1/${S(SCALE)} = 1.75/g for g, in inches.`,
    traps: [trap(Math.round(1.75 / SCALE * 1e6) / 1e6, 'proportion-upside-down', 'g is on the ground side: it’s big.')],
    hints: H('Cross-multiply.', `g = 1.75 × ${S(SCALE)}.`, 'Multiply.'), solution: `g = 1.75 × ${S(SCALE)} = ${S(q(1.75).mul(SCALE))} in.` }),
  'pr-solve-ft': num(q(1.75).mul(SCALE).div(IN_PER_FT), { ideas: ['set-up-proportions', 'proportion-applications'], level: 'beginner', unit: 'ft', prompt: `Write ${S(q(1.75).mul(SCALE))} in as feet.`,
    traps: [trap(q(1.75).mul(SCALE), 'units-not-converted', 'Divide by 12 for feet.')],
    hints: H('12 in per foot.', `${S(q(1.75).mul(SCALE))} ÷ 12.`, 'Divide.'), solution: `${S(q(1.75).mul(SCALE))} ÷ 12 = ${S(toFt(1.75))} ft (and 1.75 × ${FT} = ${S(toFt(1.75))} ✓).` }),
  'pr-why-same': choice('Why does the one scale work for every trail on the sheet?', 'the map is a scale drawing, so every length is multiplied by the same number',
    [['the trails are straight', 'scale-not-uniform', 'Straight or not, long or short: every length on a scale drawing uses the same ratio.'], ['the trails are all the same length', 'scale-not-uniform', 'Straight or not, long or short: every length on a scale drawing uses the same ratio.'], ['the sheet is flat', 'scale-not-uniform', 'Straight or not, long or short: every length on a scale drawing uses the same ratio.']],
    { ideas: ['set-up-proportions'], level: 'intermediate', hints: H(`What does 1:${S(SCALE)} apply to?`, 'Every length.', 'The same number every time.'), solution: 'A scale drawing multiplies every length by the same factor, so one proportion fits every trail.' }),
  'pr-accuracy': num(toFt(q(1, 50)), { ideas: ['proportion-applications'], level: 'intermediate', unit: 'ft', prompt: 'The accuracy standard allows 1/50 in on the sheet (USGS). How many feet is that on the ground?',
    traps: [trap(q(1, 50).mul(SCALE), 'units-not-converted', `${S(q(1, 50).mul(SCALE))} is inches. Divide by 12.`)],
    hints: H('1/50 = 0.02 in.', `× ${S(SCALE)} = ${S(q(1, 50).mul(SCALE))} in.`, '÷ 12.'), solution: `0.02 × ${S(SCALE)} = ${S(q(1, 50).mul(SCALE))} in = ${S(toFt(q(1, 50)))} ft (USGS).` }),
  'pr-accuracy-map': num(toMap(40), { ideas: ['proportion-applications'], level: 'intermediate', unit: 'in', prompt: 'Turn it round: 40 ft on the ground is how many inches on the sheet?',
    traps: [trap(q(40).mul(FT_PER_IN), 'scale-inverted', 'Ground to map divides.')],
    hints: H('Ground → map.', `÷ ${FT}.`, `40 ÷ ${FT}.`), solution: `40 ÷ ${FT} = ${S(toMap(40))} in = 1/50 in ✓.` }),
  'pr-contour': num(q(CONTOUR_FT).div(2), { ideas: ['proportion-applications'], level: 'beginner', unit: 'ft', prompt: `The sheet’s contour interval is ${CONTOUR_FT} ft (fictional). Elevations must be within half the contour interval (USGS). Within how many feet?`,
    traps: [trap(CONTOUR_FT, 'half-missed', 'The standard is half the interval.')],
    hints: H('Half of the interval.', `${CONTOUR_FT} ÷ 2.`, 'Feet.'), solution: `${CONTOUR_FT} ÷ 2 = ${S(q(CONTOUR_FT).div(2))} ft (USGS: half the contour interval).` }),
  'pr-ss-ur': num(UR, { ideas: ['side-splitter'], level: 'intermediate', unit: 'in', prompt: `The Middle Line SU runs parallel to Ridge Traverse QR. PS = ${S(PS)}, SQ = ${S(SQ)} and PU = ${S(PU)} in. Find UR, in inches.`,
    traps: [trap(r2(inv) === Number(inv) ? inv : Math.round(Number(inv) * 1e4) / 1e4, 'ss-inverted', 'Match part to part in the same order: PS/SQ = PU/UR.'), trap(PR, 'ss-part-whole', 'That’s the whole of Return Run. UR is the piece past U.')],
    hints: H('Parallel → PS/SQ = PU/UR.', `${S(PS)}/${S(SQ)} = ${S(PU)}/UR.`, `UR = ${S(PU)} × ${S(SQ)} ÷ ${S(PS)}.`), solution: `UR = ${S(SQ)} × ${S(PU)} ÷ ${S(PS)} = ${S(UR)} in; PU + UR = ${S(PU.add(UR))} = PR ✓.` }),
  'pr-ss-ft': num(toFt(UR), { ideas: ['side-splitter', 'proportion-applications'], level: 'beginner', unit: 'ft', prompt: 'How long is the stretch of Return Run from U to Ash Saddle on the ground, in feet?',
    traps: [trap(r1(toFt(inv)), 'ss-inverted', `Check UR first: ${S(UR)} in.`)],
    hints: H(`UR = ${S(UR)} in.`, `× ${FT}.`, 'Feet.'), solution: `${S(UR)} × ${FT} = ${S(toFt(UR))} ft.` }),
  'pr-ss-su': num(toFt(SU), { ideas: ['side-splitter'], level: 'advanced', unit: 'ft', prompt: 'How long is the Middle Line on the ground, in feet?',
    traps: [trap(r1(toFt(QR.mul(PS).div(SQ))), 'ss-part-whole', 'The parallel side uses the whole side: PS/PQ, not PS/SQ.'), trap(SU, 'units-not-converted', 'That’s map inches. Convert to feet.')],
    hints: H('SU is parallel to QR, so SU/QR = PS/PQ.', `PS/PQ = ${S(PS)}/${S(PQ)} = ${S(PS.div(PQ))}.`, `SU = ${S(PS.div(PQ))} × ${S(QR)} in, then × ${FT}.`), solution: `SU = ${S(PS.div(PQ))} × ${S(QR)} = ${S(SU)} in → ${S(SU)} × ${FT} = ${S(toFt(SU))} ft.` }),
  'pr-converse': (() => { const yes = isParallel(1.0, 0.5, 1.5, 1.0); return choice('A second idea: a connector from V on Creek Climb (PV = 1.0, VQ = 0.5) to W on Return Run (PW = 1.5, WR = 1.0). Is VW parallel to Ridge Traverse?', yes ? 'yes' : 'no',
    [[yes ? 'no' : 'yes', 'converse-ratio', `Parallel only if the two ratios are equal: ${S(q(1).div(0.5))} and ${S(q(1.5).div(1))} aren’t.`]],
    { ideas: ['side-splitter'], level: 'advanced', hints: H('Compare PV/VQ and PW/WR.', `1.0/0.5 = ${S(q(1).div(0.5))}.`, `1.5/1.0 = ${S(q(1.5).div(1))}.`), solution: `${S(q(1).div(0.5))} ≠ ${S(q(1.5).div(1))}, so by the converse of the theorem VW isn’t parallel to QR.` }); })(),
  'pr-gps': num(toMap(q(2.5).mul(MILE)), { ideas: ['proportion-applications'], level: 'intermediate', unit: 'in', prompt: `A straight 2.5-mile forest road runs off the sheet. How long would it be at 1:${S(SCALE)}, in inches?`,
    traps: [trap(q(2.5).mul(MILE), 'units-not-converted', `That’s feet on the ground. Divide by ${FT} for map inches.`)],
    hints: H('Miles → feet.', `2.5 × ${S(MILE)} = ${S(q(2.5).mul(MILE))} ft.`, `÷ ${FT}.`), solution: `${S(q(2.5).mul(MILE))} ÷ ${FT} = ${S(toMap(q(2.5).mul(MILE)))} in (longer than the window).` }),
  'kc-pr-1': num(splitOther(1.2, 0.8, 1.5), { ideas: ['side-splitter'], level: 'intermediate', unit: 'in', prompt: 'A connector runs parallel to one side of a triangle of trails. PS = 1.2, SQ = 0.8, PU = 1.5 in. Find UR.',
    traps: [trap(q(1.5).mul(1.2).div(0.8), 'ss-inverted', 'Keep the order: PS/SQ = PU/UR.'), trap(q(1.5).mul(2).div(1.2), 'ss-part-whole', 'That uses the whole side, PQ = 2.0. Use the parts.')],
    hints: H('PS/SQ = PU/UR.', '1.2/0.8 = 1.5/UR.', 'UR = 1.5 × 0.8 ÷ 1.2.'), solution: `UR = 1.5 × 0.8 ÷ 1.2 = ${S(splitOther(1.2, 0.8, 1.5))} in.` }),
  'kc-pr-2': num(toFt(0.25), { ideas: ['proportion-applications'], level: 'beginner', unit: 'ft', prompt: '0.25 in on the sheet is how many feet?',
    traps: [trap(q(0.25).mul(SCALE), 'units-not-converted', `That’s inches. Use ${FT} ft per inch.`)], hints: H(`× ${FT}.`, `0.25 × ${FT}.`, 'Feet.'), solution: `0.25 × ${FT} = ${S(toFt(0.25))} ft.` }),
  'kc-pr-3': (() => { const yes = isParallel(0.9, 0.6, 1.2, 0.8); return choice('PS = 0.9, SQ = 0.6, PU = 1.2, UR = 0.8. Is SU parallel to QR?', yes ? 'yes' : 'no', [[yes ? 'no' : 'yes', 'converse-ratio', 'Equal ratios mean parallel.']],
    { ideas: ['side-splitter'], level: 'intermediate', hints: H('Compare the ratios.', `0.9/0.6 = ${S(q(0.9).div(0.6))}.`, `1.2/0.8 = ${S(q(1.2).div(0.8))}.`), solution: `Both ratios are ${S(q(0.9).div(0.6))}, so SU ∥ QR (the converse).` }); })()
};
export const PROPORTION_IDS = ['p-pr-ss', 'p-pr-reverse'];
export function proportionPractice(n) {
  const X = pick(SPLITS, n, 13), D = pick(REVERSE_FEET, n, 5), m = toMap(D), invX = X.PU.mul(X.PS).div(X.SQ), pw = X.PU.mul(X.PS.add(X.SQ)).div(X.PS);
  const rounded = v => (q(v).mul(10000).d === 1 ? q(v) : Math.round(Number(v) * 1e4) / 1e4);
  return arrange({
    brief: `More connectors: PS = ${S(X.PS)}, SQ = ${S(X.SQ)}, PU = ${S(X.PU)} in; and a ${S(D)}-ft trail to draw on the sheet.`,
    sheet: { ...X, D },
    'p-pr-ss': num(X.UR, { ideas: ['side-splitter'], level: 'intermediate', unit: 'in', prompt: `A connector SU runs parallel to side QR of a triangle of trails. PS = ${S(X.PS)}, SQ = ${S(X.SQ)}, PU = ${S(X.PU)} in. Find UR.`,
      traps: [trap(rounded(invX), 'ss-inverted', 'Match part to part in the same order: PS/SQ = PU/UR.'), trap(pw, 'ss-part-whole', 'That’s the whole side PR. UR is the piece past U.')],
      hints: H('PS/SQ = PU/UR.', `${S(X.PS)}/${S(X.SQ)} = ${S(X.PU)}/UR.`, `UR = ${S(X.PU)} × ${S(X.SQ)} ÷ ${S(X.PS)}.`), solution: `UR = ${S(X.PU)} × ${S(X.SQ)} ÷ ${S(X.PS)} = ${S(X.UR)} in.` }),
    'p-pr-reverse': num(m, { ideas: ['set-up-proportions', 'proportion-applications'], level: 'beginner', unit: 'in', prompt: `How long is a ${S(D)}-ft trail on the 1:${S(SCALE)} sheet, in inches?`,
      traps: [trap(q(D).mul(FT_PER_IN), 'scale-inverted', 'Ground to map divides.'), trap(Math.round(D / SCALE * 1e6) / 1e6, 'units-not-converted', `Feet aren’t inches: use ${FT} ft per map inch.`)],
      hints: H(`1 in = ${FT} ft.`, 'Ground → map: divide.', `${S(D)} ÷ ${FT}.`), solution: `${S(D)} ÷ ${FT} = ${S(m)} in.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Same Shape, Bigger Map
const kUp = KNOB_LOOP[0].div(MAIN_LOOP[0]);
const L3 = {
  'sf-image-p': point(POCKET.P, { ideas: ['similarity-transformations'], level: 'beginner', prompt: `The pocket map: dilate by ${S(K)} from O, then translate by ${vec(MOVE)}. Where does the trailhead P${pt(P)} go?`,
    traps: [{ p: dilate(P, K), code: 'missed-step', message: `Now translate onto the page: add ${vec(MOVE)}.` }, { p: translate(P, MOVE), code: 'missed-step', message: `Dilate by ${S(K)} first.` }],
    hints: H(`Dilate first: × ${S(K)}.`, pt(dilate(P, K)) + '.', `Add ${vec(MOVE)}.`), solution: `(${S(P[0])} × ${S(K)} + ${S(MOVE[0])}, ${S(P[1])} × ${S(K)} + ${S(MOVE[1])}) = ${pt(POCKET.P)}.` }),
  'sf-image-r': point(POCKET.R, { ideas: ['similarity-transformations'], level: 'intermediate', prompt: `Where does Ash Saddle R${pt(R)} go?`,
    traps: [{ p: dilate(R, K), code: 'missed-step', message: 'Don’t forget the move onto the page.' }, { p: translate(R, MOVE), code: 'missed-step', message: 'Translating alone keeps the map the same size.' }],
    hints: H(`× ${S(K)}.`, pt(dilate(R, K)) + '.', `+ ${vec(MOVE)}.`), solution: `(${S(dilate(R, K)[0])} + ${S(MOVE[0])}, ${S(dilate(R, K)[1])} + ${S(MOVE[1])}) = ${pt(POCKET.R)}.` }),
  'sf-sequence': choice('Which sequence carries the sheet onto the pocket map?', `dilate by ${S(K)} from O, then translate ${vec(MOVE)}`,
    [[`translate ${vec(MOVE)}, then dilate by ${S(K)} from O`, 'order-matters', `Try P: that order lands at ${pt(dilate(translate(P, MOVE), K))}.`], [`dilate by ½ from O, then translate ${vec(MOVE)}`, 'k-inverted', `The pocket map is bigger: k = ${S(K)}.`], [`translate ${vec(MOVE)} only`, 'translation-only', 'A translation alone can’t change the size.']],
    { ideas: ['similarity-transformations'], level: 'intermediate', hints: H(`Bigger by ${S(K)}.`, 'Then placed on the page.', 'Does the order matter? Try P.'), solution: `Dilating then translating sends P to ${pt(POCKET.P)}. Translating first sends it to ${pt(dilate(translate(P, MOVE), K))}.` }),
  'sf-angle': num(ANGLE_P, { ideas: ['missing-measures'], level: 'beginner', unit: '°', prompt: `The angle at the trailhead between Creek Climb and Return Run is about ${ANGLE_P}° on the sheet. On the pocket map? (degrees)`,
    traps: [trap(ANGLE_P * 2, 'angle-scaled', 'Lengths double; angles don’t.')],
    hints: H('What does a dilation do to angles?', 'Nothing.', 'Same angle.'), solution: `Dilations and translations keep angles: ${ANGLE_P}°.` }),
  'sf-side': num(QR.mul(K), { ideas: ['missing-measures'], level: 'beginner', unit: 'in', prompt: `Ridge Traverse is ${S(QR)} in on the sheet. How long on the pocket map, in inches?`,
    traps: [trap(QR, 'copied-length', 'On the pocket map every length is doubled.')],
    hints: H(`k = ${S(K)}.`, `× ${S(K)}.`, 'Inches.'), solution: `${S(QR)} × ${S(K)} = ${S(QR.mul(K))} in (still ${S(travFt)} ft at 1:${S(POCKET_SCALE)}).` }),
  'sf-test-upper': (() => { const yes = similar(MAIN_LOOP, KNOB_LOOP), rs = ratios(MAIN_LOOP, KNOB_LOOP); return choice(`Is the Knob Loop (${sides(KNOB_LOOP)} in) similar to the main loop (${sides(MAIN_LOOP)} in)?`, yes ? 'yes' : 'no',
    [[yes ? 'no' : 'yes', 'ratio-check', `Divide each pair: ${rs.map(S).join(', ')}.`]],
    { ideas: ['test-similarity'], level: 'intermediate', hints: H('Sort and pair the sides.', MAIN_LOOP.map((x, i) => `${S(KNOB_LOOP[i])}/${S(x)}`).join(', ') + '.', 'Are they equal?'), solution: `All three ratios are ${S(rs[0])}, so they’re similar.` }); })(),
  'sf-test-spur': (() => { const yes = similar(MAIN_LOOP, SPUR_LOOP), rs = ratios(MAIN_LOOP, SPUR_LOOP); return choice(`Is the Spur Loop (${sides(SPUR_LOOP)} in) similar to the main loop (${sides(MAIN_LOOP)} in)?`, yes ? 'yes' : 'no',
    [[yes ? 'no' : 'yes', 'one-ratio-only', 'Two pairs match, but every pair must.']],
    { ideas: ['test-similarity'], level: 'intermediate', hints: H('Pair the sides.', MAIN_LOOP.map((x, i) => `${S(SPUR_LOOP[i])}/${S(x)}`).join(', ') + '.', 'All equal?'), solution: `${S(rs[1])} and ${S(rs[2])} match, but ${S(SPUR_LOOP[0])}/${S(MAIN_LOOP[0])} ≈ ${r2(rs[0])}: not similar.` }); })(),
  'sf-k-upper': num(kUp, { ideas: ['missing-measures'], level: 'intermediate', prompt: 'What’s the scale factor from the main loop to the Knob Loop?',
    traps: [trap(MAIN_LOOP[0].div(KNOB_LOOP[0]), 'k-inverted', 'From the main loop to the Knob Loop: Knob ÷ main.'), trap(MAIN_LOOP[0].sub(KNOB_LOOP[0]), 'add-not-multiply', 'Similar figures multiply, not subtract.')],
    hints: H('New ÷ old.', 'Knob ÷ main.', `${S(KNOB_LOOP[0])} ÷ ${S(MAIN_LOOP[0])}.`), solution: `${S(KNOB_LOOP[0])} ÷ ${S(MAIN_LOOP[0])} = ${S(kUp)}.` }),
  'sf-upper-ft': num(travFt.mul(kUp), { ideas: ['missing-measures'], level: 'intermediate', unit: 'ft', prompt: `The Knob Loop’s side matching Ridge Traverse (${S(travFt)} ft): how long is it on the ground?`,
    traps: [trap(travFt.div(kUp), 'k-inverted', `The Knob Loop is smaller: multiply by ${S(kUp)}.`)],
    hints: H(`k = ${S(kUp)}.`, `× ${S(travFt)}.`, 'Feet.'), solution: `${S(kUp)} × ${S(travFt)} = ${S(travFt.mul(kUp))} ft (and ${S(KNOB_LOOP[1])} in × ${FT} ✓).` }),
  'sf-aa': choice('Why is △PSU similar to △PQR?', 'AA: they share ∠P, and ∠PSU = ∠PQR because SU ∥ QR',
    [['SSS: their sides are equal', 'congruent-not-similar', 'Their sides aren’t equal; they’re proportional.'], ['they’re congruent', 'congruent-not-similar', 'Their sides aren’t equal; they’re proportional.'], ['SAS: PS = SU', 'same-size-only', `${S(PS)} and ${S(SU)} aren’t equal, and SAS similarity needs ratios.`]],
    { ideas: ['test-similarity'], level: 'advanced', hints: H('What do parallel lines give?', 'Corresponding angles.', 'Two angles are enough.'), solution: '∠P is shared, and the parallel lines make ∠PSU = ∠PQR (90°), so AA.' }),
  'sf-window': (() => { const yes = similar([WINDOW.w, WINDOW.h], [PAGE.w, PAGE.h]); return choice(`Is the ${WINDOW.w} × ${WINDOW.h} in map window similar to an ${S(PAGE.w)} × ${S(PAGE.h)} in Letter page?`, yes ? 'yes' : 'no',
    [[yes ? 'no' : 'yes', 'fit-not-similar', 'Both rectangles, but the ratios differ.']],
    { ideas: ['test-similarity'], level: 'intermediate', hints: H(`Width ratio ${S(PAGE.w)}/${WINDOW.w}.`, `Height ratio ${S(PAGE.h)}/${WINDOW.h}.`, 'Equal?'), solution: `${S(PAGE.w)} ÷ ${WINDOW.w} = ${S(STRETCH[0])}, ${S(PAGE.h)} ÷ ${WINDOW.h} = ${S(STRETCH[1])}: not equal, so not similar.` }); })(),
  'sf-window-fit': num(FIT_K, { ideas: ['missing-measures'], level: 'advanced', prompt: 'What’s the largest k that fits the whole window on the page without stretching?',
    traps: [trap(STRETCH[1], 'fit-wrong-side', `At ${S(STRETCH[1])} the width is ${S(STRETCH[1].mul(WINDOW.w))} in: too wide.`)],
    hints: H(`Width allows ${S(PAGE.w)} ÷ ${WINDOW.w}.`, `Height allows ${S(PAGE.h)} ÷ ${WINDOW.h}.`, 'Take the smaller.'), solution: `The smaller of ${S(STRETCH[0])} and ${S(STRETCH[1])} is ${S(FIT_K)}.` }),
  'sf-stretch': (() => { const yes = similar([WINDOW.w, WINDOW.h], [STRETCH[0].mul(WINDOW.w), STRETCH[1].mul(WINDOW.h)]); return choice(`A designer stretches the window to fill the page exactly (× ${S(STRETCH[0])} across, × ${S(STRETCH[1])} up). Is the result similar to the sheet?`, yes ? 'yes' : 'no',
    [[yes ? 'no' : 'yes', 'stretch-is-similar', 'Similar needs the same k in every direction.']],
    { ideas: ['test-similarity'], level: 'advanced', hints: H('Two different factors.', 'Angles of the triangle of trails?', 'Similar needs one k.'), solution: 'Different factors across and up: not a dilation, not similar; the trailhead’s angle would change.' }); })(),
  'kc-sf-1': point(POCKET.Q, { ideas: ['similarity-transformations'], level: 'beginner', prompt: `Where does Knob Junction Q${pt(Qp)} go on the pocket map?`,
    traps: [{ p: dilate(Qp, K), code: 'missed-step', message: 'Both steps: dilate, then translate.' }, { p: translate(Qp, MOVE), code: 'missed-step', message: 'Both steps: dilate, then translate.' }],
    hints: H(`× ${S(K)}.`, pt(dilate(Qp, K)) + '.', `+ ${vec(MOVE)}.`), solution: `(${S(dilate(Qp, K)[0])} + ${S(MOVE[0])}, ${S(dilate(Qp, K)[1])} + ${S(MOVE[1])}) = ${pt(POCKET.Q)}.` }),
  'kc-sf-2': num(q(2).mul(q(1.8).div(1.2)), { ideas: ['missing-measures'], level: 'intermediate', prompt: '△ABC ~ △DEF with AB = 1.2, BC = 2 and DE = 1.8 (DE matches AB). Find EF.',
    traps: [trap(q(2).mul(q(1.2).div(1.8)), 'k-inverted', 'From ABC to DEF: DE ÷ AB.'), trap(2.6, 'add-not-multiply', 'Similar figures multiply: adding 0.6 doesn’t work.')],
    hints: H('k = DE ÷ AB.', `${S(q(1.8).div(1.2))}.`, '× BC.'), solution: `k = 1.8 ÷ 1.2 = ${S(q(1.8).div(1.2))}; EF = 2 × ${S(q(1.8).div(1.2))} = ${S(q(2).mul(q(1.8).div(1.2)))}.` }),
  'kc-sf-3': (() => { const A = [2, 3, 4], B = [3, 4.5, 6], yes = similar(A, B); return choice(`Is a triangle with sides ${A.join(', ')} similar to one with sides ${B.join(', ')}?`, yes ? 'yes' : 'no', [[yes ? 'no' : 'yes', 'ratio-check', 'Divide each pair.']],
    { ideas: ['test-similarity'], level: 'intermediate', hints: H('Ratios.', '3/2, 4.5/3, 6/4.', 'All 1.5?'), solution: `Every ratio is ${S(ratios(A, B)[0])}: similar.` }); })()
};
export const SIMILAR_IDS = ['p-sf-missing', 'p-sf-test'];
export function similarPractice(n) {
  const X = pick(MISSING, n, 17), T = pick(TESTS, n, 23), a = X.B[X.side].mul(X.k), yes = similar(T.B, T.C), rs = ratios(T.B, T.C);
  const offBy = rs.findIndex(r => !r.eq(rs[0])), twoMatch = !yes && rs.filter(r => r.eq(rs[0])).length === 2 || !yes && rs[1].eq(rs[2]);
  return arrange({
    brief: `Similar or not? A ${sides(X.B)} triangle dilated by ${S(X.k)}, and a ${sides(T.B)} triangle against a ${sides(T.C)} one.`,
    sheet: { X, T },
    'p-sf-missing': num(a, { ideas: ['missing-measures'], level: 'intermediate', unit: 'in', prompt: `A triangle with sides ${sides(X.B)} in is dilated by ${S(X.k)}. How long is the image of the ${SIDE_NAMES[X.side]}?`,
      traps: [trap(Math.round(Number(X.B[X.side].div(X.k)) * 1e4) / 1e4, 'k-inverted', `Multiply by k = ${S(X.k)}; don’t divide.`)],
      hints: H('Every length × k.', `The ${SIDE_NAMES[X.side]} is ${S(X.B[X.side])}.`, `${S(X.B[X.side])} × ${S(X.k)}.`), solution: `${S(X.B[X.side])} × ${S(X.k)} = ${S(a)} in.` }),
    'p-sf-test': pair(`Is a triangle with sides ${sides(T.B)} similar to one with sides ${sides(T.C)}?`, 'similar', 'not similar', yes, twoMatch ? 'one-ratio-only' : 'ratio-check', yes ? 'Divide each pair: every ratio is the same.' : 'Divide each pair: the ratios aren’t all equal.',
      { ideas: ['test-similarity'], level: 'intermediate', hints: H('Sort both triangles’ sides.', 'Divide each matching pair.', 'Similar only if all three ratios are equal.'), solution: `The ratios are ${rs.map(r => (q(r).mul(100).d === 1 ? S(r) : '≈ ' + r2(r))).join(', ')}: ${yes ? 'all equal, so similar' : 'not all equal, so not similar'}${!yes && offBy >= 0 ? '' : ''}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: Paper and Resin
const groundArea = LOOP_AREA.mul(FT_PER_IN).mul(FT_PER_IN), half = q(1, 2);
const L4 = {
  'sc-k': num(q(SCALE).div(POCKET_SCALE), { ideas: ['find-scale-factor'], level: 'beginner', prompt: `What’s the scale factor from the 1:${S(SCALE)} sheet to the 1:${S(POCKET_SCALE)} pocket map?`,
    traps: [trap(q(POCKET_SCALE).div(SCALE), 'k-inverted', 'The pocket map is bigger, so k > 1.')],
    hints: H('Old number ÷ new number.', `${S(SCALE)} ÷ ${S(POCKET_SCALE)}.`, 'Bigger map, k > 1.'), solution: `k = ${S(SCALE)} ÷ ${S(POCKET_SCALE)} = ${S(q(SCALE).div(POCKET_SCALE))}.` }),
  'sc-k-back': num(q(POCKET_SCALE).div(SCALE), { ideas: ['find-scale-factor'], level: 'beginner', prompt: 'And from the pocket map back to the sheet?',
    traps: [trap(K, 'k-inverted', 'Going back to the smaller map, k < 1.')], hints: H(`Undo × ${S(K)}.`, `÷ ${S(K)}.`, 'k < 1.'), solution: `k = ${S(q(POCKET_SCALE).div(SCALE))} (½).` }),
  'sc-perimeter': num(LOOP.mul(K), { ideas: ['perimeter-area-ratios'], level: 'beginner', unit: 'in', prompt: `The loop is ${S(LOOP)} in around on the sheet. How long around on the pocket map?`,
    traps: [trap(LOOP.mul(K).mul(K), 'perimeter-k-squared', 'Perimeter is a length: × k, not × k².')], hints: H('Perimeter is a length.', '× k.', `× ${S(K)}.`), solution: `${S(LOOP)} × ${S(K)} = ${S(LOOP.mul(K))} in.` }),
  'sc-area-window': num(BOARD.mul(K).mul(K), { ideas: ['perimeter-area-ratios'], level: 'intermediate', unit: 'sq in', prompt: `The map window is ${WINDOW.w} × ${WINDOW.h} = ${S(BOARD)} sq in. Area of the pocket map, in sq in?`,
    traps: [trap(BOARD.mul(K), 'k-not-squared', 'Width and height both double: × 4.')], hints: H('Both sides double.', `${S(q(WINDOW.w).mul(K))} × ${S(q(WINDOW.h).mul(K))}.`, `Or ${S(BOARD)} × ${S(K)}².`), solution: `${S(BOARD)} × ${S(K)}² = ${S(BOARD.mul(K).mul(K))} sq in (${S(q(WINDOW.w).mul(K))} × ${S(q(WINDOW.h).mul(K))}).` }),
  'sc-area-loop': num(LOOP_AREA.mul(K).mul(K), { ideas: ['perimeter-area-ratios'], level: 'intermediate', unit: 'sq in', prompt: `The loop encloses ${S(LOOP_AREA)} sq in on the sheet (½ × ${S(PQ)} × ${S(QR)}). On the pocket map?`,
    traps: [trap(LOOP_AREA.mul(K), 'k-not-squared', 'Areas scale by k².')], hints: H('Area scales by k².', `k² = ${S(K.mul(K))}.`, `${S(LOOP_AREA)} × ${S(K.mul(K))}.`), solution: `${S(LOOP_AREA)} × ${S(K.mul(K))} = ${S(LOOP_AREA.mul(K).mul(K))} sq in.` }),
  'sc-ground-area': num(groundArea, { ideas: ['perimeter-area-ratios'], level: 'advanced', unit: 'sq ft', prompt: 'How much ground does the loop enclose, in square feet?',
    traps: [trap(LOOP_AREA.mul(FT_PER_IN), 'k-not-squared', `A square inch of map is ${FT} ft by ${FT} ft.`), trap(LOOP_AREA.mul(SCALE).mul(SCALE), 'units-not-converted', `That’s square inches. Use ${FT} ft per inch.`)],
    hints: H(`Each map inch is ${FT} ft each way.`, `1 sq in = ${FT} × ${FT} sq ft.`, `× ${S(LOOP_AREA)}.`), solution: `${S(LOOP_AREA)} × ${FT}² = ${S(groundArea)} sq ft.` }),
  'sc-ground-sqmi': num(r2(groundArea.div(MILE * MILE)), { ideas: ['perimeter-area-ratios'], level: 'advanced', unit: 'sq mi', tolerance: HUNDREDTH, prompt: 'And in square miles, to the nearest hundredth?',
    traps: [trap(r1(groundArea.div(MILE)), 'area-units-squared', `Square feet to square miles divides by ${S(MILE)}².`)],
    hints: H(`1 sq mi = ${S(MILE)}² sq ft.`, `${S(MILE * MILE)}.`, `${S(groundArea)} ÷ ${S(MILE * MILE)}.`), solution: `${S(groundArea)} ÷ ${S(MILE * MILE)} ≈ ${Math.round(Number(groundArea.div(MILE * MILE)) * 1000) / 1000} → ${r2(groundArea.div(MILE * MILE))} sq mi.` }),
  'sc-ratio-area': num(q(SCALE).mul(SCALE), { ideas: ['perimeter-area-ratios'], level: 'advanced', prompt: 'Ground area ÷ map area, for any region on the sheet?',
    traps: [trap(SCALE, 'k-not-squared', 'Areas use the square of the length ratio.')], hints: H(`Length ratio ${S(SCALE)}.`, 'Area ratio k².', `${S(SCALE)}².`), solution: `${S(SCALE)}² = ${S(q(SCALE).mul(SCALE))}.` }),
  'sc-true-height': num(RIDGE.height, { ideas: ['find-scale-factor'], level: 'intermediate', unit: 'in', prompt: `Cinder Knob rises ${S(KNOB_FT)} ft (fictional). How tall is it on a true-scale (1:${S(SCALE)}) model, in inches?`,
    traps: [trap(q(KNOB_FT).mul(IN_PER_FT), 'scale-inverted', `That’s the real height in inches. Divide by ${S(SCALE)}.`), trap(q(KNOB_FT).div(SCALE), 'units-not-converted', 'Change feet to inches first.')],
    hints: H('Feet → inches: × 12.', `${S(q(KNOB_FT).mul(IN_PER_FT))} in.`, `÷ ${S(SCALE)}.`), solution: `${S(KNOB_FT)} × 12 ÷ ${S(SCALE)} = ${S(RIDGE.height)} in.` }),
  'sc-ridge-vol': num(RIDGE_VOL, { ideas: ['volume-ratios'], level: 'intermediate', unit: 'cu in', prompt: `The ridge piece is a triangular prism: a triangle ${S(RIDGE.base)} in wide and ${S(RIDGE.height)} in tall, ${S(RIDGE.length)} in long. How much resin, in cu in?`,
    traps: [trap(RIDGE_VOL.mul(2), 'prism-half', 'The triangle’s area is half of base × height.'), trap(RIDGE_VOL.div(3), 'prism-third', 'A prism isn’t a pyramid: no ⅓.')],
    hints: H('Prism = base area × length.', `Triangle = ½ × ${S(RIDGE.base)} × ${S(RIDGE.height)}.`, `× ${S(RIDGE.length)}.`), solution: `½ × ${S(RIDGE.base)} × ${S(RIDGE.height)} = ${S(RIDGE.base.mul(RIDGE.height).div(2))}; × ${S(RIDGE.length)} = ${S(RIDGE_VOL)} cu in.` }),
  'sc-vol-half': num(scaled(RIDGE_VOL, half, 3), { ideas: ['volume-ratios'], level: 'intermediate', unit: 'cu in', prompt: 'A desk copy at 1:48,000 is k = ½. How much resin?',
    traps: [trap(scaled(RIDGE_VOL, half, 1), 'k-not-cubed', 'Volume shrinks in three directions: × ⅛.'), trap(scaled(RIDGE_VOL, half, 2), 'k-squared-for-volume', 'k² is for area; volume is k³.')],
    hints: H('Volume × k³.', '(½)³ = ⅛.', `${S(RIDGE_VOL)} × ⅛.`), solution: `${S(RIDGE_VOL)} × ⅛ = ${S(scaled(RIDGE_VOL, half, 3))} cu in.` }),
  'sc-vol-double': num(scaled(RIDGE_VOL, K, 3), { ideas: ['volume-ratios'], level: 'intermediate', unit: 'cu in', prompt: `A large copy at 1:${S(POCKET_SCALE)} (k = ${S(K)}). How much resin?`,
    traps: [trap(scaled(RIDGE_VOL, K, 1), 'k-not-cubed', 'Twice as long, wide and tall: × 8.'), trap(scaled(RIDGE_VOL, K, 2), 'k-squared-for-volume', 'Volume uses k³.')],
    hints: H('× k³.', `${S(K)}³ = ${S(K.mul(K).mul(K))}.`, `${S(RIDGE_VOL)} × ${S(K.mul(K).mul(K))}.`), solution: `${S(RIDGE_VOL)} × ${S(K.mul(K).mul(K))} = ${S(scaled(RIDGE_VOL, K, 3))} cu in.` }),
  'sc-vol-k': num([1, 2, 3, 4, 5].find(k => k ** 3 === 27), { ideas: ['volume-ratios', 'find-scale-factor'], level: 'advanced', prompt: 'Another similar model needs 27 times the resin. What’s its scale factor?',
    traps: [trap(9, 'cube-root', '9 × 9 × 9 isn’t 27. Find k with k³ = 27.')], hints: H('k³ = 27.', 'Which number cubed is 27?', '∛27.'), solution: 'k = ∛27 = 3.' }),
  'sc-board-half': num(scaled(BOARD, half, 2), { ideas: ['perimeter-area-ratios'], level: 'intermediate', unit: 'sq in', prompt: `The true-scale model’s board is the ${WINDOW.w} × ${WINDOW.h} window (${S(BOARD)} sq in). The desk copy’s board? (sq in)`,
    traps: [trap(scaled(BOARD, half, 1), 'k-not-squared', 'Both sides halve: × ¼.'), trap(scaled(BOARD, half, 3), 'cubed-for-area', 'A board is an area: k², not k³.')],
    hints: H('Area × k².', '(½)² = ¼.', `${S(BOARD)} × ¼.`), solution: `${S(BOARD)} × ¼ = ${S(scaled(BOARD, half, 2))} sq in (${S(q(WINDOW.w).div(2))} × ${S(q(WINDOW.h).div(2))}).` }),
  'sc-exaggerated': num(RIDGE_VOL.mul(EXAGGERATION), { ideas: ['volume-ratios'], level: 'advanced', unit: 'cu in', prompt: `The display model uses a ${EXAGGERATION}× vertical exaggeration: heights × ${EXAGGERATION}, lengths and widths unchanged. How much resin does the ridge piece need now?`,
    traps: [trap(scaled(RIDGE_VOL, EXAGGERATION, 3), 'stretch-is-similar', 'Only the heights stretch. A similar model would scale all three.')],
    hints: H('Only one direction stretches.', `× ${EXAGGERATION} once.`, `${S(RIDGE_VOL)} × ${EXAGGERATION}.`), solution: `${S(RIDGE_VOL)} × ${EXAGGERATION} = ${S(RIDGE_VOL.mul(EXAGGERATION))} cu in. It isn’t similar to the ridge, so k³ doesn’t apply.` }),
  'kc-sc-1': num(9, { ideas: ['perimeter-area-ratios'], level: 'beginner', prompt: 'Two similar maps have k = 3. Their area ratio?',
    traps: [trap(3, 'k-not-squared', 'Area ratio is k².')], hints: H('k².', '3².', '9.'), solution: '3² = 9.' }),
  'kc-sc-2': num(scaled(5, 2, 3), { ideas: ['volume-ratios'], level: 'intermediate', unit: 'cu in', prompt: 'A 5 cu in model is enlarged with k = 2. New volume?',
    traps: [trap(scaled(5, 2, 1), 'k-not-cubed', 'Volume: × 2³.'), trap(scaled(5, 2, 2), 'k-squared-for-volume', 'Volume: k³, not k².')], hints: H('× k³.', '8.', '5 × 8.'), solution: `5 × 8 = ${S(scaled(5, 2, 3))} cu in.` }),
  'kc-sc-3': choice('The shading inside the loop on the pocket map uses how much more ink than on the sheet?', `× ${S(K.mul(K))}`,
    [[`× ${S(K)}`, 'k-not-squared', 'An area doubles twice.'], [`× ${S(K.mul(K).mul(K))}`, 'cubed-for-area', 'k³ is for volume.'], ['× 1', 'area-unchanged', 'A bigger map has bigger areas.']],
    { ideas: ['perimeter-area-ratios'], level: 'intermediate', hints: H('Shading covers an area.', `k = ${S(K)}.`, 'k².'), solution: `Area × k² = × ${S(K.mul(K))}.` })
};
export const FACTOR_IDS = ['p-sc-area', 'p-sc-volume'];
export function factorPractice(n) {
  const A = pick(AREA_SHEETS, n, 9), V = pick(VOLUME_SHEETS, n, 13), a = scaled(A.A, A.k, 2), v = scaled(V.V, V.k, 3);
  return arrange({
    brief: `Order check: a ${S(A.A)} sq in region at k = ${S(A.k)}, and a ${S(V.V)} cu in model at k = ${S(V.k)}.`,
    sheet: { A, V },
    'p-sc-area': num(a, { ideas: ['perimeter-area-ratios'], level: 'intermediate', unit: 'sq in', prompt: `A region covers ${S(A.A)} sq in. The map is redrawn with k = ${S(A.k)}. New area?`,
      traps: [trap(scaled(A.A, A.k, 1), 'k-not-squared', 'Areas scale by k².'), trap(scaled(A.A, A.k, 3), 'cubed-for-area', 'k³ is for volume.')],
      hints: H('Area × k².', `k² = ${S(A.k.mul(A.k))}.`, `${S(A.A)} × ${S(A.k.mul(A.k))}.`), solution: `${S(A.A)} × ${S(A.k)}² = ${S(a)} sq in.` }),
    'p-sc-volume': num(v, { ideas: ['volume-ratios'], level: 'intermediate', unit: 'cu in', prompt: `A model needs ${S(V.V)} cu in of resin. A similar model has k = ${S(V.k)}. How much resin?`,
      traps: [trap(scaled(V.V, V.k, 1), 'k-not-cubed', 'Volumes scale by k³.'), trap(scaled(V.V, V.k, 2), 'k-squared-for-volume', 'k² is for area; volume is k³.')],
      hints: H('Volume × k³.', `k³ = ${S(V.k.mul(V.k).mul(V.k))}.`, `${S(V.V)} × ${S(V.k.mul(V.k).mul(V.k))}.`), solution: `${S(V.V)} × ${S(V.k)}³ = ${S(v)} cu in.` })
  }, 'v' + n);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'scale', n: 1, title: 'Read the Sheet', short: 'Read the Sheet', minutes: '35', focus: 'Scale Drawings', badge: 'Sheet Reader', blurb: 'Turn 1:24,000 into feet, read every trail and the loop off the sheet, and redraw the map at 1:12,000.', graded: Object.keys(L1) },
  { id: 'proportion', n: 2, title: 'Set Up the Proportion', short: 'Set Up the Proportion', minutes: '35', focus: 'Proportional Reasoning', badge: 'Proportion Planner', blurb: 'Set up the proportions behind the map, place the Middle Line with the side-splitter, and check the sheet’s accuracy standard.', graded: Object.keys(L2) },
  { id: 'similar', n: 3, title: 'Same Shape, Bigger Map', short: 'Same Shape, Bigger Map', minutes: '35', focus: 'Similar Figures', badge: 'True to Shape', blurb: 'Enlarge the sheet onto the pocket map, prove it’s the same shape, and test which loops are similar.', graded: Object.keys(L3) },
  { id: 'factors', n: 4, title: 'Paper and Resin', short: 'Paper and Resin', minutes: '35', focus: 'Scale Factors', badge: 'Scale Master', blurb: 'Work out the paper, the ground area and the resin for the relief model, and see why an exaggerated model isn’t similar.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  scale: { ids: SHEET_IDS, questions: sheetPractice, button: 'More trails on the sheet', note: 'A new segment to measure and a new trail for the pocket map.' },
  proportion: { ids: PROPORTION_IDS, questions: proportionPractice, button: 'More connectors', note: 'A new connector and a new trail to draw.' },
  similar: { ids: SIMILAR_IDS, questions: similarPractice, button: 'Similar or not?', note: 'A new dilated triangle and a new pair to test.' },
  factors: { ids: FACTOR_IDS, questions: factorPractice, button: 'Order check', note: 'A new region to redraw and a new model to resize.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-sd-real', 'f-sd-miles', 'f-sd-pocket', 'f-pr-ss', 'f-pr-reverse', 'f-pr-converse', 'f-sf-image', 'f-sf-missing', 'f-sf-test', 'f-sc-k', 'f-sc-area', 'f-sc-volume'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-sd-real': ['read-scale', 'map-distances'], 'f-sd-miles': ['map-distances'], 'f-sd-pocket': ['make-scale-drawing'],
  'f-pr-ss': ['side-splitter'], 'f-pr-reverse': ['set-up-proportions', 'proportion-applications'], 'f-pr-converse': ['side-splitter'],
  'f-sf-image': ['similarity-transformations'], 'f-sf-missing': ['missing-measures'], 'f-sf-test': ['test-similarity'],
  'f-sc-k': ['find-scale-factor'], 'f-sc-area': ['perimeter-area-ratios'], 'f-sc-volume': ['volume-ratios']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
export function finalQuestions(roundNo) {
  const R = roundOf(roundNo), ideas = id => FINAL_SKILLS[id];
  const L = q(R.real), real = toFt(L), mi = r1(toMiles(R.miles)), pk = toMap(R.pocket, POCKET_SCALE);
  const [a, b, c] = R.ss.map(x => q(x)), ur = c.mul(b).div(a), rev = toMap(R.rev), [ca, cb, cc, cd] = R.conv.map(x => q(x)), par = isParallel(ca, cb, cc, cd);
  const [iP, ik, iv] = R.img, img = translate(dilate(iP, ik), iv), [mB, mk, mside] = R.miss, mBq = mB.map(x => q(x)), miss = mBq[mside].mul(mk);
  const [tB, tC] = R.test, sim = similar(tB, tC), rs = ratios(tB, tC), twoMatch = !sim && (rs[0].eq(rs[1]) || rs[1].eq(rs[2]) || rs[0].eq(rs[2]));
  const k = q(SCALE).div(R.scale), [A, ak] = R.area.map(x => q(x)), [Vv, vk] = R.vol.map(x => q(x));
  const short = v => (q(v).mul(10000).d === 1 ? q(v) : Math.round(Number(v) * 1e4) / 1e4);
  return arrange({
    brief: `Round ${R.id}: a new set of fictional sheets and models from the alliance, with new numbers.`,
    round: R,
    'f-sd-real': num(real, { ideas: ideas('f-sd-real'), level: 'beginner', unit: 'ft', prompt: `A trail measures ${S(L)} in on the 1:${S(SCALE)} sheet. Ground length in feet?`,
      traps: [trap(L.mul(SCALE), 'units-not-converted', `That’s inches. Use ${FT} ft per map inch.`), trap(r1(FT_PER_IN.div(L)), 'divide-not-multiply', 'More map inches means more feet: multiply.')],
      hints: H(`1 in = ${FT} ft.`, `${S(L)} × ${FT}.`, 'Feet.'), solution: `${S(L)} × ${FT} = ${S(real)} ft.` }),
    'f-sd-miles': num(mi, { ideas: ideas('f-sd-miles'), level: 'intermediate', unit: 'mi', tolerance: TENTH, prompt: `A planned loop is ${S(R.miles)} ft. How many miles, to the nearest 0.1?`,
      traps: [trap(q(R.miles).div(1000), 'miles-feet', `A mile is ${S(MILE)} ft, not 1,000.`)],
      hints: H(`Feet ÷ ${S(MILE)}.`, `${S(R.miles)} ÷ ${S(MILE)}.`, 'Round to the nearest 0.1.'), solution: `${S(R.miles)} ÷ ${S(MILE)} ≈ ${r2(toMiles(R.miles))} → ${mi} mi.` }),
    'f-sd-pocket': num(pk, { ideas: ideas('f-sd-pocket'), level: 'intermediate', unit: 'in', prompt: `How long is a ${S(R.pocket)}-ft trail on the 1:${S(POCKET_SCALE)} pocket map, in inches?`,
      traps: [trap(toMap(R.pocket), 'scale-direction', `That’s the 1:${S(SCALE)} sheet. The pocket map has ${S(POCKET_FT_PER_IN)} ft per inch.`), trap(q(R.pocket).div(4000), 'scale-direction', 'The pocket map is bigger than the sheet, not smaller.')],
      hints: H(`1 in = ${S(POCKET_FT_PER_IN)} ft.`, 'Ground → map: divide.', `${S(R.pocket)} ÷ ${S(POCKET_FT_PER_IN)}.`), solution: `${S(R.pocket)} ÷ ${S(POCKET_FT_PER_IN)} = ${S(pk)} in.` }),
    'f-pr-ss': num(ur, { ideas: ideas('f-pr-ss'), level: 'intermediate', unit: 'in', prompt: `A connector runs parallel to one side of a triangle of trails. PS = ${S(a)}, SQ = ${S(b)}, PU = ${S(c)} in. Find UR.`,
      traps: [trap(short(c.mul(a).div(b)), 'ss-inverted', 'Part to part, in the same order: PS/SQ = PU/UR.'), trap(c.mul(a.add(b)).div(a), 'ss-part-whole', 'That’s the whole side. UR is the piece past U.')],
      hints: H('PS/SQ = PU/UR.', `${S(a)}/${S(b)} = ${S(c)}/UR.`, `UR = ${S(c)} × ${S(b)} ÷ ${S(a)}.`), solution: `UR = ${S(c)} × ${S(b)} ÷ ${S(a)} = ${S(ur)} in.` }),
    'f-pr-reverse': num(rev, { ideas: ideas('f-pr-reverse'), level: 'beginner', unit: 'in', prompt: `How long is a ${S(R.rev)}-ft trail on the 1:${S(SCALE)} sheet, in inches?`,
      traps: [trap(q(R.rev).mul(FT_PER_IN), 'scale-inverted', 'Ground to map divides.')],
      hints: H(`1 in = ${FT} ft.`, 'Ground → map: divide.', `${S(R.rev)} ÷ ${FT}.`), solution: `${S(R.rev)} ÷ ${FT} = ${S(rev)} in.` }),
    'f-pr-converse': pair(`PS = ${S(ca)}, SQ = ${S(cb)}, PU = ${S(cc)}, UR = ${S(cd)}. Is SU parallel to QR?`, 'yes', 'no', par, 'converse-ratio', 'Parallel exactly when PS/SQ = PU/UR.',
      { ideas: ideas('f-pr-converse'), level: 'intermediate', hints: H('Compare PS/SQ and PU/UR.', `${S(ca)}/${S(cb)} = ${S(ca.div(cb))}.`, `${S(cc)}/${S(cd)} = ${S(cc.div(cd))}.`), solution: `${S(ca.div(cb))} ${par ? '=' : '≠'} ${S(cc.div(cd))}, so SU ${par ? 'is' : 'isn’t'} parallel to QR.` }),
    'f-sf-image': point(img, { ideas: ideas('f-sf-image'), level: 'intermediate', prompt: `Dilate ${pt(iP)} by ${S(ik)} from the origin, then translate by ${vec(iv)}. Where does it go?`,
      traps: [{ p: translate(iP, iv), code: 'missed-step', message: 'Dilate first, then translate.' }, { p: dilate(iP, ik), code: 'missed-step', message: 'Now translate.' }],
      hints: H(`× ${S(ik)}.`, pt(dilate(iP, ik)) + '.', `+ ${vec(iv)}.`), solution: `${pt(dilate(iP, ik))} + ${vec(iv)} = ${pt(img)}.` }),
    'f-sf-missing': num(miss, { ideas: ideas('f-sf-missing'), level: 'intermediate', unit: 'in', prompt: `A triangle with sides ${sides(mBq)} in is dilated by ${S(mk)}. How long is the image of the ${SIDE_NAMES[mside]}?`,
      traps: [trap(short(mBq[mside].div(mk)), 'k-inverted', 'Multiply by k; don’t divide.')],
      hints: H('Every length × k.', `The ${SIDE_NAMES[mside]} is ${S(mBq[mside])}.`, `${S(mBq[mside])} × ${S(mk)}.`), solution: `${S(mBq[mside])} × ${S(mk)} = ${S(miss)} in.` }),
    'f-sf-test': pair(`Is a triangle with sides ${sides(tB.map(x => q(x)))} similar to one with sides ${sides(tC.map(x => q(x)))}?`, 'similar', 'not similar', sim, twoMatch ? 'one-ratio-only' : 'ratio-check', sim ? 'Divide each pair: every ratio is the same.' : 'Divide each pair: the ratios aren’t all equal.',
      { ideas: ideas('f-sf-test'), level: 'intermediate', hints: H('Sort and pair the sides.', 'Divide each pair.', 'All equal?'), solution: `The ratios are ${rs.map(r => (q(r).mul(100).d === 1 ? S(r) : '≈ ' + r2(r))).join(', ')}: ${sim ? 'similar' : 'not similar'}.` }),
    'f-sc-k': num(k, { ideas: ideas('f-sc-k'), level: 'beginner', prompt: `The 1:${S(SCALE)} sheet is reprinted at 1:${S(R.scale)}. Scale factor from the sheet to the reprint?`,
      traps: [trap(short(q(R.scale).div(SCALE)), 'k-inverted', 'k = old scale number ÷ new scale number.')],
      hints: H('Old number ÷ new number.', `${S(SCALE)} ÷ ${S(R.scale)}.`, Number(k) > 1 ? 'A bigger map: k > 1.' : 'A smaller map: k < 1.'), solution: `${S(SCALE)} ÷ ${S(R.scale)} = ${S(k)}.` }),
    'f-sc-area': num(scaled(A, ak, 2), { ideas: ideas('f-sc-area'), level: 'intermediate', unit: 'sq in', prompt: `A region covers ${S(A)} sq in. The map is redrawn with k = ${S(ak)}. New area?`,
      traps: [trap(scaled(A, ak, 1), 'k-not-squared', 'Areas scale by k².'), trap(scaled(A, ak, 3), 'cubed-for-area', 'k³ is for volume.')],
      hints: H('Area × k².', `k² = ${S(ak.mul(ak))}.`, `${S(A)} × ${S(ak.mul(ak))}.`), solution: `${S(A)} × ${S(ak)}² = ${S(scaled(A, ak, 2))} sq in.` }),
    'f-sc-volume': num(scaled(Vv, vk, 3), { ideas: ideas('f-sc-volume'), level: 'intermediate', unit: 'cu in', prompt: `A model needs ${S(Vv)} cu in of resin. A similar model has k = ${S(vk)}. How much resin?`,
      traps: [trap(scaled(Vv, vk, 1), 'k-not-cubed', 'Volumes scale by k³.'), trap(scaled(Vv, vk, 2), 'k-squared-for-volume', 'k² is for area; volume is k³.')],
      hints: H('Volume × k³.', `k³ = ${S(vk.mul(vk).mul(vk))}.`, `${S(Vv)} × ${S(vk.mul(vk).mul(vk))}.`), solution: `${S(Vv)} × ${S(vk)}³ = ${S(scaled(Vv, vk, 3))} cu in.` })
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

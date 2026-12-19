// Wayfinder: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) and feedback
// that names the mistake. Practice sheets and the final's rounds are built
// from the same functions with new numbers. Levels: Beginner, Intermediate,
// Advanced. The tests (scripts/test-wayfinder.mjs) recompute every value.
// "Parallel" and "perpendicular" are written as words (spec B5). Pure; no DOM.

import { an, An, SIGNS, OCT, YIELD, DIAMOND, PLAQUE, BOARD, TRAP, KITE, KITE_FACTS, SLASH, SLASH_DRAFT, SLASH_FACTS, RHOMBUS, LOOP, KIOSK, ROUNDS, PRACTICE_COUNT, QUAD_NAMES, POLY_NAMES, nameOf, familiesOf,
  signSheet, markerSheet, blankSheet, faceSheet, loopSheet, Frac, S, RT, AB, r2, val, pt, sqrtExact, surdText, hypotenuse, interiorSum, regularInterior, regularExterior, sidesFromExterior, sidesFromInterior,
  quadName, fourthVertex, regularArea, slopeBetween, midpoint } from './model.js';
import { speakNotation } from '../../lesson-kit/triangles.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
const N = v => val(v);
const ROOT_TOL = 0.01;   // root answers: the decimal to the nearest hundredth (A7)
const opt = (id, text, correct, code, feedback, said) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: said || null });
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: N(value), code, message });
const num = (answer, o) => ({ type: 'number', tolerance: 1e-6, ...o, answer: N(answer) });
const root = (s, o) => num(s, { tolerance: s.rad === 1 ? 1e-6 : ROOT_TOL, ...o });
const fields = (fs, o) => ({ type: 'fields', ...o, fields: fs.map(f => ({ tolerance: 1e-6, ...f, answer: N(f.answer) })) });
// Tick-all: options [id, text, correct, code, feedback]; every proper part of the right set is a set trap (o.missedCode(ids) names it).
function multi(options, o) {
  const right = options.filter(x => x[2]).map(x => x[0]), parts = [];
  for (let m = 1; m < (1 << right.length) - 1; m++) parts.push(right.filter((_, i) => m & (1 << i)));
  const code = o.missedCode || (() => 'missed-one');
  return { type: 'multi', ...o, missedCode: undefined, options: options.map(([id, t, c, cd, fb]) => opt(id, t, c, cd, fb)),
    setTraps: parts.map(ids => ({ ids, code: code(ids), message: code(ids) === 'missed-one' ? (o.missed || 'One more option is true.') : o.missedMessage })) };
}
// A point on the design grid (1 unit = 1 in), typed by placing it (the kit's points type).
export const GRID = { x: [-4, 22], y: [-2, 8], xStep: 1, yStep: 1, xLabel: 'x (in)', yLabel: 'y (in)', label: 'Design grid' };
const point = (p, o) => ({ type: 'points', ...o, answer: [p.map(Number)], grid: GRID, traps: (o.traps || []).map(t => ({ points: [t.p.map(Number)], code: t.code, message: t.message })) });

// Classification and polygon-name lists keep a fixed natural order (the right answer in its natural place); others get a fixed shuffle (A7, B2).
const NATURAL = [...QUAD_NAMES, 'quadrilateral', ...Object.values(POLY_NAMES), 'yes', 'no'];
const rank = t => { const i = NATURAL.indexOf(t); return i < 0 ? NATURAL.length : i; };
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id;
    x.speak = speakNotation;   // √, ², ∠ read as words (B5)
    if (x.type !== 'choice' && x.type !== 'multi') continue;
    if (x.keepOrder) { x.options = x.options.map((o, i) => [o, i]).sort((a, b) => rank(a[0].text) - rank(b[0].text) || a[1] - b[1]).map(([o]) => o); continue; }
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}
// "Most exact name" from corners: every other name is a family above it (name-general) or one it isn't in (name-wrong).
function nameChoice(prompt, pts, o) {
  const name = quadName(pts), fam = familiesOf(name);
  const fb = o.fb || {};   // the spec's own feedback for a named option: [code, message]
  const wrongs = (o.names || QUAD_NAMES).filter(n => n !== name).map(n => fb[n] ? [n, ...fb[n]] : fam.has(n) ? [n, 'name-general', `True, but not the most exact name: ${an(name)} ${name} has more.`] : [n, 'name-wrong', `It isn’t ${an(n)} ${n}: check the sides and angles that family needs.`]);
  return choice(prompt, name, wrongs, { keepOrder: true, ...o, fb: undefined, names: undefined });
}

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'geo.properties-of-quadrilaterals': ['classify-quadrilaterals', 'quadrilateral-hierarchy', 'trapezoids-kites'],
  'geo.parallelograms': ['parallelogram-properties', 'prove-parallelogram', 'coordinate-parallelograms'],
  'geo.rectangles-and-rhombuses': ['rectangle-properties', 'rhombus-properties', 'square-properties'],
  'geo.regular-polygons': ['name-polygons', 'regular-angle-measures', 'regular-area'],
  'geo.interior-and-exterior-angles': ['interior-sum', 'exterior-sum', 'find-n']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'classify-quadrilaterals': 'Classifying quadrilaterals', 'quadrilateral-hierarchy': 'The quadrilateral family tree', 'trapezoids-kites': 'Trapezoids and kites',
  'parallelogram-properties': 'Parallelogram properties', 'prove-parallelogram': 'Proving a parallelogram', 'coordinate-parallelograms': 'Parallelograms on the grid',
  'rectangle-properties': 'Rectangles', 'rhombus-properties': 'Rhombuses', 'square-properties': 'Squares',
  'name-polygons': 'Naming polygons', 'regular-angle-measures': 'Angles of regular polygons', 'regular-area': 'Area of regular polygons',
  'interior-sum': 'The interior angle sum', 'exterior-sum': 'The exterior angle sum', 'find-n': 'Finding the number of sides'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'quads', name: 'Properties of Quadrilaterals', ideas: TOPICS['geo.properties-of-quadrilaterals'] },
  { id: 'parallelograms', name: 'Parallelograms', ideas: TOPICS['geo.parallelograms'] },
  { id: 'rectangles', name: 'Rectangles and Rhombuses', ideas: TOPICS['geo.rectangles-and-rhombuses'] },
  { id: 'regular', name: 'Regular Polygons', ideas: TOPICS['geo.regular-polygons'] },
  { id: 'angles', name: 'Interior and Exterior Angles', ideas: TOPICS['geo.interior-and-exterior-angles'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'name-general': 'Gives a true but less exact name', 'name-wrong': 'Names a family the shape doesn’t belong to', 'trap-inclusive': 'Treats a parallelogram as a trapezoid, or the reverse',
  'hierarchy-reversed': 'Reverses the family tree (“every rectangle is a square”)', 'missed-one': 'Leaves out a right option in a tick-all', 'midseg-sum': 'Adds the bases without halving',
  'midseg-one-base': 'Halves only one base', 'trap-angle-equal': 'Makes angles along a leg equal', 'diag-wrong-run': 'Uses the whole base as a diagonal’s run',
  'kite-diag-split': 'Assumes both kite diagonals are bisected', 'area-no-half': 'Forgets the ½ in a kite, rhombus, triangle or regular-polygon area', 'base-angles-supplementary': 'Sets an isosceles trapezoid’s base angles supplementary',
  'opposite-consecutive': 'Mixes up opposite and consecutive sides or angles', 'consecutive-equal': 'Sets consecutive angles equal', 'diag-full-half': 'Gives a whole diagonal when half is asked',
  'prove-insufficient': 'Accepts a condition that doesn’t prove a parallelogram', 'slope-rise-only': 'Takes the rise as the slope', 'midpoint-sum': 'Adds coordinates without halving',
  'vertex-order': 'Finds the wrong fourth corner (opposite the wrong vertex)', 'slant-height': 'Uses a slanted side as the height', 'add-legs': 'Adds the sides instead of using Pythagoras',
  'half-diagonal': 'Confuses a diagonal with half of it', 'rect-eyeball': 'Trusts equal sides without checking the diagonals', 'square-diag-double': 'Thinks a square’s diagonal is twice the side, or equal to it',
  'side-for-diagonal': 'Uses the side as the height of a square on its point', 'full-diagonals': 'Uses whole diagonals as the legs', 'bisect-forgot': 'Forgets that a rhombus’s diagonals bisect its corners',
  'rhombus-not-square': 'Names a square only a rhombus or only a rectangle', 'regular-equal-angles': 'Calls a polygon regular with equal angles but unequal sides', 'sum-not-each': 'Gives the angle sum for one angle',
  'exterior-for-interior': 'Gives the exterior (or central) angle for the interior one', 'interior-for-exterior': 'Gives the interior angle for the turn', thirds: 'Cuts the octagon’s corners at thirds',
  'apothem-width': 'Uses the width as the apothem', 'square-area': 'Gives the uncut square’s area', 'n-not-minus-2': 'Uses n × 180 for the interior sum',
  'sum-360': 'Uses 360° where 180° belongs, or the reverse', 'n-count-wrong': 'Uses another polygon’s sum', 'find-n-180': 'Divides 180 by the exterior angle',
  'find-n-interior': 'Divides 360 by the interior angle', 'not-whole-n': 'Accepts a non-whole number of sides'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  naming: { label: 'Naming and the family tree', codes: ['name-general', 'name-wrong', 'trap-inclusive', 'hierarchy-reversed', 'missed-one'] },
  trapkite: { label: 'Trapezoids and kites', codes: ['midseg-sum', 'midseg-one-base', 'trap-angle-equal', 'diag-wrong-run', 'kite-diag-split', 'base-angles-supplementary'] },
  parallelogram: { label: 'Parallelogram properties and proofs', codes: ['opposite-consecutive', 'consecutive-equal', 'diag-full-half', 'prove-insufficient'] },
  coordinates: { label: 'Coordinates', codes: ['slope-rise-only', 'midpoint-sum', 'vertex-order', 'sign'] },
  special: { label: 'Rectangles, rhombuses and squares', codes: ['add-legs', 'half-diagonal', 'rect-eyeball', 'square-diag-double', 'side-for-diagonal', 'full-diagonals', 'bisect-forgot', 'rhombus-not-square'] },
  regular: { label: 'Regular polygons and area', codes: ['regular-equal-angles', 'sum-not-each', 'thirds', 'apothem-width', 'square-area', 'area-no-half', 'slant-height'] },
  angles: { label: 'Angle sums and find-n', codes: ['exterior-for-interior', 'interior-for-exterior', 'n-not-minus-2', 'sum-360', 'n-count-wrong', 'find-n-180', 'find-n-interior', 'not-whole-n'] }
};

// The sign shapes as corners (for exact naming; inches, y up).
export const SHAPE_PTS = {
  diamond: [[0, 9], [9, 18], [18, 9], [9, 0]],
  plaque: [[0, 0], [18, 0], [18, 12], [0, 12]],
  isoTrap: [[0, 0], [30, 0], [24, 6], [6, 6]],
  rightTrap: [[0, 0], [30, 0], [24, 6], [0, 6]],
  kite: [KITE.T, KITE.R, KITE.B, KITE.L],
  slash: [SLASH.P, SLASH.Q, SLASH.R, SLASH.S],
  draft: [SLASH_DRAFT.P, SLASH_DRAFT.Q, SLASH_DRAFT.R, SLASH_DRAFT.S],
  rhombus: [[0, 6], [8, 0], [16, 6], [8, 12]]
};
const T = SIGNS.isoTrap, K = KITE_FACTS, SF = SLASH_FACTS;
const isoX = (27 + 9) / 2;                                        // 3x + 9 = 5x − 27
const D = fourthVertex(SLASH.P, SLASH.Q, SLASH.R), Dwrong = fourthVertex(SLASH.Q, SLASH.P, SLASH.R);

// ================================================================ Lesson 1: Sorting the Sign Shapes
const L1 = {
  'qp-diamond-name': nameChoice('The Trail Crossing warning is an 18 in square hung with one diagonal vertical. What’s its most exact name?', SHAPE_PTS.diamond, { ideas: ['classify-quadrilaterals'], level: 'beginner', names: ['square', 'rhombus', 'rectangle', 'kite'],
    fb: { rhombus: ['name-general', 'True, but not the most exact name: it has equal sides and right angles.'], rectangle: ['name-general', 'True, but not the most exact name: it has equal sides and right angles.'], kite: ['name-wrong', 'A kite’s opposite sides aren’t equal; these are.'] },
    hints: H('Turning a shape doesn’t change it.', 'Four equal sides and four right angles.', 'That’s a square.'), solution: 'It has four equal sides and four right angles, so it’s a square (also a rhombus and a rectangle, but “square” is the most exact name).' }),
  'qp-plaque-name': nameChoice(`The plaque is ${SIGNS.plaque.w} × ${SIGNS.plaque.h} in with four right angles. What’s its most exact name?`, SHAPE_PTS.plaque, { ideas: ['classify-quadrilaterals'], level: 'beginner', names: ['rectangle', 'square', 'parallelogram', 'rhombus'],
    fb: { square: ['name-wrong', `Its sides are ${SIGNS.plaque.w} and ${SIGNS.plaque.h}, not all equal.`], rhombus: ['name-wrong', `Its sides are ${SIGNS.plaque.w} and ${SIGNS.plaque.h}, not all equal.`], parallelogram: ['name-general', 'True, but it also has right angles.'] },
    hints: H('Are all four sides equal?', `No: ${SIGNS.plaque.w} and ${SIGNS.plaque.h}.`, 'Right angles, sides not all equal: a rectangle.'), solution: 'Four right angles, sides not all equal: a rectangle.' }),
  'qp-trap-name': nameChoice(`The guide sign has parallel bases of ${T.bottom} and ${T.top} in, and two legs of ${surdText(TRAP.leg)} in. What’s its most exact name?`, SHAPE_PTS.isoTrap, { ideas: ['classify-quadrilaterals'], level: 'beginner', names: ['isosceles trapezoid', 'trapezoid', 'parallelogram', 'kite'],
    fb: { trapezoid: ['name-general', 'True, but its legs are equal: there’s a more exact name.'], parallelogram: ['trap-inclusive', 'The legs aren’t parallel: only one pair is.'], kite: ['name-wrong', 'A kite needs no parallel sides, and its equal sides are next to each other.'] },
    hints: H('How many pairs of parallel sides?', 'One pair.', 'And the legs are equal.'), solution: 'Exactly one pair of parallel sides, with equal legs: an isosceles trapezoid.' }),
  'qp-kite-name': nameChoice(`The arrow marker has corners T${pt(KITE.T)}, R${pt(KITE.R)}, B${pt(KITE.B)} and L${pt(KITE.L)}: TR = TL = ${S(K.TR.coef)} and RB = LB = ${surdText(K.RB)}. What’s its most exact name?`, SHAPE_PTS.kite, { ideas: ['classify-quadrilaterals'], level: 'beginner', names: ['kite', 'rhombus', 'parallelogram', 'trapezoid'],
    fb: { rhombus: ['name-wrong', `A rhombus has four equal sides; ${S(K.TR.coef)} and ${surdText(K.RB)} differ.`], parallelogram: ['name-wrong', 'Check the slopes: no two sides are parallel.'], trapezoid: ['name-wrong', 'Check the slopes: no two sides are parallel.'] },
    hints: H('Which sides are equal?', 'Two pairs, each pair next to each other.', 'That’s a kite.'), solution: 'Two pairs of equal sides next to each other, and no parallel sides: a kite.' }),
  'qp-hierarchy-tf': multi([['a', 'A. Every square is a rectangle.', true], ['b', 'B. Every rectangle is a square.', false, 'hierarchy-reversed', `The plaque is a rectangle but not a square.`], ['c', 'C. Every rhombus is a parallelogram.', true], ['d', 'D. Every square is a rhombus.', true], ['e', 'E. Every kite is a rhombus.', false, 'hierarchy-reversed', `The arrow marker is a kite with sides ${S(K.TR.coef)} and ${surdText(K.RB)}.`]],
    { ideas: ['quadrilateral-hierarchy'], level: 'intermediate', keepOrder: false, prompt: 'Tick every true statement.', missed: 'One more statement is true.',
      hints: H('A statement is true if the first shape always has the second one’s properties.', 'A square has four right angles; a rectangle needn’t have equal sides.', 'A, C and D.'),
      solution: 'A square has right angles (so it’s a rectangle) and equal sides (so it’s a rhombus); a rhombus has two pairs of parallel sides. A rectangle with sides 18 and 12 isn’t a square, and a kite needn’t have four equal sides.' }),
  'qp-hierarchy-props': multi([['p', 'parallelogram', true], ['r', 'rectangle', true], ['h', 'rhombus', true], ['s', 'square', true], ['i', 'isosceles trapezoid', false, 'trap-inclusive', 'Its diagonals are equal but don’t bisect each other.'], ['k', 'kite', false, 'kite-diag-split', 'Only one kite diagonal is cut in half.']],
    { ideas: ['quadrilateral-hierarchy'], level: 'intermediate', prompt: 'Which shapes always have diagonals that bisect each other?', missed: 'Every shape below parallelogram inherits it.',
      hints: H('Bisecting diagonals is a parallelogram property.', 'Which shapes are parallelograms?', 'The four in that branch.'), solution: 'It’s a parallelogram property, so every shape below parallelogram inherits it. A trapezoid’s or a kite’s diagonals aren’t both cut in half.' }),
  'qp-trap-midsegment': num(TRAP.mid, { ideas: ['trapezoids-kites'], level: 'beginner', unit: 'in', prompt: `The guide sign’s bases are ${T.bottom} and ${T.top} in. How long is its midsegment?`,
    traps: [trap(T.bottom + T.top, 'midseg-sum', 'Add, then halve: the midsegment is the average of the bases.'), trap(T.bottom / 2, 'midseg-one-base', 'Average both bases, not half of one.')],
    hints: H('The midsegment is the average of the bases.', `(${T.bottom} + ${T.top}) ÷ 2.`, `${T.bottom + T.top} ÷ 2.`), solution: `(${T.bottom} + ${T.top}) ÷ 2 = ${S(TRAP.mid)} in.` }),
  'qp-trap-angles': fields([{ id: 'l', label: 'Top left angle', unit: '°', answer: TRAP.top, traps: [trap(TRAP.base, 'trap-angle-equal', 'Along a leg the angles add to 180°; they aren’t equal.')] }, { id: 'r', label: 'Top right angle', unit: '°', answer: TRAP.top, traps: [trap(TRAP.base, 'trap-angle-equal', 'Along a leg the angles add to 180°; they aren’t equal.')] }],
    { ideas: ['trapezoids-kites'], level: 'intermediate', prompt: `The guide sign’s base angles are ${TRAP.base}°. Find the two top angles.`,
      hints: H('The angles along a leg are same-side interior angles between parallel bases.', 'They add to 180°.', `180 − ${TRAP.base}.`), solution: `Each leg crosses the two parallel bases, so ${TRAP.base} + top = 180: both top angles are ${TRAP.top}°.` }),
  'qp-trap-diagonal': root(TRAP.diag, { ideas: ['trapezoids-kites'], level: 'advanced', unit: 'in', prompt: `Bottom ${T.bottom} in, top ${T.top} in, height ${T.height} in. How long is each diagonal? (Nearest hundredth, or exact.)`,
    traps: [trap(r2(TRAP.wrongDiag.value), 'diag-wrong-run', `The far top corner is ${TRAP.overhang + T.top} in across, not ${T.bottom}: the overhang is only ${TRAP.overhang}.`)],
    hints: H('A diagonal runs from a bottom corner to the far top corner.', `Its run is ${TRAP.overhang} + ${T.top} = ${TRAP.overhang + T.top}, its rise ${T.height}.`, `√(${TRAP.overhang + T.top}² + ${T.height}²).`),
    solution: `Run ${TRAP.overhang + T.top}, rise ${T.height}: √(${(TRAP.overhang + T.top) ** 2} + ${T.height ** 2}) = √${(TRAP.overhang + T.top) ** 2 + T.height ** 2} = ${RT(TRAP.diag)} in. Both diagonals are equal (it’s isosceles).` }),
  'qp-kite-diagonals': fields([{ id: 'lm', label: 'LM', unit: 'in', answer: K.LM, traps: [] }, { id: 'tm', label: 'TM', unit: 'in', answer: K.TM, traps: [trap(K.TB / 2, 'kite-diag-split', `Only the short diagonal is cut in half: TM is ${K.TM} and MB is ${K.MB}.`)] }],
    { ideas: ['trapezoids-kites'], level: 'intermediate', prompt: `The arrow’s diagonals TB and LR cross at M${pt(KITE.M)}. Find LM and TM.`,
      hints: H(`Read the grid: L is at ${pt(KITE.L)}.`, `T is at ${pt(KITE.T)}.`, 'Count the units.'), solution: `LM = ${K.LM} (and MR = ${K.LM}: LR is cut in half). TM = 9 − 5 = ${K.TM}, but MB = ${K.MB}: TB is not.` }),
  'qp-kite-area': num(K.area, { ideas: ['trapezoids-kites'], level: 'intermediate', unit: 'in²', prompt: `The arrow’s diagonals are ${K.TB} and ${K.LR} in. What’s its area?`, traps: [trap(K.TB * K.LR, 'area-no-half', `The rectangle around it is ${K.TB * K.LR}; the kite is half of it.`)],
    hints: H('The kite is four right triangles.', 'Area = ½ × d₁ × d₂.', `½ × ${K.TB} × ${K.LR}.`), solution: `½ × ${K.TB} × ${K.LR} = ${S(K.area)} in².` }),
  'qp-algebra-iso': fields([{ id: 'x', label: 'x', answer: isoX, traps: [trap((180 + 27 - 9) / 8, 'base-angles-supplementary', 'The base angles of an isosceles trapezoid are equal, not supplementary.')] }, { id: 'a', label: 'Base angle', unit: '°', answer: 3 * isoX + 9, traps: [] }],
    { ideas: ['trapezoids-kites'], level: 'advanced', prompt: 'An isosceles guide sign’s base angles are (3x + 9)° and (5x − 27)°. Find x and the base angle.',
      hints: H('In an isosceles trapezoid the base angles are equal.', '3x + 9 = 5x − 27.', '36 = 2x.'), solution: `3x + 9 = 5x − 27, so x = ${isoX}; the base angle is ${3 * isoX + 9}°.` }),
  'kc-qp-1': choice('A shape has exactly one pair of parallel sides. What is it?', 'trapezoid', [['parallelogram', 'trap-inclusive', 'A parallelogram has two pairs.'], ['kite', 'name-wrong', 'A kite is defined by its equal sides next to each other.'], ['rhombus', 'trap-inclusive', 'A rhombus has two pairs.']],
    { ideas: ['classify-quadrilaterals'], level: 'beginner', keepOrder: true, hints: H('Count the parallel pairs.', 'One pair.', 'That’s this lab’s definition of a trapezoid.'), solution: 'Exactly one pair of parallel sides: a trapezoid.' }),
  'kc-qp-2': choice('In this lab, is every parallelogram a trapezoid?', 'no', [['yes', 'trap-inclusive', 'Some books say yes, but this lab uses “exactly one pair”.']],
    { ideas: ['quadrilateral-hierarchy'], level: 'intermediate', keepOrder: true, hints: H('How many parallel pairs does a trapezoid have here?', 'Exactly one.', 'A parallelogram has two.'), solution: 'No: with “exactly one pair”, a parallelogram (two pairs) isn’t a trapezoid.' }),
  'kc-qp-3': num(new Frac(20 + 12, 2), { ideas: ['trapezoids-kites'], level: 'beginner', unit: 'in', prompt: 'A smaller guide sign has bases 20 and 12 in. How long is its midsegment?', traps: [trap(32, 'midseg-sum', 'Add, then halve.'), trap(10, 'midseg-one-base', 'Average both bases, not half of one.')],
    hints: H('Average the bases.', '32 ÷ 2.', '16.'), solution: '(20 + 12) ÷ 2 = 16 in.' })
};
export const SIGN_IDS = ['qpx-name', 'qpx-midsegment', 'qpx-angle'];
export function signPractice(n) {
  const W = signSheet(n), name = quadName(W.quad), mid = new Frac(W.bottom + W.top, 2);
  return arrange({
    brief: `New sign blanks: a shape on the grid, ${an(W.bottom)} ${W.bottom}/${W.top} in trapezoid and ${an(W.base)} ${W.base}° base angle.`,
    sheet: W,
    'qpx-name': nameChoice(`A sign blank has corners ${W.quad.map(pt).join(', ')} (in order). What’s its most exact name?`, W.quad, { ideas: ['classify-quadrilaterals'], level: 'beginner',
      hints: H('Find each side’s slope: which pairs are parallel?', 'Then compare the side lengths, and check for right angles.', 'Give the most exact name that fits.'), solution: `It’s ${an(name)} ${name}: ${familyReason(W.quad)}` }),
    'qpx-midsegment': num(mid, { ideas: ['trapezoids-kites'], level: 'beginner', unit: 'in', prompt: `A guide sign’s bases are ${W.bottom} and ${W.top} in. How long is its midsegment?`,
      traps: [trap(W.bottom + W.top, 'midseg-sum', 'Add, then halve.'), ...(W.bottom / 2 !== Number(mid) ? [trap(W.bottom / 2, 'midseg-one-base', 'Average both bases, not half of one.')] : [])],
      hints: H('The midsegment is the average of the bases.', `(${W.bottom} + ${W.top}) ÷ 2.`, `${W.bottom + W.top} ÷ 2.`), solution: `(${W.bottom} + ${W.top}) ÷ 2 = ${S(mid)} in.` }),
    'qpx-angle': num(180 - W.base, { ideas: ['trapezoids-kites'], level: 'intermediate', unit: '°', prompt: `A trapezoid sign’s base angle is ${W.base}°. Find the angle at the other end of the same leg.`, traps: [trap(W.base, 'trap-angle-equal', 'Along a leg the angles add to 180°.')],
      hints: H('The bases are parallel.', 'Same-side interior angles add to 180°.', `180 − ${W.base}.`), solution: `180 − ${W.base} = ${180 - W.base}°.` })
  }, 'v' + n);
}
// Why a shape gets its name, in words (from the exact facts).
function familyReason(P) {
  const [A, B, C, Dd] = P, name = quadName(P);
  const par = [slopeBetween(A, B), slopeBetween(B, C), slopeBetween(Dd, C), slopeBetween(A, Dd)].map(m => (m === null ? 'vertical' : S(m)));
  return {
    square: 'two pairs of parallel sides, four equal sides and right angles.', rectangle: 'two pairs of parallel sides and right angles, but the sides aren’t all equal.',
    rhombus: 'two pairs of parallel sides and four equal sides, but no right angles.', parallelogram: `two pairs of parallel sides (slopes ${par[0]} and ${par[2]}; ${par[1]} and ${par[3]}), with no right angles or equal sides all round.`,
    'isosceles trapezoid': 'exactly one pair of parallel sides, and the legs are equal.', trapezoid: 'exactly one pair of parallel sides, and the legs aren’t equal.',
    kite: 'two pairs of equal sides next to each other, and no parallel sides.', quadrilateral: 'none of the special families fit.'
  }[name];
}

// ================================================================ Lesson 2: The Slash Marker
const pgX = (180 - 20) / 5;
const L2 = {
  'pg-props-sides': fields([{ id: 'rs', label: 'RS', unit: 'in', answer: SF.PQ.value, traps: [trap(r2(SF.QR.value), 'opposite-consecutive', 'RS is opposite PQ, not next to it.')] }, { id: 'sp', label: 'SP', unit: 'in', answer: SF.QR.value, tolerance: ROOT_TOL, traps: [] }],
    { ideas: ['parallelogram-properties'], level: 'beginner', prompt: `The slash marker P${pt(SLASH.P)}, Q${pt(SLASH.Q)}, R${pt(SLASH.R)}, S${pt(SLASH.S)} is a parallelogram with PQ = ${RT(SF.PQ)} and QR = ${surdText(SF.QR)}. Find RS and SP.`,
      hints: H('Opposite sides of a parallelogram are equal.', 'RS is opposite PQ.', 'SP is opposite QR.'), solution: `RS = PQ = ${RT(SF.PQ)} in; SP = QR = ${RT(SF.QR)} in.` }),
  'pg-props-angles': fields([{ id: 'q', label: '∠Q', unit: '°', answer: SF.angQ, traps: [trap(SF.angP, 'consecutive-equal', 'Q is next to P: they add to 180°.')] }, { id: 'r', label: '∠R', unit: '°', answer: SF.angP, traps: [trap(SF.angQ, 'opposite-consecutive', 'R is opposite P: they’re equal.')] }],
    { ideas: ['parallelogram-properties'], level: 'beginner', prompt: `In the slash marker, ∠P = ${SF.angP}°. Find ∠Q and ∠R.`,
      hints: H('Consecutive angles add to 180°.', 'Opposite angles are equal.', 'Q is next to P; R is opposite.'), solution: `∠Q = 180 − ${SF.angP} = ${SF.angQ}°; ∠R = ∠P = ${SF.angP}°.` }),
  'pg-diagonals': fields([{ id: 'pm', label: 'PM', unit: 'in', answer: SF.halfPR.value, tolerance: ROOT_TOL, traps: [trap(r2(SF.PR.value), 'diag-full-half', 'M is the midpoint: give half.')] }, { id: 'qm', label: 'QM', unit: 'in', answer: SF.halfQS.value, tolerance: ROOT_TOL, traps: [trap(r2(SF.QS.value), 'diag-full-half', 'M is the midpoint: give half.')] }],
    { ideas: ['parallelogram-properties'], level: 'intermediate', prompt: `The diagonals PR = ${surdText(SF.PR)} and QS = ${surdText(SF.QS)} cross at M. Find PM and QM. (Nearest hundredth, or exact.)`,
      hints: H('The diagonals bisect each other.', 'Each half is half the diagonal.', 'Halve each.'), solution: `PM = ${RT(SF.halfPR)} in, QM = ${RT(SF.halfQS)} in.` }),
  'pg-algebra-angles': fields([{ id: 'x', label: 'x', answer: pgX, traps: [trap((360 - 20) / 5, 'sum-360', 'Two consecutive angles make 180°; all four make 360°.')] }, { id: 'a', label: 'Angle (3x + 15)', unit: '°', answer: 3 * pgX + 15, traps: [] }, { id: 'b', label: 'Angle (2x + 5)', unit: '°', answer: 2 * pgX + 5, traps: [] }],
    { ideas: ['parallelogram-properties'], level: 'advanced', prompt: 'A marker’s consecutive angles are (3x + 15)° and (2x + 5)°. Find x and both angles.',
      hints: H('Consecutive angles add to 180°.', '5x + 20 = 180.', `x = ${pgX}.`), solution: `5x + 20 = 180, so x = ${pgX}: ${3 * pgX + 15}° and ${2 * pgX + 5}°.` }),
  'pg-algebra-sides': fields([{ id: 'x', label: 'x', answer: 4, traps: [] }, { id: 's', label: 'Side', unit: 'in', answer: 2 * 4 + 3, traps: [] }],
    { ideas: ['parallelogram-properties'], level: 'advanced', prompt: 'A marker’s opposite sides are (2x + 3) and (5x − 9) in. Find x and the side.',
      hints: H('Opposite sides are equal.', '2x + 3 = 5x − 9.', '12 = 3x.'), solution: 'x = 4, so each side is 11 in.' }),
  'pg-prove-choice': choice('Which single fact proves PQRS is a parallelogram?', 'PQ and SR are parallel and equal', [['PQ = QR', 'prove-insufficient', 'Those sides are next to each other: a kite has that.'], ['PQ and SR are parallel', 'prove-insufficient', 'A trapezoid has one parallel pair too.'], ['the diagonals are equal', 'prove-insufficient', 'An isosceles trapezoid has equal diagonals.']],
    { ideas: ['prove-parallelogram'], level: 'intermediate', hints: H('One pair of opposite sides can be enough, if it’s both.', 'Parallel alone fits a trapezoid.', 'Parallel and equal.'), solution: 'One pair of opposite sides that is both parallel and equal proves it.' }),
  'pg-prove-tick': multi([['a', 'both pairs of opposite sides parallel', true], ['b', 'both pairs of opposite sides equal', true], ['c', 'the diagonals bisect each other', true], ['d', 'both pairs of opposite angles equal', true],
    ['e', 'one pair parallel and the other pair equal', false, 'prove-insufficient', 'An isosceles trapezoid has one pair parallel and the other pair equal.'], ['f', 'the diagonals are perpendicular', false, 'prove-insufficient', 'A kite has perpendicular diagonals.'], ['g', 'the diagonals are equal', false, 'prove-insufficient', 'An isosceles trapezoid has equal diagonals.']],
    { ideas: ['prove-parallelogram'], level: 'advanced', prompt: 'Tick each fact that, on its own, proves a quadrilateral is a parallelogram.', missed: 'Each converse of a parallelogram property works.',
      hints: H('Each true one is the converse of a property.', 'Test the others against a trapezoid and a kite.', 'Four of them work.'), solution: 'The four converses prove it. One pair parallel with the other equal can be an isosceles trapezoid; perpendicular diagonals can be a kite; equal diagonals can be an isosceles trapezoid.' }),
  'pg-coord-slope': num(SF.slopeQR, { ideas: ['coordinate-parallelograms'], level: 'beginner', prompt: `What’s the slope of QR, from Q${pt(SLASH.Q)} to R${pt(SLASH.R)}?`, traps: [trap(SLASH.R[1] - SLASH.Q[1], 'slope-rise-only', 'Divide the rise by the run.')],
    hints: H('Slope = rise ÷ run.', `Rise ${SLASH.R[1] - SLASH.Q[1]}, run ${SLASH.R[0] - SLASH.Q[0]}.`, `${SLASH.R[1] - SLASH.Q[1]} ÷ ${SLASH.R[0] - SLASH.Q[0]}.`), solution: `(${SLASH.R[1]} − ${SLASH.Q[1]}) ÷ (${SLASH.R[0]} − ${SLASH.Q[0]}) = ${S(SF.slopeQR)}. PS also has slope ${S(SF.slopePS)}, so QR and PS are parallel.` }),
  'pg-coord-midpoint': point(SF.midPR, { ideas: ['coordinate-parallelograms'], level: 'intermediate', prompt: `Place the midpoint of the diagonal PR, from P${pt(SLASH.P)} to R${pt(SLASH.R)}.`, traps: [{ p: [SLASH.P[0] + SLASH.R[0], SLASH.P[1] + SLASH.R[1]], code: 'midpoint-sum', message: 'Halve the sums.' }],
    hints: H('Average the x’s, then the y’s.', `(${SLASH.P[0]} + ${SLASH.R[0]}) ÷ 2 and (${SLASH.P[1]} + ${SLASH.R[1]}) ÷ 2.`, pt(SF.midPR) + '.'), solution: `${pt(SF.midPR)}, which is also the midpoint of QS, ${pt(SF.midQS)}: the diagonals bisect each other.` }),
  'pg-coord-fourth': point(D, { ideas: ['coordinate-parallelograms'], level: 'intermediate', prompt: `P${pt(SLASH.P)}, Q${pt(SLASH.Q)}, R${pt(SLASH.R)}. Place S so that PQRS is a parallelogram.`, traps: [{ p: Dwrong, code: 'vertex-order', message: 'That corner is opposite P. S sits opposite Q: P + R − Q.' }],
    hints: H('S is opposite Q.', 'S = P + R − Q.', `(${SLASH.P[0]} + ${SLASH.R[0]} − ${SLASH.Q[0]}, ${SLASH.P[1]} + ${SLASH.R[1]} − ${SLASH.Q[1]}).`), solution: `S = ${pt(D)}: then PS has the same slope as QR, and the diagonals share the midpoint ${pt(SF.midPR)}.` }),
  'pg-coord-check': choice(`The draft marker has S at ${pt(SLASH_DRAFT.S)}. Is PQRS a parallelogram?`, familiesOf(quadName(SHAPE_PTS.draft)).has('parallelogram') ? 'yes' : 'no', [[familiesOf(quadName(SHAPE_PTS.draft)).has('parallelogram') ? 'no' : 'yes', 'prove-insufficient', `Check the slopes: ${S(slopeBetween(SLASH_DRAFT.P, SLASH_DRAFT.S))} isn’t ${S(SF.slopeQR)}.`]],
    { ideas: ['coordinate-parallelograms', 'prove-parallelogram'], level: 'intermediate', keepOrder: true, hints: H('Find PS’s slope.', S(slopeBetween(SLASH_DRAFT.P, SLASH_DRAFT.S)) + '.', `Compare it with QR’s slope, ${S(SF.slopeQR)}.`),
      solution: `PS has slope ${S(slopeBetween(SLASH_DRAFT.P, SLASH_DRAFT.S))} but QR has ${S(SF.slopeQR)}: not parallel. (The midpoints of PR and QS, ${pt(SF.midPR)} and ${pt(midpoint(SLASH_DRAFT.Q, SLASH_DRAFT.S).map(Number))}, differ too.)` }),
  'pg-area': num(SF.area, { ideas: ['parallelogram-properties'], level: 'intermediate', unit: 'in²', prompt: `The slash marker has base PQ = ${SF.base} in and height ${SF.height} in. What’s its area?`, traps: [trap(r2(SF.base * SF.QR.value), 'slant-height', `Use the height (${SF.height}), not the slanted side (${surdText(SF.QR)}).`)],
    hints: H('Parallelogram area = base × height.', 'The height is measured straight up, not along the slant.', `${SF.base} × ${SF.height}.`), solution: `${SF.base} × ${SF.height} = ${SF.area} in².` }),
  'kc-pg-1': num(180 - 70, { ideas: ['parallelogram-properties'], level: 'beginner', unit: '°', prompt: 'A parallelogram has a 70° angle. Find a consecutive angle.', traps: [trap(70, 'consecutive-equal', 'Consecutive angles add to 180°.')],
    hints: H('Consecutive angles add to 180°.', '180 − 70.', '110.'), solution: '180 − 70 = 110°.' }),
  'kc-pg-2': point(fourthVertex([1, 1], [5, 1], [7, 4]), { ideas: ['coordinate-parallelograms'], level: 'intermediate', prompt: 'A(1, 1), B(5, 1), C(7, 4). Place D so that ABCD is a parallelogram.', traps: [{ p: fourthVertex([5, 1], [1, 1], [7, 4]), code: 'vertex-order', message: 'That corner is opposite A. D sits opposite B: A + C − B.' }],
    hints: H('D is opposite B.', 'D = A + C − B.', '(1 + 7 − 5, 1 + 4 − 1).'), solution: `D = ${pt(fourthVertex([1, 1], [5, 1], [7, 4]))}.` }),
  'kc-pg-3': choice('A quadrilateral’s diagonals bisect each other. Is it a parallelogram?', 'yes', [['no', 'prove-insufficient', 'Diagonals that bisect each other are one of the proofs.'], ['only if they’re equal', 'prove-insufficient', 'Equal diagonals would make it a rectangle; bisecting is enough for a parallelogram.']],
    { ideas: ['prove-parallelogram'], level: 'intermediate', hints: H('Is this the converse of a property?', 'It is.', 'Yes.'), solution: 'Yes: diagonals that bisect each other prove a parallelogram.' })
};
export const MARKER_IDS = ['pgx-fourth', 'pgx-angles'];
export function markerPractice(n) {
  const W = markerSheet(n), Sx = fourthVertex(W.P, W.Q, W.R), wrong = fourthVertex(W.Q, W.P, W.R);
  return arrange({
    brief: `New marker draft: P${pt(W.P)}, Q${pt(W.Q)}, R${pt(W.R)}, and ${an(W.angle)} ${W.angle}° corner.`,
    sheet: W,
    'pgx-fourth': point(Sx, { ideas: ['coordinate-parallelograms'], level: 'intermediate', prompt: `P${pt(W.P)}, Q${pt(W.Q)}, R${pt(W.R)}. Place S so that PQRS is a parallelogram.`, traps: [{ p: wrong, code: 'vertex-order', message: 'That corner is opposite P. S sits opposite Q: P + R − Q.' }],
      hints: H('S is opposite Q.', 'S = P + R − Q.', `(${W.P[0]} + ${W.R[0]} − ${W.Q[0]}, ${W.P[1]} + ${W.R[1]} − ${W.Q[1]}).`), solution: `S = ${pt(Sx)}.` }),
    'pgx-angles': fields([{ id: 'c', label: 'A consecutive angle', unit: '°', answer: 180 - W.angle, traps: [trap(W.angle, 'consecutive-equal', 'Consecutive angles add to 180°.')] }, { id: 'o', label: 'The opposite angle', unit: '°', answer: W.angle, traps: [trap(180 - W.angle, 'opposite-consecutive', 'Opposite angles are equal.')] }],
      { ideas: ['parallelogram-properties'], level: 'beginner', prompt: `A parallelogram marker has ${an(W.angle)} ${W.angle}° corner. Find a consecutive angle and the opposite angle.`,
        hints: H('Consecutive angles add to 180°.', 'Opposite angles are equal.', `180 − ${W.angle}, and ${W.angle}.`), solution: `Consecutive: ${180 - W.angle}°. Opposite: ${W.angle}°.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Square and True
const rectX = 9;                                                   // 2x + 4 = 3x − 5
const L3 = {
  'rr-plaque-diag': root(PLAQUE.diag, { ideas: ['rectangle-properties'], level: 'beginner', unit: 'in', prompt: `The plaque is ${SIGNS.plaque.w} × ${SIGNS.plaque.h} in. How long is a diagonal? (Nearest hundredth, or exact.)`, traps: [trap(SIGNS.plaque.w + SIGNS.plaque.h, 'add-legs', 'Use the Pythagorean theorem, not the sum.')],
    hints: H('The diagonal is a hypotenuse.', `√(${SIGNS.plaque.w}² + ${SIGNS.plaque.h}²).`, `√${SIGNS.plaque.w ** 2 + SIGNS.plaque.h ** 2}.`), solution: `√${SIGNS.plaque.w ** 2 + SIGNS.plaque.h ** 2} = ${RT(PLAQUE.diag)} in.` }),
  'rr-board-diag': root(BOARD.diag, { ideas: ['rectangle-properties'], level: 'beginner', unit: 'in', prompt: `The map board is ${SIGNS.board.w} × ${SIGNS.board.h} in. How long is a diagonal?`, traps: [trap(SIGNS.board.w + SIGNS.board.h, 'add-legs', 'Use the Pythagorean theorem, not the sum.')],
    hints: H(`√(${SIGNS.board.w}² + ${SIGNS.board.h}²).`, 'It’s a 3-4-5 triangle, times 12.', S(BOARD.diag.coef) + '.'), solution: `√(${SIGNS.board.w ** 2} + ${SIGNS.board.h ** 2}) = √${SIGNS.board.w ** 2 + SIGNS.board.h ** 2} = ${RT(BOARD.diag)} in.` }),
  'rr-rect-half': num(BOARD.half, { ideas: ['rectangle-properties'], level: 'intermediate', unit: 'in', prompt: 'The board’s diagonals cross at its centre. How far is the centre from a corner?', traps: [trap(BOARD.diag.coef, 'half-diagonal', 'The centre is halfway along the diagonal.')],
    hints: H('A rectangle’s diagonals bisect each other.', `Half of ${S(BOARD.diag.coef)}.`, S(BOARD.half) + '.'), solution: `${S(BOARD.diag.coef)} ÷ 2 = ${S(BOARD.half)} in.` }),
  'rr-blank-check': choice(`A cut plaque blank has opposite sides of ${SIGNS.plaque.w} and ${SIGNS.plaque.h} in, but its diagonals measure 21.5 and 21.8 in. Is it a true rectangle?`, 21.5 === 21.8 ? 'yes' : 'no', [['yes', 'rect-eyeball', 'Equal sides aren’t enough: the diagonals must match.']],
    { ideas: ['rectangle-properties'], level: 'intermediate', keepOrder: true, hints: H('Equal opposite sides make it a parallelogram.', 'A rectangle also needs equal diagonals.', '21.5 ≠ 21.8.'), solution: 'No: it’s a parallelogram whose corners aren’t square.' }),
  'rr-rect-algebra': fields([{ id: 'x', label: 'x', answer: rectX, traps: [] }, { id: 'd', label: 'Diagonal', unit: 'in', answer: 2 * rectX + 4, traps: [] }],
    { ideas: ['rectangle-properties'], level: 'advanced', prompt: 'A rectangular blank’s diagonals are (2x + 4) and (3x − 5) in. Find x and the diagonal.',
      hints: H('A rectangle’s diagonals are equal.', '2x + 4 = 3x − 5.', `x = ${rectX}.`), solution: `x = ${rectX}, so each diagonal is ${2 * rectX + 4} in.` }),
  'rr-diamond-diag': root(DIAMOND.diag, { ideas: ['square-properties'], level: 'intermediate', unit: 'in', prompt: `The warning diamond is ${an(DIAMOND.side)} ${DIAMOND.side} in square. How long is its diagonal? (Nearest hundredth, or exact.)`, traps: [trap(2 * DIAMOND.side, 'square-diag-double', 'The diagonal is the side × √2, not × 2.')],
    hints: H('Half the square is a 45-45-90 triangle.', 'Hypotenuse = leg × √2.', `${DIAMOND.side}√2.`), solution: `${RT(DIAMOND.diag)} in.` }),
  'rr-diamond-height': num(DIAMOND.top.value, { ideas: ['square-properties'], level: 'advanced', unit: 'ft', tolerance: ROOT_TOL, prompt: `Hung on its point, the diamond’s lowest point is ${DIAMOND.top.a} ft up (the MUTCD’s minimum, F7). How high is its top, in feet? (Nearest hundredth.)`,
    traps: [trap(DIAMOND.top.a + DIAMOND.side / 12, 'side-for-diagonal', 'On its point, the diamond stands a diagonal tall, not a side.')],
    hints: H('On its point, its height is its diagonal.', `${surdText(DIAMOND.diag)} in = 1.5√2 ft ≈ ${r2(DIAMOND.diag.value / 12).toFixed(2)} ft.`, `${DIAMOND.top.a} + ${r2(DIAMOND.diag.value / 12).toFixed(2)}.`), solution: `${AB(DIAMOND.top)} ft.` }),
  'rr-diamond-props': multi([['a', 'all sides equal', true], ['b', 'all angles 90°', true], ['c', 'diagonals equal', true], ['d', 'diagonals perpendicular', true], ['e', 'diagonals bisect each other', true], ['f', 'diagonals as long as the sides', false, 'square-diag-double', 'The diagonal is the side × √2.']],
    { ideas: ['square-properties'], level: 'intermediate', prompt: 'Tick every property of the warning diamond.', missedCode: () => 'rhombus-not-square', missedMessage: 'It’s a rectangle too.',
      hints: H('It’s a square.', 'A square is a rectangle and a rhombus.', 'Every property of both.'), solution: 'A square has every rectangle property (equal diagonals) and every rhombus property (perpendicular diagonals). Its diagonals are longer than its sides.' }),
  'rr-rhombus-side': root(RHOMBUS.side, { ideas: ['rhombus-properties'], level: 'intermediate', unit: 'in', prompt: `The rhombus marker’s diagonals are ${RHOMBUS.d1} and ${RHOMBUS.d2} in. How long is a side?`, traps: [trap(hypotenuse(RHOMBUS.d1, RHOMBUS.d2).value, 'full-diagonals', 'Use half of each diagonal.')],
    hints: H('The diagonals bisect each other at right angles.', `Legs ${RHOMBUS.d1 / 2} and ${RHOMBUS.d2 / 2}.`, `√(${(RHOMBUS.d1 / 2) ** 2} + ${(RHOMBUS.d2 / 2) ** 2}).`), solution: `√(${RHOMBUS.d1 / 2}² + ${RHOMBUS.d2 / 2}²) = ${RT(RHOMBUS.side)} in.` }),
  'rr-rhombus-area': num(RHOMBUS.area, { ideas: ['rhombus-properties'], level: 'intermediate', unit: 'in²', prompt: 'What’s the rhombus marker’s area?', traps: [trap(RHOMBUS.d1 * RHOMBUS.d2, 'area-no-half', 'The rectangle around it is twice the rhombus.')],
    hints: H('Area = ½ × d₁ × d₂.', `½ × ${RHOMBUS.d1} × ${RHOMBUS.d2}.`, S(RHOMBUS.area) + '.'), solution: `${S(RHOMBUS.area)} in².` }),
  'rr-rhombus-angle': num(RHOMBUS.corner / 2, { ideas: ['rhombus-properties'], level: 'intermediate', unit: '°', prompt: `A second rhombus design has ${an(RHOMBUS.corner)} ${RHOMBUS.corner}° corner. The diagonal from that corner makes what angle with each side?`, traps: [trap(RHOMBUS.corner, 'bisect-forgot', 'The diagonal splits the corner in half.')],
    hints: H('A rhombus’s diagonals bisect its corners.', `Half of ${RHOMBUS.corner}.`, String(RHOMBUS.corner / 2) + '.'), solution: `${RHOMBUS.corner} ÷ 2 = ${RHOMBUS.corner / 2}°.` }),
  'rr-square-check': choice('A marker’s diagonals are equal, perpendicular and bisect each other. What’s its most exact name?', 'square', [['rectangle', 'rhombus-not-square', 'It has both properties.'], ['rhombus', 'rhombus-not-square', 'It has both properties.'], ['kite', 'name-wrong', 'A kite’s diagonals aren’t equal, and only one is cut in half.']],
    { ideas: ['square-properties'], level: 'advanced', keepOrder: true, hints: H('Equal diagonals in a parallelogram: rectangle.', 'Perpendicular diagonals: rhombus.', 'Both.'), solution: 'Both a rectangle and a rhombus: a square.' }),
  'kc-rr-1': root(hypotenuse(9, 12), { ideas: ['rectangle-properties'], level: 'beginner', unit: 'in', prompt: 'A 9 × 12 in rectangle. How long is a diagonal?', traps: [trap(21, 'add-legs', 'Use the Pythagorean theorem, not the sum.')],
    hints: H('Pythagoras.', '√(81 + 144).', '15.'), solution: '√225 = 15 in.' }),
  'kc-rr-2': root(hypotenuse(5, 12), { ideas: ['rhombus-properties'], level: 'intermediate', unit: 'in', prompt: 'A rhombus has diagonals of 10 and 24 in. How long is a side?', traps: [trap(hypotenuse(10, 24).value, 'full-diagonals', 'Use half of each diagonal.')],
    hints: H('Halves: 5 and 12.', '√(25 + 144).', '13.'), solution: '√169 = 13 in.' }),
  'kc-rr-3': choice('A parallelogram’s diagonals are equal. What’s the most exact name you can be sure of?', 'rectangle', [['square', 'rhombus-not-square', 'Equal sides aren’t known.'], ['rhombus', 'name-wrong', 'Equal diagonals make a rectangle, not a rhombus.'], ['kite', 'name-wrong', 'A parallelogram isn’t a kite.']],
    { ideas: ['rectangle-properties'], level: 'intermediate', keepOrder: true, hints: H('Equal diagonals in a parallelogram.', 'Nothing is said about the sides.', 'Rectangle.'), solution: 'A parallelogram with equal diagonals is a rectangle. Nothing says its sides are equal.' })
};
export const BLANK_IDS = ['rrx-diagonal', 'rrx-rhombus'];
export function blankPractice(n) {
  const W = blankSheet(n), [w, h] = W.rect, dg = hypotenuse(w, h), [d1, d2] = W.rhombus, side = hypotenuse(d1 / 2, d2 / 2), area = new Frac(d1 * d2, 2);
  return arrange({
    brief: `New blanks: ${an(w)} ${w} × ${h} in rectangle and a rhombus with diagonals ${d1} and ${d2} in.`,
    sheet: W,
    'rrx-diagonal': root(dg, { ideas: ['rectangle-properties'], level: 'beginner', unit: 'in', prompt: `${An(w)} ${w} × ${h} in blank. How long is a diagonal?`, traps: [trap(w + h, 'add-legs', 'Use the Pythagorean theorem, not the sum.')],
      hints: H('The diagonal is a hypotenuse.', `√(${w}² + ${h}²).`, `√${w * w + h * h}.`), solution: `√${w * w + h * h} = ${RT(dg)} in.` }),
    'rrx-rhombus': fields([{ id: 's', label: 'Side', unit: 'in', answer: side.value, traps: [trap(hypotenuse(d1, d2).value, 'full-diagonals', 'Use half of each diagonal.')] }, { id: 'a', label: 'Area', unit: 'in²', answer: area, traps: [trap(d1 * d2, 'area-no-half', 'Area = ½ × d₁ × d₂.')] }],
      { ideas: ['rhombus-properties'], level: 'intermediate', prompt: `A rhombus marker has diagonals of ${d1} and ${d2} in. Find its side and its area.`,
        hints: H('The diagonals bisect each other at right angles.', `Legs ${d1 / 2} and ${d2 / 2}.`, `Area = ½ × ${d1} × ${d2}.`), solution: `Side √(${d1 / 2}² + ${d2 / 2}²) = ${RT(side)} in; area ${S(area)} in².` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: The STOP Octagon
const polyOptions = ([prompt, answer, o], wrongs) => choice(prompt, answer, wrongs.map(w => [w, 'name-wrong', `${An(w)} ${w} has ${Object.entries(POLY_NAMES).find(([, v]) => v === w)[0]} sides.`]), { keepOrder: true, ...o });
const L4 = {
  'rp-name': polyOptions(['The STOP sign has 8 sides. Name the polygon.', nameOf(8), { ideas: ['name-polygons'], level: 'beginner', hints: H('“Octo” means eight.', 'Count the sides.', 'Octagon.'), solution: '8 sides: an octagon.' }], ['hexagon', 'decagon', 'nonagon']),
  'rp-regular': multi([['stop', 'STOP octagon', true], ['yield', 'YIELD triangle', true], ['diamond', 'warning diamond', true], ['plaque', 'plaque', false, 'regular-equal-angles', `Equal angles aren’t enough: its sides, ${SIGNS.plaque.w} and ${SIGNS.plaque.h}, differ.`], ['trap', 'guide trapezoid', false, 'name-wrong', 'Its sides and angles aren’t all equal.'], ['arrow', 'arrow marker', false, 'name-wrong', 'A kite’s sides and angles aren’t all equal.']],
    { ideas: ['name-polygons'], level: 'intermediate', prompt: 'Which signs are regular polygons?', missedCode: ids => (ids.includes('diamond') ? 'missed-one' : 'rhombus-not-square'), missedMessage: 'The diamond is a square: equal sides and equal angles.', missed: 'One more sign is regular.',
      hints: H('Regular means all sides equal and all angles equal.', 'The plaque’s sides differ.', 'The diamond is a square.'), solution: 'The octagon, the equilateral triangle and the square are regular. The rectangle, the trapezoid and the kite aren’t.' }),
  'rp-interior': num(OCT.interior, { ideas: ['regular-angle-measures'], level: 'beginner', unit: '°', prompt: 'What’s each interior angle of the regular octagon?', traps: [trap(OCT.sum, 'sum-not-each', 'That’s all eight together; divide by 8.'), trap(OCT.exterior, 'exterior-for-interior', `${S(OCT.exterior)}° is the turn at each corner.`)],
    hints: H('Sum = (8 − 2) × 180.', String(OCT.sum) + '.', '÷ 8.'), solution: `${OCT.sum} ÷ 8 = ${S(OCT.interior)}°.` }),
  'rp-central': num(OCT.central, { ideas: ['regular-angle-measures'], level: 'intermediate', unit: '°', prompt: 'What’s the octagon’s central angle (between lines from the centre to two neighbouring corners)?', traps: [trap(OCT.interior, 'exterior-for-interior', 'That’s the corner angle, not the angle at the centre.')],
    hints: H('A full turn round the centre.', '360 ÷ 8.', S(OCT.central) + '.'), solution: `360 ÷ 8 = ${S(OCT.central)}°.` }),
  'rp-corner': num(OCT.corner.value, { ideas: ['regular-angle-measures', 'regular-area'], level: 'advanced', unit: 'in', tolerance: ROOT_TOL, prompt: `Cut the octagon from ${an(OCT.width)} ${OCT.width} in square: the cut corners are right isosceles triangles with legs x, and each cut edge equals the flat side left between two cuts. Find x. (Nearest hundredth.)`,
    traps: [trap(OCT.width / 3, 'thirds', `Thirds leave a 6 in flat and ${an(r2(6 * Math.SQRT2).toFixed(2))} ${r2(6 * Math.SQRT2).toFixed(2)} in cut: not equal.`)],
    hints: H('Each cut edge is x√2.', `2x + x√2 = ${OCT.width}.`, `x = ${OCT.width} ÷ (2 + √2).`), solution: `x = ${OCT.width}/(2 + √2) = ${AB(OCT.corner)} in.` }),
  'rp-side': num(OCT.side.value, { ideas: ['regular-area'], level: 'advanced', unit: 'in', tolerance: ROOT_TOL, prompt: 'How long is the octagon’s side? (Nearest hundredth.)', traps: [trap(OCT.width / 3, 'thirds', 'Thirds make unequal sides: the cut edge is x√2.')],
    hints: H('Side = x√2.', `Or ${OCT.width} − 2x.`, `${OCT.width} − ${r2(2 * OCT.corner.value).toFixed(2)}.`), solution: `${OCT.width} − 2(${r2(OCT.corner.value).toFixed(2)}) ≈ ${AB(OCT.side)} in.` }),
  'rp-apothem': num(OCT.apothem, { ideas: ['regular-area'], level: 'beginner', unit: 'in', prompt: 'What’s the octagon’s apothem (the distance from the centre to the middle of a side)?', traps: [trap(OCT.width, 'apothem-width', 'The apothem is half the width.')],
    hints: H(`Flat to flat is ${OCT.width} in.`, 'The centre is halfway.', String(OCT.apothem) + '.'), solution: `${OCT.width} ÷ 2 = ${OCT.apothem} in.` }),
  'rp-area': num(OCT.area.value, { ideas: ['regular-area'], level: 'advanced', unit: 'in²', tolerance: 0.05, prompt: 'Find the octagon’s area: ½ × perimeter × apothem. (Nearest hundredth.)', traps: [trap(r2(2 * OCT.area.value), 'area-no-half', 'Area = ½ × perimeter × apothem.'), trap(OCT.width ** 2, 'square-area', 'That’s the whole square before the corners are cut.')],
    hints: H(`Perimeter = 8 × ${r2(OCT.side.value).toFixed(2)} ≈ ${r2(OCT.perimeter.value).toFixed(2)}.`, `× ${OCT.apothem}.`, '÷ 2.'), solution: `½ × ${r2(OCT.perimeter.value).toFixed(2)} × ${OCT.apothem} ≈ ${r2(OCT.area.value).toFixed(2)} in² (exactly ${OCT.area.text}).` }),
  'rp-area-check': num(octAreaCheck(), { ideas: ['regular-area'], level: 'advanced', unit: 'in²', tolerance: 0.05, prompt: 'Check it another way: the square’s area minus the four corner triangles. (Nearest hundredth.)', traps: [trap(r2(OCT.width ** 2 - 4 * OCT.corner.value ** 2), 'area-no-half', 'Each corner is a triangle: half of x².')],
    hints: H(`${OCT.width ** 2} minus four triangles.`, `Each is ½ × ${r2(OCT.corner.value).toFixed(2)}².`, `${OCT.width ** 2} − 2 × ${r2(OCT.corner.value).toFixed(2)}².`), solution: `${OCT.width ** 2} − 4 × ½ × ${r2(OCT.corner.value).toFixed(2)}² ≈ ${r2(octAreaCheck()).toFixed(2)} in²: the same.` }),
  'rp-yield-area': root(YIELD.area, { ideas: ['regular-area'], level: 'intermediate', unit: 'in²', prompt: `The YIELD triangle has ${YIELD.side} in sides and height ${surdText(YIELD.height)}. What’s its area? (Nearest hundredth, or exact.)`, traps: [trap(YIELD.side * YIELD.side / 2, 'slant-height', `Use the height ${surdText(YIELD.height)}, not the side ${YIELD.side}.`)],
    hints: H('½ × base × height.', `½ × ${YIELD.side} × ${surdText(YIELD.height)}.`, surdText(YIELD.area) + '.'), solution: `${RT(YIELD.area)} in².` }),
  'rp-hex-area': root(KIOSK.area, { ideas: ['regular-area'], level: 'advanced', unit: 'ft²', prompt: `The kiosk roof is a regular hexagon with ${KIOSK.side} ft sides and apothem ${surdText(KIOSK.apothem)} ft. What’s its area? (Nearest hundredth, or exact.)`, traps: [trap(r2(2 * KIOSK.area.value), 'area-no-half', 'Area = ½ × perimeter × apothem.')],
    hints: H(`Perimeter ${KIOSK.n * KIOSK.side}.`, `½ × ${KIOSK.n * KIOSK.side} × ${surdText(KIOSK.apothem)}.`, surdText(KIOSK.area) + '.'), solution: `${RT(KIOSK.area)} ft².` }),
  'kc-rp-1': num(regularInterior(6), { ideas: ['regular-angle-measures'], level: 'beginner', unit: '°', prompt: 'What’s each interior angle of a regular hexagon?', traps: [trap(regularExterior(6), 'exterior-for-interior', 'That’s the turn; the corner is 180 minus it.')],
    hints: H('Sum 720.', '÷ 6.', '120.'), solution: '720 ÷ 6 = 120°.' }),
  'kc-rp-2': num(regularInterior(20), { ideas: ['regular-angle-measures'], level: 'intermediate', unit: '°', prompt: 'What’s each interior angle of a regular 20-gon?', traps: [trap(regularExterior(20), 'exterior-for-interior', 'That’s the turn; the corner is 180 minus it.')],
    hints: H('Sum = 18 × 180.', String(interiorSum(20)) + '.', '÷ 20.'), solution: `${interiorSum(20)} ÷ 20 = ${S(regularInterior(20))}°.` }),
  'kc-rp-3': root(sqrtExact(150 * 150 * 3), { ideas: ['regular-area'], level: 'advanced', unit: 'ft²', prompt: 'A regular hexagon with 10 ft sides has apothem 5√3 ft. What’s its area? (Nearest hundredth, or exact.)', traps: [trap(r2(2 * 150 * Math.sqrt(3)), 'area-no-half', 'Area = ½ × perimeter × apothem.')],
    hints: H('Perimeter 60.', '½ × 60 × 5√3.', '150√3.'), solution: `${RT(sqrtExact(150 * 150 * 3))} ft².` })
};
function octAreaCheck() { return OCT.width ** 2 - 4 * 0.5 * OCT.corner.value ** 2; }
export const FACE_IDS = ['rpx-name', 'rpx-angles', 'rpx-area'];
export function facePractice(n) {
  const W = faceSheet(n), k = W.n, [nA, as, aa] = W.area, A = regularArea(nA, as, aa), others = Object.values(POLY_NAMES).filter(v => v !== nameOf(k) && v !== 'triangle' && v !== 'quadrilateral' && v !== 'heptagon').slice(0, 3);
  return arrange({
    brief: `New sign faces: a regular ${k}-sided polygon, and a regular ${nA}-gon with ${as} in sides.`,
    sheet: W,
    'rpx-name': polyOptions([`A regular sign face has ${k} sides. Name the polygon.`, nameOf(k), { ideas: ['name-polygons'], level: 'beginner', hints: H('Count the sides.', `${k} sides.`, nameOf(k) + '.'), solution: `${k} sides: ${an(nameOf(k))} ${nameOf(k)}.` }], others),
    'rpx-angles': fields([{ id: 'i', label: 'Interior angle', unit: '°', answer: regularInterior(k), traps: [trap(regularExterior(k), 'exterior-for-interior', 'That’s the turn; the corner is 180 minus it.')] }, { id: 'e', label: 'Exterior angle', unit: '°', answer: regularExterior(k), traps: [trap(regularInterior(k), 'interior-for-exterior', 'That’s the corner; the turn is 180 minus it.')] }],
      { ideas: ['regular-angle-measures'], level: 'intermediate', prompt: `Find each interior angle and each exterior angle of a regular ${nameOf(k)}.`,
        hints: H(`Exterior = 360 ÷ ${k}.`, `Interior = (${k} − 2) × 180 ÷ ${k}.`, 'They add to 180°.'), solution: `Exterior ${S(regularExterior(k))}°, interior ${S(regularInterior(k))}°.` }),
    'rpx-area': num(A, { ideas: ['regular-area'], level: 'advanced', unit: 'in²', prompt: `A regular ${nA}-gon has ${as} in sides and a measured apothem of ${aa} in. What’s its area?`, traps: [trap(A.mul(2), 'area-no-half', 'Area = ½ × perimeter × apothem.')],
      hints: H(`Perimeter = ${nA} × ${as} = ${nA * as}.`, `½ × ${nA * as} × ${aa}.`, S(A) + '.'), solution: `½ × ${nA * as} × ${aa} = ${S(A)} in².` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: Closing the Loop
const lp = LOOP.corners, given4 = lp.slice(0, 4), turns4 = LOOP.turns.slice(0, 4), loopX = (720 - 120) / 6;
const L5 = {
  'ie-sum-pent': num(interiorSum(5), { ideas: ['interior-sum'], level: 'beginner', unit: '°', prompt: 'The Basin Loop on the map is a pentagon. What do its interior angles add to?', traps: [trap(5 * 180, 'n-not-minus-2', 'From one corner you get n − 2 triangles.'), trap(360, 'sum-360', '360° is the turns’ total, not the corners’.')],
    hints: H('Split it into triangles from one corner.', '5 − 2 = 3 triangles.', '3 × 180.'), solution: `${interiorSum(5)}°.` }),
  'ie-sum-hex': num(interiorSum(6), { ideas: ['interior-sum'], level: 'beginner', unit: '°', prompt: 'What do a hexagon’s interior angles add to?', traps: [trap(6 * 180, 'n-not-minus-2', 'From one corner you get n − 2 triangles.')],
    hints: H('(n − 2) × 180.', '4 × 180.', String(interiorSum(6)) + '.'), solution: `${interiorSum(6)}°.` }),
  'ie-missing': num(LOOP.sum - given4.reduce((s, v) => s + v, 0), { ideas: ['interior-sum'], level: 'intermediate', unit: '°', prompt: `Four of the loop’s corners are ${given4.join('°, ')}°. What’s the fifth?`, traps: [trap(interiorSum(6) - given4.reduce((s, v) => s + v, 0), 'n-count-wrong', 'It’s a pentagon: 540°, not 720°.')],
    hints: H(`They add to ${LOOP.sum}.`, `${given4.join(' + ')} = ${given4.reduce((s, v) => s + v, 0)}.`, `${LOOP.sum} − ${given4.reduce((s, v) => s + v, 0)}.`), solution: `${LOOP.sum} − ${given4.reduce((s, v) => s + v, 0)} = ${lp[4]}°.` }),
  'ie-turns': num(360 - turns4.reduce((s, v) => s + v, 0), { ideas: ['exterior-sum'], level: 'intermediate', unit: '°', prompt: `Four of the loop’s turns are ${turns4.join('°, ')}°. What’s the fifth turn?`, traps: [trap(lp[4], 'interior-for-exterior', `That’s the corner; the turn is 180 − ${lp[4]}.`)],
    hints: H('The turns add to 360.', `${turns4.join(' + ')} = ${turns4.reduce((s, v) => s + v, 0)}.`, `360 − ${turns4.reduce((s, v) => s + v, 0)}.`), solution: `${LOOP.turns[4]}°.` }),
  'ie-turn-from-int': num(180 - lp[2], { ideas: ['exterior-sum'], level: 'beginner', unit: '°', prompt: `A corner of the loop is ${lp[2]}°. What’s the turn there?`, traps: [trap(lp[2], 'interior-for-exterior', 'The turn is 180 minus the corner.')],
    hints: H('Turn + corner = 180.', `180 − ${lp[2]}.`, String(180 - lp[2]) + '.'), solution: `${180 - lp[2]}°.` }),
  'ie-regular-ext': num(OCT.exterior, { ideas: ['exterior-sum'], level: 'beginner', unit: '°', prompt: 'What’s the STOP octagon’s exterior angle?', traps: [trap(OCT.interior, 'exterior-for-interior', 'That’s the corner; the turn is 360 ÷ n.')],
    hints: H('360 ÷ n.', '360 ÷ 8.', S(OCT.exterior) + '.'), solution: `${S(OCT.exterior)}°.` }),
  'ie-find-n-ext': num(sidesFromExterior(24), { ideas: ['find-n'], level: 'intermediate', prompt: 'A regular polygon’s exterior angle is 24°. How many sides does it have?', traps: [trap(180 / 24, 'find-n-180', 'The turns make 360°, not 180°.')],
    hints: H('n = 360 ÷ exterior.', '360 ÷ 24.', String(sidesFromExterior(24)) + '.'), solution: `${sidesFromExterior(24)} sides.` }),
  'ie-find-n-int': num(sidesFromInterior(140), { ideas: ['find-n'], level: 'advanced', prompt: 'A regular polygon’s interior angle is 140°. How many sides does it have?', traps: [trap(r2(360 / 140), 'find-n-interior', 'Find the exterior angle first: 180 − 140.')],
    hints: H('Exterior = 180 − 140.', '40.', '360 ÷ 40.'), solution: `${sidesFromInterior(140)} sides.` }),
  'ie-impossible': choice('Can a regular polygon have 130° interior angles?', sidesFromInterior(130) === null ? 'no' : 'yes', [[sidesFromInterior(130) === null ? 'yes' : 'no', 'not-whole-n', 'n must be a whole number: 360 ÷ 50 = 7.2.']],
    { ideas: ['find-n'], level: 'advanced', keepOrder: true, hints: H('Exterior = 50.', '360 ÷ 50 = 7.2.', 'Sides come in whole numbers.'), solution: 'No: 7.2 sides is impossible.' }),
  'ie-algebra': fields([{ id: 'x', label: 'x', answer: loopX, traps: [trap((540 - 120) / 6, 'n-count-wrong', 'Six corners: use 720°, not 540°.')] }, { id: 'l', label: 'Largest angle', unit: '°', answer: loopX + 40, traps: [] }],
    { ideas: ['interior-sum'], level: 'advanced', prompt: 'A six-corner loop’s angles are x, x, x + 20, x + 20, x + 40 and x + 40 degrees. Find x and the largest angle.',
      hints: H(`A hexagon: ${interiorSum(6)}°.`, `6x + 120 = ${interiorSum(6)}.`, `x = ${loopX}.`), solution: `6x + 120 = ${interiorSum(6)}, so x = ${loopX}; the largest is ${loopX + 40}°.` }),
  'ie-sum-n': num(1440 / 180 + 2, { ideas: ['interior-sum', 'find-n'], level: 'advanced', prompt: 'A loop’s interior angles add to 1440°. How many corners does it have?', traps: [trap(1440 / 180, 'n-not-minus-2', '1440 ÷ 180 = 8 is n − 2.')],
    hints: H('(n − 2) × 180 = 1440.', 'n − 2 = 8.', 'n = 10.'), solution: '10 corners.' }),
  'kc-ie-1': num(interiorSum(7), { ideas: ['interior-sum'], level: 'beginner', unit: '°', prompt: 'What do a heptagon’s interior angles add to?', traps: [trap(7 * 180, 'n-not-minus-2', 'From one corner you get n − 2 triangles.')],
    hints: H('(7 − 2) × 180.', '5 × 180.', '900.'), solution: '900°.' }),
  'kc-ie-2': num(regularExterior(12), { ideas: ['exterior-sum'], level: 'beginner', unit: '°', prompt: 'What’s a regular dodecagon’s exterior angle?', traps: [trap(regularInterior(12), 'exterior-for-interior', 'That’s the corner; the turn is 360 ÷ 12.')],
    hints: H('Exterior = 360 ÷ n.', 'A dodecagon has 12 sides.', '360 ÷ 12.'), solution: '30°.' }),
  'kc-ie-3': num(sidesFromExterior(36), { ideas: ['find-n'], level: 'intermediate', prompt: 'A regular polygon’s exterior angle is 36°. How many sides does it have?', traps: [trap(180 / 36, 'find-n-180', 'A full trip turns 360°.')],
    hints: H('n = 360 ÷ exterior.', '360 ÷ 36.', '10.'), solution: '10 sides.' })
};
export const LOOP_IDS = ['iex-missing', 'iex-find-n'];
export function loopPractice(n) {
  const W = loopSheet(n), sum = interiorSum(W.k), got = W.given.reduce((s, v) => s + v, 0), miss = sum - got, nn = sidesFromExterior(W.ext);
  return arrange({
    brief: `New loops: ${an(W.k)} ${W.k}-corner loop and ${an(W.ext)} ${W.ext}° turn.`,
    sheet: W,
    'iex-missing': num(miss, { ideas: ['interior-sum'], level: 'intermediate', unit: '°', prompt: `${An(W.k)} ${W.k}-corner loop has corners of ${W.given.join('°, ')}°. What’s the missing corner?`, traps: [trap(W.k * 180 - got, 'n-not-minus-2', 'From one corner you get n − 2 triangles.')],
      hints: H(`The sum is (${W.k} − 2) × 180 = ${sum}.`, `The given ones add to ${got}.`, `${sum} − ${got}.`), solution: `${sum} − ${got} = ${miss}°.` }),
    'iex-find-n': num(nn, { ideas: ['find-n', 'exterior-sum'], level: 'intermediate', prompt: `A regular polygon’s exterior angle is ${W.ext}°. How many sides does it have?`, traps: [trap(180 / W.ext, 'find-n-180', 'A full trip turns 360°.')],
      hints: H('n = 360 ÷ exterior.', `360 ÷ ${W.ext}.`, String(nn) + '.'), solution: `${nn} sides.` })
  }, 'v' + n);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'quads', n: 1, title: 'Properties of Quadrilaterals', short: 'Properties of Quadrilaterals', minutes: '30', focus: 'Properties of Quadrilaterals', badge: 'Properties of Quadrilaterals', blurb: 'Sort every sign into the quadrilateral family, and use trapezoid and kite properties on the guide sign and the arrow marker.', graded: Object.keys(L1) },
  { id: 'parallelograms', n: 2, title: 'Parallelograms', short: 'Parallelograms', minutes: '30', focus: 'Parallelograms', badge: 'Parallelograms', blurb: 'Prove the slash marker is a true parallelogram on the design grid, with slopes and midpoints, and find a missing corner.', graded: Object.keys(L2) },
  { id: 'rectangles', n: 3, title: 'Rectangles and Rhombuses', short: 'Rectangles and Rhombuses', minutes: '30', focus: 'Rectangles and Rhombuses', badge: 'Rectangles and Rhombuses', blurb: 'Check the sign blanks by their diagonals, work out why the warning diamond is a square, and size the rhombus marker.', graded: Object.keys(L3) },
  { id: 'regular', n: 4, title: 'Regular Polygons', short: 'Regular Polygons', minutes: '30', focus: 'Regular Polygons', badge: 'Regular Polygons', blurb: 'Cut a STOP octagon from an 18 in square, find its angles and its area two ways, and size the YIELD and the kiosk roof.', graded: Object.keys(L4) },
  { id: 'angles', n: 5, title: 'Interior and Exterior Angles', short: 'Interior and Exterior Angles', minutes: '30', focus: 'Interior and Exterior Angles', badge: 'Interior and Exterior Angles', blurb: 'Ride the loop on the map: corners add to (n − 2) × 180°, turns add to 360°, and one angle tells you the number of sides.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  quads: { ids: SIGN_IDS, questions: signPractice, button: 'New sign blanks', note: 'A new shape, a new trapezoid, a new angle.' },
  parallelograms: { ids: MARKER_IDS, questions: markerPractice, button: 'New marker drafts', note: 'New corners and a new angle.' },
  rectangles: { ids: BLANK_IDS, questions: blankPractice, button: 'New blanks', note: 'A new rectangle and a new rhombus.' },
  regular: { ids: FACE_IDS, questions: facePractice, button: 'New sign faces', note: 'A new regular polygon.' },
  angles: { ids: LOOP_IDS, questions: loopPractice, button: 'New loops', note: 'A new loop and a new turn.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): ten items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-classify', 'f-trapezoid', 'f-parallelogram', 'f-coordinate', 'f-rectangle', 'f-rhombus', 'f-regular-angle', 'f-regular-area', 'f-interior-sum', 'f-find-n'];
export const PASS_MARK = 8;   // of 10, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = { 'f-classify': ['classify-quadrilaterals', 'quadrilateral-hierarchy'], 'f-trapezoid': ['trapezoids-kites'], 'f-parallelogram': ['parallelogram-properties'], 'f-coordinate': ['coordinate-parallelograms', 'prove-parallelogram'],
  'f-rectangle': ['rectangle-properties'], 'f-rhombus': ['rhombus-properties'], 'f-regular-angle': ['name-polygons', 'regular-angle-measures'], 'f-regular-area': ['regular-area'], 'f-interior-sum': ['interior-sum'], 'f-find-n': ['find-n', 'exterior-sum'] };
export function finalQuestions(roundNo) {
  const R = ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length], ideas = id => FINAL_SKILLS[id];
  const [b1, b2] = R.trap, mid = new Frac(b1 + b2, 2), cons = 180 - R.par;
  const [A, B, C] = R.quad, Dd = fourthVertex(A, B, C), Dw = fourthVertex(B, A, C);
  const [w, h] = R.rect, dg = hypotenuse(w, h), [d1, d2] = R.rh, side = hypotenuse(d1 / 2, d2 / 2);
  const k = R.reg, ri = regularInterior(k), re = regularExterior(k);
  const [nA, as, aa] = R.area, ar = regularArea(nA, as, aa);
  const [ln, la] = R.loop, got = la.reduce((s, v) => s + v, 0), miss = interiorSum(ln) - got;
  const nn = sidesFromExterior(R.ext);
  return arrange({
    brief: `Round ${R.id}: a new set of fictional Basin Loop signs and markers, with new numbers.`,
    round: R,
    'f-classify': nameChoice(`A marker has corners ${R.clsPts.map(pt).join(', ')} (in order). What’s its most exact name?`, R.clsPts, { ideas: ideas('f-classify'), level: 'intermediate',
      hints: H('Which sides are parallel (equal slopes)?', 'Which sides are equal? Any right angles?', 'Give the most exact name that fits.'), solution: `It’s ${an(R.cls)} ${R.cls}: ${familyReason(R.clsPts)}` }),
    'f-trapezoid': num(mid, { ideas: ideas('f-trapezoid'), level: 'beginner', unit: 'in', prompt: `A guide sign’s bases are ${b1} and ${b2} in. How long is its midsegment?`, traps: [trap(b1 + b2, 'midseg-sum', 'Add, then halve.')],
      hints: H('Average the bases.', `(${b1} + ${b2}) ÷ 2.`, S(mid) + '.'), solution: `(${b1} + ${b2}) ÷ 2 = ${S(mid)} in.` }),
    'f-parallelogram': num(cons, { ideas: ideas('f-parallelogram'), level: 'beginner', unit: '°', prompt: `A parallelogram marker has ${an(R.par)} ${R.par}° corner. Find a consecutive angle.`, traps: [trap(R.par, 'consecutive-equal', 'Consecutive angles add to 180°.')],
      hints: H('Consecutive angles add to 180°.', `180 − ${R.par}.`, String(cons) + '.'), solution: `${cons}°.` }),
    'f-coordinate': point(Dd, { ideas: ideas('f-coordinate'), level: 'intermediate', prompt: `A${pt(A)}, B${pt(B)}, C${pt(C)}. Place D so that ABCD is a parallelogram (its diagonals then bisect each other).`, traps: [{ p: Dw, code: 'vertex-order', message: 'That corner is opposite A. D sits opposite B: A + C − B.' }],
      hints: H('D is opposite B.', 'D = A + C − B.', `(${A[0]} + ${C[0]} − ${B[0]}, ${A[1]} + ${C[1]} − ${B[1]}).`), solution: `D = ${pt(Dd)}: AC and BD then share the midpoint ${pt([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2])}.` }),
    'f-rectangle': root(dg, { ideas: ideas('f-rectangle'), level: 'beginner', unit: 'in', prompt: `${An(w)} ${w} × ${h} in blank. How long is a diagonal?`, traps: [trap(w + h, 'add-legs', 'Use the Pythagorean theorem, not the sum.')],
      hints: H('The diagonal is a hypotenuse.', `√(${w}² + ${h}²).`, `√${w * w + h * h}.`), solution: `${RT(dg)} in.` }),
    'f-rhombus': root(side, { ideas: ideas('f-rhombus'), level: 'intermediate', unit: 'in', prompt: `A rhombus marker has diagonals of ${d1} and ${d2} in. How long is a side?`, traps: [trap(hypotenuse(d1, d2).value, 'full-diagonals', 'Use half of each diagonal.')],
      hints: H('The diagonals bisect each other at right angles.', `Legs ${d1 / 2} and ${d2 / 2}.`, `√(${(d1 / 2) ** 2} + ${(d2 / 2) ** 2}).`), solution: `${RT(side)} in.` }),
    'f-regular-angle': num(ri, { ideas: ideas('f-regular-angle'), level: 'intermediate', unit: '°', prompt: `What’s each interior angle of a regular ${nameOf(k)}?`, traps: [trap(re, 'exterior-for-interior', 'That’s the turn; the corner is 180 minus it.')],
      hints: H(`${An(nameOf(k))} ${nameOf(k)} has ${k} sides.`, `(${k} − 2) × 180 = ${interiorSum(k)}.`, `÷ ${k}.`), solution: `${interiorSum(k)} ÷ ${k} = ${S(ri)}°.` }),
    'f-regular-area': num(ar, { ideas: ideas('f-regular-area'), level: 'advanced', unit: 'in²', prompt: `A regular ${nA}-gon has ${as} in sides and a measured apothem of ${aa} in. What’s its area?`, traps: [trap(ar.mul(2), 'area-no-half', 'Area = ½ × perimeter × apothem.')],
      hints: H(`Perimeter = ${nA} × ${as} = ${nA * as}.`, `½ × ${nA * as} × ${aa}.`, S(ar) + '.'), solution: `½ × ${nA * as} × ${aa} = ${S(ar)} in².` }),
    'f-interior-sum': num(miss, { ideas: ideas('f-interior-sum'), level: 'intermediate', unit: '°', prompt: `${An(ln)} ${ln}-corner loop has corners of ${la.join('°, ')}°. What’s the missing corner?`, traps: [trap(ln * 180 - got, 'n-not-minus-2', 'From one corner you get n − 2 triangles.')],
      hints: H(`The sum is (${ln} − 2) × 180 = ${interiorSum(ln)}.`, `The given ones add to ${got}.`, `${interiorSum(ln)} − ${got}.`), solution: `${interiorSum(ln)} − ${got} = ${miss}°.` }),
    'f-find-n': num(nn, { ideas: ideas('f-find-n'), level: 'intermediate', prompt: `A regular polygon’s exterior angle is ${R.ext}°. How many sides does it have?`, traps: [trap(180 / R.ext, 'find-n-180', 'A full trip turns 360°.')],
      hints: H('n = 360 ÷ exterior.', `360 ÷ ${R.ext}.`, String(nn) + '.'), solution: `${nn} sides.` })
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

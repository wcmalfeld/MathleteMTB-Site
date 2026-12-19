// Panel Point: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) and feedback
// that names the mistake. Practice sheets and the final's rounds are built
// from the same functions with new numbers. Levels: Beginner, Intermediate,
// Advanced. The tests (scripts/test-panel-point.mjs) recompute every value.
// Pure; no DOM.

import { BRIDGE, M0, SHAPES, D45, WARREN_H, BRACE, LONGER, ROUNDS, roundSpan, PRACTICE_COUNT, cutSheet, angleSheet, matchSheet, modelSheet, tapeSheet, panelSheet, CRITERIA_CASES,
  Frac, S, RT, r2, val, surdText, sqrtExact, bySides, byAnglesSq, byAngles, canForm, thirdSideRange, hypotenuse, legOf, spaceDiagonal, special45, special45FromHyp, special3060, shortFromLong } from './model.js';
import { speakNotation, shortFromHyp } from '../../lesson-kit/triangles.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
const N = v => val(v);
const ROOT_TOL = 0.01;   // root answers: the decimal to the nearest hundredth (A7)
// said: what a screen reader hears in place of notation such as ∠ or ≅ (spec B5).
const opt = (id, text, correct, code, feedback, said) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: said || null });
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, fig: o.fig, keepOrder: o.keepOrder,
  options: [Array.isArray(right) ? opt('a', right[0], true, null, null, right[1]) : opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2], w[3]))], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: N(value), code, message });
const num = (answer, o) => ({ type: 'number', tolerance: 1e-6, ...o, answer: N(answer) });
const root = (s, o) => num(s, { tolerance: s.rad === 1 ? 1e-6 : ROOT_TOL, ...o });
const fields = (fs, o) => ({ type: 'fields', ...o, fields: fs.map(f => ({ tolerance: 1e-6, ...f, answer: N(f.answer) })) });
// Tick-all: options [id, text, correct, code, feedback]; every proper part of the right set is a "missed one" set trap.
function multi(options, o) {
  const right = options.filter(x => x[2]).map(x => x[0]), parts = [];
  for (let m = 1; m < (1 << right.length) - 1; m++) parts.push(right.filter((_, i) => m & (1 << i)));
  return { type: 'multi', ...o, options: options.map(([id, t, c, code, fb, said]) => opt(id, t, c, code, fb, said)),
    setTraps: parts.map(ids => ({ ids, code: 'missed-one', message: o.missed || 'Check every option.' })) };
}
// Classification, criteria and corner lists show a fixed natural order, so the right answer sits in its
// natural place (never always first); every other choice gets a fixed shuffle (B2).
const NATURAL = ['equilateral', 'isosceles', 'scalene', 'acute', 'right', 'obtuse', 'SSS', 'SAS', 'ASA', 'AAS', 'HL', 'not enough',
  'acute (too tight)', 'right (square)', 'obtuse (too open)', 'yes', 'no', 'no, acute', 'no, obtuse'];
const rank = t => { const i = NATURAL.indexOf(t); return i < 0 ? NATURAL.length : i; };
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.speak = speakNotation;   // △ ≅ ∠ ~ √ read as words (B5)
    if (x.type !== 'choice' && x.type !== 'multi') continue;
    if (x.keepOrder) { x.options = x.options.map((o, i) => [o, i]).sort((a, b) => rank(a[0].text) - rank(b[0].text) || a[1] - b[1]).map(([o]) => o); continue; }
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 18 skills (spec A2)
export const TOPICS = {
  'geo.triangle-classification': ['by-sides', 'by-angles', 'triangle-inequality'],
  'geo.triangle-angle-relationships': ['angle-sum', 'exterior-angle', 'isosceles-angles'],
  'geo.triangle-congruence': ['congruence-criteria', 'prove-congruent', 'use-congruence'],
  'geo.similar-triangles': ['similarity-criteria', 'proportions', 'indirect-measurement'],
  'geo.pythagorean-theorem': ['find-sides', 'converse', 'pythagorean-applications'],
  'geo.special-right-triangles': ['forty-five', 'thirty-sixty', 'special-applications']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'by-sides': 'Classifying by sides', 'by-angles': 'Classifying by angles', 'triangle-inequality': 'The triangle inequality',
  'angle-sum': 'The angle sum', 'exterior-angle': 'Exterior angles', 'isosceles-angles': 'Isosceles base angles',
  'congruence-criteria': 'Choosing a congruence criterion', 'prove-congruent': 'Proving triangles congruent', 'use-congruence': 'Using congruent triangles',
  'similarity-criteria': 'Showing triangles similar', proportions: 'Proportions and scale', 'indirect-measurement': 'Indirect measurement',
  'find-sides': 'Finding a side with Pythagoras', converse: 'The converse: right, acute or obtuse', 'pythagorean-applications': 'Pythagoras in the deck and in 3-D',
  'forty-five': '45-45-90 triangles', 'thirty-sixty': '30-60-90 triangles', 'special-applications': 'Comparing layouts'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'classify', name: 'Triangle Classification', ideas: TOPICS['geo.triangle-classification'] },
  { id: 'angles', name: 'Triangle Angle Relationships', ideas: TOPICS['geo.triangle-angle-relationships'] },
  { id: 'congruence', name: 'Triangle Congruence', ideas: TOPICS['geo.triangle-congruence'] },
  { id: 'similar', name: 'Similar Triangles', ideas: TOPICS['geo.similar-triangles'] },
  { id: 'pythagoras', name: 'Pythagorean Theorem', ideas: TOPICS['geo.pythagorean-theorem'] },
  { id: 'special', name: 'Special Right Triangles', ideas: TOPICS['geo.special-right-triangles'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'sides-count': 'Miscounts equal sides', 'iso-equi': 'Confuses isosceles and equilateral', 'one-angle-only': 'Classifies by one angle, not the largest', 'angles-wrong': 'Misreads acute, right, obtuse',
  'equal-ok': 'Thinks two sides adding exactly to the third make a triangle', 'short-sum': 'Misses that two short sides can’t reach', 'right-only': 'Thinks the third side must make a right triangle',
  'diff-forgot': 'Forgets the lower bound', 'strict-inequality': 'Allows equality', 'missed-one': 'Ticks some but not all right options',
  'exterior-for-interior': 'Gives the exterior angle when the interior was asked', 'sum-not-third': 'Gives the sum of two angles as the third', 'remote-one': 'Uses one remote angle',
  'interior-for-exterior': 'Gives the interior angle at the vertex', 'exterior-in-sum': 'Adds the exterior angle into the 180 sum', 'iso-not-halved': 'Doesn’t halve for the base angles',
  'apex-copy': 'Gives the apex angle as a base angle', 'one-base-only': 'Subtracts only one base angle', 'iso-sum-180': 'Sets the base angles’ sum to 180', 'right-angle-forgot': 'Leaves out the right angle',
  'x-not-angle': 'Gives x instead of the angle', 'criterion-wrong': 'Picks a criterion that doesn’t match the given parts', 'included-angle': 'Confuses included and non-included parts',
  'ssa-confusion': 'Treats SSA as a criterion (or misses that SAS applies)', 'extra-fact': 'Adds an unneeded fact to a proof', 'reason-wrong': 'Gives a reason that doesn’t apply',
  'wrong-part': 'Uses a non-matching part', 'wrong-angle': 'Matches the wrong angle', 'sign-error': 'Subtracts instead of adding when solving', 'x-not-length': 'Gives x instead of the length',
  'unit-convert': 'Forgets feet ↔ inches', 'scale-flip': 'Multiplies when it should divide, or flips the factor', 'additive-scale': 'Adds instead of multiplying to scale',
  'parallel-missed': 'Misses that a parallel line makes a similar triangle', 'similar-congruent': 'Thinks similar means equal', 'ratio-flip': 'Sets up the proportion upside down',
  'add-legs': 'Adds the legs without squaring', 'no-root': 'Forgets the square root', 'subtract-squares': 'Subtracts for the hypotenuse', 'add-for-leg': 'Adds the squares for a leg',
  'subtract-sides': 'Subtracts lengths without squaring', 'converse-direction': 'Mixes up acute and obtuse in the converse', 'close-enough': 'Treats nearly equal as right',
  'not-simplest': 'Leaves a square factor under the root', 'two-d-only': 'Stops at the floor diagonal in 3-D', 'negative-length': 'Keeps a negative root as a length',
  'double-not-root2': 'Doubles instead of × √2', 'wrong-ratio': 'Uses √3 for 45° or √2 for 30-60-90', 'halve-hyp': 'Halves the hypotenuse for a 45° leg',
  'multiply-not-divide': 'Multiplies by √2 or √3 going to a shorter side', 'long-leg-wrong': 'Multiplies the wrong side by √3', 'short-for-long': 'Gives the short leg for the long one (or the reverse)',
  'long-for-short': 'Gives the long leg for the short one', 'double-long': 'Doubles the long leg for the hypotenuse', 'warren-angle': 'Uses the Warren’s 60° for the 45° panel', 'special-mixup': 'Compares layouts wrongly'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  classify: { label: 'Classification and the triangle inequality', codes: ['sides-count', 'iso-equi', 'one-angle-only', 'angles-wrong', 'equal-ok', 'short-sum', 'right-only', 'diff-forgot', 'strict-inequality', 'missed-one'] },
  angles: { label: 'Angle sums and exterior angles', codes: ['exterior-for-interior', 'sum-not-third', 'remote-one', 'interior-for-exterior', 'exterior-in-sum', 'right-angle-forgot', 'x-not-angle'] },
  isosceles: { label: 'Isosceles triangles', codes: ['iso-not-halved', 'apex-copy', 'one-base-only', 'iso-sum-180'] },
  congruence: { label: 'Congruence criteria and proof', codes: ['criterion-wrong', 'included-angle', 'ssa-confusion', 'extra-fact', 'reason-wrong', 'wrong-part', 'wrong-angle', 'sign-error', 'x-not-length', 'sign'] },
  similar: { label: 'Similarity and scale', codes: ['unit-convert', 'scale-flip', 'additive-scale', 'parallel-missed', 'similar-congruent', 'ratio-flip'] },
  pythagoras: { label: 'Pythagoras and the converse', codes: ['add-legs', 'no-root', 'subtract-squares', 'add-for-leg', 'subtract-sides', 'converse-direction', 'close-enough', 'not-simplest', 'two-d-only', 'negative-length'] },
  special: { label: 'Special right triangles', codes: ['double-not-root2', 'wrong-ratio', 'halve-hyp', 'multiply-not-divide', 'long-leg-wrong', 'short-for-long', 'long-for-short', 'double-long', 'warren-angle', 'special-mixup'] }
};

const B = BRIDGE, A = M0.ang;
const SIDE_FB = { equilateral: 'Equilateral needs all three sides equal.', isosceles: 'Isosceles needs two equal sides.', scalene: 'Scalene means no two sides are equal.' };
// Six names: one by sides, one by angles (tc-both, f-classify, the cut-list sheet).
function twoNames(sides, angles, o) {
  const fbSide = k => (k === 'isosceles' && sides === 'equilateral' ? ['iso-equi', 'It is isosceles too, but tick the most exact name: all three sides match, so equilateral.'] : ['sides-count', SIDE_FB[sides] + ' Count the equal sides again.']);
  const fbAngle = () => ['one-angle-only', 'Classify by the largest angle.'];
  const opts = ['equilateral', 'isosceles', 'scalene'].map(k => [k, k, k === sides, ...(k === sides ? [] : fbSide(k))])
    .concat(['acute', 'right', 'obtuse'].map(k => [k, k, k === angles, ...(k === angles ? [] : fbAngle())]));
  return multi(opts, { keepOrder: true, missed: 'Name it by sides and by angles: tick two.', ...o });
}
const CRIT = ['SSS', 'SAS', 'ASA', 'AAS', 'HL', 'not enough'];
// The criteria list with the spec's codes: ASA ↔ AAS (and SAS ↔ HL) are about included parts; "not enough" ↔ SAS is SSA.
function critChoice(prompt, right, o) {
  const fb = {
    SSS: ['criterion-wrong', 'SSS needs all three pairs of sides.'], SAS: right === 'not enough' ? ['ssa-confusion', 'SAS needs the angle between the two sides.'] : right === 'HL' ? ['included-angle', 'The right angle isn’t between the leg and the hypotenuse: that’s HL.'] : ['criterion-wrong', 'SAS needs two sides and the angle between them.'],
    ASA: right === 'AAS' ? ['included-angle', 'The known side isn’t between the two angles.'] : ['criterion-wrong', 'ASA needs two angles and the side between them.'],
    AAS: right === 'ASA' ? ['included-angle', 'The side runs from one angle to the other: it’s included.'] : ['criterion-wrong', 'AAS needs two angles and a side not between them.'],
    HL: right === 'not enough' ? ['criterion-wrong', 'HL is only for right triangles, with the hypotenuse.'] : ['criterion-wrong', 'HL is for right triangles: a hypotenuse and a leg.'],
    'not enough': right === 'SAS' || right === 'HL' ? ['ssa-confusion', right === 'HL' ? 'For right triangles, a hypotenuse and a leg are enough: HL.' : 'The angle is between the two sides, so SAS works.'] : ['criterion-wrong', 'There is enough here to prove it.']
  };
  return choice(prompt, right, CRIT.filter(c => c !== right).map(c => [c, ...fb[c]]), { keepOrder: true, ...o });
}

// ================================================================ Lesson 1: The Cut List
const L1 = {
  'tc-sides-pratt': choice('△U0L0L1 has sides 6, 8 and 10 ft. Classify it by its sides.', bySides(6, 8, 10), [['isosceles', 'sides-count', 'Isosceles needs two equal sides; 6, 8 and 10 are all different.'], ['equilateral', 'sides-count', 'Equilateral needs all three equal; 6, 8 and 10 are all different.']],
    { ideas: ['by-sides'], level: 'beginner', fig: 'end', keepOrder: true, hints: H('Are any sides equal?', '6, 8, 10: all different.', 'No equal sides: scalene.'), solution: 'No two sides are equal, so it’s scalene.' }),
  'tc-sides-warren': choice('A Warren panel has three 8 ft members. Classify it by its sides.', bySides(8, 8, 8), [['isosceles', 'iso-equi', 'It is isosceles, but the most exact name is equilateral: all three match.'], ['scalene', 'sides-count', 'All three sides are 8 ft.']],
    { ideas: ['by-sides'], level: 'beginner', keepOrder: true, hints: H('How many sides are equal?', 'All three.', 'All equal: equilateral.'), solution: 'All three sides are 8 ft: equilateral (and isosceles too).' }),
  'tc-sides-shallow': choice('The shallow Warren option has members of 10, 10 and 16 ft. Classify it by its sides.', bySides(10, 10, 16), [['equilateral', 'iso-equi', 'Only two sides are equal.'], ['scalene', 'sides-count', 'Two of them match.']],
    { ideas: ['by-sides'], level: 'intermediate', keepOrder: true, hints: H('Compare the three lengths.', 'Two are 10.', 'Two equal: isosceles.'), solution: 'Two sides are equal (10 and 10): isosceles.' }),
  'tc-angles-pratt': choice('In △U0L0L1 the post (vertical) meets the chord (horizontal) at L0. Classify the triangle by its angles.', 'right', [['acute', 'one-angle-only', 'Look at every angle: ∠L0 is 90°.'], ['obtuse', 'angles-wrong', 'No angle is over 90°.']],
    { ideas: ['by-angles'], level: 'beginner', fig: 'end', keepOrder: true, hints: H('What angle does vertical make with horizontal?', '90°.', 'One right angle: right.'), solution: '∠L0 = 90°, so it’s a right triangle.' }),
  'tc-angles-warren': choice('Each angle of the Warren panel is 60°. Classify it by its angles.', 'acute', [['right', 'angles-wrong', '60° is under 90°, for all three.'], ['obtuse', 'angles-wrong', '60° is under 90°, for all three.']],
    { ideas: ['by-angles'], level: 'beginner', keepOrder: true, hints: H('Is any angle 90° or more?', 'No, all are 60°.', 'All under 90°: acute.'), solution: 'Every angle is under 90°: acute.' }),
  'tc-angles-shallow': choice(`The drawing reads the shallow Warren’s angles as ${SHAPES.shallow.angles.join('°, ')}°. Classify it by its angles.`, byAnglesSq(...SHAPES.shallow.sq), [['acute', 'one-angle-only', `Two angles are acute, but the third, ${SHAPES.shallow.angles[2]}°, is obtuse.`], ['right', 'angles-wrong', 'No angle is exactly 90°.']],
    { ideas: ['by-angles'], level: 'intermediate', keepOrder: true, hints: H('Find the largest angle.', `${SHAPES.shallow.angles[2]}°.`, 'Over 90°: obtuse.'), solution: `One angle is ${SHAPES.shallow.angles[2]}°, more than 90°: obtuse.` }),
  'tc-both': twoNames(bySides(...SHAPES.half45.sq), byAnglesSq(...SHAPES.half45.sq), { ideas: ['by-sides', 'by-angles'], level: 'intermediate', prompt: `Half of a 45° square panel has sides 8, 8 and about ${r2(D45.value)} ft, and angles 45°, 45° and 90°. Tick both names that fit.`,
    hints: H('One name by sides, one by angles.', 'Two sides are 8.', 'One angle is 90°.'), solution: 'Two equal sides: isosceles. One right angle: right. It’s an isosceles right triangle.' }),
  'tc-ineq-cut': multi([['a', 'A: 6, 8, 10', canForm(6, 8, 10)], ['b', 'B: 3, 4, 8', canForm(3, 4, 8), 'short-sum', '3 + 4 = 7, shorter than 8: they can’t meet.'], ['c', 'C: 4, 5, 9', canForm(4, 5, 9), 'equal-ok', '4 + 5 = 9 exactly: the members would lie flat.'], ['d', 'D: 8, 8, 15', canForm(8, 8, 15)]],
    { ideas: ['triangle-inequality'], level: 'intermediate', prompt: 'Which sets of members can make a panel triangle?', missed: 'Check every set.',
      hints: H('Add the two shorter members.', 'Is the sum more than the longest?', 'Equal isn’t enough.'), solution: 'A: 6 + 8 = 14 > 10. D: 8 + 8 = 16 > 15. B: 3 + 4 = 7 < 8, too short. C: 4 + 5 = 9, which is flat, not a triangle.' }),
  'tc-ineq-range': (() => { const [lo, hi] = thirdSideRange(6, 8); return fields([
    { id: 'lo', label: 'Smallest', unit: 'ft', answer: lo, traps: [trap(0, 'diff-forgot', 'The third side must be more than 8 − 6.')] },
    { id: 'hi', label: 'Largest', unit: 'ft', answer: hi, traps: [trap(hypotenuse(6, 8), 'right-only', '10 ft makes a right triangle, but other lengths make a triangle too.')] }],
    { ideas: ['triangle-inequality'], level: 'intermediate', prompt: 'A post (6 ft) and a chord (8 ft) meet at a joint. The third member x must be between what two lengths? (x is strictly between them.)',
      hints: H('The third side is less than the sum.', 'And more than the difference.', '8 − 6 and 8 + 6.'), solution: `8 − 6 < x < 8 + 6, so ${S(lo)} < x < ${S(hi)}.` }); })(),
  'tc-ineq-algebra': num(5, { ideas: ['triangle-inequality'], level: 'advanced', unit: 'ft', prompt: 'Three members are x, x + 2 and 10 ft. What’s the smallest whole number x can be?', traps: [trap(4, 'strict-inequality', 'x = 4 gives 4 + 6 = 10: flat. x must be more than 4.')],
    hints: H('The two shorter sides must add to more than 10 (for small x, 10 is the longest).', 'x + (x + 2) > 10.', '2x > 8, so x > 4.'), solution: `2x + 2 > 10, so x > 4. The smallest whole number is 5 (check: 5, 7, 10: 5 + 7 = 12 > 10${canForm(5, 7, 10) ? '' : ' (fails)'}).` }),
  'kc-tc-1': choice('Another truss has panels with members 5, 12 and 13 ft, and a right angle. Classify the triangle fully.', `${bySides(5, 12, 13)} ${byAngles(5, 12, 13)}`, [['isosceles right', 'sides-count', '5, 12 and 13 are all different.'], ['scalene acute', 'one-angle-only', 'It has a right angle.']],
    { ideas: ['by-sides', 'by-angles'], level: 'beginner', hints: H('Any equal sides?', 'No.', 'And it has a right angle.'), solution: 'No equal sides, one right angle: scalene right.' }),
  'kc-tc-2': choice('Can offcuts of 2, 3 and 6 ft make a triangle?', canForm(2, 3, 6) ? 'yes' : 'no', [[canForm(2, 3, 6) ? 'no' : 'yes', 'short-sum', '2 + 3 is shorter than 6.']],
    { ideas: ['triangle-inequality'], level: 'intermediate', keepOrder: true, hints: H('Add the two shorter.', '2 + 3 = 5.', 'Is 5 more than 6?'), solution: '2 + 3 = 5, less than 6: they can’t meet.' }),
  'kc-tc-3': (() => { const [lo, hi] = thirdSideRange(9, 12); return fields([
    { id: 'lo', label: 'Smallest', unit: 'ft', answer: lo, traps: [] }, { id: 'hi', label: 'Largest', unit: 'ft', answer: hi, traps: [trap(hypotenuse(9, 12), 'right-only', '15 ft makes a right triangle, but it’s only one of many.')] }],
    { ideas: ['triangle-inequality'], level: 'intermediate', prompt: 'Two members are 9 and 12 ft. The third is between what two lengths?', hints: H('The difference and the sum.', '12 − 9 and 12 + 9.', `${S(lo)} and ${S(hi)}.`), solution: `${S(lo)} < x < ${S(hi)}.` }); })()
};
export const CUT_IDS = ['tcx-classify', 'tcx-range', 'tcx-form'];
export function cutPractice(n) {
  const W = cutSheet(n), [a, b, c] = W.tri, sides = bySides(a, b, c), angles = byAngles(a, b, c), [p, s] = W.pair, [lo, hi] = thirdSideRange(p, s);
  const t = W.three.slice().sort((u, v) => u - v), can = canForm(...t), flat = t[0] + t[1] === t[2];
  return arrange({
    brief: `New cut list: a ${a}-${b}-${c} triangle, members of ${p} and ${s} ft, and three offcuts.`,
    sheet: W,
    'tcx-classify': twoNames(sides, angles, { ideas: ['by-sides', 'by-angles'], level: 'beginner', prompt: `A triangle has sides ${a}, ${b} and ${c} ft. Tick its two names (by sides and by angles).`,
      hints: H('Count the equal sides.', `Compare ${c}² = ${c * c} with ${a}² + ${b}² = ${a * a + b * b}.`, 'Equal: right. Less: acute. More: obtuse.'), solution: `${sides[0].toUpperCase() + sides.slice(1)}; ${c * c} ${c * c === a * a + b * b ? '=' : c * c < a * a + b * b ? '<' : '>'} ${a * a + b * b}, so ${angles}.` }),
    'tcx-range': fields([{ id: 'lo', label: 'Smallest', unit: 'ft', answer: lo, traps: [] }, { id: 'hi', label: 'Largest', unit: 'ft', answer: hi, traps: [trap(hypotenuse(p, s), 'right-only', 'That length makes a right triangle, but it’s only one of many.')] }],
      { ideas: ['triangle-inequality'], level: 'intermediate', prompt: `Two members are ${p} and ${s} ft. The third member is strictly between what two lengths?`, hints: H('The difference and the sum.', `${s} − ${p} and ${s} + ${p}.`, `${S(lo)} and ${S(hi)}.`), solution: `${S(lo)} < x < ${S(hi)}.` }),
    'tcx-form': choice(`Can offcuts of ${t.join(', ')} ft make a triangle?`, can ? 'yes' : 'no', [[can ? 'no' : 'yes', can ? 'short-sum' : flat ? 'equal-ok' : 'short-sum', can ? `${t[0]} + ${t[1]} = ${t[0] + t[1]}, more than ${t[2]}: they can.` : flat ? `${t[0]} + ${t[1]} = ${t[2]} exactly: flat, not a triangle.` : `${t[0]} + ${t[1]} = ${t[0] + t[1]}, shorter than ${t[2]}.`]],
      { ideas: ['triangle-inequality'], level: 'intermediate', keepOrder: true, hints: H('Add the two shorter.', `${t[0]} + ${t[1]} = ${t[0] + t[1]}.`, `Is that more than ${t[2]}?`), solution: `${t[0]} + ${t[1]} = ${t[0] + t[1]} ${can ? '>' : flat ? '=' : '<'} ${t[2]}: ${can ? 'yes' : 'no'}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Reading the Angles
const L2 = {
  'ta-sum-pratt': num(180 - 90 - A.L1, { ideas: ['angle-sum'], level: 'beginner', unit: '°', fig: 'end', prompt: `In △U0L0L1, ∠L0 = 90° and the drawing reads ∠L1 = ${A.L1}°. Find ∠U0.`,
    traps: [trap(180 - A.L1, 'exterior-for-interior', `180 − ${A.L1} is the angle outside. Subtract both angles.`), trap(90 + A.L1, 'sum-not-third', 'That’s the two angles added. The third is 180 minus their sum.')],
    hints: H('The angles add to 180°.', `180 − 90 − ${A.L1}.`, `${A.U0}.`), solution: `∠U0 = 180 − 90 − ${A.L1} = ${A.U0}°.` }),
  'ta-sum-warren': num(180 - 60 - 60, { ideas: ['angle-sum'], level: 'beginner', unit: '°', prompt: 'Two angles of a Warren panel are 60°. Find the third.', traps: [trap(120, 'sum-not-third', 'Subtract the sum from 180.')],
    hints: H('180 total.', '180 − 120.', '60.'), solution: '180 − 60 − 60 = 60°.' }),
  'ta-sum-outrigger': num(180 - 90 - 45, { ideas: ['angle-sum'], level: 'beginner', unit: '°', fig: 'outrigger', prompt: 'An outrigger’s brace meets the floor beam at 45°, and the beam meets the post at 90°. Find the angle between the brace and the post.', traps: [trap(135, 'sum-not-third', 'Subtract the sum, 135, from 180.')],
    hints: H('Three angles, 180 total.', '180 − 90 − 45.', '45.'), solution: '180 − 90 − 45 = 45°.' }),
  'ta-exterior': num(M0.exterior, { ideas: ['exterior-angle'], level: 'intermediate', unit: '°', fig: 'end', prompt: 'Continue the chord past L1 toward L2. Find the exterior angle at L1, between the continued chord and the diagonal L1U0.',
    traps: [trap(A.U0, 'remote-one', 'Add both remote angles.'), trap(A.L1, 'interior-for-exterior', `${A.L1}° is inside. The exterior angle is its supplement.`)],
    hints: H('The remote angles are at L0 and U0.', `90 + ${A.U0}.`, `Or 180 − ${A.L1}.`), solution: `Exterior = 90 + ${A.U0} = ${M0.exterior}° (= 180 − ${A.L1}).` }),
  'ta-exterior-outrigger': num(90 + 45, { ideas: ['exterior-angle'], level: 'intermediate', unit: '°', fig: 'outrigger', prompt: 'Continue the floor beam out past the brace’s foot. Find the exterior angle there, between the continued beam and the brace.', traps: [trap(45, 'interior-for-exterior', 'That’s the inside angle.')],
    hints: H('Remote angles: 90 (at the post) and 45.', 'Add them.', '135.'), solution: '90 + 45 = 135°.' }),
  'ta-iso-base': num((180 - SHAPES.shallow.angles[2]) / 2, { ideas: ['isosceles-angles'], level: 'intermediate', unit: '°', prompt: `The shallow Warren is isosceles with apex angle ${SHAPES.shallow.angles[2]}° (drawing). Find each base angle.`,
    traps: [trap(180 - SHAPES.shallow.angles[2], 'iso-not-halved', `${180 - SHAPES.shallow.angles[2]} is both base angles together: halve it.`), trap(SHAPES.shallow.angles[2], 'apex-copy', 'The base angles are the two equal ones, not the apex.')],
    hints: H('The base angles are equal.', `180 − ${SHAPES.shallow.angles[2]} = ${180 - SHAPES.shallow.angles[2]}.`, 'Split it in two.'), solution: `(180 − ${SHAPES.shallow.angles[2]}) ÷ 2 = ${(180 - SHAPES.shallow.angles[2]) / 2}°.` }),
  'ta-iso-apex': num(180 - 2 * 65, { ideas: ['isosceles-angles'], level: 'intermediate', unit: '°', prompt: 'The engineer also rejected a steep Warren option whose isosceles panels have base angles of 65°. Find the apex angle.', traps: [trap(180 - 65, 'one-base-only', 'Subtract both base angles.')],
    hints: H('Both base angles are 65.', '180 − 65 − 65.', '50.'), solution: '180 − 2 × 65 = 50°.' }),
  'ta-exterior-solve': (() => { const x = new Frac(108 - 3, 3); return fields([
    { id: 'x', label: 'x', answer: x, traps: [trap(new Frac(180 - 108 - 3, 5), 'exterior-in-sum', 'The exterior angle isn’t one of the three inside angles: set it equal to the remote two.')] },
    { id: 'ext', label: 'Exterior angle', unit: '°', answer: x.mul(4).add(3), traps: [trap(x, 'x-not-angle', `x is ${S(x)}; the angle is 4x + 3.`)] }],
    { ideas: ['exterior-angle'], level: 'advanced', prompt: 'In △U0L0L1 the exterior angle at L1 is (4x + 3)°, and the remote angles are 90° and (x + 18)°. Find x and the exterior angle.',
      hints: H('Exterior = the two remote angles.', '4x + 3 = 90 + x + 18.', '3x = 105.'), solution: `4x + 3 = x + 108, so 3x = 105, x = ${S(x)}; exterior = 4(${S(x)}) + 3 = ${S(x.mul(4).add(3))}° (and ∠U0 = ${S(x.add(18))}°).` }); })(),
  'ta-iso-algebra': (() => { const x = new Frac(13 - 1, 1); return fields([
    { id: 'x', label: 'x', answer: x, traps: [trap(new Frac(180 - 14, 5), 'iso-sum-180', 'These two are equal; they don’t add to 180 by themselves.')] },
    { id: 'base', label: 'Base angle', unit: '°', answer: x.mul(3).add(1), traps: [trap(x, 'x-not-angle', 'Substitute x back.')] }],
    { ideas: ['isosceles-angles'], level: 'advanced', prompt: 'The shallow Warren’s base angles are (3x + 1)° and (2x + 13)°. Find x and the base angle.',
      hints: H('Base angles are equal.', '3x + 1 = 2x + 13.', 'x = 12.'), solution: `3x + 1 = 2x + 13, x = ${S(x)}, base = ${S(x.mul(3).add(1))}° (apex ${180 - 2 * Number(x.mul(3).add(1))}°).` }); })(),
  'ta-sum-algebra': (() => { const x = new Frac(90 + 37 - 16, 3); return fields([
    { id: 'x', label: 'x', answer: x, traps: [trap(new Frac(180 + 21, 3), 'right-angle-forgot', 'Include the 90° at L0: the other two add to 90.')] },
    { id: 'u0', label: '∠U0', unit: '°', answer: x.add(16), traps: [trap(x, 'x-not-angle', 'That’s x. ∠U0 = x + 16.')] }],
    { ideas: ['angle-sum'], level: 'advanced', prompt: 'In △U0L0L1, ∠U0 = (x + 16)° and ∠L1 = (2x − 37)°. Find x and ∠U0.',
      hints: H('With the right angle, all three add to 180.', '(x + 16) + (2x − 37) = 90.', '3x − 21 = 90.'), solution: `3x − 21 = 90, x = ${S(x)}; ∠U0 = ${S(x.add(16))}°, ∠L1 = ${S(x.mul(2).sub(37))}°.` }); })(),
  'kc-ta-1': num(180 - 60 - 75, { ideas: ['angle-sum'], level: 'beginner', unit: '°', prompt: 'A triangle has angles 60° and 75°. Find the third.', traps: [trap(135, 'sum-not-third', 'Subtract 135 from 180.')],
    hints: H('180 total.', '60 + 75 = 135.', '180 − 135.'), solution: '45°.' }),
  'kc-ta-2': num(SHAPES.shallow.angles[0] + SHAPES.shallow.angles[2], { ideas: ['exterior-angle'], level: 'intermediate', unit: '°', prompt: `In the shallow Warren (${SHAPES.shallow.angles.join('°, ')}°), find the exterior angle at a base vertex.`, traps: [trap(SHAPES.shallow.angles[0], 'interior-for-exterior', 'That’s the inside angle.')],
    hints: H('Remote angles: the other base angle and the apex.', `${SHAPES.shallow.angles[1]} + ${SHAPES.shallow.angles[2]}.`, `${SHAPES.shallow.angles[1] + SHAPES.shallow.angles[2]}.`), solution: `${SHAPES.shallow.angles[1]} + ${SHAPES.shallow.angles[2]} = ${SHAPES.shallow.angles[1] + SHAPES.shallow.angles[2]}°.` }),
  'kc-ta-3': num((180 - 40) / 2, { ideas: ['isosceles-angles'], level: 'intermediate', unit: '°', prompt: 'An isosceles triangle has a 40° apex. Find a base angle.', traps: [trap(140, 'iso-not-halved', 'Halve 140.')],
    hints: H('180 − 40.', '140 for both.', 'Halve it.'), solution: '140 ÷ 2 = 70°.' })
};
export const ANGLE_IDS = ['tax-third', 'tax-exterior', 'tax-base'];
export function anglePractice(n) {
  const W = angleSheet(n), { a, b, apex } = W, third = 180 - a - b, base = (180 - apex) / 2;
  // angleSheet keeps a + b ≠ 90 and the apex ≠ 60°, 90°, so every trap differs from its answer.
  const thirdTraps = [trap(a + b, 'sum-not-third', `Subtract ${a + b} from 180.`)];
  const extTraps = [trap(third, 'interior-for-exterior', 'That’s the inside angle. The exterior angle is the two far angles added.')];
  const baseTraps = [trap(180 - apex, 'iso-not-halved', `${180 - apex} is both base angles: halve it.`), trap(apex, 'apex-copy', 'The base angles are the two equal ones, not the apex.')];
  return arrange({
    brief: `New angle sheet: a triangle with ${a}° and ${b}°, and an isosceles panel with a ${apex}° apex.`,
    sheet: W,
    'tax-third': num(third, { ideas: ['angle-sum'], level: 'beginner', unit: '°', prompt: `A triangle has angles ${a}° and ${b}°. Find the third.`, traps: thirdTraps,
      hints: H('180 total.', `${a} + ${b} = ${a + b}.`, `180 − ${a + b}.`), solution: `180 − ${a} − ${b} = ${third}°.` }),
    'tax-exterior': num(a + b, { ideas: ['exterior-angle'], level: 'intermediate', unit: '°', prompt: `In the same triangle (${a}°, ${b}°, ${third}°), find the exterior angle at the ${third}° vertex.`, traps: extTraps,
      hints: H('The remote angles are the other two.', `${a} + ${b}.`, `Or 180 − ${third}.`), solution: `${a} + ${b} = ${a + b}° (= 180 − ${third}).` }),
    'tax-base': num(base, { ideas: ['isosceles-angles'], level: 'intermediate', unit: '°', prompt: `An isosceles panel has a ${apex}° apex. Find a base angle.`, traps: baseTraps,
      hints: H('The base angles are equal.', `180 − ${apex} = ${180 - apex}.`, 'Halve it.'), solution: `(180 − ${apex}) ÷ 2 = ${base}°.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Matching Panels
// tg-ssa: a 30° angle opposite the 6 ft side; height = diag × ½ (30-60-90), and height < side < diag gives two triangles.
export const SSA = { diag: M0.diag.value, side: BRIDGE.depth, angle: 30, height: shortFromHyp(M0.diag.value) };
const L3 = {
  'tg-sss': critChoice('△U0L0L1 and △L1U1U0: chords 8 and 8, posts 6 and 6, and they share the diagonal. Which criterion proves them congruent?', 'SSS',
    { ideas: ['congruence-criteria'], level: 'beginner', fig: 'end', hints: H('What kind of parts are known?', 'Three pairs of sides.', 'Side-side-side.'), solution: 'All three pairs of sides match: SSS.' }),
  'tg-sas': critChoice('Two panel triangles: chord 8 and post 6 in each, with the right angle between them. Which criterion?', 'SAS',
    { ideas: ['congruence-criteria'], level: 'intermediate', hints: H('Two sides and an angle.', 'Where is the angle?', 'Between the two sides.'), solution: 'Two sides and the included angle: SAS.' }),
  'tg-hl': critChoice('Two right triangles in different panels: each has a 6 ft post (a leg) and a 10 ft diagonal (the hypotenuse). Which criterion?', 'HL',
    { ideas: ['congruence-criteria'], level: 'intermediate', hints: H('They’re right triangles.', 'A leg and the hypotenuse.', 'Hypotenuse-leg.'), solution: 'Right triangles with equal hypotenuses and one equal leg: HL.' }),
  'tg-asa': critChoice('Two outriggers: each has the 90° corner at the post, the 3 ft floor-beam leg, and the 45° angle at the brace’s foot. Which criterion?', 'ASA',
    { ideas: ['congruence-criteria'], level: 'intermediate', fig: 'outrigger', hints: H('Two angles and a side.', 'Is the side between the angles?', 'Yes, the beam leg joins them.'), solution: 'Two angles and the side between them: ASA.' }),
  'tg-aas': critChoice('Two outriggers: each has the 90° corner, the 45° angle at the brace’s foot, and the 3 ft post leg. Which criterion?', 'AAS',
    { ideas: ['congruence-criteria'], level: 'intermediate', fig: 'outrigger', hints: H('Two angles and a side.', 'Is the post leg between the two angles?', 'No.'), solution: 'Two angles and a side not between them: AAS.' }),
  'tg-ssa': critChoice(`Two triangles share a ${SSA.diag} ft diagonal. Each has a ${SSA.side} ft side, and each has a ${SSA.angle}° angle at one end of the diagonal, opposite the ${SSA.side} ft side (so not between the two known sides). Which criterion?`, 'not enough',
    { ideas: ['congruence-criteria'], level: 'advanced', hints: H('Two sides and an angle.', 'Is the angle between the sides?', 'No, and it isn’t a right angle.'), solution: `The ${SSA.angle}° angle is at one end of the diagonal. The other end sits ${S(SSA.height)} ft from the angle’s other arm (half of ${SSA.diag}, as in a 30-60-90 triangle). A ${SSA.side} ft side from there is longer than ${S(SSA.height)} ft but shorter than ${SSA.diag} ft, so it can reach that arm in two places: two different triangles fit. Two sides and a non-included angle (SSA) are not enough.` }),
  'tg-prove-facts': multi([['ch', 'L0L1 = U1U0 (both chords, 8 ft)', true], ['po', 'U0L0 = L1U1 (both posts, 6 ft)', true], ['di', 'U0L1 = L1U0 (the same diagonal)', true], ['an', '∠L0 = ∠U1 (both right angles)', false, 'extra-fact', 'True, but SSS uses sides only.', 'angle L0 equals angle U1 (both right angles)']],
    { ideas: ['prove-congruent'], level: 'intermediate', fig: 'end', prompt: 'Which facts together prove △U0L0L1 ≅ △L1U1U0 by SSS?', missed: 'SSS needs all three pairs.',
      hints: H('SSS needs three pairs of sides.', 'Which options are sides?', 'The angle isn’t needed.'), solution: 'The two chords, the two posts and the shared diagonal: three pairs of sides.' }),
  'tg-prove-reflexive': choice('Why is U0L1 = L1U0?', 'reflexive property (it’s the same segment)', [['they’re both chords', 'reason-wrong', 'U0L1 is a diagonal, not a chord.'], ['vertical angles', 'reason-wrong', 'That’s about angles; this is a segment.']],
    { ideas: ['prove-congruent'], level: 'intermediate', hints: H('Look at the letters.', 'It’s one diagonal.', 'Anything equals itself.'), solution: 'U0L1 and L1U0 are the same segment, so they’re equal: the reflexive property.' }),
  'tg-use-length': num(M0.diag.value, { ideas: ['use-congruence'], level: 'beginner', unit: 'ft', prompt: 'The right-end triangle △U8L8L7 is congruent to △U0L0L1 (mirror images). Find the diagonal U8L7.', traps: [trap(B.panel, 'wrong-part', `${B.panel} ft is the chord. Match the diagonal to the diagonal.`)],
    hints: H('Match the parts.', 'U8L7 matches U0L1.', 'Corresponding parts are equal.'), solution: `U8L7 corresponds to U0L1 = ${RT(M0.diag)} ft.` }),
  'tg-use-angle': num(A.L1, { ideas: ['use-congruence'], level: 'intermediate', unit: '°', fig: 'end', prompt: `△U0L0L1 ≅ △L1U1U0 (in that order). ∠L0L1U0 = ${A.L1}°. Find ∠U1U0L1.`, traps: [trap(A.U0, 'wrong-angle', 'That’s the angle at the other end. Follow the vertex order.')],
    hints: H('Match the vertices in order.', 'L1 ↔ U0.', 'Matching angles are equal.'), solution: `In order, L1 ↔ U0, so ∠U1U0L1 = ∠L0L1U0 = ${A.L1}°.` }),
  'tg-use-algebra': (() => { const x = new Frac(6 + 2, 2); return fields([
    { id: 'x', label: 'x', answer: x, traps: [trap(new Frac(6 - 2, 2), 'sign-error', 'Add 2 to both sides, not subtract.')] },
    { id: 'diag', label: 'Diagonal', unit: 'ft', answer: x.add(6), traps: [trap(x, 'x-not-length', `x is ${S(x)}; the diagonal is x + 6.`)] }],
    { ideas: ['use-congruence'], level: 'advanced', prompt: 'Two congruent panels have diagonals (3x − 2) ft and (x + 6) ft. Find x and the diagonal.',
      hints: H('Matching parts are equal.', '3x − 2 = x + 6.', '2x = 8.'), solution: `3x − 2 = x + 6, 2x = 8, x = ${S(x)}; diagonal = ${S(x.add(6))} ft.` }); })(),
  'kc-tg-1': critChoice('Two triangles have two pairs of equal angles and the side between them equal. Which criterion?', 'ASA',
    { ideas: ['congruence-criteria'], level: 'beginner', hints: H('Angles or sides?', 'Two angles, one side.', 'The side is between.'), solution: 'ASA.' }),
  'kc-tg-2': num(B.depth, { ideas: ['use-congruence'], level: 'intermediate', unit: 'ft', prompt: `Two panel triangles are congruent by HL. The first has a ${B.depth} ft post. Find the matching post in the second.`, traps: [trap(B.panel, 'wrong-part', 'Match post to post.')],
    hints: H('Matching parts.', 'Post ↔ post.', 'Equal.'), solution: `${B.depth} ft.` }),
  'kc-tg-3': critChoice('Two sides and an angle not between them (not a right angle). Which criterion?', 'not enough',
    { ideas: ['congruence-criteria'], level: 'advanced', hints: H('Is the angle included?', 'No.', 'SSA doesn’t prove congruence.'), solution: 'Not enough: SSA.' })
};
export const MATCH_IDS = ['tgx-criterion', 'tgx-member'];
const MEMBER_WORD = { chord: 'chord', post: 'post', diagonal: 'diagonal' };
export function matchPractice(n) {
  const W = matchSheet(n), [p, d] = W.truss, dg = hypotenuse(p, d), len = { chord: p, post: d, diagonal: dg.value }, other = { chord: d, post: p, diagonal: p };
  return arrange({
    brief: `New matching sheet: a truss with ${p} ft panels, ${S(d)} ft deep.`,
    sheet: W,
    'tgx-criterion': critChoice(`Two truss triangles: ${W.case.text}. Which criterion?`, W.case.crit,
      { ideas: ['congruence-criteria'], level: 'intermediate', hints: H('List what’s known: sides or angles?', 'Where is each one: between the others or not?', 'Match it to SSS, SAS, ASA, AAS or HL, or say not enough.'), solution: W.case.crit === 'not enough' ? 'Two sides and a non-included angle (SSA): not enough.' : `${W.case.text[0].toUpperCase() + W.case.text.slice(1)}: ${W.case.crit}.` }),
    'tgx-member': num(len[W.member], { ideas: ['use-congruence'], level: 'beginner', unit: 'ft', prompt: `Every panel of a truss with ${p} ft panels and ${S(d)} ft posts is congruent. The end panel’s ${MEMBER_WORD[W.member]} is ${W.member === 'diagonal' ? RT(dg) : S(len[W.member])} ft. How long is the matching ${MEMBER_WORD[W.member]} in the mirror panel at the other end?`,
      tolerance: W.member === 'diagonal' && dg.rad !== 1 ? ROOT_TOL : 1e-6, traps: [trap(other[W.member], 'wrong-part', `That’s a different member. Match the ${MEMBER_WORD[W.member]} to the ${MEMBER_WORD[W.member]}.`)],
      hints: H('The panels are congruent.', `Match the ${MEMBER_WORD[W.member]}.`, 'Corresponding parts are equal.'), solution: `The matching ${MEMBER_WORD[W.member]} is ${W.member === 'diagonal' ? RT(dg) : S(len[W.member])} ft.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: The Scale Model
const L4 = {
  'ts-scale-model': num(M0.model.panel, { ideas: ['proportions'], level: 'beginner', unit: 'in', prompt: `The model is 1:${B.scale}. How long is an ${B.panel} ft panel on the model, in inches?`,
    traps: [trap(new Frac(B.panel, B.scale), 'unit-convert', `That’s in feet. Convert ${B.panel} ft to inches first.`), trap(B.panel * B.scale, 'scale-flip', `The model is smaller: divide by ${B.scale}.`)],
    hints: H(`Convert to inches: ${B.panel} × 12.`, `${B.panel * 12} in.`, `Divide by ${B.scale}.`), solution: `${B.panel * 12} ÷ ${B.scale} = ${S(M0.model.panel)} in.` }),
  'ts-scale-depth': num(M0.model.depth, { ideas: ['proportions'], level: 'beginner', unit: 'in', prompt: `On the 1:${B.scale} model, how tall is a ${B.depth} ft post?`, traps: [trap(new Frac(B.depth, B.scale), 'unit-convert', 'Convert to inches before dividing.')],
    hints: H(`${B.depth} × 12 = ${B.depth * 12} in.`, `Divide by ${B.scale}.`, `${S(M0.model.depth)}.`), solution: `${B.depth * 12} ÷ ${B.scale} = ${S(M0.model.depth)} in.` }),
  'ts-scale-back': num(M0.model.diag.mul(B.scale).div(12), { ideas: ['proportions'], level: 'intermediate', unit: 'ft', prompt: `The model’s diagonal is ${S(M0.model.diag)} in. How long is the real diagonal, in feet?`,
    traps: [trap(M0.model.diag.mul(B.scale), 'unit-convert', 'That’s in inches: divide by 12.'), trap(M0.model.diag.div(B.scale), 'scale-flip', 'The real bridge is bigger: multiply.')],
    hints: H(`Multiply by ${B.scale}.`, `${S(M0.model.diag.mul(B.scale))} in.`, 'Convert to feet.'), solution: `${S(M0.model.diag)} × ${B.scale} = ${S(M0.model.diag.mul(B.scale))} in = ${S(M0.model.diag.mul(B.scale).div(12))} ft.` }),
  'ts-aa': choice('The railing R0R1 is parallel to the chord L0L1. Why is △U0R0R1 similar to △U0L0L1?', ['AA: they share ∠U0, and ∠U0R0R1 = ∠U0L0L1 (corresponding angles)', 'A A: they share angle U0, and angle U0 R0 R1 equals angle U0 L0 L1 (corresponding angles)'], [['SSS~: three side ratios are known', 'criterion-wrong', 'We don’t know the small triangle’s sides yet.', 'S S S similarity: three side ratios are known'], ['they aren’t similar', 'parallel-missed', 'A line parallel to a side cuts off a similar triangle.']],
    { ideas: ['similarity-criteria'], level: 'intermediate', fig: 'railing', hints: H('Which angles match?', '∠U0 is in both.', 'Parallel lines make equal corresponding angles.'), solution: '∠U0 is shared, and the right angles at R0 and L0 are corresponding: AA.' }),
  'ts-sss-check': choice('Is a 9-12-15 triangle similar to the 6-8-10 panel triangle?', [`yes, SSS~ (every ratio is ${S(new Frac(9, 6))})`, `yes, S S S similarity (every ratio is ${S(new Frac(9, 6))})`], [['no, the sides aren’t equal', 'similar-congruent', 'Similar means the same shape, not the same size.'], ['only if the angles are measured', 'criterion-wrong', 'Equal side ratios are enough: SSS~.']],
    { ideas: ['similarity-criteria'], level: 'intermediate', hints: H('Divide matching sides.', '9/6, 12/8, 15/10.', 'All 3/2?'), solution: `9/6 = 12/8 = 15/10 = ${S(new Frac(9, 6))}: similar by SSS~.` }),
  'ts-railing-cut': num(M0.railCut, { ideas: ['proportions', 'similarity-criteria'], level: 'intermediate', unit: 'ft', fig: 'railing', prompt: `The railing is ${S(M0.rail)} ft above the deck (${B.railIn} in, F6), so it meets the post ${S(M0.above)} ft below U0. How far along the railing from the post to the diagonal (R0R1)?`,
    traps: [trap(M0.rail.div(B.depth).mul(B.panel), 'wrong-part', `${S(M0.rail)} ft is measured from the deck; the small triangle is at the top, ${S(M0.above)} ft deep.`)],
    hints: H(`The factor is ${S(M0.above)}/${B.depth}.`, `${S(M0.k)}.`, `${B.panel} × ${S(M0.k)}.`), solution: `The factor is ${S(M0.above)} ÷ ${B.depth} = ${S(M0.k)}, so R0R1 = ${B.panel} × ${S(M0.k)} = ${S(M0.railCut)} ft.` }),
  'ts-railing-diag': num(M0.railDiag, { ideas: ['proportions'], level: 'intermediate', unit: 'ft', fig: 'railing', prompt: 'How far down the diagonal from U0 is the railing (U0R1)?', traps: [trap(M0.rail.div(B.depth).mul(M0.diag.value), 'wrong-part', `Use the top triangle’s factor, ${S(M0.above)}/${B.depth}.`)],
    hints: H(`The same factor, ${S(M0.k)}.`, `The diagonal is ${RT(M0.diag)}.`, `${RT(M0.diag)} × ${S(M0.k)}.`), solution: `U0R1 = ${RT(M0.diag)} × ${S(M0.k)} = ${S(M0.railDiag)} ft.` }),
  'ts-longer': fields([
    { id: 'depth', label: 'Depth', unit: 'ft', answer: LONGER.depth, traps: [trap(B.depth + (LONGER.panel - B.panel), 'additive-scale', 'Similar shapes multiply every length; they don’t add 4.')] },
    { id: 'diag', label: 'Diagonal', unit: 'ft', answer: LONGER.diag, traps: [trap(M0.diag.value + (LONGER.panel - B.panel), 'additive-scale', 'Multiply by the factor; don’t add 4.')] }],
    { ideas: ['proportions'], level: 'intermediate', prompt: `A longer bridge keeps the same proportions with ${LONGER.panel} ft panels. Find its depth and diagonal.`,
      hints: H(`The factor is ${LONGER.panel}/${B.panel}.`, `${S(LONGER.factor)}.`, `Multiply ${B.depth} and ${RT(M0.diag)} by ${S(LONGER.factor)}.`), solution: `Factor ${LONGER.panel}/${B.panel} = ${S(LONGER.factor)}: depth ${B.depth} × ${S(LONGER.factor)} = ${S(LONGER.depth)} ft, diagonal ${RT(M0.diag)} × ${S(LONGER.factor)} = ${S(LONGER.diag)} ft.` }),
  'ts-ratio': num(LONGER.factor, { ideas: ['proportions'], level: 'beginner', prompt: `What’s the scale factor from the ${B.panel} ft panel to the ${LONGER.panel} ft panel?`, traps: [trap(new Frac(B.panel, LONGER.panel), 'scale-flip', `From ${B.panel} to ${LONGER.panel}: ${LONGER.panel} ÷ ${B.panel}.`)],
    hints: H('New ÷ old.', `${LONGER.panel} ÷ ${B.panel}.`, `${S(LONGER.factor)}.`), solution: `${LONGER.panel} ÷ ${B.panel} = ${S(LONGER.factor)}.` }),
  'ts-shadow': num(new Frac(6 * 44, 8), { ideas: ['indirect-measurement'], level: 'advanced', unit: 'ft', fig: 'shadow', prompt: 'At one moment, a 6 ft post casts an 8 ft shadow and a dead tree by the creek casts a 44 ft shadow. How tall is the tree?', traps: [trap(new Frac(8 * 44, 6), 'ratio-flip', 'Keep height over shadow on both sides.')],
    hints: H('Height ÷ shadow is the same for both.', '6/8 = h/44.', 'h = 44 × 6/8.'), solution: `6/8 = h/44, so h = ${S(new Frac(6 * 44, 8))} ft.` }),
  'kc-ts-1': num(new Frac(12 * 12, 24), { ideas: ['proportions'], level: 'beginner', unit: 'in', prompt: 'At 1:24, how long is a 12 ft member, in inches?', traps: [trap(new Frac(12, 24), 'unit-convert', 'Convert to inches first.')],
    hints: H('12 × 12 = 144 in.', 'Divide by 24.', '6.'), solution: `144 ÷ 24 = ${S(new Frac(144, 24))} in.` }),
  'kc-ts-2': num(new Frac(6 * 15 * 2, 9), { ideas: ['indirect-measurement'], level: 'intermediate', unit: 'ft', prompt: 'A 6 ft post casts a 4.5 ft shadow. A survey marker on the far bank casts a 15 ft shadow. How tall is it?', traps: [trap(new Frac(9 * 15, 2 * 6), 'ratio-flip', 'Height over shadow, both times.')],
    hints: H('6/4.5 = h/15.', 'h = 15 × 6/4.5.', `${S(new Frac(180, 9))}.`), solution: `h = 15 × 6 ÷ 4.5 = ${S(new Frac(180, 9))} ft.` }),
  'kc-ts-3': num(new Frac(10, B.panel).mul(B.depth), { ideas: ['proportions'], level: 'intermediate', unit: 'ft', prompt: 'A similar truss has 10 ft panels. How deep is it?', traps: [trap(B.depth + 2, 'additive-scale', 'Multiply by 10/8; don’t add 2.')],
    hints: H('Factor 10/8.', `${S(new Frac(10, 8))}.`, `${B.depth} × ${S(new Frac(10, 8))}.`), solution: `${B.depth} × 10/8 = ${S(new Frac(10, B.panel).mul(B.depth))} ft.` })
};
export const MODEL_IDS = ['tsx-model', 'tsx-shadow'];
export function modelPractice(n) {
  const W = modelSheet(n), inches = new Frac(W.member * 12, W.scale), h = new Frac(W.post * W.object, W.shadow);
  return arrange({
    brief: `New model sheet: a 1:${W.scale} model and a shadow reading.`,
    sheet: W,
    'tsx-model': num(inches, { ideas: ['proportions'], level: 'beginner', unit: 'in', prompt: `At 1:${W.scale}, how long is a ${W.member} ft member on the model, in inches?`, traps: [trap(new Frac(W.member, W.scale), 'unit-convert', 'Convert to inches first.'), trap(W.member * W.scale, 'scale-flip', 'The model is smaller: divide.')],
      hints: H(`${W.member} × 12 = ${W.member * 12} in.`, `Divide by ${W.scale}.`, `${S(inches)}.`), solution: `${W.member * 12} ÷ ${W.scale} = ${S(inches)} in.` }),
    'tsx-shadow': num(h, { ideas: ['indirect-measurement'], level: 'intermediate', unit: 'ft', prompt: `A ${W.post} ft post casts a ${W.shadow} ft shadow. At the same moment a tree casts a ${W.object} ft shadow. How tall is the tree?`, traps: [trap(new Frac(W.shadow * W.object, W.post), 'ratio-flip', 'Keep height over shadow on both sides.')],
      hints: H('Height ÷ shadow is the same for both.', `${W.post}/${W.shadow} = h/${W.object}.`, `h = ${W.object} × ${W.post}/${W.shadow}.`), solution: `h = ${W.object} × ${W.post} ÷ ${W.shadow} = ${S(h)} ft.` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: Sizing the Diagonals
const CORNER = { acute: 'acute (too tight)', right: 'right (square)', obtuse: 'obtuse (too open)' };
function cornerChoice(a, b, c, o) {
  const kind = byAnglesSq(a * a, b * b, Frac.of(c).mul(Frac.of(c)));
  const wrong = Object.keys(CORNER).filter(k => k !== kind).map(k => [CORNER[k], kind === 'right' ? 'converse-direction' : k === 'right' ? 'close-enough' : 'converse-direction',
    kind === 'right' ? 'Equal means right.' : k === 'right' ? 'Not equal, so not square. Square means exact.' : kind === 'acute' ? 'c² is smaller than a² + b²: acute.' : 'c² is bigger: obtuse.']);
  return choice(o.prompt, CORNER[kind], wrong, { keepOrder: true, ...o });
}
const sq = c => S(Frac.of(c).mul(Frac.of(c)));
const L5 = {
  'tp-diagonal': root(hypotenuse(B.depth, B.panel), { ideas: ['find-sides'], level: 'beginner', unit: 'ft', fig: 'end', prompt: `The post is ${B.depth} ft and the panel ${B.panel} ft, at a right angle. How long is the diagonal U0L1?`,
    traps: [trap(B.depth + B.panel, 'add-legs', 'Square the legs before adding.'), trap(B.depth ** 2 + B.panel ** 2, 'no-root', 'That’s c². Take the square root.'), trap(r2(legOf(B.panel, B.depth).value), 'subtract-squares', 'For the hypotenuse, add the squares.')],
    hints: H('a² + b² = c².', `${B.depth ** 2} + ${B.panel ** 2} = ${B.depth ** 2 + B.panel ** 2}.`, `√${B.depth ** 2 + B.panel ** 2}.`), solution: `U0L1 = √(${B.depth ** 2} + ${B.panel ** 2}) = √${B.depth ** 2 + B.panel ** 2} = ${RT(M0.diag)} ft.` }),
  'tp-leg': root(legOf(13, 12), { ideas: ['find-sides'], level: 'intermediate', unit: 'ft', prompt: 'Another truss has 12 ft panels and 13 ft diagonals. How deep is it?', traps: [trap(r2(hypotenuse(13, 12).value), 'add-for-leg', 'For a leg, subtract the squares.'), trap(1, 'subtract-sides', 'Square first: 169 − 144.')],
    hints: H('The diagonal is the hypotenuse.', '169 − 144.', '√25.'), solution: `√(13² − 12²) = √25 = ${RT(legOf(13, 12))} ft.` }),
  'tp-converse-right': cornerChoice(6, 8, 10, { ideas: ['converse'], level: 'beginner', prompt: 'The crew measures 6 ft, 8 ft and 10 ft across a corner. The corner is:', hints: H('Compare 6² + 8² with 10².', '100 and 100.', 'Equal: right.'), solution: '36 + 64 = 100 = 10²: a right angle.' }),
  'tp-converse-acute': cornerChoice(6, 8, new Frac(49, 5), { ideas: ['converse'], level: 'intermediate', prompt: 'They measure 6, 8 and 9.8 ft. The corner is:', hints: H(`9.8² = ${sq(new Frac(49, 5))}.`, 'Compare with 100.', 'Smaller: acute.'), solution: `${sq(new Frac(49, 5))} < 100: the corner angle is less than 90°, too tight.` }),
  'tp-converse-obtuse': cornerChoice(6, 8, new Frac(52, 5), { ideas: ['converse'], level: 'intermediate', prompt: 'They measure 6, 8 and 10.4 ft. The corner is:', hints: H(`10.4² = ${sq(new Frac(52, 5))}.`, 'Compare with 100.', 'Bigger: obtuse.'), solution: `${sq(new Frac(52, 5))} > 100: more than 90°, too open.` }),
  'tp-deck-brace': root(M0.deckBrace, { ideas: ['pythagorean-applications'], level: 'intermediate', unit: 'ft', prompt: `A brace runs corner to corner across one deck panel, ${B.panel} ft long and ${B.width} ft wide. How long is it? (Nearest hundredth, or exact like 4√5.)`, traps: [trap(B.panel + B.width, 'add-legs', 'Square, add, then take the root.')],
    hints: H('a² + b² = c².', `${B.panel ** 2} + ${B.width ** 2} = ${B.panel ** 2 + B.width ** 2}.`, `√${B.panel ** 2 + B.width ** 2}.`), solution: `√${B.panel ** 2 + B.width ** 2} = ${RT(M0.deckBrace)} ft.` }),
  'tp-exact': fields([
    { id: 'a', label: 'a', answer: M0.deckBrace.coef, tolerance: 0, traps: [trap(2, 'not-simplest', '20 = 4 × 5 still has a square factor.')] },
    { id: 'b', label: 'b', answer: M0.deckBrace.rad, tolerance: 0, traps: [trap(20, 'not-simplest', '20 = 4 × 5 still has a square factor.')] }],
    { ideas: ['pythagorean-applications'], level: 'intermediate', prompt: `Write √${B.panel ** 2 + B.width ** 2} as a√b, with b as small as possible.`,
      hints: H(`Find the largest square factor of ${B.panel ** 2 + B.width ** 2}.`, '16.', '√(16 × 5).'), solution: `√80 = √16 × √5 = ${surdText(M0.deckBrace)}.` }),
  'tp-abutment': root(hypotenuse(9, 12), { ideas: ['find-sides', 'pythagorean-applications'], level: 'intermediate', unit: 'ft', prompt: 'The crew squares an abutment corner with legs of 9 and 12 ft. What should the diagonal measure?', traps: [trap(21, 'add-legs', 'Square the legs first.')],
    hints: H('81 + 144.', '225.', '√225.'), solution: `√225 = ${RT(hypotenuse(9, 12))} ft (a 3-4-5 triangle, times 3).` }),
  'tp-3d': root(M0.box, { ideas: ['pythagorean-applications'], level: 'advanced', unit: 'ft', prompt: `The box made by one panel (${B.panel} ft), the deck width (${B.width} ft) and the truss depth (${B.depth} ft): how long is its space diagonal? (Nearest hundredth.)`, traps: [trap(r2(M0.deckBrace.value), 'two-d-only', `That’s the floor diagonal. Stand up a second right triangle with the ${B.depth} ft depth.`)],
    hints: H(`First the floor diagonal: √${B.panel ** 2 + B.width ** 2}.`, `Then √(${B.panel ** 2 + B.width ** 2} + ${B.depth ** 2}).`, `√${B.panel ** 2 + B.width ** 2 + B.depth ** 2}.`), solution: `√(${B.panel}² + ${B.width}² + ${B.depth}²) = √${B.panel ** 2 + B.width ** 2 + B.depth ** 2} = ${RT(M0.box)} ft.` }),
  'tp-algebra': num(6, { ideas: ['find-sides'], level: 'advanced', unit: 'ft', prompt: 'A right triangle’s legs are x and x + 2 ft, and its hypotenuse is 10 ft. Find x.', traps: [trap(4, 'add-legs', 'x + (x + 2) = 10 adds lengths; square them.'), trap(-8, 'negative-length', 'A length can’t be negative.')],
    hints: H('x² + (x + 2)² = 100.', '2x² + 4x − 96 = 0, so x² + 2x − 48 = 0.', '(x + 8)(x − 6) = 0.'), solution: `x = 6 or x = −8. A length is positive, so x = 6 (legs 6 and 8${6 * 6 + 8 * 8 === 100 ? '' : '?'}).` }),
  'kc-tp-1': root(hypotenuse(5, 12), { ideas: ['find-sides'], level: 'beginner', unit: 'ft', prompt: 'Legs 5 and 12 ft. The hypotenuse?', traps: [trap(17, 'add-legs', 'Square first.')],
    hints: H('25 + 144.', '169.', '√169.'), solution: `${RT(hypotenuse(5, 12))} ft.` }),
  'kc-tp-2': choice('Is a 7-24-25 triangle right?', byAnglesSq(49, 576, 625) === 'right' ? 'yes' : 'no', [['no, acute', 'converse-direction', 'The two sides are equal: right.'], ['no, obtuse', 'converse-direction', 'The two sides are equal: right.']],
    { ideas: ['converse'], level: 'intermediate', keepOrder: true, hints: H('49 + 576.', '625.', '25² = 625.'), solution: '49 + 576 = 625 = 25²: right.' }),
  'kc-tp-3': root(legOf(17, 8), { ideas: ['find-sides'], level: 'intermediate', unit: 'ft', prompt: 'Diagonal 17 ft, panel 8 ft. How deep is the truss?', traps: [trap(r2(hypotenuse(17, 8).value), 'add-for-leg', 'For a leg, subtract.')],
    hints: H('Subtract the squares.', '289 − 64 = 225.', '√225.'), solution: `${RT(legOf(17, 8))} ft.` })
};
export const TAPE_IDS = ['tpx-side', 'tpx-converse'];
export function tapePractice(n) {
  const W = tapeSheet(n), [a, b] = W.legs, c = W.hyp, side = W.ask === 'hyp' ? hypotenuse(a, b) : legOf(c, a), measured = c + W.off;
  return arrange({
    brief: `New tape sheet: a ${a}-${b}-${c} triangle and a corner check.`,
    sheet: W,
    'tpx-side': root(side, W.ask === 'hyp'
      ? { ideas: ['find-sides'], level: 'beginner', unit: 'ft', prompt: `The legs are ${a} and ${b} ft. How long is the hypotenuse?`, traps: [trap(a + b, 'add-legs', 'Square, add, then take the root.')], hints: H('a² + b² = c².', `${a * a} + ${b * b} = ${a * a + b * b}.`, `√${a * a + b * b}.`), solution: `√${a * a + b * b} = ${RT(side)} ft.` }
      : { ideas: ['find-sides'], level: 'intermediate', unit: 'ft', prompt: `The hypotenuse is ${c} ft and one leg is ${a} ft. How long is the other leg?`, traps: [trap(r2(hypotenuse(c, a).value), 'add-for-leg', 'For a leg, subtract the squares.'), trap(c - a, 'subtract-sides', 'Square first.')], hints: H('c² − a².', `${c * c} − ${a * a} = ${c * c - a * a}.`, `√${c * c - a * a}.`), solution: `√${c * c - a * a} = ${RT(side)} ft.` }),
    'tpx-converse': cornerChoice(a, b, measured, { ideas: ['converse'], level: 'intermediate', prompt: `A corner measures ${a} ft, ${b} ft and ${measured} ft across. The corner is:`,
      hints: H(`${a}² + ${b}² = ${a * a + b * b}.`, `${measured}² = ${measured * measured}.`, 'Equal: right. Less: acute. More: obtuse.'), solution: `${measured * measured} ${W.off === 0 ? '=' : W.off < 0 ? '<' : '>'} ${a * a + b * b}: ${byAnglesSq(a * a, b * b, measured * measured)}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 6: Special Panels
const L6 = {
  'tr-45-diag': root(D45, { ideas: ['forty-five'], level: 'beginner', unit: 'ft', prompt: `A 45° panel is a square, ${B.panel} ft by ${B.panel} ft. How long is its diagonal? (Nearest hundredth, or exact like 8√2.)`,
    traps: [trap(2 * B.panel, 'double-not-root2', 'Multiply by √2, not by 2.'), trap(r2(B.panel * Math.sqrt(3)), 'wrong-ratio', '√3 is for 30-60-90. Use √2.')],
    hints: H('It’s a 45-45-90 triangle.', 'Hypotenuse = leg × √2.', `${B.panel}√2.`), solution: `${RT(D45)} ft.` }),
  'tr-45-exact': fields([{ id: 'a', label: 'a', answer: D45.coef, tolerance: 0, traps: [] }, { id: 'b', label: 'b', answer: D45.rad, tolerance: 0, traps: [] }],
    { ideas: ['forty-five'], level: 'beginner', prompt: 'Write that diagonal exactly as a√b.', hints: H('Leg × √2.', `The leg is ${B.panel}.`, `${surdText(D45)}.`), solution: `${surdText(D45)}.` }),
  'tr-outrigger': root(BRACE, { ideas: ['forty-five', 'special-applications'], level: 'beginner', unit: 'ft', fig: 'outrigger', prompt: `An outrigger’s two legs are ${B.outLeg} ft each. How long is the brace?`, traps: [trap(2 * B.outLeg, 'add-legs', 'Multiply by √2; don’t add the legs.')],
    hints: H('Two equal legs: 45-45-90.', '× √2.', `${surdText(BRACE)}.`), solution: `${RT(BRACE)} ft.` }),
  'tr-45-leg': root(special45FromHyp(12), { ideas: ['forty-five'], level: 'intermediate', unit: 'ft', prompt: 'A 45-45-90 brace is 12 ft long. How long is each leg?', traps: [trap(6, 'halve-hyp', 'Divide by √2, not by 2.'), trap(r2(12 * Math.SQRT2), 'multiply-not-divide', 'The legs are shorter than the hypotenuse: divide.')],
    hints: H('Leg = hypotenuse ÷ √2.', '12 ÷ √2.', `${surdText(special45FromHyp(12))}.`), solution: `12/√2 = ${RT(special45FromHyp(12))} ft.` }),
  'tr-warren-height': root(WARREN_H, { ideas: ['thirty-sixty', 'special-applications'], level: 'intermediate', unit: 'ft', prompt: `A Warren panel is an equilateral triangle with ${B.panel} ft sides. How deep is the truss (its height)?`,
    traps: [trap(r2(B.panel * Math.sqrt(3)), 'long-leg-wrong', `Use the short leg, ${B.panel / 2}, times √3.`), trap(B.panel / 2, 'short-for-long', `${B.panel / 2} is the short leg; the height is the long leg.`)],
    hints: H('Split it into two 30-60-90 triangles.', `The short leg is ${B.panel / 2}.`, `Long leg = ${surdText(WARREN_H)}.`), solution: `${RT(WARREN_H)} ft.` }),
  'tr-3060-sides': (() => { const T = special3060(4); return fields([
    { id: 'long', label: 'Long leg', unit: 'ft', answer: T.long.value, tolerance: ROOT_TOL, traps: [trap(r2(4 * Math.SQRT2), 'wrong-ratio', '√2 is for 45-45-90.')] },
    { id: 'hyp', label: 'Hypotenuse', unit: 'ft', answer: T.hyp, traps: [trap(r2(T.long.value), 'long-leg-wrong', 'That’s the long leg. Hypotenuse = 2 × short leg.')] }],
    { ideas: ['thirty-sixty'], level: 'intermediate', prompt: 'A 30-60-90 triangle has a short leg of 4 ft. Find the long leg (nearest hundredth) and the hypotenuse.',
      hints: H('Long = short × √3.', 'Hypotenuse = 2 × short.', `${surdText(T.long)} and ${S(T.hyp)}.`), solution: `Long leg ${RT(T.long)} ft, hypotenuse ${S(T.hyp)} ft.` }); })(),
  'tr-3060-from-long': (() => { const sh = shortFromLong(B.depth), side = { coef: sh.coef.mul(2), rad: sh.rad, value: sh.value * 2 }; return root(side, { ideas: ['thirty-sixty', 'special-applications'], level: 'advanced', unit: 'ft', prompt: `A Warren truss must be exactly ${B.depth} ft deep. How long are its equilateral panels? (Nearest hundredth.)`,
    traps: [trap(r2(B.depth * Math.sqrt(3)), 'multiply-not-divide', 'From the long leg, divide by √3.'), trap(2 * B.depth, 'double-long', 'Double the short leg, not the long one.')],
    hints: H('The depth is the long leg.', `Short = ${B.depth} ÷ √3 = ${surdText(sh)}.`, 'The side is twice the short leg.'), solution: `Short leg ${B.depth}/√3 = ${surdText(sh)}, side ${RT(side)} ft.` }); })(),
  'tr-diagonal-angle': num(45, { ideas: ['forty-five'], level: 'beginner', unit: '°', prompt: 'What angle does the 45° panel’s diagonal make with the chord?', traps: [trap(60, 'warren-angle', '60° is the Warren panel.')],
    hints: H('The diagonal of a square.', 'It splits the 90° corner.', 'In half.'), solution: '90 ÷ 2 = 45°.' }),
  'tr-compare': choice(`With ${B.panel} ft panels, which layout is deepest?`, `the 45° panel (${B.panel} ft)`, [[`the Warren panel (about ${r2(WARREN_H.value)} ft)`, 'special-mixup', `${surdText(WARREN_H)} ≈ ${r2(WARREN_H.value)} is less than ${B.panel}.`], [`the crew’s panel (${B.depth} ft)`, 'special-mixup', `${B.depth} ft is the shallowest.`]],
    { ideas: ['special-applications'], level: 'advanced', hints: H('Find each depth.', `${B.panel}, ${surdText(WARREN_H)} ≈ ${r2(WARREN_H.value)}, ${B.depth}.`, 'Compare.'), solution: `${B.panel} > ${r2(WARREN_H.value)} > ${B.depth}: the 45° panel.` }),
  'kc-tr-1': root(special45(5).hyp, { ideas: ['forty-five'], level: 'beginner', unit: 'ft', prompt: 'A 45-45-90 triangle has 5 ft legs. The hypotenuse?', traps: [trap(10, 'double-not-root2', '× √2, not × 2.')],
    hints: H('× √2.', '5√2.', `≈ ${r2(special45(5).hyp.value)}.`), solution: `${RT(special45(5).hyp)} ft.` }),
  'kc-tr-2': num(10 / 2, { ideas: ['thirty-sixty'], level: 'intermediate', unit: 'ft', prompt: 'A 30-60-90 triangle has a 10 ft hypotenuse. The short leg?', traps: [trap(r2(5 * Math.sqrt(3)), 'long-for-short', 'That’s the long leg.')],
    hints: H('Hypotenuse = 2 × short.', '10 ÷ 2.', '5.'), solution: '5 ft.' }),
  'kc-tr-3': root(special3060(5).long, { ideas: ['thirty-sixty'], level: 'intermediate', unit: 'ft', prompt: 'The same triangle’s long leg? (Nearest hundredth.)', traps: [trap(5, 'short-for-long', '5 is the short leg.')],
    hints: H('Short × √3.', '5√3.', `≈ ${r2(special3060(5).long.value)}.`), solution: `${RT(special3060(5).long)} ft.` })
};
export const PANEL_IDS = ['trx-45', 'trx-3060'];
export function panelPractice(n) {
  const W = panelSheet(n), h45 = special45(W.leg).hyp, T = special3060(W.short);
  return arrange({
    brief: `New panel sheet: a 45-45-90 with ${W.leg} ft legs and a 30-60-90 with a ${W.short} ft short leg.`,
    sheet: W,
    'trx-45': root(h45, { ideas: ['forty-five'], level: 'beginner', unit: 'ft', prompt: `A 45-45-90 triangle has ${W.leg} ft legs. How long is the hypotenuse? (Nearest hundredth.)`, traps: [trap(2 * W.leg, 'double-not-root2', 'Multiply by √2, not by 2.')],
      hints: H('Hypotenuse = leg × √2.', `${W.leg}√2.`, `≈ ${r2(h45.value)}.`), solution: `${RT(h45)} ft.` }),
    'trx-3060': fields([
      { id: 'long', label: 'Long leg', unit: 'ft', answer: T.long.value, tolerance: ROOT_TOL, traps: [trap(r2(W.short * Math.SQRT2), 'wrong-ratio', '√2 is for 45-45-90.')] },
      { id: 'hyp', label: 'Hypotenuse', unit: 'ft', answer: T.hyp, traps: [trap(r2(T.long.value), 'long-leg-wrong', 'That’s the long leg. Hypotenuse = 2 × short leg.')] }],
      { ideas: ['thirty-sixty'], level: 'intermediate', prompt: `A 30-60-90 triangle has a ${W.short} ft short leg. Find the long leg (nearest hundredth) and the hypotenuse.`,
        hints: H('Long = short × √3.', 'Hypotenuse = 2 × short.', `${surdText(T.long)} and ${S(T.hyp)}.`), solution: `Long leg ${RT(T.long)} ft, hypotenuse ${S(T.hyp)} ft.` })
  }, 'v' + n);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'classify', n: 1, title: 'Triangle Classification', short: 'Triangle Classification', minutes: '30', focus: 'Triangle Classification', badge: 'Triangle Classification', blurb: 'Classify every triangle on the drawing, and check which members can make a triangle at all.', graded: Object.keys(L1) },
  { id: 'angles', n: 2, title: 'Triangle Angle Relationships', short: 'Triangle Angle Relationships', minutes: '30', focus: 'Triangle Angle Relationships', badge: 'Triangle Angle Relationships', blurb: 'Find every angle the crew needs to cut: angle sums, exterior angles and isosceles base angles.', graded: Object.keys(L2) },
  { id: 'congruence', n: 3, title: 'Triangle Congruence', short: 'Triangle Congruence', minutes: '30', focus: 'Triangle Congruence', badge: 'Triangle Congruence', blurb: 'Prove the panels match, and why a triangle keeps its shape: SSS, SAS, ASA, AAS and HL.', graded: Object.keys(L3) },
  { id: 'similar', n: 4, title: 'Similar Triangles', short: 'Similar Triangles', minutes: '30', focus: 'Similar Triangles', badge: 'Similar Triangles', blurb: 'Build the 1:16 model, find where the railing crosses the diagonal, and measure a tree by its shadow.', graded: Object.keys(L4) },
  { id: 'pythagoras', n: 5, title: 'Pythagorean Theorem', short: 'Pythagorean Theorem', minutes: '30', focus: 'Pythagorean Theorem', badge: 'Pythagorean Theorem', blurb: 'Work out every diagonal, check the layout is square, and size the deck brace in 2-D and 3-D.', graded: Object.keys(L5) },
  { id: 'special', n: 6, title: 'Special Right Triangles', short: 'Special Right Triangles', minutes: '30', focus: 'Special Right Triangles', badge: 'Special Right Triangles', blurb: 'Compare the crew’s truss with a 45° truss and a Warren truss, using 45-45-90 and 30-60-90 triangles.', graded: Object.keys(L6) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5), ...arrange(L6) };
export const PRACTICE = {
  classify: { ids: CUT_IDS, questions: cutPractice, button: 'New cut list', note: 'A new triangle, a new pair, new offcuts.' },
  angles: { ids: ANGLE_IDS, questions: anglePractice, button: 'New angle sheet', note: 'New angles and a new apex.' },
  congruence: { ids: MATCH_IDS, questions: matchPractice, button: 'New matching sheet', note: 'New known parts, a new truss.' },
  similar: { ids: MODEL_IDS, questions: modelPractice, button: 'New model sheet', note: 'A new scale and a new shadow.' },
  pythagoras: { ids: TAPE_IDS, questions: tapePractice, button: 'New tape sheet', note: 'A new triple and a new corner.' },
  special: { ids: PANEL_IDS, questions: panelPractice, button: 'New panel sheet', note: 'New legs.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-classify', 'f-inequality', 'f-isosceles', 'f-exterior', 'f-criterion', 'f-use', 'f-scale', 'f-indirect', 'f-pythagoras', 'f-converse', 'f-45', 'f-30-60'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = { 'f-classify': ['by-sides', 'by-angles'], 'f-inequality': ['triangle-inequality'], 'f-isosceles': ['angle-sum', 'isosceles-angles'], 'f-exterior': ['exterior-angle'],
  'f-criterion': ['congruence-criteria'], 'f-use': ['use-congruence'], 'f-scale': ['proportions'], 'f-indirect': ['indirect-measurement'],
  'f-pythagoras': ['find-sides', 'pythagorean-applications'], 'f-converse': ['converse'], 'f-45': ['forty-five'], 'f-30-60': ['thirty-sixty', 'special-applications'] };
const CRIT_CASE = Object.fromEntries(CRITERIA_CASES.map(c => [c.crit, c.text]));
export function finalQuestions(roundNo) {
  const R = ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length], ideas = id => FINAL_SKILLS[id];
  const [p, d] = R.truss, span = roundSpan(R), dg = hypotenuse(p, d);
  const sides = bySides(...R.clsSq), angles = byAnglesSq(...R.clsSq);   // equal squares ⇔ equal sides, so the squares classify both ways exactly
  const [a, b] = R.pair, [lo, hi] = thirdSideRange(a, b), apex = R.apex, base = (180 - apex) / 2, ext = R.ext[0] + R.ext[1];
  const useWord = R.use[0], useLen = R.use[1];
  const [k, s] = R.scale, inches = new Frac(s * 12, k);
  const [hp, hs, hS] = R.shadow, ht = Frac.of(hp).mul(hS).div(hs);
  const py = R.pyth[0] === 'hyp' ? hypotenuse(R.pyth[1], R.pyth[2]) : legOf(R.pyth[1], R.pyth[2]);
  const [c1, c2, c3] = R.conv;
  const f45 = R.s45[0] === 'leg' ? special45(R.s45[1]).hyp : special45FromHyp(R.s45[1]);
  const t = R.s3060[1];
  const s3 = { 'short-long': [special3060(t).long, `A 30-60-90 triangle has a ${t} ft short leg. How long is the long leg?`, trap(2 * t, 'short-for-long', 'That’s the hypotenuse (2 × short). Long leg = short × √3.'), `Long = ${t}√3.`],
    height: [special3060(t / 2).long, `A Warren panel is an equilateral triangle with ${t} ft sides. How deep is it?`, trap(r2(t * Math.sqrt(3)), 'long-leg-wrong', `Use the short leg, ${t / 2}, times √3.`), `Short leg ${t / 2}; height = ${t / 2}√3.`],
    'long-short': [shortFromLong(t), `A 30-60-90 triangle has a ${t} ft long leg. How long is the short leg?`, trap(r2(t * Math.sqrt(3)), 'multiply-not-divide', 'Going to the shorter leg, divide by √3.'), `Short = ${t} ÷ √3.`],
    'hyp-long': [special3060(t / 2).long, `A 30-60-90 triangle has a ${t} ft hypotenuse. How long is the long leg?`, trap(t / 2, 'short-for-long', 'That’s the short leg. Long = short × √3.'), `Short = ${t} ÷ 2 = ${t / 2}; long = ${t / 2}√3.`] }[R.s3060[0]];
  return arrange({
    brief: `Round ${R.id}: a fictional ${R.material} side truss with ${p} ft panels, ${S(d)} ft deep (diagonal ${RT(dg)} ft), spanning ${span} ft.`,
    round: R,
    'f-classify': twoNames(sides, angles, { ideas: ideas('f-classify'), level: 'beginner', prompt: `A triangle has sides ${R.clsText}. Tick its two names: one by sides, one by angles.`,
      hints: H('Count the equal sides.', 'Compare the longest side squared with the other two squared.', 'Equal: right. Less: acute. More: obtuse.'), solution: `${sides[0].toUpperCase() + sides.slice(1)} and ${angles} (${R.clsSq[2]} ${angles === 'right' ? '=' : angles === 'acute' ? '<' : '>'} ${R.clsSq[0] + R.clsSq[1]}).` }),
    'f-inequality': fields([{ id: 'lo', label: 'Smallest', unit: 'ft', answer: lo, traps: [] }, { id: 'hi', label: 'Largest', unit: 'ft', answer: hi, traps: [trap(r2(hypotenuse(a, b).value), 'right-only', 'That length makes a right triangle, but it’s only one of many.')] }],
      { ideas: ideas('f-inequality'), level: 'intermediate', prompt: `Two members are ${a} and ${b} ft. The third is strictly between what two lengths?`, hints: H('The difference and the sum.', `${b} − ${a} and ${b} + ${a}.`, `${S(lo)} and ${S(hi)}.`), solution: `${S(lo)} < x < ${S(hi)}.` }),
    'f-isosceles': num(base, { ideas: ideas('f-isosceles'), level: 'intermediate', unit: '°', prompt: `An isosceles panel’s apex is ${apex}°. Find a base angle.`, traps: [trap(180 - apex, 'iso-not-halved', `${180 - apex} is both base angles: halve it.`)],
      hints: H('The base angles are equal.', `180 − ${apex} = ${180 - apex}.`, 'Halve it.'), solution: `(180 − ${apex}) ÷ 2 = ${base}°.` }),
    'f-exterior': num(ext, { ideas: ideas('f-exterior'), level: 'intermediate', unit: '°', prompt: `A triangle’s two remote interior angles are ${R.ext[0]}° and ${R.ext[1]}°. Find the exterior angle.`, traps: [trap(180 - ext, 'interior-for-exterior', 'That’s the inside angle. The exterior angle is the two remote angles added.')],
      hints: H('Exterior = the two remote angles.', `${R.ext[0]} + ${R.ext[1]}.`, `${ext}.`), solution: `${R.ext[0]} + ${R.ext[1]} = ${ext}°.` }),
    'f-criterion': critChoice(`Two truss triangles: ${CRIT_CASE[R.crit]}. Which criterion?`, R.crit, { ideas: ideas('f-criterion'), level: 'intermediate', hints: H('Sides or angles?', 'Where is each part: between the others or not?', 'SSS, SAS, ASA, AAS or HL.'), solution: `${R.crit}.` }),
    'f-use': num(useLen, { ideas: ideas('f-use'), level: 'intermediate', unit: useWord === 'angle' ? '°' : 'ft',
      prompt: useWord === 'angle' ? `Two end triangles are congruent. In the first, the angle between the post and the diagonal reads ${useLen}° (drawing), and the angle at the chord ${R.use[2]}°. Find the matching post–diagonal angle in the second.` : `Every panel of this truss is congruent. The end panel’s ${useWord} is ${useLen} ft. Find the matching ${useWord} in the mirror panel.`,
      traps: [trap(R.use[2], 'wrong-part', useWord === 'angle' ? 'Match the post–diagonal angle to the post–diagonal angle.' : `That’s a different member. Match the ${useWord} to the ${useWord}.`)],
      hints: H('The triangles are congruent.', `Match the ${useWord === 'angle' ? 'angle' : useWord}.`, 'Corresponding parts are equal.'), solution: `${useLen}${useWord === 'angle' ? '°' : ' ft'}: corresponding parts of congruent triangles are equal.` }),
    'f-scale': num(inches, { ideas: ideas('f-scale'), level: 'beginner', unit: 'in', prompt: `A ${s} ft member on a 1:${k} model. How long is it on the model, in inches?`, traps: [trap(new Frac(s, k), 'unit-convert', 'Convert to inches first.')],
      hints: H(`${s} × 12 = ${s * 12} in.`, `Divide by ${k}.`, `${S(inches)}.`), solution: `${s * 12} ÷ ${k} = ${S(inches)} in.` }),
    'f-indirect': num(ht, { ideas: ideas('f-indirect'), level: 'intermediate', unit: 'ft', prompt: `A ${hp} ft post casts a ${hs} ft shadow. At the same moment a tree casts a ${hS} ft shadow. How tall is it?`, traps: [trap(Frac.of(hs).mul(hS).div(hp), 'ratio-flip', 'Keep height over shadow on both sides.')],
      hints: H('Height ÷ shadow is the same for both.', `${hp}/${hs} = h/${hS}.`, `h = ${hS} × ${hp}/${hs}.`), solution: `h = ${S(ht)} ft.` }),
    'f-pythagoras': root(py, R.pyth[0] === 'hyp'
      ? { ideas: ideas('f-pythagoras'), level: 'intermediate', unit: 'ft', prompt: `A truss with ${R.pyth[1]} ft panels is ${S(R.pyth[2])} ft deep. How long is each diagonal?`, traps: [trap(R.pyth[1] + R.pyth[2], 'add-legs', 'Square, add, then take the root.')], hints: H('a² + b² = c².', `${sq(R.pyth[1])} + ${sq(R.pyth[2])}.`, 'Take the root.'), solution: `√(${sq(R.pyth[1])} + ${sq(R.pyth[2])}) = ${RT(py)} ft.` }
      : { ideas: ideas('f-pythagoras'), level: 'intermediate', unit: 'ft', prompt: `A truss has ${S(R.pyth[2])} ft panels and ${S(R.pyth[1])} ft diagonals. How deep is it?`, traps: [trap(r2(hypotenuse(R.pyth[1], R.pyth[2]).value), 'add-for-leg', 'For a leg, subtract the squares.')], hints: H('The diagonal is the hypotenuse.', `${sq(R.pyth[1])} − ${sq(R.pyth[2])}.`, 'Take the root.'), solution: `√(${sq(R.pyth[1])} − ${sq(R.pyth[2])}) = ${RT(py)} ft.` }),
    'f-converse': cornerChoice(c1, c2, c3, { ideas: ideas('f-converse'), level: 'intermediate', prompt: `A corner measures ${c1} ft, ${c2} ft and ${c3} ft across. The corner is:`,
      hints: H(`${c1}² + ${c2}² = ${c1 * c1 + c2 * c2}.`, `${c3}² = ${c3 * c3}.`, 'Equal: right. Less: acute. More: obtuse.'), solution: `${c3 * c3} ${c3 * c3 === c1 * c1 + c2 * c2 ? '=' : c3 * c3 < c1 * c1 + c2 * c2 ? '<' : '>'} ${c1 * c1 + c2 * c2}: ${byAnglesSq(c1 * c1, c2 * c2, c3 * c3)}.` }),
    'f-45': root(f45, R.s45[0] === 'leg'
      ? { ideas: ideas('f-45'), level: 'intermediate', unit: 'ft', prompt: `A 45-45-90 triangle has ${R.s45[1]} ft legs. How long is the hypotenuse? (Nearest hundredth.)`, traps: [trap(2 * R.s45[1], 'double-not-root2', 'Multiply by √2, not by 2.')], hints: H('Hypotenuse = leg × √2.', `${R.s45[1]}√2.`, `≈ ${r2(f45.value)}.`), solution: `${RT(f45)} ft.` }
      : { ideas: ideas('f-45'), level: 'intermediate', unit: 'ft', prompt: `A 45-45-90 triangle has a ${R.s45[1]} ft hypotenuse. How long is each leg? (Nearest hundredth.)`, traps: [trap(R.s45[1] / 2, 'halve-hyp', 'Divide by √2, not by 2.')], hints: H('Leg = hypotenuse ÷ √2.', `${R.s45[1]} ÷ √2.`, `${surdText(f45)}.`), solution: `${RT(f45)} ft.` }),
    'f-30-60': root(s3[0], { ideas: ideas('f-30-60'), level: 'advanced', unit: 'ft', prompt: s3[1] + ' (Nearest hundredth.)', traps: [s3[2]],
      hints: H('Hypotenuse = 2 × short; long = short × √3.', s3[3], `≈ ${r2(s3[0].value)}.`), solution: `${RT(s3[0])} ft.` })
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
export { BRIDGE, M0 };

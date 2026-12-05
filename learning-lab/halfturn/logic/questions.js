// Halfturn: every graded question (spec A7), computed from the model
// (logic/model.js) and the kit's transformation rules, never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) and feedback that names the mistake. Points are
// typed as two numbers, x and y (spec B2), and a wrong point is read as a
// whole (the kit's comboTraps), so (4, 30) and (4, −30) name different slips.
// Practice sheets and the final's rounds are built from the same functions
// with new numbers. Levels: Beginner, Intermediate, Advanced. The tests
// (scripts/test-halfturn.mjs) recompute every value. Pure; no DOM.

import { SIZES, RADIUS, K180, K203, KBACK, move, BOLT1, BOLT_ANGLES, B2, KITE, CLASSIC, CLASSIC180, SLOT, SWEEP, FRONT, frontAt, REAR, rearAt, REAR_LEN, BADGE, SHAPES, ROUNDS, PRACTICE_COUNT, LINE_NAMES, OTHER_LINE,
  orderOf, linesOf, patternFacts, slideSheet, mirrorSheet, turnSheet, sizeSheet, patternSheet,
  Frac, S, r2, val, pt, vec, RT, FR, ruleText, sqrtExact, surdText, dist2, translate, vectorBetween, reflect, reflectY, rotate, dilate, composeReflections, rotationalOrder, smallestTurn, LINE_ANGLES } from './model.js';
import { speakNotation } from '../../lesson-kit/triangles.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
const N = v => val(v);
const q = x => (x instanceof Frac ? x : Frac.of(x));
const TOL = 0.01;   // fractions and roots: the exact form or the decimal to the nearest hundredth (A7)
// Said in the prompt whenever the answer has more than two decimal places (review F1).
const FORM = ' (A fraction, or a decimal to the nearest hundredth.)';
const formNote = v => { const h = Number(v) * 100; return Math.abs(h - Math.round(h)) > 1e-9 ? FORM : ''; };
const opt = (id, text, correct, code, feedback) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: null });
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: N(value), code, message });
// Whole answers are exact; fractions, decimals and roots accept the decimal to the nearest hundredth.
const tolOf = a => (a && typeof a === 'object' && 'rad' in a ? (a.rad === 1 ? 1e-6 : TOL) : q(a).d === 1 ? 1e-6 : TOL);
const num = (answer, o) => ({ type: 'number', tolerance: tolOf(answer), ...o, answer: N(answer) });
const root = (s, o) => ({ type: 'number', tolerance: tolOf(s), ...o, answer: N(s) });
// Several boxes; o.combos: [{ values: { id: n }, code, message }], a mistake read from the boxes together.
const fields = (fs, o) => ({ type: 'fields', ...o, combos: undefined, comboTraps: (o.combos || []).map(c => ({ ...c, values: Object.fromEntries(Object.entries(c.values).map(([k, v]) => [k, N(v)])) })),
  fields: fs.map(f => ({ tolerance: tolOf(f.answer), traps: [], ...f, answer: N(f.answer) })) });
// A point typed as x and y (B2); traps: [{ p, code, message }].
const point = (P, o) => fields([{ id: 'x', label: 'x', answer: q(P[0]) }, { id: 'y', label: 'y', answer: q(P[1]) }], { ...o, traps: undefined, combos: (o.traps || []).map(t => ({ values: { x: t.p[0], y: t.p[1] }, code: t.code, message: t.message })) });
// A vector typed as a (across) and b (up).
const vector = (v, o) => fields([{ id: 'a', label: 'a (across)', answer: q(v[0]) }, { id: 'b', label: 'b (up)', answer: q(v[1]) }], { ...o, traps: undefined, combos: (o.traps || []).map(t => ({ values: { a: t.p[0], b: t.p[1] }, code: t.code, message: t.message })) });
// Two points, four boxes: names [['S1′', P], ['S3′', Q]].
const twoPoints = (pairs, o) => fields(pairs.flatMap(([n, p], i) => [{ id: 'x' + (i + 1), label: n + ' x', answer: q(p[0]) }, { id: 'y' + (i + 1), label: n + ' y', answer: q(p[1]) }]), o);
// Tick-all: options [id, text, correct, code, feedback]; every proper part of the right set is a set trap (missed-one).
function multi(options, o) {
  const right = options.filter(x => x[2]).map(x => x[0]), parts = [];
  for (let m = 1; m < (1 << right.length) - 1; m++) parts.push(right.filter((_, i) => m & (1 << i)));
  return { type: 'multi', ...o, options: options.map(([id, t, c, cd, fb]) => opt(id, t, c, cd, fb)), setTraps: parts.map(ids => ({ ids, code: 'missed-one', message: o.missed || 'One more option is right.' })) };
}
// Choices get a fixed shuffle (B2): the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id;
    x.speak = speakNotation;   // √, ⟨ ⟩, → and ′ read as words (B5)
    if (x.type !== 'choice' && x.type !== 'multi') continue;
    if (x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'geo.translations': ['translate', 'translation-rules', 'vector-notation'],
  'geo.reflections': ['reflect', 'reflection-rules', 'compose-reflections'],
  'geo.rotations': ['rotate', 'rotation-rules', 'rotational-symmetry'],
  'geo.dilations': ['dilate', 'scale-factor', 'dilation-properties'],
  'geo.symmetry': ['line-symmetry', 'rotational-order', 'symmetry-in-design']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  translate: 'Translating a point or shape', 'translation-rules': 'Translation rules', 'vector-notation': 'Vectors',
  reflect: 'Reflecting a point or shape', 'reflection-rules': 'Reflection rules', 'compose-reflections': 'Two reflections make a rotation',
  rotate: 'Rotating about the hub', 'rotation-rules': 'Rotation rules (90°, 180°, 270°)', 'rotational-symmetry': 'Turns that carry a pattern onto itself',
  dilate: 'Dilating from a centre', 'scale-factor': 'Scale factors', 'dilation-properties': 'What a dilation keeps and changes',
  'line-symmetry': 'Lines of symmetry', 'rotational-order': 'Order of rotational symmetry', 'symmetry-in-design': 'Symmetry in design'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'translate', name: 'Translations', ideas: TOPICS['geo.translations'] },
  { id: 'reflect', name: 'Reflections', ideas: TOPICS['geo.reflections'] },
  { id: 'rotate', name: 'Rotations', ideas: TOPICS['geo.rotations'] },
  { id: 'dilate', name: 'Dilations', ideas: TOPICS['geo.dilations'] },
  { id: 'symmetry', name: 'Symmetry', ideas: TOPICS['geo.symmetry'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'translate-sign': 'Subtracts where it should add (or the reverse)', 'translate-wrong-axis': 'Puts a part on the wrong coordinate', 'translate-stretches': 'Thinks a slide changes lengths',
  'translate-coords-same': 'Thinks a slide keeps the coordinates', 'rule-not-translation': 'Takes a multiplying or swapping rule for a slide', 'vector-reversed': 'Takes start minus end',
  'vector-add-parts': 'Adds or subtracts the parts for the length', 'vector-not-scaled': 'Adds a distance to each part', 'diameter-not-radius': 'Moves by the whole diameter change',
  'compose-subtract': 'Subtracts vectors of moves in a row', 'missed-one': 'Leaves out a right option in a tick-all', 'reflect-wrong-axis': 'Uses another line’s rule',
  'reflect-as-rotate': 'Gives the 90° turn for the y = x reflection', 'reflect-keeps-slant': 'Thinks a reflection keeps an edge’s lean', 'reflect-keeps-turn': 'Thinks a reflection keeps the turning direction',
  'compose-step': 'Stops after the first reflection', 'compose-not-double': 'Uses the angle between the mirrors as the turn', 'compose-order': 'Thinks the order of two reflections doesn’t matter',
  'order-vs-angle': 'Gives the count for the angle (or the reverse)', 'rotate-wrong-angle': 'Uses another angle’s rule', 'rotate-direction': 'Turns clockwise instead of counterclockwise',
  'rotate-as-reflect': 'Swaps or changes one sign, as in a reflection', 'special-swap': 'Swaps the legs of the 30-60-90 triangle', 'star-every-bolt': 'Takes “every other bolt” as the next bolt',
  'rot-sym-90': 'Thinks a quarter turn carries the six bolts onto themselves', 'rot-full-turns': 'Drops the part of a turn beyond whole turns', 'scale-difference': 'Gives a difference as a scale factor',
  'scale-inverted': 'Flips the scale factor', 'dilate-one-coord': 'Scales only one coordinate', 'dilate-length-same': 'Thinks a dilation keeps lengths',
  'dilate-angle-scaled': 'Scales the angles', 'area-k-not-k2': 'Multiplies area by k', 'dilate-everything': 'Forgets that the center stays and the hub fit is held fixed',
  'dilate-line-moves': 'Thinks a line through the center moves', 'dilate-wrong-centre': 'Dilates from the origin when the center is elsewhere', 'lines-double': 'Counts each line or turn twice',
  'lines-vs-order': 'Mixes up lines of symmetry and rotational order', 'lines-through-only': 'Counts only lines through the features', 'extra-lines': 'Counts lines that don’t fold the shape onto itself',
  'order-ignores-bolts': 'Ignores the bolts when finding the whole rotor’s order', 'order-bolts-only': 'Gives the bolts’ order for the slots', 'order-not-multiple': 'Thinks any slot count keeps order 6',
  'arrow-reason': 'Gives a reason for the arrow that isn’t about mirror symmetry'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  slides: { label: 'Slides and vectors', codes: ['translate-sign', 'translate-wrong-axis', 'translate-stretches', 'translate-coords-same', 'rule-not-translation', 'vector-reversed', 'vector-add-parts', 'vector-not-scaled', 'diameter-not-radius', 'compose-subtract', 'sign'] },
  mirrors: { label: 'Mirrors and their rules', codes: ['reflect-wrong-axis', 'reflect-as-rotate', 'reflect-keeps-slant', 'reflect-keeps-turn'] },
  twoMirrors: { label: 'Two mirrors', codes: ['compose-step', 'compose-not-double', 'compose-order'] },
  turns: { label: 'Turns and their rules', codes: ['rotate-wrong-angle', 'rotate-direction', 'rotate-as-reflect', 'special-swap', 'star-every-bolt', 'rot-full-turns'] },
  order: { label: 'Symmetry angles and order', codes: ['order-vs-angle', 'rot-sym-90', 'order-ignores-bolts', 'order-bolts-only', 'order-not-multiple'] },
  scale: { label: 'Scale factors', codes: ['scale-difference', 'scale-inverted', 'dilate-one-coord', 'dilate-wrong-centre'] },
  keeps: { label: 'What a dilation keeps', codes: ['dilate-length-same', 'dilate-angle-scaled', 'area-k-not-k2', 'dilate-everything', 'dilate-line-moves'] },
  design: { label: 'Lines of symmetry and design', codes: ['lines-double', 'lines-vs-order', 'lines-through-only', 'extra-lines', 'arrow-reason', 'missed-one'] }
};

const U = FRONT.U, L = FRONT.L, F180 = frontAt(180), F203 = frontAt(203), R = REAR.R, R180 = rearAt(180), R203 = rearAt(203);
const { S1, S2, S3 } = SLOT, { K2, K3 } = KITE, neg = v => v.map(x => q(x).neg());
const V10 = F180.v, SLOT_V = [-12, 5];
const scaleBy = move(160, 203).div(REAR_LEN.coef);                       // 21.5 ÷ 10 = 2.15

// ================================================================ Lesson 1: Move the Caliper
const L1 = {
  'tr-slide-point': point(F180.U, { ideas: ['translate'], level: 'beginner', prompt: `The fork’s upper mount bolt is at U${pt(U)}. For the 180 rotor the caliper slides ${vec(V10)}. Where does U go?`,
    traps: [{ p: [U[0], q(U[1]).add(V10[0])], code: 'translate-wrong-axis', message: `The ${S(V10[0])} goes on x: ${vec(V10)} is across, not up.` }, { p: translate(U, neg(V10)), code: 'translate-sign', message: `+${S(V10[0])} moves right: add it.` }],
    hints: H(`${vec(V10)} means ${S(V10[0])} right, 0 up.`, `Add ${S(V10[0])} to x.`, 'y doesn’t change.'), solution: `(${U[0]} + ${S(V10[0])}, ${U[1]} + 0) = ${pt(F180.U)}.` }),
  'tr-same-length': num(sqrtExact(dist2(F180.U, F180.L)).coef, { ideas: ['translate'], level: 'beginner', unit: 'mm', prompt: `After the slide, how far apart are the two mount bolts? (They started ${RT(sqrtExact(dist2(U, L)))} mm apart: the post-mount spacing.)`,
    traps: [trap(sqrtExact(dist2(U, L)).coef.add(V10[0]), 'translate-stretches', 'A slide moves both bolts the same amount; the gap doesn’t change.')],
    hints: H('Did the slide stretch anything?', 'Both bolts moved the same way.', 'A translation keeps lengths.'), solution: `Both bolts move by ${vec(V10)}, so their distance is still ${RT(sqrtExact(dist2(F180.U, F180.L)))} mm, and the caliper still fits the post mount.` }),
  'tr-rule': choice('Which rule slides the caliper for the 180 rotor?', ruleText(V10), [[ruleText([V10[0], V10[0]]), 'translate-wrong-axis', `${vec(V10)} has no up part.`], ['(x, y) → (10x, y)', 'rule-not-translation', 'Multiplying stretches: that’s not a slide.'], [ruleText([0, V10[0]]), 'translate-wrong-axis', `${vec(V10)} has no up part.`]],
    { ideas: ['translation-rules'], level: 'beginner', hints: H(`The vector is ${vec(V10)}.`, `Add ${S(V10[0])} to x, 0 to y.`, 'No multiplying in a translation.'), solution: `${vec(V10)} adds ${S(V10[0])} to every x and leaves every y.` }),
  'tr-vector-read': vector(vectorBetween(U, F180.U), { ideas: ['vector-notation'], level: 'beginner', prompt: `U moved from ${pt(U)} to ${pt(F180.U)}. Write the move as a vector ⟨a, b⟩.`,
    traps: [{ p: vectorBetween(F180.U, U), code: 'vector-reversed', message: `End minus start: ${pt(F180.U)} − ${pt(U)}.` }],
    hints: H('Vector = end − start.', `${S(F180.U[0])} − ${U[0]} across.`, `${U[1]} − ${U[1]} up.`), solution: `⟨${S(F180.U[0])} − ${U[0]}, ${U[1]} − ${U[1]}⟩ = ${vec(vectorBetween(U, F180.U))}.` }),
  'tr-203': point(F203.U, { ideas: ['translate'], level: 'intermediate', prompt: `For the 203 rotor, the edge moves out (203 − 160) ÷ 2 mm from the 160. Where does U${pt(U)} go?`,
    traps: [{ p: translate(U, [203 - 160, 0]), code: 'diameter-not-radius', message: `The edge moves half the change in diameter: ${S(move(160, 203))}, not ${203 - 160}.` }],
    hints: H('The radius changes by half the diameter change.', `${203 - 160} ÷ 2 = ${S(move(160, 203))}.`, `Add ${S(move(160, 203))} to x.`), solution: `203 − 160 = ${203 - 160} across, so ${S(move(160, 203))} out (A3): (${U[0]} + ${S(move(160, 203))}, ${U[1]}) = ${pt(F203.U)}.` }),
  'tr-chain': vector([move(160, 180).add(move(180, 203)), 0], { ideas: ['vector-notation'], level: 'intermediate', prompt: `160 → 180 is ${vec([move(160, 180), 0])} and 180 → 203 is ${vec([move(180, 203), 0])}. Which single vector does both?`,
    traps: [{ p: [move(180, 203).sub(move(160, 180)), 0], code: 'compose-subtract', message: 'Moves in a row add; they don’t subtract.' }],
    hints: H('Two slides in a row add up.', 'Add the across parts.', `${S(move(160, 180))} + ${S(move(180, 203))}.`), solution: `⟨${S(move(160, 180))} + ${S(move(180, 203))}, 0 + 0⟩ = ${vec([move(160, 203), 0])}, the same as 160 → 203 directly.` }),
  'tr-back': vector([move(180, 160), 0], { ideas: ['vector-notation'], level: 'intermediate', prompt: 'The test rider wants the 160 back on. Which vector moves the caliper from the 180 spot back to the 160 spot?',
    traps: [{ p: [move(160, 180), 0], code: 'translate-sign', message: 'That moves it further out. Back is the opposite direction.' }],
    hints: H('Going back undoes the move.', `The opposite of ${vec(V10)}.`, 'Change both signs.'), solution: `The opposite vector: ${vec([move(180, 160), 0])}.` }),
  'tr-rear': point(R180.R, { ideas: ['translate'], level: 'intermediate', prompt: `The rear caliper’s pad centre is at R${pt(R)}. For the 180 rotor it slides ${vec(R180.v)}. Where does R go?`,
    traps: [{ p: translate(R, neg(R180.v)), code: 'translate-sign', message: `Add the vector’s parts as they are: +${S(R180.v[0])} and ${S(R180.v[1])}.` }],
    hints: H(`Add ${S(R180.v[0])} to x.`, `Add ${S(R180.v[1])} to y.`, `${S(R[1])} + (${S(R180.v[1])}).`), solution: `(${S(R[0])} + ${S(R180.v[0])}, ${S(R[1])} − ${S(R180.v[1].neg())}) = ${pt(R180.R)}.` }),
  'tr-rear-length': num(REAR_LEN.coef, { ideas: ['vector-notation'], level: 'advanced', unit: 'mm', prompt: `How long is the vector ${vec(R180.v)}?`,
    traps: [trap(N(R180.v[0]) - N(R180.v[1]), 'vector-add-parts', 'Lengths don’t add like that: use √(a² + b²).'), trap(N(R180.v[0]) + N(R180.v[1]), 'vector-add-parts', 'Square, add, then take the root.')],
    hints: H('The vector is the hypotenuse of a right triangle.', `Legs ${S(R180.v[0])} and ${S(R180.v[1].neg())}.`, `√(${S(R180.v[0].mul(R180.v[0]))} + ${S(R180.v[1].mul(R180.v[1]))}).`), solution: `√(${S(R180.v[0])}² + ${S(R180.v[1].neg())}²) = √${S(R180.v[0].mul(R180.v[0]).add(R180.v[1].mul(R180.v[1])))} = ${RT(REAR_LEN)} mm, the same ${S(move(160, 180))} mm move as the front (A3).` }),
  'tr-rear-203': point(R203.R, { ideas: ['vector-notation', 'translate'], level: 'advanced', prompt: `For the 203, the rear caliper moves ${S(move(160, 203))} mm in the same direction as ${vec(R180.v)} (which is ${RT(REAR_LEN)} mm long). Where does R${pt(R)} go?`,
    traps: [{ p: translate(R, [move(160, 203), move(160, 203).neg()]), code: 'vector-not-scaled', message: `${S(move(160, 203))} is the vector’s length, not each part: scale ${vec(R180.v)} by ${S(scaleBy)}.` }],
    hints: H(`${S(move(160, 203))} mm is ${S(scaleBy)} times the ${RT(REAR_LEN)} mm vector.`, `${S(scaleBy)} × ${vec(R180.v)} = ${vec(R203.v)}.`, 'Add it to R.'), solution: `${vec(R180.v)} × ${S(scaleBy)} = ${vec(R203.v)}; (${S(R[0])} + ${S(R203.v[0])}, ${S(R[1])} − ${S(R203.v[1].neg())}) = ${pt(R203.R)}.` }),
  'tr-slot-move': twoPoints([['S1′', translate(S1, SLOT_V)], ['S3′', translate(S3, SLOT_V)]], { ideas: ['translate'], level: 'beginner', prompt: `Move the Sweep slot by ${vec(SLOT_V)}. Find S1′ (from S1${pt(S1)}) and S3′ (from S3${pt(S3)}).`,
    combos: [{ values: { x1: translate(S1, neg(SLOT_V))[0], y1: translate(S1, neg(SLOT_V))[1] }, code: 'translate-sign', message: `${S(SLOT_V[0])} moves left: subtract ${S(-SLOT_V[0])}.` }],
    hints: H(`Subtract ${-SLOT_V[0]} from each x.`, `Add ${SLOT_V[1]} to each y.`, 'Do it for both corners.'), solution: `S1′ = (${S1[0]} − ${-SLOT_V[0]}, ${S1[1]} + ${SLOT_V[1]}) = ${pt(translate(S1, SLOT_V))}; S3′ = (${S3[0]} − ${-SLOT_V[0]}, ${S3[1]} + ${SLOT_V[1]}) = ${pt(translate(S3, SLOT_V))}.` }),
  'tr-rule-write': choice(`Which rule is the move ${vec(SLOT_V)}?`, ruleText(SLOT_V), [[ruleText(neg(SLOT_V)), 'vector-reversed', 'That’s the move back.'], [ruleText([SLOT_V[1], SLOT_V[0]]), 'translate-wrong-axis', 'a goes with x.'], [`(x, y) → (${S(SLOT_V[0])}x, ${S(SLOT_V[1])}y)`, 'rule-not-translation', 'A slide adds; it doesn’t multiply.']],
    { ideas: ['translation-rules'], level: 'intermediate', hints: H('a goes with x, b with y.', `a = ${S(SLOT_V[0])}.`, `b = +${SLOT_V[1]}.`), solution: `${vec(SLOT_V)} subtracts ${-SLOT_V[0]} from x and adds ${SLOT_V[1]} to y.` }),
  'tr-what-changes': multi([['a', 'its edge lengths', true], ['b', 'its angles', true], ['c', 'the slope of each edge', true], ['d', 'the way it faces', true], ['e', 'the coordinates of its corners', false, 'translate-coords-same', 'The corners move: that’s the point of a slide.']],
    { ideas: ['translation-rules'], level: 'intermediate', prompt: 'After sliding the slot, which stay the same?', missed: 'One more stays the same.',
      hints: H('A slide doesn’t turn or stretch.', 'What does change?', 'Only where it is.'), solution: 'A translation keeps lengths, angles, slopes and orientation. Only the position (the coordinates) changes.' }),
  'kc-tr-1': point(translate([-20, 15], [6, -9]), { ideas: ['translate'], level: 'beginner', prompt: `Slide ${pt([-20, 15])} by ${vec([6, -9])}.`,
    traps: [{ p: translate([-20, 15], [-6, 9]), code: 'translate-sign', message: 'Add the parts as they are.' }],
    hints: H('Add 6 to x.', 'Add −9 to y.', '−20 + 6 and 15 − 9.'), solution: `(−20 + 6, 15 − 9) = ${pt(translate([-20, 15], [6, -9]))}.` }),
  'kc-tr-2': vector(vectorBetween([5, 8], [-3, 8]), { ideas: ['vector-notation'], level: 'beginner', prompt: `The vector from ${pt([5, 8])} to ${pt([-3, 8])}?`,
    traps: [{ p: vectorBetween([-3, 8], [5, 8]), code: 'vector-reversed', message: 'End minus start, not start minus end.' }],
    hints: H('End minus start.', '−3 − 5.', '8 − 8.'), solution: `⟨−3 − 5, 8 − 8⟩ = ${vec(vectorBetween([5, 8], [-3, 8]))}.` }),
  'kc-tr-3': choice('Which rule is a translation?', ruleText([-4, 7]), [['(x, y) → (−x, y)', 'rule-not-translation', 'That’s a reflection.'], ['(x, y) → (2x, 2y)', 'rule-not-translation', 'That’s a dilation.'], ['(x, y) → (y, x)', 'rule-not-translation', 'That’s a reflection.']],
    { ideas: ['translation-rules'], level: 'intermediate', hints: H('A translation adds fixed amounts.', 'Which one only adds?', 'The one with − 4 and + 7.'), solution: `Only ${ruleText([-4, 7]).replace('(x, y) → ', '')} adds the same amounts to every point.` })
};
export const SLIDE_IDS = ['p-tr-image', 'p-tr-vector'];
export function slidePractice(n) {
  const W = slideSheet(n), im = translate(W.P, W.v), d = vectorBetween(W.from, W.to);
  return arrange({
    brief: `New caliper moves: slide ${pt(W.P)} by ${vec(W.v)}, and find the vector from ${pt(W.from)} to ${pt(W.to)}.`,
    sheet: W,
    'p-tr-image': point(im, { ideas: ['translate', 'translation-rules'], level: 'beginner', prompt: `Slide ${pt(W.P)} by ${vec(W.v)}. Where does it go?`,
      traps: [{ p: translate(W.P, neg(W.v)), code: 'translate-sign', message: 'Add the vector’s parts as they are; a negative part moves left or down.' }],
      hints: H(`Add ${S(W.v[0])} to x.`, `Add ${S(W.v[1])} to y.`, `(${S(W.P[0])} + (${S(W.v[0])}), ${S(W.P[1])} + (${S(W.v[1])})).`), solution: `${pt(W.P)} + ${vec(W.v)} = ${pt(im)}.` }),
    'p-tr-vector': vector(d, { ideas: ['vector-notation'], level: 'beginner', prompt: `What vector moves ${pt(W.from)} to ${pt(W.to)}?`,
      traps: [{ p: neg(d), code: 'vector-reversed', message: 'A vector is end minus start.' }],
      hints: H('End minus start.', `${S(W.to[0])} − (${S(W.from[0])}) across.`, `${S(W.to[1])} − (${S(W.from[1])}) up.`), solution: `⟨${S(W.to[0])} − (${S(W.from[0])}), ${S(W.to[1])} − (${S(W.from[1])})⟩ = ${vec(d)}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: The Other Side
const sl = (a, b) => { const v = vectorBetween(a, b); return v[1].div(v[0]); };
const flipped = sl(reflect(S1, 'y-axis'), reflect(S2, 'y-axis'));
const c180 = reflect(reflect(S1, 'x-axis'), 'y-axis'), cXY = composeReflections(LINE_ANGLES['x-axis'], LINE_ANGLES['y-axis']), c45 = composeReflections(0, 45), cBack = composeReflections(45, 0);
const L2 = {
  'rf-seen-other-side': point(reflect(S2, 'y-axis'), { ideas: ['reflect'], level: 'beginner', prompt: `From the rotor’s other side, the drawing is reflected over the y-axis (A7). Where does slot corner S2${pt(S2)} appear?`,
    traps: [{ p: reflect(S2, 'x-axis'), code: 'reflect-wrong-axis', message: 'That’s over the x-axis. The other side flips left and right.' }],
    hints: H('Over the y-axis, x changes sign.', 'y stays.', `${pt(reflect(S2, 'y-axis'))}.`), solution: `(x, y) → (−x, y): ${pt(S2)} → ${pt(reflect(S2, 'y-axis'))}.` }),
  'rf-x-axis': choice(`The mount bolts are U${pt(U)} and L${pt(L)}. L is the reflection of U over which line?`, LINE_NAMES[['x-axis', 'y-axis', 'y=x', 'y=-x'].find(l => pt(reflect(U, l)) === pt(L))].replace('the line ', ''),
    [['the y-axis', 'reflect-wrong-axis', 'Only y changed sign.'], ['y = x', 'reflect-wrong-axis', 'Only y changed sign.'], [`the line x = ${U[0]}`, 'reflect-wrong-axis', `Both bolts lie on x = ${U[0]}; reflecting over it wouldn’t move them.`]],
    { ideas: ['reflect'], level: 'beginner', hints: H('What changed?', 'Only the sign of y.', 'That’s the x-axis rule.'), solution: `${pt(U)} → ${pt(L)}: the x-axis rule (x, y) → (x, −y).` }),
  'rf-rule-x': point(reflect(S3, 'x-axis'), { ideas: ['reflection-rules'], level: 'beginner', prompt: `Reflect S3${pt(S3)} over the x-axis.`,
    traps: [{ p: reflect(S3, 'y-axis'), code: 'reflect-wrong-axis', message: 'Over the x-axis, x stays put.' }],
    hints: H('Over the x-axis, y changes sign.', 'x stays.', `${pt(reflect(S3, 'x-axis'))}.`), solution: `(x, y) → (x, −y): ${pt(reflect(S3, 'x-axis'))}.` }),
  'rf-rule-yx': point(reflect(S1, 'y=x'), { ideas: ['reflection-rules'], level: 'intermediate', prompt: `Reflect S1${pt(S1)} over the line y = x.`,
    traps: [{ p: rotate(S1, 90), code: 'reflect-as-rotate', message: 'That’s a 90° turn. A reflection over y = x just swaps.' }],
    hints: H('Over y = x, the coordinates swap.', 'No sign changes.', `${pt(reflect(S1, 'y=x'))}.`), solution: `(x, y) → (y, x): ${pt(reflect(S1, 'y=x'))}.` }),
  'rf-rule-ynx': point(reflect(S2, 'y=-x'), { ideas: ['reflection-rules'], level: 'intermediate', prompt: `Reflect S2${pt(S2)} over the line y = −x.`,
    traps: [{ p: reflect(S2, 'y=x'), code: 'reflect-wrong-axis', message: 'That’s over y = x. For y = −x, change both signs too.' }],
    hints: H('Over y = −x, swap and change both signs.', '(y, x) then negate.', `${pt(reflect(S2, 'y=-x'))}.`), solution: `(x, y) → (−y, −x): ${pt(reflect(S2, 'y=-x'))}.` }),
  'rf-slope-flip': num(flipped, { ideas: ['reflect'], level: 'intermediate', prompt: `S1${pt(S1)} to S2${pt(S2)} has slope ${String(SWEEP.slope)}. After reflecting the slot over the y-axis, what’s that edge’s slope?`,
    traps: [trap(SWEEP.slope, 'reflect-keeps-slant', 'A mirror reverses the lean: the run changes sign.')],
    hints: H(`Reflect both ends: ${pt(reflect(S1, 'y-axis'))} and ${pt(reflect(S2, 'y-axis'))}.`, `Rise ${S2[1] - S1[1]}, run ${S(-(S2[0] - S1[0]))}.`, `${S2[1] - S1[1]} ÷ (${S(-(S2[0] - S1[0]))}).`),
    solution: `The rise stays ${S2[1] - S1[1]} and the run becomes ${S(-(S2[0] - S1[0]))}, so the slope is ${String(flipped)}: the slot leans the other way.` }),
  'rf-direction': choice('In the drawing, the wheel turns counterclockwise. Seen from the rotor’s other side, it turns…', 'clockwise', [['counterclockwise', 'reflect-keeps-turn', 'A mirror reverses turning direction.'], ['it doesn’t turn', 'reflect-keeps-turn', 'It still turns; a mirror reverses the direction.']],
    { ideas: ['reflect'], level: 'beginner', hints: H('A reflection reverses orientation.', 'Picture a clock in a mirror.', 'Counterclockwise becomes clockwise.'), solution: 'A reflection reverses the direction of a turn.' }),
  'rf-compose-180': point(c180, { ideas: ['compose-reflections'], level: 'intermediate', prompt: `Reflect S1${pt(S1)} over the x-axis, then reflect the result over the y-axis. Where does it end up?`,
    traps: [{ p: reflect(S1, 'x-axis'), code: 'compose-step', message: 'That’s after the first mirror only. Now reflect over the y-axis.' }],
    hints: H(`First: ${pt(reflect(S1, 'x-axis'))}.`, 'Then change the sign of x.', `${pt(c180)}.`), solution: `${pt(S1)} → ${pt(reflect(S1, 'x-axis'))} → ${pt(c180)}.` }),
  'rf-compose-name': choice('The x-axis then the y-axis together are the same as…', `a ${cXY}° rotation about the hub`, [['a reflection over y = x', 'reflect-wrong-axis', 'y = x would swap, not negate.'], ['a translation', 'rule-not-translation', 'Nothing was added: the points turned about the hub.'], [`a ${cXY / 2}° rotation`, 'compose-not-double', `The lines are ${cXY / 2}° apart; the turn is twice that.`]],
    { ideas: ['compose-reflections'], level: 'intermediate', hints: H(`Compare ${pt(c180)} with ${pt(S1)}.`, 'Both signs changed.', `That’s the ${cXY}° rule.`), solution: `(x, y) → (−x, −y) is a ${cXY}° rotation: twice the ${cXY / 2}° between the lines.` }),
  'rf-compose-90': num(c45, { ideas: ['compose-reflections'], level: 'advanced', unit: '°', prompt: 'Reflect over the x-axis, then over y = x (45° apart). The result is a counterclockwise rotation of how many degrees?',
    traps: [trap(45, 'compose-not-double', 'The turn is twice the angle between the mirrors.')],
    hints: H(`Try S1${pt(S1)}: ${pt(reflect(S1, 'x-axis'))}, then ${pt(reflect(reflect(S1, 'x-axis'), 'y=x'))}.`, `Compare with the ${c45}° rule.`, 'Twice 45°.'), solution: `${pt(S1)} → ${pt(reflect(reflect(S1, 'x-axis'), 'y=x'))}, the ${c45}° rule. The turn is 2 × 45° = ${c45}°.` }),
  'rf-classic-lines': num(composeReflections(0, 30), { ideas: ['compose-reflections'], level: 'advanced', unit: '°', prompt: 'Two of the Classic’s mirror lines next to each other are 30° apart. Reflecting over one, then the next (counterclockwise), is a rotation of how many degrees?',
    traps: [trap(30, 'compose-not-double', 'Double the angle between the mirrors.')],
    hints: H('Two mirrors through a point make a rotation.', 'It’s twice the angle.', '2 × 30.'), solution: `2 × 30° = ${composeReflections(0, 30)}°: one bolt to the next.` }),
  'rf-order-matters': choice(`The x-axis then y = x gave ${c45}° counterclockwise. What about y = x first, then the x-axis?`, `${360 - cBack}° clockwise (${cBack}° counterclockwise)`,
    [[`${c45}° counterclockwise`, 'compose-order', 'Swapping the mirrors reverses the turn.'], ['180°', 'compose-not-double', 'Twice 45° is 90°; the order sets the direction.'], ['no rotation', 'compose-not-double', 'Twice 45° is 90°; the order sets the direction.']],
    { ideas: ['compose-reflections'], level: 'advanced', hints: H(`Try S1${pt(S1)}: over y = x is ${pt(reflect(S1, 'y=x'))}.`, `Then over the x-axis: ${pt(reflect(reflect(S1, 'y=x'), 'x-axis'))}.`, `That’s the ${cBack}° rule.`),
      solution: `${pt(S1)} → ${pt(reflect(S1, 'y=x'))} → ${pt(reflect(reflect(S1, 'y=x'), 'x-axis'))} = (y, −x): ${cBack}° counterclockwise, which is ${360 - cBack}° clockwise. The order reverses the turn.` }),
  'rf-line-other': point(reflectY(U, 50), { ideas: ['reflect'], level: 'advanced', prompt: `The drawing has a guide line y = 50. Reflect U${pt(U)} over it.`,
    traps: [{ p: reflect(U, 'x-axis'), code: 'reflect-wrong-axis', message: 'That’s over the x-axis; the mirror here is y = 50.' }],
    hints: H(`U is ${50 - U[1]} below the line.`, `Its image is ${50 - U[1]} above.`, `50 + ${50 - U[1]}.`), solution: `50 − ${U[1]} = ${50 - U[1]}, so the image is at y = 50 + ${50 - U[1]} = ${S(reflectY(U, 50)[1])}: ${pt(reflectY(U, 50))}. In general (x, 2b − y).` }),
  'kc-rf-1': point(reflect([-7, 18], 'x-axis'), { ideas: ['reflection-rules'], level: 'beginner', prompt: `Reflect ${pt([-7, 18])} over the x-axis.`,
    traps: [{ p: reflect([-7, 18], 'y-axis'), code: 'reflect-wrong-axis', message: 'Over the x-axis, x stays.' }],
    hints: H('y changes sign.', 'x stays.', `${pt(reflect([-7, 18], 'x-axis'))}.`), solution: `(x, −y): ${pt(reflect([-7, 18], 'x-axis'))}.` }),
  'kc-rf-2': point(reflect([12, -5], 'y=x'), { ideas: ['reflection-rules'], level: 'beginner', prompt: `Reflect ${pt([12, -5])} over y = x.`,
    traps: [{ p: reflect([12, -5], 'y=-x'), code: 'reflect-wrong-axis', message: 'That’s y = −x. For y = x, just swap.' }],
    hints: H('Swap.', 'Keep the signs.', `${pt(reflect([12, -5], 'y=x'))}.`), solution: `(y, x): ${pt(reflect([12, -5], 'y=x'))}.` }),
  'kc-rf-3': num(composeReflections(0, 45), { ideas: ['compose-reflections'], level: 'intermediate', unit: '°', prompt: 'Two mirror lines through the hub are 45° apart. Reflecting over one then the other is a rotation of how many degrees?',
    traps: [trap(45, 'compose-not-double', 'The turn is twice the angle between the mirrors.')],
    hints: H('Twice the angle.', '2 × 45.', `${composeReflections(0, 45)}.`), solution: `2 × 45° = ${composeReflections(0, 45)}°.` })
};
export const MIRROR_IDS = ['p-rf-image', 'p-rf-compose'];
export function mirrorPractice(n) {
  const W = mirrorSheet(n), im = reflect(W.P, W.line), wrong = reflect(W.P, OTHER_LINE[W.line]);
  const a = LINE_ANGLES[W.first], b = LINE_ANGLES[W.second], turn = composeReflections(a, b), between = Math.abs(b - a), back = composeReflections(b, a);
  const traps = [trap(between, 'compose-not-double', 'The turn is twice the angle between the mirrors.')];
  if (back !== turn && back !== between) traps.push(trap(back, 'compose-order', 'Swapping the mirrors reverses the turn: take the angle from the first line to the second, counterclockwise.'));
  const RULE = { 'x-axis': '(x, −y)', 'y-axis': '(−x, y)', 'y=x': '(y, x)', 'y=-x': '(−y, −x)' };
  return arrange({
    brief: `New mirror checks: ${pt(W.P)} over ${LINE_NAMES[W.line]}, and ${LINE_NAMES[W.first]} then ${LINE_NAMES[W.second]}.`,
    sheet: W,
    'p-rf-image': point(im, { ideas: ['reflect', 'reflection-rules'], level: 'beginner', prompt: `Reflect ${pt(W.P)} over ${LINE_NAMES[W.line]}.`,
      traps: [{ p: wrong, code: 'reflect-wrong-axis', message: `That’s the rule for ${LINE_NAMES[OTHER_LINE[W.line]]}. Check which coordinate the line keeps.` }],
      hints: H(`The rule for ${LINE_NAMES[W.line]} is (x, y) → ${RULE[W.line]}.`, `x = ${S(W.P[0])}, y = ${S(W.P[1])}.`, `${pt(im)}.`), solution: `(x, y) → ${RULE[W.line]}: ${pt(W.P)} → ${pt(im)}.` }),
    'p-rf-compose': num(turn, { ideas: ['compose-reflections'], level: 'intermediate', unit: '°', prompt: `Reflect over ${LINE_NAMES[W.first]} (at ${a}°), then over ${LINE_NAMES[W.second]} (at ${b}°). The result is a counterclockwise rotation of how many degrees (0 to 359)?`, traps,
      hints: H('Two mirrors through the hub make a turn of twice the angle from the first line to the second.', `2 × (${b} − ${a}) = ${2 * (b - a)}.`, turn !== 2 * (b - a) ? `Add or take off 360 to land between 0 and 359: ${turn}.` : `${turn}.`),
      solution: `2 × (${b} − ${a}) = ${2 * (b - a)}°${turn !== 2 * (b - a) ? `, which is ${turn}° counterclockwise` : ''}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Six Bolts Round
const boltTurn = smallestTurn(6), K2t = rotate(K2, 90);
const L3 = {
  'ro-bolt-angle': num(boltTurn, { ideas: ['rotational-symmetry'], level: 'beginner', unit: '°', prompt: 'Six bolts are evenly spaced around the hub. What’s the angle from one bolt to the next?',
    traps: [trap(6, 'order-vs-angle', '6 is how many bolts; the angle is 360 ÷ 6.')], hints: H('A full turn is 360°.', 'Six equal parts.', '360 ÷ 6.'), solution: `360 ÷ 6 = ${S(boltTurn)}°.` }),
  'ro-b4': point(rotate(BOLT1, 180), { ideas: ['rotation-rules'], level: 'beginner', prompt: `Bolt 1 is at ${pt(BOLT1)}. Where is it after a 180° turn?`,
    traps: [{ p: rotate(BOLT1, 270), code: 'rotate-wrong-angle', message: 'That’s 270°. Half a turn changes both signs.' }],
    hints: H('180°: (x, y) → (−x, −y).', `−${BOLT1[0]} and −0.`, `${pt(rotate(BOLT1, 180))}.`), solution: `${pt(rotate(BOLT1, 180))}: bolt 4’s place.` }),
  'ro-quarter': point(rotate(BOLT1, 90), { ideas: ['rotation-rules'], level: 'beginner', prompt: `Bolt 1 ${pt(BOLT1)} after a 90° counterclockwise turn?`,
    traps: [{ p: rotate(BOLT1, -90), code: 'rotate-direction', message: `That’s clockwise. Counterclockwise from ${pt(BOLT1)} goes up.` }],
    hints: H('90°: (x, y) → (−y, x).', `−0 and ${BOLT1[0]}.`, `${pt(rotate(BOLT1, 90))}.`), solution: `(−0, ${BOLT1[0]}) = ${pt(rotate(BOLT1, 90))}.` }),
  'ro-quarter-bolt': choice(`Is ${pt(rotate(BOLT1, 90))} one of the six bolt holes?`, BOLT_ANGLES.includes(90) ? 'yes' : 'no', [[BOLT_ANGLES.includes(90) ? 'no' : 'yes', 'rot-sym-90', 'The holes are at multiples of 60°; 90° isn’t one.']],
    { ideas: ['rotational-symmetry'], level: 'intermediate', keepOrder: true, hints: H('The holes are at 0°, 60°, 120°…', `${pt(rotate(BOLT1, 90))} is at 90°.`, '90 isn’t a multiple of 60.'), solution: 'No: the bolts are every 60°, and 90° isn’t a multiple of 60, so a quarter turn doesn’t carry the pattern onto itself.' }),
  'ro-b2': fields([{ id: 'x', label: 'x', answer: B2.x }, { id: 'y', label: 'y', answer: B2.y }], { ideas: ['rotate'], level: 'intermediate', prompt: `Bolt 2 is bolt 1 ${pt(BOLT1)} turned 60°. Find its coordinates (a 30-60-90 triangle with hypotenuse ${BOLT1[0]}). Type the root as ${surdText(B2.y)} or to the nearest hundredth.`,
    combos: [{ values: { x: B2.y, y: B2.x }, code: 'special-swap', message: 'At 60° from the x-axis, the point is higher than it is far across: y is the long leg.' }],
    hints: H('The short leg is half the hypotenuse.', 'The short leg is across (x).', 'The long leg is the short leg × √3.'), solution: `x = ${BOLT1[0]} ÷ 2 = ${S(B2.x)}; y = ${RT(B2.y)}.` }),
  'ro-rule-90': point(rotate(S1, 90), { ideas: ['rotation-rules'], level: 'beginner', prompt: `Turn slot corner S1${pt(S1)} by 90° counterclockwise.`,
    traps: [{ p: rotate(S1, -90), code: 'rotate-direction', message: 'That’s clockwise.' }, { p: reflect(S1, 'y=x'), code: 'rotate-as-reflect', message: 'Swapping alone is the y = x reflection; a turn also changes a sign.' }],
    hints: H('(x, y) → (−y, x).', `−y = −${S1[1]}.`, `x = ${S1[0]}.`), solution: `${pt(rotate(S1, 90))}.` }),
  'ro-rule-180': point(rotate(S2, 180), { ideas: ['rotation-rules'], level: 'beginner', prompt: `Turn S2${pt(S2)} by 180°.`,
    traps: [{ p: reflect(S2, 'y-axis'), code: 'rotate-as-reflect', message: 'Changing one sign is a reflection. A half turn changes both.' }],
    hints: H('Both signs change.', `−${S2[0]}.`, `−${S2[1]}.`), solution: `(−x, −y) = ${pt(rotate(S2, 180))}.` }),
  'ro-rule-270': point(rotate(S3, 270), { ideas: ['rotation-rules'], level: 'intermediate', prompt: `Turn S3${pt(S3)} by 270° counterclockwise.`,
    traps: [{ p: rotate(S3, 90), code: 'rotate-direction', message: 'That’s 90° counterclockwise; 270° is three quarter turns.' }],
    hints: H('270°: (x, y) → (y, −x).', 'It’s the same as 90° clockwise.', `${pt(rotate(S3, 270))}.`), solution: `(y, −x) = ${pt(rotate(S3, 270))}.` }),
  'ro-classic': point(K2t, { ideas: ['rotate'], level: 'intermediate', prompt: `The Classic’s cutout corner K2${pt(K2)} after a quarter turn counterclockwise?`,
    traps: [{ p: rotate(K2, -90), code: 'rotate-direction', message: 'That’s clockwise.' }],
    hints: H('Use the 90° rule.', '(−y, x).', `${pt(K2t)}.`), solution: `${pt(K2t)}.` }),
  'ro-star': num(boltTurn.mul(2), { ideas: ['rotate'], level: 'intermediate', unit: '°', prompt: 'In the star pattern (Park Tool), the next bolt after bolt 1 is bolt 3: “every other bolt”. What turn takes bolt 1’s place to bolt 3’s?',
    traps: [trap(boltTurn, 'star-every-bolt', 'Every other bolt skips one: two steps of 60°.')], hints: H(`Neighbouring bolts are ${S(boltTurn)}° apart.`, 'Bolt 3 is two steps on.', `2 × ${S(boltTurn)}.`), solution: `2 × ${S(boltTurn)}° = ${S(boltTurn.mul(2))}°.` }),
  'ro-maps-onto': multi([60, 90, 120, 180, 240, 270].map((a, i) => ['abcdef'[i], `${a}°`, q(a).div(boltTurn).d === 1, 'rot-sym-90', 'A quarter turn puts a bolt at 90°, where there’s no hole.']),
    { ideas: ['rotational-symmetry'], level: 'intermediate', keepOrder: true, prompt: 'Which turns carry the bolt pattern onto itself?', missed: 'Every multiple of 60° works.',
      hints: H('The bolts are every 60°.', 'Which options are multiples of 60?', '90 and 270 aren’t.'), solution: 'Multiples of 60°: 60, 120, 180, 240.' }),
  'ro-sym-angle': num(smallestTurn(orderOf('classic')), { ideas: ['rotational-symmetry'], level: 'beginner', unit: '°', prompt: 'The Classic has six identical cutouts. Smallest turn that carries the Classic onto itself?',
    traps: [trap(6, 'order-vs-angle', 'That’s the count; the angle is 360 ÷ 6.')], hints: H('Six equal parts of 360°.', 'Its bolts also repeat every 60°.', '360 ÷ 6.'), solution: `${S(smallestTurn(orderOf('classic')))}°.` }),
  'ro-sweep-angle': num(smallestTurn(orderOf('slots')), { ideas: ['rotational-symmetry'], level: 'intermediate', unit: '°', prompt: 'The Sweep’s twelve slots alone (without the bolts): smallest turn that carries them onto themselves?',
    traps: [trap(12, 'order-vs-angle', 'That’s the count, not the angle.')], hints: H('Twelve equal parts.', '360 ÷ 12.', `${S(smallestTurn(12))}.`), solution: `${S(smallestTurn(orderOf('slots')))}°.` }),
  'ro-turns': point(rotate(BOLT1, 540), { ideas: ['rotate'], level: 'advanced', prompt: `The wheel rolls forward one and a half turns (540° counterclockwise). Where is bolt 1, which started at ${pt(BOLT1)}?`,
    traps: [{ p: BOLT1, code: 'rot-full-turns', message: 'Take off the full turn, but keep the extra half.' }],
    hints: H('A full turn changes nothing.', '540 − 360 = 180.', 'Use the 180° rule.'), solution: `540° = 360° + 180°: the same as 180°, so ${pt(rotate(BOLT1, 540))}.` }),
  'kc-ro-1': point(rotate([9, -14], 90), { ideas: ['rotation-rules'], level: 'beginner', prompt: `Turn ${pt([9, -14])} by 90° counterclockwise.`,
    traps: [{ p: rotate([9, -14], -90), code: 'rotate-direction', message: 'That’s clockwise.' }], hints: H('(−y, x).', '−(−14) = 14.', `${pt(rotate([9, -14], 90))}.`), solution: `${pt(rotate([9, -14], 90))}.` }),
  'kc-ro-2': point(rotate([-6, 25], 180), { ideas: ['rotation-rules'], level: 'beginner', prompt: `Turn ${pt([-6, 25])} by 180°.`,
    traps: [{ p: reflect([-6, 25], 'x-axis'), code: 'rotate-as-reflect', message: 'One sign is a reflection; a half turn changes both.' }], hints: H('Both signs change.', '6.', '−25.'), solution: `${pt(rotate([-6, 25], 180))}.` }),
  'kc-ro-3': num(smallestTurn(9), { ideas: ['rotational-symmetry'], level: 'intermediate', unit: '°', prompt: 'A rotor has 9 identical cutouts, evenly spaced. Smallest turn that carries them onto themselves?',
    traps: [trap(9, 'order-vs-angle', 'That’s the count; the angle is 360 ÷ 9.')], hints: H('360 ÷ n.', 'n = 9.', `${S(smallestTurn(9))}.`), solution: `360 ÷ 9 = ${S(smallestTurn(9))}°.` })
};
export const TURN_IDS = ['p-ro-image', 'p-ro-angle'];
export function turnPractice(n) {
  const W = turnSheet(n), im = rotate(W.P, W.angle), half = W.angle === 180, wrong = half ? reflect(W.P, 'y-axis') : rotate(W.P, -W.angle), turn = smallestTurn(W.count);
  const RULE = { 90: '(−y, x)', 180: '(−x, −y)', 270: '(y, −x)' };
  return arrange({
    brief: `New quarter turns: ${pt(W.P)} through ${W.angle}°, and a pattern of ${W.count} cutouts.`,
    sheet: W,
    'p-ro-image': point(im, { ideas: ['rotate', 'rotation-rules'], level: 'beginner', prompt: `Rotate ${pt(W.P)} by ${W.angle}° counterclockwise about the hub.`,
      traps: [{ p: wrong, code: half ? 'rotate-as-reflect' : 'rotate-direction', message: half ? 'Changing one sign is a reflection. A half turn changes both.' : 'That’s the clockwise turn. Counterclockwise: 90° takes (x, y) to (−y, x).' }],
      hints: H(`${W.angle}° counterclockwise: (x, y) → ${RULE[W.angle]}.`, `x = ${S(W.P[0])}, y = ${S(W.P[1])}.`, `${pt(im)}.`), solution: `(x, y) → ${RULE[W.angle]}: ${pt(W.P)} → ${pt(im)}.` }),
    'p-ro-angle': num(turn, { ideas: ['rotational-symmetry'], level: 'beginner', unit: '°', prompt: `A rotor has ${W.count} identical cutouts, evenly spaced (no bolts drawn). Smallest turn that carries it onto itself?`,
      traps: [trap(W.count, 'order-vs-angle', `${W.count} is how many cutouts; the angle is 360 ÷ ${W.count}.`)], hints: H('A full turn is 360°.', `${W.count} equal parts.`, `360 ÷ ${W.count}.`), solution: `360 ÷ ${W.count} = ${S(turn)}°.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: One Design, Three Sizes
const K2d = dilate(K2, K180), K3d = dilate(K3, K180), boltD = dilate(BOLT1, K180), padK = R180.R[0].div(q(R[0]));
const L4 = {
  'di-k-180': num(K180, { ideas: ['scale-factor'], level: 'beginner', prompt: `The H6-160 has radius ${S(RADIUS[160])} mm and the H6-180 has ${S(RADIUS[180])} mm. Scale factor from 160 to 180? (A fraction or a decimal.)`,
    traps: [trap(RADIUS[180].sub(RADIUS[160]), 'scale-difference', `A scale factor divides; ${S(RADIUS[180].sub(RADIUS[160]))} mm is the difference.`), trap(KBACK, 'scale-inverted', `New over old: ${S(RADIUS[180])} ÷ ${S(RADIUS[160])}.`)],
    hints: H('k = new ÷ old.', `${S(RADIUS[180])} ÷ ${S(RADIUS[160])}.`, 'Simplify.'), solution: `${S(RADIUS[180])} ÷ ${S(RADIUS[160])} = ${FR(K180)}.` }),
  'di-k-203': num(K203, { ideas: ['scale-factor'], level: 'intermediate', prompt: `Scale factor from the H6-160 (${S(RADIUS[160])} mm) to the H6-203 (${S(RADIUS[203])} mm)?${formNote(K203)}`,
    traps: [trap(RADIUS[203].sub(RADIUS[160]), 'scale-difference', 'That’s a difference; divide instead.'), trap(203 - 160, 'scale-difference', 'That’s a difference; divide instead.')],
    hints: H('New ÷ old.', `${S(RADIUS[203])} ÷ ${S(RADIUS[160])}.`, `About ${r2(K203)}.`), solution: `${S(RADIUS[203])} ÷ ${S(RADIUS[160])} = ${FR(K203)}.` }),
  'di-k-back': num(KBACK, { ideas: ['scale-factor'], level: 'intermediate', prompt: `Scale factor from the H6-180 back down to the H6-160?${formNote(KBACK)}`,
    traps: [trap(K180, 'scale-inverted', `Going down, the new radius is ${S(RADIUS[160])}: ${S(RADIUS[160])} ÷ ${S(RADIUS[180])}.`)],
    hints: H('New ÷ old again.', `${S(RADIUS[160])} ÷ ${S(RADIUS[180])}.`, 'Less than 1: it reduces.'), solution: `${S(RADIUS[160])} ÷ ${S(RADIUS[180])} = ${FR(KBACK)}.` }),
  'di-cutout': twoPoints([['K2′', K2d], ['K3′', K3d]], { ideas: ['dilate'], level: 'beginner', prompt: `Dilate the Classic cutout from the hub by ${String(K180)}. Find K2′ (from K2${pt(K2)}) and K3′ (from K3${pt(K3)}).`,
    combos: [{ values: { x1: K2d[0], y1: K2[1] }, code: 'dilate-one-coord', message: `Multiply y by ${String(K180)} too.` }],
    hints: H(`Multiply both coordinates by ${String(K180)}.`, `${K2[0]} × ${String(K180)} = ${S(K2d[0])}.`, `${K2[1]} × ${String(K180)} = ${S(K2d[1])}.`), solution: `K2′ = ${pt(K2d)}; K3′ = ${pt(K3d)}.` }),
  'di-side': root(CLASSIC180.side2, { ideas: ['dilation-properties'], level: 'intermediate', unit: 'mm', prompt: `The cutout’s side K2K3 is ${RT(CLASSIC.side2)} mm. How long is it on the H6-180 (k = ${String(K180)})? Type the root or the decimal.`,
    traps: [trap(CLASSIC.side2, 'dilate-length-same', 'A dilation changes lengths by k.')],
    hints: H('Lengths scale by k.', `${surdText(CLASSIC.side2)} × ${String(K180)}.`, `${surdText(CLASSIC180.side2)}.`), solution: `${surdText(CLASSIC.side2)} × ${String(K180)} = ${RT(CLASSIC180.side2)} mm.` }),
  'di-angle': choice('What happens to the cutout’s angles from 160 to 180?', 'they stay the same', [[`they’re multiplied by ${String(K180)}`, 'dilate-angle-scaled', 'Angles don’t scale: the shape is the same.'], [`they’re multiplied by ${String(K180.mul(K180))}`, 'dilate-angle-scaled', 'Angles don’t scale: the shape is the same.']],
    { ideas: ['dilation-properties'], level: 'beginner', hints: H('A dilation keeps the shape.', 'The same shape means the same angles.', 'Only sizes change.'), solution: 'Angles are kept; the cutout is the same shape, just larger.' }),
  'di-area': num(CLASSIC180.area, { ideas: ['dilation-properties'], level: 'intermediate', unit: 'mm²', prompt: `The H6-160’s cutout has area ${S(CLASSIC.area)} mm². Its area on the H6-180 (k = ${String(K180)})?`,
    traps: [trap(CLASSIC.area.mul(K180), 'area-k-not-k2', 'Area grows in two directions: multiply by k twice.')],
    hints: H('Area scales by k².', `(${String(K180)})² = ${String(K180.mul(K180))}.`, `${S(CLASSIC.area)} × ${String(K180.mul(K180))}.`), solution: `${S(CLASSIC.area)} × ${String(K180.mul(K180))} = ${S(CLASSIC180.area)} mm².` }),
  'di-bolt': point(boltD, { ideas: ['dilate'], level: 'intermediate', prompt: `If bolt 1 ${pt(BOLT1)} were dilated by ${String(K180)} with the rest, where would it go?`,
    traps: [{ p: BOLT1, code: 'dilate-everything', message: 'A dilation moves every point except the center.' }],
    hints: H(`Multiply by ${String(K180)}.`, `${BOLT1[0]} × ${String(K180)}.`, `${S(boltD[0])}.`), solution: `${pt(boltD)}.` }),
  'di-bolt-fit': choice('Would that bolt still fit the same hub?', boltD[0].eq(BOLT1[0]) ? 'yes, a dilation keeps the shape' : 'no, so Halfturn keeps the bolt circle and dilates the rest', [[boltD[0].eq(BOLT1[0]) ? 'no' : 'yes, a dilation keeps the shape', 'dilate-everything', 'Same shape, but a bigger bolt circle: it wouldn’t fit the hub.']],
    { ideas: ['dilation-properties'], level: 'advanced', hints: H(`The hub’s bolt circle has radius ${BOLT1[0]}.`, `The dilated bolt is at ${S(boltD[0])}.`, 'That’s off the hub’s pattern.'), solution: `No: the hub’s bolts sit on radius ${BOLT1[0]}. Halfturn dilates the design but holds the hub fit fixed (A5), so the 180 isn’t an exact dilation of the 160.` }),
  'di-half': num(RADIUS[160].mul(new Frac(1, 2)), { ideas: ['dilate'], level: 'beginner', unit: 'mm', prompt: 'The spec sheet prints the H6-160 at half size (k = 1/2). Drawn radius?',
    traps: [trap(RADIUS[160].mul(2), 'scale-inverted', 'Half size multiplies by 1/2; it doesn’t double.')], hints: H('Multiply by k.', `${S(RADIUS[160])} × 1/2.`, `${S(RADIUS[160].div(2))}.`), solution: `${S(RADIUS[160])} × 1/2 = ${S(RADIUS[160].div(2))} mm.` }),
  'di-props': multi([['a', 'every angle', true], ['b', 'the slant of every edge', true], ['c', 'the shape', true], ['d', 'the hub’s position', true], ['e', 'every length', false, 'dilate-length-same', 'Lengths are multiplied by k.'], ['f', 'each point’s distance from the hub', false, 'dilate-length-same', 'Distances from the center are multiplied by k.']],
    { ideas: ['dilation-properties'], level: 'intermediate', prompt: 'A dilation from the hub. What does it keep?', missed: 'One more is kept.',
      hints: H('What changes by k?', 'Lengths and distances from the center.', 'The rest are kept.'), solution: 'Angles, slopes (parallel edges stay parallel), shape, and the center are kept. Lengths and distances from the center are multiplied by k.' }),
  'di-line': choice('The Classic cutout’s centre line is the y-axis, through the hub. After the dilation it’s…', 'the same line', [['a parallel line further out', 'dilate-line-moves', 'Lines through the center stay put. Lines not through it move to parallel lines.'], ['a tilted line', 'dilate-angle-scaled', 'Dilations never tilt.']],
    { ideas: ['dilation-properties'], level: 'advanced', hints: H('Points on the y-axis stay on it.', `${pt(KITE.K1)} → ${pt(dilate(KITE.K1, K180))}.`, 'The line through the center doesn’t move.'), solution: 'A line through the center maps onto itself; its points slide along it.' }),
  'di-centre-other': point(BADGE.image, { ideas: ['dilate'], level: 'advanced', prompt: `The studio enlarges the H badge drawing by ${BADGE.k} about its corner C${pt(BADGE.C)}. Where does ${pt(BADGE.P)} go?`,
    traps: [{ p: BADGE.fromOrigin, code: 'dilate-wrong-centre', message: `That’s from the origin. Measure from C${pt(BADGE.C)}.` }],
    hints: H(`Find the step from C: ${vec(vectorBetween(BADGE.C, BADGE.P))}.`, `Double it: ${vec(vectorBetween(BADGE.C, BADGE.P).map(v => v.mul(BADGE.k)))}.`, 'Add to C.'),
    solution: `C + ${BADGE.k} × ${vec(vectorBetween(BADGE.C, BADGE.P))} = (${BADGE.C[0]} + ${S(vectorBetween(BADGE.C, BADGE.P)[0].mul(2))}, ${BADGE.C[1]} + ${S(vectorBetween(BADGE.C, BADGE.P)[1].mul(2))}) = ${pt(BADGE.image)}.` }),
  'di-pad-link': num(padK, { ideas: ['scale-factor'], level: 'advanced', prompt: `In Lesson 1 the rear pad centre moved from ${pt(R)} to ${pt(R180.R)}. That’s also a dilation from the hub. Scale factor?${formNote(padK)}`,
    traps: [trap(move(160, 180), 'scale-difference', `The move was ${S(move(160, 180))} mm; the factor is a ratio.`)],
    hints: H('Divide matching coordinates.', `${S(R180.R[0])} ÷ ${R[0]}.`, `Check: ${S(R180.R[1])} ÷ ${S(R[1])}.`), solution: `${S(R180.R[0])} ÷ ${R[0]} = ${String(padK)}, and ${S(R180.R[1])} ÷ ${S(R[1])} = ${String(R180.R[1].div(q(R[1])))}: sliding along the line through the hub is a dilation from the hub.` }),
  'kc-di-1': point(dilate([12, -20], new Frac(3, 2)), { ideas: ['dilate'], level: 'beginner', prompt: `Dilate ${pt([12, -20])} from the hub by 3/2.`,
    traps: [{ p: [q(12).mul(new Frac(3, 2)), -20], code: 'dilate-one-coord', message: 'Multiply y too.' }], hints: H('Multiply both.', '12 × 1.5.', '−20 × 1.5.'), solution: `${pt(dilate([12, -20], new Frac(3, 2)))}.` }),
  'kc-di-2': num(q(75).div(60), { ideas: ['scale-factor'], level: 'beginner', prompt: 'A drawing’s radius goes from 60 to 75. Scale factor?',
    traps: [trap(15, 'scale-difference', 'A scale factor is new ÷ old.'), trap(q(60).div(75), 'scale-inverted', 'New over old.')], hints: H('New ÷ old.', '75 ÷ 60.', `${S(q(75).div(60))}.`), solution: `75 ÷ 60 = ${String(q(75).div(60))} = ${S(q(75).div(60))}.` }),
  'kc-di-3': num(q(100).mul(9), { ideas: ['dilation-properties'], level: 'intermediate', unit: 'mm²', prompt: 'A cutout of area 100 mm² is dilated by 3. Its new area?',
    traps: [trap(300, 'area-k-not-k2', 'Area is multiplied by k².')], hints: H('Area scales by k².', '3² = 9.', '100 × 9.'), solution: `${S(q(100).mul(9))} mm².` })
};
export const SIZE_IDS = ['p-di-image', 'p-di-area'];
export function sizePractice(n) {
  const W = sizeSheet(n), im = dilate(W.P, W.k), [r1, r2v] = W.radii, k = q(r2v).div(r1), A2 = q(W.area).mul(k).mul(k);
  return arrange({
    brief: `New sizes: ${pt(W.P)} dilated by ${String(W.k)}, and a ${W.area} mm² cutout on a rotor going from radius ${r1} to ${r2v}.`,
    sheet: W,
    'p-di-image': point(im, { ideas: ['dilate'], level: 'beginner', prompt: `Dilate ${pt(W.P)} from the hub by ${String(W.k)}.`,
      traps: [{ p: [q(W.P[0]).mul(W.k), W.P[1]], code: 'dilate-one-coord', message: 'Multiply both coordinates by k.' }],
      hints: H('From the hub, (x, y) → (kx, ky).', `${S(W.P[0])} × ${String(W.k)}.`, `${S(W.P[1])} × ${String(W.k)}.`), solution: `(${S(W.P[0])} × ${String(W.k)}, ${S(W.P[1])} × ${String(W.k)}) = ${pt(im)}.` }),
    'p-di-area': num(A2, { ideas: ['scale-factor', 'dilation-properties'], level: 'intermediate', unit: 'mm²', prompt: `A cutout has area ${W.area} mm² on a rotor of radius ${r1} mm. The same design dilated to radius ${r2v} mm: its area?${formNote(A2)}`,
      traps: [trap(q(W.area).mul(k), 'area-k-not-k2', 'Area is multiplied by k², not k.')],
      hints: H(`k = ${r2v} ÷ ${r1} = ${String(k)}.`, `k² = ${String(k.mul(k))}.`, `${W.area} × ${String(k.mul(k))}.`), solution: `${W.area} × (${String(k)})² = ${S(A2)} mm².` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: Which Way It Turns
const L5 = {
  'sy-classic-lines': num(linesOf('classic'), { ideas: ['line-symmetry'], level: 'beginner', prompt: 'How many lines of symmetry does the Classic (six bolts, six symmetric cutouts between them) have?',
    traps: [trap(12, 'lines-double', 'A line through a bolt also passes through the opposite bolt: count each line once.')], hints: H('Try a line through two opposite bolts.', 'Try a line through two opposite cutouts.', 'Three of each.'), solution: `3 lines through opposite bolts + 3 through opposite cutouts = ${linesOf('classic')}.` }),
  'sy-classic-order': num(orderOf('classic'), { ideas: ['rotational-order'], level: 'beginner', prompt: 'The Classic’s order of rotational symmetry?',
    traps: [trap(12, 'lines-double', 'Count the turns, not lines and turns together.')], hints: H('Count the matching turns in one full turn.', 'Every 60°.', '360 ÷ 60.'), solution: `It matches itself at 60°, 120°, … 360°: order ${orderOf('classic')}.` }),
  'sy-sweep-lines': num(linesOf('sweep'), { ideas: ['line-symmetry'], level: 'intermediate', prompt: 'How many lines of symmetry does the Sweep (twelve slanted slots) have?',
    traps: [trap(12, 'lines-vs-order', 'It turns onto itself 12 ways, but it doesn’t fold onto itself at all.')], hints: H('Reflect one slot.', 'It leans the other way.', 'No line folds it onto itself.'), solution: `A slanted slot’s mirror image leans the other way, so no line works: ${linesOf('sweep')}.` }),
  'sy-sweep-order-slots': num(orderOf('slots'), { ideas: ['rotational-order'], level: 'intermediate', prompt: 'The Sweep’s slots alone: order of rotational symmetry?',
    traps: [trap(orderOf('bolts'), 'order-bolts-only', 'That’s the bolts’ order. The slots alone repeat 12 times.')], hints: H('Every 30°.', '360 ÷ 30.', '12.'), solution: `12 slots every 30°: order ${orderOf('slots')}.` }),
  'sy-sweep-order-rotor': num(orderOf('sweep'), { ideas: ['rotational-order'], level: 'advanced', prompt: 'The whole Sweep: twelve slots plus the six bolts (slot 1 lined up with bolt 1). Order of rotational symmetry?',
    traps: [trap(12, 'order-ignores-bolts', 'A 30° turn matches the slots but moves the bolts off their holes.')], hints: H('A turn has to match the slots and the bolts.', 'Slots: every 30°; bolts: every 60°.', 'Both: every 60°.'), solution: `Only multiples of 60° match both, so the order is ${orderOf('sweep')} (the greatest common factor of 12 and 6).` }),
  'sy-why-arrow': choice('Why does the Sweep need an arrow (Park Tool: the arrow “should match the rotation of the wheel”)?', 'it has no mirror line, so fitted the other way round it’s the mirror image, with the slots leaning the other way',
    [['arrows are decoration', 'arrow-reason', 'The arrow is about being flipped: it matters only without a mirror line.'], ['it has rotational symmetry', 'arrow-reason', 'The arrow is about being flipped: it matters only without a mirror line.'], ['it has 12 slots', 'arrow-reason', 'The arrow is about being flipped: it matters only without a mirror line.']],
    { ideas: ['symmetry-in-design'], level: 'intermediate', hints: H('What changes if it’s fitted the other way round?', 'You’d see its mirror image.', 'Does the mirror image match?'), solution: 'With no line of symmetry, the flipped rotor isn’t the same design, so the arrow says which way round it goes (Park Tool).' }),
  'sy-badge': fields([{ id: 'lines', label: 'Lines of symmetry', answer: BADGE.lines, traps: [trap(4, 'extra-lines', 'The diagonals don’t fold an H onto itself.')] }, { id: 'order', label: 'Order of rotational symmetry', answer: BADGE.order }],
    { ideas: ['line-symmetry'], level: 'beginner', prompt: 'The Halfturn “H” badge (a block letter H): lines of symmetry, and order of rotational symmetry?',
      hints: H('A vertical line?', 'A horizontal line?', 'Does a half turn match?'), solution: `Vertical and horizontal lines (${BADGE.lines}), and it matches after 180° (order ${BADGE.order}).` }),
  'sy-design-tick': multi([6, 8, 12, 14, 18, 20].map((m, i) => ['abcdef'[i], String(m), rotationalOrder(m, 6) === 6, 'order-not-multiple', `Its greatest common factor with 6 is ${rotationalOrder(m, 6)}, so the order drops to ${rotationalOrder(m, 6)}.`]),
    { ideas: ['symmetry-in-design'], level: 'advanced', keepOrder: true, prompt: 'With six bolts (slot 1 lined up with bolt 1), which slot counts keep the whole rotor at order 6?', missed: 'Every multiple of 6 works.',
      hints: H('Order = the greatest common factor with 6.', 'It must be 6.', 'Multiples of 6.'), solution: '6, 12 and 18 (multiples of 6). 8 and 20 give order 2; 14 gives 2.' }),
  'sy-design-8': num(rotationalOrder(8, 6), { ideas: ['rotational-order'], level: 'advanced', prompt: 'An 8-slot design with the six bolts (lined up). Order of rotational symmetry?',
    traps: [trap(8, 'order-ignores-bolts', 'A 45° turn moves the bolts off their holes.')], hints: H('Slots every 45°, bolts every 60°.', 'Which turns match both?', '180° and 360°.'), solution: `Only 180° and 360° are multiples of both 45° and 60°: order ${rotationalOrder(8, 6)}.` }),
  'sy-bolts-lines': num(linesOf('bolts'), { ideas: ['line-symmetry'], level: 'intermediate', prompt: 'The bolt pattern alone (six holes): lines of symmetry?',
    traps: [trap(3, 'lines-through-only', 'Lines between the holes fold it too.')], hints: H('Lines through opposite bolts.', 'Lines halfway between them.', '3 + 3.'), solution: `3 through opposite holes, and 3 halfway between: ${linesOf('bolts')}.` }),
  'sy-which': choice('Which H6 design has both line symmetry and rotational symmetry?', linesOf('classic') > 0 && orderOf('classic') > 1 ? 'the Classic' : 'the Sweep', [['the Sweep', 'lines-vs-order', 'The Sweep turns onto itself but has no mirror line.'], ['neither', 'lines-vs-order', 'The Classic has both: mirror lines and rotational symmetry.']],
    { ideas: ['symmetry-in-design'], level: 'beginner', hints: H('Does it have mirror lines?', 'Does it turn onto itself?', 'The Classic has both.'), solution: `The Classic: ${linesOf('classic')} lines and order ${orderOf('classic')}. The Sweep has order ${orderOf('sweep')} but no lines.` }),
  'kc-sy-1': num(patternFacts(5, false, false).lines, { ideas: ['line-symmetry'], level: 'beginner', prompt: 'A pattern of 5 identical symmetric cutouts, evenly spaced: lines of symmetry?',
    traps: [trap(10, 'lines-double', 'Each line is counted once.')], hints: H('One through each cutout.', 'With an odd count, each line also passes between two cutouts.', '5.'), solution: `${patternFacts(5, false, false).lines} lines, each through a cutout and the gap opposite.` }),
  'kc-sy-2': num(patternFacts(10, true, false).order, { ideas: ['rotational-order'], level: 'intermediate', prompt: 'A pattern of 10 identical slanted slots (no bolts): order of rotational symmetry?',
    traps: [trap(20, 'lines-double', 'Count each matching turn once.')], hints: H('Every 36°.', '360 ÷ 36.', '10.'), solution: `Order ${patternFacts(10, true, false).order}.` }),
  'kc-sy-3': choice('A design has a line of symmetry when…', 'folding along the line makes the halves match', [['turning it makes it match', 'lines-vs-order', 'That’s rotational symmetry.'], ['it has an even number of cutouts', 'arrow-reason', 'The Sweep has 12 slots and no line.']],
    { ideas: ['line-symmetry'], level: 'beginner', hints: H('Lines are about folding.', 'Turning is rotational symmetry.', 'Counts don’t decide it.'), solution: 'A line of symmetry folds the design onto itself.' })
};
export const PATTERN_IDS = ['p-sy-order', 'p-sy-lines'];
export function patternPractice(n) {
  const W = patternSheet(n), o = rotationalOrder(W.slots, 6), Sh = SHAPES[W.shape];
  const traps = o !== W.slots ? [trap(W.slots, 'order-ignores-bolts', 'A turn has to match the slots and the bolts.')] : [];
  return arrange({
    brief: `New patterns: ${W.slots} slanted slots with the six bolts, and a ${Sh.name} badge.`,
    sheet: W,
    'p-sy-order': num(o, { ideas: ['rotational-order', 'symmetry-in-design'], level: 'intermediate', prompt: `A design with ${W.slots} identical slanted slots and the six bolts (slot 1 lined up with bolt 1). Order of rotational symmetry?`, traps,
      hints: H(`Slots every ${S(smallestTurn(W.slots))}°, bolts every 60°.`, 'A turn has to match both: the order is the greatest common factor of the counts.', `The greatest common factor of ${W.slots} and 6.`), solution: `The greatest common factor of ${W.slots} and 6 is ${o}, so the order is ${o}.` }),
    'p-sy-lines': num(Sh.lines, { ideas: ['line-symmetry'], level: 'beginner', prompt: `Halfturn’s logo badge comes in a ${Sh.name}. How many lines of symmetry?`,
      traps: [trap(Sh.trap, Sh.code, Sh.code === 'lines-double' ? 'Each line is counted once, even though it passes through two corners or sides.' : 'Fold along it: if the halves don’t match, it isn’t a line of symmetry.')],
      hints: H('A line of symmetry folds the shape onto itself.', 'Try the lines through corners and through the middles of sides.', 'Keep only the folds where the halves match.'), solution: `A ${Sh.name} has ${Sh.lines} line${Sh.lines === 1 ? '' : 's'} of symmetry.` })
  }, 'v' + n);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'translate', n: 1, title: 'Move the Caliper', short: 'Move the Caliper', minutes: '30', focus: 'Translations', badge: 'Caliper Mover', blurb: 'Slide the caliper out for bigger rotors with vectors and translation rules, and check that a slide never stretches the mount.', graded: Object.keys(L1) },
  { id: 'reflect', n: 2, title: 'The Other Side', short: 'The Other Side', minutes: '30', focus: 'Reflections', badge: 'Mirror Checker', blurb: 'See the rotor from its other side, use the four reflection rules, and find the turn that two mirrors make.', graded: Object.keys(L2) },
  { id: 'rotate', n: 3, title: 'Six Bolts Round', short: 'Six Bolts Round', minutes: '30', focus: 'Rotations', badge: 'Bolt Circle', blurb: 'Turn the bolt pattern about the hub with the 90°, 180° and 270° rules, and find the turns that carry it onto itself.', graded: Object.keys(L3) },
  { id: 'dilate', n: 4, title: 'One Design, Three Sizes', short: 'One Design, Three Sizes', minutes: '30', focus: 'Dilations', badge: 'Size Shifter', blurb: 'Scale the Classic up to the 180 and the 203 from the hub, keep the bolt circle for the hub fit, and see what a dilation keeps.', graded: Object.keys(L4) },
  { id: 'symmetry', n: 5, title: 'Which Way It Turns', short: 'Which Way It Turns', minutes: '30', focus: 'Symmetry', badge: 'Symmetry Setter', blurb: 'Count lines of symmetry and the order of each design, and decide which rotor needs a direction arrow.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  translate: { ids: SLIDE_IDS, questions: slidePractice, button: 'New caliper moves', note: 'A new slide and a new vector.' },
  reflect: { ids: MIRROR_IDS, questions: mirrorPractice, button: 'New mirror checks', note: 'A new point and a new pair of mirrors.' },
  rotate: { ids: TURN_IDS, questions: turnPractice, button: 'New quarter turns', note: 'A new point to turn and a new pattern.' },
  dilate: { ids: SIZE_IDS, questions: sizePractice, button: 'New sizes', note: 'A new point to dilate and a new cutout to scale.' },
  symmetry: { ids: PATTERN_IDS, questions: patternPractice, button: 'New patterns', note: 'A new slot count and a new badge shape.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): ten items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-translate', 'f-vector', 'f-reflect', 'f-compose', 'f-rotate', 'f-rot-sym', 'f-dilate', 'f-scale', 'f-line-sym', 'f-order'];
export const PASS_MARK = 8;   // of 10, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = { 'f-translate': ['translate', 'translation-rules'], 'f-vector': ['vector-notation'], 'f-reflect': ['reflect', 'reflection-rules'], 'f-compose': ['compose-reflections'], 'f-rotate': ['rotate', 'rotation-rules'],
  'f-rot-sym': ['rotational-symmetry'], 'f-dilate': ['dilate'], 'f-scale': ['scale-factor', 'dilation-properties'], 'f-line-sym': ['line-symmetry'], 'f-order': ['rotational-order', 'symmetry-in-design'] };
export function finalQuestions(roundNo) {
  const R = ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length], ideas = id => FINAL_SKILLS[id];
  const [tP, tv] = R.tr, [vA, vB] = R.vec, [fP, fl, ftl] = R.rf, [rP, ra] = R.rot, [dP, dk] = R.dil, [A, r1, r2v] = R.area, Sh = SHAPES[R.shape];
  const ti = translate(tP, tv), vv = vectorBetween(vA, vB), fi = reflect(fP, fl), ri = rotate(rP, ra), half = ra === 180, rw = half ? reflect(rP, 'y-axis') : rotate(rP, -ra), di = dilate(dP, dk);
  const k = q(r2v).div(r1), A2 = q(A).mul(k).mul(k), o = rotationalOrder(R.order, 6), RULE = { 90: '(−y, x)', 180: '(−x, −y)', 270: '(y, −x)' };
  return arrange({
    brief: `Round ${R.id}: a new set of fictional Halfturn drawings, with new numbers.`,
    round: R,
    'f-translate': point(ti, { ideas: ideas('f-translate'), level: 'beginner', prompt: `Apply the rule ${ruleText(tv)} to ${pt(tP)}.`, traps: [{ p: translate(tP, neg(tv)), code: 'translate-sign', message: 'Add the vector’s parts as they are; a negative part moves left or down.' }],
      hints: H('Add the first amount to x and the second to y.', `${S(tP[0])} + (${S(tv[0])}).`, `${S(tP[1])} + (${S(tv[1])}).`), solution: `${pt(tP)} → ${pt(ti)}.` }),
    'f-vector': vector(vv, { ideas: ideas('f-vector'), level: 'beginner', prompt: `The vector from ${pt(vA)} to ${pt(vB)}?`, traps: [{ p: neg(vv), code: 'vector-reversed', message: 'A vector is end minus start.' }],
      hints: H('End minus start.', `${S(vB[0])} − (${S(vA[0])}).`, `${S(vB[1])} − (${S(vA[1])}).`), solution: `${vec(vv)}.` }),
    'f-reflect': point(fi, { ideas: ideas('f-reflect'), level: 'beginner', prompt: `Reflect ${pt(fP)} over ${LINE_NAMES[fl]}.`, traps: [{ p: reflect(fP, ftl), code: 'reflect-wrong-axis', message: 'Check which coordinate the line keeps.' }],
      hints: H('Which coordinate does the line keep, or are they swapped?', `Use the rule for ${LINE_NAMES[fl]}.`, 'Mind the signs.'), solution: `${pt(fP)} → ${pt(fi)}.` }),
    'f-compose': num(composeReflections(0, R.comp), { ideas: ideas('f-compose'), level: 'intermediate', unit: '°', prompt: `Two mirror lines through the hub are ${R.comp}° apart. Reflecting over the first, then the second (counterclockwise from it), is a rotation of how many degrees?`,
      traps: [trap(R.comp, 'compose-not-double', 'The turn is twice the angle between the mirrors.')], hints: H('Two mirrors make a turn.', 'Twice the angle between them.', `2 × ${R.comp}.`), solution: `2 × ${R.comp}° = ${composeReflections(0, R.comp)}°.` }),
    'f-rotate': point(ri, { ideas: ideas('f-rotate'), level: 'beginner', prompt: `Rotate ${pt(rP)} by ${ra}° counterclockwise about the hub.`,
      traps: [{ p: rw, code: half ? 'rotate-as-reflect' : 'rotate-direction', message: half ? 'A turn changes both signs at 180°.' : 'Counterclockwise: 90° takes (x, y) to (−y, x).' }],
      hints: H(`${ra}°: (x, y) → ${RULE[ra]}.`, `x = ${S(rP[0])}, y = ${S(rP[1])}.`, 'Mind the signs.'), solution: `(x, y) → ${RULE[ra]}: ${pt(ri)}.` }),
    'f-rot-sym': num(smallestTurn(R.sym), { ideas: ideas('f-rot-sym'), level: 'intermediate', unit: '°', prompt: `A Halfturn concept rotor has ${R.sym} identical cutouts, evenly spaced (no bolts drawn). Smallest turn that carries it onto itself?`,
      traps: [trap(R.sym, 'order-vs-angle', 'Angle = 360 ÷ count.')], hints: H('A full turn is 360°.', `${R.sym} equal parts.`, `360 ÷ ${R.sym}.`), solution: `360 ÷ ${R.sym} = ${S(smallestTurn(R.sym))}°.` }),
    'f-dilate': point(di, { ideas: ideas('f-dilate'), level: 'beginner', prompt: `Dilate ${pt(dP)} from the hub by ${String(dk)}.`, traps: [{ p: [q(dP[0]).mul(dk), dP[1]], code: 'dilate-one-coord', message: 'Multiply both coordinates by k.' }],
      hints: H('(x, y) → (kx, ky).', `${S(dP[0])} × ${String(dk)}.`, `${S(dP[1])} × ${String(dk)}.`), solution: `${pt(di)}.` }),
    'f-scale': num(A2, { ideas: ideas('f-scale'), level: 'advanced', unit: 'mm²', prompt: `A cutout has area ${A} mm² on a rotor of radius ${r1}. The same design dilated to radius ${r2v}: its area?`,
      traps: [trap(q(A).mul(k), 'area-k-not-k2', 'Area is multiplied by k².')], hints: H(`k = ${r2v} ÷ ${r1}.`, 'Area scales by k².', `${A} × (${String(k)})².`), solution: `k = ${String(k)}, so ${A} × ${String(k.mul(k))} = ${S(A2)} mm².` }),
    'f-line-sym': num(Sh.lines, { ideas: ideas('f-line-sym'), level: 'intermediate', prompt: `Halfturn’s logo badge comes in a ${Sh.name}. How many lines of symmetry?`,
      traps: [trap(Sh.trap, 'extra-lines', 'Fold along it: if the halves don’t match, it isn’t a line of symmetry.')], hints: H('A line of symmetry folds the shape onto itself.', 'Try the diagonals and the lines through the middles of sides.', 'Keep only the folds where the halves match.'), solution: `A ${Sh.name} has ${Sh.lines} line${Sh.lines === 1 ? '' : 's'} of symmetry.` }),
    'f-order': num(o, { ideas: ideas('f-order'), level: 'advanced', prompt: `A design with ${R.order} identical slanted slots and the six bolts (slot 1 lined up with bolt 1). Order of rotational symmetry?`,
      traps: [trap(R.order, 'order-ignores-bolts', 'A turn has to match the slots and the bolts.')], hints: H('A turn has to match the slots and the bolts.', 'The order is the greatest common factor of the counts.', `The greatest common factor of ${R.order} and 6.`), solution: `The greatest common factor of ${R.order} and 6 is ${o}: order ${o}.` })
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

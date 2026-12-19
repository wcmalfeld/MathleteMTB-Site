// Drawing Board: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) and feedback
// that names the mistake. Practice sheets and the final's rounds are built
// from the same functions with new numbers. Levels: Beginner, Intermediate,
// Advanced. The tests (scripts/test-drawing-board.mjs) recompute every value.
// Pure; no DOM.

import { P1, M0, AT_B, derive, pct1, ROUNDS, round, CLASSIFY, CLASSIFY_SHEET, PRACTICE_COUNT, planeSheet, chartSheet, angleSheet, transversalSheet,
  angleKind, supplement, complement, transversalAngles, pairName, pairRule, linearPairX, equalX, Frac, S } from './model.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
const N = v => Number(v);
const opt = (id, text, correct, code, feedback, said) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: said || null });
// right / wrongs: a text, or [text, said] for notation the screen reader should hear in words.
const tx = t => (Array.isArray(t) ? t : [t, null]);
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, fig: o.fig, keepOrder: o.keepOrder,
  options: [opt('a', tx(right)[0], true, null, null, tx(right)[1]), ...wrongs.map((w, i) => opt('w' + i, tx(w[0])[0], false, w[1], w[2], tx(w[0])[1]))], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value: N(value), code, message });
const num = (answer, o) => ({ type: 'number', tolerance: 1e-6, ...o, answer: N(answer) });
const fields = (fs, o) => ({ type: 'fields', ...o, fields: fs.map(f => ({ tolerance: 1e-6, ...f, answer: N(f.answer) })) });
// Tick-all: options [id, text|[text, said], correct, code, feedback]; every proper part of the right set is a "missed one" set trap.
function multi(options, o) {
  const right = options.filter(x => x[2]).map(x => x[0]), parts = [];
  for (let m = 1; m < (1 << right.length) - 1; m++) parts.push(right.filter((_, i) => m & (1 << i)));
  return { type: 'multi', ...o, options: options.map(([id, t, c, code, fb]) => opt(id, tx(t)[0], c, code, fb, tx(t)[1])),
    setTraps: parts.map(ids => ({ ids, code: 'missed-one', message: o.missed || 'Check every option.' })) };
}
// Items with a natural order (acute → straight, segment → line, …) show it, so the right answer sits in its
// natural place, never always first (review finding 1). Texts not listed keep their relative order.
const NATURAL = ['acute', 'right', 'obtuse', 'straight', 'a segment', 'a ray', 'a line',
  'in a line', 'in one point', 'in no point: they don’t meet', 'yes, close enough', 'no', 'can’t tell',
  'a linear pair', 'vertical angles', 'complementary'];
const rank = t => { const i = NATURAL.indexOf(t); return i < 0 ? NATURAL.length : i; };
// Other choices are shown in a fixed shuffle (the right answer isn't always first).
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || (x.type !== 'choice' && x.type !== 'multi')) continue;
    if (x.keepOrder) { x.options = x.options.map((o, i) => [o, i]).sort((a, b) => rank(a[0].text) - rank(b[0].text) || a[1] - b[1]).map(([o]) => o); continue; }
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- notation (B5): symbols on screen, words for screen readers
const BAR = '̅';
export const nLine = (a, b) => ['↔' + a + b, `${a} ${b} with a double-headed arrow`];
export const nRay = (a, b) => ['→' + a + b, `${a} ${b} with a single arrow`];
export const nSeg = (a, b) => [a + BAR + b + BAR, `${a} ${b} with a bar over it`];
const list = pts => pts.join(', ');

// ---------------------------------------------------------------- ideas = the unit's 12 skills (spec A2)
export const TOPICS = {
  'geo.points-lines-and-planes': ['name-figures', 'intersections', 'postulates'],
  'geo.segments-and-angles': ['segment-addition', 'measure-angles', 'angle-addition'],
  'geo.angle-relationships': ['complementary-supplementary', 'vertical-angles', 'solve-angle-equations'],
  'geo.parallel-and-perpendicular-lines': ['transversal-angles', 'prove-parallel', 'perpendicular']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'name-figures': 'Naming points, lines, rays, segments and planes', intersections: 'Where lines and planes meet', postulates: 'The basic postulates',
  'segment-addition': 'Segment addition', 'measure-angles': 'Measuring and classifying angles', 'angle-addition': 'Angle addition',
  'complementary-supplementary': 'Complementary and supplementary angles', 'vertical-angles': 'Vertical angles', 'solve-angle-equations': 'Angle equations',
  'transversal-angles': 'Angle pairs on a transversal', 'prove-parallel': 'Proving lines parallel', perpendicular: 'Perpendicular lines'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'plane', name: 'Points, Lines, and Planes', ideas: TOPICS['geo.points-lines-and-planes'] },
  { id: 'chart', name: 'Segments and Angles', ideas: TOPICS['geo.segments-and-angles'] },
  { id: 'angles', name: 'Angle Relationships', ideas: TOPICS['geo.angle-relationships'] },
  { id: 'parallel', name: 'Parallel and Perpendicular Lines', ideas: TOPICS['geo.parallel-and-perpendicular-lines'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'segment-line': 'Confuses a segment (two ends) with a line (none)', 'ray-line': 'Confuses a ray with a line or segment', 'ray-order': 'Names a ray from the wrong end',
  'collinear-plane': 'Thinks collinear points fix a plane, or misjudges which points are collinear', 'intersection-dim': 'Gets the kind of intersection wrong (point, line, none)',
  'postulate-count': 'Thinks more than one line passes through two points', 'line-in-plane': 'Thinks a line through two points of a plane can leave it', 'missed-one': 'Ticks some but not all correct options',
  'segment-subtract': 'Subtracts when the parts should be added', 'segment-add-wrong': 'Adds the whole and a part to find the other part', 'segment-part': 'Gives a part (or the whole) instead of what was asked',
  'const-dropped': 'Leaves out a constant when combining', 'sign-error': 'Adds instead of subtracting when isolating x', 'x-not-length': 'Gives x instead of the length', 'x-not-angle': 'Gives x instead of the angle',
  'wrong-whole': 'Divides by the wrong whole for a percent', 'protractor-scale': 'Reads the protractor’s other scale', 'classify-wrong': 'Misclassifies an angle', 'straight-obtuse': 'Calls a straight angle obtuse',
  'angle-subtract': 'Subtracts when the parts should be added', 'angle-add-wrong': 'Adds the whole and a part', 'complement-for-supplement': 'Uses 90 for a linear pair or supplement',
  'supplement-for-complement': 'Uses 180 for complementary angles', 'same-angle': 'Thinks a linear pair is equal', 'vertical-supp': 'Thinks vertical angles add to 180',
  'vertical-for-linear': 'Sets a linear pair equal (or calls it vertical)', 'linear-for-vertical': 'Adds vertical angles to 180', 'direction-slack': 'Thinks slacker means a bigger head angle',
  'pair-name': 'Names a transversal pair wrongly', 'pair-supp-wrong': 'Gives the supplement when the pair is equal', 'same-side-congruent': 'Thinks same-side interior angles are equal',
  'reason-wrong': 'Picks a reason that doesn’t apply', 'close-enough': 'Treats nearly equal angles as parallel', 'perp-guess': 'Uses another angle of the drawing for a right angle',
  'perp-parallel-swap': 'Thinks perpendicular to one parallel line means parallel to the other', 'perp-shortest': 'Picks a slanted segment as the distance'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  naming: { label: 'Naming, intersections and postulates', codes: ['segment-line', 'ray-line', 'ray-order', 'collinear-plane', 'intersection-dim', 'postulate-count', 'line-in-plane', 'missed-one'] },
  segments: { label: 'Segments', codes: ['segment-subtract', 'segment-add-wrong', 'segment-part', 'const-dropped', 'sign-error', 'x-not-length', 'wrong-whole', 'sign'] },
  measure: { label: 'Angle measure', codes: ['protractor-scale', 'classify-wrong', 'straight-obtuse', 'angle-subtract', 'angle-add-wrong'] },
  relations: { label: 'Angle relationships', codes: ['complement-for-supplement', 'supplement-for-complement', 'same-angle', 'vertical-supp', 'vertical-for-linear', 'linear-for-vertical', 'direction-slack', 'x-not-angle'] },
  transversals: { label: 'Transversals', codes: ['pair-name', 'pair-supp-wrong', 'same-side-congruent', 'reason-wrong', 'close-enough'] },
  perpendiculars: { label: 'Perpendiculars', codes: ['perp-guess', 'perp-parallel-swap', 'perp-shortest'] }
};

const A = M0.ang, h0 = P1.head;

// ================================================================ Lesson 1: The Drawing Board
const L1 = {
  'pl-line-name': choice('R, B and F lie on the axle line, which goes on forever both ways. Which name is the line?', nLine('R', 'F'),
    [[nSeg('R', 'F'), 'segment-line', 'A segment has two endpoints. The axle line goes on forever.'], [nRay('R', 'F'), 'ray-line', 'A ray goes on forever one way only.']],
    { ideas: ['name-figures'], level: 'beginner', fig: 'p1', hints: H('Does it have ends?', 'A line goes on forever both ways.', 'Arrows on both ends: ↔RF.'), solution: 'A line has no endpoints, so it gets the two-headed arrow: ↔RF.' }),
  'pl-segment': choice('The rear-centre runs from R to B and stops at both. Which figure is it?', nSeg('R', 'B'),
    [[nLine('R', 'B'), 'segment-line', 'A line has no ends, but the rear-centre stops at R and B.'], [nRay('R', 'B'), 'ray-line', 'A ray has only one endpoint.']],
    { ideas: ['name-figures'], level: 'beginner', hints: H('Does it stop?', 'At both ends.', 'Two endpoints: a segment.'), solution: 'It has two endpoints, so it’s segment RB, the part of ↔RF the chart measures.' }),
  'pl-ray': choice('A direction starts at the bottom bracket B and goes forever through R. Name it.', nRay('B', 'R'),
    [[nRay('R', 'B'), 'ray-order', '→RB starts at R. Name a ray from its endpoint.'], [nSeg('B', 'R'), 'ray-line', 'It doesn’t stop at R: it goes on forever.']],
    { ideas: ['name-figures'], level: 'intermediate', hints: H('Where does it start?', 'At B.', 'The endpoint comes first: →BR.'), solution: 'A ray is named endpoint first: →BR.' }),
  'pl-collinear': multi([['rbf', 'R, B, F', true], ['pqs', 'P, Q, S', true], ['hks', 'H, K, S', true], ['rbh', 'R, B, H', false, 'collinear-plane', 'H is the top of the head tube, above the axle line.']],
    { ideas: ['name-figures'], level: 'intermediate', fig: 'p1', prompt: 'Which sets of points are collinear?', missed: 'Check every option against the three lines.',
      hints: H('Collinear means on one line.', 'Find the axle line, the ground line and the steering axis.', 'Is H on the axle line?'), solution: 'R, B, F are on ℓ; P, Q, S on g; H, K, S on s. H isn’t on ℓ, so R, B, H aren’t collinear.' }),
  'pl-plane': choice('Which three points name the frame plane?', 'R, B, H', [['R, B, F', 'collinear-plane', 'R, B and F are on one line, and many planes contain a line.'], ['P, Q, S', 'collinear-plane', 'Those are all on the ground line.']],
    { ideas: ['name-figures', 'postulates'], level: 'intermediate', hints: H('A plane needs three points not on one line.', 'Are R, B, F on one line?', 'Use a point off the axle line.'), solution: 'R, B and H aren’t collinear, so exactly one plane contains them: the frame plane 𝒫.' }),
  'pl-intersect-lines': choice('Where do the steering axis and the ground line meet?', 'in one point, S', [['in a line', 'intersection-dim', 'Two different lines can share at most one point.'], ['they don’t meet', 'intersection-dim', 'The steering axis reaches the ground at S.']],
    { ideas: ['intersections'], level: 'beginner', hints: H('They’re two lines.', 'They cross.', 'Two crossing lines share one point.'), solution: 'Two different lines that cross meet in exactly one point: S.' }),
  'pl-intersect-planes': choice('The frame plane 𝒫 stands upright on the ground plane 𝒢. Where do they meet?', 'in a line, g', [['in a point', 'intersection-dim', 'Planes are flat and endless; where they cross is a whole line.'], ['they don’t meet', 'intersection-dim', 'The ground line is in both planes.']],
    { ideas: ['intersections'], level: 'intermediate', hints: H('Picture the bike standing on the floor.', 'The bottom edge of the side view lies along the floor.', 'That’s a line.'), solution: 'Two planes that meet, meet in a line: 𝒫 ∩ 𝒢 = g.' }),
  'pl-axle-plane': choice('The rear axle is a line sticking straight out of the frame plane. Where does it meet the plane?', 'in one point, R', [['along a line', 'intersection-dim', 'Only a line lying in the plane meets it along a line.'], ['it doesn’t meet it', 'intersection-dim', 'The rear axle passes through R.']],
    { ideas: ['intersections'], level: 'advanced', hints: H('Is the axle in the side view?', 'It pokes through it.', 'Like a pencil through paper.'), solution: 'A line not in a plane that crosses it meets it in exactly one point: R.' }),
  'pl-two-points': choice('The designer marks R and F. How many lines go through both?', 'exactly one', [['two', 'postulate-count', 'Only one straight line passes through two points.'], ['infinitely many', 'postulate-count', 'Only one straight line passes through two points.']],
    { ideas: ['postulates'], level: 'intermediate', hints: H('Try drawing two different straight lines through two dots.', 'You can’t.', 'It’s a postulate.'), solution: 'Through any two points there is exactly one line.' }),
  'pl-line-in-plane': choice('H and B are both in the frame plane. What can you say about line ↔HB?', 'it lies in the frame plane', [['it crosses the plane at one point', 'line-in-plane', 'A flat plane containing two points contains the whole line through them.'], ['it may leave the plane', 'line-in-plane', 'A flat plane containing two points contains the whole line through them.']],
    { ideas: ['postulates'], level: 'advanced', hints: H('Both points are in 𝒫.', 'A plane is flat.', 'The postulate: the whole line lies in it.'), solution: 'If two points lie in a plane, the line through them lies in that plane.' }),
  'kc-pl-1': multi([['pq', nLine('P', 'Q'), true], ['qs', nLine('Q', 'S'), true], ['ps', nLine('P', 'S'), true], ['spq', nSeg('P', 'Q'), false, 'segment-line', 'That’s the part from P to Q.'], ['rf', nLine('R', 'F'), false, 'collinear-plane', 'R and F are on the axle line.']],
    { ideas: ['name-figures'], level: 'beginner', fig: 'p1', prompt: 'Which are names for the ground line?', missed: 'Any two of P, Q, S work.',
      hints: H('Which points are on the ground line?', 'P, Q, S.', 'Any two of them name it.'), solution: 'Any two points of a line name it. Segment PQ is only part of it, and ↔RF is the axle line.' }),
  'kc-pl-2': choice('How many planes contain R, B and F?', 'infinitely many', [['exactly one', 'collinear-plane', 'Only three points not on one line fix a plane.'], ['none', 'collinear-plane', 'The frame plane is one of them.']],
    { ideas: ['postulates'], level: 'advanced', hints: H('Are they collinear?', 'Yes, on the axle line.', 'A plane can turn around a line like a page around its spine.'), solution: 'R, B and F are collinear, so infinitely many planes contain them. It takes three non-collinear points to fix one plane.' }),
  'kc-pl-3': choice('The seat line and the axle line are in the frame plane and aren’t parallel. Where do they meet?', 'in exactly one point', [['in no point', 'intersection-dim', 'Only parallel lines in a plane never meet.'], ['in a line', 'intersection-dim', 'Different lines share at most one point.']],
    { ideas: ['intersections'], level: 'intermediate', hints: H('Two lines in one plane.', 'Not parallel.', 'They cross once.'), solution: 'Two non-parallel lines in a plane meet in exactly one point (here B).' })
};
export const PLANE_IDS = ['plx-line', 'plx-segment', 'plx-ray', 'plx-collinear', 'plx-intersect'];
export function planePractice(n) {
  const W = planeSheet(n), L = W.L, [a, b] = W.line.pts, [s1, s2] = W.seg.pts, [r1, r2] = W.ray;
  const LN = { axle: 'axle line', ground: 'ground line', steer: 'steering axis', reach: 'reach line' }[W.line.key];
  const I = W.inter, iRight = I.kind === 'point' ? `in one point, ${I.at}` : I.kind === 'line' ? 'in a line, g' : 'they don’t meet';
  const iWrong = ['in one point', 'in a line', 'they don’t meet'].filter(t => !iRight.startsWith(t.replace(', g', '')));
  const fig = { kind: 'reletter', map: W.map };
  return arrange({
    brief: 'New drawing sheet: the same P1 drawing, with every point relettered. Use the new letters.',
    sheet: W,
    'plx-line': choice(`${a} and ${b} are on the ${LN}. Which name is the line through them?`, nLine(a, b), [[nSeg(a, b), 'segment-line', 'A segment has two endpoints; the line goes on forever.'], [nRay(a, b), 'ray-line', 'A ray goes on forever one way only.']],
      { ideas: ['name-figures'], level: 'beginner', fig, hints: H('Does a line have ends?', 'No: it goes on forever both ways.', `Arrows on both ends: ↔${a}${b}.`), solution: `A line has no endpoints: ↔${a}${b}.` }),
    'plx-segment': choice(`On the new sheet, ${W.seg.what} runs from ${s1} to ${s2} and stops at both. Which figure is it?`, nSeg(s1, s2), [[nLine(s1, s2), 'segment-line', 'A line has no ends; this stops at both.'], [nRay(s1, s2), 'ray-line', 'A ray has only one endpoint.']],
      { ideas: ['name-figures'], level: 'beginner', fig, hints: H('Does it stop?', 'At both ends.', 'Two endpoints: a segment.'), solution: `Two endpoints: segment ${s1}${s2}.` }),
    'plx-ray': choice(`A direction starts at ${r1} and goes on forever through ${r2}. Name it.`, nRay(r1, r2), [[nRay(r2, r1), 'ray-order', `That starts at ${r2}. Name a ray from its endpoint.`], [nSeg(r1, r2), 'ray-line', `It doesn’t stop at ${r2}: it goes on forever.`]],
      { ideas: ['name-figures'], level: 'intermediate', fig, hints: H('Where does it start?', `At ${r1}.`, `The endpoint comes first: →${r1}${r2}.`), solution: `A ray is named endpoint first: →${r1}${r2}.` }),
    'plx-collinear': multi(W.sets.map((s, i) => ['s' + i, list(s.pts), s.right, s.right ? null : 'collinear-plane', s.right ? null : 'These three aren’t all on one line of the drawing.']),
      { ideas: ['name-figures'], level: 'intermediate', fig, prompt: 'On the new sheet, which sets of points are collinear?', missed: 'Check every option against the lines of the drawing.',
        hints: H('Collinear means on one line.', 'Trace the axle line, the ground line, the steering axis, the reach line and the seat line.', 'One set has a point off every line through the other two.'), solution: W.sets.map(s => `${list(s.pts)}: ${s.right ? 'collinear' : 'not collinear'}`).join('; ') + '.' }),
    'plx-intersect': choice(`Where do ${I.a} and ${I.b} meet?`, iRight, iWrong.map(t => [t, 'intersection-dim', 'Two lines meet in a point; two planes in a line; parallel lines never meet.']),
      { ideas: ['intersections'], level: 'intermediate', fig, hints: H('Are they lines or planes, or one of each?', I.kind === 'none' ? 'Both are horizontal: they’re parallel.' : I.kind === 'line' ? 'Two planes.' : 'They cross.', 'Two lines: a point. Two planes: a line. Parallel: no point.'),
        solution: I.kind === 'none' ? 'The axle line and the ground line are parallel (A3), so they never meet.' : I.kind === 'line' ? 'Two planes meet in a line: g.' : `They cross in exactly one point: ${I.at}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: The Geometry Chart
const L2 = {
  'sa-wheelbase': num(M0.wheelbase, { ideas: ['segment-addition'], level: 'beginner', unit: 'mm', fig: 'p1', prompt: `R, B, F are collinear, B between. RB = ${P1.rc} mm, BF = ${P1.fc} mm. What’s the wheelbase RF?`,
    traps: [trap(P1.fc - P1.rc, 'segment-subtract', 'B is between R and F, so add the parts.'), trap(P1.rc, 'segment-part', 'That’s RB. The wheelbase is the whole RF.')],
    hints: H('B is between R and F.', 'The parts add to the whole.', `${P1.rc} + ${P1.fc}.`), solution: `RF = RB + BF = ${P1.rc} + ${P1.fc} = ${M0.wheelbase} mm.` }),
  'sa-front-centre': num(M0.wheelbase - P1.rc, { ideas: ['segment-addition'], level: 'beginner', unit: 'mm', prompt: `RF = ${M0.wheelbase} mm and RB = ${P1.rc} mm. Find the front-centre BF.`,
    traps: [trap(M0.wheelbase + P1.rc, 'segment-add-wrong', 'You know the whole; subtract the part.')],
    hints: H('RB + BF = RF.', 'BF = RF − RB.', `${M0.wheelbase} − ${P1.rc}.`), solution: `BF = ${M0.wheelbase} − ${P1.rc} = ${P1.fc} mm.` }),
  'sa-trail': num(M0.groundPS - M0.wheelbase, { ideas: ['segment-addition'], level: 'intermediate', unit: 'mm', fig: 'p1', prompt: `The contacts P and Q are directly below the axles, so PQ = ${M0.wheelbase} mm. The steering axis meets the ground at S, ahead of Q, with PS = ${M0.groundPS} mm. Find the ground trail QS.`,
    traps: [trap(M0.groundPS + M0.wheelbase, 'segment-add-wrong', 'PS is the whole; subtract PQ.'), trap(M0.groundPS, 'segment-part', 'That’s PS. Trail is the part from Q to S.')],
    hints: H('P, Q, S are on the ground line, Q between.', 'PQ + QS = PS.', `${M0.groundPS} − ${M0.wheelbase}.`), solution: `QS = PS − PQ = ${M0.groundPS} − ${M0.wheelbase} = ${P1.trail} mm.` }),
  'sa-algebra': (() => { const x = linearPairX(1, 240, 4, 0, M0.wheelbase); return fields([
    { id: 'x', label: 'x', answer: x, traps: [trap(Frac.of(M0.wheelbase).div(5), 'const-dropped', 'Don’t forget the + 240.'), trap(Frac.of(M0.wheelbase + 240).div(5), 'sign-error', 'Subtract 240 from both sides.')] },
    { id: 'rb', label: 'RB', unit: 'mm', answer: x.add(240), traps: [trap(x, 'x-not-length', `x is ${S(x)}; RB is x + 240.`)] }],
    { ideas: ['segment-addition'], level: 'advanced', prompt: `On a draft, RB = (x + 240) mm and BF = 4x mm, and RF = ${M0.wheelbase} mm. Find x and RB.`,
      hints: H('RB + BF = RF.', `(x + 240) + 4x = ${M0.wheelbase}.`, `5x = ${M0.wheelbase - 240}.`), solution: `5x + 240 = ${M0.wheelbase}, 5x = ${M0.wheelbase - 240}, x = ${S(x)}; RB = ${S(x)} + 240 = ${S(x.add(240))} mm (and BF = ${S(x.mul(4))}).` }); })(),
  'sa-percent': num(pct1(M0.rcPercent), { ideas: ['segment-addition'], level: 'advanced', unit: '%', tolerance: 0.05, prompt: `What percent of the wheelbase (${M0.wheelbase} mm) is the rear-centre (${P1.rc} mm)? Nearest tenth.`,
    traps: [trap(pct1(Frac.of(P1.rc).div(P1.fc).mul(100)), 'wrong-whole', `Divide by the wheelbase, ${M0.wheelbase}, not the front-centre.`)],
    hints: H('Part ÷ whole.', `${P1.rc} ÷ ${M0.wheelbase}.`, '× 100.'), solution: `${P1.rc} ÷ ${M0.wheelbase} × 100 = ${M0.rcPercent} ≈ ${pct1(M0.rcPercent)}%. BikeRadar says about 35% is typical (F5).` }),
  'sa-measure-head': num(h0, { ideas: ['measure-angles'], level: 'beginner', unit: '°', tolerance: 1, label: '∠PSH', prompt: 'Use the protractor to measure the head angle ∠PSH.',
    traps: [trap(supplement(h0), 'protractor-scale', 'That’s the other scale. Use the one starting at 0 on ray SP.')],
    hints: H('Centre on S.', '0 along ray SP.', 'Read where ray SH crosses.'), solution: `∠PSH = ${h0}°.` }),
  'sa-classify': choice(`Classify ∠PSH (${h0}°).`, angleKind(h0), [['right', 'classify-wrong', 'Acute < 90°, right = 90°, obtuse between 90° and 180°.'], ['obtuse', 'classify-wrong', 'Acute < 90°, right = 90°, obtuse between 90° and 180°.']],
    { ideas: ['measure-angles'], level: 'beginner', keepOrder: true, hints: H('Compare with 90°.', `${h0} < 90.`, 'Less than 90 is acute.'), solution: `${h0}° is less than 90°: acute.` }),
  'sa-classify-2': choice('Classify ∠RBF, from the rear axle through the bottom bracket to the front axle.', angleKind(AT_B.RBF), [['obtuse', 'straight-obtuse', 'Obtuse is less than 180°. Opposite rays make exactly 180°.'], ['right', 'classify-wrong', 'Right is 90°.']],
    { ideas: ['measure-angles'], level: 'intermediate', keepOrder: true, hints: H('Are R, B, F collinear?', 'Yes, with B between.', 'Opposite rays make 180°.'), solution: '→BR and →BF are opposite rays, so ∠RBF = 180°: straight.' }),
  'sa-angle-add': num(AT_B.RBK, { ideas: ['angle-addition'], level: 'intermediate', unit: '°', fig: 'p1', prompt: `∠RBT = ${P1.seat}° (seat angle) and ∠TBK = ${AT_B.TBK}°. Ray BT is inside ∠RBK. Find ∠RBK.`,
    traps: [trap(P1.seat - AT_B.TBK, 'angle-subtract', 'BT is inside the angle, so add the parts.')],
    hints: H('BT is between BR and BK.', 'The parts add up.', `${P1.seat} + ${AT_B.TBK}.`), solution: `∠RBK = ${P1.seat} + ${AT_B.TBK} = ${AT_B.RBK}°.` }),
  'sa-angle-missing': num(AT_B.TBF - P1.down, { ideas: ['angle-addition'], level: 'intermediate', unit: '°', prompt: `∠TBF = ${AT_B.TBF}° and the down tube makes ∠KBF = ${P1.down}°. Ray BK is inside ∠TBF. Find ∠TBK.`,
    traps: [trap(AT_B.TBF + P1.down, 'angle-add-wrong', `${AT_B.TBF}° is the whole; subtract the part.`)],
    hints: H('∠TBK + ∠KBF = ∠TBF.', `∠TBK = ${AT_B.TBF} − ${P1.down}.`, `${AT_B.TBK}.`), solution: `∠TBK = ${AT_B.TBF} − ${P1.down} = ${AT_B.TBK}°.` }),
  'sa-angle-algebra': (() => { const x = linearPairX(4, 7, 3, 6, AT_B.TBF); return fields([
    { id: 'x', label: 'x', answer: x, traps: [trap(Frac.of(AT_B.TBF).div(7), 'const-dropped', 'Combine the constants: 7 + 6 = 13.'), trap(Frac.of(AT_B.TBF + 13).div(7), 'sign-error', 'Subtract 13 from both sides.')] },
    { id: 'tbk', label: '∠TBK', unit: '°', answer: x.mul(4).add(7), traps: [trap(x, 'x-not-angle', `x is ${S(x)}; the angle is 4x + 7.`)] }],
    { ideas: ['angle-addition'], level: 'advanced', prompt: `∠TBK = (4x + 7)°, ∠KBF = (3x + 6)° and ∠TBF = ${AT_B.TBF}°. Find x and ∠TBK.`,
      hints: H(`The two parts add to ${AT_B.TBF}.`, `7x + 13 = ${AT_B.TBF}.`, `7x = ${AT_B.TBF - 13}.`), solution: `7x + 13 = ${AT_B.TBF}, x = ${S(x)}; ∠TBK = 4(${S(x)}) + 7 = ${S(x.mul(4).add(7))}° (and ∠KBF = ${S(x.mul(3).add(6))}°).` }); })(),
  'kc-sa-1': choice(`Classify ∠TBF (${AT_B.TBF}°).`, angleKind(AT_B.TBF), [['acute', 'classify-wrong', 'Obtuse is between 90° and 180°.'], ['straight', 'classify-wrong', 'Obtuse is between 90° and 180°.']],
    { ideas: ['measure-angles'], level: 'beginner', keepOrder: true, hints: H('More or less than 90°?', 'More.', 'Less than 180° too.'), solution: `90 < ${AT_B.TBF} < 180: obtuse.` }),
  'kc-sa-2': num(1225 - 435, { ideas: ['segment-addition'], level: 'intermediate', unit: 'mm', prompt: 'Another draft: RF = 1225 mm, RB = 435 mm. Find BF.', traps: [trap(1225 + 435, 'segment-add-wrong', 'Subtract the part from the whole.')],
    hints: H('RB + BF = RF.', 'Subtract.', '1225 − 435.'), solution: `BF = 1225 − 435 = ${1225 - 435} mm.` }),
  'kc-sa-3': num(P1.down + AT_B.TBK, { ideas: ['angle-addition'], level: 'intermediate', unit: '°', prompt: `∠KBF = ${P1.down}° and ∠TBK = ${AT_B.TBK}°. Find ∠TBF.`, traps: [trap(AT_B.TBK - P1.down, 'angle-subtract', 'Add the two parts.')],
    hints: H('BK is inside ∠TBF.', 'Add.', `${P1.down} + ${AT_B.TBK}.`), solution: `∠TBF = ${P1.down} + ${AT_B.TBK} = ${AT_B.TBF}°.` })
};
const KINDS4 = ['acute', 'right', 'obtuse', 'straight'];
const CLS_NAME = { HSG: '∠HSG', PSH: '∠PSH (the head angle)', BVH: '∠BVH (stack meets reach)', RBF: '∠RBF', TBF: '∠TBF', KBF: '∠KBF (the down tube)' };
const classifyOpts = (right, where) => KINDS4.filter(k => k !== right).map(k => [k, right === 'straight' && k === 'obtuse' ? 'straight-obtuse' : 'classify-wrong', right === 'straight' && k === 'obtuse' ? 'Obtuse is less than 180°. Opposite rays make exactly 180°.' : 'Acute < 90°, right = 90°, obtuse between 90° and 180°, straight = 180°.']);
export const CHART_IDS = ['sax-segment', 'sax-ground', 'sax-classify', 'sax-angle'];
export function chartPractice(n) {
  const W = chartSheet(n), b = W.b, d = W.d, cls = CLASSIFY_SHEET[W.cls](b), kind = angleKind(cls);
  const seg = {
    sum: [`RB = ${b.rc} mm and BF = ${b.fc} mm, with B between R and F. Find the wheelbase RF.`, d.wheelbase, [trap(b.fc - b.rc, 'segment-subtract', 'B is between R and F, so add the parts.'), trap(b.rc, 'segment-part', 'That’s RB. The wheelbase is the whole RF.')], `RF = ${b.rc} + ${b.fc} = ${d.wheelbase} mm.`],
    'part-rc': [`RF = ${d.wheelbase} mm and BF = ${b.fc} mm. Find the rear-centre RB.`, b.rc, [trap(d.wheelbase + b.fc, 'segment-add-wrong', 'You know the whole: subtract the part.')], `RB = ${d.wheelbase} − ${b.fc} = ${b.rc} mm.`],
    'part-fc': [`RF = ${d.wheelbase} mm and RB = ${b.rc} mm. Find the front-centre BF.`, b.fc, [trap(d.wheelbase + b.rc, 'segment-add-wrong', 'You know the whole: subtract the part.')], `BF = ${d.wheelbase} − ${b.rc} = ${b.fc} mm.`]
  }[W.seg];
  const gr = W.ground === 'PS'
    ? [`PQ = ${d.wheelbase} mm (the contacts are below the axles) and the trail QS = ${b.trail} mm, with Q between P and S. Find PS.`, d.groundPS, [trap(d.wheelbase - b.trail, 'segment-subtract', 'Q is between P and S, so add the parts.')], `PS = ${d.wheelbase} + ${b.trail} = ${d.groundPS} mm.`]
    : [`PQ = ${d.wheelbase} mm and PS = ${d.groundPS} mm. Find the ground trail QS.`, b.trail, [trap(d.groundPS + d.wheelbase, 'segment-add-wrong', 'PS is the whole; subtract PQ.'), trap(d.groundPS, 'segment-part', 'That’s PS. Trail is the part from Q to S.')], `QS = ${d.groundPS} − ${d.wheelbase} = ${b.trail} mm.`];
  return arrange({
    brief: `New chart sheet: a new fictional bike with head angle ${b.head}°, seat angle ${b.seat}°, rear-centre ${b.rc} mm, front-centre ${b.fc} mm, trail ${b.trail} mm and a ${b.down}° down tube.`,
    sheet: W,
    'sax-segment': num(seg[1], { ideas: ['segment-addition'], level: 'beginner', unit: 'mm', prompt: seg[0], traps: seg[2], hints: H('R, B, F are collinear with B between.', 'RB + BF = RF.', W.seg === 'sum' ? 'Add the parts.' : 'Subtract the part you know from the whole.'), solution: seg[3] }),
    'sax-ground': num(gr[1], { ideas: ['segment-addition'], level: 'intermediate', unit: 'mm', prompt: gr[0], traps: gr[2], hints: H('P, Q, S are on the ground line, Q between.', 'PQ + QS = PS.', W.ground === 'PS' ? 'Add.' : 'Subtract PQ from PS.'), solution: gr[3] }),
    'sax-classify': choice(`Classify ${CLS_NAME[W.cls]}, which measures ${cls}°.`, kind, classifyOpts(kind), { ideas: ['measure-angles'], level: 'beginner', keepOrder: true,
      hints: H('Compare with 90° and 180°.', `${cls}° is ${cls < 90 ? 'less than 90°' : cls === 90 ? 'exactly 90°' : cls < 180 ? 'between 90° and 180°' : 'exactly 180°'}.`, 'Acute < 90°, right = 90°, obtuse between, straight = 180°.'), solution: `${cls}°: ${kind}.` }),
    'sax-angle': num(d.seatDown, { ideas: ['angle-addition'], level: 'intermediate', unit: '°', prompt: `∠TBF = ${d.seatFront}° and the down tube makes ∠KBF = ${b.down}°. Ray BK is inside ∠TBF. Find ∠TBK.`, traps: [trap(d.seatFront + b.down, 'angle-add-wrong', `${d.seatFront}° is the whole; subtract the part.`)],
      hints: H('∠TBK + ∠KBF = ∠TBF.', `∠TBK = ${d.seatFront} − ${b.down}.`, `${d.seatDown}.`), solution: `∠TBK = ${d.seatFront} − ${b.down} = ${d.seatDown}°.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Slacker by Degrees
const lp = linearPairX(3, 5, 5, 15), cq = linearPairX(1, 5, 3, 5, 90), vq = equalX(4, -15, 2, 25), k3 = linearPairX(1, -1, 4, 1, 90);
const slack = Frac.of(h0).sub(new Frac(3, 2));
const L3 = {
  'ar-supp': num(M0.headSupp, { ideas: ['complementary-supplementary'], level: 'beginner', unit: '°', fig: 'p1', prompt: `The head angle ∠PSH is ${h0}°. Find ∠HSG, on the other side of the steering axis along the ground.`,
    traps: [trap(M0.headComp, 'complement-for-supplement', 'A linear pair adds to 180°, not 90°.'), trap(h0, 'same-angle', 'These two aren’t equal: together they make a straight line.')],
    hints: H('P, S, G are on one line.', '∠PSH and ∠HSG are a linear pair.', `180 − ${h0}.`), solution: `They’re a linear pair: 180 − ${h0} = ${M0.headSupp}°.` }),
  'ar-comp': num(M0.headComp, { ideas: ['complementary-supplementary'], level: 'beginner', unit: '°', prompt: 'How many degrees is the steering axis from vertical? (Vertical is 90° from the ground.)',
    traps: [trap(M0.headSupp, 'supplement-for-complement', 'Complementary angles add to 90°, not 180°.')],
    hints: H('Vertical and horizontal make 90°.', `The head angle is ${h0}° of it.`, `90 − ${h0}.`), solution: `The two angles make a right angle: 90 − ${h0} = ${M0.headComp}°.` }),
  'ar-vertical': num(A[8], { ideas: ['vertical-angles'], level: 'beginner', unit: '°', fig: 'p1', prompt: 'Extend the steering axis below the ground to U. Find ∠GSU.',
    traps: [trap(M0.headSupp, 'vertical-supp', 'That’s the angle beside it. The opposite angle is equal.')],
    hints: H('∠GSU is opposite ∠PSH.', 'Where two lines cross, opposite angles are equal.', `${h0}°.`), solution: `∠GSU and ∠PSH are vertical angles: ${A[8]}°.` }),
  'ar-identify': choice('∠PSH and ∠GSU are:', pairName(5, 8) + ' angles', [['a linear pair', 'vertical-for-linear', 'A linear pair shares a ray. These are opposite.'], ['complementary', 'complement-for-supplement', `${h0} + ${h0} isn’t 90.`]],
    { ideas: ['vertical-angles'], level: 'intermediate', keepOrder: true, hints: H('Do they share a ray?', 'No, they’re opposite.', 'Opposite angles at a crossing are vertical.'), solution: 'They’re opposite angles formed by two crossing lines: vertical angles.' }),
  'ar-seat-comp': num(M0.seatComp, { ideas: ['complementary-supplementary'], level: 'intermediate', unit: '°', prompt: `The seat angle is ${P1.seat}° from horizontal. How many degrees is the seat line from the vertical stack line?`,
    traps: [trap(M0.seatFront, 'supplement-for-complement', 'From vertical, use 90°.')],
    hints: H('Horizontal and vertical make 90°.', 'Complementary.', `90 − ${P1.seat}.`), solution: `90 − ${P1.seat} = ${M0.seatComp}°.` }),
  'ar-linear-eq': fields([
    { id: 'x', label: 'x', answer: lp, traps: [trap(equalX(3, 5, 5, 15), 'vertical-for-linear', 'These aren’t equal: they add to 180.'), trap(linearPairX(3, 5, 5, 15, 90), 'complement-for-supplement', 'A linear pair adds to 180, not 90.')] },
    { id: 'psh', label: '∠PSH', unit: '°', answer: lp.mul(3).add(5), traps: [trap(lp, 'x-not-angle', `Substitute: 3(${S(lp)}) + 5.`)] }],
    { ideas: ['solve-angle-equations', 'complementary-supplementary'], level: 'intermediate', prompt: '∠PSH = (3x + 5)° and ∠HSG = (5x + 15)°. Find x and ∠PSH.',
      hints: H('A linear pair adds to 180.', '8x + 20 = 180.', `x = ${S(lp)}.`), solution: `8x + 20 = 180, x = ${S(lp)}, ∠PSH = ${S(lp.mul(3).add(5))}° (∠HSG = ${S(lp.mul(5).add(15))}°).` }),
  'ar-comp-eq': fields([
    { id: 'x', label: 'x', answer: cq, traps: [trap(linearPairX(1, 5, 3, 5, 180), 'supplement-for-complement', 'Complementary adds to 90.')] },
    { id: 'vert', label: 'Angle from vertical', unit: '°', answer: cq.add(5), traps: [trap(cq, 'x-not-angle', `x + 5 = ${S(cq.add(5))}.`)] }],
    { ideas: ['solve-angle-equations', 'complementary-supplementary'], level: 'intermediate', prompt: 'The steering axis is (x + 5)° from vertical and the head angle is (3x + 5)°. They’re complementary. Find x and the angle from vertical.',
      hints: H('They add to 90.', '4x + 10 = 90.', `x = ${S(cq)}.`), solution: `4x + 10 = 90, x = ${S(cq)}, angle = ${S(cq.add(5))}°.` }),
  'ar-vert-eq': fields([
    { id: 'x', label: 'x', answer: vq, traps: [trap(linearPairX(4, -15, 2, 25), 'linear-for-vertical', 'Vertical angles are equal; don’t add to 180.')] },
    { id: 'psh', label: '∠PSH', unit: '°', answer: vq.mul(4).sub(15), traps: [trap(vq, 'x-not-angle', `4(${S(vq)}) − 15.`)] }],
    { ideas: ['solve-angle-equations', 'vertical-angles'], level: 'advanced', prompt: '∠PSH = (4x − 15)° and ∠GSU = (2x + 25)°. Find x and ∠PSH.',
      hints: H('Vertical angles are equal.', '4x − 15 = 2x + 25.', '2x = 40.'), solution: `x = ${S(vq)}; ∠PSH = 4(${S(vq)}) − 15 = ${S(vq.mul(4).sub(15))}°.` }),
  'ar-slacken': num(supplement(slack), { ideas: ['complementary-supplementary'], level: 'advanced', unit: '°', prompt: 'The designer slackens the head angle by 1.5°. What’s the new ∠HSG?',
    traps: [trap(supplement(Frac.of(h0).add(new Frac(3, 2))), 'direction-slack', 'Slacker means a smaller head angle, so its supplement gets bigger.')],
    hints: H('Slacker is a smaller head angle.', `New head angle: ${h0} − 1.5 = ${S(slack)}.`, `180 − ${S(slack)}.`), solution: `New head angle ${S(slack)}°; ∠HSG = 180 − ${S(slack)} = ${S(supplement(slack))}°.` }),
  'kc-ar-1': num(supplement(64), { ideas: ['complementary-supplementary'], level: 'beginner', unit: '°', prompt: 'A downhill draft’s head angle is 64°. Find its supplement.', traps: [trap(complement(64), 'complement-for-supplement', 'Supplementary is 180°.')],
    hints: H('Supplementary adds to 180.', '180 − 64.', `${supplement(64)}.`), solution: `180 − 64 = ${supplement(64)}°.` }),
  'kc-ar-2': choice('Which pair are vertical angles?', '∠5 and ∠8', [['∠5 and ∠6', 'vertical-for-linear', 'Those share a ray: a linear pair.'], ['∠5 and ∠1', 'pair-name', 'Those are at different crossings: corresponding.']],
    { ideas: ['vertical-angles'], level: 'intermediate', fig: 'p1-angles', hints: H('Vertical angles are opposite at one crossing.', '∠5 and ∠8 are both at S.', 'Opposite corners.'), solution: '∠5 and ∠8 are opposite at S.' }),
  'kc-ar-3': fields([
    { id: 'x', label: 'x', answer: k3, traps: [trap(linearPairX(1, -1, 4, 1, 180), 'supplement-for-complement', 'Complementary adds to 90.')] },
    { id: 'seat', label: 'Seat angle', unit: '°', answer: k3.mul(4).add(1), traps: [] }],
    { ideas: ['solve-angle-equations', 'complementary-supplementary'], level: 'advanced', prompt: 'The seat line is (x − 1)° from vertical and the seat angle is (4x + 1)°. Find x and the seat angle.',
      hints: H('Complementary.', '5x = 90.', `x = ${S(k3)}.`), solution: `5x = 90, x = ${S(k3)}, seat angle = ${S(k3.mul(4).add(1))}° (and ${S(k3.sub(1))}° from vertical).` })
};
export const ANGLE_IDS = ['arx-supp', 'arx-comp', 'arx-vertical', 'arx-eq'];
const plus = c => (c < 0 ? ` − ${-c}` : ` + ${c}`);
export function anglePractice(n) {
  const W = angleSheet(n), h = W.head, s = W.seat, x = linearPairX(3, W.c1, 5, W.c2);
  return {
    brief: `New angle sheet: a fictional draft with head angle ${h}° and seat angle ${s}°.`,
    sheet: W,
    'arx-supp': num(supplement(h), { ideas: ['complementary-supplementary'], level: 'beginner', unit: '°', prompt: `The head angle ∠PSH is ${h}°. Find ∠HSG.`, traps: [trap(complement(h), 'complement-for-supplement', 'A linear pair adds to 180°, not 90°.'), trap(h, 'same-angle', 'They aren’t equal: together they make a straight line.')],
      hints: H('∠PSH and ∠HSG are a linear pair.', 'They add to 180°.', `180 − ${h}.`), solution: `180 − ${h} = ${supplement(h)}°.` }),
    'arx-comp': num(complement(s), { ideas: ['complementary-supplementary'], level: 'beginner', unit: '°', prompt: `The seat angle is ${s}° from horizontal. How many degrees is the seat line from the vertical stack line?`, traps: [trap(supplement(s), 'supplement-for-complement', 'From vertical, use 90°.')],
      hints: H('Horizontal and vertical make 90°.', 'Complementary angles add to 90°.', `90 − ${s}.`), solution: `90 − ${s} = ${complement(s)}°.` }),
    'arx-vertical': num(h, { ideas: ['vertical-angles'], level: 'beginner', unit: '°', prompt: `With a head angle of ${h}°, find ∠GSU, the angle opposite ∠PSH where the steering axis crosses the ground.`, traps: [trap(supplement(h), 'vertical-supp', 'That’s the angle beside it. The opposite angle is equal.')],
      hints: H('∠GSU is opposite ∠PSH.', 'Vertical angles are equal.', `${h}°.`), solution: `Vertical angles are equal: ∠GSU = ${h}°.` }),
    'arx-eq': num(x, { ideas: ['solve-angle-equations'], level: 'intermediate', prompt: `∠PSH = (3x${plus(W.c1)})° and ∠HSG = (5x${plus(W.c2)})°. Find x.`, traps: [trap(equalX(3, W.c1, 5, W.c2), 'vertical-for-linear', 'These aren’t equal: they’re a linear pair, so they add to 180.'), trap(linearPairX(3, W.c1, 5, W.c2, 90), 'complement-for-supplement', 'A linear pair adds to 180, not 90.')],
      hints: H('A linear pair adds to 180.', `8x + ${W.c1 + W.c2} = 180.`, `8x = ${180 - W.c1 - W.c2}.`), solution: `8x + ${W.c1 + W.c2} = 180, x = ${S(x)}; ∠PSH = ${S(x.mul(3).add(W.c1))}° and ∠HSG = ${S(x.mul(5).add(W.c2))}°.` })
  };
}

// ================================================================ Lesson 4: Parallel Lines, One Steering Axis
const ppx = linearPairX(3, 25 + h0, 0, 0);
const L4 = {
  'pp-name-pair': choice('∠4 and ∠5: what kind of pair?', pairName(4, 5), [['corresponding', 'pair-name', 'Corresponding angles are in the same position at each crossing.'], ['same-side interior', 'pair-name', 'They’re on opposite sides of the transversal.']],
    { ideas: ['transversal-angles'], level: 'beginner', fig: 'p1-angles', hints: H('Are they between the lines?', 'Yes, both.', 'On opposite sides of the steering axis.'), solution: 'Between r and g, opposite sides of s: alternate interior.' }),
  'pp-corresponding': num(A[1], { ideas: ['transversal-angles'], level: 'beginner', unit: '°', fig: 'p1-angles', prompt: `r ∥ g and ∠5 = ${A[5]}°. Find ∠1.`, traps: [trap(A[2], 'pair-supp-wrong', 'Corresponding angles are equal, not supplementary.')],
    hints: H('∠1 and ∠5 are in the same position.', 'Corresponding.', 'Parallel lines: equal.'), solution: `Corresponding angles with parallel lines are equal: ${A[1]}°.` }),
  'pp-alt-int': num(A[4], { ideas: ['transversal-angles'], level: 'intermediate', unit: '°', prompt: `r ∥ g and ∠5 = ${A[5]}°. Find ∠4.`, traps: [trap(A[3], 'pair-supp-wrong', 'Alternate interior angles are equal.')],
    hints: H('Name the pair.', 'Alternate interior.', 'Equal.'), solution: `Alternate interior angles are equal: ${A[4]}°.` }),
  'pp-same-side': num(A[3], { ideas: ['transversal-angles'], level: 'intermediate', unit: '°', prompt: `r ∥ g and ∠5 = ${A[5]}°. Find ∠3.`, traps: [trap(A[5], 'same-side-congruent', 'Same-side interior angles add to 180°; they aren’t equal.')],
    hints: H('∠3 and ∠5 are same-side interior.', 'They add to 180.', `180 − ${A[5]}.`), solution: `Same-side interior angles are supplementary: ${A[3]}°.` }),
  'pp-congruent': multi([[1, 5], [4, 5], [3, 6], [3, 5], [2, 7]].map(([i, j]) => { const eq = pairRule(pairName(i, j)) === 'congruent'; return [`a${i}${j}`, `∠${i} and ∠${j}`, eq, eq ? null : 'same-side-congruent', eq ? null : `∠${i} is ${A[i]}° and ∠${j} is ${A[j]}°.`]; }),
    { ideas: ['transversal-angles'], level: 'intermediate', fig: 'p1-angles', prompt: 'r ∥ g. Which pairs are equal?', missed: 'Check every pair.',
      hints: H('Name each pair.', 'Corresponding, alternate interior and alternate exterior are equal.', 'Same-side interior aren’t.'), solution: `All but (3, 5), which is same-side interior (${A[5]} + ${A[3]} = 180).` }),
  'pp-seat-alt': num(P1.seat, { ideas: ['transversal-angles'], level: 'intermediate', unit: '°', prompt: `The seat line crosses the axle line at B and the reach line at Z. ∠RBT = ${P1.seat}°. Find the angle at Z between the reach line (toward the front) and the seat line (down toward B).`,
    traps: [trap(supplement(P1.seat), 'pair-supp-wrong', 'Alternate interior angles are equal.')],
    hints: H('The seat line is a transversal of ℓ and r.', 'The two angles are alternate interior.', 'Equal.'), solution: `Alternate interior angles with ℓ ∥ r: ${P1.seat}°.` }),
  'pp-prove': choice(`The software measures ∠4 = ${A[4]}° and ∠5 = ${A[5]}°. Which reason shows r ∥ g?`, 'alternate interior angles are equal, so the lines are parallel', [['vertical angles are equal', 'reason-wrong', '∠4 and ∠5 are at different crossings.'], ['same-side interior angles are equal, so the lines are parallel', 'same-side-congruent', 'Same-side interior angles would need to add to 180°.']],
    { ideas: ['prove-parallel'], level: 'intermediate', hints: H('Name the pair ∠4, ∠5.', 'Alternate interior.', 'The converse: equal alternate interior angles → parallel.'), solution: '∠4 and ∠5 are alternate interior and equal, so r ∥ g.' }),
  'pp-not-parallel': choice(`An intern’s draft shows ∠1 = ${h0}° and ∠5 = ${h0 - 1}°. Is the draft’s reach line parallel to the ground?`, 'no', [['yes, close enough', 'close-enough', 'Parallel needs exactly equal angles. 1° off, the lines meet.'], ['can’t tell', 'reason-wrong', 'Corresponding angles decide it.']],
    { ideas: ['prove-parallel'], level: 'advanced', keepOrder: true, hints: H('∠1 and ∠5 are corresponding.', 'For parallel lines they’re equal.', 'Are they?'), solution: `Corresponding angles differ (${h0} ≠ ${h0 - 1}), so the lines aren’t parallel: they meet somewhere.` }),
  'pp-converse-eq': num(ppx, { ideas: ['prove-parallel'], level: 'advanced', prompt: `∠5 = ${A[5]}° and ∠3 = (3x + 25)°. What x makes r ∥ g?`, traps: [trap(equalX(3, 25, 0, A[5]), 'same-side-congruent', 'Same-side interior angles add to 180°; don’t set them equal.')],
    hints: H('∠3 and ∠5 are same-side interior.', 'Parallel needs them to add to 180.', `3x + ${25 + A[5]} = 180.`), solution: `3x + 25 + ${A[5]} = 180, 3x = ${180 - 25 - A[5]}, x = ${S(ppx)} (∠3 = ${S(ppx.mul(3).add(25))}°).` }),
  'pp-perp': num(90, { ideas: ['perpendicular'], level: 'beginner', unit: '°', fig: 'p1', prompt: 'Stack is vertical; reach is horizontal (F3). Find ∠BVH.', traps: [trap(h0, 'perp-guess', 'That’s the head angle. Stack and reach are perpendicular.')],
    hints: H('Vertical meets horizontal.', 'Perpendicular.', 'A right angle.'), solution: 'Perpendicular lines meet at 90°.' }),
  'pp-perp-transfer': choice('Stack ⊥ reach line r, and r ∥ axle line ℓ. So the stack line and ℓ:', 'are perpendicular', [['are parallel', 'perp-parallel-swap', 'It crosses ℓ; it can’t be parallel to it.'], [`meet at ${P1.seat}°`, 'perp-guess', `${P1.seat}° is the seat angle.`]],
    { ideas: ['perpendicular'], level: 'intermediate', hints: H('r and ℓ are parallel.', 'The stack line is a transversal.', 'Corresponding angles: 90° too.'), solution: 'A line perpendicular to one of two parallel lines is perpendicular to the other.' }),
  'pp-perp-distance': choice('The distance between two parallel lines is measured along a perpendicular. Which segment is the distance between the axle line and the reach line?', [nSeg('B', 'V')[0] + ' (the stack)', 'B V with a bar over it (the stack)'],
    [[[nSeg('B', 'H')[0], nSeg('B', 'H')[1]], 'perp-shortest', 'BH is slanted, so it’s longer than the distance.'], [[nSeg('B', 'K')[0] + ' (the down tube)', 'B K with a bar over it (the down tube)'], 'perp-shortest', 'The down tube is slanted.']],
    { ideas: ['perpendicular'], level: 'advanced', fig: 'p1', hints: H('Which one is perpendicular to both?', 'The vertical one.', 'The stack.'), solution: 'BV ⊥ ℓ and BV ⊥ r, so its length is the distance between them.' }),
  'kc-pp-1': num(A[8], { ideas: ['transversal-angles'], level: 'beginner', unit: '°', fig: 'p1-angles', prompt: `r ∥ g and ∠1 = ${A[1]}°. Find ∠8.`, traps: [trap(A[7], 'pair-supp-wrong', 'Alternate exterior angles are equal.')],
    hints: H('∠1 and ∠8 are outside the lines, opposite sides.', 'Alternate exterior.', 'Equal.'), solution: `Alternate exterior angles are equal: ${A[8]}°.` }),
  'kc-pp-2': choice('Which fact lets the chart measure the head angle at the ground or at the top of the head tube?', 'corresponding angles are equal when lines are parallel', [['same-side interior angles are equal', 'same-side-congruent', 'Same-side interior angles add to 180°.'], ['vertical angles are equal', 'reason-wrong', 'Vertical angles are at one crossing.']],
    { ideas: ['prove-parallel', 'transversal-angles'], level: 'intermediate', hints: H('The two places are on different parallel lines.', 'Same position at each crossing.', 'Corresponding.'), solution: '∠1 = ∠5 because r ∥ g and they’re corresponding.' }),
  'kc-pp-3': num(transversalAngles(64)[3], { ideas: ['transversal-angles'], level: 'intermediate', unit: '°', prompt: 'On a draft with head angle 64° (∠5 = 64°) and r ∥ g, find ∠3.', traps: [trap(64, 'same-side-congruent', 'Same-side interior angles add to 180°.')],
    hints: H('Same-side interior.', 'Add to 180.', '180 − 64.'), solution: `${transversalAngles(64)[3]}°.` })
};
export const PAIR_NAMES = ['corresponding', 'alternate interior', 'alternate exterior', 'same-side interior', 'vertical', 'linear pair'];
const wrongPairCode = (rule, name) => (rule === 'congruent' ? (name === 'vertical' ? 'vertical-supp' : 'pair-supp-wrong') : name === 'linear pair' ? 'same-angle' : 'same-side-congruent');
export const TRANSVERSAL_IDS = ['ppx-name', 'ppx-angle', 'ppx-parallel', 'ppx-perp'];
export function transversalPractice(n) {
  const W = transversalSheet(n), [i, j] = W.pair, name = pairName(i, j), rule = pairRule(name), Ang = W.ang, k = W.k, x = linearPairX(k, W.c + W.head, 0, 0);
  const others = PAIR_NAMES.filter(p => p !== name), w1 = others[(n * 7 + i) % others.length], w2 = others.filter(p => p !== w1)[(n * 3 + j) % (others.length - 1)];
  return arrange({
    brief: `New transversal sheet: a fictional draft with head angle ${W.head}° (so ∠5 = ${W.head}°), r ∥ g, and seat angle ${W.seat}°.`,
    sheet: W,
    'ppx-name': choice(`∠${i} and ∠${j}: what kind of pair?`, name, [w1, w2].map(w => [w, 'pair-name', 'Check where each angle sits: which crossing, which side of the transversal, and between the lines or outside.']),
      { ideas: ['transversal-angles'], level: 'beginner', fig: 'p1-angles', hints: H('Are they at the same crossing?', 'Between the lines, or outside? Same side of the steering axis, or opposite?', 'Same position at each crossing: corresponding. Between, opposite sides: alternate interior.'), solution: `∠${i} and ∠${j} are ${name} angles.` }),
    'ppx-angle': num(Ang[j], { ideas: ['transversal-angles'], level: 'intermediate', unit: '°', fig: 'p1-angles', prompt: `r ∥ g and ∠${i} = ${Ang[i]}°. Find ∠${j}.`, traps: [trap(rule === 'congruent' ? supplement(Ang[i]) : Ang[i], wrongPairCode(rule, name), rule === 'congruent' ? `${name[0].toUpperCase() + name.slice(1)} angles are equal here, not supplementary.` : `These add to 180°; they aren’t equal.`)],
      hints: H(`Name the pair: ∠${i} and ∠${j}.`, `They’re ${name} angles.`, rule === 'congruent' ? 'Equal.' : 'They add to 180°.'), solution: `${name[0].toUpperCase() + name.slice(1)} angles are ${rule === 'congruent' ? 'equal' : 'supplementary'}: ∠${j} = ${Ang[j]}°.` }),
    'ppx-parallel': num(x, { ideas: ['prove-parallel'], level: 'advanced', prompt: `∠5 = ${W.head}° and ∠3 = (${k}x${plus(W.c)})°. What x makes r ∥ g?`, traps: [trap(equalX(k, W.c, 0, W.head), 'same-side-congruent', 'Same-side interior angles add to 180°; don’t set them equal.')],
      hints: H('∠3 and ∠5 are same-side interior.', 'Parallel needs them to add to 180.', `${k}x${plus(W.c + W.head)} = 180.`), solution: `${k}x${plus(W.c)} + ${W.head} = 180, so ${k}x = ${180 - W.c - W.head} and x = ${S(x)}.` }),
    'ppx-perp': num(complement(W.seat), { ideas: ['perpendicular'], level: 'intermediate', unit: '°', prompt: `The seat angle is ${W.seat}°. The stack is perpendicular to the axle line. What’s the angle between the seat line and the stack?`, traps: [trap(supplement(W.seat), 'supplement-for-complement', 'The stack is at 90°: use 90, not 180.')],
      hints: H('The stack meets the axle line at 90°.', 'The seat angle and the angle to the stack make up that 90°.', `90 − ${W.seat}.`), solution: `90 − ${W.seat} = ${complement(W.seat)}°.` })
  }, 'v' + n);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'plane', n: 1, title: 'Points, Lines, and Planes', short: 'Points, Lines, and Planes', minutes: '30', focus: 'Points, Lines, and Planes', badge: 'Points, Lines, and Planes', blurb: 'Label everything: name every point, line, ray, segment and plane in the P1 drawing, and find where they meet.', graded: Object.keys(L1) },
  { id: 'chart', n: 2, title: 'Segments and Angles', short: 'Segments and Angles', minutes: '30', focus: 'Segments and Angles', badge: 'Segments and Angles', blurb: 'Work out the wheelbase and trail from their parts, then measure and classify the frame’s angles.', graded: Object.keys(L2) },
  { id: 'angles', n: 3, title: 'Angle Relationships', short: 'Angle Relationships', minutes: '30', focus: 'Angle Relationships', badge: 'Angle Relationships', blurb: 'Slacken the head angle and follow every angle around the steering axis: supplements, complements and vertical angles.', graded: Object.keys(L3) },
  { id: 'parallel', n: 4, title: 'Parallel and Perpendicular Lines', short: 'Parallel and Perpendicular Lines', minutes: '30', focus: 'Parallel and Perpendicular Lines', badge: 'Parallel and Perpendicular Lines', blurb: 'Is the reach line really parallel to the ground? Prove it with the angles the steering axis makes.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  plane: { ids: PLANE_IDS, questions: planePractice, button: 'New drawing sheet', note: 'Every point relettered.' },
  chart: { ids: CHART_IDS, questions: chartPractice, button: 'New chart sheet', note: 'A new fictional bike.' },
  angles: { ids: ANGLE_IDS, questions: anglePractice, button: 'New angle sheet', note: 'New head and seat angles.' },
  parallel: { ids: TRANSVERSAL_IDS, questions: transversalPractice, button: 'New transversal sheet', note: 'A new pair, a new equation.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-name', 'f-intersect', 'f-postulate', 'f-segment', 'f-classify', 'f-angle-add', 'f-supp', 'f-vertical', 'f-eq', 'f-transversal', 'f-parallel', 'f-perp'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILL = { 'f-name': 'name-figures', 'f-intersect': 'intersections', 'f-postulate': 'postulates', 'f-segment': 'segment-addition', 'f-classify': 'measure-angles', 'f-angle-add': 'angle-addition',
  'f-supp': 'complementary-supplementary', 'f-vertical': 'vertical-angles', 'f-eq': 'solve-angle-equations', 'f-transversal': 'transversal-angles', 'f-parallel': 'prove-parallel', 'f-perp': 'perpendicular' };
const NAME_Q = {
  segment: ['the rear-centre, which runs from R to B and stops at both ends', { line: ['segment-line', 'A line has no ends, but this stops at R and B.'], ray: ['ray-line', 'A ray has only one endpoint; this has two.'] }],
  line: ['the axle line through R, B and F, which goes on forever both ways', { segment: ['segment-line', 'A segment stops at both ends; this goes on forever.'], ray: ['ray-line', 'A ray goes on forever one way only.'] }],
  ray: ['a direction that starts at B and goes on forever through F', { line: ['ray-line', 'A line goes both ways; this starts at B.'], segment: ['ray-line', 'A segment stops; this goes on forever through F.'] }],
  ground: ['the ground line through Q and S, which goes on forever both ways', { segment: ['segment-line', 'A segment stops at both ends; the ground line goes on forever.'], ray: ['ray-line', 'A ray goes on forever one way only.'] }]
};
// Which figure each round names (A7: a part that stops at both ends / the axle line / a direction from B through F / the ground line through Q and S).
const NAME_FIG = { A: 'segment', B: 'line', C: 'ray', D: 'ground' };
const INTER = {
  planes: ['the frame plane and the ground plane', 'in a line'], 'axis-ground': ['the steering axis and the ground line', 'in one point'],
  'axle-plane': ['the rear axle and the frame plane', 'in one point'], 'parallel-lines': ['the axle line and the ground line (both horizontal)', 'in no point: they don’t meet']
};
const INTER_OPTS = ['in a line', 'in one point', 'in no point: they don’t meet'];
const POST = {
  'two-points': ['Through R and F, how many lines are there?', 'exactly one line', [['two lines', 'postulate-count'], ['infinitely many lines', 'postulate-count']], 'Through any two points there is exactly one line.'],
  'three-points': ['R, B and H aren’t on one line. How many planes contain all three?', 'exactly one plane', [['infinitely many planes', 'collinear-plane'], ['none', 'collinear-plane']], 'Three points not on one line fix exactly one plane.'],
  collinear: ['R, B and F are collinear. How many planes contain all three?', 'infinitely many planes', [['exactly one plane', 'collinear-plane'], ['none', 'collinear-plane']], 'Collinear points don’t fix a plane: infinitely many planes contain the line through them.'],
  'line-in-plane': ['H and B are both in the frame plane 𝒫. What can you say about line ↔HB?', 'the whole line lies in 𝒫', [['it crosses 𝒫 at one point', 'line-in-plane'], ['it may leave 𝒫', 'line-in-plane']], 'If two points lie in a plane, the whole line through them lies in it.']
};
const POST_FB = { 'postulate-count': 'Exactly one line passes through two points.', 'collinear-plane': 'Three points fix one plane only if they’re not on one line.', 'line-in-plane': 'If two points are in a plane, the whole line through them is too.' };
export function finalQuestions(roundNo) {
  const R = round(ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]), d = R.d, ideas = id => [FINAL_SKILL[id]];
  const NQ = NAME_Q[NAME_FIG[R.id]], answerKind = R.name;
  const IN = INTER[R.inter], PO = POST[R.post];
  const seg = {
    sum: [`RB = ${R.rc} mm and BF = ${R.fc} mm, with B between R and F. Find RF.`, d.wheelbase, [trap(R.fc - R.rc, 'segment-subtract', 'B is between R and F, so add the parts.')], 'RB + BF = RF.', `${R.rc} + ${R.fc} = ${d.wheelbase} mm.`],
    'part-fc': [`RF = ${d.wheelbase} mm and RB = ${R.rc} mm. Find BF.`, R.fc, [trap(d.wheelbase + R.rc, 'segment-add-wrong', 'You know the whole: subtract the part.')], 'BF = RF − RB.', `${d.wheelbase} − ${R.rc} = ${R.fc} mm.`],
    trail: [`PQ = ${d.wheelbase} mm and PS = ${d.groundPS} mm, with Q between P and S. Find the trail QS.`, R.trail, [trap(d.groundPS, 'segment-part', 'That’s PS. Trail is the part from Q to S.')], 'QS = PS − PQ.', `${d.groundPS} − ${d.wheelbase} = ${R.trail} mm.`],
    'part-rc': [`RF = ${d.wheelbase} mm and BF = ${R.fc} mm. Find RB.`, R.rc, [trap(d.wheelbase + R.fc, 'segment-add-wrong', 'You know the whole: subtract the part.')], 'RB = RF − BF.', `${d.wheelbase} − ${R.fc} = ${R.rc} mm.`]
  }[R.ask];
  const cls = CLASSIFY[R.cls](R), kind = angleKind(cls);
  const [p, c1, q2, c2] = R.eq, [k, c] = R.par, tn = R.trans, tAns = d.ang[tn], tName = pairName(tn, 5), tRule = pairRule(tName);
  return arrange({
    brief: `Round ${R.id}: Prototype ${R.bike} (fictional), with head angle ${R.head}°, seat angle ${R.seat}°, rear-centre ${R.rc} mm, front-centre ${R.fc} mm, trail ${R.trail} mm and a ${R.down}° down tube. Same letters as the P1 drawing.`,
    round: R,
    'f-name': choice(`On the ${R.bike} drawing, what kind of figure is ${NQ[0]}?`, 'a ' + answerKind, Object.entries(NQ[1]).map(([kk, [code, fb]]) => ['a ' + kk, code, fb]),
      { ideas: ideas('f-name'), level: 'beginner', keepOrder: true, hints: H('How many endpoints does it have?', 'A segment has two, a ray one, a line none.', answerKind === 'segment' ? 'It stops at both ends.' : answerKind === 'ray' ? 'It starts at one point and never stops.' : 'It never stops, either way.'), solution: `It has ${answerKind === 'segment' ? 'two endpoints' : answerKind === 'ray' ? 'one endpoint' : 'no endpoints'}: a ${answerKind}.` }),
    'f-intersect': choice(`Where do ${IN[0]} meet?`, IN[1], INTER_OPTS.filter(o => o !== IN[1]).map(o => [o, 'intersection-dim', 'Two lines meet in a point; two planes in a line; a line through a plane in a point; parallel lines never meet.']),
      { ideas: ideas('f-intersect'), level: 'intermediate', keepOrder: true, hints: H('Lines, planes, or one of each?', R.inter === 'parallel-lines' ? 'Both are horizontal (A3).' : R.inter === 'planes' ? 'Two planes.' : 'They cross.', 'Two lines: a point. Two planes: a line. Parallel: none.'),
        solution: { planes: 'Two planes that meet, meet in a line: g.', 'axis-ground': 'Two crossing lines meet in one point: S.', 'axle-plane': 'A line through a plane meets it in one point: R.', 'parallel-lines': 'Parallel lines never meet.' }[R.inter] }),
    'f-postulate': choice(PO[0], PO[1], PO[2].map(([t, code]) => [t, code, POST_FB[code]]),
      { ideas: ideas('f-postulate'), level: 'intermediate', hints: H('Which postulate is this?', R.post === 'collinear' ? 'Are the points on one line?' : R.post === 'three-points' ? 'Are the points on one line?' : R.post === 'two-points' ? 'Try drawing two straight lines through two dots.' : 'A plane is flat and goes on forever.', PO[3]), solution: PO[3] }),
    'f-segment': num(seg[1], { ideas: ideas('f-segment'), level: 'intermediate', unit: 'mm', prompt: seg[0], traps: seg[2], hints: H('The point is between the other two.', seg[3], 'Add or subtract.'), solution: seg[4] }),
    'f-classify': choice(`Classify ${CLS_NAME[R.cls]}, which measures ${cls}°.`, kind, classifyOpts(kind), { ideas: ideas('f-classify'), level: 'beginner', keepOrder: true, hints: H('Compare with 90° and 180°.', `${cls}° is ${cls < 90 ? 'less than 90°' : cls === 90 ? 'exactly 90°' : cls < 180 ? 'between 90° and 180°' : 'exactly 180°'}.`, 'Acute < 90°, right = 90°, obtuse between, straight = 180°.'), solution: `${cls}°: ${kind}.` }),
    'f-angle-add': num(d.seatDown, { ideas: ideas('f-angle-add'), level: 'intermediate', unit: '°', prompt: `∠TBF = ${d.seatFront}° and ∠KBF = ${R.down}°. Ray BK is inside ∠TBF. Find ∠TBK.`, traps: [trap(d.seatFront + R.down, 'angle-add-wrong', `${d.seatFront}° is the whole; subtract the part.`)],
      hints: H('∠TBK + ∠KBF = ∠TBF.', `∠TBK = ${d.seatFront} − ${R.down}.`, 'Subtract.'), solution: `${d.seatFront} − ${R.down} = ${d.seatDown}°.` }),
    'f-supp': num(d.headSupp, { ideas: ideas('f-supp'), level: 'beginner', unit: '°', prompt: `The head angle ∠PSH is ${R.head}°. Find ∠HSG.`, traps: [trap(d.headComp, 'complement-for-supplement', 'A linear pair adds to 180°, not 90°.')],
      hints: H('∠PSH and ∠HSG are a linear pair.', 'They add to 180°.', `180 − ${R.head}.`), solution: `180 − ${R.head} = ${d.headSupp}°.` }),
    'f-vertical': num(R.head, { ideas: ideas('f-vertical'), level: 'beginner', unit: '°', prompt: `The head angle ∠PSH is ${R.head}°. Find ∠GSU.`, traps: [trap(d.headSupp, 'vertical-supp', 'That’s the angle beside it. The opposite angle is equal.')],
      hints: H('∠GSU is opposite ∠PSH.', 'Vertical angles are equal.', `${R.head}°.`), solution: `Vertical angles: ∠GSU = ${R.head}°.` }),
    'f-eq': num(R.x, { ideas: ideas('f-eq'), level: 'intermediate', prompt: `∠PSH = (${p}x${plus(c1)})° and ∠HSG = (${q2}x${plus(c2)})°. Find x.`, traps: [trap(equalX(p, c1, q2, c2), 'vertical-for-linear', 'These aren’t equal: they’re a linear pair, so they add to 180.')],
      hints: H('A linear pair adds to 180.', `${p + q2}x + ${c1 + c2} = 180.`, `${p + q2}x = ${180 - c1 - c2}.`), solution: `${p + q2}x + ${c1 + c2} = 180, x = ${S(R.x)}; ∠PSH = ${S(R.x.mul(p).add(c1))}°, ∠HSG = ${S(R.x.mul(q2).add(c2))}°.` }),
    'f-transversal': num(tAns, { ideas: ideas('f-transversal'), level: 'intermediate', unit: '°', fig: 'p1-angles', prompt: `r ∥ g and ∠5 = ${R.head}°. Find ∠${tn}.`, traps: [trap(supplement(tAns), 'pair-supp-wrong', tRule === 'congruent' ? 'This pair is equal when the lines are parallel.' : 'Check the pair: name it first, then decide equal or supplementary.')],
      hints: tName === 'none'
        ? H(`∠${tn} and ∠5 aren’t a named pair: go through ∠${tn + 4}.`, `∠${tn} corresponds to ∠${tn + 4}, so they’re equal.`, `∠${tn + 4} and ∠5 are ${pairName(tn + 4, 5) === 'vertical' ? `vertical angles: ${R.head}°` : `a linear pair: 180 − ${R.head}`}.`)
        : H(`Name the pair ∠${tn} and ∠5.`, `They’re ${tName} angles.`, tRule === 'congruent' ? 'Equal.' : `180 − ${R.head}.`),
      solution: tName === 'none'
        ? `∠${tn} = ∠${tn + 4} (corresponding) = ${pairName(tn + 4, 5) === 'vertical' ? R.head : `180 − ${R.head}`} = ${tAns}°.`
        : `∠${tn} and ∠5 are ${tName} angles, and ∠${tn} = ${tAns}°.` }),
    'f-parallel': num(R.xp, { ideas: ideas('f-parallel'), level: 'advanced', prompt: `∠5 = ${R.head}° and ∠3 = (${k}x${plus(c)})°. What x makes r ∥ g?`, traps: [trap(equalX(k, c, 0, R.head), 'same-side-congruent', 'Same-side interior angles add to 180°; don’t set them equal.')],
      hints: H('∠3 and ∠5 are same-side interior.', 'Parallel needs them to add to 180.', `${k}x${plus(c + R.head)} = 180.`), solution: `${k}x${plus(c)} + ${R.head} = 180, ${k}x = ${180 - c - R.head}, x = ${S(R.xp)}.` }),
    'f-perp': num(d.seatComp, { ideas: ideas('f-perp'), level: 'intermediate', unit: '°', prompt: `Seat angle ${R.seat}°. The stack is perpendicular to the axle line. What’s the angle between the seat line and the stack?`, traps: [trap(d.seatFront, 'supplement-for-complement', 'The stack is at 90°: use 90, not 180.')],
      hints: H('The stack meets the axle line at 90°.', 'Complementary.', `90 − ${R.seat}.`), solution: `90 − ${R.seat} = ${d.seatComp}°.` })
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
export { P1, M0 };

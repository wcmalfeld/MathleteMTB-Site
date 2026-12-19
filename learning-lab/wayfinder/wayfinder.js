// Wayfinder: Sign the Basin Loop (Mathlete MTB, Geometry, Unit 4:
// Quadrilaterals and Polygons). The student designs the sign set for a
// fictional mountain-bike trail network, the Basin Loop: sort every sign into
// the quadrilateral family and use trapezoid and kite properties, prove the
// slash marker is a parallelogram on the design grid, check the blanks by
// their diagonals, cut a STOP octagon from a square and find its area, and
// ride the loop on the map to find the angle sums, then pass the final and
// print the sign schedule.
//
//   import { mount } from './wayfinder.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: wayfinder:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the five Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions, roots and polygon facts (frac.js, triangles.js,
// polygons.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { an, An, NETWORK, SIGNS, OCT, TRAP, SLASH, SLASH_FACTS as SF, DIAMOND, PLAQUE, LOOP, REFS, CAREERS, SIGN_FACTS, PLACEMENT_FACTS, SYMBOL_FACTS, FICTION_NOTE, GUIDANCE_NOTE, RATING_NOTE, AFFILIATION_NOTE, CLASSROOM_NOTE, TRAPEZOID_NOTE, RT, AB, S, r2, pt, interiorSum } from './logic/model.js';
import { signFigure, signTable, symbolsFigure, trapFigure, trapTable, kiteFigure, slashFigure, rectFigure, rhombusFigure, diamondFigure, octagonFigure, yieldFigure, kioskFigure, loopFigure,
  shapeSorter, trapStretcher, gridBuilder, diagonalTester, cornerCutter, polygonFan, loopWalker, notes, voice } from './components/labs.js';
import { openingArt, signSchedule } from './components/sheet.js';
import { photo, photoCredits, PHOTO_NOTE } from './components/photos.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'wayfinder';

let MISSION_LIST = [];
const T = SIGNS.isoTrap;
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// Each question's figure: the drawing it needs, with the asked-for value shown as "?" (never the answer).
const FIGS = {
  'qp-kite-name': () => kiteFigure({ diagonals: false }), 'qp-kite-diagonals': () => kiteFigure(), 'qp-kite-area': () => kiteFigure(),
  'qp-trap-midsegment': () => trapFigure({ unknown: 'mid' }), 'qp-trap-angles': () => trapFigure({ unknown: 'angles', mid: false }), 'qp-trap-diagonal': () => trapFigure({ diag: true, unknown: 'diag', mid: false }),
  'pg-props-sides': () => slashFigure(), 'pg-props-angles': () => slashFigure(), 'pg-diagonals': () => slashFigure({ diagonals: true }), 'pg-coord-slope': () => slashFigure(), 'pg-coord-midpoint': () => slashFigure(),
  'pg-coord-fourth': () => slashFigure({ hideS: true }), 'pg-coord-check': () => slashFigure({ draft: true }), 'pg-area': () => slashFigure(),
  'rr-plaque-diag': () => rectFigure(SIGNS.plaque.w, SIGNS.plaque.h, { unknown: true }), 'rr-board-diag': () => rectFigure(SIGNS.board.w, SIGNS.board.h, { unknown: true }),
  'rr-diamond-height': () => diamondFigure({ unknown: true }), 'rr-rhombus-side': () => rhombusFigure({ unknown: true }), 'rr-rhombus-area': () => rhombusFigure(),
  'rp-corner': () => octagonFigure({ unknown: true }), 'rp-side': () => octagonFigure({ unknown: true }), 'rp-yield-area': () => yieldFigure(), 'rp-hex-area': () => kioskFigure(),
  'ie-missing': () => loopFigure({ hide: 4 }), 'ie-turns': () => loopFigure({ turns: true, hide: 4, hideTurn: 4 })
};
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id], fig = !o.def && FIGS[id];
  return ctx.q(id, { ...o, def: fig ? { ...def, figure: fig } : def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para('Three questions on this lesson. Hints are there if you need them.'), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Unit 3 recaps link to Panel Point (spec A3).
const RECAP = { trapezoid: ['special', '45-45-90 triangles'], properties: ['congruence', 'congruent triangles (ASA)'], square: ['special', 'the 45-45-90 diagonal'], area: ['special', '30-60-90 triangles'] };
const wb = (ctx, key) => {
  const box = workbench(ctx, voiceAll(WORKBENCH[key])), r = RECAP[key];
  return r ? el('div', null, box, el('p', { class: 'ls-small wf-recap' }, 'Recap from Unit 3: ', el('a', { href: '../panel-point/#' + r[0] }, 'Triangles, ' + r[1]), '.')) : box;
};
// Worked examples and workbench text: √ ∠ ² heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));

// ================================================================ Lesson 1: Sorting the Sign Shapes
function quadsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'wf-q-1', 'Lesson 1 · properties of quadrilaterals', 'Sort the sign set', objectives(ctx, ['Classify quadrilaterals by their sides, angles and parallel sides', 'Use the quadrilateral family tree', 'Use the properties of trapezoids and kites']),
      Pa(HOOKS.quads), photo('trailhead'), signFigure(), signTable(), el('p', { class: 'ls-small wf-facts' }, voice(SIGN_FACTS)), notes(CLASSROOM_NOTE, TRAPEZOID_NOTE), wb(ctx, 'family')),
    act(ctx, 'wf-q-2', 'Activity', 'The shape sorter', el('p', { class: 'ls-small wf-facts' }, voice(SYMBOL_FACTS)), symbolsFigure(), notes(RATING_NOTE),
      predict(ctx, 'same', { prompt: 'The blue square and the black diamond: same shape, or different?', options: [{ id: 'same', text: 'Same', right: true }, { id: 'different', text: 'Different', right: false }, { id: 'size', text: 'Depends on the size', right: false }],
        reveal: () => [sim('Shape sorter', shapeSorter(ctx)), ctx.note('key', 'turning doesn’t change a shape', 'The black diamond is the blue square turned 45°: four equal sides and four right angles. Both sit in square, rectangle, rhombus and parallelogram.'),
          Qs(ctx, ['qp-diamond-name', 'qp-plaque-name', 'qp-trap-name', 'qp-kite-name', 'qp-hierarchy-tf', 'qp-hierarchy-props'])] })),
    act(ctx, 'wf-q-3', 'Worked example', 'The isosceles guide sign', wb(ctx, 'trapezoid'),
      explain('Worked example: the guide sign', [`Its bases are ${T.bottom} and ${T.top} in and its height ${T.height} in. Each overhang is (${T.bottom} − ${T.top}) ÷ 2 = ${TRAP.overhang}, so each leg is the hypotenuse of ${an(TRAP.overhang)} ${TRAP.overhang}-${T.height} right triangle: ${RT(TRAP.leg)} in.`,
        `The base angles are ${TRAP.base}° (a 45-45-90 triangle), and the top angles are 180 − ${TRAP.base} = ${TRAP.top}°.`, `The midsegment is (${T.bottom} + ${T.top}) ÷ 2 = ${S(TRAP.mid)} in, and the area is ${S(TRAP.mid)} × ${T.height} = ${S(TRAP.area)} in².`], `The sign’s lettering line, halfway up, is ${S(TRAP.mid)} in long.`),
      trapFigure(), trapTable(), sim('Trapezoid stretcher', trapStretcher(ctx)), Qs(ctx, ['qp-trap-midsegment', 'qp-trap-angles', 'qp-trap-diagonal'])),
    act(ctx, 'wf-q-4', 'Kites', 'The arrow marker', wb(ctx, 'kite'), Qs(ctx, ['qp-kite-diagonals', 'qp-kite-area', 'qp-algebra-iso']),
      writtenResponse(ctx, 'qp-why', { prompt: 'The blue square and the black diamond: are they the same shape? Use the family tree to explain. (Saved for your tutor and printed on your Unit 4 Report.)', sample: 'Yes. Both have four equal sides and four right angles, so both are squares, and so also rhombuses, rectangles and parallelograms. The diamond is the square turned 45°.' })),
    kc(ctx, 'wf-q-5', ['kc-qp-1', 'kc-qp-2', 'kc-qp-3']),
    act(ctx, 'wf-q-6', 'Independent practice', 'New sign blanks', practiceBox()),
    badgeNote(ctx, 'quads')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Slash Marker
function parallelogramsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'wf-p-1', 'Lesson 2 · parallelograms', 'Prove it’s a parallelogram', objectives(ctx, ['Use the properties of parallelograms', 'Prove a quadrilateral is a parallelogram', 'Use slopes and midpoints on the coordinate grid']),
      Pa(HOOKS.parallelograms), wb(ctx, 'properties'), Qs(ctx, ['pg-props-sides', 'pg-props-angles', 'pg-diagonals', 'pg-algebra-angles', 'pg-algebra-sides'])),
    act(ctx, 'wf-p-2', 'Proving', 'Which facts are enough?', wb(ctx, 'proving'), Qs(ctx, ['pg-prove-choice', 'pg-prove-tick'])),
    act(ctx, 'wf-p-3', 'Worked example', 'The slash marker on the grid', wb(ctx, 'grid'),
      explain('Worked example: the slash marker', [`P${pt(SLASH.P)}, Q${pt(SLASH.Q)}, R${pt(SLASH.R)}, S${pt(SLASH.S)}. Slopes: PQ and SR are both 0; QR and PS are both 4/4 = ${S(SF.slopeQR)}. Both pairs are parallel, so PQRS is a parallelogram.`,
        `Check with the diagonals: the midpoint of PR is ${pt(SF.midPR)} and the midpoint of QS is ${pt(SF.midQS)}, so the diagonals bisect each other.`, `PQ = ${S(SF.PQ.coef)} and PS = √(16 + 16) = ${RT(SF.QR)}. The height is ${SF.height}, so the area is ${SF.area} in².`], 'Two tests, one answer: the sign shop can cut it.'),
      slashFigure({ diagonals: true }),
      predict(ctx, 'draft', { prompt: 'The draft slash marker has S at (4, 5). Parallelogram or not?', options: [{ id: 'yes', text: 'Yes', right: false }, { id: 'no', text: 'No', right: true }, { id: 'cant', text: 'Can’t tell from a grid', right: false }],
        reveal: () => [sim('Grid builder', gridBuilder(ctx)), ctx.note('key', 'the midpoints decide', 'The diagonal midpoints match exactly when the shape is a parallelogram. The draft’s are (5, 2) and (5, 2.5).'),
          Qs(ctx, ['pg-coord-slope', 'pg-coord-midpoint', 'pg-coord-fourth', 'pg-coord-check', 'pg-area'])] })),
    kc(ctx, 'wf-p-4', ['kc-pg-1', 'kc-pg-2', 'kc-pg-3']),
    act(ctx, 'wf-p-5', 'Independent practice', 'New marker drafts', practiceBox()),
    badgeNote(ctx, 'parallelograms')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Square and True
function rectanglesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'wf-r-1', 'Lesson 3 · rectangles and rhombuses', 'One tape, two measurements', objectives(ctx, ['Use the properties of rectangles', 'Use the properties of rhombuses', 'Use the properties of squares']),
      Pa(HOOKS.rectangles), photo('crossing'), wb(ctx, 'rectangle'),
      explain('Worked example: the Trail Crossing plaque', [`Its diagonal is √(${SIGNS.plaque.w}² + ${SIGNS.plaque.h}²) = √${SIGNS.plaque.w ** 2 + SIGNS.plaque.h ** 2} = ${RT(PLAQUE.diag)} in.`, `A true blank has both diagonals at ${r2(PLAQUE.diag.value).toFixed(2)} in. If one is 21.5 and the other 21.8, the corners aren’t square, even if the opposite sides measure ${SIGNS.plaque.w} and ${SIGNS.plaque.h}.`], 'One tape, two measurements.'),
      Qs(ctx, ['rr-plaque-diag', 'rr-board-diag', 'rr-rect-half', 'rr-blank-check', 'rr-rect-algebra'])),
    act(ctx, 'wf-r-2', 'Activity', 'The diagonal tester', wb(ctx, 'square'), diamondFigure(), notes(RATING_NOTE),
      predict(ctx, 'tall', { prompt: `Hung on its point, the ${DIAMOND.side} in diamond is:`, options: [{ id: 'taller', text: `taller than ${DIAMOND.side} in`, right: true }, { id: 'exact', text: `exactly ${DIAMOND.side} in`, right: false }, { id: 'shorter', text: 'shorter', right: false }],
        reveal: () => [sim('Diagonal tester', diagonalTester(ctx)), ctx.note('key', 'on its point', `On its point, a square stands a diagonal tall: ${RT(DIAMOND.diag)} in.`),
          Qs(ctx, ['rr-diamond-diag']), el('p', { class: 'ls-small wf-facts' }, voice(PLACEMENT_FACTS)), notes(GUIDANCE_NOTE), Qs(ctx, ['rr-diamond-height', 'rr-diamond-props'])] })),
    act(ctx, 'wf-r-3', 'Rhombuses', 'The rhombus marker', wb(ctx, 'rhombus'), Qs(ctx, ['rr-rhombus-side', 'rr-rhombus-area', 'rr-rhombus-angle', 'rr-square-check'])),
    kc(ctx, 'wf-r-4', ['kc-rr-1', 'kc-rr-2', 'kc-rr-3']),
    act(ctx, 'wf-r-5', 'Independent practice', 'New blanks', practiceBox()),
    badgeNote(ctx, 'rectangles')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The STOP Octagon
function regularPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'wf-g-1', 'Lesson 4 · regular polygons', 'Cut a STOP sign from a square', objectives(ctx, ['Name polygons and tell when one is regular', 'Find the angles of a regular polygon', 'Find the area of a regular polygon']),
      Pa(HOOKS.regular), photo('stop'), wb(ctx, 'names'), Qs(ctx, ['rp-name', 'rp-regular']), wb(ctx, 'angles'), sim('Polygon fan', polygonFan(ctx)), Qs(ctx, ['rp-interior', 'rp-central'])),
    act(ctx, 'wf-g-2', 'Worked example', 'The corner cutter', wb(ctx, 'area'),
      predict(ctx, 'thirds', { prompt: `To make an octagon from ${an(OCT.width)} ${OCT.width} in square, do you cut 6 in corners (thirds)?`, options: [{ id: 'yes', text: 'Yes', right: false }, { id: 'less', text: 'Less than 6', right: true }, { id: 'more', text: 'More than 6', right: false }],
        reveal: () => [explain('Worked example: the STOP octagon', [`Cut corners with legs x, so each cut edge is x√2, and 2x + x√2 = ${OCT.width}. That gives x = ${AB(OCT.corner)} in and the side s ≈ ${r2(OCT.side.value).toFixed(2)} in. Thirds (6 in) would leave a 6 in flat and ${an(r2(6 * Math.SQRT2).toFixed(2))} ${r2(6 * Math.SQRT2).toFixed(2)} in cut, so the sides wouldn’t be equal.`,
          `The apothem is ${OCT.apothem} in, and the area is ½ × ${r2(OCT.perimeter.value).toFixed(2)} × ${OCT.apothem} ≈ ${r2(OCT.area.value).toFixed(2)} in².`, `Check: ${OCT.width ** 2} − 4 × ½ × ${r2(OCT.corner.value).toFixed(2)}² ≈ ${r2(OCT.area.value).toFixed(2)}.`, `Each interior angle is 6 × 180 ÷ 8 = ${S(OCT.interior)}°.`], 'The sign shop cuts 5.27 in corners, not 6.'),
          sim('Corner cutter', cornerCutter(ctx)), Qs(ctx, ['rp-corner', 'rp-side', 'rp-apothem', 'rp-area', 'rp-area-check'])] })),
    act(ctx, 'wf-g-3', 'Other regular signs', 'The YIELD triangle and the kiosk roof', photo('courtesy'), Qs(ctx, ['rp-yield-area', 'rp-hex-area'])),
    kc(ctx, 'wf-g-4', ['kc-rp-1', 'kc-rp-2', 'kc-rp-3']),
    act(ctx, 'wf-g-5', 'Independent practice', 'New sign faces', practiceBox()),
    badgeNote(ctx, 'regular')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Closing the Loop
function anglesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const given = LOOP.corners.slice(0, 4), got = given.reduce((s, v) => s + v, 0);
  const out = [
    act(ctx, 'wf-a-1', 'Lesson 5 · interior and exterior angles', 'Ride it on the map', objectives(ctx, ['Find the interior angle sum of a polygon', 'Use the exterior angle sum', 'Find the number of sides from an angle']),
      Pa(HOOKS.angles), photo('map'), wb(ctx, 'interior'),
      explain('Worked example: the loop', [`A pentagon’s interior angles add to (5 − 2) × 180 = ${interiorSum(5)}°. Four corners read ${given.join('°, ')}°, so the fifth is ${interiorSum(5)} − ${got} = ${LOOP.corners[4]}°.`, `The turns are ${LOOP.turns.join('°, ')}°, which add to 360°.`], 'Every turn is to the right, and the rider ends up facing the way they started.'),
      loopFigure({ turns: true }), Qs(ctx, ['ie-sum-pent', 'ie-sum-hex', 'ie-missing'])),
    act(ctx, 'wf-a-2', 'Activity', 'The loop walker', wb(ctx, 'exterior'),
      predict(ctx, 'nine', { prompt: 'A loop with 9 corners: do its turns add to', options: [{ id: 'more', text: 'more than 360°', right: false }, { id: 'exact', text: 'exactly 360°', right: true }, { id: 'less', text: 'less than 360°', right: false }],
        reveal: () => [sim('Loop walker', loopWalker(ctx)), ctx.note('key', 'one full turn', 'However many corners, a rider who goes once round turns through 360°.'), Qs(ctx, ['ie-turns', 'ie-turn-from-int', 'ie-regular-ext'])] })),
    act(ctx, 'wf-a-3', 'Finding n', 'How many sides?', wb(ctx, 'findn'), Qs(ctx, ['ie-find-n-ext', 'ie-find-n-int', 'ie-impossible', 'ie-algebra', 'ie-sum-n']), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'wf-a-4', ['kc-ie-1', 'kc-ie-2', 'kc-ie-3']),
    act(ctx, 'wf-a-5', 'Independent practice', 'New loops', practiceBox()),
    badgeNote(ctx, 'angles')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  quads: [['wf-q-1', 'The sign set'], ['wf-q-2', 'Shape sorter'], ['wf-q-3', 'The guide sign'], ['wf-q-4', 'The arrow marker'], ['wf-q-5', 'Knowledge check'], ['wf-q-6', 'Independent practice']],
  parallelograms: [['wf-p-1', 'Properties'], ['wf-p-2', 'Proving'], ['wf-p-3', 'Grid builder'], ['wf-p-4', 'Knowledge check'], ['wf-p-5', 'Independent practice']],
  rectangles: [['wf-r-1', 'Rectangles'], ['wf-r-2', 'Diagonal tester'], ['wf-r-3', 'Rhombuses'], ['wf-r-4', 'Knowledge check'], ['wf-r-5', 'Independent practice']],
  regular: [['wf-g-1', 'Names and angles'], ['wf-g-2', 'Corner cutter'], ['wf-g-3', 'YIELD and the kiosk'], ['wf-g-4', 'Knowledge check'], ['wf-g-5', 'Independent practice']],
  angles: [['wf-a-1', 'Interior sum'], ['wf-a-2', 'Loop walker'], ['wf-a-3', 'Finding n'], ['wf-a-4', 'Knowledge check'], ['wf-a-5', 'Independent practice']]
};
const WRITTEN = { 'qp-why': 'Are the blue square and the black diamond the same shape? (Mission 1)' };
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  quads: 'A rider reads a sign’s shape before its words. Your first job: sort every Basin Loop sign into the quadrilateral family, and find out why the blue square and the black diamond are really the same shape.',
  parallelograms: 'The network’s slash marker leans like a fast line through a corner. Prove it’s a true parallelogram before the sign shop cuts 200 of them.',
  rectangles: 'The sign shop sent the first blanks. A plaque blank that’s slightly out of square is a wasted blank. Check every blank with a tape, and work out why the warning diamond is a square.',
  regular: 'Where the Basin Loop meets the road, riders need a STOP sign, and only an octagon will do. Cut one from an 18 in square and find its area.',
  angles: 'The trailhead map shows the Basin Loop as five straight legs. Ride it on the map: every turn is to the right, and you end up facing the way you started.'
};
const PAGES = { quads: quadsPage, parallelograms: parallelogramsPage, rectangles: rectanglesPage, regular: regularPage, angles: anglesPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['sorter', 'Shape sorter'], ['stretcher', 'Trapezoid stretcher'], ['grid', 'Grid builder'], ['tester', 'Diagonal tester'], ['cutter', 'Corner cutter'], ['fan', 'Polygon fan'], ['walker', 'Loop walker']];
const opening = () => el('div', null, photo('opening'), openingArt(), el('p', { class: 'ls-small wf-facts' }, voice(SIGN_FACTS)), el('div', { class: 'wf-notes wf-open-notes' }, [FICTION_NOTE, GUIDANCE_NOTE, RATING_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small wf-note' }, t))));
const FINAL_BY_LESSON = [['Lesson 1', 'Quadrilaterals', ['f-classify', 'f-trapezoid']], ['Lesson 2', 'Parallelograms', ['f-parallelogram', 'f-coordinate']], ['Lesson 3', 'Rectangles and rhombuses', ['f-rectangle', 'f-rhombus']],
  ['Lesson 4', 'Regular polygons', ['f-regular-angle', 'f-regular-area']], ['Lesson 5', 'Interior and exterior angles', ['f-interior-sum', 'f-find-n']]];

export const LAB = {
  id: ID, title: 'Quadrilaterals and Polygons', eventPrefix: 'wayfinder', rootClass: 'wayf mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 4 · Quadrilaterals and Polygons',
    lines: ['Quadrilaterals and Polygons:'], accent: 'Sign the Basin Loop',
    lede: 'Sort the shapes. Prove the marker. Check the blanks. Cut the octagon. Close the loop.',
    body: `You’re designing the sign set for the ${NETWORK.name}, a fictional mountain-bike trail network. Five lessons take you from sorting its signs into the quadrilateral family to riding the loop on the trailhead map, and you finish with a printable Unit 4 Report for the ${NETWORK.group}.`,
    enter: 'Open the sign set →', back: 'Back to the sign set →',
    meta: 'Five lessons (about 2½ hours in all) · a final with four rounds · the Unit 4 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The sign set', hook: 'Five lessons, one trail network. Each lesson earns a badge; all five unlock the Unit 4 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE + ' ' + PHOTO_NOTE, refs: REFS, credits: photoCredits() },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 4 Report', blurb: 'One printable page from your saved work: the signs and their key measurements, the slash marker’s proof, the loop’s corners and turns, and your explanation.', hook: 'The page you hand to the trail association.', page: ctx => [ctx.card(null, null, signSchedule(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 4 Final', blurb: 'A new set of signs on your own: ten questions, two from each lesson.',
    hook: 'The trail association hands you another set of signs and markers to check. Quadrilaterals, parallelograms, rectangles and rhombuses, regular polygons and angle sums: two questions from each lesson.',
    lockedHook: 'Complete all five lessons to unlock the Unit 4 Final.',
    doneShort: 'Unit 4 Final', doneTitle: 'Unit 4 Final passed',
    doneLede: 'You sorted the signs, proved the slash marker, checked the blanks, cut the octagon and closed the loop.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next set of signs.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 4 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 4 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The blue square and the black diamond', el('p', { class: 'ls-p' }, ctx.progress.written('qp-why') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Transformations.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the Unit 4 Final', buttons: { view: ['View my Unit 4 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.Wayfinder = { mount, VERSION };

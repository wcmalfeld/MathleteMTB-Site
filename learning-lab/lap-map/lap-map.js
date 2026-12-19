// Lap Map: Race-Day Venue (Mathlete MTB, Geometry, Unit 9: Coordinate
// Geometry). The student is the junior mapper on the course crew of Fallow
// Ridge Racing, a fictional organiser putting on a fictional XCO race at the
// fictional Fallow Ridge venue. Marisol Quint (fictional; they/them), the
// course designer, asks one question: where does everything go, and can we
// prove the layout meets the rules? Dev Halloran (fictional; they/them), the
// mapping lead, checks the map. Five lessons (the lap, the arrows, the
// headings, the crossings, the start box), then the Venue Map Sheet.
//
//   import { mount } from './lap-map.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: lap-map:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the five Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact coordinate geometry (lesson-kit/coords.js, on frac.js, line.js,
// polygons.js and triangles.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, FICTION_NOTE, MAP_NOTE, SAFETY_NOTE, MODEL_NOTE, DISCLAIMERS, GRID_FACT, ARROW_FACT, START_FACT, FINISH_FACT, FEED_FACT, XCC_FACT, CROWD_FACT, WORLDS_FACT, CROSSING_FACT, CAREERS, REFS,
  S, PT, DT, real, B, W1, W2, W3, W4, J, E, BOX, BOX_PLACED, BOX_W, ARROW_BEFORE, ARROW_AFTER, distance, dist2, midpoint, slopeBetween, perpSlope, lineText, pointSlopeText, X1_LINE, START_LINE } from './logic/model.js';
import { gridReader, arrowPlacer, slopeProbe, crossingTool, proofBench, venueMap, notes, voice } from './components/labs.js';
import { openingArt, venueMapSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'lap-map';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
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
// Workbench text with √, ⟂ and metres heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small lm-facts' }, voice(t));
const recap = (t, href, label) => el('p', { class: 'ls-small lm-recap' }, t, el('a', { href }, label), '.');
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const rB = real(B), rW1 = real(W1);

// ================================================================ Lesson 1: The Lap
function lapPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), dBW1 = distance(B, W1);
  const out = [
    act(ctx, 'lm-l-1', 'Lesson 1 · distance formula', 'Distance formula', objectives(ctx, ['Find the straight-line distance between two points on the map grid, including points with negative changes', 'Explain that the distance formula is the Pythagorean theorem on the grid’s right angles', 'Find the perimeter of a lap, a loop or a box from its corner points']),
      Pa(HOOKS.lap), facts(WORLDS_FACT), facts(GRID_FACT), venueMap(), wb(ctx, 'grid')),
    act(ctx, 'lm-l-2', 'Activity', 'The grid reader', wb(ctx, 'distance'),
      predict(ctx, 'lap', { prompt: `From B ${PT(B)} to W1 ${PT(W1)}, the map shows ${W1[0] - B[0]} m east and ${W1[1] - B[1]} m north. Is the straight-line distance more than ${W1[0] - B[0] + W1[1] - B[1]} m, exactly ${W1[0] - B[0] + W1[1] - B[1]} m, or less?`,
        options: [{ id: 'more', text: 'More', right: false }, { id: 'same', text: `Exactly ${W1[0] - B[0] + W1[1] - B[1]}`, right: false }, { id: 'less', text: 'Less', right: true }],
        reveal: () => [explain('Worked example: the start straight, on the real grid', [`The real points: B is at ${S(rB[0])} E, ${S(rB[1])} N and W1 at ${S(rW1[0])} E, ${S(rW1[1])} N: the grid line’s value plus the distance past it.`,
          `The changes: ${S(rW1[0])} − ${S(rB[0])} = ${W1[0] - B[0]} m east, and ${S(rW1[1])} − ${S(rB[1])} = ${W1[1] - B[1]} m north. The same changes come from the local grid: (${W1[0]} − ${B[0]}, ${W1[1]} − ${B[1]}).`,
          `The right triangle: the grid lines are perpendicular, so the legs are ${W1[0] - B[0]} and ${W1[1] - B[1]}.`, `The distance: √(${W1[0] - B[0]}² + ${W1[1] - B[1]}²) = √(${S((W1[0] - B[0]) ** 2)} + ${S((W1[1] - B[1]) ** 2)}) = √${S(dist2(B, W1))} = ${DT(dBW1)} m.`],
          `The start straight is ${DT(dBW1)} m on the map. From now on the map uses the short venue grid.`), sim('Grid reader', gridReader(ctx)),
          ctx.note('key', 'distance is Pythagoras', 'd = √((x₂ − x₁)² + (y₂ − y₁)²): the changes are the legs, the distance the hypotenuse.'), Qs(ctx, ['d-real', 'd-legs', 'd-w1w2', 'd-why', 'd-w3w4', 'd-w4b'])] })),
    act(ctx, 'lm-l-3', 'Activity', 'Walk the lap', facts(XCC_FACT), wb(ctx, 'perimeter'), recap('Recap from Unit 3: ', '../panel-point/', 'Unit 3, Triangles: the Pythagorean theorem'), Qs(ctx, ['d-lap']), notes(MAP_NOTE), Qs(ctx, ['d-xcc', 'd-box', 'd-w1w3', 'd-longer']),
      write(ctx, 'd-write')),
    kc(ctx, 'lm-l-4', ['kc-d-1', 'kc-d-2', 'kc-d-3']),
    act(ctx, 'lm-l-5', 'Independent practice', 'New stake, new loop', practiceBox()),
    badgeNote(ctx, 'lap')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Arrows
function arrowsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'lm-a-1', 'Lesson 2 · midpoint formula', 'Midpoint formula', objectives(ctx, ['Find the point halfway between two points on the map', 'Find a missing arrow (an endpoint) from the junction (the midpoint) and the other arrow', 'Use midpoints to place things on the course and to test whether diagonals bisect each other']),
      Pa(HOOKS.arrows), facts(ARROW_FACT), wb(ctx, 'midpoint')),
    act(ctx, 'lm-a-2', 'Activity', 'The arrow placer', wb(ctx, 'endpoint'),
      predict(ctx, 'arrows', { prompt: `The before-arrow at J is at ${PT(ARROW_BEFORE)}. The after-arrow is 10 m past J, on the same straight. Will it be at ${PT(ARROW_AFTER)}, ${PT(midpoint(ARROW_BEFORE, J))} or ${PT(J)}?`,
        options: [{ id: 'after', text: PT(ARROW_AFTER), right: true }, { id: 'half', text: PT(midpoint(ARROW_BEFORE, J)), right: false }, { id: 'j', text: PT(J), right: false }],
        reveal: () => [explain('Worked example: junction J', ['The rule: on a straight, J is halfway between its arrows, and the short track turns off halfway up the climb.',
          `Halfway up the climb: W1 ${PT(W1)} and W2 ${PT(W2)}: ((${W1[0]} + ${W2[0]}) ÷ 2, (${W1[1]} + ${W2[1]}) ÷ 2) = ${PT(midpoint(W1, W2))}.`,
          `The arrows: the climb heads ${S(J[0] - ARROW_BEFORE[0])} m east and ${S(J[1] - ARROW_BEFORE[1])} m north per ${DT(distance(ARROW_BEFORE, J))} m (its 4-3-5 shape), so the arrows are at (${J[0]} − ${S(J[0] - ARROW_BEFORE[0])}, ${J[1]} − ${S(J[1] - ARROW_BEFORE[1])}) = ${PT(ARROW_BEFORE)} and (${J[0]} + ${S(ARROW_AFTER[0] - J[0])}, ${J[1]} + ${S(ARROW_AFTER[1] - J[1])}) = ${PT(ARROW_AFTER)}.`,
          `Check: the midpoint of the arrows is ((${ARROW_BEFORE[0]} + ${ARROW_AFTER[0]}) ÷ 2, (${ARROW_BEFORE[1]} + ${ARROW_AFTER[1]}) ÷ 2) = ${PT(midpoint(ARROW_BEFORE, ARROW_AFTER))}, which is J.`],
          'The crew stakes three arrows from one calculation.'), sim('Arrow placer', arrowPlacer(ctx)),
          ctx.note('key', 'endpoint = 2 × midpoint − the other end', 'Average for a midpoint; double the midpoint and subtract the known end for an endpoint. The midpoint rule needs a straight.'),
          Qs(ctx, ['m-arrows']), facts(FEED_FACT), Qs(ctx, ['m-fz']), notes(MODEL_NOTE), Qs(ctx, ['m-diag', 'm-end-1', 'm-end-2', 'm-end-3'])] })),
    act(ctx, 'lm-a-3', 'Activity', 'Where the route turns', wb(ctx, 'diagonals'), Qs(ctx, ['m-bend', 'm-qs', 'm-what', 'm-announcer']), write(ctx, 'm-write')),
    kc(ctx, 'lm-a-4', ['kc-m-1', 'kc-m-2', 'kc-m-3']),
    act(ctx, 'lm-a-5', 'Independent practice', 'New straight, missing arrow', practiceBox()),
    badgeNote(ctx, 'arrows')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: The Headings
function headingsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), m1 = slopeBetween(W1, W2), m2 = slopeBetween(W2, W3);
  const out = [
    act(ctx, 'lm-h-1', 'Lesson 3 · slope review', 'Slope review', objectives(ctx, ['Find a straight section’s slope on the map (north over east), including zero and undefined', 'Tell from slopes whether two sections are parallel or perpendicular', 'Classify a shape on the map using slopes']),
      Pa(HOOKS.headings), recap('Recap from Algebra 1: ', '../slope-lab/', 'Linear Relationships: slope as a trail’s grade'), wb(ctx, 'slope')),
    act(ctx, 'lm-h-2', 'Activity', 'The slope probe', wb(ctx, 'parperp'),
      predict(ctx, 'headings', { prompt: 'The descent W3 → W4 heads back south-west. Will its slope be positive, negative or zero?',
        options: [{ id: 'pos', text: 'Positive', right: true }, { id: 'neg', text: 'Negative', right: false }, { id: 'zero', text: 'Zero', right: false }],
        reveal: () => [explain('Worked example: the corner at W2', [`The climb: W1 ${PT(W1)} → W2 ${PT(W2)}: ${W2[1] - W1[1]} ÷ ${W2[0] - W1[0]} = ${S(m1)}.`, `The descent: W2 ${PT(W2)} → W3 ${PT(W3)}: ${S(W3[1] - W2[1])} ÷ ${W3[0] - W2[0]} = ${S(m2)}.`,
          `The test: ${S(m1)} × (${S(m2)}) = ${S(m1.mul(m2))}, so the climb and the descent are perpendicular: W2 is a right angle on the map.`],
          `A right-angle corner on the map can still be a curved turn on the ground. The map is the course’s skeleton. And W3 → W4 is positive (${S(slopeBetween(W3, W4))}): both its changes are negative.`), sim('Slope probe', slopeProbe(ctx)),
          ctx.note('key', 'parallel: equal; perpendicular: product −1', 'Slope = Δy ÷ Δx. Level: 0. North–south: undefined. A level line and a north–south line are perpendicular too.'), Qs(ctx, ['s-bw1', 's-w2w3', 's-flat', 's-vert', 's-grade'])] })),
    act(ctx, 'lm-h-3', 'Activity', 'Parallel, perpendicular, and shapes', wb(ctx, 'classify'), Qs(ctx, ['s-par', 's-perp', 's-right', 's-class-1', 's-class-2']), write(ctx, 's-write')),
    kc(ctx, 'lm-h-4', ['kc-s-1', 'kc-s-2', 'kc-s-3']),
    act(ctx, 'lm-h-5', 'Independent practice', 'New section, new crossing', practiceBox()),
    badgeNote(ctx, 'headings')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Crossings
function crossingsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), mS = slopeBetween(B, W1);
  const out = [
    act(ctx, 'lm-c-1', 'Lesson 4 · equations of lines', 'Equations of lines', objectives(ctx, ['Write a section’s equation in slope-intercept and point-slope form, including horizontal and vertical lines', 'Write the equation of a crossing perpendicular to the course, or a line parallel to a section, through a given point', 'Write the perpendicular bisector of two points and use it to place something the same distance from both']),
      Pa(HOOKS.crossings), facts(CROWD_FACT), facts(CROSSING_FACT), wb(ctx, 'lines')),
    act(ctx, 'lm-c-2', 'Activity', 'Section lines', Qs(ctx, ['l-start-si', 'l-climb-ps', 'l-w2w3', 'l-flat', 'l-par'])),
    act(ctx, 'lm-c-3', 'Activity', 'The crossing tool', wb(ctx, 'crossings'),
      predict(ctx, 'crossings', { prompt: `Crossing X₁ goes straight across the start straight at E. E is also the midpoint of B and W1. Is X₁ the same distance from B and W1 everywhere along it?`,
        options: [{ id: 'yes', text: 'Yes', right: true }, { id: 'only', text: 'Only at E', right: false }, { id: 'no', text: 'No', right: false }],
        reveal: () => [explain('Worked example: crossing X₁', [`The start straight’s slope: ${S(mS)} (Lesson 3). A perpendicular crossing has slope ${S(perpSlope(mS))}.`,
          `Through E ${PT(E)}: ${E[1]} = ${S(perpSlope(mS))} × ${E[0]} + b = ${S(perpSlope(mS).mul(E[0]))} + b, so b = ${S(X1_LINE.b)}.`, `The equation: ${lineText(X1_LINE)}. Point-slope: ${pointSlopeText(X1_LINE, E)}.`],
          'E is the midpoint of B and W1, so X₁ is also their perpendicular bisector. The medical post goes on it.'), sim('Crossing tool', crossingTool(ctx)), notes(MODEL_NOTE),
          ctx.note('key', 'a crossing takes the negative reciprocal slope', 'Perpendicular slopes multiply to −1; the crossing at a level straight is x = (a number). Every point on a perpendicular bisector is the same distance from both ends.'),
          Qs(ctx, ['l-x1', 'l-x2', 'l-x3'])] })),
    act(ctx, 'lm-c-4', 'Activity', 'The medical post and the tower', wb(ctx, 'bisector'), Qs(ctx, ['l-bis-1', 'l-med', 'l-bis-2']), notes(MODEL_NOTE), write(ctx, 'l-write')),
    kc(ctx, 'lm-c-5', ['kc-l-1', 'kc-l-2', 'kc-l-3']),
    act(ctx, 'lm-c-6', 'Independent practice', 'New section and crossing lines', practiceBox()),
    badgeNote(ctx, 'crossings')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: The Start Box
function startBoxPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'lm-s-1', 'Lesson 5 · coordinate proofs', 'Coordinate proofs', objectives(ctx, ['Move a figure onto the grid with a corner at the origin, keeping its size and shape', 'Prove the start box is a rectangle of the right size, and prove the midsegment fact, with slopes, distances and midpoints', 'Classify triangles and quadrilaterals on the grid by their sides and angles']),
      Pa(HOOKS['start-box']), facts(START_FACT), facts(FINISH_FACT), recap('Recap from Unit 5: ', '../halfturn/', 'Unit 5, Transformations: translations'), wb(ctx, 'place')),
    act(ctx, 'lm-s-2', 'Activity', 'The proof bench', wb(ctx, 'prove'),
      predict(ctx, 'start-box', { prompt: `The box is ${S(BOX_W.value)} m wide. Does the box meet the World Cup minimum, or does a ${S(BOX_W.value)} m box fail because the rule says 8 m?`,
        options: [{ id: 'meets', text: 'Meets it', right: true }, { id: 'fails', text: 'Fails', right: false }, { id: 'cant', text: 'Can’t tell', right: false }],
        reveal: () => [explain('Worked example: placing the box', [`The stakes: P ${PT(BOX.P)}, Q ${PT(BOX.Q)}, R ${PT(BOX.R)}, S ${PT(BOX.S)}.`, `Slide P to the origin: subtract ${PT(BOX.P)} from each: ${BOX_PLACED.map((p, i) => `${'PQRS'[i]} ${PT(p)}`).join(', ')}.`,
          'Why it’s allowed: a translation keeps every length and slope (Unit 5), so anything proved about the slid box is true of the real one.'],
          `The numbers are smaller, so the proof is easier to read on the Unit 9 Report. And “at least 8 m” means a ${S(BOX_W.value)} m box meets it.`), sim('Proof bench', proofBench(ctx)),
          ctx.note('key', 'compute the right facts, then say what they mean', 'Parallel: equal slopes. A right angle: slopes multiplying to −1. Size: the distance formula. A parallelogram with a right angle is a rectangle.'),
          Qs(ctx, ['c-place-1', 'c-place-2', 'c-slopes', 'c-product', 'c-sides', 'c-meets', 'c-proof', 'c-diag'])] })),
    act(ctx, 'lm-s-3', 'Activity', 'The midsegment and the pads', wb(ctx, 'classifyGrid'), Qs(ctx, ['c-midseg', 'c-tri', 'c-tri-2', 'c-quad']), write(ctx, 'c-write'), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'lm-s-4', ['kc-c-1', 'kc-c-2', 'kc-c-3']),
    act(ctx, 'lm-s-5', 'Independent practice', 'New pad', practiceBox()),
    badgeNote(ctx, 'start-box')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  lap: [['lm-l-1', 'Distance formula'], ['lm-l-2', 'Grid reader'], ['lm-l-3', 'Walk the lap'], ['lm-l-4', 'Knowledge check'], ['lm-l-5', 'Independent practice']],
  arrows: [['lm-a-1', 'Midpoint formula'], ['lm-a-2', 'Arrow placer'], ['lm-a-3', 'Where the route turns'], ['lm-a-4', 'Knowledge check'], ['lm-a-5', 'Independent practice']],
  headings: [['lm-h-1', 'Slope review'], ['lm-h-2', 'Slope probe'], ['lm-h-3', 'Parallel, perpendicular, and shapes'], ['lm-h-4', 'Knowledge check'], ['lm-h-5', 'Independent practice']],
  crossings: [['lm-c-1', 'Equations of lines'], ['lm-c-2', 'Section lines'], ['lm-c-3', 'Crossing tool'], ['lm-c-4', 'The medical post and the tower'], ['lm-c-5', 'Knowledge check'], ['lm-c-6', 'Independent practice']],
  'start-box': [['lm-s-1', 'Coordinate proofs'], ['lm-s-2', 'Proof bench'], ['lm-s-3', 'The midsegment and the pads'], ['lm-s-4', 'Knowledge check'], ['lm-s-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  lap: 'Marisol spreads the venue map on the tailgate. “At the Worlds in Andorra, a lap was 4.0 km and the elite men rode seven of them. Ours is on this grid. Before anything else: how long is our lap, in straight lines?”',
  arrows: 'Marisol: “The rules put an arrow 10 m before each junction, one at it and one 10 m after. On a straight, that makes the junction exactly halfway between its arrows. So if a stake goes missing, we can find it.”',
  headings: 'Dev: “In Algebra 1’s Linear Relationships lab, slope was how steep a trail is: a side view. On this map it’s a direction: how far north a section goes for each metre east. Same formula, different picture.”',
  crossings: 'Marisol: “The big events need at least six places where spectators can cross. Fallow Ridge isn’t a World Cup, so we start with four. We draw ours straight across the course, perpendicular, because that’s the shortest crossing. Each one needs an equation for the map.”',
  'start-box': 'Dev hands over the start box’s four stakes: “The rules say at least 8 m wide, for 50 m before the line and 100 m after it. Don’t tell me it looks right. Prove it’s a rectangle that big.”'
};
const PAGES = { lap: lapPage, arrows: arrowsPage, headings: headingsPage, crossings: crossingsPage, 'start-box': startBoxPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['grid', 'Grid reader'], ['arrows', 'Arrow placer'], ['probe', 'Slope probe'], ['cross', 'Crossing tool'], ['bench', 'Proof bench']];
const DISCLAIMER_LIST = [FICTION_NOTE, MAP_NOTE, SAFETY_NOTE, MODEL_NOTE];
const opening = () => el('div', null, openingArt(), el('div', { class: 'lm-notes lm-open-notes' }, [FICTION_NOTE, MAP_NOTE, SAFETY_NOTE].map(t => el('p', { class: 'ls-small lm-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Distance Formula', ['f-d-dist', 'f-d-perim', 'f-d-pyth']], ['Lesson 2', 'Midpoint Formula', ['f-m-mid', 'f-m-end', 'f-m-centre']], ['Lesson 3', 'Slope Review', ['f-s-slope', 'f-s-perp', 'f-s-class']],
  ['Lesson 4', 'Equations of Lines', ['f-l-si', 'f-l-perp', 'f-l-bis']], ['Lesson 5', 'Coordinate Proofs', ['f-c-place', 'f-c-prove', 'f-c-classify']]];

export const LAB = {
  id: ID, title: 'Coordinate Geometry', eventPrefix: 'lap-map', rootClass: 'lapmap mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 9 · Coordinate Geometry',
    lines: [], accent: 'Coordinate Geometry',
    lede: 'Measure the lap. Place the arrows. Draw the crossings. Prove the start box.',
    body: `${CREW.org} is putting on an ${CREW.race} at ${CREW.venue}. You’re the junior mapper on the course crew, and ${CREW.designer}, the course designer, asks one question: where does everything go, and can we prove the layout meets the rules? Five lessons take you from the lap’s length to a coordinate proof, and you finish with the ${CREW.sheet}, the venue map sheet that ${CREW.lead}, the mapping lead, signs off.`,
    enter: 'Open the venue map →', back: 'Back to the venue map →',
    meta: 'Five lessons (about 3 hours with the final and the report) · the Unit 9 Final, with four rounds · the Unit 9 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The venue', hook: 'Five lessons, one race venue. Each lesson earns a badge; all five unlock the Unit 9 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + SAFETY_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 9 Report', blurb: 'One printable page from your saved work: the lap, the arrows, the headings, the crossings and the start-box proof, with your notes for the officials.', hook: 'The map Dev signs off before race day.', page: ctx => [ctx.card(null, null, venueMapSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 9 Final', blurb: 'A new venue on your own: fifteen questions, three from each lesson. Roots can be exact (like 200√13) or decimals.',
    hook: 'Marisol hands over the map for another venue. Distances, midpoints, slopes, lines and proofs: three questions from each lesson.',
    lockedHook: 'Complete all five lessons to unlock the Unit 9 Final.',
    doneShort: 'Unit 9 Final', doneTitle: 'Unit 9 Final',
    doneLede: 'You measured the lap, placed the arrows, read the headings, drew the crossings and proved the start box.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next venue.`,
    page: (ctx, Fq, key) => { const { card } = ctx, Fn = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 9 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(Fn))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 9 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The crew’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'That’s the last unit of Geometry’s MTB labs so far.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 9 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export { DISCLAIMER_LIST, DISCLAIMERS };

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.LapMap = { mount, VERSION };

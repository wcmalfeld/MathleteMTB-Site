// Quad Sheet: The Cinder Ridge Ride Map (Mathlete MTB, Geometry, Unit 6:
// Similarity and Scale). The student is a volunteer mapper for the Cinder
// Ridge Trail Alliance, a fictional trail group whose map coordinator, Mara
// Quinn, sends the jobs: read the trails off a 1:24,000 planning sheet, set
// up the proportions behind it and place a parallel connector, enlarge the
// sheet into a pocket ride map and prove it's the same shape, then work out
// the paper and the resin for a raised-relief model, and print the Cinder
// Ridge Pocket Ride Map.
//
//   import { mount } from './quad-sheet.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: quad-sheet:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the four Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions, dilation and translation rules and roots (frac.js,
// transforms.js, triangles.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { ALLIANCE, FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE, EXAGGERATION_NOTE, AFFILIATION_NOTE, SOLID_NOTE, PARALLEL_NOTE, ENLARGE_NOTE, SCALE_FACT, SERIES_FACT, ACCURACY_FACT, TRAILS_FACT, RELIEF_FACT, CAREERS, REFS,
  S, pt, vec, q, SCALE, FT_PER_IN, toFt, PQ, QR, PR, LOOP, MIDDLE, PTS, K, MOVE, POCKET, ANGLE_P, RIDGE, RIDGE_VOL, EXAGGERATION, scaled, KNOB_FT } from './logic/model.js';
import { sheetDrawing, mapTable, connectorPlanner, enlarger, loopTester, resinBench, notes, voice } from './components/labs.js';
import { openingArt, rideMap } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'quad-sheet';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// The questions that read the sheet get it beside them, never showing the asked-for value.
const FIGS = { 'sd-diagonal': () => sheetDrawing({ px: 64, scaleBar: false }), 'pr-ss-ur': () => sheetDrawing({ px: 64, middle: true, scaleBar: false }) };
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
// Worked examples and workbench text: ⟨ ⟩ → ∥ ∛ ² ³ and 1:24,000 heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small qs-facts' }, voice(t));
const FT = S(FT_PER_IN), { PS, SQ, PU, UR, SU } = MIDDLE;

// ================================================================ Lesson 1: Read the Sheet
function scalePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'qs-s-1', 'Lesson 1 · scale drawings', 'Read the scale', objectives(ctx, ['Read a map scale like 1:24,000 and turn it into “1 inch = 2,000 feet”', 'Redraw the map at a different scale', 'Find real trail distances, including a loop and a diagonal, in feet and miles']),
      Pa(HOOKS.scale), facts(SCALE_FACT), facts(TRAILS_FACT), wb(ctx, 'scale'), Qs(ctx, ['sd-scale-ft', 'sd-creek', 'sd-traverse'])),
    act(ctx, 'qs-s-2', 'Activity', 'The map table', wb(ctx, 'distances'),
      predict(ctx, 'loop', { prompt: `The loop looks about ${S(LOOP)} inches around on the sheet. How far is it on the ground?`, options: [{ id: '6000', text: 'About 6,000 ft', right: false }, { id: '12000', text: 'About 12,000 ft', right: true }, { id: '144000', text: 'About 144,000 ft', right: false }, { id: '6mi', text: 'About 6 miles', right: false }],
        reveal: () => [explain('Worked example: Creek Climb', [`Read the scale: 1:${S(SCALE)} → ${S(SCALE)} in → ÷ 12 → 1 in = ${FT} ft.`, `Measure: P${pt(PTS.P)} to Q${pt(PTS.Q)} is ${S(PQ)} in.`, `Convert: ${S(PQ)} × ${FT} = ${S(toFt(PQ))} ft.`],
          'That’s the horizontal length; the trail itself is a little longer.'), sim('Map table', mapTable(ctx)), notes(STRAIGHT_NOTE), ctx.note('key', 'multiply by 2,000', 'On the 1:24,000 sheet, ground feet = map inches × 2,000. The loop is 6 in, so 12,000 ft.'),
          Qs(ctx, ['sd-diagonal', 'sd-diagonal-ft', 'sd-loop-ft', 'sd-loop-mi']), notes(ROUTE_NOTE), Qs(ctx, ['sd-mile-map'])] })),
    act(ctx, 'qs-s-3', 'Activity', 'Redraw it bigger', wb(ctx, 'redraw'), facts(SERIES_FACT), Qs(ctx, ['sd-plan', 'sd-redraw-scale', 'sd-redraw-creek', 'sd-redraw-point', 'sd-detail', 'sd-alaska'])),
    kc(ctx, 'qs-s-4', ['kc-sd-1', 'kc-sd-2', 'kc-sd-3']),
    act(ctx, 'qs-s-5', 'Independent practice', 'More trails on the sheet', practiceBox()),
    badgeNote(ctx, 'scale')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Set Up the Proportion
function proportionPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'qs-p-1', 'Lesson 2 · proportional reasoning', 'Matching things in matching places', objectives(ctx, ['Set up a proportion with matching units in matching places, and solve it', 'Use the triangle proportionality theorem and its converse', 'Use proportions in map problems, including the map’s accuracy standard']),
      Pa(HOOKS.proportion), wb(ctx, 'proportion'), Qs(ctx, ['pr-setup', 'pr-solve-in', 'pr-solve-ft', 'pr-why-same'])),
    act(ctx, 'qs-p-2', 'Activity', 'The connector planner', wb(ctx, 'splitter'), notes(PARALLEL_NOTE),
      predict(ctx, 'middle', { prompt: `The Middle Line leaves Creek Climb ${S(PS)} in up from the trailhead (Creek Climb is ${S(PQ)} in long). How far along Return Run (${S(PR)} in long) does it meet it?`, options: [{ id: '1', text: `${S(PU)} in from the trailhead`, right: true }, { id: '06', text: `${S(PS)} in`, right: false }, { id: '15', text: `${S(UR)} in`, right: false }, { id: 'half', text: 'Halfway', right: false }],
        reveal: () => [explain('Worked example: the Middle Line', [`Set up: PS = ${S(PS)}, SQ = ${S(SQ)}, PU = ${S(PU)}. Because SU ∥ QR, PS/SQ = PU/UR.`, `Solve: ${S(PS)}/${S(SQ)} = ${S(PU)}/UR → UR = ${S(PU)} × ${S(SQ)} ÷ ${S(PS)} = ${S(UR)} in → ${S(toFt(UR))} ft.`,
          `The connector’s length: SU/QR = PS/PQ = ${S(PS)}/${S(PQ)} = ${S(PS.div(PQ))} → SU = ${S(PS.div(PQ))} × ${S(QR)} = ${S(SU)} in → ${S(toFt(SU))} ft.`, `Check: PU + UR = ${S(PU)} + ${S(UR)} = ${S(PR)} = PR ✓.`], 'The Middle Line is 1,600 ft long.'),
          sim('Connector planner', connectorPlanner(ctx)), notes(ROUTE_NOTE), ctx.note('key', 'parallel ⇔ equal ratios', 'The ratios match exactly when, and only when, the connector is parallel.'), Qs(ctx, ['pr-ss-ur', 'pr-ss-ft', 'pr-ss-su', 'pr-converse'])] })),
    act(ctx, 'qs-p-3', 'Activity', 'Can we trust the sheet?', facts(ACCURACY_FACT), wb(ctx, 'accuracy'), Qs(ctx, ['pr-accuracy', 'pr-accuracy-map', 'pr-contour', 'pr-gps'])),
    kc(ctx, 'qs-p-4', ['kc-pr-1', 'kc-pr-2', 'kc-pr-3']),
    act(ctx, 'qs-p-5', 'Independent practice', 'More connectors', practiceBox()),
    badgeNote(ctx, 'proportion')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Same Shape, Bigger Map
function similarPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const d = PTS.P.map(v => v.mul(K));
  const out = [
    act(ctx, 'qs-f-1', 'Lesson 3 · similar figures', 'Prove it’s the same map', objectives(ctx, ['Decide whether two triangles or rectangles are similar', 'Find a missing side or angle of a similar figure', 'Describe the dilation and translation that carry the sheet onto the pocket map']),
      Pa(HOOKS.similar), wb(ctx, 'similar'), el('p', { class: 'ls-small qs-recap' }, 'Recap from Unit 5: ', el('a', { href: '../halfturn/#dilate' }, 'Unit 5, Transformations: dilations'), '.'), notes(ENLARGE_NOTE), Qs(ctx, ['sf-image-p', 'sf-image-r', 'sf-sequence'])),
    act(ctx, 'qs-f-2', 'Activity', 'The enlarger',
      predict(ctx, 'angle', { prompt: `On the pocket map, every trail is twice as long. What happens to the ${ANGLE_P}° angle at the trailhead?`, options: [{ id: 'same', text: `Stays ${ANGLE_P}°`, right: true }, { id: 'double', text: `Doubles to ${ANGLE_P * 2}°`, right: false }, { id: 'half', text: 'Halves', right: false }, { id: 'page', text: 'Depends on the page', right: false }],
        reveal: () => [explain('Worked example: the trailhead on the pocket map', [`Dilate: P${pt(PTS.P)} × ${S(K)} → ${pt(d)}.`, `Translate: ${pt(d)} + ${vec(MOVE)} → ${pt(POCKET.P)}.`, `Check: Creek Climb runs from ${pt(POCKET.P)} to Q′${pt(POCKET.Q)}, ${S(PQ.mul(K))} in long, twice ${S(PQ)} ✓; at 1:12,000 that’s ${S(toFt(PQ))} ft, the same trail ✓.`],
          `Every angle stays the same: the trailhead is still ${ANGLE_P}°.`), sim('Enlarger', enlarger(ctx)), ctx.note('key', 'angles stay, lengths × k', 'A dilation keeps every angle and multiplies every length by k. Stretching by two different factors isn’t a dilation.'),
          wb(ctx, 'missing'), Qs(ctx, ['sf-angle', 'sf-side', 'sf-window', 'sf-window-fit', 'sf-stretch'])] })),
    act(ctx, 'qs-f-3', 'Activity', 'The loop tester', wb(ctx, 'testing'), el('p', { class: 'ls-small qs-recap' }, 'Recap from Unit 3: ', el('a', { href: '../panel-point/#similar' }, 'Unit 3, Triangles: similar triangles'), '.'),
      sim('Loop tester', loopTester(ctx)), Qs(ctx, ['sf-test-upper', 'sf-test-spur', 'sf-k-upper', 'sf-upper-ft', 'sf-aa'])),
    kc(ctx, 'qs-f-4', ['kc-sf-1', 'kc-sf-2', 'kc-sf-3']),
    act(ctx, 'qs-f-5', 'Independent practice', 'Similar or not?', practiceBox()),
    badgeNote(ctx, 'similar')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Paper and Resin
function factorsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const half = q(1, 2);
  const out = [
    act(ctx, 'qs-c-1', 'Lesson 4 · scale factors', 'Twice as big, twice the paper?', objectives(ctx, ['Find the scale factor between two maps or two models', 'Use the fact that perimeters scale by k and areas by k²', 'Use the fact that volumes scale by k³, and explain why an exaggerated model isn’t similar']),
      Pa(HOOKS.factors), wb(ctx, 'factor'), Qs(ctx, ['sc-k', 'sc-k-back', 'sc-perimeter', 'sc-area-window', 'sc-area-loop', 'sc-ground-area', 'sc-ground-sqmi', 'sc-ratio-area'])),
    act(ctx, 'qs-c-2', 'Activity', 'The print and resin bench', wb(ctx, 'volume'), facts(RELIEF_FACT),
      predict(ctx, 'resin', { prompt: 'A model twice as big each way: how much more resin?', options: [{ id: '2', text: 'Twice', right: false }, { id: '4', text: 'Four times', right: false }, { id: '8', text: 'Eight times', right: true }, { id: '1', text: 'The same', right: false }],
        reveal: () => [explain('Worked example: the ridge piece at three sizes', [`True scale: Cinder Knob’s ${S(KNOB_FT)} ft → ${S(KNOB_FT)} × 12 ÷ ${S(SCALE)} = ${S(RIDGE.height)} in. The prism: ½ × ${S(RIDGE.base)} × ${S(RIDGE.height)} × ${S(RIDGE.length)} = ${S(RIDGE_VOL)} cu in.`,
          `The large copy (k = 2): ${S(RIDGE_VOL)} × 2³ = ${S(scaled(RIDGE_VOL, 2, 3))} cu in. The desk copy (k = ½): ${S(RIDGE_VOL)} × (½)³ = ${S(scaled(RIDGE_VOL, half, 3))} cu in.`,
          `The exaggerated model: heights × ${EXAGGERATION} only → ${S(RIDGE_VOL)} × ${EXAGGERATION} = ${S(RIDGE_VOL.mul(EXAGGERATION))} cu in.`], `It isn’t similar: a similar model twice the size would need ${S(scaled(RIDGE_VOL, 2, 3))}.`),
          sim('Print and resin bench', resinBench(ctx)), notes(EXAGGERATION_NOTE, SOLID_NOTE), ctx.note('key', 'k, k², k³', 'Lengths grow by k, areas by k² and volumes by k³; stretching one direction breaks similarity.'),
          Qs(ctx, ['sc-true-height', 'sc-ridge-vol', 'sc-vol-half', 'sc-vol-double', 'sc-vol-k', 'sc-board-half', 'sc-exaggerated'])] })),
    act(ctx, 'qs-c-3', 'For Mara', 'Is the display model similar?',
      writtenResponse(ctx, 'sc-write', { prompt: 'Write two or three sentences for Mara: is the exaggerated model similar to the ridge, and why can’t you use k³ for its resin? (Saved for your tutor and printed on your Unit 6 Report.)', sample: 'No. Only the heights doubled, so there isn’t one scale factor in every direction. The k³ rule is for similar solids, so the volume just doubles: 6 cu in.' }),
      ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'qs-c-4', ['kc-sc-1', 'kc-sc-2', 'kc-sc-3']),
    act(ctx, 'qs-c-5', 'Independent practice', 'Order check', practiceBox()),
    badgeNote(ctx, 'factors')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  scale: [['qs-s-1', 'Reading the scale'], ['qs-s-2', 'Map table'], ['qs-s-3', 'Redrawing'], ['qs-s-4', 'Knowledge check'], ['qs-s-5', 'Independent practice']],
  proportion: [['qs-p-1', 'Proportions'], ['qs-p-2', 'Connector planner'], ['qs-p-3', 'The accuracy standard'], ['qs-p-4', 'Knowledge check'], ['qs-p-5', 'Independent practice']],
  similar: [['qs-f-1', 'The pocket map'], ['qs-f-2', 'Enlarger'], ['qs-f-3', 'Loop tester'], ['qs-f-4', 'Knowledge check'], ['qs-f-5', 'Independent practice']],
  factors: [['qs-c-1', 'Paper'], ['qs-c-2', 'Print and resin bench'], ['qs-c-3', 'For Mara'], ['qs-c-4', 'Knowledge check'], ['qs-c-5', 'Independent practice']]
};
const WRITTEN = { 'sc-write': 'Is the exaggerated model similar? (Mission 4)' };
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  scale: 'Mara’s message: “New riders keep asking how long the Cinder Ridge loop is. The answer is on the sheet, if you can read it. 1:24,000. Can you turn that into feet?”',
  proportion: 'Mara: “We want to cut a connector, the Middle Line, straight across the loop, parallel to Ridge Traverse. How long is it, and where does it meet Return Run? And can we even trust the sheet to 40 feet?”',
  similar: 'Mara: “The sheet is too small to read on a ride break. Blow it up for a pocket map, but every angle and every trail has to stay true. Prove it’s the same map.”',
  factors: 'Mara: “Twice as big sounds like twice the paper. And the relief model of the ridge: at twice the size, twice the resin? Check before we order.”'
};
const PAGES = { scale: scalePage, proportion: proportionPage, similar: similarPage, factors: factorsPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['table', 'Map table'], ['connector', 'Connector planner'], ['enlarger', 'Enlarger'], ['tester', 'Loop tester'], ['bench', 'Print and resin bench']];
const opening = () => el('div', null, openingArt(), el('div', { class: 'qs-notes qs-open-notes' }, [FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE, EXAGGERATION_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small qs-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Scale Drawings', ['f-sd-real', 'f-sd-miles', 'f-sd-pocket']], ['Lesson 2', 'Proportional Reasoning', ['f-pr-ss', 'f-pr-reverse', 'f-pr-converse']],
  ['Lesson 3', 'Similar Figures', ['f-sf-image', 'f-sf-missing', 'f-sf-test']], ['Lesson 4', 'Scale Factors', ['f-sc-k', 'f-sc-area', 'f-sc-volume']]];

export const LAB = {
  id: ID, title: 'Similarity and Scale', eventPrefix: 'quad-sheet', rootClass: 'qs mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 6 · Similarity and Scale',
    lines: [], accent: 'Similarity and Scale',
    lede: 'Read the sheet. Set up the proportion. Enlarge the map. Order the paper and the resin.',
    body: `You’re a volunteer mapper for the ${ALLIANCE.name}, a fictional trail group. ${ALLIANCE.coordinator}, its map coordinator, sends the jobs: four lessons take you from reading the 1:24,000 planning sheet to sizing a raised-relief model of the ridge, and you finish with the Unit 6 Report, your printable ${ALLIANCE.card}.`,
    enter: 'Open the planning sheet →', back: 'Back to the sheet →',
    meta: 'Four lessons (about 2¾ hours in all) · the Unit 6 Final, with four rounds · the Unit 6 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The map table', hook: 'Four lessons, one sheet. Each lesson earns a badge; all four unlock the Unit 6 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 6 Report', blurb: 'Two printable pages from your saved work: the map at 1:12,000 at actual size, then the trail legend, the scales and the relief-model card with your explanation.', hook: 'The map riders fold into a pocket.', page: ctx => [ctx.card(null, null, rideMap(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 6 Final', blurb: 'A new set of sheets and models on your own: twelve questions, three from each lesson.',
    hook: 'Mara sends a new batch of map jobs. Scales, proportions, enlargements and models: three questions from each lesson.',
    lockedHook: 'Complete all four lessons to unlock the Unit 6 Final.',
    doneShort: 'Unit 6 Final', doneTitle: 'Unit 6 Final',
    doneLede: 'You read the sheet, set up the proportions, enlarged the map and sized the relief model.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next batch.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 6 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 6 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'Is the exaggerated model similar?', el('p', { class: 'ls-p' }, ctx.progress.written('sc-write') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Circles.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 6 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.QuadSheet = { mount, VERSION };

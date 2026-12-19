// Runoff: Drainage Day (Mathlete MTB, Geometry, Unit 8: Area and Volume).
// The student is the quantity planner for the Kestrel Fork Trail Crew, a
// fictional volunteer crew fixing a stretch of the Hollow Line (a fictional
// singletrack) that water is washing out. Sol Marchetti (fictional; they/them)
// leads the crew and asks one question: how much has to be dug, piped,
// wrapped, filled and hauled, before anyone picks up a shovel? Five lessons
// (the cut, the wrap, the haul, the backfill, the drawings), then the
// Work-Day Sheet.
//
//   import { mount } from './runoff.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: runoff:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the five Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact areas, surface areas and volumes (lesson-kit/solids.js, on frac.js
// and triangles.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE, WATER_FACT, SECTION_FACT, CULVERT_FACT, DIP_FACT, KNICK_FACT, BASIN_FACT, UNITS_FACT, CAREERS, REFS,
  S, VT, text, CUT, CUT_VOL, CUT_YD, STRETCH, TREAD, PIPE, TRENCH, TRENCH_END, BACKFILL_END, BACKFILL, WRAP, PILE, PILE_VOL, PILE_YD, PIPE_VOL, value, R, toCubicYards } from './logic/model.js';
import { surveyGrid, unroller, fillBench, trenchBuilder, slicer, notes, voice } from './components/labs.js';
import { openingArt, workDaySheet } from './components/sheet.js';
import { photo, photoCredits, PHOTO_NOTE } from './components/photos.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'runoff';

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
// Workbench text with π, √ and units heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small ro-facts' }, voice(t));
const recap = (t, href, label) => el('p', { class: 'ls-small ro-recap' }, t, el('a', { href }, label), '.');
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });

// ================================================================ Lesson 1: The Cut
function cutPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ro-c-1', 'Lesson 1 · area of two-dimensional figures', 'Area of two-dimensional figures', objectives(ctx, ['Find the area of a triangle, trapezoid or parallelogram from the crew’s measurements', 'Choose the right area formula for a shape, including a semicircle, and use the right height', 'Find the area of a shape from its survey stakes on a grid, by boxing it in and subtracting the corners']),
      Pa(HOOKS.cut), photo('bench'), facts(WATER_FACT), facts(SECTION_FACT), wb(ctx, 'polygons')),
    act(ctx, 'ro-c-2', 'Activity', 'The survey grid', wb(ctx, 'grid'),
      predict(ctx, 'cut', { prompt: `The cut is a triangle across the ${TREAD} ft tread, inside a 3 by 3 square of the grid’s corner. Is it more than, less than, or the same as that square?`, options: [{ id: 'more', text: 'More', right: false }, { id: 'half', text: 'Less: about half', right: true }, { id: 'same', text: 'The same', right: false }],
        reveal: () => [explain('Worked example: the bench cut', [`The stakes: O (0, 0) and T (${S(CUT.w)}, 0) mark the tread’s edges, and B (${S(CUT.B[0])}, ${S(CUT.B[1])}) is where the 1:1 backslope meets the hillside (F7, F11).`,
          `The base and height: OT is the base, ${S(CUT.w)} ft. The height is B’s distance above the tread line, ${S(CUT.height)} ft (square to the base, not along a slope).`, `The area: ½ · ${S(CUT.w)} · ${S(CUT.height)} = ${VT(CUT.area)} ft².`],
          `Every foot of trail removes ${VT(CUT.area)} ft³ of dirt. That’s Lesson 3’s prism.`), sim('Survey grid', surveyGrid(ctx)),
          ctx.note('key', 'a height is square to its base', 'Triangle ½bh, parallelogram bh, trapezoid ½(a + b)h. On a grid, box the shape in and subtract the corners.'), Qs(ctx, ['a-tri', 'a-grid-1', 'a-trap', 'a-para', 'a-choose'])] })),
    act(ctx, 'ro-c-3', 'Activity', 'The knick and new stakes', facts(KNICK_FACT), wb(ctx, 'formulas'), recap('Recap from Unit 7: ', '../wheel-bench/#area', 'Unit 7, Circles: area of a circle'), Qs(ctx, ['a-knick', 'a-grid-2', 'a-grid-3']),
      write(ctx, 'a-write')),
    kc(ctx, 'ro-c-4', ['kc-a-1', 'kc-a-2', 'kc-a-3']),
    act(ctx, 'ro-c-5', 'Independent practice', 'New cross-section, new stakes', practiceBox()),
    badgeNote(ctx, 'cut')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Wrap
function wrapPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ro-w-1', 'Lesson 2 · surface area', 'Surface area', objectives(ctx, ['Find the surface area of a prism or a cylinder, and leave out the faces that aren’t there', 'Find the lateral area of a pyramid or cone using its slant height', 'Find the surface area of a sphere, and of part of one']),
      Pa(HOOKS.wrap), facts(CULVERT_FACT), wb(ctx, 'cylinders')),
    act(ctx, 'ro-w-2', 'Activity', 'The unroller',
      predict(ctx, 'unroll', { prompt: 'Cut the fabric wrap off the pipe and lay it flat. What shape is it?', options: [{ id: 'rect', text: 'A rectangle', right: true }, { id: 'circle', text: 'A circle', right: false }, { id: 'trap', text: 'A trapezoid', right: false }],
        reveal: () => [explain('Worked example: the pipe wrap', [`Unroll it: a rectangle ${PIPE.L} ft long, and as wide as the pipe’s circumference, πd = π × ${PIPE.d} = π ft.`, `The area: ${PIPE.L} × π = ${VT(WRAP)} ft².`, 'No ends: a culvert is open at both ends, so the circles aren’t fabric.'],
          'Sol rounds the order up: real wraps overlap (A4).'), sim('Unroller', unroller(ctx)),
          ctx.note('key', 'surface area = the net’s area', 'A cylinder’s curved side is πd × L. Count only the faces that are there.'), Qs(ctx, ['s-wrap', 's-net-wrap', 's-tank', 's-box', 's-cut-faces'])] })),
    act(ctx, 'ro-w-3', 'Activity', 'Slants and spheres', wb(ctx, 'slants'), recap('Recap from Unit 3: ', '../panel-point/#pythagoras', 'Unit 3, Triangles: the Pythagorean theorem'), Qs(ctx, ['s-slant', 's-pyr', 's-cone']),
      wb(ctx, 'spheres'), Qs(ctx, ['s-sphere', 's-sphere-half', 's-sphere-ft']), write(ctx, 's-write')),
    kc(ctx, 'ro-w-4', ['kc-s-1', 'kc-s-2', 'kc-s-3']),
    act(ctx, 'ro-w-5', 'Independent practice', 'New pipe, pile and rock', practiceBox()),
    badgeNote(ctx, 'wrap')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: The Haul
function haulPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ro-h-1', 'Lesson 3 · volume', 'Volume', objectives(ctx, ['Find the volume of a prism or cylinder as base area × length, and convert to cubic yards', 'Find the volume of a pyramid or cone, and explain the ⅓', 'Find the volume of a sphere and convert cubic inches to cubic feet']),
      Pa(HOOKS.haul), photo('jumps'), facts(UNITS_FACT), wb(ctx, 'prisms')),
    act(ctx, 'ro-h-2', 'Activity', 'The fill bench', wb(ctx, 'cones'),
      predict(ctx, 'third', { prompt: 'A cone-shaped pile and a cylinder with the same base and height. How many piles fill the cylinder?', options: [{ id: '2', text: '2', right: false }, { id: '3', text: '3', right: true }, { id: '4', text: '4', right: false }],
        reveal: () => [explain('Worked example: the gravel pile', [`The model: a cone ${PILE.d} ft across and ${PILE.h} ft high (A5), so r = ${PILE.r}.`, `The base: π · ${PILE.r}² = ${PILE.r * PILE.r}π ft².`, `The volume: ⅓ · ${PILE.r * PILE.r}π · ${PILE.h} = ${VT(PILE_VOL)} ft³.`, `In cubic yards: ${text(PILE_VOL)} ÷ 27 ≈ ${R(value(PILE_YD))} yd³.`],
          'A real pile isn’t a perfect cone, so this is an estimate (A5).'), sim('Fill bench', fillBench(ctx)), notes(SIMPLE_NOTE),
          ctx.note('key', 'cone = ⅓ cylinder', 'V = ⅓ × base × height for every cone and pyramid. 1 yd³ = 27 ft³; 1 ft³ = 1,728 in³.'), Qs(ctx, ['v-cut', 'v-yards', 'v-pipe', 'v-third', 'v-pile', 'v-pile-yd', 'v-sump', 'v-compare'])] })),
    act(ctx, 'ro-h-3', 'Activity', 'Rocks in the spillway', wb(ctx, 'balls'), Qs(ctx, ['v-rock', 'v-rock-ft']), write(ctx, 'v-write')),
    kc(ctx, 'ro-h-4', ['kc-v-1', 'kc-v-2', 'kc-v-3']),
    act(ctx, 'ro-h-5', 'Independent practice', 'New stretch, pile and rock', practiceBox()),
    badgeNote(ctx, 'haul')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Backfill
function backfillPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ro-b-1', 'Lesson 4 · composite figures', 'Composite figures', objectives(ctx, ['Split a composite shape (the drain dip’s profile, the trench’s end) into pieces and add their areas', 'Find the volume of a composite solid by adding simpler solids', 'Subtract a region (the pipe from the trench) to find what’s left']),
      Pa(HOOKS.backfill), photo('crew'), facts(CULVERT_FACT), wb(ctx, 'subtract')),
    act(ctx, 'ro-b-2', 'Activity', 'The trench builder',
      predict(ctx, 'backfill', { prompt: `The trench holds ${S(TRENCH_END.a.mul(PIPE.L))} ft³. The pipe takes ${text(PIPE_VOL)} ≈ ${R(value(PIPE_VOL))} ft³. How much backfill?`, options: [{ id: '40', text: '40', right: false }, { id: '33', text: 'About 33.7', right: true }, { id: '46', text: 'About 46.3', right: false }],
        reveal: () => [explain('Worked example: the backfill', [`The end view (F12): the bottom is 1.5 × ${PIPE.d} ft = ${S(TRENCH.b)} ft and the top is ${S(TRENCH.t)} ft (12 in each side at the top is the minimum; this one leaves 15 in). The depth is 6 in + ${PIPE.dIn} in + 6 in = ${S(TRENCH.h)} ft.`,
          `The trapezoid: (${S(TRENCH.b)} + ${S(TRENCH.t)}) ÷ 2 × ${S(TRENCH.h)} = ${VT(TRENCH_END)} ft².`, `Minus the pipe: ${VT(TRENCH_END)} − π(0.5)² = ${VT(BACKFILL_END)} ft².`, `Along ${PIPE.L} ft: (${text(BACKFILL_END)}) × ${PIPE.L} = ${VT(BACKFILL)} ft³ ≈ ${R(value(toCubicYards(BACKFILL)))} yd³.`],
          'This is a classroom simplification: the drawing’s bedding and compacted lifts are a crew leader’s job, not the lesson’s.'), sim('Trench builder', trenchBuilder(ctx)), notes(SOURCE_NOTE, GEOMETRY_NOTE),
          ctx.note('key', 'leftover = whole − removed', 'The backfill is the trench minus the pipe. A composite is its pieces added.'), Qs(ctx, ['c-endview', 'c-backfill-2d', 'c-which', 'c-backfill-3d', 'c-backfill-yd'])] })),
    act(ctx, 'ro-b-3', 'Activity', 'The dip and a second pile', facts(DIP_FACT), wb(ctx, 'composite'), Qs(ctx, ['c-dip-profile', 'c-dip-vol', 'c-pile-2', 'c-hollow']), write(ctx, 'c-write')),
    kc(ctx, 'ro-b-4', ['kc-c-1', 'kc-c-2', 'kc-c-3']),
    act(ctx, 'ro-b-5', 'Independent practice', 'New trench and dip', practiceBox()),
    badgeNote(ctx, 'backfill')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: The Drawings
function drawingsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ro-d-1', 'Lesson 5 · three-dimensional geometry', 'Three-dimensional geometry', objectives(ctx, ['Name the shape you get when you slice a solid, and read a drawing’s section as a slice', 'Match a net to its solid, including an open one like a liner', 'Name the solid a flat shape makes when it spins round an axis']),
      Pa(HOOKS.drawings), photo('berm'), facts(SECTION_FACT), wb(ctx, 'slices')),
    act(ctx, 'ro-d-2', 'Activity', 'The slicer and the spinner',
      predict(ctx, 'slice', { prompt: 'Slice the culvert straight across, as in the drawing’s end view. What shape is the slice?', options: [{ id: 'circle', text: 'A circle', right: true }, { id: 'rect', text: 'A rectangle', right: false }, { id: 'ellipse', text: 'An ellipse', right: false }],
        reveal: () => [explain('Worked example: reading the culvert drawing', ['The end view (F12) is a slice across the trail and the pipe: the pipe is a circle, the trench a trapezoid.', 'The elevation view (F12) is a slice along the pipe: the pipe is a rectangle.', 'The solid: the pipe is a rectangle spun round its axis.'],
          'Two slices are enough to rebuild the solid, which is why plans show them.'), sim('Slicer, spinner and net matcher', slicer(ctx)),
          ctx.note('key', 'a slice is the cut face', 'Across a cylinder: a circle. Along it: a rectangle. A net is every face, flat. A spun shape sweeps a solid.'), Qs(ctx, ['d-xs-pipe', 'd-xs-long', 'd-xs-cut', 'd-xs-pile', 'd-xs-sump', 'd-xs-slant'])] })),
    act(ctx, 'ro-d-3', 'Activity', 'Nets and spins', wb(ctx, 'nets'), Qs(ctx, ['d-net-pipe', 'd-net-box', 'd-net-sump', 'd-net-cone']), wb(ctx, 'spins'), Qs(ctx, ['d-rev-pipe', 'd-rev-pile', 'd-rev-rock', 'd-rev-wall', 'd-rev-which']),
      write(ctx, 'd-write'), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'ro-d-4', ['kc-d-1', 'kc-d-2', 'kc-d-3']),
    act(ctx, 'ro-d-5', 'Independent practice', 'New slice', practiceBox()),
    badgeNote(ctx, 'drawings')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  cut: [['ro-c-1', 'Area of two-dimensional figures'], ['ro-c-2', 'Survey grid'], ['ro-c-3', 'The knick and new stakes'], ['ro-c-4', 'Knowledge check'], ['ro-c-5', 'Independent practice']],
  wrap: [['ro-w-1', 'Surface area'], ['ro-w-2', 'Unroller'], ['ro-w-3', 'Slants and spheres'], ['ro-w-4', 'Knowledge check'], ['ro-w-5', 'Independent practice']],
  haul: [['ro-h-1', 'Volume'], ['ro-h-2', 'Fill bench'], ['ro-h-3', 'Rocks in the spillway'], ['ro-h-4', 'Knowledge check'], ['ro-h-5', 'Independent practice']],
  backfill: [['ro-b-1', 'Composite figures'], ['ro-b-2', 'Trench builder'], ['ro-b-3', 'The dip and a second pile'], ['ro-b-4', 'Knowledge check'], ['ro-b-5', 'Independent practice']],
  drawings: [['ro-d-1', 'Three-dimensional geometry'], ['ro-d-2', 'Slicer and spinner'], ['ro-d-3', 'Nets and spins'], ['ro-d-4', 'Knowledge check'], ['ro-d-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  cut: 'Sol unrolls the Forest Service’s typical cross-section: “Slice the hillside straight across the trail and the dirt we dig out is a triangle. Before we order anything, how big is that triangle?”',
  wrap: 'The culvert pipe goes in wrapped in fabric. Sol: “How much fabric do we cut? Unroll the pipe in your head first.”',
  haul: 'Sol: “The truck’s booked by the cubic yard. Tell me how much dirt comes out, how much gravel goes in, and how big the pile will be.”',
  backfill: 'The pipe sits in its trench. Sol: “The dirt that goes back in isn’t the trench, it’s the trench minus the pipe. And the dip is three shapes, not one.”',
  drawings: 'Sol spreads out three Forest Service drawings: a trail cross section, a culvert’s end view and a drain dip (F11–F13). “Every one is a slice. Learn to read slices, and you can read any plan.”'
};
const PAGES = { cut: cutPage, wrap: wrapPage, haul: haulPage, backfill: backfillPage, drawings: drawingsPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['grid', 'Survey grid'], ['unroll', 'Unroller'], ['fill', 'Fill bench'], ['trench', 'Trench builder'], ['slicer', 'Slicer and spinner']];
const DISCLAIMER_LIST = [FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE];
const opening = () => el('div', null, openingArt(), el('div', { class: 'ro-notes ro-open-notes' }, [FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE].map(t => el('p', { class: 'ls-small ro-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Area', ['f-a-tri', 'f-a-grid', 'f-a-semi']], ['Lesson 2', 'Surface Area', ['f-s-cyl', 'f-s-cone', 'f-s-sphere']], ['Lesson 3', 'Volume', ['f-v-pipe', 'f-v-pyr', 'f-v-sphere']],
  ['Lesson 4', 'Composite Figures', ['f-c-dip', 'f-c-pile', 'f-c-backfill']], ['Lesson 5', 'Three-Dimensional Geometry', ['f-d-xs', 'f-d-net', 'f-d-rev']]];

export const LAB = {
  id: ID, title: 'Area and Volume', eventPrefix: 'runoff', rootClass: 'ro mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 8 · Area and Volume',
    lines: [], accent: 'Area and Volume',
    lede: 'Measure the cut. Wrap the pipe. Plan the haul. Read the drawings.',
    body: `Water is washing out a stretch of ${CREW.trail}. You’re the quantity planner for the ${CREW.name}, and ${CREW.leader}, the crew leader, asks one question: how much has to be dug, piped, wrapped, filled and hauled, before anyone picks up a shovel? Five lessons take you from the cut’s area to the drawings’ slices, and you finish with the ${CREW.sheet}, the crew’s work-day plan.`,
    enter: 'Open the work site →', back: 'Back to the work site →',
    meta: 'Five lessons (about 3 hours with the final and the report) · the Unit 8 Final, with four rounds · the Unit 8 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The work site', hook: 'Five lessons, one stretch of trail. Each lesson earns a badge; all five unlock the Unit 8 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + SOURCE_NOTE + ' ' + PHOTO_NOTE, refs: REFS, credits: photoCredits() },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 8 Report', blurb: 'One printable page from your saved work: the cut, the culvert, the dip, the outlet and the pile, with your notes for the crew.', hook: 'The plan Sol signs off before the work day.', page: ctx => [ctx.card(null, null, workDaySheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 8 Final', blurb: 'A new work day on your own: fifteen questions, three from each lesson. Exact answers can be given in terms of π.',
    hook: 'Sol hands over the plan for another stretch. Areas, surface areas, volumes, composites and drawings: three questions from each lesson. Give answers in terms of π (like 40.5π) or as decimals to two places.',
    lockedHook: 'Complete all five lessons to unlock the Unit 8 Final.',
    doneShort: 'Unit 8 Final', doneTitle: 'Unit 8 Final',
    doneLede: 'You measured the cut, wrapped the pipe, planned the haul, worked out the backfill and read the drawings.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next stretch.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 8 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 8 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The crew’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Coordinate Geometry.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 8 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export { DISCLAIMER_LIST, BASIN_FACT };

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.Runoff = { mount, VERSION };

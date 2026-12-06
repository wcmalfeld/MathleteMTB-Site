// Wheel Bench: Measure Every Circle (Mathlete MTB, Geometry, Unit 7: Circles).
// The student is the bench technician at Kettle Gap Cycles, a fictional bike
// shop whose head mechanic, Ari Lindqvist (they/them), hands over the jobs: a
// customer asks how big a "29-inch" wheel really is. Rebuild each wheel from
// its rim standard and tire, check it against a speed-sensor chart and a
// rollout, read the arcs and angles between its 32 spoke holes, size the
// tire's sidewall band for a graphic, then meet the floor, the shop wall and a
// square step with tangents and chords, and print Know Your Wheel.
//
//   import { mount } from './wheel-bench.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: wheel-bench:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the five Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions and circle rules (frac.js, circles.js, triangles.js,
// polygons.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { SHOP, FICTION_NOTE, TIRES_NOTE, RIDING_NOTE, LEDGE_NOTE, AFFILIATION_NOTE, HOLES_NOTE, TIRE_NOTE, RIM_FACT, CODE_FACT, SENSOR_FACT, CURVE_FACT, CAREERS, REFS,
  S, R, PT, W29, W27, CHART, HOLES, GAP, GAP_LEN, LEDGE, reach, inscribedAt, arcBetween } from './logic/model.js';
import { rolloutBench, turningWheel, rimTemplate, graphicPlanner, scenes, notes, voice } from './components/labs.js';
import { openingArt, knowYourWheel } from './components/card.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'wheel-bench';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length === 4 ? 'Four' : 'Three'} questions on this lesson. Hints are there if you need them.`), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Worked examples and workbench text: π, √, ⊥ and ² heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small tr-facts' }, voice(t));
const recap = (text, href, label) => el('p', { class: 'ls-small tr-recap' }, text, el('a', { href }, label), '.');
const x29 = reach(W29), x27 = reach(W27);

// ================================================================ Lesson 1: What "29" Means
function circumferencePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'tr-c-1', 'Lesson 1 · the counter', 'What “29” means', objectives(ctx, ['Find a circumference from a diameter or a radius, as a decimal or in terms of π', 'Work back from a measured circumference (a rollout) to the diameter and radius', 'Use “one turn rolls one circumference” to find distances and numbers of turns']),
      Pa(HOOKS.circumference), facts(RIM_FACT), facts(CODE_FACT), wb(ctx, 'label'), notes(TIRE_NOTE), Qs(ctx, ['cf-rim-c', 'cf-outer-d'])),
    act(ctx, 'tr-c-2', 'Activity', 'The rollout bench', wb(ctx, 'circumference'),
      predict(ctx, 'roll', { prompt: `The 29er’s outer diameter is ${W29.d} mm. One full turn rolls the bike about how far?`, options: [{ id: '740', text: 'About 740 mm', right: false }, { id: '1160', text: 'About 1,160 mm', right: false }, { id: '2320', text: 'About 2,320 mm', right: true }, { id: '4640', text: 'About 4,640 mm', right: false }],
        reveal: () => [explain('Worked example: the 29er', [`The diameter: ${W29.rim} + 2 × 58 = ${W29.d} mm.`, `The circumference: ${PT(W29.C)} ≈ ${R(W29.C.value, 1)} mm.`, `The check: the chart’s ${S(CHART)} mm (Garmin) is ${R(CHART - W29.C.value, 1)} mm more, about ${R((CHART - W29.C.value) / CHART * 100, 1)}%.`],
          'One turn rolls the bike about 2.32 m. For a speed sensor, a rollout of your own wheel is the real number.'), sim('Rollout bench', rolloutBench(ctx)), notes(TIRES_NOTE), facts(SENSOR_FACT),
          ctx.note('key', 'one turn = one circumference', 'C = πd = 2πr. In terms of π is exact; round only at the end, with the π key.'), Qs(ctx, ['cf-29', 'cf-chart', 'cf-why-label', 'cf-27-d', 'cf-27', 'cf-diff'])] })),
    act(ctx, 'tr-c-3', 'Activity', 'Work back from a rollout', wb(ctx, 'rollout'), Qs(ctx, ['cf-rollout-d', 'cf-rollout-r', 'cf-rollout-tire', 'cf-turns', 'cf-turns-27', 'cf-sensor', 'cf-wrong-setting'])),
    kc(ctx, 'tr-c-4', ['kc-cf-1', 'kc-cf-2', 'kc-cf-3']),
    act(ctx, 'tr-c-5', 'Independent practice', 'Wheels on the bench', practiceBox()),
    badgeNote(ctx, 'circumference')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Part of a Turn
function arcsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'tr-a-1', 'Lesson 2 · the spoke holes', 'Part of a turn', objectives(ctx, ['Find an arc’s length from its central angle in degrees: (angle ÷ 360) × circumference', 'Find arc measures in degrees, minor and major, from equal divisions of a circle', 'Solve wheel problems with arcs: how far the bike rolls in part of a turn, and how far the wheel turns for a distance']),
      Pa(HOOKS.arcs), wb(ctx, 'measure'), notes(HOLES_NOTE), recap('Recap from Unit 5 (turning the wheel one gap is a rotation): ', '../halfturn/#rotate', 'Halfturn, rotations'), Qs(ctx, ['al-gap-angle', 'al-arc-8', 'al-major', 'al-holes-for-arc'])),
    act(ctx, 'tr-a-2', 'Activity', 'The turning wheel', wb(ctx, 'length'),
      predict(ctx, 'valve', { prompt: 'The valve starts at the top. The 29er rolls until the valve touches the ground. How far has the bike moved?', options: [{ id: 'd', text: 'About 738 mm, the diameter', right: false }, { id: 'half', text: 'About 1,159 mm, half a turn', right: true }, { id: 'whole', text: 'About 2,318 mm, a whole turn', right: false }, { id: 'q', text: 'About 580 mm, a quarter turn', right: false }],
        reveal: () => [explain('Worked example: one gap', [`The angle: 360 ÷ ${HOLES} = ${S(GAP)}°.`, `The fraction: ${S(GAP)} ÷ 360 = 1/${HOLES} of the circle.`, `The arc: ${W29.rim}π ÷ ${HOLES} ≈ ${R(GAP_LEN.value, 1)} mm along the rim circle.`],
          'That’s the spacing of the holes along the bead seat circle in this model; real holes sit on a slightly smaller circle.'), sim('Turning wheel', turningWheel(ctx)),
          ctx.note('key', 'arc length = (angle ÷ 360) × C', 'The same angle cuts a shorter arc on a smaller wheel: arc length is proportional to the radius.'), Qs(ctx, ['al-gap-len', 'al-quarter', 'al-valve', 'al-arc-deg'])] })),
    act(ctx, 'tr-a-3', 'Activity', 'Working backwards', wb(ctx, 'rolling'), Qs(ctx, ['al-angle-from-arc', 'al-decal'])),
    kc(ctx, 'tr-a-4', ['kc-al-1', 'kc-al-2', 'kc-al-3']),
    act(ctx, 'tr-a-5', 'Independent practice', 'Turn and roll', practiceBox()),
    badgeNote(ctx, 'arcs')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Angles in the Rim
function anglesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const t = [0, 8, 20].map((v, i, a) => inscribedAt(HOLES, v, a[(i + 1) % 3], a[(i + 2) % 3]));
  const out = [
    act(ctx, 'tr-n-1', 'Lesson 3 · the rim template', 'Angles in the rim', objectives(ctx, ['Find central angles between spoke holes and match them to arcs', 'Use the inscribed angle theorem: an inscribed angle is half its arc, and an angle on a diameter is 90°', 'Find angles of triangles and quadrilaterals inscribed in the rim, and use “opposite angles add to 180°”']),
      Pa(HOOKS.angles), wb(ctx, 'central'), Qs(ctx, ['ca-central', 'ca-central-12'])),
    act(ctx, 'tr-n-2', 'Activity', 'The rim template', wb(ctx, 'inscribed'),
      predict(ctx, 'sight', { prompt: 'From hole 16, sight along lines to holes 0 and 8. The hub sees that arc as 90°. What angle do you see?', options: [{ id: '45', text: '45°', right: true }, { id: '90', text: '90°', right: false }, { id: '180', text: '180°', right: false }, { id: 'size', text: 'It depends on the wheel size', right: false }],
        reveal: () => [explain('Worked example: triangle 0-8-20', [`The arcs: hole 0 to hole 8 is 8 gaps = ${S(arcBetween(HOLES, 0, 8))}°; hole 8 to hole 20 is 12 gaps = ${S(arcBetween(HOLES, 8, 20))}°; hole 20 back round to hole 0 is 12 gaps = ${S(arcBetween(HOLES, 20, 0))}°.`,
          `The angles: each is half the arc opposite it: at hole 0, ½ × 135 = ${S(t[0])}°; at hole 8, ${S(t[1])}°; at hole 20, ½ × 90 = ${S(t[2])}°.`, `The check: ${S(t[0])} + ${S(t[1])} + ${S(t[2])} = ${S(t[0].add(t[1]).add(t[2]))} ✓.`], 'Inscribed = half the arc, wherever the vertex sits on the far side.'),
          sim('Rim template', rimTemplate(ctx)), ctx.note('key', 'inscribed = ½ arc', 'Same arc, same angle. An angle on a diameter is 90°.'), Qs(ctx, ['ca-inscribed', 'ca-same-arc', 'ca-diameter', 'ca-gaps-ins', 'ca-arc-from-ins'])] })),
    act(ctx, 'tr-n-3', 'Activity', 'Shapes in the rim', wb(ctx, 'polygons'), recap('Recap from Unit 4: ', '../wayfinder/#regular', 'Wayfinder, regular polygons'), Qs(ctx, ['ca-tri-h0', 'ca-tri-h20', 'ca-quad', 'ca-quad-test', 'ca-octagon'])),
    kc(ctx, 'tr-n-4', ['kc-ca-1', 'kc-ca-2', 'kc-ca-3', 'kc-ca-quad']),
    act(ctx, 'tr-n-5', 'Independent practice', 'Template drills', practiceBox()),
    badgeNote(ctx, 'angles')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Sidewall Band
function areaPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'tr-r-1', 'Lesson 4 · the sidewall', 'The sidewall band', objectives(ctx, ['Find the area of a circle from its radius, and compare two wheels’ areas', 'Find a sector’s area, and the angle of a sector from its area', 'Find the area of a band between two circles (an annulus) and of part of it']),
      Pa(HOOKS.area), wb(ctx, 'area'), Qs(ctx, ['ar-wheel', 'ar-rim'])),
    act(ctx, 'tr-r-2', 'Activity', 'The graphic planner', wb(ctx, 'band'),
      predict(ctx, 'area', { prompt: 'The 29er’s radius is about 5% more than the 27.5’s. Its side area is about how much more?', options: [{ id: '5', text: 'About 5%', right: false }, { id: '11', text: 'About 11%', right: true }, { id: '25', text: 'About 25%', right: false }, { id: 'same', text: 'The same', right: false }],
        reveal: () => [explain('Worked example: the 29er’s band', [`The circles: R = ${S(W29.rcm)} cm (the tire), r = ${S(W29.rimRcm)} cm (the rim).`, `The areas: ${S(W29.rcm)}² = ${S(W29.disc.coef)} and ${S(W29.rimRcm)}² = ${S(W29.rimDisc.coef)}.`, `The band: π(${S(W29.disc.coef)} − ${S(W29.rimDisc.coef)}) = ${PT(W29.band)} ≈ ${R(W29.band.value, 1)} cm².`],
          `That’s the flat room on one side of the tire. A quarter of it, ≈ ${R(W29.band.value / 4, 1)} cm², is the space for the graphic.`), sim('Graphic planner', graphicPlanner(ctx)),
          ctx.note('key', 'band = π(R² − r²)', 'Square each radius, then subtract. Areas of two circles compare as (r₁ ÷ r₂)².'), Qs(ctx, ['ar-band', 'ar-band-27', 'ar-ratio'])] })),
    act(ctx, 'tr-r-3', 'Activity', 'Room for the graphic', wb(ctx, 'sector'), Qs(ctx, ['ar-sector-disc', 'ar-sector-q', 'ar-sector-45', 'ar-graphic-angle'])),
    kc(ctx, 'tr-r-4', ['kc-ar-1', 'kc-ar-2', 'kc-ar-3']),
    act(ctx, 'tr-r-5', 'Independent practice', 'Area drills', practiceBox()),
    badgeNote(ctx, 'area')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Ground, Wall and Ledge
function tangentsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'tr-t-1', 'Lesson 5 · the floor and the wall', 'Ground, wall and ledge', objectives(ctx, ['Use the fact that a tangent is perpendicular to the radius at the point of contact', 'Use equal tangent segments from an outside point, and find a tangent’s length with the Pythagorean theorem', 'Use the segment rules for crossing chords and for a secant and a tangent, and the angle rules for chords and secants']),
      Pa(HOOKS.tangents), facts(CURVE_FACT), wb(ctx, 'tangent'), Qs(ctx, ['ts-perp', 'ts-hub-height', 'ts-wall', 'ts-tangent-angle'])),
    act(ctx, 'tr-t-2', 'Activity', 'Tangents from a point', wb(ctx, 'segments'), recap('Recap from Unit 3: ', '../panel-point/#pythagoras', 'Panel Point, the Pythagorean theorem'), Qs(ctx, ['ts-tangent-len', 'ts-equal', 'ts-secant-tangent'])),
    act(ctx, 'tr-t-3', 'Activity', 'Ground, wall and ledge', wb(ctx, 'chords'),
      predict(ctx, 'ledge', { prompt: `Both wheels meet a ${LEDGE} mm square step. Which one touches the edge farther ahead of where it touches the ground?`, options: [{ id: '29', text: 'The 29er', right: true }, { id: '27', text: 'The 27.5', right: false }, { id: 'same', text: 'The same', right: false }],
        reveal: () => [explain('Worked example: the 29er at the ledge', [`The chords: the vertical diameter through the contact point is ${W29.d} mm; the edge is ${LEDGE} mm up, so it’s cut into ${LEDGE} and ${W29.d - LEDGE}.`, `The rule: x × x = ${LEDGE} × ${W29.d - LEDGE} = ${S(LEDGE * (W29.d - LEDGE))}.`, `The root: x = √${S(LEDGE * (W29.d - LEDGE))} ≈ ${R(x29.value, 1)} mm.`],
          `Compare: the 27.5 gives √(${LEDGE} × ${W27.d - LEDGE}) ≈ ${R(x27.value, 1)} mm. The 29er meets the edge about ${R(x29.value - x27.value)} mm farther ahead.`), sim('Ground, wall and ledge', scenes(ctx)), notes(RIDING_NOTE, LEDGE_NOTE),
          ctx.note('key', 'x² = h(2r − h)', 'Crossing chords: a × b = c × d. Inside the circle, the angle is half the sum of the arcs; from outside, half the difference.'), Qs(ctx, ['ts-ledge-x', 'ts-ledge-27', 'ts-ledge-compare', 'ts-chords-angle', 'ts-secant-out'])] })),
    act(ctx, 'tr-t-4', 'For the customer', 'A bigger wheel and a square step',
      writtenResponse(ctx, 'ts-write', { prompt: 'Write two or three sentences for the customer: what does x² = h(2r − h) show about a bigger wheel and a square step? (Saved for your tutor and printed on Know Your Wheel.)', sample: 'For the same step, a bigger radius gives a bigger x, so the bigger wheel meets the edge farther ahead and its path up is less steep. That’s what “angle of curve” means in numbers. It’s geometry only, not riding advice.' }),
      ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'tr-t-5', ['kc-ts-1', 'kc-ts-2', 'kc-ts-3']),
    act(ctx, 'tr-t-6', 'Independent practice', 'Tangent and chord drills', practiceBox()),
    badgeNote(ctx, 'tangents')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  circumference: [['tr-c-1', 'What “29” means'], ['tr-c-2', 'Rollout bench'], ['tr-c-3', 'Work back from a rollout'], ['tr-c-4', 'Knowledge check'], ['tr-c-5', 'Independent practice']],
  arcs: [['tr-a-1', 'Arc measure'], ['tr-a-2', 'Turning wheel'], ['tr-a-3', 'Working backwards'], ['tr-a-4', 'Knowledge check'], ['tr-a-5', 'Independent practice']],
  angles: [['tr-n-1', 'Central angles'], ['tr-n-2', 'Rim template'], ['tr-n-3', 'Shapes in the rim'], ['tr-n-4', 'Knowledge check'], ['tr-n-5', 'Independent practice']],
  area: [['tr-r-1', 'Area of a circle'], ['tr-r-2', 'Graphic planner'], ['tr-r-3', 'Room for the graphic'], ['tr-r-4', 'Knowledge check'], ['tr-r-5', 'Independent practice']],
  tangents: [['tr-t-1', 'The floor and the wall'], ['tr-t-2', 'Tangents from a point'], ['tr-t-3', 'Ground, wall and ledge'], ['tr-t-4', 'For the customer'], ['tr-t-5', 'Knowledge check'], ['tr-t-6', 'Independent practice']]
};
const WRITTEN = { 'ts-write': 'A bigger wheel and a square step (Mission 5)' };
const KINDS = questionKinds();
// The hooks (spec A6, word for word; the brief's F4 is named as BikeRadar).
const HOOKS = {
  circumference: 'A customer at the counter: “My bike says 29 inches. How big is the wheel, really, and why does my speed sensor want a number in millimetres?” Ari slides a tire across the bench: “Read the sidewall. Then roll it.”',
  arcs: 'Ari: “This rim has 32 spoke holes. How far apart are they along the rim? And when the wheel turns a quarter, how far has the bike gone?”',
  angles: 'Ari pins a paper template of the rim to the bench: 32 holes, numbered 0 to 31 clockwise from the top. “Lines from the hub are easy. What about lines from one hole to two others?”',
  area: 'Ari: “The shop wants a graphic printed on the tire’s sidewall: the flat ring you see from the side, between the rim and the tread. How much room is there, on each wheel?”',
  tangents: 'Ari: “People say a 29er rolls over things more easily (BikeRadar). Circles can tell us what that means. Start with the floor, then the wall, then a square step.”'
};
const PAGES = { circumference: circumferencePage, arcs: arcsPage, angles: anglesPage, area: areaPage, tangents: tangentsPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['bench', 'Rollout bench'], ['turning', 'Turning wheel'], ['template', 'Rim template'], ['planner', 'Graphic planner'], ['scenes', 'Ground, wall and ledge']];
const opening = () => el('div', null, openingArt(), el('div', { class: 'tr-notes tr-open-notes' }, [FICTION_NOTE, TIRES_NOTE, RIDING_NOTE, LEDGE_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small tr-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Circumference', ['f-cf-c', 'f-cf-r', 'f-cf-roll']], ['Lesson 2', 'Arc Length', ['f-al-len', 'f-al-measure', 'f-al-app']],
  ['Lesson 3', 'Central and Inscribed Angles', ['f-ca-central', 'f-ca-ins', 'f-ca-quad']], ['Lesson 4', 'Area of Circles', ['f-ar-circle', 'f-ar-sector', 'f-ar-annulus']], ['Lesson 5', 'Tangents and Secants', ['f-ts-tangent', 'f-ts-angle', 'f-ts-chord']]];

export const LAB = {
  id: ID, title: 'Wheel Bench', eventPrefix: 'wheel-bench', rootClass: 'tr mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 7 · Circles',
    lines: ['Wheel Bench:'], accent: 'Measure Every Circle',
    lede: 'Read the sidewall. Roll the wheel. Count the holes. Meet the ledge.',
    body: `You’re the bench technician at ${SHOP.name}, a fictional bike shop. A customer asks how big a “29-inch” wheel really is, and ${SHOP.mechanic}, the head mechanic, hands you the jobs: five lessons take you from the rim’s real size to the angle between spoke holes, the tire’s sidewall and a square step, and you finish with a ${SHOP.card} card for each wheel.`,
    enter: 'Open the wheel bench →', back: 'Back to the bench →',
    meta: 'Five lessons (about 3 hours with the final and Know Your Wheel) · a final with four rounds · Know Your Wheel · progress saves on this device',
    art: opening
  },
  board: { title: 'The wheel bench', hook: 'Five lessons, two wheels. Each lesson earns a badge; all five unlock the final, Wheel Bench Technician.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your cards', title: 'Know Your Wheel', blurb: 'One printable page from your saved work: a card for each wheel, drawn to scale, with its size, circumference, spoke holes, sidewall band and ledge reach, plus your note for the customer.', hook: 'The card the customer takes home.', page: ctx => [ctx.card(null, null, knowYourWheel(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Wheel Bench Technician', blurb: 'A new batch of bench jobs on your own: fifteen questions, three from each lesson. No calculator: circle answers can be given in terms of π.',
    hook: 'Ari hands over a new batch of jobs. Circumferences, arcs, angles, areas and tangents: three questions from each lesson. Give circle answers in terms of π (like 650π) or to the nearest whole unit.',
    lockedHook: 'Complete all five lessons to unlock Wheel Bench Technician.',
    doneShort: 'Wheel Bench Technician', doneTitle: 'Wheel Bench Technician',
    doneLede: 'You rebuilt the wheels from their rims, read the arcs and angles between the holes, sized the sidewall band and met the floor, the wall and the ledge.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next batch.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Wheel Bench Technician' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Know Your Wheel cards →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'A bigger wheel and a square step', el('p', { class: 'ls-p' }, ctx.progress.written('ts-write') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Area and Volume.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View Know Your Wheel', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.WheelBench = { mount, VERSION };

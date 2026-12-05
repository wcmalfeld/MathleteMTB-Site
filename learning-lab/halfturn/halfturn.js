// Halfturn: Design the H6 Rotor (Mathlete MTB, Geometry, Unit 5:
// Transformations). The student is a junior designer at Halfturn Components,
// a fictional studio drawing the H6 six-bolt disc rotor family: slide the
// caliper out for bigger rotors, check the rotor from its other side, turn
// the bolt pattern, scale the design to three sizes while keeping the hub
// fit, and decide which design needs a direction arrow, then pass the final
// and print the H6 design sheet.
//
//   import { mount } from './halfturn.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: halfturn:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the five Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions, roots and transformation rules (frac.js, triangles.js,
// transforms.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { STUDIO, FRONT, frontAt, REAR, rearAt, move, SLOT, KITE, CLASSIC, CLASSIC180, K180, BOLT1, BOLT_R, B2, REFS, CAREERS, ROTOR_FACTS, MOUNT_FACTS, ARROW_FACT, STAR_FACT, CENTER_LOCK, CONVENTION_NOTE, MOVE_NOTE, BOLT_NOTE,
  FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE, orderOf, linesOf, S, pt, vec, RT, FR, ruleText, surdText, translate, reflect, rotate, dilate, sqrtExact, dist2, composeReflections, smallestTurn } from './logic/model.js';
import { rotorFigure, featureTable, boltTable, slotFigure, kiteFigure, mountFigure, rearFigure, badgeFigure, caliperSlide, slotMover, mirrorBench, turntable, sizeBench, patternDesigner, notes, voice } from './components/labs.js';
import { openingArt, designSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'halfturn';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// Each question's figure: the drawing it needs, never showing the asked-for value.
const FIGS = {
  'tr-slide-point': mountFigure, 'tr-same-length': mountFigure, 'tr-203': mountFigure, 'tr-rear': rearFigure, 'tr-rear-203': rearFigure, 'tr-slot-move': slotFigure,
  'rf-seen-other-side': slotFigure, 'rf-x-axis': mountFigure, 'rf-rule-x': slotFigure, 'rf-rule-yx': slotFigure, 'rf-rule-ynx': slotFigure, 'rf-slope-flip': slotFigure, 'rf-compose-180': slotFigure,
  'ro-rule-90': slotFigure, 'ro-rule-180': slotFigure, 'ro-rule-270': slotFigure, 'ro-classic': kiteFigure, 'di-cutout': kiteFigure,
  'di-centre-other': () => badgeFigure({ point: true }), 'sy-badge': () => badgeFigure()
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
// Worked examples and workbench text: √ ⟨ ⟩ → ² heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const F180 = frontAt(180), S1 = SLOT.S1, K2 = KITE.K2, K3 = KITE.K3;

// ================================================================ Lesson 1: Move the Caliper
function translatePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ht-t-1', 'Lesson 1 · the caliper', 'Slide the caliper out', objectives(ctx, ['Slide a point or a shape by a given amount', 'Write a translation as a rule, and tell which rules are translations', 'Describe a move with a vector, and find its length']),
      Pa(HOOKS.translate), el('p', { class: 'ls-small ht-facts' }, voice(MOUNT_FACTS)), notes(CONVENTION_NOTE), wb(ctx, 'translation'), wb(ctx, 'vector')),
    act(ctx, 'ht-t-2', 'Activity', 'The caliper slide', wb(ctx, 'caliper'), notes(MOVE_NOTE),
      predict(ctx, 'slide', { prompt: 'The rotor grows from 160 to 180 mm. How far does the caliper need to slide out?', options: [{ id: '20', text: '20 mm', right: false }, { id: '10', text: '10 mm', right: true }, { id: '180', text: '180 mm', right: false }, { id: 'none', text: 'It doesn’t move', right: false }],
        reveal: () => [explain('Worked example: the front caliper', [`The radius goes from 80 to 90, so the edge moves ${S(move(160, 180))} mm out along the x-axis. The vector is ${vec(F180.v)}.`,
        `The bolts: U${pt(FRONT.U)} → ${pt(F180.U)} and L${pt(FRONT.L)} → ${pt(F180.L)}. The rule is ${ruleText(F180.v)}.`, `The check: the bolts are still ${RT(sqrtExact(dist2(F180.U, F180.L)))} mm apart, because a translation keeps lengths, so the caliper still fits the 74 mm post mount.`],
        'This is the job a spacer does, modelled as a translation.'), sim('Caliper slide', caliperSlide(ctx)), notes(SETUP_NOTE, GEOMETRY_NOTE), ctx.note('key', 'half the size change', 'The caliper’s move is always half the change in diameter: the edge moves out by the change in radius.'),
          Qs(ctx, ['tr-slide-point', 'tr-same-length', 'tr-rule', 'tr-vector-read'])] })),
    act(ctx, 'ht-t-3', 'Activity', 'More caliper moves', Qs(ctx, ['tr-203', 'tr-chain', 'tr-back', 'tr-rear', 'tr-rear-length', 'tr-rear-203'])),
    act(ctx, 'ht-t-4', 'Activity', 'The slot mover', sim('Slot mover', slotMover(ctx)), ctx.note('key', 'a slide keeps everything but the position', 'Lengths, angles, slopes and the way the slot faces never change; only the coordinates do.'),
      Qs(ctx, ['tr-slot-move', 'tr-rule-write', 'tr-what-changes'])),
    kc(ctx, 'ht-t-5', ['kc-tr-1', 'kc-tr-2', 'kc-tr-3']),
    act(ctx, 'ht-t-6', 'Independent practice', 'New caliper moves', practiceBox()),
    badgeNote(ctx, 'translate')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Other Side
function reflectPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const x1 = reflect(S1, 'x-axis'), x2 = reflect(x1, 'y-axis');
  const out = [
    act(ctx, 'ht-r-1', 'Lesson 2 · the other side', 'Is it the same rotor?', objectives(ctx, ['Reflect a point or a shape over a line, including the rotor seen from its other side', 'Use the rules for the x-axis, the y-axis, y = x and y = −x', 'Show that two reflections through the hub make a rotation']),
      Pa(HOOKS.reflect), wb(ctx, 'reflection'), wb(ctx, 'otherSide'), rotorFigure({ design: 'sweep', arrow: true, flip: true, small: true, caption: 'The Sweep from its other side: the slots lean the other way, and the arrow points clockwise.' }),
      Qs(ctx, ['rf-seen-other-side', 'rf-x-axis', 'rf-rule-x', 'rf-rule-yx', 'rf-rule-ynx', 'rf-slope-flip', 'rf-direction'])),
    act(ctx, 'ht-r-2', 'Worked example', 'Two mirrors', wb(ctx, 'twoMirrors'),
      predict(ctx, 'two', { prompt: 'Reflect the slot over the x-axis, then over the y-axis. What single move does the same thing?', options: [{ id: 'refl', text: 'A reflection', right: false }, { id: 'trans', text: 'A translation', right: false }, { id: 'rot', text: 'A rotation', right: true }, { id: 'none', text: 'Nothing: it’s back where it started', right: false }],
        reveal: () => [explain('Worked example: the slot corner S1', [`The x-axis: ${pt(S1)} → ${pt(x1)}.`, `Then the y-axis: ${pt(x1)} → ${pt(x2)}.`, `Compare with a 180° rotation of S1: ${pt(rotate(S1, 180))}. It’s the same point, and it works for every corner, so the two reflections are a ${composeReflections(0, 90)}° turn about the hub.`],
          `The Classic’s mirror lines are 30° apart, so two of its reflections make a ${composeReflections(0, 30)}° turn, the step from one bolt to the next.`),
          sim('Mirror bench', mirrorBench(ctx)), ctx.note('key', 'twice the angle', 'Two mirrors through the hub make a turn of twice the angle from the first line to the second. Swap them and the turn reverses.'),
          Qs(ctx, ['rf-compose-180', 'rf-compose-name', 'rf-compose-90', 'rf-classic-lines', 'rf-order-matters', 'rf-line-other'])] })),
    kc(ctx, 'ht-r-3', ['kc-rf-1', 'kc-rf-2', 'kc-rf-3']),
    act(ctx, 'ht-r-4', 'Independent practice', 'New mirror checks', practiceBox()),
    badgeNote(ctx, 'reflect')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Six Bolts Round
function rotatePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ht-o-1', 'Lesson 3 · the bolts', 'Turn the wheel', objectives(ctx, ['Rotate a point or a shape about the hub', 'Use the rules for 90°, 180° and 270° counterclockwise rotations', 'Find the turns that carry the bolt pattern or a cutout pattern onto itself']),
      Pa(HOOKS.rotate), el('p', { class: 'ls-small ht-facts' }, voice(ROTOR_FACTS)), notes(BOLT_NOTE), wb(ctx, 'rotation'), rotorFigure({ design: 'bolts', small: true, caption: 'The six bolt holes, numbered counterclockwise from bolt 1 on the right.' }),
      Qs(ctx, ['ro-bolt-angle', 'ro-b4', 'ro-quarter'])),
    act(ctx, 'ht-o-2', 'Activity', 'The turntable', wb(ctx, 'rotSym'),
      predict(ctx, 'quarter', { prompt: 'The wheel makes a quarter turn. Does the bolt pattern look the same?', options: [{ id: 'yes', text: 'Yes', right: false }, { id: 'no', text: 'No', right: true }, { id: 'other', text: 'Only from the other side', right: false }],
        reveal: () => [explain('Worked example: S1 turned 90°', [`The rule is (x, y) → (−y, x), so ${pt(S1)} → ${pt(rotate(S1, 90))}.`, `The check: both points are √(${S1[0]}² + ${S1[1]}²) = √${S1[0] ** 2 + S1[1] ** 2} from the hub, so the distance is kept, and the new point is a quarter turn counterclockwise.`],
        'After a quarter turn of the wheel, that slot corner is up near the top of the rotor.'), sim('Turntable', turntable(ctx)), notes(STAR_FACT, SETUP_NOTE), ctx.note('key', 'every 60°', 'The bolts repeat every 60°, the Sweep’s slots every 30°, and 90° matches neither.'),
          Qs(ctx, ['ro-quarter-bolt'])] })),
    act(ctx, 'ht-o-3', 'Activity', 'The bolt at 60° and the turn rules',
      wb(ctx, 'bolt60'), el('p', { class: 'ls-small ht-recap' }, 'Recap from Unit 3: ', el('a', { href: '../panel-point/#special' }, 'Panel Point, 30-60-90 triangles'), '.'), boltTable(),
      Qs(ctx, ['ro-b2', 'ro-rule-90', 'ro-rule-180', 'ro-rule-270', 'ro-classic', 'ro-star', 'ro-maps-onto', 'ro-sym-angle', 'ro-sweep-angle', 'ro-turns']), notes(CENTER_LOCK)),
    kc(ctx, 'ht-o-4', ['kc-ro-1', 'kc-ro-2', 'kc-ro-3']),
    act(ctx, 'ht-o-5', 'Independent practice', 'New quarter turns', practiceBox()),
    badgeNote(ctx, 'rotate')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: One Design, Three Sizes
function dilatePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ht-d-1', 'Lesson 4 · three sizes', 'Scale it from the hub', objectives(ctx, ['Dilate a point or a shape from the hub or another centre', 'Find the scale factor between two rotor sizes', 'Explain what a dilation keeps and what it changes']),
      Pa(HOOKS.dilate), wb(ctx, 'dilation'), wb(ctx, 'scaleFactor'), Qs(ctx, ['di-k-180', 'di-k-203', 'di-k-back'])),
    act(ctx, 'ht-d-2', 'Activity', 'The size bench', kiteFigure(),
      predict(ctx, 'area', { prompt: 'Scale the Classic cutout from the 160 to the 180. Its area goes up by…', options: [{ id: 'k', text: '1.125 times', right: false }, { id: 'k2', text: 'about 1.27 times', right: true }, { id: 'ten', text: '10 mm²', right: false }, { id: 'same', text: 'It stays the same', right: false }],
        reveal: () => [explain('Worked example: the Classic cutout, 160 → 180', [`The scale factor: k = 90 ÷ 80 = ${FR(K180)}.`, `The corners: K2${pt(K2)} → ${pt(dilate(K2, K180))} and K3${pt(K3)} → ${pt(dilate(K3, K180))}.`,
          `The lengths: the side K2K3 is ${RT(CLASSIC.side2)}, and it becomes ${RT(CLASSIC180.side2)} (× ${String(K180)}).`, `The area: ${S(CLASSIC.area)} → ${S(CLASSIC.area)} × (${String(K180)})² = ${S(CLASSIC180.area)} mm².`], `The 180’s cutouts are ${String(K180.mul(K180))} ≈ 1.27 times the area, not ${S(K180)} times.`),
          sim('Size bench', sizeBench(ctx)), notes(FICTION_NOTE), ctx.note('key', 'k and k²', 'Lengths go up by k, area by k², and the angles never change.'), Qs(ctx, ['di-cutout', 'di-side', 'di-angle', 'di-area'])] })),
    act(ctx, 'ht-d-3', 'Halfturn’s real limit', 'Keep the hub fit', wb(ctx, 'keeps'), Qs(ctx, ['di-bolt', 'di-bolt-fit', 'di-half', 'di-props', 'di-line', 'di-centre-other', 'di-pad-link'])),
    kc(ctx, 'ht-d-4', ['kc-di-1', 'kc-di-2', 'kc-di-3']),
    act(ctx, 'ht-d-5', 'Independent practice', 'New sizes', practiceBox()),
    badgeNote(ctx, 'dilate')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Which Way It Turns
function symmetryPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'ht-s-1', 'Lesson 5 · the arrow', 'Can Halfturn drop the arrow?', objectives(ctx, ['Find every line of symmetry of a rotor pattern or a badge', 'Find the order of rotational symmetry, with slots and bolts', 'Use symmetry to make a design choice']),
      Pa(HOOKS.symmetry), wb(ctx, 'lines'), wb(ctx, 'order'), el('div', { class: 'ht-pair' }, rotorFigure({ design: 'classic', small: true, mirrors: [[0, ''], [30, ''], [60, ''], [90, ''], [120, ''], [150, '']], caption: `The Classic with its ${linesOf('classic')} mirror lines (dashed).` }), rotorFigure({ design: 'sweep', arrow: true, small: true, caption: 'The Sweep: no mirror line, so it carries an arrow.' })),
      featureTable('sweep'), Qs(ctx, ['sy-classic-lines', 'sy-classic-order', 'sy-bolts-lines', 'sy-sweep-lines', 'sy-sweep-order-slots', 'sy-sweep-order-rotor'])),
    act(ctx, 'ht-s-2', 'Activity', 'The pattern designer', wb(ctx, 'design'), el('p', { class: 'ls-small ht-facts' }, voice(ARROW_FACT)),
      predict(ctx, 'arrow', { prompt: 'Which design could Halfturn sell without an arrow?', options: [{ id: 'classic', text: 'The Classic', right: true }, { id: 'sweep', text: 'The Sweep', right: false }, { id: 'both', text: 'Both', right: false }, { id: 'neither', text: 'Neither', right: false }],
        reveal: () => [explain('Worked example: the Sweep’s symmetry', ['Lines: a slot leans one way, and its reflection leans the other, so no line folds the ring onto itself: 0 lines.', `Order: the slots repeat every 30° (order 12), and the bolts every 60°. A turn that matches both must be a multiple of 60°, so the whole rotor has order ${orderOf('sweep')}.`],
          'The Sweep has rotational symmetry but no mirror line, so mounted the other way round it’s a different-looking rotor. It keeps its arrow.'),
          sim('Pattern designer', patternDesigner(ctx)), ctx.note('key', 'the arrow rule', 'Order = the greatest common factor of the slot and bolt counts (when they’re lined up), and any slanted pattern needs an arrow.'),
          Qs(ctx, ['sy-why-arrow', 'sy-which', 'sy-design-tick', 'sy-design-8'])] })),
    act(ctx, 'ht-s-3', 'The badge and the brief', 'Write to marketing', Qs(ctx, ['sy-badge']),
      writtenResponse(ctx, 'sy-write', { prompt: 'Marketing wants the Sweep sold without its arrow. Use symmetry to explain to them what could go wrong. (Saved for your tutor and printed on your design sheet.)', sample: 'The Sweep has rotational symmetry but no line of symmetry. Fitted the other way round, it’s its own mirror image, with the slots leaning the other way, so it isn’t the design we drew. The arrow shows which way it should turn with the wheel.' }),
      ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'ht-s-4', ['kc-sy-1', 'kc-sy-2', 'kc-sy-3']),
    act(ctx, 'ht-s-5', 'Independent practice', 'New patterns', practiceBox()),
    badgeNote(ctx, 'symmetry')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  translate: [['ht-t-1', 'Translations and vectors'], ['ht-t-2', 'Caliper slide'], ['ht-t-3', 'The front caliper'], ['ht-t-4', 'Slot mover'], ['ht-t-5', 'Knowledge check'], ['ht-t-6', 'Independent practice']],
  reflect: [['ht-r-1', 'Reflections'], ['ht-r-2', 'Mirror bench'], ['ht-r-3', 'Knowledge check'], ['ht-r-4', 'Independent practice']],
  rotate: [['ht-o-1', 'Rotations'], ['ht-o-2', 'Turntable'], ['ht-o-3', 'Quarter turns and bolt 2'], ['ht-o-4', 'Knowledge check'], ['ht-o-5', 'Independent practice']],
  dilate: [['ht-d-1', 'Scale factors'], ['ht-d-2', 'Size bench'], ['ht-d-3', 'The hub fit'], ['ht-d-4', 'Knowledge check'], ['ht-d-5', 'Independent practice']],
  symmetry: [['ht-s-1', 'Lines and order'], ['ht-s-2', 'Pattern designer'], ['ht-s-3', 'The badge and the brief'], ['ht-s-4', 'Knowledge check'], ['ht-s-5', 'Independent practice']]
};
const WRITTEN = { 'sy-write': 'Why does the Sweep need its arrow? (Mission 5)' };
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  translate: 'The H6 comes in three sizes, but the fork’s caliper mount stays put. Bigger rotor, bigger circle: the caliper has to slide out to meet it. How far, and which way?',
  reflect: 'A mechanic looks at the H6 through the spokes, from the bike’s other side. The Sweep’s slots seem to lean the wrong way. Is it the same rotor?',
  rotate: 'Six bolts hold the H6 to the hub, laid out in a circle around the axle. Turn the wheel: where does each bolt go, and when does the rotor look exactly the same again?',
  dilate: 'Marketing wants the Classic in all three sizes, looking exactly the same. Scale the drawing up from the hub, but the six bolts still have to fit the same hub.',
  symmetry: 'Marketing loves the Sweep and hates the arrow printed on it. Can Halfturn drop the arrow? Use symmetry to decide.'
};
const PAGES = { translate: translatePage, reflect: reflectPage, rotate: rotatePage, dilate: dilatePage, symmetry: symmetryPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['slide', 'Caliper slide'], ['mover', 'Slot mover'], ['bench', 'Mirror bench'], ['turntable', 'Turntable'], ['sizes', 'Size bench'], ['designer', 'Pattern designer']];
const opening = () => el('div', null, openingArt(), el('p', { class: 'ls-small ht-facts' }, voice(ROTOR_FACTS)), el('div', { class: 'ht-notes ht-open-notes' }, [FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small ht-note' }, t))));
const FINAL_BY_LESSON = [['Lesson 1', 'Translations', ['f-translate', 'f-vector']], ['Lesson 2', 'Reflections', ['f-reflect', 'f-compose']], ['Lesson 3', 'Rotations', ['f-rotate', 'f-rot-sym']],
  ['Lesson 4', 'Dilations', ['f-dilate', 'f-scale']], ['Lesson 5', 'Symmetry', ['f-line-sym', 'f-order']]];

export const LAB = {
  id: ID, title: 'Halfturn', eventPrefix: 'halfturn', rootClass: 'half mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 5 · Transformations',
    lines: ['Halfturn:'], accent: 'Design the H6 Rotor',
    lede: 'Slide the caliper. Check the other side. Turn the bolts. Scale the design. Decide on the arrow.',
    body: `You’re a junior designer at ${STUDIO.name}, a fictional studio drawing the H6, a six-bolt disc rotor family in three sizes and two looks. Five lessons take you from sliding the caliper out for a bigger rotor to deciding which design needs a direction arrow, and you finish with the ${STUDIO.sheet}.`,
    enter: 'Open the design studio →', back: 'Back to the studio →',
    meta: 'Five lessons (about 2½ hours in all) · a final with four rounds · the H6 design sheet · progress saves on this device',
    art: opening
  },
  board: { title: 'The design studio', hook: 'Five lessons, one rotor family. Each lesson earns a badge; all five unlock the final, H6 Design Certified.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your design sheet', title: 'H6 design sheet', blurb: 'One printable page from your saved work: the H6-160 drawings, the sizes and caliper moves, the bolt pattern, the Sweep’s symmetry and your explanation.', hook: 'The page you hand to the studio lead.', page: ctx => [ctx.card(null, null, designSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'H6 Design Certified', blurb: 'A new set of drawings on your own: ten questions, two from each lesson.',
    hook: 'The studio lead hands you a new set of drawings to check. Slides, mirrors, turns, sizes and symmetry: two questions from each lesson.',
    lockedHook: 'Complete all five lessons to unlock H6 Design Certified.',
    doneShort: 'H6 Design Certified', doneTitle: 'H6 Design Certified',
    doneLede: 'You slid the caliper, checked the other side, turned the bolts, scaled the design and decided on the arrow.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next set of drawings.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'H6 Design Certified' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your design sheet →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'Why the Sweep keeps its arrow', el('p', { class: 'ls-p' }, ctx.progress.written('sy-write') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Similarity and Scale.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View my design sheet', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.Halfturn = { mount, VERSION };

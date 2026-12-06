// Drawing Board: Draft a Trail Bike (Mathlete MTB, Geometry, Unit 1:
// Foundations of Geometry). The student is a design intern at a fictional
// frame-design studio, drafting the side-view geometry drawing and the
// geometry chart for a fictional trail bike, Prototype P1: name every figure,
// work out the lengths and measure the angles, follow the angles around the
// steering axis, prove the reach line parallel to the ground, then pass the
// final and print the chart sheet.
//
//   import { mount } from './drawing-board.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: drawingboard:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the four Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions and angle facts (frac.js, angles.js). Works with no
// options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions, photoFigure } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { P1, M0, AT_B, STUDIO, REFS, CAREERS, FICTION_NOTE, ADVICE_NOTE, MODEL_NOTE, AFFILIATION_NOTE, pct1 } from './logic/model.js';
import { drawingFigure, figureExplorer, protractorTool, headSlider, transversalExplorer, textDescription } from './components/labs.js';
import { openingArt, chartSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'drawing-board';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function figureFor(def) {
  if (def.fig === 'p1') return () => drawingFigure();
  if (def.fig === 'p1-angles') return () => drawingFigure({ angles: 'steer', caption: 'The steering axis s crosses the reach line r at H (∠1–∠4) and the ground line g at S (∠5–∠8). r ∥ g.' });
  if (def.fig && def.fig.kind === 'reletter') return () => drawingFigure({ letters: def.fig.map, caption: 'New drawing sheet: the same P1 drawing, relettered.' });
  return null;
}
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id], fig = figureFor(def);
  return ctx.q(id, { ...o, def: fig ? { ...def, figure: fig } : def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para('Three questions on this lesson. Hints are there if you need them.'), Qs(ctx, ids));
const notes = (...ts) => el('div', { class: 'db-notes' }, ts.map(t => el('p', { class: 'ls-small db-note' }, t)));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
const wb = (ctx, key) => workbench(ctx, WORKBENCH[key]);

// ================================================================ Lesson 1: The Drawing Board
function planePage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx;
  const out = [
    openingPhoto(),   // the same real drawing as the opening screen, at the top of Mission 1 (owner, 2026-12-06)
    act(ctx, 'db-p-1', 'Lesson 1 · the brief', 'Label everything', objectives(ctx, ['Name the points, lines, rays, segments and planes in the drawing, with the right notation', 'Describe where lines and planes meet', 'Use the basic postulates']),
      Pa(`You’re a design intern at ${STUDIO}. The lead designer slides a blank drawing of ${P1.name} across the desk: “Before any numbers, label everything. Every point, line and plane gets a name.”`),
      wb(ctx, 'terms'), note('myth', 'a tube isn’t a line', 'A drawn tube stops at both ends, so it’s a segment: part of a line. The line itself goes on forever both ways.'),
      wb(ctx, 'naming'), notes(MODEL_NOTE)),
    act(ctx, 'db-p-2', 'Worked example', 'Naming the axle line',
      explain('Worked example: the axle line', ['R, B and F are on it. Any two name it: ↔RF, ↔RB or ↔BF.', `The part from R to B, with both ends, is segment RB: the rear-centre, ${P1.rc} mm.`, 'Starting at B and going forever through R is ray →BR.'], 'The chart’s “rear-centre” is a segment, but the axle line it lies on is a line.'),
      Qs(ctx, ['pl-line-name', 'pl-segment', 'pl-ray', 'pl-collinear', 'pl-plane'])),
    act(ctx, 'db-p-3', 'Activity', 'Where lines and planes meet', wb(ctx, 'intersections'),
      predict(ctx, 'axle', { prompt: 'The rear axle sticks out of the drawing, toward you. Where does it meet the frame plane?', options: [{ id: 'point', text: 'In one point', right: true }, { id: 'line', text: 'Along a line', right: false }, { id: 'none', text: 'It doesn’t', right: false }],
        reveal: () => [sim('Drawing explorer', figureExplorer(ctx)), note('key', 'the side view is a plane', 'The ground is another plane, and they meet in a line, g. The rear axle isn’t in the side view: it passes through it at one point, R. Open the 3-D view to see it.')] }),
      Qs(ctx, ['pl-intersect-lines', 'pl-intersect-planes', 'pl-axle-plane']), wb(ctx, 'postulates'), Qs(ctx, ['pl-two-points', 'pl-line-in-plane'])),
    kc(ctx, 'db-p-4', ['kc-pl-1', 'kc-pl-2', 'kc-pl-3']),
    act(ctx, 'db-p-5', 'Independent practice', 'New drawing sheet', practiceBox()),
    badgeNote(ctx, 'plane')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Geometry Chart
function chartPage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'db-c-1', 'Lesson 2 · the chart', 'Fill in the blanks', objectives(ctx, ['Find wheelbase and ground trail by adding segments, and find a missing part', 'Measure the frame’s angles with a protractor and classify them', 'Add and subtract the angles at the bottom bracket']),
      Pa('The chart has blanks. Wheelbase and ground trail aren’t measured directly: you work them out from the parts. Then measure the angles.'),
      wb(ctx, 'segment'), eq('RB + BF = RF', [['RB', 'rear-centre'], ['BF', 'front-centre'], ['RF', 'wheelbase']]),
      predict(ctx, 'fraction', { prompt: 'About what fraction of the wheelbase is the rear-centre?', options: [{ id: 'third', text: 'About a third', right: true }, { id: 'half', text: 'About half', right: false }, { id: 'twothirds', text: 'About two-thirds', right: false }],
        reveal: () => [explain('Worked example: the wheelbase', ['R, B and F are collinear with B between.', `RF = RB + BF = ${P1.rc} + ${P1.fc} = ${M0.wheelbase} mm.`, `The rear-centre is ${P1.rc} ÷ ${M0.wheelbase} ≈ ${pct1(M0.rcPercent)}% of it.`], `That’s close to the “about 35 per cent” BikeRadar describes for a typical mountain bike (F5).`),
          Qs(ctx, ['sa-wheelbase', 'sa-front-centre', 'sa-trail', 'sa-algebra', 'sa-percent'])] }),
      notes(MODEL_NOTE)),
    act(ctx, 'db-c-2', 'Activity', 'The protractor and the ruler', wb(ctx, 'protractor'), note('myth', 'two scales', `A protractor has two scales. Use the one that starts at 0 on your first ray, or you’ll read ${180 - P1.head} instead of ${P1.head}.`),
      sim('Protractor and ruler', protractorTool(ctx)), Qs(ctx, ['sa-measure-head', 'sa-classify', 'sa-classify-2'])),
    act(ctx, 'db-c-3', 'Angle addition', 'The angles at the bottom bracket', wb(ctx, 'angleAdd'),
      Pa(`At B, the seat line and the down tube split the straight angle ∠RBF: ${AT_B.RBT} + ${AT_B.TBK} + ${AT_B.KBF} = 180. (The down tube’s ${AT_B.KBF}° is a drawing value, not a chart number.)`),
      Qs(ctx, ['sa-angle-add', 'sa-angle-missing', 'sa-angle-algebra'])),
    kc(ctx, 'db-c-4', ['kc-sa-1', 'kc-sa-2', 'kc-sa-3']),
    act(ctx, 'db-c-5', 'Independent practice', 'New chart sheet', practiceBox()),
    badgeNote(ctx, 'chart')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Slacker by Degrees
function anglesPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'db-a-1', 'Lesson 3 · slacker', 'What happens to every other angle?', objectives(ctx, ['Use complementary and supplementary angles around the steering axis and seat line', 'Find vertical angles where the steering axis crosses the ground', 'Write and solve an equation when angles are given as expressions']),
      Pa(`The lead designer wants the P1 a little slacker. A slacker head angle is a smaller head angle (BikeRadar’s examples, F1; MBR’s ranges, F2). What happens to every other angle around the steering axis?`),
      wb(ctx, 'linear'), wb(ctx, 'complementary'), Qs(ctx, ['ar-supp', 'ar-comp', 'ar-seat-comp'])),
    act(ctx, 'db-a-2', 'Activity', 'The head-angle slider',
      predict(ctx, 'slack', { prompt: 'If the head angle gets slacker (smaller), the angle on the other side of the steering axis will get:', options: [{ id: 'bigger', text: 'bigger', right: true }, { id: 'smaller', text: 'smaller', right: false }, { id: 'same', text: 'stay the same', right: false }],
        reveal: () => [sim('Head-angle slider (63–66°, MBR’s range, F2)', headSlider(ctx, notes(ADVICE_NOTE))), textDescription({ angles: 'steer' }),
          note('key', 'they move together, and opposite', 'The head angle and its vertical angle move together; its supplement moves the opposite way.'), Q(ctx, 'ar-slacken'),
          writtenResponse(ctx, 'ar-why', { prompt: 'Explain why making the head angle slacker makes ∠HSG bigger. (Saved for your tutor and printed on your chart sheet.)', sample: '∠PSH and ∠HSG are a linear pair, so they always add to 180°. If the head angle goes down, the other has to go up by the same amount.' })] })),
    act(ctx, 'db-a-3', 'Vertical angles', 'Extend the steering axis below the ground', wb(ctx, 'vertical'), Qs(ctx, ['ar-vertical', 'ar-identify'])),
    act(ctx, 'db-a-4', 'Worked example', 'Angles as expressions', wb(ctx, 'solve'),
      explain('Worked example: (3x + 5)° and (5x + 15)°', ['They’re a linear pair: (3x + 5) + (5x + 15) = 180.', '8x + 20 = 180, so 8x = 160 and x = 20.', `Head angle = 3(20) + 5 = ${P1.head}°. Check: 5(20) + 15 = ${M0.headSupp}, and ${P1.head} + ${M0.headSupp} = 180.`], 'The expressions are a puzzle, but the answer is P1’s real head angle.'),
      Qs(ctx, ['ar-linear-eq', 'ar-comp-eq', 'ar-vert-eq'])),
    kc(ctx, 'db-a-5', ['kc-ar-1', 'kc-ar-2', 'kc-ar-3']),
    act(ctx, 'db-a-6', 'Independent practice', 'New angle sheet', practiceBox()),
    badgeNote(ctx, 'angles')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Parallel Lines, One Steering Axis
function parallelPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'db-l-1', 'Lesson 4 · parallel', 'Is the reach line really parallel?', objectives(ctx, ['Name the angle pairs the steering axis makes with the parallel ground and reach lines, and find their measures', 'Use angle pairs to show the reach line is (or isn’t) parallel to the ground', 'Use perpendicular lines: stack and reach, and a perpendicular to two parallels']),
      Pa('The drawing software draws the reach line “horizontal”. Is it really parallel to the ground? Prove it with angles.'),
      wb(ctx, 'transversal'), drawingFigure({ angles: 'steer', caption: 'The steering axis s crosses r at H (∠1–∠4) and g at S (∠5–∠8).' }),
      Qs(ctx, ['pp-name-pair', 'pp-corresponding', 'pp-alt-int', 'pp-same-side', 'pp-congruent'])),
    act(ctx, 'db-l-2', 'Worked example', 'Proving r ∥ g',
      predict(ctx, 'pair45', { prompt: '∠4 (at the top of the head tube) and ∠5 (the head angle at the ground):', options: [{ id: 'equal', text: 'equal', right: true }, { id: 'sum', text: 'adding to 180', right: false }, { id: 'none', text: 'no relationship', right: false }],
        reveal: () => [explain(`Worked example: ∠5 = ${P1.head}°`, ['∠4 and ∠5 are alternate interior angles.', `The software measures ∠4 = ${M0.ang[4]}° = ∠5.`, 'So r ∥ g, by the converse of the alternate interior angles theorem.'], 'The chart can measure the head angle at the ground or at the head tube and get the same number, because the reference lines are parallel (A4).'),
          wb(ctx, 'converse'), Qs(ctx, ['pp-prove', 'pp-not-parallel', 'pp-converse-eq'])] })),
    act(ctx, 'db-l-3', 'Activity', 'The transversal explorer', Pa('Pick any two angles to see their pair name and how they’re related. Then try the intern’s draft, with the reach line 1° off, and the seat line as a second transversal.'),
      sim('Transversal explorer', transversalExplorer(ctx)), Q(ctx, 'pp-seat-alt')),
    act(ctx, 'db-l-4', 'Perpendicular lines', 'Stack meets reach', wb(ctx, 'perpendicular'), Qs(ctx, ['pp-perp', 'pp-perp-transfer', 'pp-perp-distance']), note('key', 'careers', CAREERS)),
    kc(ctx, 'db-l-5', ['kc-pp-1', 'kc-pp-2', 'kc-pp-3']),
    act(ctx, 'db-l-6', 'Independent practice', 'New transversal sheet', practiceBox()),
    badgeNote(ctx, 'parallel')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  plane: [['db-p-1', 'Label everything'], ['db-p-2', 'Naming the axle line'], ['db-p-3', 'Intersections and postulates'], ['db-p-4', 'Knowledge check'], ['db-p-5', 'Independent practice']],
  chart: [['db-c-1', 'Segment addition'], ['db-c-2', 'Protractor and ruler'], ['db-c-3', 'Angle addition'], ['db-c-4', 'Knowledge check'], ['db-c-5', 'Independent practice']],
  angles: [['db-a-1', 'Supplements and complements'], ['db-a-2', 'Head-angle slider'], ['db-a-3', 'Vertical angles'], ['db-a-4', 'Angle equations'], ['db-a-5', 'Knowledge check'], ['db-a-6', 'Independent practice']],
  parallel: [['db-l-1', 'Angle pairs'], ['db-l-2', 'Proving r ∥ g'], ['db-l-3', 'Transversal explorer'], ['db-l-4', 'Perpendicular lines'], ['db-l-5', 'Knowledge check'], ['db-l-6', 'Independent practice']]
};
const WRITTEN = { 'ar-why': 'Why slacker makes ∠HSG bigger (Mission 3)' };
const KINDS = questionKinds();
const HOOKS = {
  plane: 'The lead designer slides a blank drawing across the desk: “Before any numbers, label everything. Every point, line and plane gets a name.”',
  chart: 'The chart has blanks. Wheelbase and ground trail aren’t measured directly: you work them out from the parts. Then measure the angles.',
  angles: 'The lead designer wants the P1 a little slacker. What happens to every other angle around the steering axis?',
  parallel: 'The drawing software draws the reach line “horizontal”. Is it really parallel to the ground? Prove it with angles.'
};
const PAGES = { plane: planePage, chart: chartPage, angles: anglesPage, parallel: parallelPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['figure', 'Drawing explorer'], ['view3d', '3-D view'], ['protractor', 'Protractor and ruler'], ['headAngle', 'Head-angle slider'], ['transversal', 'Transversal explorer']];
// The opening image: Colin Reay's CAD geometry drawing of his own frame (used with permission, credited in the caption).
// It's labelled real, so it isn't read as the fictional studio or its P1.
const PHOTO = new URL('../../assets/photos/drawingBoardBlueprint.jpg', import.meta.url).href;
const openingPhoto = () => photoFigure({ src: PHOTO, alt: 'A CAD side-view drawing of a full-suspension mountain bike frame: the frame tubes, rear swingarm and shock, both wheels drawn as dashed circles, and dimension lines for reach, stack, rear centre and the head tube angle.', width: 1223, height: 719, hero: true,
  caption: 'A real frame builder’s drawing: Colin Reay’s geometry for his own full-suspension bike (2021), used with permission. Its numbers are his bike’s, not the lab’s; the design studio and its P1 bike are fictional.' });
const opening = () => el('div', null, openingPhoto(), openingArt(), el('div', { class: 'db-notes db-open-notes' }, [FICTION_NOTE, ADVICE_NOTE, MODEL_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small db-note' }, t))));

export const LAB = {
  id: ID, title: 'Drawing Board', eventPrefix: 'drawingboard', rootClass: 'board mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 1 · Foundations of Geometry',
    lines: ['Drawing Board:'], accent: 'Draft a Trail Bike',
    lede: 'Label the drawing. Measure the chart. Follow the angles. Prove it’s parallel.',
    body: `You’re a design intern at ${STUDIO}, drafting the side-view geometry drawing and the geometry chart for ${P1.name}, a new trail bike. Four lessons take you from naming every point, line and plane to proving the reach line parallel to the ground, and you finish with a printable chart sheet.`,
    enter: 'Open the drawing board →', back: 'Back to the drawing board →',
    meta: 'Four lessons (about 2½ hours in all) · a final with four rounds · the P1 geometry chart sheet · progress saves on this device',
    art: opening
  },
  board: { title: 'The drawing board', hook: 'Four lessons, one bike. Each lesson earns a badge; all four unlock the final, Frame Drafter Certification.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your chart sheet', title: 'P1 geometry chart sheet', blurb: 'One printable page from your saved work: the drawing, the chart with the wheelbase and trail you computed, the angles you found, your parallel-lines reason and your explanation.', hook: 'The page you hand to the lead designer.', page: ctx => [ctx.card(null, null, chartSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Frame Drafter Certification', blurb: 'A new draft on your own: twelve questions, three from each lesson.',
    hook: 'The lead designer hands you another draft to check. Names, lengths, angles and parallels: three questions from each lesson.',
    lockedHook: 'Complete all four lessons to unlock the Frame Drafter Certification.',
    doneShort: 'Frame Drafter Certified', doneTitle: 'Frame Drafter Certified',
    doneLede: 'You named every figure in the drawing, worked out the chart’s lengths, measured and added its angles, followed the angles around the steering axis and proved the reach line parallel to the ground.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next draft.`,
    page: (ctx, Fq, key) => { const { card } = ctx, A = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Frame Drafter Certification' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), drawingFigure({ caption: 'The letters are the same on every draft. The drawing shows P1; use the round’s numbers.' }),
      card('Lesson 1', 'Points, lines and planes', A('f-name'), A('f-intersect'), A('f-postulate')),
      card('Lesson 2', 'Segments and angles', A('f-segment'), A('f-classify'), A('f-angle-add')),
      card('Lesson 3', 'Angle relationships', A('f-supp'), A('f-vertical'), A('f-eq')),
      card('Lesson 4', 'Parallel and perpendicular lines', A('f-transversal'), A('f-parallel'), A('f-perp')),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your P1 geometry chart sheet →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'Why slacker makes ∠HSG bigger', el('p', { class: 'ls-p' }, ctx.progress.written('ar-why') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Reasoning and Proof.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View my chart sheet', '#extension'] } })) },
  tutor: P => { const T = tutorOf(P); return { reveal: T.reveal, adapt: T.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.DrawingBoard = { mount, VERSION };

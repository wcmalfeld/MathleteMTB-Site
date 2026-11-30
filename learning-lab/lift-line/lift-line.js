// Lift Line: Plan the Summit Express (Mathlete Ski, Algebra 1, Unit 3:
// Linear Relationships). The student is the junior lift planner at
// Ptarmigan Ridge (fictional), presenting a new chairlift to mountain
// operations: read the mountain map, survey the towers, measure the slope,
// sort every part of the trip, model the ride at a constant speed and work
// out the capacity, then pass the final and print the proposal.
//
//   import { mount } from './lift-line.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: liftline:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the six Ski topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions (frac.js, line.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { SUMMIT, M0, TOWERS, REFS, CAREERS, FICTION_NOTE, AFFILIATION_NOTE, MODEL_NOTE, SAFETY_NOTE, RUN_NOTE, realLift, Frac, S, frac, D, thousands } from './logic/model.js';
import { mapFigure, mapReader, profileReader, groundView, slopeTriangle, realLiftChart, sortingBoard, runFigure, rideSim, capacityPlanner } from './components/labs.js';
import { openingArt, proposalSheet } from './components/proposal.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'lift-line';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function figureFor(def) {
  if (def.fig === 'map') return () => mapFigure();
  if (def.fig === 'run') return () => runFigure();
  if (def.fig && def.fig.kind === 'map') return () => mapFigure(def.fig.marks);
  return null;
}
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id], fig = figureFor(def);
  return ctx.q(id, { ...o, def: fig ? { ...def, figure: fig } : def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para('Three questions on this lesson. Hints are there if you need them.'), Qs(ctx, ids));
const notes = (ctx, ...ts) => el('div', { class: 'lift-notes' }, ts.map(t => el('p', { class: 'ls-small lift-note' }, t)));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
const wb = (ctx, key) => workbench(ctx, WORKBENCH[key]);

// ================================================================ Lesson 1: Read the Mountain Map
function mapPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'll-m-1', 'Lesson 1 · the brief', 'The operations team hands you the mountain map', objectives(ctx, ['Name the axes, the origin and the four quadrants', 'Read coordinates, including negative ones', 'Read a profile whose two axes use different scales']),
      Pa('You’re the junior lift planner at Ptarmigan Ridge. The resort wants a new detachable quad chairlift, the Summit Express, from the base area to the summit ridge. First job: where exactly are the two terminals, and how far apart are they?'),
      wb(ctx, 'quadrants'), note('myth', 'on an axis', 'A point with a 0 coordinate, like (0, −1), lies on an axis. It isn’t in any quadrant.'),
      predict(ctx, 'flat', { prompt: 'On the map, the lift line from B to T is drawn straight across. Will the lift look flat in the side view too?', options: [{ id: 'yes', text: 'Yes' }, { id: 'no', text: 'No' }, { id: 'unsure', text: 'Can’t tell' }],
        reveal: () => [Pa('Keep your prediction in mind: Lesson 4 reveals the answer.')] }),
      Qs(ctx, ['map-origin', 'map-quadrant', 'map-read', 'map-terminal'])),
    act(ctx, 'll-m-2', 'Worked example', 'How far apart are the terminals?', wb(ctx, 'negatives'),
      explain('Worked example: B(−4, −1) to T(2, −1)', ['Both have y = −1, so the line is horizontal on the map.', 'Horizontal change = 2 − (−4) = 2 + 4 = 6 squares.', 'Each square is 100 m: 6 × 100 = 600 m.'], 'The lift is 600 m long horizontally: the run we’ll use for slope.'),
      Q(ctx, 'map-distance'), sim('Map reader', mapReader(ctx))),
    act(ctx, 'll-m-3', 'Activity', 'Read the profile: two different scales', wb(ctx, 'scales'), Qs(ctx, ['map-scale', 'map-scales']), sim('Profile reader', profileReader(ctx))),
    kc(ctx, 'll-m-4', ['kc-map-1', 'kc-map-2', 'kc-map-3']),
    act(ctx, 'll-m-5', 'Independent practice', 'New map sheet', practiceBox()),
    badgeNote(ctx, 'map')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Survey the Towers
function towersPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'll-t-1', 'Lesson 2 · the survey', 'The survey crew sends a table of tower positions', objectives(ctx, ['Plot ordered pairs on the profile', 'Graph a survey table', 'Describe the pattern and predict the next point']),
      Pa('Plot the towers. Do they make a straight line? On the profile, x is the horizontal distance from the bottom terminal and E is the elevation. The vertical axis starts at 2,400 m, not 0.'),
      wb(ctx, 'patterns'), Qs(ctx, ['tow-plot', 'tow-table'])),
    act(ctx, 'll-t-2', 'Worked example', 'Follow the pattern to the top',
      explain('Worked example: from T1 and T2', [`T1 (60, ${thousands(TOWERS[0].top)}) and T2 (120, ${thousands(TOWERS[1].top)}): 60 m across, 25 m up.`, `So T3 is at (180, ${thousands(TOWERS[2].top)}).`, `Continue to T9 (540, ${thousands(TOWERS[8].top)}).`, `One more step, x = 600, gives ${thousands(M0.top)} m: the top terminal.`], 'The tower tops line up with the terminals, so the cable can run straight (A1).'),
      Qs(ctx, ['tow-next', 'tow-pattern', 'tow-top'])),
    act(ctx, 'll-t-3', 'Activity', 'The ground under the towers',
      predict(ctx, 'ground', { prompt: 'Will the ground under the towers make a straight line too?', options: [{ id: 'yes', text: 'Yes', right: false }, { id: 'no', text: 'No', right: true }],
        reveal: () => [sim('Survey plot', groundView(ctx)), note('key', 'the cable is straight; the mountain isn’t', 'Towers have different heights (12 to 18 m, fictional) so that their tops line up.'), Q(ctx, 'tow-ground')] })),
    kc(ctx, 'll-t-4', ['kc-tow-1', 'kc-tow-2', 'kc-tow-3']),
    act(ctx, 'll-t-5', 'Independent practice', 'New survey sheet', practiceBox()),
    badgeNote(ctx, 'towers')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: How Steep Is the Line?
function gradePage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'll-g-1', 'Lesson 3 · the grade', 'How steep is it?', objectives(ctx, ['Explain slope as a rate', 'Calculate slope from any two points', 'Say what a positive slope means', 'Turn a slope into a percent grade and compare real lifts']),
      Pa('The operations team asks one question first: how steep is it?'), wb(ctx, 'slope'), eq('m = (y₂ − y₁) ÷ (x₂ − x₁)', [['rise', 'the change up'], ['run', 'the change across']]),
      explain('Worked example: terminal to terminal', ['Rise = 2,650 − 2,400 = 250', 'Run = 600 − 0 = 600', `Slope = 250/600 = ${frac(M0.m)} ≈ ${D(M0.m, 3)}`, `Grade = ${frac(M0.m)} × 100 ≈ ${D(M0.grade, 1)}%`, `Climb rate: 250 m in ${S(M0.T)} s = ${S(M0.climb)} m/s`], `For every 12 m the chair travels across, it rises 5 m, and it climbs ${S(M0.climb)} m every second.`),
      Qs(ctx, ['gr-rise-run', 'gr-slope', 'gr-rate', 'gr-sign'])),
    act(ctx, 'll-g-2', 'Activity', 'The slope triangle',
      predict(ctx, 'between', { prompt: 'Is the slope between T2 and T7 more than, less than or the same as the slope between the terminals?', options: [{ id: 'more', text: 'More', right: false }, { id: 'less', text: 'Less', right: false }, { id: 'same', text: 'The same', right: true }],
        reveal: () => [Q(ctx, 'gr-two-towers'), sim('Slope triangle', slopeTriangle(ctx))] })),
    act(ctx, 'll-g-3', 'Percent grade', 'From slope to grade, and real lifts', wb(ctx, 'grade'), Q(ctx, 'gr-grade'),
      Pa('Real data sheets give the inclined length (along the cable), not the run, so the fair comparison between real lifts is the climb per metre of cable.'),
      sim('Real lifts compared (real installations)', realLiftChart()), Qs(ctx, ['gr-compare', 'gr-compare-num']), note('key', 'careers', CAREERS), notes(ctx, MODEL_NOTE, SAFETY_NOTE)),
    kc(ctx, 'll-g-4', ['kc-gr-1', 'kc-gr-2', 'kc-gr-3']),
    act(ctx, 'll-g-5', 'Independent practice', 'New slope sheet', practiceBox()),
    badgeNote(ctx, 'grade')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Up, Down, Flat, Straight Up
function signsPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx, P = ctx.progress, flat = P.getData('pred:flat', null);
  const out = [
    act(ctx, 'll-s-1', 'Lesson 4 · every part of the trip', 'Up, down, flat and straight up', objectives(ctx, ['Classify a slope as positive, negative, zero or undefined', 'Connect the sign of a slope to the direction of a line', 'Explain why a vertical line has no slope']),
      Pa('Your proposal has to describe every part of the trip: the ride up, the run back down, the flat unload ramp and the towers.'),
      note('key', 'the reveal from Lesson 1', `On the map the lift line runs straight across at y = −1: it looks flat. On the profile it climbs ${SUMMIT.rise} m. The map is a view from above; only the side view shows the slope.${flat ? ` You predicted: “${flat.text}”.` : ''}`),
      wb(ctx, 'kinds'), Qs(ctx, ['sg-up', 'sg-ramp', 'sg-direction']), Q(ctx, 'sg-run'), notes(ctx, RUN_NOTE)),
    act(ctx, 'll-s-2', 'Worked example', 'Why a tower has no slope',
      explain('Worked example: tower T5', [`From the ground (300, ${thousands(TOWERS[4].ground)}) to the top (300, ${thousands(TOWERS[4].top)})`, `Rise = ${TOWERS[4].top - TOWERS[4].ground}`, 'Run = 300 − 300 = 0', `${TOWERS[4].top - TOWERS[4].ground} ÷ 0 is undefined`], 'A vertical line has no “metres up per metre across”, because there is no “across”.'),
      Qs(ctx, ['sg-tower', 'sg-why']),
      writtenResponse(ctx, 'sg-why-text', { prompt: 'Explain in your own words why the tower has no slope. (Saved for your tutor and printed on your proposal.)', sample: 'Slope is rise ÷ run. The tower has a rise of 15 but a run of 0, and you can’t divide by 0.' })),
    act(ctx, 'll-s-3', 'Activity', 'The sorting board', Pa('Classify each segment. Each choice shows the rise ÷ run working.'), sim('Sorting board', sortingBoard(ctx)), Q(ctx, 'sg-sort')),
    kc(ctx, 'll-s-4', ['kc-sg-1', 'kc-sg-2', 'kc-sg-3']),
    act(ctx, 'll-s-5', 'Independent practice', 'New segment sheet', practiceBox()),
    badgeNote(ctx, 'signs')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Constant Cable Speed
function speedPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx, J = realLift('jordan');
  const out = [
    act(ctx, 'll-l-1', 'Lesson 5 · the ride', 'A steady 5.2 m/s', objectives(ctx, ['Recognize a constant rate', 'Decide whether a table is linear', 'Connect a table, a graph, an equation and words for the same ride']),
      Pa(`The cable moves at a steady ${S(SUMMIT.v)} m/s. What does that look like as a table, a graph and an equation?`), wb(ctx, 'linear'),
      predict(ctx, 'double', { prompt: 'If you double the time on the lift, does your elevation double?', options: [{ id: 'yes', text: 'Yes', right: false }, { id: 'no', text: 'No', right: true }, { id: 'bottom', text: 'Only from the bottom', right: false }],
        reveal: () => [Pa('Hold that thought: Lesson 6 comes back to it.')] }),
      explain('Worked example: 50 s into the ride', [`d = ${S(SUMMIT.v)} × 50 = ${S(M0.d(50))} m along the cable`, `E = 2400 + 2 × 50 = ${thousands(Number(M0.Et(50)))} m`, `Halfway along the cable (325 m) is at 325 ÷ ${S(SUMMIT.v)} = ${S(new Frac(325).div(SUMMIT.v))} s`], `At 50 s the chair is ${S(M0.d(50))} m along and ${S(M0.h(50))} m up.`),
      Qs(ctx, ['ln-table', 'ln-constant'])),
    act(ctx, 'll-l-2', 'Activity', 'Ride the Summit Express', sim('Ride', rideSim(ctx)), Qs(ctx, ['ln-which', 'ln-eq', 'ln-match'])),
    act(ctx, 'll-l-3', 'Where the model breaks', 'A real ride isn’t perfectly steady',
      Pa(`Real chairs slow down in the terminals (A3). ${J.name} at Sunday River (a real installation, F1) has ${thousands(J.incl)} m of cable at ${J.v.toFixed(1)} m/s: at full speed that’s ${D(J.fullSpeedTime, 1)} s, about ${D(J.fullSpeedTime.div(60), 1)} minutes. Sunday River says the ride takes 4.5 minutes (F7).`),
      Q(ctx, 'ln-real'), notes(ctx, MODEL_NOTE, SAFETY_NOTE)),
    kc(ctx, 'll-l-4', ['kc-ln-1', 'kc-ln-2', 'kc-ln-3']),
    act(ctx, 'll-l-5', 'Independent practice', 'New ride sheet', practiceBox()),
    badgeNote(ctx, 'speed')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 6: Riders per Minute
function capacityPage(ctx) {
  const { note, sim, para: Pa, explain, practiceBox } = ctx, dbl = ctx.progress.getData('pred:double', null);
  const out = [
    act(ctx, 'll-p-1', 'Lesson 6 · capacity', 'How many skiers can the Summit Express move?', objectives(ctx, ['Find the constant of proportionality from capacity, a table or a graph', 'Decide whether a relationship is proportional', 'Write and use y = kx']),
      wb(ctx, 'proportional'),
      note('key', 'the Lesson 5 prediction', `Does doubling the time double your elevation? No: ${thousands(Number(M0.Et(50)))} m at 50 s, but ${thousands(Number(M0.Et(100)))} m (not 5,000) at 100 s. It does double the metres climbed (${S(M0.h(50))} → ${S(M0.h(100))}).${dbl ? ` You predicted: “${dbl.text}”.` : ''}`),
      explain('Worked example: riders in 15 minutes', [`k = ${thousands(SUMMIT.cap)} ÷ 60 = ${S(M0.k)}`, `R = ${S(M0.k)} × 15 = ${S(M0.R(15))} riders`], `At full design capacity a 15-minute window moves ${S(M0.R(15))} skiers (A4: a steady flow is an ideal).`),
      Qs(ctx, ['pr-k', 'pr-eq', 'pr-use'])),
    act(ctx, 'll-p-2', 'Activity', 'The capacity planner', sim('Capacity planner', capacityPlanner(ctx)), Qs(ctx, ['pr-point', 'pr-k-table', 'pr-gap'])),
    act(ctx, 'll-p-3', 'Proportional or not?', 'A straight line isn’t always proportional', Qs(ctx, ['pr-test', 'pr-which'])),
    kc(ctx, 'll-p-4', ['kc-pr-1', 'kc-pr-2', 'kc-pr-3']),
    act(ctx, 'll-p-5', 'Independent practice', 'New capacity sheet', practiceBox()),
    badgeNote(ctx, 'capacity')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  map: [['ll-m-1', 'The brief'], ['ll-m-2', 'Terminal distance'], ['ll-m-3', 'Two scales'], ['ll-m-4', 'Knowledge check'], ['ll-m-5', 'Independent practice']],
  towers: [['ll-t-1', 'Plot the survey'], ['ll-t-2', 'The pattern'], ['ll-t-3', 'The ground'], ['ll-t-4', 'Knowledge check'], ['ll-t-5', 'Independent practice']],
  grade: [['ll-g-1', 'Rise over run'], ['ll-g-2', 'Slope triangle'], ['ll-g-3', 'Grade and real lifts'], ['ll-g-4', 'Knowledge check'], ['ll-g-5', 'Independent practice']],
  signs: [['ll-s-1', 'Four kinds'], ['ll-s-2', 'The tower'], ['ll-s-3', 'Sorting board'], ['ll-s-4', 'Knowledge check'], ['ll-s-5', 'Independent practice']],
  speed: [['ll-l-1', 'Constant rate'], ['ll-l-2', 'The ride'], ['ll-l-3', 'Where the model breaks'], ['ll-l-4', 'Knowledge check'], ['ll-l-5', 'Independent practice']],
  capacity: [['ll-p-1', 'k'], ['ll-p-2', 'Capacity planner'], ['ll-p-3', 'Proportional or not'], ['ll-p-4', 'Knowledge check'], ['ll-p-5', 'Independent practice']]
};
const WRITTEN = { 'sg-why-text': 'Why a tower has no slope (Mission 4)' };
const KINDS = questionKinds();
const HOOKS = {
  map: 'The operations team hands you the mountain map. Where exactly are the two terminals, and how far apart are they?',
  towers: 'The survey crew sends a table of tower positions. Plot them. Do they make a straight line?',
  grade: 'The operations team asks one question first: how steep is it?',
  signs: 'Your proposal has to describe every part of the trip: the ride up, the run back down, the flat unload ramp and the towers.',
  speed: 'The cable moves at a steady 5.2 m/s. What does that look like as a table, a graph and an equation?',
  capacity: 'The last question on the proposal: how many skiers can the Summit Express move?'
};
const PAGES = { map: mapPage, towers: towersPage, grade: gradePage, signs: signsPage, speed: speedPage, capacity: capacityPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['mapCursor', 'Map reader'], ['profileScale', 'Profile reader'], ['showGround', 'Survey plot'], ['slopePick', 'Slope triangle'], ['sort', 'Sorting board'], ['rideT', 'Ride'], ['capMins', 'Capacity planner']];
const opening = () => el('div', null, openingArt(), el('div', { class: 'lift-notes lift-open-notes' }, [FICTION_NOTE + ' ' + AFFILIATION_NOTE, MODEL_NOTE, SAFETY_NOTE].map(t => el('p', { class: 'ls-small lift-note' }, t))));

export const LAB = {
  id: ID, title: 'Lift Line', eventPrefix: 'liftline', rootClass: 'lift mtl dlp', noun: 'lab', brand: 'Ski',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete Ski · Algebra 1 · Unit 3 · Linear Relationships',
    lines: ['Lift Line:'], accent: 'Plan the Summit Express',
    lede: 'Read the map. Survey the towers. Measure the slope. Move the skiers.',
    body: 'You’re the junior lift planner at Ptarmigan Ridge, presenting a new detachable quad chairlift, the Summit Express, to the mountain operations team. It rises 250 m over 600 m across. Six lessons take you from the mountain map to a one-page proposal: coordinates, plotting, slope and grade, positive and negative slope, a constant-speed ride and the lift’s capacity.',
    enter: 'Open the planning office →', back: 'Back to the planning office →',
    meta: 'Six lessons (about 3½ hours in all) · a final with four rounds · the Summit Express proposal · progress saves on this device',
    art: opening
  },
  board: { title: 'The planning office', hook: 'Six lessons, one lift. Each lesson earns a badge; all six unlock the final, Lift Planner Certification.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your proposal', title: 'Summit Express proposal', blurb: 'One printable page from your saved work: the profile you plotted, your slope and grade, the classified segments, your equations, a real lift you choose and your explanation.', hook: 'The page you hand to mountain operations.', page: ctx => [ctx.card(null, null, proposalSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Lift Planner Certification', blurb: 'A new lift on your own: twelve questions, two from each lesson.',
    hook: 'Mountain operations sends another lift to check. Map, profile, slope, segments, the ride and the capacity: two questions from each lesson.',
    lockedHook: 'Complete all six lessons to unlock the Lift Planner Certification.',
    doneShort: 'Lift Planner Certified', doneTitle: 'Lift Planner Certified',
    doneLede: 'You read the map and the profile, plotted and extended a survey, measured slope and grade, sorted every part of the trip, modelled the ride and worked out the capacity.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next lift.`,
    page: (ctx, Fq, key) => { const { card } = ctx, A = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Lift Planner Certification' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      card('Lessons 1 and 2', 'The map, the profile and the towers', A('f-quad'), A('f-scale'), A('f-plot'), A('f-pattern')),
      card('Lessons 3 and 4', 'Slope, grade and direction', A('f-slope'), A('f-grade'), A('f-classify'), A('f-sign')),
      card('Lessons 5 and 6', 'The ride and the capacity', A('f-linear'), A('f-notlinear'), A('f-k'), A('f-prop')),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Summit Express proposal →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'Why a tower has no slope', el('p', { class: 'ls-p' }, ctx.progress.written('sg-why-text') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The six lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Algebra 1: Writing Linear Equations.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View my proposal', '#extension'] } })) },
  tutor: P => { const T = tutorOf(P); return { reveal: T.reveal, adapt: T.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 6`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.LiftLine = { mount, VERSION };

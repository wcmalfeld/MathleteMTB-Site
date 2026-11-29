// Pump Track Architect: Build the Flow (Mathlete MTB, Algebra 1, Unit 8:
// Quadratic Equations and Functions). The student is a junior pump-track
// designer: one baseline roller, h(x) = −(1/24)x² + (1/2)x, runs through five
// lessons (graphing, the vertex, factoring, the quadratic formula,
// applications) and the Final Design Challenge.
//
//   import { mount } from './pump-track-architect.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: pumptrackarchitect:attempt, :progress, :complete.
//
// It runs in the lesson kit's mission-board shell (each lesson is a mission,
// each with its own route, so the five topic pages open their own lesson and
// progress carries between them) and shares the Algebra 1 workbench,
// prediction-first steps, tutor panel and report. Every number comes from the
// kit's exact quadratic engine. Profiles are simplified mathematical models,
// not construction-ready engineering plans. Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, LEVEL_NAMES,
  GRAPH_IDS, graphPractice, CREST_IDS, crestPractice, MARK_IDS, markPractice, PRECISION_IDS, precisionPractice, BUILD_IDS, buildPractice, STD, VTX, FAC } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { ROLLERS, FENCES, MODEL_NOTE, DIM_NOTE, DOMAIN_NOTE, ROOST_NOTE, FENCE_NOTE, AFFILIATION_NOTE, REFS, CAREERS } from './logic/roller.js';
import { profileDesigner, rollerBuilder, crestFinder, trailMarker, discriminantExplorer } from './components/labs.js';
import { blueprintSim, roostExplorer, finalDesigner, designStudio, designSpec } from './components/build.js';
import { openingArt } from './components/visuals.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'pump-track-architect';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  const kicker = o.kicker || LEVEL_NAMES[def.level] || 'Your turn';
  if (def.type === 'build') return rollerBuilder(ctx, id, def, { ...o, kicker });
  return ctx.q(id, { ...o, kicker });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Complete this lesson: finish every activity, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
const WB = k => WORKBENCH[k];
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para('Four or five questions on this lesson. Hints are there if you need them.'), Qs(ctx, ids));

// ================================================================ Lesson 1: Shape the Flow
function graphPage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'pt-g-1', 'Lesson 1 · the brief', 'Designing your first pump-track roller', objectives(ctx, ['Recognize quadratic functions and parabolas', 'Graph a quadratic', 'Identify the opening direction', 'Describe how a changes the shape', 'Identify intercepts', 'Connect standard, vertex and factored form']),
      Pa('You’ve joined a team of mountain bike trail designers creating a pump track for a youth riding event. Rollers are the raised features riders pump through to keep their momentum without pedalling. Your first assignment: the profile of one roller.'),
      Pa('The question: how can a quadratic equation describe the shape of a pump-track roller?'), workbench(ctx, WB('forms')),
      eq('y = ax² + bx + c', [['a', 'opening direction; |a| sets the steepness'], ['b, c', 'position; c is the y-intercept']]),
      note('key', 'the roller profile', `x is distance across the feature (ft); h(x) is height above the surrounding trail (ft). ${STD} · ${VTX} · ${FAC}: three forms, one curve.`), note('key', 'sample dimensions', DIM_NOTE)),
    act(ctx, 'pt-g-2', 'Activity', 'The pump track profile designer', workbench(ctx, WB('effect-of-a')), sim('Profile designer', profileDesigner(ctx)), Qs(ctx, ['gr-quad', 'gr-down', 'gr-up'])),
    act(ctx, 'pt-g-3', 'Mission 2', 'Build the roller', Q(ctx, 'gr-build')),
    act(ctx, 'pt-g-4', 'Missions 3–5', 'Decode, intercept and compare', explain('Worked example: the three forms agree', ['Vertex form: −(1/24)(x − 6)² + 1.5', 'Expand: −(1/24)(x² − 12x + 36) + 1.5', '= −(1/24)x² + (1/2)x − 1.5 + 1.5', '= −(1/24)x² + (1/2)x  (standard)', '= −(1/24)x(x − 12)  (factored)'], 'Every form is the same function; each shows a different feature.'),
      Qs(ctx, ['gr-vform', 'gr-fform', 'gr-ints', 'gr-yint', 'gr-same', 'gr-steeper', 'gr-domain']), note('key', 'the actual feature', DOMAIN_NOTE)),
    kc(ctx, 'pt-g-5', ['gr-kc-a', 'gr-kc-open', 'gr-kc-int', 'gr-kc-form']),
    act(ctx, 'pt-g-6', 'Independent practice', 'More roller proposals', practiceBox()),
    badgeNote(ctx, 'graph')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Find the Flow
function crestPage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'pt-c-1', 'Lesson 2 · the crest', 'Where’s the top of the roller?', objectives(ctx, ['Find the vertex with x = −b/2a', 'Find and use the axis of symmetry', 'Interpret the vertex as a maximum or minimum', 'Explain the vertex in context']),
      Pa('The team has a preliminary design. Now they need to know: where is the highest point (the crest), how tall is the feature, how far from the start is the crest, and is the roller symmetric?'), workbench(ctx, WB('vertex')), eq('x = −b / 2a'),
      predict(ctx, 'crest', { prompt: 'Before calculating: where do you think the crest of a 12 ft roller is?', options: [{ id: '6', text: 'Halfway, at 6 ft', right: true }, { id: '4', text: 'At 4 ft', right: false }, { id: '12', text: 'At the end', right: false }],
        reveal: () => [explain('Worked example: the crest', ['a = −1/24, b = 1/2', 'x = −(1/2) ÷ (2 × −1/24) = −(1/2) ÷ (−1/12) = 6', 'h(6) = −(36/24) + 3 = 1.5', 'Vertex (6, 1.5); axis x = 6', '1.5 ft × 12 = 18 inches'], 'The crest is 6 ft from the start and 18 inches tall; the roller is symmetric about x = 6.'), Qs(ctx, ['cr-ab', 'cr-x', 'cr-h', 'cr-in'])] })),
    act(ctx, 'pt-c-2', 'Activity', 'The crest finder lab', workbench(ctx, WB('axis')), sim('Crest finder', crestFinder(ctx)), Qs(ctx, ['cr-axis', 'cr-maxmin', 'cr-sym'])),
    act(ctx, 'pt-c-3', 'Missions', 'Crests, symmetry and a design change', Qs(ctx, ['cr-c2', 'cr-center', 'cr-move', 'cr-move-axis', 'cr-dip']), note('key', 'dips are parabolas too', 'Between rollers a pump track has dips. A dip opens upward, so its vertex is a minimum: the lowest point.')),
    kc(ctx, 'pt-c-4', ['cr-kc-v', 'cr-kc-m', 'cr-kc-mean']),
    act(ctx, 'pt-c-5', 'Independent practice', 'More crests', practiceBox()),
    badgeNote(ctx, 'crest')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Find the Landing Points
function markPage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'pt-m-1', 'Lesson 3 · the markers', 'Where does the roller meet the trail?', objectives(ctx, ['Solve quadratics with the zero-product property', 'Rewrite equations in standard form before factoring', 'Interpret solutions in context']),
      Pa('The construction team needs to mark exact locations: where the roller begins, where it returns to ground level, and where it reaches a particular height. Solving a quadratic equation answers all three.'), workbench(ctx, WB('factoring')), eq('If AB = 0, then A = 0 or B = 0'),
      explain('Worked example: the endpoints', ['h(x) = 0', '−(1/24)x(x − 12) = 0', 'x = 0 or x − 12 = 0', 'x = 0 or x = 12'], 'The roller begins at the baseline at 0 ft and returns to it at 12 ft.'), Q(ctx, 'mk-zp')),
    act(ctx, 'pt-m-2', 'Activity', 'The trail marker challenge', sim('Trail marker challenge', trailMarker(ctx)),
      explain('Worked example: the 1.125 ft markers', ['−(1/24)x² + (1/2)x = 1.125', 'Multiply by −24: x² − 12x = −27', 'x² − 12x + 27 = 0', '(x − 3)(x − 9) = 0', 'x = 3 or x = 9'], 'Two locations, 3 ft and 9 ft from the start: one on the way up, one on the way down.'),
      Qs(ctx, ['mk-std', 'mk-fac', 'mk-roots', 'mk-in', 'mk-two'])),
    act(ctx, 'pt-m-3', 'Missions', 'Work backward and solve the design problem', Qs(ctx, ['mk-back', 'mk-back-h', 'mk-rearr', 'mk-real'])),
    kc(ctx, 'pt-m-4', ['mk-kc1', 'mk-kc2', 'mk-kc3', 'mk-kc4']),
    act(ctx, 'pt-m-5', 'Independent practice', 'More marker jobs', practiceBox()),
    badgeNote(ctx, 'mark')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Precision Builder
function precisionPage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'pt-p-1', 'Lesson 4 · precision', 'Solving the toughest track problems', objectives(ctx, ['Solve quadratics with the quadratic formula', 'Calculate and interpret the discriminant', 'Tell when there are two, one or no real solutions', 'Choose the best solving method']),
      Pa('Some target heights don’t give whole-number answers. Factoring is useful, but it doesn’t work easily for every quadratic. The quadratic formula works for all of them.'), workbench(ctx, WB('formula')),
      eq('x = (−b ± √(b² − 4ac)) / 2a', [['Δ = b² − 4ac', 'the discriminant'], ['Δ > 0', 'two real solutions'], ['Δ = 0', 'one repeated solution'], ['Δ < 0', 'no real solutions']]),
      explain('Worked example: where is the roller 1 ft high?', ['−(1/24)x² + (1/2)x = 1', 'Multiply by −24 and rearrange: x² − 12x + 24 = 0', 'a = 1, b = −12, c = 24', 'Δ = 144 − 96 = 48 > 0: two solutions', 'x = (12 ± √48)/2 = 6 ± 2√3', '≈ 2.54 ft and 9.46 ft'], 'The roller is exactly 1 ft high about 2.54 ft and 9.46 ft from its start.'),
      Qs(ctx, ['pr-abc', 'pr-disc', 'pr-count', 'pr-exact', 'pr-roots'])),
    act(ctx, 'pt-p-2', 'Activity', 'The discriminant explorer', workbench(ctx, WB('discriminant')),
      predict(ctx, 'disc', { prompt: 'A height line at 1.75 ft: how many times will it meet the roller?', options: [{ id: 'two', text: 'Twice', right: false }, { id: 'one', text: 'Once', right: false }, { id: 'none', text: 'Never', right: true }],
        reveal: () => [sim('Discriminant explorer', discriminantExplorer(ctx)), Qs(ctx, ['pr-crest', 'pr-crest-m', 'pr-above', 'pr-above-m', 'pr-pred'])] })),
    act(ctx, 'pt-p-3', 'Mission', 'Choose your method', Qs(ctx, ['pr-method1', 'pr-method2'])),
    kc(ctx, 'pt-p-4', ['pr-kc-abc', 'pr-kc-d', 'pr-kc-f', 'pr-kc-n']),
    act(ctx, 'pt-p-5', 'Independent practice', 'More precision marks', practiceBox()),
    badgeNote(ctx, 'precision')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Build the Ultimate Pump Track
function buildPage(ctx) {
  const { note, sim, para: Pa, eq, explain, practiceBox } = ctx;
  const out = [
    act(ctx, 'pt-b-1', 'Lesson 5 · Challenge A', 'Optimize the construction zone', objectives(ctx, ['Apply quadratic models to real problems', 'Find maximum and minimum values', 'Solve projectile-motion problems', 'Use quadratics for area and optimization', 'Decide which solutions make sense']),
      Pa('The project is moving from planning toward construction. The crew needs a rectangular space beside the track for tools, materials and equipment. An existing boundary forms one side; 60 ft of temporary fencing covers the other three. What dimensions give the most space?'),
      workbench(ctx, WB('optimize')), note('key', 'the constraint', FENCE_NOTE), sim('Trail Builder’s Blueprint', blueprintSim(ctx)), Qs(ctx, ['bd-len', 'bd-area', 'bd-w', 'bd-l', 'bd-max', 'bd-why', 'bd-dom'])),
    act(ctx, 'pt-b-2', 'Challenge B', 'The dirt roost', Pa('When a rider exits a berm, the rear tire can throw a little dirt into the air. Model one small particle with r(t) = −16t² + 8t + 1 (t in seconds, height in feet): it starts 1 ft up, moving upward at 8 ft/s.'),
      workbench(ctx, WB('projectile')), note('myth', 'a simplified model', ROOST_NOTE), sim('Roost trajectory explorer', roostExplorer(ctx)), Qs(ctx, ['rs-t', 'rs-max', 'rs-land', 'rs-which', 'rs-model'])),
    act(ctx, 'pt-b-3', 'Challenge C', 'The final track design', Pa('Back to the original brief: a symmetric roller with a 12 ft span, an 18 in crest, and ground-level start and finish. Write its specification, then design your own variation for the spec sheet.'),
      sim('Final roller designer', finalDesigner(ctx)), Qs(ctx, ['bd-c1', 'bd-c2']),
      writtenResponse(ctx, 'design-why', { prompt: 'Explain why your design’s solutions make sense in context: which roots are real trail locations, and what the discriminant tells the builder.', sample: 'The roots 0 and 12 are where the roller meets the trail, so the feature runs from 0 to 12 ft. At 1 ft high the formula gives about 2.54 and 9.46 ft, both on the roller and mirror images about x = 6. Δ is positive below the 1.5 ft crest (two markers), zero at the crest (one), and negative above it, because the roller never gets that high.' })),
    kc(ctx, 'pt-b-4', ['bd-kc1', 'bd-kc2', 'bd-kc3']),
    act(ctx, 'pt-b-5', 'Independent practice', 'More site plans', practiceBox()),
    badgeNote(ctx, 'build')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  graph: [['pt-g-1', 'The brief'], ['pt-g-2', 'Profile designer'], ['pt-g-3', 'Build the roller'], ['pt-g-4', 'Decode and compare'], ['pt-g-5', 'Knowledge check'], ['pt-g-6', 'Independent practice']],
  crest: [['pt-c-1', 'The crest'], ['pt-c-2', 'Crest finder'], ['pt-c-3', 'Missions'], ['pt-c-4', 'Knowledge check'], ['pt-c-5', 'Independent practice']],
  mark: [['pt-m-1', 'The endpoints'], ['pt-m-2', 'Trail markers'], ['pt-m-3', 'Work backward'], ['pt-m-4', 'Knowledge check'], ['pt-m-5', 'Independent practice']],
  precision: [['pt-p-1', 'The formula'], ['pt-p-2', 'Discriminant explorer'], ['pt-p-3', 'Choose your method'], ['pt-p-4', 'Knowledge check'], ['pt-p-5', 'Independent practice']],
  build: [['pt-b-1', 'Construction zone'], ['pt-b-2', 'Dirt roost'], ['pt-b-3', 'Final track design'], ['pt-b-4', 'Knowledge check'], ['pt-b-5', 'Independent practice']]
};
const WRITTEN = { 'design-why': 'Why the design’s solutions make sense', 'cert-explain': 'Final Design Challenge: what the discriminant tells the builder' };
const KINDS = questionKinds();
const HOOKS = {
  graph: 'How do trail builders turn equations into the curves riders love? Design your first roller profile.',
  crest: 'Every roller has a crest. Can you find it using mathematics?',
  mark: 'Use factoring to locate the important points along your track.',
  precision: 'Not every roller equation factors nicely. Can you find the answer anyway?',
  build: 'Use quadratic equations to optimize your construction project, then finish the design.'
};
const PAGES = { graph: graphPage, crest: crestPage, mark: markPage, precision: precisionPage, build: buildPage };
const practiceFor = {
  graph: { ids: GRAPH_IDS, count: ROLLERS.length, questions: graphPractice, button: 'New proposals', note: 'Intercepts and steepness.', kicker: 'Independent practice' },
  crest: { ids: CREST_IDS, count: ROLLERS.length, questions: crestPractice, button: 'New roller', note: 'The crest and its height.', kicker: 'Independent practice' },
  mark: { ids: MARK_IDS, count: ROLLERS.length, questions: markPractice, button: 'New marker job', note: 'Endpoints and markers by factoring.', kicker: 'Independent practice' },
  precision: { ids: PRECISION_IDS, count: ROLLERS.length, questions: precisionPractice, button: 'New roller', note: 'Discriminant and formula.', kicker: 'Independent practice' },
  build: { ids: BUILD_IDS, count: FENCES.length, questions: buildPractice, button: 'New site', note: 'Best width and maximum area.', kicker: 'Independent practice' }
};
const certificate = P => P.getData('certified', null);
const SLIPS = { vertex: ['vertex-sign', 'vertex-2a', 'vertex-y', 'axis-y', 'max-input'], roots: ['root-sign', 'lost-root', 'not-standard', 'zero-product'], formula: ['abc-sign', 'disc-sign', 'disc-count', 'formula-2a'], context: ['feet-inches', 'domain', 'negative-time', 'extrapolate', 'model-limit'] };
function slipCounts(P) {
  const out = { vertex: 0, roots: 0, formula: 0, context: 0 };
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, cs] of Object.entries(SLIPS)) if (cs.includes(c)) out[g]++;
  return out;
}
// Interactive tools a student has used (the "lab modes"), from what they've saved.
const MODES = [['designer', 'Profile designer'], ['crest', 'Crest finder'], ['marker', 'Trail markers'], ['disc', 'Discriminant explorer'], ['zone', 'Blueprint'], ['roost', 'Roost explorer'], ['design', 'Final designer']];

export const LAB = {
  id: ID, title: 'Pump Track Architect', eventPrefix: 'pumptrackarchitect', rootClass: 'pta mtl dlp', noun: 'module',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: MISCONCEPTIONS,
  open: {
    kicker: 'Algebra 1 · Unit 8 · Quadratic Equations and Functions',
    lines: ['Pump Track'], accent: 'Architect',
    lede: 'Build the flow. Design the curves. Master the math.',
    body: 'You’ve been recruited as a junior designer for a new pump track, inspired by the Crankworx Pump Track Challenge. Rollers and berms let riders generate speed by pumping instead of pedalling, so the shape and consistency of every feature matters. Your assignment: design a roller profile that fits the track, investigate its mathematics, and solve real design problems with quadratic equations, through five lessons and a final design challenge.',
    enter: 'Enter the design studio →', back: 'Back to the design studio →',
    meta: 'Five lessons (about 4 hours in all) · the Pump Track Profile Lab tools in every lesson · the Final Design Challenge · progress saves on this device',
    art: () => openingArt()
  },
  board: { title: 'The design studio', hook: 'Five lessons, one roller. Each lesson earns a badge; all five unlock the Final Design Challenge.',
    extra: ctx => el('div', null, designStudio(ctx, MISSION_LIST), sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS })), refsNote: MODEL_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: practiceFor[m.id] })),
  extension: { kicker: 'Your design', title: 'Roller Design Specification', blurb: 'Your roller’s full mathematical specification: every form, the crest, intercepts, precision marks and discriminant checks, ready to print.', hook: 'The spec sheet for the roller you designed.', page: ctx => [ctx.card(null, null, designSpec(ctx, MISSION_LIST, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Final Design Challenge', blurb: 'A full roller specification on your own: twelve questions across all five lessons.',
    hook: 'A design brief: span, crest height, ground-level ends. Write the forms, find the crest and intercepts, mark heights, and read the discriminant.',
    lockedHook: 'Complete all five lessons to unlock the Final Design Challenge.',
    doneShort: 'Certified architect', doneTitle: 'Certified Pump Track Architect',
    doneLede: 'You wrote a roller in three forms, found its crest and axis, factored and used the formula to place markers, read the discriminant, and optimized the build site.',
    notYet: x => `${x.right} of ${x.total} right this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try a new design brief.`,
    page: (ctx, Fq, key) => { const { card } = ctx, A = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Final Design Challenge' }); return [
      card('Part A', 'Write the equation', A('fa-standard'), A('fa-vertex'), A('fa-factored')),
      card('Part B', 'Vertex and axis', A('fb-crest'), A('fb-height'), A('fb-inches')),
      card('Part C', 'Intercepts and markers', A('fc-ends'), A('fc-mark'), A('fc-sense')),
      card('Part D', 'Precision and the discriminant', A('fd-disc'), A('fd-roots'), A('fd-count'),
        writtenResponse(ctx, 'cert-explain', { prompt: 'In a sentence or two: what does the discriminant tell a builder about a target height on this roller?', sample: 'It says how many places the roller reaches that height: two if the height is below the crest, one exactly at the crest, and none above it, because the roller is never that tall.' })),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Roller Design Specification →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS,
    nextUnit: 'Next in Algebra 1: Data and Statistics, with The Split Report.', park: null, retryLabel: 'Retry the challenge', buttons: { view: ['View my design spec', '#extension'] } }) },
  tutor: P => { const T = tutorOf(P); return { reveal: T.reveal, adapt: T.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), design: P.getData('design', null), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ['Vertex slips', String((s.slips || {}).vertex || 0)], ['Factoring slips', String((s.slips || {}).roots || 0)], ['Formula and discriminant slips', String((s.slips || {}).formula || 0)], ['Context and units slips', String((s.slips || {}).context || 0)]]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.PumpTrackArchitect = { mount, VERSION, CAREERS, DIM_NOTE, ROOST_NOTE };

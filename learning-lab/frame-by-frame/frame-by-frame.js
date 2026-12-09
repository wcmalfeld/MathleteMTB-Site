// Frame by Frame (Mathlete MTB, Physics, Unit 2: Kinematics). The student is a
// junior ride-data analyst for the film and coaching crew at Copperline Bike
// Park (fictional). Avery Lund (fictional; they/them), the crew's coach, asks
// one question about Clip 01, a slow-motion clip of one run down the park's
// intermediate jump line: what exactly happened on that run, and could we
// have predicted it? Five lessons (the frames, the graphs, the brakes, the
// arrows, the air), then the Run Report.
//
//   import { mount } from './frame-by-frame.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: frame-by-frame:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the five Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js, computed with the kit's kinematics
// and vector rules (lesson-kit/kinematics.js, vec.js); answers are typed with
// their units (lesson-kit/quantity.js). The projectile lesson links out to
// Jump Lab in a new tab. Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, FICTION_NOTE, PHYSICS_NOTE, MODEL_NOTE, FILM_NOTE, TRACKER_FACT, PHONE_FACT, GRAVITY_FACT, JUMP_FACT, EVENTS_FACT, CAREERS, REFS,
  FPS, GATES, GATE_T, GATE_FRAMES, V_TOP, DROP, RUN, DROPIN, RUN_IN, S_TAKE, T_TAKE, sAt, STOP, RAMP, RUN_VEC, START_TO_LIP, TAKEOFF, V_OUT, T_UP, AIR_T, PEAK, RANGE, KNUCKLE, GLOVE, GLOVE_T, G_CLIP, G, mag, below, N, Q as qt } from './logic/model.js';
import { frameScrubber, graphBench, brakingBench, dropTool, equationPicker, vectorBoard, airFrames, jumpLabCard, notes, voice, FIGS } from './components/labs.js';
import { openingArt, runReport } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'frame-by-frame';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// A question, with its figure (the frame table, graph or drawing it refers to) on screen with it (A7).
function Q(ctx, id, o = {}) {
  const d0 = o.def || QUESTIONS[id], def = d0.fig && FIGS[d0.fig] ? { ...d0, figure: () => FIGS[d0.fig](d0) } : d0;
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length} questions on this lesson. Type each number with its unit. Hints are there if you need them.`), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text with units and symbols heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small fbf-facts' }, voice(t));
const recap = (t, href, label) => el('p', { class: 'ls-small fbf-recap' }, t, el('a', { href }, label), '.');
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 7.5 m/s or −3.75 m/s². Any unit of the right kind works (27 km/h is 7.5 m/s). Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');

// ================================================================ Lesson 1: Frame Count
function framesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-m-1', 'Lesson 1 · frame count', 'Frame Count', objectives(ctx, ['Tell distance from displacement, and speed from velocity, on the clip’s run-out', 'Turn frame counts into time and calculate an average speed or velocity', 'Estimate the velocity at one instant from frames close on either side of it', 'Calculate an acceleration, including a negative one when the rider brakes', 'Choose a positive direction and give each velocity and acceleration its sign']),
      Pa(HOOKS.frames), facts(TRACKER_FACT), notes(FILM_NOTE), facts(PHONE_FACT), units(ctx), wb(ctx, 'frames'), wb(ctx, 'position')),
    act(ctx, 'fbf-m-2', 'Activity', 'The frame scrubber', wb(ctx, 'velocity'),
      predict(ctx, 'inst', { prompt: `Between frames 240 and 480 (1.0 s to 2.0 s) the rider covers ${N(sAt(2) - sAt(1))} m. At frame 480 itself, is the rider going faster than, slower than, or the same as ${N(sAt(2) - sAt(1))} m/s?`,
        options: [{ id: 'faster', text: 'Faster', right: true }, { id: 'slower', text: 'Slower', right: false }, { id: 'same', text: 'The same', right: false }],
        reveal: () => [explain('Worked example: the timing gates and the frames', [`Given: gates ${N(GATES.d)} m apart on the run-in; the rider crosses them ${GATE_FRAMES} frames apart; ${FPS} frames per second.`,
          `Time: ${GATE_FRAMES} ÷ ${FPS} = ${qt(GATE_T, 's')}.`, `Average velocity: v = Δs/Δt = ${N(GATES.d)} m ÷ ${N(GATE_T)} s = ${qt(V_TOP, 'm/s')}, positive (the direction of travel).`],
          'The frames and the gates agree. On the run-in the speed is constant, so the average is also the speed at every instant there. On the drop-in it isn’t: the rider is speeding up, so at frame 480 they’re going faster than the average of the second before.'),
          sim('Frame scrubber', frameScrubber(ctx)),
          ctx.note('key', 'an instant is a short interval', 'Average velocity = Δs ÷ Δt. Shrink the interval around a frame and the average settles on the instantaneous velocity.'), Qs(ctx, ['m-frames', 'm-gate', 'm-avg', 'm-inst', 'm-inst-choice'])] })),
    act(ctx, 'fbf-m-3', 'Activity', 'Acceleration, signs and the run-out', wb(ctx, 'accel'), wb(ctx, 'reference'), Qs(ctx, ['m-acc', 'm-brake-acc', 'm-frame', 'm-flip', 'm-distance', 'm-displacement', 'm-roundtrip']), write(ctx, 'm-write')),
    kc(ctx, 'fbf-m-4', ['kc-m-1', 'kc-m-2', 'kc-m-3', 'kc-m-4']),
    act(ctx, 'fbf-m-5', 'Independent practice', 'New gate reading, new braking zone', practiceBox()),
    badgeNote(ctx, 'frames')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Graphs
function graphsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-g-1', 'Lesson 2 · the graphs', 'The Graphs', objectives(ctx, ['Read velocity from the slope of a position–time graph, including a tangent’s slope', 'Read velocity and acceleration from a velocity–time graph', 'Find a displacement from the area under a velocity–time graph', 'Pick or sketch the matching x–t, v–t and a–t graphs for a stretch of the run']),
      Pa(HOOKS.graphs), recap('Recap from Algebra 1: ', '../slope-lab/', 'Map the Line, slope as a rate of change'), wb(ctx, 'xt'), wb(ctx, 'vt')),
    act(ctx, 'fbf-g-2', 'Activity', 'The graph bench',
      predict(ctx, 'areas', { prompt: `On the v–t graph, the drop-in is a sloped line and the run-in is level. They last ${N(DROP.t)} s and ${N(RUN.t)} s. Did the rider cover more ground on the drop-in, on the run-in, or the same on each?`,
        options: [{ id: 'drop', text: 'The drop-in', right: false }, { id: 'run', text: 'The run-in', right: false }, { id: 'same', text: 'The same', right: true }],
        reveal: () => [explain('Worked example: how far before the lip?', [`Given: the v–t graph rises from 0 to ${N(V_TOP)} m/s over 0–${N(DROP.t)} s, then stays at ${N(V_TOP)} m/s to ${N(T_TAKE)} s.`,
          `Area 1 (triangle): ½ × ${N(DROP.t)} s × ${N(V_TOP)} m/s = ${qt(DROPIN.dx, 'm')}.`, `Area 2 (rectangle): ${N(RUN.t)} s × ${N(V_TOP)} m/s = ${qt(RUN_IN, 'm')}.`, `Displacement: ${qt(S_TAKE, 'm')}, where the lip is.`],
          'The graph alone, with no stopwatch on the course, tells the crew how long the run to the lip is.'),
          sim('Graph bench', graphBench(ctx)),
          ctx.note('key', 'slope down, area up', 'The slope of x–t is v; the slope of v–t is a. The area under v–t is the displacement.'), Qs(ctx, ['g-xt-shape', 'g-xt-slope', 'g-tangent', 'g-vt-read', 'g-vt-slope'])] })),
    act(ctx, 'fbf-g-3', 'Activity', 'Areas and matching graphs', wb(ctx, 'area'), recap('Recap from Geometry: ', '../runoff/#cut', 'Runoff, areas of triangles and rectangles'), Qs(ctx, ['g-area-dropin', 'g-area-total', 'g-area-runout']), wb(ctx, 'match'), Qs(ctx, ['g-at', 'g-sketch']), write(ctx, 'g-write')),
    kc(ctx, 'fbf-g-4', ['kc-g-1', 'kc-g-2', 'kc-g-3']),
    act(ctx, 'fbf-g-5', 'Independent practice', 'New run graph', practiceBox()),
    badgeNote(ctx, 'graphs')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Speed Up, Slow Down
function brakesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-c-1', 'Lesson 3 · speed up, slow down', 'Speed Up, Slow Down', objectives(ctx, ['Choose the constant-acceleration equation that fits what you know and what you’re asked', 'Calculate a stopping distance, and explain why doubling the speed quadruples it', 'Solve free-fall problems with g = 9.8 m/s², and measure g from the clip’s frames', 'Solve a two-stage run by carrying the speed from one stage to the next']),
      Pa(HOOKS.brakes), wb(ctx, 'equations'), sim('Equation picker', equationPicker(ctx)), Qs(ctx, ['c-choose', 'c-dropin-v', 'c-dropin-x'])),
    act(ctx, 'fbf-c-2', 'Activity', 'The braking bench', wb(ctx, 'stopping'),
      predict(ctx, 'double', { prompt: `The rider stops in ${N(STOP.dx)} m from ${N(V_TOP)} m/s. With the same brakes, how far from ${N(2 * V_TOP)} m/s?`,
        options: [15, 22.5, 30, 60].map(d => ({ id: 'd' + d, text: `${N(d)} m`, right: Math.abs(d - 4 * STOP.dx) < 1e-9 })),
        reveal: () => [explain('Worked example: the stop', [`Given: v₀ = ${N(V_TOP)} m/s, v = 0, a = ${N(STOP.a)} m/s² (positive is forward).`, 'Wanted: Δx. No time is given, so use v² = v₀² + 2aΔx.',
          `Steps: 0 = ${N(V_TOP)}² + 2(${N(STOP.a)})Δx, so Δx = ${N(V_TOP * V_TOP)} ÷ ${N(-2 * STOP.a)} = ${qt(STOP.dx, 'm')}.`],
          `The braking zone has to be at least ${qt(STOP.dx, 'm')}, at this speed and this deceleration. From twice the speed, it’s four times as long.`),
          sim('Braking bench', brakingBench(ctx)), ctx.note('key', 'v squared', 'd = v² ÷ 2a: double the speed, four times the distance.'), Qs(ctx, ['c-stop', 'c-double', 'c-why'])] })),
    act(ctx, 'fbf-c-3', 'Activity', 'The drop and the two-stage run', facts(GRAVITY_FACT), wb(ctx, 'freefall'),
      explain('Worked example: the glove', [`Given: the glove falls ${N(GLOVE.h)} m in ${GLOVE.frames} frames.`, `Steps: t = ${GLOVE.frames} ÷ ${FPS} = ${qt(GLOVE_T, 's')}, and g = 2h/t² = 2(${N(GLOVE.h)}) ÷ ${N(GLOVE_T * GLOVE_T)} = ${qt(G_CLIP, 'm/s²')}.`],
        'The clip has measured gravity, and got the value the course uses.'),
      sim('Drop', dropTool(ctx)), Qs(ctx, ['c-glove-t', 'c-glove-g', 'c-glove-v', 'c-tower']), wb(ctx, 'stages'), Qs(ctx, ['c-multi-d', 'c-multi-t']), write(ctx, 'c-write')),
    kc(ctx, 'fbf-c-4', ['kc-c-1', 'kc-c-2', 'kc-c-3']),
    act(ctx, 'fbf-c-5', 'Independent practice', 'New braking zone, new drop', practiceBox()),
    badgeNote(ctx, 'brakes')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Arrows
function vectorsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-v-1', 'Lesson 4 · arrows', 'Arrows', objectives(ctx, ['Tell scalar and vector quantities apart', 'Split a displacement or a velocity into horizontal and vertical components', 'Add vectors tip to tail and by components, and subtract them to find a change in velocity', 'Find a resultant’s size and direction']),
      Pa(HOOKS.vectors), wb(ctx, 'scalars'), Qs(ctx, ['v-scalar']), recap('Recap from Geometry: ', '../panel-point/', 'Panel Point, right triangles and the Pythagorean theorem'), wb(ctx, 'components')),
    act(ctx, 'fbf-v-2', 'Activity', 'The vector board',
      predict(ctx, 'straight', { prompt: `The rider rode ${N(DROPIN.dx)} m down the drop-in and ${N(RUN_IN)} m along the run-in. Is the straight-line distance from the start to the lip ${N(S_TAKE)} m, less, or more?`,
        options: [{ id: 'same', text: `${N(S_TAKE)} m`, right: false }, { id: 'less', text: 'Less', right: true }, { id: 'more', text: 'More', right: false }],
        reveal: () => [explain('Worked example: start to lip', [`The drop-in: ${N(DROPIN.dx)} m down a ramp that drops 3 m for every 4 m across. Across = ${N(DROPIN.dx)} × 4/5 = ${N(RAMP.x)} m; down = ${N(DROPIN.dx)} × 3/5 = ${N(-RAMP.y)} m, so (${N(RAMP.x)}, ${N(RAMP.y)}) m.`,
          `The run-in: (${N(RUN_VEC.x)}, 0) m.`, `Sum: (${N(START_TO_LIP.x)}, ${N(START_TO_LIP.y)}) m.`, `Resultant: √(${N(START_TO_LIP.x)}² + ${N(-START_TO_LIP.y)}²) ≈ ${qt(mag(START_TO_LIP), 'm')}, at tan⁻¹(${N(-START_TO_LIP.y)}/${N(START_TO_LIP.x)}) ≈ ${qt(below(START_TO_LIP), '°')} below horizontal.`],
          `The displacement (${qt(mag(START_TO_LIP), 'm')}) is less than the distance ridden (${qt(S_TAKE, 'm')}), because the path bends at the bottom of the ramp.`),
          sim('Vector board', vectorBoard(ctx)), ctx.note('key', 'components make arrows arithmetic', 'Across = A cos θ, up = A sin θ. Add the across parts and the up parts separately.'), Qs(ctx, ['v-ramp-x', 'v-ramp-y', 'v-take-x', 'v-take-y'])] })),
    act(ctx, 'fbf-v-3', 'Activity', 'Adding arrows', wb(ctx, 'adding'), wb(ctx, 'resultant'), Qs(ctx, ['v-sum-x', 'v-sum-mag', 'v-sum-angle', 'v-land', 'v-dv']), write(ctx, 'v-write')),
    kc(ctx, 'fbf-v-4', ['kc-v-1', 'kc-v-2', 'kc-v-3']),
    act(ctx, 'fbf-v-5', 'Independent practice', 'New arrow, new sum', practiceBox()),
    badgeNote(ctx, 'vectors')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Air Time
function airPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-p-1', 'Lesson 5 · air time', 'Air Time', objectives(ctx, ['Find the takeoff velocity’s components, from the angle or from the air frames', 'Explain why horizontal and vertical motion in the air don’t affect each other', 'Calculate time to the peak, airtime, peak height and range', 'Predict where a rider touches down, including on a downslope, and check it in Jump Lab', 'Explain how takeoff speed and angle change the airtime and range']),
      Pa(HOOKS.air), facts(JUMP_FACT), facts(EVENTS_FACT), notes(PHYSICS_NOTE), wb(ctx, 'independence')),
    act(ctx, 'fbf-p-2', 'Activity', 'The air frames',
      predict(ctx, 'gaps', { prompt: 'In the air, the frames show the rider’s x every 48 frames. Do the gaps between those positions grow, shrink or stay the same?',
        options: [{ id: 'grow', text: 'Grow', right: false }, { id: 'shrink', text: 'Shrink', right: false }, { id: 'same', text: 'Stay the same', right: true }],
        reveal: () => [explain('Worked example: from the lip to lip height', [`Given: takeoff ${N(TAKEOFF.speed)} m/s at ${TAKEOFF.deg}°; g = ${N(G)} m/s².`, `Components: vₓ = ${N(TAKEOFF.speed)} cos ${TAKEOFF.deg}° ≈ ${qt(V_OUT.vx, 'm/s')}; v_y = ${N(TAKEOFF.speed)} sin ${TAKEOFF.deg}° = ${qt(V_OUT.vy, 'm/s')}.`,
          `Up: t_up = ${N(V_OUT.vy)} ÷ ${N(G)} ≈ ${qt(T_UP, 's')}; peak = ${N(V_OUT.vy)}² ÷ ${N(2 * G)} ≈ ${qt(PEAK, 'm')}.`, `Airtime to lip height: 2 × ${N(T_UP)} ≈ ${qt(AIR_T, 's')} (about ${Math.round(AIR_T * FPS)} frames).`, `Across: ${N(V_OUT.vx)} × ${N(AIR_T)} ≈ ${qt(RANGE, 'm')}.`],
          `That’s past the knuckle (${N(KNUCKLE)} m), so the rider clears the deck by about ${qt(RANGE - KNUCKLE, 'm')} and comes down on the landing slope.`),
          sim('Air frames', airFrames(ctx)), ctx.note('key', 'two motions, one clock', 'Across: steady vₓ. Up and down: v_y changes by g every second. The same t runs both.'), Qs(ctx, ['p-indep', 'p-comp', 'p-drop-t', 'p-drop-x'])] })),
    act(ctx, 'fbf-p-3', 'Activity', 'Airtime, peak, range and the touchdown', wb(ctx, 'flight'), Qs(ctx, ['p-tup', 'p-airtime', 'p-peak', 'p-range', 'p-clear']), wb(ctx, 'launch'), Qs(ctx, ['p-double', 'p-angle']),
      wb(ctx, 'landing'), Qs(ctx, ['p-land-x', 'p-land-y']), sim('Check it in Jump Lab', jumpLabCard(ctx)), write(ctx, 'p-write'), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'fbf-p-4', ['kc-p-1', 'kc-p-2', 'kc-p-3']),
    act(ctx, 'fbf-p-5', 'Independent practice', 'New takeoff, new drop', practiceBox()),
    badgeNote(ctx, 'air')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  frames: [['fbf-m-1', 'Frame Count'], ['fbf-m-2', 'Frame scrubber'], ['fbf-m-3', 'Acceleration and signs'], ['fbf-m-4', 'Knowledge check'], ['fbf-m-5', 'Independent practice']],
  graphs: [['fbf-g-1', 'The Graphs'], ['fbf-g-2', 'Graph bench'], ['fbf-g-3', 'Areas and matching'], ['fbf-g-4', 'Knowledge check'], ['fbf-g-5', 'Independent practice']],
  brakes: [['fbf-c-1', 'Speed Up, Slow Down'], ['fbf-c-2', 'Braking bench'], ['fbf-c-3', 'The drop'], ['fbf-c-4', 'Knowledge check'], ['fbf-c-5', 'Independent practice']],
  vectors: [['fbf-v-1', 'Arrows'], ['fbf-v-2', 'Vector board'], ['fbf-v-3', 'Adding arrows'], ['fbf-v-4', 'Knowledge check'], ['fbf-v-5', 'Independent practice']],
  air: [['fbf-p-1', 'Air Time'], ['fbf-p-2', 'Air frames'], ['fbf-p-3', 'Flight and touchdown'], ['fbf-p-4', 'Knowledge check'], ['fbf-p-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word, with the clip's numbers from the model).
const HOOKS = {
  frames: `${CREW.coach.split(' ')[0]} drops the clip on the bench. “The timing gates say ${N(GATE_T)} seconds. The clip says ${GATE_FRAMES} frames. Are they telling the same story? And how fast was the rider going at exactly two seconds, not on average?”`,
  graphs: `${CREW.coach.split(' ')[0]} pins two graphs of the ground run to the board, one of position and one of speed. “A coach reads these at a glance. Where did the rider speed up, hold, and brake, and how far did they go?”`,
  brakes: `${CREW.coach.split(' ')[0]} points at the run-out. “The rider stopped in ${N(STOP.dx)} metres. If they’d come in twice as fast, would they need ${N(2 * STOP.dx)} metres? And can the clip tell us what g is?”`,
  vectors: `${CREW.coach.split(' ')[0]} freezes the clip at the lip. “A speed says how fast. A velocity also says which way, and that’s what decides the jump. Let’s draw the arrows.”`,
  air: `${CREW.coach.split(' ')[0]} plays the jump at quarter speed. “From the frames at the lip, could you have told me where the rider would touch down, before they did?”`
};
const PAGES = { frames: framesPage, graphs: graphsPage, brakes: brakesPage, vectors: vectorsPage, air: airPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['scrub', 'Frame scrubber'], ['bench', 'Graph bench'], ['brake', 'Braking bench'], ['drop', 'Drop'], ['picker', 'Equation picker'], ['board', 'Vector board'], ['air', 'Air frames'], ['jumplab', 'Jump Lab']];
const opening = () => el('div', null, openingArt(), el('div', { class: 'fbf-notes fbf-open-notes' }, [FICTION_NOTE, PHYSICS_NOTE].map(t => el('p', { class: 'ls-small fbf-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Motion in One Dimension', ['f-m-gate', 'f-m-acc', 'f-m-disp']], ['Lesson 2', 'Motion Graphs', ['f-g-slope', 'f-g-area', 'f-g-vt']], ['Lesson 3', 'Constant Acceleration and Free Fall', ['f-c-stop', 'f-c-fall', 'f-c-multi']],
  ['Lesson 4', 'Vectors', ['f-v-comp', 'f-v-res', 'f-v-dir']], ['Lesson 5', 'Projectile Motion', ['f-p-air', 'f-p-range', 'f-p-drop']]];

export const LAB = {
  id: ID, title: 'Frame by Frame', eventPrefix: 'frame-by-frame', rootClass: 'fbf mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 2 · Kinematics',
    lines: ['Frame by'], accent: 'Frame',
    lede: 'Count the frames. Read the graphs. Work out the brakes. Draw the arrows. Predict the air.',
    body: `${CREW.park}’s film and coaching crew filmed one run down ${CREW.line} in slow motion: ${CREW.clip}, ${FPS} frames per second, side on. You’re the crew’s junior ride-data analyst, and ${CREW.coach}, the coach, asks one question: what exactly happened on that run, and could we have predicted it? Five lessons take you from the frames to the air, and you finish with the ${CREW.report}.`,
    enter: 'Open the clip →', back: 'Back to the clip →',
    meta: 'Five lessons (about 3½ hours with the final and the Run Report) · a final with four rounds · the Run Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The editing bench', hook: 'Five lessons, one clip. Each lesson earns a badge; all five unlock the final, Ride-Data Analyst.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Run Report', blurb: 'One printable page from your saved work: the clip’s timing, graphs, braking, arrows and jump, your Jump Lab readings and your notes for the crew.', hook: `The report ${CREW.coach.split(' ')[0]} takes to the crew.`, page: ctx => [ctx.card(null, null, runReport(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Ride-Data Analyst', blurb: 'A new clip on your own: fifteen questions, three from each lesson. Every number answer needs its unit.',
    hook: `${CREW.coach.split(' ')[0]} hands over a new clip. Frames, graphs, equations, arrows and the air: three questions from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock Ride-Data Analyst.',
    doneShort: 'Ride-Data Analyst', doneTitle: 'Ride-Data Analyst',
    doneLede: 'You counted the frames, read the graphs, worked out the brakes, drew the arrows and predicted the air.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next clip.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Ride-Data Analyst' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Run Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Forces and Newton’s Laws.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Run Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = [FICTION_NOTE, PHYSICS_NOTE, MODEL_NOTE, FILM_NOTE];

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.FrameByFrame = { mount, VERSION };

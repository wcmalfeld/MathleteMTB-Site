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
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN,
  LEVELS, ENGINEER, ENGINEER_WRITTEN, CHALLENGE_IDS, ENGINEER_MINUTES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, FICTION_NOTE, PHYSICS_NOTE, MODEL_NOTE, FILM_NOTE, TRACKER_FACT, PHONE_FACT, GRAVITY_FACT, JUMP_FACT, EVENTS_FACT, CAREERS, REFS,
  REACT, CLIP03,
  FPS, GATES, GATE_T, GATE_FRAMES, V_TOP, DROP, RUN, DROPIN, RUN_IN, S_TAKE, T_TAKE, sAt, STOP, RAMP, RUN_VEC, START_TO_LIP, TAKEOFF, V_OUT, T_UP, AIR_T, PEAK, RANGE, KNUCKLE, GLOVE, GLOVE_T, G_CLIP, G, mag, below, N, Q as qt } from './logic/model.js';
import { frameScrubber, graphBench, brakingBench, dropTool, equationPicker, vectorBoard, airFrames, jumpLabCard, notes, voice, FIGS } from './components/labs.js';
import { openingArt, runReport } from './components/sheet.js';
import { photo, photoCredits, PHOTO_NOTE } from './components/photos.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.1.0';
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
// A short written answer. Saving it refreshes the page's live parts (a bench's status, the Lead Analyst note).
const write = (ctx, id) => {
  const w = writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
  const ta = w.querySelector && w.querySelector('textarea');
  if (ta) ta.addEventListener('change', () => ctx.refresh());
  return w;
};
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 7.5 m/s or −3.75 m/s². Any unit of the right kind works (27 km/h is 7.5 m/s). Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');

// ================================================================ the three levels (spec addendum 1, A6)
// "In plain words" (open at Explore) and "Go deeper" (open at Engineer), word for word from the addendum.
const LEVEL_TEXT = {
  frames: {
    plain: ['Frames are a clock: time = frames ÷ 240.', 'Distance is how far you went; displacement is where you ended up, with a sign.', 'Average velocity = displacement ÷ time; average speed = distance ÷ time.',
      'Instantaneous velocity is the speed and direction at one moment, like a speedometer.', 'Acceleration = change in velocity ÷ time. Slowing down while moving forward gives a negative acceleration.'],
    words: 'frame rate, position, distance, displacement, speed, velocity, acceleration, reference frame',
    deeper: [['Every measurement has a range.', `A crossing is read to the nearest frame, so “${GATE_FRAMES} frames” could be ${GATE_FRAMES - 1} to ${GATE_FRAMES + 1}. The gate speed is then somewhere from ${N(GATES.d)} ÷ (${GATE_FRAMES + 1}/${FPS}) to ${N(GATES.d)} ÷ (${GATE_FRAMES - 1}/${FPS}). Film slower and each frame is a bigger slice of time, so the range grows.`],
      ['Centred beats forward.', 'With constant acceleration, an average over an interval centred on an instant gives that instant’s velocity exactly. An interval that starts at the instant (a forward difference) overshoots by ½aΔt. This is why the estimate at frame 480 used the frames on both sides.'],
      ['Velocity depends on who’s watching.', 'A camera moving alongside sees the rider’s velocity minus its own. Relative velocity = v_rider − v_camera.']]
  },
  graphs: {
    plain: ['On an x–t graph, steeper means faster.', 'On a v–t graph, the height is the velocity, the slope is the acceleration, and the area is the displacement.', 'A level line on v–t means a steady speed.'],
    words: 'slope, tangent, chord, area under a graph, x–t, v–t, a–t',
    deeper: [['Acceleration straight from positions.', 'Take three frames equally spaced by Δt, with positions s₁, s₂ and s₃. The change in the changes, (s₃ − 2s₂ + s₁) ÷ Δt², is the acceleration. It’s the slope of the slope, from data alone.'],
      ['Somewhere, the instant equals the average.', 'If the velocity changes smoothly, there’s a moment when the instantaneous velocity equals the average velocity over the whole interval. On a v–t graph, that’s where the line crosses the average’s height.'],
      ['Area under a–t is the change in velocity.', 'Real brakes take a moment to bite, so a doesn’t jump straight to its full value. Split the a–t area into a triangle and a rectangle, just as with v–t.']]
  },
  brakes: {
    plain: ['With steady acceleration, four equations link distance, starting speed, final speed, acceleration and time. Pick the one that leaves out what you don’t know.', 'Stopping distance is v² ÷ 2a, so twice the speed needs four times the room.', 'Dropped things speed up downward at 9.8 m/s² in the model.'],
    words: 'constant acceleration, kinematic equation, stopping distance, free fall, g',
    deeper: [['Reaction distance.', `Before the brakes go on, the rider travels at full speed for the reaction time: d = v·t_r + v²/2a. The first part grows with v and the second with v², so doubling the speed multiplies the total by between 2 and 4. The ${N(REACT)} s used here is a classroom number for this lab, not a measured human reaction time.`],
      ['Two roots, one answer.', 'Δx = v₀t + ½at² is a quadratic in t. When you solve it, one root can describe a time the model doesn’t cover (after the rider has stopped, the equation would run them backwards). Keep the root that fits the motion.'],
      ['How sure is g?', `The glove’s ${GLOVE.frames} frames could be ${GLOVE.frames - 1} or ${GLOVE.frames + 1}. Since g = 2h/t², a small error in t makes about twice the percentage error in g.`]]
  },
  vectors: {
    plain: ['A scalar is just a size. A vector is a size and a direction, drawn as an arrow.', 'Any arrow splits into “across” and “up or down”.', 'Add arrows tip to tail, or add their across parts and their up parts.'],
    words: 'scalar, vector, magnitude, direction, component, resultant',
    deeper: [['Relative velocity in 2-D.', 'Subtract the watcher’s velocity from the rider’s, component by component. A camera drone flying level at the rider’s vₓ sees no across motion at all, only the up-and-down part.'],
      ['Average acceleration is a vector too.', 'a_avg = Δv ÷ Δt. Over the flight, Δv points straight down.'],
      ['Components along a tilted axis.', 'Turn your axes to line up with the landing slope. The velocity’s part along the slope is the speed × cos(angle between them), and its part into the slope is the speed × sin(that angle). The same speed can hit a slope much more gently than a flat landing. This is physics, not advice on speed, angle or building jumps.']]
  },
  air: {
    plain: ['In the air, across and up-and-down happen separately: steady across, and up-and-down like a dropped glove.', 'Up takes as long as down (to the same height).', 'More speed means much more distance.'],
    words: 'projectile, takeoff angle, airtime, peak, range, touchdown',
    deeper: [['Run it backwards.', 'If the frames show when the rider peaks, v_y = g·t_peak, and the angle of the lip gives the speed: v = v_y ÷ sin θ. That’s how an analyst gets a takeoff speed from a clip with no speed gun.'],
      ['The range formula has a maximum.', 'At lip height, R = v² sin 2θ / g, largest at 45° in the model. Real riders and real jumps don’t follow it: the Projectile Motion Lab’s angle slider stops at 35°. This is physics, not advice on speed, angle or building jumps.'],
      ['When the model breaks.', 'Air resistance pushes against the velocity. It slows the across motion, lowers the peak, and makes the way down steeper than the way up, so the real path isn’t a perfect parabola.']]
  }
};
const plainWords = (ctx, mid) => { const T = LEVEL_TEXT[mid]; return ctx.levelBlock('explore', 'In plain words',
  el('ul', { class: 'fbf-plain' }, T.plain.map(t => el('li', null, voice(t)))), el('p', { class: 'ls-small' }, el('b', null, 'Key words: '), T.words)); };
const goDeeper = (ctx, mid) => ctx.levelBlock('engineer', 'Go deeper', LEVEL_TEXT[mid].deeper.map(([h, t]) => el('p', { class: 'ls-p' }, el('b', null, h + ' '), voice(t))));
// The Engineer bench (optional at every level; open at Engineer).
export function benchState(P, mid) {
  const ids = ENGINEER[mid], wr = ENGINEER_WRITTEN[mid] || [];
  const done = ids.filter(id => P.done(id)).length + wr.filter(id => String(P.written(id) || '').trim()).length, total = ids.length + wr.length;
  return { done, total, complete: done === total };
}
export function challengeState(P) {
  const done = CHALLENGE_IDS.filter(id => P.done(id)).length, note = !!String(P.written('ch-write') || '').trim();
  return { done, total: CHALLENGE_IDS.length, note, complete: done === CHALLENGE_IDS.length && note };
}
export const leadAnalyst = P => Object.keys(ENGINEER).every(m => benchState(P, m).complete) && challengeState(P).complete;
function bench(ctx, mid) {
  const status = ctx.live(() => { const b = benchState(ctx.progress, mid); return el('span', { class: 'ls-small fbf-bench-status' }, b.complete ? ` · ✓ all ${b.total} done` : ` · ${b.done} of ${b.total} done`); });
  const box = el('details', { class: 'ls-card fbf-bench', id: 'fbf-' + mid + '-e', open: ctx.level() === 'engineer' ? true : null },
    el('summary', null, el('span', { class: 'ls-level-tag fbf-tag-engineer' }, 'Engineer'), ' ', el('b', null, 'Engineer bench (optional)'), el('span', { class: 'ls-small' }, ` · about ${ENGINEER_MINUTES[mid]} min`), status),
    el('p', { class: 'ls-p' }, 'Harder problems on the same clip. They don’t count toward this lesson’s badge or the final; finish all five benches and the Engineer challenge for the Unit 2 Challenge badge.'),
    Qs(ctx, ENGINEER[mid]), (ENGINEER_WRITTEN[mid] || []).map(id => write(ctx, id)));
  return box;
}

// ================================================================ Lesson 1: Frame Count
function framesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-m-1', 'Lesson 1 · motion in one dimension', 'Motion in One Dimension', objectives(ctx, ['Tell distance from displacement, and speed from velocity, on the clip’s run-out', 'Turn frame counts into time and calculate an average speed or velocity', 'Estimate the velocity at one instant from frames close on either side of it', 'Calculate an acceleration, including a negative one when the rider brakes', 'Choose a positive direction and give each velocity and acceleration its sign']),
      plainWords(ctx, 'frames'), Pa(HOOKS.frames), facts(TRACKER_FACT), notes(FILM_NOTE), facts(PHONE_FACT), photo('sequence'), units(ctx), wb(ctx, 'frames'), wb(ctx, 'position')),
    act(ctx, 'fbf-m-2', 'Activity', 'The frame scrubber', wb(ctx, 'velocity'),
      predict(ctx, 'inst', { prompt: `Between frames 240 and 480 (1.0 s to 2.0 s) the rider covers ${N(sAt(2) - sAt(1))} m. At frame 480 itself, is the rider going faster than, slower than, or the same as ${N(sAt(2) - sAt(1))} m/s?`,
        options: [{ id: 'faster', text: 'Faster', right: true }, { id: 'slower', text: 'Slower', right: false }, { id: 'same', text: 'The same', right: false }],
        reveal: () => [explain('Worked example: the timing gates and the frames', [`Given: gates ${N(GATES.d)} m apart on the run-in; the rider crosses them ${GATE_FRAMES} frames apart; ${FPS} frames per second.`,
          `Time: ${GATE_FRAMES} ÷ ${FPS} = ${qt(GATE_T, 's')}.`, `Average velocity: v = Δs/Δt = ${N(GATES.d)} m ÷ ${N(GATE_T)} s = ${qt(V_TOP, 'm/s')}, positive (the direction of travel).`],
          'The frames and the gates agree. On the run-in the speed is constant, so the average is also the speed at every instant there. On the drop-in it isn’t: the rider is speeding up, so at frame 480 they’re going faster than the average of the second before.'),
          sim('Frame scrubber', frameScrubber(ctx)),
          ctx.note('key', 'an instant is a short interval', 'Average velocity = Δs ÷ Δt. Shrink the interval around a frame and the average settles on the instantaneous velocity.'), Qs(ctx, ['m-frames', 'm-gate', 'm-avg', 'm-inst', 'm-inst-choice'])] })),
    goDeeper(ctx, 'frames'),
    act(ctx, 'fbf-m-3', 'Activity', 'Acceleration, signs and the run-out', wb(ctx, 'accel'), wb(ctx, 'reference'), Qs(ctx, ['m-acc', 'm-brake-acc', 'm-frame', 'm-flip', 'm-distance', 'm-displacement', 'm-roundtrip']), write(ctx, 'm-write')),
    kc(ctx, 'fbf-m-4', ['kc-m-1', 'kc-m-2', 'kc-m-3', 'kc-m-4']),
    act(ctx, 'fbf-m-5', 'Independent practice', 'New gate reading, new braking zone', practiceBox()),
    bench(ctx, 'frames'),
    badgeNote(ctx, 'frames')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Graphs
function graphsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-g-1', 'Lesson 2 · motion graphs', 'Motion Graphs', objectives(ctx, ['Read velocity from the slope of a position–time graph, including a tangent’s slope', 'Read velocity and acceleration from a velocity–time graph', 'Find a displacement from the area under a velocity–time graph', 'Pick or sketch the matching x–t, v–t and a–t graphs for a stretch of the run']),
      plainWords(ctx, 'graphs'), Pa(HOOKS.graphs), photo('line'), recap('Recap from Algebra 1: ', '../slope-lab/', 'Linear Relationships, slope as a rate of change'), wb(ctx, 'xt'), wb(ctx, 'vt')),
    act(ctx, 'fbf-g-2', 'Activity', 'The graph bench',
      predict(ctx, 'areas', { prompt: `On the v–t graph, the drop-in is a sloped line and the run-in is level. They last ${N(DROP.t)} s and ${N(RUN.t)} s. Did the rider cover more ground on the drop-in, on the run-in, or the same on each?`,
        options: [{ id: 'drop', text: 'The drop-in', right: false }, { id: 'run', text: 'The run-in', right: false }, { id: 'same', text: 'The same', right: true }],
        reveal: () => [explain('Worked example: how far before the lip?', [`Given: the v–t graph rises from 0 to ${N(V_TOP)} m/s over 0–${N(DROP.t)} s, then stays at ${N(V_TOP)} m/s to ${N(T_TAKE)} s.`,
          `Area 1 (triangle): ½ × ${N(DROP.t)} s × ${N(V_TOP)} m/s = ${qt(DROPIN.dx, 'm')}.`, `Area 2 (rectangle): ${N(RUN.t)} s × ${N(V_TOP)} m/s = ${qt(RUN_IN, 'm')}.`, `Displacement: ${qt(S_TAKE, 'm')}, where the lip is.`],
          'The graph alone, with no stopwatch on the course, tells the crew how long the run to the lip is.'),
          sim('Graph bench', graphBench(ctx)),
          ctx.note('key', 'slope down, area up', 'The slope of x–t is v; the slope of v–t is a. The area under v–t is the displacement.'), Qs(ctx, ['g-xt-shape', 'g-xt-slope', 'g-tangent', 'g-vt-read', 'g-vt-slope'])] })),
    goDeeper(ctx, 'graphs'),
    act(ctx, 'fbf-g-3', 'Activity', 'Areas and matching graphs', wb(ctx, 'area'), recap('Recap from Geometry: ', '../runoff/#cut', 'Area and Volume, areas of triangles and rectangles'), Qs(ctx, ['g-area-dropin', 'g-area-total', 'g-area-runout']), wb(ctx, 'match'), Qs(ctx, ['g-at', 'g-sketch']), write(ctx, 'g-write')),
    kc(ctx, 'fbf-g-4', ['kc-g-1', 'kc-g-2', 'kc-g-3']),
    act(ctx, 'fbf-g-5', 'Independent practice', 'New run graph', practiceBox()),
    bench(ctx, 'graphs'),
    badgeNote(ctx, 'graphs')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Speed Up, Slow Down
function brakesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-c-1', 'Lesson 3 · constant acceleration and free fall', 'Constant Acceleration and Free Fall', objectives(ctx, ['Choose the constant-acceleration equation that fits what you know and what you’re asked', 'Calculate a stopping distance, and explain why doubling the speed quadruples it', 'Solve free-fall problems with g = 9.8 m/s², and measure g from the clip’s frames', 'Solve a two-stage run by carrying the speed from one stage to the next']),
      plainWords(ctx, 'brakes'), Pa(HOOKS.brakes), wb(ctx, 'equations'), sim('Equation picker', equationPicker(ctx)), Qs(ctx, ['c-choose', 'c-dropin-v', 'c-dropin-x'])),
    act(ctx, 'fbf-c-2', 'Activity', 'The braking bench', photo('brake'), wb(ctx, 'stopping'),
      predict(ctx, 'double', { prompt: `The rider stops in ${N(STOP.dx)} m from ${N(V_TOP)} m/s. With the same brakes, how far from ${N(2 * V_TOP)} m/s?`,
        options: [15, 22.5, 30, 60].map(d => ({ id: 'd' + d, text: `${N(d)} m`, right: Math.abs(d - 4 * STOP.dx) < 1e-9 })),
        reveal: () => [explain('Worked example: the stop', [`Given: v₀ = ${N(V_TOP)} m/s, v = 0, a = ${N(STOP.a)} m/s² (positive is forward).`, 'Wanted: Δx. No time is given, so use v² = v₀² + 2aΔx.',
          `Steps: 0 = ${N(V_TOP)}² + 2(${N(STOP.a)})Δx, so Δx = ${N(V_TOP * V_TOP)} ÷ ${N(-2 * STOP.a)} = ${qt(STOP.dx, 'm')}.`],
          `The braking zone has to be at least ${qt(STOP.dx, 'm')}, at this speed and this deceleration. From twice the speed, it’s four times as long.`),
          sim('Braking bench', brakingBench(ctx)), ctx.note('key', 'v squared', 'd = v² ÷ 2a: double the speed, four times the distance.'), Qs(ctx, ['c-stop', 'c-double', 'c-why'])] })),
    goDeeper(ctx, 'brakes'),
    act(ctx, 'fbf-c-3', 'Activity', 'The drop and the two-stage run', facts(GRAVITY_FACT), wb(ctx, 'freefall'),
      explain('Worked example: the glove', [`Given: the glove falls ${N(GLOVE.h)} m in ${GLOVE.frames} frames.`, `Steps: t = ${GLOVE.frames} ÷ ${FPS} = ${qt(GLOVE_T, 's')}, and g = 2h/t² = 2(${N(GLOVE.h)}) ÷ ${N(GLOVE_T * GLOVE_T)} = ${qt(G_CLIP, 'm/s²')}.`],
        'The clip has measured gravity, and got the value the course uses.'),
      sim('Drop', dropTool(ctx)), Qs(ctx, ['c-glove-t', 'c-glove-g', 'c-glove-v', 'c-tower']), wb(ctx, 'stages'), Qs(ctx, ['c-multi-d', 'c-multi-t']), write(ctx, 'c-write')),
    kc(ctx, 'fbf-c-4', ['kc-c-1', 'kc-c-2', 'kc-c-3']),
    act(ctx, 'fbf-c-5', 'Independent practice', 'New braking zone, new drop', practiceBox()),
    bench(ctx, 'brakes'),
    badgeNote(ctx, 'brakes')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Arrows
function vectorsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-v-1', 'Lesson 4 · vectors', 'Vectors', objectives(ctx, ['Tell scalar and vector quantities apart', 'Split a displacement or a velocity into horizontal and vertical components', 'Add vectors tip to tail and by components, and subtract them to find a change in velocity', 'Find a resultant’s size and direction']),
      plainWords(ctx, 'vectors'), Pa(HOOKS.vectors), wb(ctx, 'scalars'), Qs(ctx, ['v-scalar']), recap('Recap from Geometry: ', '../panel-point/', 'Triangles, right triangles and the Pythagorean theorem'), photo('takeoff'), wb(ctx, 'components')),
    act(ctx, 'fbf-v-2', 'Activity', 'The vector board',
      predict(ctx, 'straight', { prompt: `The rider rode ${N(DROPIN.dx)} m down the drop-in and ${N(RUN_IN)} m along the run-in. Is the straight-line distance from the start to the lip ${N(S_TAKE)} m, less, or more?`,
        options: [{ id: 'same', text: `${N(S_TAKE)} m`, right: false }, { id: 'less', text: 'Less', right: true }, { id: 'more', text: 'More', right: false }],
        reveal: () => [explain('Worked example: start to lip', [`The drop-in: ${N(DROPIN.dx)} m down a ramp that drops 3 m for every 4 m across. Across = ${N(DROPIN.dx)} × 4/5 = ${N(RAMP.x)} m; down = ${N(DROPIN.dx)} × 3/5 = ${N(-RAMP.y)} m, so (${N(RAMP.x)}, ${N(RAMP.y)}) m.`,
          `The run-in: (${N(RUN_VEC.x)}, 0) m.`, `Sum: (${N(START_TO_LIP.x)}, ${N(START_TO_LIP.y)}) m.`, `Resultant: √(${N(START_TO_LIP.x)}² + ${N(-START_TO_LIP.y)}²) ≈ ${qt(mag(START_TO_LIP), 'm')}, at tan⁻¹(${N(-START_TO_LIP.y)}/${N(START_TO_LIP.x)}) ≈ ${qt(below(START_TO_LIP), '°')} below horizontal.`],
          `The displacement (${qt(mag(START_TO_LIP), 'm')}) is less than the distance ridden (${qt(S_TAKE, 'm')}), because the path bends at the bottom of the ramp.`),
          sim('Vector board', vectorBoard(ctx)), ctx.note('key', 'components make arrows arithmetic', 'Across = A cos θ, up = A sin θ. Add the across parts and the up parts separately.'), Qs(ctx, ['v-ramp-x', 'v-ramp-y', 'v-take-x', 'v-take-y'])] })),
    goDeeper(ctx, 'vectors'),
    act(ctx, 'fbf-v-3', 'Activity', 'Adding arrows', wb(ctx, 'adding'), wb(ctx, 'resultant'), Qs(ctx, ['v-sum-x', 'v-sum-mag', 'v-sum-angle', 'v-land', 'v-dv']), write(ctx, 'v-write')),
    kc(ctx, 'fbf-v-4', ['kc-v-1', 'kc-v-2', 'kc-v-3']),
    act(ctx, 'fbf-v-5', 'Independent practice', 'New arrow, new sum', practiceBox()),
    bench(ctx, 'vectors'),
    badgeNote(ctx, 'vectors')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Air Time
// The owner's overview drawing of a jump's parts (assets/Diagrams). Its angles are illustrative, not this lesson's numbers.
const JUMP_PROFILE = new URL('../../assets/Diagrams/mtb_gap_jump_profile.png', import.meta.url).href;
function jumpProfile() {
  return el('figure', { class: 'fbf-profile' },
    el('img', { src: JUMP_PROFILE, width: 2720, height: 1580, loading: 'lazy', decoding: 'async',
      alt: 'Side view of a jump, left to right: the run-in to build speed, the takeoff lip, the gap the rider must clear, the knuckle with its rounded top, the landing slope with its sweet spot, and the flat run-out. A dashed flight path rises from the lip to the apex and comes down onto the landing, with dots at equal time steps. Arrows mark + across and + up.' }),
    el('figcaption', { class: 'ls-small' }, `The parts of a jump. The angles here are for illustration only: this lesson’s jump has a ${TAKEOFF.deg}° lip, a deck out to the knuckle, and a landing that drops 1 m for every 2 m across.`));
}
function airPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'fbf-p-1', 'Lesson 5 · projectile motion', 'Projectile Motion', objectives(ctx, ['Find the takeoff velocity’s components, from the angle or from the air frames', 'Explain why horizontal and vertical motion in the air don’t affect each other', 'Calculate time to the peak, airtime, peak height and range', 'Predict where a rider touches down, including on a downslope, and check it in the Projectile Motion Lab', 'Explain how takeoff speed and angle change the airtime and range']),
      plainWords(ctx, 'air'), Pa(HOOKS.air), photo('gap'), jumpProfile(), facts(JUMP_FACT), facts(EVENTS_FACT), notes(PHYSICS_NOTE), wb(ctx, 'independence')),
    act(ctx, 'fbf-p-2', 'Activity', 'The air frames',
      predict(ctx, 'gaps', { prompt: 'In the air, the frames show the rider’s x every 48 frames. Do the gaps between those positions grow, shrink or stay the same?',
        options: [{ id: 'grow', text: 'Grow', right: false }, { id: 'shrink', text: 'Shrink', right: false }, { id: 'same', text: 'Stay the same', right: true }],
        reveal: () => [explain('Worked example: from the lip to lip height', [`Given: takeoff ${N(TAKEOFF.speed)} m/s at ${TAKEOFF.deg}°; g = ${N(G)} m/s².`, `Components: vₓ = ${N(TAKEOFF.speed)} cos ${TAKEOFF.deg}° ≈ ${qt(V_OUT.vx, 'm/s')}; v_y = ${N(TAKEOFF.speed)} sin ${TAKEOFF.deg}° = ${qt(V_OUT.vy, 'm/s')}.`,
          `Up: t_up = ${N(V_OUT.vy)} ÷ ${N(G)} ≈ ${qt(T_UP, 's')}; peak = ${N(V_OUT.vy)}² ÷ ${N(2 * G)} ≈ ${qt(PEAK, 'm')}.`, `Airtime to lip height: 2 × ${N(T_UP)} ≈ ${qt(AIR_T, 's')} (about ${Math.round(AIR_T * FPS)} frames).`, `Across: ${N(V_OUT.vx)} × ${N(AIR_T)} ≈ ${qt(RANGE, 'm')}.`],
          `That’s past the knuckle (${N(KNUCKLE)} m), so the rider clears the deck by about ${qt(RANGE - KNUCKLE, 'm')} and comes down on the landing slope.`),
          sim('Air frames', airFrames(ctx)), ctx.note('key', 'two motions, one clock', 'Across: steady vₓ. Up and down: v_y changes by g every second. The same t runs both.'), Qs(ctx, ['p-indep', 'p-comp', 'p-drop-t', 'p-drop-x'])] })),
    goDeeper(ctx, 'air'),
    act(ctx, 'fbf-p-3', 'Activity', 'Airtime, peak, range and the touchdown', wb(ctx, 'flight'), Qs(ctx, ['p-tup', 'p-airtime', 'p-peak', 'p-range', 'p-clear']), wb(ctx, 'launch'), Qs(ctx, ['p-double', 'p-angle']),
      wb(ctx, 'landing'), Qs(ctx, ['p-land-x', 'p-land-y']), sim('Check it in the Projectile Motion Lab', jumpLabCard(ctx)), write(ctx, 'p-write'), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'fbf-p-4', ['kc-p-1', 'kc-p-2', 'kc-p-3']),
    act(ctx, 'fbf-p-5', 'Independent practice', 'New takeoff, new drop', practiceBox()),
    bench(ctx, 'air'),
    badgeNote(ctx, 'air')
  ];
  afterRender(); return out;
}

// ================================================================ the Engineer challenge: Clip 03 (spec addendum 1)
function leadNote(ctx) {
  return ctx.live(() => {
    const P = ctx.progress, got = leadAnalyst(P), benches = MISSIONS.filter(m => benchState(P, m.id).complete).length, c = challengeState(P);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, 'UNIT 2 CHALLENGE badge earned: all five Engineer benches and Clip 03.')
        : el('span', null, `Finish all five Engineer benches (${benches} of 5 so far) and Clip 03 (${c.done} of ${c.total} parts${c.note ? ', note written' : ''}) to earn the `, el('b', null, 'UNIT 2 CHALLENGE'), ' badge.')));
  });
}
function engineerPage(ctx) {
  const out = [
    act(ctx, 'fbf-e-1', 'Engineer challenge · optional', 'Clip 03: from the first frame to the stop', ctx.para(HOOKS.engineer), notes(FICTION_NOTE, PHYSICS_NOTE),
      ctx.note('info', 'how this works', 'Eight parts and a note, all from Clip 03’s frames. It’s optional at every level and never counts toward a lesson badge or the final. Finish it and all five Engineer benches for the Unit 2 Challenge badge.'),
      ctx.sim('Clip 03: what the frames give you', FIGS.clip03()), units(ctx)),
    act(ctx, 'fbf-e-2', 'Clip 03', 'From the frames to the touchdown', Qs(ctx, CHALLENGE_IDS.filter(id => id !== 'ch-stop'))),
    act(ctx, 'fbf-e-3', 'Clip 03', 'The stop, and your note', Qs(ctx, ['ch-stop']), write(ctx, 'ch-write')),
    leadNote(ctx)
  ];
  afterRender(); return out;
}
function engineerCard(ctx) {
  const P = ctx.progress, c = challengeState(P), name = (LEVELS.find(l => l.id === ctx.level()) || LEVELS[1]).name;
  return ctx.card('Engineer level', 'Engineer benches and Clip 03',
    el('p', { class: 'ls-small' }, `Level: ${name}. The benches and Clip 03 are optional at every level and never count toward a badge or the final.`),
    el('ul', { class: 'fbf-eng-list' }, MISSIONS.map(m => { const b = benchState(P, m.id); return el('li', null, el('a', { href: '#' + m.id }, `Lesson ${m.n} bench`), `: ${b.done} of ${b.total}${b.complete ? ' ✓' : ''}`); }),
      el('li', null, el('a', { href: '#engineer' }, 'Engineer challenge (Clip 03)'), `: ${c.done} of ${c.total} parts${c.note ? ', note written' : ''}${c.complete ? ' ✓' : ''}`)),
    el('p', null, leadAnalyst(P) ? '★ Unit 2 Challenge earned.' : '☆ Unit 2 Challenge: finish all five benches and Clip 03.'));
}
const CHALLENGE = { id: 'engineer', n: 6, optional: true, label: 'Engineer challenge', title: 'Engineer challenge: Clip 03', short: 'Clip 03', minutes: String(ENGINEER_MINUTES.challenge),
  focus: 'All five lessons, one new run', badge: 'Unit 2 Challenge', blurb: 'Optional. A new rider, a 25° side lip and no speed gun: take the run from its first frames to the stop.',
  graded: CHALLENGE_IDS, requires: P => challengeState(P).note, requiresNote: 'Write your note to Avery (the last box) to finish.', page: engineerPage };

// ================================================================ config
const SECTIONS = {
  frames: [['fbf-m-1', 'Motion in One Dimension'], ['fbf-m-2', 'Frame scrubber'], ['fbf-m-3', 'Acceleration and signs'], ['fbf-m-4', 'Knowledge check'], ['fbf-m-5', 'Independent practice'], ['fbf-frames-e', 'Engineer bench']],
  graphs: [['fbf-g-1', 'Motion Graphs'], ['fbf-g-2', 'Graph bench'], ['fbf-g-3', 'Areas and matching'], ['fbf-g-4', 'Knowledge check'], ['fbf-g-5', 'Independent practice'], ['fbf-graphs-e', 'Engineer bench']],
  brakes: [['fbf-c-1', 'Constant Acceleration and Free Fall'], ['fbf-c-2', 'Braking bench'], ['fbf-c-3', 'The drop'], ['fbf-c-4', 'Knowledge check'], ['fbf-c-5', 'Independent practice'], ['fbf-brakes-e', 'Engineer bench']],
  vectors: [['fbf-v-1', 'Vectors'], ['fbf-v-2', 'Vector board'], ['fbf-v-3', 'Adding arrows'], ['fbf-v-4', 'Knowledge check'], ['fbf-v-5', 'Independent practice'], ['fbf-vectors-e', 'Engineer bench']],
  air: [['fbf-p-1', 'Projectile Motion'], ['fbf-p-2', 'Air frames'], ['fbf-p-3', 'Flight and touchdown'], ['fbf-p-4', 'Knowledge check'], ['fbf-p-5', 'Independent practice'], ['fbf-air-e', 'Engineer bench']]
};
// The tutor panel files Engineer answers under their bench or Clip 03, not under practice.
const ENGINEER_OF = Object.fromEntries([...Object.entries(ENGINEER).flatMap(([m, ids]) => ids.map(id => [id, m])), ...CHALLENGE_IDS.map(id => [id, 'engineer'])]);
const engineerGroup = id => (ENGINEER_OF[id] === 'engineer' ? { href: '#engineer', label: 'Engineer challenge' } : ENGINEER_OF[id] ? { href: '#' + ENGINEER_OF[id], label: `Engineer bench, Mission ${MISSIONS.find(m => m.id === ENGINEER_OF[id]).n}` } : null);
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word, with the clip's numbers from the model).
const HOOKS = {
  frames: `${CREW.coach.split(' ')[0]} drops the clip on the bench. “The timing gates say ${N(GATE_T)} seconds. The clip says ${GATE_FRAMES} frames. Are they telling the same story? And how fast was the rider going at exactly two seconds, not on average?”`,
  graphs: `${CREW.coach.split(' ')[0]} pins two graphs of the ground run to the board, one of position and one of speed. “A coach reads these at a glance. Where did the rider speed up, hold, and brake, and how far did they go?”`,
  brakes: `${CREW.coach.split(' ')[0]} points at the run-out. “The rider stopped in ${N(STOP.dx)} metres. If they’d come in twice as fast, would they need ${N(2 * STOP.dx)} metres? And can the clip tell us what g is?”`,
  vectors: `${CREW.coach.split(' ')[0]} freezes the clip at the lip. “A speed says how fast. A velocity also says which way, and that’s what decides the jump. Let’s draw the arrows.”`,
  air: `${CREW.coach.split(' ')[0]} plays the jump at quarter speed. “From the frames at the lip, could you have told me where the rider would touch down, before they did?”`,
  engineer: `${CREW.coach.split(' ')[0]} hands over Clip 03, a different rider on the same tabletop, taking a ${CLIP03.deg}° side lip. “No speed gun, no gates, just the frames. Can you take this run from the first frame to the stop?”`
};
const PAGES = { frames: framesPage, graphs: graphsPage, brakes: brakesPage, vectors: vectorsPage, air: airPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['scrub', 'Frame scrubber'], ['bench', 'Graph bench'], ['brake', 'Braking bench'], ['drop', 'Drop'], ['picker', 'Equation picker'], ['board', 'Vector board'], ['air', 'Air frames'], ['jumplab', 'Projectile Motion Lab']];
const opening = () => el('div', null, openingArt(), el('div', { class: 'fbf-notes fbf-open-notes' }, [FICTION_NOTE, PHYSICS_NOTE].map(t => el('p', { class: 'ls-small fbf-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Motion in One Dimension', ['f-m-gate', 'f-m-acc', 'f-m-disp']], ['Lesson 2', 'Motion Graphs', ['f-g-slope', 'f-g-area', 'f-g-vt']], ['Lesson 3', 'Constant Acceleration and Free Fall', ['f-c-stop', 'f-c-fall', 'f-c-multi']],
  ['Lesson 4', 'Vectors', ['f-v-comp', 'f-v-res', 'f-v-dir']], ['Lesson 5', 'Projectile Motion', ['f-p-air', 'f-p-range', 'f-p-drop']]];

export const LAB = {
  id: ID, title: 'Kinematics: The Science of Motion', eventPrefix: 'frame-by-frame', rootClass: 'fbf mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 2 · Kinematics',
    lines: ['Kinematics:'], accent: 'The Science of Motion',
    lede: 'Count the frames. Read the graphs. Work out the brakes. Draw the arrows. Predict the air.',
    body: `${CREW.park}’s film and coaching crew filmed one run down ${CREW.line} in slow motion: ${CREW.clip}, ${FPS} frames per second, side on. You’re the crew’s junior ride-data analyst, and ${CREW.coach}, the coach, asks one question: what exactly happened on that run, and could we have predicted it? Five lessons take you from the frames to the air, and you finish with the ${CREW.report}.`,
    enter: 'Open the clip →', back: 'Back to the clip →',
    meta: 'Five lessons (about 3½ hours with the final and the Unit 2 Report; add about 1¾ hours for the Engineer benches and challenge) · a final with four rounds · the Unit 2 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The editing bench', hook: 'Five lessons, one clip. Each lesson earns a badge; all five unlock the Unit 2 Final. The Engineer benches and Clip 03 are optional, for the Unit 2 Challenge badge.',
    extra: ctx => el('div', null, engineerCard(ctx), sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission', groupOf: engineerGroup })), refsNote: FICTION_NOTE + ' ' + PHOTO_NOTE, refs: REFS, credits: photoCredits() },
  levels: LEVELS,
  levelsNote: 'The lessons, their badges and the final are the same at every level. The level only changes which extra panels start open: “In plain words” at Explore, “Go deeper” and the Engineer bench at Engineer. Switch any time with the Level buttons at the top.',
  missions: [...MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })), { ...CHALLENGE, hook: HOOKS.engineer }],
  extension: { kicker: 'Your report', title: 'Unit 2 Report', blurb: 'One printable page from your saved work: the clip’s timing, graphs, braking, arrows and jump, your Projectile Motion Lab readings and your notes for the crew.', hook: `The report ${CREW.coach.split(' ')[0]} takes to the crew.`, page: ctx => [ctx.card(null, null, runReport(ctx, certificate(ctx.progress), leadAnalyst(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 2 Final', blurb: 'A new clip on your own: fifteen questions, three from each lesson. Every number answer needs its unit.',
    hook: `${CREW.coach.split(' ')[0]} hands over a new clip. Frames, graphs, equations, arrows and the air: three questions from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock the Unit 2 Final.',
    doneShort: 'Unit 2 Final passed', doneTitle: 'Unit 2 Final passed',
    doneLede: 'You counted the frames, read the graphs, worked out the brakes, drew the arrows and predicted the air.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next clip.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 2 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 2 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Forces and Newton’s Laws.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the final', buttons: { view: ['View the Unit 2 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P),
    engineer: { benches: MISSIONS.filter(m => benchState(P, m.id).complete).length, challenge: challengeState(P).complete, leadAnalyst: leadAnalyst(P) } }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Level', (LEVELS.find(l => l.id === s.level) || LEVELS[1]).name], ['Engineer benches', `${(s.engineer || {}).benches || 0} of 5`],
    ['Unit 2 Challenge', (s.engineer || {}).leadAnalyst ? 'earned' : 'not yet'], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions.filter(m => !m.optional);   // the five lessons: badges, the tutor's jumps, the report
export const DISCLAIMER_LIST = [FICTION_NOTE, PHYSICS_NOTE, MODEL_NOTE, FILM_NOTE];

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.FrameByFrame = { mount, VERSION };

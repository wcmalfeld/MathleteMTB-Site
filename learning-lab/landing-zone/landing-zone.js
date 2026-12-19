// Landing Zone (Mathlete Ski, Physics, Unit 2: Kinematics). The student is
// the line analyst for the terrain-park crew at Cinder Peak (fictional).
// Marlo Senn (fictional; they/them), the crew lead, has the test-day sheet for
// Tabletop 4: a speed trap at the lip, five start poles up the inrun and a
// camera side on. Before anyone drops in, the crew wants to know how fast the
// skier is at the lip and where each start pole lands. Five lessons (the
// trap, the lap's graphs, the inrun and the run-out, the arrows, the landing
// zones), then the Unit 2 Report.
//
//   import { mount } from './landing-zone.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: landing-zone:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the five Physics topic pages open their own lesson) with its
// levels (Explore, Apply, Engineer), and shares the Algebra 1 workbench,
// prediction-first steps, tutor panel and report. Every number comes from
// logic/model.js, computed with the kit's kinematics and vector rules
// (lesson-kit/kinematics.js, vec.js); answers are typed with their units
// (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN,
  LEVELS, ENGINEER, ENGINEER_WRITTEN, CHALLENGE_IDS, ENGINEER_MINUTES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, SAFETY_NOTE, SPEED_NOTE, FICTION_NOTE, MODEL_NOTE, LEAVES_OUT, SHAPE_FACT, DRAG_FACT, DESIGN_FACT, GATES_FACT, CAMERA_FACT, LINE_FACT, LANDING_FACT, SCALE_FACT, CAREERS, REFS, K_REFS,
  G, TH, A_IN, A_RAMP, RAMP, TRAP, DECK, SLOPE, DROP, SLOPE_END, A_OUT, V_OUT, V_OUT_SLOW, T_OUT_SLOW, RUNS, RUN7, launch, fromPolar, add, mag, below, N, Q as qt, RAD } from './logic/model.js';
import { trapBench, graphBench, inrunBench, equationPicker, vectorBoard, zoneBench, twoTriangles, poleBars, poleSum, tabletopArt, notes, voice, FIGS } from './components/labs.js';
import { openingArt, lineSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'landing-zone';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// A question, with its figure (the drawing, graph or table it refers to) on screen with it (A7).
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
const facts = t => el('p', { class: 'ls-small lzn-facts' }, voice(t));
const recap = (t, href, label) => el('p', { class: 'ls-small lzn-recap' }, t, el('a', { href }, label), '.');
// A short written answer. Saving it refreshes the page's live parts (a bench's status, the Unit 2 Challenge note).
const write = (ctx, id) => {
  const w = writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
  const ta = w.querySelector && w.querySelector('textarea'), sample = w.querySelector && w.querySelector('details');
  // The sample opens only once the student has saved an answer of their own (spec A7: "shown after submitting").
  if (sample) {
    const wait = el('p', { class: 'ls-small lzn-sample-wait' }, 'Save your own answer first; then a sample response appears here to compare with.');
    sample.before(wait);
    const gate = () => { const saved = String(ctx.progress.written(id) || '').trim() !== ''; sample.hidden = !saved; wait.hidden = saved; if (!saved) sample.open = false; };
    gate();
    if (ta) ta.addEventListener('change', gate);
  }
  if (ta) ta.addEventListener('change', () => ctx.refresh());
  return w;
};
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 10.2 m/s, −4.0 m/s² or 14.3°. Any unit of the right kind works (36 km/h is 10 m/s). Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const safety = () => notes(SAFETY_NOTE);   // disclaimer 1, on every mission (B6)
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const sinD = d => Math.sin(d * RAD), cosD = d => Math.cos(d * RAD);

// ================================================================ the three levels (A6: "In plain words" at Explore, "Go deeper" at Engineer)
const LEVEL_TEXT = {
  trap: {
    plain: ['Distance is how far you went; displacement is where you ended up compared with where you started, with a sign.', 'Average velocity = displacement ÷ time. A speed trap gives an average.',
      'Instantaneous velocity is the speed and direction at one moment, like a speedometer.', 'Acceleration = change in velocity ÷ time. Slowing down while moving forward is a negative acceleration.'],
    words: 'position, distance, displacement, speed, velocity, average, instantaneous, acceleration, reference frame, speed trap',
    deeper: [['Every reading has a range.', 'A timer that shows 0.098 s could mean anything from 0.097 to 0.099 s, and the speed from 1.00 m ÷ t has a range too. A longer baseline makes the same timer error matter less: ski-jumping hills time the inrun over 8 m (K8).'],
      ['Relative position.', 'In the filmer’s frame the skier starts level, pulls ahead while faster than the filmer, stops pulling ahead when their speeds match, and drops back after. “Still to the filmer” and “level with the filmer” happen at different times.']]
  },
  graphs: {
    plain: ['On an x–t graph, steeper means faster.', 'On a v–t graph, the height is the velocity, the slope is the acceleration, and the area is the distance.', 'A level line on v–t means a steady speed.'],
    words: 'slope, tangent, chord, area under a graph, x–t, v–t, a–t, trapezoid',
    deeper: [['Acceleration from positions alone.', 'Take three positions s₁, s₂, s₃ equally spaced by Δt. The change in the changes, (s₃ − 2s₂ + s₁) ÷ Δt², is the acceleration: the slope of the slope, from data.'],
      ['The air has graphs too.', 'In the air, vₓ is a level line and v_y a straight line sloping down at 9.8 m/s² every second, through zero at the peak. The area under v_y–t is the change in height: positive on the way up, negative on the way down. Add them with their signs and you get where the skier lands, compared with the lip.']]
  },
  inrun: {
    plain: ['With steady acceleration, four equations link distance, starting speed, final speed, acceleration and time. Pick the one that leaves out what you don’t know.', 'Solve a two-stage run one stage at a time, carrying the speed across.', 'Stopping distance is v² ÷ 2a, so twice the speed needs four times the room.', 'Dropped things speed up downward at 9.8 m/s² in the model.'],
    words: 'constant acceleration, kinematic equation, stage, stopping distance, free fall, g',
    deeper: [['Work backwards.', 'To find the start that gives a lip speed v, run the stages in reverse: add the ramp’s 24 to v² to get v² at the foot, then divide by 2 × 2.5.'],
      ['Two roots, one answer.', 'Δx = v₀t + ½at² is a quadratic in t. On the ramp one root is the real time to the lip; the other would have the skier stop, slide back and pass the lip again, which the model doesn’t cover. Keep the root that fits.'],
      ['Where 2.5 m/s² comes from.', 'On a slope, gravity’s pull along the snow minus snow friction gives a = g(sin θ − μ cos θ). With 18° and a friction coefficient of about 0.06 (F15), that’s about 2.47 m/s², rounded to 2.5. Unit 3 explains why.'],
      ['Same physics, much bigger.', 'Ski-jumping outruns are sized by a published rule: after the first second, an average deceleration of 4.8 m/s² down to 18 m/s, then 20 m for a side stop (K6). It’s a two-stage stop.']]
  },
  arrows: {
    plain: ['A scalar is just a size. A vector is a size and a direction, drawn as an arrow.', 'Any arrow splits into “across” and “up or down”.', 'Add arrows tip to tail, or add their across parts and their up parts.'],
    words: 'scalar, vector, magnitude, direction, component, resultant, change in velocity',
    deeper: [['The whole change in velocity.', 'Subtract by components, then use Pythagoras. Between the foot and the lip it’s about six times the change in speed.'],
      ['Relative velocity in 2-D.', 'Subtract the watcher’s velocity from the skier’s, component by component. A camera drone flying level at the skier’s vₓ sees no across motion at all.'],
      ['Average acceleration is a vector.', 'a_avg = Δv ÷ Δt. Over any flight in the model, Δv points straight down.']]
  },
  zones: {
    plain: ['In the air, across and up-and-down happen separately: steady across, and up-and-down like a dropped snowball.', 'Up takes as long as down, to the same height.', 'First find where the skier is back at lip height. Short of the knuckle: the deck. Past it: further down.'],
    words: 'projectile, takeoff, no pop, airtime, peak, knuckle, deck, landing slope, flat bottom, touchdown',
    deeper: [['The window’s edges.', `The low edge is where the lip-height range equals the deck: v² sin 36° ÷ g = ${N(DECK)} m. The high edge is where the path passes through the bottom of the slope: put x = ${N(SLOPE_END)} m and y = −${N(DROP)} m into F3’s y(x) and solve for v.`],
      ['Run it backwards.', 'From a peak time on the 50 frames-per-second camera, v_y = g × t_peak, then v = v_y ÷ sin 18°.'],
      ['When the model breaks.', 'Drag pushes against the velocity: it slows vₓ, lowers the peak and makes the way down steeper than the way up. Researchers ignore it “at about the 10 % level” for jumps under about 12 m (F2), but ski-jumping hills are designed with “air resistance and lift coefficients” (K5). Our own drag-free check of a World Cup takeoff lands about 54 m down the hill; that round’s real jumps went 97.5–132.5 m (K9).'],
      ['', 'This is physics, not advice on speed or on building jumps.']]
  }
};
const plainWords = (ctx, mid) => { const T = LEVEL_TEXT[mid]; return ctx.levelBlock('explore', 'In plain words',
  el('ul', { class: 'lzn-plain' }, T.plain.map(t => el('li', null, voice(t)))), el('p', { class: 'ls-small' }, el('b', null, 'Key words: '), T.words)); };
const goDeeper = (ctx, mid) => ctx.levelBlock('engineer', 'Go deeper', LEVEL_TEXT[mid].deeper.map(([h, t]) => el('p', { class: 'ls-p' }, h ? el('b', null, h + ' ') : null, voice(t))));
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
export const leadLineAnalyst = P => Object.keys(ENGINEER).every(m => benchState(P, m).complete) && challengeState(P).complete;
function bench(ctx, mid) {
  const status = ctx.live(() => { const b = benchState(ctx.progress, mid); return el('span', { class: 'ls-small lzn-bench-status' }, b.complete ? ` · ✓ all ${b.total} done` : ` · ${b.done} of ${b.total} done`); });
  return el('details', { class: 'ls-card lzn-bench', id: 'lzn-' + mid + '-e', open: ctx.level() === 'engineer' ? true : null },
    el('summary', null, el('span', { class: 'ls-level-tag lzn-tag-engineer' }, 'Engineer'), ' ', el('b', null, 'Engineer bench (optional)'), el('span', { class: 'ls-small' }, ` · about ${ENGINEER_MINUTES[mid]} min`), status),
    el('p', { class: 'ls-p' }, 'Harder problems on the same jump. They don’t count toward this lesson’s badge or the final; finish all five benches and the Engineer challenge for the Unit 2 Challenge badge.'),
    Qs(ctx, ENGINEER[mid]), (ENGINEER_WRITTEN[mid] || []).map(id => write(ctx, id)));
}

// ================================================================ Lesson 1: Motion in One Dimension
function trapPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), r = RUNS[20], avg = 1 / Number(r.trapT.toFixed(4)), half = Number(r.trapT.toFixed(4)) / 2;
  const out = [
    act(ctx, 'lzn-t-1', 'Lesson 1 · motion in one dimension', 'Motion in One Dimension', objectives(ctx, ['Tell distance from displacement on the inrun and the run-out', 'Calculate an average velocity from the speed trap', 'Find the speed at one instant, at the lip, from the trap’s average', 'Calculate an acceleration, including the ramp’s negative one', 'Choose a positive direction and give each velocity its sign, and see a run from the filmer’s view']),
      plainWords(ctx, 'trap'), Pa(HOOKS.trap), safety(), facts(GATES_FACT), units(ctx), wb(ctx, 'position'), wb(ctx, 'velocity')),
    act(ctx, 'lzn-t-2', 'Activity', 'The trap bench',
      predict(ctx, 'trap', { prompt: 'The trap’s two gates sit on the last metre of the takeoff ramp, and the ramp slows the skier the whole way. Which is bigger: the trap’s reading, or the speed at the lip itself?',
        options: opts([['trap', 'The trap’s reading', true], ['lip', 'The lip speed'], ['same', 'The same']]),
        reveal: () => [sim('Trap bench', trapBench(ctx)),
          ctx.note('key', 'an average over a metre', 'The trap reads a little more than the lip speed, because the skier is still slowing as they cross it.'),
          explain('Worked example: the 20 m pole’s trap reading', [`Given: the gates are ${N(TRAP)} m apart; the 20 m pole run crosses them ${r.trapT.toFixed(4)} s apart; the ramp slows the skier at ${N(A_RAMP)} m/s².`,
            `Average velocity: ${N(TRAP)} m ÷ ${r.trapT.toFixed(4)} s ≈ ${qt(avg, 'm/s')}, positive (the direction of travel).`,
            `Instantaneous at the lip: ${N(avg)} m/s is the speed halfway through the ${r.trapT.toFixed(4)} s. The lip comes ${N(half)} s later, and in that time the skier loses ${N(A_RAMP)} × ${N(half)} ≈ ${N(A_RAMP * half)} m/s. So the lip speed is about ${N(avg)} − ${N(A_RAMP * half)} = ${qt(avg - A_RAMP * half, 'm/s')}.`],
            'The trap isn’t wrong; it answers a different question (the average over a metre), and the difference is small because the trap is short.'),
          Qs(ctx, ['t-trap', 't-lip', 't-steady'])] })),
    goDeeper(ctx, 'trap'),
    act(ctx, 'lzn-t-3', 'Activity', 'Acceleration, signs and the filmer', wb(ctx, 'accel'), Qs(ctx, ['t-acc-inrun', 't-acc-ramp', 't-hike-dist', 't-hike-disp', 't-hike-speed', 't-hike-vel']), wb(ctx, 'frames'),
      Qs(ctx, ['t-frame-pole', 't-frame-vel', 't-filmer', 't-filmer-later']), write(ctx, 't-write')),
    kc(ctx, 'lzn-t-4', ['kc-t-1', 'kc-t-2', 'kc-t-3', 'kc-t-4']),
    act(ctx, 'lzn-t-5', 'Independent practice', 'New trap reading, new stop', practiceBox()),
    bench(ctx, 'trap'),
    badgeNote(ctx, 'trap')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Motion Graphs
function graphsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), r = RUNS[20];
  const out = [
    act(ctx, 'lzn-g-1', 'Lesson 2 · motion graphs', 'Motion Graphs', objectives(ctx, ['Read velocity from the slope of a position–time graph, from a chord and from a tangent', 'Read velocity and acceleration from a velocity–time graph', 'Find a distance from the area under a velocity–time graph', 'Match the x–t, v–t and a–t graphs of one stretch of the lap']),
      plainWords(ctx, 'graphs'), Pa(HOOKS.graphs), safety(), recap('Recap from Algebra 1: ', '../lift-line/', 'Linear Relationships, slope as a rate of change'), wb(ctx, 'xt'), wb(ctx, 'vt')),
    act(ctx, 'lzn-g-2', 'Activity', 'The graph bench',
      predict(ctx, 'areas', { prompt: `On v–t, the 20 m pole run’s inrun is a line from 0 up to ${N(r.vb)} m/s over ${N(r.tIn)} s. A slower run’s run-out is a line from ${N(V_OUT_SLOW)} m/s down to 0 over ${N(T_OUT_SLOW)} s. Which covers more ground?`,
        options: opts([['inrun', 'The inrun', true], ['runout', 'The run-out'], ['same', 'The same']]),
        reveal: () => [twoTriangles(),
          explain('Worked example: how far up the inrun is the 20 m pole?', [`Given: the v–t graph rises in a straight line from 0 to ${N(r.vb)} m/s over 0–${N(r.tIn)} s.`,
            `Area (a triangle): ½ × ${N(r.tIn)} s × ${N(r.vb)} m/s = ${qt(r.tIn * r.vb / 2, 'm')}.`, `Slope: ${N(r.vb)} ÷ ${N(r.tIn)} = ${qt(r.vb / r.tIn, 'm/s²')}, the inrun’s acceleration.`],
            `The graph alone gives the start pole’s distance and the inrun’s acceleration: ${N(r.tIn * r.vb / 2)} m and ${N(A_IN)} m/s², just as the crew marked and modelled them.`),
          sim('Graph bench', graphBench(ctx)),
          ctx.note('key', 'slope down, area up', 'The slope of x–t is v; the slope of v–t is a. The area under v–t is the distance.'),
          Qs(ctx, ['g-xt-shape', 'g-xt-read', 'g-chord', 'g-tangent', 'g-vt-read', 'g-vt-slope'])] })),
    goDeeper(ctx, 'graphs'),
    act(ctx, 'lzn-g-3', 'Activity', 'Areas and matching graphs', wb(ctx, 'area'), Qs(ctx, ['g-area-runout', 'g-area-part', 'g-area-start']), wb(ctx, 'match'), Qs(ctx, ['g-at', 'g-sketch']), write(ctx, 'g-write')),
    kc(ctx, 'lzn-g-4', ['kc-g-1', 'kc-g-2', 'kc-g-3']),
    act(ctx, 'lzn-g-5', 'Independent practice', 'New run-out graph', practiceBox()),
    bench(ctx, 'graphs'),
    badgeNote(ctx, 'graphs')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Constant Acceleration and Free Fall
function inrunPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), r = RUNS[20], d10 = 10 * 10 / (2 * A_IN), lip2 = 100 - 2 * A_RAMP * RAMP;
  const out = [
    act(ctx, 'lzn-c-1', 'Lesson 3 · constant acceleration and free fall', 'Constant Acceleration and Free Fall', objectives(ctx, ['Choose the constant-acceleration equation that fits what you know and what you want', 'Solve a two-stage run by carrying the speed from the inrun up the takeoff ramp', 'Calculate a stopping distance on the run-out, and explain why it grows with the square of the speed', 'Solve free-fall problems with g = 9.8 m/s²']),
      plainWords(ctx, 'inrun'), Pa(HOOKS.inrun), safety(), units(ctx), wb(ctx, 'equations'), sim('Equation picker', equationPicker(ctx)), Qs(ctx, ['c-choose'])),
    act(ctx, 'lzn-c-2', 'Activity', 'The inrun bench',
      predict(ctx, 'higher', { prompt: 'Move the start from the 20 m pole to the 25 m pole: 5 m higher. Will the skier reach the lip about 5 m/s faster, about 1 m/s faster, or no faster?',
        options: opts([['five', 'About 5 m/s faster'], ['one', 'About 1 m/s faster', true], ['none', 'No faster']]),
        reveal: () => [poleBars(),
          explain('Worked example: which pole gives 10.0 m/s at the foot?', [`Given: from rest, a = ${N(A_IN)} m/s², want v = 10.0 m/s at the foot; no time.`,
            `Steps: v² = 2aΔx, so Δx = 10.0² ÷ (2 × ${N(A_IN)}) = 100 ÷ ${N(2 * A_IN)} = ${qt(d10, 'm')}: the 20 m pole.`,
            `Then up the ramp: v² = 10.0² − 2 × ${N(A_RAMP)} × ${N(RAMP)} = ${N(lip2)}, so v ≈ ${qt(Math.sqrt(lip2), 'm/s')} at the lip, the same lip speed Lesson 1 got from the trap.`],
            'Two stages, one shared speed.'),
          sim('Inrun bench', inrunBench(ctx)), wb(ctx, 'stages'), facts(LINE_FACT),
          Qs(ctx, ['c-foot', 'c-foot-t', 'c-pole-for', 'c-lip', 'c-multi-t'])] })),
    goDeeper(ctx, 'inrun'),
    act(ctx, 'lzn-c-3', 'Activity', 'The run-out and the drop', wb(ctx, 'stopping'),
      explain('Worked example: the slower run’s stop', [`Given: ${N(V_OUT_SLOW)} m/s onto the flat, slowing at ${N(A_OUT)} m/s².`,
        `Steps: d = ${N(V_OUT_SLOW)}² ÷ (2 × ${N(A_OUT)}) = ${N(V_OUT_SLOW ** 2)} ÷ ${N(2 * A_OUT)} = ${qt(V_OUT_SLOW ** 2 / (2 * A_OUT), 'm')}, in ${N(V_OUT_SLOW)} ÷ ${N(A_OUT)} = ${qt(V_OUT_SLOW / A_OUT, 's')}: the same as Lesson 2’s triangle.`],
        'The equation and the graph agree.'),
      Qs(ctx, ['c-stop', 'c-stop-t', 'c-ratio', 'c-why']), wb(ctx, 'freefall'), Qs(ctx, ['c-fall-t', 'c-fall-v']), write(ctx, 'c-write')),
    kc(ctx, 'lzn-c-4', ['kc-c-1', 'kc-c-2', 'kc-c-3']),
    act(ctx, 'lzn-c-5', 'Independent practice', 'New stop, new start', practiceBox()),
    bench(ctx, 'inrun'),
    badgeNote(ctx, 'inrun')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Vectors
function arrowsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const inrun = fromPolar(20, -TH), ramp = fromPolar(RAMP, TH), sum = add(inrun, ramp), sx = Number(N(sum.x)), sy = Number(N(sum.y).replace('−', '-'));
  const out = [
    act(ctx, 'lzn-v-1', 'Lesson 4 · vectors', 'Vectors', objectives(ctx, ['Tell scalar and vector quantities apart', 'Split a displacement or a velocity into across and up-or-down components', 'Add vectors tip to tail and by components, and subtract them to find a change in velocity', 'Find a resultant’s size and its direction from the horizontal']),
      plainWords(ctx, 'arrows'), Pa(HOOKS.arrows), safety(), wb(ctx, 'scalars'), Qs(ctx, ['v-scalar']), recap('Recap from Geometry: ', '../panel-point/', 'Triangles, right triangles and the Pythagorean theorem'), wb(ctx, 'components'), Qs(ctx, ['v-in-x', 'v-in-y'])),
    act(ctx, 'lzn-v-2', 'Activity', 'The vector board',
      predict(ctx, 'straight', { prompt: 'From the 25 m pole the skier skis 25.0 m down the inrun and 3.0 m up the ramp: 28.0 m in all. Is the straight line from the pole to the lip 28.0 m, shorter, or longer?',
        options: opts([['same', '28.0 m'], ['shorter', 'Shorter', true], ['longer', 'Longer']]),
        reveal: () => [poleSum(),
          explain('Worked example: from the 20 m pole to the lip', [`The inrun: 20.0 m at ${TH}° below horizontal: across 20.0 cos ${TH}° ≈ ${N(inrun.x)} m, down 20.0 sin ${TH}° ≈ ${N(-inrun.y)} m, so (${N(inrun.x)}, ${N(inrun.y)}) m.`,
            `The ramp: ${N(RAMP)} m at ${TH}° above horizontal: (${N(ramp.x)}, ${N(ramp.y)}) m.`, `Sum: (${N(sum.x)}, ${N(sum.y)}) m.`,
            `Resultant: √(${N(sum.x)}² + ${N(-sum.y)}²) ≈ ${qt(Math.hypot(sx, sy), 'm')}, at tan⁻¹(${N(-sum.y)} ÷ ${N(sum.x)}) ≈ ${qt(Math.atan(-sy / sx) / RAD, '°')} below horizontal.`],
            `The displacement (${N(Math.hypot(sx, sy))} m) is shorter than the ${N(20 + RAMP)} m skied, because the path bends at the foot.`),
          sim('Vector board', vectorBoard(ctx)), wb(ctx, 'adding'), wb(ctx, 'resultant'),
          ctx.note('key', 'components make arrows arithmetic', 'Across = A cos θ, up = A sin θ. Add the across parts and the up parts separately.'),
          Qs(ctx, ['v-sum-x', 'v-sum-y', 'v-sum-mag', 'v-sum-angle'])] })),
    goDeeper(ctx, 'arrows'),
    act(ctx, 'lzn-v-3', 'Activity', 'A turn is a change', ctx.para('The speed hardly changes between the foot and the lip, but the direction turns. Velocity is a vector, so a turn is a change.'), Qs(ctx, ['v-dvy', 'v-touch', 'v-touch-angle']), write(ctx, 'v-write')),
    kc(ctx, 'lzn-v-4', ['kc-v-1', 'kc-v-2', 'kc-v-3']),
    act(ctx, 'lzn-v-5', 'Independent practice', 'New arrow', practiceBox()),
    bench(ctx, 'arrows'),
    badgeNote(ctx, 'arrows')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Projectile Motion
function zonesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), r = RUNS[20];
  // Worked example 2 (A6): a start between two poles, 9.70 m/s, onto the slope; every step from the values shown.
  const v2 = 9.7, L2 = launch(v2, TH), vx = Number(L2.vx.toPrecision(3)), vy = Number(L2.vy.toPrecision(3)), m = Math.tan(SLOPE * RAD), mr = Number(m.toFixed(4));
  const A = G / 2, B = -(vy + mr * vx), C = mr * DECK, disc = B * B - 4 * A * C, tLate = (-B + Math.sqrt(disc)) / (2 * A), tEarly = (-B - Math.sqrt(disc)) / (2 * A);
  const out = [
    act(ctx, 'lzn-z-1', 'Lesson 5 · projectile motion', 'Projectile Motion', objectives(ctx, ['Find the takeoff velocity’s components off the 18° lip', 'Explain why across and up-and-down motion in the air don’t affect each other', 'Calculate the time to the peak, the peak height and the airtime', 'Predict where a run lands: on the deck, the landing slope or the flat bottom', 'Explain how the lip speed moves the landing, and why the landing slope’s window is narrow']),
      plainWords(ctx, 'zones'), Pa(HOOKS.zones), safety(), el('figure', { class: 'lzn-fig' }, tabletopArt({ win: 'jump', poles: false })), facts(SHAPE_FACT), facts(DRAG_FACT), facts(CAMERA_FACT), notes(MODEL_NOTE, LEAVES_OUT), units(ctx),
      wb(ctx, 'independence'), Qs(ctx, ['z-indep']), wb(ctx, 'takeoff'), Qs(ctx, ['z-comp-x', 'z-comp-y', 'z-strobe'])),
    act(ctx, 'lzn-z-2', 'Activity', 'The zone bench',
      predict(ctx, 'knuckle', { prompt: 'A run is just fast enough to clear the knuckle. Does it land just past the knuckle, or well down the landing slope?',
        options: opts([['just', 'Just past it'], ['well', 'Well down the slope', true], ['on', 'On the knuckle']]),
        reveal: () => [sim('Zone bench', zoneBench(ctx)),
          ctx.note('key', 'the landing jumps', 'Drag the speed across the edge of the band: the landing point leaps from the knuckle well down the slope, because the slope falls away faster than the path.'),
          explain('Worked example: the 20 m pole, onto the deck', [`Given: lip speed ${N(r.vl)} m/s at ${TH}°; g = ${N(G)} m/s².`,
            `Components: vₓ = ${N(r.vl)} cos ${TH}° ≈ ${qt(r.vx, 'm/s')}; v_y = ${N(r.vl)} sin ${TH}° ≈ ${qt(r.vy, 'm/s')}.`,
            `Up: t_up = ${N(r.vy)} ÷ ${N(G)} ≈ ${qt(r.tUp, 's')}; peak = ${N(r.vy)}² ÷ ${N(2 * G)} ≈ ${qt(r.peak, 'm')}.`,
            `Back at lip height after 2 × ${N(r.tUp)} ≈ ${qt(r.tLip, 's')}, at x = ${N(r.vx)} × ${N(r.tLip)} ≈ ${qt(r.x, 'm')}.`],
            `${N(r.x)} m is short of the ${N(DECK)} m knuckle, so the run lands on the deck, ${N(DECK - r.x)} m before the knuckle.`),
          explain(`Worked example: a run at ${N(v2)} m/s, onto the slope`, [`Given: lip speed ${N(v2)} m/s (a start between two poles); vₓ = ${N(v2)} cos ${TH}° ≈ ${N(vx)} m/s, v_y = ${N(v2)} sin ${TH}° ≈ ${N(vy)} m/s.`,
            `Lip height comes back at x ≈ ${N(vx)} × 2 × ${N(vy)} ÷ ${N(G)} ≈ ${N(vx * 2 * vy / G)} m: past the knuckle, so it doesn’t land on the deck.`,
            `So the slope: ${N(vy)}t − 4.9t² = −${mr} × (${N(vx)}t − ${N(DECK)}), that is 4.9t² − ${N(-B)}t + ${N(C)} = 0, whose later root is t ≈ ${N(tLate)} s; x ≈ ${N(vx)} × ${N(tLate)} ≈ ${N(vx * tLate)} m.`],
            `This run lands on the landing slope, before its end at ${N(SLOPE_END)} m. (The quadratic’s other root, about ${N(tEarly)} s, is where the path crosses the slope’s line extended back over the deck, before the knuckle, so it doesn’t count.)`),
          Qs(ctx, ['z-tup', 'z-peak', 'z-airtime', 'z-deck-x', 'z-clear'])] })),
    goDeeper(ctx, 'zones'),
    act(ctx, 'lzn-z-3', 'Activity', 'The slope, the flat and the window', wb(ctx, 'landing'), facts(LANDING_FACT), Qs(ctx, ['z-slope-t', 'z-slope-x', 'z-flat-t', 'z-flat-x']), wb(ctx, 'launch'), Qs(ctx, ['z-window', 'z-double', 'z-just']),
      notes(SPEED_NOTE), facts(SCALE_FACT), facts(DESIGN_FACT), write(ctx, 'z-write'), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'lzn-z-4', ['kc-z-1', 'kc-z-2', 'kc-z-3']),
    act(ctx, 'lzn-z-5', 'Independent practice', 'New deck run, new peak', practiceBox()),
    bench(ctx, 'zones'),
    badgeNote(ctx, 'zones')
  ];
  afterRender(); return out;
}

// ================================================================ the Engineer challenge: Test Run 7 (A6)
function leadNote(ctx) {
  return ctx.live(() => {
    const P = ctx.progress, got = leadLineAnalyst(P), benches = MISSIONS.filter(m => benchState(P, m.id).complete).length, c = challengeState(P);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, 'LEAD LINE ANALYST badge earned: all five Engineer benches and Test Run 7.')
        : el('span', null, `Finish all five Engineer benches (${benches} of 5 so far) and Test Run 7 (${c.done} of ${c.total} parts${c.note ? ', note written' : ''}) to earn the `, el('b', null, 'LEAD LINE ANALYST'), ' badge.')));
  });
}
const run7Given = () => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table lzn-table' }, el('caption', { class: 'ls-small' }, `${CREW.run7}: what the sheet gives you (fictional)`),
  el('tbody', null, [['Speed trap', `${RUN7.trap.toFixed(4)} s over its ${N(TRAP)} m (gate 2 at the lip)`], ['Takeoff ramp', `${N(RAMP)} m at ${TH}°, slowing the skier at ${N(A_RAMP)} m/s²`], ['Inrun', `${TH}°, from rest at ${N(A_IN)} m/s²`],
    ['The jump', `deck ${N(DECK)} m at lip height; landing slope ${SLOPE}° dropping ${N(DROP)} m; then the flat bottom`], ['Second timing pair', `${N(RUN7.outSpeed)} m/s at the start of the run-out`], ['Run-out', `slows the skier at ${N(A_OUT)} m/s²`]]
    .map(([k, v]) => el('tr', null, el('th', { scope: 'row' }, k), el('td', { class: 'ms-mono' }, voice(v)))))));
function challengePage(ctx) {
  const out = [
    act(ctx, 'lzn-e-1', 'Engineer challenge · optional', `${CREW.run7}: from the start to the stop`, ctx.para(HOOKS.challenge), safety(), notes(SPEED_NOTE, MODEL_NOTE),
      ctx.note('info', 'how this works', 'Eight parts and a note, all from the test-day sheet. It’s optional at every level and never counts toward a lesson badge or the final. Finish it and all five Engineer benches for the Unit 2 Challenge badge.'),
      run7Given(), el('figure', { class: 'lzn-fig' }, tabletopArt()), units(ctx)),
    act(ctx, 'lzn-e-2', CREW.run7, 'From the trap to the touchdown', Qs(ctx, CHALLENGE_IDS.filter(id => id !== 'ch-stop'))),
    act(ctx, 'lzn-e-3', CREW.run7, 'The stop, and your note', Qs(ctx, ['ch-stop']), write(ctx, 'ch-write'), facts(LEAVES_OUT)),
    leadNote(ctx)
  ];
  afterRender(); return out;
}
function engineerCard(ctx) {
  const P = ctx.progress, c = challengeState(P), name = (LEVELS.find(l => l.id === ctx.level()) || LEVELS[1]).name;
  return ctx.card('Engineer level', `Engineer benches and ${CREW.run7}`,
    el('p', { class: 'ls-small' }, `Level: ${name}. The benches and ${CREW.run7} are optional at every level and never count toward a badge or the final.`),
    el('ul', { class: 'lzn-eng-list' }, MISSIONS.map(m => { const b = benchState(P, m.id); return el('li', null, el('a', { href: '#' + m.id }, `Lesson ${m.n} bench`), `: ${b.done} of ${b.total}${b.complete ? ' ✓' : ''}`); }),
      el('li', null, el('a', { href: '#challenge' }, `Engineer challenge (${CREW.run7})`), `: ${c.done} of ${c.total} parts${c.note ? ', note written' : ''}${c.complete ? ' ✓' : ''}`)),
    el('p', null, leadLineAnalyst(P) ? '★ Unit 2 Challenge badge earned.' : `☆ Unit 2 Challenge: finish all five benches and ${CREW.run7}.`));
}
const CHALLENGE = { id: 'challenge', n: 6, optional: true, label: 'Engineer challenge', title: `Engineer challenge: ${CREW.run7}`, short: CREW.run7, minutes: String(ENGINEER_MINUTES.challenge),
  focus: 'All five lessons, one new run', badge: 'Unit 2 Challenge', blurb: 'Optional. Nobody wrote down the start pole: take Run 7 from the trap time to the stop.',
  graded: CHALLENGE_IDS, requires: P => challengeState(P).note, requiresNote: 'Write your note to Marlo (the last box) to finish.', page: challengePage };

// ================================================================ config
const SECTIONS = {
  trap: [['lzn-t-1', 'Motion in One Dimension'], ['lzn-t-2', 'Trap bench'], ['lzn-t-3', 'Acceleration and signs'], ['lzn-t-4', 'Knowledge check'], ['lzn-t-5', 'Independent practice'], ['lzn-trap-e', 'Engineer bench']],
  graphs: [['lzn-g-1', 'Motion Graphs'], ['lzn-g-2', 'Graph bench'], ['lzn-g-3', 'Areas and matching'], ['lzn-g-4', 'Knowledge check'], ['lzn-g-5', 'Independent practice'], ['lzn-graphs-e', 'Engineer bench']],
  inrun: [['lzn-c-1', 'Constant Acceleration and Free Fall'], ['lzn-c-2', 'Inrun bench'], ['lzn-c-3', 'The run-out and the drop'], ['lzn-c-4', 'Knowledge check'], ['lzn-c-5', 'Independent practice'], ['lzn-inrun-e', 'Engineer bench']],
  arrows: [['lzn-v-1', 'Vectors'], ['lzn-v-2', 'Vector board'], ['lzn-v-3', 'A turn is a change'], ['lzn-v-4', 'Knowledge check'], ['lzn-v-5', 'Independent practice'], ['lzn-arrows-e', 'Engineer bench']],
  zones: [['lzn-z-1', 'Projectile Motion'], ['lzn-z-2', 'Zone bench'], ['lzn-z-3', 'Slope, flat and window'], ['lzn-z-4', 'Knowledge check'], ['lzn-z-5', 'Independent practice'], ['lzn-zones-e', 'Engineer bench']]
};
// The tutor panel files Engineer answers under their bench or Test Run 7, not under practice.
const ENGINEER_OF = Object.fromEntries([...Object.entries(ENGINEER).flatMap(([m, ids]) => ids.map(id => [id, m])), ...CHALLENGE_IDS.map(id => [id, 'challenge'])]);
const engineerGroup = id => (ENGINEER_OF[id] === 'challenge' ? { href: '#challenge', label: 'Engineer challenge' } : ENGINEER_OF[id] ? { href: '#' + ENGINEER_OF[id], label: `Engineer bench, Mission ${MISSIONS.find(m => m.id === ENGINEER_OF[id]).n}` } : null);
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word, with the numbers from the model).
const HOOKS = {
  trap: `${CREW.first} hands over the test-day sheet. “The trap at the lip says one number for every run. The poles say where each run started. Before we fly anyone: how fast is the skier really going at the lip, and what does the trap actually measure?”`,
  graphs: `${CREW.first} pins three graphs of the 20 m pole run to the board: position, velocity and acceleration against time. “A coach reads these at a glance. Where did the skier speed up, where did the ramp slow them, and how far did they go?”`,
  inrun: `${CREW.first} points up the inrun. “If we moved the start 5 m higher, would the skier hit the lip 5 m/s faster? And once they land, how much run-out do they use?”`,
  arrows: `${CREW.first} freezes the drawing at the lip. “Between the foot and the lip the skier lost only about a metre per second. So their velocity barely changed, right?”`,
  zones: `${CREW.first} lines up the five start poles. “The deck, the landing slope or the flat bottom: before anyone drops in, tell me where each one lands. And why does only one of them reach the slope?”`,
  challenge: `${CREW.first} holds up a page with a coffee ring on it. “Run 7. Nobody wrote down the start pole. We’ve got the trap time and the camera. Can you take it from the start to the stop?”`
};
const PAGES = { trap: trapPage, graphs: graphsPage, inrun: inrunPage, arrows: arrowsPage, zones: zonesPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['trap', 'Trap bench'], ['graphs', 'Graph bench'], ['inrun', 'Inrun bench'], ['picker', 'Equation picker'], ['board', 'Vector board'], ['zones', 'Zone bench']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, SAFETY_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Motion in One Dimension', ['f-t-trap', 'f-t-acc', 'f-t-disp']], ['Lesson 2', 'Motion Graphs', ['f-g-area', 'f-g-slope', 'f-g-chord']], ['Lesson 3', 'Constant Acceleration and Free Fall', ['f-c-stop', 'f-c-multi', 'f-c-fall']],
  ['Lesson 4', 'Vectors', ['f-v-comp', 'f-v-mag', 'f-v-angle']], ['Lesson 5', 'Projectile Motion', ['f-z-peak', 'f-z-air', 'f-z-deck']]];

export const LAB = {
  id: ID, title: 'Kinematics: The Science of Motion', eventPrefix: 'landing-zone', rootClass: 'lzn mtl dlp', noun: 'lab', brand: 'Ski',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete Ski · Physics · Unit 2 · Kinematics',
    lines: ['Kinematics:'], accent: 'The Science of Motion',
    lede: 'Read the trap. Graph the lap. Carry the speed. Draw the arrows. Find the landing.',
    body: `${CREW.park}’s crew has the test-day sheet for ${CREW.jump}: a speed trap at the lip, five start poles up the inrun and a camera side on. You’re the crew’s line analyst, and ${CREW.lead}, the crew lead, asks one question: before anyone drops in, how fast is the skier at the lip, and where does each start pole land? Five lessons take you from the trap to the landing zones, and you finish with the ${CREW.sheet}.`,
    enter: 'Open the test-day sheet →', back: 'Back to the test-day sheet →',
    meta: 'Five lessons (about 3½ hours with the final and the Unit 2 Report; add about 1½ hours for the Engineer benches and challenge) · a final with four rounds · the Unit 2 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The crew hut', hook: 'Five lessons, one jump. Each lesson earns a badge; all five unlock the Unit 2 Final. The Engineer benches and Test Run 7 are optional, for the Unit 2 Challenge badge.',
    extra: ctx => el('div', null, engineerCard(ctx), sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission', groupOf: engineerGroup })), refsNote: FICTION_NOTE, refs: [...REFS, ...K_REFS] },
  levels: LEVELS,
  levelsNote: 'The lessons, their badges and the final are the same at every level. The level only changes which extra panels start open: “In plain words” at Explore, “Go deeper” and the Engineer bench at Engineer. Switch any time with the Level buttons at the top.',
  missions: [...MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })), { ...CHALLENGE, hook: HOOKS.challenge }],
  extension: { kicker: 'Your report', title: 'Unit 2 Report', blurb: 'One printable page from your saved work: the trap, the lap’s graphs, the two stages, the arrows and the landing zones, with your notes for the crew; and an Engineer page for the benches and Test Run 7.', hook: `The sheet ${CREW.first} pins up in the crew hut.`, page: ctx => [ctx.card(null, null, lineSheet(ctx, certificate(ctx.progress), leadLineAnalyst(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 2 Final', blurb: 'New skiers and new numbers on your own: fifteen questions, three from each lesson. Every number answer needs its unit.',
    hook: `${CREW.first} hands over a new test-day sheet. The trap, the graphs, the stages, the arrows and the air: three questions from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock the Unit 2 Final.',
    doneShort: 'Unit 2 Final', doneTitle: 'Unit 2 Final',
    doneLede: 'You read the trap, graphed the lap, carried the speed, drew the arrows and found the landing zones.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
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
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 2 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P),
    engineer: { benches: MISSIONS.filter(m => benchState(P, m.id).complete).length, challenge: challengeState(P).complete, leadLineAnalyst: leadLineAnalyst(P) } }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Level', (LEVELS.find(l => l.id === s.level) || LEVELS[1]).name], ['Engineer benches', `${(s.engineer || {}).benches || 0} of 5`],
    ['Unit 2 Challenge', (s.engineer || {}).leadLineAnalyst ? 'earned' : 'not yet'], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions.filter(m => !m.optional);   // the five lessons: badges, the tutor's jumps, the report
export const DISCLAIMER_LIST = [SAFETY_NOTE, SPEED_NOTE, FICTION_NOTE, MODEL_NOTE];

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.LandingZone = { mount, VERSION };

// Spin Theory (Mathlete Ski, Physics, Unit 7: Rotation, Torque, and
// Mechanical Advantage). The student is the spin analyst for the park crew at
// Cinder Peak (fictional). Marlo Senn (fictional; they/them), the crew lead,
// asks the park questions at the big-air kicker; Sol Varga (fictional;
// they/them), the lift maintenance lead, opens the Park Chair's drive station,
// the Lift Room. One question runs through both: what turns, how fast, and
// what makes it turn faster or slower? Five lessons (a spin's rate, a pole
// push and a pry bar, the lift's drive, balance, a spinning skier's moment of
// inertia and angular momentum), then the Unit 7 Report.
//
//   import { mount } from './spin-theory.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete, onPage })
// Events also fire on the element: spin-theory:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the five Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js, computed with the kit's rotation
// rules (lesson-kit/rotation.js); answers are typed with their units
// (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH, WORKED } from './logic/workbench.js';
import { CREW, PARK_NOTE, COACH_NOTE, LIFT_NOTE, SKI_NOTE, STUDY_NOTE, FICTION_NOTE, STANCE_NOTE, MODEL_NOTE, DISCLAIMERS, SPIN_FACT, AIR_FACT, LIFT_FACT, DIRECT_FACT, EQUIP_FACT, SOURCES_NOTE, CAREERS, REFS,
  M, RATIO, RPM_BW, N, Q as qt } from './logic/model.js';
import { spinCounter, poleBench, driveBench, balanceBench, spinBench, flipCard, claimCards, notes, voice, FIGS } from './components/labs.js';
import { driveSheet, driveDone } from './components/drive.js';
import { openingArt, spinSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'spin-theory';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// A question, with its figure (the pole it refers to) on screen with it.
function Q(ctx, id, o = {}) {
  const d0 = o.def || QUESTIONS[id], def = d0.fig && FIGS[d0.fig] ? { ...d0, figure: () => FIGS[d0.fig](d0) } : d0;
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length} questions on this lesson. Type each number with its unit (turns, radians, ratios and fractions of g are plain numbers). Hints are there if you need them.`), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, `Answer every question in this lesson, the knowledge check and the independent practice${mid === 'drive' ? ', and fill in one Drive Sheet,' : ''} to earn the `, el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text with units and symbols heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small spt-facts' }, voice(t));
// The sample opens only once the student has saved an answer of their own (A7: "A model answer is shown after submitting")
// and has answered the lesson's questions whose numbers the sample uses (review F3), so it never gives an answer away.
const write = (ctx, id, needs = []) => {
  const w = writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
  const ta = w.querySelector && w.querySelector('textarea'), sample = w.querySelector && w.querySelector('details');
  if (sample) {
    const waitNote = el('p', { class: 'ls-small spt-sample-wait' });
    sample.before(waitNote);
    const gate = () => {
      const saved = String(ctx.progress.written(id) || '').trim() !== '', done = needs.every(q => answered(ctx.progress, q)), ok = saved && done;
      sample.hidden = !ok; waitNote.hidden = ok; if (!ok) sample.open = false;
      waitNote.textContent = !done ? 'Answer this lesson’s questions and save your own answer; then a sample response appears here to compare with.' : 'Save your own answer first; then a sample response appears here to compare with.';
    };
    gate();
    if (ta) ta.addEventListener('change', gate);
    w.append(ctx.live(() => { gate(); return el('span'); }));
  }
  return w;
};
const units = ctx => ctx.note('info', 'answers have units', 'Type every quantity with its unit, like 4.10 rad/s, 37.0 N·m or 2.5 kN. Any unit of the right kind works (rpm and rev/s are the same kind; 1.2 kN·m is 1200 N·m; 2 kW is 2000 W). Turns, radians, degrees per second, ratios and fractions of g are plain numbers. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const park = () => notes(PARK_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const answered = (P, id) => { const r = P.question(id); return !!(r && (r.correct || r.revealed)); };
// gate(ctx, ids, wait, ...kids): kids stay hidden until every id is answered (right, or its solution shown), so a
// later card or item never shows an earlier item's answer before it is asked (review F1, F4).
function gate(ctx, ids, wait, ...kids) {
  const box = el('div', { class: 'spt-gated' }, ...kids);
  const note = ctx.live(() => { const ok = ids.every(id => answered(ctx.progress, id)); box.hidden = !ok; return ok ? el('span') : el('p', { class: 'ls-small spt-wait' }, wait); });
  return el('div', null, note, box);
}
// seq(ctx, items): question ids and other elements in order; each question appears once the one before it is
// answered, so a follow-up that restates an earlier answer is never on screen beside it (review F2).
const NEXT = 'Answer the question above to see the next one.';
function seq(ctx, items, after = null) {
  if (!items.length) return [];
  if (after) return [gate(ctx, [after], NEXT, ...seq(ctx, items))];
  const [h, ...t] = items;
  return typeof h === 'string' ? [Q(ctx, h), ...seq(ctx, t, h)] : [h, ...seq(ctx, t, null)];
}

// ================================================================ Lesson 1: Rotational Motion
function spinPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), P = ctx.progress;
  const compare = ctx.live(() => (answered(P, 'sc-rpm') && answered(P, 'sc-bull-rpm')
    ? ctx.note('key', 'who’s spinning faster?', `The skier: 90.0 rpm in the 1080, against the bullwheel’s ${N(RPM_BW)} rpm. The bullwheel turns slowly, but its big radius moves the rope fast.`)
    : el('p', { class: 'ls-small spt-wait' }, 'Answer the rpm questions for the skier and the bullwheel below, and the comparison appears here.')));
  const out = [
    act(ctx, 'spt-sc-1', 'Lesson 1 · rotational motion', 'Rotational Motion', objectives(ctx, ['Switch a spin’s size between degrees, turns and radians', 'Find a spin rate from the rotation and the airtime, and convert it between rev/s, degrees per second, rad/s and rpm', 'Use v = ωr to link a bullwheel’s spin to the rope’s speed', 'Find a bullwheel’s angular acceleration at start-up, α = Δω ÷ Δt, and the rope’s acceleration, a = αr']),
      Pa(HOOKS.spin), park(), facts(SPIN_FACT), facts(AIR_FACT), notes(COACH_NOTE, STUDY_NOTE), units(ctx), wb(ctx, 'angles'), wb(ctx, 'rates')),
    act(ctx, 'spt-sc-2', 'Activity', 'The spin counter',
      predict(ctx, 'faster', { prompt: `Which turns more times per minute: the test skier in a 1080, or the Park Chair’s bullwheel?`,
        options: opts([['skier', 'The skier', true], ['wheel', 'The bullwheel'], ['same', 'About the same']]),
        reveal: () => [sim('Spin counter', spinCounter(ctx, compare)),
          explain('Worked example: a 720 in 1.6 s', ['720° = 2 turns = 4π ≈ 12.6 rad.', `Average rate: 2 ÷ 1.6 = ${qt(WORKED.rev, 'rev/s')} = ${qt(WORKED.rad, 'rad/s')} = ${qt(WORKED.rpm, 'rpm')}.`],
            'The whole flight is spent turning, so this is the least it averages.'),
          ...seq(ctx, ['sc-revs', 'sc-rad', 'sc-180', 'sc-rate', 'sc-deg-s', 'sc-rad-s', 'sc-rpm', notes(STUDY_NOTE), 'sc-1440', 'sc-compare', 'sc-360-time'])] })),
    act(ctx, 'spt-sc-3', 'Activity', 'In the Lift Room: the bullwheel', facts(LIFT_FACT), notes(LIFT_NOTE), wb(ctx, 'rope'),
      explain('Worked example: a smaller bullwheel', ['Given: 4.4 m across (r = 2.2 m, inside F13’s range), the rope at 4.0 m/s.', `ω = 4.0 ÷ 2.2 ≈ ${qt(WORKED.bw, 'rad/s')} ≈ ${qt(WORKED.bwRpm, 'rpm')}.`], 'A big wheel turns slowly even when the rope is fast.'),
      ...seq(ctx, ['sc-bull-omega', 'sc-bull-rpm', 'sc-rope-turn', wb(ctx, 'alpha'), 'sc-alpha', 'sc-alpha-a', 'sc-alpha-t', write(ctx, 'sc-write', ['sc-rate', 'sc-rpm', 'sc-bull-rpm', 'sc-rope-turn'])])),
    kc(ctx, 'spt-sc-4', ['kc-sc-1', 'kc-sc-2', 'kc-sc-3', 'kc-sc-4']),
    act(ctx, 'spt-sc-5', 'Independent practice', 'Spin table', notes(COACH_NOTE), practiceBox()),
    badgeNote(ctx, 'spin')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Torque and Levers
function torquePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'spt-pp-1', 'Lesson 2 · torque and levers', 'Torque and Levers', objectives(ctx, ['Calculate a torque, τ = rF sin θ', 'Explain and calculate how the torque from a pole push changes with the pole’s angle', 'Find a lever’s mechanical advantage and what it costs in distance']),
      Pa(HOOKS.torque), park(), units(ctx), wb(ctx, 'torque'), wb(ctx, 'angle')),
    act(ctx, 'spt-pp-2', 'Activity', 'The pole bench and the pry bar',
      predict(ctx, 'half', { prompt: 'The same straight-down push on a pole leaning 30° from vertical, compared with the pole at right angles to the push. The torque is…',
        options: opts([['half', 'Half', true], ['same', 'The same'], ['zero', 'Zero']]),
        reveal: () => [sim('Pole bench and pry bar', poleBench(ctx)), ctx.note('key', 'only the part across the pole', 'Only the part of the push across the pole turns it: F sin θ, where θ is the angle between the pole and the push. Try leaning the pole on the bench.'),
          explain('Worked example: a different push', ['Given: 120 N at right angles to a pole, hand 1.10 m from the tip.', `Torque: 1.10 × 120 × sin 90° = ${qt(WORKED.t90, 'N·m')}.`, `At 45°: 1.10 × 120 × sin 45° ≈ ${qt(WORKED.t45, 'N·m')}.`,
            `A lever: a 1.00 m effort arm and a 0.25 m load arm give MA = ${WORKED.ma.toFixed(2)}: a 100 N push lifts 400 N, and the hand moves 4 times as far.`], 'Only the part of a push across the lever turns it; a long arm multiplies force and costs distance.'),
          ...seq(ctx, ['pp-90', 'pp-zero', 'pp-30', 'pp-60', 'pp-shape', 'pp-force'])] })),
    act(ctx, 'spt-pp-3', 'Activity', 'In the Lift Room: Sol’s pry bar', wb(ctx, 'ma'), notes(LIFT_NOTE), ...seq(ctx, ['pp-ma-def', 'pp-ma', 'pp-ma-out', 'pp-ma-in', 'pp-ma-dist', write(ctx, 'pp-write', ['pp-zero', 'pp-ma'])])),
    kc(ctx, 'spt-pp-4', ['kc-pp-1', 'kc-pp-2', 'kc-pp-3']),
    act(ctx, 'spt-pp-5', 'Independent practice', 'Torque table', practiceBox()),
    badgeNote(ctx, 'torque')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Gearboxes and Lift Drives
function drivePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'spt-ld-1', 'Lesson 3 · gearboxes and lift drives', 'Gearboxes and Lift Drives', objectives(ctx, ['Calculate a gearbox’s ratio and say what it does to speed and torque', 'Follow rotation from motor to gearbox to bullwheel to find the rope’s speed, or the motor’s rpm', 'Find the pull on the rope from the power and speed, and the torque at the bullwheel and at the motor', 'Choose a gear ratio for a lift drive, or none at all, and explain the trade-off between torque and speed', 'Use ω in rad/s with P = τω to link a drive’s power, torque and spin rate']),
      Pa(HOOKS.drive), park(), facts(LIFT_FACT), facts(DIRECT_FACT), notes(LIFT_NOTE), units(ctx), wb(ctx, 'ratio'), wb(ctx, 'power')),
    act(ctx, 'spt-ld-2', 'Activity', 'The drive bench',
      predict(ctx, 'swap', { prompt: `Keep the motor’s speed and swap the ${RATIO} : 1 gearbox for a 60 : 1. The rope will…`,
        options: opts([['up', 'Speed up', true], ['down', 'Slow down'], ['same', 'Stay the same']]),
        reveal: () => [sim('Drive bench', driveBench(ctx)), ctx.note('key', 'less reduction, faster bullwheel', 'With the motor at the same rpm, a smaller ratio slows the bullwheel down less, so the rope speeds up. Try it on the bench, and watch the motor’s torque bar as you change the ratio.'),
          explain('Worked example: a different drive', ['Given: a 4.4 m bullwheel (r = 2.2 m) with the rope at 4.0 m/s, an 80 : 1 gearbox at 95% (model), and a 200 kW demand (model).',
            `Bullwheel: ω = 4.0 ÷ 2.2 ≈ ${qt(WORKED.bw, 'rad/s')} ≈ ${qt(WORKED.bwRpm, 'rpm')}. Motor: ${N(WORKED.bwRpm)} × 80 ≈ ${qt(WORKED.motor, 'rpm')}.`,
            `Pull: 200 000 ÷ 4.0 = ${qt(WORKED.pull / 1000, 'kN')}. Bullwheel torque: ${N(WORKED.pull / 1000)} × 2.2 = ${qt(WORKED.tau / 1000, 'kN·m')}.`, `Motor torque: ${N(WORKED.tau)} ÷ (80 × 0.95) ≈ ${qt(WORKED.mt, 'N·m')}.`],
            'The gearbox lets a motor with about 1/76 of the torque turn the bullwheel.'),
          ...seq(ctx, ['ld-ratio', 'ld-motor-rpm', 'ld-motor-omega', 'ld-chain', 'ld-pull', 'ld-bw-torque', 'ld-power-check'])] })),
    act(ctx, 'spt-ld-3', 'Activity', 'Losses, and choosing a drive', gate(ctx, ['ld-power-check'], 'Lock in your prediction and answer the drive bench questions above; then this activity opens.',
      wb(ctx, 'losses'), ...seq(ctx, ['ld-motor-ideal', 'ld-motor-t', 'ld-motor-p', wb(ctx, 'choose'), 'ld-60', 'ld-60-rpm', 'ld-trade', 'ld-direct', write(ctx, 'ld-write', ['ld-motor-rpm', 'ld-bw-torque', 'ld-motor-t', 'ld-motor-p'])]))),
    act(ctx, 'spt-ld-4', 'Activity', 'The Drive Sheet', ctx.para('One row per drive. For the sheet’s rope speed and demand, fill in the motor’s rpm and torque. Each row’s bars appear once both its cells are right (or shown after two tries).'), driveSheet(ctx), notes(MODEL_NOTE)),
    kc(ctx, 'spt-ld-5', ['kc-ld-1', 'kc-ld-2', 'kc-ld-3']),
    act(ctx, 'spt-ld-6', 'Independent practice', 'Motor table', practiceBox()),
    badgeNote(ctx, 'drive')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Static Equilibrium
function balancePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'spt-bl-1', 'Lesson 4 · static equilibrium', 'Static Equilibrium', objectives(ctx, ['Use ΣF = 0 and Στ = 0 for a bullwheel turning steadily and for a skier standing still', 'Find how a skier’s weight is shared between the front and back of their skis', 'Find the hardest slowdown before a model skier tips forward, and explain how a slope changes it']),
      Pa(HOOKS.balance), park(), notes(LIFT_NOTE, STANCE_NOTE), units(ctx), wb(ctx, 'equilibrium'), wb(ctx, 'loads'), wb(ctx, 'tipping')),
    act(ctx, 'spt-bl-2', 'Activity', 'The balance bench',
      predict(ctx, 'slope', { prompt: 'Facing down a 30° slope, the hardest slowdown before the model skier tips forward is… compared with flat snow.',
        options: opts([['less', 'Smaller', true], ['more', 'Bigger'], ['same', 'The same']]),
        reveal: () => [sim('Balance bench', balanceBench(ctx)), ctx.note('key', 'a slope helps you tip', 'Facing downhill, gravity’s pull along the slope adds to the tipping, so it takes less slowing to tip forward: the limit is smaller.'),
          explain('Worked examples: different numbers', [`A smaller bullwheel: r = 2.2 m, tight side 150 kN, slack side 100 kN (model): τ_drive = 50 × 2.2 = ${qt(WORKED.drive, 'kN·m')}; the frame holds 250 kN.`,
            `A lighter skier (model): 60 kg, contacts 1.40 m apart, center of mass 0.60 m ahead of the tail contact: N_front = 60 × 9.8 × 0.60 ÷ 1.40 = ${qt(WORKED.front, 'N')}.`, 'Tipping: ℓ = 0.80 m, H = 1.00 m on flat snow: a/g = 0.800.'],
            'Στ = 0 about a sensible point gives each unknown in one step.'),
          ...seq(ctx, ['bl-cond', 'bl-drive', 'bl-frame', 'bl-weight', 'bl-front', 'bl-tail', 'bl-lean', 'bl-unload', notes(STANCE_NOTE), 'bl-po-flat', 'bl-po-a', 'bl-po-20', 'bl-po-30'])] }),
      write(ctx, 'bl-write', ['bl-po-flat', 'bl-po-20', 'bl-po-30', 'bl-drive'])),
    kc(ctx, 'spt-bl-3', ['kc-bl-1', 'kc-bl-2', 'kc-bl-3']),
    act(ctx, 'spt-bl-4', 'Independent practice', 'Load table', notes(STANCE_NOTE), practiceBox()),
    badgeNote(ctx, 'balance')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Rotational Inertia and Angular Momentum
function inertiaPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'spt-in-1', 'Lesson 5 · rotational inertia and angular momentum', 'Rotational Inertia and Angular Momentum', objectives(ctx, ['Explain moment of inertia, and find a ski’s about a spin axis with the parallel-axis term', 'Calculate a spinning skier’s rotational kinetic energy, and explain why it rises when they pull in', 'Use L = Iω, and its conservation, to explain spinning faster with arms in', 'Weigh claims about why a skier spins faster when they pull their arms in']),
      Pa(HOOKS.inertia), park(), notes(COACH_NOTE, SKI_NOTE), facts(EQUIP_FACT), units(ctx), wb(ctx, 'axes'), wb(ctx, 'inertia'), wb(ctx, 'momentum'), wb(ctx, 'energy')),
    act(ctx, 'spt-in-2', 'Activity', 'The spin bench',
      predict(ctx, 'pullin', { prompt: 'The test skier pulls their arms in mid-spin. Their spin rate…',
        options: opts([['up', 'Goes up', true], ['down', 'Goes down'], ['same', 'Stays the same']]),
        reveal: () => [predict(ctx, 'pullin-ke', { prompt: 'And their spin energy…', options: opts([['up', 'Goes up', true], ['down', 'Goes down'], ['same', 'Stays the same']]),
          reveal: () => [sim('Spin bench', spinBench(ctx)), ctx.note('key', 'L stays, I and ω trade', 'The dot never moves and L never changes: every change in spin rate comes from a change in I. The spin energy goes up when the arms come in, because the arms do work pulling inward.'),
            explain('Worked example: a different ski and a different spin', [`A longer, heavier model ski: 2.2 kg, 1.80 m, its middle 0.20 m from the axis. I_middle = 2.2 × 1.80² ÷ 12 ≈ ${qt(WORKED.rod, 'kg·m²')}; + 2.2 × 0.20² = 0.088, so ≈ ${qt(WORKED.par, 'kg·m²')}.`,
              `A spin: 3.0 kg·m² at 1.2 rev/s pulls in to 2.0 kg·m²: L = 3.0 × 2π × 1.2 ≈ ${qt(WORKED.L, 'kg·m²/s')}; new rate 1.2 × 3.0 ÷ 2.0 = ${qt(WORKED.f, 'rev/s')}.`],
              'The ski’s moment of inertia is mostly its length (L² ÷ 12); the offset adds a little.'),
            notes(SKI_NOTE), ...seq(ctx, ['in-axis', 'in-rod', 'in-par', 'in-pair', 'in-wide', 'in-l', 'in-pull', 'in-noski', 'in-ke-wide', 'in-ke-in'])] })] })),
    act(ctx, 'spt-in-3', 'Activity', 'Claims, and a flip', gate(ctx, ['in-ke-in'], 'Lock in both predictions and answer the spin bench questions above; then this activity opens.',
      ...seq(ctx, ['in-ke-why', 'in-claim', notes(STUDY_NOTE), 'in-f10', wb(ctx, 'claims'), claimCards(), sim('Flip card', flipCard(ctx)), 'in-flip', 'in-flip-ke', write(ctx, 'in-write', ['in-pull', 'in-noski'])]))),
    kc(ctx, 'spt-in-4', ['kc-in-1', 'kc-in-2', 'kc-in-3']),
    act(ctx, 'spt-in-5', 'Independent practice', 'Pull-in table', notes(COACH_NOTE), practiceBox()),
    badgeNote(ctx, 'inertia')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  spin: [['spt-sc-1', 'Rotational Motion'], ['spt-sc-2', 'Spin counter'], ['spt-sc-3', 'The bullwheel'], ['spt-sc-4', 'Knowledge check'], ['spt-sc-5', 'Independent practice']],
  torque: [['spt-pp-1', 'Torque and Levers'], ['spt-pp-2', 'Pole bench'], ['spt-pp-3', 'Pry bar'], ['spt-pp-4', 'Knowledge check'], ['spt-pp-5', 'Independent practice']],
  drive: [['spt-ld-1', 'Gearboxes and Lift Drives'], ['spt-ld-2', 'Drive bench'], ['spt-ld-3', 'Losses and choices'], ['spt-ld-4', 'Drive Sheet'], ['spt-ld-5', 'Knowledge check'], ['spt-ld-6', 'Independent practice']],
  balance: [['spt-bl-1', 'Static Equilibrium'], ['spt-bl-2', 'Balance bench'], ['spt-bl-3', 'Knowledge check'], ['spt-bl-4', 'Independent practice']],
  inertia: [['spt-in-1', 'Rotational Inertia and Angular Momentum'], ['spt-in-2', 'Spin bench'], ['spt-in-3', 'Claims and a flip'], ['spt-in-4', 'Knowledge check'], ['spt-in-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  spin: `${CREW.first} plays a clip from the big-air kicker: the test skier spins a 1080. “Three turns. About two seconds in the air. How fast is that?” Then ${CREW.sol}, on the radio: “And my bullwheel turns the whole lift at under 20 rpm. Who’s really spinning fast?”`,
  torque: `On the flat by the kicker, the test skier pushes on a pole. ${CREW.first}: “Push straight down a pole that’s standing straight up: nothing swings. Lean it, and the same push swings it. Why?” In the Lift Room, ${CREW.sol} lifts a steel cover plate with one hand on a long bar.`,
  drive: `${CREW.sol} opens the drive station. “The motor spins fast and gives a small torque. The bullwheel turns slowly and needs a huge one. The gearbox in between trades one for the other. Some lifts don’t have a gearbox at all (F14, F15). Work out what each choice asks of the motor.”`,
  balance: `${CREW.sol}: “All day the motor pushes on the bullwheel, and it never speeds up. Why not?” ${CREW.first}, back at the park: “Same question for the test skier standing on the deck. Nothing moves, so every force and every torque balances. Until it doesn’t.”`,
  inertia: `${CREW.first} slows the 1080 clip down. “Watch the arms. Wide at takeoff, then pulled in, and the spin speeds up. Nobody pushed them. And with skis on, it’s slower than it would be without. Unit 5 showed a spin can’t change the path. So what can it change?”`
};
const PAGES = { spin: spinPage, torque: torquePage, drive: drivePage, balance: balancePage, inertia: inertiaPage };
// Lesson 3 also needs one Drive Sheet (A9).
const REQUIRES = { drive: { requires: driveDone, requiresNote: 'Fill in one Drive Sheet to finish this lesson.' } };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['spin', 'Spin counter'], ['pole', 'Pole bench'], ['bar', 'Pry bar'], ['drive', 'Drive bench'], ['driveSheets', 'Drive Sheet'], ['balance', 'Balance bench'], ['spinbench', 'Spin bench'], ['flip', 'Flip card']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, PARK_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Rotational Motion', ['f-sc-rate', 'f-sc-omega', 'f-sc-alpha']], ['Lesson 2', 'Torque and Levers', ['f-pp-torque', 'f-pp-angle', 'f-pp-ma']],
  ['Lesson 3', 'Gearboxes and Lift Drives', ['f-ld-rpm', 'f-ld-torque', 'f-ld-choice']], ['Lesson 4', 'Static Equilibrium', ['f-bl-front', 'f-bl-drive', 'f-bl-po']], ['Lesson 5', 'Rotational Inertia and Angular Momentum', ['f-in-par', 'f-in-ke', 'f-in-pull']]];

export const LAB = {
  id: ID, title: 'Rotation, Torque, and Mechanical Advantage', eventPrefix: 'spin-theory', rootClass: 'spt mtl dlp', noun: 'lab', brand: 'Ski',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete Ski · Physics · Unit 7 · Rotation, Torque, and Mechanical Advantage',
    lines: ['Rotation, Torque,'], accent: 'and Mechanical Advantage',
    lede: 'Count the spin. Push the pole. Open the drive. Find the balance. Pull in.',
    body: `${CREW.lead}, the crew lead at ${CREW.park}, has one question for you, the crew’s new spin analyst: “A skier gets about two seconds in the air. How fast do they have to turn to finish a 1080? Why do they spin faster when they pull their arms in, and slower with skis on? And what does all that turning have in common with the chairlift that carried them up?” ${CREW.lift}, the lift maintenance lead, opens the Park Chair’s drive station for the second half. Five lessons, then the ${CREW.sheet}.`,
    enter: 'Open the spin clip →', back: 'Back to the spin clip →',
    meta: 'Five lessons (about 4½ hours with the final and the Unit 7 Report) · a final with four rounds · the Unit 7 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The crew hut', hook: 'Five lessons, two places: the big-air kicker and the Lift Room. Each lesson earns a badge; all five unlock the Unit 7 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: `${FICTION_NOTE} ${SOURCES_NOTE}`, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id], ...(REQUIRES[m.id] || {}) })),
  extension: { kicker: 'Your report', title: 'Unit 7 Report', blurb: 'One printable page from your saved work: the 1080, the Park Chair’s drive, your Drive Sheet, balance, rotational inertia and your notes for the crew.', hook: `The sheet ${CREW.first} and ${CREW.sol} take to the crew.`, page: ctx => [ctx.card(null, null, spinSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 7 Final', blurb: 'New spins, pushes, drives and balances on your own: fifteen questions, three from each lesson. Every number answer needs its unit.',
    hook: `${CREW.first} and ${CREW.sol} hand over a new set of numbers. Spin rates, torques, drives, balance and spinning bodies: three questions from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock the Unit 7 Final.',
    doneShort: 'Unit 7 Final', doneTitle: 'Unit 7 Final',
    doneLede: `You counted the spin, pushed the pole, opened the drive, found the balance and pulled in. Careers that use this: lift technicians, mechanical engineers and coaches (see the Unit 7 Report).`,
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 7 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(COACH_NOTE, LIFT_NOTE, SKI_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 7 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('The Lift Room', 'Drive Sheets', el('p', { class: 'ls-p' }, `${(ctx.progress.getData('driveSheets', []) || []).length} Drive Sheet(s) filled in.`)),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Fluids, Pressure, and Hydraulics.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 7 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => { const v = P.getData(k, null); return v !== null && !(Array.isArray(v) && !v.length); }).map(([, n]) => n), slips: slipCounts(P), driveSheets: (P.getData('driveSheets', []) || []).length }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ['Drive Sheets filled', String(s.driveSheets || 0)], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;
export { MODEL_NOTE, M };

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.SpinTheory = { mount, VERSION };

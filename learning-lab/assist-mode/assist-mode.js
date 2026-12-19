// Assist Mode (Mathlete MTB, Physics, Unit 7: Rotation, Torque, and Mechanical
// Advantage). The student is the test engineer at Torvane Bikes (fictional).
// Mika Varela (fictional; they/them), the lead engineer, is testing the TR-1
// (fictional), an e-MTB with a mid-drive motor whose numbers come from a
// published data sheet, against EU and US law. The question: what does the
// motor really add, and where are the limits? Five lessons (spin rates, crank
// torque, the Test Loop, the tip point, spinning mass), then the Assist Spec.
//
//   import { mount } from './assist-mode.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: assist-mode:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the five Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Lesson 3's Test Loop is Gear Ratio Lab's round, ported (components/loop.js).
// Every number comes from logic/model.js (through the kit's rotation.js);
// answers are typed with their units (lesson-kit/quantity.js). Works with no
// options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { STORY, RIDE_NOTE, GEAR_NOTE, GRADE_NOTE, LAW_NOTE, LIMIT_NOTE, FICTION_NOTE, BENCH_NOTE, DISCLAIMERS, LAW_FACT, MOTOR_FACT, PARTS_FACT, ENGAGE_FACT, TORQUE_FACT, GRADE_FACT, NIST_FACT, BENCH_FACT, STABILITY_FACT, CAREERS, REFS,
  C, G, WORKED, LOOPS, LOOP_IDS, rpmToRadPerS, torque, gearRatio, development, frontLoad, liftGrade, pitchOverLimit, ringInertia, rotationalKE, kmh, mmss, N, N1, Q as qt } from './logic/model.js';
import { spinBench, crankBench, tipBench, spinUpBench, notes, voice } from './components/labs.js';
import { testLoop, loopDone, loopBests, loopHistory, rankNow } from './components/loop.js';
import { openingArt, assistSpec } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'assist-mode';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length} questions on this lesson. Type each number with its unit. Hints are there if you need them.`), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, `Answer every question in this lesson, the knowledge check and the independent practice${mid === 'loop' ? ', and run one Test Loop round to the end,' : ''} to earn the `, el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text with units and symbols heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small asm-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 92.0 N·m, 4.20 rad/s, 150 rpm, 1.80 rad/s², 0.350 kg·m², 9.50 J or 13.5 m/s. Any unit of the right kind works: rpm, rev/s and Hz are one kind; m/s, km/h and mph are another. A torque takes N·m (or “N m”, “Nm”), never J. Ratios, grades in percent and limits in g are plain numbers. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const ride = () => notes(RIDE_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));

// ================================================================ Lesson 1: Spin Rates
function spinPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L1, w = rpmToRadPerS(W.rpm);
  const out = [
    act(ctx, 'asm-sr-1', 'Lesson 1 · rotational motion', 'Rotational Motion', objectives(ctx, ['Switch an angle between degrees, radians and revolutions', 'Turn a cadence in rpm into rev/s and rad/s', 'Use v = ωr to turn a wheel’s spin into the bike’s speed, through the gears', 'Find an angular acceleration, α = Δω ÷ Δt, and the bike’s a = αr']),
      Pa(HOOKS.spin), ride(), facts(LAW_FACT), notes(LAW_NOTE, LIMIT_NOTE), units(ctx), facts(ENGAGE_FACT), wb(ctx, 'angles'), Qs(ctx, ['sr-engage', 'sr-engage-rad', 'sr-engage-54', 'sr-quarter'])),
    act(ctx, 'asm-sr-2', 'Activity', 'The spin bench', wb(ctx, 'spinRates'),
      predict(ctx, 'crank-or-wheel', { prompt: 'At the legal 25 km/h, which spins faster: the crank in 32 × 14, or the wheel?',
        options: opts([['wheel', 'The wheel', true], ['crank', 'The crank'], ['same', 'The same']]),
        reveal: () => [sim('Spin bench', spinBench(ctx)),
          ctx.note('key', 'the gears link two spin rates', 'The wheel turns ring ÷ cog times for every crank turn, so in 32 × 14 it spins more than twice as fast as the crank. In the biggest cogs the crank would have to spin impossibly fast to reach the cut-off: those gears never meet it.'),
          explain('Worked example: a different rider', [`Given: a cadence of ${W.rpm} rpm, and a wheel of radius ${W.r.toFixed(3)} m at ${N1(W.v)} m/s.`,
            `Cadence: ${W.rpm} ÷ 60 = ${N(W.rpm / 60)} rev/s; × 2π ≈ ${qt(w, 'rad/s')}.`,
            `Wheel: ω = ${N1(W.v)} ÷ ${W.r.toFixed(3)} ≈ ${qt(W.v / W.r, 'rad/s')}.`],
            'The crank turns slower than the wheel in most gears, because the chainring is bigger than the cog.'),
          wb(ctx, 'rolling'), Qs(ctx, ['sr-cad-revs', 'sr-cad-rad', 'sr-cut-ms', 'sr-cut-omega', 'sr-cut-rpm', 'sr-gear-cad', 'sr-gear-50', 'sr-us'])] })),
    act(ctx, 'asm-sr-3', 'Activity', 'Speeding up', wb(ctx, 'alpha'), Qs(ctx, ['sr-alpha-crank', 'sr-alpha-wheel', 'sr-alpha-a']), write(ctx, 'sr-write')),
    kc(ctx, 'asm-sr-4', ['kc-sr-1', 'kc-sr-2', 'kc-sr-3', 'kc-sr-4']),
    act(ctx, 'asm-sr-5', 'Independent practice', 'Wheel table', practiceBox()),
    badgeNote(ctx, 'spin')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Crank Torque
function torquePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L2;
  const out = [
    act(ctx, 'asm-ct-1', 'Lesson 2 · torque and levers', 'Torque and Levers', objectives(ctx, ['Calculate a torque, τ = rF sin θ, in N·m', 'Explain how a crank’s torque changes through the pedal stroke, and why it is zero at the top', 'Find a mechanical advantage, for a lever and for the whole bike from pedal to tire']),
      Pa(HOOKS.torque), ride(), facts(TORQUE_FACT), facts(PARTS_FACT), notes(GEAR_NOTE), units(ctx), wb(ctx, 'torque'), Qs(ctx, ['ct-90', 'ct-tdc'])),
    act(ctx, 'asm-ct-2', 'Activity', 'The crank bench', wb(ctx, 'stroke'),
      predict(ctx, 'thirty', { prompt: 'Same push, crank at 30° past the top versus level. The torque at 30° is…',
        options: opts([['half', 'Half', true], ['same', 'The same'], ['zero', 'Zero']]),
        reveal: () => [sim('Crank bench', crankBench(ctx)),
          ctx.note('key', 'only the part across the crank turns it', 'At 30° from the top, sin 30° = 0.5: half the push is across the crank, so the torque is half of the level value. At the very top, the push is all along the crank and turns nothing.'),
          explain('Worked example: a different push', [`Given: ${W.F} N straight down on a ${Math.round(W.L * 1000)} mm crank.`,
            `Level: τ = ${W.L.toFixed(3)} × ${W.F} × sin 90° = ${qt(torque(W.L, W.F), 'N·m')}.`,
            `At ${W.deg}° from the top: ${W.L.toFixed(3)} × ${W.F} × sin ${W.deg}° ≈ ${qt(torque(W.L, W.F, W.deg), 'N·m')}.`],
            'Most of the stroke’s work happens in the middle of the downstroke.'),
          Qs(ctx, ['ct-30', 'ct-shape', 'ct-175', 'ct-155', 'ct-motor-push'])] })),
    act(ctx, 'asm-ct-3', 'Activity', 'The whole bike as a lever', wb(ctx, 'ma'), Qs(ctx, ['ct-ma-def', 'ct-ma-low', 'ct-ma-high', 'ct-tire', 'ct-ma-lt1']), write(ctx, 'ct-write')),
    kc(ctx, 'asm-ct-4', ['kc-ct-1', 'kc-ct-2', 'kc-ct-3']),
    act(ctx, 'asm-ct-5', 'Independent practice', 'Torque table', practiceBox()),
    badgeNote(ctx, 'torque')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Test Loop
function loopPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L3, rt = gearRatio(W.ring, W.cog), dv = development(W.ring, W.cog, C), v = dv * W.rpm / 60;
  const out = [
    act(ctx, 'asm-tl-1', 'Lesson 3 · gears and drivetrains', 'Gears and Drivetrains', objectives(ctx, ['Find a gear ratio and how far the bike rolls per crank turn', 'Carry torque through the gears to the wheel and the tire', 'Use P = τω to turn the motor’s power into torque, and add the rider’s', 'Choose a gear: easy enough to turn on a climb, and under the cut-off on a flat']),
      Pa(HOOKS.loop), ride(), facts(PARTS_FACT), notes(GEAR_NOTE), units(ctx), wb(ctx, 'gears'),
      explain('Worked example: a different gear', [`Given: ${W.ring} × ${W.cog} at ${W.rpm} rpm.`,
        `Ratio: ${W.ring} ÷ ${W.cog} = ${N(rt)}. Distance per crank turn: ${C} × ${N(rt)} ≈ ${qt(dv, 'm')}.`,
        `Speed: ${N(dv)} × ${W.rpm} ÷ 60 ≈ ${qt(v, 'm/s')} (${N1(kmh(v))} km/h): under the cut-off, so the motor helps.`],
        `Each crank turn rolls the bike ${qt(dv, 'm')}.`),
      Qs(ctx, ['tl-ratio', 'tl-dev', 'tl-speed', 'tl-omega'])),
    act(ctx, 'asm-tl-2', 'Activity', 'Torque through the gears, and the motor', wb(ctx, 'gearTorque'), Qs(ctx, ['tl-wheel-t', 'tl-tire-f']),
      facts(MOTOR_FACT), facts(LAW_FACT), notes(LAW_NOTE, LIMIT_NOTE), wb(ctx, 'motor'), Qs(ctx, ['tl-motor-t', 'tl-rated-t', 'tl-assist'])),
    act(ctx, 'asm-tl-3', 'Activity', 'Choosing a gear', facts(GRADE_FACT), notes(GRADE_NOTE), wb(ctx, 'gearChoice'), Qs(ctx, ['tl-grade', 'tl-cog', 'tl-cutoff', 'tl-trade'])),
    act(ctx, 'asm-tl-4', 'Activity', 'The Test Loop',
      predict(ctx, 'harder-flat', { prompt: 'On the flat bike path at 95 rpm, a harder gear always makes the TR-1 faster.',
        options: opts([['true', 'True'], ['false', 'False: past 25 km/h the motor stops', true]]),
        reveal: () => [sim('Test Loop', testLoop(ctx)),
          ctx.note('key', 'the fastest flat gear', 'Past 25 km/h the motor stops, and the model rider alone can’t turn a hard gear against the resistance: the fastest flat gear is the hardest one that stays under the cut-off. On the steepest pitches you need one of the cassette’s biggest cogs, even with the motor.')] }),
      write(ctx, 'tl-write')),
    kc(ctx, 'asm-tl-5', ['kc-tl-1', 'kc-tl-2', 'kc-tl-3']),
    act(ctx, 'asm-tl-6', 'Independent practice', 'Gear table', practiceBox()),
    badgeNote(ctx, 'loop')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Tip Point
function balancePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L4;
  const out = [
    act(ctx, 'asm-tp-1', 'Lesson 4 · static equilibrium', 'Static Equilibrium', objectives(ctx, ['State the two conditions for equilibrium, ΣF = 0 and Στ = 0', 'Find the load on each wheel from torques about a contact point, and a combined center of mass', 'Find the grade where the front wheel lifts, and NIST’s pitch-over limit on the flat and downhill']),
      Pa(HOOKS.balance), ride(), facts(BENCH_FACT), notes(BENCH_NOTE), units(ctx), wb(ctx, 'equilibrium'), Qs(ctx, ['tp-cond']), wb(ctx, 'loads'), Qs(ctx, ['tp-front', 'tp-rear', 'tp-ebike-x', 'tp-ebike-front'])),
    act(ctx, 'asm-tp-2', 'Activity', 'The tip bench', facts(GRADE_FACT), notes(GRADE_NOTE), wb(ctx, 'lift'),
      predict(ctx, 'steep-descent', { prompt: 'On a 50% descent, the hardest braking before pitching over is… compared with flat ground.',
        options: opts([['bigger', 'Bigger'], ['smaller', 'Smaller', true], ['same', 'The same']]),
        reveal: () => [sim('Tip bench', tipBench(ctx)),
          ctx.note('key', 'the line through the contact point', 'The bike tips exactly when the dashed line from the center of mass passes a contact point. Downhill, gravity already pulls the line forward, so much less braking takes it past the front contact. A lower center of mass moves both limits outward.'),
          explain('Worked example: a different bike', [`Given: ${W.m} kg, wheelbase ${N(W.w)} m, center of mass ${N(W.b)} m ahead of the rear contact and ${N(W.H)} m up.`,
            `Front load: ${W.m} × ${N(G)} × ${N(W.b)} ÷ ${N(W.w)} ≈ ${qt(frontLoad(W.m, W.b, W.w), 'N')}.`,
            `Front lifts at: ${N(W.b)} ÷ ${N(W.H)} = a ${N(liftGrade(W.b, W.H))}% grade.`,
            `Pitch-over on the flat: ℓ = ${N(W.w)} − ${N(W.b)} = ${N(W.w - W.b)} m, so ${N(W.w - W.b)} ÷ ${N(W.H)} = ${N(pitchOverLimit(W.w - W.b, W.H))} g.`],
            'These are physics limits, never targets.'),
          Qs(ctx, ['tp-climb', 'tp-climb-e'])] })),
    act(ctx, 'asm-tp-3', 'Activity', 'Pitch-over', facts(NIST_FACT), wb(ctx, 'pitchOver'), Qs(ctx, ['tp-flat-po', 'tp-flat-a', 'tp-nist', 'tp-slope', 'tp-slope-50', 'tp-ebike-po']), write(ctx, 'tp-write')),
    kc(ctx, 'asm-tp-4', ['kc-tp-1', 'kc-tp-2', 'kc-tp-3']),
    act(ctx, 'asm-tp-5', 'Independent practice', 'Load table', practiceBox()),
    badgeNote(ctx, 'balance')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Spinning Mass
const careers = () => el('div', { class: 'asm-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'O*NET OnLine (opens in a new tab)')))));
function inertiaPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L5, I = ringInertia(W.m, W.r), w = W.v / W.r;
  const out = [
    act(ctx, 'asm-sm-1', 'Lesson 5 · rotational inertia and angular momentum', 'Rotational Inertia and Angular Momentum', objectives(ctx, ['Find a moment of inertia for a ring and a disc, and say why mass at the rim counts more', 'Find a rolling wheel’s spin energy, ½Iω², and compare it with the bike’s', 'Use L = Iω and its conservation, for a wheel and a tucking rider', 'Say what the research shows about why bikes stay up']),
      Pa(HOOKS.inertia), ride(), facts(BENCH_FACT), notes(BENCH_NOTE), units(ctx), wb(ctx, 'inertia'), Qs(ctx, ['sm-ring', 'sm-disc', 'sm-bench', 'sm-rim'])),
    act(ctx, 'asm-sm-2', 'Activity', 'The spin-up bench',
      predict(ctx, 'rim-or-hub', { prompt: 'Two wheels, same mass: one with heavy rims, one with the mass near the hub. Which spins up more easily?',
        options: opts([['hub', 'The hub one', true], ['rim', 'The rim one'], ['same', 'The same']]),
        reveal: () => [sim('Spin-up bench', spinUpBench(ctx)),
          ctx.note('key', 'where the mass sits', 'The same torque gives the rim-heavy wheel less angular acceleration, α = τ ÷ I: its mass is farther out, so I = mr² is bigger.'),
          explain('Worked example: a different wheel', [`Given: a ${N1(W.m)} kg wheel of radius ${N(W.r)} m, treated as a ring, at ${N1(W.v)} m/s.`,
            `I: ${N1(W.m)} × ${N(W.r)}² ≈ ${qt(I, 'kg·m²')}. ω: ${N1(W.v)} ÷ ${N(W.r)} ≈ ${qt(w, 'rad/s')}.`,
            `Spin energy: ½ × ${N(I)} × ${N(w)}² ≈ ${qt(rotationalKE(I, w), 'J')}.`],
            'Heavier rims, more energy to spin up.'),
          wb(ctx, 'rotKE'), Qs(ctx, ['sm-omega', 'sm-ke-rot', 'sm-ke-lin', 'sm-ke-front', 'sm-share'])] })),
    act(ctx, 'asm-sm-3', 'Activity', 'Angular momentum, and the research', wb(ctx, 'angMom'), Qs(ctx, ['sm-l-wheel', 'sm-tuck', 'sm-tuck-l']),
      facts(STABILITY_FACT), wb(ctx, 'stability'), Qs(ctx, ['sm-gyro', 'sm-heavy']), write(ctx, 'sm-write')),
    kc(ctx, 'asm-sm-4', ['kc-sm-1', 'kc-sm-2', 'kc-sm-3']),
    act(ctx, 'asm-sm-5', 'Independent practice', 'Spin table', practiceBox()),
    badgeNote(ctx, 'inertia'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  spin: [['asm-sr-1', 'Rotational Motion'], ['asm-sr-2', 'Spin bench'], ['asm-sr-3', 'Speeding up'], ['asm-sr-4', 'Knowledge check'], ['asm-sr-5', 'Independent practice']],
  torque: [['asm-ct-1', 'Torque and Levers'], ['asm-ct-2', 'Crank bench'], ['asm-ct-3', 'The whole bike as a lever'], ['asm-ct-4', 'Knowledge check'], ['asm-ct-5', 'Independent practice']],
  loop: [['asm-tl-1', 'Gears and Drivetrains'], ['asm-tl-2', 'Torque and the motor'], ['asm-tl-3', 'Choosing a gear'], ['asm-tl-4', 'The Test Loop'], ['asm-tl-5', 'Knowledge check'], ['asm-tl-6', 'Independent practice']],
  balance: [['asm-tp-1', 'Static Equilibrium'], ['asm-tp-2', 'Tip bench'], ['asm-tp-3', 'Pitch-over'], ['asm-tp-4', 'Knowledge check'], ['asm-tp-5', 'Independent practice']],
  inertia: [['asm-sm-1', 'Rotational Inertia and Angular Momentum'], ['asm-sm-2', 'Spin-up bench'], ['asm-sm-3', 'Angular momentum'], ['asm-sm-4', 'Knowledge check'], ['asm-sm-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6).
const T = STORY.first;
const HOOKS = {
  spin: `${T} hands over the motor’s data sheet. “Peak power at 70 rpm. And the law cuts the motor at 25 km/h. One’s a crank, one’s a wheel. Same thing, really?” Your first job: turn both into spin rates.`,
  torque: `${T} sets a test rider on ${STORY.bike} with the motor off. “Push as hard as you like with the crank straight up: nothing happens. Push with it level: the bike goes. Why? And how does a pedal push become a push at the tire?”`,
  loop: `${T} points at the test loops. “${LOOP_IDS.map(id => LOOPS[id].rival.name).join(', ').replace(/, ([^,]*)$/, ' and $1')} have each set a time. Build a setup that beats them. The motor helps, until 25 km/h. And on the 30% pitch, if the gear’s too hard, you walk.”`,
  balance: `${STORY.Bike} can climb steeper than a pedal bike. ${T} frowns: “So can it climb steep enough to flip backwards? And on the way down, how hard can a rider brake before going over the bars? NIST worked that out in 1975 (F1).”`,
  inertia: `A customer asks: “Heavier e-bike, heavier wheels: that’s why it feels so stable, right? Gyroscopes?” ${T} passes it to you: “Check the physics, and check the research.”`
};
const PAGES = { spin: spinPage, torque: torquePage, loop: loopPage, balance: balancePage, inertia: inertiaPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['spin', 'Spin bench'], ['crank', 'Crank bench'], ['loop', 'Test Loop'], ['tip', 'Tip bench'], ['spinup', 'Spin-up bench']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, RIDE_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Rotational Motion'], ['Lesson 2', 'Torque and Levers'], ['Lesson 3', 'Gears and Drivetrains'], ['Lesson 4', 'Static Equilibrium'], ['Lesson 5', 'Rotational Inertia']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);
// Lesson 3 also needs one Test Loop round run to the end (A9).
const REQUIRES = { loop: { requires: loopDone, requiresNote: 'Run one Test Loop round to the end to finish this lesson.' } };
const testLoopCard = (ctx, s) => {
  const B = (s && s.loopBests) || loopBests(ctx.progress), r = rankNow(ctx.progress);
  return ctx.card('Test Loop', 'Best times', el('p', { class: 'ls-small' }, `Rank: ${r.rank.name}, ${r.points} points.`),
    el('dl', { class: 'ms-stats' }, LOOP_IDS.map(id => el('div', null, el('dt', null, LOOPS[id].name), el('dd', null, B[id] ? mmss(B[id]) : 'not run yet')))));
};

export const LAB = {
  id: ID, title: 'Rotation, Torque, and Mechanical Advantage', eventPrefix: 'assist-mode', rootClass: 'asm mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 7 · Rotation, Torque, and Mechanical Advantage',
    lines: ['Rotation, Torque, and'], accent: 'Mechanical Advantage',
    lede: 'Count the spin. Turn the crank. Beat the loop. Find the tip point. Feel the spinning mass.',
    body: `You’re the test engineer at ${STORY.company}. ${STORY.lead}, the lead engineer, is testing ${STORY.bike}, an e-MTB with a mid-drive motor whose numbers come from a published data sheet. The law caps its help at 25 km/h in the EU and sets limits in the US too. ${T} wants the physics: what does the motor really add, and where are the limits? Five lessons, from spin rates to spinning mass, with a Test Loop to race in the middle, and you finish with the ${STORY.report}.`,
    enter: 'Open the test bay →', back: 'Back to the test bay →',
    meta: 'Five lessons (about 3½ hours with the final and the Unit 7 Report) · a final with four rounds · the Unit 7 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The test bay', hook: 'Five lessons, one bike. Each lesson earns a badge; all five unlock the Unit 7 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id], ...(REQUIRES[m.id] || {}) })),
  extension: { kicker: 'Your report', title: STORY.report, blurb: 'One printable page from your saved work: the motor, the limits as spin rates, your Test Loop runs, the climb, balance, spinning mass, and your notes.', hook: `The spec sheet ${T} files with ${STORY.bike}.`, page: ctx => [ctx.card(null, null, assistSpec(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 7 Final', blurb: 'New wheels, cranks, gears, bikes and spins on your own: fifteen questions across the five lessons. Every number answer needs its unit.',
    hook: `${T} hands over a new set of numbers. Spin rates, torque, gears, balance and spinning mass: fifteen questions, three from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock the Unit 7 Final.',
    doneShort: 'Unit 7 Final passed', doneTitle: 'Unit 7 Final passed',
    doneLede: 'You counted the spin, turned the crank, beat the loop, found the tip point and weighed the spinning mass.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 7 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(RIDE_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${STORY.report} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    testLoopCard(ctx, s),
    ctx.card('Written work', 'The engineer’s notes', [...Object.entries(WRITTEN).map(([id, w]) => [w.label, ctx.progress.written(id)]), ['The mechanic’s question (last Test Loop round)', ctx.progress.written('tl-mech')]]
      .map(([label, text]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, label)), el('p', { class: 'ls-p asm-written' }, text || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Unit 8.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: [`View the ${STORY.report}`, '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P), loopBests: loopBests(P), loopRounds: loopHistory(P).length }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ['Test Loop rounds', String(s.loopRounds || 0)]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.AssistMode = { mount, VERSION };

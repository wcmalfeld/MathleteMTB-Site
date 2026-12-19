// Glacier to Valley (Mathlete MTB, Physics, Unit 8: Fluids, Pressure, and
// Hydraulics). The student is the team mechanic at Ardoise Racing
// (fictional), at a real glacier-to-valley race named only as context: a
// mass start at 3,330 m on a glacier and a finish in the valley at 700 m.
// Sacha Vidal (fictional; they/them), the team manager, asks the questions;
// Inès (fictional) rides. Four lessons (the tire's numbers, the hydraulic
// brake, the cable car and the parts box, the fork's oil), then the Pressure
// Sheet.
//
//   import { mount } from './glacier-to-valley.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: glacier-to-valley:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js (through the kit's fluids.js);
// answers are typed with their units (lesson-kit/quantity.js). Works with no
// options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { STORY, SETUP_NOTE, BRAKE_NOTE, SERVICE_NOTE, RACE_NOTE, MODEL_NOTE, DISCLAIMERS, RACE_FACT, GAUGE_FACT, UNITS_FACT, DENSITY_FACT, PATCH_FACT, BRAKE_FACT, PITCH_FACT, AIR_FACT, DAMPER_FACT, CAREERS, REFS,
  WORKED, BAR_KPA, PSI_KPA, AIR, circleArea, contactPatch, density, hydraulicForce, nasaTemperature, nasaPressure, gaugeAfterMove, volumeFromWeighing, densityFromWeighing, N, N1, N2, Q as qt } from './logic/model.js';
import { patchBench, brakeBench, liftRide, partsBox, damperBench, notes, voice } from './components/labs.js';
import { openingArt, pressureSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'glacier-to-valley';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length} questions on this lesson. Type each number with its unit unless it asks for a plain number. Hints are there if you need them.`), Qs(ctx, ids));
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
const facts = t => el('p', { class: 'ls-small gtv-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 125 kPa, 1.25 bar, 15.0 cm², 45.0 mm³, 1.50 g/cm³, 900 N or 2.50 m/s. Any unit of the right kind works: Pa, kPa, MPa, bar, psi and N/mm² are all pressures; cm³, mL and cc are one volume. Questions that ask for a plain number (a conversion, a ratio, a temperature) take just the number. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const T = STORY.first;

// ================================================================ Lesson 1: Start Gate
function gatePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L1, a = contactPatch(W.F, W.P);
  const out = [
    act(ctx, 'gtv-sg-1', 'Lesson 1 · density and pressure', 'Density and Pressure', objectives(ctx, ['Convert a pressure between kPa, bar and psi', 'Calculate a pressure, P = F ÷ A, and estimate a tire’s contact patch', 'Tell gauge pressure from absolute pressure', 'Calculate a density, ρ = m ÷ V, and use it to find a mass']),
      Pa(HOOKS.gate), notes(SETUP_NOTE), facts(RACE_FACT), units(ctx), facts(UNITS_FACT), wb(ctx, 'units'), Qs(ctx, ['sg-bar-kpa', 'sg-psi', 'sg-psi-bar'])),
    act(ctx, 'gtv-sg-2', 'Activity', 'The patch bench', wb(ctx, 'pressure'), Qs(ctx, ['sg-pressure']), facts(PATCH_FACT), wb(ctx, 'patch'),
      predict(ctx, 'softer-patch', { prompt: 'Let some air out of a tire carrying the same load. The contact patch gets…',
        options: opts([['bigger', 'Bigger', true], ['smaller', 'Smaller'], ['same', 'Stays the same']]),
        reveal: () => [sim('Patch bench', patchBench(ctx)),
          ctx.note('key', 'the air holds the load up', 'In the model the air pushes the ground with about the force the load pushes down: area ≈ load ÷ gauge pressure. Halve the pressure and the footprint doubles; add load and it grows.'),
          explain('Worked example: a different bike', [`Given: ${W.F} N on a tire at ${W.P} kPa gauge; a gauge reading ${W.bar} bar.`,
            `Patch: ${W.F} ÷ ${W.P * 1000} = ${N(W.F / (W.P * 1000))} m² = ${qt(a, 'cm²')}.`,
            `Units: ${W.bar} bar = ${N(W.bar * BAR_KPA)} kPa; ÷ 6.895 ≈ ${N(W.bar * BAR_KPA / PSI_KPA)} psi.`],
            'More load or less pressure: a bigger patch.'),
          Qs(ctx, ['sg-patch', 'sg-patch-front', 'sg-wide'])] })),
    act(ctx, 'gtv-sg-3', 'Activity', 'Gauge, absolute and density', facts(GAUGE_FACT), wb(ctx, 'gauge'), Qs(ctx, ['sg-flat', 'sg-abs']), facts(DENSITY_FACT), wb(ctx, 'density'),
      explain('Worked example: a different part', [`Given: a ${N1(W.m)} g part of ${N2(W.V)} cm³.`, `Density: ${N1(W.m)} ÷ ${N2(W.V)} = ${qt(density(W.m, W.V), 'g/cm³')}.`], 'Compare with NIST’s table to name the material.'),
      Qs(ctx, ['sg-oil', 'sg-al', 'sg-kgm3', 'sg-ti-mass']), write(ctx, 'sg-write')),
    kc(ctx, 'gtv-sg-4', ['kc-sg-1', 'kc-sg-2', 'kc-sg-3', 'kc-sg-4']),
    act(ctx, 'gtv-sg-5', 'Independent practice', 'Patch table', practiceBox()),
    badgeNote(ctx, 'gate')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Squeeze
function squeezePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L2, push = W.finger * W.lever, am = circleArea(W.dm), ac = circleArea(W.dc);
  const out = [
    act(ctx, 'gtv-sq-1', 'Lesson 2 · Pascal’s principle and hydraulic brakes', 'Pascal’s Principle and Hydraulic Brakes', objectives(ctx, ['State Pascal’s principle and use it to find a line pressure', 'Find the force multiplication of a hydraulic system from its piston areas', 'Explain the force–travel trade-off with volume in = volume out', 'Follow the brake chain from lever to tire, to the bike’s deceleration']),
      Pa(HOOKS.squeeze), notes(BRAKE_NOTE, SERVICE_NOTE), facts(BRAKE_FACT), units(ctx), wb(ctx, 'pascal'), Qs(ctx, ['sq-push', 'sq-master-area', 'sq-pressure', 'sq-pascal'])),
    act(ctx, 'gtv-sq-2', 'Activity', 'The brake bench', wb(ctx, 'advantage'),
      predict(ctx, 'smaller-master', { prompt: 'Swap the master piston for a smaller one. The clamp force, and the lever’s travel to clamp the pads…',
        options: opts([['up-up', 'Clamp goes up; lever travel goes up', true], ['up-down', 'Clamp goes up; lever travel goes down'], ['down-down', 'Clamp goes down; lever travel goes down'], ['same', 'Both stay the same']]),
        reveal: () => [sim('Brake bench', brakeBench(ctx)),
          ctx.note('key', 'no free lunch', 'A smaller master piston makes more pressure from the same push, so every caliper piston pushes harder. But it moves less oil per millimetre, so the lever has to travel farther to move the pads the same distance.'),
          explain('Worked example: a different brake', [`Given: a model finger force of ${W.finger} N, a ${W.lever} : 1 lever, a ${W.dm} mm master piston, ${W.dc} mm caliper pistons.`,
            `Push: ${W.finger} × ${W.lever} = ${push} N. Master area: π × ${N1(W.dm / 2)}² = ${N1(am)} mm². Pressure: ${push} ÷ ${N1(am)} ≈ ${N(push / am)} N/mm² = ${N(push / am)} MPa.`,
            `Each caliper piston: π × ${N1(W.dc / 2)}² = ${N(ac)} mm²; ${push} × ${N(ac)} ÷ ${N1(am)} = ${qt(hydraulicForce(push, W.dm, W.dc), 'N')} (area ratio ${N((W.dc / W.dm) ** 2)} = ${N1(W.dc / W.dm)}²).`],
            `The force grew ${N((W.dc / W.dm) ** 2)} times; each piston moves 1/${N((W.dc / W.dm) ** 2)} as far, and less again when pistons share.`),
          Qs(ctx, ['sq-caliper-area', 'sq-ratio', 'sq-piston-f', 'sq-clamp', 'sq-ma'])] })),
    act(ctx, 'gtv-sq-3', 'Activity', 'No free lunch', wb(ctx, 'travel'), Qs(ctx, ['sq-air', 'sq-volume', 'sq-travel'])),
    act(ctx, 'gtv-sq-4', 'Activity', 'From pads to tire', notes(BRAKE_NOTE), facts(PITCH_FACT), wb(ctx, 'brakeChain'), Qs(ctx, ['sq-friction', 'sq-torque', 'sq-tire', 'sq-decel', 'sq-po', 'sq-220']), write(ctx, 'sq-write')),
    kc(ctx, 'gtv-sq-5', ['kc-sq-1', 'kc-sq-2', 'kc-sq-3', 'kc-sq-4']),
    act(ctx, 'gtv-sq-6', 'Independent practice', 'Clamp table', practiceBox()),
    badgeNote(ctx, 'squeeze')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: The Lift
function liftPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L3, tM = nasaTemperature(W.h), pM = nasaPressure(W.h), v = volumeFromWeighing(W.clip.air, W.clip.water);
  const out = [
    act(ctx, 'gtv-lf-1', 'Lesson 3 · fluid statics, altitude, and buoyancy', 'Fluid Statics, Altitude, and Buoyancy', objectives(ctx, ['Use NASA’s model to find the air pressure at an altitude', 'Explain why a sealed tire’s gauge reading changes with altitude, and find the new reading', 'Use P = P₀ + ρgh, and say when it works', 'Find a part’s volume and density by weighing it in air and in water']),
      Pa(HOOKS.lift), notes(SETUP_NOTE, MODEL_NOTE), facts(AIR_FACT), units(ctx), wb(ctx, 'altitude'), Qs(ctx, ['lf-t-valley', 'lf-p-valley', 'lf-p-top', 'lf-drop', 'lf-why'])),
    act(ctx, 'gtv-lf-2', 'Activity', 'The lift ride', wb(ctx, 'lift'),
      predict(ctx, 'top-gauge', { prompt: 'A tire set in the valley rides the lift to 3,330 m. At the top, its gauge reads…',
        options: opts([['higher', 'Higher', true], ['lower', 'Lower'], ['same', 'The same']]),
        reveal: () => [sim('Lift ride', liftRide(ctx)),
          ctx.note('key', 'the outside changed, not the inside', 'The tire is sealed, so the air inside pushes just as hard. A gauge reads inside minus outside, and the outside air drops as the car climbs: the gauge climbs too.'),
          explain('Worked example: the mid-station', [`Given: the mid-station at ${W.h} m; a tire set to ${W.set} kPa gauge in the valley (${N2(AIR.valley)} kPa).`,
            `Air: T = 15.04 − 0.00649 × ${W.h} = ${N2(tM)} °C; p = 101.29 × (${N2(tM + 273.1)} ÷ 288.08)^5.256 ≈ ${N2(pM)} kPa.`,
            `Gauge there: ${W.set} + ${N2(AIR.valley)} − ${N2(pM)} ≈ ${qt(gaugeAfterMove(W.set, AIR.valley, pM), 'kPa')}.`],
            'Higher up, the same tire reads higher.'),
          Qs(ctx, ['lf-abs', 'lf-top-gauge', 'lf-top-bar', 'lf-cold'])] })),
    act(ctx, 'gtv-lf-3', 'Activity', 'Pressure with depth', wb(ctx, 'depth'), Qs(ctx, ['lf-rhogh', 'lf-rhogh-long', 'lf-limit', 'lf-tank', 'lf-tank-abs'])),
    act(ctx, 'gtv-lf-4', 'Activity', 'The parts box', facts(DENSITY_FACT), wb(ctx, 'buoyancy'), sim('Parts box', partsBox(ctx)),
      explain('Worked example: a plastic clip', [`Given: ${N1(W.clip.air)} g in air, ${N1(W.clip.water)} g hanging in water.`,
        `Water moved aside: ${N1(W.clip.air)} − ${N1(W.clip.water)} = ${N1(v)} g, so ${N1(v)} cm³.`, `Density: ${N1(W.clip.air)} ÷ ${N1(v)} = ${qt(densityFromWeighing(W.clip.air, W.clip.water), 'g/cm³')}.`],
        'The lost weight gives the volume; the mass in air gives the density.'),
      Qs(ctx, ['lf-buoy-v', 'lf-buoy-rho', 'lf-which', 'lf-buoy-f', 'lf-steel']), write(ctx, 'lf-write')),
    kc(ctx, 'gtv-lf-5', ['kc-lf-1', 'kc-lf-2', 'kc-lf-3', 'kc-lf-4']),
    act(ctx, 'gtv-lf-6', 'Independent practice', 'Lift table', practiceBox()),
    badgeNote(ctx, 'lift')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Fork
const careers = () => el('div', { class: 'gtv-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'O*NET OnLine (opens in a new tab)')))));
function forkPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L4, aP = circleArea(W.d), aO = W.n * circleArea(W.dp), r = aP / aO;
  const out = [
    act(ctx, 'gtv-fk-1', 'Lesson 4 · fluid flow and damping', 'Fluid Flow and Damping', objectives(ctx, ['Use continuity, A₁v₁ = A₂v₂, and a flow rate, Q = Av', 'Say what viscosity is and what it changes', 'Explain why a damper pushes back harder on a faster hit', 'Use Bernoulli’s idea: where a fluid speeds up, its pressure drops']),
      Pa(HOOKS.fork), notes(SERVICE_NOTE), facts(DAMPER_FACT), units(ctx), wb(ctx, 'continuity'), Qs(ctx, ['fk-piston-a', 'fk-port-a', 'fk-ratio'])),
    act(ctx, 'gtv-fk-2', 'Activity', 'The damper bench',
      predict(ctx, 'close-port', { prompt: 'Close one of the four ports. At the same shaft speed, the oil in the other three goes…',
        options: opts([['faster', 'Faster', true], ['slower', 'Slower'], ['same', 'The same']]),
        reveal: () => [sim('Damper bench', damperBench(ctx)),
          ctx.note('key', 'the same oil through less hole', 'The piston pushes the same volume each second, and it all has to get through the open ports. Less port area: faster oil.'),
          explain('Worked example: a different damper', [`Given: a ${W.d} mm piston at ${N1(W.v)} m/s, ${W.n} ports of ${N1(W.dp)} mm.`,
            `Areas: piston π × ${W.d / 2}² = ${N1(aP)} mm²; ports ${W.n} × π × ${N1(W.dp / 2)}² = ${N(aO)} mm²; ratio ${N(r)}.`, `Oil speed: ${N1(W.v)} × ${N(r)} = ${qt(W.v * r, 'm/s')}.`],
            'A small total port area makes very fast oil.'),
          Qs(ctx, ['fk-slow', 'fk-fast', 'fk-q', 'fk-three'])] })),
    act(ctx, 'gtv-fk-3', 'Activity', 'Viscosity, damping and Bernoulli', wb(ctx, 'damping'), Qs(ctx, ['fk-viscosity', 'fk-thick', 'fk-force', 'fk-shaft', 'fk-orifice', 'fk-bernoulli']), write(ctx, 'fk-write')),
    kc(ctx, 'gtv-fk-4', ['kc-fk-1', 'kc-fk-2', 'kc-fk-3']),
    act(ctx, 'gtv-fk-5', 'Independent practice', 'Port table', practiceBox()),
    badgeNote(ctx, 'fork'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  gate: [['gtv-sg-1', 'Density and Pressure'], ['gtv-sg-2', 'Patch bench'], ['gtv-sg-3', 'Gauge, absolute and density'], ['gtv-sg-4', 'Knowledge check'], ['gtv-sg-5', 'Independent practice']],
  squeeze: [['gtv-sq-1', 'Pascal’s Principle and Hydraulic Brakes'], ['gtv-sq-2', 'Brake bench'], ['gtv-sq-3', 'No free lunch'], ['gtv-sq-4', 'From pads to tire'], ['gtv-sq-5', 'Knowledge check'], ['gtv-sq-6', 'Independent practice']],
  lift: [['gtv-lf-1', 'Fluid Statics, Altitude, and Buoyancy'], ['gtv-lf-2', 'Lift ride'], ['gtv-lf-3', 'Pressure with depth'], ['gtv-lf-4', 'Parts box'], ['gtv-lf-5', 'Knowledge check'], ['gtv-lf-6', 'Independent practice']],
  fork: [['gtv-fk-1', 'Fluid Flow and Damping'], ['gtv-fk-2', 'Damper bench'], ['gtv-fk-3', 'Viscosity and Bernoulli'], ['gtv-fk-4', 'Knowledge check'], ['gtv-fk-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6).
const HOOKS = {
  gate: `${T} points at the tire gauge. “1.80 bar. A rider from the US team says 26 psi. The French timer says 180 kPa. Same thing? And how much rubber is actually touching the snow?” Your first job: the tire’s numbers.`,
  squeeze: `${T} squeezes the brake lever with two fingers. “That’s about 100 newtons of finger. 2,600 metres of descent, and this is what slows her down. How does a squeeze that small stop a rider and a bike?”`,
  lift: `${STORY.rider} rides the cable car up with her bike. At the top, ${T} checks the tire: “2.06 bar? I set it to 1.80 in the valley, and nobody touched it.” Which is right, the gauge or ${T}?`,
  fork: `${T} holds up a model damper, cut in half. “Hit a rock at speed and the fork’s piston shoves oil through holes smaller than a pencil lead. How fast is that oil going, and why does a faster hit push back harder?”`
};
const PAGES = { gate: gatePage, squeeze: squeezePage, lift: liftPage, fork: forkPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['patch', 'Patch bench'], ['brake', 'Brake bench'], ['lift', 'Lift ride'], ['parts', 'Parts box'], ['damper', 'Damper bench']];
const opening = () => el('div', null, openingArt(), notes(RACE_NOTE, SETUP_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Density and Pressure'], ['Lesson 2', 'Pascal’s Principle and Hydraulic Brakes'], ['Lesson 3', 'Fluid Statics, Altitude, and Buoyancy'], ['Lesson 4', 'Fluid Flow and Damping']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);
// The report's "needing more practice" list names a final item by its lesson and idea, not its id.
const FINAL_LABELS = Object.fromEntries(FINAL_IDS.map(id => [id, { prompt: `Unit 8 Final, ${FINAL_BY_LESSON[FINAL_LESSON[id] - 1][0]} (${FINAL_BY_LESSON[FINAL_LESSON[id] - 1][1]}): ${finalQuestions(1)[id].ideas.map(i => IDEAS[i] || i).join(', ')}` }]));

export const LAB = {
  id: ID, title: 'Fluids, Pressure, and Hydraulics', eventPrefix: 'glacier-to-valley', rootClass: 'gtv mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 8 · Fluids, Pressure, and Hydraulics',
    lines: ['Fluids, Pressure,'], accent: 'and Hydraulics',
    lede: 'Read the gauge. Squeeze the brake. Ride the lift. Follow the oil.',
    body: `You’re the team mechanic at ${STORY.team}. Race day starts on a glacier at 3,330 m and ends in the valley at 700 m. ${STORY.manager}, the team manager, has questions about everything that’s full of air or oil: the tire, the brakes and the fork. ${STORY.rider} rides. Four lessons, from the tire gauge to the damper’s oil, and you finish with the ${STORY.report}.`,
    enter: 'Open the team tent →', back: 'Back to the team tent →',
    meta: 'Four lessons (about 2¾ hours with the final and the Unit 8 Report) · a final with four rounds · the Unit 8 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The team tent', hook: 'Four lessons, one race. Each lesson earns a badge; all four unlock the Unit 8 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: RACE_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: STORY.report, blurb: 'One printable page from your saved work: the tire, the brake chain, the lift, the parts box, the damper, and your notes.', hook: `The sheet ${T} files for race day.`, page: ctx => [ctx.card(null, null, pressureSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 8 Final', blurb: 'New tires, brakes, mountains and dampers on your own: twelve questions across the four lessons. Every number answer needs its unit, unless it asks for a plain number.',
    hook: `${T} hands over a new set of numbers. Pressure, hydraulics, altitude, buoyancy and flow: twelve questions, three from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all four lessons to unlock the Unit 8 Final.',
    doneShort: 'Unit 8 Final', doneTitle: 'Unit 8 Final',
    doneLede: 'You read the gauge, multiplied the squeeze, rode the lift and followed the oil.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 8 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(SETUP_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${STORY.report} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The mechanic’s notes', Object.entries(WRITTEN).map(([id, w]) => [w.label, ctx.progress.written(id)])
      .map(([label, text]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, label)), el('p', { class: 'ls-p gtv-written' }, text || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: { ...QUESTIONS, ...FINAL_LABELS }, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: el('span', null, 'Next in Physics: Unit 9, ', el('a', { href: '../hot-rotor/' }, 'Thermal Physics'), ': the summit’s cold and the brake heat this lab left out.'), park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: [`View the ${STORY.report}`, '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.GlacierToValley = { mount, VERSION };

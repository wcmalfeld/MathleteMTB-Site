// Hot Rotor (Mathlete MTB, Physics, Unit 9: Thermal Physics). The sequel to
// Glacier to Valley: the student is still the team mechanic at Ardoise Racing
// (fictional), at a real glacier-to-valley race named only as context. Sacha
// Vidal (fictional; they/them), the team manager, asks the questions; Inès
// (fictional) rides. One published study of a bicycle disc brake's
// temperature is the real anchor. Five lessons (the readout, one hard stop,
// cooling down, the tire's cold start, one way down), then the Heat Sheet.
//
//   import { mount } from './hot-rotor.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: hot-rotor:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the five Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js (through the kit's thermal.js and
// fluids.js); energies, powers, pressures, specific heats and J/K answers are
// typed with their units (lesson-kit/quantity.js); temperatures are plain
// numbers. Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { STORY, BRAKE_NOTE, SERVICE_NOTE, MODEL_NOTE, STUDY_NOTE, RACE_NOTE, BODY_NOTE, DOT_NOTE, DISCLAIMERS, STUDY_FACT, PAD_FACT, SCALE_FACT, DOT_FACT, HEAT_FACT, ROTOR_FACT, BALANCE_FACT, COOL_FACT, TRANSFER_FACT,
  GAS_FACT, FIRST_LAW_FACT, EFF_FACT, SECOND_LAW_FACT, RACE_FACT, CAREERS, REFS, MAKER_REFS, WORKED, MASS, SPLIT, M_RING, C, RHO_AIR, CDA,
  kToC, cToF, cToK, equilibriumTemp, riseFrom, specificHeatFrom, conductionRate, convectionPower, steadyTemp, pressureAtFixedVolume, moles, firstLaw, heatFromEfficiency, entropyChange, N, N1, N2, C0, Q as qt } from './logic/model.js';
import { readoutBench, stopBench, coolingBench, liftBench, onewayBench, notes, voice } from './components/labs.js';
import { openingArt, heatSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'hot-rotor';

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
const facts = t => el('p', { class: 'ls-small hr-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers and units', 'Temperatures, temperature changes, ratios and moles are plain numbers: the box names the unit (°C, K, °F, mol). Energies, powers, pressures, specific heats and entropy changes take their unit, like 4,500 J, 4.5 kJ, 350 W, 120 kPa, 500 J/(kg·°C) or 12.5 J/K; any unit of the right kind works. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const T = STORY.first;

// ================================================================ Lesson 1: The Readout
function readoutPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L1;
  const out = [
    act(ctx, 'hr-rd-1', 'Lesson 1 · temperature, heat, and thermal energy', 'Temperature, Heat, and Thermal Energy', objectives(ctx, ['Tell temperature, thermal energy and heat apart', 'Convert between °C, K and °F, for a temperature and for a change', 'Find where two parts settle when they swap energy']),
      Pa(HOOKS.readout), notes(STUDY_NOTE), facts(STUDY_FACT), units(ctx), wb(ctx, 'heatTemp'), Qs(ctx, ['rd-heat-def', 'rd-energy-vs-temp'])),
    act(ctx, 'hr-rd-2', 'Activity', 'Three scales', facts(SCALE_FACT), wb(ctx, 'scales'),
      explain('Worked example: different numbers', [`${W.k} K − 273.15 = ${N2(kToC(W.k))} °C (≈ ${N1(kToC(W.k))} °C).`, `${W.c} °C × 1.8 + 32 = ${N(cToF(W.c))} °F.`], 'K and °C share a step size; °F steps are smaller.'),
      Qs(ctx, ['rd-k-c']), facts(PAD_FACT), Qs(ctx, ['rd-peak']),
      notes(SERVICE_NOTE, STUDY_NOTE, DOT_NOTE), facts(DOT_FACT), Qs(ctx, ['rd-c-k', 'rd-c-f', 'rd-start-k', 'rd-start-f', 'rd-diff-k', 'rd-diff-f'])),
    act(ctx, 'hr-rd-3', 'Activity', 'The readout bench', wb(ctx, 'equilibrium'),
      predict(ctx, 'parked-rotor', { prompt: 'Park the bike after the descent, with the rotor hot. A long time later, the rotor is…',
        options: opts([['air', 'At the air’s temperature', true], ['hotter', 'Hotter than the air'], ['colder', 'Colder than the air']]),
        reveal: () => [sim('Readout bench', readoutBench(ctx)),
          ctx.note('key', 'heat flows until the temperatures match', 'Heat flows from the hotter part to the cooler one while there’s a difference. When they match, no more net heat flows: thermal equilibrium. The part that holds more joules per degree moves less.'),
          explain('Worked example: two parts settle', [`Two equal parts, ${W.eq1[0]} J/°C each, at ${W.eq1[1]} °C and ${W.eq1[3]} °C → ${N(equilibriumTemp(...W.eq1))} °C.`,
            `Unequal: ${W.eq2[0]} J/°C at ${W.eq2[1]} °C and ${W.eq2[2]} J/°C at ${W.eq2[3]} °C → (${C0(W.eq2[0] * W.eq2[1])} + ${C0(W.eq2[2] * W.eq2[3])}) ÷ ${W.eq2[0] + W.eq2[2]} = ${N(equilibriumTemp(...W.eq2))} °C.`],
            'Nearer the part that holds more per degree.'),
          Qs(ctx, ['rd-equil', 'rd-equil-num'])] }),
      write(ctx, 'rd-write')),
    kc(ctx, 'hr-rd-4', ['kc-rd-1', 'kc-rd-2', 'kc-rd-3', 'kc-rd-4']),
    act(ctx, 'hr-rd-5', 'Independent practice', 'Scale table', practiceBox()),
    badgeNote(ctx, 'readout')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: One Hard Stop
function stopPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L2, ke = 0.5 * MASS * W.v ** 2, front = SPLIT * ke;
  const out = [
    act(ctx, 'hr-sp-1', 'Lesson 2 · specific heat', 'Specific Heat', objectives(ctx, ['Use Q = mcΔT to find a temperature rise, an energy or a specific heat', 'Compare materials and parts by their heat capacity, C = mc', 'Estimate the heat a stop or a steep section puts into the rotor']),
      Pa(HOOKS.stop), notes(BRAKE_NOTE), facts(HEAT_FACT), units(ctx), wb(ctx, 'braking'), Qs(ctx, ['sp-ke', 'sp-front'])),
    act(ctx, 'hr-sp-2', 'Activity', 'The stop bench', wb(ctx, 'qmct'),
      predict(ctx, 'aluminium-ring', { prompt: 'The same stop, with the same energy, into a ring of aluminium instead of steel (same mass). The temperature rise is…',
        options: opts([['smaller', 'Smaller', true], ['bigger', 'Bigger'], ['same', 'The same']]),
        reveal: () => [sim('Stop bench', stopBench(ctx)),
          ctx.note('key', 'a bigger c, a smaller rise', 'Aluminium needs 900 J per kilogram per degree; steel only 452. The same energy warms the aluminium about half as much. A lighter ring, or one with a lower c, heats faster.'),
          explain(`Worked example: a stop from ${W.v} m/s`, [`KE = ½ × ${MASS} × ${W.v}² = ${C0(ke)} J; front ${SPLIT * 100}% = ${C0(front)} J.`, `ΔT = ${C0(front)} ÷ (${N(M_RING)} × ${C.steel}) = ${N1(riseFrom(front, M_RING, C.steel))} °C.`],
            'All the heat into the ring at first: an upper estimate.'),
          Qs(ctx, ['sp-dt', 'sp-final', 'sp-rear', 'sp-al', 'sp-water'])] })),
    act(ctx, 'hr-sp-3', 'Activity', 'Heat capacity', facts(ROTOR_FACT), wb(ctx, 'capacity'),
      explain('Worked example: find c', [`A ${N(W.cFind.m)} kg sample takes ${C0(W.cFind.Q)} J to warm ${W.cFind.dT} °C.`, `c = ${C0(W.cFind.Q)} ÷ (${N(W.cFind.m)} × ${W.cFind.dT}) = ${qt(specificHeatFrom(W.cFind.Q, W.cFind.m, W.cFind.dT), 'J/(kg·°C)')}: aluminium (F5).`], 'Rearrange Q = mcΔT for what you need.'),
      Qs(ctx, ['sp-cap-ring', 'sp-cap-ctr', 'sp-compare', 'sp-find-c', 'sp-which', 'sp-to-halt', 'sp-speed'])),
    act(ctx, 'hr-sp-4', 'Activity', 'The steep section', facts(BALANCE_FACT), wb(ctx, 'section'),
      explain('Worked example: drag power', [`At ${W.vDrag} m/s: ½ × ${RHO_AIR} × ${CDA} × ${W.vDrag}³ = ${N(0.5 * RHO_AIR * CDA * W.vDrag ** 3)} W.`], 'Drag grows with the cube of the speed.'),
      Qs(ctx, ['sp-drop', 'sp-drag', 'sp-brake-p', 'sp-section']), write(ctx, 'sp-write')),
    kc(ctx, 'hr-sp-5', ['kc-sp-1', 'kc-sp-2', 'kc-sp-3', 'kc-sp-4']),
    act(ctx, 'hr-sp-6', 'Independent practice', 'Stop table', practiceBox()),
    badgeNote(ctx, 'stop')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Cool Down
function coolPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L3;
  const out = [
    act(ctx, 'hr-ht-1', 'Lesson 3 · heat transfer', 'Heat Transfer', objectives(ctx, ['Name conduction, convection and radiation, and spot each on a rotor', 'Calculate a conduction rate, a convection power and a radiated power', 'Find the steady temperature where heat out equals heat in, and judge a cooling design by it']),
      Pa(HOOKS.cool), notes(BRAKE_NOTE, SERVICE_NOTE), facts(COOL_FACT), units(ctx), wb(ctx, 'modes'), Qs(ctx, ['ht-mode-pads', 'ht-mode-air', 'ht-mode-glow'])),
    act(ctx, 'hr-ht-2', 'Activity', 'Conduction and radiation', facts(TRANSFER_FACT), facts(ROTOR_FACT), wb(ctx, 'conduction'),
      explain('Worked example: conduction', [`Aluminium, ${N(W.cond.A)} m², ΔT ${W.cond.dT} °C, ${W.cond.d} m.`, `${W.cond.k} × ${N(W.cond.A)} × ${W.cond.dT} ÷ ${W.cond.d} = ${qt(conductionRate(W.cond.k, W.cond.A, W.cond.dT, W.cond.d), 'W')}.`], 'A good conductor, a wide path and a short one: fast.'),
      Qs(ctx, ['ht-cond-al', 'ht-cond-ss', 'ht-cond-ratio']), wb(ctx, 'radiation'), Qs(ctx, ['ht-rad', 'ht-rad-double'])),
    act(ctx, 'hr-ht-3', 'Activity', 'The cooling bench', wb(ctx, 'convection'),
      explain('Worked example: convection', [`h = ${N1(W.conv.h)} W/°C, ring ${W.conv.T} °C, air ${W.conv.Tair} °C.`, `${N1(W.conv.h)} × (${W.conv.T} − ${W.conv.Tair}) = ${qt(convectionPower(W.conv.h, W.conv.T, W.conv.Tair), 'W')}.`], 'A bigger difference from the air: faster cooling.'),
      Qs(ctx, ['ht-conv', 'ht-conv-slow', 'ht-rate']), wb(ctx, 'steady'),
      predict(ctx, 'heavier-ring', { prompt: 'Two rings, the same shape, one twice as heavy, on the same long section. In the end, the heavier one settles…',
        options: opts([['same', 'At the same temperature', true], ['cooler', 'Cooler'], ['hotter', 'Hotter']]),
        reveal: () => [sim('Cooling bench', coolingBench(ctx)),
          ctx.note('key', 'mass sets the climb, h sets the plateau', 'The ring settles where heat goes out as fast as it comes in: T = T_air + P_in ÷ h. Mass isn’t in it: a heavier ring climbs more slowly to the same plateau. Only more cooling (a bigger h) lowers it.'),
          explain('Worked example: a plateau', [`${W.steady.P} W in, h = ${N1(W.steady.h)} W/°C, air ${W.steady.Tair} °C.`, `${W.steady.Tair} + ${W.steady.P} ÷ ${N1(W.steady.h)} = ${N(steadyTemp(W.steady.P, W.steady.h, W.steady.Tair))} °C.`], 'Heat in = heat out.'),
          Qs(ctx, ['ht-steady', 'ht-steady-big', 'ht-heavier'])] }),
      write(ctx, 'ht-write')),
    kc(ctx, 'hr-ht-4', ['kc-ht-1', 'kc-ht-2', 'kc-ht-3', 'kc-ht-4']),
    act(ctx, 'hr-ht-5', 'Independent practice', 'Plateau table', practiceBox()),
    badgeNote(ctx, 'cool')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Cold Start
function coldPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L4;
  const out = [
    act(ctx, 'hr-gl-1', 'Lesson 4 · gas laws and the first law', 'Gas Laws and the First Law', objectives(ctx, ['Use the ideal gas law, PV = nRT, with absolute pressure and kelvin', 'Find a sealed tire’s new pressure when its temperature changes, then its gauge reading', 'Use the first law, ΔE_int = Q − W, with its signs']),
      Pa(HOOKS.cold), facts(GAS_FACT), units(ctx), wb(ctx, 'gasLaw'),
      explain('Worked example: moles', [`${W.moles.P} kPa absolute in ${N1(W.moles.V * 1000)} L at ${W.moles.T} °C.`, `n = ${C0(W.moles.P * 1000)} × ${N(W.moles.V)} ÷ (8.31 × ${N2(cToK(W.moles.T))}) = ${N(moles(W.moles.P, W.moles.V, W.moles.T))} mol.`], 'Pascals, cubic metres and kelvin.'),
      Qs(ctx, ['gl-abs', 'gl-moles', 'gl-why-k'])),
    act(ctx, 'hr-gl-2', 'Activity', 'The lift bench', wb(ctx, 'fixedV'),
      predict(ctx, 'cold-gauge', { prompt: 'The tire, set to 180 kPa gauge in the 20 °C tent, rides the lift to the −6.6 °C start. Its gauge now reads…',
        options: opts([['about', 'About 180', true], ['more', 'More than 180'], ['much-less', 'Much less than 180']]),
        reveal: () => [sim('Lift bench', liftBench(ctx)),
          ctx.note('key', 'the cold and the thin air nearly cancel', 'Going up, the cold lowers the tire’s absolute pressure, and the thin air outside lowers what the gauge subtracts. The gauge reads the gap: here the two nearly cancel.'),
          explain('Worked example: a sealed tire warms', [`${W.fixed.P} kPa absolute at ${W.fixed.T1} °C, warmed to ${W.fixed.T2} °C.`, `${W.fixed.P} × ${N2(cToK(W.fixed.T2))} ÷ ${N2(cToK(W.fixed.T1))} = ${N1(pressureAtFixedVolume(W.fixed.P, W.fixed.T1, W.fixed.T2))} kPa absolute.`], 'Kelvin and absolute pressure; then subtract the air outside for the gauge.'),
          Qs(ctx, ['gl-top-abs', 'gl-top-gauge', 'gl-warm'])] })),
    act(ctx, 'hr-gl-3', 'Activity', 'The first law', facts(FIRST_LAW_FACT), wb(ctx, 'firstLaw'),
      explain('Worked example: signs', [`${W.first.Q} J of heat in, ${W.first.W} J of work done by the gas.`, `ΔE_int = ${W.first.Q} − ${W.first.W} = ${N(firstLaw(W.first.Q, W.first.W))} J.`], 'Heat in is +Q; work done by the system is +W.'),
      Qs(ctx, ['fl-ring', 'fl-cool', 'fl-spring', 'fl-tire']), write(ctx, 'gl-write')),
    kc(ctx, 'hr-gl-4', ['kc-gl-1', 'kc-gl-2', 'kc-gl-3', 'kc-gl-4']),
    act(ctx, 'hr-gl-5', 'Independent practice', 'Tent to trail table', practiceBox()),
    badgeNote(ctx, 'cold')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: One Way Down
const careers = () => el('div', { class: 'hr-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'O*NET OnLine (opens in a new tab)')))));
function onewayPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L5, sH = entropyChange(-W.entropy.Q, W.entropy.Th), sC = entropyChange(W.entropy.Q, W.entropy.Tc);
  const out = [
    act(ctx, 'hr-en-1', 'Lesson 5 · efficiency and entropy', 'Efficiency and Entropy', objectives(ctx, ['Follow the descent’s energy from the top to warm air', 'Use efficiency to find work, input and heat, and explain why it’s never 100%', 'State the second law, and find an entropy change, ΔS = Q ÷ T']),
      Pa(HOOKS.oneway), notes(BODY_NOTE), facts(EFF_FACT), units(ctx), wb(ctx, 'efficiency'),
      explain('Worked example: an engine', [`A ${W.eff.e * 100}% gasoline engine burns ${C0(W.eff.E)} J.`, `Work: ${C0(W.eff.E)} × ${N2(W.eff.e)} = ${N(W.eff.E * W.eff.e)} J; heat: ${C0(W.eff.E)} − ${N(W.eff.E * W.eff.e)} = ${N(heatFromEfficiency(W.eff.E, W.eff.e))} J.`], 'The rest of the energy becomes heat.'),
      Qs(ctx, ['en-pe', 'en-food', 'en-heat', 'en-input', 'en-body-heat', 'en-motor-heat', 'en-why'])),
    act(ctx, 'hr-en-2', 'Activity', 'The one-way bench', facts(SECOND_LAW_FACT), wb(ctx, 'secondLaw'), Qs(ctx, ['en-flow', 'en-back']), wb(ctx, 'entropy'),
      predict(ctx, 'entropy-total', { prompt: '1,000 J of heat leaves the hot ring and warms the air. The total entropy of ring and air…',
        options: opts([['up', 'Goes up', true], ['down', 'Goes down'], ['same', 'Stays the same']]),
        reveal: () => [sim('One-way bench', onewayBench(ctx)),
          ctx.note('key', 'the same Q over a smaller T is bigger', 'The ring loses Q ÷ T_hot of entropy; the air gains Q ÷ T_cold. T_cold is smaller, so the air gains more than the ring loses: the total goes up. That’s the one-way arrow.'),
          explain('Worked example: 500 J from 400 K to 300 K', [`Hot part: −${W.entropy.Q} ÷ ${W.entropy.Th} = ${N(sH)} J/K. Air: +${W.entropy.Q} ÷ ${W.entropy.Tc} = +${N(sC)} J/K.`, `Total: ${N(sH)} + ${N(sC)} = +${N(sH + sC)} J/K.`], 'Spread-out energy: entropy up.'),
          Qs(ctx, ['en-ds-ring', 'en-ds-air', 'en-ds-total', 'en-spread'])] }),
      write(ctx, 'en-write')),
    kc(ctx, 'hr-en-3', ['kc-en-1', 'kc-en-2', 'kc-en-3', 'kc-en-4']),
    act(ctx, 'hr-en-4', 'Independent practice', 'One-way table', practiceBox()),
    badgeNote(ctx, 'oneway'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  readout: [['hr-rd-1', 'Temperature, Heat, and Thermal Energy'], ['hr-rd-2', 'Three scales'], ['hr-rd-3', 'Readout bench'], ['hr-rd-4', 'Knowledge check'], ['hr-rd-5', 'Independent practice']],
  stop: [['hr-sp-1', 'Specific Heat'], ['hr-sp-2', 'Stop bench'], ['hr-sp-3', 'Heat capacity'], ['hr-sp-4', 'The steep section'], ['hr-sp-5', 'Knowledge check'], ['hr-sp-6', 'Independent practice']],
  cool: [['hr-ht-1', 'Heat Transfer'], ['hr-ht-2', 'Conduction and radiation'], ['hr-ht-3', 'Cooling bench'], ['hr-ht-4', 'Knowledge check'], ['hr-ht-5', 'Independent practice']],
  cold: [['hr-gl-1', 'Gas Laws and the First Law'], ['hr-gl-2', 'Lift bench'], ['hr-gl-3', 'The first law'], ['hr-gl-4', 'Knowledge check'], ['hr-gl-5', 'Independent practice']],
  oneway: [['hr-en-1', 'Efficiency and Entropy'], ['hr-en-2', 'One-way bench'], ['hr-en-3', 'Knowledge check'], ['hr-en-4', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6).
const HOOKS = {
  readout: `${T} holds up a printout. “A research team stuck a sensor on a bike’s brake rotor and rode it down a hill. Their numbers are in kelvin. They stopped their tests at about 550 K so the brake fluid wouldn’t boil. Is that hot? How hot is that in °C? In °F, for the team’s US sponsor?”`,
  stop: `${T} weighs the rotor in one hand. “About as heavy as an apple. ${STORY.rider} stops hard from 15 metres per second, and all that speed has to go somewhere. How hot does this get?”`,
  cool: `“Twenty seconds on that steep section and your numbers say the ring passes 400 degrees,” says ${T}. “Riders do whole descents. So something is taking the heat away. What, and how fast?”`,
  cold: `“In Unit 8 you said the tire would read 2.06 bar at the top, because the air outside is thinner,” says ${T}. “But it’s minus six up there. ${STORY.rider}’s tire was set in a warm tent. Which wins, the thin air or the cold?”`,
  oneway: `“2,630 metres of drop,” says ${T}. “Millions of joules, and most of it ended up as warm air behind her. Could we get it back? Could a hot rotor ever push her back up the hill?”`
};
const PAGES = { readout: readoutPage, stop: stopPage, cool: coolPage, cold: coldPage, oneway: onewayPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['readout', 'Readout bench'], ['stop', 'Stop bench'], ['cool', 'Cooling bench'], ['lift', 'Lift bench'], ['oneway', 'One-way bench']];
const opening = () => el('div', null, openingArt(), notes(RACE_NOTE, BRAKE_NOTE), facts(RACE_FACT));
const FINAL_BY_LESSON = [['Lesson 1', 'Temperature, Heat, and Thermal Energy'], ['Lesson 2', 'Specific Heat'], ['Lesson 3', 'Heat Transfer'], ['Lesson 4', 'Gas Laws and the First Law'], ['Lesson 5', 'Efficiency and Entropy']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);
// The report's "needing more practice" list names a final item by its lesson and idea, not its id.
const FINAL_LABELS = Object.fromEntries(FINAL_IDS.map(id => [id, { prompt: `Unit 9 Final, ${FINAL_BY_LESSON[FINAL_LESSON[id] - 1][0]} (${FINAL_BY_LESSON[FINAL_LESSON[id] - 1][1]}): ${finalQuestions(1)[id].ideas.map(i => IDEAS[i] || i).join(', ')}` }]));

export const LAB = {
  id: ID, title: 'Thermal Physics', eventPrefix: 'hot-rotor', rootClass: 'hr mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 9 · Thermal Physics',
    lines: ['Thermal'], accent: 'Physics',
    lede: 'Read the heat. Count the joules. Cool it down. Follow it one way.',
    body: `You’re back as the team mechanic at ${STORY.team}, on the same glacier-to-valley race. This time ${STORY.manager}, the team manager, wants to know where 2,630 metres of descent goes: into the brakes as heat, out into the air, and never back. ${STORY.rider} rides. Five lessons, from a kelvin readout to entropy, and you finish with the ${STORY.report}.`,
    enter: 'Open the team tent →', back: 'Back to the team tent →',
    meta: 'Five lessons (about 3½ hours with the final and the Unit 9 Report) · a final with four rounds · the Unit 9 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The team tent', hook: 'Five lessons, one descent. Each lesson earns a badge; all five unlock the Unit 9 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: `${RACE_NOTE} Also cited, not linked so that no brand is named: ${MAKER_REFS[0]}.`, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: STORY.report, blurb: 'One printable page from your saved work: the limit, one hard stop, the steep section, the tires, one way, and your notes.', hook: `The sheet ${T} files after the race.`, page: ctx => [ctx.card(null, null, heatSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 9 Final', blurb: 'New rotors, tires and engines on your own: fifteen questions across the five lessons. Energies, powers, pressures, specific heats and J/K answers need their unit; temperatures and moles are plain numbers.',
    hook: `${T} hands over a new set of numbers. Scales, Q = mcΔT, cooling, gas laws and entropy: fifteen questions, three from each lesson. Three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock the Unit 9 Final.',
    doneShort: 'Unit 9 Final', doneTitle: 'Unit 9 Final',
    doneLede: 'You read the scales, counted the joules, cooled the ring, warmed the tire and followed the heat one way.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 9 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(BRAKE_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${STORY.report} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The mechanic’s notes', Object.entries(WRITTEN).map(([id, w]) => [w.label, ctx.progress.written(id)])
      .map(([label, text]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, label)), el('p', { class: 'ls-p hr-written' }, text || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: { ...QUESTIONS, ...FINAL_LABELS }, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Unit 10.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: [`View the ${STORY.report}`, '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.HotRotor = { mount, VERSION };

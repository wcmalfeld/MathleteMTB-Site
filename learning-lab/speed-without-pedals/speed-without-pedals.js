// Speed Without Pedals (Mathlete MTB, Physics, Unit 4: Work, Energy, and
// Power). The student is the track analyst for the crew opening Line 2, a
// fictional dirt pump track at Kettle Creek Bike Park. Jules Arden
// (fictional; they/them), the crew lead, wants a board at the entrance that
// answers the question every new rider asks: how do you go fast with no
// pedaling and no hill? Four lessons (the forces on one roller, the energy the
// rider carries, the ledger along the whole line, the climb back up), then the
// Energy Ledger.
//
//   import { mount } from './speed-without-pedals.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: speed-without-pedals:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js (g from the kit's kinematics.js); the
// bar charts are the kit's energybars.js; answers are typed with their units
// (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { energyLedgerChart } from '../lesson-kit/energybars.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, FICTION_NOTE, PUMP_NOTE, PHYSICS_NOTE, MODEL_NOTE, RULES_FACT, SIZE_FACT, RACE_FACT, RESEARCH_FACT, RR_FACT, POWER_FACT, BODY_FACT, SPRING_FACT, REFS, CAREERS,
  G, M, MASS, CRR, H, L, V0, PUSH, K, K_MM, EFF, CLIMB, RACE, RIDERS, FRR, LOSS, MGH, PUMP, COAST, PUMPED, CLIMB_W, CLIMB_P, ke, vOf, springE, rollerBars, climbRate, N, Q as qt } from './logic/model.js';
import { workBench, energyBench, ledgerBench, climbBench, notes, voice } from './components/labs.js';
import { openingArt, energyLedger } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'speed-without-pedals';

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
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text with units and symbols heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small swp-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 1630 J, 15.7 N, 5.66 m/s, 157 W or 2.38 W/kg. Any unit of the right kind works (196 kJ is 196 000 J; 70 N/mm is 70 000 N/m), and spaces in big numbers are fine. Work and changes in energy carry their sign. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const safety = () => notes(PHYSICS_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const KE0 = ke(M, V0);

// ================================================================ Lesson 1: Forces on a Roller
function workPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W10 = FRR * 10;
  const out = [
    act(ctx, 'swp-wk-1', 'Lesson 1 · work and the work–energy theorem', 'Work and the Work–Energy Theorem', objectives(ctx, ['Calculate the work a force does with W = Fd cos θ', 'Tell whether a force does positive, negative or zero work on a rider, from the angle between the force and the motion', 'Use W_net = ΔKE to find a rider’s speed after some work, or the force that did it']),
      Pa(HOOKS.work), safety(), facts(RULES_FACT), units(ctx), wb(ctx, 'work')),
    act(ctx, 'swp-wk-2', 'Activity', 'The work bench',
      predict(ctx, 'gravity-roller', { prompt: 'Over one whole roller, valley to valley, does gravity do positive work, negative work, or none?',
        options: opts([['pos', 'Positive'], ['neg', 'Negative'], ['none', 'None overall', true]]),
        reveal: () => [sim('Work bench', workBench(ctx)),
          ctx.note('key', 'up, then down', `Up the face gravity does −mgh = −${N(MGH)} J; down the back, +${N(MGH)} J. Over a whole roller they cancel. The sign of work is set by the angle alone: at 90° there’s no work, however big the force.`),
          explain('Worked example: rolling resistance on a flat 10 m', [`Given: ${M} kg; C_rr = ${CRR}; the rider rolls 10 m along level ground.`,
            `The force: F = ${CRR} × ${M} × ${N(G)} = ${qt(FRR, 'N')}, pointing backward.`, `The work: W = ${N(FRR)} × 10 × cos 180° = ${qt(-W10, 'J')}.`,
            `The speed after, from 6.0 m/s: KE = ${N(KE0)} − ${N(W10)} = ${N(KE0 - W10)} J, so v = √(2 × ${N(KE0 - W10)} ÷ ${M}) ≈ ${qt(vOf(M, KE0 - W10), 'm/s')}.`],
            'Rolling resistance quietly takes energy every metre. That’s the leak the rider has to plug.'),
          Qs(ctx, ['wk-push', 'wk-rr-force', 'wk-rr', 'wk-normal'])] })),
    act(ctx, 'swp-wk-3', 'Activity', 'Signs and net work', wb(ctx, 'sign'), Qs(ctx, ['wk-face', 'wk-back', 'wk-sign', 'wk-rr-sign']), wb(ctx, 'workEnergy'), Qs(ctx, ['we-coast', 'we-brake', 'we-net', 'we-net-v']), write(ctx, 'wk-write')),
    kc(ctx, 'swp-wk-4', ['kc-wk-1', 'kc-wk-2', 'kc-wk-3']),
    act(ctx, 'swp-wk-5', 'Independent practice', 'New force', practiceBox()),
    badgeNote(ctx, 'work')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Energy on the Line
function energyPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), keC = KE0 - MGH, vC = Number(vOf(M, keC).toFixed(2));   // the crest after a 6.0 m/s valley, no losses: 1048 J, 5.12 m/s
  const out = [
    act(ctx, 'swp-en-1', 'Lesson 2 · forms of energy', 'Forms of Energy', objectives(ctx, ['Calculate a rider’s kinetic energy and explain why doubling the speed quadruples it', 'Calculate gravitational potential energy from a zero level you choose, and show the change doesn’t depend on that choice', 'Calculate the energy stored in a compressed spring with ½kx², in metres']),
      Pa(HOOKS.energy), safety(), facts(RACE_FACT), facts(SIZE_FACT), units(ctx), wb(ctx, 'ke')),
    act(ctx, 'swp-en-2', 'Activity', 'The energy bench',
      predict(ctx, 'race-ke', { prompt: `The world-championship winner averaged about 11 m/s; the test rider rolls in at 6 m/s. With the same mass, how many times more kinetic energy does the faster rider have: about 2, about 3.5, or about 11?`,
        options: opts([['two', 'About 2'], ['three', 'About 3.5', true], ['eleven', 'About 11']]),
        reveal: () => [sim('Energy bench', energyBench(ctx)),
          ctx.note('key', 'speed counts twice', `(${N(RACE.d / RACE.men)} ÷ 6.0)² ≈ ${N((RACE.d / RACE.men / 6) ** 2)}: speed is squared in ½mv², so a speed about 1.9 times bigger carries about 3.5 times the energy.`),
          explain('Worked example: the three energies at one moment', [`Given: ${M} kg, on top of a ${N(H)} m crest at ${N(vC)} m/s, with the spring squeezed 20 mm from the last landing.`,
            `KE: ½ × ${M} × ${N(vC)}² ≈ ${qt(keC, 'J')}. GPE (zero at the valley): ${M} × ${N(G)} × ${N(H)} = ${qt(MGH, 'J')}. Spring: ½ × ${N(K)} × 0.020² = ${qt(springE(K, 0.02), 'J')}.`],
            'Almost all of it is motion; the spring’s share is tiny. The bike’s spring is there to smooth the ride, not to store the energy that moves the rider.'),
          Qs(ctx, ['en-race-v', 'en-race-ke', 'en-ke', 'en-ke-x'])] })),
    act(ctx, 'swp-en-3', 'Activity', 'Heights, zero levels and springs', wb(ctx, 'gpe'), Qs(ctx, ['en-gpe', 'en-gpe-uci', 'en-zero', 'en-zero-d', 'en-zero-c']), wb(ctx, 'spring'), facts(SPRING_FACT), Qs(ctx, ['en-spring', 'en-spring-x', 'en-spring-k']), write(ctx, 'en-write')),
    kc(ctx, 'swp-en-4', ['kc-en-1', 'kc-en-2', 'kc-en-3']),
    act(ctx, 'swp-en-5', 'Independent practice', 'New rider, new spring', practiceBox()),
    badgeNote(ctx, 'energy')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: The Ledger
function ledgerPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), one = PUMPED.rows[0];
  const out = [
    act(ctx, 'swp-co-1', 'Lesson 3 · conservation of energy', 'Conservation of Energy', objectives(ctx, ['Read and complete an energy bar chart: energy before, work in and out, energy after', 'Use conservation of mechanical energy to find a rider’s speed at a crest or in a valley', 'Account for the energy rolling resistance turns into heat, and see what it does to a coasting rider', 'Explain, with work, how a rider’s legs add energy on a pump track without pedaling']),
      Pa(HOOKS.ledger), safety(), units(ctx), wb(ctx, 'bars'), wb(ctx, 'conservation')),
    act(ctx, 'swp-co-2', 'Activity', 'Line 2, roller by roller',
      predict(ctx, 'crests', { prompt: `Coasting from 6.0 m/s, losing ${N(Math.round(LOSS))} J per roller, how many ${N(H)} m crests does the test rider clear before stalling: about 3, about 8, or about 11?`,
        options: opts([['three', 'About 3'], ['eight', 'About 8', true], ['eleven', 'About 11']]),
        reveal: () => [sim('Line 2 ledger', ledgerBench(ctx)),
          ctx.note('key', 'the leak and the plug', `Coasting, the rider clears ${COAST.rows.length} crests and stalls on roller ${COAST.stopped}. Pumping more than ${N(LOSS)} J per roller speeds them up; break-even is exactly the loss.`),
          Qs(ctx, ['co-total', 'co-crest-ke', 'co-crest-v', 'co-drop-v'])] })),
    act(ctx, 'swp-co-3', 'Activity', 'Where the energy leaks', wb(ctx, 'losses'), facts(RR_FACT), Qs(ctx, ['co-loss', 'co-crest-loss', 'co-after', 'co-where', 'co-count'])),
    act(ctx, 'swp-co-4', 'Activity', 'Pumping: work from the legs', wb(ctx, 'pumping'), facts(RESEARCH_FACT), notes(PUMP_NOTE),
      explain('Worked example: one pumped roller, as a bar chart', [`Before (first valley): KE ½ × ${M} × 6.0² = ${qt(KE0, 'J')}; GPE 0.`,
        `Work in (legs): (${PUSH.valley} − ${PUSH.crest}) × ${N(PUSH.stroke)} = ${qt(PUMP, 'J')}. Work out (rolling resistance, ${L} m): ${N(FRR)} × ${L} = ${qt(LOSS, 'J')}.`,
        `After (next valley): KE = ${N(KE0)} + ${N(PUMP)} − ${N(LOSS)} = ${qt(KE0 + PUMP - LOSS, 'J')}; GPE 0. So v = √(2 × ${N(KE0 + PUMP - LOSS)} ÷ ${M}) ≈ ${qt(vOf(M, KE0 + PUMP - LOSS), 'm/s')}.`],
        `Gravity gave back exactly what it took on the way up. The rider is ${N(Math.round((vOf(M, KE0 + PUMP - LOSS) - V0) * 100) / 100)} m/s faster, paid for by their legs.`),
      energyLedgerChart(rollerBars(one), { title: 'One pumped roller, valley to valley (J)', label: 'The worked example’s bar chart.' }),
      Qs(ctx, ['co-bars', 'pu-net', 'pu-when', 'pu-enough', 'pu-v']), write(ctx, 'pu-write')),
    kc(ctx, 'swp-co-5', ['kc-co-1', 'kc-co-2', 'kc-co-3']),
    act(ctx, 'swp-co-6', 'Independent practice', 'New drop', practiceBox()),
    badgeNote(ctx, 'ledger')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Climb
const careers = () => el('div', { class: 'swp-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'BLS Occupational Outlook Handbook (opens in a new tab)')))));
function climbPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), RA = RIDERS.A, RB = RIDERS.B;
  const out = [
    act(ctx, 'swp-cl-1', 'Lesson 4 · power and efficiency', 'Power and Efficiency', objectives(ctx, ['Calculate average power as W ÷ t and as F × v', 'Calculate the power needed to climb at a steady rate, mg × v_up', 'Compare riders by watts per kilogram and explain why it decides who climbs faster', 'Calculate an efficiency and use it to find the energy a body really uses']),
      Pa(HOOKS.climb), safety(), units(ctx), wb(ctx, 'power'), Qs(ctx, ['pw-roller', 'pw-fv']), facts(POWER_FACT), Qs(ctx, ['pw-race'])),
    act(ctx, 'swp-cl-2', 'Activity', 'The climb bench', wb(ctx, 'climbing'),
      predict(ctx, 'who-climbs', { prompt: `Rider A (${RA.rider} kg) makes ${RA.P} W; Rider B (${RB.rider} kg) makes ${RB.P} W. Each has a ${RA.bike} kg bike. Who climbs faster?`,
        options: opts([['a', 'Rider A', true], ['b', 'Rider B'], ['same', 'The same']]),
        reveal: () => [explain('Worked example: the climb back up', [`Given: ${M} kg (rider and bike), ${CLIMB.h} m up, in ${CLIMB.t} s.`,
          `Work: ${M} × ${N(G)} × ${CLIMB.h} = ${qt(CLIMB_W, 'J')}. Power: ${N(CLIMB_W)} ÷ ${CLIMB.t} = ${qt(CLIMB_P, 'W')} (the same as ${M} × ${N(G)} × ${N(CLIMB.h / CLIMB.t)} m/s).`,
          `Per kilogram: ${N(CLIMB_P)} ÷ ${MASS.rider} ≈ ${qt(CLIMB_P / MASS.rider, 'W/kg')}, below the 3.6 W/kg a national-level racer averaged over a whole race (F9).`,
          `Food energy: at ${N(EFF * 100)}% (F11), ${N(CLIMB_W)} ÷ ${N(EFF)} = ${N(CLIMB_W / EFF)} J = ${qt(CLIMB_W / EFF / 1000, 'kJ')}.`],
          'The climb’s watts are modest; the body’s real cost is five times the work.'),
          sim('Climb bench', climbBench(ctx)),
          ctx.note('key', 'per total kilogram', `A lifts ${RA.rider + RA.bike} kg at ${N(climbRate(RA.P, RA.rider + RA.bike))} m/s; B lifts ${RB.rider + RB.bike} kg at ${N(climbRate(RB.P, RB.rider + RB.bike))} m/s. For the same climb, time depends on watts per total kilogram, not on watts alone.`),
          Qs(ctx, ['cl-work', 'cl-power', 'cl-rate', 'cl-time'])] })),
    act(ctx, 'swp-cl-3', 'Activity', 'Watts per kilogram, and the body as an engine', wb(ctx, 'wkg'), Qs(ctx, ['pw-wkg', 'pw-naess', 'pw-a-wkg', 'pw-b-wkg', 'pw-compare']), wb(ctx, 'efficiency'), facts(BODY_FACT), Qs(ctx, ['ef-calc', 'ef-heat', 'ef-food']), write(ctx, 'pw-write')),
    kc(ctx, 'swp-cl-4', ['kc-pw-1', 'kc-pw-2', 'kc-pw-3']),
    act(ctx, 'swp-cl-5', 'Independent practice', 'New climb', practiceBox()),
    badgeNote(ctx, 'climb'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  work: [['swp-wk-1', 'Work and the Work–Energy Theorem'], ['swp-wk-2', 'Work bench'], ['swp-wk-3', 'Signs and net work'], ['swp-wk-4', 'Knowledge check'], ['swp-wk-5', 'Independent practice']],
  energy: [['swp-en-1', 'Forms of Energy'], ['swp-en-2', 'Energy bench'], ['swp-en-3', 'Zero levels and springs'], ['swp-en-4', 'Knowledge check'], ['swp-en-5', 'Independent practice']],
  ledger: [['swp-co-1', 'Conservation of Energy'], ['swp-co-2', 'Line 2 ledger'], ['swp-co-3', 'Losses'], ['swp-co-4', 'Pumping'], ['swp-co-5', 'Knowledge check'], ['swp-co-6', 'Independent practice']],
  climb: [['swp-cl-1', 'Power and Efficiency'], ['swp-cl-2', 'Climb bench'], ['swp-cl-3', 'W/kg and efficiency'], ['swp-cl-4', 'Knowledge check'], ['swp-cl-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word, with the numbers from the model).
const HOOKS = {
  work: `${CREW.first} points at the first roller. “Four things push or pull on our test rider here: gravity, the ground, rolling resistance and their own legs. Which ones are giving the rider energy, and which are taking it away?”`,
  energy: `${CREW.first} reads out the 2024 world-championship result: ${RACE.d} m in ${RACE.men} seconds (F7). “That’s fast. But our test rider has energy in three places at once: in their speed, in their height on a roller, and squeezed into the bike’s spring when they land. How much is in each?”`,
  ledger: `${CREW.first} sends the test rider down ${CREW.line} twice: once just rolling, once pumping. “Rolling, they ran out of speed on roller ${COAST.stopped}. Pumping, they came out faster than they went in, and nobody pedaled. Where did the energy come from?”`,
  climb: `${CREW.line} is done, and the test rider rides back up the ${CLIMB.h} m climb trail to the trailhead. ${CREW.first} asks: “How hard was that, in watts? How do they compare with real racers? And how much of their breakfast did it burn?”`
};
const PAGES = { work: workPage, energy: energyPage, ledger: ledgerPage, climb: climbPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['work', 'Work bench'], ['energy', 'Energy bench'], ['ledger', 'Line 2 ledger'], ['climb', 'Climb bench']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, PHYSICS_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Work and the Work–Energy Theorem'], ['Lesson 2', 'Forms of Energy'], ['Lesson 3', 'Conservation of Energy'], ['Lesson 4', 'Power and Efficiency']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);

export const LAB = {
  id: ID, title: 'Work, Energy, and Power', eventPrefix: 'speed-without-pedals', rootClass: 'swp mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 4 · Work, Energy, and Power',
    lines: ['Work, Energy,'], accent: 'and Power',
    lede: 'Spot the work. Count the energy. Keep the ledger. Read the watts.',
    body: `${CREW.park}’s crew is opening ${CREW.line}, a dirt pump track. ${CREW.lead}, the crew lead, wants a board at the entrance that answers the question every new rider asks: how do you go fast with no pedaling and no hill? You’re the track analyst. Four lessons follow the crew’s test rider from the forces on one roller to the energy they carry, the ledger along the whole line and the climb back up, and you finish with the ${CREW.report}.`,
    enter: 'Walk Line 2 →', back: 'Back to Line 2 →',
    meta: 'Four lessons (about 2¾ hours with the final and the Unit 4 Report) · a final with four rounds · the Unit 4 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The crew shed', hook: 'Four lessons, one pump track. Each lesson earns a badge; all four unlock the Unit 4 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your board', title: 'Unit 4 Report', blurb: 'One printable page from your saved work: Line 2 with the rules, the forces on one roller, the energies, the ledger, the climb and your notes for the crew.', hook: `The board ${CREW.first} puts up at the entrance.`, page: ctx => [ctx.card(null, null, energyLedger(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 4 Final', blurb: 'New riders and new numbers on your own: sixteen questions across the four lessons. Every number answer needs its unit.',
    hook: `${CREW.first} hands over a new set of numbers. Work, energy, the ledger and power: sixteen questions, covering every skill in the unit. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all four lessons to unlock the Unit 4 Final.',
    doneShort: 'Unit 4 Final passed', doneTitle: 'Unit 4 Final passed',
    doneLede: 'You spotted the work, counted the energy, kept the ledger and read the watts.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 4 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 4 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Momentum and Collisions.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 4 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = [FICTION_NOTE, PUMP_NOTE, PHYSICS_NOTE, MODEL_NOTE];

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.SpeedWithoutPedals = { mount, VERSION };

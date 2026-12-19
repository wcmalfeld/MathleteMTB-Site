// Two Bodies (Mathlete MTB, Physics, Unit 5: Momentum, Impulse, and
// Collisions). The student is a data analyst at the Larch Hill Ride Lab
// (fictional). Tamsin Oduya (fictional; they/them), who leads the lab, has two
// published studies on the desk: a digitized bunny hop over a 33 cm box and
// force-plate landings from three drop heights. The question: the pair's
// center of mass rises less than the box, so how does the bike get over it?
// Four lessons (two momenta, the drop test, push and pull, clear the box),
// then the Hop Report.
//
//   import { mount } from './two-bodies.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: two-bodies:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js (g and the fall speed from the kit's
// kinematics.js, v⊥ from vec.js); answers are typed with their units
// (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { LAB_STORY, HOP_NOTE, BIKE_NOTE, MODEL_NOTE, STUDY_NOTE, FICTION_NOTE, HOP_FACT, TWO_BODY_FACT, DROP_FACT, ABSORB_FACT, BIKE_FACT, REFS, CAREERS,
  G, MASS, M, VX, BOX, STUDY, STOP, CART, WORKED, SHOWN, H, momentum, dv, ke, com, recoil, fallSpeed, N, Q as qt, an, An } from './logic/model.js';
import { momentumBench, dropBench, pullTable, hopStrobe, triangleFigure, slopeFigure, twoDFigure, notes, voice } from './components/labs.js';
import { openingArt, hopReport } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'two-bodies';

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
const facts = t => el('p', { class: 'ls-small twb-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 426 kg·m/s, 1.79 m/s, 2680 N or 0.890 m. Any unit of the right kind works: N·s and kg·m/s are the same unit, and 2.68 kN is 2680 N. Velocities carry their sign (the direction is said in each question), and “how many times” answers are plain numbers. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const safety = () => notes(HOP_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));

// ================================================================ Lesson 1: Two Momenta
function momentumPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED, pR = momentum(W.rider, W.v), pB = momentum(W.bike, W.v);
  const out = [
    act(ctx, 'twb-mo-1', 'Lesson 1 · momentum and impulse', 'Momentum and Impulse', objectives(ctx, ['Calculate the momentum of a rider, a bike and the two together, and its direction', 'Use impulse, J = FΔt = Δp, to find a change in momentum and in speed', 'Explain why two bodies with equal and opposite momentum can have very different kinetic energy']),
      Pa(HOOKS.momentum), safety(), facts(HOP_FACT), facts(TWO_BODY_FACT), notes(STUDY_NOTE), units(ctx), wb(ctx, 'momentum')),
    act(ctx, 'twb-mo-2', 'Activity', 'The momentum bench', wb(ctx, 'impulse'),
      predict(ctx, 'who-more-ke', { prompt: 'On the lab’s carts, the rider pulls the bike. Each gets the same size of momentum, in opposite directions. Who gets more kinetic energy?',
        options: opts([['bike', 'The bike', true], ['rider', 'The rider'], ['same', 'The same']]),
        reveal: () => [sim('Momentum bench', momentumBench(ctx)),
          ctx.note('key', 'equal momentum, unequal energy', `The momentum bars stay equal and opposite; the energy bars don’t. KE = p² ÷ 2m, so with the same p the lighter bike has ${N(MASS.rider)} ÷ ${N(MASS.bike)} = ${N(MASS.rider / MASS.bike)} times the rider’s kinetic energy.`),
          explain('Worked example: a different pair', [`Given: ${an(W.rider)} ${W.rider} kg rider on ${an(W.bike)} ${W.bike} kg bike at ${N(W.v)} m/s.`,
            `Each: rider ${W.rider} × ${N(W.v)} = ${qt(pR, 'kg·m/s')}; bike ${W.bike} × ${N(W.v)} = ${qt(pB, 'kg·m/s')}.`,
            `Together: ${N(pR)} + ${N(pB)} = ${qt(pR + pB, 'kg·m/s')}, which is also ${W.rider + W.bike} × ${N(W.v)}.`,
            `An impulse: if the rider gives that ${W.bike} kg bike ${an(W.J)} ${W.J} N·s pull, its speed changes by ${W.J} ÷ ${W.bike} ≈ ${qt(dv(W.J, W.bike), 'm/s')}.`],
            'The bike carries a sixth of the pair’s momentum, but the same pull changes its speed five times as much as the rider’s.'),
          Qs(ctx, ['mo-p-rider', 'mo-p-bike', 'mo-p-total', 'mo-p-up', 'mo-angle', 'mo-dir'])] })),
    act(ctx, 'twb-mo-3', 'Activity', 'Impulse and energy', Qs(ctx, ['mo-j', 'mo-j-v', 'mo-pull-bike', 'mo-pull-rider']), wb(ctx, 'momentumEnergy'), Qs(ctx, ['mo-ke-bike', 'mo-ke-rider', 'mo-compare']), write(ctx, 'mo-write')),
    kc(ctx, 'twb-mo-4', ['kc-mo-1', 'kc-mo-2', 'kc-mo-3', 'kc-mo-4']),
    act(ctx, 'twb-mo-5', 'Independent practice', 'New pair', practiceBox()),
    badgeNote(ctx, 'momentum')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Drop Test
function landingPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), m = STUDY.W / G, v = fallSpeed(STUDY.h[0], G), dp = Number((m * Number(v.toFixed(2))).toFixed(0)), f = dp / STOP;
  const fR = Math.round(f / 10) * 10, ground = Math.round((f + STUDY.W) / 10) * 10;   // the spec's rounded steps: 1790 N, 2680 N
  const out = [
    act(ctx, 'twb-im-1', 'Lesson 2 · impact time and force', 'Impact Time and Force', objectives(ctx, ['Explain how a longer interaction time lowers the force for the same change in momentum', 'Calculate the average force from Δp and Δt, and the ground’s push including the weight', 'Find an impulse as the area under a force–time graph', 'Split a landing velocity into the parts along and into a downslope, and find the momentum the ground stops']),
      Pa(HOOKS.landing), safety(), facts(DROP_FACT), facts(ABSORB_FACT), notes(STUDY_NOTE), facts(BIKE_FACT), notes(BIKE_NOTE), units(ctx), wb(ctx, 'landing'), Q(ctx, 'im-mass')),
    act(ctx, 'twb-im-2', 'Activity', 'The drop bench', wb(ctx, 'avgForce'),
      predict(ctx, 'peak-growth', { prompt: 'From 29 cm to 67 cm the drop is 2.3 times higher. Is the measured peak force about 2.3 times bigger, about 1.5 times, or about the same?',
        options: opts([['x23', 'About 2.3 times'], ['x15', 'About 1.5 times', true], ['same', 'About the same']]),
        reveal: () => [sim('Drop bench', dropBench(ctx)),
          ctx.note('key', 'the square root', `The measured peaks grew ${N(SHOWN.peaks[2] / SHOWN.peaks[0])} times (F11). The touchdown speed is √(2gh), so 2.3 times the height gives only √2.3 ≈ ${N(Math.sqrt(2.3))} times the Δp.`),
          explain('Worked example: the 29 cm drop', [`Given: rider and bike weigh ${N(STUDY.W)} N (F13), so m = ${N(STUDY.W)} ÷ ${N(G)} = ${qt(m, 'kg')}; drop ${N(STUDY.h[0])} m; stopped in a modelled ${N(STOP)} s.`,
            `Touchdown: v = √(2 × ${N(G)} × ${N(STUDY.h[0])}) ≈ ${qt(v, 'm/s')} down.`, `Δp: ${N(Number(m.toFixed(1)))} × ${N(Number(v.toFixed(2)))} ≈ ${N(dp)} N·s.`,
            `Average net force: ${N(dp)} ÷ ${N(STOP)} ≈ ${N(fR)} N. The ground’s average push: ${N(fR)} + ${N(STUDY.W)} ≈ ${N(ground)} N.`],
            `The force plates measured a peak of ${N(SHOWN.peaks[0])} N (F11), about twice this average. The force rises and falls, so its peak is well above its average.`),
          Qs(ctx, ['im-v', 'im-dp', 'im-favg', 'im-ground', 'im-peak-x', 'im-why-peak', 'im-stiff-x', 'im-stiff'])] })),
    act(ctx, 'twb-im-3', 'Activity', 'Force–time graphs', wb(ctx, 'ftGraph'), triangleFigure(), Qs(ctx, ['im-area', 'im-area-net', 'im-area-avg'])),
    act(ctx, 'twb-im-4', 'Activity', 'Landing on a downslope', wb(ctx, 'slope'), slopeFigure(), notes(MODEL_NOTE), Qs(ctx, ['im-perp', 'im-slope-dp', 'im-slope-x', 'im-why']), write(ctx, 'im-write')),
    kc(ctx, 'twb-im-5', ['kc-im-1', 'kc-im-2', 'kc-im-3', 'kc-im-4']),
    act(ctx, 'twb-im-6', 'Independent practice', 'New drop, new stop', practiceBox()),
    badgeNote(ctx, 'landing')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Push and Pull
function pullPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), u = CART.uWorked, vR = recoil(MASS.rider, MASS.bike, u), kB = ke(MASS.bike, u), kR = ke(MASS.rider, vR);
  const out = [
    act(ctx, 'twb-co-1', 'Lesson 3 · conservation of momentum', 'Conservation of Momentum', objectives(ctx, ['Use conservation of momentum to find a velocity after rider and bike push or pull on each other', 'Tell explosions, elastic and inelastic interactions apart by what happens to kinetic energy', 'Conserve momentum in two directions at once and find a speed and direction']),
      Pa(HOOKS.pull), safety(), facts(TWO_BODY_FACT), notes(STUDY_NOTE), units(ctx), wb(ctx, 'conservation')),
    act(ctx, 'twb-co-2', 'Activity', 'The pull table',
      explain('Worked example: the cart test', [`Given: rider ${MASS.rider} kg and bike ${MASS.bike} kg on carts, at rest. The rider pulls; the bike rolls towards them at ${N(u)} m/s (positive is the bike’s direction).`,
        `Before: 0. After: ${MASS.bike} × ${N(u)} + ${MASS.rider} × v_R = 0, so v_R = −${N(MASS.bike * u)} ÷ ${MASS.rider} = ${qt(vR, 'm/s')}.`,
        `Energy: ½ × ${MASS.bike} × ${N(u)}² + ½ × ${MASS.rider} × ${N(-vR)}² = ${N(kB)} + ${N(kR)} = ${qt(kB + kR, 'J')}, all from the rider’s muscles.`],
        'Equal and opposite momenta, very unequal speeds. That’s why, in the air, the bike moves a lot and the body only a little (F6).'),
      predict(ctx, 'rider-after-pull', { prompt: `Both are rising at ${N(SHOWN.vUp)} m/s. The rider pulls the bike up faster. Does the rider’s body rise faster, rise slower, or keep ${N(SHOWN.vUp)} m/s?`,
        options: opts([['faster', 'Rises faster'], ['slower', 'Rises slower', true], ['keep', `Keeps ${N(SHOWN.vUp)} m/s`]]),
        reveal: () => [sim('Pull table', pullTable(ctx)),
          ctx.note('key', 'the total stays put', 'The bike gains upward momentum, so the body must lose the same amount: it rises slower. Total momentum never changes; kinetic energy does.'),
          Qs(ctx, ['co-recoil', 'co-ke-cart', 'co-type-pull', 'co-total-up', 'co-rider-up'])] })),
    act(ctx, 'twb-co-3', 'Activity', 'The pull and the catch', wb(ctx, 'collisionTypes'), Qs(ctx, ['co-catch', 'co-ke-before', 'co-ke-lost', 'co-type-catch'])),
    act(ctx, 'twb-co-4', 'Activity', 'A push in two dimensions', wb(ctx, 'twoD'), twoDFigure(), Qs(ctx, ['co-2d-x', 'co-2d-y', 'co-2d-mag', 'co-2d-angle']), write(ctx, 'co-write')),
    kc(ctx, 'twb-co-5', ['kc-co-1', 'kc-co-2', 'kc-co-3']),
    act(ctx, 'twb-co-6', 'Independent practice', 'New pull', practiceBox()),
    badgeNote(ctx, 'pull')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Clear the Box
const careers = () => el('div', { class: 'twb-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'BLS Occupational Outlook Handbook (opens in a new tab)')))));
function boxPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED, y = com([[W.rider, W.hR], [W.bike, H.bike]]);
  const out = [
    act(ctx, 'twb-cm-1', 'Lesson 4 · center of mass', 'Center of Mass', objectives(ctx, ['Find the center of mass of a rider and bike as a mass-weighted average', 'Explain why pushes between rider and bike can’t move their center of mass, and find its velocity', 'Use the center of mass’s parabola in the air to explain how the bike clears a box the center of mass can’t']),
      Pa(HOOKS.box), safety(), units(ctx), wb(ctx, 'findCom'),
      explain('Worked example: where’s the middle?', [`Given: ${an(W.rider)} ${W.rider} kg rider with their center of mass ${N(W.hR)} m up; ${an(W.bike)} ${W.bike} kg bike at ${N(H.bike)} m.`,
        `Weighted average: (${W.rider} × ${N(W.hR)} + ${W.bike} × ${N(H.bike)}) ÷ ${W.rider + W.bike} = (${N(W.rider * W.hR)} + ${N(W.bike * H.bike)}) ÷ ${W.rider + W.bike} ≈ ${qt(y, 'm')}.`],
        `The bike is low and light, so it pulls the center of mass down only a little, from ${N(W.hR)} to ${N(Number(y.toFixed(2)))} m.`),
      Qs(ctx, ['cm-height', 'cm-back'])),
    act(ctx, 'twb-cm-2', 'Activity', 'How the center of mass moves', wb(ctx, 'comMotion'), Qs(ctx, ['cm-vel', 'cm-after', 'cm-force'])),
    act(ctx, 'twb-cm-3', 'Activity', 'The center of mass in the air', wb(ctx, 'comAir'), Qs(ctx, ['cm-peak-t', 'cm-vup', 'cm-rise'])),
    act(ctx, 'twb-cm-4', 'Activity', 'The hop strobe',
      predict(ctx, 'wheels-higher', { prompt: 'The pair’s center of mass rises less than the 33 cm box. Can the bike’s wheels rise higher than the center of mass does?',
        options: opts([['yes', 'Yes, if the body moves down', true], ['no', 'No, never'], ['speed', 'Only with more speed']]),
        reveal: () => [sim('Hop strobe', hopStrobe(ctx)),
          ctx.note('key', 'the dot doesn’t leave its parabola', `Whatever the rider does, the center of mass follows the same parabola, set at takeoff. The bike rises by moving relative to it, and the body dips to pay for it: the study’s own conclusion (F7).`),
          Qs(ctx, ['cm-clear', 'cm-tuck', 'cm-in-air'])] }), write(ctx, 'cm-write')),
    kc(ctx, 'twb-cm-5', ['kc-cm-1', 'kc-cm-2', 'kc-cm-3']),
    act(ctx, 'twb-cm-6', 'Independent practice', 'New pair, new middle', practiceBox()),
    badgeNote(ctx, 'box'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  momentum: [['twb-mo-1', 'Momentum and Impulse'], ['twb-mo-2', 'Momentum bench'], ['twb-mo-3', 'Impulse and energy'], ['twb-mo-4', 'Knowledge check'], ['twb-mo-5', 'Independent practice']],
  landing: [['twb-im-1', 'Impact Time and Force'], ['twb-im-2', 'Drop bench'], ['twb-im-3', 'Force–time graphs'], ['twb-im-4', 'Downslope'], ['twb-im-5', 'Knowledge check'], ['twb-im-6', 'Independent practice']],
  pull: [['twb-co-1', 'Conservation of Momentum'], ['twb-co-2', 'Pull table'], ['twb-co-3', 'Pull and catch'], ['twb-co-4', 'Two dimensions'], ['twb-co-5', 'Knowledge check'], ['twb-co-6', 'Independent practice']],
  box: [['twb-cm-1', 'Center of Mass'], ['twb-cm-2', 'Center of mass motion'], ['twb-cm-3', 'Center of mass in the air'], ['twb-cm-4', 'Hop strobe'], ['twb-cm-5', 'Knowledge check'], ['twb-cm-6', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word, with the numbers from the model).
const T = LAB_STORY.first;
const HOOKS = {
  momentum: `${T} plays the hop clip. “The rider weighs ${MASS.rider} kg; the bike ${MASS.bike} kg. They roll in together at ${N(VX)} m/s. Before they leave the ground, how much motion does each carry? And when the rider yanks the bike up, who gets the bigger kick?”`,
  landing: `Every hop ends in a landing. ${T} pulls up a study where eight riders rode off a platform onto force plates. “At 48 cm the plates read ${N(SHOWN.peak48)} N, almost eight times the weight of rider and bike. Where does a force like that come from, and what makes it smaller?”`,
  pull: `${T} freezes the clip just after takeoff. “Nothing outside is pushing them sideways, and gravity pulls on both the same way. So when the rider yanks the bike up, the body has to go somewhere. Where?”`,
  box: `Back to the question. “The pair’s center of mass doesn’t rise as high as the ${Math.round(BOX * 100)} cm box. The bike went over it. Did the rider break physics?”`
};
const PAGES = { momentum: momentumPage, landing: landingPage, pull: pullPage, box: boxPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['momentum', 'Momentum bench'], ['drop', 'Drop bench'], ['pull', 'Pull table'], ['strobe', 'Hop strobe']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, HOP_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Momentum and Impulse'], ['Lesson 2', 'Impact Time and Force'], ['Lesson 3', 'Conservation of Momentum'], ['Lesson 4', 'Center of Mass']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);

export const LAB = {
  id: ID, title: 'Momentum, Impulse, and Collisions', eventPrefix: 'two-bodies', rootClass: 'twb mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 5 · Momentum, Impulse, and Collisions',
    lines: ['Momentum, Impulse,'], accent: 'and Collisions',
    lede: 'Map the momentum. Read the landing. Rebuild the pull. Clear the box.',
    body: `You’re a data analyst at the ${LAB_STORY.lab}. ${LAB_STORY.lead}, who leads the lab, has two published studies on the desk: a bunny hop over ${an(Math.round(BOX * 100))} ${Math.round(BOX * 100)} cm box, filmed and digitized, and eight riders’ landings on force plates. The question: the rider and bike’s center of mass rises less than the box, so how does the bike get over it? Four lessons treat rider and bike as two bodies, from their momentum to the landing, the pull between them and their center of mass, and you finish with the ${LAB_STORY.report}.`,
    enter: 'Open the study →', back: 'Back to the study →',
    meta: 'Four lessons (about 2¾ hours with the final and the Unit 5 Report) · a final with four rounds · the Unit 5 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The lab desk', hook: 'Four lessons, two bodies. Each lesson earns a badge; all four unlock the Unit 5 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 5 Report', blurb: 'One printable page from your saved work: the question, the two momenta, the landing, the push and pull, clearing the box and your notes for the lab.', hook: `The report ${T} files with the study.`, page: ctx => [ctx.card(null, null, hopReport(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 5 Final', blurb: 'New riders and new numbers on your own: twelve questions across the four lessons. Every number answer needs its unit.',
    hook: `${T} hands over a new set of numbers. Momentum, landings, pushes and pulls, and the center of mass: twelve questions, three from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all four lessons to unlock the Unit 5 Final.',
    doneShort: 'Unit 5 Final passed', doneTitle: 'Unit 5 Final passed',
    doneLede: 'You mapped the momentum, read the landing, rebuilt the pull and cleared the box.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 5 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 5 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Circular Motion and Gravitation.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 5 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = [HOP_NOTE, BIKE_NOTE, MODEL_NOTE, STUDY_NOTE, FICTION_NOTE];

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.TwoBodies = { mount, VERSION };

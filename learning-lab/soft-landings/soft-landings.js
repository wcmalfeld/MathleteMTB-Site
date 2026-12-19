// Soft Landings (Mathlete Ski, Physics, Unit 5: Momentum and Collisions). The
// student is the analyst for the terrain-park crew at Cinder Peak (fictional).
// Marlo Senn (fictional; they/them), the crew lead, has just shaped Tabletop 3
// and gives the student three test runs and one question: why was the run
// that went furthest the one that hurt, when it was only 1 m/s faster? Four
// lessons (the skier's momentum, the landing, a slow bump on the run-out, a
// spin), then the Unit 5 Report.
//
//   import { mount } from './soft-landings.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: soft-landings:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js, computed with the kit's kinematics
// and vector rules (lesson-kit/kinematics.js, vec.js); answers are typed with
// their units (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { CREW, SAFETY_NOTE, EFH_NOTE, FICTION_NOTE, MODEL_NOTE, EFH_FACT, DESIGN_FACT, WHY_FACT, FORCE_FACT, REFS, G, M, MASS, TAKEOFF_DEG, SLOPE_DEG, DT, DESIGN_EFH, RUNS, SHOWN, SLED, BUMP, STICK, COM, COM_STAND, momentum, ke, efh, N, Q as qt } from './logic/model.js';
import { momentumBench, landingBench, bumpTable, spinStrobe, balanceBeam, notes, voice, FIGS } from './components/labs.js';
import { openingArt, landingReport } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'soft-landings';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// A question, with its figure (the force–time trace it refers to) on screen with it.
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
const facts = t => el('p', { class: 'ls-small sfl-facts' }, voice(t));
const write = (ctx, id) => {
  const w = writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
  const hs = WRITTEN[id].hints || [];
  // Spec addendum 1: a written question may carry progressive hints (the shared card has none), shown one at a time before the sample.
  if (hs.length && w.querySelector) {
    let n = 0;
    const list = el('ol', { class: 'ls-hints', 'aria-label': 'Hints', 'aria-live': 'polite' });
    const btn = el('button', { type: 'button', class: 'ls-btn ls-btn--quiet' }, 'Get a hint');
    btn.addEventListener('click', () => {
      if (n >= hs.length) return;
      list.appendChild(el('li', null, el('b', null, `Hint ${n + 1}: `), hs[n]));
      n++;
      btn.textContent = n >= hs.length ? 'No more hints' : `Next hint (${hs.length - n} left)`;
      btn.disabled = n >= hs.length;
    });
    const sample = w.querySelector('details');
    const box = el('div', { class: 'sfl-written-hints' }, el('div', { class: 'ls-actions' }, btn), list);
    if (sample) sample.before(box); else w.appendChild(box);
  }
  // The sample opens only once the student has saved an answer of their own (spec A7: "shown after submitting"; review 2, I1).
  const ta = w.querySelector && w.querySelector('textarea'), sample = w.querySelector && w.querySelector('details');
  if (sample) {
    const waitNote = el('p', { class: 'ls-small sfl-sample-wait' }, 'Save your own answer first; then a sample response appears here to compare with.');
    sample.before(waitNote);
    const gate = () => { const saved = String(ctx.progress.written(id) || '').trim() !== ''; sample.hidden = !saved; waitNote.hidden = saved; if (!saved) sample.open = false; };
    gate();
    if (ta) ta.addEventListener('change', gate);
  }
  return w;
};
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 750 kg·m/s, 837 N or 216 J. Any unit of the right kind works (N·s and kg·m/s are the same; 1.2 kN is 1200 N). Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const safety = () => notes(SAFETY_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const RAD = Math.PI / 180;

// ================================================================ Lesson 1: Momentum and Impulse
function momentumPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), P10 = momentum(M, 10);
  const out = [
    act(ctx, 'sfl-mo-1', 'Lesson 1 · momentum and impulse', 'Momentum and Impulse', objectives(ctx, ['Calculate a skier’s momentum, p = mv, and split it into across and up parts', 'Use impulse, J = FΔt = Δp, to find a change in momentum or speed', 'Tell momentum from kinetic energy, and explain why two skiers with the same momentum can carry different energies']),
      Pa(HOOKS.momentum), safety(), units(ctx), wb(ctx, 'momentum')),
    act(ctx, 'sfl-mo-2', 'Activity', 'The momentum bench',
      predict(ctx, 'same-p', { prompt: `A 50 kg skier at 12 m/s and the ${M} kg test skier at 8.0 m/s have the same momentum. Which has more kinetic energy?`,
        options: opts([['light', 'The lighter one', true], ['heavy', 'The heavier one'], ['same', 'The same']]),
        reveal: () => [sim('Momentum bench', momentumBench(ctx)),
          ctx.note('key', 'speed counts twice', `Both carry ${N(momentum(50, 12))} kg·m/s, but speed is squared in ½mv², so the lighter, faster skier has more energy.`),
          explain('Worked example: momentum off the kicker', [`Given: ${M} kg (${MASS.body} kg + ${MASS.gear} kg of skis and boots), leaving the lip at 10.0 m/s, ${TAKEOFF_DEG}° above horizontal.`,
            `Momentum: p = ${M} × 10.0 = ${qt(P10, 'kg·m/s')}, ${TAKEOFF_DEG}° above horizontal.`, `Components: across ${N(P10)} cos ${TAKEOFF_DEG}° ≈ ${qt(P10 * Math.cos(TAKEOFF_DEG * RAD), 'kg·m/s')}; up ${N(P10)} sin ${TAKEOFF_DEG}° ≈ ${qt(P10 * Math.sin(TAKEOFF_DEG * RAD), 'kg·m/s')}.`],
            `In the air nothing pushes across, so the across part stays ${N(P10 * Math.cos(TAKEOFF_DEG * RAD))} kg·m/s all the way to the snow. Gravity’s impulse changes only the up-and-down part.`),
          Qs(ctx, ['mo-p', 'mo-px', 'mo-py', 'mo-land'])] })),
    act(ctx, 'sfl-mo-3', 'Activity', 'Impulse, and momentum vs energy', wb(ctx, 'impulse'), Qs(ctx, ['mo-j', 'mo-j-v', 'mo-dp']), wb(ctx, 'energy'), Qs(ctx, ['mo-ke', 'mo-ke-light', 'mo-compare']), write(ctx, 'mo-write')),
    kc(ctx, 'sfl-mo-4', ['kc-mo-1', 'kc-mo-2', 'kc-mo-3', 'kc-mo-4']),
    act(ctx, 'sfl-mo-5', 'Independent practice', 'New skier', practiceBox()),
    badgeNote(ctx, 'momentum')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Impact Time and Force
function landingPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), B = SHOWN, between = B.B_below - SLOPE_DEG, vp = B.B_speed * Math.sin(between * RAD);
  const out = [
    act(ctx, 'sfl-im-1', 'Lesson 2 · impact time and force', 'Impact Time and Force', objectives(ctx, ['Split a touchdown velocity into the part along the snow and the part into it', 'Calculate an equivalent fall height, EFH = v⊥²/(2g), on a deck, a slope and the flat', 'Find an average force from an impulse and an impact time, and explain why more time means less force', 'Find an impulse from the area under a force–time graph']),
      Pa(HOOKS.landing), safety(), facts(EFH_FACT), facts(DESIGN_FACT), facts(WHY_FACT), notes(EFH_NOTE), units(ctx), wb(ctx, 'perp'), wb(ctx, 'efh')),
    act(ctx, 'sfl-im-2', 'Activity', 'The landing bench',
      predict(ctx, 'harder', { prompt: `Run B hits the snow at ${N(B.B_speed)} m/s and Run C at ${N(RUNS.C.speed)} m/s. Is C’s landing about 10% harder, about twice as hard, or more than ten times as hard?`,
        options: opts([['ten', 'About 10% harder'], ['two', 'About twice as hard'], ['more', 'More than ten times as hard', true]]),
        reveal: () => [explain('Worked example: Run B on the slope', [`Given: touchdown ${N(B.B_speed)} m/s at ${N(B.B_below)}° below horizontal, on the ${SLOPE_DEG}° landing slope; ${M} kg; ${N(DT)} s (simplified).`,
          `Into the snow: the path is ${N(B.B_below)}° − ${SLOPE_DEG}° = ${N(between)}° steeper than the slope, so v⊥ = ${N(B.B_speed)} sin ${N(between)}° ≈ ${qt(vp, 'm/s')}.`,
          `EFH: ${N(B.B_perp)}² ÷ (2 × ${N(G)}) ≈ ${qt(efh(B.B_perp), 'm')}, under the research jump’s ${N(DESIGN_EFH)} m design value (F4).`,
          `Impulse: ${M} × ${N(B.B_perp)} ≈ ${qt(M * B.B_perp, 'N·s')}. Average net force: ${N(M * B.B_perp)} ÷ ${N(DT)} ≈ ${qt(M * B.B_perp / DT, 'N')}.`],
          'The slope did the work by meeting the path at a shallow angle, so most of the speed is kept, along the snow.'),
          sim('Landing bench', landingBench(ctx)),
          ctx.note('key', 'only the part into the snow', 'EFH = v⊥²/(2g). Past the end of the slope, v⊥ jumps from a small part of the speed to the whole downward velocity.'),
          Qs(ctx, ['im-efh-deck', 'im-perp', 'im-efh-slope', 'im-efh-flat', 'im-flat-drop', 'im-ratio', 'im-why'])] })),
    act(ctx, 'sfl-im-3', 'Activity', 'Impulse, time and force', wb(ctx, 'force'), Qs(ctx, ['im-j', 'im-favg', 'im-stiff-x', 'im-stiff']), wb(ctx, 'ft'), Qs(ctx, ['im-area', 'im-area-avg', 'im-area-trap']),
      facts(FORCE_FACT), notes(EFH_NOTE), Qs(ctx, ['im-snow', 'im-bw']), write(ctx, 'im-write')),
    kc(ctx, 'sfl-im-4', ['kc-im-1', 'kc-im-2', 'kc-im-3', 'kc-im-4']),
    act(ctx, 'sfl-im-5', 'Independent practice', 'New landing, new impact', practiceBox()),
    badgeNote(ctx, 'landing')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Conservation of Momentum
function bumpPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'sfl-co-1', 'Lesson 3 · conservation of momentum', 'Conservation of Momentum', objectives(ctx, ['Use conservation of momentum to find a speed after a bump or a push-off', 'Tell elastic from inelastic bumps by their kinetic energy, and find the energy lost', 'Conserve momentum in two directions at once, then find the speed and direction after']),
      Pa(HOOKS.bump), safety(), units(ctx), wb(ctx, 'conservation')),
    act(ctx, 'sfl-co-2', 'Activity', 'The bump table',
      predict(ctx, 'together', { prompt: `The ${M} kg skier at ${N(BUMP.v)} m/s bumps the ${SLED} kg sled and they move off together. Will they move at ${N(BUMP.v)} m/s, about ${N(STICK.v)} m/s, or ${N(BUMP.v / 2)} m/s?`,
        options: opts([['same', `${N(BUMP.v)} m/s`], ['share', `About ${N(STICK.v)} m/s`, true], ['half', `${N(BUMP.v / 2)} m/s`]]),
        reveal: () => [explain('Worked example: the sticky bump', [`Given: skier ${M} kg at ${N(BUMP.v)} m/s; sled ${SLED} kg at rest; they move together.`,
          `Before: ${M} × ${N(BUMP.v)} + ${SLED} × 0 = ${qt(STICK.p, 'kg·m/s')}. After: ${N(STICK.p)} ÷ (${M} + ${SLED}) = ${qt(STICK.v, 'm/s')}.`,
          `Energy: before ½ × ${M} × ${N(BUMP.v)}² = ${qt(STICK.before, 'J')}; after ½ × ${M + SLED} × ${N(STICK.v)}² = ${qt(STICK.after, 'J')}; lost ${qt(STICK.lost, 'J')}.`],
          'The momentum’s all there; a quarter of the kinetic energy went into the bump.'),
          sim('Bump table', bumpTable(ctx)), ctx.note('key', 'momentum stays; energy may not', 'Total momentum never changes in a bump. Kinetic energy does, unless the bump is elastic.'),
          Qs(ctx, ['co-total', 'co-stick', 'co-ke-before', 'co-ke-lost', 'co-type'])] })),
    act(ctx, 'sfl-co-3', 'Activity', 'Springy bumps, push-offs and two directions', wb(ctx, 'types'), Qs(ctx, ['co-bumper', 'co-bumper-ke', 'co-bumper-type', 'co-recoil']), wb(ctx, 'twod'), Qs(ctx, ['co-2d-x', 'co-2d-y', 'co-2d-mag', 'co-2d-angle']), write(ctx, 'co-write')),
    kc(ctx, 'sfl-co-4', ['kc-co-1', 'kc-co-2', 'kc-co-3']),
    act(ctx, 'sfl-co-5', 'Independent practice', 'New bump', practiceBox()),
    badgeNote(ctx, 'bump')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Center of Mass
function spinPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'sfl-cm-1', 'Lesson 4 · center of mass', 'Center of Mass', objectives(ctx, ['Find a center of mass as a mass-weighted average', 'Find the velocity of a center of mass, and explain why a push inside the system can’t change it', 'Explain why a spin, a tuck or a grab can’t change the center of mass’s path through the air, and find its peak']),
      Pa(HOOKS.spin), safety(), units(ctx), wb(ctx, 'findcom'),
      explain('Worked example: where’s the skier’s center of mass?', [`Given: body ${MASS.body} kg, center of mass ${N(COM.body)} m above the snow; skis and boots ${MASS.gear} kg at ${N(COM.gear)} m.`,
        `Weighted average: (${MASS.body} × ${N(COM.body)} + ${MASS.gear} × ${N(COM.gear)}) ÷ ${M} = ${N(MASS.body * COM.body + MASS.gear * COM.gear)} ÷ ${M} = ${qt(COM_STAND, 'm')}.`],
        'The skis hardly move it, because they’re light. That’s why the skier’s whole mass can be treated as a point there.'),
      sim('Balance beam', balanceBeam(ctx)), Qs(ctx, ['cm-height', 'cm-tuck', 'cm-line'])),
    act(ctx, 'sfl-cm-2', 'Activity', 'How the center of mass moves', wb(ctx, 'commotion'), Qs(ctx, ['cm-vel', 'cm-after', 'cm-force'])),
    act(ctx, 'sfl-cm-3', 'Activity', 'The spin strobe',
      predict(ctx, 'spin', { prompt: `Same takeoff, 10.0 m/s at ${TAKEOFF_DEG}°: a straight air, then a 360. Where does the 360’s center of mass land?`,
        options: opts([['short', 'Shorter'], ['same', 'The same spot', true], ['far', 'Further']]),
        reveal: () => [sim('Spin strobe', spinStrobe(ctx)), ctx.note('key', 'one parabola', 'In the air only gravity acts from outside. Whatever the body does, the center of mass doesn’t leave its parabola.'),
          wb(ctx, 'air'), Qs(ctx, ['cm-peak-t', 'cm-peak', 'cm-spin', 'cm-grab'])] }),
      write(ctx, 'cm-write')),
    kc(ctx, 'sfl-cm-4', ['kc-cm-1', 'kc-cm-2', 'kc-cm-3']),
    act(ctx, 'sfl-cm-5', 'Independent practice', 'New balance', practiceBox()),
    badgeNote(ctx, 'spin')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  momentum: [['sfl-mo-1', 'Momentum and Impulse'], ['sfl-mo-2', 'Momentum bench'], ['sfl-mo-3', 'Impulse and energy'], ['sfl-mo-4', 'Knowledge check'], ['sfl-mo-5', 'Independent practice']],
  landing: [['sfl-im-1', 'Impact Time and Force'], ['sfl-im-2', 'Landing bench'], ['sfl-im-3', 'Impulse, time and force'], ['sfl-im-4', 'Knowledge check'], ['sfl-im-5', 'Independent practice']],
  bump: [['sfl-co-1', 'Conservation of Momentum'], ['sfl-co-2', 'Bump table'], ['sfl-co-3', 'Springy bumps and 2-D'], ['sfl-co-4', 'Knowledge check'], ['sfl-co-5', 'Independent practice']],
  spin: [['sfl-cm-1', 'Center of Mass'], ['sfl-cm-2', 'How it moves'], ['sfl-cm-3', 'Spin strobe'], ['sfl-cm-4', 'Knowledge check'], ['sfl-cm-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word, with the runs' numbers from the model).
const HOOKS = {
  momentum: `${CREW.first} points at the kicker. “Same skier, same jump, three speeds. Before we talk about landings, how much motion is the skier carrying when they leave the lip? And is that the same thing as their energy?”`,
  landing: `${CREW.first} reads out the test runs. “Run A landed on the deck. Run B hit the snow at ${N(SHOWN.B_speed)} m/s, faster than Run A, and still skied away from the slope. Run C, only 1 m/s faster off the lip, went past the slope onto the flat, and the skier said it was brutal. Why?”`,
  bump: `At the bottom of the run-out, the test skier, still gliding slowly, bumps into the crew’s parked gear sled. Nobody’s hurt; the sled’s fine. ${CREW.first} asks: “From the skier’s speed, can you tell how fast the sled went off? And where did some of the energy go?”`,
  spin: `${CREW.first} replays Run B. This time the test skier spins a 360. “Did the spin carry them further down the landing? Or shorter? Or does it change nothing at all?”`
};
const PAGES = { momentum: momentumPage, landing: landingPage, bump: bumpPage, spin: spinPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['momentum', 'Momentum bench'], ['landing', 'Landing bench'], ['bump', 'Bump table'], ['spin', 'Spin strobe'], ['beam', 'Balance beam']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, SAFETY_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Momentum and Impulse', ['f-mo-p', 'f-mo-j', 'f-mo-ke']], ['Lesson 2', 'Impact Time and Force', ['f-im-efh', 'f-im-force', 'f-im-area']],
  ['Lesson 3', 'Conservation of Momentum', ['f-co-stick', 'f-co-lost', 'f-co-2d']], ['Lesson 4', 'Center of Mass', ['f-cm-two', 'f-cm-vel', 'f-cm-peak']]];

export const LAB = {
  id: ID, title: 'Momentum, Impulse, and Collisions', eventPrefix: 'soft-landings', rootClass: 'sfl mtl dlp', noun: 'lab', brand: 'Ski',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete Ski · Physics · Unit 5 · Momentum, Impulse, and Collisions',
    lines: ['Momentum, Impulse,'], accent: 'and Collisions',
    lede: 'Follow the momentum. Measure the landing. Rebuild the bump. Check the spin.',
    body: `${CREW.park}’s crew has just shaped ${CREW.jump}. ${CREW.lead}, the crew lead, gives you three test runs and one question: “Why was the run that went furthest the one that hurt? It was only 1 m/s faster.” Four lessons take you from the skier’s momentum off the kicker to the snow, a slow bump on the run-out and a spin in the air, and you finish with the ${CREW.report}.`,
    enter: 'Open the test runs →', back: 'Back to the test runs →',
    meta: 'Four lessons (about 2¾ hours with the final and the Unit 5 Report) · a final with four rounds · the Unit 5 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The crew hut', hook: 'Four lessons, one jump. Each lesson earns a badge; all four unlock the Unit 5 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 5 Report', blurb: 'One printable page from your saved work: the three runs, the skier’s momentum, each landing’s equivalent fall height and force, the run-out bump, the spin check and your notes for the crew.', hook: `The report ${CREW.first} takes to the crew.`, page: ctx => [ctx.card(null, null, landingReport(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 5 Final', blurb: 'New skiers and new landings on your own: twelve questions, three from each lesson. Every number answer needs its unit.',
    hook: `${CREW.first} hands over a new set of numbers. Momentum, landings, bumps and the center of mass: three questions from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all four lessons to unlock the Unit 5 Final.',
    doneShort: 'Unit 5 Final', doneTitle: 'Unit 5 Final',
    doneLede: 'You followed the momentum, measured the landings, rebuilt the bump and checked the spin.',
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
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = [SAFETY_NOTE, EFH_NOTE, FICTION_NOTE, MODEL_NOTE];

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.SoftLandings = { mount, VERSION };

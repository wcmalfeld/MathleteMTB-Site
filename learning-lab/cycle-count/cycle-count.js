// Cycle Count: The Kestrel Ridge Battery Log (Mathlete MTB, Algebra 2,
// Unit 8: Sequences and Series). The student is the battery technician for
// Kestrel Ridge eMTB Tours, a fictional guided e-mountain-bike tour company:
// track a guest battery lap by lap, model its capacity fade over hundreds of
// charges, add up its lifetime energy and the ceiling it never reaches, and
// write every total in Σ notation for the fleet log, then pass the final and
// print the Battery Life Card.
//
//   import { mount } from './cycle-count.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: cycle-count:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the four Unit 8 topic pages open their own lesson) and
// shares the Algebra workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js. Works with no options and
// no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { COMPANY, GUEST, R, LIN_LOSS, M, N, r1, kWh, left, cap, lin, lifeGeo, lifeLin, sumK, sigmaText, FACTS, REFS, FICTION_NOTE, MODEL_NOTE, ADVICE_NOTE, CEILING_NOTE, AFFILIATION_NOTE } from './logic/model.js';
import { lapPlanner, fadeBench, rechargeTally, lifetimeMeter, sigmaBuilder, sigmaFigure, notes, voice } from './components/labs.js';
import { openingArt, batteryCard } from './components/card.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'cycle-count';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// Σ questions show the sum with stacked limits under the prompt (B2); the prompt says it in words for a screen reader.
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def: def.sigma ? { ...def, figure: () => sigmaFigure(def.sigma) } : def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para('Three questions on this lesson. Hints are there if you need them.'), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text: aₙ, Cₖ, Σ and powers heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const fact = text => el('p', { class: 'ls-small cc-facts' }, voice(text));
const F = GUEST.F, d = GUEST.d, res = F * 0.2, LIFE_G = M.lifeGeoWh, LIFE_L = M.lifeLinWh;

// The hooks (spec A6, Jo's words).
const HOOKS = {
  laps: `Jo: “A guest’s battery reads ${left(F, d, 1)} Wh after the first lap and ${left(F, d, 2)} after the second. The guides turn back at ${res} Wh. How many laps can they plan?”`,
  fade: `Jo: “Bosch says its batteries still have about 80% of their capacity after 1,000 charging cycles, under lab conditions. Our log shows our fictional ${F} Wh battery at ${N(r1(cap(F, R, 2)))} Wh after 100 cycles. What will it hold after 1,000? And when do we retire it?”`,
  lifetime: 'Jo: “Eight guest bikes came back tonight after 1 to 8 laps. How much energy will recharging them take? And over its whole working life, how much energy can one battery ever deliver?”',
  sigma: 'Jo: “The fleet log needs every total on one line. Write them in Σ notation, and check them quickly.”'
};

// ================================================================ Lesson 1: Lap by Lap
function lapsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), laps = M.laps;
  const out = [
    act(ctx, 'cc-l-1', 'Lesson 1 · the guest bikes', 'How many laps?', objectives(ctx, ['Find how much the battery’s energy changes each lap (the common difference) and predict the next readings', 'Write the explicit rule aₙ = a₁ + (n − 1)d for the energy left after lap n, and use it for any lap', 'Write the readings as a recursive rule: a first term and what each lap does to the last reading']),
      Pa(HOOKS.laps), fact(FACTS.wh), wb(ctx, 'arith'), wb(ctx, 'explicit'), wb(ctx, 'recursive'), Qs(ctx, ['ar-diff', 'ar-next'])),
    act(ctx, 'cc-l-2', 'Activity', 'The lap planner',
      predict(ctx, 'reserve', { prompt: `The battery starts at ${F} Wh and uses ${d} Wh a lap. The guides keep ${res} Wh in reserve. How many full laps?`, options: [16, laps, 10, 5].map(n => ({ id: 'n' + n, text: String(n), right: n === laps })),
        reveal: () => [explain('Worked example: the reserve', [`The rule: after n laps, ${F} − ${d}n Wh are left.`, `The reserve: ${F} − ${d}n ≥ ${res}, so ${d}n ≤ ${F - res}, so n ≤ ${N((F - res) / d, 2)}.`,
          `Whole laps: n = ${laps} leaves ${left(F, d, laps)} Wh; n = ${laps + 1} would leave ${left(F, d, laps + 1)} Wh, below the reserve.`],
          `Plan ${laps} laps. Rounding ${N((F - res) / d, 2)} up to ${laps + 1} would break the reserve. This is a fictional loop with the same energy every lap; real range varies.`),
          sim('Lap planner', lapPlanner(ctx)), notes(FICTION_NOTE), ctx.note('key', 'the same drop every lap', 'The difference is the same every lap, and the explicit rule’s (n − 1) counts the steps after lap 1.'),
          Qs(ctx, ['ar-explicit', 'ar-a10', 'ar-reserve', 'ar-recursive'])] })),
    act(ctx, 'cc-l-3', 'Activity', 'The guide’s bike', fact(FACTS.sizes), Qs(ctx, ['ar-guide-diff', 'ar-guide-rule', 'ar-guide-lap', 'ar-recursive-write'])),
    act(ctx, 'cc-l-4', 'Activity', 'Two readings, one rule', Qs(ctx, ['ar-two-terms-d', 'ar-two-terms-a1', 'ar-meaning'])),
    kc(ctx, 'cc-l-5', ['kc-ar-1', 'kc-ar-2', 'kc-ar-3']),
    act(ctx, 'cc-l-6', 'Independent practice', 'New lap sheet', practiceBox()),
    badgeNote(ctx, 'laps')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Hundreds of Charges
function fadePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const c11 = r1(cap(F, R, 11));
  const out = [
    act(ctx, 'cc-f-1', 'Lesson 2 · the capacity log', 'Hundreds of charges', objectives(ctx, ['Find the fraction of capacity a battery keeps every 100 charges (the common ratio) and predict the next value', 'Write the capacity of block k as Cₖ = C₁rᵏ⁻¹, and use it for any block', 'Tell whether a battery log is arithmetic (same Wh lost), geometric (same percentage kept) or neither', 'Write capacity fade as a recursive rule: Cₖ = r · Cₖ₋₁']),
      Pa(HOOKS.fade), fact(FACTS.fade), fact(FACTS.ageing), wb(ctx, 'geometric'), wb(ctx, 'geoRule'), Qs(ctx, ['ge-ratio', 'ge-next', 'ge-rule'])),
    act(ctx, 'cc-f-2', 'Activity', 'The fade bench',
      predict(ctx, 'which-more', { prompt: `Two models both lose ${LIN_LOSS} Wh in the first 100 cycles. One loses ${LIN_LOSS} Wh every block; the other keeps ${N(100 * R)}% every block. After 1,000 cycles, which battery holds more?`,
        options: [{ id: 'lin', text: 'The linear one', right: false }, { id: 'geo', text: 'The geometric one', right: true }, { id: 'same', text: 'They’re the same', right: false }],
        reveal: () => [explain('Worked example: 1,000 cycles', ['Which term: 1,000 cycles is 10 blocks, so it’s the start of block 11: k = 11.', `The rule: C₁₁ = ${F}(${R})¹⁰ = ${F} × ${N(r1(R ** 10, 5))}… ≈ ${N(c11)} Wh.`, `As a percentage: ${N(c11)} ÷ ${F} ≈ ${N(r1(100 * cap(F, R, 11) / F))}% of the original.`],
          `That’s close to Bosch’s published 80% after 1,000 cycles. The model’s r = ${R} was chosen to match it, which is why it’s a model, not data. The linear model is at ${lin(F, LIN_LOSS, 11)} Wh by then.`),
          sim('Fade bench', fadeBench(ctx)), notes(MODEL_NOTE), ctx.note('key', 'shrinking losses', 'The geometric model’s losses shrink, so it stays above 80% for two blocks longer than the linear one with the same first loss.'),
          wb(ctx, 'arithOrGeom'), Qs(ctx, ['ge-1000', 'ge-percent', 'ge-recursive', 'ge-recursive-write', 'ge-eol'])] })),
    act(ctx, 'cc-f-3', 'Activity', 'Arithmetic, geometric or neither', fact(FACTS.eol), Pa('For each log: arithmetic, geometric or neither? Check the differences, then the ratios.'), Qs(ctx, ['ag-linear', 'ag-geom', 'ag-neither', 'ag-compare', 'ag-slows', 'ge-meaning'])),
    kc(ctx, 'cc-f-4', ['kc-ge-1', 'kc-ge-2', 'kc-ge-3']),
    act(ctx, 'cc-f-5', 'Independent practice', 'New fade sheet', practiceBox()),
    badgeNote(ctx, 'fade')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Lifetime Energy
function lifetimePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), n = M.eolGeo;
  const out = [
    act(ctx, 'cc-s-1', 'Lesson 3 · tonight’s recharge', 'Add them up', objectives(ctx, ['Add an arithmetic series, like the energy to recharge the whole fleet tonight, with n(a₁ + aₙ)/2', 'Add a finite geometric series, like the energy a battery delivers over its working life, with a₁(1 − rⁿ)/(1 − r)', 'Decide whether an infinite geometric series has a sum (|r| < 1), find it with a₁/(1 − r), and explain why it’s only a ceiling']),
      Pa(HOOKS.lifetime), wb(ctx, 'series'), wb(ctx, 'arithSeries'), sim('Recharge tally', rechargeTally(ctx)), Qs(ctx, ['se-recharge', 'se-lin-terms', 'se-lin-life'])),
    act(ctx, 'cc-s-2', 'Activity', 'The lifetime meter', wb(ctx, 'geoSeries'),
      predict(ctx, 'forever', { prompt: `Suppose the battery kept fading by ${N(100 * (1 - R))}% every 100 cycles forever, and was never retired. Would the total energy it delivers be infinite?`,
        options: [{ id: 'yes', text: 'Yes, it goes on forever', right: false }, { id: 'no', text: 'No, it has a limit', right: true }, { id: 'rider', text: 'It depends on the rider', right: false }],
        reveal: () => [explain('Worked example: the working life', [`The terms: block k delivers 100 × ${F}(${R})ᵏ⁻¹ = ${N(100 * F)}(${R})ᵏ⁻¹ Wh, so a₁ = ${N(100 * F)} and r = ${R}.`, `How many: ${n} blocks before end of life (Lesson 2).`,
          `The formula: S₁₂ = ${N(100 * F)}(1 − ${R}¹²)/(1 − ${R}) = ${N(100 * F)} × ${N(r1(1 - R ** n, 5))}… ÷ ${N(r1(1 - R, 2))} ≈ ${N(Math.round(LIFE_G))} Wh ≈ ${N(kWh(LIFE_G))} kWh.`],
          `About ${N(Math.round(kWh(LIFE_G)))} kWh over ${N(100 * n)} cycles, in this fictional model. The linear model’s ${N(kWh(LIFE_L))} kWh is ${N(r1(kWh(LIFE_G) - kWh(LIFE_L)))} kWh less, because its battery is retired two blocks sooner.`),
          sim('Lifetime meter', lifetimeMeter(ctx)), notes(CEILING_NOTE), wb(ctx, 'infinite'), ctx.note('key', 'a ceiling, not a forecast', `The partial sums level off below a ceiling when |r| < 1, and the real battery stops far short of it: ${N(r1(M.share))}% of the way.`),
          Qs(ctx, ['se-geo-parts', 'se-geo-10', 'se-geo-life', 'se-converge', 'se-infinite', 'se-ceiling', 'se-which-sum', 'se-share', 'se-compare'])] })),
    act(ctx, 'cc-s-3', 'For Jo', 'What does the battery deliver?',
      writtenResponse(ctx, 'se-explain', { prompt: `In your own words for Jo: what does ${N(Math.round(kWh(LIFE_G)))} kWh mean, and why isn’t ${N(M.ceilingWh / 1000)} kWh a forecast? (Saved for your tutor and printed on your Battery Life Card.)`,
        sample: `Over the ${N(100 * n)} cycles before it drops to 80%, our model battery delivers about ${N(Math.round(kWh(LIFE_G)))} kWh. ${N(M.ceilingWh / 1000)} kWh is what the series would add up to if it kept fading by ${N(100 * (1 - R))}% forever, but real batteries are retired at about 80% and also age with time, so it’s only a ceiling.` }),
      ctx.note('key', 'careers', FACTS.career + ' The O*NET page doesn’t mention e-bike batteries.')),
    kc(ctx, 'cc-s-4', ['kc-se-1', 'kc-se-2', 'kc-se-3']),
    act(ctx, 'cc-s-5', 'Independent practice', 'New totals sheet', practiceBox()),
    badgeNote(ctx, 'lifetime')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Fleet Log
function sigmaPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'cc-g-1', 'Lesson 4 · the fleet log', 'Every total on one line', objectives(ctx, ['Expand and evaluate a sum written in Σ notation, and count its terms', 'Write the fleet’s totals in Σ notation: the term and its limits', 'Use the properties of sums (Σc = nc, Σca = cΣa, Σ(a + b) = Σa + Σb, Σk = n(n + 1)/2) to evaluate them quickly']),
      Pa(HOOKS.sigma), sigmaFigure({ lo: 1, hi: 8, term: '45k' }, { big: true, label: true }), wb(ctx, 'readSigma'), wb(ctx, 'writeSigma'),
      Qs(ctx, ['sg-expand', 'sg-value', 'sg-count', 'sg-write-term', 'sg-write-limits', 'sg-write-geo', 'sg-read-life'])),
    act(ctx, 'cc-g-2', 'Activity', 'The sigma builder',
      predict(ctx, 'factor', { prompt: `Is ${sigmaText(1, 8, '45k')} the same as 45 × ${sigmaText(1, 8, 'k')}?`, options: [{ id: 'yes', text: 'Yes', right: true }, { id: 'no', text: 'No', right: false }, { id: 'eight', text: 'Only for 8 terms', right: false }],
        reveal: () => [explain('Worked example: tonight’s recharge in Σ', ['The term: the bike that did k laps needs 45k Wh.', 'The limits: k = 1 to 8.', `The sum: ${sigmaText(1, 8, '45k')} = 45 ${sigmaText(1, 8, 'k')} = 45 × 8 × 9/2 = 45 × ${sumK(8)} = ${N(M.recharge)} Wh, the same as Lesson 3’s pairing.`],
          'One line for the fleet log.'),
          sim('Sigma builder', sigmaBuilder(ctx)), wb(ctx, 'properties'), ctx.note('key', 'less work, same total', 'The properties give the same total as adding term by term, with far less work.'),
          Qs(ctx, ['sg-constant', 'sg-prop-const', 'sg-sumk', 'sg-split', 'sg-infinite'])] })),
    kc(ctx, 'cc-g-3', ['kc-sg-1', 'kc-sg-2', 'kc-sg-3']),
    act(ctx, 'cc-g-4', 'Independent practice', 'New log sheet', practiceBox()),
    badgeNote(ctx, 'sigma')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  laps: [['cc-l-1', 'Differences and rules'], ['cc-l-2', 'Lap planner'], ['cc-l-3', 'The guide’s bike'], ['cc-l-4', 'Two readings, one rule'], ['cc-l-5', 'Knowledge check'], ['cc-l-6', 'Independent practice']],
  fade: [['cc-f-1', 'Ratios and the rule'], ['cc-f-2', 'Fade bench'], ['cc-f-3', 'Arithmetic, geometric or neither'], ['cc-f-4', 'Knowledge check'], ['cc-f-5', 'Independent practice']],
  lifetime: [['cc-s-1', 'Recharge tally'], ['cc-s-2', 'Lifetime meter'], ['cc-s-3', 'For Jo'], ['cc-s-4', 'Knowledge check'], ['cc-s-5', 'Independent practice']],
  sigma: [['cc-g-1', 'Reading and writing Σ'], ['cc-g-2', 'Sigma builder'], ['cc-g-3', 'Knowledge check'], ['cc-g-4', 'Independent practice']]
};
const WRITTEN = { 'se-explain': `What ${N(Math.round(kWh(LIFE_G)))} kWh means, and why ${N(M.ceilingWh / 1000)} kWh isn’t a forecast` };
const KINDS = questionKinds();
const PAGES = { laps: lapsPage, fade: fadePage, lifetime: lifetimePage, sigma: sigmaPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['planner', 'Lap planner'], ['fade', 'Fade bench'], ['tally', 'Recharge tally'], ['meter', 'Lifetime meter'], ['sigma', 'Sigma builder']];
const opening = () => el('div', null, openingArt(), fact(FACTS.range), el('div', { class: 'cc-notes cc-open-notes' }, [FICTION_NOTE, MODEL_NOTE, ADVICE_NOTE, CEILING_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small cc-note' }, t))));
const FINAL_BY_LESSON = [['Lesson 1', 'Lap by lap', ['f-ar-rule', 'f-ar-term', 'f-ar-recursive']], ['Lesson 2', 'Hundreds of charges', ['f-ge-ratio', 'f-ge-term', 'f-ag-type']],
  ['Lesson 3', 'Lifetime energy', ['f-se-arith', 'f-se-geo', 'f-se-inf']], ['Lesson 4', 'The fleet log', ['f-sg-read', 'f-sg-write', 'f-sg-prop']]];

export const LAB = {
  id: ID, title: 'Cycle Count', eventPrefix: 'cycle-count', rootClass: 'cyc mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Algebra 2 · Unit 8 · Sequences and Series',
    lines: ['Cycle Count:'], accent: 'The Kestrel Ridge Battery Log',
    lede: 'Count the laps. Track the fade. Add up a lifetime. Write it in Σ.',
    body: `You’re the battery technician for ${COMPANY.name}, a fictional guided e-mountain-bike tour company. ${COMPANY.manager}, the fleet manager (also fictional), wants to know how many laps a guest can ride, how much capacity a battery keeps over hundreds of charges, and how much energy it can ever deliver. Four lessons, then the ${COMPANY.card}.`,
    enter: 'Open the battery log →', back: 'Back to the battery log →',
    meta: 'Four lessons (about 2¾ hours in all) · a final with four rounds · the Battery Life Card · progress saves on this device',
    art: opening
  },
  board: { title: 'The battery log', hook: 'Four lessons, one battery. Each lesson earns a badge; all four unlock the final, Fleet Battery Certified.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your Battery Life Card', title: COMPANY.card, blurb: 'One printable page from your saved work: today’s ride, the fade, the lifetime energy, your Σ terms and your note for Jo.', hook: 'The page that goes in the fleet log.', page: ctx => [ctx.card(null, null, batteryCard(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Fleet Battery Certified', blurb: 'A new battery on your own: twelve questions, three from each lesson.',
    hook: 'Jo hands you a new battery’s log to certify. Laps, fade, lifetime energy and Σ: three questions from each lesson.',
    lockedHook: 'Complete all four lessons to unlock Fleet Battery Certified.',
    doneShort: 'Fleet Battery Certified', doneTitle: 'Fleet Battery Certified',
    doneLede: 'You counted the laps, tracked the fade, added up a lifetime and wrote it all in Σ.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next battery.`,
    page: (ctx, Fq, key) => { const { card } = ctx, Fi = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Fleet Battery Certified' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(Fi))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Battery Life Card →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', WRITTEN['se-explain'], el('p', { class: 'ls-p' }, ctx.progress.written('se-explain') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Algebra 2: Probability and Statistics.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View my Battery Life Card', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.CycleCount = { mount, VERSION };

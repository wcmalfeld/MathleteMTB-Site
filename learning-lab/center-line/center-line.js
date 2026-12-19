// Center Line: The Alignment Table (Mathlete MTB, Geometry, Unit 2: Reasoning
// and Proof). The student is the inspection tech at Fennwick Cycle Works, a
// fictional bike shop whose head mechanic, Rue Okonjo (they/them), signs off
// each frame. A frame alignment gauge's published instructions are if-then
// rules (Park Tool, quoted); the shop's ten-frame inspection log is fictional;
// a frame's left and right rear triangles should be mirror images. Four
// lessons: read the log (conjectures, counterexamples, deduction), read the
// rules (if-then, converse, inverse, contrapositive, truth values), prove what
// the numbers mean (properties, two-column and paragraph proofs), and compare
// the two sides (congruence statements, corresponding parts, CPCTC), then
// print the Inspection Report.
//
//   import { mount } from './center-line.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete, onReset })
// Events also fire on the element: center-line:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every truth value and counterexample comes from the log through the
// kit's logic.js; congruences are checked by congruence.js; numbers are exact
// fractions. Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN, roundOf } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { SHOP, FICTION_NOTE, AFFILIATION_NOTE, REPAIR_NOTE, NUMBERS_NOTE, FACTS, CAREERS, REFS, LOG, S1, RULES, S, centre, SL, HL, ANG, counters } from './logic/model.js';
import { sentence, form } from '../lesson-kit/logic.js';
import { logBench, ruleBench, statementBuilder, proofBench, mirror, frameSvg, hubSvg, notes, facts, voice, logDetails, description } from './components/labs.js';
import { openingArt, inspectionReport } from './components/report.js';
import { photo, photoCredits, PHOTO_NOTE } from './components/photos.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'center-line';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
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
// Workbench text and worked examples: △, ≅, ∠ and ≠ heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' || k === 'title' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(title, steps.map(voice), voice(meaning));
const written = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt + ' (Saved for your tutor and printed on the Unit 2 Report.)', sample: WRITTEN[id].sample });

// ================================================================ Lesson 1: The Log
function logPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'cl-l-1', 'Lesson 1 · logical reasoning', 'Logical Reasoning', objectives(ctx, ['Make a conjecture from a pattern in the shop’s log, and say why a pattern alone doesn’t prove it', 'Find the one frame that disproves a conjecture', 'Apply a rule to a reading to reach a conclusion, and spot a conclusion that doesn’t follow']),
      Pa(HOOKS.log), facts(FACTS.F1, FACTS.F3, FACTS.F4, FACTS.F5, FACTS.F8), wb(ctx, 'inductive'), logDetails(LOG.slice(0, 6), 'The log so far: frames 1–6', true), Qs(ctx, ['lr-pattern', 'lr-conj-1'])),
    act(ctx, 'cl-l-2', 'Activity', 'The log table', wb(ctx, 'counterexample'),
      predict(ctx, 'pattern', { prompt: 'Frames 1–6: every one that passed the gauge had parallel dropouts. Will frames 7–10 keep the pattern?', options: [{ id: 'yes', text: 'Yes, all four', right: false }, { id: 'break', text: 'At least one breaks it', right: true }, { id: 'tell', text: 'Can’t tell until we check', right: false }],
        reveal: () => [explain('Worked example: frame 4', ['The fact: the gauge touches the head tube and the dropout, with a 3 mm gap at the seat tube.', 'The rule: R2 (F4) says that if so, “the rear triangle is right of center and out of alignment”.', 'The conclusion (detachment): frame 4’s rear triangle is right of center.', 'The pass line, the shop’s rule (fictional): under 2 mm at either gap, adapted from Park Tool’s guide for the dropout gap (F8). 3 mm isn’t under 2 mm, so frame 4 fails.'],
          'This is deduction: the conclusion follows from the rule, whatever frames come next.'), sim('The log table', logBench(ctx)),
          ctx.note('key', 'one counterexample is enough', `Frame ${counters(LOG, 'triOK', 'parallel')[0]} passed the gauge but its dropouts weren’t parallel. Examples suggest; one counterexample disproves; a rule decides.`), Qs(ctx, ['lr-counter-1', 'lr-counter-2', 'lr-enough'])] })),
    act(ctx, 'cl-l-3', 'Activity', 'Apply a rule', wb(ctx, 'deductive'), sim('Apply a rule', ruleBench(ctx)), Qs(ctx, ['lr-detach', 'lr-detach-2', 'lr-syllogism', 'lr-invalid', 'lr-which'])),
    act(ctx, 'cl-l-4', 'For Rue', 'Why we still check the dropouts', written(ctx, 'lr-write'), ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'cl-l-5', ['kc-lr-1', 'kc-lr-2', 'kc-lr-3']),
    act(ctx, 'cl-l-6', 'Independent practice', 'New log sheets', practiceBox()),
    badgeNote(ctx, 'log')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: The Rules
function rulesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), conv = form(S1, 'converse'), inv = form(S1, 'inverse'), con = form(S1, 'contrapositive');
  const out = [
    act(ctx, 'cl-r-1', 'Lesson 2 · conditional statements', 'Conditional Statements', objectives(ctx, ['Rewrite a rule in if-then form and name its hypothesis and conclusion', 'Write the converse, inverse and contrapositive of a conditional, and join a true conditional and its true converse into a biconditional', 'Decide whether a conditional is true, and back up “false” with a counterexample']),
      Pa(HOOKS.rules), facts(FACTS.F3, FACTS.F4, FACTS.F5, FACTS.F6, FACTS.F9), notes(AFFILIATION_NOTE, REPAIR_NOTE), wb(ctx, 'ifthen'), Qs(ctx, ['cs-hyp', 'cs-ifthen-1', 'cs-ifthen-2'])),
    act(ctx, 'cl-r-2', 'Activity', 'The statement builder', wb(ctx, 'forms'),
      predict(ctx, 's1', { prompt: `S1: “${sentence(S1)}” True or false in the log?`, options: [{ id: 't', text: 'True', right: false }, { id: 'f', text: 'False', right: true }, { id: 'c', text: 'Can’t tell', right: false }],
        reveal: () => [explain('Worked example: S1 and its family', [`S1: false. Frame ${counters(LOG, 'parallel', 'passes')[0]} has parallel dropouts but fails (a 3 mm seat-tube gap).`, `The converse: “${sentence(conv)}” True: by the shop’s policy, passing needs parallel dropouts.`,
          `The inverse: “${sentence(inv)}” True.`, `The contrapositive: “${sentence(con)}” False: frame ${counters(LOG, 'parallel', 'passes')[0]} again.`], 'Parallel dropouts are needed to pass, but not enough. That’s why the shop runs both checks.'),
          sim('The statement builder', statementBuilder(ctx)), ctx.note('key', 'contrapositives agree', 'A conditional and its contrapositive are always both true or both false. A converse can differ.'),
          Qs(ctx, ['cs-converse', 'cs-inverse', 'cs-contra', 'cs-truth-s1', 'cs-truth-conv', 'cs-truth-contra', 'cs-equiv'])] })),
    act(ctx, 'cl-r-3', 'Activity', 'Both ways', wb(ctx, 'truth'), facts(FACTS.F10), Qs(ctx, ['cs-r5-conv', 'cs-bicond', 'cs-bicond-def'])),
    act(ctx, 'cl-r-4', 'For the report', 'R2 the other way round', written(ctx, 'cs-write')),
    kc(ctx, 'cl-r-5', ['kc-cs-1', 'kc-cs-2', 'kc-cs-3']),
    act(ctx, 'cl-r-6', 'Independent practice', 'New rule sheets', practiceBox()),
    badgeNote(ctx, 'rules')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: The Proof
function proofPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'cl-p-1', 'Lesson 3 · geometric proofs', 'Geometric Proofs', objectives(ctx, ['Name the property of equality or congruence that justifies a step', 'Complete a two-column proof with a reason for every statement', 'Write the same argument as a paragraph proof, and tell a valid one from one that assumes what it proves']),
      Pa(HOOKS.proof), facts(FACTS.F11, FACTS.F12), el('figure', { class: 'cl-fig' }, hubSvg(135), el('figcaption', { class: 'ls-small' }, 'A 135 mm hub between the dropout faces L and R, and the center line through its midpoint M. Not to scale.')), notes(NUMBERS_NOTE),
      wb(ctx, 'properties'), Qs(ctx, ['gp-prop-1', 'gp-prop-2', 'gp-prop-3', 'gp-prop-4'])),
    act(ctx, 'cl-p-2', 'Activity', 'The proof bench', wb(ctx, 'twoColumn'),
      predict(ctx, 'hub', { prompt: 'The hub is 135 mm between the dropout faces. How far is each face from the bike’s center line?', options: [{ id: '135', text: '135 mm', right: false }, { id: 'half', text: `${S(centre(135))} mm`, right: true }, { id: '270', text: '270 mm', right: false }, { id: 'dep', text: 'It depends on the frame', right: false }],
        reveal: () => [explain('Worked example: the half-hub proof', ['Given: LR = 135 mm; M is the midpoint of LR. Prove: LM = ' + S(centre(135)) + ' mm.', '1. M is the midpoint of LR (Given)', '2. LM = MR (Definition of midpoint)', '3. LM + MR = LR (Segment Addition Postulate)', '4. LM + LM = LR (Substitution Property, 2 into 3)', '5. LR = 135 (Given)', '6. 2·LM = 135 (Substitution Property, 5 into 4, and combining like terms)', `7. LM = ${S(centre(135))} (Division Property of Equality)`],
          'This is Chainline Concepts’ rule (F11: “dividing by two defines the mid plane”), proved rather than quoted.'), sim('The proof bench', proofBench(ctx)), ctx.note('key', 'a reason for every step', 'The reasons chain from the givens to the goal, and no step uses the goal before it’s proved.'),
          Qs(ctx, ['gp-mid', 'gp-mid-148', 'gp-proof-1', 'gp-solve', 'gp-solve-why', 'gp-proof-2'])] })),
    act(ctx, 'cl-p-3', 'Activity', 'Where the center line runs', photo('jig'), wb(ctx, 'paragraph'),
      el('figure', { class: 'cl-fig' }, frameSvg({ axle: true, label: 'The rear triangle from above, not to scale: S and H are each equidistant from L and R, so line HS is the perpendicular bisector of LR, through its midpoint M.' }), el('figcaption', { class: 'ls-small' }, 'S and H are each the same distance from L as from R, so both lie on the perpendicular bisector of LR. Not to scale.')),
      Qs(ctx, ['gp-proof-3', 'gp-para-valid']), written(ctx, 'gp-para')),
    kc(ctx, 'cl-p-4', ['kc-gp-1', 'kc-gp-2', 'kc-gp-3']),
    act(ctx, 'cl-p-5', 'Independent practice', 'New hubs', practiceBox()),
    badgeNote(ctx, 'proof')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Mirror
function mirrorPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'cl-m-1', 'Lesson 4 · congruence statements', 'Congruence Statements', objectives(ctx, ['Write a congruence statement with the vertices in matching order', 'Name the side or angle that corresponds to a given one', 'Use CPCTC in a proof and to find a missing measure']),
      Pa(HOOKS.mirror), photo('frame'), facts(FACTS.F7), wb(ctx, 'congruence'), Qs(ctx, ['cg-write', 'cg-write-2'])),
    act(ctx, 'cl-m-2', 'Activity', 'The mirror', wb(ctx, 'cpctc'),
      predict(ctx, 'mirror', { prompt: `On the left the stay meets the dropout at ${ANG.L}°. What will the matching angle on the right be?`, options: [{ id: 'same', text: `${ANG.L}°`, right: true }, { id: 'supp', text: `${180 - ANG.L}°`, right: false }, { id: 'tell', text: 'Can’t tell', right: false }, { id: 'sum', text: `180° − ${ANG.L}° − ${ANG.H}°`, right: false }],
        reveal: () => [explain('Worked example: the left and right stays', ['Given: △HSL ≅ △HSR (the gauge’s reading). Prove: SL ≅ SR and ∠HLS ≅ ∠HRS.', '1. △HSL ≅ △HSR (Given)', '2. SL ≅ SR (CPCTC)', '3. ∠HLS ≅ ∠HRS (CPCTC)', `With numbers: SL = ${SL} mm, so SR = ${SL} mm. ∠HLS = ${ANG.L}°, so ∠HRS = ${ANG.L}°.`],
          'The two stays are the same length and meet their dropouts at the same angle: the mirror image the gauge looks for.'), sim('The mirror', mirror(ctx)),
          ctx.note('key', 'the letter order is the matching', 'CPCTC comes after the congruence: here the gauge gives it (proving triangles congruent is Unit 3).'),
          Qs(ctx, ['cg-part-side', 'cg-part-angle', 'cg-part-from-statement', 'cg-shared', 'cg-cpctc-val', 'cg-cpctc-alg', 'cg-cpctc-angle', 'cg-cpctc-len'])] })),
    act(ctx, 'cl-m-3', 'For the report', 'The mirror, proved', Qs(ctx, ['cg-proof', 'cg-not-cpctc']), written(ctx, 'cg-para')),
    kc(ctx, 'cl-m-4', ['kc-cg-1', 'kc-cg-2', 'kc-cg-3']),
    act(ctx, 'cl-m-5', 'Independent practice', 'New frames', practiceBox()),
    badgeNote(ctx, 'mirror')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  log: [['cl-l-1', 'The log'], ['cl-l-2', 'The log table'], ['cl-l-3', 'Apply a rule'], ['cl-l-4', 'For Rue'], ['cl-l-5', 'Knowledge check'], ['cl-l-6', 'Independent practice']],
  rules: [['cl-r-1', 'The rules'], ['cl-r-2', 'Statement builder'], ['cl-r-3', 'Both ways'], ['cl-r-4', 'For the report'], ['cl-r-5', 'Knowledge check'], ['cl-r-6', 'Independent practice']],
  proof: [['cl-p-1', 'Properties'], ['cl-p-2', 'Proof bench'], ['cl-p-3', 'Where the center line runs'], ['cl-p-4', 'Knowledge check'], ['cl-p-5', 'Independent practice']],
  mirror: [['cl-m-1', 'Congruence statements'], ['cl-m-2', 'The mirror'], ['cl-m-3', 'For the report'], ['cl-m-4', 'Knowledge check'], ['cl-m-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  log: 'Rue drops a clipboard on the table: “Six frames this week, and every one that passed the gauge had straight dropouts. Can we stop checking dropouts?” Four more frames are waiting.',
  rules: 'Rue points at the gauge’s instruction sheet: “Three sentences. Every one is an if-then. Read them like a mathematician and you’ll know exactly what each reading means, and what it doesn’t.”',
  proof: 'A customer asks why the shop measures from the middle of the hub. Rue: “Because the bike’s center line is exactly half the hub width from each dropout. Don’t tell them, prove it.”',
  mirror: 'The gauge compares the left side with the right (F7). Rue: “If the two rear triangles are the same triangle, every part on the left has a matching part on the right. Write down which goes with which, and the report writes itself.”'
};
const PAGES = { log: logPage, rules: rulesPage, proof: proofPage, mirror: mirrorPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['logBench', 'Log table'], ['ruleBench', 'Apply a rule'], ['builder', 'Statement builder'], ['bench', 'Proof bench'], ['mirror', 'Mirror']];
const opening = () => el('div', null, openingArt(), el('div', { class: 'cl-notes cl-open-notes' }, [FICTION_NOTE, AFFILIATION_NOTE, REPAIR_NOTE, NUMBERS_NOTE].map(t => el('p', { class: 'ls-small cl-note' }, voice(t)))));
const FINAL_BY_LESSON = [['Lesson 1', 'Logical Reasoning', ['f-lr-conj', 'f-lr-counter', 'f-lr-deduce']], ['Lesson 2', 'Conditional Statements', ['f-cs-ifthen', 'f-cs-form', 'f-cs-truth']],
  ['Lesson 3', 'Geometric Proofs', ['f-gp-mid', 'f-gp-reason', 'f-gp-solve']], ['Lesson 4', 'Congruence Statements', ['f-cg-write', 'f-cg-part', 'f-cg-cpctc']]];
// Questions about frames carry their log (def.log): it's shown one tap away under the prompt (B5).
const withLog = def => (def && def.log && !def.figure ? { ...def, figure: () => logDetails(def.log) } : def);

export const LAB = {
  id: ID, title: 'Reasoning and Proof', eventPrefix: 'center-line', rootClass: 'cl mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 2 · Reasoning and Proof',
    lines: ['Reasoning and Proof:'], accent: 'The Alignment Table',
    lede: 'Read the log. Read the rules. Prove the center. Match the mirror.',
    body: `You’re the ${SHOP.role} at ${SHOP.name}, a fictional bike shop with a frame-inspection table. Frames come in after a crash, a knock in shipping or a trade-in, and ${SHOP.mechanic}, the head mechanic, asks the same question each time: are the left and right sides of the rear triangle the same, and how do you know? Four lessons take you from the shop’s log to a proof, and you finish with an ${SHOP.report}.`,
    enter: 'Open the inspection table →', back: 'Back to the table →',
    meta: 'Four lessons (about 2.5 hours with the final and the report) · a final with four rounds · the Unit 2 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The inspection table', hook: 'Four lessons, one frame and its log. Each lesson earns a badge; all four unlock the Unit 2 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE + ' ' + PHOTO_NOTE, refs: REFS, credits: photoCredits() },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 2 Report', blurb: 'One printable page from your saved work: a frame’s reading and verdict, the rule and its contrapositive, the half-hub proof, the mirror and your paragraph proof, with the sources and disclaimers.', hook: 'The page Rue signs off.', page: ctx => [ctx.card(null, null, inspectionReport(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 2 Final', blurb: 'A new batch from the inspection table on your own: twelve questions, three from each lesson. No calculator: every answer can be found by hand.',
    hook: 'Rue hands over a new batch: five frames in a new log, new rules and a new pair of triangles. Three questions from each lesson.',
    lockedHook: 'Complete all four lessons to unlock the Unit 2 Final.',
    doneShort: 'Unit 2 Final', doneTitle: 'Unit 2 Final passed',
    doneLede: 'You read the log, turned the gauge’s rules every way round, proved where the center line runs and matched the two sides part for part.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next batch.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 2 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), logDetails(Fq.round.frames, `Round ${Fq.round.id}: this round’s log (frames 1–5, fictional)`, true),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 2 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'Your written answers', ...Object.entries(WRITTEN).map(([k, v]) => el('div', null, el('p', { class: 'ls-kicker' }, v.label), el('p', { class: 'ls-p cl-written' }, ctx.progress.written(k) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Triangles, where you prove triangles congruent.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the Unit 2 Final', buttons: { view: ['View the Unit 2 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: def => withLog(T2.hints ? def : { ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.CenterLine = { mount, VERSION };

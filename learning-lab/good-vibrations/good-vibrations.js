// Good Vibrations (Mathlete MTB, Physics, Unit 10: Oscillations, Waves, and
// Sound). A test day at Halden Test Works (fictional): the student is the test
// technician; Noor Castell (fictional; they/them), the test engineer, asks the
// questions; Teo (fictional; he/him) rides. Four lessons (the fork's bounce,
// the bumps, the spoke's note, the freehub's buzz), then the Test Sheet.
//
//   import { mount } from './good-vibrations.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: good-vibrations:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js (through the kit's waves.js); forces,
// spring rates, lengths, times, frequencies, energies, speeds and
// accelerations are typed with their units (lesson-kit/quantity.js);
// percentages, decibels, node counts and ratios are plain numbers. Works with
// no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { STORY, SETUP_NOTE, MECHANIC_NOTE, RIDING_NOTE, SOUND_NOTE, TEAM_NOTE, TRUING_NOTE, DISCLAIMERS, SPRING_FACT, SHM_FACT, ENERGY_FACT, SAG_FACT, DAMP_FACT, RESONANCE_FACT, STUDY_FACT,
  WAVE_FACT, STANDING_FACT, SPOKE_FACT, SOUND_FACT, HUB_FACT, DB_FACT, DOPPLER_FACT, CAREERS, REFS, MAKER_REFS, WORKED, V_SOUND,
  springForce, period, frequency, springEnergy, drivingFrequency, resonanceSpeed, energyAfterCycles, waveSpeed, stringWaveSpeed, harmonicFrequency, harmonicWavelength, decibels, dopplerSource, N, N1, N2, C0, Q as qt, sci } from './logic/model.js';
import { bounceBench, bumpBench, spokeBench, freehubBench, passBench, notes, voice } from './components/labs.js';
import { openingArt, testSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'good-vibrations';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length} questions on this lesson. Type each answer with its unit unless it asks for a plain number. Hints are there if you need them.`), Qs(ctx, ids));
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
const facts = t => el('p', { class: 'ls-small gv-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers and units', 'Forces, spring rates, lengths, times, frequencies, energies and speeds take their unit, like 240 N, 12,000 N/m, 20 mm, 0.314 s, 3.18 Hz, 2.4 J or 220 m/s; any unit of the right kind works (12 N/mm, 2.0 cm, 314 ms). Percentages, decibels, node counts and ratios are plain numbers: the box names the unit. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
const T = STORY.first;

// ================================================================ Lesson 1: Bounce
function bouncePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L1;
  const out = [
    act(ctx, 'gv-bn-1', 'Lesson 1 · springs and simple harmonic motion', 'Springs and Simple Harmonic Motion', objectives(ctx, ['Explain the restoring force, F = −kx, and use it with x in metres', 'Find a spring rate and the sag under a load', 'Find the period and frequency of a bounce', 'Read position, velocity and acceleration graphs', 'Track the energy between the spring and the motion']),
      Pa(HOOKS.bounce), facts(SPRING_FACT), units(ctx), wb(ctx, 'hooke'),
      explain('Worked example: different numbers', [`A ${C0(W.force.k)} N/m spring squashed 20 mm = ${N(W.force.x)} m.`, `F = ${C0(W.force.k)} × ${N(W.force.x)} = ${qt(Math.abs(springForce(W.force.k, W.force.x)), 'N')}, pushing back.`], 'Metres first, then multiply.'),
      Qs(ctx, ['bn-restore', 'bn-force', 'bn-sign'])),
    act(ctx, 'gv-bn-2', 'Activity', 'Spring rate and sag', wb(ctx, 'sag'), facts(SAG_FACT), notes(SETUP_NOTE, MECHANIC_NOTE),
      Qs(ctx, ['bn-k', 'bn-sag-mm', 'bn-sag-pct'])),
    act(ctx, 'gv-bn-3', 'Activity', 'The bounce bench', facts(SHM_FACT), wb(ctx, 'period'),
      predict(ctx, 'push-deeper', { prompt: `${T} pushes the bars down twice as far before letting go. Each bounce now takes…`,
        options: opts([['twice', 'Twice as long'], ['same', 'The same time', true], ['half', 'Half as long']]),
        reveal: () => [sim('Bounce bench', bounceBench(ctx)),
          ctx.note('key', 'the push isn’t in the formula', 'T = 2π√(m/k) has no amplitude in it. A deeper push makes taller traces with the same spacing. Only the mass and the spring change the rhythm, and only through a square root.'),
          explain('Worked example: a period', [`${W.period.m} kg on ${C0(W.period.k)} N/m: T = 2π√(${W.period.m} ÷ ${C0(W.period.k)}) = 2π × ${N(Math.sqrt(W.period.m / W.period.k))} = ${qt(period(W.period.m, W.period.k), 's')}.`, `f = 1 ÷ T = ${qt(frequency(W.period.m, W.period.k), 'Hz')}.`], 'The square root, then 2π.'),
          Qs(ctx, ['bn-period', 'bn-freq', 'bn-amp', 'bn-heavier'])] })),
    act(ctx, 'gv-bn-4', 'Activity', 'Graphs and energy', wb(ctx, 'graphs'), Qs(ctx, ['bn-x-t', 'bn-graph-v', 'bn-graph-a', 'bn-amax']),
      facts(ENERGY_FACT), wb(ctx, 'energy'),
      explain('Worked example: stored energy', [`The ${C0(W.energy.k)} N/m spring squashed ${N(W.energy.x)} m.`, `½ × ${C0(W.energy.k)} × ${N(W.energy.x)}² = ${qt(springEnergy(W.energy.k, W.energy.x), 'J')}.`], 'Square the squash, then halve.'),
      Qs(ctx, ['bn-energy', 'bn-vmax', 'bn-ke-mid']), write(ctx, 'bn-write')),
    kc(ctx, 'gv-bn-5', ['kc-bn-1', 'kc-bn-2', 'kc-bn-3', 'kc-bn-4']),
    act(ctx, 'gv-bn-6', 'Independent practice', 'Rhythm table', practiceBox()),
    badgeNote(ctx, 'bounce')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Bump Run
function bumpsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L2;
  const out = [
    act(ctx, 'gv-bm-1', 'Lesson 2 · damping and resonance', 'Damping and Resonance', objectives(ctx, ['Explain what damping does, and track the energy and amplitude left after each cycle', 'Tell underdamped, critically damped and overdamped motion apart', 'Find how often evenly spaced bumps push the fork', 'Predict the speed where the bumps match the fork, and how damping and stiffness change it']),
      Pa(HOOKS.bumps), facts(STUDY_FACT), units(ctx), facts(DAMP_FACT), wb(ctx, 'damping'), Qs(ctx, ['bm-damp-what', 'bm-no-damp']),
      explain('Worked example: a different damper', [`${N1(W.damp.E)} J, keeping ${Math.round(W.damp.keep * 100)}% each cycle, after ${W.damp.n} cycles.`, `${N1(W.damp.E)} × ${W.damp.keep.toFixed(2)}² = ${qt(energyAfterCycles(W.damp.E, W.damp.keep, W.damp.n), 'J')}.`], 'One factor per cycle: multiply, don’t subtract.'),
      Qs(ctx, ['bm-energy-left', 'bm-amp-left'])),
    act(ctx, 'gv-bm-2', 'Activity', 'Three kinds of damping', wb(ctx, 'dampTypes'), Qs(ctx, ['bm-type-under', 'bm-type-crit', 'bm-type-over'])),
    act(ctx, 'gv-bm-3', 'Activity', 'The bump bench', wb(ctx, 'driving'),
      explain('Worked example: the bumps’ rhythm', [`Bumps ${N1(W.drive.d)} m apart at ${N1(W.drive.v)} m/s.`, `${N1(W.drive.v)} ÷ ${N1(W.drive.d)} = ${qt(drivingFrequency(W.drive.v, W.drive.d), 'Hz')}.`], 'Speed over spacing: bumps per second.'),
      Qs(ctx, ['bm-drive', 'bm-drive-cm', 'bm-gap-time']), facts(RESONANCE_FACT), wb(ctx, 'resonance'), notes(RIDING_NOTE),
      predict(ctx, 'worst-speed', { prompt: 'The same bumps, 1.0 m apart. Which speed shakes the fork hardest?',
        options: opts([['1', '1.0 m/s'], ['2.5', '2.5 m/s', true], ['5', '5.0 m/s'], ['10', '10 m/s']]),
        reveal: () => [sim('Bump bench', bumpBench(ctx)),
          ctx.note('key', 'the bumps match the fork', 'The fork bounces on its own about two and a half times a second. At 2.5 m/s over 1.0 m bumps, the bumps arrive just as often, so each one pushes at the right moment and the bounce builds. Faster isn’t worse: it’s the match that matters.'),
          explain('Worked example: a resonance speed', [`A fork at ${N1(W.res.f)} Hz over bumps ${N(W.res.d)} m apart.`, `v = ${N1(W.res.f)} × ${N(W.res.d)} = ${qt(resonanceSpeed(W.res.f, W.res.d), 'm/s')}.`], 'Natural frequency times spacing.'),
          Qs(ctx, ['bm-res-speed', 'bm-res-which', 'bm-res-spacing', 'bm-res-damp', 'bm-res-stiffer'])] }),
      write(ctx, 'bm-write')),
    kc(ctx, 'gv-bm-4', ['kc-bm-1', 'kc-bm-2', 'kc-bm-3', 'kc-bm-4']),
    act(ctx, 'gv-bm-5', 'Independent practice', 'Bump table', practiceBox()),
    badgeNote(ctx, 'bumps')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Spoke Song
function spokesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L3, vS = stringWaveSpeed(W.string.T, W.string.mu);
  const out = [
    act(ctx, 'gv-sw-1', 'Lesson 3 · wave properties', 'Wave Properties', objectives(ctx, ['Name a wave’s wavelength, amplitude, frequency and period', 'Use v = fλ, and the speed on a string, v = √(T ÷ μ)', 'Tell transverse and longitudinal waves apart', 'Add waves where they meet', 'Find a spoke’s standing waves and their notes']),
      Pa(HOOKS.spokes), facts(WAVE_FACT), units(ctx), wb(ctx, 'waveWords'), Qs(ctx, ['sw-parts', 'sw-amp', 'sw-period']), wb(ctx, 'waveTypes'), Qs(ctx, ['sw-type-spoke', 'sw-type-sound'])),
    act(ctx, 'gv-sw-2', 'Activity', 'Wave speed', wb(ctx, 'waveSpeed'),
      explain('Worked example: v = fλ', [`${W.wave.f} Hz with λ = ${N2(W.wave.lambda)} m.`, `v = ${W.wave.f} × ${N2(W.wave.lambda)} = ${qt(waveSpeed(W.wave.f, W.wave.lambda), 'm/s')}.`], 'Waves per second times the length of each.'),
      explain('Worked example: the speed on a string', [`${W.string.T} N on ${W.string.mu.toFixed(4)} kg/m.`, `v = √(${W.string.T} ÷ ${W.string.mu.toFixed(4)}) = √(${C0(W.string.T / W.string.mu)}) = ${qt(vS, 'm/s')}.`], 'Divide, then the square root.'),
      Qs(ctx, ['sw-speed', 'sw-string-v'])),
    act(ctx, 'gv-sw-3', 'Activity', 'The spoke bench', facts(STANDING_FACT), facts(SPOKE_FACT), wb(ctx, 'standing'), notes(TRUING_NOTE, MECHANIC_NOTE),
      predict(ctx, 'four-tight', { prompt: `${T} makes the spoke four times as tight. Its note goes…`,
        options: opts([['four', 'Four times as high'], ['twice', 'Twice as high', true], ['same', 'The same']]),
        reveal: () => [sim('Spoke bench', spokeBench(ctx)),
          ctx.note('key', 'the note follows the square root', 'v = √(T ÷ μ), and f₁ = v ÷ 2L. Four times the tension only doubles v, so the note goes up one octave: twice the frequency.'),
          explain('Worked example: a standing wave', [`${N2(W.standing.L)} m long, v = ${W.standing.v} m/s: λ₁ = 2 × ${N2(W.standing.L)} = ${N2(harmonicWavelength(1, W.standing.L))} m.`, `f₁ = ${W.standing.v} ÷ ${N2(harmonicWavelength(1, W.standing.L))} = ${qt(harmonicFrequency(1, W.standing.v, W.standing.L), 'Hz')}.`], 'Half a wavelength fits between the ends.'),
          Qs(ctx, ['sw-lambda1', 'sw-f1', 'sw-f3', 'sw-nodes', 'sw-tight'])] })),
    act(ctx, 'gv-sw-4', 'Activity', 'Interference', wb(ctx, 'interference'), Qs(ctx, ['sw-con', 'sw-des', 'sw-cancel']), write(ctx, 'sw-write')),
    kc(ctx, 'gv-sw-5', ['kc-sw-1', 'kc-sw-2', 'kc-sw-3', 'kc-sw-4']),
    act(ctx, 'gv-sw-6', 'Independent practice', 'Spoke table', practiceBox()),
    badgeNote(ctx, 'spokes')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Freehub
const careers = () => el('div', { class: 'gv-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'O*NET OnLine (opens in a new tab)')))));
function buzzPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L4;
  const out = [
    act(ctx, 'gv-fh-1', 'Lesson 4 · sound', 'Sound', objectives(ctx, ['Describe sound as a longitudinal pressure wave, and find its wavelength', 'Find a buzz’s pitch from clicks per second', 'Use the decibel scale, β = 10 log₁₀(I ÷ I₀)', 'Explain and calculate the Doppler shift as a rider passes']),
      Pa(HOOKS.buzz), facts(SOUND_FACT), units(ctx), wb(ctx, 'sound'),
      explain('Worked example: a wavelength', [`A ${W.lambda.f} Hz tone in ${V_SOUND} m/s air.`, `λ = ${V_SOUND} ÷ ${W.lambda.f} = ${qt(V_SOUND / W.lambda.f, 'm')}.`], 'Speed over frequency.'),
      Qs(ctx, ['fh-long', 'fh-vacuum', 'fh-lambda'])),
    act(ctx, 'gv-fh-2', 'Activity', 'The freehub bench', facts(HUB_FACT), wb(ctx, 'clicks'),
      explain('Worked example: clicks', [`${W.clicks.points} points at ${N1(W.clicks.rev)} turns per second.`, `${W.clicks.points} × ${N1(W.clicks.rev)} = ${qt(W.clicks.points * W.clicks.rev, 'Hz')}.`], 'One click per point, every turn.'),
      sim('Freehub bench', freehubBench(ctx)), Qs(ctx, ['fh-angle', 'fh-revs', 'fh-clicks', 'fh-clicks-36', 'fh-pitch', 'fh-faster'])),
    act(ctx, 'gv-fh-3', 'Activity', 'Decibels', facts(DB_FACT), wb(ctx, 'decibels'), notes(SOUND_NOTE),
      explain('Worked example: a level', [`I = ${sci(W.db.I)} W/m².`, `β = 10 log₁₀(${sci(W.db.I)} ÷ 10⁻¹²) = 10 log₁₀(10⁴) = ${N(decibels(W.db.I))} dB.`], 'Divide by I₀, take the log, times 10.'),
      Qs(ctx, ['fh-db', 'fh-db-two', 'fh-db-ten', 'fh-db-ratio'])),
    act(ctx, 'gv-fh-4', 'Activity', 'The pass bench', facts(DOPPLER_FACT), wb(ctx, 'doppler'),
      predict(ctx, 'pass-pitch', { prompt: `${STORY.rider} coasts toward you and past. The buzz you hear is…`,
        options: opts([['same', 'The same all the way'], ['high-low', 'Higher as he comes, lower as he goes', true], ['low-high', 'Lower as he comes, higher as he goes']]),
        reveal: () => [sim('Pass bench', passBench(ctx)),
          ctx.note('key', 'bunched ahead, spread behind', 'Coming toward you, each wavefront starts a little closer than the last, so they arrive more often: a higher pitch. Going away, they spread out: lower. Teo, riding with the hub, hears no change.'),
          explain('Worked example: OpenStax’s horn (F12)', [`A ${W.dop.f} Hz horn at ${N1(W.dop.vs)} m/s, sound at ${W.dop.vw} m/s.`, `Coming: ${W.dop.f} × ${W.dop.vw} ÷ (${W.dop.vw} − ${N1(W.dop.vs)}) = ${qt(dopplerSource(W.dop.f, W.dop.vs, true, W.dop.vw), 'Hz')}. Going: ÷ (${W.dop.vw} + ${N1(W.dop.vs)}) = ${qt(dopplerSource(W.dop.f, W.dop.vs, false, W.dop.vw), 'Hz')}.`], 'Minus coming, plus going.'),
          Qs(ctx, ['fh-dop-app', 'fh-dop-rec', 'fh-dop-why', 'fh-dop-rider'])] }),
      write(ctx, 'fh-write')),
    kc(ctx, 'gv-fh-5', ['kc-fh-1', 'kc-fh-2', 'kc-fh-3', 'kc-fh-4']),
    act(ctx, 'gv-fh-6', 'Independent practice', 'Buzz table', practiceBox()),
    badgeNote(ctx, 'buzz'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  bounce: [['gv-bn-1', 'Springs and Simple Harmonic Motion'], ['gv-bn-2', 'Spring rate and sag'], ['gv-bn-3', 'Bounce bench'], ['gv-bn-4', 'Graphs and energy'], ['gv-bn-5', 'Knowledge check'], ['gv-bn-6', 'Independent practice']],
  bumps: [['gv-bm-1', 'Damping and Resonance'], ['gv-bm-2', 'Three kinds of damping'], ['gv-bm-3', 'Bump bench'], ['gv-bm-4', 'Knowledge check'], ['gv-bm-5', 'Independent practice']],
  spokes: [['gv-sw-1', 'Wave Properties'], ['gv-sw-2', 'Wave speed'], ['gv-sw-3', 'Spoke bench'], ['gv-sw-4', 'Interference'], ['gv-sw-5', 'Knowledge check'], ['gv-sw-6', 'Independent practice']],
  buzz: [['gv-fh-1', 'Sound'], ['gv-fh-2', 'Freehub bench'], ['gv-fh-3', 'Decibels'], ['gv-fh-4', 'Pass bench'], ['gv-fh-5', 'Knowledge check'], ['gv-fh-6', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6).
const HOOKS = {
  bounce: `${T} pushes down on the bike’s bars and lets go. The front end rises, overshoots, dips and settles. “Every fork has its own rhythm. Before ${STORY.rider} rides, I want to know how far it sinks, and how fast it bounces.”`,
  bumps: `${T} shows a study: researchers strapped accelerometers to a mountain bike and its rider and recorded 128 times a second around a cross-country lap. The shaking was different at every spot they measured (F13). “So bumps shake a bike. But ${STORY.rider} says one stretch of evenly spaced bumps feels awful at one speed and fine at another. Why?”`,
  spokes: `${T} plucks a spoke and it rings. “Mechanics have listened to spokes for a long time. A tighter spoke rings higher (F16). But why does a piece of steel wire make a note at all?”`,
  buzz: `${STORY.rider} coasts past the test bench and the rear wheel buzzes. “That’s the pawls,” says ${T}, “the characteristic clicking sound (F19). Faster, and the buzz goes up. And when ${STORY.rider} rides past us, it changes again. Let’s put numbers on all of it.”`
};
const PAGES = { bounce: bouncePage, bumps: bumpsPage, spokes: spokesPage, buzz: buzzPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['bounce', 'Bounce bench'], ['bumps', 'Bump bench'], ['spokes', 'Spoke bench'], ['buzz', 'Freehub bench'], ['pass', 'Pass bench']];
const opening = () => el('div', null, openingArt(), notes(SETUP_NOTE, TEAM_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Springs and Simple Harmonic Motion'], ['Lesson 2', 'Damping and Resonance'], ['Lesson 3', 'Wave Properties'], ['Lesson 4', 'Sound']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);
// The report's "needing more practice" list names a final item by its lesson and idea, not its id.
const FINAL_LABELS = Object.fromEntries(FINAL_IDS.map(id => [id, { prompt: `${STORY.final}, ${FINAL_BY_LESSON[FINAL_LESSON[id] - 1][0]} (${FINAL_BY_LESSON[FINAL_LESSON[id] - 1][1]}): ${finalQuestions(1)[id].ideas.map(i => IDEAS[i] || i).join(', ')}` }]));

export const LAB = {
  id: ID, title: 'Oscillations, Waves, and Sound', eventPrefix: 'good-vibrations', rootClass: 'gv mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 10 · Oscillations, Waves, and Sound',
    lines: ['Oscillations,'], accent: 'Waves, and Sound',
    lede: 'Bounce the fork. Hit the bumps. Pluck the spoke. Hear the hub.',
    body: `You’re the test technician at ${STORY.team} for a test day: one bike on the bench before it’s signed off. ${STORY.engineer}, the test engineer, wants to know how it moves: how far the fork sinks, how fast it bounces, which bumps set it off, and what the wheel sounds like. ${STORY.rider} rides. Four lessons, from a spring to the Doppler effect, and you finish with the ${STORY.report}.`,
    enter: 'Open the test bench →', back: 'Back to the test bench →',
    meta: 'Four lessons (about 3 hours with the final and the Unit 10 Report) · a final with four rounds · the Unit 10 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The test bench', hook: 'Four lessons, one bike. Each lesson earns a badge; all four unlock the Unit 10 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: `${TEAM_NOTE} Also cited, not linked so that no brand is named: ${MAKER_REFS[0]}.`, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: STORY.report, blurb: 'One printable page from your saved work: the fork, the bumps, the wheel, the sound, and your notes.', hook: `The sheet ${T} files before ${STORY.rider} rides.`, page: ctx => [ctx.card(null, null, testSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: STORY.final, blurb: 'A new bike on your own: twelve questions across the four lessons. Forces, times, frequencies, energies and speeds need their unit; decibels are a plain number.',
    hook: `${T} hands over a new set of numbers. Springs, bumps, spokes and sound: twelve questions, three from each lesson. Three significant figures where it isn’t exact.`,
    lockedHook: `Complete all four lessons to unlock the ${STORY.final}.`,
    doneShort: STORY.final, doneTitle: STORY.final,
    doneLede: 'You bounced the fork, found the bumps’ resonance, tuned the spoke and tracked the buzz past the bench.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: STORY.final }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(SETUP_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F), k === 'Lesson 2' ? notes(RIDING_NOTE) : k === 'Lesson 4' ? notes(SOUND_NOTE) : null)),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${STORY.report} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The technician’s notes', Object.entries(WRITTEN).map(([id, w]) => [w.label, ctx.progress.written(id)])
      .map(([label, text]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, label)), el('p', { class: 'ls-p gv-written' }, text || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: { ...QUESTIONS, ...FINAL_LABELS }, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Unit 11.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: [`View the ${STORY.report}`, '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.GoodVibrations = { mount, VERSION };

// End of Line (Mathlete MTB, Physics, Unit 11: Electricity and Magnetism). Tarnwell Cycles (fictional) is building
// its first e-MTB, the T-36 (fictional). The student is the line's electrical test engineer; Dele Okoro (fictional;
// they/them), the line lead, walks them down the line, station by station: the paint booth (charge and fields), the
// harness (current and resistance), the pack room (series and parallel), the power budget (power and energy), the
// motor bench (magnetism, motors and generators) and the radio check (electromagnetic waves). Each lesson is named
// for its topic (plain names, owner 2026-12-18); then the Unit 11 Final and the Unit 11 Report, with an optional
// Engineer bench in every lesson and an optional Engineer challenge on the T-36 XL.
//
//   import { mount } from './end-of-line.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: end-of-line:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its own route, so the six Physics topic
// pages open their own lesson) with its levels (Explore, Apply, Engineer), and shares the Algebra 1 workbench,
// prediction-first steps, tutor panel and report. Every number comes from logic/model.js, computed with the kit's
// electric.js; answers are typed with their units (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS,
  LEVEL_NAMES, WRITTEN, LEVELS, ENGINEER, CHALLENGE_IDS, ENGINEER_MINUTES, TOPIC_TITLES, GATES } from './logic/questions.js';
import { WORKBENCH, PREFIX_CARD } from './logic/workbench.js';
import { waitingFor } from './logic/unlock.js';
import { TITLE, STORY, FICTION_NOTE, BATTERY_NOTE, LIMIT_NOTE, GUN_NOTE, MODEL_NOTE, DISCLAIMERS, FACTS, REFS, CAREERS, LEAVES_OUT, XL, M_XL, CELL, PACK, PEAK_W, RATED_W, DESCENT, WH_PER_KM, N } from './logic/model.js';
import { paintBench, harnessBench, viTester, packBuilder, networkBoard, powerBoard, cableBench, wheelBench, motorBench, coilBench, descentBoard, spectrumStrip, radioCheck, xlTable, notes, voice } from './components/labs.js';
import { openingArt, bikeArt, unitReport } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'end-of-line';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
const shortPrompt = id => { const p = String((QUESTIONS[id] || {}).prompt || id).replace(/\s*\(three significant figures\)$/, ''); return p.length > 80 ? p.slice(0, 77).replace(/\s+\S*$/, '') + '…' : p; };
// A question or written answer whose prompt uses another item's answer waits for that item (GATES, B7 #7). The wait
// note redraws after every answer; the question itself is built once, so typing in it never loses focus.
function gate(ctx, id, make) {
  const holder = el('div'); let made = false;
  const wait = ctx.live(() => {
    const w = waitingFor(ctx.progress, id);
    if (!w.length) { if (!made) { made = true; holder.append(make()); } return null; }
    return el('p', { class: 'ls-small eol-wait' }, el('b', null, 'Next question: '), `it uses your answer${w.length > 1 ? 's' : ''} to ${w.map(x => '“' + shortPrompt(x) + '”').join(' and ')}. Answer ${w.length > 1 ? 'those' : 'that'} first (or show ${w.length > 1 ? 'their solutions' : 'its solution'}).`);
  });
  return el('div', { class: 'eol-gated' }, wait, holder);
}
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id], make = () => ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
  return !o.def && GATES[id] ? gate(ctx, id, make) : make();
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
// A workbench card, with the prefix card beside it (A3, B5), in a box the lesson's video space can follow.
// The cards a media space follows (video-spaces/labs/end-of-line.js), spelled out so the spaces' tests can find them.
const SPACE_ANCHORS = { charge: 'eol-wb-charge', resistance: 'eol-wb-resistance', pack: 'eol-wb-pack', climb: 'eol-wb-climb', motor: 'eol-wb-motor', devices: 'eol-wb-devices' };
const wb = (ctx, key) => el('div', { class: 'eol-wb', id: SPACE_ANCHORS[key] || 'eol-wb-' + key }, workbench(ctx, voiceAll(WORKBENCH[key])),
  el('details', { class: 'ms-explain eol-prefix' }, el('summary', null, 'Prefix card'), el('p', { class: 'ls-p ms-mono' }, voice(PREFIX_CARD))));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small eol-facts' }, voice(t));
const recap = (t, href, label) => el('p', { class: 'ls-small eol-recap' }, t, el('a', { href }, label), '.');
// A short written answer. Saving it refreshes the page's live parts (a bench's status, the challenge note).
const write = (ctx, id) => {
  const make = () => {
    const w = writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
    const ta = w.querySelector && w.querySelector('textarea'), sample = w.querySelector && w.querySelector('details');
    // The sample opens only once the student has saved an answer of their own.
    if (sample) {
      const wait = el('p', { class: 'ls-small eol-sample-wait' }, 'Save your own answer first; then a sample response appears here to compare with.');
      sample.before(wait);
      const g = () => { const saved = String(ctx.progress.written(id) || '').trim() !== ''; sample.hidden = !saved; wait.hidden = saved; if (!saved) sample.open = false; };
      g();
      if (ta) ta.addEventListener('change', g);
    }
    if (ta) ta.addEventListener('change', () => ctx.refresh());
    return w;
  };
  return GATES[id] ? gate(ctx, id, make) : make();
};
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 4.5 kN/C, 18 J or 100 μT. Any unit of the right kind works (0.1 mT is 100 μT), unless the question names one. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const battery = () => notes(BATTERY_NOTE);   // disclaimer 2, on every lesson page (B6)
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));

// ================================================================ the three levels (A6: "In plain words" at Explore, "Go deeper" at Engineer)
const LEVEL_TEXT = {
  paint: {
    plain: ['Charge comes in two kinds, + and −.', 'Like charges push apart; unlike charges pull together.', 'A field is the push or pull a charge would feel at each point.', 'A volt is a joule for every coulomb.'],
    words: 'charge, coulomb, electron, field, field line, ground, potential difference, volt',
    deeper: [['Forces add.', 'Forces from two charges on a third add as arrows along the line between them (superposition).'],
      ['Where fields cancel.', 'Between two like charges there is a point where their fields cancel: set kQ₁ ÷ x² = kQ₂ ÷ (d − x)² and solve for x.'],
      ['The gun’s current.', 'The gun’s 100 µA rating is a current: a flow of electrons every second. Lesson 2 starts there.']]
  },
  harness: {
    plain: ['Current is charge per second (amps).', 'Resistance is how hard it is to push current through something (ohms).', 'Voltage pushes, resistance resists, current flows.', 'Longer and thinner wires resist more.'],
    words: 'current, ampere, amp-hour, resistance, ohm, resistivity, ohmic',
    deeper: [['Matching materials.', 'To give aluminum the same resistance as copper, scale the area by ρ_Al ÷ ρ_Cu.'],
      ['Drops as shares.', 'A voltage drop is often judged as a share of the supply: drop ÷ supply × 100.'],
      ['Charge over a climb.', 'The charge moved over a climb is current × time; in amp-hours, use the time in hours.']]
  },
  pack: {
    plain: ['In series, one path: the same current through everything, and the voltages add.', 'In parallel, side by side: the same voltage across each, and the currents add.', '“10S5P” means 10 cells in series, and 5 of those strings side by side.'],
    words: 'series, parallel, equivalent resistance, string, emf, internal resistance, terminal voltage',
    deeper: [['Mixed networks.', 'Combine the series part first, then the parallel.'],
      ['Fewer strings.', 'Fewer parallel strings means more internal resistance and more sag under the same load.'],
      ['Power at the terminals.', 'At the terminals the pack delivers emf × I minus the I²r it keeps as heat, which is the terminal voltage × I.']]
  },
  power: {
    plain: ['Power is energy per second (watts), and P = IV.', 'A watt-hour is a watt for an hour.', 'Current through a resistance always makes some heat.', 'A motor turns electrical power into mechanical power, losing some on the way.'],
    words: 'power, watt, watt-hour, kilowatt-hour, efficiency, rated power, peak power',
    deeper: [['A climb’s energy.', 'Energy is power × time; the time comes from the distance along the slope (height ÷ sin θ) at the climbing speed.'],
      ['Losses as shares.', 'Judge the heat in the pack and the cable as a share of the power drawn.']]
  },
  motor: {
    plain: ['A current makes a magnetic field round it.', 'A current in a magnetic field feels a force.', 'Moving a magnet near a coil makes a voltage.', 'A motor turned by hand becomes a generator.'],
    words: 'magnetic field, tesla, flux, induction, emf, back emf, generator, dynamo, brushless',
    deeper: [['Out and back.', 'Two wires carrying opposite currents (out and back) have fields that add between them and nearly cancel far away.'],
      ['A generous recovery.', 'If some fraction of the descent’s ceiling did reach the pack, that fraction of the ceiling, as a share of the pack, is the most it could add.'],
      ['The US line.', 'The US definition uses a motor-only top speed under 20 mph (F28): convert it to m/s, then to pulses per second.']]
  },
  radio: {
    plain: ['Radio, microwaves, light and X-rays are all electromagnetic waves.', 'They all travel at c = 3.00 × 10⁸ m/s.', 'Higher frequency means shorter wavelength.', 'Light also comes in packets called photons; higher frequency means more energy per photon.'],
    words: 'spectrum, frequency, wavelength, photon, electron-volt, channel, frequency hopping',
    deeper: [['Counting photons.', 'The number of photons a light sends each second is its power ÷ the energy of one photon, in joules (1 eV = 1.60 × 10⁻¹⁹ J).'],
      ['One band, two wavelengths.', 'A band’s highest and lowest channels have slightly different wavelengths: work out each, then subtract.'],
      ['Ratios across the spectrum.', 'Divide one frequency by another to see how far apart two parts of the spectrum are.']]
  }
};
const plainWords = (ctx, mid) => { const L = LEVEL_TEXT[mid]; return ctx.levelBlock('explore', 'In plain words',
  el('ul', { class: 'eol-plain' }, L.plain.map(t => el('li', null, voice(t)))), el('p', { class: 'ls-small' }, el('b', null, 'Key words: '), L.words)); };
const goDeeper = (ctx, mid) => ctx.levelBlock('engineer', 'Go deeper', LEVEL_TEXT[mid].deeper.map(([h, t]) => el('p', { class: 'ls-p' }, h ? el('b', null, h + ' ') : null, voice(t))));
// The Engineer bench (optional at every level; open at Engineer).
export function benchState(P, mid) {
  const ids = ENGINEER[mid], done = ids.filter(id => P.done(id)).length;
  return { done, total: ids.length, complete: done === ids.length };
}
export function challengeState(P) {
  const done = CHALLENGE_IDS.filter(id => P.done(id)).length, note = !!String(P.written('ch-write') || '').trim();
  return { done, total: CHALLENGE_IDS.length, note, complete: done === CHALLENGE_IDS.length && note };
}
export const unitChallenge = P => Object.keys(ENGINEER).every(m => benchState(P, m).complete) && challengeState(P).complete;
function bench(ctx, mid) {
  const status = ctx.live(() => { const b = benchState(ctx.progress, mid); return el('span', { class: 'ls-small eol-bench-status' }, b.complete ? ` · ✓ all ${b.total} done` : ` · ${b.done} of ${b.total} done`); });
  return el('details', { class: 'ls-card eol-bench', id: 'eol-' + mid + '-e', open: ctx.level() === 'engineer' ? true : null },
    el('summary', null, el('span', { class: 'ls-level-tag eol-tag-engineer' }, 'Engineer'), ' ', el('b', null, 'Engineer bench (optional)'), el('span', { class: 'ls-small' }, ` · ${ENGINEER[mid].length} items · about ${ENGINEER_MINUTES[mid]} min`), status),
    el('p', { class: 'ls-p' }, `Harder problems at the same station. They don’t count toward this lesson’s badge or the final; finish all six benches and the Engineer challenge for the ${STORY.challenge} badge.`),
    Qs(ctx, ENGINEER[mid]));
}
const OBJ = { paint: ['Describe charge and how the powder and the grounded frame become charged', 'Use Coulomb’s law for two powder grains', 'Describe the booth’s electric field with field lines, and use E = F ÷ q', 'Describe voltage as energy per unit charge'],
  harness: ['Define current and calculate it from charge and time', 'Use V = IR on the test rig', 'Explain what makes the main cable’s resistance larger or smaller'],
  pack: ['Find currents and voltages in a series circuit', 'Find currents and voltages in a parallel circuit', 'Calculate equivalent resistance', 'Find a battery pack’s voltage, capacity, energy and internal resistance from its cells'],
  power: ['Use P = IV and P = I²R', 'Convert between watt-hours, amp-hours and joules', 'Estimate range and run time from battery energy and energy use', 'Find the electrical power a motor needs for a climb, given an efficiency'],
  motor: ['Describe the magnetic field round a current, and how the speed signal works', 'Explain the motor principle: force and torque on a current in a field', 'Use Faraday’s and Lenz’s laws', 'Explain generators, and test the claim that an e-bike recharges itself'],
  radio: ['Place the bike’s signals on the electromagnetic spectrum', 'Use c = fλ', 'Use E = hf, and say when the wave or the particle model is useful', 'Explain how the phone link, GPS and the headlight use electromagnetic waves'] };
const head = (ctx, n, mid) => [objectives(ctx, OBJ[mid]), plainWords(ctx, mid), ctx.para(HOOKS[mid])];

// ================================================================ Lesson 1: Charge and Electric Fields
function paintPage(ctx) {
  const { sim, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'eol-pt-1', `Lesson 1 · ${TOPIC_TITLES[0]}`, TOPIC_TITLES[0], ...head(ctx, 1, 'paint'), notes(GUN_NOTE), battery(), facts(FACTS.charge), facts(FACTS.gun), units(ctx), wb(ctx, 'charge'),
      Qs(ctx, ['pt-gun-charge', 'pt-like', 'pt-electrons'])),
    act(ctx, 'eol-pt-2', 'Activity', 'The paint bench', wb(ctx, 'coulomb'), facts(FACTS.coulomb),
      predict(ctx, 'distance', { prompt: `${STORY.painterFirst} moves two charged grains twice as far apart. The push between them becomes…`,
        options: opts([['half', 'Half'], ['quarter', 'A quarter', true], ['same', 'The same'], ['twice', 'Twice']]),
        reveal: () => [sim('Paint bench', paintBench(ctx)),
          ctx.note('key', 'one over r squared', 'Twice as far: a quarter of the force. Flip one sign and the arrows turn round: unlike charges attract.'),
          explain('Worked example: OpenStax’s electron and proton (Example 18.1, F5)', ['Given: q₁ = q₂ = 1.60 × 10⁻¹⁹ C (in size), r = 0.530 × 10⁻¹⁰ m, k = 8.99 × 10⁹ N·m²/C².',
            'F = 8.99 × 10⁹ × (1.60 × 10⁻¹⁹)² ÷ (0.530 × 10⁻¹⁰)².', 'F = 8.19 × 10⁻⁸ N, attractive (opposite signs).'], 'Square the distance; keep every quantity in base units.'),
          Qs(ctx, ['pt-force', 'pt-double', 'pt-charge-double'])] })),
    goDeeper(ctx, 'paint'),
    act(ctx, 'eol-pt-3', 'Activity', 'Fields and volts', wb(ctx, 'field'), facts(FACTS.field),
      explain('Worked example: a 2.0 pC grain’s field at 2.0 mm', ['E = kQ ÷ r² = 8.99 × 10⁹ × 2.0 × 10⁻¹² ÷ (2.0 × 10⁻³)².', 'E = 4,500 N/C = 4.50 kN/C.'], 'Kilo: divide by 1,000.'),
      Qs(ctx, ['pt-field-calc', 'pt-field-force', 'pt-field-lines', 'pt-field-dir']), wb(ctx, 'volt'), facts(FACTS.volt),
      explain('Worked example: 5.0 C through a 3.6 V cell', ['Energy = qΔV = 5.0 C × 3.6 V.', 'Energy = 18 J.'], 'A volt is a joule per coulomb.'),
      Qs(ctx, ['pt-volt-def', 'pt-energy', 'pt-big-energy', 'pt-electron']), write(ctx, 'pt-write')),
    kc(ctx, 'eol-pt-4', ['kc-pt-1', 'kc-pt-2', 'kc-pt-3', 'kc-pt-4']),
    act(ctx, 'eol-pt-5', 'Independent practice', 'Grain table', practiceBox()),
    bench(ctx, 'paint'),
    badgeNote(ctx, 'paint')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Current, Resistance, and Ohm’s Law
function harnessPage(ctx) {
  const { sim, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'eol-hn-1', `Lesson 2 · ${TOPIC_TITLES[1]}`, TOPIC_TITLES[1], ...head(ctx, 2, 'harness'), battery(), facts(FACTS.current), units(ctx), wb(ctx, 'current'),
      explain('Worked example: OpenStax Example 20.1 (F9)', ['I = Q ÷ t = 720 C ÷ 4.00 s.', 'I = 180 A.'], 'An amp is a coulomb every second.'),
      Qs(ctx, ['hn-current-def', 'hn-current']), battery(), Qs(ctx, ['hn-ah-c', 'hn-time'])),
    act(ctx, 'eol-hn-2', 'Activity', 'Ohm’s law and the V–I tester', wb(ctx, 'ohm'), facts(FACTS.ohm),
      explain('Worked example: 24 V across 5.0 Ω', ['I = V ÷ R = 24 ÷ 5.0.', 'I = 4.8 A.'], 'Rearrange V = IR for the unknown first.'),
      Qs(ctx, ['hn-ohm-i', 'hn-ohm-r']), sim('V–I tester', viTester(ctx)), Qs(ctx, ['hn-ohmic'])),
    act(ctx, 'eol-hn-3', 'Activity', 'The harness bench', wb(ctx, 'resistance'),
      predict(ctx, 'area', { prompt: 'The thin cable has one fifth of the thick one’s area. Its resistance is…',
        options: opts([['fifth', 'One fifth'], ['same', 'The same'], ['five', 'Five times', true], ['twentyfive', 'Twenty-five times']]),
        reveal: () => [sim('Harness bench', harnessBench(ctx)),
          ctx.note('key', 'long and thin resists', 'Double the length, double the resistance. A fifth of the area, five times. Aluminum resists more than copper.'),
          explain('Worked example: aluminum wire, 2.0 m, 1.0 mm²', ['Area in m²: 1.0 mm² = 1.0 × 10⁻⁶ m².', 'R = ρL ÷ A = 2.65 × 10⁻⁸ × 2.0 ÷ (1.0 × 10⁻⁶).', 'R = 0.0530 Ω = 53.0 mΩ.'], 'Convert the area before you divide.'),
          Qs(ctx, ['hn-res-thick', 'hn-ohm-v', 'hn-res-thin', 'hn-res-why', 'hn-res-al', 'hn-res-hot', 'hn-res-long'])] }),
      write(ctx, 'hn-write')),
    goDeeper(ctx, 'harness'),
    kc(ctx, 'eol-hn-4', ['kc-hn-1', 'kc-hn-2', 'kc-hn-3', 'kc-hn-4']),
    act(ctx, 'eol-hn-5', 'Independent practice', 'Load table', practiceBox()),
    bench(ctx, 'harness'),
    badgeNote(ctx, 'harness')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Series and Parallel Circuits
function packPage(ctx) {
  const { sim, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'eol-pk-1', `Lesson 3 · ${TOPIC_TITLES[2]}`, TOPIC_TITLES[2], ...head(ctx, 3, 'pack'), battery(), facts(FACTS.circuits), units(ctx), wb(ctx, 'series'), wb(ctx, 'parallel'),
      explain('Worked example: OpenStax Examples 21.1 and 21.2 (F14)', ['12.0 V across 1.00, 6.00 and 13.0 Ω.', 'In series: R_s = 1.00 + 6.00 + 13.0 = 20.0 Ω, so I = 12.0 ÷ 20.0 = 0.600 A.', 'In parallel: 1/R_p = 1/1.00 + 1/6.00 + 1/13.0, so R_p = 0.804 Ω.'],
        'Parallel comes out below the smallest branch.'),
      Qs(ctx, ['pk-ser-req', 'pk-ser-i', 'pk-ser-v', 'pk-par-req', 'pk-par-v', 'pk-par-i', 'pk-par-total', 'pk-smaller']), sim('Network board', networkBoard(ctx))),
    act(ctx, 'eol-pk-2', 'Activity', 'The pack builder', wb(ctx, 'pack'), facts(FACTS.packs), battery(), Qs(ctx, ['pk-real-wh', 'pk-real-cell']),
      predict(ctx, 'strings', { prompt: `${STORY.first} swaps the 5 parallel strings for 4 (a 10S4P pack of the same cells). What happens to the pack’s voltage and its amp-hours?`,
        options: opts([['vdrop', 'The voltage drops; the amp-hours stay'], ['ahdrop', 'The voltage stays 36 V; the amp-hours drop', true], ['both', 'Both drop'], ['rise', 'The amp-hours rise']]),
        reveal: () => [sim('Pack builder', packBuilder(ctx)),
          ctx.note('key', 'S for volts, P for amp-hours', 'Cells in series add their voltage; strings in parallel add their amp-hours. More P also means less internal resistance, so less sag.'),
          explain('Worked example: 13S3P of the model cell', [`13 × ${N(CELL.V)} V = 46.8 V.`, `3 × ${N(CELL.Ah)} Ah = 12.6 Ah.`, '46.8 V × 12.6 Ah = 590 Wh.'], 'Wh = V × Ah.'),
          explain('Worked example: terminal voltage', ['A 12 V source with 0.10 Ω inside, at 10 A.', 'V = emf − Ir = 12 − 10 × 0.10 = 11 V.'], 'The sag is I × r; it is taken away, never added.'),
          Qs(ctx, ['pk-v', 'pk-ah', 'pk-wh', 'pk-mass', 'pk-int-r', 'pk-sag', 'pk-cell-i'])] }),
      facts(FACTS.ul), battery(), write(ctx, 'pk-write')),
    goDeeper(ctx, 'pack'),
    kc(ctx, 'eol-pk-4', ['kc-pk-1', 'kc-pk-2', 'kc-pk-3', 'kc-pk-4']),
    act(ctx, 'eol-pk-5', 'Independent practice', 'Pack table', practiceBox()),
    bench(ctx, 'pack'),
    badgeNote(ctx, 'pack')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Electrical Power and Energy
function powerPage(ctx) {
  const { sim, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'eol-pw-1', `Lesson 4 · ${TOPIC_TITLES[3]}`, TOPIC_TITLES[3], ...head(ctx, 4, 'power'), battery(), notes(MODEL_NOTE), facts(FACTS.power), units(ctx), wb(ctx, 'power'),
      explain('Worked example: current and heat', ['500 W at 48 V: I = P ÷ V = 500 ÷ 48 = 10.4 A.', '10 A through 0.050 Ω: P = I²R = 10² × 0.050 = 5.0 W of heat.'], 'Square the current for the heat.'),
      Qs(ctx, ['pw-rated-i', 'pw-peak-i'])),
    act(ctx, 'eol-pw-2', 'Activity', 'The power board',
      predict(ctx, 'heat', { prompt: 'At peak, the motor draws about 2.4 times the rated current. The heat in the pack is…',
        options: opts([['same2', 'About 2.4 times'], ['six', 'About 6 times', true], ['same', 'The same']]),
        reveal: () => [sim('Power board', powerBoard(ctx)),
          ctx.note('key', 'heat goes as the current squared', '2.4 times the current makes 2.4² ≈ 5.8 times the heat.'),
          Qs(ctx, ['pw-pack-heat', 'pw-cable-thick', 'pw-cable-thin', 'pw-where'])] })),
    goDeeper(ctx, 'power'),
    act(ctx, 'eol-pw-3', 'Activity', 'Energy, range and the climb', wb(ctx, 'energy'),
      explain('Worked example: 500 Wh in joules', ['500 Wh × 3,600 J/Wh = 1,800,000 J.', '= 1.8 MJ.'], '1 Wh = 3,600 J.'), Qs(ctx, ['pw-wh-j', 'pw-kwh', 'pw-ah']),
      wb(ctx, 'range'), explain('Worked example: range', ['500 Wh at 25 Wh/km (model).', '500 ÷ 25 = 20 km.'], 'One estimate, not a prediction.'), notes(MODEL_NOTE), Qs(ctx, ['pw-range', 'pw-range-why', 'pw-runtime']),
      wb(ctx, 'climb'), explain('Worked example: efficiency', ['A motor gives 220 W at 80% efficiency.', 'Input = output ÷ efficiency = 220 ÷ 0.80 = 275 W.'], 'Efficiency divides; it never multiplies the input.'),
      recap('Recap from Unit 7: ', '../assist-mode/', 'Rotational Motion, the motor’s torque and the legal limits'), Qs(ctx, ['pw-climb-mech', 'pw-rider', 'pw-motor-elec', 'pw-motor-i']),
      facts(FACTS.charging), notes(BATTERY_NOTE, MODEL_NOTE), Qs(ctx, ['pw-charge-750', 'pw-charge-500', 'pw-charge-fast']), write(ctx, 'pw-write')),
    kc(ctx, 'eol-pw-4', ['kc-pw-1', 'kc-pw-2', 'kc-pw-3', 'kc-pw-4']),
    act(ctx, 'eol-pw-5', 'Independent practice', 'Draw table', practiceBox()),
    bench(ctx, 'power'),
    badgeNote(ctx, 'power')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Magnetism, Motors, and Generators
function motorPage(ctx) {
  const { sim, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'eol-mt-1', `Lesson 5 · ${TOPIC_TITLES[4]}`, TOPIC_TITLES[4], ...head(ctx, 5, 'motor'), battery(), facts(FACTS.wire), units(ctx), wb(ctx, 'wire'),
      explain('Worked example: the field round a wire', ['10 A at 2.0 cm = 0.020 m.', 'B = μ₀I ÷ (2πr) = 2 × 10⁻⁷ × 10 ÷ 0.020.', 'B = 1.0 × 10⁻⁴ T = 100 μT.'], 'Twice as far: half the field.'),
      sim('Cable bench', cableBench(ctx)), Qs(ctx, ['mt-rhr', 'mt-cable-b', 'mt-cable-2cm'])),
    act(ctx, 'eol-mt-2', 'Activity', 'The speed signal', notes(LIMIT_NOTE), wb(ctx, 'signal'), facts(FACTS.signal), sim('Wheel bench', wheelBench(ctx)), Qs(ctx, ['mt-sensor-hz', 'mt-sensor-t']), notes(LIMIT_NOTE), Q(ctx, 'mt-honest')),
    act(ctx, 'eol-mt-3', 'Activity', 'The motor bench', wb(ctx, 'motor'), facts(FACTS.motor),
      explain('Worked example: OpenStax Example 22.4 (F20)', ['20.0 A in 0.0500 m of wire across 1.50 T, at 90°.', 'F = IlB sin θ = 20.0 × 0.0500 × 1.50 × 1.', 'F = 1.50 N.'], 'sin 90° = 1: the biggest force is across the field.'),
      sim('Motor bench', motorBench(ctx)), Qs(ctx, ['mt-force', 'mt-force-angle', 'mt-torque', 'mt-switch', 'mt-brushless'])),
    act(ctx, 'eol-mt-6', 'Activity', 'Induction and generators', wb(ctx, 'induction'), facts(FACTS.induction),
      predict(ctx, 'still', { prompt: `${STORY.first} pushes a magnet into the test coil, then holds it still inside. While it’s still, the meter reads…`,
        options: opts([['same', 'The same as while moving'], ['zero', 'Zero', true], ['big', 'Its biggest']]),
        reveal: () => [sim('Coil bench and generator', coilBench(ctx)),
          ctx.note('key', 'no change, no emf', 'Only a changing flux makes an emf. Pull the magnet out and the needle swings the other way (Lenz’s law).'),
          explain('Worked example: OpenStax Example 23.1 (F30)', ['A loop of radius 6.00 cm; B cos θ goes from 0.0500 T to 0.250 T in 0.100 s.', 'ΔΦ = πr² × ΔB = π × 0.0600² × 0.200.', 'emf = ΔΦ ÷ Δt = 22.6 mV.'], 'One loop here; a coil multiplies by N.'),
          explain('Worked example: OpenStax Example 23.4 (F31)', ['200 turns, radius 5.00 cm, 1.25 T, ω ≈ 104.7 rad/s.', 'emf₀ = NABω = 200 × π × 0.0500² × 1.25 × 104.7.', 'emf₀ ≈ 206 V.'], 'Twice as fast: twice the peak.'),
          Qs(ctx, ['mt-faraday', 'mt-faraday-slow', 'mt-lenz', 'mt-backemf', 'mt-start', 'mt-gen-peak', 'mt-gen-double', 'mt-dynamo-i', 'mt-dynamo-r'])] })),
    goDeeper(ctx, 'motor'),
    act(ctx, 'eol-mt-7', 'Activity', 'The claim check', wb(ctx, 'generator'), facts(FACTS.generator), sim('Descent board', descentBoard(ctx)), Qs(ctx, ['mt-regen-wh', 'mt-regen-pct', 'mt-regen-claim']), write(ctx, 'mt-write')),
    kc(ctx, 'eol-mt-4', ['kc-mt-1', 'kc-mt-2', 'kc-mt-3', 'kc-mt-4']),
    act(ctx, 'eol-mt-5', 'Independent practice', 'Cable table', practiceBox()),
    bench(ctx, 'motor'),
    badgeNote(ctx, 'motor')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 6: Electromagnetic Waves and Light
function radioPage(ctx) {
  const { sim, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'eol-rd-1', `Lesson 6 · ${TOPIC_TITLES[5]}`, TOPIC_TITLES[5], ...head(ctx, 6, 'radio'), battery(), facts(FACTS.spectrum), units(ctx), wb(ctx, 'spectrum'), Qs(ctx, ['rd-order', 'rd-band'])),
    act(ctx, 'eol-rd-2', 'Activity', 'The spectrum strip',
      predict(ctx, 'race', { prompt: 'The headlight’s light and the phone’s Bluetooth signal set off together over the same distance. Which arrives first?',
        options: opts([['light', 'The light'], ['ble', 'The Bluetooth signal'], ['same', 'Neither: they arrive together', true]]),
        reveal: () => [sim('Spectrum strip', spectrumStrip(ctx)),
          ctx.note('key', 'one speed', 'Every electromagnetic wave travels at c. Only the frequency and the wavelength differ.'),
          wb(ctx, 'wavespeed'), explain('Worked example: a mobile phone at about 1.9 GHz (F37)', ['f = 1.9 × 10⁹ Hz.', 'λ = c ÷ f = 3.00 × 10⁸ ÷ 1.9 × 10⁹.', 'λ = 0.158 m = 15.8 cm.'], 'Prefixes off first, then divide.'),
          Qs(ctx, ['rd-ble-lambda', 'rd-gps-lambda', 'rd-led-f', 'rd-same-speed'])] })),
    goDeeper(ctx, 'radio'),
    act(ctx, 'eol-rd-3', 'Activity', 'Photons and the three devices', wb(ctx, 'photon'), facts(FACTS.photon),
      explain('Worked example: 600 nm light', ['f = c ÷ λ = 3.00 × 10⁸ ÷ 600 × 10⁻⁹ = 5.00 × 10¹⁴ Hz = 500 THz.', 'E = hf = 4.14 × 10⁻¹⁵ × 5.00 × 10¹⁴ = 2.07 eV.'], 'Inside the visible range, 1.63 to 3.26 eV.'),
      Qs(ctx, ['rd-photon', 'rd-in-range', 'rd-red-blue', 'rd-which-model', 'rd-ble-photon']), wb(ctx, 'devices'), facts(FACTS.radios), sim('Radio check', radioCheck(ctx)),
      Qs(ctx, ['rd-channels', 'rd-hop', 'rd-gps-device', 'rd-energy-device']), write(ctx, 'rd-write'), careers()),
    kc(ctx, 'eol-rd-4', ['kc-rd-1', 'kc-rd-2', 'kc-rd-3', 'kc-rd-4']),
    act(ctx, 'eol-rd-5', 'Independent practice', 'Band table', practiceBox()),
    bench(ctx, 'radio'),
    badgeNote(ctx, 'radio')
  ];
  afterRender(); return out;
}
const careers = () => el('aside', { class: 'ls-note ls-note--info eol-careers' }, el('p', { class: 'ls-note-h' }, 'Careers on the line'),
  el('ul', null, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', d, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(O*NET)')))));

// ================================================================ the Engineer challenge: the T-36 XL (A6)
function challengeNote(ctx) {
  return ctx.live(() => {
    const P = ctx.progress, got = unitChallenge(P), benches = MISSIONS.filter(m => benchState(P, m.id).complete).length, c = challengeState(P);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `${STORY.challenge.toUpperCase()} badge earned: all six Engineer benches and the ${STORY.xl}.`)
        : el('span', null, `Finish all six Engineer benches (${benches} of 6 so far) and the ${STORY.xl} (${c.done} of ${c.total} parts${c.note ? ', note written' : ''}) to earn the `, el('b', null, STORY.challenge.toUpperCase()), ' badge.')));
  });
}
const xlGiven = () => el('div', { class: 'ls-table-wrap', id: 'eol-xl-given' }, el('table', { class: 'ls-table eol-table' }, el('caption', { class: 'ls-small' }, `The ${STORY.xl}: what the change request gives you (model values)`),
  el('tbody', null, [['Pack', `10S${XL.cells / 10}P of the model cell (${N(CELL.V)} V, ${N(CELL.Ah)} Ah, ${CELL.g} g, ${N(CELL.r)} Ω)`], ['Mass', `the extra 10 cells add ${N(XL.kg - PACK.kg)} kg, so bike and rider weigh ${N(M_XL)} kg`],
    ['Motor', `unchanged: ${PEAK_W} W peak, ${RATED_W} W share on the climb, 80% efficient (model)`], ['Ride', `the same climb (3.0 m/s up 15%), the same ${WH_PER_KM} Wh/km use rate (model) and the same ${DESCENT} m descent`],
    ['Charging', 'the trail-centre station’s average from Lesson 4: 500 Wh in 3 h (F19)']].map(([k, v]) => el('tr', null, el('th', { scope: 'row' }, k), el('td', { class: 'ms-mono' }, voice(v)))))));
function challengePage(ctx) {
  const out = [
    act(ctx, 'eol-xl-1', 'Engineer challenge · optional', `The ${STORY.xl}, station by station`, ctx.para(HOOKS.xl), battery(), notes(MODEL_NOTE),
      ctx.note('info', 'how this works', `Eight parts and a note, all from the change request. It’s optional at every level and never counts toward a lesson badge or the final. Finish it and all six Engineer benches for the ${STORY.challenge} badge.`),
      xlGiven(), el('figure', { class: 'eol-fig' }, bikeArt(`The ${STORY.xl} (fictional), side on: the same bike with a bigger pack.`)), units(ctx)),
    act(ctx, 'eol-xl-2', STORY.xl, 'Pack, climb, range, charging and the descent', Qs(ctx, CHALLENGE_IDS), ctx.live(() => xlTable(ctx, QUESTIONS))),
    act(ctx, 'eol-xl-3', STORY.xl, 'Your note', write(ctx, 'ch-write'), facts(LEAVES_OUT)),
    challengeNote(ctx)
  ];
  afterRender(); return out;
}
function engineerCard(ctx) {
  const P = ctx.progress, c = challengeState(P), name = (LEVELS.find(l => l.id === ctx.level()) || LEVELS[1]).name;
  return ctx.card('Engineer level', `Engineer benches and the ${STORY.xl}`,
    el('p', { class: 'ls-small' }, `Level: ${name}. The benches and the ${STORY.xl} are optional at every level and never count toward a badge or the final.`),
    el('ul', { class: 'eol-eng-list' }, MISSIONS.map(m => { const b = benchState(P, m.id); return el('li', null, el('a', { href: '#' + m.id }, `Lesson ${m.n} bench`), `: ${b.done} of ${b.total}${b.complete ? ' ✓' : ''}`); }),
      el('li', null, el('a', { href: '#xl' }, `Engineer challenge (the ${STORY.xl})`), `: ${c.done} of ${c.total} parts${c.note ? ', note written' : ''}${c.complete ? ' ✓' : ''}`)),
    el('p', null, unitChallenge(P) ? `★ ${STORY.challenge} badge earned.` : `☆ ${STORY.challenge}: finish all six benches and the ${STORY.xl}.`));
}
const CHALLENGE = { id: 'xl', n: 7, optional: true, label: 'Engineer challenge', title: `Engineer challenge: the ${STORY.xl}`, short: `the ${STORY.xl}`, minutes: String(ENGINEER_MINUTES.xl),
  focus: 'All six lessons, one change request', badge: STORY.challenge, blurb: `Optional. The same bike with a 10S6P pack: take the ${STORY.xl} through every station.`,
  graded: CHALLENGE_IDS, requires: P => challengeState(P).note, requiresNote: `Write your note to ${STORY.first} (the last box) to finish.`, page: challengePage };

// ================================================================ config
const SECTIONS = {
  paint: [['eol-pt-1', TOPIC_TITLES[0]], ['eol-pt-2', 'Paint bench'], ['eol-pt-3', 'Fields and volts'], ['eol-pt-4', 'Knowledge check'], ['eol-pt-5', 'Independent practice'], ['eol-paint-e', 'Engineer bench']],
  harness: [['eol-hn-1', TOPIC_TITLES[1]], ['eol-hn-2', 'Ohm’s law and the V–I tester'], ['eol-hn-3', 'Harness bench'], ['eol-hn-4', 'Knowledge check'], ['eol-hn-5', 'Independent practice'], ['eol-harness-e', 'Engineer bench']],
  pack: [['eol-pk-1', TOPIC_TITLES[2]], ['eol-pk-2', 'Pack builder'], ['eol-pk-4', 'Knowledge check'], ['eol-pk-5', 'Independent practice'], ['eol-pack-e', 'Engineer bench']],
  power: [['eol-pw-1', TOPIC_TITLES[3]], ['eol-pw-2', 'Power board'], ['eol-pw-3', 'Energy, range and the climb'], ['eol-pw-4', 'Knowledge check'], ['eol-pw-5', 'Independent practice'], ['eol-power-e', 'Engineer bench']],
  motor: [['eol-mt-1', TOPIC_TITLES[4]], ['eol-mt-2', 'The speed signal'], ['eol-mt-3', 'Motor bench'], ['eol-mt-6', 'Induction and generators'], ['eol-mt-7', 'The claim check'], ['eol-mt-4', 'Knowledge check'], ['eol-mt-5', 'Independent practice'], ['eol-motor-e', 'Engineer bench']],
  radio: [['eol-rd-1', TOPIC_TITLES[5]], ['eol-rd-2', 'Spectrum strip'], ['eol-rd-3', 'Photons and the three devices'], ['eol-rd-4', 'Knowledge check'], ['eol-rd-5', 'Independent practice'], ['eol-radio-e', 'Engineer bench']]
};
// The tutor panel files Engineer answers under their bench or the challenge, not under practice.
const ENGINEER_OF = Object.fromEntries([...Object.entries(ENGINEER).flatMap(([m, ids]) => ids.map(id => [id, m])), ...CHALLENGE_IDS.map(id => [id, 'xl'])]);
const engineerGroup = id => (ENGINEER_OF[id] === 'xl' ? { href: '#xl', label: 'Engineer challenge' } : ENGINEER_OF[id] ? { href: '#' + ENGINEER_OF[id], label: `Engineer bench, Lesson ${MISSIONS.find(m => m.id === ENGINEER_OF[id]).n}` } : null);
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word; the numbers are the model's).
const HOOKS = {
  paint: `The ${STORY.bike}’s frame rides the conveyor into the booth. ${STORY.painterFirst} aims the powder gun, and a cloud of powder curves through the air and wraps onto the frame. “The gun charges the powder, and the frame is grounded,” ${STORY.painterFirst} says. “The rest is physics.” ${STORY.first} hands you the gun’s rating plate: 100 kV, 100 µA, negative (one real gun’s maximum, F4). “What’s pulling that powder?”`,
  harness: `At the harness station, ${STORY.first} holds up two cables: one fat, one thin. “The main cable carries everything from the pack to the motor. At full power that’s a lot of charge every second. Which one do we fit, and why?”`,
  pack: `The pack room smells of new plastic. Fifty cells sit in a tray. ${STORY.first} slides over a real pack maker’s data sheet: “10S4P, 36 V, 13.4 Ah, 480 Wh” (F11). “Ours is 10S5P. What does that string of letters mean, and what does it give us?”`,
  power: `${STORY.first} pins a sheet to the wall: POWER BUDGET. “The law says the motor’s rated power is 250 W at most (F27). Our motor can draw 600 W for a moment. Where does all that power go, how long does the pack last, and how much of a climb is the motor really doing?”`,
  motor: `On the motor bench, ${STORY.first} spins the ${STORY.bike}’s back wheel by hand, and the speed reading on the display climbs. “A magnet on a spoke just told the motor how fast we’re going. Inside the motor, magnets and coils turn current into torque. And people keep asking me if it charges itself on the way down.” The bench has a compass, a test coil and a magnet.`,
  radio: `Last station. ${STORY.first} pairs a phone with the ${STORY.bike}, the display finds the satellites, and the headlight comes on. “Three signals, one kind of wave. Bluetooth, GPS and light all travel at the same speed. So what’s different about them?”`,
  xl: `${STORY.first} drops a change request on your desk: the ${STORY.xl}, the same bike with a 10S6P pack of the same model cells. “Marketing loves a bigger number. Before we change the line, I want the whole electrical story of the XL, station by station.”`
};
const PAGES = { paint: paintPage, harness: harnessPage, pack: packPage, power: powerPage, motor: motorPage, radio: radioPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['paint', 'Paint bench'], ['harness', 'Harness bench'], ['vi', 'V–I tester'], ['pack', 'Pack builder'], ['network', 'Network board'], ['power', 'Power board'], ['cable', 'Cable bench'], ['wheel', 'Wheel bench'],
  ['coil', 'Motor bench'], ['induct', 'Coil bench and generator'], ['descent', 'Descent board'], ['spectrum', 'Spectrum strip'], ['radio', 'Radio check']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, BATTERY_NOTE));
const FINAL_BY_LESSON = TOPIC_TITLES.map((t, i) => [`Lesson ${i + 1}`, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);

export const LAB = {
  id: ID, title: TITLE, eventPrefix: 'end-of-line', rootClass: 'eol mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: `Mathlete MTB · Physics · Unit 11 · ${TITLE}`,
    lines: [TITLE + ':'], accent: 'an e-MTB, station by station',
    lede: 'Charge the powder. Size the cable. Build the pack. Budget the power. Turn the motor. Read the signals.',
    body: `${STORY.company} is building its first e-MTB, the ${STORY.bike}, and you’re the line’s electrical test engineer. ${STORY.lead}, the line lead, walks you down the line, station by station: the paint booth, the harness, the pack room, the power budget, the motor bench and the radio check. Six lessons, one bike, and you finish with the ${STORY.report}.`,
    enter: 'Walk the line →', back: 'Back to the line →',
    meta: `Six lessons (about 4 hours with the final and the ${STORY.report}; add about 1½ hours for the Engineer benches and challenge) · a final with four rounds · the ${STORY.report} · progress saves on this device`,
    art: opening
  },
  board: { title: 'The line office', hook: `Six lessons, one bike. Each lesson earns a badge; all six unlock the ${STORY.final}. The Engineer benches and the ${STORY.xl} are optional, for the ${STORY.challenge} badge.`,
    extra: ctx => el('div', null, engineerCard(ctx), sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Lesson', groupOf: engineerGroup })), refsNote: FICTION_NOTE, refs: REFS },
  levels: LEVELS,
  levelsNote: 'The lessons, their badges and the final are the same at every level. The level only changes which extra panels start open: “In plain words” at Explore, “Go deeper” and the Engineer bench at Engineer. Switch any time with the Level buttons at the top.',
  missions: [...MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })), { ...CHALLENGE, hook: HOOKS.xl }],
  extension: { kicker: 'Your report', title: STORY.report, blurb: `One printable page from your saved work: the six stations’ numbers and your notes for ${STORY.first}; and an Engineer page for the benches and the ${STORY.xl} once the challenge is done.`, hook: `The sheet ${STORY.first} files with the ${STORY.bike}.`,
    page: ctx => [ctx.card(null, null, unitReport(ctx, certificate(ctx.progress), unitChallenge(ctx.progress), challengeState(ctx.progress).complete))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: STORY.final, blurb: 'New numbers on your own: twelve questions, two from each lesson. Every number answer needs its unit.',
    hook: `${STORY.first} hands over a fresh test sheet: two questions from each station. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: `Complete all six lessons to unlock the ${STORY.final}.`,
    doneShort: STORY.final, doneTitle: STORY.final,
    doneLede: 'You charged the powder, sized the cable, built the pack, budgeted the power, turned the motor and read the signals.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: STORY.final }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${STORY.report} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The test engineer’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The six lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Lesson',
      nextUnit: 'Next in Physics: Unit 12, Engineering and Experimental Physics.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a lesson' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Lesson ${m.n}: ${m.short}`))),
      revisitLabel: 'Lesson board', retryLabel: 'Retry the final', buttons: { view: [`View the ${STORY.report}`, '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P),
    engineer: { benches: MISSIONS.filter(m => benchState(P, m.id).complete).length, challenge: challengeState(P).complete, unitChallenge: unitChallenge(P) } }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 6`], ['Level', (LEVELS.find(l => l.id === s.level) || LEVELS[1]).name], ['Engineer benches', `${(s.engineer || {}).benches || 0} of 6`],
    [STORY.challenge, (s.engineer || {}).unitChallenge ? 'earned' : 'not yet'], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions.filter(m => !m.optional);   // the six lessons: badges, the tutor's jumps, the report
export const DISCLAIMER_LIST = DISCLAIMERS;

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.EndOfLine = { mount, VERSION };

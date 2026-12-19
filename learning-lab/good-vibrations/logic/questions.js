// Good Vibrations: every graded question (spec A7), computed from the model
// (logic/model.js, which uses the kit's waves.js), never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) with feedback that names the mistake. Forces,
// stiffnesses, lengths, times, frequencies, speeds, accelerations, energies
// and angles are quantities (the kit's quantity ask type,
// lesson-kit/quantity.js): typed with a unit and accepted within ±1% (at
// least ±0.01) in any unit of the right kind. Small lengths are keyed in mm
// and sw-period in ms, so the ±0.01 floor stays tiny. The sag percentage,
// node counts, decibels and the intensity ratio are plain numbers with their
// unit named beside the box. Where a prompt shows a rounded model value
// (0.3974 s, 2.52 Hz, 344.8 Hz, 2.174 turns per second, 117.4 Hz,
// 234.8 Hz), the key is computed from the value shown (A7). Practice sheets
// and the final's rounds are built from the same model functions with new
// numbers. Levels: Foundation, Application, Challenge (stored as beginner,
// intermediate, advanced). No hint prints its own answer. The tests
// (scripts/test-good-vibrations.mjs) recompute every value. Pure; no DOM.

import { windowOf, unitOf, KIND_EXAMPLES } from '../../lesson-kit/quantity.js';
import { G, STORY, M_FRONT, K_FORK, TRAVEL_MM, X_BOUNCE, KEEP, D_BUMP, M_HEAVY, K_STIFF, L_SPOKE, T_SPOKE, MU_SPOKE, CIRC, V_COAST, V_FAST, I_HUB, V_SOUND, I0,
  FORK, SHOWN, springRate, staticCompression, sagPercent, angularFrequency, period, frequency, positionAt, maxAcceleration, springEnergy, maxSpeed, kineticAt,
  energyAfterCycles, amplitudeAfterCycles, drivingFrequency, drivingPeriod, resonanceSpeed, waveSpeed, stringWaveSpeed, harmonicFrequency, harmonicWavelength, nodeCount,
  superpose, engagementAngle, turnsPerSecond, clickFrequency, decibels, dopplerSource, N, N1, N2, C0, Q, sci, pick, P_BN, P_BM, P_SW, P_FH, ROUNDS } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['N/mm', ' newtons per millimetre'], ['kN/m', ' kilonewtons per metre'], ['N/m', ' newtons per metre'], ['kg/m', ' kilograms per metre'], ['W/m²', ' watts per square metre'],
  ['m/s²', ' metres per second squared'], ['m/s', ' metres per second'], ['rev/s', ' revolutions per second'], ['log₁₀', 'log base 10 of '],
  ['λ₁', 'lambda 1'], ['λ₂', 'lambda 2'], ['λₙ', 'lambda n'], ['f₁', 'f 1'], ['f₂', 'f 2'], ['f₃', 'f 3'], ['fₙ', 'f n'], ['F₁', 'F 1'], ['I₀', 'I nought'], ['x₀', 'x nought'],
  ['f_drive', 'f drive'], ['f_natural', 'f natural'], ['f_obs', 'f observed'], ['f_s', 'f source'], ['v_max', 'v max'], ['a_max', 'a max'], ['v_w', 'v wave'], ['v_s', 'v source'],
  ['⁻¹²', ' to the minus 12'], ['⁻¹', ' to the minus 1'], ['⁻⁵', ' to the minus 5'], ['⁻⁶', ' to the minus 6'], ['⁻⁷', ' to the minus 7'], ['⁻⁸', ' to the minus 8'], ['⁴', ' to the fourth'], ['⁶', ' to the sixth'], ['ⁿ', ' to the n'],
  ['√', 'the square root of '], ['λ', 'lambda'], ['μ', 'mu'], ['ω', 'omega'], ['β', 'beta'], ['π', ' pi '], ['²', ' squared'], ['³', ' cubed'], ['°', ' degrees'], ['∓', ' minus or plus '],
  ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['·', ' '], ['\u202f', '']];   //  : the narrow space between digit groups, written as an escape so it can't turn into a plain space
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kHz\b/g, '$1 kilohertz').replace(/(\d)\s?Hz\b/g, '$1 hertz').replace(/(\d)\s?dB\b/g, '$1 decibels').replace(/(\d)\s?kN\b/g, '$1 kilonewtons').replace(/(\d)\s?N\b/g, '$1 newtons')
  .replace(/(\d)\s?kJ\b/g, '$1 kilojoules').replace(/(\d)\s?J\b/g, '$1 joules').replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?mm\b/g, '$1 millimetres').replace(/(\d)\s?cm\b/g, '$1 centimetres')
  .replace(/(\d)\s?ms\b/g, '$1 milliseconds').replace(/(\d)\s?rpm\b/g, '$1 revolutions per minute').replace(/(\d)\s?m\b(?![/²³])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8)
const F_RATIO = 'Check the formula: which goes on top?', F_PERIOD = 'T = 2π√(m/k); f = 1/T, in hertz, not √(k/m).', F_ENERGY = 'E = ½kX²; at x the spring holds ½kx², the rest is motion.';
const F_DAMP = 'Damping removes energy; keep r each cycle, rⁿ after n; amplitude goes as √energy.', F_STAND = 'λ₁ = 2L; fₙ = n × v ÷ 2L; count the ends; f goes as √tension.', F_DB = 'β = 10 log₁₀(I ÷ I₀); intensities add, decibels don’t; +10 dB is ×10.';
const A8 = [
  ['same-value', 'Repeats a given or earlier number', 'Something changed: work it through.'],
  ['same-direction', 'Thinks a spring’s force points the way it was pushed', 'A spring pushes back against the squash.'],
  ['mm-not-m', 'Uses mm where metres are needed', 'Convert to metres first (or write the unit you used, like N/mm).'], ['cm-not-m', 'Uses cm where metres are needed', 'Convert to metres first: 80 cm = 0.80 m.'],
  ['divided', 'Divides where it should multiply', F_RATIO], ['multiplied', 'Multiplies where it should divide', F_RATIO], ['inverted-ratio', 'Uses a ratio upside down', F_RATIO], ['ratio-upside-down', 'Divides the travel by the sag', 'Share = sag ÷ travel.'],
  ['forgot-g', 'Uses the mass for the weight', 'Weight is mg: × 9.8.'], ['forgot-100', 'Leaves a share as a decimal', '× 100 for a percentage.'],
  ['forgot-2pi', 'Leaves out the 2π', F_PERIOD], ['forgot-root', 'Leaves out a square root', 'Take the square root.'], ['omega-for-f', 'Gives √(k/m) (rad/s) for the frequency', 'That’s √(k/m), in radians per second. Divide by 2π, or use 1/T.'],
  ['amp-changes-period', 'Thinks a bigger bounce changes the period', 'Amplitude isn’t in T = 2π√(m/k).'], ['linear-mass', 'Scales the period directly with the mass', 'Mass is under a square root.'], ['linear-stiffness', 'Scales the frequency directly with the stiffness', 'k is under a square root.'],
  ['degrees-mode', 'Uses the calculator in degrees', 'Set the calculator to radians.'], ['graph-mixup', 'Mixes up where speed and acceleration peak', 'Fastest in the middle; the biggest acceleration at the ends, pointing back.'], ['force-for-a', 'Gives the force for the acceleration', 'That’s the force. Divide by the mass.'],
  ['forgot-half', 'Leaves out the ½', F_ENERGY], ['forgot-square', 'Doesn’t square the squash', 'Square the squash.'], ['a-for-v', 'Gives the acceleration for the speed', 'That’s the acceleration.'], ['pe-for-ke', 'Gives the spring’s share for the motion’s', 'That’s what the spring holds. The rest is motion.'], ['linear-energy', 'Scales the energy directly with the squash', 'Energy goes with x², not x.'],
  ['damping-is-spring', 'Thinks damping is a spring’s job', 'Damping takes energy out of each bounce; the spring pushes back.'], ['one-step', 'Stops after one cycle', 'That’s after one cycle.'], ['subtracted-percent', 'Subtracts the share kept instead of multiplying', 'Keep 40%: multiply by 0.40.'], ['energy-for-amplitude', 'Shrinks the amplitude by the energy’s factor', 'Amplitude goes as the square root of energy.'],
  ['type-mixup', 'Mixes up damping types or wave types', 'Overshoot: under. Fastest, no overshoot: critical. Slow: over. Across: transverse. Along: longitudinal.'],
  ['faster-is-worse', 'Thinks faster is always rougher', 'Worse isn’t always faster: it’s the match that matters.'], ['damping-removes-resonance', 'Thinks damping removes or moves resonance', 'Damping lowers and widens the peak; it barely moves it.'],
  ['amp-for-lambda', 'Mixes up amplitude and wavelength', 'Amplitude is middle to crest; wavelength is crest to crest.'], ['amp-changes-speed', 'Thinks amplitude changes a wave’s speed', 'Amplitude doesn’t change the speed.'],
  ['half-wave', 'Takes λ₁ as L', 'The spoke holds half a wavelength.'], ['forgot-2', 'Divides by L instead of 2L', 'Divide by 2L, not L.'], ['wrong-harmonic', 'Uses the wrong harmonic', F_STAND], ['forgot-end', 'Leaves out the end nodes', 'The ends are nodes too.'], ['linear-tension', 'Scales the frequency directly with the tension', 'Frequency rises as the square root of tension.'],
  ['added', 'Adds where the pulses are out of step', 'Crest on trough: they pull opposite ways.'], ['subtracted', 'Subtracts where the pulses are in step', 'In step: add.'],
  ['forgot-points', 'Gives the turns per second for the clicks', 'f = points × turns per second.'], ['wrong-hub', 'Uses the other hub', 'Check how many points this hub has.'],
  ['forgot-10', 'Leaves out the 10 in front of the log', F_DB], ['added-db', 'Adds decibels', 'Decibels don’t add. Intensities do.'], ['linear-db', 'Treats decibels as a plain scale', 'Every 10 dB is ×10 in intensity.'], ['ratio-of-db', 'Divides the decibel numbers', 'Compare intensities, not decibel numbers.'],
  ['doppler-reversed', 'Gets the Doppler direction backwards', 'Coming: higher (343 − v below). Going: lower (343 + v below).'],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.'], ['no-unit', 'Types no unit (explained, not counted)', 'Add the unit (for example Hz).']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never needed from a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind', 'no-unit': 'No unit typed (not counted)' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  springs: { label: 'Springs and sag', codes: ['same-direction', 'mm-not-m', 'divided', 'multiplied', 'ratio-upside-down', 'forgot-g', 'forgot-100', 'sign', 'wrong-unit', 'no-unit'] },
  period: { label: 'Period and frequency', codes: ['same-value', 'inverted-ratio', 'forgot-2pi', 'forgot-root', 'omega-for-f', 'amp-changes-period', 'linear-mass'] },
  energy: { label: 'Graphs and energy', codes: ['degrees-mode', 'graph-mixup', 'force-for-a', 'forgot-half', 'forgot-square', 'a-for-v', 'pe-for-ke', 'linear-energy'] },
  damping: { label: 'Damping', codes: ['damping-is-spring', 'one-step', 'subtracted-percent', 'energy-for-amplitude'] },
  resonance: { label: 'Resonance', codes: ['cm-not-m', 'linear-stiffness', 'faster-is-worse', 'damping-removes-resonance'] },
  waves: { label: 'Waves', codes: ['type-mixup', 'amp-for-lambda', 'amp-changes-speed'] },
  standing: { label: 'Standing waves and interference', codes: ['half-wave', 'forgot-2', 'wrong-harmonic', 'forgot-end', 'linear-tension', 'added', 'subtracted'] },
  pitch: { label: 'Pitch', codes: ['forgot-points', 'wrong-hub'] },
  decibels: { label: 'Decibels', codes: ['forgot-10', 'added-db', 'linear-db', 'ratio-of-db'] },
  doppler: { label: 'Doppler', codes: ['doppler-reversed'] }
};

// ---------------------------------------------------------------- question builders
// The box's example is its kind's (quantity.js), unless that example would land in an answer's window: the kit's
// 0.40 s is bn-period's answer, and its 2.4 Hz is one bump-table sheet's (3 m/s over 1.25 m bumps). Those boxes
// show the lab's own example of that kind instead, so no example is ever an answer (spec B2).
export const ALT_EXAMPLES = { time: 'a time, e.g. 12.5 s', frequency: 'a frequency, e.g. 12.5 Hz (or rev/s)' };
const exampleHits = (ex, v, unit) => { const m = /e\.g\. (−?[\d.]+) ([^ )(,]+(?:\([^)]*\))?)/.exec(ex || ''), u = m && unitOf(m[2]), a = unitOf(unit); return !!(u && a && Math.abs(Number(m[1]) * u.factor - v * a.factor) <= windowOf(v) * a.factor); };
const expectOf = (unit, v) => { const u = unitOf(unit); if (!u) return undefined; const ex = KIND_EXAMPLES[u.kind]; return exampleHits(ex, v, unit) && ALT_EXAMPLES[u.kind] ? ALT_EXAMPLES[u.kind] : ex; };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: rest.tolerance ?? windowOf(v), show: rest.show || Q(v, unit), expect: expectOf(unit, v), traps: trapsFor(v, traps) };
}
// A plain number (a percentage, a node count, decibels, a ratio), with the same window. unitWord names it beside the box.
function num(v, unitWord, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: `Your answer (${unitWord}, as a number)`, ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, code, feedback?] wrongs (the code's feedback is shown when there's none of its own).
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1] || 'wrong', w[2]))].sort((a, b) => (o.keepOrder === 'numeric' ? parseFloat(a.text) - parseFloat(b.text) : 0)), hints: o.hints, solution: o.solution });
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 18 skills (spec A2)
export const TOPICS = {
  'phys1.oscillations': ['restoring-force', 'spring-rate', 'period-frequency', 'shm-graphs', 'energy-in-shm'],
  'phys1.damping-and-resonance': ['damping', 'damping-types', 'driving-frequency', 'resonance'],
  'phys1.waves': ['wave-properties', 'wave-speed', 'wave-types', 'interference', 'standing-waves'],
  'phys1.sound': ['sound-waves', 'pitch-frequency', 'decibels', 'doppler']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'restoring-force': 'Hooke’s law and the restoring force', 'spring-rate': 'Spring rate and sag', 'period-frequency': 'Period and frequency of a spring and mass',
  'shm-graphs': 'Position, velocity and acceleration graphs', 'energy-in-shm': 'Spring and kinetic energy in a bounce',
  damping: 'Damping takes energy out', 'damping-types': 'Under-, critically and overdamped', 'driving-frequency': 'Driving frequency from speed and spacing', resonance: 'Resonance',
  'wave-properties': 'Wavelength, frequency, amplitude and period', 'wave-speed': 'v = fλ and the speed on a spoke', 'wave-types': 'Transverse and longitudinal waves',
  interference: 'Constructive and destructive interference', 'standing-waves': 'Standing waves, nodes and harmonics',
  'sound-waves': 'Sound as a longitudinal pressure wave', 'pitch-frequency': 'Pitch from a freehub’s clicks', decibels: 'The decibel scale', doppler: 'The Doppler effect'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'bounce', name: 'Springs and Simple Harmonic Motion', ideas: TOPICS['phys1.oscillations'] },
  { id: 'bumps', name: 'Damping and Resonance', ideas: TOPICS['phys1.damping-and-resonance'] },
  { id: 'spokes', name: 'Wave Properties', ideas: TOPICS['phys1.waves'] },
  { id: 'buzz', name: 'Sound', ideas: TOPICS['phys1.sound'] }
];

const S = SHOWN, T0 = STORY.first, R = STORY.rider;
const L = { b: 'beginner', i: 'intermediate', a: 'advanced' };
const TWO_PI = 2 * Math.PI;

// ================================================================ Lesson 1: Bounce
const X_MM = X_BOUNCE * 1000, E0 = FORK.E, AMAX = FORK.amax;
const L1 = {
  'bn-restore': choice(`${T0} pushes the fork down and holds it. The spring’s force on the front end points…`, 'up, back toward where it rests',
    [['down, the way it was pushed', 'same-direction'], ['sideways', 'same-direction', 'The spring pushes along its own length: back against the squash.'], ['nowhere: there’s no force until it moves', 'same-direction', 'A squashed spring pushes back even while it’s held still.']],
    { ideas: ['restoring-force'], level: L.b, hints: Hn('Which way did the fork move?', 'Does a spring push with you or against you?', 'Back toward rest.'), solution: 'A restoring force points back toward the rest position (F1).' }),
  'bn-force': qty(FORK.force, 'N', { ideas: ['restoring-force'], level: L.b, prompt: `The model spring is ${C0(K_FORK)} N/m. Squashed ${X_MM} mm, how hard does it push back?`,
    traps: [tr(K_FORK * X_MM, 'mm-not-m', 'Millimetres to metres first: 30 mm = 0.030 m.'), tr(K_FORK / X_BOUNCE, 'divided', 'Force is k × x, not k ÷ x.')], hints: Hn('F = kx.', 'x in metres: 0.030 m.', `${C0(K_FORK)} × 0.030.`), solution: `${C0(K_FORK)} × 0.030 = ${Q(FORK.force, 'N')}, pointing back up.` }),
  'bn-sign': choice('Why is there a minus sign in F = −kx (OpenStax)?', 'the force points opposite to the squash or stretch',
    [['the spring loses energy', 'same-direction'], ['the force gets smaller over time', 'same-direction'], ['k is negative for soft springs', 'same-direction', 'k is always positive: the minus is about direction.']],
    { ideas: ['restoring-force'], hints: Hn('Compare the directions.', 'Squash down…', '…push up.'), solution: 'The minus says “the other way”: it’s what makes the force restoring (F1).' }),
  'bn-k': qty(springRate(500, 0.0400), 'N/m', { ideas: ['spring-rate'], level: L.b, prompt: 'On the test bench, a 500 N push squashes a sample spring 40.0 mm. Its spring rate?',
    traps: [tr(500 * 0.0400, 'multiplied', 'k is force ÷ squash.'), tr(500 / 40, 'mm-not-m', '500 ÷ 40 is in N per mm: write N/mm, or use metres.')], hints: Hn('k = F ÷ x.', '0.0400 m.', '500 ÷ 0.0400.'), solution: `500 ÷ 0.0400 = ${Q(springRate(500, 0.04), 'N/m')} (= 12.5 N/mm).` }),
  'bn-sag-mm': qty(FORK.sagMm, 'mm', { ideas: ['spring-rate'], prompt: `The front end’s ${M_FRONT} kg sits on the ${C0(K_FORK)} N/m spring (g = ${G} m/s²). How far does the fork sink, in mm?`,
    traps: [tr(M_FRONT / K_FORK * 1000, 'forgot-g'), tr(K_FORK / (M_FRONT * G), 'inverted-ratio', 'x = mg ÷ k.')], hints: Hn('At rest, kx = mg.', 'x = mg ÷ k.', `${M_FRONT} × ${G} ÷ ${C0(K_FORK)} m.`), solution: `${M_FRONT} × ${G} ÷ ${C0(K_FORK)} = ${N(FORK.x0)} m = ${Q(FORK.sagMm, 'mm')}.` }),
  'bn-sag-pct': num(sagPercent(S.sag, TRAVEL_MM), 'percent', { ideas: ['spring-rate'], level: L.b, prompt: `${S.sag} mm of the fork’s ${TRAVEL_MM} mm of travel. Sag, as a percentage (the method in F15)?`,
    traps: [tr(TRAVEL_MM / S.sag, 'ratio-upside-down'), tr(S.sag / TRAVEL_MM, 'forgot-100')], hints: Hn('Share = sag ÷ travel.', '× 100 for a percentage.', `${S.sag} ÷ ${TRAVEL_MM} × 100.`), solution: `${N(sagPercent(S.sag, TRAVEL_MM))}%. A physics answer, not a target.` }),
  'bn-period': qty(FORK.T, 's', { ideas: ['period-frequency'], prompt: `${M_FRONT} kg on ${C0(K_FORK)} N/m. Period of one bounce, T = 2π√(m/k)?`,
    traps: [tr(Math.sqrt(M_FRONT / K_FORK), 'forgot-2pi', 'Don’t forget the 2π.'), tr(TWO_PI * Math.sqrt(K_FORK / M_FRONT), 'inverted-ratio', 'm on top, k below.'), tr(TWO_PI * M_FRONT / K_FORK, 'forgot-root')],
    hints: Hn('m ÷ k first.', `√${N(M_FRONT / K_FORK)} = ${N(Math.sqrt(M_FRONT / K_FORK))}.`, '× 2π.'), solution: `2π × ${N(Math.sqrt(M_FRONT / K_FORK))} = ${Q(FORK.T, 's')}.` }),
  'bn-freq': qty(1 / S.T, 'Hz', { ideas: ['period-frequency'], level: L.b, prompt: `T = ${S.T} s. The frequency?`,
    traps: [tr(FORK.w, 'omega-for-f'), tr(S.T, 'same-value')], hints: Hn('f = 1/T.', 'Bounces per second.', `1 ÷ ${S.T}.`), solution: `1 ÷ ${S.T} = ${Q(1 / S.T, 'Hz')}.` }),
  'bn-amp': choice(`${T0} pushes twice as far before letting go. Each bounce now takes…`, 'the same time',
    [['twice as long', 'amp-changes-period', 'A deeper push makes a bigger bounce, not a slower one.'], ['half as long', 'amp-changes-period'], ['four times as long', 'amp-changes-period']],
    { ideas: ['period-frequency'], hints: Hn('What’s in T = 2π√(m/k)?', 'Is the push depth in it?', 'No.'), solution: 'The period doesn’t depend on amplitude (F3).' }),
  'bn-heavier': qty(FORK.heavyT, 's', { ideas: ['period-frequency'], level: L.a, prompt: `A heavier rider puts ${M_HEAVY} kg on the same front. New period?`,
    traps: [tr(FORK.T * 1.5, 'linear-mass'), tr(FORK.T, 'same-value')], hints: Hn('Same formula.', `m = ${M_HEAVY}.`, `2π√(${M_HEAVY} ÷ ${C0(K_FORK)}).`), solution: `${Q(FORK.heavyT, 's')}: ${N(FORK.heavyT / FORK.T)} times as long, not 1.5.` }),
  'bn-x-t': qty(positionAt(X_MM, S.T, 0.050), 'mm', { ideas: ['shm-graphs'], level: L.a, prompt: `A ${X_MM} mm bounce, T = ${S.T} s, starting at the bottom (x = X at t = 0). Where is it 0.050 s later, x = X cos(2πt/T)? In mm.`,
    traps: [tr(X_MM * Math.cos(TWO_PI * 0.050 / S.T * Math.PI / 180), 'degrees-mode'), tr(X_MM, 'same-value')], hints: Hn(`2π × 0.050 ÷ ${S.T}.`, `That’s ${N(TWO_PI * 0.05 / S.T)} radians.`, `${X_MM} × cos(${N(TWO_PI * 0.05 / S.T)}), in radians.`),
    solution: `${X_MM} × cos(${N(TWO_PI * 0.05 / S.T)}) = ${Q(positionAt(X_MM, S.T, 0.05), 'mm')}.` }),
  'bn-graph-v': choice('On the position trace, where is the fork moving fastest?', 'where the trace crosses the middle line',
    [['at the top and bottom of the trace', 'graph-mixup', 'There it stops for an instant to turn round.'], ['halfway up', 'graph-mixup'], ['it’s the same everywhere', 'graph-mixup']],
    { ideas: ['shm-graphs'], level: L.b, hints: Hn('Fastest = steepest.', 'Where is the trace steepest?', 'At the middle.'), solution: 'Speed is greatest passing through the rest position.' }),
  'bn-graph-a': choice('At the deepest point of the bounce, the acceleration is…', 'largest, pointing back up toward the middle',
    [['zero, because it stops', 'graph-mixup', 'It stops for an instant, but the force is at its biggest.'], ['largest, pointing down', 'graph-mixup', 'The spring pushes back up, so the acceleration points up.'], ['smallest', 'graph-mixup']],
    { ideas: ['shm-graphs'], hints: Hn('Where is the spring force biggest?', 'F = ma.', 'Which way does it point?'), solution: 'At the ends the force, and so the acceleration, is largest and restoring.' }),
  'bn-amax': qty(AMAX, 'm/s²', { ideas: ['shm-graphs'], prompt: `The ${X_MM} mm bounce, ${C0(K_FORK)} N/m, ${M_FRONT} kg. The largest acceleration, kX ÷ m?`,
    traps: [tr(FORK.force, 'force-for-a'), tr(M_FRONT / (K_FORK * X_BOUNCE), 'inverted-ratio')], hints: Hn('The force at the end: kX.', 'a = F ÷ m.', `${C0(FORK.force)} ÷ ${M_FRONT}.`), solution: `${C0(FORK.force)} ÷ ${M_FRONT} = ${Q(AMAX, 'm/s²')}.` }),
  'bn-energy': qty(E0, 'J', { ideas: ['energy-in-shm'], level: L.b, prompt: `Energy stored in the spring at the ${X_MM} mm end of the bounce, ½kX²?`,
    traps: [tr(K_FORK * X_BOUNCE ** 2, 'forgot-half'), tr(0.5 * K_FORK * X_BOUNCE, 'forgot-square', 'Square the 0.030.')], hints: Hn('½kX².', '0.030².', `0.5 × ${C0(K_FORK)} × 0.0009.`), solution: `${Q(E0, 'J')}.` }),
  'bn-vmax': qty(FORK.vmax, 'm/s', { ideas: ['energy-in-shm'], prompt: `All ${N2(S.E)} J becomes motion at the middle. The top speed, X√(k/m)?`,
    traps: [tr(X_BOUNCE ** 2 * K_FORK / M_FRONT, 'forgot-root'), tr(AMAX, 'a-for-v')], hints: Hn('½kX² = ½mv².', `√(k/m) = √${K_FORK / M_FRONT}.`, `0.030 × ${N(FORK.w)}.`), solution: `0.030 × ${N(FORK.w)} = ${Q(FORK.vmax, 'm/s')}.` }),
  'bn-ke-mid': qty(kineticAt(K_FORK, X_BOUNCE, 0.015), 'J', { ideas: ['energy-in-shm'], level: L.a, prompt: `Halfway out (x = 15 mm), how much of the ${N2(S.E)} J is motion?`,
    traps: [tr(springEnergy(K_FORK, 0.015), 'pe-for-ke'), tr(E0 / 2, 'linear-energy')], hints: Hn('Spring energy at x: ½kx².', `½ × ${C0(K_FORK)} × 0.015² = ${N(springEnergy(K_FORK, 0.015))} J.`, 'The rest is motion.'),
    solution: `${N2(S.E)} − ${N(springEnergy(K_FORK, 0.015))} = ${Q(kineticAt(K_FORK, X_BOUNCE, 0.015), 'J')}.` }),
  'kc-bn-1': qty(8000 * 0.025, 'N', { ideas: ['restoring-force'], level: L.b, prompt: '8,000 N/m squashed 0.025 m. Force?', traps: [tr(8000 / 0.025, 'divided')], hints: Hn('F = kx.', 'x is already in metres.', '8,000 × 0.025.'), solution: `${Q(8000 * 0.025, 'N')}.` }),
  'kc-bn-2': qty(period(50, 15000), 's', { ideas: ['period-frequency'], prompt: '50 kg on 15,000 N/m. Period?', traps: [tr(Math.sqrt(50 / 15000), 'forgot-2pi')], hints: Hn('2π√(m/k).', '√(50 ÷ 15,000).', '× 2π.'), solution: `${Q(period(50, 15000), 's')}.` }),
  'kc-bn-3': choice('As the fork passes through the middle of a bounce, its energy is…', 'all motion (kinetic)', [['all in the spring', 'pe-for-ke', 'At the middle the spring isn’t squashed beyond rest: its share is zero.'], ['zero', 'pe-for-ke', 'With no damping the energy is all still there.'], ['split half and half', 'pe-for-ke']],
    { ideas: ['energy-in-shm'], level: L.b, hints: Hn('Is the spring squashed there?', 'Is it moving?', 'Fastest.'), solution: 'At the middle the spring holds none of the bounce’s energy, so it’s all kinetic (F4).' }),
  'kc-bn-4': qty(1 / 0.50, 'Hz', { ideas: ['period-frequency'], level: L.b, prompt: 'A bounce takes 0.50 s. Frequency?', traps: [tr(0.50, 'same-value')], hints: Hn('f = 1/T.', 'Bounces per second.', '1 ÷ 0.50.'), solution: `${Q(2, 'Hz')}.` })
};

// ================================================================ Lesson 2: Bump Run
const L2 = {
  'bm-damp-what': choice('What does a damper do to a bounce?', 'takes energy out of each bounce, so it dies away',
    [['makes the spring stiffer', 'damping-is-spring', 'That’s the spring’s job, k.'], ['changes the bounce’s rhythm only', 'damping-is-spring'], ['adds energy', 'damping-is-spring', 'A damper only takes energy out.']],
    { ideas: ['damping'], level: L.b, hints: Hn('Without it?', 'Where does the energy go?', 'Out as heat.'), solution: 'Damping removes energy each cycle (F5).' }),
  'bm-no-damp': choice('In the model with no damping at all, a pushed fork would…', 'keep bouncing forever',
    [['stop after one bounce', 'damping-is-spring'], ['stop at once', 'damping-is-spring'], ['slowly sink to the bottom', 'damping-is-spring']],
    { ideas: ['damping'], level: L.b, hints: Hn('Where could its energy go?', 'Nowhere.', 'So…'), solution: 'With no energy taken out, the bounce never ends.' }),
  'bm-energy-left': qty(energyAfterCycles(S.E, KEEP, 2), 'J', { ideas: ['damping'], prompt: `The model damper lets each bounce keep ${KEEP * 100}% of its energy (A3). Starting with ${N2(S.E)} J, what’s left after two cycles?`,
    traps: [tr(energyAfterCycles(S.E, KEEP, 1), 'one-step'), tr(S.E - 2 * KEEP, 'subtracted-percent')], hints: Hn('Each cycle: × 0.40.', 'Twice.', `${N2(S.E)} × 0.40².`), solution: `${N2(S.E)} × 0.16 = ${Q(energyAfterCycles(S.E, KEEP, 2), 'J')}.` }),
  'bm-amp-left': qty(amplitudeAfterCycles(X_MM, KEEP, 2), 'mm', { ideas: ['damping'], level: L.a, prompt: `Energy goes as X². The ${X_MM} mm bounce keeps 0.40² of its energy after two cycles. Its amplitude then, in mm?`,
    traps: [tr(X_MM * KEEP ** 2, 'energy-for-amplitude'), tr(X_MM, 'same-value')], hints: Hn('Energy × 0.16.', 'X × √0.16.', `${X_MM} × 0.40.`), solution: `${X_MM} × √0.16 = ${Q(amplitudeAfterCycles(X_MM, KEEP, 2), 'mm')}.` }),
  'bm-type-under': choice('Trace A overshoots the middle again and again, each swing smaller. It’s…', 'underdamped',
    [['critically damped', 'type-mixup'], ['overdamped', 'type-mixup'], ['undamped', 'type-mixup', 'An undamped bounce wouldn’t shrink.']],
    { ideas: ['damping-types'], level: L.b, hints: Hn('Does it overshoot?', 'More than once?', 'Light damping.'), solution: 'Underdamped (F5).' }),
  'bm-type-crit': choice('Trace B returns to the middle as fast as possible without overshooting (OpenStax’s words). It’s…', 'critically damped',
    [['underdamped', 'type-mixup'], ['overdamped', 'type-mixup', 'Overdamped also doesn’t overshoot, but it’s slower.'], ['undamped', 'type-mixup']],
    { ideas: ['damping-types'], hints: Hn('No overshoot.', 'Fastest.', 'F5’s phrase.'), solution: 'Critically damped (F5).' }),
  'bm-type-over': choice('Trace C creeps back slowly and never overshoots. It’s…', 'overdamped',
    [['underdamped', 'type-mixup'], ['critically damped', 'type-mixup', 'Critical is the fastest return; this is slower.'], ['undamped', 'type-mixup']],
    { ideas: ['damping-types'], level: L.b, hints: Hn('No overshoot.', 'Slow.', 'Too much damping.'), solution: 'Overdamped (F5).' }),
  'bm-drive': qty(drivingFrequency(4.0, D_BUMP), 'Hz', { ideas: ['driving-frequency'], level: L.b, prompt: `Bumps ${N1(D_BUMP)} m apart, ridden at 4.0 m/s. How often does the wheel hit one?`,
    traps: [tr(D_BUMP / 4.0, 'inverted-ratio', 'That’s seconds per bump. Flip it.')], hints: Hn('Bumps per second.', 'Metres per second ÷ metres per bump.', `4.0 ÷ ${N1(D_BUMP)}.`), solution: `${Q(drivingFrequency(4.0, D_BUMP), 'Hz')}.` }),
  'bm-drive-cm': qty(drivingFrequency(3.0, 0.80), 'Hz', { ideas: ['driving-frequency'], prompt: 'Bumps 80 cm apart at 3.0 m/s. Driving frequency?',
    traps: [tr(3.0 / 80, 'cm-not-m', 'Use 0.80 m.'), tr(3.0 * 0.80, 'multiplied')], hints: Hn('cm to m: 0.80 m.', 'v ÷ d.', '3.0 ÷ 0.80.'), solution: `${Q(drivingFrequency(3.0, 0.8), 'Hz')}.` }),
  'bm-gap-time': qty(drivingPeriod(4.0, D_BUMP), 's', { ideas: ['driving-frequency'], level: L.b, prompt: `At 4.0 m/s over the ${N1(D_BUMP)} m bumps, the time from one bump to the next?`,
    traps: [tr(4.0 / D_BUMP, 'inverted-ratio')], hints: Hn('Time = distance ÷ speed.', 'Metres between bumps ÷ metres per second.', `${N1(D_BUMP)} ÷ 4.0.`), solution: `${Q(drivingPeriod(4.0, D_BUMP), 's')}, the driving period.` }),
  'bm-res-speed': qty(resonanceSpeed(S.f, D_BUMP), 'm/s', { ideas: ['resonance'], prompt: `The fork’s natural frequency is ${S.f} Hz. Over the ${N1(D_BUMP)} m bumps, at what speed do the bumps match it?`,
    traps: [tr(D_BUMP / S.f, 'inverted-ratio'), tr(TWO_PI * S.f * D_BUMP, 'omega-for-f', 'Use f in hertz, not 2πf.')], hints: Hn('f_drive = v ÷ d.', 'v = f × d: speed is frequency times spacing.', `v = ${S.f} × ${N1(D_BUMP)}.`), solution: `${Q(resonanceSpeed(S.f, D_BUMP), 'm/s')}, about ${Math.round(resonanceSpeed(S.f, D_BUMP) * 3.6)} km/h. Over ${N1(D_BUMP)} m bumps the number stays the same; the unit changes from Hz to m/s.` }),
  'bm-res-which': choice(`Over the ${N1(D_BUMP)} m bumps, which speed shakes this fork hardest?`, '2.5 m/s',
    [['1.0 m/s', 'faster-is-worse', 'That’s 1 bump a second: slower than the fork’s own rhythm.'], ['5.0 m/s', 'faster-is-worse', 'That’s 5 bumps a second: too fast for the fork to follow.'], ['10 m/s', 'faster-is-worse']], { keepOrder: 'numeric',
      ideas: ['resonance'], level: L.b, hints: Hn('Which speed makes about 2.5 bumps a second?', 'The fork’s f is 2.52 Hz.', 'Match them.'), solution: '2.5 m/s puts the bumps at the fork’s own frequency (F6).' }),
  'bm-res-spacing': qty(5.0 / S.f, 'm', { ideas: ['resonance'], prompt: `At 5.0 m/s, what bump spacing would hit this fork’s ${S.f} Hz?`,
    traps: [tr(5.0 * S.f, 'multiplied')], hints: Hn('d = v ÷ f.', 'Metres per second ÷ bumps per second = metres per bump.', `5.0 ÷ ${S.f}.`), solution: `${Q(5.0 / S.f, 'm')}.` }),
  'bm-res-damp': choice('With more damping, the resonance peak gets…', 'lower and wider',
    [['taller and narrower', 'damping-removes-resonance'], ['moves to a much higher speed', 'damping-removes-resonance', 'Damping changes the peak’s size, not where it sits (much).'], ['disappears for every speed', 'damping-removes-resonance']],
    { ideas: ['resonance'], hints: Hn('F6: less damping, narrower.', 'So more damping…', '…and smaller.'), solution: '“The less the damping, the narrower the resonance” (F6); heavy damping keeps the bounce small.' }),
  'bm-res-stiffer': qty(resonanceSpeed(frequency(M_FRONT, K_STIFF), D_BUMP), 'm/s', { ideas: ['resonance'], level: L.a, prompt: `A stiffer ${C0(K_STIFF)} N/m spring on the same ${M_FRONT} kg front. Over the ${N1(D_BUMP)} m bumps, the new resonance speed?`,
    traps: [tr(FORK.f * 1.5, 'linear-stiffness'), tr(FORK.f, 'same-value')], hints: Hn('New f = (1/2π)√(k/m).', `√${K_STIFF / M_FRONT} = ${N1(Math.sqrt(K_STIFF / M_FRONT))}; ÷ 2π.`, `× ${N1(D_BUMP)} m.`),
    solution: `f = ${Q(frequency(M_FRONT, K_STIFF), 'Hz')}, so ${Q(resonanceSpeed(frequency(M_FRONT, K_STIFF), D_BUMP), 'm/s')}.` }),
  'kc-bm-1': choice('Which returns to rest fastest without overshooting?', 'critically damped', [['underdamped', 'type-mixup', 'Underdamped overshoots.'], ['overdamped', 'type-mixup', 'Overdamped is slower.'], ['undamped', 'type-mixup', 'Undamped never settles.']],
    { ideas: ['damping-types'], level: L.b, hints: Hn('No overshoot.', 'Fastest.', 'OpenStax’s words: “as quickly as possible”.'), solution: 'Critically damped (F5).' }),
  'kc-bm-2': qty(drivingFrequency(3.0, 0.60), 'Hz', { ideas: ['driving-frequency'], level: L.b, prompt: 'Bumps 0.60 m apart at 3.0 m/s. Driving frequency?', traps: [tr(0.60 / 3.0, 'inverted-ratio')], hints: Hn('v ÷ d.', 'Bumps per second.', '3.0 ÷ 0.60.'), solution: `${Q(drivingFrequency(3, 0.6), 'Hz')}.` }),
  'kc-bm-3': choice('Resonance happens when…', 'the driving frequency matches the natural frequency', [['the bumps are as big as possible', 'faster-is-worse'], ['the speed is as high as possible', 'faster-is-worse'], ['there’s no spring', 'faster-is-worse', 'With no spring there’s no natural frequency to match.']],
    { ideas: ['resonance'], level: L.b, hints: Hn('Two frequencies.', 'Which two?', 'Equal.'), solution: 'Matching frequencies (F6).' }),
  'kc-bm-4': qty(energyAfterCycles(2.0, KEEP, 1), 'J', { ideas: ['damping'], prompt: '2.0 J of bounce, keeping 40% a cycle. After one cycle?', traps: [tr(2.0 - KEEP, 'subtracted-percent')], hints: Hn('× 0.40.', 'One cycle.', '2.0 × 0.40.'), solution: `${Q(energyAfterCycles(2, KEEP, 1), 'J')}.` })
};

// ================================================================ Lesson 3: Spoke Song
const VSP = stringWaveSpeed(T_SPOKE, MU_SPOKE), F1X = harmonicFrequency(1, VSP, L_SPOKE);
const L3 = {
  'sw-parts': choice('On the drawn wave, the distance from one crest to the next is the…', 'wavelength',
    [['amplitude', 'amp-for-lambda', 'Amplitude is middle to crest.'], ['frequency', 'amp-for-lambda', 'Frequency is waves per second, not a length.'], ['period', 'amp-for-lambda', 'The period is a time.']],
    { ideas: ['wave-properties'], level: L.b, hints: Hn('Crest to crest.', 'A length.', 'λ.'), solution: 'Wavelength (F7).' }),
  'sw-amp': choice('Pluck the spoke harder: a bigger amplitude. Does the wave run along it faster?', 'no: amplitude doesn’t change the speed',
    [['yes, twice as fast', 'amp-changes-speed'], ['yes, a little', 'amp-changes-speed'], ['it stops', 'amp-changes-speed']],
    { ideas: ['wave-properties'], hints: Hn('What sets the speed on a spoke?', 'Tension and mass per metre.', 'Not amplitude.'), solution: 'Amplitude is independent of wave speed (F7).' }),
  'sw-period': qty(1000 / 250, 'ms', { ideas: ['wave-properties'], level: L.b, prompt: 'A wave at 250 Hz. Its period, in ms?',
    traps: [tr(250, 'same-value'), tr(0.25, 'inverted-ratio')], hints: Hn('T = 1/f.', '1 ÷ 250 s.', '× 1,000 for ms.'), solution: `${N(1 / 250)} s = ${Q(4, 'ms')}.` }),
  'sw-type-spoke': choice('A plucked spoke swings sideways while the wave runs along it. That’s a…', 'transverse wave',
    [['longitudinal wave', 'type-mixup'], ['sound wave', 'type-mixup', 'The sound comes later, in the air. On the spoke the steel swings across.'], ['standing still', 'type-mixup']],
    { ideas: ['wave-types'], level: L.b, hints: Hn('Which way does the steel move?', 'Across the wave’s path.', 'Transverse.'), solution: 'Transverse (F7).' }),
  'sw-type-sound': choice('The spoke’s note travels through the air to your ear as a…', 'longitudinal wave',
    [['transverse wave', 'type-mixup'], ['standing wave', 'type-mixup'], ['beam of light', 'type-mixup']],
    { ideas: ['wave-types'], level: L.b, hints: Hn('Which way does the air move?', 'Back and forth along the path.', 'Longitudinal.'), solution: 'Sound in air is longitudinal (F9).' }),
  'sw-speed': qty(waveSpeed(250, 0.60), 'm/s', { ideas: ['wave-speed'], level: L.b, prompt: 'A wave at 250 Hz with a wavelength of 0.60 m. Its speed?',
    traps: [tr(250 / 0.60, 'divided'), tr(0.60 / 250, 'inverted-ratio')], hints: Hn('v = fλ.', 'Hertz × metres.', '250 × 0.60.'), solution: `${Q(waveSpeed(250, 0.6), 'm/s')}.` }),
  'sw-string-v': qty(VSP, 'm/s', { ideas: ['wave-speed'], prompt: `The model spoke: ${C0(T_SPOKE)} N of tension, ${MU_SPOKE.toFixed(4)} kg per metre. Wave speed along it, v = √(T ÷ μ)?`,
    traps: [tr(T_SPOKE / MU_SPOKE, 'forgot-root'), tr(Math.sqrt(MU_SPOKE / T_SPOKE), 'inverted-ratio')], hints: Hn('T ÷ μ first.', `${C0(T_SPOKE / MU_SPOKE)}.`, 'Square root.'), solution: `√${C0(T_SPOKE / MU_SPOKE)} = ${Q(VSP, 'm/s')}.` }),
  'sw-lambda1': qty(harmonicWavelength(1, L_SPOKE), 'm', { ideas: ['standing-waves'], level: L.b, prompt: `The spoke is ${L_SPOKE} m between its ends. The longest standing wave fits half a wavelength. λ₁?`,
    traps: [tr(L_SPOKE, 'half-wave')], hints: Hn('L = λ ÷ 2.', 'λ = 2L.', `2 × ${L_SPOKE}.`), solution: `${Q(harmonicWavelength(1, L_SPOKE), 'm')}.` }),
  'sw-f1': qty(F1X, 'Hz', { ideas: ['standing-waves'], prompt: `v = ${N(VSP)} m/s, λ₁ = ${S.lambda1} m. The spoke’s fundamental, f₁ = v ÷ 2L?`,
    traps: [tr(VSP / L_SPOKE, 'forgot-2'), tr(2 * L_SPOKE / VSP, 'inverted-ratio')], hints: Hn('f = v ÷ λ.', `λ₁ = ${S.lambda1}.`, `${N(VSP)} ÷ ${S.lambda1}.`), solution: `${Q(F1X, 'Hz')} (${N1(F1X)} Hz).` }),
  'sw-f3': qty(3 * S.f1, 'Hz', { ideas: ['standing-waves'], prompt: `f₁ = ${S.f1} Hz. The third harmonic?`,
    traps: [tr(2 * S.f1, 'wrong-harmonic', 'That’s the second.'), tr(S.f1, 'same-value')], hints: Hn('fₙ = n × f₁.', 'n = 3.', `3 × ${S.f1}.`), solution: `${Q(3 * S.f1, 'Hz')}.` }),
  'sw-nodes': num(nodeCount(3), 'number of nodes', { ideas: ['standing-waves'], prompt: 'How many nodes does the third harmonic have, counting both ends?',
    traps: [tr(3, 'forgot-end'), tr(2, 'forgot-end')], hints: Hn('Draw three loops.', 'A node between each pair, and one at each end.', 'Count.'), solution: 'n + 1 nodes, counting the two ends.' }),
  'sw-tight': qty(harmonicFrequency(1, stringWaveSpeed(4 * T_SPOKE, MU_SPOKE), L_SPOKE), 'Hz', { ideas: ['standing-waves'], level: L.a, prompt: `${T0} makes the spoke four times as tight: ${C0(4 * T_SPOKE)} N. Its new fundamental?`,
    traps: [tr(4 * F1X, 'linear-tension'), tr(F1X, 'same-value')], hints: Hn(`New v = √(${C0(4 * T_SPOKE)} ÷ ${MU_SPOKE.toFixed(4)}).`, `${N(stringWaveSpeed(4 * T_SPOKE, MU_SPOKE))} m/s.`, `÷ ${S.lambda1}.`),
    solution: `${Q(harmonicFrequency(1, stringWaveSpeed(4 * T_SPOKE, MU_SPOKE), L_SPOKE), 'Hz')}: twice the note, an octave (F17).` }),
  'sw-con': qty(superpose(3.0, 2.0), 'mm', { ideas: ['interference'], level: L.b, prompt: 'Two pulses, 3.0 mm and 2.0 mm, meet crest on crest. Height where they overlap, in mm?',
    traps: [tr(3.0 - 2.0, 'subtracted')], hints: Hn('In step: add.', 'Both crests point the same way.', '3.0 + 2.0.'), solution: `${Q(5, 'mm')}, constructive (F8).` }),
  'sw-des': qty(superpose(3.0, -2.0), 'mm', { ideas: ['interference'], prompt: 'The same pulses meet crest on trough. Height where they overlap, in mm?',
    traps: [tr(3.0 + 2.0, 'added')], hints: Hn('Out of step: subtract.', 'The trough pulls the other way.', '3.0 − 2.0.'), solution: `${Q(1, 'mm')}, destructive (F8).` }),
  'sw-cancel': choice('Two equal waves meet exactly out of step. Where they overlap…', 'they cancel to zero',
    [['they double', 'added'], ['one wins', 'added', 'They’re equal: neither wins.'], ['they bounce off', 'added', 'Waves pass through each other; while they overlap, they add.']],
    { ideas: ['interference'], level: L.b, hints: Hn('Equal sizes.', 'Opposite directions.', 'Subtract.'), solution: 'Total destructive interference (F8).' }),
  'kc-sw-1': qty(waveSpeed(400, 0.30), 'm/s', { ideas: ['wave-speed'], level: L.b, prompt: '400 Hz with λ = 0.30 m. Speed?', traps: [tr(400 / 0.30, 'divided')], hints: Hn('v = fλ.', 'Multiply.', '400 × 0.30.'), solution: `${Q(waveSpeed(400, 0.3), 'm/s')}.` }),
  'kc-sw-2': choice('In a longitudinal wave, the material moves…', 'back and forth along the wave’s direction', [['across the direction', 'type-mixup'], ['in circles', 'type-mixup'], ['not at all', 'type-mixup']],
    { ideas: ['wave-types'], level: L.b, hints: Hn('“Longitudinal”: along.', 'Like sound in air.', 'Squeezes and stretches.'), solution: 'Along the direction of travel (F7).' }),
  'kc-sw-3': qty(harmonicFrequency(1, 300, 0.50), 'Hz', { ideas: ['standing-waves'], prompt: 'A string 0.50 m long with waves at 300 m/s. Fundamental?', traps: [tr(300 / 0.50, 'forgot-2')], hints: Hn('v ÷ 2L.', '2L = 1.0 m.', '300 ÷ 1.0.'), solution: `${Q(harmonicFrequency(1, 300, 0.5), 'Hz')}.` }),
  'kc-sw-4': choice('Crest meets crest. That’s…', 'constructive interference', [['destructive interference', 'subtracted'], ['a node', 'subtracted'], ['a standing wave', 'subtracted']],
    { ideas: ['interference'], level: L.b, hints: Hn('In step.', 'They add.', 'Bigger.'), solution: 'Constructive (F8).' })
};

// ================================================================ Lesson 4: Freehub
const DB1 = decibels(I_HUB);
const L4 = {
  'fh-long': choice('The freehub’s buzz reaches you as…', 'a longitudinal pressure wave in the air',
    [['a transverse wave in the air', 'type-mixup'], ['tiny bits of the hub flying out', 'type-mixup', 'Only the disturbance travels; the air passes it along.'], ['light', 'type-mixup']],
    { ideas: ['sound-waves'], level: L.b, hints: Hn('What carries it?', 'Squeezes and stretches.', 'Along the path.'), solution: 'Compressions and rarefactions, a longitudinal pressure wave (F9).' }),
  'fh-vacuum': choice('Could you hear the freehub in a vacuum?', 'no: sound needs matter to travel through',
    [['yes, just quieter', 'type-mixup', 'Sound is a disturbance of matter: with no matter, there’s nothing to pass it on.'], ['yes, louder', 'type-mixup'], ['yes, higher', 'type-mixup']],
    { ideas: ['sound-waves'], level: L.b, hints: Hn('What does sound disturb?', 'Matter.', 'None there.'), solution: 'Sound is a disturbance of matter (F9).' }),
  'fh-lambda': qty(V_SOUND / S.c54, 'm', { ideas: ['sound-waves'], prompt: `A ${S.c54} Hz buzz in 20 °C air (${V_SOUND} m/s, OpenStax). Its wavelength?`,
    traps: [tr(S.c54 / V_SOUND, 'inverted-ratio'), tr(V_SOUND * S.c54, 'multiplied')], hints: Hn('λ = v ÷ f.', 'Metres per second ÷ waves per second.', `${V_SOUND} ÷ ${S.c54}.`), solution: `${Q(V_SOUND / S.c54, 'm')}.` }),
  'fh-angle': qty(engagementAngle(54), '°', { ideas: ['pitch-frequency'], level: L.b, prompt: 'A hub with 54 engagement points. Its engagement angle, 360° ÷ points (as one maker’s page explains, F18)?',
    traps: [tr(54 / 360, 'inverted-ratio')], hints: Hn('A full turn is 360°.', 'Shared among 54.', '360 ÷ 54.'), solution: `${Q(engagementAngle(54), '°')}.` }),
  'fh-revs': qty(turnsPerSecond(V_COAST, CIRC), 'rev/s', { ideas: ['pitch-frequency'], prompt: `${R} coasts at ${N1(V_COAST)} m/s. The wheel’s circumference is ${N2(CIRC)} m (model). Turns per second?`,
    traps: [tr(V_COAST * CIRC, 'multiplied'), tr(CIRC / V_COAST, 'inverted-ratio')], hints: Hn(`One turn moves the bike ${N2(CIRC)} m.`, 'Metres per second ÷ metres per turn.', `${N1(V_COAST)} ÷ ${N2(CIRC)}.`), solution: `${Q(turnsPerSecond(V_COAST, CIRC), 'rev/s')}.` }),
  'fh-clicks': qty(54 * S.rev, 'Hz', { ideas: ['pitch-frequency'], prompt: `54 points, ${S.rev} turns per second. Clicks per second, the buzz’s frequency?`,
    traps: [tr(S.rev, 'forgot-points'), tr(54 / S.rev, 'divided')], hints: Hn('One click per point per turn.', '× 54.', `54 × ${S.rev}.`), solution: `${Q(54 * S.rev, 'Hz')} (${N1(54 * S.rev)} Hz).` }),
  'fh-clicks-36': qty(clickFrequency(36, V_COAST, CIRC), 'Hz', { ideas: ['pitch-frequency'], level: L.b, prompt: 'The same speed with a 36-point hub?',
    traps: [tr(clickFrequency(54, V_COAST, CIRC), 'wrong-hub', 'That’s the 54-point hub.')], hints: Hn('Same turns per second.', '× 36.', `36 × ${S.rev}.`), solution: `${Q(clickFrequency(36, V_COAST, CIRC), 'Hz')}.` }),
  'fh-pitch': choice('Same speed: which hub buzzes at the higher pitch?', 'the 54-point hub',
    [['the 36-point hub', 'wrong-hub', 'Fewer points, fewer clicks each turn: a lower buzz.'], ['they’re the same', 'wrong-hub'], ['it depends on the colour', 'wrong-hub', 'Colour doesn’t change the clicks per second.']],
    { ideas: ['pitch-frequency'], level: L.b, hints: Hn('Pitch is frequency (F10).', 'More points, more clicks a turn.', 'Compare 54 and 36.'), solution: '54 points: more clicks per second, a higher pitch.' }),
  'fh-faster': qty(clickFrequency(54, V_FAST, CIRC), 'Hz', { ideas: ['pitch-frequency'], prompt: `${R} coasts at ${V_FAST} m/s with the 54-point hub. Click frequency?`,
    traps: [tr(clickFrequency(54, V_COAST, CIRC), 'same-value')], hints: Hn(`Turns: ${V_FAST} ÷ ${N2(CIRC)}.`, '× 54.', `Or double ${S.c54}.`), solution: `${Q(clickFrequency(54, V_FAST, CIRC), 'Hz')} (${N1(clickFrequency(54, V_FAST, CIRC))} Hz).` }),
  'fh-db': num(DB1, 'dB', { ideas: ['decibels'], prompt: `One hub’s sound reaches the listener at ${sci(I_HUB)} W/m² (model). Its level, β = 10 log₁₀(I ÷ 10⁻¹²), in dB?`,
    traps: [tr(Math.log10(I_HUB / I0), 'forgot-10'), tr(10 * Math.log10(I0 / I_HUB), 'inverted-ratio')], hints: Hn('I ÷ I₀ = 10⁶.', 'log₁₀ counts the powers of ten.', '× 10.'), solution: `10 × log₁₀(10⁶) = ${N(DB1)} dB, about normal conversation (F11).` }),
  'fh-db-two': num(decibels(2 * I_HUB), 'dB', { ideas: ['decibels'], level: L.a, prompt: `Two equal hubs together, each ${N(DB1)} dB. The level now, in dB?`,
    traps: [tr(2 * DB1, 'added-db'), tr(DB1, 'same-value')], hints: Hn('Intensities add: ×2.', '×2 adds about 3 dB (F11).', `10 log₁₀(2 × 10⁶).`), solution: `${N1(decibels(2 * I_HUB))} dB.` }),
  'fh-db-ten': num(decibels(10 * I_HUB), 'dB', { ideas: ['decibels'], prompt: `Ten equal hubs, each ${N(DB1)} dB. The level, in dB?`,
    traps: [tr(10 * DB1, 'added-db'), tr(DB1, 'same-value')], hints: Hn('Intensity × 10.', '×10 adds 10 dB.', `${N(DB1)} + 10.`), solution: `${N1(decibels(10 * I_HUB))} dB.` }),
  'fh-db-ratio': num(10 ** ((80 - 60) / 10), 'times as intense', { ideas: ['decibels'], level: L.a, prompt: 'One sound is 80 dB, another 60 dB. How many times the intensity is the louder?',
    traps: [tr(80 - 60, 'linear-db'), tr(80 / 60, 'ratio-of-db')], hints: Hn('A 20 dB gap.', 'Every 10 dB is ×10.', '×10 twice.'), solution: '10 × 10: a hundred times the intensity.' }),
  'fh-dop-app': qty(dopplerSource(S.c54fast, V_FAST, true), 'Hz', { ideas: ['doppler'], prompt: `${R}’s hub buzzes at ${S.c54fast} Hz as he rides toward you at ${V_FAST} m/s; sound at ${V_SOUND} m/s. What do you hear? f × ${V_SOUND} ÷ (${V_SOUND} − ${V_FAST})`,
    traps: [tr(dopplerSource(S.c54fast, V_FAST, false), 'doppler-reversed', 'Coming toward you: higher, so subtract in the bottom.'), tr(S.c54fast, 'same-value')], hints: Hn('Approaching: higher.', `${V_SOUND} − ${V_FAST} = ${V_SOUND - V_FAST}.`, `${S.c54fast} × ${V_SOUND} ÷ ${V_SOUND - V_FAST}.`),
    solution: `${Q(dopplerSource(S.c54fast, V_FAST, true), 'Hz')} (${N1(dopplerSource(S.c54fast, V_FAST, true))} Hz).` }),
  'fh-dop-rec': qty(dopplerSource(S.c54fast, V_FAST, false), 'Hz', { ideas: ['doppler'], prompt: `And as he rides away at ${V_FAST} m/s?`,
    traps: [tr(dopplerSource(S.c54fast, V_FAST, true), 'doppler-reversed'), tr(S.c54fast, 'same-value')], hints: Hn('Going away: lower.', `${V_SOUND} + ${V_FAST}.`, `${S.c54fast} × ${V_SOUND} ÷ ${V_SOUND + V_FAST}.`),
    solution: `${Q(dopplerSource(S.c54fast, V_FAST, false), 'Hz')} (${N1(dopplerSource(S.c54fast, V_FAST, false))} Hz).` }),
  'fh-dop-why': choice(`Why is the buzz higher as ${R} comes toward you?`, 'each wave starts a little closer, so the waves bunch up ahead of him',
    [['the hub spins faster', 'doppler-reversed', 'The hub spins just the same; only the listener’s pitch changes.'], ['sound is faster toward you', 'doppler-reversed', 'Sound runs at 343 m/s through still air either way.'], ['the air gets thinner', 'doppler-reversed']],
    { ideas: ['doppler'], hints: Hn('He moves between clicks.', 'The next wave starts nearer you.', 'Shorter wavelength, higher f.'), solution: 'The source’s motion squeezes the waves ahead (F12).' }),
  'fh-dop-rider': choice(`What does ${R} himself hear from his own hub as he rides?`, 'no shift: he moves with the source',
    [['higher', 'doppler-reversed'], ['lower', 'doppler-reversed'], ['higher then lower', 'doppler-reversed', 'That’s what someone standing by the trail hears.']],
    { ideas: ['doppler'], level: L.a, hints: Hn('Does the distance to the hub change?', 'No.', 'So…'), solution: 'Only relative motion between source and listener shifts the pitch.' }),
  'kc-fh-1': choice('Sound in air is a…', 'longitudinal wave', [['transverse wave', 'type-mixup'], ['standing wave', 'type-mixup'], ['ray', 'type-mixup']],
    { ideas: ['sound-waves'], level: L.b, hints: Hn('Squeezes along the path.', 'Compressions and rarefactions.', 'Along.'), solution: 'Longitudinal (F9).' }),
  'kc-fh-2': qty(clickFrequency(36, 3.0, 1), 'Hz', { ideas: ['pitch-frequency'], level: L.b, prompt: '36 points at 3.0 turns per second. Clicks per second?', traps: [tr(3.0, 'forgot-points')], hints: Hn('points × turns.', 'One click per point per turn.', '36 × 3.0.'), solution: `${Q(108, 'Hz')}.` }),
  'kc-fh-3': num(65 + 10 * Math.log10(100), 'dB', { ideas: ['decibels'], prompt: 'A 65 dB sound, made 100 times as intense. New level?', traps: [tr(65 * 100, 'added-db'), tr(165, 'linear-db', '×100 isn’t +100 dB.')], hints: Hn('×10 → +10 dB.', '×100 → +20 dB.', '65 + 20.'), solution: '85 dB.' }),
  'kc-fh-4': choice('A rider moving away from you: the pitch you hear is…', 'lower than the hub’s own', [['higher', 'doppler-reversed'], ['the same', 'doppler-reversed'], ['silent', 'doppler-reversed']],
    { ideas: ['doppler'], level: L.b, hints: Hn('Waves spread out behind.', 'Longer λ.', 'Lower f.'), solution: 'Lower (F12).' })
};

// ================================================================ practice sheets (A7)
export function bouncePractice(n) {
  const [m, k] = pick(P_BN, n, 7), T = period(m, k);
  return arrange({ brief: `A new front: ${m} kg on ${C0(k)} N/m.`, sheet: { period: [m, k] },
    'p-bn-period': qty(T, 's', { ideas: ['period-frequency'], prompt: `${m} kg on ${C0(k)} N/m (model). Period of one bounce?`,
      traps: [tr(Math.sqrt(m / k), 'forgot-2pi'), tr(TWO_PI * Math.sqrt(k / m), 'inverted-ratio')], hints: Hn('T = 2π√(m/k).', `√(${m} ÷ ${C0(k)}) first.`, '× 2π.'), solution: `2π × ${N(Math.sqrt(m / k))} = ${Q(T, 's')}.` }) }, 'v' + n);
}
export function bumpPractice(n) {
  const [d, v] = pick(P_BM, n, 7), f = drivingFrequency(v, d);
  return arrange({ brief: `New bumps: ${N(d)} m apart at ${v} m/s.`, sheet: { drive: [d, v] },
    'p-bm-drive': qty(f, 'Hz', { ideas: ['driving-frequency'], prompt: `Bumps ${N(d)} m apart, ridden at ${v} m/s (model values). Driving frequency?`,
      traps: d === v ? [] : [tr(d / v, 'inverted-ratio')], hints: Hn('Bumps per second.', 'Metres per second ÷ metres per bump.', `${v} ÷ ${N(d)}.`), solution: `${Q(f, 'Hz')}.` }) }, 'v' + n);
}
export function spokePractice(n) {
  const [Ls, T, mu] = pick(P_SW, n, 7), v = stringWaveSpeed(T, mu), f = harmonicFrequency(1, v, Ls);
  return arrange({ brief: `A new spoke: ${N(Ls)} m at ${C0(T)} N, ${mu.toFixed(3)} kg/m.`, sheet: { spoke: [Ls, T, mu] },
    'p-sw-f1': qty(f, 'Hz', { ideas: ['standing-waves'], prompt: `A spoke ${N(Ls)} m long at ${C0(T)} N, ${mu.toFixed(3)} kg per metre (model values). Its fundamental?`,
      traps: [tr(v / Ls, 'forgot-2'), tr(harmonicFrequency(1, T / mu, Ls), 'forgot-root')], hints: Hn('v = √(T ÷ μ) first.', 'f₁ = v ÷ 2L.', `2L = ${N(2 * Ls)} m.`), solution: `v = ${N(v)} m/s; ${N(v)} ÷ ${N(2 * Ls)} = ${Q(f, 'Hz')}.` }) }, 'v' + n);
}
export function buzzPractice(n) {
  const [p, v, C] = pick(P_FH, n, 7), f = clickFrequency(p, v, C);
  return arrange({ brief: `A new coast: ${p} points at ${v} m/s on a ${N2(C)} m wheel.`, sheet: { clicks: [p, v, C] },
    'p-fh-clicks': qty(f, 'Hz', { ideas: ['pitch-frequency'], prompt: `A ${p}-point hub coasting at ${v} m/s on a ${N2(C)} m wheel (model values). Click frequency?`,
      traps: [tr(v / C, 'forgot-points'), tr(p * v * C, 'multiplied')], hints: Hn('Turns per second = v ÷ C.', `× ${p} points.`, `${p} × ${v} ÷ ${N2(C)}.`), solution: `${Q(f, 'Hz')}.` }) }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Test Sheet
const SAVED = `(Saved for your tutor and printed on the ${STORY.report}.)`;
export const WRITTEN = {
  'bn-write': { skills: ['period-frequency'], label: 'Does a harder push bounce faster? (Lesson 1)', prompt: `${T0} asks: “If I push the bars down harder, does the fork bounce faster?” Answer with your numbers. ${SAVED}`,
    sample: `No. The period is T = 2π√(m/k) = about ${N(FORK.T)} s for the ${M_FRONT} kg front on ${C0(K_FORK)} N/m, and the push depth isn’t in it. A harder push makes a taller bounce, with more energy and a higher top speed, but each bounce still takes the same time. Only a different mass or spring would change the rhythm: ${M_HEAVY} kg makes it ${N(FORK.heavyT)} s.` },
  'bm-write': { skills: ['resonance'], label: 'Why one speed feels awful (Lesson 2)', prompt: `${R} says the ${N1(D_BUMP)} m bumps feel awful at one speed and fine both slower and faster. Explain it to him with your numbers. ${SAVED}`,
    sample: `The bumps push the fork at the driving frequency, v ÷ d. The fork has its own natural frequency, about ${S.f} Hz. When they match, near ${S.f} m/s over ${N1(D_BUMP)} m bumps, every bump arrives at the right moment and the bounce builds up: resonance. Slower or faster, the bumps fight the fork’s rhythm and the bounce stays small. These are model speeds for the physics, not riding advice.` },
  'sw-write': { skills: ['standing-waves'], label: 'The spoke’s note (Lesson 3)', prompt: `${T0} asks: “Why does a tighter spoke ring higher, but not four times higher when it’s four times as tight? And why don’t mechanics true a wheel by ear alone?” ${SAVED}`,
    sample: `The note is the spoke’s fundamental, f₁ = v ÷ 2L, and the wave speed is v = √(T ÷ μ). Four times the tension only doubles v, because of the square root, so the note goes from about ${Math.round(F1X)} Hz to about ${Math.round(2 * F1X)} Hz: an octave, not four times. Pitch tells you a spoke is tighter, but truing a wheel is a trained mechanic’s job, not a matter of matching notes.` },
  'fh-write': { skills: ['doppler'], label: 'The freehub as Teo passes (Lesson 4)', prompt: `For the ${STORY.report}: describe the freehub’s sound as ${R} rides past at ${V_FAST} m/s, from what it is, to its pitch, to how it changes as he passes. Use your numbers. ${SAVED}`,
    sample: `Coasting, the pawls click once per engagement point each turn: 54 × ${N(turnsPerSecond(V_FAST, CIRC))} turns a second is about ${Math.round(clickFrequency(54, V_FAST, CIRC))} clicks a second, so the buzz is about ${Math.round(clickFrequency(54, V_FAST, CIRC))} Hz. It reaches us as a longitudinal pressure wave in the air at 343 m/s. As he comes toward us the waves bunch up and we hear about ${Math.round(dopplerSource(S.c54fast, V_FAST, true))} Hz; as he rides away they spread out and it drops to about ${Math.round(dopplerSource(S.c54fast, V_FAST, false))} Hz. ${R} himself hears no change.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'bounce', n: 1, title: 'Springs and Simple Harmonic Motion', short: 'Springs and Simple Harmonic Motion', minutes: '35', focus: 'Springs and Simple Harmonic Motion', badge: 'Springs and Simple Harmonic Motion', blurb: 'The fork as a spring and a mass: Hooke’s law, the sag, the period of a bounce, its graphs and its energy.', graded: Object.keys(L1) },
  { id: 'bumps', n: 2, title: 'Damping and Resonance', short: 'Damping and Resonance', minutes: '35', focus: 'Damping and Resonance', badge: 'Damping and Resonance', blurb: 'How a damper ends a bounce, the three kinds of damping, how often evenly spaced bumps push the fork, and the speed where they match it.', graded: Object.keys(L2) },
  { id: 'spokes', n: 3, title: 'Wave Properties', short: 'Wave Properties', minutes: '35', focus: 'Wave Properties', badge: 'Wave Properties', blurb: 'Wave words, v = fλ, transverse and longitudinal waves, interference, and the standing waves that make a spoke ring.', graded: Object.keys(L3) },
  { id: 'buzz', n: 4, title: 'Sound', short: 'Sound', minutes: '35', focus: 'Sound', badge: 'Sound', blurb: 'The freehub’s buzz: sound as a pressure wave, pitch from clicks, the decibel scale, and the Doppler shift as Teo rides past.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  bounce: { ids: ['p-bn-period'], questions: bouncePractice, count: P_BN.length, button: 'New front', note: 'A new mass and spring: the rhythm table.' },
  bumps: { ids: ['p-bm-drive'], questions: bumpPractice, count: P_BM.length, button: 'New bumps', note: 'A new spacing and speed: the bump table.' },
  spokes: { ids: ['p-sw-f1'], questions: spokePractice, count: P_SW.length, button: 'New spoke', note: 'A new length, tension and mass per metre: the spoke table.' },
  buzz: { ids: ['p-fh-clicks'], questions: buzzPractice, count: P_FH.length, button: 'New coast', note: 'A new hub, speed and wheel: the buzz table.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-bn-k', 'f-bn-period', 'f-bn-energy', 'f-bm-drive', 'f-bm-res', 'f-bm-damp', 'f-sw-speed', 'f-sw-f1', 'f-sw-interf', 'f-fh-clicks', 'f-fh-db', 'f-fh-dop'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-bn-k': ['spring-rate'], 'f-bn-period': ['period-frequency'], 'f-bn-energy': ['energy-in-shm'],
  'f-bm-drive': ['driving-frequency'], 'f-bm-res': ['resonance'], 'f-bm-damp': ['damping'],
  'f-sw-speed': ['wave-speed'], 'f-sw-f1': ['standing-waves'], 'f-sw-interf': ['interference'],
  'f-fh-clicks': ['pitch-frequency'], 'f-fh-db': ['decibels'], 'f-fh-dop': ['doppler']
};
const FINAL_LEVEL = { 'f-bn-k': 'beginner', 'f-bn-period': 'intermediate', 'f-bn-energy': 'intermediate', 'f-bm-drive': 'beginner', 'f-bm-res': 'advanced', 'f-bm-damp': 'intermediate',
  'f-sw-speed': 'beginner', 'f-sw-f1': 'advanced', 'f-sw-interf': 'intermediate', 'f-fh-clicks': 'intermediate', 'f-fh-db': 'intermediate', 'f-fh-dop': 'advanced' };
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { bn: 1, bm: 2, sw: 3, fh: 4 }[id.split('-')[1]]]));
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]], numberUnitWord?]. Units: null for a plain number.
export function finalKeys(X) {
  const k = X['f-bn-k'], p = X['f-bn-period'], e = X['f-bn-energy'], dr = X['f-bm-drive'], rs = X['f-bm-res'], dm = X['f-bm-damp'], sp = X['f-sw-speed'], f1 = X['f-sw-f1'], it = X['f-sw-interf'], cl = X['f-fh-clicks'], db = X['f-fh-db'], dp = X['f-fh-dop'];
  const fRes = frequency(rs.m, rs.k), vS = stringWaveSpeed(f1.T, f1.mu);
  return {
    'f-bn-k': [springRate(k.F, k.x), 'N/m', [[k.F * k.x, 'multiplied'], [k.F / (k.x * 1000), 'mm-not-m']]],
    'f-bn-period': [period(p.m, p.k), 's', [[Math.sqrt(p.m / p.k), 'forgot-2pi'], [TWO_PI * Math.sqrt(p.k / p.m), 'inverted-ratio']]],
    'f-bn-energy': [springEnergy(e.k, e.X), 'J', [[e.k * e.X * e.X, 'forgot-half'], [0.5 * e.k * e.X, 'forgot-square']]],
    'f-bm-drive': [drivingFrequency(dr.v, dr.d), 'Hz', [[dr.d / dr.v, 'inverted-ratio'], [dr.d * dr.v, 'multiplied']]],
    'f-bm-res': [resonanceSpeed(fRes, rs.d), 'm/s', [[angularFrequency(rs.m, rs.k) * rs.d, 'omega-for-f'], [rs.d / fRes, 'inverted-ratio']]],
    'f-bm-damp': [energyAfterCycles(dm.E, dm.r, dm.n), 'J', [[dm.E * dm.r, 'one-step'], [dm.E * dm.r * dm.n, 'multiplied']]],
    'f-sw-speed': [waveSpeed(sp.f, sp.lambda), 'm/s', [[sp.f / sp.lambda, 'divided'], [sp.lambda / sp.f, 'inverted-ratio']]],
    'f-sw-f1': [harmonicFrequency(1, vS, f1.L), 'Hz', [[vS / f1.L, 'forgot-2'], [harmonicFrequency(1, f1.T / f1.mu, f1.L), 'forgot-root']]],
    'f-sw-interf': [superpose(it.a, it.inStep ? it.b : -it.b), 'mm', [[superpose(it.a, it.inStep ? -it.b : it.b), it.inStep ? 'subtracted' : 'added']]],
    'f-fh-clicks': [clickFrequency(cl.p, cl.v, cl.C), 'Hz', [[cl.v / cl.C, 'forgot-points'], [cl.p * cl.v * cl.C, 'multiplied']]],
    'f-fh-db': [decibels(db.I), null, [[Math.log10(db.I / I0), 'forgot-10'], [10 * Math.log10(I0 / db.I), 'inverted-ratio']], 'dB'],
    'f-fh-dop': [dopplerSource(dp.f, dp.vs, dp.app), 'Hz', [[dopplerSource(dp.f, dp.vs, !dp.app), 'doppler-reversed'], [dp.f, 'same-value']]]
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), Kf = finalKeys(X), U = id => Q(Kf[id][0], Kf[id][1]);
  const F = (id, prompt, hints, solution) => { const [v, unit, traps, word] = Kf[id], o = { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id], prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)) }; return unit ? qty(v, unit, o) : num(v, word, o); };
  const k = X['f-bn-k'], p = X['f-bn-period'], e = X['f-bn-energy'], dr = X['f-bm-drive'], rs = X['f-bm-res'], dm = X['f-bm-damp'], sp = X['f-sw-speed'], f1 = X['f-sw-f1'], it = X['f-sw-interf'], cl = X['f-fh-clicks'], db = X['f-fh-db'], dp = X['f-fh-dop'];
  return arrange({
    brief: `Round ${X.id}: new numbers for the ${STORY.report}. Type each answer with its unit; decibels are a plain number. Three significant figures where it isn’t exact.`,
    round: X,
    'f-bn-k': F('f-bn-k', `A ${k.F} N push squashes a spring ${N(k.x)} m. Spring rate?`, Hn('k = F ÷ x.', 'x is already in metres.', `${k.F} ÷ ${N(k.x)}.`), `${k.F} ÷ ${N(k.x)} = ${U('f-bn-k')}.`),
    'f-bn-period': F('f-bn-period', `${p.m} kg on ${C0(p.k)} N/m. Period?`, Hn('T = 2π√(m/k).', `√(${p.m} ÷ ${C0(p.k)}) first.`, '× 2π.'), `2π × ${N(Math.sqrt(p.m / p.k))} = ${U('f-bn-period')}.`),
    'f-bn-energy': F('f-bn-energy', `A ${C0(e.k)} N/m spring squashed ${N(e.X)} m. Energy stored?`, Hn('E = ½kX².', `${N(e.X)}² first.`, `0.5 × ${C0(e.k)} × ${N(e.X * e.X)}.`), `${U('f-bn-energy')}.`),
    'f-bm-drive': F('f-bm-drive', `Bumps ${N(dr.d)} m apart at ${dr.v} m/s. Driving frequency?`, Hn('Bumps per second.', 'v ÷ d.', `${dr.v} ÷ ${N(dr.d)}.`), `${U('f-bm-drive')}.`),
    'f-bm-res': F('f-bm-res', `A front of ${rs.m} kg on ${C0(rs.k)} N/m, bumps ${N(rs.d)} m apart. Resonance speed?`, Hn('f = (1/2π)√(k/m).', `√(${C0(rs.k)} ÷ ${rs.m}) ÷ 2π.`, `× ${N(rs.d)} m.`), `f = ${Q(frequency(rs.m, rs.k), 'Hz')}; × ${N(rs.d)} = ${U('f-bm-res')}.`),
    'f-bm-damp': F('f-bm-damp', `${N(dm.E)} J of bounce, keeping ${Math.round(dm.r * 100)}% of its energy each cycle (model). After ${dm.n} cycles?`, Hn(`Each cycle: × ${N(dm.r)}.`, `${dm.n} cycles: × ${N(dm.r)}${dm.n === 2 ? '²' : '³'}.`, `${N(dm.E)} × ${N(dm.r ** dm.n)}.`), `${U('f-bm-damp')}.`),
    'f-sw-speed': F('f-sw-speed', `A wave at ${sp.f} Hz with λ = ${N(sp.lambda)} m. Speed?`, Hn('v = fλ.', 'Hertz × metres.', `${sp.f} × ${N(sp.lambda)}.`), `${U('f-sw-speed')}.`),
    'f-sw-f1': F('f-sw-f1', `A spoke ${N(f1.L)} m long at ${C0(f1.T)} N, ${f1.mu.toFixed(4)} kg/m. Fundamental?`, Hn('v = √(T ÷ μ) first.', 'f₁ = v ÷ 2L.', `2L = ${N(2 * f1.L)} m.`), `v = ${N(stringWaveSpeed(f1.T, f1.mu))} m/s; ÷ ${N(2 * f1.L)} = ${U('f-sw-f1')}.`),
    'f-sw-interf': F('f-sw-interf', `Pulses of ${N1(it.a)} mm and ${N1(it.b)} mm meet ${it.inStep ? 'in step (crest on crest)' : 'out of step (crest on trough)'}. Height where they overlap, in mm?`,
      Hn(it.inStep ? 'In step: add.' : 'Out of step: subtract.', it.inStep ? 'Both point the same way.' : 'The trough pulls the other way.', `${N1(it.a)} ${it.inStep ? '+' : '−'} ${N1(it.b)}.`), `${U('f-sw-interf')}.`),
    'f-fh-clicks': F('f-fh-clicks', `A ${cl.p}-point hub coasting at ${N1(cl.v)} m/s on a ${N2(cl.C)} m wheel. Click frequency?`, Hn('Turns per second = v ÷ C.', `× ${cl.p} points.`, `${cl.p} × ${N1(cl.v)} ÷ ${N2(cl.C)}.`), `${U('f-fh-clicks')}.`),
    'f-fh-db': F('f-fh-db', `A sound of ${sci(db.I)} W/m². Level in dB? (I₀ = 10⁻¹² W/m²)`, Hn('β = 10 log₁₀(I ÷ I₀).', `I ÷ I₀ = ${sci(db.I / I0)}.`, 'log₁₀ of that, × 10.'), `${N1(decibels(db.I))} dB.`),
    'f-fh-dop': F('f-fh-dop', `A ${dp.f} Hz buzz, rider at ${N1(dp.vs)} m/s, ${dp.app ? 'approaching' : 'going away'}; sound ${V_SOUND} m/s. Heard frequency?`,
      Hn(dp.app ? 'Approaching: higher.' : 'Going away: lower.', `${V_SOUND} ${dp.app ? '−' : '+'} ${N1(dp.vs)} below.`, `${dp.f} × ${V_SOUND} ÷ ${N1(V_SOUND + (dp.app ? -dp.vs : dp.vs))}.`), `${U('f-fh-dop')}.`)
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r2 = 1; r2 <= FINAL_SETS.length; r2++) { const X = finalQuestions(r2); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

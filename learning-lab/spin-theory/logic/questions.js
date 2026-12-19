// Spin Theory: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers are quantities (the kit's quantity
// ask type, lesson-kit/quantity.js): typed with a unit ("180 N·m"), accepted
// within ±1% (at least ±0.01) in any unit of the right kind (rpm, rev/s and
// Hz are one kind; N·m and kN·m are torques; W and kW powers); a bare number
// is explained and not counted, a unit of the wrong kind is marked wrong.
// Turns, radians, degrees per second, ratios, mechanical advantage and
// fractions of g are plain numbers. Where a prompt shows a rounded model
// value, the key is computed from the value shown (A7). Practice sheets, the
// Drive Sheet and the final's rounds are built from the same model functions
// with new numbers. Levels: Foundation, Application, Challenge (stored as
// beginner, intermediate, advanced). The tests (scripts/test-spin-theory.mjs)
// recompute every value. Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import { G, CREW, M, H, WEIGHT, BASE, B, ELL, AIR, D_BW, RBW, V, RATIO, EFF, LOAD, RAMP, RAMP_SOFT, POLE_R, POLE_F, BAR_E, BAR_L, BODY_WIDE, BODY_IN, SKI, F_LAYOUT, TUCK, FLIP_RATE, SPIN0, QUIET,
  OMEGA_BW, RPM_BW, PULL, TAU_BW, MOTOR_RPM, MOTOR_W, MOTOR_T, MOTOR_P, SKI_MID, SKI_AXIS, I_WIDE, I_IN, L_SPIN, F_IN, I_TUCK, FLIP_TUCK, FLIP_KE0, RATIOS,
  rpmToRadPerS, radPerSToRpm, angularAccel, torque, leverMA, powerFromTorque, frontLoad, rearLoad, rotationalKE, angularMomentum, tuckRate,
  degToRev, degToRad, spinRate, pitchOverLimitDeg, rodInertia, parallelAxis, pulleyTorque, pulleyPull, gearboxIn, minRatio, driveRow, driveName,
  N, C, Q, pick, P_SC, P_PP, P_LD, P_BL, P_IN, ROUNDS } from './model.js';
// “an 80 kg skier”, “an 1800”: the article goes with how the number is said (spec: “an” before 8, 11 and 18).
export const an = x => (/^(8|1[18](?!\d)|18\d\d(?!\d))/.test(String(x)) ? 'an' : 'a');
export const An = x => (an(x) === 'an' ? 'An' : 'A');

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['kg·m²/s', ' kilogram metres squared per second'], ['kg·m²', ' kilogram metres squared'], ['kN·m', ' kilonewton metres'], ['N·m', ' newton metres'], ['rad/s²', ' radians per second squared'], ['m/s²', ' metres per second squared'],
  ['rad/s', ' radians per second'], ['rev/s', ' turns per second'], ['m/s', ' metres per second'], ['°/s', ' degrees per second'],
  ['ΣF', 'the sum of the forces'], ['Στ', 'the sum of the torques'], ['Δω', 'change in omega'], ['Δt', 'change in t'], ['ΔT', 'change in tension'], ['τₘ', 'tau motor'], ['T_tight', 'T tight'], ['T_slack', 'T slack'], ['N_front', 'N front'], ['I_middle', 'I middle'], ['τ_motor', 'tau motor'], ['τ_out', 'tau out'], ['τ_drive', 'tau drive'], ['I₀', 'I nought'], ['I₁', 'I 1'], ['ω₁', 'omega 1'], ['ω₂', 'omega 2'], ['I₂', 'I 2'],
  ['ω', 'omega'], ['α', 'alpha'], ['τ', 'tau'], ['θ', 'theta'], ['ℓ', 'ell'], ['π', 'pi'], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['≥', ' at least ']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?kN\b/g, '$1 kilonewtons').replace(/(\d)\s?kW\b/g, '$1 kilowatts').replace(/(\d)\s?cm\b/g, '$1 centimetres').replace(/(\d)\s?m\b(?![/²])/g, '$1 metres')
  .replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/(\d)\s?J\b/g, '$1 joules').replace(/(\d)\s?W\b/g, '$1 watts').replace(/(\d)\s?rpm\b/g, '$1 r p m').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const LV = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const H3 = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word; a shared row covers each of its codes)
const A8 = [
  [['same-value'], 'Repeats a given or earlier number', 'Something changed: work it through.'],
  [['inverted-conversion', 'revs-for-radians', 'pi-not-2pi'], 'Angle-unit slips', '1 turn = 360° = 2π rad.'],
  [['forgot-time', 'deg-for-rev', 'deg-for-rad'], 'Leaves out the airtime, or gives degrees for turns or radians', 'Rate = rotation ÷ time; turns = degrees ÷ 360; rad = degrees × π/180.'],
  [['rev-for-rad', 'rad-for-rev', 'divided-60', 'forgot-2pi', 'forgot-60'], 'Turns, radians and minutes mixed up', 'rev/s × 2π = rad/s; rev/s × 60 = rpm.'],
  [['multiplied', 'divided', 'inverted-rate'], 'Multiplies where it should divide, or flips a rate', 'Check the formula: ω = v ÷ r, α = Δω ÷ Δt, τ = rF, F = τ ÷ r.'],
  [['diameter-for-radius', 'radius-for-circumference'], 'Bullwheel-size slips', 'r is half the diameter; the rope moves πd per turn.'],
  [['linear-for-angular', 'angular-for-linear'], 'Mixes a and α, v and ω', 'a = αr; v = ωr.'],
  [['cm-not-m', 'same-arm'], 'Lever-arm slips', 'Lever arms in metres; a shorter arm needs more push.'],
  [['ignored-angle', 'cos-for-sin'], 'Torque-angle slips', 'τ = rF sin θ, θ between the lever and the push.'],
  [['ratio-upside-down'], 'Uses a ratio the wrong way up', 'Lever: effort arm ÷ load arm. Gearbox: the motor is the fast side; torque goes the other way.'],
  [['added-arms', 'subtracted'], 'Adds or subtracts where a ratio divides', 'A ratio divides one by the other.'],
  [['forgot-gearbox'], 'Leaves the gearbox out of the chain', 'Motor rpm ÷ ratio = bullwheel rpm.'],
  [['rpm-for-rad'], 'Uses rpm in P = τω', 'ω must be in rad/s.'],
  [['forgot-efficiency', 'efficiency-wrong-way'], 'Ignores or inverts the 95%', 'Losses mean the motor gives more: ÷ 0.95.'],
  [['wrong-ratio'], 'Picks a ratio too small to work, or bigger than needed', 'Find the least ratio: τ ÷ (τₘ × 0.95), then the next one up.'],
  [['turning-not-balanced'], 'Thinks a turning wheel can’t be in equilibrium', 'Steady turning means no angular acceleration: Στ = 0.'],
  [['added-tensions', 'subtracted-forces'], 'Mixes up the two rope runs’ torques and forces', 'Torques: the runs pull opposite ways round the axle (subtract). Forces: both pull down the line (add).'],
  [['swapped-ends', 'whole-weight', 'mass-for-weight'], 'Load-sharing slips', 'Torques about the tail contact give the front load; W = mg.'],
  [['inverted-ratio', 'wrong-end-distance', 'g-for-ms2'], 'Tipping-ratio slips', 'Tip forward: ℓ (to the front contact) ÷ H, in g.'],
  [['ignored-slope', 'slope-added'], 'Slope slips in the tipping limit', 'Facing downhill: (ℓ/H) cos θ − sin θ.'],
  [['wrong-axis'], 'Thinks a 360 is a flip, or the reverse', 'A 360 turns about the vertical axis; a flip about the side-to-side axis.'],
  [['forgot-twelfth', 'end-axis', 'not-squared'], 'Rod moment-of-inertia slips', 'A rod about its middle: mL² ÷ 12.'],
  [['forgot-offset', 'offset-not-squared'], 'Parallel-axis slips', 'Add md², with d squared.'],
  [['one-ski', 'forgot-skis', 'mass-not-distribution'], 'Leaves out a part, or ignores where mass sits', 'Moments of inertia add; mass far out counts most.'],
  [['inverse-flipped'], 'Thinks a smaller I gives a slower spin', 'L = Iω is fixed: smaller I, bigger ω.'],
  [['energy-for-L'], 'Gives an energy for an angular momentum', 'L = Iω, not ½Iω².'],
  [['forgot-half', 'forgot-square'], 'Energy slips', 'KE = ½Iω², ω in rad/s.'],
  [['energy-conserved-spin'], 'Thinks spin energy can’t change in the air', 'L is conserved; KE rises because the arms do work.'],
  [['internal-torque'], 'Thinks pulling in pushes the skier round', 'Inside forces can’t change L.'],
  [['wrong-unit'], 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.flatMap(([codes, m]) => codes.map(c => [c, m])));
export const FEEDBACK = Object.fromEntries(A8.flatMap(([codes, , f]) => codes.map(c => [c, f])));
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  spin: { label: 'Angles and spin rates', codes: ['same-value', 'inverted-conversion', 'revs-for-radians', 'pi-not-2pi', 'forgot-time', 'deg-for-rev', 'deg-for-rad', 'rev-for-rad', 'rad-for-rev', 'divided-60', 'forgot-2pi', 'forgot-60', 'multiplied', 'divided', 'inverted-rate', 'diameter-for-radius', 'radius-for-circumference', 'linear-for-angular', 'angular-for-linear'] },
  levers: { label: 'Torque and levers', codes: ['cm-not-m', 'same-arm', 'ignored-angle', 'cos-for-sin', 'ratio-upside-down', 'added-arms'] },
  drive: { label: 'The drive', codes: ['subtracted', 'forgot-gearbox', 'rpm-for-rad', 'forgot-efficiency', 'efficiency-wrong-way', 'wrong-ratio'] },
  balance: { label: 'Balance', codes: ['turning-not-balanced', 'added-tensions', 'subtracted-forces', 'swapped-ends', 'whole-weight', 'mass-for-weight', 'inverted-ratio', 'wrong-end-distance', 'g-for-ms2', 'ignored-slope', 'slope-added'] },
  bodies: { label: 'Spinning bodies', codes: ['wrong-axis', 'forgot-twelfth', 'end-axis', 'not-squared', 'forgot-offset', 'offset-not-squared', 'one-ski', 'forgot-skis', 'mass-not-distribution', 'inverse-flipped', 'energy-for-L', 'forgot-half', 'forgot-square', 'energy-conserved-spin', 'internal-torque'] },
  units: { label: 'Units', codes: ['wrong-unit', 'sign'] }
};

// ---------------------------------------------------------------- question builders
// Each quantity box shows a hint of the expected kind (B5). The examples are chosen not to be any answer (the tests check).
export const EXPECT = {
  'rev/s': 'a spin rate, e.g. 0.370 rev/s (or rpm)', rpm: 'a rate in rpm, e.g. 37.0 rpm (or rev/s)', 'rad/s': 'an angular velocity, e.g. 3.70 rad/s', 'rad/s²': 'an angular acceleration, e.g. 0.370 rad/s²',
  s: 'a time, e.g. 3.70 s', m: 'a length, e.g. 3.70 m', cm: 'a length, e.g. 3.70 cm', 'm/s': 'a speed, e.g. 3.70 m/s', 'm/s²': 'an acceleration, e.g. 3.70 m/s²',
  'N·m': 'a torque, e.g. 37.0 N·m', 'kN·m': 'a torque, e.g. 37.0 kN·m (or N·m)', N: 'a force, e.g. 37.0 N', kN: 'a force, e.g. 37.0 kN (or N)', kW: 'a power, e.g. 37.0 kW (or W)', J: 'an energy, e.g. 37.0 J',
  'kg·m²': 'a moment of inertia, e.g. 0.370 kg·m²', 'kg·m²/s': 'an angular momentum, e.g. 3.70 kg·m²/s'
};
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
const TORQUE = new Set(['N·m', 'kN·m']);
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
export function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, kind: TORQUE.has(unit) ? 'torque' : undefined, tolerance: windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) };
}
// A plain number (turns, radians, °/s, a ratio, a fraction of g), with the same window.
export function num(v, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then the wrong ones; each wrong one carries the item's code (A7 lists one per choice item).
export const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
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
// The item shapes the spec's A7 table uses: q (a number with a unit, or a plain number when unit is null), ch (a choice).
const q = (skill, level, prompt, v, unit, traps, hints, solution, extra = {}) => (unit ? qty : num)(v, ...(unit ? [unit] : []), { ideas: [skill], level: LV[level], prompt, traps, hints, solution, ...extra });
// A wrong option is [text, feedback]: its own message naming that option's mistake (review F13), with the item's A8 code.
const ch = (skill, level, prompt, right, wrongs, hints, solution, code) => choice(prompt, right, wrongs.map(w => (Array.isArray(w) ? [w[0], code, w[1]] : [w, code])), { ideas: [skill], level: LV[level], hints, solution });

// ---------------------------------------------------------------- ideas = the unit's 19 skills (spec A2)
export const TOPICS = {
  'phys1.rotational-kinematics': ['angle-units', 'angular-speed', 'linear-angular', 'angular-acceleration'],
  'phys1.torque-and-levers': ['torque', 'crank-torque', 'mechanical-advantage'],
  'phys1.rotational-dynamics': ['gear-ratio', 'drivetrain', 'wheel-torque', 'gear-choice', 'angular-velocity'],
  'phys1.static-equilibrium': ['equilibrium-conditions', 'weight-distribution', 'pitch-over'],
  'phys1.rotational-inertia': ['moment-of-inertia', 'rotational-energy', 'angular-momentum', 'bike-stability']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'angle-units': 'Degrees, turns and radians', 'angular-speed': 'Spin rates', 'linear-angular': 'v = ωr', 'angular-acceleration': 'Angular acceleration',
  torque: 'Torque, τ = rF sin θ', 'crank-torque': 'Torque and the push’s angle', 'mechanical-advantage': 'Mechanical advantage',
  'gear-ratio': 'Gear ratio', drivetrain: 'Motor to rope', 'wheel-torque': 'Rope pull and torque', 'gear-choice': 'Choosing a drive', 'angular-velocity': 'P = τω',
  'equilibrium-conditions': 'ΣF = 0 and Στ = 0', 'weight-distribution': 'Weight on the front and back of the skis', 'pitch-over': 'Tipping forward',
  'moment-of-inertia': 'Moment of inertia', 'rotational-energy': 'Rotational kinetic energy', 'angular-momentum': 'Angular momentum', 'bike-stability': 'Weighing spin claims'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'spin', name: 'Rotational Motion', ideas: TOPICS['phys1.rotational-kinematics'] },
  { id: 'torque', name: 'Torque and Levers', ideas: TOPICS['phys1.torque-and-levers'] },
  { id: 'drive', name: 'Gearboxes and Lift Drives', ideas: TOPICS['phys1.rotational-dynamics'] },
  { id: 'balance', name: 'Static Equilibrium', ideas: TOPICS['phys1.static-equilibrium'] },
  { id: 'inertia', name: 'Rotational Inertia and Angular Momentum', ideas: TOPICS['phys1.rotational-inertia'] }
];

// ================================================================ Lesson 1: Rotational Motion
const TAU = 2 * Math.PI, RAD = Math.PI / 180;
const r720 = degToRev(720) / 2.33, r1800 = degToRev(1800) / 2.64;   // sc-compare (F9's flight times)
const L1 = {
  'sc-revs': q('angle-units', 'Foundation', 'Spins are named in degrees: a 720, a 1080, a 1440 (F9). How many full turns is a 1080?', degToRev(1080), null,
    [tr(1080, 'same-value', 'That’s the degrees. A turn is 360°.'), tr(360 / 1080, 'inverted-conversion', 'Turns = degrees ÷ 360, not 360 ÷ degrees.')],
    H3('One full turn is 360°.', 'How many 360s fit in 1080?', '1080 ÷ 360.'), '1080 ÷ 360 = 3 turns.'),
  'sc-rad': q('angle-units', 'Foundation', 'The same 1080°, in radians?', degToRad(1080), null,
    [tr(3, 'revs-for-radians', 'That’s turns. One turn is 2π rad.'), tr(1080 * 180 / Math.PI, 'inverted-conversion', 'That’s ×180/π: the other way. Multiply by π/180.'), tr(3 * Math.PI, 'pi-not-2pi', 'A full turn is 2π rad, not π.')],
    H3('180° = π rad.', 'Multiply by π/180, or turns × 2π.', '3 × 2π.'), `1080 × π ÷ 180 = 6π ≈ ${N(degToRad(1080))} rad.`),
  'sc-180': q('angle-units', 'Foundation', 'The skiers in one landing study each jumped 180s (F11). A 180, in radians?', degToRad(180), null,
    [tr(0.5, 'revs-for-radians', 'That’s half a turn, in turns. In radians a half turn is π.'), tr(180, 'same-value', 'That’s degrees. Multiply by π/180.')],
    H3('Half a turn.', 'A full turn is 2π rad.', 'Half of 2π.'), `180° = π ≈ ${N(Math.PI)} rad.`),
  'sc-rate': q('angular-speed', 'Foundation', `${CREW.first} films the crew’s test skier spinning a 1080 off the big-air kicker. Airtime is ${AIR.toFixed(1)} s (freeskiers’ air time was “just below 2 seconds” in one study, F11). If the whole airtime is spent spinning (a model assumption), what is the average spin rate in rev/s?`, degToRev(1080) / AIR, 'rev/s',
    [tr(1080 / AIR, 'deg-for-rev', 'That’s degrees per second. Turns first: 1080 ÷ 360.'), tr(AIR / 3, 'inverted-rate', 'Rate = turns ÷ time, not time ÷ turns.'), tr(3, 'forgot-time', 'That’s the turns. Divide by the airtime.')],
    H3('How many turns?', 'Rate = turns ÷ time.', '3 ÷ 2.0.'), `1080° = 3 rev; 3 ÷ 2.0 s = ${Q(degToRev(1080) / AIR, 'rev/s')}.`),
  'sc-deg-s': q('angular-speed', 'Foundation', 'That spin rate in degrees per second?', 1080 / AIR, null,
    [tr(1.5, 'same-value', 'That’s turns per second. ×360.'), tr(1080 * AIR, 'multiplied', 'Divide the angle by the time.')],
    H3('Degrees ÷ seconds.', '1080 ÷ 2.0.', 'Or 1.5 × 360.'), `1080 ÷ 2.0 = ${N(1080 / AIR)}°/s.`),
  'sc-rad-s': q('angular-speed', 'Application', 'And as an angular velocity, in rad/s?', spinRate(1080, AIR), 'rad/s',
    [tr(1.5, 'rev-for-rad', 'That’s turns per second. One turn is 2π rad: ×2π.'), tr(1.5 * Math.PI, 'pi-not-2pi', 'A full turn is 2π rad.'), tr(540, 'deg-for-rad', 'That’s degrees per second. ×π/180.')],
    H3('One turn is 2π rad.', 'rev/s × 2π.', '1.5 × 2π.'), `1.5 × 2π ≈ ${Q(spinRate(1080, AIR), 'rad/s')}.`),
  'sc-rpm': q('angular-speed', 'Application', 'And in rpm (turns per minute)?', 1.5 * 60, 'rpm',
    [tr(spinRate(1080, AIR), 'rad-for-rev', 'That’s rad/s with an rpm label. Use turns: 1.5 rev/s.'), tr(1.5 / 60, 'divided-60', 'A minute is longer than a second: there are more turns per minute. ×60.')],
    H3('A minute is 60 s.', 'Turns per second × 60.', '1.5 × 60.'), `1.5 × 60 = ${Q(90, 'rpm')}.`),
  'sc-1440': q('angular-speed', 'Application', 'In one study, elite snowboarders’ backside 1440s had a mean flight time of 2.58 s (F9: snowboard, on a dry slope with airbag landings). Average spin rate over the whole flight, in rad/s?', spinRate(1440, 2.58), 'rad/s',
    [tr(4 / 2.58, 'rev-for-rad', 'That’s turns per second. ×2π.'), tr(1440 / 2.58, 'deg-for-rad', 'That’s degrees per second. ×π/180.')],
    H3('1440° = 4 turns.', 'Turns ÷ time, then ×2π.', '4 ÷ 2.58 × 2π.'), `4 ÷ 2.58 ≈ ${N(4 / 2.58)} rev/s; × 2π ≈ ${Q(spinRate(1440, 2.58), 'rad/s')}.`),
  'sc-compare': ch('angular-speed', 'Challenge', 'In the same study (F9), backside 720s had a mean flight time of 2.33 s and 1800s 2.64 s. Averaged over the flight, the 1800’s spin rate compared with the 720’s is…',
    'about 2.2 times as fast: 2.5 times the rotation in only about 13% more time',
    [['2.5 times as fast: the rotation is 2.5 times bigger', 'The 1800 is also in the air longer: divide each rotation by its own flight time.'], ['about the same: both are in the air for about 2.5 s', 'Similar times, but very different rotations: find each rate, turns ÷ time.'], ['slower: it’s in the air longer', 'Only about 13% longer, for 2.5 times the rotation: find each rate, turns ÷ time.']],
    H3('Find each rate: turns ÷ time.', '720: 2 ÷ 2.33. 1800: 5 ÷ 2.64.', 'Divide one by the other.'), `2 ÷ 2.33 ≈ ${N(r720)} rev/s; 5 ÷ 2.64 ≈ ${N(r1800)} rev/s; ${N(r1800)} ÷ ${N(r720)} ≈ ${(r1800 / r720).toFixed(1)}.`, 'forgot-time'),
  'sc-360-time': q('angular-speed', 'Application', 'At the 1080’s average 1.5 rev/s, how long does one full turn take?', 1 / 1.5, 's',
    [tr(1.5, 'inverted-rate', 'That’s the rate. Time per turn = 1 ÷ rate.'), tr(AIR, 'same-value', 'That’s the whole airtime, for three turns.')],
    H3('1.5 turns every second.', 'Time for one turn = 1 ÷ 1.5.', 'Or 2.0 s ÷ 3 turns.'), `1 ÷ 1.5 ≈ ${Q(1 / 1.5, 's')}.`),
  'sc-bull-omega': q('linear-angular', 'Foundation', `In the Lift Room: the Park Chair’s bullwheel is ${D_BW.toFixed(1)} m across (a fictional lift; drive bullwheels of 4.20–5.30 m are published, F13) and its rope runs at ${V.toFixed(1)} m/s (a published lift speed, F17). The bullwheel’s angular velocity?`, OMEGA_BW, 'rad/s',
    [tr(V / D_BW, 'diameter-for-radius', 'Use the radius: 5.0 m across is 2.5 m from the axle.'), tr(V * RBW, 'multiplied', 'ω = v ÷ r.'), tr(V / (TAU * RBW), 'rev-for-rad', 'That’s turns per second (v ÷ circumference). ×2π.')],
    H3('v = ωr, so ω = v ÷ r.', 'r is half of 5.0 m.', '5.0 ÷ 2.5.'), `ω = 5.0 ÷ 2.5 = ${Q(OMEGA_BW, 'rad/s')}.`),
  'sc-bull-rpm': q('angular-speed', 'Application', 'The bullwheel’s 2.00 rad/s, in rpm?', RPM_BW, 'rpm',
    [tr(OMEGA_BW, 'rad-for-rev', 'That’s rad/s with an rpm label. ÷2π first.'), tr(OMEGA_BW * 60, 'forgot-2pi', 'Divide by 2π to get turns, then ×60.')],
    H3('÷2π gives rev/s.', '×60 gives rpm.', '2.00 × 60 ÷ 2π.'), `2.00 ÷ 2π ≈ ${N(OMEGA_BW / TAU)} rev/s; × 60 ≈ ${Q(RPM_BW, 'rpm')}.`),
  'sc-rope-turn': q('linear-angular', 'Application', 'How far does the rope move for one full turn of the bullwheel?', Math.PI * D_BW, 'm',
    [tr(Math.PI * RBW, 'radius-for-circumference', 'Circumference is 2πr (or πd), not πr.'), tr(TAU * D_BW, 'diameter-for-radius', 'That’s 2π × the diameter. Use 2π × 2.5 m.')],
    H3('One turn moves the rope one circumference.', 'C = πd.', 'π × 5.0.'), `π × 5.0 ≈ ${Q(Math.PI * D_BW, 'm')}.`),
  'sc-alpha': q('angular-acceleration', 'Foundation', `${CREW.sol} Varga starts the lift: the bullwheel goes from rest to 2.00 rad/s in ${RAMP} s (a model start-up). Its angular acceleration?`, angularAccel(OMEGA_BW, RAMP), 'rad/s²',
    [tr(OMEGA_BW * RAMP, 'multiplied', 'α = Δω ÷ Δt.'), tr(RAMP / OMEGA_BW, 'inverted-rate', 'Change in ω ÷ time, not time ÷ change.'), tr(V / RAMP, 'linear-for-angular', 'That’s the rope’s change in speed. Use ω.')],
    H3('α = Δω ÷ Δt.', 'Δω = 2.00 − 0.', '2.00 ÷ 10.'), `2.00 ÷ 10 = ${Q(angularAccel(OMEGA_BW, RAMP), 'rad/s²')}.`),
  'sc-alpha-a': q('angular-acceleration', 'Application', 'During that start-up, what is the rope’s acceleration?', angularAccel(OMEGA_BW, RAMP) * RBW, 'm/s²',
    [tr(0.2 / RBW, 'inverted-rate', 'a = αr, not α ÷ r.'), tr(0.2, 'angular-for-linear', 'That’s the bullwheel’s α. Multiply by r.')],
    H3('a = αr.', 'α = 0.200 rad/s², r = 2.5 m.', '0.200 × 2.5.'), `0.200 × 2.5 = ${Q(angularAccel(OMEGA_BW, RAMP) * RBW, 'm/s²')} (check: 5.0 m/s in 10 s).`),
  'sc-alpha-t': q('angular-acceleration', 'Challenge', `A gentler model start-up has α = ${RAMP_SOFT} rad/s². How long does the bullwheel take to reach 2.00 rad/s?`, OMEGA_BW / RAMP_SOFT, 's',
    [tr(OMEGA_BW * RAMP_SOFT, 'multiplied', 'Δt = Δω ÷ α.'), tr(RAMP_SOFT / OMEGA_BW, 'inverted-rate', 'Δt = Δω ÷ α, not α ÷ Δω.')],
    H3('α = Δω ÷ Δt.', 'Rearrange: Δt = Δω ÷ α.', '2.00 ÷ 0.125.'), `2.00 ÷ 0.125 = ${Q(OMEGA_BW / RAMP_SOFT, 's')}.`),
  'kc-sc-1': q('angular-speed', 'Foundation', '60 rpm, in rad/s?', rpmToRadPerS(60), 'rad/s', [tr(1, 'rev-for-rad', 'That’s rev/s. ×2π.'), tr(60 * TAU, 'forgot-60', 'rpm is per minute: ÷60.')], H3('rpm ÷ 60 = rev/s.', 'rev/s × 2π = rad/s.', '60 × 2π ÷ 60.'), `60 × 2π ÷ 60 ≈ ${Q(rpmToRadPerS(60), 'rad/s')}.`),
  'kc-sc-2': q('linear-angular', 'Foundation', 'A pulley of radius 2.0 m turns at 1.5 rad/s. The rope’s speed?', 1.5 * 2.0, 'm/s', [tr(1.5 / 2, 'inverted-rate', 'v = ωr.')], H3('v = ωr.', 'ω = 1.5 rad/s and r = 2.0 m.', '1.5 × 2.0, in m/s.'), `1.5 × 2.0 = ${Q(3, 'm/s')}.`),
  'kc-sc-3': q('angular-acceleration', 'Foundation', 'From rest to 3.0 rad/s in 6.0 s. α?', angularAccel(3, 6), 'rad/s²', [tr(18, 'multiplied', 'α = Δω ÷ Δt.')], H3('α = Δω ÷ Δt.', 'Δω = 3.0 − 0 rad/s and Δt = 6.0 s.', '3.0 ÷ 6.0, in rad/s².'), `3.0 ÷ 6.0 = ${Q(0.5, 'rad/s²')}.`),
  'kc-sc-4': ch('angle-units', 'Foundation', 'A 720 is…', '2 turns, or 4π rad', [['720 rad', 'That’s the degrees with a radian label. 1 turn = 360° = 2π rad.'], ['2π rad', '2π rad is one turn; a 720 is two.'], ['2 rad', '2 is the number of turns; each turn is 2π rad.']], H3('One turn = 360°.', '720° = 2 turns.', 'One turn = 2π rad.'), 'One turn = 360° = 2π rad; 720° = 2 turns = 4π rad.', 'revs-for-radians')
};
export const SC_IDS = ['p-sc-rate'];
export function spinPractice(n) {
  const [d, t] = pick(P_SC, n, 11), w = spinRate(d, t);
  return arrange({
    brief: `Spin table: a new spin, ${an(d)} ${d} in ${t.toFixed(1)} s of airtime (a model; the whole airtime spent turning).`,
    sheet: { spin: [d, t] },
    'p-sc-rate': qty(w, 'rad/s', { ideas: ['angular-speed'], level: 'beginner', prompt: `${An(d)} ${d}° spin fills an airtime of ${t.toFixed(1)} s. Average angular velocity, in rad/s?`,
      traps: [tr(degToRev(d) / t, 'rev-for-rad'), tr(d / t, 'deg-for-rad')], hints: H3(`${d}° = ${N(degToRev(d))} turns.`, 'Turns ÷ time gives rev/s.', '× 2π for rad/s.'), solution: `${d} × π ÷ 180 ÷ ${t.toFixed(1)} ≈ ${Q(w, 'rad/s')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Torque and Levers
const L2 = {
  'pp-90': q('torque', 'Foundation', `On the flat by the kicker, the crew’s test skier pushes ${POLE_F} N (a model value) at right angles to a pole, with their hand ${POLE_R.toFixed(2)} m from the pole’s tip in the snow (model). The torque about the tip?`, torque(POLE_R, POLE_F, 90), 'N·m',
    [tr(POLE_F / POLE_R, 'divided', 'Multiply r and F.'), tr(120 * POLE_F, 'cm-not-m', 'Put the lever arm in metres: 1.20 m.')],
    H3('τ = rF sin θ.', 'At right angles, sin 90° = 1.', '1.20 × 150.'), `1.20 m × 150 N = ${Q(torque(POLE_R, POLE_F, 90), 'N·m')}.`),
  'pp-zero': ch('crank-torque', 'Foundation', 'The pole stands straight up and the push is straight down along it. The torque about the tip is…', 'zero: the push points straight through the tip', [['the most it can be', 'The most comes when the push is at right angles to the pole. Here it points along it.'], ['half of 180 N·m', 'Here the angle between the pole and the push is 0°, and sin 0° = 0.'], ['180 N·m, the same as before', 'The push is the same size, but not the same direction: only the part across the pole turns it.']],
    H3('What is the angle between the pole and the push?', 'sin 0° = 0.', 'The push has no part across the pole.'), 'θ = 0°, so τ = rF sin 0° = 0.', 'ignored-angle'),
  'pp-30': q('crank-torque', 'Application', 'Now the pole leans 30° from vertical and the same 150 N push is straight down, so the angle between pole and push is 30° (as drawn). The torque about the tip?', torque(POLE_R, POLE_F, 30), 'N·m',
    [tr(torque(POLE_R, POLE_F, 90), 'ignored-angle', 'Only the part of the push across the pole turns it.'), tr(POLE_R * POLE_F * Math.cos(30 * RAD), 'cos-for-sin', 'Use sin θ, with θ between the pole and the push.')],
    H3('τ = rF sin θ.', 'sin 30° = 0.5.', '180 × 0.5.'), `1.20 × 150 × sin 30° = ${Q(torque(POLE_R, POLE_F, 30), 'N·m')}.`, { fig: 'pole', lean: 30 }),
  'pp-60': q('crank-torque', 'Application', 'The pole leans further, 60° from vertical, with the same straight-down push. The torque?', torque(POLE_R, POLE_F, 60), 'N·m',
    [tr(torque(POLE_R, POLE_F, 30), 'cos-for-sin', 'Use sin 60°, not cos 60°.'), tr(torque(POLE_R, POLE_F, 90), 'ignored-angle', 'Only the part across the pole turns it.')],
    H3('Same formula.', 'sin 60° ≈ 0.866.', '180 × 0.866.'), `1.20 × 150 × sin 60° ≈ ${Q(torque(POLE_R, POLE_F, 60), 'N·m')}.`, { fig: 'pole', lean: 60 }),
  'pp-shape': ch('crank-torque', 'Application', 'Same push, straight down. As the angle between the pole and the push grows from 0° to 90°, the torque about the tip…', 'grows, and is biggest at 90°', [['shrinks, and is biggest at 0°', 'At 0° the push points along the pole: sin 0° = 0, no torque.'], ['stays the same: the push hasn’t changed', 'The push’s size is the same, but the part across the pole, F sin θ, changes.'], ['is biggest at 45°', 'sin θ keeps rising all the way to 90°.']],
    H3('τ = rF sin θ.', 'How does sin θ change from 0° to 90°?', 'sin 0° = 0, sin 90° = 1.'), 'sin θ rises from 0 to 1, so τ rises from 0 to rF.', 'ignored-angle'),
  'pp-force': q('torque', 'Application', 'What push at right angles, with the hand 0.90 m from the tip, gives the same 180 N·m?', 180 / 0.9, 'N',
    [tr(180 * 0.9, 'multiplied', 'F = τ ÷ r.'), tr(POLE_F, 'same-arm', 'The lever arm is shorter, so it takes more push.')],
    H3('τ = rF, so F = τ ÷ r.', '180 ÷ 0.90.', 'More than 150 N.'), `180 ÷ 0.90 = ${Q(180 / 0.9, 'N')}.`),
  'pp-ma-def': ch('mechanical-advantage', 'Foundation', 'A lever’s mechanical advantage is…', 'the force it puts out ÷ the force put in', [['the force put in ÷ the force it puts out', 'That’s the ratio upside down: a lever that multiplies force has an MA bigger than 1.'], ['the effort arm + the load arm', 'A ratio divides one thing by another; it doesn’t add.'], ['the torque at the pivot', 'MA compares two forces, not a torque.']],
    H3('MA compares two forces.', 'Bigger than 1 means the lever multiplies force.', 'Output ÷ input.'), 'MA = output force ÷ input force (for a lever, effort arm ÷ load arm).', 'ratio-upside-down'),
  'pp-ma': q('mechanical-advantage', 'Foundation', `In the Lift Room, ${CREW.sol} lifts a steel cover plate with a pry bar: their hand is ${BAR_E.toFixed(2)} m from the pivot and the plate is ${BAR_L.toFixed(2)} m from it on the other side (model values). The mechanical advantage (effort arm ÷ load arm)?`, leverMA(BAR_E, BAR_L), null,
    [tr(BAR_L / BAR_E, 'ratio-upside-down', 'Effort arm ÷ load arm: the long arm on top.'), tr(BAR_E + BAR_L, 'added-arms', 'Divide the arms, don’t add them.')],
    H3('MA = effort arm ÷ load arm.', '1.20 ÷ 0.15.', 'Bigger than 1.'), `1.20 ÷ 0.15 = ${leverMA(BAR_E, BAR_L).toFixed(2)}.`),
  'pp-ma-out': q('mechanical-advantage', 'Application', `${CREW.sol} pushes down with 160 N. How hard does the bar push up on the plate?`, 160 * leverMA(BAR_E, BAR_L), 'N',
    [tr(160 / 8, 'divided', 'The bar multiplies the force: × MA.'), tr(160, 'same-value', 'A lever changes the force: × 8.')],
    H3('Output = MA × input.', '8 × 160.', 'Check with torques: 160 × 1.20 = F × 0.15.'), `8 × 160 = ${Q(160 * leverMA(BAR_E, BAR_L), 'N')}.`),
  'pp-ma-in': q('mechanical-advantage', 'Application', `The plate needs 1,200 N to lift. What is the least push at ${CREW.sol}’s hand?`, 1200 / leverMA(BAR_E, BAR_L), 'N',
    [tr(1200 * 8, 'multiplied', 'Input = output ÷ MA.'), tr(1200, 'same-value', 'The bar does part of the work: ÷ 8.')],
    H3('Input = output ÷ MA.', '1200 ÷ 8.', 'Torques: F × 1.20 = 1200 × 0.15.'), `1200 ÷ 8 = ${Q(1200 / leverMA(BAR_E, BAR_L), 'N')}.`),
  'pp-ma-dist': q('mechanical-advantage', 'Challenge', `To lift the plate 2.0 cm, how far must ${CREW.sol}’s hand move?`, 2.0 * leverMA(BAR_E, BAR_L), 'cm',
    [tr(2.0 / 8, 'divided', 'The hand moves further than the load: × MA.'), tr(2.0, 'same-value', 'The long arm moves 8 times as far as the short one.')],
    H3('Force goes up 8×; distance…', 'The hand travels 8 times as far.', '2.0 × 8.'), `2.0 × 8 = ${Q(2.0 * leverMA(BAR_E, BAR_L), 'cm')}: a bigger force costs a longer push.`),
  'kc-pp-1': q('torque', 'Foundation', '200 N at right angles, 0.50 m from the pivot. τ?', torque(0.5, 200), 'N·m', [tr(400, 'divided', 'Multiply r and F.')], H3('τ = rF at right angles.', 'r = 0.50 m and F = 200 N.', '0.50 × 200, in N·m.'), `0.50 × 200 = ${Q(100, 'N·m')}.`),
  'kc-pp-2': q('crank-torque', 'Foundation', '100 N at 30° to a 1.0 m lever. τ?', torque(1, 100, 30), 'N·m', [tr(100, 'ignored-angle', 'Only the part across the lever turns it.'), tr(100 * Math.cos(30 * RAD), 'cos-for-sin', 'Use sin θ.')], H3('τ = rF sin θ.', 'sin 30° = 0.5.', '1.0 × 100 × 0.5.'), `1.0 × 100 × sin 30° = ${Q(torque(1, 100, 30), 'N·m')}.`),
  'kc-pp-3': q('mechanical-advantage', 'Foundation', 'A lever with a 0.90 m effort arm and a 0.30 m load arm. MA?', leverMA(0.9, 0.3), null, [tr(1 / 3, 'ratio-upside-down', 'Effort arm ÷ load arm.')], H3('MA = effort arm ÷ load arm.', '0.90 ÷ 0.30.', 'Bigger than 1.'), `0.90 ÷ 0.30 = ${leverMA(0.9, 0.3).toFixed(2)}.`)
};
export const PP_IDS = ['p-pp-torque'];
export function polePractice(n) {
  const [F, r, th] = pick(P_PP, n, 9), t = torque(r, F, th);
  const traps = [tr(r * F * Math.abs(Math.cos(th * RAD)), 'cos-for-sin')];
  if (th !== 90) traps.push(tr(r * F, 'ignored-angle'));
  return arrange({
    brief: `Torque table: a new push of ${F} N, ${r.toFixed(2)} m from the pivot, at ${th}° to the lever (model values).`,
    sheet: { torque: [F, r, th] },
    'p-pp-torque': qty(t, 'N·m', { ideas: ['torque'], level: 'beginner', prompt: `A push of ${F} N at ${th}° to a lever, ${r.toFixed(2)} m from the pivot. The torque about the pivot?`,
      traps, hints: H3('τ = rF sin θ.', `sin ${th}° ≈ ${N(Math.sin(th * RAD))}.`, `${r.toFixed(2)} × ${F} × ${N(Math.sin(th * RAD))}.`), solution: `${r.toFixed(2)} × ${F} × sin ${th}° ≈ ${Q(t, 'N·m')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: Gearboxes and Lift Drives
const T60 = gearboxIn(TAU_BW, 60, EFF), RPM60 = RPM_BW * 60;
const L3 = {
  'ld-ratio': q('gear-ratio', 'Foundation', `On a test drive, ${CREW.sol} measures the motor at 1,719 rpm while the bullwheel turns at 19.1 rpm. The gearbox’s ratio (motor turns per bullwheel turn)?`, 1719 / 19.1, null,
    [tr(19.1 / 1719, 'ratio-upside-down', 'Motor rpm ÷ bullwheel rpm: the fast side on top.'), tr(1719 - 19.1, 'subtracted', 'A ratio divides.')],
    H3('Ratio = input rpm ÷ output rpm.', '1719 ÷ 19.1.', 'About 90.'), `1719 ÷ 19.1 = ${N(1719 / 19.1)}, a 90 : 1 gearbox.`),
  'ld-motor-rpm': q('drivetrain', 'Foundation', `The Park Chair’s gearbox is ${RATIO} : 1 (a model ratio). With the bullwheel at 19.1 rpm, how fast does the motor turn?`, 19.1 * RATIO, 'rpm',
    [tr(19.1 / RATIO, 'ratio-upside-down', 'The motor is the fast side: × 75.'), tr(19.1, 'same-value', 'That’s the bullwheel.')],
    H3('The motor turns 75 times per bullwheel turn.', '19.1 × 75.', 'About 1,400 rpm.'), `19.1 × 75 ≈ ${Q(19.1 * RATIO, 'rpm')} (${C(MOTOR_RPM)} from the unrounded 19.10).`),
  'ld-motor-omega': q('angular-velocity', 'Foundation', 'The motor’s angular velocity, in rad/s? (The bullwheel turns at 2.00 rad/s.)', MOTOR_W, 'rad/s',
    [tr(MOTOR_RPM, 'rpm-for-rad', 'That’s rpm. ×2π ÷ 60.'), tr(MOTOR_RPM / 60, 'rev-for-rad', 'That’s rev/s. ×2π.')],
    H3('75 times the bullwheel’s ω.', '75 × 2.00.', 'Or 1432 × 2π ÷ 60.'), `75 × 2.00 = ${Q(MOTOR_W, 'rad/s')}.`),
  'ld-chain': q('drivetrain', 'Application', 'Another model drive: the motor turns at 1,500 rpm through a 75 : 1 gearbox, on a bullwheel of radius 2.5 m. The rope’s speed?', rpmToRadPerS(1500 / RATIO) * RBW, 'm/s',
    [tr(1500 / RATIO / 60 * RBW, 'forgot-2pi', 'rev/s × 2πr, not × r.'), tr(rpmToRadPerS(1500 / RATIO) * D_BW, 'diameter-for-radius', 'v = ωr with r = 2.5 m.'), tr(rpmToRadPerS(1500) * RBW, 'forgot-gearbox', 'The gearbox slows the bullwheel: ÷ 75 first.')],
    H3('Bullwheel rpm = 1500 ÷ 75.', 'To rad/s: × 2π ÷ 60.', 'v = ωr.'), `1500 ÷ 75 = 20 rpm = ${N(rpmToRadPerS(20))} rad/s; × 2.5 ≈ ${Q(rpmToRadPerS(20) * RBW, 'm/s')}.`),
  'ld-pull': q('wheel-torque', 'Foundation', `The drive delivers ${LOAD / 1000} kW to the rope (a model demand) at ${V.toFixed(1)} m/s. Power = pull difference × speed. The pull difference between the rope’s two sides?`, PULL / 1000, 'kN',
    [tr(LOAD * V / 1000, 'multiplied', 'P = ΔT × v, so ΔT = P ÷ v.'), tr(V / LOAD * 1000, 'inverted-rate', 'ΔT = P ÷ v, not v ÷ P.')],
    H3('P = ΔT × v.', 'ΔT = P ÷ v.', '300 000 W ÷ 5.0 m/s.'), `300 000 ÷ 5.0 = 60 000 N = ${Q(PULL / 1000, 'kN')}.`),
  'ld-bw-torque': q('wheel-torque', 'Application', 'That 60.0 kN acts at the bullwheel’s 2.5 m radius. The torque at the bullwheel?', TAU_BW / 1000, 'kN·m',
    [tr(60 / RBW, 'divided', 'τ = rF.'), tr(60 * D_BW, 'diameter-for-radius', 'Use the radius, 2.5 m.')],
    H3('τ = rF.', 'r = 2.5 m and F = 60.0 kN.', '2.5 × 60.0, in kN·m.'), `2.5 m × 60.0 kN = ${Q(TAU_BW / 1000, 'kN·m')} (inside the 144–630 kN·m range of one maker’s gearless drives, F15).`),
  'ld-power-check': q('angular-velocity', 'Application', 'Check with P = τω: 150 kN·m at 2.00 rad/s?', powerFromTorque(TAU_BW, OMEGA_BW) / 1000, 'kW',
    [tr(150 / 2, 'divided', 'P = τω: multiply.'), tr(150 * 19.1, 'rpm-for-rad', 'ω must be in rad/s.')],
    H3('P = τω, with τ in N·m and ω in rad/s.', 'τ = 150 000 N·m and ω = 2.00 rad/s.', '150 000 × 2.00 W, then in kW.'), `150 000 × 2.00 = 300 000 W = ${Q(powerFromTorque(TAU_BW, OMEGA_BW) / 1000, 'kW')}: the same as the demand.`),
  'ld-motor-ideal': q('gear-ratio', 'Application', 'If the 75 : 1 gearbox lost nothing, what torque would the motor need for 150 kN·m at the bullwheel?', TAU_BW / RATIO, 'N·m',
    [tr(TAU_BW * RATIO, 'multiplied', 'The gearbox multiplies the motor’s torque, so the motor needs less: ÷ 75.'), tr(TAU_BW, 'same-value', 'That’s the bullwheel’s torque.')],
    H3('Torque out = torque in × ratio.', 'So torque in = torque out ÷ ratio.', '150 000 ÷ 75, in N·m.'), `150 000 ÷ 75 = ${Q(TAU_BW / RATIO, 'N·m')}.`),
  'ld-motor-t': q('wheel-torque', 'Challenge', `The planetary gearbox is ${EFF * 100}% efficient (a published figure, F13). What torque must the motor give?`, MOTOR_T, 'N·m',
    [tr(TAU_BW / RATIO * EFF, 'efficiency-wrong-way', 'Losses mean the motor must give more, not less: ÷ 0.95.'), tr(TAU_BW / RATIO, 'forgot-efficiency', 'Add the 5% lost in the gearbox: ÷ 0.95.')],
    H3('Only 95% of the motor’s torque × 75 arrives.', 'τ_motor × 75 × 0.95 = 150 000.', '150 000 ÷ (75 × 0.95).'), `150 000 ÷ 71.25 ≈ ${Q(MOTOR_T, 'N·m')} (${C(MOTOR_T)}).`),
  'ld-motor-p': q('angular-velocity', 'Challenge', 'The motor gives 2,105 N·m at 150 rad/s. Its power?', powerFromTorque(2105, MOTOR_W) / 1000, 'kW',
    [tr(LOAD / 1000, 'forgot-efficiency', 'That’s what reaches the rope. The motor also covers the gearbox’s loss.'), tr(2105 * MOTOR_RPM / 1000, 'rpm-for-rad', 'ω must be in rad/s.')],
    H3('P = τω.', '2105 × 150.', 'More than 300 kW.'), `2105 × 150 ≈ ${C(powerFromTorque(2105, MOTOR_W))} W = ${Q(powerFromTorque(2105, MOTOR_W) / 1000, 'kW')} (= 300 ÷ 0.95).`),
  'ld-60': q('gear-choice', 'Application', `${CREW.sol}’s alternative: a 60 : 1 gearbox (model, 95%) for the same 5.0 m/s and 150 kN·m. The motor’s torque?`, T60, 'N·m',
    [tr(MOTOR_T, 'same-value', 'That’s the 75 : 1 motor.'), tr(MOTOR_T * 60 / 75, 'ratio-upside-down', 'Less reduction means the motor needs more torque, not less.')],
    H3('τ_motor = 150 000 ÷ (ratio × 0.95).', '150 000 ÷ (60 × 0.95).', 'More than 2,105.'), `150 000 ÷ 57 ≈ ${Q(T60, 'N·m')}.`),
  'ld-60-rpm': q('gear-choice', 'Application', 'And how fast does that motor turn for the same rope speed?', RPM60, 'rpm',
    [tr(MOTOR_RPM, 'same-value', 'That’s the 75 : 1 motor.'), tr(19.1 / 60, 'ratio-upside-down', 'The motor is the fast side: × 60.')],
    H3('Motor rpm = bullwheel rpm × ratio.', '19.1 × 60.', 'Slower than 1,432.'), `19.10 × 60 ≈ ${Q(RPM60, 'rpm')} (${C(RPM60)}).`),
  'ld-trade': ch('gear-choice', 'Challenge', 'Keep the motor at 1,432 rpm, but swap the 75 : 1 gearbox for a 60 : 1. For the same pull on the rope, the rope…',
    'runs 1.25 times as fast (6.25 m/s), and the motor must give 1.25 times the torque',
    [['runs 1.25 times as fast, and the motor needs less torque', 'Right about the speed. But a smaller ratio multiplies the motor’s torque less, so the motor must give more.'], ['runs slower, and the motor needs less torque', 'A smaller ratio slows the bullwheel down less: bullwheel rpm = motor rpm ÷ ratio.'], ['runs at the same speed: the motor sets it', 'The motor sets its own rpm, but the gearbox divides it: bullwheel rpm = motor rpm ÷ ratio.']],
    H3('The bullwheel turns at motor rpm ÷ ratio.', '75 ÷ 60 = 1.25.', 'Torque at the motor = bullwheel torque ÷ (ratio × 0.95).'), `Bullwheel 1432 ÷ 60 ≈ ${N(MOTOR_RPM / 60)} rpm, 1.25 × as fast, so ${N(rpmToRadPerS(MOTOR_RPM / 60) * RBW)} m/s; motor torque ∝ 1 ÷ ratio, so 1.25 ×.`, 'ratio-upside-down'),
  'ld-direct': ch('gear-choice', 'Application', 'Some lift drives have no gearbox: the motor’s shaft “is connected directly to the sheave” (F14), and one maker’s range runs “from 144 to 630 kNm” (F15). For the Park Chair’s 150 kN·m at 5.0 m/s, such a motor must…',
    'turn at the bullwheel’s 19.1 rpm and give all 150 kN·m itself',
    [['turn at 1,432 rpm and give 2,105 N·m', 'Those are the geared motor’s numbers. With no gearbox, nothing changes the rpm or the torque between motor and bullwheel.'], ['turn at 19.1 rpm and give 2,105 N·m', 'With no gearbox, nothing multiplies the motor’s torque.'], ['turn at 1,432 rpm and give 150 kN·m', 'With no gearbox, the motor turns with the bullwheel.']],
    H3('No gearbox: ratio 1 : 1.', 'The motor turns with the bullwheel.', 'So it carries the bullwheel’s whole torque.'), 'With no gearbox the motor turns at the bullwheel’s rate and supplies its torque: a slow, high-torque motor.', 'forgot-gearbox'),
  'kc-ld-1': q('gear-ratio', 'Foundation', 'A 50 : 1 gearbox, motor at 1,000 rpm. The output’s rpm?', 1000 / 50, 'rpm', [tr(50000, 'ratio-upside-down', 'The output is the slow side: ÷ 50.')], H3('The output is the slow side.', 'Output rpm = input rpm ÷ ratio.', '1000 ÷ 50.'), `1000 ÷ 50 = ${Q(20, 'rpm')}.`),
  'kc-ld-2': q('angular-velocity', 'Foundation', '500 N·m at 100 rad/s. Power?', powerFromTorque(500, 100) / 1000, 'kW', [tr(5, 'divided', 'P = τω: multiply.')], H3('P = τω.', 'τ = 500 N·m and ω = 100 rad/s.', '500 × 100 W, then in kW.'), `500 × 100 = 50 000 W = ${Q(50, 'kW')}.`),
  'kc-ld-3': q('wheel-torque', 'Foundation', 'A 40 kN pull difference on a pulley of radius 2.0 m. Torque?', 40 * 2.0, 'kN·m', [tr(20, 'divided', 'τ = rF.')], H3('τ = r × ΔT.', 'r = 2.0 m and ΔT = 40 kN.', '2.0 × 40, in kN·m.'), `2.0 × 40 = ${Q(80, 'kN·m')}.`)
};
export const LD_IDS = ['p-ld-motor'];
export function drivePractice(n) {
  const [ratio, v] = pick(P_LD, n, 7), bw = radPerSToRpm(v / RBW), rpm = bw * ratio;
  return arrange({
    brief: `Motor table: the Park Chair’s 2.5 m-radius bullwheel with a ${ratio} : 1 gearbox and the rope at ${v.toFixed(1)} m/s (model values).`,
    sheet: { motor: [ratio, v] },
    'p-ld-motor': qty(rpm, 'rpm', { ideas: ['drivetrain'], level: 'intermediate', prompt: `A rope at ${v.toFixed(1)} m/s on a bullwheel of radius 2.5 m, through a ${ratio} : 1 gearbox. How fast does the motor turn, in rpm?`,
      traps: [tr(bw / ratio, 'ratio-upside-down'), tr(v / RBW * ratio, 'rad-for-rev')], hints: H3('Bullwheel ω = v ÷ r.', '× 60 ÷ 2π gives the bullwheel’s rpm.', `× ${ratio} for the motor.`), solution: `${v.toFixed(1)} ÷ 2.5 = ${N(v / RBW)} rad/s = ${N(bw)} rpm; × ${ratio} ≈ ${Q(rpm, 'rpm')}.` })
  }, 'v' + n);
}
// The Drive Sheet's graded cells (Lesson 3; B3): one row per drive, for the sheet's rope speed v (m/s) and demand P (W).
export const DRIVE_CELLS = ['drive-rpm', 'drive-torque'];
export function driveCells(v, P, n) {
  const row = driveRow(v, P, n), geared = n > 1;
  const rpmTraps = geared ? [tr(row.bwRpm / n, 'ratio-upside-down'), tr(v / RBW * n, 'rad-for-rev')] : [tr(v / RBW, 'rad-for-rev')];
  const tTraps = geared ? [tr(row.bwTorque / n, 'forgot-efficiency'), tr(row.bwTorque / n * EFF, 'efficiency-wrong-way'), tr(row.bwTorque * n, 'ratio-upside-down')] : [tr(row.bwTorque / RATIO, 'forgot-gearbox', 'No gearbox: the motor gives the bullwheel’s whole torque.')];
  // Three hints and a worked solution per cell (review F6), with the sheet's own numbers.
  const w = v / RBW, kw = Math.round(P / 1000), pull = pulleyPull(P, v);
  const rpmHints = geared ? H3('Bullwheel ω = v ÷ r, in rad/s; × 60 ÷ 2π gives rpm.', `${v.toFixed(1)} ÷ 2.5 = ${N(w)} rad/s ≈ ${N(row.bwRpm)} rpm.`, `The motor is the fast side: × ${n}.`)
    : H3('Bullwheel ω = v ÷ r, in rad/s; × 60 ÷ 2π gives rpm.', `${v.toFixed(1)} ÷ 2.5 = ${N(w)} rad/s.`, 'No gearbox: the motor turns with the bullwheel, so × 60 ÷ 2π.');
  const rpmSol = geared ? `${N(w)} rad/s = ${N(row.bwRpm)} rpm at the bullwheel; × ${n} ≈ ${Q(row.rpm, 'rpm')}.` : `${N(w)} × 60 ÷ 2π ≈ ${Q(row.rpm, 'rpm')}: the motor turns with the bullwheel.`;
  const tHints = geared ? H3('Pull difference = P ÷ v; bullwheel torque = pull × r.', `${kw} kW ÷ ${v.toFixed(1)} m/s ≈ ${N(pull / 1000)} kN; × 2.5 m ≈ ${N(row.bwTorque / 1000)} kN·m.`, `The motor gives the bullwheel’s torque ÷ (${n} × 0.95).`)
    : H3('Pull difference = P ÷ v; bullwheel torque = pull × r.', `${kw} kW ÷ ${v.toFixed(1)} m/s ≈ ${N(pull / 1000)} kN.`, 'No gearbox, no loss: the motor gives the bullwheel’s whole torque, pull × 2.5 m.');
  const tSol = geared ? `${N(row.bwTorque)} N·m ÷ (${n} × 0.95) ≈ ${Q(row.torque, 'N·m')}.` : `${N(pull / 1000)} kN × 2.5 m ≈ ${Q(row.torque / 1000, 'kN·m')}, all from the motor.`;
  return {
    'drive-rpm': qty(row.rpm, 'rpm', { ideas: ['drivetrain', 'gear-choice'], traps: rpmTraps, prompt: `${driveName(n)}: the motor’s rpm`, hints: rpmHints, solution: rpmSol }),
    'drive-torque': qty(row.torque, 'N·m', { ideas: ['wheel-torque', 'gear-choice'], traps: tTraps, prompt: `${driveName(n)}: the motor’s torque`, hints: tHints, solution: tSol })
  };
}

// ================================================================ Lesson 4: Static Equilibrium
const L4 = {
  'bl-cond': ch('equilibrium-conditions', 'Foundation', 'The bullwheel turns at a steady 2.00 rad/s. Which is true?', 'ΣF = 0 and Στ = 0: it isn’t speeding up, slowing down or moving off', [['Στ = 0, but ΣF isn’t zero', 'The axle stays put, so the forces balance too: ΣF = 0.'], ['ΣF = 0, but Στ isn’t zero: it’s turning', 'Turning at a steady rate needs no net torque: Στ = 0.'], ['neither: it’s moving, so nothing balances', 'Steady motion means no acceleration of either kind: both sums are zero.']],
    H3('Steady means no angular acceleration.', 'Turning at a steady rate needs no net torque.', 'The axle stays put: no net force.'), 'Equilibrium means no acceleration of either kind; a steady spin is rotational equilibrium.', 'turning-not-balanced'),
  'bl-drive': q('equilibrium-conditions', 'Application', `In a quieter hour the rope’s tight side pulls ${QUIET.tight} kN and its slack side ${QUIET.slack} kN (model values) at r = 2.5 m. What drive torque keeps the bullwheel turning steadily?`, pulleyTorque(QUIET.tight, QUIET.slack, RBW), 'kN·m',
    [tr((QUIET.tight + QUIET.slack) * RBW, 'added-tensions', 'The two sides pull opposite ways round the axle: subtract.'), tr(40 / RBW, 'divided', 'τ = r × ΔT.')],
    H3('Στ = 0: drive torque = (T_tight − T_slack) × r.', '165 − 125 = 40 kN.', '40 × 2.5.'), `(165 − 125) × 2.5 = ${Q(pulleyTorque(QUIET.tight, QUIET.slack, RBW), 'kN·m')}.`),
  'bl-frame': q('equilibrium-conditions', 'Application', 'Both rope runs pull the bullwheel toward the lift line: 165 kN and 125 kN. What force must its frame hold back (ΣF = 0)?', QUIET.tight + QUIET.slack, 'kN',
    [tr(40, 'subtracted-forces', 'For forces, both pulls point the same way: add.')],
    H3('Both pulls point down the line.', 'ΣF = 0: the frame balances their sum.', '165 + 125.'), `165 + 125 = ${Q(QUIET.tight + QUIET.slack, 'kN')}.`),
  'bl-weight': q('weight-distribution', 'Foundation', `The crew’s test skier is ${M} kg with skis and boots (the Unit 5 lab’s model). Their weight?`, WEIGHT, 'N',
    [tr(M, 'mass-for-weight', 'That’s the mass. W = mg.')], H3('W = mg.', 'g = 9.8 m/s².', '75 × 9.8.'), `75 × 9.8 = ${Q(WEIGHT, 'N')}.`),
  'bl-front': q('weight-distribution', 'Application', `A model, not a stance: the skis touch the snow at a front contact and a tail contact ${BASE.toFixed(2)} m apart, and the skier’s center of mass is ${B.toFixed(2)} m ahead of the tail contact. The load on the front contact?`, frontLoad(M, B, BASE), 'N',
    [tr(rearLoad(M, B, BASE), 'swapped-ends', 'That’s the tail. Take torques about the tail contact for the front.'), tr(M * B / BASE, 'mass-for-weight', 'Use the weight, 735 N, not the mass.'), tr(WEIGHT, 'whole-weight', 'The two contacts share the weight.')],
    H3('Στ = 0 about the tail contact.', 'N_front × 1.50 = 735 × 0.70.', '735 × 0.70 ÷ 1.50.'), `735 × 0.70 ÷ 1.50 = ${Q(frontLoad(M, B, BASE), 'N')}.`),
  'bl-tail': q('weight-distribution', 'Application', 'And the load on the tail contact?', rearLoad(M, B, BASE), 'N',
    [tr(frontLoad(M, B, BASE), 'swapped-ends', 'That’s the front.'), tr(WEIGHT, 'whole-weight', 'Subtract the front’s share.')],
    H3('ΣF = 0.', 'The two add to 735 N.', '735 − 343.'), `735 − 343 = ${Q(rearLoad(M, B, BASE), 'N')}.`),
  'bl-lean': q('equilibrium-conditions', 'Application', 'The skier leans back until their center of mass is only 0.30 m ahead of the tail contact. The front contact’s load now?', frontLoad(M, 0.30, BASE), 'N',
    [tr(rearLoad(M, 0.30, BASE), 'swapped-ends', 'That’s the tail’s share.'), tr(frontLoad(M, B, BASE), 'same-value', 'The center of mass moved: recompute.')],
    H3('Same torque balance.', '735 × 0.30 ÷ 1.50.', 'Smaller than before.'), `735 × 0.30 ÷ 1.50 = ${Q(frontLoad(M, 0.30, BASE), 'N')}.`),
  'bl-unload': ch('equilibrium-conditions', 'Challenge', 'Leaning further back, when does the front contact’s load reach zero?', 'when the center of mass is straight above the tail contact; any further and the torques can’t balance', [['when the center of mass is above the boots', 'N_front = W × b ÷ 1.50, with b measured ahead of the tail contact. When is that zero?'], ['never: the front always carries half', 'The share depends on where the center of mass is: N_front = W × b ÷ 1.50.'], ['when the skier’s weight has halved', 'Leaning doesn’t change the weight; it changes b.']],
    H3('N_front = W × b ÷ 1.50.', 'When is that zero?', 'b = 0.'), 'N_front ∝ b, which is zero when the center of mass is over the tail contact; past it, nothing can balance the weight’s torque.', 'whole-weight'),
  'bl-po-flat': q('pitch-over', 'Application', `On flat snow the skis slow hard (a model). The center of mass is ℓ = ${ELL.toFixed(2)} m behind the front contact and H = ${H.toFixed(2)} m up. The hardest deceleration before the skier tips forward, as a fraction of g (a/g = ℓ ÷ H)?`, ELL / H, null,
    [tr(H / ELL, 'inverted-ratio', 'ℓ ÷ H, not H ÷ ℓ.'), tr(B / H, 'wrong-end-distance', 'Tipping forward pivots about the front contact: use the 0.80 m to it.')],
    H3('Torques about the front contact.', 'Tips when ma × H > mg × ℓ.', '0.80 ÷ 0.94.'), `0.80 ÷ 0.94 ≈ ${N(ELL / H)} g.`),
  'bl-po-a': q('pitch-over', 'Application', 'That limit in m/s²?', ELL / H * G, 'm/s²',
    [tr(ELL / H, 'g-for-ms2', 'That’s in g. × 9.8.')], H3('a = (a/g) × g.', 'a/g = 0.851 and g = 9.8 m/s².', '0.851 × 9.8, in m/s².'), `0.851 × 9.8 ≈ ${Q(ELL / H * G, 'm/s²')}.`),
  'bl-po-20': q('pitch-over', 'Challenge', 'On a 20° slope, facing downhill, gravity’s pull along the slope adds to the tipping: a/g = (ℓ/H) cos θ − sin θ. The limit now?', pitchOverLimitDeg(ELL, H, 20), null,
    [tr(ELL / H, 'ignored-slope', 'The slope changes it: × cos θ, − sin θ.'), tr(ELL / H * Math.cos(20 * RAD) + Math.sin(20 * RAD), 'slope-added', 'Downhill, gravity helps tip you: subtract sin θ.')],
    H3('(ℓ/H) cos θ − sin θ.', '0.851 × cos 20° − sin 20°.', '0.800 − 0.342.'), `0.851 × 0.940 − 0.342 ≈ ${N(pitchOverLimitDeg(ELL, H, 20))} g.`),
  'bl-po-30': q('pitch-over', 'Challenge', 'On a 30° slope, facing downhill?', pitchOverLimitDeg(ELL, H, 30), null,
    [tr(ELL / H, 'ignored-slope', 'Include the slope.'), tr(ELL / H * Math.cos(30 * RAD) + 0.5, 'slope-added', 'Subtract sin θ.')],
    H3('Same formula.', '0.851 × cos 30° − 0.5.', 'Smaller than on 20°.'), `0.851 × 0.866 − 0.5 ≈ ${N(pitchOverLimitDeg(ELL, H, 30))} g.`),
  'kc-bl-1': q('weight-distribution', 'Foundation', 'An 80 kg skier (model), contacts 1.50 m apart, center of mass 0.60 m ahead of the tail contact. Front load?', frontLoad(80, 0.6, 1.5), 'N', [tr(rearLoad(80, 0.6, 1.5), 'swapped-ends', 'That’s the tail.')], H3('W = mg.', 'N_front = W × b ÷ base.', '80 × 9.8 × 0.60 ÷ 1.50.'), `80 × 9.8 × 0.60 ÷ 1.50 ≈ ${Q(frontLoad(80, 0.6, 1.5), 'N')}.`),
  'kc-bl-2': q('pitch-over', 'Foundation', 'ℓ = 0.70 m, H = 1.00 m, flat snow. Tip-forward limit, in g?', 0.7 / 1.0, null, [tr(1 / 0.7, 'inverted-ratio', 'ℓ ÷ H.')], H3('a/g = ℓ ÷ H.', 'ℓ = 0.70 m and H = 1.00 m.', '0.70 ÷ 1.00.'), '0.70 ÷ 1.00 = 0.700.'),
  'kc-bl-3': q('equilibrium-conditions', 'Foundation', 'Tight side 100 kN, slack side 70 kN, r = 2.0 m. Steady drive torque?', pulleyTorque(100, 70, 2.0), 'kN·m', [tr(340, 'added-tensions', 'Subtract the two sides.')], H3('Στ = 0.', '(T_tight − T_slack) × r.', '(100 − 70) × 2.0.'), `(100 − 70) × 2.0 = ${Q(60, 'kN·m')}.`)
};
export const BL_IDS = ['p-bl-front'];
export function balancePractice(n) {
  const [m, b, L] = pick(P_BL, n, 7), f = frontLoad(m, b, L);
  return arrange({
    brief: `Load table: a new model skier of ${m} kg, center of mass ${b.toFixed(2)} m ahead of the tail contact, contacts ${L.toFixed(2)} m apart (a model, not a stance).`,
    sheet: { load: [m, b, L] },
    'p-bl-front': qty(f, 'N', { ideas: ['weight-distribution'], level: 'intermediate', prompt: `A model skier of ${m} kg; contacts ${L.toFixed(2)} m apart; center of mass ${b.toFixed(2)} m ahead of the tail contact. The load on the front contact?`,
      traps: [tr(rearLoad(m, b, L), 'swapped-ends'), tr(m * b / L, 'mass-for-weight')], hints: H3('Torques about the tail contact.', `W = ${m} × 9.8 = ${N(m * G)} N.`, `${N(m * G)} × ${b.toFixed(2)} ÷ ${L.toFixed(2)}.`), solution: `${N(m * G)} × ${b.toFixed(2)} ÷ ${L.toFixed(2)} ≈ ${Q(f, 'N')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: Rotational Inertia and Angular Momentum
const L5 = {
  'in-axis': ch('moment-of-inertia', 'Foundation', 'A 360 and a back flip turn about different axes. Which is right?', 'a 360 turns about the vertical axis, head to feet; a back flip turns about the side-to-side axis', [['both turn about the side-to-side axis', 'In a 360 the skier stays upright and turns round: that’s the vertical axis.'], ['a 360 turns about the side-to-side axis; a flip about the vertical one', 'The axes are swapped: a flip goes head over heels.'], ['both turn about the vertical axis', 'A flip goes head over heels: that isn’t the vertical axis.']],
    H3('Picture a 360 from above.', 'The skier stays upright and turns round.', 'A flip goes head over heels.'), 'A 360 is a flat spin about the vertical axis; a flip turns head over heels about the side-to-side axis.', 'wrong-axis'),
  'in-rod': q('moment-of-inertia', 'Foundation', `A model ski: ${SKI.L.toFixed(2)} m long and ${SKI.m.toFixed(1)} kg, treated as a uniform rod spinning about its middle: I = mL² ÷ 12. Its moment of inertia?`, SKI_MID, 'kg·m²',
    [tr(SKI.m * SKI.L * SKI.L, 'forgot-twelfth', 'A rod about its middle is mL² ÷ 12.'), tr(SKI.m * SKI.L * SKI.L / 3, 'end-axis', 'mL² ÷ 3 is a rod about its end. The ski turns about its middle.'), tr(SKI.m * SKI.L / 12, 'not-squared', 'Square the length.')],
    H3('I = mL² ÷ 12.', '2.0 × 1.70².', '÷ 12.'), `2.0 × 2.89 ÷ 12 ≈ ${Q(SKI_MID, 'kg·m²')}.`),
  'in-par': q('moment-of-inertia', 'Application', `In a 360 the spin axis runs down through the skier, and each ski’s middle is ${SKI.d.toFixed(2)} m from it (under a boot, model). Parallel-axis: I = I_middle + md². One ski’s I about the spin axis?`, SKI_AXIS, 'kg·m²',
    [tr(SKI_MID, 'forgot-offset', 'Add md² for the 0.15 m offset.'), tr(SKI_MID + SKI.m * SKI.d, 'offset-not-squared', 'Square the offset: m × 0.15².')],
    H3('I = I_middle + md².', 'md² = 2.0 × 0.15².', '0.482 + 0.045.'), `0.482 + 2.0 × 0.0225 ≈ ${Q(SKI_AXIS, 'kg·m²')}.`),
  'in-pair': q('moment-of-inertia', 'Application', `The skier’s body with arms in is ${BODY_IN} kg·m² about the spin axis (model). Body and both skis?`, I_IN, 'kg·m²',
    [tr(BODY_IN + SKI_AXIS, 'one-ski', 'Two skis.'), tr(BODY_IN, 'forgot-skis', 'Add the skis.')],
    H3('Moments of inertia add.', 'The body and two skis: 1.2 + 2 × 0.527.', '1.2 + 1.054.'), `1.2 + ${N(2 * SKI_AXIS)} ≈ ${Q(I_IN, 'kg·m²')}.`),
  'in-wide': ch('moment-of-inertia', 'Foundation', `With arms out wide, the body is ${BODY_WIDE} kg·m² (model) instead of ${BODY_IN}. With the same twisting push, which spins up more easily?`, 'arms in: less mass far from the axis, a smaller I', [['arms out: the arms help push', 'The twisting push is the same. What changes is I: mass far from the axis counts with r².'], ['the same: the mass hasn’t changed', 'The mass is the same, but where it sits isn’t: mass far from the axis counts more.'], ['arms out: a bigger I spins faster', 'α = τ ÷ I: a bigger I spins up more slowly.']],
    H3('α = τ ÷ I.', 'Which has the smaller I?', 'Mass far from the axis counts more (r²).'), 'Same torque, smaller I, bigger α: arms in.', 'mass-not-distribution'),
  'in-l': q('angular-momentum', 'Foundation', 'Arms wide with skis, I = 3.85 kg·m² (2.8 + 1.05, model). The skier leaves the kicker spinning 1.0 rev/s (model). Angular momentum?', 3.85 * TAU, 'kg·m²/s',
    [tr(3.85, 'rev-for-rad', 'L = Iω with ω in rad/s: 1.0 rev/s = 2π rad/s.'), tr(0.5 * 3.85 * TAU * TAU, 'energy-for-L', 'That’s ½Iω², an energy. L = Iω.')],
    H3('L = Iω.', 'ω = 2π rad/s.', '3.85 × 2π.'), `3.85 × 6.28 ≈ ${Q(3.85 * TAU, 'kg·m²/s')}.`),
  'in-pull': q('angular-momentum', 'Application', 'In the air they pull their arms in: I = 2.25 kg·m². No outside torque acts in the air (a model assumption). New spin rate, in rev/s?', 1.0 * 3.85 / 2.25, 'rev/s',
    [tr(2.25 / 3.85, 'inverse-flipped', 'Smaller I, bigger ω: × 3.85 ÷ 2.25.'), tr(1.0, 'same-value', 'L stays the same, not ω.')],
    H3('L stays the same.', '3.85 × 1.0 = 2.25 × f.', 'f = 3.85 ÷ 2.25.'), `3.85 ÷ 2.25 ≈ ${Q(3.85 / 2.25, 'rev/s')}.`),
  'in-noski': q('angular-momentum', 'Challenge', 'The same angular momentum (3.85 kg·m² × 1.0 rev/s), arms in, but with no skis: I = 1.2 kg·m². Spin rate?', 3.85 / 1.2, 'rev/s',
    [tr(1.2 / 3.85, 'inverse-flipped', 'Smaller I, bigger ω.'), tr(3.85 / 2.25, 'same-value', 'That’s with the skis.')],
    H3('Same L.', 'f = 3.85 × 1.0 ÷ 1.2.', 'Faster than with skis.'), `3.85 ÷ 1.2 ≈ ${Q(3.85 / 1.2, 'rev/s')}: the skis’ moment of inertia nearly halves the spin.`),
  'in-ke-wide': q('rotational-energy', 'Foundation', 'Spin energy, arms wide: I = 3.85 kg·m² at 1.0 rev/s (2π rad/s)?', rotationalKE(3.85, TAU), 'J',
    [tr(3.85 * TAU * TAU, 'forgot-half', 'KE = ½Iω².'), tr(0.5 * 3.85, 'rev-for-rad', 'ω in rad/s: 2π, not 1.'), tr(0.5 * 3.85 * TAU, 'forgot-square', 'Square ω.')],
    H3('KE = ½Iω².', 'ω = 6.28 rad/s.', '½ × 3.85 × 6.28².'), `½ × 3.85 × 39.5 ≈ ${Q(rotationalKE(3.85, TAU), 'J')}.`),
  'in-ke-in': q('rotational-energy', 'Application', 'Arms in: I = 2.25 kg·m² at 1.71 rev/s. Spin energy?', rotationalKE(2.25, TAU * 1.71), 'J',
    [tr(rotationalKE(3.85, TAU), 'same-value', 'That’s arms wide. Recompute with the new I and ω.'), tr(2.25 * (TAU * 1.71) ** 2, 'forgot-half', 'KE = ½Iω².')],
    H3('ω = 1.71 × 2π.', '½ × 2.25 × ω².', 'More than 76 J.'), `ω ≈ ${N(TAU * 1.71)} rad/s; ½ × 2.25 × ${N((TAU * 1.71) ** 2)} ≈ ${Q(rotationalKE(2.25, TAU * 1.71), 'J')}.`),
  'in-ke-why': ch('bike-stability', 'Application', 'The spin energy rose from 76 J to 130 J, and nothing outside pushed the skier round. Where did the extra energy come from?', 'the skier’s muscles: pulling the arms in against the spin does work', [['the snow, at takeoff', 'The energy rose in the air, after takeoff.'], ['gravity, during the fall', 'Gravity acts at the center of mass, so it doesn’t twist the skier about the spin axis.'], ['nowhere: energy can’t rise, so one number is wrong', 'L is conserved here; spin energy isn’t. Something inside the skier did work.']],
    H3('L stayed the same; did KE?', 'Something inside the skier did work.', 'Pulling in takes effort.'), 'Angular momentum is conserved, but the skier’s arms do work pulling in, so the rotational energy rises.', 'energy-conserved-spin'),
  'in-claim': ch('bike-stability', 'Application', 'Claim: “Pulling the arms in pushes the skier round faster, like a pole push.” Is it supported?', 'no: the pull is inside the skier, so there is no outside torque; L stays the same, and a smaller I means a faster spin', [['yes: the arms push on the body and turn it faster', 'Forces inside the skier can’t change L. Ask what changes instead.'], ['yes: pulling in adds angular momentum', 'Only an outside torque changes L, and the pull is inside the skier.'], ['no: pulling in has no effect on the spin', 'L stays the same, but I doesn’t: L = Iω.']],
    H3('What would change L?', 'Only an outside torque.', 'L = Iω with L fixed.'), 'Internal forces can’t change L; I falls, so ω rises.', 'internal-torque'),
  'in-f10': ch('bike-stability', 'Challenge', 'One study found that elite snowboarders’ moment of inertia during takeoff was larger for harder tricks (F10: “Contrary to conventional expectations”). Does that contradict “pull in to spin faster”?', 'no: L = Iω, so turning with a larger I at takeoff carries more angular momentum into the air; pulling in afterwards turns it into a faster spin', [['yes: a bigger I always means a slower spin', 'Only for the same L. When was I measured?'], ['yes: the study shows the tuck rule is wrong', 'The study measured takeoff, not the air. What does a large I at takeoff give the skier?'], ['no: moment of inertia doesn’t matter in a spin', 'L = Iω: I matters for both L and the spin rate.']],
    H3('When was I measured?', 'At takeoff, not in the air.', 'What does a large I at takeoff give the skier to take into the air?'), 'The study measured takeoff, not flight; more L at takeoff, then a smaller I in the air, gives a faster spin. (This is one physics explanation consistent with L = Iω; the study measured only the takeoff.)', 'inverse-flipped'),
  'in-flip': q('angular-momentum', 'Application', `Aerialists flip (F1). In a flip, about the side-to-side axis, a tuck’s moment of inertia is about ${TUCK} of a layout’s (median, F6: gymnasts and divers, no skis). A model aerialist laid out with skis (${F_LAYOUT} kg·m², model) flips at ${FLIP_RATE} rev/s and tucks. New flip rate?`, FLIP_RATE / TUCK, 'rev/s',
    [tr(FLIP_RATE * TUCK, 'inverse-flipped', 'Smaller I, faster flip: ÷ 0.46.'), tr(FLIP_RATE, 'same-value', 'L is conserved, not the rate.')],
    H3('I_tuck = 0.46 × 12.', '12 × 0.75 = 5.52 × f.', 'f = 0.75 ÷ 0.46.'), `0.75 ÷ 0.46 ≈ ${Q(FLIP_RATE / TUCK, 'rev/s')}.`),
  'in-flip-ke': q('rotational-energy', 'Challenge', 'That flip’s energy in the tuck: I = 5.52 kg·m² at 1.63 rev/s?', rotationalKE(I_TUCK, TAU * 1.63), 'J',
    [tr(FLIP_KE0, 'same-value', 'That’s the layout. Use the tuck’s I and rate.'), tr(I_TUCK * (TAU * 1.63) ** 2, 'forgot-half', 'KE = ½Iω².')],
    H3('ω = 1.63 × 2π.', '½ × 5.52 × ω².', 'More than the layout’s 133 J.'), `ω ≈ ${N(TAU * 1.63)} rad/s; ½ × 5.52 × ${N((TAU * 1.63) ** 2)} ≈ ${Q(rotationalKE(I_TUCK, TAU * 1.63), 'J')} (${N(rotationalKE(I_TUCK, TAU * FLIP_TUCK))} J from the unrounded rate; the layout had ${N(FLIP_KE0)} J).`),
  'kc-in-1': q('moment-of-inertia', 'Foundation', 'A 1.0 kg rod, 1.2 m long, about its middle. I?', rodInertia(1, 1.2), 'kg·m²', [tr(1.44, 'forgot-twelfth', 'mL² ÷ 12.'), tr(0.48, 'end-axis', 'About its middle: ÷ 12, not ÷ 3.')], H3('I = mL² ÷ 12.', '1.0 × 1.2².', '÷ 12.'), `1.0 × 1.44 ÷ 12 = ${Q(rodInertia(1, 1.2), 'kg·m²')}.`),
  'kc-in-2': q('rotational-energy', 'Foundation', 'I = 2.0 kg·m² at 3.0 rad/s. KE_rot?', rotationalKE(2, 3), 'J', [tr(18, 'forgot-half', 'KE = ½Iω².')], H3('KE = ½Iω².', 'I = 2.0 kg·m² and ω = 3.0 rad/s.', '½ × 2.0 × 3.0², in J.'), `½ × 2.0 × 9.0 = ${Q(9, 'J')}.`),
  'kc-in-3': q('angular-momentum', 'Foundation', 'Spinning 1.0 rev/s at 4.0 kg·m², pulls in to 2.0 kg·m². New rate?', tuckRate(1, 4, 2), 'rev/s', [tr(0.5, 'inverse-flipped', 'Smaller I, faster spin.')], H3('L stays the same.', '4.0 × 1.0 = 2.0 × f.', 'f = 4.0 ÷ 2.0.'), `1.0 × 4.0 ÷ 2.0 = ${Q(2, 'rev/s')}.`)
};
export const IN_IDS = ['p-in-pull'];
export function inertiaPractice(n) {
  const [I0, I1, f] = pick(P_IN, n, 11), f1 = tuckRate(f, I0, I1);
  return arrange({
    brief: `Pull-in table: a new spin at ${N(f)} rev/s with I = ${N(I0)} kg·m², pulling in to ${N(I1)} kg·m² (model values; no outside torque in the air).`,
    sheet: { pull: [I0, I1, f] },
    'p-in-pull': qty(f1, 'rev/s', { ideas: ['angular-momentum'], level: 'intermediate', prompt: `Spinning ${N(f)} rev/s at ${N(I0)} kg·m², the skier pulls in to ${N(I1)} kg·m². New spin rate, in rev/s?`,
      traps: [tr(f * I1 / I0, 'inverse-flipped'), tr(f, 'same-value')], hints: H3('L = Iω stays the same.', `${N(I0)} × ${N(f)} = ${N(I1)} × f.`, `f = ${N(I0)} × ${N(f)} ÷ ${N(I1)}.`), solution: `${N(I0)} × ${N(f)} ÷ ${N(I1)} ≈ ${Q(f1, 'rev/s')}.` })
  }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Unit 7 Report
const SAVE = '(Saved for your tutor and printed on the Unit 7 Report.)';
export const WRITTEN = {
  'sc-write': { skills: ['linear-angular'], label: 'Who’s really spinning fast? (Lesson 1)', prompt: `${CREW.first} asks: “A 1080 in two seconds, and the bullwheel only turns at 19 rpm. Which is spinning faster? And how can such a slow wheel move the rope at 5 m/s?” ${SAVE}`,
    sample: `The skier is: 1.5 turns a second is 90.0 rpm, almost five times the bullwheel’s ${N(RPM_BW)} rpm. The rope is fast anyway because v = ωr: the bullwheel’s radius is 2.5 m, so every turn moves the rope a whole circumference, πd ≈ ${N(Math.PI * D_BW)} m. A slow wheel with a big radius gives a fast rim.` },
  'pp-write': { skills: ['crank-torque'], label: 'Pushing straight down, and a pry bar (Lesson 2)', prompt: `${CREW.first} asks: “Why does a push straight down a vertical pole not swing it, when the same push on a leaning pole does? And how does ${CREW.sol} lift a plate eight times heavier than their push?” ${SAVE}`,
    sample: `Only the part of a push across the lever turns it: τ = rF sin θ, and a push straight along a vertical pole has θ = 0°, so sin θ = 0 and there’s no torque. Lean the pole and part of the same push points across it. ${CREW.sol}’s bar has a 1.20 m effort arm and a 0.15 m load arm, so MA = 1.20 ÷ 0.15 = 8: the bar multiplies the force by 8, and the hand pays for it by moving 8 times as far as the plate.` },
  'ld-write': { skills: ['gear-choice'], label: 'Geared or gearless? (Lesson 3)', prompt: `${CREW.sol} asks: “Geared or gearless? Explain the trade-off using each motor’s rpm and torque, and P = τω.” ${SAVE}`,
    sample: `A gearbox lets a fast, low-torque motor drive the slow bullwheel: through 75 : 1 the motor turns at about ${C(MOTOR_RPM)} rpm and gives about ${C(MOTOR_T)} N·m. A gearless drive needs a slow motor that turns at the bullwheel’s ${N(RPM_BW)} rpm and makes the whole 150 kN·m itself. Either way the power is about the same, because P = τω trades torque for speed; the geared motor also covers the gearbox’s 5% loss (about ${N(MOTOR_P / 1000)} kW instead of 300 kW).` },
  'bl-write': { skills: ['pitch-over'], label: 'Tipping, and a steady bullwheel (Lesson 4)', prompt: `${CREW.first} asks: “Why does the same skier tip forward more easily on a steeper slope? And what keeps the bullwheel from speeding up when the motor pushes on it all day?” Use torques for both. ${SAVE}`,
    sample: `Facing downhill, gravity’s pull along the slope adds a forward tipping torque about the front contact, so less braking is needed to tip: (ℓ/H) cos θ − sin θ falls from ${N(ELL / H)} on the flat to ${N(pitchOverLimitDeg(ELL, H, 20))} at 20° and ${N(pitchOverLimitDeg(ELL, H, 30))} at 30°. The bullwheel turns steadily because it’s in rotational equilibrium: the rope’s pull difference times the radius, (180 − 120) kN × 2.5 m, balances the drive torque, so Στ = 0 and it doesn’t speed up.` },
  'in-write': { skills: ['angular-momentum'], label: 'Arms in, skis on (Lesson 5)', prompt: `${CREW.first} asks you to explain to the crew: why does a skier spin faster with their arms in, why do skis slow a spin, and why are these numbers a model and never a target? ${SAVE}`,
    sample: `In the air nothing outside twists the skier, so L = Iω stays the same. Pulling the arms in makes I smaller, so ω goes up (1.0 rev/s to about ${N(F_IN)} rev/s in the model). Skis are long and sit out from the axis (a rod, plus the parallel-axis term), so they add moment of inertia and the same L gives a slower spin: without them it would be about ${N(3.85 / 1.2)} rev/s. The body numbers are model values, not measurements of anyone, and tricks are learned with coaches on features built by trained crews, never from a calculation.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'spin', n: 1, title: 'Rotational Motion', short: 'Rotational Motion', minutes: '50', focus: 'Rotational Motion', badge: 'Rotational Motion', blurb: 'A 1080 in degrees, turns and radians; its average spin rate in rev/s, rad/s and rpm; the Park Chair’s bullwheel and rope, v = ωr; and the lift’s start-up, α = Δω ÷ Δt.', graded: Object.keys(L1) },
  { id: 'torque', n: 2, title: 'Torque and Levers', short: 'Torque and Levers', minutes: '35', focus: 'Torque and Levers', badge: 'Torque and Levers', blurb: 'A push on a pole planted in the snow, τ = rF sin θ, why the angle matters, and Sol’s pry bar: mechanical advantage and what it costs in distance.', graded: Object.keys(L2) },
  { id: 'drive', n: 3, title: 'Gearboxes and Lift Drives', short: 'Gearboxes and Lift Drives', minutes: '65', focus: 'Gearboxes and Lift Drives', badge: 'Gearboxes and Lift Drives', blurb: 'The Park Chair’s drive station: gear ratio, motor to rope, the rope’s pull and the bullwheel’s torque, P = τω, losses, and geared or gearless. Plus the Drive Sheet.', graded: Object.keys(L3) },
  { id: 'balance', n: 4, title: 'Static Equilibrium', short: 'Static Equilibrium', minutes: '35', focus: 'Static Equilibrium', badge: 'Static Equilibrium', blurb: 'ΣF = 0 and Στ = 0 for a bullwheel turning steadily and a model skier standing still, how the weight is shared, and the hardest slowdown before tipping forward.', graded: Object.keys(L4) },
  { id: 'inertia', n: 5, title: 'Rotational Inertia and Angular Momentum', short: 'Rotational Inertia and Angular Momentum', minutes: '50', focus: 'Rotational Inertia and Angular Momentum', badge: 'Rotational Inertia and Angular Momentum', blurb: 'A ski’s moment of inertia, the skier’s with arms wide and in, L = Iω, why pulling in speeds a spin and skis slow it, spin energy, and an aerialist’s flip.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  spin: { ids: SC_IDS, questions: spinPractice, count: P_SC.length, button: 'New spin', note: 'A new rotation and a new airtime.' },
  torque: { ids: PP_IDS, questions: polePractice, count: P_PP.length, button: 'New push', note: 'A new push, lever arm and angle.' },
  drive: { ids: LD_IDS, questions: drivePractice, count: P_LD.length, button: 'New drive', note: 'A new gearbox and rope speed.' },
  balance: { ids: BL_IDS, questions: balancePractice, count: P_BL.length, button: 'New skier', note: 'A new model skier and a new balance point.' },
  inertia: { ids: IN_IDS, questions: inertiaPractice, count: P_IN.length, button: 'New spin', note: 'A new spin and a new pull-in.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-sc-rate', 'f-sc-omega', 'f-sc-alpha', 'f-pp-torque', 'f-pp-angle', 'f-pp-ma', 'f-ld-rpm', 'f-ld-torque', 'f-ld-choice', 'f-bl-front', 'f-bl-drive', 'f-bl-po', 'f-in-par', 'f-in-ke', 'f-in-pull'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-sc-rate': ['angular-speed'], 'f-sc-omega': ['linear-angular'], 'f-sc-alpha': ['angular-acceleration'],
  'f-pp-torque': ['torque'], 'f-pp-angle': ['crank-torque'], 'f-pp-ma': ['mechanical-advantage'],
  'f-ld-rpm': ['drivetrain'], 'f-ld-torque': ['wheel-torque'], 'f-ld-choice': ['gear-choice'],
  'f-bl-front': ['weight-distribution'], 'f-bl-drive': ['equilibrium-conditions'], 'f-bl-po': ['pitch-over'],
  'f-in-par': ['moment-of-inertia'], 'f-in-ke': ['rotational-energy'], 'f-in-pull': ['angular-momentum']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]] (unit null: a plain number; 'choice': a ratio).
export function finalKeys(X) {
  const [sd, st] = X['f-sc-rate'], [oD, ov] = X['f-sc-omega'], [aw, at] = X['f-sc-alpha'], [tF, tr0] = X['f-pp-torque'], [gF, gr, gth] = X['f-pp-angle'], [ma, mb, mF] = X['f-pp-ma'];
  const [rv, rn] = X['f-ld-rpm'], [kP, kv, kr] = X['f-ld-torque'], [cT, cm] = X['f-ld-choice'], [fm, fb, fL] = X['f-bl-front'], [d1, d2, dr] = X['f-bl-drive'], [pl, ph, pth] = X['f-bl-po'];
  const [im, iL, id] = X['f-in-par'], [eI, ef] = X['f-in-ke'], [uf, ua, ub] = X['f-in-pull'];
  const bw = radPerSToRpm(rv / RBW);
  return {
    'f-sc-rate': [spinRate(sd, st), 'rad/s', [[degToRev(sd) / st, 'rev-for-rad'], [sd / st, 'deg-for-rad']]],
    'f-sc-omega': [ov / (oD / 2), 'rad/s', [[ov / oD, 'diameter-for-radius'], [ov * oD / 2, 'multiplied']]],
    'f-sc-alpha': [angularAccel(aw, at), 'rad/s²', [[aw * at, 'multiplied'], [at / aw, 'inverted-rate']]],
    'f-pp-torque': [torque(tr0, tF), 'N·m', [[tF / tr0, 'divided'], [tF * tr0 * 100, 'cm-not-m']]],
    'f-pp-angle': [torque(gr, gF, gth), 'N·m', [[gF * gr, 'ignored-angle'], [gF * gr * Math.abs(Math.cos(gth * RAD)), 'cos-for-sin']]],
    'f-pp-ma': [mF * leverMA(ma, mb), 'N', [[mF * mb / ma, 'ratio-upside-down'], [mF, 'same-value']]],
    'f-ld-rpm': [bw * rn, 'rpm', [[bw / rn, 'ratio-upside-down'], [rv / RBW * rn, 'rad-for-rev']]],
    'f-ld-torque': [pulleyPull(kP, kv) * kr, 'kN·m', [[pulleyPull(kP, kv) / kr, 'divided'], [pulleyPull(kP, kv) * 2 * kr, 'diameter-for-radius']]],
    'f-ld-choice': [minRatio(cT, cm), 'choice', []],
    'f-bl-front': [frontLoad(fm, fb, fL), 'N', [[rearLoad(fm, fb, fL), 'swapped-ends'], [fm * fb / fL, 'mass-for-weight']]],
    'f-bl-drive': [pulleyTorque(d1, d2, dr), 'kN·m', [[(d1 + d2) * dr, 'added-tensions'], [(d1 - d2) / dr, 'divided']]],
    'f-bl-po': [pitchOverLimitDeg(pl, ph, pth), null, [[pl / ph, 'ignored-slope'], [pl / ph * Math.cos(pth * RAD) + Math.sin(pth * RAD), 'slope-added']]],
    'f-in-par': [parallelAxis(rodInertia(im, iL), im, id), 'kg·m²', [[rodInertia(im, iL), 'forgot-offset'], [rodInertia(im, iL) + im * id, 'offset-not-squared']]],
    'f-in-ke': [rotationalKE(eI, TAU * ef), 'J', [[0.5 * eI * ef * ef, 'rev-for-rad'], [eI * (TAU * ef) ** 2, 'forgot-half']]],
    'f-in-pull': [tuckRate(uf, ua, ub), 'rev/s', [[uf * ub / ua, 'inverse-flipped'], [uf, 'same-value']]]
  };
}
const f2 = x => x.toFixed(2), f1 = x => x.toFixed(1);
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), ideas = id => FINAL_SKILLS[id];
  const F = (id, level, prompt, hints, solution) => { const [v, unit, traps] = K[id], t = traps.map(([x, code]) => tr(x, code)); return unit ? qty(v, unit, { ideas: ideas(id), level, prompt, hints, solution, traps: t }) : num(v, { ideas: ideas(id), level, prompt, hints, solution, traps: t }); };
  const [sd, st] = X['f-sc-rate'], [oD, ov] = X['f-sc-omega'], [aw, at] = X['f-sc-alpha'], [tF, tr0] = X['f-pp-torque'], [gF, gr, gth] = X['f-pp-angle'], [ma, mb, mF] = X['f-pp-ma'];
  const [rv, rn] = X['f-ld-rpm'], [kP, kv, kr] = X['f-ld-torque'], [cT, cm] = X['f-ld-choice'], [fm, fb, fL] = X['f-bl-front'], [d1, d2, dr] = X['f-bl-drive'], [pl, ph, pth] = X['f-bl-po'];
  const [im, iL, id] = X['f-in-par'], [eI, ef] = X['f-in-ke'], [uf, ua, ub] = X['f-in-pull'];
  const U = k => (K[k][1] ? Q(K[k][0], K[k][1]) : N(K[k][0])), bw = radPerSToRpm(rv / RBW), need = cT * 1000 / (cm * EFF), best = K['f-ld-choice'][0];
  const choiceItem = choice(`The bullwheel needs ${cT} kN·m. The motor gives at most ${C(cm)} N·m, through a 95% gearbox. The smallest ratio that works: 50, 60, 75 or 90 : 1?`, `${best} : 1`,
    RATIOS.filter(n => n !== best).map(n => [`${n} : 1`, 'wrong-ratio', n < best ? 'Too small: the motor can’t make enough torque.' : 'That works, but a smaller one does too.']),
    { ideas: ideas('f-ld-choice'), level: 'advanced', keepOrder: true, hints: H3('The motor’s torque × ratio × 0.95 must reach the bullwheel’s.', `Least ratio = ${cT * 1000} ÷ (${cm} × 0.95).`, `That’s about ${N(need)}: take the next ratio up.`),
      solution: `${cT * 1000} ÷ (${cm} × 0.95) ≈ ${N(need)}, so ${best} : 1 is the least that works.` });
  choiceItem.options.sort((a, b) => parseInt(a.text, 10) - parseInt(b.text, 10));
  return arrange({
    brief: `Round ${X.id}: new spins, new pushes and new drives at ${CREW.resort}, with new numbers. Type each answer with its unit, to three significant figures where it isn’t exact.`,
    round: X,
    'f-sc-rate': F('f-sc-rate', 'beginner', `A spin of ${sd}° fills an airtime of ${f1(st)} s. Average angular velocity, in rad/s?`, H3(`${sd}° = ${N(degToRev(sd))} turns.`, 'Turns ÷ time, then × 2π.', `${sd} × π ÷ 180 ÷ ${f1(st)}.`), `${sd} × π ÷ 180 ÷ ${f1(st)} ≈ ${U('f-sc-rate')}.`),
    'f-sc-omega': F('f-sc-omega', 'beginner', `A bullwheel ${f1(oD)} m across drives a rope at ${f1(ov)} m/s. Its angular velocity?`, H3('ω = v ÷ r.', `r = ${f1(oD)} ÷ 2 = ${N(oD / 2)} m.`, `${f1(ov)} ÷ ${N(oD / 2)}.`), `${f1(ov)} ÷ ${N(oD / 2)} = ${U('f-sc-omega')}.`),
    'f-sc-alpha': F('f-sc-alpha', 'intermediate', `A bullwheel goes from rest to ${aw} rad/s in ${at} s. Its angular acceleration?`, H3('α = Δω ÷ Δt.', `Δω = ${aw} − 0.`, `${aw} ÷ ${at}.`), `${aw} ÷ ${at} = ${U('f-sc-alpha')}.`),
    'f-pp-torque': F('f-pp-torque', 'beginner', `A push of ${tF} N at right angles, ${f2(tr0)} m from the pivot. Torque?`, H3('τ = rF.', 'At right angles, sin 90° = 1.', `${f2(tr0)} × ${tF}.`), `${f2(tr0)} × ${tF} = ${U('f-pp-torque')}.`),
    'f-pp-angle': F('f-pp-angle', 'intermediate', `A push of ${gF} N at ${gth}° to a ${f2(gr)} m pole, about its tip. Torque?`, H3('τ = rF sin θ.', `sin ${gth}° ≈ ${N(Math.sin(gth * RAD))}.`, `${f2(gr)} × ${gF} × ${N(Math.sin(gth * RAD))}.`), `${f2(gr)} × ${gF} × sin ${gth}° ≈ ${U('f-pp-angle')}.`),
    'f-pp-ma': F('f-pp-ma', 'intermediate', `A pry bar with a ${f2(ma)} m effort arm and a ${f2(mb)} m load arm; the push is ${mF} N. Force on the load?`, H3('MA = effort arm ÷ load arm.', `${f2(ma)} ÷ ${f2(mb)} = ${N(ma / mb)}.`, `× ${mF} N.`), `${N(ma / mb)} × ${mF} = ${U('f-pp-ma')}.`),
    'f-ld-rpm': F('f-ld-rpm', 'beginner', `A rope at ${f1(rv)} m/s on a bullwheel of radius 2.5 m, through a ${rn} : 1 gearbox. The motor’s rpm?`, H3('Bullwheel ω = v ÷ r.', '× 60 ÷ 2π gives rpm.', `× ${rn} for the motor.`), `${f1(rv)} ÷ 2.5 = ${N(rv / RBW)} rad/s = ${N(bw)} rpm; × ${rn} ≈ ${U('f-ld-rpm')}.`),
    'f-ld-torque': F('f-ld-torque', 'intermediate', `A drive delivers ${kP} kW to a rope at ${f1(kv)} m/s on a bullwheel of radius ${kr} m. Torque at the bullwheel?`, H3('Pull difference = P ÷ v.', `${kP} ÷ ${f1(kv)} = ${N(kP / kv)} kN.`, `× ${kr} m.`), `${N(kP / kv)} kN × ${kr} m ≈ ${U('f-ld-torque')}.`),
    'f-ld-choice': choiceItem,
    'f-bl-front': F('f-bl-front', 'intermediate', `A model skier of ${fm} kg; contacts ${f2(fL)} m apart; center of mass ${f2(fb)} m ahead of the tail contact. Front load?`, H3('Torques about the tail contact.', `W = ${fm} × 9.8 = ${N(fm * G)} N.`, `${N(fm * G)} × ${f2(fb)} ÷ ${f2(fL)}.`), `${N(fm * G)} × ${f2(fb)} ÷ ${f2(fL)} ≈ ${U('f-bl-front')}.`),
    'f-bl-drive': F('f-bl-drive', 'intermediate', `Tight side ${d1} kN, slack side ${d2} kN, bullwheel radius ${dr} m, steady speed. Drive torque?`, H3('Στ = 0.', `${d1} − ${d2} = ${d1 - d2} kN.`, `× ${dr} m.`), `(${d1} − ${d2}) × ${dr} = ${U('f-bl-drive')}.`),
    'f-bl-po': F('f-bl-po', 'advanced', `ℓ = ${f2(pl)} m, H = ${f2(ph)} m, facing down a ${pth}° slope. Tip-forward limit, in g?`, H3('(ℓ/H) cos θ − sin θ.', `${f2(pl)} ÷ ${f2(ph)} = ${N(pl / ph)}.`, `${N(pl / ph)} × cos ${pth}° − sin ${pth}°.`), `${N(pl / ph)} × ${N(Math.cos(pth * RAD))} − ${N(Math.sin(pth * RAD))} ≈ ${U('f-bl-po')} g.`),
    'f-in-par': F('f-in-par', 'intermediate', `A model ski of ${im} kg and ${f2(iL)} m, its middle ${f2(id)} m from the spin axis. I about the axis?`, H3('I_middle = mL² ÷ 12.', `${im} × ${f2(iL)}² ÷ 12 ≈ ${N(rodInertia(im, iL))}.`, `+ ${im} × ${f2(id)}².`), `${N(rodInertia(im, iL))} + ${N(im * id * id)} ≈ ${U('f-in-par')}.`),
    'f-in-ke': F('f-in-ke', 'intermediate', `I = ${eI} kg·m², spinning ${ef} rev/s. Rotational kinetic energy?`, H3('KE = ½Iω².', `ω = ${ef} × 2π ≈ ${N(TAU * ef)} rad/s.`, `½ × ${eI} × ${N(TAU * ef)}².`), `½ × ${eI} × ${N(TAU * ef)}² ≈ ${U('f-in-ke')}.`),
    'f-in-pull': F('f-in-pull', 'intermediate', `Spinning ${uf} rev/s at ${ua} kg·m², the skier pulls in to ${ub} kg·m². New spin rate?`, H3('L = Iω stays the same.', `${ua} × ${uf} = ${ub} × f.`, `f = ${ua} × ${uf} ÷ ${ub}.`), `${ua} × ${uf} ÷ ${ub} = ${U('f-in-pull')}.`)
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  const cells = driveCells(4.5, 250e3, 75);
  for (const id of DRIVE_CELLS) addIdeas(id, cells[id].ideas);
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

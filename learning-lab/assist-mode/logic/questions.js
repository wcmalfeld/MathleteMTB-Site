// Assist Mode: every graded question (spec A7), computed from the model
// (logic/model.js, which uses the kit's rotation.js), never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) with feedback that names the mistake. Number
// answers are quantities (the kit's quantity ask type, lesson-kit/quantity.js):
// typed with a unit and accepted within ±1% (at least ±0.01) in any unit of
// the right kind: rpm, rev/s and Hz are one kind (frequency); rad/s is
// angular velocity; m/s, km/h and mph are velocity; a torque takes N·m (also
// "N m", "Nm"), and a joule is wrong-unit for it. A bare number is explained
// and not counted. Ratios, grades in percent, g's and the four conversions
// where typing the given value with a unit would otherwise be "right" are
// plain numbers. Where a prompt shows a rounded model value (3.13 rad/s²,
// 3.544 m, 4.73 m/s, 106.3 N·m, 0.718, 833 N and 245 N, 0.33 m and 0.81 m,
// 0.69 m), the key is computed from the value shown (A7). Practice sheets and
// the final's rounds are built from the same model functions with new
// numbers. Levels: Foundation, Application, Challenge (stored as beginner,
// intermediate, advanced). The tests (scripts/test-assist-mode.mjs) recompute
// every value. Pure; no DOM.

import { windowOf, unitOf, KIND_EXAMPLES } from '../../lesson-kit/quantity.js';
import { G, STORY, C, RW, CASS, CRANK, RING, PUSH, TMAX, PMAX, PRATED, SUPPORT, PEAK_RPM, EU, US, MASS, PR, REXTRA, WB, MB, XB, HB, MM, XM, HM, WHEELS, TUCK, V5, TR1, OMEGA_EU, OMEGA_US, RPM_EU, RPM_US, W70, TEST, SHOWN,
  rpmToRadPerS, radPerSToRpm, engagementAngle, angularAccel, torque, bikeMechanicalAdvantage, gearRatio, development, cadenceSpeed, wheelTorque, tireForce, torqueFromPower, gradeAngle, gradeForce,
  frontLoad, rearLoad, liftGrade, pitchOverLimit, ringInertia, discInertia, rotationalKE, angularMomentum, tuckRate, riderTorque, motorTorque, minCog, cogThatTurns, cogTorque,
  deg, sind, cosd, N, N1, N2, N3, Q, R2, kmh, mph, an, pick, P_SR, P_CT, P_TL, P_TP, P_SM, ROUNDS } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
const SUP = { '⁻': 'minus ', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const WORDS = [['kg·m²/s', ' kilogram metres squared per second'], ['kg·m²', ' kilogram metres squared'], ['rad/s²', ' radians per second squared'], ['m/s²', ' metres per second squared'], ['N·m', ' newton metres'],
  ['rad/s', ' radians per second'], ['rev/s', ' revolutions per second'], ['km/h', ' kilometres per hour'], ['m/s', ' metres per second'],
  ['KE_rot', 'K E rotational'], ['τ_wheel', 'tau wheel'], ['τ_crank', 'tau crank'], ['F_tire', 'F tire'], ['F_in', 'F in'], ['F_out', 'F out'], ['N_front', 'N front'], ['L_crank', 'L crank'], ['r_wheel', 'r wheel'],
  ['I₀', 'I nought'], ['I₁', 'I 1'], ['ω₁', 'omega 1'], ['ω₂', 'omega 2'], ['I₂', 'I 2'], ['x̄', 'x bar'],
  ['τ', 'tau'], ['α', 'alpha'], ['ω', 'omega'], ['θ', 'theta'], ['ℓ', 'l'], ['Δ', 'change in '], ['π', ' pi '], ['Σ', 'the sum of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '],
  ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['≤', ' at most '], ['≥', ' at least '], ['→', ' to '], ['·', ' '], [' ', '']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t).split('tan⁻¹').join('inverse tan ')
  .replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (mm, p) => '10 to the power ' + [...p].map(c => SUP[c]).join('')))
  .replace(/(\d)\s?Hz\b/g, '$1 hertz').replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?mm\b/g, '$1 millimetres').replace(/(\d)\s?rpm\b/g, '$1 r p m').replace(/(\d)\s?mph\b/g, '$1 miles per hour')
  .replace(/(\d)\s?T\b/g, '$1 teeth').replace(/(\d)\s?W\b/g, '$1 watts').replace(/(\d)\s?J\b/g, '$1 joules')
  .replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/(\d)\s?g\b/g, '$1 g').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8)
const F_ANG = '1 turn = 360° = 2π rad; × π/180 to radians.', F_RATE = 'Check the formula: v = ωr, ω = v/r, α = Δω/Δt.', F_WHEEL = 'r = C ÷ 2π = 0.370 m; distance per turn is C.';
const F_TQ = 'τ = rF sin θ: only the perpendicular part turns it.', F_MA = 'MA = (crank ÷ wheel radius) × (cog ÷ ring).', F_GRADE = 'F = mg sin(tan⁻¹ grade).', F_MOTOR = 'Rated 250 W, peak 600 W; support = 3.4 × the rider’s power; add rider and motor.';
const F_LOAD = 'Torques about the rear contact give the front load.', F_COM = 'Σ mx ÷ Σ m.', F_BAL = 'Lift: b/H. Pitch-over: ℓ/H, with ℓ to the front axle.', F_SLOPE = 'Downhill: (ℓ/H) cos θ − sin θ.';
const F_I = 'Ring mr²; disc ½mr².', F_KE = 'KE = ½Iω²; add both wheels; ÷ 1250 × 100.', F_L = 'L = Iω; a smaller I means a bigger ω.';
const A8 = [
  ['points-for-angle', 'Uses the number of engagement points as the angle', 'Angle = 360° ÷ points.'],
  ['radians-for-degrees', 'Gives radians where degrees are asked', F_ANG], ['revs-for-radians', 'Gives turns where radians are asked', F_ANG], ['inverted-conversion', 'Converts the wrong way', F_ANG],
  ['same-value', 'Repeats a given or earlier number', 'Something changed: work it through.'],
  ['forgot-60', 'Forgets that rpm is per minute', 'rpm ÷ 60 = per second.'], ['multiplied-60', 'Multiplies by 60 to get per second', 'rpm ÷ 60 = per second.'],
  ['rev-for-rad', 'Gives turns per second for rad/s', 'One turn = 2π rad.'], ['rad-for-rev', 'Gives rad/s for turns', 'One turn = 2π rad.'], ['forgot-2pi', 'Leaves out the 2π', 'One turn = 2π rad.'], ['pi-not-2pi', 'Uses π rad for a turn', 'One turn = 2π rad.'],
  ['multiplied', 'Multiplies where it should divide', F_RATE], ['divided', 'Divides where it should multiply', F_RATE], ['inverted-rate', 'Flips a rate', F_RATE],
  ['diameter-for-radius', 'Uses the diameter for the radius', F_WHEEL], ['radius-for-circumference', 'Uses the radius for the distance around', F_WHEEL],
  ['circumference-for-radius', 'Uses the circumference for the radius', F_WHEEL], ['wrong-radius', 'Uses the other wheel’s radius', F_WHEEL],
  ['ratio-upside-down', 'Uses cog ÷ ring for ring ÷ cog, or the reverse', 'The wheel turns ring ÷ cog times per crank turn; torque scales the other way.'],
  ['wheel-for-crank', 'Gives the wheel’s rate for the crank’s', 'The crank turns cog ÷ ring as fast as the wheel.'],
  ['linear-for-angular', 'Gives a straight-line quantity for a turning one', 'a = αr; v = ωr; L = Iω.'], ['angular-for-linear', 'Gives a turning quantity for a straight-line one', 'a = αr; v = ωr; L = Iω.'],
  ['mm-not-m', 'Leaves the crank in millimetres', '170 mm = 0.170 m.'],
  ['ignored-angle', 'Ignores the angle between crank and push', F_TQ], ['cos-for-sin', 'Uses cos θ for sin θ', F_TQ],
  ['same-crank', 'Keeps the old crank length', 'F = τ ÷ r.'], ['torque-for-force', 'Gives a torque for a force', 'F = τ ÷ r.'],
  ['forgot-lever', 'Leaves the crank-to-wheel lever out of the bike’s MA', F_MA], ['forgot-gears', 'Leaves the gears out of the bike’s MA', F_MA],
  ['ratio-for-distance', 'Gives the ratio for the distance per turn', '× 2.326 m.'],
  ['tan-for-sin', 'Uses the grade (tan θ) for sin θ', F_GRADE], ['weight-for-slope', 'Gives the whole weight for the pull down the slope', F_GRADE], ['mass-for-weight', 'Uses kilograms for newtons', F_GRADE],
  ['rpm-for-rad', 'Uses rpm in P = τω', 'ω must be in rad/s.'],
  ['peak-for-rated', 'Uses the peak power for the rated', F_MOTOR], ['peak-for-support', 'Uses the 600 W peak for the support', F_MOTOR], ['forgot-motor', 'Leaves the motor out', F_MOTOR], ['motor-only', 'Leaves the rider out', F_MOTOR],
  ['wrong-cog', 'Picks a cog that’s too hard, or harder than needed', 'Find the minimum cog, then the next one up on the cassette.'],
  ['swapped-wheels', 'Swaps the front and rear loads', F_LOAD], ['whole-weight', 'Gives the whole weight for one wheel', F_LOAD],
  ['unweighted-average', 'Averages the positions without the masses', F_COM], ['added-positions', 'Adds the positions', F_COM],
  ['inverted-ratio', 'Flips a balance ratio', F_BAL], ['degrees-for-percent', 'Gives degrees for a percent grade', F_BAL], ['wrong-wheel-distance', 'Measures to the wrong wheel', F_BAL], ['g-for-ms2', 'Leaves an acceleration in g', F_BAL],
  ['ignored-slope', 'Ignores the slope', F_SLOPE], ['slope-added', 'Adds the slope’s pull instead of subtracting it', F_SLOPE],
  ['not-squared', 'Forgets to square the radius', F_I], ['disc-for-ring', 'Uses a disc’s ½mr² for a ring', F_I], ['ring-for-disc', 'Uses a ring’s mr² for a disc', F_I],
  ['forgot-half', 'Leaves out the ½', F_KE], ['forgot-square', 'Forgets to square the speed or spin', F_KE], ['energy-for-percent', 'Gives the energy for the percentage', F_KE], ['one-wheel', 'Uses one wheel for both', F_KE],
  ['energy-for-L', 'Gives an energy for an angular momentum', F_L], ['inverse-flipped', 'Flips I₀/I₁', F_L],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never needed from a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  spin: { label: 'Angles and spin rates', codes: ['points-for-angle', 'radians-for-degrees', 'revs-for-radians', 'inverted-conversion', 'forgot-60', 'multiplied-60', 'rev-for-rad', 'rad-for-rev', 'forgot-2pi', 'pi-not-2pi', 'multiplied', 'divided', 'inverted-rate', 'diameter-for-radius', 'wheel-for-crank', 'linear-for-angular', 'angular-for-linear', 'same-value'] },
  torque: { label: 'Torque', codes: ['mm-not-m', 'ignored-angle', 'cos-for-sin', 'same-crank', 'torque-for-force', 'forgot-lever', 'forgot-gears'] },
  gears: { label: 'Gears and the motor', codes: ['ratio-upside-down', 'ratio-for-distance', 'radius-for-circumference', 'circumference-for-radius', 'tan-for-sin', 'weight-for-slope', 'mass-for-weight', 'rpm-for-rad', 'peak-for-rated', 'peak-for-support', 'forgot-motor', 'motor-only', 'wrong-cog'] },
  balance: { label: 'Balance', codes: ['swapped-wheels', 'whole-weight', 'unweighted-average', 'added-positions', 'inverted-ratio', 'degrees-for-percent', 'wrong-wheel-distance', 'g-for-ms2', 'ignored-slope', 'slope-added'] },
  spinning: { label: 'Spinning mass', codes: ['not-squared', 'disc-for-ring', 'ring-for-disc', 'forgot-half', 'forgot-square', 'energy-for-percent', 'one-wheel', 'energy-for-L', 'inverse-flipped', 'wrong-radius'] },
  units: { label: 'Units', codes: ['wrong-unit', 'sign'] }
};

// ---------------------------------------------------------------- question builders
// The hint under each answer box. A speed uses its own example: the kit's 7.5 m/s is an answer on some Gear table
// sheets (review I1); 13.5 m/s is above every speed this lab asks for.
const OWN_EXAMPLES = { velocity: 'a speed, e.g. 13.5 m/s' };
const expectOf = (unit, kind) => { if (kind === 'torque') return KIND_EXAMPLES.torque; const u = unitOf(unit); return u ? OWN_EXAMPLES[u.kind] || KIND_EXAMPLES[u.kind] : undefined; };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution }); a unit of 'N·m' is a torque.
function qty(v, unit, o) {
  const { traps = [], ...rest } = o, kind = unit === 'N·m' ? 'torque' : undefined;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, kind, tolerance: rest.tolerance ?? windowOf(v), show: rest.show || Q(v, unit), expect: expectOf(unit, kind), traps: trapsFor(v, traps) };
}
// A plain number (a ratio, a percent grade, g's), with the same window.
function num(v, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, code, feedback] wrongs.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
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
  'angle-units': 'Degrees, radians and revolutions', 'angular-speed': 'Spin rates: rpm, rev/s and rad/s', 'linear-angular': 'Turning into rolling, v = ωr', 'angular-acceleration': 'Angular acceleration, α = Δω ÷ Δt',
  torque: 'Torque, τ = rF sin θ', 'crank-torque': 'Crank torque through the stroke', 'mechanical-advantage': 'Mechanical advantage, lever and bike',
  'gear-ratio': 'Gear ratio', drivetrain: 'Through the drivetrain: distance, speed and the motor', 'wheel-torque': 'Wheel torque and tire force', 'gear-choice': 'Choosing a gear (and the cut-off)', 'angular-velocity': 'Power, torque and spin, P = τω',
  'equilibrium-conditions': 'ΣF = 0 and Στ = 0: balance and lift', 'weight-distribution': 'Weight on each wheel', 'pitch-over': 'The pitch-over limit',
  'moment-of-inertia': 'Moment of inertia', 'rotational-energy': 'Rotational energy', 'angular-momentum': 'Angular momentum, L = Iω', 'bike-stability': 'Why bikes stay up: the research'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'spin', name: 'Rotational Motion', ideas: TOPICS['phys1.rotational-kinematics'] },
  { id: 'torque', name: 'Torque and Levers', ideas: TOPICS['phys1.torque-and-levers'] },
  { id: 'loop', name: 'Gears and Drivetrains', ideas: TOPICS['phys1.rotational-dynamics'] },
  { id: 'balance', name: 'Static Equilibrium', ideas: TOPICS['phys1.static-equilibrium'] },
  { id: 'inertia', name: 'Rotational Inertia', ideas: TOPICS['phys1.rotational-inertia'] }
];

const S = SHOWN, r = RW, TAU = 2 * Math.PI, w70 = W70, wEU = OMEGA_EU, wUS = OMEGA_US;
const L170 = CRANK, F400 = PUSH, T68 = torque(L170, F400), ast = TEST.assist60, F25 = gradeForce(MASS, 25);
const RE = WHEELS.rear, FR = WHEELS.front, wR = V5 / RE.r, wF = V5 / FR.r, keR = rotationalKE(RE.I, wR), keF = rotationalKE(FR.I, wF);
const lB = WB - XB, comX = TR1.x, comH = TR1.y;
const pct = p => Math.round(100 * p) / 100;   // a percent, to two decimals at most

// ================================================================ Lesson 1: Spin Rates
const L1 = {
  'sr-engage': qty(engagementAngle(36), '°', { ideas: ['angle-units'], level: 'beginner', prompt: 'A freehub has 36 engagement points around one turn (F11). How many degrees between points?',
    traps: [tr(36, 'points-for-angle', 'That’s the number of points, not the angle.'), tr(10 * Math.PI / 180, 'radians-for-degrees', 'That’s radians. The question asks for degrees.')],
    hints: Hn('A full turn is 360°.', 'Share it between the points.', '360 ÷ 36.'), solution: '360° ÷ 36 = 10°.' }),
  'sr-engage-rad': num(engagementAngle(36) * Math.PI / 180, { ideas: ['angle-units'], level: 'beginner', label: 'Your answer (radians, as a number)', prompt: 'That 10° gap, in radians? (Type the number.)',
    traps: [tr(10, 'same-value', 'Convert: ×π/180.'), tr(10 * 180 / Math.PI, 'inverted-conversion', 'That’s ×180/π: the other way.')],
    hints: Hn('180° = π rad.', 'Multiply by π/180.', '10 × π ÷ 180.'), solution: `10 × π ÷ 180 ≈ ${N(10 * Math.PI / 180)} rad.` }),
  'sr-engage-54': qty(engagementAngle(54), '°', { ideas: ['angle-units'], prompt: 'A 54-tooth kit replaces the 36 (F11). The new gap in degrees?',
    traps: [tr(10, 'same-value'), tr(54, 'points-for-angle')], hints: Hn('Same idea, more points.', '360 ÷ 54.', 'Smaller than 10°.'), solution: `360 ÷ 54 ≈ ${Q(engagementAngle(54), '°')} (F11 prints 6.7°).` }),
  'sr-quarter': num(Math.PI / 2, { ideas: ['angle-units'], level: 'beginner', label: 'Your answer (radians, as a number)', prompt: 'The crank turns a quarter of a turn. How many radians? (Type the number.)',
    traps: [tr(90, 'same-value', 'That’s degrees.'), tr(0.25, 'revs-for-radians', 'That’s turns.')], hints: Hn('A turn is 2π rad.', 'A quarter of that.', 'π ÷ 2.'), solution: `π/2 ≈ ${N(Math.PI / 2)} rad.` }),
  'sr-cad-revs': num(PEAK_RPM / 60, { ideas: ['angular-speed'], level: 'beginner', label: 'Your answer (rev/s, as a number)', prompt: `The motor’s peak power is at a cadence of ${PEAK_RPM} rpm (a published data sheet, R2). How many revolutions per second? (Type the number.)`,
    traps: [tr(PEAK_RPM, 'same-value'), tr(PEAK_RPM * 60, 'multiplied-60', 'Per second is fewer than per minute: divide.')], hints: Hn('A minute is 60 s.', 'Divide.', '70 ÷ 60.'), solution: `70 ÷ 60 ≈ ${N(PEAK_RPM / 60)} rev/s.` }),
  'sr-cad-rad': qty(w70, 'rad/s', { ideas: ['angular-speed'], level: 'beginner', prompt: `${PEAK_RPM} rpm as an angular velocity, in rad/s?`,
    traps: [tr(PEAK_RPM / 60, 'rev-for-rad', 'That’s turns per second. ×2π.'), tr(PEAK_RPM * TAU, 'forgot-60', 'rpm is per minute: ÷60.'), tr(PEAK_RPM * Math.PI / 60, 'pi-not-2pi', 'A full turn is 2π rad.')],
    hints: Hn('One turn is 2π rad.', 'rev/s × 2π.', `${N(PEAK_RPM / 60)} × 2π.`), solution: `70 × 2π ÷ 60 ≈ ${Q(w70, 'rad/s')}.` }),
  'sr-cut-ms': num(EU, { ideas: ['linear-angular'], level: 'beginner', label: 'Your answer (m/s, as a number)', prompt: 'The EU limit is 25 km/h (R1). How many metres per second? (Type the number.)',
    traps: [tr(25, 'same-value'), tr(25 * 3.6, 'inverted-conversion', 'Divide by 3.6, don’t multiply.')], hints: Hn('1 km/h = 1000 m ÷ 3600 s.', 'Divide by 3.6.', '25 ÷ 3.6.'), solution: `25 ÷ 3.6 ≈ ${N(EU)} m/s.` }),
  'sr-cut-omega': qty(wEU, 'rad/s', { ideas: ['linear-angular'], prompt: `A 29er wheel is ${C} m around (F10), radius ${N3(r)} m. At ${N(EU)} m/s, its angular velocity?`,
    traps: [tr(EU * r, 'multiplied', 'ω = v ÷ r.'), tr(EU / C, 'rev-for-rad', 'That’s v ÷ C: turns per second.'), tr(EU / (2 * r), 'diameter-for-radius', 'Use the radius, not the diameter.')],
    hints: Hn('v = ωr.', 'ω = v ÷ r.', `${N(EU)} ÷ ${N3(r)}.`), solution: `${N(EU)} ÷ ${N(r)} ≈ ${Q(wEU, 'rad/s')}.` }),
  'sr-cut-rpm': qty(RPM_EU, 'rpm', { ideas: ['angular-speed'], prompt: `That wheel spin, ${N(S.omegaEU)} rad/s, in rpm?`, show: `${Math.round(RPM_EU)} rpm (${N(RPM_EU / 60)} rev/s)`,
    traps: [tr(wEU, 'rad-for-rev', 'That’s rad/s with an rpm label.'), tr(wEU * 60, 'forgot-2pi', 'Divide by 2π first.')],
    hints: Hn('÷2π gives rev/s.', '×60 gives rpm.', `${N(wEU)} × 60 ÷ 2π.`), solution: `${N(wEU)} ÷ 2π ≈ ${N(wEU / TAU)} rev/s; × 60 ≈ ${Math.round(RPM_EU)} rpm.` }),
  'sr-gear-cad': qty(S.wheelRpm * 14 / 32, 'rpm', { ideas: ['linear-angular'], prompt: `In 32 × 14, the crank turns 14/32 as fast as the wheel. At the cut-off (wheel ${S.rpmEU} rpm), the crank’s cadence?`,
    traps: [tr(S.wheelRpm * 32 / 14, 'ratio-upside-down', 'The crank turns slower: × cog ÷ ring.'), tr(S.wheelRpm, 'wheel-for-crank')],
    hints: Hn('Crank = wheel × cog ÷ ring.', `${S.wheelRpm} × 14 ÷ 32.`, 'Under the wheel’s rate.'), solution: `${S.wheelRpm} × 14 ÷ 32 ≈ ${Q(S.wheelRpm * 14 / 32, 'rpm')}.` }),
  'sr-gear-50': qty(cadenceSpeed(32, 50, C, 70), 'm/s', { ideas: ['linear-angular'], level: 'advanced', prompt: 'In the easiest gear, 32 × 50 (F7, F8), at 70 rpm, how fast does the bike go?',
    traps: [tr(cadenceSpeed(50, 32, C, 70), 'ratio-upside-down'), tr(cadenceSpeed(32, 50, C, 70) * 60, 'forgot-60')],
    hints: Hn('Wheel rpm = 70 × 32 ÷ 50.', `Turns per second × ${C} m.`, `${N(70 * 32 / 50)} ÷ 60 × ${C}.`), solution: `${N(70 * 32 / 50)} rpm → ${N(70 * 32 / 50 / 60)} rev/s → × ${C} ≈ ${Q(cadenceSpeed(32, 50, C, 70), 'm/s')} (${N(kmh(cadenceSpeed(32, 50, C, 70)))} km/h).` }),
  'sr-us': qty(RPM_US, 'rpm', { ideas: ['angular-speed'], level: 'advanced', prompt: `The US limit is under 20 mph (R3), ${N(S.vUS)} m/s. The wheel’s rpm there?`,
    traps: [tr(wUS, 'rad-for-rev'), tr(RPM_EU, 'same-value', 'That’s the EU limit.')], hints: Hn('ω = v ÷ r.', 'Then to rpm.', `${N(US)} ÷ ${N(r)} × 60 ÷ 2π.`), solution: `${N(wUS)} rad/s ≈ ${Q(RPM_US, 'rpm')}.` }),
  'sr-alpha-crank': qty(angularAccel(w70, 2.0), 'rad/s²', { ideas: ['angular-acceleration'], level: 'beginner', prompt: `From a standstill, the crank reaches ${N(w70)} rad/s in 2.0 s. Its angular acceleration?`,
    traps: [tr(w70 * 2.0, 'multiplied'), tr(2.0 / w70, 'inverted-rate')], hints: Hn('α = Δω ÷ Δt.', `${N(w70)} ÷ 2.0.`, 'Units rad/s².'), solution: `≈ ${Q(angularAccel(w70, 2.0), 'rad/s²')}.` }),
  'sr-alpha-wheel': qty(angularAccel(wEU, 6.0), 'rad/s²', { ideas: ['angular-acceleration'], prompt: `The wheel goes from 0 to ${N(S.omegaEU)} rad/s (the cut-off) in 6.0 s. α?`,
    traps: [tr(wEU * 6.0, 'multiplied'), tr(EU / 6.0, 'linear-for-angular', 'That’s the speed’s change: use ω.')], hints: Hn('Δω ÷ Δt.', `${N(wEU)} ÷ 6.0.`, 'rad/s².'), solution: `≈ ${Q(angularAccel(wEU, 6.0), 'rad/s²')}.` }),
  'sr-alpha-a': qty(S.alphaW * r, 'm/s²', { ideas: ['angular-acceleration'], level: 'advanced', prompt: `With α = ${N(S.alphaW)} rad/s² and r = ${N3(r)} m, the bike’s acceleration?`,
    traps: [tr(S.alphaW / r, 'inverted-rate', 'a = αr, not α ÷ r.'), tr(S.alphaW, 'angular-for-linear')], hints: Hn('a = αr.', `${N(S.alphaW)} × ${N3(r)}.`, 'm/s².'), solution: `${N(S.alphaW)} × ${N3(r)} ≈ ${Q(S.alphaW * r, 'm/s²')}.` }),
  'kc-sr-1': qty(rpmToRadPerS(120), 'rad/s', { ideas: ['angular-speed'], level: 'beginner', prompt: '120 rpm in rad/s?',
    traps: [tr(2, 'rev-for-rad'), tr(120 * TAU, 'forgot-60')], hints: Hn('÷ 60 for per second.', '× 2π for radians.', '120 × 2π ÷ 60.'), solution: `120 × 2π ÷ 60 ≈ ${Q(rpmToRadPerS(120), 'rad/s')}.` }),
  'kc-sr-2': qty(20 * 0.35, 'm/s', { ideas: ['linear-angular'], level: 'beginner', prompt: 'A wheel of radius 0.35 m spins at 20 rad/s. The bike’s speed?',
    traps: [tr(20 / 0.35, 'inverted-rate')], hints: Hn('v = ωr.', 'Multiply.', '20 × 0.35.'), solution: `20 × 0.35 = ${Q(7, 'm/s')}.` }),
  'kc-sr-3': qty(12 / 4.0, 'rad/s²', { ideas: ['angular-acceleration'], level: 'beginner', prompt: '0 to 12 rad/s in 4.0 s. α?',
    traps: [tr(48, 'multiplied')], hints: Hn('α = Δω ÷ Δt.', 'Divide.', '12 ÷ 4.0.'), solution: `12 ÷ 4.0 = ${Q(3, 'rad/s²')}.` }),
  'kc-sr-4': choice('One full turn is…', '2π rad', [['π rad', 'pi-not-2pi', 'One turn = 360° = 2π rad.'], ['360 rad', 'radians-for-degrees', 'One turn = 360° = 2π rad.'], ['1 rad', 'revs-for-radians', 'One turn = 360° = 2π rad.']],
    { ideas: ['angle-units'], level: 'beginner', hints: Hn('A circle’s arc is 2πr.', 'A radian is an arc of one radius.', 'How many radii around?'), solution: 'One turn = 360° = 2π rad.' })
};

// ================================================================ Lesson 2: Crank Torque
const MA50 = bikeMechanicalAdvantage(L170, r, 32, 50), MA10 = bikeMechanicalAdvantage(L170, r, 32, 10);
const L2 = {
  'ct-90': qty(T68, 'N·m', { ideas: ['torque'], level: 'beginner', prompt: `A test rider pushes ${F400} N (model value) straight down on a 170 mm crank (F7) held level. The torque?`,
    traps: [tr(F400 * 170, 'mm-not-m', 'Put the crank in metres.'), tr(F400 / L170, 'divided', 'Multiply r and F.')], hints: Hn('τ = rF sin θ.', 'Level: θ = 90°, sin = 1.', `${N3(L170)} × ${F400}.`), solution: `${N3(L170)} m × ${F400} N = ${Q(T68, 'N·m')}.`, show: '68.0 N·m' }),
  'ct-tdc': choice('The crank points straight up and the push is straight down. The torque is…', 'zero: the push points straight through the pivot',
    [['the most it ever is', null, 'Look at the angle between crank and push.'], ['half the maximum', null, 'Look at the angle between crank and push.'], ['the same as anywhere else', null, 'Look at the angle between crank and push.']],
    { ideas: ['crank-torque'], level: 'beginner', hints: Hn('What’s θ?', 'sin 0° = 0.', 'F6: “minimal torque” at the dead centres.'), solution: 'θ = 0°, so τ = 0.' }),
  'ct-30': qty(torque(L170, F400, 30), 'N·m', { ideas: ['crank-torque'], prompt: `The same ${F400} N push with the crank 30° past the top (the angle between crank and push is 30°, as drawn). The torque?`,
    traps: [tr(T68, 'ignored-angle', 'Only the perpendicular part turns the crank.'), tr(L170 * F400 * cosd(30), 'cos-for-sin', 'Use sin θ.')], hints: Hn('τ = rF sin θ.', 'sin 30° = 0.5.', '68.0 × 0.5.'), solution: `${N3(L170)} × ${F400} × 0.5 = ${Q(torque(L170, F400, 30), 'N·m')}.`, show: '34.0 N·m' }),
  'ct-shape': choice('Pushing straight down all the way round, where is the torque biggest?', 'with the crank level and forward (90° past the top)',
    [['at the top of the stroke', null, 'F6: least at the dead centres.'], ['at the bottom of the stroke', null, 'F6: least at the dead centres.'], ['the same all the way round', null, 'F6: least at the dead centres.']],
    { ideas: ['crank-torque'], hints: Hn('sin θ is largest at 90°.', 'F6: “nearly sinusoidal”.', 'Not at the top or bottom.'), solution: 'sin 90° = 1: the push is all perpendicular to the crank.' }),
  'ct-175': qty(torque(0.175, F400), 'N·m', { ideas: ['torque'], prompt: `The same ${F400} N, level, on a 175 mm crank (F7’s longest)?`,
    traps: [tr(T68, 'same-value'), tr(F400 * 175, 'mm-not-m')], hints: Hn('τ = rF.', 'A longer r.', `0.175 × ${F400}.`), solution: `0.175 × ${F400} = ${Q(torque(0.175, F400), 'N·m')}.`, show: '70.0 N·m' }),
  'ct-155': qty(T68 / 0.155, 'N', { ideas: ['torque'], prompt: 'On a 155 mm crank, what level push gives the same 68.0 N·m?',
    traps: [tr(T68 * 0.155, 'multiplied'), tr(T68 / L170, 'same-crank', 'The crank is shorter: it takes more push.')], hints: Hn('F = τ ÷ r.', '68 ÷ 0.155.', `More than ${F400} N.`), solution: `68.0 ÷ 0.155 ≈ ${Q(T68 / 0.155, 'N')}.` }),
  'ct-motor-push': qty(TMAX / L170, 'N', { ideas: ['torque'], level: 'advanced', prompt: `The motor’s maximum is ${TMAX} N·m (R2). What level push on a 170 mm crank gives the same torque?`,
    traps: [tr(TMAX * L170, 'multiplied'), tr(TMAX, 'torque-for-force', 'That’s a torque; find the force.')], hints: Hn('F = τ ÷ r.', `${TMAX} ÷ ${N3(L170)}.`, 'In newtons.'), solution: `${TMAX} ÷ ${N3(L170)} = ${Q(TMAX / L170, 'N')}.` }),
  'ct-ma-def': choice('A machine’s mechanical advantage is…', 'output force ÷ input force',
    [['input force ÷ output force', 'ratio-upside-down', 'MA = F_out ÷ F_in.'], ['output force × input force', null, 'MA = F_out ÷ F_in.'], ['torque ÷ force', null, 'MA = F_out ÷ F_in.']],
    { ideas: ['mechanical-advantage'], level: 'beginner', hints: Hn('How many times the force is multiplied.', 'Output over input.', 'A ratio of two forces.'), solution: 'MA = F_out ÷ F_in.' }),
  'ct-ma-low': num(MA50, { ideas: ['mechanical-advantage'], prompt: `Pedal to tire in 32 × 50: MA = (0.170 ÷ ${N3(r)}) × (50 ÷ 32). Its value?`,
    traps: [tr(bikeMechanicalAdvantage(L170, r, 50, 32), 'ratio-upside-down'), tr(50 / 32, 'forgot-lever'), tr(L170 / r, 'forgot-gears')], hints: Hn('The crank-to-wheel lever.', 'Times the gear’s cog ÷ ring.', `${N(L170 / r)} × ${N(50 / 32)}.`), solution: `≈ ${N(MA50)}.` }),
  'ct-ma-high': num(MA10, { ideas: ['mechanical-advantage'], prompt: 'And in 32 × 10?',
    traps: [tr(bikeMechanicalAdvantage(L170, r, 10, 32), 'ratio-upside-down'), tr(10 / 32, 'forgot-lever')], hints: Hn('Same lever.', '× 10 ÷ 32.', `${N(L170 / r)} × ${N(10 / 32)}.`), solution: `≈ ${N(MA10)}.` }),
  'ct-tire': qty(F400 * S.ma50, 'N', { ideas: ['mechanical-advantage'], prompt: `A ${F400} N push in 32 × 50 (MA ${N(S.ma50)}). The force at the tire?`,
    traps: [tr(F400 / S.ma50, 'divided'), tr(F400, 'same-value')], hints: Hn('F_out = MA × F_in.', `${N(S.ma50)} × ${F400}.`, 'Less than the push.'), solution: `${N(S.ma50)} × ${F400} ≈ ${Q(F400 * S.ma50, 'N')}.` }),
  'ct-ma-lt1': choice('Every gear’s MA is under 1. Why is that still useful?', 'it trades force for distance: the tire moves much farther than the pedal',
    [['it means the bike is badly designed', null, 'Small force × long distance = big force × short distance.'], ['it multiplies the force at the tire', null, 'Small force × long distance = big force × short distance.'], ['it only matters on descents', null, 'Small force × long distance = big force × short distance.']],
    { ideas: ['mechanical-advantage'], level: 'advanced', hints: Hn('Work in = work out (ideally).', 'Force × distance.', 'Which moves farther, pedal or tire?'), solution: 'A smaller force at the tire acts over a much longer distance: the bike trades force for distance (and speed).' }),
  'kc-ct-1': qty(torque(0.165, 250), 'N·m', { ideas: ['torque'], level: 'beginner', prompt: '250 N, level, on a 165 mm crank. τ?',
    traps: [tr(250 * 165, 'mm-not-m')], hints: Hn('τ = rF.', 'Metres.', '0.165 × 250.'), solution: `0.165 × 250 ≈ ${Q(torque(0.165, 250), 'N·m')}.` }),
  'kc-ct-2': qty(torque(0.165, 250, 30), 'N·m', { ideas: ['crank-torque'], level: 'beginner', prompt: 'The same at 30° from the top?',
    traps: [tr(torque(0.165, 250), 'ignored-angle')], hints: Hn('τ = rF sin θ.', 'sin 30° = 0.5.', '× 0.5.'), solution: `× sin 30° ≈ ${Q(torque(0.165, 250, 30), 'N·m')}.` }),
  'kc-ct-3': num(0.60 / 0.15, { ideas: ['mechanical-advantage'], level: 'beginner', prompt: 'A lever with a 0.60 m effort arm and a 0.15 m load arm. MA?',
    traps: [tr(0.25, 'ratio-upside-down')], hints: Hn('MA = effort arm ÷ load arm.', 'The longer arm on top.', '0.60 ÷ 0.15.'), solution: '0.60 ÷ 0.15 = 4.' })
};

// ================================================================ Lesson 3: Test Loop
const rt21 = gearRatio(32, 21), v80 = S.dev * 80 / 60, needQP = F25 + REXTRA, cogMin = minCog(25, ast), cogQP = cogThatTurns(25, ast);
const vFlat = c => cadenceSpeed(32, c, C, 90), cutCog = CASS.find(c => vFlat(c) <= EU + 1e-12);
const L3 = {
  'tl-ratio': num(rt21, { ideas: ['gear-ratio'], level: 'beginner', prompt: 'The gear ratio of 32 × 21?',
    traps: [tr(21 / 32, 'ratio-upside-down')], hints: Hn('Ring ÷ cog.', '32 ÷ 21.', 'Wheel turns per crank turn.'), solution: `32 ÷ 21 ≈ ${N(rt21)}.` }),
  'tl-dev': qty(development(32, 21, C), 'm', { ideas: ['drivetrain'], level: 'beginner', prompt: 'How far does the TR-1 roll per crank turn in 32 × 21?',
    traps: [tr(rt21, 'ratio-for-distance'), tr(r * rt21, 'radius-for-circumference')], hints: Hn('Wheel turns × circumference.', `${N(rt21)} × ${C}.`, 'In metres.'), solution: `${N(rt21)} × ${C} ≈ ${Q(development(32, 21, C), 'm')}.` }),
  'tl-speed': qty(v80, 'm/s', { ideas: ['drivetrain'], prompt: `${S.dev} m per crank turn at 80 rpm. Speed?`,
    traps: [tr(S.dev * 80, 'forgot-60')], hints: Hn('Distance per turn × turns per second.', '80 ÷ 60.', `${S.dev} × ${N(80 / 60)}.`), solution: `≈ ${Q(v80, 'm/s')} (${N(kmh(v80))} km/h).` }),
  'tl-omega': qty(S.v / r, 'rad/s', { ideas: ['angular-velocity'], prompt: `At ${N(S.v)} m/s, the wheel’s angular velocity?`,
    traps: [tr(S.v / r / TAU, 'rev-for-rad'), tr(S.v * r, 'multiplied')], hints: Hn('ω = v ÷ r.', `${N(S.v)} ÷ ${N3(r)}.`, 'rad/s.'), solution: `${N(S.v)} ÷ ${N3(r)} ≈ ${Q(S.v / r, 'rad/s')}.` }),
  'tl-wheel-t': qty(wheelTorque(68, 32, 50), 'N·m', { ideas: ['wheel-torque'], level: 'beginner', prompt: '68.0 N·m at the crank in 32 × 50. Torque at the wheel?',
    traps: [tr(wheelTorque(68, 50, 32), 'ratio-upside-down'), tr(68, 'same-value')], hints: Hn('× cog ÷ ring.', '68 × 50 ÷ 32.', 'Bigger: an easy gear.'), solution: `68.0 × 50 ÷ 32 ≈ ${Q(wheelTorque(68, 32, 50), 'N·m')}.` }),
  'tl-tire-f': qty(S.wheelT / r, 'N', { ideas: ['wheel-torque'], prompt: `${S.wheelT} N·m at a ${N3(r)} m wheel. The forward force at the tire?`,
    traps: [tr(S.wheelT * r, 'multiplied'), tr(S.wheelT / C, 'circumference-for-radius')], hints: Hn('F = τ ÷ r.', `${S.wheelT} ÷ ${N3(r)}.`, 'It matches the tire force in Lesson 2.'), solution: `${S.wheelT} ÷ ${N3(r)} ≈ ${Q(S.wheelT / r, 'N')}.` }),
  'tl-grade': qty(F25, 'N', { ideas: ['gear-choice'], level: 'beginner', prompt: `The TR-1 and rider, ${MASS} kg (model), on a 25% grade (inside F9’s short pitches). Gravity’s pull down the slope?`,
    traps: [tr(MASS * G * 0.25, 'tan-for-sin', '25% is tan θ; you need sin θ.'), tr(MASS * G, 'weight-for-slope'), tr(MASS * 0.25, 'mass-for-weight')],
    hints: Hn('θ = tan⁻¹ 0.25.', 'F = mg sin θ.', `${N(MASS * G)} × sin ${N(gradeAngle(25))}°.`), solution: `${N(MASS * G)} × sin ${N(gradeAngle(25))}° ≈ ${Q(F25, 'N')}.` }),
  'tl-motor-t': qty(TEST.peakT, 'N·m', { ideas: ['angular-velocity'], prompt: `The data sheet: ${PMAX} W at ${PEAK_RPM} rpm (R2). The motor’s torque there?`,
    traps: [tr(PMAX / PEAK_RPM, 'rpm-for-rad', 'Turn rpm into rad/s first.'), tr(PMAX * w70, 'multiplied')], hints: Hn('P = τω.', `ω = ${N(w70)} rad/s.`, `${PMAX} ÷ ${N(w70)}.`), solution: `≈ ${Q(TEST.peakT, 'N·m')}, under the ${TMAX} N·m maximum.` }),
  'tl-rated-t': qty(TEST.ratedT, 'N·m', { ideas: ['angular-velocity'], prompt: `The rated continuous output, ${PRATED} W (R1, R2), at ${PEAK_RPM} rpm, as torque?`,
    traps: [tr(PRATED / PEAK_RPM, 'rpm-for-rad'), tr(TEST.peakT, 'peak-for-rated', 'Use the rated 250 W.')], hints: Hn('Same method.', `${PRATED} ÷ ${N(w70)}.`, 'P = τω.'), solution: `${PRATED} ÷ ${N(w70)} ≈ ${Q(TEST.ratedT, 'N·m')}.` }),
  'tl-assist': qty(ast, 'N·m', { ideas: ['drivetrain'], level: 'advanced', prompt: `A model rider gives ${PR} W at 60 rpm; the motor adds 340% (R2): ${SUPPORT * PR} W. The total crank torque?`,
    traps: [tr(riderTorque(60), 'forgot-motor'), tr(motorTorque(60), 'motor-only'), tr((PR + PMAX) / rpmToRadPerS(60), 'peak-for-support', 'The motor gives 3.4 × 150 W, not 600 W.')],
    hints: Hn(`ω = ${N(rpmToRadPerS(60))} rad/s.`, `(${PR} + ${SUPPORT * PR}) ÷ ω.`, `Motor under ${TMAX} N·m? Yes.`), solution: `${N(riderTorque(60))} + ${N(motorTorque(60))} ≈ ${Q(ast, 'N·m')}.` }),
  'tl-cog': choice(`On the 25% Quarry pitch the tire must push ${Math.round(needQP)} N (${S.grade25} N + ${REXTRA} N model). With ${S.assist} N·m at the crank and a 32 T ring, the smallest cog that turns?`, `${cogQP} teeth`,
    [['24 teeth', 'wrong-cog'], ['28 teeth', 'wrong-cog'], ['36 teeth', 'wrong-cog', 'That turns, but a smaller cog does too. Find the minimum, then the next cog up.']],
    { ideas: ['gear-choice'], level: 'advanced', hints: Hn(`cog ≥ 32 × ${Math.round(needQP)} × ${N3(r)} ÷ ${S.assist}.`, `≈ ${N(cogMin)}.`, 'The next cog on the cassette.'), solution: `${N(cogMin)} → the ${cogQP} T cog.` }),
  'tl-cutoff': choice('On a flat at 90 rpm with a 32 T ring, which is the fastest cog that keeps the motor on (≤ 25 km/h)?', `${cutCog} teeth`,
    [['14 teeth', 'wrong-cog', 'Check each against 6.94 m/s.'], ['16 teeth', 'wrong-cog', 'Check each against 6.94 m/s.'], ['21 teeth', 'wrong-cog', 'Check each against 6.94 m/s.']],
    { ideas: ['gear-choice'], hints: Hn(`Speed = ${C} × 32/cog × 1.5.`, 'Try 16 and 18.', `16 → ${N(vFlat(16))} m/s, just over.`), solution: `${cutCog} T: ${N(vFlat(cutCog))} m/s.` }),
  'tl-trade': choice('Shifting to a bigger cog at the same cadence gives…', 'more torque at the wheel, but a slower speed for the same cadence',
    [['more power and more speed', null, 'Torque and speed trade; power stays.'], ['less torque and less speed', null, 'Torque and speed trade; power stays.'], ['the same torque, just quieter', null, 'Torque and speed trade; power stays.']],
    { ideas: ['gear-choice'], level: 'beginner', hints: Hn('τ × cog ÷ ring.', 'Speed ∝ ring ÷ cog.', 'P = τω.'), solution: 'A bigger cog multiplies the torque at the wheel and divides the speed: the power stays the same.' }),
  'kc-tl-1': num(gearRatio(34, 17), { ideas: ['gear-ratio'], level: 'beginner', prompt: '34 × 17. Ratio?',
    traps: [tr(0.5, 'ratio-upside-down')], hints: Hn('Ring ÷ cog.', '34 ÷ 17.', 'A whole number.'), solution: '34 ÷ 17 = 2.' }),
  'kc-tl-2': qty(C * 2, 'm', { ideas: ['drivetrain'], level: 'beginner', prompt: `Ratio 2.00, wheel ${C} m around. Distance per crank turn?`,
    traps: [tr(r * 2, 'radius-for-circumference')], hints: Hn('Ratio × circumference.', `2 × ${C}.`, 'In metres.'), solution: `2 × ${C} ≈ ${Q(C * 2, 'm')}.` }),
  'kc-tl-3': qty(wheelTorque(50, 32, 40), 'N·m', { ideas: ['wheel-torque'], level: 'beginner', prompt: '50 N·m at the crank, 32 × 40. Wheel torque?',
    traps: [tr(wheelTorque(50, 40, 32), 'ratio-upside-down')], hints: Hn('× cog ÷ ring.', '50 × 40 ÷ 32.', 'A bigger cog: more torque.'), solution: `50 × 40 ÷ 32 = ${Q(wheelTorque(50, 32, 40), 'N·m')}.` })
};

// ================================================================ Lesson 4: Tip Point
const fB = frontLoad(MB, XB, WB), fE = frontLoad(MASS, S.x, WB), t35 = gradeAngle(35), t50 = gradeAngle(50);
const L4 = {
  'tp-cond': choice('A bike standing still on level ground is in equilibrium. That means…', 'the forces add to zero and the torques add to zero',
    [['only the forces add to zero', null, 'Both: ΣF = 0 and Στ = 0.'], ['only the torques add to zero', null, 'Both: ΣF = 0 and Στ = 0.'], ['the bike must be moving', null, 'Both: ΣF = 0 and Στ = 0.']],
    { ideas: ['equilibrium-conditions'], level: 'beginner', hints: Hn('Not moving.', 'Not turning.', 'Both.'), solution: 'ΣF = 0 (it doesn’t speed up) and Στ = 0 (it doesn’t start turning).' }),
  'tp-front': qty(fB, 'N', { ideas: ['weight-distribution'], level: 'beginner', prompt: `The benchmark’s rider and frame (F3): ${MB} kg, center of mass ${N2(XB)} m ahead of the rear contact, wheelbase ${N2(WB)} m. The front wheel’s load?`,
    traps: [tr(MB * G - fB, 'swapped-wheels'), tr(MB * XB / WB, 'mass-for-weight')], hints: Hn('Torques about the rear contact.', `N_front × ${N2(WB)} = mg × ${N2(XB)}.`, `${S.W} × ${N2(XB)} ÷ ${N2(WB)}.`), solution: `${S.W} × ${N2(XB)} ÷ ${N2(WB)} ≈ ${Q(fB, 'N')}.` }),
  'tp-rear': qty(S.W - S.front, 'N', { ideas: ['weight-distribution'], level: 'beginner', prompt: `The weight is ${S.W} N and the front carries ${S.front} N. The rear?`,
    traps: [tr(S.W, 'whole-weight'), tr(S.front, 'swapped-wheels')], hints: Hn('ΣF = 0.', `${S.W} − ${S.front}.`, 'The two loads add to the weight.'), solution: `${S.W} − ${S.front} = ${Q(S.W - S.front, 'N')}.` }),
  'tp-ebike-x': qty(TR1.x, 'm', { ideas: ['equilibrium-conditions'], prompt: `Add the TR-1’s motor and battery: ${MM} kg at ${N2(XM)} m (model, B4). Combined center of mass, distance ahead of the rear contact?`,
    traps: [tr((XB + XM) / 2, 'unweighted-average'), tr(XB + XM, 'added-positions')], hints: Hn('Weighted average.', `(${MB} × ${N2(XB)} + ${MM} × ${N2(XM)}) ÷ ${MASS}.`, `Closer to ${N2(XB)}.`), solution: `(${N(MB * XB)} + ${N(MM * XM)}) ÷ ${MASS} = ${Q(TR1.x, 'm')}.`, show: '0.330 m' }),
  'tp-ebike-front': qty(fE, 'N', { ideas: ['weight-distribution'], prompt: `The TR-1, ${MASS} kg with its center of mass ${N2(S.x)} m ahead of the rear contact. Front load?`,
    traps: [tr(MASS * G - fE, 'swapped-wheels'), tr(fB, 'same-value')], hints: Hn('Same method.', `${N(MASS * G)} × ${N2(S.x)} ÷ ${N2(WB)}.`, 'Torques about the rear contact.'), solution: `≈ ${Q(fE, 'N')}.` }),
  'tp-climb': num(liftGrade(XB, HB), { ideas: ['equilibrium-conditions'], label: 'Your answer (percent, as a number)', prompt: `Rider and frame alone (b = ${N2(XB)} m, H = ${N2(HB)} m), on a steady climb. The grade, in percent, where the front wheel unloads?`,
    traps: [tr(100 * HB / XB, 'inverted-ratio'), tr(deg(Math.atan(XB / HB)), 'degrees-for-percent', 'That’s degrees; the grade is tan θ × 100.')], hints: Hn('The center of mass sits above the rear contact.', 'tan θ = b ÷ H.', '× 100 for percent.'), solution: `${N2(XB)} ÷ ${N2(HB)} = ${N(liftGrade(XB, HB))}%.` }),
  'tp-climb-e': num(liftGrade(S.x, S.H), { ideas: ['equilibrium-conditions'], level: 'advanced', label: 'Your answer (percent, as a number)', prompt: `The TR-1: b = ${N2(S.x)} m, H = ${N2(S.H)} m. The grade where its front unloads?`,
    traps: [tr(liftGrade(XB, HB), 'same-value'), tr(100 * S.H / S.x, 'inverted-ratio')], hints: Hn('Same.', `${N2(S.x)} ÷ ${N2(S.H)}.`, 'Steeper than without the motor.'), solution: `≈ ${N(liftGrade(S.x, S.H))}%: past F9’s steepest short pitches.` }),
  'tp-flat-po': num(pitchOverLimit(lB, HB), { ideas: ['pitch-over'], level: 'beginner', label: 'Your answer (in g, as a number)', prompt: `NIST’s pitch-over limit is a/g = ℓ ÷ H (F1). For rider and frame alone, ℓ = ${N2(WB)} − ${N2(XB)} = ${N2(lB)} m and H = ${N2(HB)} m. The limit, in g?`,
    traps: [tr(HB / lB, 'inverted-ratio'), tr(XB / HB, 'wrong-wheel-distance', 'Use the distance to the front wheel.')], hints: Hn('ℓ is the front axle to the center of mass.', `${N2(lB)} ÷ ${N2(HB)}.`, 'Under 1 g.'), solution: `${N2(lB)} ÷ ${N2(HB)} = ${N3(pitchOverLimit(lB, HB))} g.` }),
  'tp-flat-a': qty(pitchOverLimit(lB, HB) * G, 'm/s²', { ideas: ['pitch-over'], level: 'beginner', prompt: '0.800 g in m/s²?',
    traps: [tr(pitchOverLimit(lB, HB), 'g-for-ms2'), tr(G / pitchOverLimit(lB, HB), 'divided')], hints: Hn(`× ${N(G)}.`, `0.8 × ${N(G)}.`, 'm/s².'), solution: `0.800 × ${N(G)} = ${Q(pitchOverLimit(lB, HB) * G, 'm/s²')}.` }),
  'tp-nist': choice('NIST’s tables give pitch-over at about 0.70–0.88 g for different bicycles (F2). Which pitches over at a gentler deceleration?', 'the bike with the higher center of mass',
    [['the bike with the lower center of mass', 'inverted-ratio', 'a/g = ℓ ÷ H.'], ['the heavier rider, always', null, 'a/g = ℓ ÷ H.'], ['neither: it only depends on the brakes', null, 'a/g = ℓ ÷ H.']],
    { ideas: ['pitch-over'], hints: Hn('ℓ ÷ H.', 'Bigger H.', 'Smaller limit.'), solution: 'a/g = ℓ ÷ H: a higher center of mass (bigger H) gives a smaller limit.' }),
  'tp-slope': num(pitchOverLimit(lB, HB, 35), { ideas: ['pitch-over'], level: 'advanced', label: 'Your answer (in g, as a number)', prompt: 'Down a 35% pitch (F9’s steepest for Class 2 downhill-only segments), the limit is a/g = (ℓ/H) cos θ − sin θ. For rider and frame alone (ℓ/H = 0.8)?',
    traps: [tr(pitchOverLimit(lB, HB), 'ignored-slope'), tr((lB / HB) * cosd(t35) + sind(t35), 'slope-added', 'Downhill, gravity adds to the tipping: subtract.')], hints: Hn('θ = tan⁻¹ 0.35.', '0.8 cos θ − sin θ.', `${N(0.8 * cosd(t35))} − ${N(sind(t35))}.`), solution: `≈ ${N(pitchOverLimit(lB, HB, 35))} g.` }),
  'tp-slope-50': num(pitchOverLimit(lB, HB, 50), { ideas: ['pitch-over'], level: 'advanced', label: 'Your answer (in g, as a number)', prompt: 'And down a 50% pitch (F9’s steepest, Class 1 downhill-only)?',
    traps: [tr(pitchOverLimit(lB, HB), 'ignored-slope'), tr((lB / HB) * cosd(t50) + sind(t50), 'slope-added')], hints: Hn('θ = tan⁻¹ 0.5.', 'Same formula.', `${N(0.8 * cosd(t50))} − ${N(sind(t50))}.`), solution: `≈ ${N(pitchOverLimit(lB, HB, 50))} g.` }),
  'tp-ebike-po': num(S.l / S.H, { ideas: ['pitch-over'], label: 'Your answer (in g, as a number)', prompt: `The TR-1 on the flat: ℓ = ${N2(S.l)} m, H = ${N2(S.H)} m. Limit?`,
    traps: [tr(pitchOverLimit(lB, HB), 'same-value'), tr(S.H / S.l, 'inverted-ratio')], hints: Hn('ℓ ÷ H.', `${N2(S.l)} ÷ ${N2(S.H)}.`, 'Compare with 0.800 g.'), solution: `≈ ${N(S.l / S.H)} g: the low motor helps.` }),
  'kc-tp-1': qty(frontLoad(90, 0.4, 1.1), 'N', { ideas: ['weight-distribution'], level: 'beginner', prompt: '90 kg, center of mass 0.40 m ahead of the rear contact, wheelbase 1.10 m. Front load?',
    traps: [tr(90 * G - frontLoad(90, 0.4, 1.1), 'swapped-wheels')], hints: Hn('N_front = mg × b ÷ wheelbase.', `mg = ${N(90 * G)} N.`, `${N(90 * G)} × 0.40 ÷ 1.10.`), solution: `${N(90 * G)} × 0.40 ÷ 1.10 ≈ ${Q(frontLoad(90, 0.4, 1.1), 'N')}.` }),
  'kc-tp-2': num(pitchOverLimit(0.6, 1.0), { ideas: ['pitch-over'], level: 'beginner', label: 'Your answer (in g, as a number)', prompt: 'ℓ = 0.60 m, H = 1.00 m, flat. Limit in g?',
    traps: [tr(1 / 0.6, 'inverted-ratio')], hints: Hn('a/g = ℓ ÷ H.', 'ℓ on top.', '0.60 ÷ 1.00.'), solution: '0.60 ÷ 1.00 = 0.600 g.' }),
  'kc-tp-3': choice('As a descent gets steeper, the hardest braking before pitching over…', 'falls',
    [['rises', 'slope-added', 'a/g = (ℓ/H) cos θ − sin θ.'], ['stays the same', 'ignored-slope', 'a/g = (ℓ/H) cos θ − sin θ.'], ['becomes impossible to reach', null, 'a/g = (ℓ/H) cos θ − sin θ.']],
    { ideas: ['pitch-over'], level: 'beginner', hints: Hn('cos θ falls as θ grows.', 'sin θ grows.', 'Both pull the limit down.'), solution: 'a/g = (ℓ/H) cos θ − sin θ falls as θ grows.' })
};

// ================================================================ Lesson 5: Spinning Mass
const L5 = {
  'sm-ring': qty(ringInertia(RE.m, RE.r), 'kg·m²', { ideas: ['moment-of-inertia'], level: 'beginner', prompt: `The benchmark’s rear wheel is ${RE.m} kg with radius ${N2(RE.r)} m (F3). If all its mass were at the rim, I?`,
    traps: [tr(RE.m * RE.r, 'not-squared'), tr(discInertia(RE.m, RE.r), 'disc-for-ring')], hints: Hn('Ring: I = mr².', `${RE.m} × ${N2(RE.r)}².`, 'kg·m².'), solution: `${RE.m} × ${N2(RE.r)}² = ${Q(ringInertia(RE.m, RE.r), 'kg·m²')}.`, show: '0.180 kg·m²' }),
  'sm-disc': qty(discInertia(RE.m, RE.r), 'kg·m²', { ideas: ['moment-of-inertia'], level: 'beginner', prompt: 'If it were a flat disc instead, I = ½mr²?',
    traps: [tr(ringInertia(RE.m, RE.r), 'ring-for-disc'), tr(0.5 * RE.m * RE.r, 'not-squared')], hints: Hn('Half the ring’s.', '0.5 × 0.18.', 'kg·m².'), solution: `½ × ${RE.m} × ${N2(RE.r)}² = ${Q(discInertia(RE.m, RE.r), 'kg·m²')}.`, show: '0.0900 kg·m²' }),
  'sm-bench': choice(`The benchmark gives this wheel I = ${RE.I} kg·m² (F3). Compared with the ring and the disc…`, 'between the two: much of its mass is out near the rim',
    [['more than a ring: impossible for this mass', null, 'Compare the three numbers.'], ['less than a disc: the mass is at the hub', null, 'Compare the three numbers.'], ['exactly a ring', null, 'Compare the three numbers.']],
    { ideas: ['moment-of-inertia'], hints: Hn('0.09 < 0.12 < 0.18.', 'Closer to which?', 'Where must the mass be?'), solution: '0.09 < 0.12 < 0.18: between a disc and a ring, so much of the mass is out near the rim.' }),
  'sm-rim': choice('Same mass, same torque: which wheel spins up more easily?', 'the wheel with the mass near the hub',
    [['the wheel with the mass at the rim', null, 'Mass far out makes I bigger.'], ['they spin up the same: same mass', null, 'Mass far out makes I bigger.'], ['whichever is bigger', null, 'Mass far out makes I bigger.']],
    { ideas: ['moment-of-inertia'], hints: Hn('Smaller I.', 'α = τ ÷ I.', 'Where is I smaller?'), solution: 'Mass near the hub gives a smaller I, so the same torque gives a bigger α.' }),
  'sm-omega': qty(wR, 'rad/s', { ideas: ['rotational-energy'], level: 'beginner', prompt: `That rear wheel (radius ${N2(RE.r)} m) rolling at ${N1(V5)} m/s. ω?`,
    traps: [tr(V5 * RE.r, 'multiplied'), tr(wR / TAU, 'rev-for-rad')], hints: Hn('ω = v ÷ r.', `${N1(V5)} ÷ ${N2(RE.r)}.`, 'rad/s.'), solution: `${N1(V5)} ÷ ${N2(RE.r)} ≈ ${Q(wR, 'rad/s')}.` }),
  'sm-ke-rot': qty(keR, 'J', { ideas: ['rotational-energy'], prompt: `Its spin energy, with I = ${RE.I} kg·m²?`,
    traps: [tr(RE.I * wR * wR, 'forgot-half'), tr(0.5 * RE.I * wR, 'forgot-square')], hints: Hn('½Iω².', `0.5 × ${RE.I} × ${N(wR)}².`, 'In joules.'), solution: `½ × ${RE.I} × ${N(wR)}² ≈ ${Q(keR, 'J')}.` }),
  'sm-ke-lin': qty(TEST.wheels.linRear, 'J', { ideas: ['rotational-energy'], level: 'beginner', prompt: `Its straight-line energy, ½mv², at ${N1(V5)} m/s?`,
    traps: [tr(RE.m * V5 * V5, 'forgot-half'), tr(0.5 * RE.m * V5, 'forgot-square')], hints: Hn(`½ × ${RE.m} × ${N1(V5)}².`, 'Square the speed.', 'In joules.'), solution: `½ × ${RE.m} × 25 = ${Q(TEST.wheels.linRear, 'J')}.`, show: '25.0 J' }),
  'sm-ke-front': qty(keF, 'J', { ideas: ['rotational-energy'], prompt: `The front wheel (I = ${FR.I} kg·m², r = ${N2(FR.r)} m, F3) at ${N1(V5)} m/s. Spin energy?`,
    traps: [tr(rotationalKE(FR.I, wR), 'wrong-radius'), tr(FR.I * wF * wF, 'forgot-half')], hints: Hn(`ω = ${N1(V5)} ÷ ${N2(FR.r)}.`, '½Iω².', `0.5 × ${FR.I} × ${N(wF)}².`), solution: `ω ≈ ${N(wF)} rad/s; ½ × ${FR.I} × ${N(wF)}² ≈ ${Q(keF, 'J')}.` }),
  'sm-share': num(100 * S.spin / TEST.wheels.linBike, { ideas: ['rotational-energy'], level: 'advanced', label: 'Your answer (percent, as a number)', prompt: `Both wheels’ spin, ${N(S.spin)} J, on top of the ${MASS} kg TR-1’s ½mv² = ${N(TEST.wheels.linBike)} J at 5 m/s. As a percentage of ${N(TEST.wheels.linBike)} J?`,
    traps: [tr(S.spin, 'energy-for-percent'), tr(100 * keR / TEST.wheels.linBike, 'one-wheel')], hints: Hn(`${N(S.spin)} ÷ ${N(TEST.wheels.linBike)}.`, '× 100.', 'A few percent.'), solution: `≈ ${N(100 * S.spin / TEST.wheels.linBike)}%.` }),
  'sm-l-wheel': qty(angularMomentum(RE.I, wR), 'kg·m²/s', { ideas: ['angular-momentum'], level: 'beginner', prompt: `The rear wheel’s angular momentum at ${N(S.wRear)} rad/s?`,
    traps: [tr(keR, 'energy-for-L'), tr(RE.m * V5, 'linear-for-angular')], hints: Hn('L = Iω.', `${RE.I} × ${N(wR)}.`, 'kg·m²/s.'), solution: `${RE.I} × ${N(wR)} = ${Q(angularMomentum(RE.I, wR), 'kg·m²/s')}.`, show: '2.00 kg·m²/s' }),
  'sm-tuck': qty(tuckRate(TUCK.f, TUCK.open, TUCK.tucked), 'rev/s', { ideas: ['angular-momentum'], prompt: `A model rider and bike in the air (A9) spin at ${N1(TUCK.f)} rev/s with I = ${TUCK.open} kg·m², then tuck to ${TUCK.tucked} kg·m². New spin rate?`,
    traps: [tr(TUCK.f * TUCK.tucked / TUCK.open, 'inverse-flipped'), tr(TUCK.f, 'same-value')], hints: Hn('L stays the same.', `${TUCK.open} × ${N1(TUCK.f)} = ${TUCK.tucked} × f.`, 'Smaller I, faster spin.'), solution: `${TUCK.open} × ${N1(TUCK.f)} ÷ ${TUCK.tucked} = ${Q(tuckRate(TUCK.f, TUCK.open, TUCK.tucked), 'rev/s')}.`, show: '1.50 rev/s' }),
  'sm-tuck-l': qty(angularMomentum(TUCK.open, TAU * TUCK.f), 'kg·m²/s', { ideas: ['angular-momentum'], prompt: `Their angular momentum before the tuck (${N1(TUCK.f)} rev/s, ${TUCK.open} kg·m²)?`,
    traps: [tr(TUCK.open * TUCK.f, 'rev-for-rad'), tr(rotationalKE(TUCK.open, TAU * TUCK.f), 'energy-for-L')], hints: Hn('ω in rad/s.', `${TUCK.open} × 2π.`, 'kg·m²/s.'), solution: `${TUCK.open} × 2π ≈ ${Q(angularMomentum(TUCK.open, TAU), 'kg·m²/s')}.` }),
  'sm-gyro': choice('Claim: “A moving bike stays up only because its spinning wheels act as gyroscopes.” What does the research say (F4, F5)?', 'not supported: a bike built with no gyroscopic effect still balanced itself',
    [['proved: the wheels are gyroscopes and nothing else matters', null, 'F4: counter-rotating wheels, and it still recovered.'], ['proved for heavy bikes only', null, 'F4: counter-rotating wheels, and it still recovered.'], ['impossible to test', null, 'F4: counter-rotating wheels, and it still recovered.']],
    { ideas: ['bike-stability'], hints: Hn('What did they build?', 'Wheel spin cancelled.', 'Did it balance?'), solution: 'Kooijman and colleagues cancelled the wheels’ spin angular momentum, and the bike still recovered to upright (F4, F5).' }),
  'sm-heavy': choice('Claim: “The TR-1’s heavier wheels carry more angular momentum, so it must be more stable.”', 'not supported: stability comes from several design variables working together, not mainly from wheel spin',
    [['true: more angular momentum always means more stable', null, 'Angular momentum isn’t needed (F4, F5).'], ['true, but only above 25 km/h', null, 'Angular momentum isn’t needed (F4, F5).'], ['true, because the motor is a gyroscope', null, 'Angular momentum isn’t needed (F4, F5).']],
    { ideas: ['bike-stability'], level: 'advanced', hints: Hn('F4’s last sentence.', '“complex interacting ways”.', 'Was wheel spin needed at all?'), solution: 'F4: “various design variables … contribute to stability in complex interacting ways”; wheel spin can contribute, but isn’t needed.' }),
  'kc-sm-1': qty(ringInertia(1.0, 0.4), 'kg·m²', { ideas: ['moment-of-inertia'], level: 'beginner', prompt: 'A 1.0 kg ring of radius 0.40 m. I?',
    traps: [tr(0.4, 'not-squared')], hints: Hn('Ring: I = mr².', 'Square the radius.', '1.0 × 0.40².'), solution: `1.0 × 0.4² = ${Q(0.16, 'kg·m²')}.`, show: '0.160 kg·m²' }),
  'kc-sm-2': qty(rotationalKE(0.1, 20), 'J', { ideas: ['rotational-energy'], level: 'beginner', prompt: 'I = 0.10 kg·m² at 20 rad/s. KE_rot?',
    traps: [tr(0.1 * 400, 'forgot-half')], hints: Hn('½Iω².', 'Square ω first.', '½ × 0.1 × 400.'), solution: `½ × 0.1 × 400 = ${Q(20, 'J')}.`, show: '20.0 J' }),
  'kc-sm-3': qty(angularMomentum(0.2, 10), 'kg·m²/s', { ideas: ['angular-momentum'], level: 'beginner', prompt: 'I = 0.20 kg·m² at 10 rad/s. L?',
    traps: [tr(rotationalKE(0.2, 10), 'energy-for-L')], hints: Hn('L = Iω.', 'Multiply.', '0.2 × 10.'), solution: `0.2 × 10 = ${Q(2, 'kg·m²/s')}.`, show: '2.00 kg·m²/s' })
};

// ================================================================ practice (spec A7 sheets; A10.1's spaces)
export function spinPractice(n) {
  const [v, rr] = pick(P_SR, n, 7), w = v / rr;
  return arrange({ brief: `A new wheel: radius ${N2(rr)} m, rolling at ${N1(v)} m/s.`, sheet: { wheel: [v, rr] },
    'p-sr-wheel': qty(w, 'rad/s', { ideas: ['linear-angular'], prompt: `A wheel of radius ${N2(rr)} m at ${N1(v)} m/s. Its angular velocity?`,
      traps: [tr(v * rr, 'multiplied'), tr(w / TAU, 'rev-for-rad')], hints: Hn('v = ωr.', 'ω = v ÷ r.', `${N1(v)} ÷ ${N2(rr)}.`), solution: `${N1(v)} ÷ ${N2(rr)} ≈ ${Q(w, 'rad/s')}.` }) }, 'v' + n);
}
export function torquePractice(n) {
  const [F, L, th] = pick(P_CT, n, 7), t = torque(L, F, th);
  return arrange({ brief: `A new push: ${F} N on a ${Math.round(L * 1000)} mm crank, ${th}° between crank and push.`, sheet: { push: [F, L, th] },
    'p-ct-torque': qty(t, 'N·m', { ideas: ['torque'], prompt: `${F} N straight down on a ${Math.round(L * 1000)} mm crank, ${th}° between crank and push. The torque?`,
      traps: th === 90 ? [tr(F * L * 1000, 'mm-not-m')] : [tr(F * L, 'ignored-angle'), tr(Math.abs(F * L * cosd(th)), 'cos-for-sin')],
      hints: Hn('τ = rF sin θ.', `sin ${th}° = ${N(sind(th))}.`, `${N3(L)} × ${F} × ${N(sind(th))}.`), solution: `${N3(L)} × ${F} × sin ${th}° ≈ ${Q(t, 'N·m')}.` }) }, 'v' + n);
}
export function loopPractice(n) {
  const [ring, cog, cad] = pick(P_TL, n, 7), v = cadenceSpeed(ring, cog, C, cad);
  return arrange({ brief: `A new gear: ${ring} × ${cog} at ${cad} rpm, on the ${C} m wheel.`, sheet: { gear: [ring, cog, cad] },
    'p-tl-speed': qty(v, 'm/s', { ideas: ['drivetrain'], prompt: `${ring} × ${cog} at ${cad} rpm, on a wheel ${C} m around. The bike’s speed?`,
      traps: ring === cog ? [tr(development(ring, cog, C) * cad, 'forgot-60')] : [tr(development(ring, cog, C) * cad, 'forgot-60'), tr(cadenceSpeed(cog, ring, C, cad), 'ratio-upside-down')],
      hints: Hn('Distance per turn = C × ring ÷ cog; speed = distance per turn × turns per second.', `${C} × ${ring} ÷ ${cog}, then × ${cad} ÷ 60.`, `${N(development(ring, cog, C))} m × ${cad} ÷ 60.`), solution: `${N(development(ring, cog, C))} × ${cad} ÷ 60 ≈ ${Q(v, 'm/s')} (${N(kmh(v))} km/h).` }) }, 'v' + n);
}
export function balancePractice(n) {
  const [m, b, w] = pick(P_TP, n, 7), f = frontLoad(m, b, w);
  return arrange({ brief: `A new bike: ${m} kg, center of mass ${N2(b)} m ahead of the rear contact, wheelbase ${N2(w)} m.`, sheet: { bike: [m, b, w] },
    'p-tp-front': qty(f, 'N', { ideas: ['weight-distribution'], prompt: `${m} kg, center of mass ${N2(b)} m ahead of the rear contact, wheelbase ${N2(w)} m. The front wheel’s load?`,
      traps: [tr(m * G - f, 'swapped-wheels'), tr(m * b / w, 'mass-for-weight')], hints: Hn('Torques about the rear contact.', `mg = ${N(m * G)} N.`, `${N(m * G)} × ${N2(b)} ÷ ${N2(w)}.`), solution: `${N(m * G)} × ${N2(b)} ÷ ${N2(w)} ≈ ${Q(f, 'N')}.` }) }, 'v' + n);
}
export function inertiaPractice(n) {
  const [I, w] = pick(P_SM, n, 7), ke = rotationalKE(I, w);
  return arrange({ brief: `A new wheel: I = ${N2(I)} kg·m², spinning at ${N1(w)} rad/s.`, sheet: { spin: [I, w] },
    'p-sm-ke': qty(ke, 'J', { ideas: ['rotational-energy'], prompt: `I = ${N2(I)} kg·m² at ${N1(w)} rad/s. Its spin energy?`,
      traps: [tr(I * w * w, 'forgot-half'), tr(0.5 * I * w, 'forgot-square')], hints: Hn('KE_rot = ½Iω².', `${N1(w)}² = ${N(w * w)}.`, `½ × ${N2(I)} × ${N(w * w)}.`), solution: `½ × ${N2(I)} × ${N(w * w)} ≈ ${Q(ke, 'J')}.` }) }, 'v' + n);
}

// ================================================================ the Test Loop's graded cells (spec A7; keys from the model in A5)
// A row's cells, from the student's own setup: ratio, distance per crank turn, the pedalled speed, the section time
// (using the walking pace if the gear doesn't turn). loop-predict: the new total after one change, ±5%.
export const LOOP_KINDS = { 'loop-ratio': ['gear-ratio'], 'loop-dev': ['drivetrain'], 'loop-speed': ['drivetrain'], 'loop-time': ['drivetrain'], 'loop-predict': ['gear-choice'], 'tl-mech': ['gear-choice'] };
export function loopCells(row) {
  return {
    'loop-ratio': { type: 'number', answer: row.ratio, tolerance: windowOf(row.ratio), traps: trapsFor(row.ratio, [tr(1 / row.ratio, 'ratio-upside-down')]), label: 'Ratio', unit: null },
    'loop-dev': { type: 'quantity', answer: row.dev, unit: 'm', tolerance: windowOf(row.dev), traps: trapsFor(row.dev, [tr(row.ratio, 'ratio-for-distance'), tr(RW * row.ratio, 'radius-for-circumference')]), label: 'Distance per crank turn', show: Q(row.dev, 'm') },
    'loop-speed': { type: 'quantity', answer: row.pedalV, unit: 'm/s', tolerance: windowOf(row.pedalV), traps: trapsFor(row.pedalV, [tr(row.dev * row.cad, 'forgot-60'), tr(row.cog === row.ring ? -1 : cadenceSpeed(row.cog, row.ring, C, row.cad), 'ratio-upside-down')]), label: 'Speed', show: Q(row.pedalV, 'm/s') },
    'loop-time': { type: 'quantity', answer: row.time, unit: 's', tolerance: windowOf(row.time), traps: trapsFor(row.time, row.turns ? [tr(row.len / row.pedalV * 60, 'forgot-60')] : [tr(row.len / row.pedalV, 'same-value', 'This gear doesn’t turn: the rider walks at 1.3 m/s.')]), label: 'Section time', show: Q(row.time, 's') }
  };
}
// The mechanic's question (Gear Ratio Lab's four prompts, reworded for the motor; spec A7 tl-mech).
export function mechanicQuestions(L, setup, res, rivalName) {
  const worst = res.rows.reduce((a, x, i) => (x.time > res.rows[a].time ? i : a), 0), alt = setup.ring === 34 ? 32 : 34;
  return [
    `Would a ${alt} T chainring have beaten ${rivalName}? Explain the trade-off with ratios, and with what the motor does near 25 km/h.`,
    `The ${res.rows[worst].name.toLowerCase()} took you the most time. Was that the gear, the cadence or the length? Back it up with numbers from your table.`,
    'Explain to a new tester why a bigger cog helps on a climb but not on a flat. Use torque at the wheel, and the cut-off.',
    'A tester says: “Just pedal faster on the flat and you’ll beat the cut-off.” Does a higher cadence get the TR-1 past 25 km/h with the motor still helping? Use numbers.'
  ];
}

// ================================================================ written answers (A7), saved for the Assist Spec
const SAVED = `(Saved for your tutor and printed on the ${STORY.report}.)`;
const T0 = STORY.first;
export const WRITTEN = {
  'sr-write': { skills: ['linear-angular'], label: 'Cadence and the cut-off (Lesson 1)', prompt: `${T0} asked: “70 rpm and 25 km/h: same thing?” Explain how each is a spin rate, and why the TR-1’s easiest gears can’t reach the cut-off. ${SAVED}`,
    sample: `Not the same. 70 rpm is the crank’s spin, ${N(w70)} rad/s. 25 km/h is the bike’s speed, which is the wheel spinning at ${N(wEU)} rad/s, or about ${Math.round(RPM_EU)} rpm. The gears link them: the crank turns cog ÷ ring as fast as the wheel. In 32 × 14 the crank needs about 78 rpm at the cut-off, but in 32 × 50 it would need about 280 rpm, far more than anyone pedals, so the easiest gears never reach the cut-off.` },
  'ct-write': { skills: ['crank-torque'], label: 'Dead centre and the tire’s push (Lesson 2)', prompt: `Explain to ${T0} why the push does nothing at the top of the stroke, and why a ${F400} N push becomes only a few hundred newtons at the tire. ${SAVED}`,
    sample: `Torque is rF sin θ. At the top the push points straight through the spindle, so θ = 0 and sin θ = 0: no torque, however hard the push. Level, θ = 90° and the torque is biggest, ${N(T68)} N·m on a 170 mm crank. From pedal to tire the whole bike has a mechanical advantage under 1, ${N(S.ma50)} even in 32 × 50, because the tire moves much farther than the pedal. So ${F400} N at the pedal is about ${Math.round(F400 * S.ma50)} N at the tire.` },
  'tl-write': { skills: ['gear-choice'], label: 'The fastest flat gear (Lesson 3)', prompt: `Explain to ${T0} why the TR-1’s fastest flat gear isn’t its hardest gear. ${SAVED}`,
    sample: `A harder gear goes faster at the same cadence, but above 25 km/h the motor stops (R1). On the flat the model rider’s 150 W alone can’t turn a hard gear against the 25 N resistance, so the gear stops turning and the rider walks. At 90 rpm in 32 × 16 the bike would be at ${N(vFlat(16))} m/s, just over 6.94 m/s, so the motor cuts. The fastest flat gear is the hardest one that stays under the cut-off: 32 × 18 at ${N(vFlat(18))} m/s.` },
  'tp-write': { skills: ['pitch-over'], label: 'Flipping back, and braking (Lesson 4)', prompt: `${T0} asked: “Can the TR-1 flip backwards on a climb, and does the weight help or hurt braking?” Answer with your numbers. ${SAVED}`,
    sample: `On a steady climb the front unloads when the center of mass is straight above the rear contact, tan θ = b ÷ H. The rider and frame alone reach that at 33.3%, right at the Forest Service’s steepest short pitches; the TR-1’s low motor and battery move the center of mass to (0.33, 0.81) m, so its front doesn’t unload until about 40.7%. For braking, NIST’s limit ℓ ÷ H rises from 0.800 g to about 0.852 g. Down a 50% pitch it falls a lot, to about 0.3 g. These are physics limits, never targets.` },
  'sm-write': { skills: ['bike-stability'], label: 'Heavy wheels and gyroscopes (Lesson 5)', prompt: `Answer the customer: heavier e-bike, heavier wheels, gyroscopes? Use the energy, the angular momentum and the research. ${SAVED}`,
    sample: `The wheels do spin: at 5 m/s the benchmark’s rear wheel has ${N(angularMomentum(RE.I, wR))} kg·m²/s of angular momentum and both wheels together about ${N(S.spin)} J of spin energy, only ${N(100 * S.spin / TEST.wheels.linBike)}% of the bike’s 1250 J. But the research doesn’t support “it’s gyroscopes”: Kooijman and colleagues built a bike with the wheel spin cancelled and it still balanced itself (F4, F5). Stability comes from several design variables working together. Heavier wheels mostly mean more energy to spin up.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'spin', n: 1, title: 'Rotational Motion', short: 'Rotational Motion', minutes: '35', focus: 'Rotational Motion', badge: 'Rotational Motion', blurb: 'The motor’s 70 rpm and the law’s 25 km/h as spin rates: degrees, radians and turns, rpm and rad/s, v = ωr through the gears, and angular acceleration.', graded: Object.keys(L1) },
  { id: 'torque', n: 2, title: 'Torque and Levers', short: 'Torque and Levers', minutes: '35', focus: 'Torque and Levers', badge: 'Torque and Levers', blurb: 'Why a push does nothing at the top of the stroke: torque, τ = rF sin θ, through the pedal stroke, and the whole bike as a lever.', graded: Object.keys(L2) },
  { id: 'loop', n: 3, title: 'Gears and Drivetrains', short: 'Gears and Drivetrains', minutes: '50', focus: 'Gears and Drivetrains', badge: 'Gears and Drivetrains', blurb: 'Build a setup that beats the test riders: gear ratios, torque through the drivetrain, P = τω for the motor, and the legal cut-off.', graded: Object.keys(L3) },
  { id: 'balance', n: 4, title: 'Static Equilibrium', short: 'Static Equilibrium', minutes: '35', focus: 'Static Equilibrium', badge: 'Static Equilibrium', blurb: 'Weight on each wheel, where the front lifts on a climb, and NIST’s pitch-over limit on the flat and down steep pitches.', graded: Object.keys(L4) },
  { id: 'inertia', n: 5, title: 'Rotational Inertia and Angular Momentum', short: 'Rotational Inertia and Angular Momentum', minutes: '35', focus: 'Rotational Inertia', badge: 'Rotational Inertia and Angular Momentum', blurb: 'Moment of inertia, a rolling wheel’s spin energy, angular momentum and the tuck, and what the research says about why bikes stay up.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  spin: { ids: ['p-sr-wheel'], questions: spinPractice, count: P_SR.length, button: 'New wheel', note: 'A new speed and wheel: the wheel table.' },
  torque: { ids: ['p-ct-torque'], questions: torquePractice, count: P_CT.length, button: 'New push', note: 'A new push, crank and angle: the torque table.' },
  loop: { ids: ['p-tl-speed'], questions: loopPractice, count: P_TL.length, button: 'New gear', note: 'A new ring, cog and cadence: the gear table.' },
  balance: { ids: ['p-tp-front'], questions: balancePractice, count: P_TP.length, button: 'New bike', note: 'A new mass, center of mass and wheelbase: the load table.' },
  inertia: { ids: ['p-sm-ke'], questions: inertiaPractice, count: P_SM.length, button: 'New wheel', note: 'A new wheel and spin: the spin table.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-sr-cad', 'f-sr-omega', 'f-sr-alpha', 'f-ct-torque', 'f-ct-crank', 'f-ct-ma', 'f-tl-dev', 'f-tl-wheelt', 'f-tl-cog', 'f-tp-front', 'f-tp-climb', 'f-tp-po', 'f-sm-i', 'f-sm-ke', 'f-sm-tuck'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-sr-cad': ['angular-speed'], 'f-sr-omega': ['linear-angular'], 'f-sr-alpha': ['angular-acceleration'],
  'f-ct-torque': ['torque'], 'f-ct-crank': ['crank-torque'], 'f-ct-ma': ['mechanical-advantage'],
  'f-tl-dev': ['drivetrain'], 'f-tl-wheelt': ['wheel-torque'], 'f-tl-cog': ['gear-choice'],
  'f-tp-front': ['weight-distribution'], 'f-tp-climb': ['equilibrium-conditions'], 'f-tp-po': ['pitch-over'],
  'f-sm-i': ['moment-of-inertia'], 'f-sm-ke': ['rotational-energy'], 'f-sm-tuck': ['angular-momentum']
};
const FINAL_LEVEL = { 'f-sr-cad': 'beginner', 'f-sr-omega': 'beginner', 'f-sr-alpha': 'intermediate', 'f-ct-torque': 'beginner', 'f-ct-crank': 'intermediate', 'f-ct-ma': 'intermediate',
  'f-tl-dev': 'beginner', 'f-tl-wheelt': 'intermediate', 'f-tl-cog': 'advanced', 'f-tp-front': 'intermediate', 'f-tp-climb': 'intermediate', 'f-tp-po': 'advanced',
  'f-sm-i': 'beginner', 'f-sm-ke': 'intermediate', 'f-sm-tuck': 'intermediate' };
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { sr: 1, ct: 2, tl: 3, tp: 4, sm: 5 }[id.split('-')[1]]]));
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// f-tl-cog's four options: the answer, the next smaller and next larger cogs, and one more (spec A7).
export function cogOptions(ans) {
  const i = CASS.indexOf(ans), out = [CASS[i - 1], ans, CASS[i + 1]].filter(Boolean);
  const more = [CASS[i + 2], CASS[i - 2], CASS[i + 3]].find(c => c && !out.includes(c));
  return [...out, more].sort((a, b) => a - b);
}
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]];
// f-tl-cog gives [cog, 'choice', []]. Units: null for a plain number.
export function finalKeys(X) {
  const [n] = X['f-sr-cad'], [ov, or] = X['f-sr-omega'], [aw, at] = X['f-sr-alpha'], [tf, tl] = X['f-ct-torque'], [cf, cl, cth] = X['f-ct-crank'], [mf, mring, mcog] = X['f-ct-ma'];
  const [dring, dcog] = X['f-tl-dev'], [wt, wring, wcog] = X['f-tl-wheelt'], [gp, gt] = X['f-tl-cog'], [fm, fb, fw] = X['f-tp-front'], [cb, cH] = X['f-tp-climb'], [pl, pH, pp] = X['f-tp-po'];
  const [im, ir] = X['f-sm-i'], [kI, kv, kr] = X['f-sm-ke'], [uf, u0, u1] = X['f-sm-tuck'], th = gradeAngle(pp), ma = bikeMechanicalAdvantage(CRANK, r, mring, mcog);
  return {
    'f-sr-cad': [rpmToRadPerS(n), 'rad/s', [[n / 60, 'rev-for-rad'], [n * TAU, 'forgot-60']]],
    'f-sr-omega': [ov / or, 'rad/s', [[ov * or, 'multiplied'], [or / ov, 'inverted-rate']]],
    'f-sr-alpha': [angularAccel(aw, at), 'rad/s²', [[aw * at, 'multiplied'], [at / aw, 'inverted-rate']]],
    'f-ct-torque': [torque(tl, tf), 'N·m', [[tf * tl * 1000, 'mm-not-m'], [tf / tl, 'divided']]],
    'f-ct-crank': [torque(cl, cf, cth), 'N·m', [[cf * cl, 'ignored-angle'], [Math.abs(cf * cl * cosd(cth)), 'cos-for-sin']]],
    'f-ct-ma': [mf * ma, 'N', [[mf / ma, 'divided'], [mf * bikeMechanicalAdvantage(CRANK, r, mcog, mring), 'ratio-upside-down']]],
    'f-tl-dev': [development(dring, dcog, C), 'm', [[gearRatio(dring, dcog), 'ratio-for-distance'], [r * gearRatio(dring, dcog), 'radius-for-circumference']]],
    'f-tl-wheelt': [wheelTorque(wt, wring, wcog), 'N·m', [[wheelTorque(wt, wcog, wring), 'ratio-upside-down'], [wt, 'same-value']]],
    'f-tl-cog': [cogThatTurns(gp, cogTorque(gt)), 'choice', []],
    'f-tp-front': [frontLoad(fm, fb, fw), 'N', [[fm * G - frontLoad(fm, fb, fw), 'swapped-wheels'], [fm * fb / fw, 'mass-for-weight']]],
    'f-tp-climb': [liftGrade(cb, cH), null, [[100 * cH / cb, 'inverted-ratio'], [deg(Math.atan(cb / cH)), 'degrees-for-percent']]],
    'f-tp-po': [pitchOverLimit(pl, pH, pp), null, [[pl / pH, 'ignored-slope'], [(pl / pH) * cosd(th) + sind(th), 'slope-added']]],
    'f-sm-i': [ringInertia(im, ir), 'kg·m²', [[im * ir, 'not-squared'], [discInertia(im, ir), 'disc-for-ring']]],
    'f-sm-ke': [rotationalKE(kI, kv / kr), 'J', [[kI * (kv / kr) ** 2, 'forgot-half'], [0.5 * kI * kv * kv, 'linear-for-angular']]],
    'f-sm-tuck': [tuckRate(uf, u0, u1), 'rev/s', [[uf * u1 / u0, 'inverse-flipped'], [uf, 'same-value']]]
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), U = id => Q(K[id][0], K[id][1]);
  const F = (id, prompt, hints, solution, extra = {}) => { const [v, unit, traps] = K[id], o = { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id], prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)), ...extra }; return unit ? qty(v, unit, o) : num(v, o); };
  const [n] = X['f-sr-cad'], [ov, or] = X['f-sr-omega'], [aw, at] = X['f-sr-alpha'], [tf, tl] = X['f-ct-torque'], [cf, cl, cth] = X['f-ct-crank'], [mf, mring, mcog] = X['f-ct-ma'];
  const [dring, dcog] = X['f-tl-dev'], [wt, wring, wcog] = X['f-tl-wheelt'], [gp, gt0] = X['f-tl-cog'], [fm, fb, fw] = X['f-tp-front'], [cb, cH] = X['f-tp-climb'], [pl, pH, pp] = X['f-tp-po'];
  const [im, ir] = X['f-sm-i'], [kI, kv, kr] = X['f-sm-ke'], [uf, u0, u1] = X['f-sm-tuck'], gt = cogTorque(gt0), cog = K['f-tl-cog'][0], gF = gradeForce(MASS, gp) + REXTRA, cmin = minCog(gp, gt);
  const ma = bikeMechanicalAdvantage(CRANK, r, mring, mcog), th = gradeAngle(pp);
  return arrange({
    brief: `Round ${X.id}: new numbers for the ${STORY.report}. Type each answer with its unit, to three significant figures where it isn’t exact. Grades in percent and limits in g are plain numbers.`,
    round: X,
    'f-sr-cad': F('f-sr-cad', `A cadence of ${n} rpm, in rad/s?`, Hn('÷ 60 for per second.', '× 2π for radians.', `${n} × 2π ÷ 60.`), `${n} × 2π ÷ 60 ≈ ${U('f-sr-cad')}.`),
    'f-sr-omega': F('f-sr-omega', `A wheel of radius ${N3(or)} m at ${N1(ov)} m/s. ω?`, Hn('v = ωr.', 'ω = v ÷ r.', `${N1(ov)} ÷ ${N3(or)}.`), `${N1(ov)} ÷ ${N3(or)} ≈ ${U('f-sr-omega')}.`),
    'f-sr-alpha': F('f-sr-alpha', `0 to ${N(aw)} rad/s in ${N1(at)} s. α?`, Hn('α = Δω ÷ Δt.', 'Divide.', `${N(aw)} ÷ ${N1(at)}.`), `${N(aw)} ÷ ${N1(at)} = ${U('f-sr-alpha')}.`),
    'f-ct-torque': F('f-ct-torque', `${tf} N, level, on a ${N3(tl)} m crank. τ?`, Hn('τ = rF.', 'Metres already.', `${N3(tl)} × ${tf}.`), `${N3(tl)} × ${tf} ≈ ${U('f-ct-torque')}.`),
    'f-ct-crank': F('f-ct-crank', `${cf} N at ${cth}° between crank and push, on a ${N3(cl)} m crank. τ?`, Hn('τ = rF sin θ.', `sin ${cth}° = ${N(sind(cth))}.`, `${N3(cl)} × ${cf} × ${N(sind(cth))}.`), `≈ ${U('f-ct-crank')}.`),
    'f-ct-ma': F('f-ct-ma', `A ${mf} N push in ${mring} × ${mcog} (170 mm crank, ${N3(r)} m wheel). Force at the tire?`, Hn('MA = (crank ÷ wheel radius) × (cog ÷ ring).', `MA ≈ ${N(ma)}.`, `× ${mf} N.`), `${N(ma)} × ${mf} ≈ ${U('f-ct-ma')}.`),
    'f-tl-dev': F('f-tl-dev', `${dring} × ${dcog} on a ${C} m wheel. Distance per crank turn?`, Hn('Ratio × circumference.', `${dring} ÷ ${dcog} = ${N(gearRatio(dring, dcog))}.`, `× ${C}.`), `${N(gearRatio(dring, dcog))} × ${C} ≈ ${U('f-tl-dev')}.`),
    'f-tl-wheelt': F('f-tl-wheelt', `${wt} N·m at the crank in ${wring} × ${wcog}. Wheel torque?`, Hn('× cog ÷ ring.', `${wt} × ${wcog} ÷ ${wring}.`, 'Bigger cog, more torque.'), `${wt} × ${wcog} ÷ ${wring} ≈ ${U('f-tl-wheelt')}.`),
    'f-tl-cog': choice(`A ${gp}% grade, ${MASS} kg + ${REXTRA} N, ${N(gt)} N·m at the crank, 32 T ring. Smallest cassette cog that turns?`, `${cog} teeth`,
      cogOptions(cog).filter(c => c !== cog).map(c => [`${c} teeth`, 'wrong-cog', c < cog ? 'Too hard: that cog needs more torque than the crank gives.' : 'That turns, but a smaller cog does too.']),
      { ideas: FINAL_SKILLS['f-tl-cog'], level: FINAL_LEVEL['f-tl-cog'], keepOrder: true, hints: Hn(`The tire must push ${MASS} × ${N(G)} × sin(tan⁻¹ ${N(gp / 100)}) + ${REXTRA} ≈ ${N(gF)} N.`, `cog ≥ 32 × ${N(gF)} × ${N3(r)} ÷ ${N(gt)}.`, 'Then the next cog on the cassette.'),
        solution: `cog ≥ ${N(cmin)}, so the ${cog} T cog.` }),
    'f-tp-front': F('f-tp-front', `${fm} kg, center of mass ${N2(fb)} m ahead of the rear contact, wheelbase ${N2(fw)} m. Front load?`, Hn('Torques about the rear contact.', `mg = ${N(fm * G)} N.`, `${N(fm * G)} × ${N2(fb)} ÷ ${N2(fw)}.`), `≈ ${U('f-tp-front')}.`),
    'f-tp-climb': F('f-tp-climb', `b = ${N2(cb)} m, H = ${N2(cH)} m. Grade (%) where the front unloads?`, Hn('tan θ = b ÷ H.', `${N2(cb)} ÷ ${N2(cH)}.`, '× 100 for percent.'), `${N2(cb)} ÷ ${N2(cH)} × 100 ≈ ${N(liftGrade(cb, cH))}.`, { label: 'Your answer (percent, as a number)' }),
    'f-tp-po': F('f-tp-po', `ℓ = ${N2(pl)} m, H = ${N2(pH)} m, down a ${pp}% grade. Pitch-over limit in g?`, Hn(`θ = tan⁻¹ ${N(pp / 100)} = ${N(th)}°.`, '(ℓ/H) cos θ − sin θ.', `${N(pl / pH)} × ${N(cosd(th))} − ${N(sind(th))}.`), `≈ ${N(pitchOverLimit(pl, pH, pp))} g.`, { label: 'Your answer (in g, as a number)' }),
    'f-sm-i': F('f-sm-i', `A ${N1(im)} kg ring of radius ${N2(ir)} m. I?`, Hn('Ring: I = mr².', 'Square the radius.', `${N1(im)} × ${N2(ir)}².`), `${N1(im)} × ${N2(ir)}² ≈ ${U('f-sm-i')}.`),
    'f-sm-ke': F('f-sm-ke', `A wheel, I = ${N2(kI)} kg·m², radius ${N2(kr)} m, rolling at ${N1(kv)} m/s. KE_rot?`, Hn('ω = v ÷ r.', `ω ≈ ${N(kv / kr)} rad/s.`, '½Iω².'), `½ × ${N2(kI)} × ${N(kv / kr)}² ≈ ${U('f-sm-ke')}.`),
    'f-sm-tuck': F('f-sm-tuck', `Spinning ${N1(uf)} rev/s at ${u0} kg·m², tucks to ${u1} kg·m². New spin rate?`, Hn('L stays the same.', `${u0} × ${N1(uf)} = ${u1} × f.`, 'Smaller I, faster.'), `${u0} × ${N1(uf)} ÷ ${u1} ≈ ${U('f-sm-tuck')}.`)
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const [id, ideas] of Object.entries(LOOP_KINDS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r2 = 1; r2 <= FINAL_SETS.length; r2++) { const X = finalQuestions(r2); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

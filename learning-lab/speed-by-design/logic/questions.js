// Speed by Design: every graded question (spec A7), computed from the model
// (logic/model.js, which uses the kit's circular.js), never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) with feedback that names the mistake. Number
// answers are quantities (the kit's quantity ask type, lesson-kit/quantity.js):
// typed with a unit ("3.75 m/s²", "5.03 s", "0.199 Hz", "1.25 rad/s", "319 N",
// "20.9°"), accepted within ±1% (at least ±0.01) in any unit of the right kind
// (Hz and rev/s are the same; 103 rpm is 1.72 Hz); a bare number is explained
// and not counted, a unit of the wrong kind is marked wrong (1.72 rad/s for a
// frequency). Ten ratios are plain numbers. Directions (which way the
// acceleration or the friction points) are choice items, never signs. Where a
// prompt shows a rounded model value (5.03 s, 1.72 rev/s, 3.76 and 5.42 m/s,
// 259 N and 1199 N, 606 N, 1173 N, 833 N, tan θ = 0.09), the key is computed
// from the value shown (A7). Practice sheets and the final's rounds are built
// from the same model functions with new numbers. Levels: Foundation,
// Application, Challenge (stored as beginner, intermediate, advanced). The
// tests (scripts/test-speed-by-design.mjs) recompute every value. Pure; no DOM.

import { windowOf, unitOf, KIND_EXAMPLES } from '../../lesson-kit/quantity.js';
import { G, STORY, MASS, WEIGHT, MU, MU_WET, SWITCHBACK, WIDE, SWITCHBERM, BERM, CREST, DIP, ABRUPT, V_TURN, V_CREST, V_FAST, V_SLOW, WHEEL, BODY, BODY_NAME, REVIEW, SHOWN,
  centripetalAcc, period, angularVelocity, wheelFrequency, flatGripLimit, leanAngle, bankAngleOfGrade, matchedBank, designSpeed, bankForces, bankGripLimit, crestNormal, dipNormal, goLightSpeed,
  GRAV, gravityForce, surfaceGravity, inverseSquare, deg, sind, cosd, tand, N, N1, N2, Q, pick, P_UC, P_FT, P_BK, P_CR, P_GV, ROUNDS, an, An } from './model.js';

// ---------------------------------------------------------------- spoken notation (spec B5)
const SUP = { '⁻': 'minus ', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const WORDS = [['m/s²', ' metres per second squared'], ['m³ kg⁻¹ s⁻²', ' cubic metres per kilogram per second squared'], ['rad/s', ' radians per second'], ['rev/s', ' revolutions per second'], ['m/s', ' metres per second'],
  ['v_max', 'v max'], ['v_d', 'v design'], ['m₁', 'm 1'], ['m₂', 'm 2'], ['F₁', 'F 1'], ['F₂', 'F 2'], ['d₁', 'd 1'], ['d₂', 'd 2'],
  ['μ', 'mu'], ['ω', 'omega'], ['θ', 'theta'], ['β', 'beta'], ['π', ' pi '], ['Σ', 'the sum of '], ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '],
  ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['≤', ' at most '], ['→', ' to '], ['·', ' '], ['\u202f', '']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t).split('tan⁻¹').join('inverse tan ').split('1/d²').join('1 over d squared')
  .replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (mm, p) => '10 to the power ' + [...p].map(c => SUP[c]).join('')))
  .replace(/(\d)\s?Hz\b/g, '$1 hertz').replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?km\b/g, '$1 kilometres').replace(/(\d)\s?ft\b/g, '$1 feet').replace(/(\d)\s?mm\b/g, '$1 millimetres')
  .replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8)
const A8 = [
  ['no-square', 'Leaves v unsquared in v²/r', 'a = v²/r: square the speed.'],
  ['multiplied', 'Multiplies where it should divide', 'Divide by the radius.'],
  ['inverted-rate', 'Flips a ratio (r/v, √(g/r), r/C)', 'Check which goes on top.'],
  ['linear-not-square', 'Doubles the effect when the speed doubles', 'a has v²: double v, four times a.'],
  ['half-circle', 'Uses πr for a lap', 'A lap is 2πr; a 180° turn is half.'],
  ['full-circle', 'Uses 2πr for a half turn', 'A lap is 2πr; a 180° turn is half.'],
  ['radius-for-circumference', 'Uses r for the distance around', 'Around is 2πr.'],
  ['frequency-for-period', 'Gives the frequency for the period', 'f = 1/T.'],
  ['period-for-frequency', 'Gives the period for the frequency', 'f = 1/T.'],
  ['omega-for-frequency', 'Gives ω for the frequency', 'ω is rad/s; f is turns/s.'],
  ['omega-for-time', 'Gives ω for a time', 'ω is rad/s; f is turns/s.'],
  ['acc-for-omega', 'Gives the acceleration for ω', 'ω is rad/s; f is turns/s.'],
  ['rad-for-rev', 'Gives rad/s for turns per second', 'One turn = 2π rad.'],
  ['rev-for-rad', 'Gives turns per second for rad/s', 'One turn = 2π rad.'],
  ['pi-not-2pi', 'Uses π rad for a turn', 'One turn = 2π rad.'],
  ['diameter-for-radius', 'Gives the wheel’s diameter for its radius', 'r = C ÷ 2π.'],
  ['half-circumference', 'Halves the circumference for the radius', 'r = C ÷ 2π.'],
  ['same-acc', 'Reuses the acceleration after the radius changed', 'Something changed: use the new value.'],
  ['same-limit', 'Reuses a speed limit after the radius changed', 'Something changed: use the new value.'],
  ['same-g', 'Uses Earth’s g on another world', 'Something changed: use the new value.'],
  ['centrifugal', 'Names an outward force', 'Nothing pushes out; friction pulls in.'],
  ['acc-for-force', 'Gives the acceleration for the inward force', 'F = mv²/r.'],
  ['weight-for-force', 'Gives the weight for the inward force', 'F = mv²/r.'],
  ['forgot-g', 'Leaves g out of μmg', 'f_max = μmg.'],
  ['forgot-mu', 'Leaves μ out', 'f_max = μmg.'],
  ['divided-by-mu', 'Divides by μ', 'f_max = μmg.'],
  ['weight-for-friction', 'Gives the weight for the friction', 'f_max = μmg.'],
  ['no-root', 'Forgets a square root', 'v = √(…).'],
  ['linear-not-root', 'Scales a speed like r or g, not √', 'Speed goes with √r and √g.'],
  ['angle-from-other-axis', 'Measures the angle from the other axis', 'Use tan⁻¹ in degrees, from vertical (lean) or horizontal (bank).'],
  ['no-inverse', 'Gives tan θ for θ', 'Use tan⁻¹ in degrees, from vertical (lean) or horizontal (bank).'],
  ['radians-for-degrees', 'Gives the angle in radians', 'Use tan⁻¹ in degrees, from vertical (lean) or horizontal (bank).'],
  ['percent-for-degrees', 'Reads a percent grade as degrees', 'Use tan⁻¹ in degrees, from vertical (lean) or horizontal (bank).'],
  ['sine-for-tangent', 'Uses sin θ for tan θ', 'Design speed uses tan θ; N = mg ÷ cos θ.'],
  ['cos-for-sec', 'Multiplies by cos θ for N', 'Design speed uses tan θ; N = mg ÷ cos θ.'],
  ['flat-limit-for-design', 'Gives the flat grip limit for the design speed', 'The design speed needs no friction; the limit uses all of it.'],
  ['design-for-max', 'Gives the design speed for the top speed', 'The design speed needs no friction; the limit uses all of it.'],
  ['centripetal-for-friction', 'Gives the whole mv²/r as the friction', 'Split the forces along and across the slope.'],
  ['normal-for-friction', 'Gives the normal force as the friction', 'Split the forces along and across the slope.'],
  ['gravity-part-for-friction', 'Gives only the weight’s part along the slope', 'Split the forces along and across the slope.'],
  ['weight-for-normal', 'Uses the weight for N', 'Split the forces along and across the slope.'],
  ['available-for-needed', 'Gives the available grip for the needed', 'Split the forces along and across the slope.'],
  ['off-design-direction', 'Picks the wrong friction direction', 'Faster than design: down the slope. Slower: up.'],
  ['no-curve', 'Ignores the curve', 'Crest: N = m(g − v²/r). Dip: N = m(g + v²/r).'],
  ['crest-adds', 'Adds at a crest', 'Crest: N = m(g − v²/r). Dip: N = m(g + v²/r).'],
  ['dip-subtracts', 'Subtracts at a dip', 'Crest: N = m(g − v²/r). Dip: N = m(g + v²/r).'],
  ['centripetal-for-normal', 'Gives mv²/r as N', 'Crest: N = m(g − v²/r). Dip: N = m(g + v²/r).'],
  ['half-gr', 'Uses half of gr', 'N = 0 at v = √(gr).'],
  ['double-r', 'Doubles r for the dip', 'N = 0 at v = √(gr).'],
  ['mass-for-weight', 'Uses kg for N', 'Weight = mg, in newtons.'],
  ['forgot-mass', 'Leaves the rider’s mass out', 'Weight = mg, in newtons.'],
  ['not-squared', 'Forgets to square the distance', 'R², in metres.'],
  ['km-not-m', 'Uses kilometres', 'R², in metres.'],
  ['inverse-not-square', 'Uses 1/d for 1/d²', 'Twice as far: a quarter.'],
  ['inverse-square-flipped', 'Multiplies by d²', 'Twice as far: a quarter.'],
  ['divided', 'Divides instead of multiplying', 'W = m × g.'],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never needed from a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  circles: { label: 'Circles and rates', codes: ['no-square', 'multiplied', 'inverted-rate', 'linear-not-square', 'half-circle', 'full-circle', 'radius-for-circumference', 'frequency-for-period', 'period-for-frequency', 'omega-for-frequency', 'omega-for-time', 'acc-for-omega', 'rad-for-rev', 'rev-for-rad', 'pi-not-2pi', 'diameter-for-radius', 'half-circumference', 'same-acc'] },
  forces: { label: 'Forces in turns', codes: ['centrifugal', 'acc-for-force', 'weight-for-force', 'forgot-g', 'forgot-mu', 'divided-by-mu', 'weight-for-friction', 'no-root', 'linear-not-root', 'same-limit'] },
  angles: { label: 'Angles', codes: ['angle-from-other-axis', 'no-inverse', 'radians-for-degrees', 'percent-for-degrees'] },
  banks: { label: 'Banks', codes: ['sine-for-tangent', 'cos-for-sec', 'flat-limit-for-design', 'design-for-max', 'centripetal-for-friction', 'normal-for-friction', 'gravity-part-for-friction', 'weight-for-normal', 'available-for-needed', 'off-design-direction'] },
  crests: { label: 'Crests and dips', codes: ['no-curve', 'crest-adds', 'dip-subtracts', 'centripetal-for-normal', 'half-gr', 'double-r', 'mass-for-weight', 'divided'] },
  gravity: { label: 'Gravity', codes: ['forgot-mass', 'not-squared', 'km-not-m', 'inverse-not-square', 'inverse-square-flipped', 'same-g'] },
  units: { label: 'Units', codes: ['wrong-unit', 'sign'] }
};

// ---------------------------------------------------------------- question builders
const expectOf = unit => { const u = unitOf(unit); return u ? KIND_EXAMPLES[u.kind] : undefined; };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: rest.tolerance ?? windowOf(v), show: Q(v, unit), expect: expectOf(unit), traps: trapsFor(v, traps) };
}
// A plain number (a ratio), with the same window.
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

// ---------------------------------------------------------------- ideas = the unit's 16 skills (spec A2)
export const TOPICS = {
  'phys1.uniform-circular-motion': ['period-frequency', 'angular-velocity', 'centripetal-acceleration', 'speed-and-radius'],
  'phys1.flat-turns': ['centripetal-force', 'max-speed', 'lean-angle'],
  'phys1.banked-turns': ['banking', 'design-speed', 'off-design'],
  'phys1.vertical-circles': ['crest-normal', 'compression-normal', 'leave-ground'],
  'phys1.gravitation': ['law-of-gravitation', 'surface-gravity', 'inverse-square']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'period-frequency': 'Period and frequency', 'angular-velocity': 'Angular velocity, v = ωr', 'centripetal-acceleration': 'Centripetal acceleration, a = v²/r', 'speed-and-radius': 'How speed and radius change a turn',
  'centripetal-force': 'The inward force and what supplies it', 'max-speed': 'The grip limit, v = √(μgr)', 'lean-angle': 'The lean angle, tan θ = v²/(rg)',
  banking: 'Inslopes as bank angles', 'design-speed': 'A bank’s design speed', 'off-design': 'Friction above and below the design speed',
  'crest-normal': 'The normal force over a crest', 'compression-normal': 'The normal force in a dip', 'leave-ground': 'Going light over a crest',
  'law-of-gravitation': 'Newton’s law of gravitation', 'surface-gravity': 'Surface gravity, g = GM/R²', 'inverse-square': 'The inverse square'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'circle', name: 'Uniform Circular Motion', ideas: TOPICS['phys1.uniform-circular-motion'] },
  { id: 'grip', name: 'Flat Turns and Friction', ideas: TOPICS['phys1.flat-turns'] },
  { id: 'berm', name: 'Banked Turns and Berms', ideas: TOPICS['phys1.banked-turns'] },
  { id: 'crest', name: 'Crests and Compressions', ideas: TOPICS['phys1.vertical-circles'] },
  { id: 'mars', name: 'Universal Gravitation', ideas: TOPICS['phys1.gravitation'] }
];

const m = MASS, S = SHOWN, W = S.W, rS = SWITCHBACK.r, rW = WIDE.r, rB = BERM.r, thB = BERM.deg, v3 = V_TURN, v4 = V_CREST, C = WHEEL.C;
const aS = centripetalAcc(v3, rS), FAST = bankForces(m, V_FAST, rB, thB), SLOW = bankForces(m, V_SLOW, rB, thB);
const gE = surfaceGravity(BODY.Earth.M, BODY.Earth.R), gMars = BODY.Mars.g, gMoon = BODY.Moon.g;
const sbVd = Math.sqrt(G * SWITCHBERM.r * S.sbTan);

// ================================================================ Lesson 1: The Turn as a Circle
const L1 = {
  'uc-dir': choice(`A rider rolls through ${SWITCHBACK.name.toLowerCase()} at a steady ${N1(v3)} m/s. Which way does their acceleration point?`, 'toward the center of the turn',
    [['forward, along the path', null, 'Steady speed: no forward acceleration.'], ['outward, away from the center', null, 'Nothing pulls outward; the path bends in.'], ['there is none at a steady speed', null, 'Changing direction is accelerating.']],
    { ideas: ['centripetal-acceleration'], level: 'beginner', hints: Hn('Is the velocity changing?', 'Its direction is.', 'The change points into the turn.'), solution: 'The direction keeps bending toward the center, so a points to the center.' }),
  'uc-acc': qty(aS, 'm/s²', { ideas: ['centripetal-acceleration'], level: 'beginner', prompt: `${SWITCHBACK.name} has a radius of ${N1(rS)} m (F3). At a steady ${N1(v3)} m/s, the rider’s centripetal acceleration?`,
    traps: [tr(v3 / rS, 'no-square', 'Square the speed.'), tr(v3 * rS, 'multiplied', 'Divide by the radius.')],
    hints: Hn('a = v²/r.', 'Square the speed first.', `${N1(v3 * v3)} ÷ ${N1(rS)}.`), solution: `${N1(v3)}² ÷ ${N1(rS)} = ${Q(aS, 'm/s²')}, toward the center.` }),
  'uc-period': qty(period(v3, rS), 's', { ideas: ['period-frequency'], level: 'beginner', prompt: `If the rider kept going around ${SWITCHBACK.name.toLowerCase()}’s full circle at ${N1(v3)} m/s, how long would one lap take?`,
    traps: [tr(Math.PI * rS / v3, 'half-circle', 'A full lap is 2πr, not πr.'), tr(rS / v3, 'radius-for-circumference', 'The distance is 2πr, not r.'), tr(1 / period(v3, rS), 'frequency-for-period', 'That’s laps per second. The period is seconds per lap.')],
    hints: Hn('Distance ÷ speed.', 'A full circle is 2πr.', `2π × ${N1(rS)} ÷ ${N1(v3)}.`), solution: `${N2(2 * Math.PI * rS)} m ÷ ${N1(v3)} m/s ≈ ${Q(period(v3, rS), 's')}.` }),
  'uc-freq': qty(1 / S.T, 'Hz', { ideas: ['period-frequency'], level: 'beginner', prompt: `The period is ${N(S.T)} s. The frequency?`,
    traps: [tr(S.T, 'period-for-frequency', 'That’s the period. Take 1 over it.'), tr(angularVelocity(v3, rS), 'omega-for-frequency', 'That’s ω in rad/s. f = ω/2π.')],
    hints: Hn('f = 1/T.', 'Laps per second.', `1 ÷ ${N(S.T)}.`), solution: `1 ÷ ${N(S.T)} ≈ ${Q(1 / S.T, 'Hz')}.` }),
  'uc-omega': qty(angularVelocity(v3, rS), 'rad/s', { ideas: ['angular-velocity'], level: 'beginner', prompt: 'The rider’s angular velocity around the turn’s center?',
    traps: [tr(v3 * rS, 'multiplied', 'ω = v ÷ r.'), tr(rS / v3, 'inverted-rate', 'Speed over radius, not radius over speed.'), tr(aS, 'acc-for-omega', 'That’s a = v²/r.')],
    hints: Hn('v = ωr.', 'ω = v/r.', `${N1(v3)} ÷ ${N1(rS)}.`), solution: `${N1(v3)} ÷ ${N1(rS)} = ${Q(angularVelocity(v3, rS), 'rad/s')}.` }),
  'uc-half': qty(S.T / 2, 's', { ideas: ['period-frequency'], prompt: `A switchback turns the rider through 180°: half a circle. At ${N1(v3)} m/s, how long in the turn? (The period is ${N(S.T)} s.)`,
    traps: [tr(S.T, 'full-circle', '180° is half a lap.'), tr(angularVelocity(v3, rS), 'omega-for-time', 'That’s ω, not a time.')],
    hints: Hn('Half a circle.', 'Half the period.', `${N(S.T)} ÷ 2.`), solution: `${N(S.T)} ÷ 2 ≈ ${Q(S.T / 2, 's')}.` }),
  'uc-wide': qty(centripetalAcc(v3, rW), 'm/s²', { ideas: ['centripetal-acceleration'], prompt: `The wide turn has a radius of ${N1(rW)} m (F4). At the same ${N1(v3)} m/s, the acceleration?`,
    traps: [tr(aS, 'same-acc', 'The radius changed.'), tr(v3 / rW, 'no-square')],
    hints: Hn('a = v²/r.', 'A bigger r.', `${N1(v3 * v3)} ÷ ${N1(rW)}.`), solution: `${N1(v3 * v3)} ÷ ${N1(rW)} = ${Q(centripetalAcc(v3, rW), 'm/s²')}.` }),
  'uc-x2v': num(centripetalAcc(2 * v3, rS) / aS, { ideas: ['speed-and-radius'], prompt: `In ${SWITCHBACK.name.toLowerCase()} at ${N1(2 * v3)} m/s instead of ${N1(v3)} m/s, how many times as big is the acceleration?`,
    traps: [tr(2, 'linear-not-square', 'a has v², so doubling v gives 4 ×.'), tr(0.5, 'inverted-rate')],
    hints: Hn('a = v²/r.', 'The speed doubles.', '2².'), solution: `(${N1(2 * v3)} ÷ ${N1(v3)})² = 4.` }),
  'uc-biggest': choice('Which needs the biggest acceleration?', '6.0 m/s on a 5.0 m radius',
    [['3.0 m/s on a 2.4 m radius', null, 'Compute v²/r: the speed counts twice.'], ['4.0 m/s on a 5.0 m radius', null, 'Compute v²/r: the speed counts twice.'], ['5.0 m/s on an 8.0 m radius', null, 'Compute v²/r: the speed counts twice.']],
    { ideas: ['speed-and-radius'], hints: Hn('Compute v²/r for each.', 'The speed is squared.', '36 ÷ 5.'), solution: `${[[6, 5], [3, 2.4], [4, 5], [5, 8]].map(([v, r]) => N(R2(centripetalAcc(v, r)))).join(', ')} m/s².` }),
  'uc-g': num(S.a / G, { ideas: ['centripetal-acceleration'], prompt: `${SWITCHBACK.name}’s ${N(S.a)} m/s² is how many g? (g = ${N(G)} m/s²)`,
    traps: [tr(S.a * G, 'multiplied', `Divide by ${N(G)}.`), tr(G / S.a, 'inverted-rate')],
    hints: Hn('Divide by g.', `${N(S.a)} ÷ ${N(G)}.`, 'Under 1.'), solution: `${N(S.a)} ÷ ${N(G)} ≈ ${N(S.a / G)}.` }),
  'uc-wheel-f': qty(wheelFrequency(WHEEL.v, C), 'rev/s', { ideas: ['period-frequency'], prompt: `A 29er’s tire is ${C} m around (F13). At ${N1(WHEEL.v)} m/s, how many turns does the wheel make per second?`,
    traps: [tr(WHEEL.v * C, 'multiplied', 'Divide the speed by the circumference.'), tr(C / WHEEL.v, 'period-for-frequency', 'That’s seconds per turn.'), tr(2 * Math.PI * WHEEL.v / C, 'rad-for-rev', 'That’s rad/s. Count turns.')],
    hints: Hn('One turn rolls one circumference.', 'Speed ÷ circumference.', `${N1(WHEEL.v)} ÷ ${C}.`), solution: `${N1(WHEEL.v)} ÷ ${C} ≈ ${Q(wheelFrequency(WHEEL.v, C), 'rev/s')} (the same as Hz).` }),
  'uc-wheel-w': qty(2 * Math.PI * S.wheelF, 'rad/s', { ideas: ['angular-velocity'], prompt: `The wheel turns ${N(S.wheelF)} times a second. Its angular velocity in rad/s?`,
    traps: [tr(S.wheelF, 'rev-for-rad', 'That’s turns per second. ×2π.'), tr(Math.PI * S.wheelF, 'pi-not-2pi', 'A full turn is 2π rad.')],
    hints: Hn('One turn is 2π rad.', 'ω = 2πf.', `2π × ${N(S.wheelF)}.`), solution: `2π × ${N(S.wheelF)} ≈ ${Q(2 * Math.PI * S.wheelF, 'rad/s')}.` }),
  'uc-wheel-r': qty(C / (2 * Math.PI), 'm', { ideas: ['angular-velocity'], level: 'advanced', prompt: `From its ${C} m circumference, the wheel’s radius (to use in v = ωr)?`,
    traps: [tr(C / Math.PI, 'diameter-for-radius', 'That’s the diameter.'), tr(C / 2, 'half-circumference', 'Divide by 2π, not 2.')],
    hints: Hn('C = 2πr.', 'r = C ÷ 2π.', `${C} ÷ ${N(2 * Math.PI)}.`), solution: `${Q(C / (2 * Math.PI), 'm')}; check: ${N(2 * Math.PI * S.wheelF)} × ${N(C / (2 * Math.PI))} ≈ ${N1(WHEEL.v)} m/s.` }),
  'kc-uc-1': qty(centripetalAcc(5.0, 10), 'm/s²', { ideas: ['centripetal-acceleration'], level: 'beginner', prompt: '5.0 m/s on a 10 m radius. Acceleration?',
    traps: [tr(5.0 / 10, 'no-square'), tr(5.0 * 10, 'multiplied')], hints: Hn('a = v²/r.', 'Square the speed.', '25 ÷ 10, in m/s².'), solution: `25 ÷ 10 = ${Q(centripetalAcc(5.0, 10), 'm/s²')}.` }),
  'kc-uc-2': qty(1 / 2.0, 's', { ideas: ['period-frequency'], level: 'beginner', prompt: 'A wheel turns at 2.0 Hz. Its period?',
    traps: [tr(2.0, 'frequency-for-period')], hints: Hn('T = 1/f.', 'Seconds per turn.', '1 ÷ 2.0, in s.'), solution: `1 ÷ 2.0 = ${Q(0.5, 's')}.` }),
  'kc-uc-3': qty(angularVelocity(6.0, 3.0), 'rad/s', { ideas: ['angular-velocity'], level: 'beginner', prompt: '6.0 m/s on a 3.0 m radius. Angular velocity?',
    traps: [tr(6.0 * 3.0, 'multiplied'), tr(3.0 / 6.0, 'inverted-rate')], hints: Hn('ω = v/r.', 'Speed over radius.', '6.0 ÷ 3.0, in rad/s.'), solution: `6.0 ÷ 3.0 = ${Q(2, 'rad/s')}.` }),
  'kc-uc-4': choice('Same speed, double the radius. The acceleration…', 'halves',
    [['doubles', null, 'r is on the bottom, once.'], ['stays the same', null, 'r is on the bottom, once.'], ['quarters', null, 'r is on the bottom, once.']],
    { ideas: ['speed-and-radius'], level: 'intermediate', hints: Hn('a = v²/r.', 'r doubles.', 'r is on the bottom.'), solution: 'a = v²/r, so it halves.' })
};
function R2(x) { return Math.round(x * 100) / 100; }

// ================================================================ Lesson 2: Grip Limit
const vS = flatGripLimit(MU, rS), FMAX = MU * m * G;
const L2 = {
  'ft-source': choice('On a flat turn, what pushes the rider toward the center?', 'friction from the ground on the tires',
    [['a centrifugal force', 'centrifugal', 'Nothing pushes out; something must push in.'], ['the rider leaning', null, 'Gravity and the normal force are vertical on the flat.'], ['gravity', null, 'Gravity and the normal force are vertical on the flat.']],
    { ideas: ['centripetal-force'], level: 'beginner', hints: Hn('Which forces act?', 'Weight and normal are vertical.', 'The only sideways one.'), solution: 'Friction is the only sideways force.' }),
  'ft-force': qty(m * aS, 'N', { ideas: ['centripetal-force'], level: 'beginner', prompt: `The ${m} kg rider and bike at ${N1(v3)} m/s in ${SWITCHBACK.name.toLowerCase()} (${N1(rS)} m). Inward force needed?`,
    traps: [tr(aS, 'acc-for-force', 'That’s a. Multiply by the mass.'), tr(m * v3 / rS, 'no-square'), tr(m * G, 'weight-for-force', 'That’s the weight.')],
    hints: Hn('F = ma.', `a = v²/r = ${N(aS)}.`, `${m} × ${N(aS)}.`), solution: `${m} × ${N(aS)} ≈ ${Q(m * aS, 'N')}.` }),
  'ft-fmax': qty(FMAX, 'N', { ideas: ['centripetal-force'], prompt: `With grip μ = ${MU} (a model value), the most friction the tires can give on the flat?`,
    traps: [tr(MU * m, 'forgot-g', `N = mg: ×${N(G)}.`), tr(m * G, 'weight-for-friction', '×μ.'), tr(m * G / MU, 'divided-by-mu', 'Multiply by μ.')],
    hints: Hn('f ≤ μN.', 'On the flat N = mg.', `${MU} × ${m} × ${N(G)}.`), solution: `${MU} × ${N(W)} ≈ ${Q(FMAX, 'N')}.` }),
  'ft-ok': choice(`Can friction hold the ${N1(v3)} m/s turn?`, `yes: it needs about ${N(S.F1)} N and the model grip allows about ${N(S.fmax)} N`,
    [[`no: ${N(S.F1)} N is more than the rider weighs`, null, `Compare ${N(S.F1)} N needed with ${N(S.fmax)} N available.`], [`no: any turn needs the full ${N(S.fmax)} N`, null, `Compare ${N(S.F1)} N needed with ${N(S.fmax)} N available.`], ['we can’t tell without the rider’s speed limit', null, `Compare ${N(S.F1)} N needed with ${N(S.fmax)} N available.`]],
    { ideas: ['centripetal-force'], hints: Hn('Compare needed and available.', `Needed: ${N(S.F1)} N.`, `Available: ${N(S.fmax)} N.`), solution: `${N(S.F1)} < ${N(S.fmax)}: friction can hold it.` }),
  'ft-vmax': qty(vS, 'm/s', { ideas: ['max-speed'], prompt: `${SWITCHBACK.name}’s grip limit at μ = ${MU}?`,
    traps: [tr(MU * G * rS, 'no-root', 'Take the square root.'), tr(Math.sqrt(MU * rS), 'forgot-g'), tr(Math.sqrt(G * rS), 'forgot-mu', 'Grip is μ, not 1.')],
    hints: Hn('μmg = mv²/r.', 'The mass cancels: v = √(μgr).', `√(${MU} × ${N(G)} × ${N1(rS)}).`), solution: `√${N(MU * G * rS)} ≈ ${Q(vS, 'm/s')}.` }),
  'ft-vmax-wide': qty(flatGripLimit(MU, rW), 'm/s', { ideas: ['max-speed'], prompt: `The wide turn (${N1(rW)} m), same grip?`,
    traps: [tr(MU * G * rW, 'no-root'), tr(S.vmax, 'same-limit', 'Use the wide turn’s radius.')],
    hints: Hn('v = √(μgr).', `r = ${N1(rW)}.`, `√${N(MU * G * rW)}.`), solution: `√${N(MU * G * rW)} ≈ ${Q(flatGripLimit(MU, rW), 'm/s')}.` }),
  'ft-ratio': num(S.vmaxWide / S.vmax, { ideas: ['max-speed'], level: 'advanced', prompt: `${N(S.vmaxWide)} m/s ÷ ${N(S.vmax)} m/s: how many times faster can the wide turn be taken?`,
    traps: [tr(rW / rS, 'linear-not-root', 'v grows with √r.'), tr(S.vmax / S.vmaxWide, 'inverted-rate')],
    hints: Hn('Divide.', `Compare with ${N1(rW)} ÷ ${N1(rS)}.`, 'It’s √ of that.'), solution: `${N(S.vmaxWide)} ÷ ${N(S.vmax)} ≈ ${N(S.vmaxWide / S.vmax)} = √${N(rW / rS)}.` }),
  'ft-mass': choice(`A heavier rider and bike on ${SWITCHBACK.name.toLowerCase()}, same tires and dirt. Their grip limit is…`, 'the same: mass cancels from v = √(μgr)',
    [['lower: a heavier rider slides out sooner', null, 'Mass is on both sides.'], ['higher: more weight means more grip, and more speed', null, 'Mass is on both sides.'], ['zero: heavy riders can’t corner', null, 'Mass is on both sides.']],
    { ideas: ['max-speed'], hints: Hn('Write μmg = mv²/r.', 'Divide by m.', 'What’s left?'), solution: 'Both sides have m, so it cancels.' }),
  'ft-lean': qty(leanAngle(v3, rS), '°', { ideas: ['lean-angle'], prompt: `At ${N1(v3)} m/s in ${SWITCHBACK.name.toLowerCase()}, the rider’s lean from vertical?`,
    traps: [tr(90 - leanAngle(v3, rS), 'angle-from-other-axis', 'Measure from vertical.'), tr(v3 * v3 / (rS * G), 'no-inverse', 'That’s tan θ. Take tan⁻¹.'), tr(deg(Math.atan(v3 / (rS * G))), 'no-square')],
    hints: Hn('tan θ = v²/(rg).', `${N1(v3 * v3)} ÷ ${N(rS * G)}.`, `tan⁻¹ ${N(v3 * v3 / (rS * G))}.`), solution: `tan⁻¹(${N(v3 * v3 / (rS * G))}) ≈ ${Q(leanAngle(v3, rS), '°')}.` }),
  'ft-lean-max': qty(deg(Math.atan(MU)), '°', { ideas: ['lean-angle'], level: 'advanced', prompt: `At the grip limit, tan θ = μ. The biggest lean μ = ${MU} allows?`,
    traps: [tr(90 - deg(Math.atan(MU)), 'angle-from-other-axis'), tr(MU, 'no-inverse')],
    hints: Hn(`tan θ = ${MU}.`, 'tan⁻¹, in degrees.', `tan⁻¹ ${MU}.`), solution: `tan⁻¹ ${MU} ≈ ${Q(deg(Math.atan(MU)), '°')}.` }),
  'ft-wet': qty(flatGripLimit(MU_WET, rS), 'm/s', { ideas: ['max-speed'], prompt: `Wet dirt, modelled as μ = ${MU_WET}. ${SWITCHBACK.name}’s limit?`,
    traps: [tr(vS / 2, 'linear-not-root', 'Half the grip isn’t half the speed.'), tr(S.vmax, 'same-limit')],
    hints: Hn('v = √(μgr).', `μ = ${MU_WET}.`, `√${N(MU_WET * G * rS)}.`), solution: `√${N(MU_WET * G * rS)} ≈ ${Q(flatGripLimit(MU_WET, rS), 'm/s')}.` }),
  'ft-design': choice('Why does a tight radius help with “reducing the speed of cyclists” (F1)?', 'a tighter radius lowers the speed that grip allows, so riders slow down for it',
    [['tight turns are shorter, so they take less time', null, 'Look at what r does in √(μgr).'], ['a tight turn adds friction to the tire', null, 'Look at what r does in √(μgr).'], ['tight turns make gravity pull harder', null, 'Look at what r does in √(μgr).']],
    { ideas: ['max-speed'], hints: Hn('v_max = √(μgr).', 'What happens when r is smaller?', 'Smaller r, smaller v_max.'), solution: 'Smaller r, smaller v_max: riders have to slow down.' }),
  'kc-ft-1': qty(flatGripLimit(0.5, 4.0), 'm/s', { ideas: ['max-speed'], level: 'beginner', prompt: 'Flat turn, r = 4.0 m, μ = 0.5. Grip limit?',
    traps: [tr(0.5 * G * 4.0, 'no-root'), tr(Math.sqrt(G * 4.0), 'forgot-mu')], hints: Hn('v = √(μgr).', `0.5 × ${N(G)} × 4.0 = ${N(0.5 * G * 4)}.`, 'Take the square root, in m/s.'), solution: `√${N(0.5 * G * 4)} ≈ ${Q(flatGripLimit(0.5, 4.0), 'm/s')}.` }),
  'kc-ft-2': qty(70 * centripetalAcc(4.0, 5.0), 'N', { ideas: ['centripetal-force'], level: 'beginner', prompt: '70 kg at 4.0 m/s on a 5.0 m turn. Inward force?',
    traps: [tr(70 * 4.0 / 5.0, 'no-square'), tr(centripetalAcc(4.0, 5.0), 'acc-for-force')], hints: Hn('F = mv²/r.', 'Square the speed.', '70 × 16 ÷ 5, in N.'), solution: `70 × 16 ÷ 5 = ${Q(70 * centripetalAcc(4.0, 5.0), 'N')}.` }),
  'kc-ft-3': qty(leanAngle(4.0, 5.0), '°', { ideas: ['lean-angle'], prompt: '4.0 m/s on a 5.0 m turn. Lean from vertical?',
    traps: [tr(90 - leanAngle(4.0, 5.0), 'angle-from-other-axis'), tr(16 / (5 * G), 'no-inverse')], hints: Hn('tan θ = v²/(rg).', `16 ÷ ${N(5 * G)}.`, 'tan⁻¹, in degrees.'), solution: `tan⁻¹(16 ÷ ${N(5 * G)}) ≈ ${Q(leanAngle(4.0, 5.0), '°')}.` }),
  'kc-ft-4': choice('On a flat turn the inward force comes from…', 'friction from the ground',
    [['centrifugal force', 'centrifugal', 'Only friction acts sideways.'], ['the handlebars', null, 'Only friction acts sideways.'], ['air resistance', null, 'Only friction acts sideways.']],
    { ideas: ['centripetal-force'], level: 'beginner', hints: Hn('Which force acts sideways?', 'Weight and normal are vertical.', 'The ground grips the tires.'), solution: 'Friction from the ground.' })
};

// ================================================================ Lesson 3: Inslope and Berm
const thSB = bankAngleOfGrade(S.sbTan), vdB = designSpeed(rB, thB);
const L3 = {
  'bk-angle': qty(thSB, '°', { ideas: ['banking'], level: 'beginner', prompt: `The switchberm is insloped ${SWITCHBERM.grade}% (F6). Its bank angle in degrees?`,
    traps: [tr(SWITCHBERM.grade, 'percent-for-degrees', 'Percent isn’t degrees.'), tr(90 - thSB, 'angle-from-other-axis'), tr(Math.atan(S.sbTan), 'radians-for-degrees', 'Set the calculator to degrees.')],
    hints: Hn(`${SWITCHBERM.grade}% = ${SWITCHBERM.grade} up per 100 across.`, `tan θ = ${N(S.sbTan)}.`, 'tan⁻¹.'), solution: `tan⁻¹ ${N(S.sbTan)} ≈ ${Q(thSB, '°')}.` }),
  'bk-design-sb': qty(sbVd, 'm/s', { ideas: ['design-speed'], prompt: `The switchberm: radius ${N1(SWITCHBERM.r)} m, tan θ = ${N(S.sbTan)}. Its design speed?`,
    traps: [tr(G * SWITCHBERM.r * S.sbTan, 'no-root'), tr(S.vmax, 'flat-limit-for-design', 'That’s the flat grip limit, with μ.')],
    hints: Hn('v = √(gr tan θ).', `${N(G)} × ${N1(SWITCHBERM.r)} × ${N(S.sbTan)}.`, `√${N(G * SWITCHBERM.r * S.sbTan)}.`), solution: `√${N(G * SWITCHBERM.r * S.sbTan)} ≈ ${Q(sbVd, 'm/s')}.` }),
  'bk-sb-dir': choice(`At ${N1(v3)} m/s on the switchberm (design ${N(S.sbDesign)} m/s), which way must friction act?`, 'down the slope, toward the inside of the turn',
    [['up the slope, toward the outside', 'off-design-direction', 'Above the design speed friction helps push inward.'], ['none: the inslope does it all', 'off-design-direction', 'Above the design speed friction helps push inward.'], ['straight down, like gravity', null, 'Above the design speed friction helps push inward.']],
    { ideas: ['off-design'], hints: Hn('Faster or slower than design?', 'Faster: the bank isn’t enough.', 'Friction adds inward push.'), solution: `${N1(v3)} > ${N(S.sbDesign)}, so friction adds inward push: down the slope.` }),
  'bk-design': qty(vdB, 'm/s', { ideas: ['design-speed'], prompt: `The berm: radius ${N1(rB)} m (a 22 ft diameter, F6), banked ${thB}° (a model value). Design speed?`,
    traps: [tr(G * rB * tand(thB), 'no-root'), tr(flatGripLimit(MU, rB), 'flat-limit-for-design'), tr(Math.sqrt(G * rB * sind(thB)), 'sine-for-tangent', 'Use tan θ.')],
    hints: Hn('v = √(gr tan θ).', `tan ${thB}° = ${N(tand(thB))}.`, `√${N(G * rB * tand(thB))}.`), solution: `√${N(G * rB * tand(thB))} ≈ ${Q(vdB, 'm/s')}.` }),
  'bk-match': qty(matchedBank(v4, rB), '°', { ideas: ['banking'], prompt: `What bank angle would match ${N1(v4)} m/s on the ${N1(rB)} m berm?`,
    traps: [tr(90 - matchedBank(v4, rB), 'angle-from-other-axis'), tr(v4 * v4 / (rB * G), 'no-inverse')],
    hints: Hn('tan θ = v²/(rg).', `${N(v4 * v4)} ÷ ${N(rB * G)}.`, 'tan⁻¹.'), solution: `tan⁻¹ ${N(v4 * v4 / (rB * G))} ≈ ${Q(matchedBank(v4, rB), '°')}.` }),
  'bk-normal': qty(m * G / cosd(thB), 'N', { ideas: ['design-speed'], level: 'advanced', prompt: 'At the berm’s design speed, no friction acts. The normal force? (N cos θ = mg)',
    traps: [tr(m * G, 'weight-for-normal', 'On a bank N > mg.'), tr(m * G * cosd(thB), 'cos-for-sec', 'Divide by cos θ.')],
    hints: Hn('Vertical: N cos θ = mg.', `N = mg ÷ cos ${thB}°.`, `${N(W)} ÷ ${N(cosd(thB))}.`), solution: `${N(W)} ÷ ${N(cosd(thB))} ≈ ${Q(m * G / cosd(thB), 'N')}.` }),
  'bk-why': choice('Why do berms help riders “carry momentum through corners” (F10)?', 'the bank tilts the ground’s push, so part of the normal force points to the center',
    [['a berm adds friction to the tire', null, 'Draw the normal force on the tilted ground.'], ['a berm makes gravity point sideways', null, 'Draw the normal force on the tilted ground.'], ['the berm slows the rider down', null, 'Draw the normal force on the tilted ground.']],
    { ideas: ['banking'], hints: Hn('Draw N on the bank.', 'It’s at right angles to the ground.', 'Part of it points in.'), solution: 'N has an inward part, so less friction is needed.' }),
  'bk-fast-f': qty(FAST.friction, 'N', { ideas: ['off-design'], level: 'advanced', prompt: `At ${N1(V_FAST)} m/s on the berm, the friction needed (down the slope)? f = m(a cos θ − g sin θ)`,
    traps: [tr(m * centripetalAcc(V_FAST, rB), 'centripetal-for-friction', 'The bank supplies part of mv²/r.'), tr(FAST.normal, 'normal-for-friction', 'That’s N.')],
    hints: Hn(`a = ${N(V_FAST * V_FAST)} ÷ ${N1(rB)} = ${N(centripetalAcc(V_FAST, rB))}.`, `${m}(${N(centripetalAcc(V_FAST, rB))} × ${N(cosd(thB))} − ${N(G)} × ${N(sind(thB))}).`, `${m} × ${N(FAST.friction / m)}.`), solution: `≈ ${Q(FAST.friction, 'N')}, down the slope.` }),
  'bk-fast-mu': num(S.fastF / S.fastN, { ideas: ['off-design'], level: 'advanced', prompt: `It needs ${N(S.fastF)} N of friction with N = ${N(S.fastN)} N. The grip needed (f ÷ N)?`,
    traps: [tr(MU, 'available-for-needed'), tr(S.fastF / W, 'weight-for-normal', 'Use N, not mg.')],
    hints: Hn('μ_needed = f ÷ N.', `${N(S.fastF)} ÷ ${N(S.fastN)}.`, 'Compare with the model 0.6.'), solution: `${N(S.fastF)} ÷ ${N(S.fastN)} ≈ ${N(S.fastF / S.fastN)}, under the model ${MU}.` }),
  'bk-slow-dir': choice(`At ${N1(V_SLOW)} m/s on the berm (design ${N(S.bermDesign)} m/s), friction must act…`, 'up the slope, toward the outside',
    [['down the slope, toward the inside', 'off-design-direction', 'Below the design speed the rider would slide down the bank.'], ['none: the bank does it all', 'off-design-direction', 'Below the design speed the rider would slide down the bank.'], ['forward, along the path', null, 'Below the design speed the rider would slide down the bank.']],
    { ideas: ['off-design'], hints: Hn('Slower than design.', 'The bank pushes in too much.', 'What stops a slide down?'), solution: 'Without friction the rider slides down the bank, so friction acts up the slope.' }),
  'bk-slow-f': qty(-SLOW.friction, 'N', { ideas: ['off-design'], level: 'advanced', prompt: `How much friction at ${N1(V_SLOW)} m/s (up the slope)? f = m(g sin θ − a cos θ)`,
    traps: [tr(m * centripetalAcc(V_SLOW, rB), 'centripetal-for-friction'), tr(m * G * sind(thB), 'gravity-part-for-friction', 'Take off the inward part.')],
    hints: Hn(`a = ${N(V_SLOW * V_SLOW)} ÷ ${N1(rB)} = ${N(centripetalAcc(V_SLOW, rB))}.`, `${m}(${N(G * sind(thB))} − ${N(centripetalAcc(V_SLOW, rB) * cosd(thB))}).`, 'Multiply out, in N.'), solution: `≈ ${Q(-SLOW.friction, 'N')}, up the slope.` }),
  'bk-vmax': qty(bankGripLimit(MU, rB, thB), 'm/s', { ideas: ['off-design'], level: 'advanced', prompt: `The berm’s grip limit with μ = ${MU}: v = √(rg (tan θ + μ)/(1 − μ tan θ))?`,
    traps: [tr(flatGripLimit(MU, rB), 'flat-limit-for-design'), tr(vdB, 'design-for-max', 'That’s where no friction is needed.')],
    hints: Hn(`tan ${thB}° = ${N(tand(thB))}.`, `(${N(tand(thB))} + ${MU}) ÷ (1 − ${N(MU * tand(thB))}).`, `√(${N(rB * G)} × ${N((tand(thB) + MU) / (1 - MU * tand(thB)))}).`), solution: `≈ ${Q(bankGripLimit(MU, rB, thB), 'm/s')}, about twice the flat ${N(S.vmaxBerm)}.` }),
  'kc-bk-1': qty(designSpeed(6.0, 25), 'm/s', { ideas: ['design-speed'], level: 'beginner', prompt: 'A berm of radius 6.0 m banked 25°. Design speed?',
    traps: [tr(G * 6.0 * tand(25), 'no-root'), tr(Math.sqrt(G * 6.0 * sind(25)), 'sine-for-tangent')], hints: Hn('v = √(gr tan θ).', `${N(G)} × 6.0 × tan 25°.`, 'Take the square root, in m/s.'), solution: `√(${N(G)} × 6 × tan 25°) ≈ ${Q(designSpeed(6.0, 25), 'm/s')}.` }),
  'kc-bk-2': qty(matchedBank(5.0, 5.0), '°', { ideas: ['banking'], prompt: 'Bank angle to match 5.0 m/s on a 5.0 m turn?',
    traps: [tr(90 - matchedBank(5.0, 5.0), 'angle-from-other-axis'), tr(25 / (5 * G), 'no-inverse')], hints: Hn('tan θ = v²/(rg).', `25 ÷ ${N(5 * G)}.`, 'tan⁻¹, in degrees.'), solution: `tan⁻¹(25 ÷ ${N(5 * G)}) ≈ ${Q(matchedBank(5.0, 5.0), '°')}.` }),
  'kc-bk-3': qty(bankAngleOfGrade(0.12), '°', { ideas: ['banking'], level: 'beginner', prompt: 'A 12% inslope in degrees?',
    traps: [tr(12, 'percent-for-degrees'), tr(90 - bankAngleOfGrade(0.12), 'angle-from-other-axis')], hints: Hn('12 up per 100 across.', 'tan θ = 0.12.', 'tan⁻¹, in degrees.'), solution: `tan⁻¹ 0.12 ≈ ${Q(bankAngleOfGrade(0.12), '°')}.` }),
  'kc-bk-4': choice(`7.0 m/s on a 4.0 m, 30° berm (design ${N(R2(designSpeed(4.0, 30)))} m/s). Friction acts…`, 'down the slope',
    [['up the slope', 'off-design-direction', 'Faster than design: friction points in.'], ['no friction is needed', 'off-design-direction', 'Faster than design: friction points in.'], ['it depends on the rider’s mass', null, 'Faster than design: friction points in.']],
    { ideas: ['off-design'], hints: Hn('Compare 7.0 with the design speed.', 'Faster than design.', 'Friction must add inward push.'), solution: 'Above the design speed: down the slope.' })
};

// ================================================================ Lesson 4: Over the Reversal
const crN = crestNormal(m, v4, CREST.r), dpN = dipNormal(m, v4, DIP.r);
const L4 = {
  'cr-weight': qty(m * G, 'N', { ideas: ['crest-normal'], level: 'beginner', prompt: `The ${m} kg rider and bike’s weight?`,
    traps: [tr(m, 'mass-for-weight', 'Weight is mg, in N.'), tr(m / G, 'divided')], hints: Hn('W = mg.', `${m} × ${N(G)}.`, 'In newtons.'), solution: `${m} × ${N(G)} = ${Q(m * G, 'N')}.` }),
  'cr-crest': qty(crN, 'N', { ideas: ['crest-normal'], prompt: `Over the ${N1(CREST.r)} m crest at ${N1(v4)} m/s, the normal force? N = m(g − v²/r)`,
    traps: [tr(m * G, 'no-curve', 'The path curves: subtract mv²/r.'), tr(dipNormal(m, v4, CREST.r), 'crest-adds', 'At a crest the center is below: subtract.'), tr(m * centripetalAcc(v4, CREST.r), 'centripetal-for-normal')],
    hints: Hn(`v²/r = ${N(v4 * v4)} ÷ ${N1(CREST.r)} = ${N(centripetalAcc(v4, CREST.r))}.`, `${N(G)} − ${N(centripetalAcc(v4, CREST.r))}.`, `× ${m}.`), solution: `${m} × ${N(G - centripetalAcc(v4, CREST.r))} ≈ ${Q(crN, 'N')}.` }),
  'cr-crest-x': num(S.crestN / W, { ideas: ['crest-normal'], prompt: `${N(S.crestN)} N ÷ ${N(W)} N: the rider’s “× weight” over the crest?`,
    traps: [tr(dipNormal(m, v4, CREST.r) / W, 'crest-adds'), tr(m * centripetalAcc(v4, CREST.r) / W, 'centripetal-for-normal')],
    hints: Hn('Divide.', `${N(S.crestN)} ÷ ${N(W)}.`, 'Under 1 means lighter.'), solution: `≈ ${N(S.crestN / W)}: they feel lighter.` }),
  'cr-why': choice('Why does the ground push less over a crest?', 'part of gravity is used to bend the path downward, so the ground needs to push up less',
    [['the rider weighs less at the top', null, 'The rider’s mass and weight don’t change.'], ['the air lifts the rider over the crest', null, 'The rider’s mass and weight don’t change.'], ['the suspension pushes the rider up', null, 'The rider’s mass and weight don’t change.']],
    { ideas: ['crest-normal'], hints: Hn('Net force points to the center: down.', 'mg − N = mv²/r.', 'So N < mg.'), solution: 'mg − N = mv²/r: part of the weight bends the path, so N is smaller.' }),
  'cr-dip': qty(dpN, 'N', { ideas: ['compression-normal'], prompt: `Through the ${N1(DIP.r)} m dip at ${N1(v4)} m/s? N = m(g + v²/r)`,
    traps: [tr(m * G, 'no-curve'), tr(crestNormal(m, v4, DIP.r), 'dip-subtracts', 'At a dip the center is above: add.'), tr(m * centripetalAcc(v4, DIP.r), 'centripetal-for-normal')],
    hints: Hn(`v²/r = ${N(centripetalAcc(v4, DIP.r))}.`, `${N(G)} + ${N(centripetalAcc(v4, DIP.r))}.`, `× ${m}.`), solution: `${m} × ${N(G + centripetalAcc(v4, DIP.r))} = ${Q(dpN, 'N')}.` }),
  'cr-dip-x': num(S.dipN / W, { ideas: ['compression-normal'], prompt: `${N(S.dipN)} N ÷ ${N(W)} N?`,
    traps: [tr(crestNormal(m, v4, DIP.r) / W, 'dip-subtracts'), tr(m * centripetalAcc(v4, DIP.r) / W, 'centripetal-for-normal')],
    hints: Hn('Divide.', `${N(S.dipN)} ÷ ${N(W)}.`, 'Over 1 means heavier.'), solution: `≈ ${N(S.dipN / W)} × weight.` }),
  'cr-leave': qty(goLightSpeed(CREST.r), 'm/s', { ideas: ['leave-ground'], prompt: `At what speed would the wheels go light over the ${N1(CREST.r)} m crest?`,
    traps: [tr(G * CREST.r, 'no-root'), tr(Math.sqrt(G / CREST.r), 'inverted-rate', '√(gr), not √(g/r).'), tr(Math.sqrt(G * CREST.r / 2), 'half-gr')],
    hints: Hn('N = 0.', 'g = v²/r.', `√(${N(G)} × ${N1(CREST.r)}).`), solution: `√${N(G * CREST.r)} ≈ ${Q(goLightSpeed(CREST.r), 'm/s')}.` }),
  'cr-abrupt': qty(goLightSpeed(ABRUPT.r), 'm/s', { ideas: ['leave-ground'], prompt: `An “abrupt” crest of radius ${N1(ABRUPT.r)} m (a model value; F9 asks to avoid abrupt grade changes). Its go-light speed?`,
    traps: [tr(G * ABRUPT.r, 'no-root'), tr(goLightSpeed(CREST.r), 'same-limit', 'Use this crest’s radius.')],
    hints: Hn('v = √(gr).', `r = ${N1(ABRUPT.r)}.`, `√${N(G * ABRUPT.r)}.`), solution: `√${N(G * ABRUPT.r)} ≈ ${Q(goLightSpeed(ABRUPT.r), 'm/s')}.` }),
  'cr-abrupt-n': qty(crestNormal(m, v4, ABRUPT.r), 'N', { ideas: ['crest-normal'], level: 'advanced', prompt: `At ${N1(v4)} m/s over the ${N1(ABRUPT.r)} m crest, the normal force?`,
    traps: [tr(dipNormal(m, v4, ABRUPT.r), 'crest-adds'), tr(m * centripetalAcc(v4, ABRUPT.r), 'centripetal-for-normal')],
    hints: Hn(`v²/r = ${N(centripetalAcc(v4, ABRUPT.r))}.`, `${N(G)} − ${N(centripetalAcc(v4, ABRUPT.r))}.`, `× ${m}.`), solution: `${m} × ${N(G - centripetalAcc(v4, ABRUPT.r))} = ${Q(crestNormal(m, v4, ABRUPT.r), 'N')}: nearly light.` }),
  'cr-dip-2': qty(Math.sqrt(G * DIP.r), 'm/s', { ideas: ['compression-normal'], level: 'advanced', prompt: `At what speed would the ${N1(DIP.r)} m dip push with twice the weight?`,
    traps: [tr(G * DIP.r, 'no-root'), tr(Math.sqrt(G * 2 * DIP.r), 'double-r')],
    hints: Hn('N = 2mg.', 'So v²/r = g.', `√(${N(G)} × ${N1(DIP.r)}).`), solution: `√${N(G * DIP.r)} ≈ ${Q(Math.sqrt(G * DIP.r), 'm/s')}.` }),
  'kc-cr-1': qty(crestNormal(70, 5.0, 10), 'N', { ideas: ['crest-normal'], level: 'beginner', prompt: '70 kg over a 10 m crest at 5.0 m/s. N?',
    traps: [tr(dipNormal(70, 5.0, 10), 'crest-adds'), tr(70 * G, 'no-curve')], hints: Hn('N = m(g − v²/r).', 'v²/r = 25 ÷ 10 = 2.5.', `70 × (${N(G)} − 2.5), in N.`), solution: `70 × ${N(G - 2.5)} = ${Q(crestNormal(70, 5.0, 10), 'N')}.` }),
  'kc-cr-2': qty(dipNormal(70, 5.0, 5.0), 'N', { ideas: ['compression-normal'], level: 'beginner', prompt: '70 kg through a 5.0 m dip at 5.0 m/s. N?',
    traps: [tr(crestNormal(70, 5.0, 5.0), 'dip-subtracts'), tr(70 * G, 'no-curve')], hints: Hn('N = m(g + v²/r).', 'v²/r = 25 ÷ 5 = 5.', `70 × (${N(G)} + 5), in N.`), solution: `70 × ${N(G + 5)} = ${Q(dipNormal(70, 5.0, 5.0), 'N')}.` }),
  'kc-cr-3': qty(goLightSpeed(9.0), 'm/s', { ideas: ['leave-ground'], prompt: 'Go-light speed over a 9.0 m crest?',
    traps: [tr(G * 9.0, 'no-root'), tr(Math.sqrt(G / 9.0), 'inverted-rate')], hints: Hn('v = √(gr).', `${N(G)} × 9.0 = ${N(G * 9)}.`, 'Take the square root, in m/s.'), solution: `√${N(G * 9)} ≈ ${Q(goLightSpeed(9.0), 'm/s')}.` }),
  'kc-cr-4': choice('Where is the normal force biggest?', 'at the bottom of a compression',
    [['at the top of a crest', null, 'In a dip the ground adds the inward push.'], ['on a flat straight', null, 'In a dip the ground adds the inward push.'], ['the same everywhere', null, 'In a dip the ground adds the inward push.']],
    { ideas: ['compression-normal'], level: 'beginner', hints: Hn('Where is the center of the circle?', 'In a dip, above.', 'N = m(g + v²/r).'), solution: 'At the bottom of a compression: N = m(g + v²/r).' })
};

// ================================================================ Lesson 5: The Same Trail on Mars
const notSq = b => GRAV * BODY[b].M / BODY[b].R, kmR = b => GRAV * BODY[b].M / (BODY[b].R / 1000) ** 2, gOf = b => surfaceGravity(BODY[b].M, BODY[b].R);
const L5 = {
  'gv-earth': qty(gOf('Earth'), 'm/s²', { ideas: ['surface-gravity'], prompt: `From G = 6.6743 × 10⁻¹¹ (F14), Earth’s mass ${BODY.Earth.Mtext} and radius ${BODY.Earth.Rtext} (F15): g = GM/R²?`,
    traps: [tr(notSq('Earth'), 'not-squared', 'Square the radius.'), tr(kmR('Earth'), 'km-not-m', 'Use metres.')],
    hints: Hn('Square R first.', `GM = ${N(GRAV * BODY.Earth.M / 1e14)} × 10¹⁴.`, `÷ ${N(BODY.Earth.R ** 2 / 1e13)} × 10¹³.`), solution: `≈ ${Q(gOf('Earth'), 'm/s²')}, NASA’s mean (F15).` }),
  'gv-mars': qty(gOf('Mars'), 'm/s²', { ideas: ['surface-gravity'], prompt: `Mars: ${BODY.Mars.Mtext}, ${BODY.Mars.Rtext} (F17). g?`,
    traps: [tr(notSq('Mars'), 'not-squared'), tr(kmR('Mars'), 'km-not-m'), tr(gOf('Earth'), 'same-g')],
    hints: Hn('g = GM/R².', `GM = ${N(GRAV * BODY.Mars.M / 1e13)} × 10¹³.`, `R² = ${N(BODY.Mars.R ** 2 / 1e13)} × 10¹³.`), solution: `≈ ${Q(gOf('Mars'), 'm/s²')} (F17).` }),
  'gv-moon': qty(70 * gMoon, 'N', { ideas: ['surface-gravity'], level: 'beginner', prompt: `On the Moon, g = ${gMoon} m/s² (F16). A 70 kg rider and bike weigh?`,
    traps: [tr(70, 'mass-for-weight'), tr(70 * G, 'same-g', 'Use the Moon’s g.')], hints: Hn('W = mg.', 'The Moon’s g.', `70 × ${gMoon}.`), solution: `70 × ${gMoon} ≈ ${Q(70 * gMoon, 'N')}.` }),
  'gv-force': qty(gravityForce(BODY.Earth.M, m, BODY.Earth.R), 'N', { ideas: ['law-of-gravitation'], prompt: `With F = GMm/R², Earth’s pull on the ${m} kg rider and bike?`,
    traps: [tr(gE, 'forgot-mass', `Multiply by the ${m} kg.`), tr(notSq('Earth') * m, 'not-squared')],
    hints: Hn('g × m.', 'Or the whole formula.', `${N(gE)} × ${m}.`), solution: `≈ ${Q(gravityForce(BODY.Earth.M, m, BODY.Earth.R), 'N')}, the weight.` }),
  'gv-same-mass': choice(`On Mars the rider and bike’s mass is…`, `the same ${m} kg; only the weight changes`,
    [['less, because gravity is weaker', null, 'Mass doesn’t depend on the planet.'], ['more, because Mars is closer to the Sun', null, 'Mass doesn’t depend on the planet.'], ['zero, because there’s no air', null, 'Mass doesn’t depend on the planet.']],
    { ideas: ['surface-gravity'], level: 'beginner', hints: Hn('Mass is how much stuff.', 'Weight is the pull.', 'Which one changes?'), solution: 'Mass is the stuff; weight is the pull.' }),
  'gv-weight-mars': qty(m * gMars, 'N', { ideas: ['surface-gravity'], level: 'beginner', prompt: `Their weight on Mars (g = ${gMars})?`,
    traps: [tr(m, 'mass-for-weight'), tr(m * G, 'same-g')], hints: Hn('W = mg.', 'Mars’s g.', `${m} × ${gMars}.`), solution: `${m} × ${gMars} ≈ ${Q(m * gMars, 'N')}.` }),
  'gv-inv-2': num(inverseSquare(2), { ideas: ['inverse-square'], prompt: 'Twice as far from Earth’s center. What fraction of the pull is left?',
    traps: [tr(1 / 2, 'inverse-not-square', 'Square the distance ratio.'), tr(4, 'inverse-square-flipped')], hints: Hn('F ∝ 1/d².', '(1/2)².', 'As a decimal.'), solution: '1/4 = 0.25.' }),
  'gv-inv-3': num(inverseSquare(3), { ideas: ['inverse-square'], prompt: 'Three times as far?',
    traps: [tr(1 / 3, 'inverse-not-square'), tr(9, 'inverse-square-flipped')], hints: Hn('F ∝ 1/d².', '(1/3)².', 'As a decimal.'), solution: `1/9 ≈ ${N(1 / 9)}.` }),
  'gv-mars-vmax': qty(flatGripLimit(MU, rS, gMars), 'm/s', { ideas: ['surface-gravity'], level: 'advanced', prompt: `${SWITCHBACK.name} on Mars, same μ = ${MU} and ${N1(rS)} m. Grip limit?`,
    traps: [tr(S.vmax, 'same-g'), tr(vS * gMars / G, 'linear-not-root', 'g is under the root.')],
    hints: Hn(`v = √(μgr) with g = ${gMars}.`, `${MU} × ${gMars} × ${N1(rS)}.`, 'Take the square root.'), solution: `√${N(MU * gMars * rS)} ≈ ${Q(flatGripLimit(MU, rS, gMars), 'm/s')}.` }),
  'gv-mars-ratio': num(Math.sqrt(gMars / G), { ideas: ['surface-gravity'], level: 'advanced', prompt: `Every speed limit on Mars is √(${gMars} ÷ ${N(G)}) of Earth’s. That’s?`,
    traps: [tr(gMars / G, 'linear-not-root'), tr(G / gMars, 'inverted-rate')], hints: Hn(`${gMars} ÷ ${N(G)} first.`, 'Then the square root.', `√${N(gMars / G)}.`), solution: `√${N(gMars / G)} ≈ ${N(Math.sqrt(gMars / G))}.` }),
  'gv-mars-crest': qty(goLightSpeed(CREST.r, gMars), 'm/s', { ideas: ['surface-gravity'], level: 'advanced', prompt: `The ${N1(CREST.r)} m crest on Mars: go-light speed?`,
    traps: [tr(gMars * CREST.r, 'no-root'), tr(goLightSpeed(CREST.r), 'same-g')], hints: Hn('v = √(gr).', `g = ${gMars}.`, `√(${gMars} × ${N1(CREST.r)}).`), solution: `√${N(gMars * CREST.r)} ≈ ${Q(goLightSpeed(CREST.r, gMars), 'm/s')}.` }),
  'kc-gv-1': qty(95 * gMars, 'N', { ideas: ['surface-gravity'], level: 'beginner', prompt: 'A 95 kg rider and bike on Mars weigh?',
    traps: [tr(95 * G, 'same-g'), tr(95, 'mass-for-weight')], hints: Hn('W = mg.', `Mars’s g is ${gMars} m/s².`, `95 × ${gMars}, in N.`), solution: `95 × ${gMars} ≈ ${Q(95 * gMars, 'N')}.` }),
  'kc-gv-2': num(inverseSquare(4), { ideas: ['inverse-square'], prompt: 'Four times as far from the center: fraction of the pull?',
    traps: [tr(1 / 4, 'inverse-not-square')], hints: Hn('F ∝ 1/d².', '(1/4)².', 'As a decimal.'), solution: '1/16 = 0.0625.' }),
  'kc-gv-3': choice('A planet’s surface gravity depends on…', 'g = GM/R²: the planet’s mass and radius',
    [['the planet’s air pressure', null, 'g = GM/R².'], ['how fast the planet spins, only', null, 'g = GM/R².'], ['the rider’s own mass', null, 'g = GM/R².']],
    { ideas: ['surface-gravity'], level: 'beginner', hints: Hn('g = GM/R².', 'What are M and R?', 'The planet’s.'), solution: 'g = GM/R²: the planet’s mass and radius.' })
};

// ================================================================ practice (spec A7 sheets; A10.1's spaces)
export const UC_IDS = ['p-uc-acc'];
export function circlePractice(n) {
  const [v, r] = pick(P_UC, n, 7), a = centripetalAcc(v, r);
  return arrange({
    brief: `A new turn: ${N1(v)} m/s on ${an(N1(r))} ${N1(r)} m radius.`, sheet: { turn: [v, r] },
    'p-uc-acc': qty(a, 'm/s²', { ideas: ['centripetal-acceleration'], prompt: `${N1(v)} m/s on ${an(N1(r))} ${N1(r)} m radius. Centripetal acceleration?`,
      traps: [tr(v / r, 'no-square'), tr(v * v * r, 'multiplied')], hints: Hn('a = v²/r.', `${N1(v)}² = ${N(v * v)}.`, `÷ ${N1(r)}.`), solution: `${N(v * v)} ÷ ${N1(r)} ≈ ${Q(a, 'm/s²')}.` })
  }, 'v' + n);
}
export const FT_IDS = ['p-ft-vmax'];
export function gripPractice(n) {
  const [mu, r] = pick(P_FT, n, 7), v = flatGripLimit(mu, r);
  return arrange({
    brief: `A new flat turn: radius ${N1(r)} m, grip μ = ${N2(mu)} (a model value).`, sheet: { turn: [mu, r] },
    'p-ft-vmax': qty(v, 'm/s', { ideas: ['max-speed'], prompt: `A flat ${N1(r)} m turn with μ = ${N2(mu)}. Grip limit?`,
      traps: [tr(mu * G * r, 'no-root'), tr(Math.sqrt(G * r), 'forgot-mu')], hints: Hn('v = √(μgr).', `${N2(mu)} × ${N(G)} × ${N1(r)} = ${N(mu * G * r)}.`, 'Take the square root.'), solution: `√${N(mu * G * r)} ≈ ${Q(v, 'm/s')}.` })
  }, 'v' + n);
}
export const BK_IDS = ['p-bk-design'];
export function bermPractice(n) {
  const [r, th] = pick(P_BK, n, 7), v = designSpeed(r, th);
  return arrange({
    brief: `A new berm: radius ${N1(r)} m, banked ${th}°.`, sheet: { berm: [r, th] },
    'p-bk-design': qty(v, 'm/s', { ideas: ['design-speed'], prompt: `A berm of radius ${N1(r)} m banked ${th}°. Design speed?`,
      traps: [tr(G * r * tand(th), 'no-root'), tr(Math.sqrt(G * r * sind(th)), 'sine-for-tangent')], hints: Hn('v = √(gr tan θ).', `tan ${th}° = ${N(tand(th))}.`, `√(${N(G)} × ${N1(r)} × ${N(tand(th))}).`), solution: `√${N(G * r * tand(th))} ≈ ${Q(v, 'm/s')}.` })
  }, 'v' + n);
}
export const CR_IDS = ['p-cr-crest'];
export function crestPractice(n) {
  const [mm, r, v] = pick(P_CR, n, 7), Nn = crestNormal(mm, v, r);
  return arrange({
    brief: `A new crest: ${mm} kg over ${an(r)} ${r} m crest at ${N1(v)} m/s.`, sheet: { crest: [mm, r, v] },
    'p-cr-crest': qty(Nn, 'N', { ideas: ['crest-normal'], prompt: `${mm} kg over ${an(r)} ${r} m crest at ${N1(v)} m/s. The normal force?`,
      traps: [tr(mm * G, 'no-curve'), tr(dipNormal(mm, v, r), 'crest-adds')], hints: Hn('N = m(g − v²/r).', `v²/r = ${N(v * v / r)}.`, `${mm} × (${N(G)} − ${N(v * v / r)}).`), solution: `${mm} × ${N(G - v * v / r)} ≈ ${Q(Nn, 'N')}.` })
  }, 'v' + n);
}
export const GV_IDS = ['p-gv-inv'];
export function marsPractice(n) {
  const [b, k] = pick(P_GV, n, 5), g0 = BODY[b].g, g = g0 * inverseSquare(k);
  return arrange({
    brief: `${BODY_NAME[b][0].toUpperCase() + BODY_NAME[b].slice(1)}, ${N(k)} times its radius from the center.`, sheet: { far: [b, k] },
    'p-gv-inv': qty(g, 'm/s²', { ideas: ['inverse-square'], prompt: `On ${BODY_NAME[b]}, g at the surface is ${N(g0)} m/s². What is g at ${N(k)} times the radius from the center?`,
      traps: [tr(g0 / k, 'inverse-not-square'), tr(g0 * k * k, 'inverse-square-flipped')], hints: Hn('g ∝ 1/d².', `Divide by ${N(k)}² = ${N(k * k)}.`, `${N(g0)} ÷ ${N(k * k)}.`), solution: `${N(g0)} ÷ ${N(k * k)} ≈ ${Q(g, 'm/s²')}.` })
  }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Line Review
const SAVED = `(Saved for your tutor and printed on the ${STORY.report}.)`;
const T0 = STORY.first;
export const WRITTEN = {
  'uc-write': { skills: ['speed-and-radius'], label: 'Steady speed, still accelerating (Lesson 1)', prompt: `${T0} asked: “Steady speed, so no acceleration?” Answer them, and say which matters more in a turn, speed or radius. ${SAVED}`,
    sample: `No. Velocity has a direction, and in a turn the direction keeps changing, so the rider accelerates toward the center even at a steady speed. In ${SWITCHBACK.name.toLowerCase()} at ${N1(v3)} m/s it’s ${N(S.a)} m/s². a = v²/r, so the speed counts squared: double the speed and the acceleration is four times as big, but double the radius and it only halves. Speed matters more.` },
  'ft-write': { skills: ['centripetal-force'], label: 'Why riders skid into a curve (Lesson 2)', prompt: `Explain to ${T0} why riders who arrive too fast skid into a curve (F2), using friction and v = √(μgr). ${SAVED}`,
    sample: `To follow the turn, something must push the rider in with mv²/r. On a flat turn that’s only friction, and friction can give at most μmg. Above v = √(μgr) the turn needs more than the tires can give, so the bike slides wide unless the rider slows down first, which is why riders brake hard and skid into the curve. In ${SWITCHBACK.name.toLowerCase()}, with the model grip of ${MU}, that limit is about ${N(S.vmax)} m/s.` },
  'bk-write': { skills: ['banking'], label: 'Does the switchberm do much? (Lesson 3)', prompt: `${T0} asks whether the ${SWITCHBERM.grade}% switchberm “does much”. Answer with its design speed and what friction does at ${N1(v3)} m/s. ${SAVED}`,
    sample: `Not much on its own. ${SWITCHBERM.grade}% is only about ${N(R2(thSB))}°, so its design speed, where no friction is needed, is about ${N(S.sbDesign)} m/s, slower than anyone rides it. At ${N1(v3)} m/s friction still has to act down the slope and do most of the inward work. A steep berm like the ${thB}° one has a design speed near ${N(S.bermDesign)} m/s, and with friction its limit is about twice a flat turn’s.` },
  'cr-write': { skills: ['leave-ground'], label: 'What an abrupt grade change does (Lesson 4)', prompt: `Explain to ${T0}, with v = √(gr), why an abrupt grade change does something to riders, not just the dirt. ${SAVED}`,
    sample: `Over a crest the ground pushes with N = m(g − v²/r), and the wheels go light when v = √(gr). An abrupt change is a crest or dip with a small radius. The ${N1(ABRUPT.r)} m crest goes light at about ${N(R2(goLightSpeed(ABRUPT.r)))} m/s, but the ${N1(CREST.r)} m crest only at about ${N(R2(goLightSpeed(CREST.r)))} m/s. A tight dip pushes much harder than the weight too. So abrupt changes make riders go light or get squashed at ordinary speeds.` },
  'gv-write': { skills: ['law-of-gravitation'], label: 'The Corvid Line on Mars (Lesson 5)', prompt: `Explain to ${T0} where g comes from and why the Corvid Line on Mars would feel “slower” everywhere. ${SAVED}`,
    sample: `A planet pulls a rider with F = GMm/R², and that pull is the weight mg, so g = GM/R². Earth gives about ${N(R2(gE))} m/s², Mars about ${gMars}. Every speed limit in the review, the grip limit √(μgr), the design speed √(gr tan θ) and the go-light speed √(gr), has √g in it, so on Mars each is √(${gMars} ÷ ${N(G)}) ≈ ${N(Math.sqrt(gMars / G))} of Earth’s. The mass stays ${m} kg; only the weight changes.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'circle', n: 1, title: 'Uniform Circular Motion', short: 'Uniform Circular Motion', minutes: '35', focus: 'Uniform Circular Motion', badge: 'Uniform Circular Motion', blurb: 'Switchback 1 as a piece of a circle: centripetal acceleration, period, frequency and angular velocity, a 29er wheel’s turns, and why speed counts more than radius.', graded: Object.keys(L1) },
  { id: 'grip', n: 2, title: 'Flat Turns and Friction', short: 'Flat Turns and Friction', minutes: '35', focus: 'Flat Turns and Friction', badge: 'Flat Turns and Friction', blurb: 'What holds a rider on a flat turn, the fastest speed grip allows, why mass cancels, and the lean angle.', graded: Object.keys(L2) },
  { id: 'berm', n: 3, title: 'Banked Turns and Berms', short: 'Banked Turns and Berms', minutes: '40', focus: 'Banked Turns and Berms', badge: 'Banked Turns and Berms', blurb: 'A 9% switchberm and a 35° berm: bank angles, design speeds, and which way friction acts above and below them.', graded: Object.keys(L3) },
  { id: 'crest', n: 4, title: 'Crests and Compressions', short: 'Crests and Compressions', minutes: '35', focus: 'Crests and Compressions', badge: 'Crests and Compressions', blurb: 'Grade reversals and rolling dips as arcs: the ground’s push over a crest and through a dip, and when the wheels go light.', graded: Object.keys(L4) },
  { id: 'mars', n: 5, title: 'Universal Gravitation', short: 'Universal Gravitation', minutes: '35', focus: 'Universal Gravitation', badge: 'Universal Gravitation', blurb: 'Where g comes from, g on Earth, Mars and the Moon, the inverse square, and the Corvid Line’s speed limits on Mars.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  circle: { ids: UC_IDS, questions: circlePractice, count: P_UC.length, button: 'New turn', note: 'A new speed and radius: the turn table.' },
  grip: { ids: FT_IDS, questions: gripPractice, count: P_FT.length, button: 'New flat turn', note: 'A new grip and radius: the grip table.' },
  berm: { ids: BK_IDS, questions: bermPractice, count: P_BK.length, button: 'New berm', note: 'A new radius and bank angle: the bank table.' },
  crest: { ids: CR_IDS, questions: crestPractice, count: P_CR.length, button: 'New crest', note: 'A new rider, crest and speed: the crest table.' },
  mars: { ids: GV_IDS, questions: marsPractice, count: P_GV.length, button: 'Farther away', note: 'A new world and distance: far away.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-uc-acc', 'f-uc-omega', 'f-uc-wheel', 'f-ft-force', 'f-ft-vmax', 'f-ft-lean', 'f-bk-angle', 'f-bk-design', 'f-bk-off', 'f-cr-crest', 'f-cr-dip', 'f-cr-leave', 'f-gv-force', 'f-gv-surface', 'f-gv-inv'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-uc-acc': ['centripetal-acceleration'], 'f-uc-omega': ['angular-velocity'], 'f-uc-wheel': ['period-frequency'],
  'f-ft-force': ['centripetal-force'], 'f-ft-vmax': ['max-speed'], 'f-ft-lean': ['lean-angle'],
  'f-bk-angle': ['banking'], 'f-bk-design': ['design-speed'], 'f-bk-off': ['off-design'],
  'f-cr-crest': ['crest-normal'], 'f-cr-dip': ['compression-normal'], 'f-cr-leave': ['leave-ground'],
  'f-gv-force': ['law-of-gravitation'], 'f-gv-surface': ['surface-gravity'], 'f-gv-inv': ['inverse-square']
};
const FINAL_LEVEL = { 'f-uc-acc': 'beginner', 'f-uc-omega': 'beginner', 'f-uc-wheel': 'intermediate', 'f-ft-force': 'beginner', 'f-ft-vmax': 'intermediate', 'f-ft-lean': 'intermediate', 'f-bk-angle': 'beginner', 'f-bk-design': 'intermediate', 'f-bk-off': 'intermediate',
  'f-cr-crest': 'intermediate', 'f-cr-dip': 'intermediate', 'f-cr-leave': 'intermediate', 'f-gv-force': 'intermediate', 'f-gv-surface': 'advanced', 'f-gv-inv': 'intermediate' };
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { uc: 1, ft: 2, bk: 3, cr: 4, gv: 5 }[id.split('-')[1]]]));
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// Which way friction acts on a bank at a speed: 'down' above the design speed, 'up' below it.
export const frictionWay = (r, th, v) => (bankForces(m, v, r, th).friction > 0 ? 'down' : 'up');
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]];
// a choice item gives [answer word, 'choice', []]. Units: null for a plain number.
export function finalKeys(X) {
  const [av, ar] = X['f-uc-acc'], [ov, or] = X['f-uc-omega'], [wv] = X['f-uc-wheel'], [fm, fv, fr] = X['f-ft-force'], [mu, mr] = X['f-ft-vmax'], [lv, lr] = X['f-ft-lean'];
  const [pc] = X['f-bk-angle'], [dr, dth] = X['f-bk-design'], [or2, oth, ov2] = X['f-bk-off'], [cm, cv, cr] = X['f-cr-crest'], [dm, dv, dr2] = X['f-cr-dip'], [lr2] = X['f-cr-leave'];
  const [gb, gm] = X['f-gv-force'], [smu, sr, sb] = X['f-gv-surface'], [k] = X['f-gv-inv'], B = BODY[gb], lean = leanAngle(lv, lr), bank = bankAngleOfGrade(pc / 100);
  return {
    'f-uc-acc': [centripetalAcc(av, ar), 'm/s²', [[av / ar, 'no-square'], [av * av * ar, 'multiplied']]],
    'f-uc-omega': [angularVelocity(ov, or), 'rad/s', [[ov * or, 'multiplied'], [or / ov, 'inverted-rate']]],
    'f-uc-wheel': [wheelFrequency(wv, C), 'rev/s', [[wv * C, 'multiplied'], [C / wv, 'period-for-frequency']]],
    'f-ft-force': [fm * centripetalAcc(fv, fr), 'N', [[centripetalAcc(fv, fr), 'acc-for-force'], [fm * fv / fr, 'no-square']]],
    'f-ft-vmax': [flatGripLimit(mu, mr), 'm/s', [[mu * G * mr, 'no-root'], [Math.sqrt(G * mr), 'forgot-mu']]],
    'f-ft-lean': [lean, '°', [[90 - lean, 'angle-from-other-axis'], [lv * lv / (lr * G), 'no-inverse']]],
    'f-bk-angle': [bank, '°', [[pc, 'percent-for-degrees'], [90 - bank, 'angle-from-other-axis']]],
    'f-bk-design': [designSpeed(dr, dth), 'm/s', [[G * dr * tand(dth), 'no-root'], [Math.sqrt(G * dr * sind(dth)), 'sine-for-tangent']]],
    'f-bk-off': [frictionWay(or2, oth, ov2), 'choice', []],
    'f-cr-crest': [crestNormal(cm, cv, cr), 'N', [[cm * G, 'no-curve'], [dipNormal(cm, cv, cr), 'crest-adds']]],
    'f-cr-dip': [dipNormal(dm, dv, dr2), 'N', [[dm * G, 'no-curve'], [crestNormal(dm, dv, dr2), 'dip-subtracts']]],
    'f-cr-leave': [goLightSpeed(lr2), 'm/s', [[G * lr2, 'no-root'], [Math.sqrt(G / lr2), 'inverted-rate']]],
    'f-gv-force': [gravityForce(B.M, gm, B.R), 'N', [[GRAV * B.M / B.R ** 2, 'forgot-mass'], [GRAV * B.M * gm / B.R, 'not-squared']]],
    'f-gv-surface': [flatGripLimit(smu, sr, BODY[sb].g), 'm/s', [[flatGripLimit(smu, sr), 'same-g'], [smu * BODY[sb].g * sr, 'no-root']]],
    'f-gv-inv': [inverseSquare(k), null, [[1 / k, 'inverse-not-square'], [k * k, 'inverse-square-flipped']]]
  };
}
const WAYS = { down: 'down the slope, toward the inside of the turn', up: 'up the slope, toward the outside', none: 'not at all: the bank does it all', along: 'along the path, against the motion' };
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), U = id => Q(K[id][0], K[id][1]);
  const F = (id, prompt, hints, solution) => { const [v, unit, traps] = K[id], o = { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id], prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)) }; return unit ? qty(v, unit, o) : num(v, o); };
  const [av, ar] = X['f-uc-acc'], [ov, or] = X['f-uc-omega'], [wv] = X['f-uc-wheel'], [fm, fv, fr] = X['f-ft-force'], [mu, mr] = X['f-ft-vmax'], [lv, lr] = X['f-ft-lean'];
  const [pc] = X['f-bk-angle'], [dr, dth] = X['f-bk-design'], [, , ov2] = X['f-bk-off'], [cm, cv, cr] = X['f-cr-crest'], [dm, dv, dr2] = X['f-cr-dip'], [lr2] = X['f-cr-leave'];
  const [gb, gm] = X['f-gv-force'], [smu, sr, sb] = X['f-gv-surface'], [k] = X['f-gv-inv'], B = BODY[gb], gs = BODY[sb].g, way = K['f-bk-off'][0], vd = designSpeed(dr, dth);
  return arrange({
    brief: `Round ${X.id}: new turns, berms, crests and worlds for the ${STORY.report}. Type each answer with its unit, to three significant figures where it isn’t exact. The fraction of a pull is a plain number.`,
    round: X,
    'f-uc-acc': F('f-uc-acc', `${N1(av)} m/s on ${an(N1(ar))} ${N1(ar)} m turn. Centripetal acceleration?`, Hn('a = v²/r.', `${N1(av)}² = ${N(av * av)}.`, `÷ ${N1(ar)}.`), `${N(av * av)} ÷ ${N1(ar)} ≈ ${U('f-uc-acc')}.`),
    'f-uc-omega': F('f-uc-omega', `The same rider and turn: ${N1(ov)} m/s on ${an(N1(or))} ${N1(or)} m radius. Angular velocity?`, Hn('v = ωr.', 'ω = v ÷ r.', `${N1(ov)} ÷ ${N1(or)}.`), `${N1(ov)} ÷ ${N1(or)} ≈ ${U('f-uc-omega')}.`),
    'f-uc-wheel': F('f-uc-wheel', `A 29er wheel, ${C} m around, at ${N1(wv)} m/s. Turns per second?`, Hn('One turn rolls one circumference.', 'Speed ÷ circumference.', `${N1(wv)} ÷ ${C}.`), `${N1(wv)} ÷ ${C} ≈ ${U('f-uc-wheel')}.`),
    'f-ft-force': F('f-ft-force', `${fm} kg at ${N1(fv)} m/s on a flat ${N1(fr)} m turn. Inward force?`, Hn('F = mv²/r.', `v²/r = ${N(centripetalAcc(fv, fr))}.`, `× ${fm}.`), `${fm} × ${N(centripetalAcc(fv, fr))} ≈ ${U('f-ft-force')}.`),
    'f-ft-vmax': F('f-ft-vmax', `A flat ${N1(mr)} m turn with μ = ${mu}. Grip limit?`, Hn('v = √(μgr).', `${mu} × ${N(G)} × ${N1(mr)} = ${N(mu * G * mr)}.`, 'Take the square root.'), `√${N(mu * G * mr)} ≈ ${U('f-ft-vmax')}.`),
    'f-ft-lean': F('f-ft-lean', `${N1(lv)} m/s on a flat ${N1(lr)} m turn. Lean from vertical?`, Hn('tan θ = v²/(rg).', `${N(lv * lv)} ÷ ${N(lr * G)} = ${N(lv * lv / (lr * G))}.`, 'tan⁻¹, in degrees.'), `tan⁻¹ ${N(lv * lv / (lr * G))} ≈ ${U('f-ft-lean')}.`),
    'f-bk-angle': F('f-bk-angle', `An inslope of ${pc}%. Bank angle?`, Hn(`${pc} up per 100 across.`, `tan θ = ${N(pc / 100)}.`, 'tan⁻¹, in degrees.'), `tan⁻¹ ${N(pc / 100)} ≈ ${U('f-bk-angle')}.`),
    'f-bk-design': F('f-bk-design', `A berm of ${N1(dr)} m banked ${dth}°. Design speed?`, Hn('v = √(gr tan θ).', `tan ${dth}° = ${N(tand(dth))}.`, `√(${N(G)} × ${N1(dr)} × ${N(tand(dth))}).`), `√${N(G * dr * tand(dth))} ≈ ${U('f-bk-design')}.`),
    'f-bk-off': { ...choice(`On that berm (${N1(dr)} m, ${dth}°) at ${N1(ov2)} m/s, friction acts…`, WAYS[way],
      [[WAYS[way === 'down' ? 'up' : 'down'], 'off-design-direction'], [WAYS.none, 'off-design-direction', 'Only at the design speed is no friction needed.'], [WAYS.along, 'off-design-direction', 'On a bank, friction acts up or down the slope.']],
      { ideas: FINAL_SKILLS['f-bk-off'], level: FINAL_LEVEL['f-bk-off'], hints: Hn('Compare the speed with the design speed you found.', 'Faster: the bank isn’t enough.', 'Slower: the bank pushes in too much.'),
        solution: `${N1(ov2)} m/s is ${ov2 > vd ? 'above' : 'below'} the design speed (${N(vd)} m/s), so friction acts ${way} the slope.` }) },
    'f-cr-crest': F('f-cr-crest', `${cm} kg over ${an(N1(cr))} ${N1(cr)} m crest at ${N1(cv)} m/s. N?`, Hn('N = m(g − v²/r).', `v²/r = ${N(cv * cv / cr)}.`, `${cm} × (${N(G)} − ${N(cv * cv / cr)}).`), `${cm} × ${N(G - cv * cv / cr)} ≈ ${U('f-cr-crest')}.`),
    'f-cr-dip': F('f-cr-dip', `${dm} kg through ${an(N1(dr2))} ${N1(dr2)} m dip at ${N1(dv)} m/s. N?`, Hn('N = m(g + v²/r).', `v²/r = ${N(dv * dv / dr2)}.`, `${dm} × (${N(G)} + ${N(dv * dv / dr2)}).`), `${dm} × ${N(G + dv * dv / dr2)} ≈ ${U('f-cr-dip')}.`),
    'f-cr-leave': F('f-cr-leave', `A crest of radius ${N1(lr2)} m. Go-light speed?`, Hn('N = 0 when v²/r = g.', 'v = √(gr).', `√(${N(G)} × ${N1(lr2)}).`), `√${N(G * lr2)} ≈ ${U('f-cr-leave')}.`),
    'f-gv-force': F('f-gv-force', `${gm} kg on ${BODY_NAME[gb]}: mass ${B.Mtext}, radius ${B.Rtext} (${B.F}). With G = 6.6743 × 10⁻¹¹, F = GMm/R²?`, Hn('Square R first.', `GM/R² = ${N(GRAV * B.M / B.R ** 2)} m/s².`, `× ${gm} kg.`), `${N(GRAV * B.M / B.R ** 2)} × ${gm} ≈ ${U('f-gv-force')}.`),
    'f-gv-surface': F('f-gv-surface', `A flat ${N1(sr)} m turn with μ = ${smu} on ${BODY_NAME[sb]} (g = ${gs} m/s²). Grip limit?`, Hn('v = √(μgr).', `g = ${gs}, not ${N(G)}.`, `√(${smu} × ${gs} × ${N1(sr)}).`), `√${N(smu * gs * sr)} ≈ ${U('f-gv-surface')}.`),
    'f-gv-inv': F('f-gv-inv', `${N(k)} times as far from a planet’s center. Fraction of the pull left?`, Hn('F ∝ 1/d².', `1 ÷ ${N(k)}².`, `1 ÷ ${N(k * k)}.`), `1 ÷ ${N(k * k)} = ${N(inverseSquare(k))}.`)
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

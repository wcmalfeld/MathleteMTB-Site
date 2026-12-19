// Two Bodies: the model (spec A5). The Larch Hill Ride Lab (fictional) studies
// riding with published data. Two data sets carry the lab: a 1995 study's
// bunny hop by one skilled rider over a 33 cm box (F1–F8: the test rider
// 75 kg, the bike 12.0 kg, 4.6 m/s, airtime 0.476 s), and a 2015 study's
// drop-off landings onto force platforms (F9–F15: eight riders, 29, 48 and
// 67 cm, summed peaks, a combined weight of 884.8 N). Rider and bike are two
// rigid bodies (brief A2); in the air the pair's center of mass is a
// projectile (A3); a drop-off is a free fall (A4); stop times are labelled
// model values (A5); the 25° downslope is fictional (A6); there's no air drag,
// and a short push between rider and bike leaves gravity's impulse out (A7); a
// catch is perfectly inelastic (A8); the center-of-mass heights are fictional
// (A9); g = 9.8 m/s² (the kit's kinematics.js). Every number below is computed
// from the handful of given values with the kit's kinematics.js and vec.js;
// nothing is typed in as an answer. Pure; no DOM.

import { G, fallSpeed, timeToPeak, peakHeight } from '../../lesson-kit/kinematics.js';
import { vec, dot, mag } from '../../lesson-kit/vec.js';
import { quantityText } from '../../lesson-kit/quantity.js';

export { G, fallSpeed, timeToPeak, peakHeight, vec, dot, mag };

// ---------------------------------------------------------------- the story (fictional; A4)
export const LAB_STORY = { lab: 'Larch Hill Ride Lab', lead: 'Tamsin Oduya', first: 'Tamsin', report: 'Unit 5 Report', rider: 'the test rider' };
// The disclaimers (spec B6, word for word).
export const HOP_NOTE = 'This lab studies published measurements of a bunny hop and of drop-off landings. It isn’t a guide to doing either. Don’t try a hop, a drop or a landing because of a number here.';
export const BIKE_NOTE = 'The study bikes’ suspension and tire details describe the research, not settings to copy.';
export const MODEL_NOTE = 'The stop time, the downslope landing and the center-of-mass heights are model values, not measurements.';
export const STUDY_NOTE = 'One rider (the bunny hop) and eight riders (the drops): what they measured, not what every rider does.';
export const FICTION_NOTE = 'The lab and its analyst are fictional; the data come from two published studies.';
export const DISCLAIMERS = [HOP_NOTE, BIKE_NOTE, MODEL_NOTE, STUDY_NOTE, FICTION_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'Two rigid bodies · no air drag · takeoff and landing at the same height · stop times are model values · g = 9.8 m/s²';

// Real context (the brief's verified facts, F#; spec A4). The universities and the ISBS proceedings are credited as the research, never as partners.
export const HOP_FACT = 'A bunny hop is “a jump (usually over an obstacle) performed by a mountain biker riding a bicycle in which there is no ramp or other means of launching the cyclist” (F1). In a 1995 study, one skilled rider, “21 years, 185 cm and 75 kg”, hopped a 33 cm high box (F1) on a “12.0 kg” mountain bike (F2), filmed side on and digitized. The airborne phase lasted 0.476 s, between a pre-jump phase of 0.578 s and a post-jump phase of 0.340 s (F3). The pair moved forward at an average 4.6 m/s, and the horizontal speed didn’t change through the hop (F4). The front wheel left 0.034 s before the rear, and both landed together (F5).';
export const TWO_BODY_FACT = 'The same study: “The early airborne data show the greater upward displacement of the 12.0 kg bike compared to a lesser downward displacement of the upper portion of the bike-rider system which had more mass” (F6). The authors concluded that “a downward movement of the upper body causes upward movement of the rest of the bike-rider system. This downward movement must be done prior to the vertical peak of the system’s center of gravity” (F7), and expected “transfer of momentum within an airborne system” to be “a key element” (F8, which they worded as a likelihood).';
export const DROP_FACT = 'In a 2015 study, eight riders (mean 76.6 kg) rode off a platform and landed on three force platforms from 29, 48 and 67 cm (F9, F10). The mean summed peak vertical forces were 5442, 6800 and 7878 N (F11), with the rear tire taking more than the front at every height (F12). That’s 6.1, 7.6 and 8.9 times the combined rider-and-bike weight of 884.8 N (F13).';
export const ABSORB_FACT = 'The drop study’s authors: forces are “absorbed through both the suspension system and the rider”, and “it is unknown how much” each took (F14).';
export const BIKE_FACT = 'The drop study’s test bike had 130 mm of suspension travel at each end (F15). It’s described once, as research detail.';
// Sources (spec A11) and the reference text (blueprint §2).
export const REFS = [
  ['F1–F8: P.J. Madigan & K.M. Barthels, “A two-dimensional kinematic analysis of a ‘bunny hop’ performed by a skilled mountain biker”, ISBS 1995', 'https://ojs.ub.uni-konstanz.de/cpa/article/view/2920'],
  ['F9–F15: K.C. Phillips, M.A. Kilgas & R.L. Jensen, “The influence of drop height on ground reaction forces in mountain biking”, ISBS 2015, pp. 1157–1160', 'https://ojs.ub.uni-konstanz.de/cpa/article/view/6619'],
  ['OpenStax College Physics 2e, Ch. 8: Linear Momentum and Collisions', 'https://openstax.org/books/college-physics-2e/pages/8-introduction-to-linear-momentum-and-collisions'],
  ['OpenStax §8.1 Linear Momentum and Force', 'https://openstax.org/books/college-physics-2e/pages/8-1-linear-momentum-and-force'],
  ['OpenStax §8.2 Impulse', 'https://openstax.org/books/college-physics-2e/pages/8-2-impulse'],
  ['OpenStax §8.3 Conservation of Momentum', 'https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum'],
  ['OpenStax §8.4 Elastic Collisions in One Dimension', 'https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension'],
  ['OpenStax §8.5 Inelastic Collisions in One Dimension', 'https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension'],
  ['OpenStax §8.6 Collisions of Point Masses in Two Dimensions', 'https://openstax.org/books/college-physics-2e/pages/8-6-collisions-of-point-masses-in-two-dimensions']
];
export const CAREERS = [
  ['Bioengineers and biomedical engineers', 'include “biomechanics engineers”; they “combine engineering principles with sciences to design and create equipment, devices, computer systems, and software.”', 'https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm'],
  ['Mechanical engineers', '“design, develop, build, and test mechanical and thermal sensors and devices.”', 'https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm']
];

// ---------------------------------------------------------------- the given values (A5)
export const MASS = { rider: 75, bike: 12 };              // the test rider (F1) and the bike (F2)
export const M = MASS.rider + MASS.bike;                   // 87 kg
export const VX = 4.6;                                     // forward speed (F4, rounded)
export const AIR = 0.48;                                   // airtime (F3's 0.476 s, rounded)
export const BOX = 0.33;                                   // the box (F1)
export const H = { rider: 1.00, bike: 0.45 };              // centers of mass above the ground (A9, fictional)
export const SHIFT = 0.30, TUCK = 0.25;                    // the body shifted back; the bike pulled closer (fictional)
export const STUDY = { W: 884.8, h: [0.29, 0.48, 0.67], peak: [5442.343, 6799.632, 7877.567], rear: [3358.254, 3867.732, 4424.670], front: [2084.089, 2931.900, 3452.896], riders: 8, mean: 76.6 };   // F9–F13
export const STOP = 0.12, STIFF = 0.06, TRI = 0.11;        // model stop times (A5): the stop, a stiffer stop, the triangle check
export const SLOPE = 25;                                   // the fictional downslope (A6)
export const PUSH = { F: 680, t: 0.30 };                   // the last push before takeoff (a model value)
export const CART = { u: 2.0, uWorked: 1.5 };              // the lab's bench test (fictional): the bike's speed after the pull
export const L1_PULL = 30;                                 // Lesson 1's pull on the carts, N·s
export const AIR_PULL = { vB: 5.0 };                       // the in-air pull: the bike's upward speed after it
export const TWO_D = { v0: vec(4.6, 1.0), bike: vec(5.6, -1.5) };   // the 2-D push (forward, up)
export const WORKED = { rider: 68, bike: 14, v: 5.2, J: 25, hR: 0.98 };   // the worked examples' "different pair"

const RAD = Math.PI / 180;
export const deg = r => r / RAD;
const sig3 = x => Number(x.toPrecision(3));

// ---------------------------------------------------------------- the formulas (one line each)
export const momentum = (m, v) => m * v;
export const dv = (J, m) => J / m;                          // Δv = J ÷ m
export const ke = (m, v) => 0.5 * m * v * v;
export const keOfP = (p, m) => p * p / (2 * m);
export const impulse = (F, t) => F * t;
export const avgForce = (dp, t) => dp / t;
export const triangleArea = (F, t) => 0.5 * F * t;
export const com = (pairs) => pairs.reduce((s, [m, y]) => s + m * y, 0) / pairs.reduce((s, [m]) => s + m, 0);   // [[mass, position]…]
export const comVel = com;                                  // the same weighted average, of velocities
export const recoil = (mR, mB, u) => -mB * u / mR;          // carts from rest: the rider's velocity, positive in the bike's direction
export const riderAfter = (mR, mB, vBefore, vBike) => ((mR + mB) * vBefore - mB * vBike) / mR;   // both moving together before
export const together = (p, m) => p / m;                   // a perfectly inelastic catch
// The velocity component into a downslope α below horizontal, for a touchdown vf forward and vd down (vec.dot with the slope's normal).
export function intoSlope(vf, vd, alpha) {
  const v = vec(vf, -vd), nUp = vec(Math.sin(alpha * RAD), Math.cos(alpha * RAD)), along = vec(Math.cos(alpha * RAD), -Math.sin(alpha * RAD));
  return { perp: -dot(v, nUp), along: dot(v, along), speed: mag(v), below: deg(Math.atan2(vd, vf)) };
}
// The tuck: the bike comes d closer to the body; the center of mass can't move (m_B Δy_B + m_R Δy_R = 0).
export const tuckSplit = (d, mR = MASS.rider, mB = MASS.bike) => ({ bike: d * mR / (mR + mB), body: d * mB / (mR + mB) });

// ---------------------------------------------------------------- the hop (A3)
export const HOP = (() => {
  const vUp = G * AIR / 2, h = { vUp, tPeak: timeToPeak(vUp, G), rise: peakHeight(vUp, G), dx: VX * AIR, pX: M * VX, pUp: M * vUp };
  h.angle = deg(Math.atan2(h.pUp, h.pX));
  return h;
})();
export const YCM = com([[MASS.rider, H.rider], [MASS.bike, H.bike]]);   // 0.924 m
export const TUCKED = tuckSplit(TUCK);                                   // bike 0.216 m up, body 0.0345 m down
export const WHEELS_PEAK = HOP.rise + TUCKED.bike;                       // 0.498 m

// ---------------------------------------------------------------- the drop study (A4, A5)
export const DROPS = (() => {
  const m = STUDY.W / G, v = STUDY.h.map(h => fallSpeed(h, G)), dp = v.map(x => m * x);
  return { m, v, dp, x: STUDY.peak.map(F => F / STUDY.W), tri: STUDY.peak.map((F, i) => dp[i] / (F / 2 - STUDY.W)) };
})();
export const SLOPE_48 = intoSlope(VX, DROPS.v[1], SLOPE);

// ---------------------------------------------------------------- rider and bike pushing on each other (A7, A8)
export const CART_PULL = { vR: recoil(MASS.rider, MASS.bike, CART.u) };
CART_PULL.ke = ke(MASS.bike, CART.u) + ke(MASS.rider, CART_PULL.vR);
export const PULL1 = { vB: dv(L1_PULL, MASS.bike), vR: -dv(L1_PULL, MASS.rider) };
PULL1.keB = ke(MASS.bike, PULL1.vB); PULL1.keR = ke(MASS.rider, PULL1.vR);

// ---------------------------------------------------------------- values a prompt shows, rounded as the student sees them (A7: keys come from the value shown)
export const SHOWN = (() => {
  const vUp = sig3(HOP.vUp), v48 = sig3(DROPS.v[1]), m = sig3(DROPS.m), dp = sig3(m * v48), perp = sig3(intoSlope(VX, v48, SLOPE).perp);
  return { vUp, pX: sig3(M * VX), pUp: sig3(M * vUp), v48, m, dp, perp, dpSlope: sig3(m * perp), rise: sig3(vUp * vUp / (2 * G)), peak48: Math.round(STUDY.peak[1]), peaks: STUDY.peak.map(Math.round) };
})();
// The in-air pull starts at the hop's own launch speed, as shown (2.35 m/s).
export const AIRP = (() => {
  const v0 = SHOWN.vUp, p = M * v0, vR = riderAfter(MASS.rider, MASS.bike, v0, AIR_PULL.vB), vC = together(p, M);
  return { v0, p, vB: AIR_PULL.vB, vR, keBefore: ke(MASS.bike, AIR_PULL.vB) + ke(MASS.rider, vR), vC, keAfter: ke(M, vC), keStart: ke(M, v0) };
})();
export const TWO_D_R = (() => {
  const r = vec(riderAfter(MASS.rider, MASS.bike, TWO_D.v0.x, TWO_D.bike.x), riderAfter(MASS.rider, MASS.bike, TWO_D.v0.y, TWO_D.bike.y));
  return { r, speed: mag(r), angle: deg(Math.atan2(r.y, r.x)) };
})();

// ---------------------------------------------------------------- the strobe's drawing (A5; for drawing only)
// The tuck's share over the flight: 0 at takeoff, all of it from 0.20 s (before the 0.24 s peak) to 0.30 s,
// back to 0 by 0.44 s, so both wheels land together (F5). Pose only; no answer reads it.
export const tuckShare = t => (t <= 0.04 ? 0 : t < 0.20 ? (t - 0.04) / 0.16 : t <= 0.30 ? 1 : t < 0.44 ? (0.44 - t) / 0.14 : 0);
export const comRise = t => HOP.vUp * t - 0.5 * G * t * t;
export const FRAMES = Array.from({ length: Math.round(AIR / 0.04) + 1 }, (_, i) => +(i * 0.04).toFixed(2));   // every 0.04 s

// ---------------------------------------------------------------- helpers
// “an 80 kg rider”, “an 18 kg bike”, “a 75 kg rider”: the article a number takes when it’s read aloud (eight…, eleven, eighteen).
export const an = n => (/^8|^1[18](?!\d)/.test(String(n).replace(/^[−-]/, '').trim()) ? 'an' : 'a');
export const An = n => an(n) === 'an' ? 'An' : 'A';
export const R = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return Object.is(v, -0) ? 0 : v; };
// Thousands from 10 000 up are grouped with a narrow no-break space (17 700), as students may type them.
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
// A number as shown in prompts: exact to four decimals as it is, otherwise three significant figures; − for minus.
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
// One decimal always (4.6, 5.0, 2.0), for given speeds and masses in prompts.
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
export const Q = (x, unit) => group(quantityText(x, unit));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A6, A10.1: the same rules)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
export const P_MO = [];      // [rider kg, bike kg, v]           p-mo-p: 324
for (const r of range(50, 90, 5)) for (const b of range(10, 16, 2)) for (const v of range(3.0, 7.0, 0.5)) P_MO.push([r, b, v]);
export const P_DROP = [];    // [h]                               p-im-drop: 13
for (const h of range(0.20, 0.80, 0.05)) P_DROP.push([h]);
export const P_FORCE = [];   // [m, v, t]                         p-im-force: 100
for (const m of range(80, 100, 5)) for (const v of range(2.0, 4.0, 0.5)) for (const t of [0.08, 0.10, 0.12, 0.15]) P_FORCE.push([m, v, t]);
export const P_RECOIL = [];  // [rider kg, bike kg, u]            p-co-recoil: 180
for (const r of range(50, 90, 5)) for (const b of range(10, 16, 2)) for (const u of range(1.0, 3.0, 0.5)) P_RECOIL.push([r, b, u]);
export const P_CM = [];      // [rider kg, rider COM m, bike kg]  p-cm-two: 180 (the bike's at 0.45 m)
for (const r of range(50, 90, 5)) for (const h of range(0.90, 1.10, 0.05)) for (const b of range(10, 16, 2)) P_CM.push([r, h, b]);

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-mo-p': [[70, 12, 5.0], [80, 14, 4.5], [65, 10, 6.0], [90, 16, 4.0]][i],
  'f-mo-j': [[36, 12], [28, 14], [30, 10], [42, 14]][i],
  'f-mo-ke': [[12, 3.0], [14, 2.5], [10, 3.0], [14, 3.0]][i],
  'f-im-force': [[90, 3.0, 0.10], [85, 2.4, 0.12], [95, 2.0, 0.08], [80, 3.5, 0.14]][i],
  'f-im-area': [[6000, 0.10], [5400, 0.10], [7000, 0.09], [4800, 0.15]][i],
  'f-im-slope': [[4.0, 3.0, 20], [5.0, 3.5, 25], [4.5, 3.2, 15], [5.5, 4.0, 30]][i],
  'f-co-recoil': [[75, 12, 2.5], [80, 16, 2.0], [50, 10, 3.0], [90, 18, 3.0]][i],
  'f-co-lost': [[15, 4.0, 60, 1.5], [12, 5.0, 60, 1.4], [16, 4.5, 64, 1.5], [14, 5.0, 70, 1.4]][i],
  'f-co-2d': [[75, 12, [4.0, 1.0], [5.0, -1.0]], [60, 12, [5.0, 1.2], [6.0, -1.0]], [80, 16, [4.5, 0.8], [6.0, -1.2]], [70, 14, [4.0, 1.5], [6.0, -1.5]]][i],
  'f-cm-two': [[70, 1.05, 12], [80, 0.95, 14], [60, 1.10, 10], [90, 0.95, 16]][i],
  'f-cm-vel': [[12, 5.0, 70, 1.2], [14, 4.0, 70, 1.8], [10, 5.5, 75, 1.4], [16, 4.5, 80, 1.2]][i],
  'f-cm-rise': [0.50, 0.44, 0.52, 0.40][i]
}));

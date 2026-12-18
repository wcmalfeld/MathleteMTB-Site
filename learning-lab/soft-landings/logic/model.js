// Soft Landings: the model (spec A5). Tabletop 3 is a fictional jump in
// Cinder Peak Terrain Park (a fictional park): a 20° kicker, a 6 m flat deck
// at lip height, a 30° landing slope dropping 4 m, then the flat run-out.
// The test skier (70 kg, plus 5 kg of skis and boots) leaves the lip at 8.0,
// 10.0 and 11.0 m/s and lands on the deck, on the landing slope and past it
// on the flat. Every number here is computed with the kit's kinematics and
// vector rules (lesson-kit/kinematics.js, vec.js) from the handful of given
// values below; nothing is typed in as an answer. g = 9.8 m/s². Pure; no DOM.

import { G, launch, airtime, touchdownOnLine, position, velocity, peakHeight, timeToPeak } from '../../lesson-kit/kinematics.js';
import { vec, dot, mag } from '../../lesson-kit/vec.js';
import { quantityText } from '../../lesson-kit/quantity.js';

export { G, launch, airtime, touchdownOnLine, position, velocity, peakHeight, timeToPeak, vec, dot, mag, quantityText };

// ---------------------------------------------------------------- the story (fictional; A4)
export const CREW = { park: 'Cinder Peak Terrain Park', resort: 'Cinder Peak', lead: 'Marlo Senn', first: 'Marlo', jump: 'Tabletop 3', report: 'Landing Report', skier: 'the crew’s test skier' };
// The disclaimers (spec B6, word for word).
export const SAFETY_NOTE = 'This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.';
export const EFH_NOTE = 'Equivalent fall height compares how hard landings are. The research values here describe specific jumps in specific studies; they aren’t a measure of what’s safe for you.';
export const FICTION_NOTE = 'Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump.';
export const MODEL_NOTE = 'The model treats the skier as a point, with no air drag and no snow friction, and replaces the landing’s real force with its average over 0.25 s, a classroom simplification. Real landings are messier.';
export const DISCLAIMERS = [SAFETY_NOTE, EFH_NOTE, FICTION_NOTE, MODEL_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'Point skier · no air drag · no snow friction · impact averaged over a classroom time · g = 9.8 m/s²';

// Real context (the brief's verified facts, F#; spec A4).
export const EFH_FACT = 'Engineers measure landings with equivalent fall height (EFH): “the kinetic energy associated with the landing velocity component perpendicular to the landing surface divided by mg” (F1), or “the distance h the jumper would need to fall vertically onto a horizontal surface to experience the same impulse” (F2). In symbols, h = Δv⊥²/(2g) (F3).';
export const DESIGN_FACT = 'Real jumps have been built to keep EFH low. A research team designed “a medium-sized constant EFH jump of about 14 m (horizontal) length, with a takeoff angle of 10° and a constant EFH of 0.5 m” (F4), on a parent slope of about 17°, with 30° taken as “the practical limit for the snowcat” (F5). It was built on the Antelao pitch at San Vito di Cadore, Italy, from about 100 m³ of snow (F6). Over 15 test runs, measured EFH ranged from 0.33 to 0.65 m for landing distances of 1.4 to 12.6 m (F7), on average 0.17 m from the prediction (F8). The design rationale is in Levy et al. (2015) (F16). Named places and studies are context: Mathlete isn’t affiliated with them.';
export const WHY_FACT = 'Why engineers care: the same paper cites a figure that a rider’s legs can absorb a normal component of “only 1.5 m” (F9), and reports EFH of 3–10 m in cases where severe spinal injuries resulted (F10).';
export const FORCE_FACT = 'Landing forces have been measured on snow. Ten freeskiers (body mass 72.5 ± 8.6 kg) wore pressure insoles (F12) on a big-air tabletop with “a distance of 14 m from the kicker to the knuckle” (F13) and just under 2 s of airtime (F14). Landing a 180 gave “1446 ± 367 N (2.04 ± 0.46 times body mass)”: “roughly twice the slopestyle skier’s body mass” (F11). A switch 180 gave about the same (F15).';
// Sources (spec A11).
export const REFS = [
  ['F1–F10: Petrone, Cognolato, McNeil & Hubbard, Designing, Building, Measuring and Testing a Constant Equivalent Fall Height Terrain Park Jump (arXiv:1611.04448)', 'https://arxiv.org/abs/1611.04448'],
  ['F11–F15: Löfquist & Björklund (2020), What Magnitude of Force is a Slopestyle Skier Exposed to When Landing a Big Air Jump?, Int J Exerc Sci 13(1)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909'],
  ['F16: Levy, Hubbard, McNeil & Swedberg (2015), A design rationale for safer terrain park jumps that limit equivalent fall height, Sports Engineering 18(4) (as cited in the F11 source)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909'],
  ['OpenStax College Physics 2e, Ch. 8: Linear Momentum and Collisions', 'https://openstax.org/books/college-physics-2e/pages/8-introduction-to-linear-momentum-and-collisions'],
  // A11: the chapter's section links (review 2, N3; each checked 2026-12-17)
  ['OpenStax College Physics 2e, 8.1 Linear Momentum and Force', 'https://openstax.org/books/college-physics-2e/pages/8-1-linear-momentum-and-force'],
  ['OpenStax College Physics 2e, 8.2 Impulse', 'https://openstax.org/books/college-physics-2e/pages/8-2-impulse'],
  ['OpenStax College Physics 2e, 8.3 Conservation of Momentum', 'https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum'],
  ['OpenStax College Physics 2e, 8.4 Elastic Collisions in One Dimension', 'https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension'],
  ['OpenStax College Physics 2e, 8.5 Inelastic Collisions in One Dimension', 'https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension'],
  ['OpenStax College Physics 2e, 8.6 Collisions of Point Masses in Two Dimensions', 'https://openstax.org/books/college-physics-2e/pages/8-6-collisions-of-point-masses-in-two-dimensions']
];

// ---------------------------------------------------------------- the given values (A5)
export const MASS = { body: 70, gear: 5 };
export const M = MASS.body + MASS.gear;                     // 75 kg
export const TAKEOFF_DEG = 20;
export const DECK = 6, SLOPE_DEG = 30, DROP = 4;            // the deck's length; the landing slope's angle and drop (m, °)
export const DT = 0.25;                                     // the modelled impact time (s), labelled simplified (A4)
export const DESIGN_EFH = 0.5;                              // the research jump's constant EFH (F4)
export const LEGS_EFH = 1.5;                                // the cited figure (F9)
export const SPEEDS = { A: 8, B: 10, C: 11 };               // the three test runs' takeoff speeds (m/s)
const RAD = Math.PI / 180, DEG = r => r / RAD;
export const SLOPE_END = DECK + DROP / Math.tan(SLOPE_DEG * RAD);   // ≈ 12.93 m, where the landing meets the flat
const LAND_M = -Math.tan(SLOPE_DEG * RAD);                          // the landing line: y = LAND_M (x − DECK)
export const WEIGHT = M * G;                                        // 735 N

// The ground (x across from the lip, y up from it): deck, landing slope, flat.
export const groundY = x => (x <= DECK ? 0 : x <= SLOPE_END ? LAND_M * (x - DECK) : -DROP);
// One test run, from its takeoff speed: where it lands and how hard (A1–A4).
export function run(v0) {
  const L = launch(v0, TAKEOFF_DEG);
  let zone, t;
  const tDeck = airtime(L.vy, G, 0);
  if (L.vx * tDeck <= DECK) { zone = 'deck'; t = tDeck; }
  else {
    const s = touchdownOnLine(L.vx, L.vy, G, LAND_M, DECK);
    if (s && s.x <= SLOPE_END) { zone = 'slope'; t = s.t; } else { zone = 'flat'; t = airtime(L.vy, G, -DROP); }
  }
  const p = position(L.vx, L.vy, t), v = vec(velocity(L.vx, L.vy, t).x, velocity(L.vx, L.vy, t).y);
  const a = zone === 'slope' ? SLOPE_DEG : 0;                       // the surface's angle below horizontal
  const n = vec(Math.sin(a * RAD), Math.cos(a * RAD)), along = vec(Math.cos(a * RAD), -Math.sin(a * RAD));
  const vPerp = -dot(v, n), vPar = dot(v, along), efh = vPerp * vPerp / (2 * G), J = M * vPerp, Fnet = J / DT, Fsnow = Fnet + WEIGHT * Math.cos(a * RAD);
  return { v0, vx: L.vx, vy: L.vy, zone, surface: a, t, x: p.x, y: p.y, v, speed: mag(v), below: DEG(Math.atan2(-v.y, v.x)), vPerp, vPar, efh, J, Fnet, Fsnow, ratio: Fsnow / WEIGHT, peak: peakHeight(L.vy), tPeak: timeToPeak(L.vy) };
}
export const RUNS = { A: run(SPEEDS.A), B: run(SPEEDS.B), C: run(SPEEDS.C) };
// Where the zones change (bisection on the model).
const edge = (lo, hi, test) => { for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (test(run(mid))) hi = mid; else lo = mid; } return hi; };
export const V_DECK_END = edge(7, 11, r => r.zone !== 'deck');     // ≈ 9.56 m/s
export const V_SLOPE_END = edge(9.6, 13, r => r.zone === 'flat');  // ≈ 10.32 m/s
export const EFH_BEFORE = run(V_SLOPE_END - 1e-6).efh, EFH_AFTER = run(V_SLOPE_END + 1e-6).efh;   // ≈ 0.59 m, 4.64 m

// ---------------------------------------------------------------- the run-out bump (A6; positive forward)
export const SLED = 25;
export const BUMP = { v: 2.4, v1After: 1.2, push: 3.0, north: 3.0 };
export const momentum = (m, v) => m * v;
export const ke = (m, v) => 0.5 * m * v * v;
export const efh = vPerp => vPerp * vPerp / (2 * G);
export const together = (m1, v1, m2, v2 = 0) => (m1 * v1 + m2 * v2) / (m1 + m2);
// The sticky bump: they move together.
export const STICK = (() => { const p = momentum(M, BUMP.v), v = together(M, BUMP.v, SLED), before = ke(M, BUMP.v), after = ke(M + SLED, v); return { p, v, before, after, lost: before - after }; })();
// The springy bumper: the skier carries on at 1.2 m/s; the sled takes the rest (idealized as elastic).
export const SPRING = (() => { const v2 = (momentum(M, BUMP.v) - momentum(M, BUMP.v1After)) / SLED; return { v1: BUMP.v1After, v2, after: ke(M, BUMP.v1After) + ke(SLED, v2) }; })();
// The elastic formulas for any masses (the bump table).
export const elastic = (m1, v1, m2) => ({ v1: (m1 - m2) / (m1 + m2) * v1, v2: 2 * m1 / (m1 + m2) * v1 });
// The push-off: from rest, the skier shoves the sled forward.
export const RECOIL = -(SLED * BUMP.push) / M;
// The 2-D bump: the skier east, the sled north; they move together.
export const TWO_D = (() => { const vx = M * BUMP.v / (M + SLED), vy = SLED * BUMP.north / (M + SLED); return { vx, vy, speed: Math.hypot(vx, vy), deg: DEG(Math.atan2(vy, vx)) }; })();

// ---------------------------------------------------------------- the center of mass (Lesson 4)
export const COM = { body: 1.0, tuck: 0.7, gear: 0.1, sledX: 4.0 };
export const com = (m1, x1, m2, x2) => (m1 * x1 + m2 * x2) / (m1 + m2);
export const COM_STAND = com(MASS.body, COM.body, MASS.gear, COM.gear);   // 0.94 m
export const COM_TUCK = com(MASS.body, COM.tuck, MASS.gear, COM.gear);    // 0.66 m
export const COM_LINE = com(M, 0, SLED, COM.sledX);                       // 1.0 m from the skier

// ---------------------------------------------------------------- helpers
const sig3 = x => Number(x.toPrecision(3));
// Values a prompt shows from the model, rounded as the student sees them (A7: keys come from the value shown).
export const SHOWN = {
  A_vy: sig3(-RUNS.A.v.y), B_speed: sig3(RUNS.B.speed), B_below: sig3(RUNS.B.below), B_perp: sig3(RUNS.B.vPerp),
  C_vy: sig3(-RUNS.C.v.y), C_peak: sig3(RUNS.C.peak), B_efh: sig3(RUNS.B.efh), C_efh: sig3(RUNS.C.efh), B_vy: sig3(RUNS.B.vy)
};
export const R = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return Object.is(v, -0) ? 0 : v; };
// A number as shown in prompts: exact to four decimals as it is, otherwise three significant figures
// (1470, not toPrecision's 1.47e+3, from 1000 up); − for minus.
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return (e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−'); };
export const Q = (x, unit) => quantityText(x, unit);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A6, A10.1: the same rules)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
export const P_MO = [];      // [m, v]
for (const m of range(50, 90, 5)) for (const v of range(4, 14, 1)) P_MO.push([m, v]);
export const P_EFH = range(1, 10, 0.5);   // v⊥
export const P_FORCE = [];   // [m, v⊥, Δt]
for (const m of range(50, 90, 10)) for (const vp of range(1, 5, 1)) for (const t of [0.1, 0.2, 0.25, 0.4]) P_FORCE.push([m, vp, t]);
export const P_STICK = [];   // [m1, v1, m2]
for (const m1 of range(50, 90, 10)) for (const v1 of range(1, 4, 0.5)) for (const m2 of [10, 15, 20, 25, 30]) P_STICK.push([m1, v1, m2]);
export const P_COM = [];     // [m1, h1, m2]
for (const m1 of range(50, 90, 10)) for (const h1 of range(0.8, 1.1, 0.1)) for (const m2 of [4, 5, 6, 8]) P_COM.push([m1, h1, m2]);

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-mo-p': [[70, 9], [60, 11], [80, 7.5], [65, 12]][i],
  'f-mo-j': [[200, 0.6], [250, 0.52], [400, 0.35], [150, 0.8]][i],
  'f-mo-ke': [[55, 8], [65, 6], [85, 4], [45, 10]][i],
  'f-im-efh': [[3.5], [4], [2.5], [4.5]][i],
  'f-im-force': [[240, 0.32], [180, 0.2], [330, 0.4], [270, 0.45]][i],
  'f-im-area': [[1400, 0.2], [1800, 0.25], [1000, 0.3], [2200, 0.15]][i],
  'f-co-stick': [[80, 2.5, 20], [60, 3, 15], [70, 2, 30], [90, 2, 30]][i],
  'f-co-lost': [[60, 2, 20], [80, 1.5, 40], [50, 3, 25], [70, 2, 35]][i],
  'f-co-2d': [[60, 2.5, 20, 6], [75, 2, 25, 6], [80, 1.5, 20, 6], [50, 3, 25, 2]][i],
  'f-cm-two': [[60, 1.0, 6], [80, 0.9, 5], [50, 1.1, 4], [70, 0.8, 8]][i],
  'f-cm-vel': [[60, 3.5, 40], [90, 2.4, 10], [50, 4, 30], [75, 3.2, 45]][i],
  'f-cm-peak': [[9], [11], [12], [8.5]][i]
}));

// Wheel Bench: the one model every lesson, interactive and question uses (spec
// A5). Kettle Gap Cycles, Ari Lindqvist, the two wheels, their 32 holes, the
// customer's rollout, the loop, the shop wall, the work-stand point P, the
// ledge and the sidewall graphic are fictional; the rim sizes (622 and 584 mm)
// come from Michelin and Park Tool, and the 2,326 mm chart value from Garmin's
// Edge 830 manual (brief F1–F3). Every answer below is computed here with the
// kit's exact fractions and its circle rules (lesson-kit/frac.js, circles.js,
// triangles.js, polygons.js); multiples of π stay exact ({ coef, value }) and
// only the final rounding uses floating point. Nothing is typed in twice.
// Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { hypotenuse, surdText } from '../../lesson-kit/triangles.js';
import { regularInterior } from '../../lesson-kit/polygons.js';
import { piMultiple, circumference, arcLength, circleArea, sectorArea, annulusArea, piText, diameterFrom, radiusFrom, turnAngle,
  gapAngle, arcBetween, inscribedAt, oppositeInscribed, chordsAngle, secantsAngle, tangentsCentral, tangentLength, chordPiece, secantTangent, edgeReach } from '../../lesson-kit/circles.js';

export { Frac, show, hypotenuse, surdText, regularInterior, piMultiple, circumference, arcLength, circleArea, sectorArea, annulusArea, piText, diameterFrom, radiusFrom, turnAngle,
  gapAngle, arcBetween, inscribedAt, oppositeInscribed, chordsAngle, secantsAngle, tangentsCentral, tangentLength, chordPiece, secantTangent, edgeReach };
export const q = (x, d) => (d !== undefined ? new Frac(x, d) : x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: thousands with commas, a minus sign is "−".
export const S = x => {
  const t = show(q(x)).replace(/^-/, '−');
  if (t.includes('/')) return t;
  const [i, d] = t.replace('−', '').split('.'), w = i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : i;
  return (t.startsWith('−') ? '−' : '') + w + (d ? '.' + d : '');
};
// Rounding to a place: d = 1 → tenths, 0 → whole, −1 → tens. The result is a plain number.
export const rd = (v, d = 0) => { const p = 10 ** d; return Math.round(Number(v) * p) / p; };
// A rounded number written the lab's way, keeping a trailing zero at its place (2,318.5; 4,637.0).
export const R = (v, d = 0) => { const x = rd(v, d), t = d > 0 ? x.toFixed(d) : String(x); const [i, f] = t.split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
export const PT = P => piText(P).replace(/^(−?)(\d{4,})/, (m, s, d) => s + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));   // "738π", "1,361.61π" (display only; typed answers use piText)
export const PI_314 = 3.14;

// ---------------------------------------------------------------- disclaimers (brief §10, spec A4, B6), word for word
export const FICTION_NOTE = 'The bike shop, its wheels, the loop and the ledge are fictional. The rim sizes (622 mm and 584 mm) and the speed-sensor chart value come from published tire and device guides, named on the Sources card.';
export const TIRES_NOTE = 'Real tires vary in size by model, rim and pressure, so a chart value is approximate. A rollout measures your own wheel.';
export const RIDING_NOTE = 'This lab is about circles, not riding: it gives no advice on wheel size, tire choice or pressure, or on how to ride over obstacles.';
export const LEDGE_NOTE = 'The ledge is a geometry case, a perfect square step, not a trail feature.';
export const AFFILIATION_NOTE = 'Real organizations and products are named as context only; none is affiliated with Mathlete.';
export const DISCLAIMERS = [FICTION_NOTE, TIRES_NOTE, RIDING_NOTE, LEDGE_NOTE, AFFILIATION_NOTE];
export const HOLES_NOTE = 'The 32 spoke holes are this fictional wheel’s count, a teaching value, and they’re drawn on the rim’s 622 mm circle; real holes sit on a slightly smaller circle.';
export const TIRE_NOTE = 'The model treats the tire as a perfect circle whose height equals its labelled width: a 2.3 in tire is 58.42 mm, rounded here to 58 mm.';

// ---------------------------------------------------------------- what's real (A4, from the brief)
export const RIM_FACT = '“A 700c road tire and a 29-inch mountain bike tire share the same 622mm bead seat diameter.” In an ETRTO size such as 23-622, the three-digit number “relates to the rim’s seat diameter”, and “29 inches is the overall diameter including the tire.” (Michelin)';
export const CODE_FACT = '“The inch size does not refer to the bead seat diameter or measurement.” It is “simply a code of the vaguely approximate outside tire diameter”. “The larger number is always the bead seat diameter”, and the size table lists 27.5″ or 650B as 584 and 700c as 622. (Park Tool)';
export const SENSOR_FACT = '“Your speed sensor automatically detects your wheel size. If necessary, you can manually enter your wheel circumference in the speed sensor settings.” “You can also measure the circumference of your wheel.” One maker’s chart lists 29 × 2.1 = 2,288 mm, 29 × 2.2 = 2,298 mm and 29 × 2.3 = 2,326 mm. (Garmin, Edge 830 manual)';
export const CURVE_FACT = '“29in wheels provide more stability because they can roll over obstacles easier …” “The main reason that bigger hoops roll more evenly is the angle of curve.” (BikeRadar)';
export const CAREERS = 'Careers: Bicycle Repairers “Repair and service bicycles”; reported job titles include Bicycle Mechanic, Bicycle Service Technician and Bike Mechanic (O*NET 49-3091.00). Mechanical Engineers “Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment” (O*NET 17-2141.00).';
export const REFS = [
  ['Michelin, Bike Tire Sizes explained: our complete guide', 'https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes'],
  ['Park Tool, Tire, Wheel and Inner Tube Fit Standards', 'https://www.parktool.com/en-us/blog/repair-help/tire-wheel-and-inner-tube-fit-standards'],
  ['Garmin, Edge 830 Owner’s Manual: Wheel Size and Circumference', 'https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html'],
  ['BikeRadar, What are 29in mountain bike wheels?', 'https://www.bikeradar.com/advice/buyers-guides/what-is-a-29er'],
  ['O*NET 49-3091.00, Bicycle Repairers', 'https://www.onetonline.org/link/summary/49-3091.00'],
  ['O*NET 17-2141.00, Mechanical Engineers', 'https://www.onetonline.org/link/summary/17-2141.00']
];

// ---------------------------------------------------------------- the shop and the two wheels (A1, A5)
export const SHOP = { name: 'Kettle Gap Cycles', mechanic: 'Ari Lindqvist', card: 'Know Your Wheel' };
export const TIRE = 58;                                       // a 2.3 in tire: 2.3 × 25.4 = 58.42 mm → 58 (A1)
export const TIRE_IN = 2.3, MM_PER_IN = 25.4;
const wheel = (id, name, rim) => {
  const d = rim + 2 * TIRE, r = d / 2;
  return { id, name, rim, d, r, C: circumference(d), rimC: circumference(rim), rcm: q(d).div(20), rimRcm: q(rim).div(20) };
};
export const W29 = wheel('29', 'the 29er', 622), W27 = wheel('27', 'the 27.5', 584);   // rims: Michelin (F1), Park Tool (F2)
export const WHEELS = { 29: W29, 27: W27 };
W29.disc = circleArea(W29.rcm); W29.rimDisc = circleArea(W29.rimRcm); W29.band = annulusArea(W29.rcm, W29.rimRcm);
W27.disc = circleArea(W27.rcm); W27.rimDisc = circleArea(W27.rimRcm); W27.band = annulusArea(W27.rcm, W27.rimRcm);
export const CHART = 2326;                                    // 29 × 2.3 (F3)
export const CHART_ROWS = [['29 × 2.1', 2288], ['29 × 2.2', 2298], ['29 × 2.3', 2326]];
export const CHART_DIFF = CHART - W29.C.value;                // ≈ 7.5 mm, 0.3%
export const ROLLOUT = 2262;                                  // the customer's 29er (fictional)
export const ROLL = { d: rd(diameterFrom(ROLLOUT)), r: rd(radiusFrom(ROLLOUT)) };
ROLL.tire = (ROLL.d - W29.rim) / 2;
export const LOOP_KM = 4.8, MM_PER_KM = 1000000, MM_PER_M = 1000;
export const SENSOR_TURNS = 1500, SETTING = rd(W27.C.value);  // 2,199 mm: the 27.5's circumference, set on the wrong bike
// The 32 spoke holes (A4, A5): numbered 0–31 clockwise from the top, on the 622 mm circle.
export const HOLES = 32, GAP = gapAngle(HOLES), GAP_LEN = arcLength(W29.rim, GAP);
export const TRIANGLE = [0, 8, 20], QUAD = [0, 6, 14, 24], OCTAGON = [0, 4, 8, 12, 16, 20, 24, 28];
// Tangents: the work-stand point P, 370 mm from the 27.5's hub (fictional).
export const P_DIST = 370, PA = P_DIST - W27.r, PB = P_DIST + W27.r;
export const LEDGE = 100;                                     // a square step, mm (A6)
export const reach = (w, h = LEDGE) => edgeReach(w.r, h);
export const GRAPHIC_DEG = 90;                                // the sidewall graphic: a quarter of the band

// ---------------------------------------------------------------- practice spaces (A6 item 9; spec A10 table)
// A rounded answer must sit clear of a half-way point (more than 0.05 of a step away), so π forms and decimals agree.
export const safe = (x, d = 0) => { const s = Number(x) * 10 ** d; return Math.abs(s - Math.floor(s) - 0.5) > 0.05; };
export const PRACTICE_COUNT = 24;
export const CF_DIAMETERS = []; for (let d = 500; d <= 800; d += 10) if (safe(circumference(d).value)) CF_DIAMETERS.push(d);
export const CF_ROLLOUTS = []; for (let C = 1700; C <= 2450; C += 25) if (safe(radiusFrom(C))) CF_ROLLOUTS.push(C);
export const AL_ARCS = []; for (const d of [600, 622, 700, 740]) for (const t of [30, 45, 60, 90, 120, 135, 150, 270]) if (safe(arcLength(d, t).value)) AL_ARCS.push({ d, t });
export const AL_GAPS = []; for (const n of [24, 32, 36]) for (let k = 1; k <= 8; k++) AL_GAPS.push({ n, k });
export const CA_ARCS = []; for (let a = 30; a <= 300; a += 10) CA_ARCS.push(a);
export const CA_QUADS = []; for (let a = 58; a <= 124; a += 2) if (a !== 90) CA_QUADS.push(a);
export const AR_RADII = []; for (let r = 5; r <= 40; r++) if (safe(circleArea(r).value)) AR_RADII.push(r);
export const AR_SECTORS = []; for (const r of [10, 12, 15, 20, 24, 30]) for (const t of [30, 45, 60, 90, 120, 135]) if (safe(sectorArea(r, t).value, 1)) AR_SECTORS.push({ r, t });
export const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
export const TS_TANGENTS = []; for (const [a, b, c] of TRIPLES) for (const k of [10, 15, 20, 30]) for (const swap of [false, true]) TS_TANGENTS.push({ r: (swap ? b : a) * k, d: c * k });
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);          // the kit's trap tolerance (validate.js)
export const apart = (a, b) => Math.abs(a - b) > TT(b) && Math.abs(a - b) > TT(a);
export const TS_CHORDS = [];
for (let a = 2; a <= 12; a++) for (let b = a; b <= 12; b++) for (let c = 2; c <= 12; c++) {
  if (c === a || c === b) continue;
  const x = chordPiece(a, b, c);
  if (x.d !== 1 || x.n > 24) continue;
  if ([Number(chordPiece(b, c, a)), a + b - c].every(t => apart(t, x.n))) TS_CHORDS.push({ a, b, c });
}
// Sheet n of a list: a fixed spread so neighbouring sheets differ (an odd step coprime with the list's length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };
function gcd(a, b) { return b ? gcd(b, a % b) : a; }

// ---------------------------------------------------------------- the final, rounds A–D (spec A10)
export const ROUNDS = [
  { id: 'A', d: 650, C: 684, roll: [2100, 900], arc: [640, 135], gap: [36, 7], turn: [2400, 1000], cen: [32, 10], insArc: 132, quad: 103, circ: 23, sec: [18, 60], ann: [25, 19], tan: [210, 350], tanAng: 64, chord: [6, 10, 4] },
  { id: 'B', d: 680, C: 652, roll: [2250, 800], arc: [648, 150], gap: [24, 5], turn: [2000, 1100], cen: [24, 10], insArc: 154, quad: 77, circ: 29, sec: [24, 45], ann: [30, 22], tan: [360, 390], tanAng: 52, chord: [8, 9, 6] },
  { id: 'C', d: 720, C: 748, roll: [2000, 1200], arc: [600, 270], gap: [32, 9], turn: [1800, 300], cen: [36, 7], insArc: 94, quad: 121, circ: 33, sec: [12, 140], ann: [33, 28], tan: [240, 510], tanAng: 48, chord: [4, 15, 6] },
  { id: 'D', d: 760, C: 604, roll: [2300, 600], arc: [720, 75], gap: [24, 7], turn: [2250, 1500], cen: [32, 14], insArc: 172, quad: 69, circ: 17, sec: [30, 30], ann: [28, 23], tan: [280, 350], tanAng: 38, chord: [7, 12, 4] }
];

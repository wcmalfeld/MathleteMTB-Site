// Wayfinder: the one model every lesson, interactive and question uses
// (spec A5). The Basin Loop is a fictional trail network; its sign shapes and
// off-road sizes follow the U.S. sign manual, the MUTCD (brief F1–F7), and
// its trapezoid signs, map board, markers, loop and kiosk are the lesson's
// own classroom numbers (A3, A5, A6). Every answer below is computed here
// with the kit's exact fractions, roots and polygon facts (lesson-kit/
// frac.js, triangles.js, polygons.js); nothing is typed in twice. No
// trigonometry: the octagon's side comes from a 45-45-90 corner, the hexagon's
// apothem from a 30-60-90 triangle, and every other apothem is a given
// measurement (APOTHEMS). Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { sqrtExact, surdText, isWhole, hypotenuse } from '../../lesson-kit/triangles.js';
import { interiorSum, regularInterior, regularExterior, sidesFromExterior, sidesFromInterior, sidesFromSum, midpoint, dist2, isParallel, quadName, fourthVertex, regularArea } from '../../lesson-kit/polygons.js';
import { slopeBetween } from '../../lesson-kit/line.js';

export { Frac, show, sqrtExact, surdText, isWhole, hypotenuse, interiorSum, regularInterior, regularExterior, sidesFromExterior, sidesFromInterior, sidesFromSum, midpoint, dist2, isParallel, quadName, fourthVertex, regularArea, slopeBetween };
const q = x => (x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: exact fractions as decimals when they end, a minus sign is "−".
export const S = x => show(q(x)).replace(/^-/, '−');
export const r2 = v => Math.round(Number(v) * 100) / 100;               // nearest hundredth
// "a" or "an" before a generated word or number, by its sound: an 8, an 11, an 18, an 80°, an octagon; a 6, a 120°, a hexagon.
export const an = x => { const t = String(x).trim(), d = t.match(/^\d+/); if (d) return /^8/.test(d[0]) || (/^1[18]/.test(d[0]) && d[0].length % 3 === 2) ? 'an' : 'a'; return /^[aeiou]/i.test(t) && !/^(uni|use|eu|one)/i.test(t) ? 'an' : 'a'; };
export const An = x => (an(x) === 'an' ? 'An' : 'A');
// A root, exact and to two decimals: "6√13 ≈ 21.63", or just "60".
export const RT = s => (isWhole(s) || s.rad === 1 ? S(s.coef) : `${surdText(s)} ≈ ${r2(s.value).toFixed(2)}`);
export const val = s => (s instanceof Frac ? Number(s) : typeof s === 'object' && s && 'value' in s ? s.value : Number(s));
export const pt = p => `(${p.map(v => S(v)).join(', ')})`;
// a + b√2 (the octagon's numbers): exact text and its value.
const ab = (a, b) => ({ a, b, value: a + b * Math.SQRT2, text: b < 0 ? `${a} − ${S(-b)}√2` : a === 0 ? `${S(b)}√2` : a > 0 ? `${a} + ${S(b)}√2` : `${S(b)}√2 − ${S(-a)}` });
export const AB = (x) => `${x.text} ≈ ${r2(x.value).toFixed(2)}`;

// ---------------------------------------------------------------- disclaimers (brief §10, spec A4, B6), word for word
export const FICTION_NOTE = 'The Basin Loop network, its signs and its map are fictional, a classroom example. Sign shapes and sizes follow the U.S. sign manual (MUTCD); the network’s own arrow and slash markers, the map and the trapezoid dimensions are the lesson’s designs, not standard signs.';
export const GUIDANCE_NOTE = 'This isn’t sign-design or trail-management guidance. Real trail signs are chosen and placed by the land manager under the MUTCD and their agency’s own standards.';
export const RATING_NOTE = 'Difficulty ratings are relative: IMBA says trails are rated against other trails in the region, and rating is not 100 percent objective. A symbol tells you how a trail compares locally, not whether it’s right for you.';
export const AFFILIATION_NOTE = 'Mathlete isn’t affiliated with FHWA, IMBA or any land agency.';
export const DISCLAIMERS = [FICTION_NOTE, GUIDANCE_NOTE, RATING_NOTE, AFFILIATION_NOTE];
export const CLASSROOM_NOTE = 'Trapezoid and map-board sizes are classroom numbers, not MUTCD sizes.';
export const TRAPEZOID_NOTE = 'In this lab a trapezoid has exactly one pair of parallel sides, so a parallelogram is not a trapezoid. (Some books say “at least one pair”.)';

// ---------------------------------------------------------------- what's real (A4, from the brief)
export const SIGN_FACTS = 'Real signs speak in shapes. The U.S. sign manual (the MUTCD, from FHWA) reserves the octagon for STOP, the downward-pointing equilateral triangle for YIELD, the diamond for warnings, the rectangle (including the square) for regulatory, guide and warning signs, and the trapezoid, “isosceles or right-angled”, for recreational and cultural interest area guide signs. Bicycle signs follow the same shapes; off the road, STOP is at least 18 × 18 in, YIELD 18 × 18 × 18 in, the trail-crossing warning 18 × 18 in and its plaque 18 × 12 in. A warning diamond is a square with one diagonal vertical.';
export const PLACEMENT_FACTS = 'On a shared-use path, the MUTCD’s guidance is that no part of a sign should be less than 2 ft from the path’s edge; a sign that hangs over the path should leave at least 8 ft of clearance above it across its whole width; and a post-mounted sign’s bottom should be at least 4 ft up.';
export const SYMBOL_FACTS = 'IMBA’s Trail Difficulty Rating System, adapted from the trail marking used at ski areas, uses symbols including the green circle, the blue square and the black diamond; trail length should be posted with the symbol. A public land agency, the Minnesota DNR, uses the same three shapes on its off-highway vehicle trails.';
export const CAREERS = 'Careers: traffic technicians “study factors affecting traffic conditions, such as lighting or sign and marking visibility” (O*NET). Graphic designers “design layouts” (U.S. Bureau of Labor Statistics). Civil engineers plan and design infrastructure (BLS).';
export const REFS = [
  ['MUTCD 11th Edition, Chapter 2A, Table 2A-1 “Use of Sign Shapes” (FHWA)', 'https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2a.pdf'],
  ['MUTCD 11th Edition, Part 9: bicycle facilities, Table 9A-1 and sign placement (FHWA)', 'https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part9.pdf'],
  ['MUTCD 2009 Edition, Section 2C.03: warning signs are diamond-shaped (FHWA)', 'https://mutcd.fhwa.dot.gov/htm/2009/part2/part2c.htm'],
  ['MUTCD 11th Edition, Chapter 2B, Table 2B-1 (FHWA)', 'https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2b.pdf'],
  ['IMBA Canada, Trail Difficulty Rating System', 'https://imbacanada.com/trail-difficulty-rating-system/'],
  ['IMBA Canada, Trail Rating Guidelines', 'https://imbacanada.com/trail-rating-guidelines/'],
  ['Minnesota DNR, Skill level and trail difficulty', 'https://dnr.state.mn.us/ohv/difficulty.html'],
  ['O*NET 53-6041.00, Traffic Technicians', 'https://www.onetonline.org/link/summary/53-6041.00'],
  ['BLS Occupational Outlook Handbook: Graphic Designers', 'https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm'],
  ['BLS Occupational Outlook Handbook: Civil Engineers', 'https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm']
];

// ---------------------------------------------------------------- the network (A4, A5)
export const NETWORK = { name: 'Basin Loop', group: 'Basin Loop trail association', schedule: 'Basin Loop sign schedule' };
// The sign set (A5). Sizes in inches. Shapes F1; off-road sizes F3; the trapezoids and map board are classroom numbers (A3).
export const SIGNS = {
  stop: { name: 'STOP', shape: 'regular octagon', width: 18, src: 'F1, F3, A1' },
  yield: { name: 'YIELD', shape: 'equilateral triangle, point down', side: 18, src: 'F1, F3' },
  diamond: { name: 'Trail Crossing warning', shape: 'square, one diagonal vertical (the “diamond”)', side: 18, src: 'F3, F4, A2' },
  plaque: { name: 'Trail Crossing plaque', shape: 'rectangle', w: 18, h: 12, src: 'F3' },
  isoTrap: { name: 'Recreation guide sign, isosceles', shape: 'isosceles trapezoid', bottom: 30, top: 18, height: 6, src: 'F1, A3 (classroom)' },
  rightTrap: { name: 'Recreation guide sign, right-angled', shape: 'right trapezoid', bottom: 30, top: 24, height: 6, src: 'F1, A3 (classroom)' },
  board: { name: 'Trailhead map board', shape: 'rectangle', w: 48, h: 36, src: 'A3 (classroom)' }
};
export const POST = { lateral: 2, bottom: 4 };                          // ft (F6, F7, A7)

// ---------------------------------------------------------------- the STOP octagon (A5)
// Cut four right-isosceles corners (legs x) from an 18 in square: the cut edge is x√2, the octagon's side, so 2x + x√2 = 18.
const W = SIGNS.stop.width;
export const OCT = {
  width: W,
  corner: ab(18, -9),                // x = 18/(2 + √2) = 18 − 9√2
  side: ab(-18, 18),                 // s = x√2 = 18√2 − 18
  perimeter: ab(-144, 144),          // 8s
  apothem: W / 2,                    // half the width
  area: ab(-648, 648),               // ½ · 8s · 9 = 648√2 − 648
  interior: regularInterior(8), exterior: regularExterior(8), central: regularExterior(8), sum: interiorSum(8)
};
// Checks of the octagon's numbers, both ways (the tests repeat them): the side equals the flat 18 − 2x, and the area = 324 − 4 · ½x².
export const octFlat = x => W - 2 * x;
export const octCut = x => x * Math.SQRT2;
export const octAreaByCorners = x => W * W - 2 * x * x;
// The YIELD triangle: 18 in sides, height 9√3 (30-60-90), area 81√3.
export const YIELD = { side: 18, height: sqrtExact(243), area: sqrtExact(81 * 81 * 3) };
// The warning diamond: an 18 in square; diagonals 18√2; area 324; on its point, the lowest point 4 ft up (F7): top 4 + 1.5√2 ft.
export const DIAMOND = { side: 18, diag: hypotenuse(18, 18), area: 324, top: ab(POST.bottom, 1.5) };
// The diamond turned 15° (Lesson 3's tester): its height isn't a special-triangle value, so it's given as read from the drawing (in), never computed (B8).
export const DRAWN = { diamond15: 22.05 };
// The plaque and the map board: diagonals.
export const PLAQUE = { diag: hypotenuse(18, 12) };
export const BOARD = { diag: hypotenuse(48, 36), half: hypotenuse(48, 36).coef.div(2) };
// The isosceles trapezoid (bottom 30, top 18, height 6): overhang 6, legs 6√2, base angles 45°, midsegment 24, area 144, diagonals 6√17.
const T = SIGNS.isoTrap, over = (T.bottom - T.top) / 2;
export const TRAP = { overhang: over, leg: hypotenuse(over, T.height), base: 45, top: 135, mid: q(T.bottom + T.top).div(2), area: q(T.bottom + T.top).div(2).mul(T.height), diag: hypotenuse(over + T.top, T.height), wrongDiag: hypotenuse(T.bottom, T.height) };
export const RTRAP = { mid: q(30 + 24).div(2), area: q(30 + 24).div(2).mul(6), slant: hypotenuse(6, 6) };

// ---------------------------------------------------------------- the markers on the design grid (1 unit = 1 in)
export const KITE = { T: [0, 9], R: [3, 5], B: [0, 0], L: [-3, 5], M: [0, 5] };
export const KITE_FACTS = { TR: sqrtExact(dist2(KITE.T, KITE.R)), RB: sqrtExact(dist2(KITE.R, KITE.B)), TB: 9, LR: 6, LM: 3, TM: 4, MB: 5, area: q(9 * 6).div(2) };
export const SLASH = { P: [0, 0], Q: [6, 0], R: [10, 4], S: [4, 4] };
export const SLASH_DRAFT = { ...SLASH, S: [4, 5] };
const sl = SLASH;
export const SLASH_FACTS = {
  PQ: sqrtExact(dist2(sl.P, sl.Q)), QR: sqrtExact(dist2(sl.Q, sl.R)), slopeQR: slopeBetween(sl.Q, sl.R), slopePS: slopeBetween(sl.P, sl.S),
  PR: sqrtExact(dist2(sl.P, sl.R)), QS: sqrtExact(dist2(sl.Q, sl.S)), midPR: midpoint(sl.P, sl.R), midQS: midpoint(sl.Q, sl.S),
  halfPR: sqrtExact(dist2(sl.P, sl.R).div(4)), halfQS: sqrtExact(dist2(sl.Q, sl.S).div(4)), angP: 45, angQ: 135, base: 6, height: 4, area: 24
};
export const RHOMBUS = { d1: 16, d2: 12, side: hypotenuse(8, 6), area: q(16 * 12).div(2), corner: 120 };

// ---------------------------------------------------------------- the loop route (A6) and the kiosk roof
export const LOOP = { corners: [100, 120, 95, 110, 115] };
LOOP.turns = LOOP.corners.map(a => 180 - a);
LOOP.sum = interiorSum(LOOP.corners.length);
// The kiosk roof: a regular hexagon with 6 ft sides; apothem 3√3 (30-60-90), area ½ · 36 · 3√3 = 54√3.
export const KIOSK = { n: 6, side: 6, apothem: sqrtExact(27), area: sqrtExact(54 * 54 * 3) };

// ---------------------------------------------------------------- names
export const POLY_NAMES = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
export const nameOf = n => POLY_NAMES[n] || `${n}-gon`;
export const QUAD_NAMES = ['parallelogram', 'rectangle', 'rhombus', 'square', 'trapezoid', 'isosceles trapezoid', 'kite'];
// The family tree (Lesson 1): each family's parent and the property it adds.
export const FAMILY = {
  quadrilateral: { parent: null, needs: 'four straight sides' },
  parallelogram: { parent: 'quadrilateral', needs: 'two pairs of parallel sides' },
  rectangle: { parent: 'parallelogram', needs: 'four right angles' },
  rhombus: { parent: 'parallelogram', needs: 'four equal sides' },
  square: { parent: ['rectangle', 'rhombus'], needs: 'four right angles and four equal sides' },
  trapezoid: { parent: 'quadrilateral', needs: 'exactly one pair of parallel sides' },
  'isosceles trapezoid': { parent: 'trapezoid', needs: 'exactly one pair of parallel sides and equal legs' },
  kite: { parent: 'quadrilateral', needs: 'two pairs of equal sides next to each other' }
};
// Every family a shape belongs to (its own and all the ones above it).
export function familiesOf(name) {
  const out = new Set(), walk = n => { if (!n) return; out.add(n); const p = FAMILY[n].parent; (Array.isArray(p) ? p : [p]).forEach(walk); };
  walk(name); return out;
}

// ---------------------------------------------------------------- the final's four rounds (A9, A10)
export const ROUNDS = [
  { id: 'A', cls: 'square', clsPts: [[0, 0], [4, 0], [4, 4], [0, 4]], trap: [32, 20], par: 65, quad: [[0, 0], [5, 0], [8, 3]], rect: [24, 32], rh: [18, 80], reg: 9, area: [5, 10, 6.88], loop: [5, [105, 115, 90, 120]], ext: 72 },
  { id: 'B', cls: 'isosceles trapezoid', clsPts: [[0, 0], [10, 0], [7, 4], [3, 4]], trap: [22, 14], par: 80, quad: [[2, 1], [6, 1], [9, 5]], rect: [16, 30], rh: [30, 72], reg: 5, area: [6, 8, 6.93], loop: [6, [120, 130, 110, 125, 115]], ext: 18 },
  { id: 'C', cls: 'kite', clsPts: [[0, 6], [2, 4], [0, 0], [-2, 4]], trap: [36, 24], par: 58, quad: [[-2, 1], [3, 1], [5, 5]], rect: [12, 35], rh: [30, 16], reg: 10, area: [8, 5, 6.04], loop: [4, [85, 95, 100]], ext: 60 },
  { id: 'D', cls: 'rhombus', clsPts: [[0, 0], [10, 0], [16, 8], [6, 8]], trap: [26, 14], par: 104, quad: [[0, 0], [4, -1], [6, 3]], rect: [20, 21], rh: [14, 48], reg: 12, area: [10, 4, 6.16], loop: [7, [130, 125, 140, 120, 135, 128]], ext: 20 }
];

// ---------------------------------------------------------------- practice sheets (A6 item 9, A10): seeded, so sheet n is always the same
export function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0; return s / 4294967296; };
}
const pickOf = r => list => list[Math.floor(r() * list.length)];
export const range = (a, b, step = 1) => { const out = []; for (let v = a; v <= b; v += step) out.push(v); return out; };
export const PRACTICE_COUNT = 24;
// Lesson 1's 12 coordinate quadrilaterals (A10: at least one of each name), corners in order.
export const QUADS = [
  [[0, 0], [6, 0], [6, 6], [0, 6]], [[0, 0], [8, 0], [8, 5], [0, 5]], [[0, 0], [5, 0], [8, 4], [3, 4]], [[0, 0], [7, 0], [9, 3], [2, 3]],
  [[0, 0], [10, 0], [8, 4], [2, 4]], [[0, 0], [9, 0], [9, 4], [3, 4]], [[0, 0], [12, 0], [9, 4], [4, 4]], [[0, 8], [3, 5], [0, 0], [-3, 5]],
  [[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [6, 0], [6, 2], [0, 2]], [[0, 4], [3, 0], [6, 4], [3, 8]], [[0, 0], [8, 0], [6, 3], [2, 3]]
];
export const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
export const REGULAR_N = [5, 6, 8, 9, 10, 12];
// Regular polygons with a measured apothem (n, side, apothem to the hundredth): given data. The tests check each
// against s ÷ (2 tan(180°/n)); the lab never computes one.
export const APOTHEMS = [[5, 10, 6.88], [6, 8, 6.93], [8, 5, 6.04], [10, 4, 6.16], [6, 6, 5.2], [8, 10, 12.07], [12, 4, 7.46], [5, 6, 4.13], [9, 6, 8.24], [6, 10, 8.66]];
export const EXTERIORS = [24, 30, 36, 40, 45, 60, 72];

export function signSheet(n) {
  const r = rng(4000 + n), pick = pickOf(r);
  const bottom = pick(range(10, 40, 2)), top = pick(range(6, bottom - 2, 2));
  return { quad: pick(QUADS), bottom, top, base: pick(range(40, 85, 5)) };
}
export function markerSheet(n) {
  const r = rng(5000 + n), pick = pickOf(r);
  const p = pick(range(0, 4)), qx = pick(range(5, 9)), ry = pick(range(2, 6));
  return { P: [p, 0], Q: [qx, 0], R: [qx + 3, ry], angle: pick(range(30, 150, 5).filter(a => a !== 90)) };
}
export function blankSheet(n) {
  const r = rng(6000 + n), pick = pickOf(r);
  const t = pick(TRIPLES), k = pick([1, 2, 3]), u = pick(TRIPLES), j = pick([1, 2, 3]);
  return { rect: [t[0] * k, t[1] * k], rhombus: [2 * u[0] * j, 2 * u[1] * j] };
}
export function faceSheet(n) {
  const r = rng(7000 + n), pick = pickOf(r);
  return { n: pick(REGULAR_N), area: pick(APOTHEMS) };
}
// A convex loop with k corners: k − 1 given angles (each 95–165), the last one the missing angle, also inside (0, 180).
export function loopSheet(n) {
  const r = rng(8000 + n), pick = pickOf(r);
  const k = pick(range(4, 9)), sum = interiorSum(k);
  let angles;
  for (let tries = 0; tries < 200; tries++) {
    const mean = sum / k, given = range(1, k - 1).map(() => Math.round(mean / 5) * 5 + pick([-15, -10, -5, 0, 5, 10, 15]));
    const last = sum - given.reduce((s, v) => s + v, 0);
    if (last > 0 && last < 180 && given.every(a => a > 0 && a < 180) && last !== 180 - last) { angles = given; break; }
  }
  return { k, given: angles, ext: pick(EXTERIORS) };
}

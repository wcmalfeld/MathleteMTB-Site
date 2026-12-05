// Halfturn: the one model every lesson, interactive and question uses (spec
// A5). Halfturn Components and its H6 rotor family are fictional; the post
// mount's 74 mm spacing and the 160, 180 and 203 mm rotor sizes follow
// published manufacturer documents (brief F1–F4, F8), and the bolt circle,
// the cutout, the slot, the caliper positions and the badge are the lesson's
// own classroom numbers (A1–A7). Every answer below is computed here with the
// kit's exact fractions, roots and transformation rules (lesson-kit/frac.js,
// triangles.js, transforms.js); nothing is typed in twice. No trigonometry:
// bolt 2 comes from a 30-60-90 triangle, and the 60° copies of the cutouts
// and slots are only drawn (components/labs.js), never graded. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { sqrtExact, surdText, special3060, isWhole } from '../../lesson-kit/triangles.js';
import { dist2 } from '../../lesson-kit/polygons.js';
import { translate, vectorBetween, vectorLength2, reflect, reflectY, rotate, dilate, composeReflections, rotationalOrder, smallestTurn, LINE_ANGLES, gcd } from '../../lesson-kit/transforms.js';

export { Frac, show, sqrtExact, surdText, special3060, isWhole, dist2, translate, vectorBetween, vectorLength2, reflect, reflectY, rotate, dilate, composeReflections, rotationalOrder, smallestTurn, LINE_ANGLES, gcd };
const q = x => (x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: exact fractions as decimals when they end, a minus sign is "−".
export const S = x => show(q(x)).replace(/^-/, '−');
export const r2 = v => Math.round(Number(v) * 100) / 100;               // nearest hundredth
export const val = s => (s instanceof Frac ? Number(s) : typeof s === 'object' && s && 'value' in s ? s.value : Number(s));
export const pt = p => `(${p.map(v => S(v)).join(', ')})`;
export const vec = v => `⟨${v.map(x => S(x)).join(', ')}⟩`;
// A root, exact and to two decimals: "8√5 ≈ 17.89", or just "74".
export const RT = s => (isWhole(s) || s.rad === 1 ? S(s.coef) : `${surdText(s)} ≈ ${r2(s.value).toFixed(2)}`);
// A fraction with its decimal: "9/8 = 1.125", "203/160 ≈ 1.27".
export const FR = f => { f = q(f); if (f.d === 1) return S(f); const d = Number(f), t = show(f); return t.includes('/') || String(d).split('.')[1]?.length > 3 ? `${String(f)} ≈ ${r2(d)}` : `${String(f)} = ${S(f)}`; };
// A translation rule from its vector: ⟨−12, 5⟩ → "(x, y) → (x − 12, y + 5)".
const part = (v, a) => (q(a).zero ? v : `${v} ${q(a).n < 0 ? '−' : '+'} ${S(q(a).n < 0 ? q(a).neg() : a)}`);
export const ruleText = v => `(x, y) → (${part('x', v[0])}, ${part('y', v[1])})`;

// ---------------------------------------------------------------- disclaimers (brief §10, spec A4, B6), word for word
export const FICTION_NOTE = 'Halfturn Components, its rotors and its drawings are fictional, a classroom example. The mount spacing and rotor sizes follow published manufacturer documents; the rotor designs and the bolt circle are the lesson’s own.';
export const SETUP_NOTE = 'This isn’t brake setup advice. Choosing a rotor size, adapters, bolts or torque for a real bike follows the brake and frame makers’ instructions, and brake work belongs with a qualified mechanic.';
export const GEOMETRY_NOTE = 'The drawing is geometry only: no braking force, heat or strength is calculated, and the caliper’s move is modelled as a simple translation.';
export const AFFILIATION_NOTE = 'Real companies are mentioned as context only. Mathlete isn’t affiliated with them.';
export const DISCLAIMERS = [FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE];
export const CONVENTION_NOTE = 'Drawing conventions: 1 unit = 1 mm, the hub axle at O(0, 0), and the rotor seen from its own side. The drawing’s “forward” is to the left, so a forward-rolling wheel turns counterclockwise, and turns are counterclockwise unless a question says otherwise.';
export const MOVE_NOTE = 'The caliper’s move is the lesson’s model (A3): a rotor 20 mm bigger across has its edge 10 mm further out, so the caliper slides 10 mm out along the line from the hub. No source states this move.';
export const BOLT_NOTE = 'The bolt circle’s 22 mm radius is the lesson’s own number, not a real rotor’s.';

// ---------------------------------------------------------------- what's real (A4, from the brief)
export const ROTOR_FACTS = 'A six-bolt rotor is fastened with 6 bolts, “laid out in a circle around the axle” (BikeRadar); a Center Lock rotor uses a lockring with notches or splines instead (Park Tool). Park Tool names 140, 160, 180 and 203 mm as the main rotor sizes, and SRAM’s and Shimano’s current charts run from 140 to 220 mm. Mountain bike brakes often come with 180 to 220 mm rotors; bigger rotors generally brake better, because they absorb more heat before overheating (BikeRadar).';
export const MOUNT_FACTS = 'A post mount has its two bolt holes 74 mm apart, centre to centre; an IS mount 51 mm; a flat-mount fork 70 mm (SRAM). A bigger rotor may need new brake-mount spacers (BikeRadar): on a 160 post mount, SRAM lists a “10 S” spacer for a 170 mm rotor and a “20 S” spacer for a 180 mm rotor, and Shimano’s chart lists adapters from a 160 mm direct mount for 180, 200 and 203 mm rotors.';
export const ARROW_FACT = '“Most rotor designs feature an arrow, which should match the rotation of the wheel.” (Park Tool)';
export const STAR_FACT = 'Park Tool describes tightening rotor bolts “in a star pattern, tightening every other bolt”. It’s quoted here for its geometry only.';
export const CENTER_LOCK = 'Some hubs use Center Lock instead of six bolts: a lockring with notches or splines (Park Tool).';
export const CAREERS = 'Careers: bicycle repairers “Repair and service bicycles” and “Install and adjust brakes and brake pads” (O*NET). Industrial designers “develop the concepts for manufactured products”, including “new bicycles”, and use 2D CADD software “to sketch ideas” (U.S. Bureau of Labor Statistics).';
export const REFS = [
  ['SRAM, MTB & Road Disc Brake Caliper Mounting Specifications (Rev V, 2025)', 'https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/aftermarket/disc-brake-caliper-mounting-specifications-for-road-and-mtb.pdf'],
  ['Shimano, Disc brake mount adapter C-193', 'https://productinfo.shimano.com/en/compatibility/C-193'],
  ['Park Tool, Disc Brake Rotor Removal & Installation', 'https://www.parktool.com/en-us/blog/repair-help/disc-brake-rotor-removal-installation'],
  ['BikeRadar, Disc brake rotors explained', 'https://www.bikeradar.com/advice/buyers-guides/disc-brake-rotors'],
  ['O*NET 49-3091.00, Bicycle Repairers', 'https://www.onetonline.org/link/summary/49-3091.00'],
  ['BLS Occupational Outlook Handbook: Industrial Designers', 'https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm']
];

// ---------------------------------------------------------------- the studio and the sizes (A2, A5)
export const STUDIO = { name: 'Halfturn Components', family: 'H6', sheet: 'H6 design sheet' };
export const SIZES = [160, 180, 203];
export const RADIUS = { 160: q(80), 180: q(90), 203: new Frac(203, 2) };   // a rotor's size is its diameter (A2)
export const scale = (from, to) => RADIUS[to].div(RADIUS[from]);
export const K180 = scale(160, 180), K203 = scale(160, 203), K203_180 = scale(180, 203), KBACK = scale(180, 160);
// The caliper's move (A3): half the change in diameter, along the line from the hub.
export const move = (from, to) => new Frac(to - from, 2);

// ---------------------------------------------------------------- the bolt pattern (A4): six holes on a radius-22 circle
export const BOLT_R = 22;
export const BOLT_ANGLES = [0, 60, 120, 180, 240, 300];
const T60 = special3060(BOLT_R / 2);                                     // short 11, long 11√3, hypotenuse 22
export const B2 = { x: T60.short, y: T60.long };                       // (11, 11√3)
// Each bolt's exact coordinates as text, and its value (rendering, tables).
export const BOLTS = BOLT_ANGLES.map((a, i) => {
  const sx = [1, 1, -1, -1, -1, 1][i], sy = [0, 1, 1, 0, -1, -1][i], whole = sy === 0;
  const x = whole ? q(sx * BOLT_R) : q(sx).mul(T60.short), yText = whole ? '0' : (sy < 0 ? '−' : '') + surdText(T60.long);
  return { n: i + 1, angle: a, x, yText, text: `(${S(x)}, ${yText})`, value: [Number(x), whole ? 0 : sy * T60.long.value] };
});
export const BOLT1 = [q(BOLT_R), q(0)];
export const STAR = [1, 3, 5, 2, 4, 6];                                  // "every other bolt" (F7): each step a 120° turn

// ---------------------------------------------------------------- the Classic (A6): six kite cutouts at 30°, 90°, …
export const CLASSIC_ANGLES = [30, 90, 150, 210, 270, 330];
export const KITE = { K1: [0, 40], K2: [8, 48], K3: [0, 64], K4: [-8, 48] };
export const KITE_PTS = [KITE.K1, KITE.K2, KITE.K3, KITE.K4];
export function shoelace(pts) {
  let s = q(0);
  for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; s = s.add(q(x1).mul(q(y2)).sub(q(x2).mul(q(y1)))); }
  return s.n < 0 ? s.neg().div(2) : s.div(2);
}
const side = (a, b) => sqrtExact(dist2(a, b));
export const CLASSIC = {
  side1: side(KITE.K1, KITE.K2), side2: side(KITE.K2, KITE.K3),       // 8√2 and 8√5
  d1: q(KITE.K3[1] - KITE.K1[1]), d2: q(KITE.K2[0] - KITE.K4[0]),       // 24 and 16
  area: shoelace(KITE_PTS)                                              // 192
};
export const CLASSIC180 = { pts: KITE_PTS.map(p => dilate(p, K180)) };
CLASSIC180.side2 = side(CLASSIC180.pts[1], CLASSIC180.pts[2]);         // 9√5
CLASSIC180.area = shoelace(CLASSIC180.pts);                             // 243
export const CLASSIC203 = { area: CLASSIC.area.mul(K203).mul(K203) };   // ≈ 309.07

// ---------------------------------------------------------------- the Sweep (A6): twelve slanted slots at 0°, 30°, …
export const SWEEP_ANGLES = Array.from({ length: 12 }, (_, i) => 30 * i);
export const SLOT = { S1: [30, 4], S2: [50, 12], S3: [52, 18], S4: [32, 10] };
export const SLOT_PTS = [SLOT.S1, SLOT.S2, SLOT.S3, SLOT.S4];
const slope = (a, b) => { const v = vectorBetween(a, b); return v[1].div(v[0]); };
export const SWEEP = { slope: slope(SLOT.S1, SLOT.S2), area: shoelace(SLOT_PTS) };   // 2/5 and 104

// ---------------------------------------------------------------- the symmetry of each design (A5, A6)
// Patterns lined up at 0° (or, for the Classic, set halfway between the bolts): the order is the gcd of the
// counts (transforms.js); a pattern of symmetric features has as many mirror lines as its order, a slanted one none.
export const DESIGNS = {
  bolts: { name: 'the bolts alone', counts: [6], slanted: false },
  classic: { name: 'the Classic', counts: [6, 6], slanted: false },
  sweep: { name: 'the Sweep', counts: [12, 6], slanted: true },
  slots: { name: 'the Sweep’s slots alone', counts: [12], slanted: true }
};
export const orderOf = d => rotationalOrder(...DESIGNS[d].counts);
export const linesOf = d => (DESIGNS[d].slanted ? 0 : orderOf(d));
export const patternFacts = (m, slanted, bolts) => { const order = bolts ? rotationalOrder(m, 6) : m; return { order, lines: slanted ? 0 : order, turn: smallestTurn(order), arrow: !!slanted }; };

// ---------------------------------------------------------------- the caliper (A3; the 74 mm spacing is F1)
export const FRONT = { U: [90, 37], L: [90, -37] };
export const FRONT_GAP = sqrtExact(dist2(FRONT.U, FRONT.L));            // 74
export const frontAt = size => { const v = [move(160, size), 0]; return { v, U: translate(FRONT.U, v), L: translate(FRONT.L, v) }; };
export const REAR = { R: [64, -48], dir: [new Frac(4, 5), new Frac(-3, 5)] };   // on the 160's edge (6-8-10 × 8); direction a 3-4-5 unit vector
export const rearVector = d => [REAR.dir[0].mul(q(d)), REAR.dir[1].mul(q(d))];
export const rearAt = size => { const v = rearVector(move(160, size)); return { v, R: translate(REAR.R, v) }; };
export const REAR_LEN = sqrtExact(vectorLength2(rearVector(10)));        // 10

// ---------------------------------------------------------------- the H badge (A5): drawn at 2× about its corner
export const BADGE = { C: [10, 10], P: [14, 13], k: 2, lines: 2, order: 2 };
BADGE.image = dilate(BADGE.P, BADGE.k, BADGE.C);                         // (18, 16)
BADGE.fromOrigin = dilate(BADGE.P, BADGE.k);                            // (28, 26), the trap
// Block letter H outline (badge units, corner at (10, 10)): rendering and the symmetry table.
export const H_PTS = [[10, 10], [13, 10], [13, 14], [17, 14], [17, 10], [20, 10], [20, 22], [17, 22], [17, 17], [13, 17], [13, 22], [10, 22]];

// ---------------------------------------------------------------- badge shapes (Lesson 5 practice and the final): lines of symmetry
export const SHAPES = {
  square: { name: 'square', lines: 4, trap: 8, code: 'lines-double' },
  rectangle: { name: 'rectangle (not a square)', lines: 2, trap: 4, code: 'extra-lines' },
  rhombus: { name: 'rhombus (not a square)', lines: 2, trap: 4, code: 'extra-lines' },
  kite: { name: 'kite', lines: 1, trap: 2, code: 'extra-lines' },
  isoTrap: { name: 'isosceles trapezoid', lines: 1, trap: 2, code: 'extra-lines' },
  parallelogram: { name: 'parallelogram (no right angles)', lines: 0, trap: 2, code: 'extra-lines' },
  triangle: { name: 'equilateral triangle', lines: 3, trap: 6, code: 'lines-double' },
  pentagon: { name: 'regular pentagon', lines: 5, trap: 10, code: 'lines-double' },
  hexagon: { name: 'regular hexagon', lines: 6, trap: 12, code: 'lines-double' }
};
export const SHAPE_KEYS = Object.keys(SHAPES);

// ---------------------------------------------------------------- the final's four rounds (A7, A10)
export const ROUNDS = [
  { id: 'A', tr: [[-12, 25], [15, -8]], vec: [[12, 5], [30, -7]], rf: [[24, -9], 'y-axis', 'x-axis'], comp: 15, rot: [[14, -5], 90], sym: 8, dil: [[16, 40], new Frac(9, 8)], area: [128, 80, 90], shape: 'rectangle', order: 24 },
  { id: 'B', tr: [[40, -18], [-25, 30]], vec: [[-20, 14], [4, 14]], rf: [[-15, 32], 'y=x', 'y=-x'], comp: 40, rot: [[-9, 26], 180], sym: 5, dil: [[24, -56], new Frac(9, 8)], area: [150, 60, 90], shape: 'rhombus', order: 9 },
  { id: 'C', tr: [[-30, -14], [18, 9]], vec: [[35, -10], [19, 2]], rf: [[18, 27], 'x-axis', 'y-axis'], comp: 50, rot: [[31, 8], 270], sym: 10, dil: [[-30, 45], new Frac(4, 5)], area: [160, 80, 100], shape: 'kite', order: 10 },
  { id: 'D', tr: [[7, 33], [-20, -41]], vec: [[-8, -30], [-8, -9]], rf: [[-21, 6], 'y=-x', 'y=x'], comp: 75, rot: [[-16, -22], 90], sym: 20, dil: [[-40, 64], new Frac(5, 4)], area: [324, 90, 60], shape: 'parallelogram', order: 15 }
];
export const LINE_NAMES = { 'x-axis': 'the x-axis', 'y-axis': 'the y-axis', 'y=x': 'the line y = x', 'y=-x': 'the line y = −x' };
// The line whose rule is the likeliest slip for each line (A10's traps).
export const OTHER_LINE = { 'x-axis': 'y-axis', 'y-axis': 'x-axis', 'y=x': 'y=-x', 'y=-x': 'y=x' };

// ---------------------------------------------------------------- practice sheets (A6 item 9, A10): seeded, so sheet n is always the same
export function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0; return s / 4294967296; };
}
const pickOf = r => list => list[Math.floor(r() * list.length)];
export const range = (a, b, step = 1) => { const out = []; for (let v = a; v <= b; v += step) out.push(v); return out; };
export const PRACTICE_COUNT = 24;
const nonzero = range(-40, 40).filter(v => v);
const pointOff = pick => { for (;;) { const p = [pick(nonzero), pick(nonzero)]; if (Math.abs(p[0]) !== Math.abs(p[1])) return p; } };
export const SYM_COUNTS = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24];
export const DIL_KS = [new Frac(9, 8), new Frac(5, 4), new Frac(3, 2), new Frac(1, 2), new Frac(3, 4)];
export const RADIUS_PAIRS = [[60, 90], [80, 100], [90, 60], [60, 80], [100, 120], [80, 120]];
export const LINES = ['x-axis', 'y-axis', 'y=x', 'y=-x'];

export function slideSheet(n) {
  const r = rng(6000 + n), pick = pickOf(r), whole = range(-40, 40), step = range(-20, 20);
  let v; do { v = [pick(step), pick(step)]; } while (!v[0] && !v[1]);
  let P2, Q2; do { P2 = [pick(whole), pick(whole)]; Q2 = [pick(whole), pick(whole)]; } while (P2[0] === Q2[0] && P2[1] === Q2[1]);
  return { P: [pick(whole), pick(whole)], v, from: P2, to: Q2 };
}
export function mirrorSheet(n) {
  const r = rng(7000 + n), pick = pickOf(r);
  const a = pick(LINES); let b; do { b = pick(LINES); } while (b === a);
  return { P: pointOff(pick), line: pick(LINES), first: a, second: b };
}
export function turnSheet(n) {
  const r = rng(8000 + n), pick = pickOf(r);
  return { P: pointOff(pick), angle: pick([90, 180, 270]), count: pick(SYM_COUNTS) };
}
export function sizeSheet(n) {
  const r = rng(9000 + n), pick = pickOf(r), eights = range(-64, 64, 8).filter(v => v);
  return { P: [pick(eights), pick(eights)], k: pick(DIL_KS), area: pick(range(64, 400, 16)), radii: pick(RADIUS_PAIRS) };
}
export function patternSheet(n) {
  const r = rng(10000 + n), pick = pickOf(r);
  return { slots: pick(range(4, 24)), shape: pick(SHAPE_KEYS) };
}

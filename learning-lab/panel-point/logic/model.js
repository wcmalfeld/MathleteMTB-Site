// Panel Point: the one model every lesson, interactive and question uses
// (spec A5). The Fernback Creek bridge is a fictional mountain-bike trail
// bridge: one side truss of eight 8 ft panels, 6 ft deep, with vertical posts
// and one diagonal per panel. The span, clear width and railing height follow
// the brief's Forest Service figures (F3, F6). Every answer below is computed
// here with the kit's exact fractions and triangle facts (lesson-kit/frac.js,
// triangles.js); nothing is typed in twice. The only angles taken from the
// drawing are its protractor readings to the nearest degree (DRAWN, given data), which
// the lessons label "as the drawing measures"; no lesson computes an angle
// from sides. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { sqrtExact, surdText, scaleSurd, isWhole, bySides, byAnglesSq, byAngles, byAngleMeasures, canForm, thirdSideRange, hypotenuse, legOf, spaceDiagonal,
  special45, special45FromHyp, special3060, shortFromLong, shortFromHyp } from '../../lesson-kit/triangles.js';

export { Frac, show, sqrtExact, surdText, scaleSurd, isWhole, bySides, byAnglesSq, byAngles, byAngleMeasures, canForm, thirdSideRange, hypotenuse, legOf, spaceDiagonal,
  special45, special45FromHyp, special3060, shortFromLong, shortFromHyp };
const q = x => (x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: exact fractions as decimals when they end, a minus sign is "−".
export const S = x => show(q(x)).replace(/^-/, '−');
export const r2 = v => Math.round(Number(v) * 100) / 100;               // nearest hundredth
// A root, exact and to two decimals: "8√2 ≈ 11.31", or just "10".
export const RT = s => (isWhole(s) || s.rad === 1 ? S(s.coef) : `${surdText(s)} ≈ ${r2(s.value)}`);
export const val = s => (s instanceof Frac ? Number(s) : typeof s === 'object' && s && 'value' in s ? s.value : Number(s));

// ---------------------------------------------------------------- disclaimers (spec A4, B6), word for word
export const FICTION_NOTE = 'The trail, the crew, the bridge and its numbers are fictional. The span, width and railing height follow published U.S. Forest Service trail-bridge figures; the truss layout is a classroom model.';
export const GUIDANCE_NOTE = 'This isn’t bridge design or trail-building guidance. Real trail bridges are designed and checked by qualified engineers to the land manager’s standards, and built by trained crews.';
export const GEOMETRY_NOTE = 'The drawing is geometry only: no loads, forces or strengths are calculated, and members are drawn as straight lines meeting at points.';
export const AFFILIATION_NOTE = 'Real agencies are mentioned as context only. Mathlete isn’t affiliated with them.';
export const DISCLAIMERS = [FICTION_NOTE, GUIDANCE_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE];
export const READING_NOTE = 'Angles marked “drawing” are the drawing’s protractor readings, to the nearest degree.';

// ---------------------------------------------------------------- the bridge (A5)
export const CREW = 'Fernback Trail Crew';
export const BRIDGE = { name: 'Fernback Creek bridge', trail: 'Ridgeback Loop', creek: 'Fernback Creek', span: 64, panels: 8, panel: 8, depth: 6, width: 4, railIn: 54, scale: 16, outLeg: 3 };
// F3's typical side-truss spans (ft): timber sawn 50–100, steel 50–240.
export const SPAN_RANGE = { timber: [50, 100], steel: [50, 240] };
// The drawing's protractor readings (A5), to the nearest degree: given data, like a measurement on the
// engineer's drawing. The lab never computes an angle from sides (B8); the tests check these readings
// against the exact angles (36.87° and 53.13° for 6-8-10; 36.87° for the 10-10-16 base).
export const DRAWN = { L1: 37, U0: 53, shallowBase: 37 };

export function derive(b = BRIDGE) {
  const diag = hypotenuse(b.panel, b.depth);                         // the diagonal U0L1
  const rail = new Frac(b.railIn, 12), above = q(b.depth).sub(rail);  // the railing, in feet, and the post above it
  const k = above.div(b.depth);                                       // the small triangle at U0 is k × △U0L0L1
  const L1 = DRAWN.L1, U0 = DRAWN.U0;                                 // drawing readings: ∠L1 (chord–diagonal), ∠U0 (post–diagonal)
  return {
    span: b.panel * b.panels, diag, rail, above, k,
    railCut: k.mul(b.panel), railDiag: k.mul(val(diag)),              // R0R1 and U0R1
    ang: { L0: 90, U0, L1 }, exterior: 180 - L1,                      // the exterior angle at L1 = 90 + ∠U0
    model: { panel: new Frac(b.panel * 12, b.scale), depth: new Frac(b.depth * 12, b.scale), diag: q(val(diag) * 12).div(b.scale) },   // inches at 1:scale
    deckBrace: hypotenuse(b.panel, b.width), box: spaceDiagonal(b.panel, b.width, b.depth)
  };
}
export const M0 = derive();

// ---------------------------------------------------------------- the comparison panels and outriggers (A5)
const shallowBase = DRAWN.shallowBase;                                  // drawing reading of the 10-10-16 base angle
export const SHAPES = {
  pratt: { name: 'The crew’s panel (half)', sides: [6, 8, 10], sq: [36, 64, 100], angles: [90, M0.ang.U0, M0.ang.L1], note: 'post 6, chord 8, diagonal 10' },
  warren: { name: 'Warren panel', sides: [8, 8, 8], sq: [64, 64, 64], angles: [60, 60, 60], note: 'three 8 ft members' },
  shallow: { name: 'Shallow Warren (rejected)', sides: [10, 10, 16], sq: [100, 100, 256], angles: [shallowBase, shallowBase, 180 - 2 * shallowBase], note: 'two 10 ft diagonals on a 16 ft panel' },
  half45: { name: '45° panel (half)', sides: [8, 8, '8√2'], sq: [64, 64, 128], angles: [45, 45, 90], note: 'half of an 8 ft square' },
  outrigger: { name: 'Outrigger', sides: [3, 3, '3√2'], sq: [9, 9, 18], angles: [90, 45, 45], note: 'post leg 3, floor-beam leg 3, brace' }
};
export const D45 = special45(BRIDGE.panel).hyp;                              // 8√2
export const WARREN_H = special3060(BRIDGE.panel / 2).long;                  // 4√3
export const BRACE = special45(BRIDGE.outLeg).hyp;                           // 3√2
export const LONGER = { factor: new Frac(12, BRIDGE.panel), panel: 12, depth: new Frac(12, BRIDGE.panel).mul(BRIDGE.depth), diag: new Frac(12, BRIDGE.panel).mul(10) };
// The three layouts with 8 ft panels (Lesson 6).
export const LAYOUTS = [
  { id: 'crew', name: 'The crew’s panel', depth: sqrtExact(BRIDGE.depth * BRIDGE.depth), diag: M0.diag, angle: M0.ang.L1, angleNote: 'about 37° (drawing)' },
  { id: 'warren', name: 'Warren panel', depth: WARREN_H, diag: sqrtExact(64), angle: 60, angleNote: '60°' },
  { id: 'square', name: '45° panel', depth: sqrtExact(64), diag: D45, angle: 45, angleNote: '45°' }
];

// ---------------------------------------------------------------- the truss figure (rendering: positions in feet)
export function trussPoints(b = BRIDGE) {
  const p = {};
  for (let i = 0; i <= b.panels; i++) { p['L' + i] = [i * b.panel, 0]; p['U' + i] = [i * b.panel, b.depth]; }
  return p;
}
// Diagonals slope down toward the middle: U0L1 … U3L4 on the left, U8L7 … U5L4 on the right.
export function diagonals(b = BRIDGE) {
  const half = b.panels / 2, out = [];
  for (let i = 0; i < b.panels; i++) out.push(i < half ? ['U' + i, 'L' + (i + 1)] : ['U' + (i + 1), 'L' + i]);
  return out;
}
// The cut list: top and bottom chord segments, one post per panel point, one diagonal per panel (8 + 8 + 9 + 8 = 33).
export const memberCount = (b = BRIDGE) => 2 * b.panels + (b.panels + 1) + diagonals(b).length;

// ---------------------------------------------------------------- the final's four rounds (A9, A10)
export const ROUNDS = [
  { id: 'A', truss: [12, 5], material: 'timber', cls: [5, 12, 13], clsSq: [25, 144, 169], clsText: '5, 12 and 13 ft', pair: [5, 12], apex: 40, ext: [90, 23], crit: 'SSS', use: ['diagonal', 13, 12], scale: [16, 12], shadow: [6, 8, 40], pyth: ['hyp', 12, 5], conv: [9, 12, 15], s45: ['leg', 10], s3060: ['short-long', 4] },
  { id: 'B', truss: [15, 8], material: 'steel', cls: [8, 8, 8], clsSq: [64, 64, 64], clsText: '8, 8 and 8 ft', pair: [9, 15], apex: 100, ext: [60, 60], crit: 'ASA', use: ['post', 8, 15], scale: [24, 15], shadow: [5, 4, 36], pyth: ['leg', 17, 15], conv: [8, 15, 16], s45: ['hyp', 10], s3060: ['height', 10] },
  { id: 'C', truss: [12, 9], material: 'timber', cls: [10, 10, 16], clsSq: [100, 100, 256], clsText: '10, 10 and 16 ft', pair: [10, 16], apex: 106, ext: [37, 37], crit: 'HL', use: ['chord', 12, 15], scale: [12, 9], shadow: [9, 12, 48], pyth: ['hyp', 12, 9], conv: [5, 12, 14], s45: ['leg', 6], s3060: ['long-short', 9] },
  { id: 'D', truss: [10, 7.5], material: 'timber', cls: [6, 6, '6√2'], clsSq: [36, 36, 72], clsText: '6, 6 and 6√2 (about 8.49) ft', pair: [6, 14], apex: 64, ext: [90, 45], crit: 'AAS', use: ['angle', 53, 37], scale: [20, 10], shadow: [7.5, 10, 30], pyth: ['leg', 12.5, 10], conv: [20, 21, 29], s45: ['leg', 12], s3060: ['hyp-long', 14] }
];
export const roundSpan = R => R.truss[0] * 8;

// ---------------------------------------------------------------- practice sheets (A6 item 9): seeded, so sheet n is always the same
export function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0; return s / 4294967296; };
}
const pickOf = r => list => list[Math.floor(r() * list.length)];
export const range = (a, b, step = 1) => { const out = []; for (let v = a; v <= b; v += step) out.push(v); return out; };
export const PRACTICE_COUNT = 24;
// The 12 triangles of the cut-list sheet (A10).
export const TRI = [[6, 8, 10], [5, 12, 13], [8, 8, 8], [10, 10, 16], [9, 12, 15], [7, 7, 7], [10, 10, 12], [8, 15, 17], [6, 6, 10], [12, 12, 12], [9, 9, 14], [7, 24, 25]];
export const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

export function cutSheet(n) {
  const r = rng(1000 + n), pick = pickOf(r);
  const tri = pick(TRI), a = pick(range(3, 15)), b = pick(range(3, 15)), three = [pick(range(2, 15)), pick(range(2, 15)), pick(range(2, 15))];
  return { tri, pair: [Math.min(a, b), Math.max(a, b)], three };
}
export function angleSheet(n) {
  const r = rng(2000 + n), pick = pickOf(r);
  // b ≠ 90 − a and an apex of neither 60° nor 90°, so no trap ever equals the answer (A6 L2).
  const a = pick(range(20, 80, 5)), b = pick(range(30, 90, 5).filter(x => x !== 90 - a)), apex = pick(range(20, 160, 2).filter(x => x !== 60 && x !== 90));
  return { a, b, apex };
}
// Lesson 3: a pair of truss triangles with some known parts, and a mirror-panel member.
export const CRITERIA_CASES = [
  { crit: 'SSS', text: 'all three pairs of sides (the chords, the posts and the diagonals) are equal' },
  { crit: 'SAS', text: 'two pairs of sides are equal, and so is the angle between them' },
  { crit: 'ASA', text: 'two pairs of angles are equal, and so is the side between them' },
  { crit: 'AAS', text: 'two pairs of angles are equal, and so is a side that isn’t between them' },
  { crit: 'HL', text: 'both are right triangles, with equal hypotenuses and one pair of equal legs' },
  { crit: 'not enough', text: 'two pairs of sides are equal, and so is an angle that isn’t between them (and isn’t a right angle)' }
];
export const MEMBER_TRUSSES = [[8, 6], [12, 5], [15, 8], [12, 9], [10, 7.5], [24, 7]];
export function matchSheet(n) {
  const r = rng(3000 + n), pick = pickOf(r);
  const t = pick(MEMBER_TRUSSES);
  return { case: pick(CRITERIA_CASES), truss: t, member: pick(['chord', 'post', 'diagonal']) };
}
export function modelSheet(n) {
  const r = rng(4000 + n), pick = pickOf(r);
  const s = pick([4, 8, 9, 12]);
  return { scale: pick([8, 12, 16, 24]), member: pick([6, 8, 9, 10, 12]), post: 6, shadow: s, object: s * pick(range(2, 8)) };
}
export function tapeSheet(n) {
  const r = rng(5000 + n), pick = pickOf(r);
  const t = pick(TRIPLES), k = pick([1, 2, 3]);
  return { legs: [t[0] * k, t[1] * k], hyp: t[2] * k, ask: pick(['hyp', 'leg']), off: pick([0, -1, 1]) };
}
export function panelSheet(n) {
  const r = rng(6000 + n), pick = pickOf(r);
  return { leg: pick(range(2, 12)), short: pick(range(2, 12)) };
}

// ---------------------------------------------------------------- sources and careers (A11, brief F1–F7)
export const REFS = [
  ['U.S. Forest Service: Trail Bridge Catalog (F1)', 'https://www.fs.usda.gov/eng/bridges/'],
  ['U.S. Forest Service: Trail Bridge Catalog, Deck Truss (F2)', 'https://www.fs.usda.gov/eng/bridges/types/deck_truss.htm'],
  ['U.S. Forest Service: Trail Bridge Catalog, Side Truss (F3)', 'https://www.fs.usda.gov/eng/bridges/types/side_truss.htm'],
  ['U.S. Forest Service: A Guide to Fiber-Reinforced Polymer Trail Bridges, 2006 (F4, F5)', 'https://www.fs.usda.gov/eng/pubs/htmlpubs/htm06232824/page04.htm'],
  ['U.S. Forest Service: Locating Your Trail Bridge for Longevity, 2010, Appendix B (F6)', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm10232808/page12.htm'],
  ['U.S. Bureau of Labor Statistics: Civil Engineers (F7)', 'https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm'],
  ['Common Core: High School Geometry, Congruence (HSG-CO)', 'https://www.thecorestandards.org/Math/Content/HSG/CO/'],
  ['Common Core: High School Geometry, Similarity, Right Triangles and Trigonometry (HSG-SRT)', 'https://www.thecorestandards.org/Math/Content/HSG/SRT/'],
  ['Common Core: Grade 8 Geometry (8.G)', 'https://www.thecorestandards.org/Math/Content/8/G/'],
  ['Common Core: Grade 7 Geometry (7.G)', 'https://www.thecorestandards.org/Math/Content/7/G/']
];
export const CAREERS = 'Civil engineers “plan, design, and supervise the construction and maintenance of building and infrastructure projects”, including bridges; structural engineers “design and assess major projects, such as buildings, bridges, and dams” (U.S. Bureau of Labor Statistics).';
export const FOREST_FACTS = 'Side-truss (pony-truss) bridges “are supported by two longitudinal trusses”; typical spans are 50–100 ft for sawn timber and 50–240 ft for steel (U.S. Forest Service Trail Bridge Catalog, F3). A mountain-bike trail bridge gets a 4 ft clear width and, where a railing is required, a railing at least 54 in high in the Forest Service’s design criteria (F6).';

// ---------------------------------------------------------------- the panel matcher's rules (Lesson 3)
// Parts of a triangle with vertices 0, 1, 2: side i is opposite vertex i; angle i is at vertex i.
// known: { sides: [bool ×3], angles: [bool ×3] } (the same parts known equal in both triangles);
// rightAt: the right angle's vertex, or -1. Returns 'SSS' | 'SAS' | 'ASA' | 'AAS' | 'HL' | 'not enough'.
export function criterionFor(known, rightAt = -1) {
  const s = known.sides, a = known.angles, ns = s.filter(Boolean).length, na = a.filter(Boolean).length;
  if (ns === 3) return 'SSS';
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    const k = 3 - i - j;
    if (s[i] && s[j] && a[k]) return 'SAS';                       // the angle between sides i and j is at vertex k
    if (a[i] && a[j] && s[k]) return 'ASA';                       // the side between vertices i and j is opposite k
  }
  if (na >= 2 && ns >= 1) return 'AAS';                           // two angles fix the third, so any side works
  if (rightAt >= 0 && s[rightAt] && ns >= 2) return 'HL';         // right triangles: the hypotenuse and a leg
  return 'not enough';
}

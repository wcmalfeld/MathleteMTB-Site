// Drawing Board: the one model every lesson, interactive and question uses
// (spec A5). Prototype P1 is a fictional trail bike drafted at a fictional
// frame-design studio. Every chart number sits inside a sourced range from
// the research brief (F2–F7). Every answer below is computed here with the
// kit's exact fractions and angle facts (lesson-kit/frac.js, angles.js);
// nothing is typed in twice. The side-view drawing is laid out with
// floating-point trigonometry for RENDERING ONLY (layout()); no graded
// answer ever reads a drawn position. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { angleKind, supplement, complement, transversalAngles, pairName, pairRule, linearPairX, equalX } from '../../lesson-kit/angles.js';

export { Frac, show, angleKind, supplement, complement, transversalAngles, pairName, pairRule, linearPairX, equalX };
const q = x => Frac.of(x);
// Numbers the way the lab writes them: exact fractions as decimals when they end, a minus sign is "−".
export const S = x => show(q(x)).replace(/^-/, '−');
export const D = (x, n) => String(Number(Number(x).toFixed(n))).replace('-', '−');

// ---------------------------------------------------------------- the studio (a working name: change it here only)
export const STUDIO = 'Contour Frame Studio';

// ---------------------------------------------------------------- disclaimers (spec A4, B6), word for word
export const FICTION_NOTE = 'The studio, the bike and its numbers are fictional. The measurements are simplified, but they sit within the ranges real trail bikes use.';
export const ADVICE_NOTE = 'This isn’t advice on choosing, sizing or setting up a bike. Fit depends on the rider, so talk to a qualified bike shop or fitter.';
export const MODEL_NOTE = 'The drawing is a model: tubes are drawn as straight lines, the ground is flat and the bike is standing still, with no rider and no suspension movement.';
export const AFFILIATION_NOTE = 'Real bike brands and magazines are mentioned as context only. Mathlete isn’t affiliated with them.';
export const DISCLAIMERS = [FICTION_NOTE, ADVICE_NOTE, MODEL_NOTE, AFFILIATION_NOTE];

// ---------------------------------------------------------------- Prototype P1 (A5)
export const P1 = { name: 'Prototype P1', head: 65, seat: 76, rc: 440, fc: 800, trail: 100, down: 45, reach: 480 };
// The brief's sourced ranges (A9): head F2, seat F4, rear-centre and front-centre F6, wheelbase under F6's long 1,300 mm, trail F7.
export const RANGE = { head: [63, 66], seat: [74, 77], rc: [430, 450], fc: [780, 820], wb: [1200, 1299], trail: [92, 106] };

// Everything a bike's chart numbers imply (the same function serves the practice sheets and the final's rounds).
export function derive(b) {
  const wb = b.rc + b.fc;
  return {
    wheelbase: wb,                           // RF = RB + BF (segment addition, A2)
    groundPS: wb + b.trail,                  // PS = PQ + QS, with PQ = RF (A3)
    rcPercent: q(b.rc).div(wb).mul(100),     // rear-centre as a percent of the wheelbase
    headSupp: supplement(b.head),            // ∠HSG, a linear pair with ∠PSH
    headComp: complement(b.head),            // the steering axis from vertical
    seatFront: supplement(b.seat),           // ∠TBF
    seatComp: complement(b.seat),            // the seat line from the vertical stack line
    seatDown: 180 - b.seat - b.down,         // ∠TBK (angle addition at B)
    rbk: b.seat + (180 - b.seat - b.down),   // ∠RBK = ∠RBT + ∠TBK
    ang: transversalAngles(b.head)           // ∠1–∠8: the steering axis across the reach line (1–4) and the ground (5–8)
  };
}
export const M0 = derive(P1);
export const pct1 = x => Math.round(Number(x) * 10) / 10;   // nearest tenth (sa-percent: 35.5)

// The angles at the bottom bracket B, in the drawing (∠RBT + ∠TBK + ∠KBF = the straight angle ∠RBF).
export const AT_B = { RBT: P1.seat, TBK: M0.seatDown, KBF: P1.down, TBF: M0.seatFront, RBK: M0.rbk, RBF: 180 };

// ---------------------------------------------------------------- the figures in the drawing (A5)
// kind: point | line | segment | ray | plane. said: the accessible name; text: the notation.
export const LINES = {
  axle: { name: 'ℓ', said: 'line ell', pts: ['R', 'B', 'F'], what: 'the axle line' },
  ground: { name: 'g', said: 'line g', pts: ['P', 'Q', 'S', 'G'], what: 'the ground line' },
  reach: { name: 'r', said: 'line r', pts: ['Z', 'V', 'H', 'N'], what: 'the reach line (horizontal)' },
  steer: { name: 's', said: 'line s', pts: ['H', 'K', 'S', 'U'], what: 'the steering axis' },
  seat: { name: 'the seat line', said: 'the seat line', pts: ['B', 'Z', 'T'], what: 'the effective seat line' },
  stack: { name: 'the stack line', said: 'the stack line', pts: ['B', 'V'], what: 'the vertical stack line' }
};
export const collinear = set => Object.values(LINES).some(L => set.every(p => L.pts.includes(p)));
export const POINTS = {
  R: 'the rear axle', B: 'the bottom bracket', F: 'the front axle', P: 'the rear tyre’s contact point', Q: 'the front tyre’s contact point',
  S: 'where the steering axis meets the ground', G: 'a point on the ground line ahead of S', H: 'the top of the head tube', K: 'the bottom of the head tube',
  U: 'a point on the steering axis, extended below the ground', T: 'the top of the seatpost at pedalling height', V: 'the corner where the stack meets the reach line',
  Z: 'where the seat line meets the reach line', N: 'a point on the reach line ahead of H'
};
export const LETTERS = Object.keys(POINTS);
const lineText = (a, b) => `↔${a}${b}`, segText = (a, b) => `segment ${a}${b}`, rayText = (a, b) => `→${a}${b}`;
export const notation = { line: lineText, segment: segText, ray: rayText };
export const said = { line: (a, b) => `line ${a} ${b}`, segment: (a, b) => `segment ${a} ${b}`, ray: (a, b) => `ray ${a} ${b}` };
export const FIGURES = [
  ...LETTERS.map(p => ({ id: 'pt-' + p, kind: 'point', text: p, said: 'point ' + p, what: POINTS[p], pts: [p] })),
  { id: 'ln-axle', kind: 'line', text: '↔RF (line ℓ)', said: 'line R F, line ell', what: 'the axle line, through R, B and F. Any two of them name it: ↔RB, ↔BF.', line: 'axle' },
  { id: 'ln-ground', kind: 'line', text: '↔PQ (line g)', said: 'line P Q, line g', what: 'the ground line, through P, Q, S and G. It lies in both the frame plane and the ground plane.', line: 'ground' },
  { id: 'ln-reach', kind: 'line', text: '↔VH (line r)', said: 'line V H, line r', what: 'the reach line: horizontal, through Z, V, H and N, parallel to ℓ and g.', line: 'reach' },
  { id: 'ln-steer', kind: 'line', text: '↔HS (line s)', said: 'line H S, line s', what: 'the steering axis, through H, K, S and U: the head tube and fork.', line: 'steer' },
  { id: 'sg-rb', kind: 'segment', text: 'segment RB', said: 'segment R B', what: `the rear-centre, ${P1.rc} mm: the part of the axle line from R to B.`, pts: ['R', 'B'] },
  { id: 'sg-bf', kind: 'segment', text: 'segment BF', said: 'segment B F', what: `the front-centre, ${P1.fc} mm.`, pts: ['B', 'F'] },
  { id: 'sg-qs', kind: 'segment', text: 'segment QS', said: 'segment Q S', what: `the ground trail, ${P1.trail} mm: from the front contact Q to S.`, pts: ['Q', 'S'] },
  { id: 'sg-bv', kind: 'segment', text: 'segment BV', said: 'segment B V', what: 'the stack: vertical, from the bottom bracket up to the reach line (drawn, no value).', pts: ['B', 'V'] },
  { id: 'sg-vh', kind: 'segment', text: 'segment VH', said: 'segment V H', what: `the reach, ${P1.reach} mm: horizontal, from V to the top of the head tube.`, pts: ['V', 'H'] },
  { id: 'sg-bk', kind: 'segment', text: 'segment BK', said: 'segment B K', what: 'the down tube (a drawing value only).', pts: ['B', 'K'] },
  { id: 'ry-bt', kind: 'ray', text: '→BT', said: 'ray B T', what: 'the seat line as a ray: it starts at B and goes on forever through T.', pts: ['B', 'T'] },
  { id: 'ry-br', kind: 'ray', text: '→BR', said: 'ray B R', what: 'starts at B and goes on forever through R. →BR and →BF are opposite rays: together they make the straight angle ∠RBF.', pts: ['B', 'R'] },
  { id: 'pl-frame', kind: 'plane', text: 'plane 𝒫 (plane RBH)', said: 'plane script P, plane R B H', what: 'the frame plane: the side view. R, B and H aren’t collinear, so they fix it.' },
  { id: 'pl-ground', kind: 'plane', text: 'plane 𝒢', said: 'plane script G', what: 'the ground plane. It meets the frame plane in line g. (See it in the 3-D view.)' }
];

// ---------------------------------------------------------------- the side-view drawing (RENDERING ONLY)
// Millimetres with B at the origin and y up. The wheel radius, the stack's
// height and the head tube's length are drawing values, never shown as
// numbers. layout(head) keeps the reach line at one height and turns the
// steering axis about S (Lesson 3's slider).
export const DRAW = { wheel: 300 };
const rad = d => d * Math.PI / 180;
const HY = -DRAW.wheel + (P1.fc + P1.trail - P1.reach) * Math.tan(rad(P1.head));   // reach-line height, from P1
export function layout(head = P1.head, o = {}) {
  const b = P1, W = DRAW.wheel, Sx = b.fc + b.trail, c = Math.cos(rad(head)), s = Math.sin(rad(head));
  const onAxis = t => [Sx - t * c, -W + t * s];
  const tH = (HY + W) / s, H = onAxis(tH);
  const td = Math.tan(rad(b.down)), tK = (W + Sx * td) / (s + c * td), K = onAxis(tK);
  const cs = Math.cos(rad(b.seat)), ss = Math.sin(rad(b.seat));
  const Z = [-HY / ss * cs, HY], T = [-cs * 780, ss * 780];
  const p = { R: [-b.rc, 0], B: [0, 0], F: [b.fc, 0], P: [-b.rc, -W], Q: [b.fc, -W], S: [Sx, -W], G: [Sx + 170, -W], H, K, U: onAxis(-150), T, V: [0, HY], Z, N: [H[0] + 150, HY] };
  return { p, W, head, HY, axisEnd: onAxis(tH + 150), tilt: o.tilt || 0 };
}

// ---------------------------------------------------------------- the final's four rounds (A9, A10): four other fictional drafts
export const ROUNDS = [
  { id: 'A', bike: 'P2', head: 66, seat: 77, rc: 435, fc: 795, trail: 95, down: 44, eq: [3, 6, 5, 14], par: [3, 24], ask: 'sum', name: 'segment', inter: 'planes', post: 'two-points', cls: 'HSG', trans: 1 },
  { id: 'B', bike: 'P3', head: 63, seat: 77, rc: 445, fc: 820, trail: 104, down: 46, eq: [3, 6, 5, 22], par: [4, 17], ask: 'part-fc', name: 'line', inter: 'axis-ground', post: 'three-points', cls: 'BVH', trans: 3 },
  { id: 'C', bike: 'P4', head: 64, seat: 75, rc: 430, fc: 790, trail: 98, down: 45, eq: [3, 10, 5, 26], par: [2, 36], ask: 'trail', name: 'ray', inter: 'axle-plane', post: 'collinear', cls: 'PSH', trans: 4 },
  { id: 'D', bike: 'P5', head: 65, seat: 74, rc: 450, fc: 810, trail: 92, down: 47, eq: [3, 2, 5, 10], par: [5, -10], ask: 'part-rc', name: 'line', inter: 'parallel-lines', post: 'line-in-plane', cls: 'RBF', trans: 2 }
];
export const CLASSIFY = { HSG: b => supplement(b.head), BVH: () => 90, PSH: b => b.head, RBF: () => 180 };
export const round = R => ({ ...R, d: derive(R), x: linearPairX(R.eq[0], R.eq[1], R.eq[2], R.eq[3]), xp: linearPairX(R.par[0], R.par[1] + R.head, 0, 0) });

// ---------------------------------------------------------------- practice sheets (A6 item 9): seeded, so sheet n is always the same
export function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0; return s / 4294967296; };
}
const pickOf = r => list => list[Math.floor(r() * list.length)];
const range = (a, b, step = 1) => { const out = []; for (let v = a; v <= b; v += step) out.push(v); return out; };
const shuffle = (r, a) => { const out = a.slice(); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
export const PRACTICE_COUNT = 24;

// Lesson 1: the same drawing relettered at random (every letter unique).
const POOL = 'ABCDEFGHJKLMNPRSTUVWXYZ'.split('');
export function planeSheet(n) {
  const r = rng(1000 + n), pick = pickOf(r), letters = shuffle(r, POOL).slice(0, LETTERS.length);
  const map = Object.fromEntries(LETTERS.map((p, i) => [p, letters[i]]));
  const L = x => map[x];
  const lineKey = pick(['axle', 'ground', 'steer', 'reach']), lp = shuffle(r, LINES[lineKey].pts).slice(0, 2);
  const segs = [['R', 'B', 'the rear-centre'], ['B', 'F', 'the front-centre'], ['Q', 'S', 'the ground trail'], ['B', 'V', 'the stack'], ['V', 'H', 'the reach']];
  const seg = pick(segs), ray = pick([['B', 'R'], ['B', 'F'], ['S', 'G'], ['B', 'T'], ['H', 'N'], ['S', 'U']]);
  const sets = shuffle(r, [['R', 'B', 'F'], ['P', 'Q', 'S'], ['H', 'K', 'S'], ['Z', 'V', 'H'], ['B', 'Z', 'T'], ['Q', 'S', 'G']]).slice(0, 3);
  const odd = pick([['R', 'B', 'H'], ['P', 'Q', 'F'], ['B', 'K', 'S'], ['V', 'H', 'S'], ['R', 'Q', 'S']]);
  const inter = pick([
    { a: 'the steering axis', b: 'the ground line', kind: 'point', at: 'S' },
    { a: 'the seat line', b: 'the axle line', kind: 'point', at: 'B' },
    { a: 'the steering axis', b: 'the reach line', kind: 'point', at: 'H' },
    { a: 'the rear axle', b: 'the frame plane', kind: 'point', at: 'R' },
    { a: 'the frame plane', b: 'the ground plane', kind: 'line', at: 'g' },
    { a: 'the axle line', b: 'the ground line', kind: 'none' }
  ]);
  return { n, map, L, line: { key: lineKey, pts: lp.map(L) }, seg: { pts: [seg[0], seg[1]].map(L), what: seg[2] }, ray: ray.map(L),
    sets: shuffle(r, [...sets, odd]).map(s => ({ pts: s.map(L), right: collinear(s) })), inter: { ...inter, at: inter.at && inter.at !== 'g' ? L(inter.at) : inter.at } };
}

// Lesson 2: a new fictional bike, every number inside the brief's ranges (7,920 head × seat × rc × fc × down combinations, all whole).
export function chartSheet(n) {
  const r = rng(2000 + n), pick = pickOf(r);
  const b = { head: pick(range(63, 66)), seat: pick(range(74, 77)), rc: pick(range(430, 450, 5)), fc: pick(range(780, 820, 5)), trail: pick(range(92, 106)), down: pick(range(40, 50)) };
  return { b, d: derive(b), seg: pick(['sum', 'part-rc', 'part-fc']), ground: pick(['PS', 'trail']), cls: pick(['HSG', 'PSH', 'BVH', 'RBF', 'TBF', 'KBF']) };
}
export const CLASSIFY_SHEET = { ...CLASSIFY, TBF: b => supplement(b.seat), KBF: b => b.down };

// Lesson 3: a head angle 63–66°, a seat angle 74–77°, and a linear-pair equation (3x + c₁), (5x + c₂) with a whole-number x.
export function angleSheet(n) {
  const r = rng(3000 + n), pick = pickOf(r);
  const head = pick(range(63, 66)), seat = pick(range(74, 77)), x = pick(range(12, 20));
  return { head, seat, x, c1: head - 3 * x, c2: 180 - head - 5 * x };
}

// Lesson 4: a head angle 63–66°, one named pair, a same-side interior expression (kx + c) with a whole-number x, and a seat angle.
export const NAMED_PAIRS = [];
for (let i = 1; i <= 8; i++) for (let j = 1; j <= 8; j++) if (i !== j && pairName(i, j) !== 'none' && pairName(i, j) !== 'same-side exterior') NAMED_PAIRS.push([i, j]);
export function transversalSheet(n) {
  const r = rng(4000 + n), pick = pickOf(r);
  const head = pick(range(63, 66)), seat = pick(range(74, 77)), pair = pick(NAMED_PAIRS), k = pick([2, 3, 4, 5]), x = pick(range(10, 30, 5));
  return { head, seat, pair, ang: transversalAngles(head), k, x, c: 180 - head - k * x };
}

// ---------------------------------------------------------------- sources and careers (A11, brief F1–F9)
export const REFS = [
  ['BikeRadar: The ultimate guide to bike geometry and handling (F1, F3, F4, F5, F7)', 'https://www.bikeradar.com/mtb/gear/article/the-ultimate-guide-to-bike-geometry-and-handling-52778/'],
  ['MBR: Mountain bike geometry explained in 9 measurements (F2, F6)', 'https://www.mbr.co.uk/how-to-2/tech-advice/mountain-bike-geometry-326498'],
  ['Canyon: mountain bike geometry guide (F3)', 'https://www.canyon.com/en-us/blog-content/mountain-bike-news/mountain-bike-geometry/b11012023.html'],
  ['U.S. Bureau of Labor Statistics: Industrial Designers (F8)', 'https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm'],
  ['U.S. Bureau of Labor Statistics: Mechanical Engineers', 'https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm'],
  ['O*NET OnLine: Bicycle Repairers, 49-3091.00 (F9)', 'https://www.onetonline.org/link/summary/49-3091.00']
];
export const CAREERS = 'Industrial designers develop concepts for products “such as new bicycles” (U.S. Bureau of Labor Statistics); mechanical engineers design and test devices; bicycle repairers adjust bikes for fit and help customers choose one (O*NET).';

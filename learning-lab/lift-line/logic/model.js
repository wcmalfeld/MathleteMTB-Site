// Lift Line: the one model every lesson, interactive and question uses
// (spec A5). The Summit Express at Ptarmigan Ridge (both fictional) rises
// 250 m over 600 m across, 650 m along the cable (a 5–12–13 triangle), at
// a constant 5.2 m/s, carrying 2,400 riders an hour on four-seat chairs.
// Every number below is computed here with the kit's exact fractions
// (lesson-kit/frac.js, lesson-kit/line.js); nothing is typed in twice.
// Pure; no DOM.

import { Frac, show, gcdInt } from '../../lesson-kit/frac.js';
import { slopeBetween, slopeKind, gradePercent, tableRate, proportionalK, quadrant } from '../../lesson-kit/line.js';

export { Frac, show, slopeBetween, slopeKind, gradePercent, tableRate, proportionalK, quadrant };
export const F = (n, d = 1) => new Frac(n, d);
const q = x => Frac.of(x);
// Numbers the way the lab writes them: exact fractions stay fractions, a minus sign is "−".
export const S = x => show(q(x)).replace(/^-/, '−');
export const frac = x => String(q(x));                       // 5/12, −1/3, 2
export const dp = (x, n) => Number(Number(x).toFixed(n));
export const D = (x, n) => String(dp(x, n)).replace('-', '−');  // a rounded decimal for display
export const pair = p => `(${S(p[0])}, ${S(p[1])})`;
export const thousands = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------------------------------------------------------------- disclaimers (spec A4, B6), word for word
export const FICTION_NOTE = 'Ptarmigan Ridge, the Summit Express and every number about them are fictional, modeled on published specifications of real lifts.';
export const AFFILIATION_NOTE = 'Real lifts named here are cited as examples, and Mathlete has no affiliation with any resort or manufacturer.';
export const MODEL_NOTE = 'This is a simplified model. A real lift’s cable sags between towers, chairs slow down in the terminals and loading isn’t perfectly steady, so real ride times and capacities differ.';
export const SAFETY_NOTE = 'Lifts are designed, built, inspected and run by trained professionals to safety standards. Nothing in this lesson is a lift design, an operating rule or a judgment about whether a lift, slope or condition is safe.';
export const RUN_NOTE = 'A run’s steepness here is a math example, not a trail rating or a guide to what you should ski.';
export const DISCLAIMERS = [FICTION_NOTE + ' ' + AFFILIATION_NOTE, MODEL_NOTE, SAFETY_NOTE, RUN_NOTE];

// ---------------------------------------------------------------- the lift (A5)
export const SUMMIT = { name: 'Summit Express', base: 2400, rise: 250, run: 600, incl: 650, v: F(26, 5), cap: 2400, seats: 4 };

// Everything a lift's numbers imply (the same function serves the final's rounds).
export function model(L) {
  const m = q(L.rise).div(L.run), T = q(L.incl).div(L.v), climb = q(L.rise).div(T), horiz = q(L.run).div(T);
  const chairsPerHour = q(L.cap).div(L.seats);
  return {
    m, grade: gradePercent(m), T, climb, horiz, top: L.base + L.rise, perCable: q(L.rise).div(L.incl),
    k: q(L.cap).div(60), chairsPerHour, chairsPerMinute: chairsPerHour.div(60), gap: q(3600).div(chairsPerHour),
    E: x => q(L.base).add(m.mul(x)),              // elevation at x m across
    d: t => q(L.v).mul(t),                        // metres along the cable after t s
    h: t => climb.mul(t),                         // metres climbed after t s
    Et: t => q(L.base).add(climb.mul(t)),         // elevation after t s
    xt: t => horiz.mul(t),                        // metres across after t s
    R: mins => q(L.cap).div(60).mul(mins)         // riders in mins minutes (a steady flow, A4)
  };
}
export const M0 = model(SUMMIT);
export const triangleOk = L => L.rise ** 2 + L.run ** 2 === L.incl ** 2;

// ---------------------------------------------------------------- the mountain map (plan view; 1 unit = 100 m; origin = base lodge)
export const MAP_SCALE = 100;
export const LANDMARKS = [
  { id: 'lodge', name: 'Base lodge', p: [0, 0] },
  { id: 'bottom', name: 'Bottom terminal B', p: [-4, -1] },
  { id: 'top', name: 'Top terminal T', p: [2, -1] },
  { id: 'patrol', name: 'Patrol hut', p: [3, 4] },
  { id: 'pump', name: 'Snowmaking pump house', p: [-2, 3] }
];
export const landmark = id => LANDMARKS.find(l => l.id === id);
export const quadrantName = p => (quadrant(p) === 'axis' ? 'on an axis (no quadrant)' : 'Quadrant ' + quadrant(p));
export const mapDistance = () => (landmark('top').p[0] - landmark('bottom').p[0]) * MAP_SCALE;

// ---------------------------------------------------------------- the profile and the towers
export const PROFILE = { across: 100, up: 50 };      // metres per square on the profile (A6 lesson 1)
export const TOWER_HEIGHTS = [12, 14, 10, 13, 15, 18, 11, 16, 12];   // fictional (A5)
export const TOWER_DX = 60;
export const TOWERS = TOWER_HEIGHTS.map((h, i) => { const x = TOWER_DX * (i + 1), top = Number(M0.E(x)); return { n: i + 1, name: 'T' + (i + 1), x, top, h, ground: top - h }; });
export const tower = n => TOWERS[n - 1];
export const towerRise = () => M0.m.mul(TOWER_DX);   // 25 m per tower
export const groundIsLine = () => tableRate(TOWERS.map(t => [t.x, t.ground])) !== null;
export const groundSteps = () => TOWERS.slice(1).map((t, i) => t.ground - TOWERS[i].ground);
// Points on the cable a student can pick for the slope triangle: the terminals and the tower tops.
export const CABLE_POINTS = [{ id: 'B', name: 'Bottom terminal', p: [0, SUMMIT.base] }, ...TOWERS.map(t => ({ id: t.name, name: 'Tower ' + t.name, p: [t.x, t.top] })), { id: 'T', name: 'Top terminal', p: [SUMMIT.run, M0.top] }];

// ---------------------------------------------------------------- Lesson 4's contrast segments (A5)
export const SEGMENTS = [
  { id: 'A', name: 'The ride up', p1: [0, 2400], p2: [600, 2650] },
  { id: 'B', name: 'The Ptarmigan Bowl run (on its own profile, from the top)', short: 'The Ptarmigan Bowl run', p1: [0, 2650], p2: [750, 2400] },
  { id: 'C', name: 'The unload ramp', p1: [600, 2650], p2: [620, 2650] },
  { id: 'D', name: 'Tower T5, ground to top', short: 'Tower T5', p1: [300, tower(5).ground], p2: [300, tower(5).top] },
  { id: 'E', name: 'A snowcat road', p1: [200, 2500], p2: [400, 2450] }
].map(s => ({ ...s, short: s.short || s.name, kind: slopeKind(s.p1, s.p2), m: slopeBetween(s.p1, s.p2), rise: s.p2[1] - s.p1[1], run: s.p2[0] - s.p1[0] }));
export const KIND_WORDS = { positive: 'positive', negative: 'negative', zero: 'zero', undefined: 'undefined' };
export const KIND_MARKS = { positive: '↗', negative: '↘', zero: '→', undefined: '↑' };

// ---------------------------------------------------------------- tables for Lessons 5 and 6
export const RIDE_TIMES = [0, 25, 50, 75, 100, 125];
export const rideTable = () => RIDE_TIMES.map(t => [t, Number(M0.d(t))]);
// ln-which: A is the model's constant speed; B and C are fictional (labelled in the lab).
export const TABLE_A = [[0, 0], [25, 130], [50, 260], [75, 390]];
export const TABLE_SLOW = [[0, 0], [10, 20], [20, 60], [30, 112]];     // fictional: a chair slowing in the terminal
export const TABLE_QUEUE = [[0, 12], [1, 20], [2, 24], [3, 26]];       // fictional: a lift-line queue
export const PROPS = {
  d: { name: 'd, distance along the cable (m)', x: 't', rows: [[0, 0], [10, Number(M0.d(10))], [20, Number(M0.d(20))]] },
  h: { name: 'h, metres climbed', x: 't', rows: [[0, 0], [10, Number(M0.h(10))], [20, Number(M0.h(20))]] },
  R: { name: 'R, riders', x: 'm', rows: [[0, 0], [1, Number(M0.R(1))], [2, Number(M0.R(2))]] },
  E: { name: 'E, elevation (m)', x: 't', rows: [[0, Number(M0.Et(0))], [10, Number(M0.Et(10))], [20, Number(M0.Et(20))]] }
};

// ---------------------------------------------------------------- real lifts (brief F1–F5: published figures only)
const YB = 'Doppelmayr Group Yearbook 2023';
export const REAL_LIFTS = [
  { id: 'jordan', name: 'Jordan 8', resort: 'Sunday River, Maine', incl: 1450, rise: 404, v: 6, cap: 3600, src: 'F1' },
  { id: 'bigred', name: 'Big Red Express', resort: 'Whistler Blackcomb, Canada', incl: 2463, rise: 554, v: 5.1, cap: 3600, src: 'F2' },
  { id: 'colter', name: 'Colter', resort: 'Grand Targhee, Wyoming', incl: 1455, rise: 555, v: 5, cap: 2383, src: 'F3' },
  { id: 'disciples', name: 'Disciples 8', resort: 'Boyne Mountain, Michigan', incl: 788, rise: 126, v: 5, cap: 3200, src: 'F4' },
  { id: 'whiteway', name: 'Whiteway Quad', resort: 'Windham Mountain, New York', incl: 519, rise: 118, v: 5, cap: 2400, src: 'F5' },
  { id: 'burns', name: 'Burns Express', resort: 'Deer Valley, Utah', incl: 311, rise: 59, v: 5.5, cap: 2400, src: 'F5' }
].map(l => ({ ...l, perCable: q(l.rise).div(l.incl), fullSpeedTime: q(l.incl).div(q(l.v)) }));
export const realLift = id => REAL_LIFTS.find(l => l.id === id);
export const JORDAN_PUBLISHED_S = 270;   // "just 4.5 minutes" (F7)
export const REAL_RANGES = { vMin: 3, vMax: 6, capMin: 1420, capMax: 4000, perCableMin: 0.156, perCableMax: 0.412 };   // F6 and the F3 note

export const REFS = [
  [`${YB}: detachable chairlifts (Jordan 8, Big Red Express, Colter, Disciples 8, Whiteway Quad, Burns Express, and the ranges of all 34)`, 'https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf'],
  ['Sunday River: Signature Lifts (Jordan 8’s 4.5-minute ride)', 'https://www.sundayriver.com/the-mountain/signature-lifts'],
  ['USDA Forest Service: a ski area’s Master Development Plan appendix (what planners record: slope length, vertical rise, percent grade)', 'https://www.fs.usda.gov/media/233337'],
  ['O*NET OnLine 39-3091.00: Amusement and Recreation Attendants (sample title: Ski Lift Operator)', 'https://www.onetonline.org/link/summary/39-3091.00'],
  ['Lutsen Mountains: Lift Technician job listing', 'https://www.lutsen.com/employment/lift-technician-1'],
  ['OpenStax Elementary Algebra 2e: Understand Slope of a Line', 'https://openstax.org/books/elementary-algebra-2e/pages/4-4-understand-slope-of-a-line'],
  ['Common Core State Standards: Grade 6 Number System, Grade 7 Ratios, Grade 8 Expressions and Functions, High School Functions', 'https://www.thecorestandards.org/Math/Content/8/EE/']
];
export const CAREERS = 'Ski lift operators help riders load and unload (O*NET lists “Ski Lift Operator” as a sample title), and lift technicians inspect, test and maintain lift systems to the U.S. standard, ANSI B77.';

// ---------------------------------------------------------------- the final's four lifts (A9, A10; fictional)
export const ROUNDS = [
  { id: 'A', name: 'Cirque Quad', base: 1950, rise: 140, run: 480, incl: 500, v: F(5), cap: 1800, seats: 4, P: [-3, -2], step: 20, dx: 60, plotX: 240, down: 560, seg: 'undefined' },
  { id: 'B', name: 'Ridge Six', base: 2100, rise: 120, run: 350, incl: 370, v: F(37, 10), cap: 2400, seats: 6, P: [4, -3], step: 30, dx: 70, plotX: 140, down: 600, seg: 'zero' },
  { id: 'C', name: 'Bowl Express', base: 1600, rise: 180, run: 800, incl: 820, v: F(41, 10), cap: 3000, seats: 6, P: [-1, 5], step: 45, dx: 80, plotX: 320, down: 540, seg: 'negative' },
  { id: 'D', name: 'Summit Spur', base: 2250, rise: 110, run: 600, incl: 610, v: F(61, 20), cap: 1500, seats: 4, P: [5, 2], step: 22, dx: 60, plotX: 300, down: 275, seg: 'positive' }
];
const SEG_OF = { undefined: b => [[300, b + 40], [300, b + 52]], zero: b => [[350, b + 120], [365, b + 120]], negative: b => [[100, b + 150], [400, b + 90]], positive: b => [[0, b], [200, b + 45]] };
// The two fictional non-linear tables beside the constant-speed one in f-notlinear.
const curveTables = v => [[[0, 0], [20, 10], [40, 30], [60, 70]], [[0, 15], [20, 45], [40, 60], [60, 68]]];
export function round(R) {
  const k = model(R), top = R.base + R.rise, seg = SEG_OF[R.seg](R.base);
  const offset = Number(k.m.mul(R.plotX));
  // The plotting grid: gridlines every tower spacing across, and up a step that puts the tower on the lattice.
  const snapY = [...Array(Math.abs(offset) + 1).keys()].reverse().find(d => d > 0 && offset % d === 0 && R.rise % (2 * d) === 0 && R.rise / (2 * d) >= 4 && R.rise / (2 * d) <= 10) || 1;
  return {
    ...R, k, top, lines: R.rise / R.step, scaleElev: R.base + R.rise,
    plot: [R.plotX, Number(k.E(R.plotX))], grid: { x: [0, R.run], y: [R.base, top], xStep: R.dx, yStep: 2 * snapY, snap: [R.dx / 2, snapY] },
    pattern: k.m.mul(R.dx), seg, segKind: slopeKind(...seg), downSlope: slopeBetween([0, top], [R.down, R.base]),
    linTable: [0, 20, 40, 60].map(t => [t, Number(q(R.v).mul(t))]), curves: curveTables(R.v)
  };
}

// ---------------------------------------------------------------- practice sheets (A6 item 9): seeded, so sheet n is always the same
export function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0; return s / 4294967296; };
}
const pickOf = r => list => list[Math.floor(r() * list.length)];
const range = (a, b, step = 1) => { const out = []; for (let v = a; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(6))); return out; };
const shuffle = (r, a) => { const out = a.slice(); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
export const PRACTICE_COUNT = 24;

export function mapSheet(n) {
  const r = rng(101 + n), pick = pickOf(r), c = () => pick(range(1, 6));
  const names = shuffle(r, ['Ski school hut', 'Rental shop', 'Lift ticket office', 'Patrol cache', 'Groomer garage', 'Warming hut', 'First-aid post', 'Race shack']);
  const pts = [[c(), c()], [-c(), c()], [-c(), -c()], [c(), -c()]];
  const axis = r() < 0.5 ? [0, pick([-1, 1]) * c()] : [pick([-1, 1]) * c(), 0];
  const marks = shuffle(r, [...pts, axis]).map((p, i) => ({ name: names[i], p }));
  const step = pick([20, 25, 50]), base = pick([1800, 2000, 2200, 2400]), lines = pick(range(2, 8));
  const asked = marks.filter(m => quadrant(m.p) !== 'axis');
  return { marks, quad: asked[0], read: asked[1], axisMark: marks.find(m => quadrant(m.p) === 'axis'), step, base, lines, elev: base + lines * step };
}
export function surveySheet(n) {
  const r = rng(202 + n), pick = pickOf(r);
  const dx = pick([50, 60, 70, 80]), climb = pick(range(10, 40)), base = pick(range(1500, 2500, 50));
  const towers = [1, 2, 3, 4].map(k => [k * dx, base + k * climb]);
  return { dx, climb, base, towers, next: [5 * dx, base + 5 * climb], grid: { x: [0, 6 * dx], y: [base, base + 6 * climb], xStep: dx, yStep: climb, snap: [dx / 2, climb / 2] } };
}
export function slopeSheet(n) {
  const r = rng(303 + n), pick = pickOf(r);
  const ok = [];
  for (const rise of range(100, 300, 10)) for (const run of range(300, 900, 10)) { const m = q(rise).div(run); if (m.d <= 40 && m.d > 1) ok.push([rise, run]); }
  const [rise, run] = pick(ok), x1 = pick(range(0, 300, 50)), y1 = pick(range(1600, 2600, 50));
  const p1 = [x1, y1], p2 = [x1 + run, y1 + rise], m = slopeBetween(p1, p2);
  return { p1, p2, rise, run, m, grade: gradePercent(m) };
}
export function segmentSheet(n) {
  const r = rng(404 + n), pick = pickOf(r), c = () => pick(range(-8, 8)), nz = () => pick([...range(-6, -1), ...range(1, 6)]);
  const make = kind => {
    for (;;) {
      const p1 = [c(), c()];
      const d = kind === 'zero' ? [Math.abs(nz()), 0] : kind === 'undefined' ? [0, nz()] : (() => { const run = Math.abs(nz()), rise = Math.abs(nz()); return [run, kind === 'positive' ? rise : -rise]; })();
      const p2 = [p1[0] + d[0], p1[1] + d[1]];
      if (Math.abs(p2[0]) <= 9 && Math.abs(p2[1]) <= 9) return { p1, p2, kind: slopeKind(p1, p2), m: slopeBetween(p1, p2) };
    }
  };
  return { segs: shuffle(r, ['positive', 'negative', 'zero', 'undefined'].map(make)) };
}
export function rideSheet(n) {
  const r = rng(505 + n), pick = pickOf(r);
  for (;;) {
    const v = q(pick(range(30, 60))).div(10), climb = q(pick(range(1, 6))).div(2), base = pick(range(1500, 2600, 50));
    const ratio = Number(climb.div(v));
    if (ratio < REAL_RANGES.perCableMin || ratio > REAL_RANGES.perCableMax) continue;
    const times = [10, 20, 50], table = times.map(t => [t, Number(v.mul(t))]);
    const linear = r() < 0.5, steps = [0, 10, 20, 30];
    const second = steps.map((t, i) => [t, Number(q(base).add(climb.mul(t))) + (!linear && i === 3 ? 5 : 0)]);
    return { v, climb, base, times, table, second, linear };
  }
}
export function capacitySheet(n) {
  const r = rng(606 + n), pick = pickOf(r);
  const cap = pick(range(1500, 3960, 60)), k = cap / 60, w = pick(range(5, 30)), c = pick([10, 20, 30, 50]);
  const P = [[1, k], [2, 2 * k], [w, w * k]], Lt = [[1, k + c], [2, 2 * k + c], [w, w * k + c]], N = [[1, k], [2, 3 * k], [w, w * w * k]];
  const order = shuffle(r, [['P', P], ['L', Lt], ['N', N]]);
  return { cap, k, w, tables: order };
}
export { gcdInt };

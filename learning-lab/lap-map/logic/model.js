// Lap Map: the one model every lesson, interactive and question uses (spec
// A5). Fallow Ridge Racing, the Fallow Ridge venue, Marisol Quint, Dev
// Halloran, the course, every waypoint and every map coordinate are
// fictional ("fictional map coordinates on a local grid"). The map grid's
// facts come from the USGS UTM fact sheet and the course rules from the UCI's
// regulations (brief F1–F17). Every answer is computed here with the kit's
// exact coordinate geometry (lesson-kit/coords.js, on frac.js, line.js,
// polygons.js and triangles.js); nothing is typed in twice. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { slopeBetween, slopeKind } from '../../lesson-kit/line.js';
import { midpoint, dist2, isParallel, quadName } from '../../lesson-kit/polygons.js';
import { sqrtExact, surdText, bySides, byAnglesSq } from '../../lesson-kit/triangles.js';
import { distance, endpoint, perpSlope, lineThrough, lineText, pointSlopeText, ascii, perpBisector, sameLine, onLine, translate, placeAtOrigin, classifyBySlopes, quadProblem } from '../../lesson-kit/coords.js';

export { Frac, slopeBetween, slopeKind, midpoint, dist2, isParallel, quadName, sqrtExact, surdText, bySides, byAnglesSq,
  distance, endpoint, perpSlope, lineThrough, lineText, pointSlopeText, ascii, perpBisector, sameLine, onLine, translate, placeAtOrigin, classifyBySlopes, quadProblem };
export const F = x => (x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: thousands with commas, a minus sign is "−", fractions stay fractions.
export const S = x => {
  if (x instanceof Frac && x.d !== 1) return String(x);   // a slope stays a fraction: 3/4, −15/8
  const t = show(F(x)).replace(/^-/, '−');
  if (t.includes('/')) return t;
  const [i, d] = t.replace('−', '').split('.'), w = i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : i;
  return (t.startsWith('−') ? '−' : '') + w + (d ? '.' + d : '');
};
// A point never takes thousands commas: (1050, 380), not (1,050, 380), which reads as three numbers.
export const PT = p => `(${S(p[0]).replace(/,/g, '')}, ${S(p[1]).replace(/,/g, '')})`;
export const R2 = v => (Math.round(v * 100) / 100).toFixed(2);
// A distance as text: "300" or "200√13 ≈ 721.11".
export const DT = d => (d.rad === 1 ? S(d.coef) : `${surdText(d)} ≈ ${R2(d.value)}`);
export const eqPt = (a, b) => F(a[0]).eq(F(b[0])) && F(a[1]).eq(F(b[1]));
export const num = f => Number(F(f));
export const slopeText = m => (m === null ? 'undefined' : S(m));

// ---------------------------------------------------------------- the crew (fictional; A1)
export const CREW = { org: 'Fallow Ridge Racing', venue: 'Fallow Ridge', designer: 'Marisol Quint', lead: 'Dev Halloran', sheet: 'Venue Map Sheet', race: 'XCO race' };

// ---------------------------------------------------------------- disclaimers (brief B6, spec A4 and B6), word for word
export const FICTION_NOTE = 'The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI’s real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn’t affiliated with the UCI or any event.';
export const MAP_NOTE = 'Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map.';
export const SAFETY_NOTE = 'This lab practises coordinate geometry. It isn’t guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules.';
export const MODEL_NOTE = 'This placement rule is the lab’s model, not a UCI rule.';
export const DISCLAIMERS = [FICTION_NOTE, MAP_NOTE, SAFETY_NOTE];
export const OFFICIALS_NOTE = 'Every placement on this map is checked by the race officials before race day.';
export const COORDS_LABEL = 'Fictional map coordinates on a local grid, in metres.';

// ---------------------------------------------------------------- what's real (A4, from the brief; quoted word for word)
export const GRID_FACT = 'Map grids are “two sets of straight, parallel lines, uniformly spaced, each set perpendicular to the other”. On the UTM grid, “coordinates are measured north and east in meters”, and on USGS 7.5-minute maps “the UTM grid lines are indicated at intervals of 1,000 meters”. A point’s easting is the value of the nearest grid line west of it plus its distance east of that line: the fact sheet’s own example is the point at 357,800 E, 4,276,750 N. (USGS Fact Sheet 077-01)';
export const ARROW_FACT = '“An arrow is located 10 m before each junction, at the junction and 10 m after the junction to confirm that the correct route has been followed.” (UCI Cycling Regulations, Part 4)';
export const START_FACT = 'At UCI World Championships and World Cups the start zone must “be at least 8 metres wide for at least 50 metres before the start line” and “at least 8 metres wide for at least 100 metres after the start line”. (UCI Cycling Regulations, Part 4)';
export const FINISH_FACT = 'At those events the finish zone must be “at least 8 metres wide for at least 80 metres”. (UCI Cycling Regulations, Part 4)';
export const FEED_FACT = 'Feed zones must be on “flat or uphill sections which are slow and wide enough”, “long enough and reasonably evenly spaced around the course”, and the technical delegate, with the organiser, “decides on the distribution and location” of feed zones. (UCI Cycling Regulations, Part 4)';
export const XCC_FACT = 'For short track (XCC), “The distance of the course must not be more than 2 km”. (UCI Cycling Regulations, Part 4)';
export const CROWD_FACT = 'A course “should use an attractive lay-out to encourage easy viewing for spectators”, and at World Championships and World Cups there must be “at least 6 crossing points for spectators”. (UCI Cycling Regulations, Part 4)';
export const WORLDS_FACT = 'At the 2024 UCI Mountain Bike World Championships in Pal Arinsal, Andorra, the XCO laps were 4.0 km: elite men rode 7 laps and elite women 6. There was “1 double Feed & Tech zone”, and elite riders carried a GPS tracker “for TV graphics purpose”. Named as context only. (Pal Arinsal 2024, Communiqué n°14)';
export const CROSSING_FACT = 'A road design manual gives a 90° crossing as the way “to minimize the crossing distance”. It isn’t a race rule; the lab uses it only as the geometric reason its crossings are drawn perpendicular. (Texas DOT Roadway Design Manual §18.5.5)';
export const CAREERS = 'Careers: Cartographers and photogrammetrists “collect, analyze, and interpret geographic information to create and update maps” (median pay $81,390, May 2025, BLS). Surveying and mapping technicians “collect data and make maps of the Earth’s surface” (median pay $54,240, May 2025, BLS). In the race rules, the UCI technical delegate decides where the feed zones go, with the organiser.';
export const REFS = [
  ['USGS Fact Sheet 077-01, The Universal Transverse Mercator (UTM) Grid', 'https://pubs.usgs.gov/fs/2001/0077/report.pdf'],
  ['UCI Cycling Regulations, Part 4: Mountain Bike, 2026 edition', 'https://assets.ctfassets.net/761l7gh5x5an/6qYIYIddcAPjN248n7tVDI/952938d168fc58dff91242d076230446/4-MTB-20260101-E.pdf'],
  ['2024 UCI Mountain Bike World Championships, Pal Arinsal: Communiqué n°14, XCO Race configuration', 'https://events.palarinsal.com/sites/default/files/2024-08/2024_UCI_MTB_WCH_Pal_Arinsal_C14_XCO_Race_Configuration.pdf'],
  ['Texas Department of Transportation, Roadway Design Manual §18.5.5', 'https://www.txdot.gov/manuals/des/rdw/chapter-18-bicycle-facilities-/18-5-intersections-and-crossings/18-5-5-mid-block-shared-use-path-crossings.html'],
  ['US Bureau of Labor Statistics, Cartographers and Photogrammetrists', 'https://www.bls.gov/ooh/architecture-and-engineering/cartographers-and-photogrammetrists.htm'],
  ['US Bureau of Labor Statistics, Surveying and Mapping Technicians', 'https://www.bls.gov/ooh/architecture-and-engineering/surveying-and-mapping-technicians.htm']
];

// ---------------------------------------------------------------- the venue map (A5; metres on the local grid)
export const REAL0 = [512000, 4381000];                 // the grid's corner lines, E and N (fictional)
export const real = p => [REAL0[0] + num(p[0]), REAL0[1] + num(p[1])];
export const B = [150, 100], L = [180, 140], E = [240, 220];
export const W1 = [330, 340], W2 = [810, 700], W3 = [1050, 380], W4 = [840, 100];
export const LAP = [B, W1, W2, W3, W4];
export const J = [570, 520], K = [570, 100];
export const ARROW_BEFORE = [562, 514], ARROW_AFTER = [578, 526], ARROW_XCC = [570, 510];
export const J2 = [930, 220], J2_AFTER = [924, 212];
export const J3 = [690, 610], J3_AFTER = [698, 616];       // a junction on the climb (kc-m-2)
export const BOX = { P: [154, 97], Q: [244, 217], R: [236, 223], S: [146, 103] };
export const BOX_PTS = [BOX.P, BOX.Q, BOX.R, BOX.S];
export const STAKE1 = [184, 137], STAKE2 = [176, 143];
export const FZ = [495, 100], FL = [300, 100];
export const FIN = [[300, 96], [380, 96], [380, 104], [300, 104]];
export const X2P = [840, 660], X3P = [600, 100], X4P = [1020, 340];
export const MED = [80, 340], TOWER = [260, 180], N = [930, 540];
export const PAD_SQ = [[400, 200], [460, 280], [540, 220], [480, 140]];
export const PAD_RH = [[400, 200], [460, 280], [560, 280], [500, 200]];
export const RIGHT_T = [[0, 0], [40, 30], [-30, 40]];       // kc-c-3

// Every named point on the map (the points table, the pickers and the sheet).
export const POINTS = [
  ['B', B, 'back of the start zone'], ['L', L, 'the start line’s centre'], ['E', E, 'the end of the start zone'],
  ['W1', W1, 'end of the start straight'], ['W2', W2, 'top of the climb'], ['W3', W3, 'the far corner'], ['W4', W4, 'foot of the descent'],
  ['J', J, 'the short-track junction'], ['K', K, 'where the cut-through meets the bottom straight'], ['J₂', J2, 'a second junction, on the descent'],
  ['FZ', FZ, 'the double feed and tech zone'], ['F', FL, 'the finish line’s centre'], ['M', MED, 'the medical post'], ['T', TOWER, 'the announcer’s tower'],
  ['N', N, 'halfway down W2 → W3'],
  ['P', BOX.P, 'start box stake'], ['Q', BOX.Q, 'start box stake'], ['R', BOX.R, 'start box stake'], ['S', BOX.S, 'start box stake']
];
export const PT_OF = Object.fromEntries(POINTS.map(([k, p]) => [k, p]));
// The lap's sections and the cut-through, in riding order.
export const SECTIONS = [
  { id: 'start', name: 'the start straight', a: 'B', b: 'W1' }, { id: 'climb', name: 'the climb', a: 'W1', b: 'W2' },
  { id: 'desc1', name: 'the descent W2 → W3', a: 'W2', b: 'W3' }, { id: 'desc2', name: 'the descent W3 → W4', a: 'W3', b: 'W4' },
  { id: 'bottom', name: 'the bottom straight', a: 'W4', b: 'B' }, { id: 'cut', name: 'the cut-through', a: 'J', b: 'K' }
];
export const SECTION_OF = Object.fromEntries(SECTIONS.map(s => [s.id, s]));

// ---------------------------------------------------------------- key values (A5), all computed
export const SIDES = LAP.map((p, i) => distance(p, LAP[(i + 1) % LAP.length]));
export const LAP_LEN = SIDES.reduce((t, s) => t + s.value, 0);                                       // 2,340
export const XCC = [B, W1, J, K];
export const XCC_SIDES = XCC.map((p, i) => distance(p, XCC[(i + 1) % XCC.length]));
export const XCC_LEN = XCC_SIDES.reduce((t, s) => t + s.value, 0);                                   // 1,440
export const BOX_W = distance(BOX.Q, BOX.R), BOX_L = distance(BOX.P, BOX.Q);                          // 10, 150
export const BOX_PER = 2 * (BOX_L.value + BOX_W.value);                                                // 320
export const BOX_PLACED = placeAtOrigin(BOX_PTS);                                                      // (0, 0), (90, 120), (82, 126), (−8, 6)
export const W1W3 = distance(W1, W3), JN = distance(J, N);                                            // 200√13, 100√13
export const START_LINE = lineThrough(B, slopeBetween(B, W1));                                        // y = 4/3x − 100
export const CLIMB_LINE = lineThrough(W1, slopeBetween(W1, W2));
export const DESC1_LINE = lineThrough(W2, slopeBetween(W2, W3));                                      // y = −4/3x + 1780
export const DESC2_LINE = lineThrough(W3, slopeBetween(W3, W4));                                      // y = 4/3x − 1020
export const BOTTOM_LINE = lineThrough(W4, slopeBetween(W4, B));                                      // y = 100
export const CUT_LINE = lineThrough(J, slopeBetween(J, K));                                           // x = 570
export const X1_LINE = lineThrough(E, perpSlope(slopeBetween(B, W1)));                                // y = −3/4x + 400
export const X2_LINE = lineThrough(X2P, perpSlope(slopeBetween(W2, W3)));                             // y = 3/4x + 30
export const X3_LINE = lineThrough(X3P, perpSlope(slopeBetween(W4, B)));                              // x = 600
export const X4_LINE = lineThrough(X4P, perpSlope(slopeBetween(W3, W4)));                             // y = −3/4x + 1105
export const TOWER_LINE = perpBisector(L, FL);                                                         // y = 3x − 600
export const CROSSINGS = [['X₁', E, X1_LINE, 'start'], ['X₂', X2P, X2_LINE, 'desc1'], ['X₃', X3P, X3_LINE, 'bottom'], ['X₄', X4P, X4_LINE, 'desc2']];

// ---------------------------------------------------------------- the model's own checks (the tests repeat them independently)
export const MODEL_OK = [
  [B, L, E, W1].every(p => onLine(START_LINE, p)),
  eqPt(midpoint(B, W1), E), eqPt(midpoint(W1, W2), J), eqPt(midpoint(ARROW_BEFORE, ARROW_AFTER), J),
  !eqPt(midpoint(ARROW_BEFORE, ARROW_XCC), J), quadName(BOX_PTS) === 'rectangle', onLine(X1_LINE, MED), onLine(TOWER_LINE, TOWER)
].every(Boolean);

// ---------------------------------------------------------------- lesson answers (for "no practice or final value repeats a lesson answer", A9)
export const LESSON_NUMS = new Set([300, 600, 400, 350, 690, 2340, 1440, 320, 250, 800, 50, 480, 360, 150, 10, 340, 721.11, 0, -1]);
export const LESSON_SLOPES = ['4/3', '3/4', '−4/3', '−3/4', '−24/7', '7/24', '0', '1/18'];
export const LESSON_PTS = [[570, 520], [495, 100], [195, 160], [936, 228], [330, 340], [176, 143], [566, 512], [240, 120], [930, 540], [682, 604], [435, 100], [80, 8], [90, 120], [82, 126], [-8, 6]];

// ---------------------------------------------------------------- practice spaces (A6 item 9), with the key script's rules
export const pick = (list, n) => list[((n % list.length) + list.length) % list.length];
const add = (a, b) => [F(a[0]).add(F(b[0])), F(a[1]).add(F(b[1]))];
const DIRS = [[3, 4], [4, 3], [5, 12], [12, 5], [8, 15], [15, 8]];
export const DIST_FROM = [300, 300];
// p-d-dist: from (300, 300) along a Pythagorean direction, east or west, × 20, 30 or 40; lengths that are lesson answers left out (28)
export const P_DIST = [];
for (const [a, b] of DIRS) for (const sx of [1, -1]) for (const k of [20, 30, 40]) { const q = [300 + sx * a * k, 300 + b * k], d = distance(DIST_FROM, q); if (d.rad === 1 && !LESSON_NUMS.has(d.value)) P_DIST.push(q); }
// The final's four rounds (A10).
export const ROUNDS = [
  { id: 'A', dist: [[120, 60], [600, 260]], perim: [27, 36], pyth: [[200, 150], [520, 390]], mid: [[230, 470], [610, 90]], end: [[450, 300], [456, 308]], centre: [[300, 200], [360, 280], [328, 304], [268, 224]],
    slope: [[100, 300], [580, 500]], perp: [80, 150], cls: [[100, 100], [220, 260], [140, 320], [20, 160]], si: [[200, 50], [3, 4]], perpLine: [[2, 1], [10, 1], [100, 300]], bis: [[100, 200], [300, 300]],
    place: [[230, 140], [350, 300], [310, 330], [190, 170]], midseg: [[100, 600], [200, 100], [680, 300]], quad: [[300, 100], [420, 260], [300, 500], [180, 260]] },
  { id: 'B', dist: [[90, 610], [390, 210]], perim: [36, 48], pyth: [[640, 90], [160, 290]], mid: [[150, 620], [470, 300]], end: [[630, 410], [638, 416]], centre: [[500, 320], [740, 140], [800, 220], [560, 400]],
    slope: [[90, 600], [330, 150]], perp: [210, 200], cls: [[100, 100], [400, 100], [500, 300], [200, 300]], si: [[120, 300], [-5, 4]], perpLine: [[-3, 5], [40, 1], [300, 600]], bis: [[40, 80], [200, 200]],
    place: [[500, 220], [740, 40], [800, 120], [560, 300]], midseg: [[400, 50], [150, 150], [0, 510]], quad: [[200, 100], [440, 280], [260, 520], [20, 340]] },
  { id: 'C', dist: [[700, 150], [400, 870]], perim: [45, 60], pyth: [[110, 520], [380, 160]], mid: [[90, 140], [530, 360]], end: [[300, 520], [294, 528]], centre: [[200, 500], [200, 620], [260, 620], [260, 500]],
    slope: [[400, 100], [470, 340]], perp: [-120, 50], cls: [[100, 100], [500, 100], [400, 300], [200, 300]], si: [[90, 10], [2, 3]], perpLine: [[4, 1], [-7, 1], [80, 200]], bis: [[500, 100], [300, 500]],
    place: [[620, 380], [620, 470], [608, 470], [608, 380]], midseg: [[50, 50], [100, 500], [340, 950]], quad: [[100, 100], [400, 100], [580, 340], [280, 340]] },
  { id: 'D', dist: [[60, 90], [510, 330]], perim: [50, 120], pyth: [[300, 700], [1020, 400]], mid: [[700, 80], [260, 540]], end: [[720, 260], [728, 254]], centre: [[700, 300], [820, 390], [760, 470], [640, 380]],
    slope: [[100, 500], [600, 380]], perp: [200, -90], cls: [[100, 100], [400, 150], [350, 400], [50, 250]], si: [[400, 700], [-3, 2]], perpLine: [[-2, 7], [5, 1], [140, 100]], bis: [[100, 100], [100, 400]],
    place: [[150, 610], [90, 530], [250, 410], [310, 490]], midseg: [[600, 100], [500, 150], [290, 870]], quad: [[100, 200], [260, 80], [350, 200], [190, 320]] }
];
export const PERIM_FROM = [400, 100];
// The loop of a perimeter item: from (400, 100), along (3k, 4k), then (−4j, 3j): a right triangle with whole sides.
export const perimLoop = (k, j) => { const p2 = add(PERIM_FROM, [3 * k, 4 * k]); return [PERIM_FROM.map(F), p2, add(p2, [-4 * j, 3 * j])]; };
export const loopLength = pts => pts.reduce((t, p, i) => t + distance(p, pts[(i + 1) % pts.length]).value, 0);
export const FINAL_NUMS = new Set(ROUNDS.flatMap(X => [distance(...X.dist).value, loopLength(perimLoop(...X.perim)), distance(midpoint(X.midseg[0], X.midseg[1]), midpoint(X.midseg[0], X.midseg[2])).value]));
// p-d-perim: the same right triangle with legs 5k and 5j from 3-4-5 and 5-12-13 multiples; perimeters that are lesson or final answers left out (12)
export const P_PERIM = [];
for (const [a, b] of [[3, 4], [5, 12]]) for (let t = 2; t <= 12; t++) { const pts = perimLoop(a * t, b * t); const per = loopLength(pts); if (!LESSON_NUMS.has(per) && !FINAL_NUMS.has(per)) P_PERIM.push([a * t, b * t]); }
// p-m-mid, p-s-slope, p-s-perp: pairs of six fixed venue points (15)
export const SIX = [[120, 80], [460, 300], [800, 140], [300, 620], [700, 560], [980, 420]];
export const P_PAIRS = [];
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) P_PAIRS.push([SIX[i], SIX[j]]);
// p-m-end: a junction from SIX × an arrow 10 m along ±(6, 8) or ±(8, 6) (24)
export const P_END = [];
for (const jn of SIX) for (const v of [[6, 8], [-6, -8], [8, 6], [-8, -6]]) P_END.push([jn, add(jn, v)]);
// p-l-line and p-l-perp: a point from SIX × a slope whose line (or whose perpendicular line) has a whole intercept (56 each)
const SL = [[1, 2], [-1, 2], [2, 3], [-2, 3], [3, 4], [-3, 4], [4, 3], [-4, 3], [3, 2], [-3, 2], [5, 4], [-5, 4]];
export const P_LINE = [], P_PERP = [];
for (const pt of SIX) for (const [a, b] of SL) { const s = new Frac(a, b); if (lineThrough(pt, s).b.d === 1) P_LINE.push([pt, s]); if (lineThrough(pt, perpSlope(s)).b.d === 1) P_PERP.push([pt, s]); }
// p-c-class: five kinds × four base sides (20)
export const P_CLASS = [];
for (const u of [[60, 80], [80, 60], [50, 120], [120, 50]]) {
  const A0 = [300, 300], rot = [-u[1], u[0]], half = [-u[1] / 2, u[0] / 2], refl = [u[0], -u[1]];
  P_CLASS.push(['square', [A0, add(A0, u), add(add(A0, u), rot), add(A0, rot)]], ['rectangle', [A0, add(A0, u), add(add(A0, u), half), add(A0, half)]],
    ['rhombus', [A0, add(A0, u), add(add(A0, u), refl), add(A0, refl)]], ['parallelogram', [A0, add(A0, u), add(add(A0, u), [150, 0]), add(A0, [150, 0])]],
    ['kite', [A0, add(A0, u), add(A0, [(u[0] + rot[0]) * 1.5, (u[1] + rot[1]) * 1.5]), add(A0, rot)]]);
}

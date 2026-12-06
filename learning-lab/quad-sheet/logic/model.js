// Quad Sheet: the one model every lesson, interactive and question uses (spec
// A5). The Cinder Ridge Trail Alliance, Mara Quinn, Cinder Ridge, its trails,
// the sheet's contour interval, Cinder Knob's height and the relief model are
// fictional; the 1:24,000 scale, the other USGS scales and the accuracy
// standard come from the USGS (brief F1–F3). Every answer below is computed
// here with the kit's exact fractions, its dilation and translation rules and
// its exact roots (lesson-kit/frac.js, transforms.js, triangles.js); nothing is
// typed in twice. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { hypotenuse } from '../../lesson-kit/triangles.js';
import { translate, dilate, vectorBetween } from '../../lesson-kit/transforms.js';

export { Frac, show, hypotenuse, translate, dilate, vectorBetween };
export const q = (x, d) => (d !== undefined ? new Frac(x, d) : x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: exact decimals, thousands with commas, a minus sign is "−".
export const S = x => {
  const t = show(q(x)).replace(/^-/, '−');
  if (t.includes('/')) return t;
  const [i, d] = t.replace('−', '').split('.'), w = i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : i;
  return (t.startsWith('−') ? '−' : '') + w + (d ? '.' + d : '');
};
export const r1 = v => Math.round(Number(v) * 10) / 10;
export const r2 = v => Math.round(Number(v) * 100) / 100;
export const pt = p => `(${p.map(v => S(v)).join(', ')})`;
export const vec = v => `⟨${v.map(x => S(x)).join(', ')}⟩`;
// A ratio as a fraction with its decimal: "2/3 ≈ 0.67", "4/5 = 0.8".
export const FR = f => { f = q(f); if (f.d === 1) return S(f); const t = show(f); return t.includes('/') ? `${String(f)} ≈ ${r2(f)}` : `${String(f)} = ${S(f)}`; };

// ---------------------------------------------------------------- disclaimers (brief §10, spec A4, B6), word for word
export const FICTION_NOTE = 'The ridge, its trails, the trail alliance and every distance in this lab are fictional, drawn in the style of a USGS 1:24,000 topographic map.';
export const STRAIGHT_NOTE = 'Map distances are horizontal and measured along straight segments, so a real trail is a little longer than the map says.';
export const ROUTE_NOTE = 'This lab is about scale, not route choice: it gives no riding, navigation-safety or trail advice. Real rides need current maps and local trail information.';
export const EXAGGERATION_NOTE = 'The relief model’s 2× vertical exaggeration is a design choice made for this lesson, not a standard.';
export const AFFILIATION_NOTE = 'Real organizations (the USGS and others) are named as context only; none is affiliated with Mathlete.';
export const DISCLAIMERS = [FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE, EXAGGERATION_NOTE, AFFILIATION_NOTE];
export const MAP_NOTES = [FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE];   // page 1 of the ride map (B6)
export const SOLID_NOTE = 'For volume, the ridge piece is modelled as a simple solid, a triangular prism. Only the ratio (k³) matters, and that holds for any shape.';
export const PARALLEL_NOTE = 'The Middle Line runs exactly parallel to Ridge Traverse: a designed teaching case. Real connectors are rarely exactly parallel.';
export const ENLARGE_NOTE = 'The pocket map is an exact enlargement of the sheet, then moved onto the page. Real map-making also redraws and relabels.';

// ---------------------------------------------------------------- what's real (A4, from the brief)
export const SCALE_FACT = 'USGS 7.5-minute topographic maps of the 48 contiguous states and Hawaii are published at 1:24,000: “one inch on the map equals 24,000 inches (2,000 feet) on the ground.” Alaska’s 7.5-minute maps are at 1:25,000. (USGS)';
export const SERIES_FACT = 'The USGS also publishes maps at 1:100,000 and 1:250,000, and Alaska’s primary scale is 1:63,360, where “1 inch represents 1 mile”. “The larger the map scale, the more detail shown.” (USGS)';
export const ACCURACY_FACT = '“At least 90 percent of horizontal points tested on a 7.5 minute, 1:24,000-scale map must be accurate to within one-fiftieth of an inch on the map (40 feet on the ground).” Elevations must be within one-half the contour interval. (USGS)';
export const TRAILS_FACT = '“If you want to download a topographic map that includes trails, then US Topo and topoBuilder are your best options”; the USGS refreshes its trail data “every 1-3 years from Federal Land Management Agencies”, and its updated topo maps “feature more trails”. (USGS)';
export const RELIEF_FACT = '“In a raised relief map, elevation is exaggerated or scaled to make topography easier to see and understand.” “Designers decide how much vertical exaggeration to apply”, and models may be “CNC-milled or 3D-printed using digital elevation data”. (Whiteclouds, a relief-map maker)';
export const CAREERS = 'Careers: cartographers and photogrammetrists “collect, analyze, and interpret geographic information”; reported job titles include Cartographer, Digital Cartographer and Mapper (O*NET 17-1021.00).';
export const REFS = [
  ['USGS FAQ: Why are USGS topographic maps called “quadrangles”?', 'https://www.usgs.gov/faqs/why-are-usgs-topographic-maps-called-quadrangles'],
  ['USGS, Topographic Mapping (online edition, historical reference)', 'https://pubs.usgs.gov/gip/topomapping/topo.html'],
  ['USGS, Q&As About USGS Trail Data', 'https://www.usgs.gov/national-digital-trails/qas-about-usgs-trail-data'],
  ['USGS, USGS Maps Will Help You Explore the Great Outdoors (2020)', 'https://www.usgs.gov/news/usgs-maps-will-help-you-explore-great-outdoors'],
  ['Whiteclouds, What Is a Raised Relief Map?', 'https://www.whiteclouds.com/what-is/what-is-a-raised-relief-map/'],
  ['O*NET 17-1021.00, Cartographers and Photogrammetrists', 'https://www.onetonline.org/link/summary/17-1021.00']
];

// ---------------------------------------------------------------- the alliance and the sheet (A1, A5)
export const ALLIANCE = { name: 'Cinder Ridge Trail Alliance', coordinator: 'Mara Quinn', ridge: 'Cinder Ridge', knob: 'Cinder Knob', card: 'Cinder Ridge Pocket Ride Map' };
export const SCALE = 24000, POCKET_SCALE = 12000, ALASKA = 63360, MILE = 5280, IN_PER_FT = 12;
export const ftPerIn = scale => q(scale).div(IN_PER_FT);              // 1:24,000 → 2,000 ft per map inch
export const FT_PER_IN = ftPerIn(SCALE), POCKET_FT_PER_IN = ftPerIn(POCKET_SCALE);
export const toFt = (mapIn, scale = SCALE) => q(mapIn).mul(ftPerIn(scale));
export const toMap = (feet, scale = SCALE) => q(feet).div(ftPerIn(scale));
export const toMiles = feet => q(feet).div(MILE);
export const WINDOW = { w: 4, h: 5 };                                  // map inches, origin O at the lower-left corner
export const PAGE = { w: q(8.5), h: q(11) };                           // Letter
export const PTS = { P: [q(1), q(1)], Q: [q(1), q(2.5)], R: [q(3), q(2.5)], S: [q(1), q(1.6)], U: [q(1.8), q(1.6)] };
export const NAMES = { P: 'Cinder Ridge Trailhead', Q: 'Knob Junction', R: 'Ash Saddle', S: 'the Middle Line’s west end', U: 'the Middle Line’s east end' };
const len = (A, B) => hypotenuse(q(B[0]).sub(A[0]), q(B[1]).sub(A[1])).coef;   // every trail on the sheet has a whole-number-of-tenths length
export const TRAILS = [
  { id: 'creek', name: 'Creek Climb', from: 'P', to: 'Q', len: len(PTS.P, PTS.Q), style: 'solid' },
  { id: 'traverse', name: 'Ridge Traverse', from: 'Q', to: 'R', len: len(PTS.Q, PTS.R), style: 'dashed' },
  { id: 'return', name: 'Return Run', from: 'R', to: 'P', len: len(PTS.R, PTS.P), style: 'dotted' }
];
export const TRAIL = Object.fromEntries(TRAILS.map(t => [t.id, t]));
export const PQ = TRAIL.creek.len, QR = TRAIL.traverse.len, PR = TRAIL.return.len;
export const LOOP = PQ.add(QR).add(PR);
export const MIDDLE = { PS: len(PTS.P, PTS.S), PU: len(PTS.P, PTS.U), SU: len(PTS.S, PTS.U) };
MIDDLE.SQ = PQ.sub(MIDDLE.PS); MIDDLE.UR = PR.sub(MIDDLE.PU);
// The angle at the trailhead (rendering and the 53° item only: legs 1.5 and 2 → atan(2/1.5) = 53.13°).
export const ANGLE_P = Math.round(Math.atan2(Number(QR), Number(PQ)) * 180 / Math.PI);
export const LOOP_AREA = PQ.mul(QR).div(2);                           // right angle at Q
export const KNOB_LOOP = [q(1.2), q(1.6), q(2.0)], SPUR_LOOP = [q(1), q(2), q(2.5)], MAIN_LOOP = [PQ, QR, PR];

// ---------------------------------------------------------------- the side-splitter (Lesson 2)
// A connector from a point at distance a along a side of length A, parallel to the side c, meets the other side (length B) at a·B/A.
export const splitOther = (PS, SQ, PU) => q(PU).mul(SQ).div(PS);       // PS/SQ = PU/UR → UR
export const isParallel = (a, b, c, d) => q(a).div(b).eq(q(c).div(d));
export const middleAt = PSv => { const k = q(PSv).div(PQ); return { PS: q(PSv), SQ: PQ.sub(PSv), PU: PR.mul(k), UR: PR.sub(PR.mul(k)), SU: QR.mul(k), k }; };

// ---------------------------------------------------------------- similarity
const sorted = a => [...a].map(x => q(x)).sort((x, y) => Number(x) - Number(y));
export const ratios = (a, b) => { const A = sorted(a), B = sorted(b); return A.map((x, i) => B[i].div(x)); };
export const similar = (a, b) => a.length === b.length && ratios(a, b).every((r, _, all) => r.eq(all[0]));

// ---------------------------------------------------------------- the pocket map (A4)
export const K = q(2), MOVE = [q(1, 4), q(1, 2)];
export const pocket = X => translate(dilate(X, K), MOVE);
export const POCKET = Object.fromEntries(Object.entries(PTS).map(([k, p]) => [k, pocket(p)]));
export const POCKET_WINDOW = { w: q(WINDOW.w).mul(K), h: q(WINDOW.h).mul(K) };
export const FIT_K = [PAGE.w.div(WINDOW.w), PAGE.h.div(WINDOW.h)].reduce((a, b) => (Number(a) < Number(b) ? a : b));
export const STRETCH = [PAGE.w.div(WINDOW.w), PAGE.h.div(WINDOW.h)];

// ---------------------------------------------------------------- the relief model (A5, A6)
export const KNOB_FT = 1200;                                            // fictional
export const modelHeight = (feet, scale = SCALE) => q(feet).mul(IN_PER_FT).div(scale);
export const RIDGE = { base: q(2.5), height: modelHeight(KNOB_FT), length: q(4) };   // a triangular prism, in model inches
export const prismVolume = ({ base, height, length }) => q(base).mul(height).div(2).mul(length);
export const RIDGE_VOL = prismVolume(RIDGE);
export const BOARD = q(WINDOW.w).mul(WINDOW.h);                         // 20 sq in at true scale
export const EXAGGERATION = 2;
export const scaled = (x, k, power) => { let v = q(x); for (let i = 0; i < power; i++) v = v.mul(k); return v; };
export const CONTOUR_FT = 40;                                           // fictional

// ---------------------------------------------------------------- practice sheets (A6 item 9; spec A10 ranges)
export const PRACTICE_COUNT = 24;
export const QUARTERS = Array.from({ length: 25 }, (_, i) => q(i + 1).div(4)).filter(L => !L.eq(1));     // 0.25 … 6.25 in, not 1 in
export const POCKET_FEET = Array.from({ length: 24 }, (_, i) => 500 + 250 * i);                          // 500 … 6,250 ft
export const REVERSE_FEET = Array.from({ length: 24 }, (_, i) => 500 * (i + 1));                         // 500 … 12,000 ft
export const SPLITS = (() => {
  const out = [];
  for (let a = 4; a <= 12; a += 2) for (let b = 4; b <= 12; b += 2) for (let c = 4; c <= 16; c += 2) {
    if (a === b) continue;
    const PS = q(a).div(10), SQ = q(b).div(10), PU = q(c).div(10), UR = splitOther(PS, SQ, PU);
    if (UR.mul(10).d !== 1 || Number(UR) > 2.4) continue;
    out.push({ PS, SQ, PU, UR });
  }
  return out;
})();
export const BASES = [[0.9, 1.2, 1.5], [1.2, 1.6, 2.0], [1.5, 2, 2.5], [0.5, 1.2, 1.3]].map(b => b.map(x => q(x)));
export const MISSING_K = [0.5, 1.5, 2, 2.5, 3].map(x => q(x));
export const SIDE_NAMES = ['shortest side', 'middle side', 'longest side'];
export const MISSING = BASES.flatMap(B => MISSING_K.flatMap(k => [0, 1, 2].map(side => ({ B, k, side }))));
export const TESTS = BASES.flatMap(B => MISSING_K.flatMap(k => [null, 0, 1, 2].map(bump => ({ B, C: B.map((x, i) => x.mul(k).add(bump === i ? q(0.3) : 0)) }))));
export const AREA_K = [0.5, 1.5, 2, 3, 4].map(x => q(x)), AREAS = [2, 3, 4, 6, 8, 10, 12, 20], VOLUMES = [2, 4, 5, 8, 10, 12, 16, 24];
export const AREA_SHEETS = AREA_K.flatMap(k => AREAS.map(A => ({ k, A: q(A) })));
export const VOLUME_SHEETS = AREA_K.flatMap(k => VOLUMES.map(V => ({ k, V: q(V) })));
// Sheet n of a list: a fixed spread so neighbouring sheets differ (an odd step coprime with the list's length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };
function gcd(a, b) { return b ? gcd(b, a % b) : a; }

// ---------------------------------------------------------------- the final, rounds A–D (spec A10)
export const ROUNDS = [
  { id: 'A', real: 2.75, miles: 15000, pocket: 4500, ss: [0.8, 1.2, 1.4], rev: 3500, conv: [0.6, 0.9, 0.8, 1.2], img: [[2, 1], 2, [1, 0]], miss: [[1.2, 1.6, 2.0], 1.5, 1], test: [[1.5, 2, 2.5], [2.4, 3.2, 4.0]], area: [2.5, 2], vol: [56, 0.5], scale: 3000 },
  { id: 'B', real: 3.75, miles: 9000, pocket: 3750, ss: [1.0, 0.6, 1.5], rev: 5500, conv: [1.0, 0.5, 1.2, 0.8], img: [[1.5, 2], 2, [0, 1]], miss: [[1.5, 2, 2.5], 1.4, 2], test: [[1.2, 1.6, 2.0], [1.8, 2.4, 2.8]], area: [6, 1.5], vol: [4, 2], scale: 20000 },
  { id: 'C', real: 3.5, miles: 20000, pocket: 5250, ss: [0.5, 0.7, 1.0], rev: 2500, conv: [0.9, 0.6, 1.5, 1.0], img: [[1, 3], 3, [0.5, 0.5]], miss: [[0.9, 1.2, 1.5], 2.5, 2], test: [[0.9, 1.2, 1.5], [2.7, 3.6, 4.5]], area: [2, 3], vol: [2, 3], scale: 60000 },
  { id: 'D', real: 4.25, miles: 18000, pocket: 6250, ss: [1.2, 0.9, 1.6], rev: 7500, conv: [0.8, 0.4, 1.0, 0.6], img: [[2.5, 1], 2, [-1, 1]], miss: [[1.5, 2, 2.5], 1.8, 1], test: [[2, 3, 4], [3, 4.5, 5.5]], area: [5, 0.5], vol: [10, 1.5], scale: 96000 }
];

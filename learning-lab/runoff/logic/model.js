// Runoff: the one model every lesson, interactive and question uses (spec
// A5). The Kestrel Fork Trail Crew, the Hollow Line, Sol Marchetti, the
// stretch, its stakes, the hillside, the tread width, the pipe's length, the
// dip's depth, the sump, the spillway box, the piles, the rocks, the water
// tank, the pipe wall and every quantity are fictional. The shapes and
// minimum sizes come from the US Forest Service's Trail Construction and
// Maintenance Notebook and its Standard Trail Plans (brief F1–F15). Every
// answer below is computed here with the kit's exact a + bπ values
// (lesson-kit/solids.js, on frac.js and triangles.js); nothing is typed in
// twice. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { val, piVal, add, sub, scale, value, same, text, typedForm, hasPi, triangleArea, parallelogramArea, rectangleArea, trapezoidArea, circleAreaD, semicircleArea, polygonArea, boundingBox,
  slant, slantVal, boxFaces, prismSurface, cylinderLateral, cylinderSurface, squarePyramidLateral, coneLateral, sphereSurface,
  prismVolume, cylinderVolume, pyramidVolume, coneVolume, sphereVolume, toCubicYards, cubicInchesToFeet, squareInchesToFeet,
  CROSS_SECTIONS, NETS, REVOLUTIONS, crossSection, netOf, revolve, isSolidOfRevolution } from '../../lesson-kit/solids.js';

export { Frac, val, piVal, add, sub, scale, value, same, text, typedForm, hasPi, triangleArea, parallelogramArea, rectangleArea, trapezoidArea, circleAreaD, semicircleArea, polygonArea, boundingBox,
  slant, slantVal, boxFaces, prismSurface, cylinderLateral, cylinderSurface, squarePyramidLateral, coneLateral, sphereSurface,
  prismVolume, cylinderVolume, pyramidVolume, coneVolume, sphereVolume, toCubicYards, cubicInchesToFeet, squareInchesToFeet,
  CROSS_SECTIONS, NETS, REVOLUTIONS, crossSection, netOf, revolve, isSolidOfRevolution };
export const q = (x, d) => (d !== undefined ? new Frac(x, d) : x instanceof Frac ? x : Frac.of(x));
// Numbers the way the lab writes them: thousands with commas, a minus sign is "−".
export const S = x => {
  const t = show(q(x)).replace(/^-/, '−');
  if (t.includes('/')) return t;
  const [i, d] = t.replace('−', '').split('.'), w = i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : i;
  return (t.startsWith('−') ? '−' : '') + w + (d ? '.' + d : '');
};
export const R = (v, d = 2) => { const p = 10 ** d, x = Math.round(Number(v) * p) / p, t = x.toFixed(d); const [i, f] = t.split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
// "8π ≈ 25.13", "4.5", "40 − 2π ≈ 33.72" (exact form, then the decimal when it isn't already a plain number).
export const VT = x => (hasPi(x) ? `${text(x)} ≈ ${R(value(x))}` : (t => t.includes('/') ? `${t} ≈ ${R(value(x))}` : S(x.a))(show(x.a)));

// ---------------------------------------------------------------- disclaimers (brief §10, spec A4, B6), word for word
export const FICTION_NOTE = 'The crew, the trail and its numbers are made up for this lab.';
export const SOURCE_NOTE = 'The shapes and minimum sizes come from the US Forest Service’s published standard trail drawings and its Trail Construction and Maintenance Notebook. Mathlete isn’t affiliated with the Forest Service.';
export const GEOMETRY_NOTE = 'This lab is about geometry, not trail building. It doesn’t teach you to build or repair a trail. Trail work needs the land manager’s permission and a trained crew leader, and every real project has its own design.';
export const SIMPLE_NOTE = 'The pipe, trench, pile and rock are simplified shapes, and the numbers are rounded classroom numbers, not a design for a real trail.';
export const DISCLAIMERS = [FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE];
export const ROUND_UP_NOTE = 'Quantities are rounded up and checked by the crew leader before anything is ordered.';

// ---------------------------------------------------------------- what's real (A4, from the brief; quoted word for word)
export const WATER_FACT = '“Running water erodes tread and support structures, and can even lead to loss of the trail itself.” Mountain bike trails are among those the notebook covers. (US Forest Service, Trail Construction and Maintenance Notebook, F1, F15)';
export const SECTION_FACT = 'The Forest Service’s Typical Cross Section drawing shows a “Full Bench Section”, a “Balanced Section” and a “Flat Section”. “The tread needs to be outsloped at least 5 percent.” Backslopes are ratios: “1:1 backslope. This means 1 meter vertical rise to 1 meter horizontal run”, and “Solid rock can have a steeper 2:1 backslope”. (F6, F7, F11)';
export const CULVERT_FACT = 'A culvert “needs to be covered with 150 millimeters (6 inches) or more of fill” and “should be at least 260 millimeters (9 inches) in diameter” (F9). The Standard Culvert drawing: “Pipe bedding 6 inch minimum when specified”, “Minimum bedding width equals 1.5X diameter of pipe”, a “12 inch minimum” beside the pipe and “6 inches minimum” of fill over it (F12).';
export const DIP_FACT = 'The Drain Dip drawing gives the lengths along the trail as “L1 20 foot minimum”, “L2 10 foot minimum” and “L3 20 foot minimum”, and types dips by the trail’s grade: DD1 “0 to 4”, DD2 “5 to 6”, DD3 “7 to 8”, DD4 “9 to 10” percent; “Over 10% not recommended”. (F13)';
export const KNICK_FACT = 'A knick is “a shaved down semicircle about 3 meters (10 feet) long”. (F3)';
export const BASIN_FACT = 'A settling basin “should be at least 300 millimeters (1 foot) deeper than the base of the culvert”. (F10)';
export const UNITS_FACT = '“The Standard Trail Plans are provided in United States customary units”. (F14)';
export const CAREERS = 'Careers: Civil Engineering Technologists and Technicians “Calculate dimensions, square footage, profile and component specifications, and material quantities, using calculator or computer” (O*NET 17-3022.00). Construction Laborers “Dig ditches or trenches, backfill excavations…” and “Install sewer, water, or storm drain pipes…” (O*NET 47-2061.00). Forest and Conservation Technicians “Plan and supervise construction of access routes and forest roads” (O*NET 19-4071.00). Forest and Conservation Workers’ work includes “building structures to control water, erosion, and leaching of soil” (O*NET 45-4011.00).';
export const REFS = [
  ['US Forest Service, Trail Construction and Maintenance Notebook: Surface Water Control (F1–F5)', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm'],
  ['US Forest Service, Trail Construction and Maintenance Notebook: Trail Foundation (F6–F8)', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page08.htm'],
  ['US Forest Service, Trail Construction and Maintenance Notebook: Culverts (F9, F10)', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page11.htm'],
  ['US Forest Service, Standard Trail Plan STD_911-01, Typical Cross Section & Slope Finish (F11)', 'https://www.fs.usda.gov/recreation/programs/trail-management/documents/plans/trail_pdfs/STD_911-01_Typical_X_Section_Finish.pdf'],
  ['US Forest Service, Standard Trail Plan STD_921-10-01, Standard Culvert (F12)', 'https://www.fs.usda.gov/recreation/programs/trail-management/documents/plans/trail_pdfs/STD_921-10-01_Standard_Culverts.pdf'],
  ['US Forest Service, Standard Trail Plan STD_927-10-01, Drain Dip (F13)', 'https://www.fs.usda.gov/recreation/programs/trail-management/documents/plans/trail_pdfs/STD_927-01_Drain_Dip.pdf'],
  ['US Forest Service, Plans for Trail and Trail Bridge Structures (F14)', 'https://fs.usda.gov/managing-land/trails/trail-management-tools/trailplans'],
  ['US Forest Service, Trail Construction and Maintenance Notebook: Trail Specifications (F15)', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page04.htm'],
  ['O*NET 17-3022.00, Civil Engineering Technologists and Technicians', 'https://www.onetonline.org/link/summary/17-3022.00'],
  ['O*NET 47-2061.00, Construction Laborers', 'https://www.onetonline.org/link/summary/47-2061.00'],
  ['O*NET 19-4071.00, Forest and Conservation Technicians', 'https://www.onetonline.org/link/summary/19-4071.00'],
  ['O*NET 45-4011.00, Forest and Conservation Workers', 'https://www.onetonline.org/link/summary/45-4011.00']
];

// ---------------------------------------------------------------- the crew and the work site (A1, A5)
export const CREW = { name: 'Kestrel Fork Trail Crew', trail: 'the Hollow Line', leader: 'Sol Marchetti', sheet: 'Work-Day Sheet' };
// The bench cut (A1): tread edges O (0, 0) and T (w, 0) on a grid in feet; the hillside rises s ft per ft across
// (1:2 → ½), the backslope rises k ft per ft (1:1 → 1). B is where they meet: s·x = k(x − w).
export function cut(w, s = new Frac(1, 2), k = 1) {
  const W = q(w), sl = q(s), kk = q(k), x = kk.mul(W).div(kk.sub(sl)), y = sl.mul(x);
  return { w: W, s: sl, k: kk, O: [q(0), q(0)], T: [W, q(0)], B: [x, y], height: y, area: triangleArea(W, y), points: [[q(0), q(0)], [W, q(0)], [x, y]] };
}
export const TREAD = 3, HILL = new Frac(1, 2), BACK = 1, STRETCH = 120;
export const CUT = cut(TREAD, HILL, BACK);                           // B (6, 3), area 4.5 ft²
export const CUT_VOL = prismVolume(CUT.area, STRETCH);              // 540 ft³
export const CUT_YD = toCubicYards(CUT_VOL);                        // 20 yd³
export const BACKSLOPE_LEN = slant(CUT.height, CUT.B[0].sub(CUT.T[0]));   // TB = 3√2
export const FACES_LEN = 10;                                        // s-cut-faces: 10 ft of tread and backslope
export const KNICK_D = 10;                                          // F3: "about … (10 feet) long"
export const KNICK = semicircleArea(KNICK_D);                       // 12.5π
// The culvert, its trench (F9, F12, A3) and the backfill.
export const PIPE = { d: 1, dIn: 12, L: 8 };
export const BED = new Frac(1, 2), COVER = new Frac(1, 2);          // 6 in bedding, 6 in fill over the pipe (F12)
export const trench = (D, top) => ({ b: q(D).mul(new Frac(3, 2)), t: q(top), h: BED.add(q(D)).add(COVER) });   // bottom 1.5 × D; depth bedding + pipe + cover
export const TRENCH = trench(PIPE.d, new Frac(7, 2));               // 1.5, 3.5, 2
export const TRENCH_END = trapezoidArea(TRENCH.b, TRENCH.t, TRENCH.h);   // 5 ft²
export const PIPE_END = circleAreaD(PIPE.d);                        // π/4
export const BACKFILL_END = sub(TRENCH_END, PIPE_END);              // 5 − π/4
export const BACKFILL = prismVolume(BACKFILL_END, PIPE.L);          // 40 − 2π
export const WRAP = cylinderLateral(PIPE.d, PIPE.L);                // 8π
export const PIPE_VOL = cylinderVolume(PIPE.d, PIPE.L);             // 2π
// The drain dip (F13, A6): ramp down L1, flat bottom L2, ramp up L3, depth (fictional), across the tread.
export const dipProfile = (depth, L1, L2, L3) => add(triangleArea(L1, depth), rectangleArea(L2, depth), triangleArea(L3, depth));
export const DIP = { depth: new Frac(1, 2), L1: 20, L2: 10, L3: 20, width: TREAD, grade: 6 };
export const DIP_MIN = { L1: 20, L2: 10, L3: 20 };
export const DIP_PROFILE = dipProfile(DIP.depth, DIP.L1, DIP.L2, DIP.L3);   // 15 ft²
export const DIP_VOL = prismVolume(DIP_PROFILE, DIP.width);          // 45 ft³
export const DIP_TYPES = [['DD1', 0, 4], ['DD2', 5, 6], ['DD3', 7, 8], ['DD4', 9, 10]];
export const dipType = g => (DIP_TYPES.find(([, a, b]) => g >= a && g <= b) || [null])[0];
// The settling sump: an inverted square pyramid (A4).
export const SUMP = { s: 3, h: 2 };
export const SUMP_SLANT = slantVal(SUMP.h, q(SUMP.s).div(2));      // 2.5
export const SUMP_LINER = squarePyramidLateral(SUMP.s, SUMP_SLANT.a);   // 15
export const SUMP_VOL = pyramidVolume(rectangleArea(SUMP.s, SUMP.s), SUMP.h);   // 6
// The spillway: an open-top box lined with fabric, and its apron trapezoid on the grid.
export const BOX = { l: 6, w: 3, h: 1 };
export const BOX_LINER = prismSurface(boxFaces(BOX.l, BOX.w, BOX.h), ['top']);   // 36
export const APRON = [[0, 0], [4, 0], [6, 3], [1, 3]];
// The gravel pile (a cone, A5), a second pile (cylinder + cone), a riprap rock (a sphere), the water tank, a pipe wall.
export const PILE = { r: 4, h: 3, d: 8 };
export const PILE_SLANT = slantVal(PILE.h, PILE.r);               // 5
export const TARP = coneLateral(PILE.r, PILE_SLANT.a);             // 20π
export const PILE_VOL = coneVolume(PILE.r, PILE.h);                // 16π
export const PILE_YD = toCubicYards(PILE_VOL);                     // 16π/27
export const PILE2 = { r: 4, hc: 1, hk: 3 };
export const PILE2_VOL = add(prismVolume(circleAreaD(2 * PILE2.r), PILE2.hc), coneVolume(PILE2.r, PILE2.hk));   // 32π
export const ROCK = { d: 12 };                                     // inches
export const ROCK_SURF = sphereSurface(ROCK.d);                    // 144π in²
export const ROCK_VOL = sphereVolume(ROCK.d);                      // 288π in³
export const TANK = { d: 2, h: new Frac(5, 2) };
export const TANK_SURF = cylinderSurface(TANK.d, TANK.h);          // 7π
export const WALL = { D: 14, d: 12, L: 96 };                       // inches
export const WALL_VOL = sub(cylinderVolume(WALL.D, WALL.L), cylinderVolume(WALL.d, WALL.L));   // 1248π
export const PARA = { b: 2, h: 3, side: 5 };                      // the dip bottom's rock lining, a parallelogram

// ---------------------------------------------------------------- practice spaces (A6 item 9; spec A10 table)
// Sheet n of a list: a fixed spread so neighbouring sheets differ (an odd step coprime with the list's length).
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };
const HALVES = [2, 2.5, 3, 3.5, 4, 4.5, 5];
export const P_CUT = []; for (const s of [new Frac(1, 2), new Frac(1, 3)]) for (const k of [1, 2]) for (const w of HALVES) if (!(s.eq(HILL) && k === BACK && w === TREAD)) P_CUT.push({ w, s, k });
export const P_PRISM = P_CUT.flatMap(c => [20, 40, 60].map(L => ({ ...c, L })));
export const P_CYL = []; for (const dIn of [9, 12, 15, 18, 24]) for (const L of [6, 8, 10, 12]) if (!(dIn === PIPE.dIn && L === PIPE.L)) P_CYL.push({ dIn, d: new Frac(dIn, 12), L });
const TRIPLES = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [9, 12], [12, 9]];
export const P_CONE = []; for (const k of [1, 1.5, 2]) for (const [r, h] of TRIPLES) if (!(k === 1 && ((r === 4 && h === 3) || (r === 3 && h === 4)))) P_CONE.push({ r: r * k, h: h * k });
export const P_SPHERE = []; for (let d = 6; d <= 24; d++) if (d !== 8 && d !== 12) P_SPHERE.push({ d });
export const P_VCONE = []; for (const r of [2, 3, 4, 5, 6]) for (const h of [1.5, 2, 3, 4]) if (!((r === 4 && h === 3) || (r === 3 && h === 4))) P_VCONE.push({ r, h });
export const P_VSPHERE = []; for (let d = 6; d <= 24; d += 2) if (d !== 12) P_VSPHERE.push({ d });
export const P_BACKFILL = []; for (const D of [1, 1.25, 1.5, 2]) for (const extra of [2, 2.5]) for (const L of [6, 8, 10, 12]) P_BACKFILL.push({ D, ...trench(D, D + extra), L });
export const P_DIP = []; for (const depth of [new Frac(1, 2), new Frac(3, 4), q(1)]) for (const L1 of [20, 24, 30]) for (const L2 of [10, 12]) for (const L3 of [20, 24, 30]) if (L1 >= DIP_MIN.L1 && L2 >= DIP_MIN.L2 && L3 >= DIP_MIN.L3) P_DIP.push({ depth, L1, L2, L3 });

// ---------------------------------------------------------------- the final, rounds A–D (spec A10)
export const ROUNDS = [
  { id: 'A', w: 5, grid: [[1, 0], [6, 1], [5, 5], [0, 3]], knick: 18, cyl: [new Frac(5, 4), 8, 15], cone: [6, 8], sph: 10, pipe: [2, 5], pyr: [3, 4], vs: 18, dip: [new Frac(1, 2), 24, 12, 20], pile: [3, 2, 3], bf: [new Frac(3, 2), new Frac(7, 2), 2, 1, 10],
    xs: ['square pyramid', 'across', 'the sump, sliced level halfway down'], net: ['cone (with its base)', 'a closed cone (a cover with its base)'], rev: ['right triangle', 'about a leg', 'a right triangle round one of its legs'] },
  { id: 'B', w: new Frac(9, 2), grid: [[0, 1], [6, 0], [7, 4], [2, 6]], knick: 12, cyl: [2, 7, 24], cone: [5, 12], sph: 16, pipe: [new Frac(3, 2), 12], pyr: [6, 2], vs: 24, dip: [new Frac(3, 4), 20, 12, 24], pile: [4, new Frac(1, 2), 3], bf: [new Frac(9, 4), new Frac(15, 4), new Frac(5, 2), new Frac(3, 2), 8],
    xs: ['cone', 'through the tip', 'the pile, sliced straight down through its top'], net: ['open-top box', 'the spillway’s open-top box'], rev: ['semicircle', 'about its diameter', 'a semicircle round its diameter'] },
  { id: 'C', w: 7, grid: [[1, 0], [7, 2], [5, 5], [0, 4]], knick: 14, cyl: [new Frac(3, 4), 12, 9], cone: [8, 6], sph: 18, pipe: [1, 10], pyr: [5, 3], vs: 30, dip: [q(1), 20, 10, 30], pile: [5, 1, 3], bf: [new Frac(3, 2), 3, 2, 1, 12],
    xs: ['cylinder', 'along', 'the pipe, sliced along its length through its axis'], net: ['cylinder (capped)', 'a pipe capped at both ends'], rev: ['rectangle', 'about a side', 'a rectangle round one of its sides'] },
  { id: 'D', w: new Frac(5, 2), grid: [[0, 2], [4, 0], [7, 3], [2, 6]], knick: 22, cyl: [2, 11, 24], cone: [9, 12], sph: 14, pipe: [new Frac(5, 4), 8], pyr: [6, new Frac(5, 2)], vs: 15, dip: [new Frac(1, 2), 30, 10, 20], pile: [3, new Frac(1, 2), 3], bf: [3, 4, 3, 2, 6],
    xs: ['sphere', 'any', 'a rock, sliced anywhere'], net: ['square pyramid (open liner)', 'the sump’s open liner'], rev: ['rectangle', 'about a line beside it', 'a thin rectangle round a line beside it (not touching it)'] }
];

// p-a-grid: 40 convex quadrilaterals on whole points in 0–7 (a seeded generator, seed 8, so every device
// gets the same sheets), area at least 6 and never the lesson's or the final's shapes.
const CROSS = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const convex = P => { const sg = P.map((_, i) => Math.sign(CROSS(P[i], P[(i + 1) % P.length], P[(i + 2) % P.length]))); return sg.every(x => x === sg[0] && x !== 0); };
const shapeKey = P => JSON.stringify(P.map(p => p.map(Number).join(',')).sort());
export const GRID_USED = [[[1, 0], [5, 1], [4, 4], [0, 3]], [[0, 0], [4, 0], [4, 3], [0, 5]], APRON, ...ROUNDS.map(r => r.grid)];
export const P_GRID = (() => {
  let seed = 8; const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const used = new Set(GRID_USED.map(shapeKey)), out = [];
  for (let tries = 0; out.length < 40 && tries < 100000; tries++) {
    const P = Array.from({ length: 4 }, () => [Math.floor(rnd() * 8), Math.floor(rnd() * 8)]);
    const cx = P.reduce((a, p) => a + p[0], 0) / 4, cy = P.reduce((a, p) => a + p[1], 0) / 4;
    P.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
    const k = shapeKey(P);
    if (!convex(P) || used.has(k) || value(polygonArea(P)) < 6) continue;
    used.add(k); out.push(P);
  }
  return out;
})();

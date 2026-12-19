// Runoff: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) with feedback
// that names the mistake. Number answers accept the exact form ("8π", "8pi",
// "π/6", "16π/27") or a decimal within 0.1% of the value (at least 0.01),
// which takes π ≈ 3.14 and two decimal places (A7); a − bπ answers are typed
// as decimals. Practice sheets and the final's rounds are built from the same
// functions with new numbers. Levels: Beginner, Intermediate, Advanced. The
// tests (scripts/test-runoff.mjs) recompute every value. Pure; no DOM.

import { speakNotation } from '../../lesson-kit/triangles.js';
import { q, S, R, VT, val, piVal, add, sub, scale, value, same, text, typedForm, triangleArea, parallelogramArea, rectangleArea, trapezoidArea, circleAreaD, semicircleArea, polygonArea, boundingBox,
  slantVal, boxFaces, prismSurface, cylinderLateral, cylinderSurface, squarePyramidLateral, coneLateral, sphereSurface, prismVolume, cylinderVolume, pyramidVolume, coneVolume, sphereVolume,
  toCubicYards, cubicInchesToFeet, squareInchesToFeet, CROSS_SECTIONS, NETS, REVOLUTIONS, crossSection, netOf, revolve, isSolidOfRevolution,
  cut, CUT, CUT_VOL, CUT_YD, BACKSLOPE_LEN, FACES_LEN, TREAD, STRETCH, KNICK_D, KNICK, PIPE, TRENCH, TRENCH_END, PIPE_END, BACKFILL_END, BACKFILL, WRAP, PIPE_VOL, trench,
  dipProfile, DIP, DIP_PROFILE, DIP_VOL, SUMP, SUMP_SLANT, SUMP_LINER, SUMP_VOL, BOX, BOX_LINER, APRON, PILE, PILE_SLANT, TARP, PILE_VOL, PILE_YD, PILE2, PILE2_VOL,
  ROCK, ROCK_SURF, ROCK_VOL, TANK, TANK_SURF, WALL, WALL_VOL, PARA, pick, P_CUT, P_GRID, P_PRISM, P_CYL, P_CONE, P_SPHERE, P_VCONE, P_VSPHERE, P_BACKFILL, P_DIP, ROUNDS } from './model.js';

// The kit's notation reader (π as "pi", √ as "the square root of"), with units said in full (spec B5).
const UNIT_WORDS = [['ft³', ' cubic feet'], ['yd³', ' cubic yards'], ['in³', ' cubic inches'], ['ft²', ' square feet'], ['in²', ' square inches']];
// √ is read "the square root of"; a bare ft or yd after a number is read in full ("in" stays: it's also a word).
export const say = t => speakNotation(UNIT_WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t)).replace(/√/g, ' the square root of ').replace(/(\d)\s?ft\b/g, '$1 feet').replace(/(\d)\s?yd\b/g, '$1 yards')).replace(/(squared|cubed)(?=[a-z])/g, '$1 ').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
export const TOL = v => Math.max(0.01, Math.abs(v) * 0.001);           // 0.1% of the value, at least 0.01 (A7)
const tr = (v, code, message) => [v, code, message];
// num(value, { traps: [[value, code, message]], … }): value and traps are exact (a + bπ) or plain numbers.
function num(v, o) {
  const x = typeof v === 'number' ? null : v, answer = x ? value(x) : v;
  const { traps = [], ...rest } = o;
  return { type: 'number', ...rest, answer, tolerance: TOL(answer), exact: o.exact || (x ? text(x) : String(v)), typed: x ? typedForm(x) : null,
    // A trap that lands on the answer itself is dropped: on some practice sheets two formulas agree (a 6 in rock's
    // volume and surface are both 36π; for r = 3, πrh = ⅓πr²h), and there the "mistake" gives the right number.
    traps: traps.map(([t, code, message]) => ({ value: typeof t === 'number' ? t : value(t), code, message, exact: typeof t === 'number' ? String(t) : text(t) }))
      .filter(t => Math.abs(t.value - answer) > Math.max(0.01, Math.abs(answer) * 0.016))
      // Two mistakes can also give the same number (for a 1 ft pipe, d² = d, so "diameter as radius" and "area, not volume" agree): keep the first.
      .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= Math.max(0.01, Math.abs(t.value) * 0.016))) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || null, said: null });
// A choice: the right text (computed by the caller), then [text, code, feedback] wrongs; any wrong equal to the right one is dropped.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 15 skills (spec A2)
export const TOPICS = {
  'geo.area-of-two-dimensional-figures': ['polygon-areas', 'area-formulas', 'area-on-grid'],
  'geo.surface-area': ['prisms-cylinders', 'pyramids-cones', 'spheres'],
  'geo.volume': ['prism-cylinder-volume', 'pyramid-cone-volume', 'sphere-volume'],
  'geo.composite-figures': ['decompose-2d', 'decompose-3d', 'subtract-regions'],
  'geo.three-dimensional-geometry': ['cross-sections', 'nets', 'solids-of-revolution']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'polygon-areas': 'Areas of triangles and quadrilaterals', 'area-formulas': 'Choosing area formulas', 'area-on-grid': 'Areas on a grid',
  'prisms-cylinders': 'Surface area of prisms and cylinders', 'pyramids-cones': 'Surface area of pyramids and cones', spheres: 'Surface area of spheres',
  'prism-cylinder-volume': 'Volume of prisms and cylinders', 'pyramid-cone-volume': 'Volume of pyramids and cones', 'sphere-volume': 'Volume of spheres',
  'decompose-2d': 'Composite areas', 'decompose-3d': 'Composite solids', 'subtract-regions': 'Subtracting regions',
  'cross-sections': 'Cross-sections', nets: 'Nets', 'solids-of-revolution': 'Solids of revolution'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'cut', name: 'Area of Two-Dimensional Figures', ideas: TOPICS['geo.area-of-two-dimensional-figures'] },
  { id: 'wrap', name: 'Surface Area', ideas: TOPICS['geo.surface-area'] },
  { id: 'haul', name: 'Volume', ideas: TOPICS['geo.volume'] },
  { id: 'backfill', name: 'Composite Figures', ideas: TOPICS['geo.composite-figures'] },
  { id: 'drawings', name: 'Three-Dimensional Geometry', ideas: TOPICS['geo.three-dimensional-geometry'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'no-half': 'Forgets the ½ of a triangle (or halves when it shouldn’t)', 'wrong-base-height': 'Pairs a base with a height that isn’t square to it', 'slant-not-height': 'Uses a slanted side as the height',
  'multiply-all': 'Multiplies every number given', 'wrong-formula': 'Uses another shape’s formula', 'full-circle': 'Uses a whole circle for a semicircle', 'diameter-as-radius': 'Uses the diameter as the radius',
  'bounding-box': 'Gives the box’s area, or the rectangle round a composite', 'added-ends': 'Adds faces the object doesn’t have (pipe ends, a box lid)', 'missing-faces': 'Leaves faces out',
  'diameter-not-circumference': 'Uses the diameter for the distance round', 'added-legs': 'Adds the legs of a right triangle', 'height-not-slant': 'Uses the height for the slant height',
  'radius-not-slant': 'Uses the radius for the cone’s slant', 'added-base': 'Adds a base the liner or tarp doesn’t have', 'circle-not-sphere': 'Uses πr² for a sphere’s surface',
  'whole-not-half': 'Gives the whole sphere for half', 'square-units': 'Divides by 12 for square units', 'linear-conversion': 'Divides by 3 (or 12) for cubic units', 'square-conversion': 'Divides by 9 for cubic yards',
  'area-not-volume': 'Gives an area for a volume', 'forgot-third': 'Forgets the ⅓ for a cone or pyramid', 'added-not-multiplied': 'Adds the measurements', 'misread-compare': 'Compares the wrong values',
  'missed-piece': 'Leaves a piece out of a composite', 'forgot-subtract': 'Doesn’t take out the part removed', 'added-not-subtracted': 'Adds the part removed', 'subtract-radii': 'Subtracts radii instead of areas',
  'cut-along': 'Gives the slice along when the cut is across', 'cut-across': 'Gives the slice across when the cut is along', 'cut-slant': 'Gives the slanted slice', 'cut-through-tip': 'Gives the slice through the tip for a level cut',
  'outline-not-slice': 'Gives the solid’s outline or full size', 'wrong-shape': 'Names a shape no slice gives', 'wrong-net': 'Picks a net with the wrong faces', 'wrong-solid': 'Names the wrong solid', 'wrong-axis': 'Spins about the wrong line'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  heights: { label: 'Heights and halves', codes: ['no-half', 'wrong-base-height', 'slant-not-height', 'multiply-all', 'wrong-formula', 'full-circle'] },
  radius: { label: 'Radius and diameter', codes: ['diameter-as-radius', 'diameter-not-circumference'] },
  faces: { label: 'Faces and slants', codes: ['added-ends', 'missing-faces', 'added-legs', 'height-not-slant', 'radius-not-slant', 'added-base', 'circle-not-sphere', 'whole-not-half'] },
  units: { label: 'Units', codes: ['square-units', 'linear-conversion', 'square-conversion', 'area-not-volume', 'sign'] },
  third: { label: 'The ⅓', codes: ['forgot-third'] },
  pieces: { label: 'Adding and subtracting pieces', codes: ['bounding-box', 'added-not-multiplied', 'misread-compare', 'missed-piece', 'forgot-subtract', 'added-not-subtracted', 'subtract-radii'] },
  drawings: { label: 'Slices, nets and spins', codes: ['cut-along', 'cut-across', 'cut-slant', 'cut-through-tip', 'outline-not-slice', 'wrong-shape', 'wrong-net', 'wrong-solid', 'wrong-axis'] }
};

const P = pt => `(${S(pt[0])}, ${S(pt[1])})`;
const PTS = pts => pts.map(P).join(', ');
const cutPrompt = c => `stakes O ${P(c.O)}, T ${P(c.T)} and B ${P(c.B)}`;

// ================================================================ Lesson 1: The Cut
const box2 = [[0, 0], [6, 0], [6, 2], [3, 4], [0, 2]], box3 = [[1, 0], [5, 1], [4, 4], [0, 3]], kcGrid = [[0, 0], [4, 0], [4, 3], [0, 5]];
const kcCut = cut(4);
const L1 = {
  'a-tri': num(CUT.area, { ideas: ['polygon-areas'], level: 'beginner', unit: 'ft²', prompt: `The cut’s cross-section is the triangle O ${P(CUT.O)}, T ${P(CUT.T)}, B ${P(CUT.B)}, in feet. Its area, in ft²?`,
    traps: [tr(scale(CUT.area, 2), 'no-half', 'That’s base × height. A triangle is half of it.'), tr(val(CUT.B[0].mul(CUT.B[1])), 'wrong-base-height', `Use the base OT (${S(CUT.w)}) and the height square to it (${S(CUT.height)}).`)],
    hints: H('The base is OT.', `The height is B’s height above the tread: ${S(CUT.height)}.`, 'Half of base × height.'), solution: `½ · ${S(CUT.w)} · ${S(CUT.height)} = ${VT(CUT.area)} ft².` }),
  'a-grid-1': num(polygonArea(CUT.points), { ideas: ['area-on-grid'], level: 'beginner', unit: 'ft²', prompt: `Box the same triangle in the ${S(CUT.B[0])} × ${S(CUT.B[1])} rectangle from (0, 0) to ${P(CUT.B)} and subtract the corners. What’s left, in ft²?`,
    traps: [tr(scale(CUT.area, 2), 'no-half', 'Halve the corner triangles.')],
    hints: H(`The box is ${S(CUT.B[0])} × ${S(CUT.B[1])} = ${VT(boundingBox(CUT.points).area)}.`, 'One corner triangle is above OB…', '…and one is to the right of TB.'),
    solution: `${VT(boundingBox(CUT.points).area)} − ${VT(triangleArea(CUT.B[0], CUT.B[1]))} (above OB) − ${VT(triangleArea(CUT.B[0].sub(CUT.w), CUT.B[1]))} (right of TB) = ${VT(polygonArea(CUT.points))} ft². It matches the formula.` }),
  'a-trap': num(trapezoidArea(4, 5, 3), { ideas: ['polygon-areas'], level: 'beginner', unit: 'ft²', prompt: `The spillway apron on the grid: ${PTS(APRON)}. Its parallel sides are 4 and 5 ft, 3 ft apart. Area, in ft²?`,
    traps: [tr(val(27), 'no-half', 'Average the parallel sides: halve their sum.'), tr(val(4 * 5 * 3), 'multiply-all', 'Multiply only the average by the height.')],
    hints: H('A trapezoid.', 'Average the parallel sides.', '× the height.'), solution: `(4 + 5) ÷ 2 × 3 = ${VT(trapezoidArea(4, 5, 3))} ft².` }),
  'a-para': num(parallelogramArea(PARA.b, PARA.h), { ideas: ['polygon-areas'], level: 'intermediate', unit: 'ft²', prompt: `The dip’s rock-lined bottom crosses the ${TREAD} ft tread at a skew: a parallelogram ${PARA.b} ft along the trail, ${PARA.h} ft across, with slanted sides ${PARA.side} ft long. Area, in ft²?`,
    traps: [tr(parallelogramArea(PARA.b, PARA.side), 'slant-not-height', `${PARA.side} ft is the slanted side. Use the height, ${PARA.h} ft.`), tr(triangleArea(PARA.b, PARA.h), 'no-half', 'A parallelogram isn’t halved.')],
    hints: H('Base × height.', 'The height is square to the base.', `${PARA.b} × ${PARA.h}.`), solution: `${PARA.b} × ${PARA.h} = ${VT(parallelogramArea(PARA.b, PARA.h))} ft². The ${PARA.side} ft side is slanted.` }),
  'a-choose': choice('Which formula gives that parallelogram’s area?', `${PARA.b} × ${PARA.h}`,
    [[`${PARA.b} × ${PARA.side}`, 'slant-not-height', 'That uses the slanted side. The height is square to the base.'], [`½ × ${PARA.b} × ${PARA.h}`, 'no-half', 'That’s a triangle’s.'], [`(${PARA.b} + ${PARA.h}) ÷ 2 × ${PARA.side}`, 'wrong-formula', 'That’s a trapezoid’s, with the wrong height.']],
    { ideas: ['area-formulas'], level: 'beginner', hints: H('Name the shape.', 'Base × height.', 'Height square to the base.'), solution: `A parallelogram is base × height: ${PARA.b} × ${PARA.h}.` }),
  'a-knick': num(KNICK, { ideas: ['area-formulas'], level: 'intermediate', unit: 'ft²', prompt: `A knick is “a shaved down semicircle about 3 meters (10 feet) long” (F3). Model it as a semicircle ${KNICK_D} ft across. Its area, in ft²?`,
    traps: [tr(circleAreaD(KNICK_D), 'full-circle', 'It’s a semicircle: halve the circle.'), tr(semicircleArea(2 * KNICK_D), 'diameter-as-radius', `${KNICK_D} is the diameter; r = ${KNICK_D / 2}.`)],
    hints: H(`r = ${KNICK_D / 2}.`, 'A circle: πr².', 'Half of it.'), solution: `½ · π · ${KNICK_D / 2}² = ${VT(KNICK)} ft².` }),
  'a-grid-2': num(polygonArea(box2), { ideas: ['area-on-grid'], level: 'intermediate', unit: 'ft²', prompt: `Stakes ${PTS(box2)}. Area, in ft²?`,
    traps: [tr(boundingBox(box2).area, 'bounding-box', 'That’s the box. Subtract the corners above the triangle.')],
    hints: H('A rectangle and a triangle.', 'The rectangle is 6 × 2.', 'The triangle on top: base 6, height 2.'), solution: `12 + ½ · 6 · 2 = ${VT(polygonArea(box2))} ft².` }),
  'a-grid-3': num(polygonArea(box3), { ideas: ['area-on-grid'], level: 'advanced', unit: 'ft²', prompt: `Stakes ${PTS(box3)}: no side is level. Area, in ft²?`,
    traps: [tr(boundingBox(box3).area, 'bounding-box', 'Subtract the four corner triangles.')],
    hints: H('Box it in: 5 by 4.', 'Four right triangles at the corners.', 'Their areas: 2, 1.5, 2, 1.5.'), solution: `${VT(boundingBox(box3).area)} − (2 + 1.5 + 2 + 1.5) = ${VT(polygonArea(box3))} ft².` }),
  'kc-a-1': num(kcCut.area, { ideas: ['polygon-areas'], level: 'beginner', unit: 'ft²', prompt: `A ${S(kcCut.w)} ft tread on the same hillside, with a 1:1 backslope: ${cutPrompt(kcCut)}. Area of the cut, in ft²?`,
    traps: [tr(scale(kcCut.area, 2), 'no-half', 'Halve base × height.')], hints: H(`Base ${S(kcCut.w)}.`, `Height ${S(kcCut.height)}.`, 'Halve.'), solution: `½ · ${S(kcCut.w)} · ${S(kcCut.height)} = ${VT(kcCut.area)} ft² (= ${S(kcCut.w)}²/2, the pattern).` }),
  'kc-a-2': num(trapezoidArea(2.5, 3.5, 2), { ideas: ['polygon-areas'], level: 'intermediate', unit: 'ft²', prompt: 'A trapezoid of riprap: parallel sides 2.5 and 3.5 ft, 2 ft apart. Area, in ft²?',
    traps: [tr(val(12), 'no-half', 'Average the parallel sides.'), tr(val(2.5 * 3.5 * 2), 'multiply-all', 'Average, then × the height.')], hints: H('Average 2.5 and 3.5.', 'That’s 3.', '× 2.'), solution: `(2.5 + 3.5) ÷ 2 × 2 = ${VT(trapezoidArea(2.5, 3.5, 2))} ft².` }),
  'kc-a-3': num(polygonArea(kcGrid), { ideas: ['area-on-grid'], level: 'intermediate', unit: 'ft²', prompt: `Stakes ${PTS(kcGrid)}. Area, in ft²?`,
    traps: [tr(boundingBox(kcGrid).area, 'bounding-box', 'Subtract the corner above the slanted side.')], hints: H('Two parallel sides: 3 and 5.', '4 apart.', 'A trapezoid.'), solution: `(3 + 5) ÷ 2 × 4 = ${VT(polygonArea(kcGrid))} ft² (or the box ${VT(boundingBox(kcGrid).area)} minus the corner 4).` })
};
export const A_IDS = ['p-a-cut', 'p-a-grid'];
export function cutPractice(n) {
  const X = pick(P_CUT, n, 7), c = cut(X.w, X.s, X.k), G = pick(P_GRID, n, 11), g = polygonArea(G);
  const hill = `rising 1 ft per ${S(q(1).div(X.s))} ft across`, back = Number(X.k) === 1 ? '1:1' : '2:1';
  return arrange({
    brief: `New sheets: a ${S(c.w)} ft tread on a hillside ${hill} with a ${back} backslope, and four new stakes.`,
    sheet: { ...X, grid: G },
    'p-a-cut': num(c.area, { ideas: ['polygon-areas'], level: 'intermediate', unit: 'ft²', prompt: `A ${S(c.w)} ft tread on a hillside ${hill}, with a ${back} backslope: ${cutPrompt(c)}. Area of the cut, in ft²?`,
      traps: [tr(scale(c.area, 2), 'no-half', 'That’s base × height. Halve it.')], hints: H(`Base OT = ${S(c.w)}.`, `Height: B is ${S(c.height)} above the tread.`, 'Half of base × height.'), solution: `½ · ${S(c.w)} · ${S(c.height)} = ${VT(c.area)} ft².` }),
    'p-a-grid': num(g, { ideas: ['area-on-grid'], level: 'intermediate', unit: 'ft²', prompt: `Stakes ${PTS(G)}. Area, in ft²?`,
      traps: [tr(boundingBox(G).area, 'bounding-box', 'That’s the box. Subtract the corner triangles.')], hints: H(`Box it in: ${boundingBox(G).width} by ${boundingBox(G).height}.`, 'Find each corner triangle.', 'Subtract them from the box.'),
      solution: `The box is ${VT(boundingBox(G).area)}; the corners add to ${VT(sub(boundingBox(G).area, g))}; ${VT(boundingBox(G).area)} − ${VT(sub(boundingBox(G).area, g))} = ${VT(g)} ft².` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: The Wrap
const kcPipe = cylinderLateral(0.75, 6), kcCone = coneLateral(3, slantVal(4, 3).a), kcRock = sphereSurface(8);
const cutFaces = TREAD * FACES_LEN + BACKSLOPE_LEN.value * FACES_LEN;
const L2 = {
  's-wrap': num(WRAP, { ideas: ['prisms-cylinders'], level: 'beginner', unit: 'ft²', prompt: `The culvert is ${PIPE.dIn} in (${PIPE.d} ft) across and ${PIPE.L} ft long, open at both ends. Fabric to wrap its curved side, in ft²?`,
    traps: [tr(cylinderLateral(2 * PIPE.d, PIPE.L), 'diameter-as-radius', '2πr with r = 0.5, or πd with d = 1.'), tr(add(WRAP, scale(PIPE_END, 2)), 'added-ends', 'A culvert is open at the ends: no circles.')],
    hints: H('Unroll it.', `A rectangle: ${PIPE.L} by the circumference.`, `πd = π × ${PIPE.d}.`), solution: `π · ${PIPE.d} · ${PIPE.L} = ${VT(WRAP)} ft².` }),
  's-net-wrap': num(piVal(PIPE.d), { ideas: ['prisms-cylinders'], level: 'beginner', unit: 'ft', prompt: `Unrolled, the wrap is a rectangle ${PIPE.L} ft long. How wide is it, in ft?`,
    traps: [tr(val(PIPE.d), 'diameter-not-circumference', 'That’s straight across the pipe. Round it is πd.'), tr(piVal(2 * PIPE.d), 'diameter-as-radius', 'πd with d = 1.')],
    hints: H('It wraps once round.', 'That’s the circumference.', 'πd.'), solution: `π × ${PIPE.d} = ${VT(piVal(PIPE.d))} ft.` }),
  's-tank': num(TANK_SURF, { ideas: ['prisms-cylinders'], level: 'intermediate', unit: 'ft²', prompt: `The crew’s water tank (fictional) is a closed cylinder ${TANK.d} ft across and ${S(TANK.h)} ft tall. Its whole surface, in ft²?`,
    traps: [tr(cylinderLateral(TANK.d, TANK.h), 'missing-faces', 'It’s closed: add the two ends.'), tr(add(cylinderLateral(TANK.d, TANK.h), scale(circleAreaD(2 * TANK.d), 2)), 'diameter-as-radius', `The ends have r = ${TANK.d / 2}.`)],
    hints: H('The side: πdh.', 'Two ends: 2πr².', `r = ${TANK.d / 2}.`), solution: `π · ${TANK.d} · ${S(TANK.h)} + 2π · 1² = ${VT(cylinderLateral(TANK.d, TANK.h))} + ${VT(scale(circleAreaD(TANK.d), 2))} = ${VT(TANK_SURF)} ft².` }),
  's-box': num(BOX_LINER, { ideas: ['prisms-cylinders'], level: 'intermediate', unit: 'ft²', prompt: `The spillway’s rock sits in an open-top box ${BOX.w} ft wide, ${BOX.l} ft long and ${BOX.h} ft deep, lined with fabric (A4). Fabric, in ft²?`,
    traps: [tr(boxFaces(BOX.l, BOX.w, BOX.h).bottom, 'missing-faces', 'Add the four sides.'), tr(prismSurface(boxFaces(BOX.l, BOX.w, BOX.h)), 'added-ends', 'It’s open: no top.')],
    hints: H(`Bottom ${BOX.w} × ${BOX.l}.`, 'Two long sides, two short.', 'No top.'), solution: `${BOX.w * BOX.l} + 2(${BOX.l} × ${BOX.h}) + 2(${BOX.w} × ${BOX.h}) = ${VT(BOX_LINER)} ft².` }),
  's-cut-faces': { type: 'number', ideas: ['prisms-cylinders'], level: 'advanced', unit: 'ft²', answer: cutFaces, tolerance: TOL(cutFaces), exact: `${TREAD * FACES_LEN} + ${TREAD * FACES_LEN}√2`, typed: null,
    prompt: `Along ${FACES_LEN} ft of the bench cut, how much ground is freshly exposed: the tread (${TREAD} ft wide) and the backslope from T ${P(CUT.T)} to B ${P(CUT.B)}? In ft², to two decimal places.`,
    traps: [{ value: TREAD * FACES_LEN, code: 'missing-faces', message: 'Add the backslope.', exact: String(TREAD * FACES_LEN) }, { value: 2 * TREAD * FACES_LEN, code: 'slant-not-height', message: 'The backslope’s width is the slanted TB, 3√2, not 3.', exact: String(2 * TREAD * FACES_LEN) }],
    hints: H(`Two rectangles, ${FACES_LEN} ft long.`, 'The backslope’s width is TB.', 'TB = √(3² + 3²) = 3√2.'), solution: `3 · ${FACES_LEN} + 3√2 · ${FACES_LEN} = 30 + 30√2 ≈ ${R(cutFaces)} ft².` },
  's-slant': num(SUMP_SLANT, { ideas: ['pyramids-cones'], level: 'beginner', unit: 'ft', prompt: `The sump is an inverted square pyramid ${SUMP.s} ft across the top and ${SUMP.h} ft deep. Its slant height (down the middle of a face), in ft?`,
    traps: [tr(val(SUMP.h + SUMP.s / 2), 'added-legs', 'Pythagoras, not adding.'), tr(val(SUMP.h), 'height-not-slant', 'That’s the depth. The slant runs along the face.')],
    hints: H('A right triangle inside.', `Legs: the depth ${SUMP.h} and half the top, ${SUMP.s / 2}.`, 'Pythagoras.'), solution: `√(${SUMP.h}² + ${SUMP.s / 2}²) = ${VT(SUMP_SLANT)} ft.` }),
  's-pyr': num(SUMP_LINER, { ideas: ['pyramids-cones'], level: 'intermediate', unit: 'ft²', prompt: 'Fabric to line the sump’s four sloping faces (no top), in ft²?',
    traps: [tr(squarePyramidLateral(SUMP.s, SUMP.h), 'height-not-slant', 'Use the slant 2.5, not the depth.'), tr(add(SUMP_LINER, rectangleArea(SUMP.s, SUMP.s)), 'added-base', 'The top is open: no 3 × 3.')],
    hints: H('Four triangles.', `Base ${SUMP.s}, height the slant ${VT(SUMP_SLANT)}.`, `4 × ½ × ${SUMP.s} × ${VT(SUMP_SLANT)}.`), solution: `4 · ½ · ${SUMP.s} · ${VT(SUMP_SLANT)} = ${VT(SUMP_LINER)} ft².` }),
  's-cone': num(TARP, { ideas: ['pyramids-cones'], level: 'intermediate', unit: 'ft²', prompt: `A tarp covers the gravel pile, a cone ${PILE.d} ft across and ${PILE.h} ft high (A5). The tarp’s area (the curved side), in ft²?`,
    traps: [tr(coneLateral(PILE.r, PILE.h), 'height-not-slant', 'Use the slant, 5, not the height.'), tr(add(TARP, circleAreaD(PILE.d)), 'added-base', 'The tarp doesn’t go under the pile.')],
    hints: H(`r = ${PILE.r}.`, `The slant: √(${PILE.r}² + ${PILE.h}²) = ${VT(PILE_SLANT)}.`, 'πrl.'), solution: `π · ${PILE.r} · ${VT(PILE_SLANT)} = ${VT(TARP)} ft².` }),
  's-sphere': num(ROCK_SURF, { ideas: ['spheres'], level: 'beginner', unit: 'in²', prompt: `A riprap rock modelled as a sphere ${ROCK.d} in across (A5). Its surface, in in²?`,
    traps: [tr(sphereSurface(2 * ROCK.d), 'diameter-as-radius', `r = ${ROCK.d / 2}, half the diameter.`), tr(circleAreaD(ROCK.d), 'circle-not-sphere', 'πr² is a circle. A sphere is 4πr².')],
    hints: H(`r = ${ROCK.d / 2}.`, '4πr².', `4 · ${(ROCK.d / 2) ** 2} · π.`), solution: `4π · ${ROCK.d / 2}² = ${VT(ROCK_SURF)} in².` }),
  's-sphere-half': num(scale(ROCK_SURF, 0.5), { ideas: ['spheres'], level: 'advanced', unit: 'in²', prompt: 'Half the rock is buried (A5). How much curved surface shows, in in²?',
    traps: [tr(ROCK_SURF, 'whole-not-half', 'Only half shows: 2πr².'), tr(scale(circleAreaD(ROCK.d), 0.5), 'circle-not-sphere', 'A half sphere is 2πr², not half of πr².')],
    hints: H('Half a sphere.', '2πr².', `r = ${ROCK.d / 2}.`), solution: `${VT(ROCK_SURF)} ÷ 2 = ${VT(scale(ROCK_SURF, 0.5))} in².` }),
  's-sphere-ft': num(squareInchesToFeet(ROCK_SURF), { ideas: ['spheres'], level: 'advanced', unit: 'ft²', prompt: `The rock’s whole surface, ${text(ROCK_SURF)} in², in ft²?`,
    traps: [tr(scale(ROCK_SURF, q(1, 12)), 'square-units', 'A square foot is 144 in², not 12.')], hints: H('1 ft² = 12 × 12 in².', '÷ 144.', `${text(ROCK_SURF)} ÷ 144.`), solution: `${text(ROCK_SURF)} ÷ 144 = ${VT(squareInchesToFeet(ROCK_SURF))} ft².` }),
  'kc-s-1': num(kcPipe, { ideas: ['prisms-cylinders'], level: 'beginner', unit: 'ft²', prompt: 'The smallest pipe the notebook mentions is 9 in (0.75 ft) across (F9). Wrap for 6 ft of it, in ft²?',
    traps: [tr(cylinderLateral(1.5, 6), 'diameter-as-radius', 'πd with d = 0.75.')], hints: H('πdL.', 'd = 0.75.', '× 6.'), solution: `π · 0.75 · 6 = ${VT(kcPipe)} ft².` }),
  'kc-s-2': num(kcCone, { ideas: ['pyramids-cones'], level: 'intermediate', unit: 'ft²', prompt: 'A cone pile 6 ft across and 4 ft high. Its curved surface, in ft²?',
    traps: [tr(coneLateral(3, 4), 'height-not-slant', 'Use the slant 5.'), tr(add(kcCone, circleAreaD(6)), 'added-base', 'Only the curved side.')], hints: H('r = 3.', 'Slant 5.', 'πrl.'), solution: `π · 3 · 5 = ${VT(kcCone)} ft².` }),
  'kc-s-3': num(kcRock, { ideas: ['spheres'], level: 'beginner', unit: 'in²', prompt: 'A rock 8 in across. Its surface, in in²?',
    traps: [tr(sphereSurface(16), 'diameter-as-radius', 'r = 4.'), tr(circleAreaD(8), 'circle-not-sphere', 'A sphere is 4πr².')], hints: H('r = 4.', '4πr².', '64π.'), solution: `4π · 4² = ${VT(kcRock)} in².` })
};
export const S_IDS = ['p-s-cyl', 'p-s-cone', 'p-s-sphere'];
export function wrapPractice(n) {
  const C = pick(P_CYL, n, 7), K = pick(P_CONE, n, 11), Sp = pick(P_SPHERE, n, 5);
  const w = cylinderLateral(C.d, C.L), l = slantVal(K.h, K.r).a, k = coneLateral(K.r, l), s = sphereSurface(Sp.d);
  return arrange({
    brief: `New sheets: a ${C.dIn} in pipe ${C.L} ft long, a pile of radius ${S(K.r)} ft and height ${S(K.h)} ft, and a rock ${Sp.d} in across.`,
    sheet: { cyl: C, cone: K, sphere: Sp },
    'p-s-cyl': num(w, { ideas: ['prisms-cylinders'], level: 'intermediate', unit: 'ft²', prompt: `A ${C.dIn} in (${S(C.d)} ft) pipe, ${C.L} ft long, open at both ends. Fabric to wrap it, in ft²?`,
      traps: [tr(cylinderLateral(q(C.d).mul(2), C.L), 'diameter-as-radius', 'πd with d the diameter.'), tr(add(w, scale(circleAreaD(C.d), 2)), 'added-ends', 'Open ends: no circles.')], hints: H('Unroll it.', `${C.L} × πd.`, `d = ${S(C.d)} ft.`), solution: `π · ${S(C.d)} · ${C.L} = ${VT(w)} ft².` }),
    'p-s-cone': num(k, { ideas: ['pyramids-cones'], level: 'intermediate', unit: 'ft²', prompt: `A cone pile with radius ${S(K.r)} ft and height ${S(K.h)} ft. Its tarp (the curved side), in ft²?`,
      traps: [tr(coneLateral(K.r, K.h), 'height-not-slant', 'Use the slant height, from Pythagoras.'), tr(add(k, circleAreaD(2 * K.r)), 'added-base', 'Only the curved side.')], hints: H('Find the slant first.', `√(${S(K.r)}² + ${S(K.h)}²) = ${VT(val(l))}.`, 'πrl.'), solution: `π · ${S(K.r)} · ${S(l)} = ${VT(k)} ft².` }),
    'p-s-sphere': num(s, { ideas: ['spheres'], level: 'beginner', unit: 'in²', prompt: `A rock modelled as a sphere ${Sp.d} in across. Its surface, in in²?`,
      traps: [tr(sphereSurface(2 * Sp.d), 'diameter-as-radius', `r = ${S(q(Sp.d).div(2))}.`), tr(circleAreaD(Sp.d), 'circle-not-sphere', 'A sphere is 4πr².')], hints: H(`r = ${S(q(Sp.d).div(2))}.`, '4πr².', 'Or πd².'), solution: `π · ${Sp.d}² = ${VT(s)} in².` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: The Haul
const kcV1 = cylinderVolume(0.75, 6), kcV2 = coneVolume(3, 4), kcV3 = sphereVolume(9);
const pipeBigger = value(PIPE_VOL) > value(SUMP_VOL);
const L3 = {
  'v-cut': num(CUT_VOL, { ideas: ['prism-cylinder-volume'], level: 'beginner', unit: 'ft³', prompt: `The cut’s cross-section is ${VT(CUT.area)} ft², along ${STRETCH} ft of trail (A2). Volume of dirt, in ft³?`,
    traps: [tr(add(CUT.area, val(STRETCH)), 'added-not-multiplied', 'Area × length, not area + length.'), tr(scale(CUT_VOL, 0.5), 'no-half', `${VT(CUT.area)} is already the triangle’s area.`)],
    hints: H('A prism.', 'Base area × length.', `${VT(CUT.area)} × ${STRETCH}.`), solution: `${VT(CUT.area)} × ${STRETCH} = ${VT(CUT_VOL)} ft³.` }),
  'v-yards': num(CUT_YD, { ideas: ['prism-cylinder-volume'], level: 'intermediate', unit: 'yd³', prompt: `${VT(CUT_VOL)} ft³ in cubic yards?`,
    traps: [tr(scale(CUT_VOL, q(1, 3)), 'linear-conversion', 'A cubic yard is 27 ft³, not 3.'), tr(scale(CUT_VOL, q(1, 9)), 'square-conversion', '27, not 9: three dimensions.')],
    hints: H('1 yd = 3 ft.', '1 yd³ = 3 × 3 × 3 ft³.', '÷ 27.'), solution: `${VT(CUT_VOL)} ÷ 27 = ${VT(CUT_YD)} yd³.` }),
  'v-pipe': num(PIPE_VOL, { ideas: ['prism-cylinder-volume'], level: 'beginner', unit: 'ft³', prompt: `The culvert (${PIPE.d} ft across, ${PIPE.L} ft long): the water it holds when full, in ft³?`,
    traps: [tr(cylinderVolume(2 * PIPE.d, PIPE.L), 'diameter-as-radius', 'r = 0.5, half the diameter.'), tr(piVal(q(PIPE.d).div(2).mul(PIPE.L)), 'area-not-volume', 'Square the radius for the base area.')],
    hints: H('Base area × length.', 'π(0.5)².', `× ${PIPE.L}.`), solution: `π · 0.25 · ${PIPE.L} = ${VT(PIPE_VOL)} ft³.` }),
  'v-third': choice('A cone and a cylinder with the same base and height. The cone holds…', 'a third of the cylinder',
    [['half of it', 'forgot-third', 'Try the fill bench: three cones fill it.'], ['two thirds of it', 'forgot-third', 'Three cones fill the cylinder.'], ['the same', 'forgot-third', 'The cone narrows to a point: it holds less.']],
    { ideas: ['pyramid-cone-volume'], level: 'beginner', hints: H('Try the fill bench.', 'Count the fills.', 'Three.'), solution: 'Three cones fill the cylinder: V = ⅓ × base × height.' }),
  'v-pile': num(PILE_VOL, { ideas: ['pyramid-cone-volume'], level: 'intermediate', unit: 'ft³', prompt: `The gravel pile: a cone ${PILE.d} ft across, ${PILE.h} ft high. Volume, in ft³?`,
    traps: [tr(cylinderVolume(PILE.d, PILE.h), 'forgot-third', 'A cone is a third of its cylinder.'), tr(piVal(PILE.r * PILE.h), 'area-not-volume', 'Square the radius: the base is πr².')],
    hints: H(`r = ${PILE.r}.`, `Base: π · ${PILE.r}².`, `⅓ × base × ${PILE.h}.`), solution: `⅓ · ${text(circleAreaD(PILE.d))} · ${PILE.h} = ${VT(PILE_VOL)} ft³.` }),
  'v-pile-yd': num(PILE_YD, { ideas: ['pyramid-cone-volume'], level: 'intermediate', unit: 'yd³', prompt: 'The pile in cubic yards?',
    traps: [tr(scale(PILE_VOL, q(1, 9)), 'square-conversion', '27, not 9: three dimensions.')], hints: H('÷ 27.', `${VT(PILE_VOL)}.`, `${R(value(PILE_VOL))} ÷ 27.`), solution: `${text(PILE_VOL)} ÷ 27 ≈ ${R(value(PILE_YD))} yd³.` }),
  'v-sump': num(SUMP_VOL, { ideas: ['pyramid-cone-volume'], level: 'intermediate', unit: 'ft³', prompt: `The sump (${SUMP.s} ft across the top, ${SUMP.h} ft deep). Volume, in ft³?`,
    traps: [tr(prismVolume(rectangleArea(SUMP.s, SUMP.s), SUMP.h), 'forgot-third', 'A pyramid is a third of its prism.'), tr(rectangleArea(SUMP.s, SUMP.s), 'area-not-volume', 'That’s the top’s area. × the depth, then ⅓.')],
    hints: H(`Base ${SUMP.s} × ${SUMP.s}.`, `⅓ × ${SUMP.s * SUMP.s} × ${SUMP.h}.`, VT(SUMP_VOL) + '.'), solution: `⅓ · ${SUMP.s * SUMP.s} · ${SUMP.h} = ${VT(SUMP_VOL)} ft³.` }),
  'v-compare': (() => { const a = `the culvert, about ${R(value(PIPE_VOL))} ft³ to ${VT(SUMP_VOL)}`, b = `the sump, ${VT(SUMP_VOL)} ft³ to about ${R(value(PIPE_VOL))}`;
    return choice('Which holds more water: the full culvert or the sump?', pipeBigger ? a : b, [[pipeBigger ? b : a, 'misread-compare', 'Find both volumes first.'], ['the same', 'misread-compare', 'Compare the two volumes: they differ.'], ['can’t tell', 'misread-compare', 'You found both: compare them.']],
      { ideas: ['prism-cylinder-volume'], level: 'intermediate', hints: H('v-pipe.', 'v-sump.', 'Compare.'), solution: `${VT(PIPE_VOL)} ${pipeBigger ? '>' : '<'} ${VT(SUMP_VOL)}, just.` }); })(),
  'v-rock': num(ROCK_VOL, { ideas: ['sphere-volume'], level: 'intermediate', unit: 'in³', prompt: `A rock modelled as a sphere ${ROCK.d} in across. Volume, in in³?`,
    traps: [tr(sphereVolume(2 * ROCK.d), 'diameter-as-radius', `r = ${ROCK.d / 2}.`), tr(ROCK_SURF, 'area-not-volume', 'That’s its surface. Cube the radius.')],
    hints: H(`r = ${ROCK.d / 2}.`, '(4/3)πr³.', `${(ROCK.d / 2) ** 3} × 4/3.`), solution: `(4/3)π · ${(ROCK.d / 2) ** 3} = ${VT(ROCK_VOL)} in³.` }),
  'v-rock-ft': num(cubicInchesToFeet(ROCK_VOL), { ideas: ['sphere-volume'], level: 'advanced', unit: 'ft³', prompt: 'That rock in ft³?',
    traps: [tr(scale(ROCK_VOL, q(1, 12)), 'linear-conversion', 'Cubic feet: ÷ 1,728, not 12.')], hints: H('1 ft³ = 12³ in³.', '1,728.', `${text(ROCK_VOL)} ÷ 1,728.`), solution: `${text(ROCK_VOL)} ÷ 1,728 = ${VT(cubicInchesToFeet(ROCK_VOL))} ft³.` }),
  'kc-v-1': num(kcV1, { ideas: ['prism-cylinder-volume'], level: 'intermediate', unit: 'ft³', prompt: 'A 9 in (0.75 ft) pipe, 6 ft long. Volume, in ft³?',
    traps: [tr(cylinderVolume(1.5, 6), 'diameter-as-radius', 'r = 0.375.')], hints: H('r = 0.375.', 'r² ≈ 0.14.', '× π × 6.'), solution: `π · 0.375² · 6 = ${VT(kcV1)} ft³.` }),
  'kc-v-2': num(kcV2, { ideas: ['pyramid-cone-volume'], level: 'intermediate', unit: 'ft³', prompt: 'A cone pile 6 ft across and 4 ft high. Volume, in ft³?',
    traps: [tr(cylinderVolume(6, 4), 'forgot-third', 'A third of the cylinder.')], hints: H('r = 3.', 'Base 9π.', '⅓ × 9π × 4.'), solution: `⅓ · 9π · 4 = ${VT(kcV2)} ft³.` }),
  'kc-v-3': num(kcV3, { ideas: ['sphere-volume'], level: 'intermediate', unit: 'in³', prompt: 'A rock 9 in across. Volume, in in³?',
    traps: [tr(sphereVolume(18), 'diameter-as-radius', 'r = 4.5.'), tr(sphereSurface(9), 'area-not-volume', 'That’s its surface. Cube the radius.')], hints: H('r = 4.5.', 'r³ = 91.125.', '× 4/3 π.'), solution: `(4/3)π · 4.5³ = ${VT(kcV3)} in³.` })
};
export const V_IDS = ['p-v-prism', 'p-v-cone', 'p-v-sphere'];
export function haulPractice(n) {
  const X = pick(P_PRISM, n, 7), c = cut(X.w, X.s, X.k), v = prismVolume(c.area, X.L), K = pick(P_VCONE, n, 11), kv = coneVolume(K.r, K.h), Sp = pick(P_VSPHERE, n, 5), sv = sphereVolume(Sp.d);
  return arrange({
    brief: `New sheets: ${X.L} ft of trail with a ${VT(c.area)} ft² cut, a pile of radius ${K.r} ft and height ${K.h} ft, and a rock ${Sp.d} in across.`,
    sheet: { prism: X, cone: K, sphere: Sp },
    'p-v-prism': num(v, { ideas: ['prism-cylinder-volume'], level: 'intermediate', unit: 'ft³', prompt: `A cut with ${cutPrompt(c)} (area ${VT(c.area)} ft²) runs ${X.L} ft along the trail. Volume, in ft³?`,
      traps: [tr(add(c.area, val(X.L)), 'added-not-multiplied', 'Area × length.')], hints: H('A prism.', 'Base area × length.', `${VT(c.area)} × ${X.L}.`), solution: `${VT(c.area)} × ${X.L} = ${VT(v)} ft³.` }),
    'p-v-cone': num(kv, { ideas: ['pyramid-cone-volume'], level: 'intermediate', unit: 'ft³', prompt: `A cone pile with radius ${K.r} ft and height ${K.h} ft. Volume, in ft³?`,
      traps: [tr(cylinderVolume(2 * K.r, K.h), 'forgot-third', 'A cone is a third of its cylinder.'), tr(piVal(K.r * K.h), 'area-not-volume', 'Square the radius.')], hints: H(`Base π · ${K.r}².`, `× ${K.h}.`, '⅓ of it.'), solution: `⅓ · π · ${K.r}² · ${K.h} = ${VT(kv)} ft³.` }),
    'p-v-sphere': num(sv, { ideas: ['sphere-volume'], level: 'intermediate', unit: 'in³', prompt: `A rock modelled as a sphere ${Sp.d} in across. Volume, in in³?`,
      traps: [tr(sphereVolume(2 * Sp.d), 'diameter-as-radius', `r = ${Sp.d / 2}.`), tr(sphereSurface(Sp.d), 'area-not-volume', 'That’s the surface. Cube the radius.')], hints: H(`r = ${Sp.d / 2}.`, '(4/3)πr³.', `${(Sp.d / 2) ** 3} × 4/3.`), solution: `(4/3)π · ${Sp.d / 2}³ = ${VT(sv)} in³.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: The Backfill
const kcC1 = add(rectangleArea(6, 3), triangleArea(3, 2)), kcC2 = prismVolume(sub(trapezoidArea(1.5, 3, 2), PIPE_END), 10), kcC3 = prismVolume(dipProfile(q(3, 4), 20, 10, 20), TREAD);
const dipBox = (d, a, b, c) => rectangleArea(q(a).add(q(b)).add(q(c)), d), dipTris = (d, a, c) => add(triangleArea(a, d), triangleArea(c, d));
const L4 = {
  'c-endview': num(TRENCH_END, { ideas: ['decompose-2d'], level: 'beginner', unit: 'ft²', prompt: `The trench’s end (F12, A3): a trapezoid ${S(TRENCH.b)} ft across the bottom, ${S(TRENCH.t)} ft across the top, ${S(TRENCH.h)} ft deep. Area, in ft²?`,
    traps: [tr(val(TRENCH.b.add(TRENCH.t).add(TRENCH.h)), 'added-not-multiplied', 'Average the parallel sides, then multiply by the depth.'), tr(scale(TRENCH_END, 2), 'no-half', 'Average the parallel sides: halve their sum.')],
    hints: H(`Average ${S(TRENCH.b)} and ${S(TRENCH.t)}.`, `That’s ${S(TRENCH.b.add(TRENCH.t).div(2))}.`, `× ${S(TRENCH.h)}.`), solution: `(${S(TRENCH.b)} + ${S(TRENCH.t)}) ÷ 2 × ${S(TRENCH.h)} = ${VT(TRENCH_END)} ft².` }),
  'c-backfill-2d': num(BACKFILL_END, { ideas: ['subtract-regions'], level: 'intermediate', unit: 'ft²', prompt: `Take the ${PIPE.d} ft pipe’s circle out of that end. What’s left, in ft²? (A decimal.)`,
    traps: [tr(sub(TRENCH_END, circleAreaD(2 * PIPE.d)), 'diameter-as-radius', 'The pipe’s radius is 0.5 ft.'), tr(TRENCH_END, 'forgot-subtract', 'Take the pipe’s circle out.')],
    hints: H('The circle: π(0.5)².', `π/4 ≈ ${R(value(PIPE_END), 3)}.`, 'Subtract.'), solution: `${VT(TRENCH_END)} − π/4 = ${VT(BACKFILL_END)} ft².` }),
  'c-which': choice('The backfill around the pipe is…', 'the trench minus the pipe',
    [['the trench plus the pipe', 'added-not-subtracted', 'The pipe takes up room: take it out.'], ['the trench', 'forgot-subtract', 'The dirt can’t go inside the pipe.'], ['the pipe', 'forgot-subtract', 'The dirt goes round the pipe, not in it.']],
    { ideas: ['subtract-regions'], level: 'beginner', hints: H('Where does the dirt go?', 'Not inside the pipe.', 'Subtract.'), solution: 'The dirt fills the trench except where the pipe is: the trench minus the pipe.' }),
  'c-backfill-3d': num(BACKFILL, { ideas: ['subtract-regions'], level: 'intermediate', unit: 'ft³', prompt: `Along the ${PIPE.L} ft pipe, the backfill, in ft³? (A decimal.)`,
    traps: [tr(prismVolume(TRENCH_END, PIPE.L), 'forgot-subtract', 'Take the pipe’s volume out.'), tr(add(prismVolume(TRENCH_END, PIPE.L), PIPE_VOL), 'added-not-subtracted', 'Subtract the pipe, don’t add it.')],
    hints: H(`The trench: ${VT(TRENCH_END)} × ${PIPE.L}.`, `The pipe: ${text(PIPE_VOL)}.`, 'Subtract.'), solution: `${VT(prismVolume(TRENCH_END, PIPE.L))} − ${text(PIPE_VOL)} = ${VT(BACKFILL)} ft³.` }),
  'c-backfill-yd': num(toCubicYards(BACKFILL), { ideas: ['subtract-regions'], level: 'advanced', unit: 'yd³', prompt: 'The backfill in cubic yards? (A decimal.)',
    traps: [tr(scale(BACKFILL, q(1, 9)), 'square-conversion', '27, not 9: three dimensions.')], hints: H('÷ 27.', `${R(value(BACKFILL))} ÷ 27.`, `≈ ${R(value(toCubicYards(BACKFILL)))}.`), solution: `${R(value(BACKFILL))} ÷ 27 ≈ ${R(value(toCubicYards(BACKFILL)))} yd³.` }),
  'c-dip-profile': num(DIP_PROFILE, { ideas: ['decompose-2d'], level: 'intermediate', unit: 'ft²', prompt: `The dip’s profile along the trail (A6): a ramp down ${DIP.L1} ft, a ${DIP.L2} ft bottom, a ramp up ${DIP.L3} ft, ${S(DIP.depth)} ft deep (F13 minimums; the depth is fictional). Area, in ft²?`,
    traps: [tr(dipBox(DIP.depth, DIP.L1, DIP.L2, DIP.L3), 'bounding-box', 'The ramps are triangles, not rectangles.'), tr(dipTris(DIP.depth, DIP.L1, DIP.L3), 'missed-piece', 'Add the flat bottom.')],
    hints: H('Triangle, rectangle, triangle.', `½ · ${DIP.L1} · ${S(DIP.depth)} = ${VT(triangleArea(DIP.L1, DIP.depth))}.`, 'Add the three.'), solution: `${VT(triangleArea(DIP.L1, DIP.depth))} + ${DIP.L2} · ${S(DIP.depth)} + ${VT(triangleArea(DIP.L3, DIP.depth))} = ${VT(DIP_PROFILE)} ft².` }),
  'c-dip-vol': num(DIP_VOL, { ideas: ['decompose-3d'], level: 'intermediate', unit: 'ft³', prompt: `That profile runs ${DIP.width} ft across the tread. Volume dug, in ft³?`,
    traps: [tr(prismVolume(dipBox(DIP.depth, DIP.L1, DIP.L2, DIP.L3), DIP.width), 'bounding-box', 'The ramps are triangles.'), tr(DIP_PROFILE, 'area-not-volume', `That’s the profile’s area. × the ${DIP.width} ft width.`)],
    hints: H('A prism of the profile.', '× the width.', `${VT(DIP_PROFILE)} × ${DIP.width}.`), solution: `${VT(DIP_PROFILE)} × ${DIP.width} = ${VT(DIP_VOL)} ft³.` }),
  'c-pile-2': num(PILE2_VOL, { ideas: ['decompose-3d'], level: 'advanced', unit: 'ft³', prompt: `A second pile: a cylinder ${2 * PILE2.r} ft across and ${PILE2.hc} ft high with a cone ${PILE2.hk} ft high on top (fictional). Volume, in ft³?`,
    traps: [tr(add(cylinderVolume(2 * PILE2.r, PILE2.hc), cylinderVolume(2 * PILE2.r, PILE2.hk)), 'forgot-third', 'The top is a cone: a third of its cylinder.')],
    hints: H(`Cylinder: ${text(circleAreaD(2 * PILE2.r))} · ${PILE2.hc}.`, `Cone: ⅓ · ${text(circleAreaD(2 * PILE2.r))} · ${PILE2.hk}.`, 'Add.'), solution: `${text(cylinderVolume(2 * PILE2.r, PILE2.hc))} + ${text(coneVolume(PILE2.r, PILE2.hk))} = ${VT(PILE2_VOL)} ft³.` }),
  'c-hollow': num(WALL_VOL, { ideas: ['subtract-regions'], level: 'advanced', unit: 'in³', prompt: `A pipe’s wall (fictional): ${WALL.D} in across outside, ${WALL.d} in inside, ${WALL.L} in long. Volume of the wall, in in³?`,
    traps: [tr(cylinderVolume(WALL.D, WALL.L), 'forgot-subtract', 'Take out the hollow inside.'), tr(piVal((WALL.D - WALL.d) ** 2 / 4 * WALL.L), 'subtract-radii', `Subtract the areas, ${(WALL.D / 2) ** 2}π − ${(WALL.d / 2) ** 2}π, not the radii.`)],
    hints: H('Big cylinder − small one.', `π(${WALL.D / 2}² − ${WALL.d / 2}²).`, `× ${WALL.L}.`), solution: `π(${(WALL.D / 2) ** 2} − ${(WALL.d / 2) ** 2}) · ${WALL.L} = ${VT(WALL_VOL)} in³.` }),
  'kc-c-1': num(kcC1, { ideas: ['decompose-2d'], level: 'beginner', unit: 'ft²', prompt: 'A rock apron: a 6 × 3 ft rectangle with a triangle on one end (base 3 ft, height 2 ft). Area, in ft²?',
    traps: [tr(rectangleArea(6, 3), 'missed-piece', 'Add the triangle.'), tr(add(rectangleArea(6, 3), rectangleArea(3, 2)), 'no-half', 'Halve the triangle.')], hints: H('18.', '½ · 3 · 2 = 3.', 'Add.'), solution: `18 + 3 = ${VT(kcC1)} ft².` }),
  'kc-c-2': num(kcC2, { ideas: ['subtract-regions'], level: 'intermediate', unit: 'ft³', prompt: 'A trench 1.5 ft across the bottom, 3 ft across the top, 2 ft deep, around a 1 ft pipe 10 ft long. Backfill, in ft³? (A decimal.)',
    traps: [tr(prismVolume(trapezoidArea(1.5, 3, 2), 10), 'forgot-subtract', 'Take out the pipe.')], hints: H('End: 4.5.', 'Minus π/4.', '× 10.'), solution: `(4.5 − π/4) × 10 = ${VT(kcC2)} ft³.` }),
  'kc-c-3': num(kcC3, { ideas: ['decompose-3d'], level: 'intermediate', unit: 'ft³', prompt: `A dip 0.75 ft deep with L1 20, L2 10, L3 20 ft, across a ${TREAD} ft tread. Volume, in ft³?`,
    traps: [tr(prismVolume(dipBox(q(3, 4), 20, 10, 20), TREAD), 'bounding-box', 'The ramps are triangles.')], hints: H('Profile: 0.75 × (10 + 10 + 10).', VT(dipProfile(q(3, 4), 20, 10, 20)) + '.', `× ${TREAD}.`), solution: `${VT(dipProfile(q(3, 4), 20, 10, 20))} × ${TREAD} = ${VT(kcC3)} ft³.` })
};
export const C_IDS = ['p-c-backfill', 'p-c-dip'];
export function backfillPractice(n) {
  const X = pick(P_BACKFILL, n, 7), end = trapezoidArea(X.b, X.t, X.h), bf = prismVolume(sub(end, circleAreaD(X.D)), X.L), Dp = pick(P_DIP, n, 11), pr = dipProfile(Dp.depth, Dp.L1, Dp.L2, Dp.L3);
  return arrange({
    brief: `New sheets: a ${S(X.D)} ft pipe ${X.L} ft long in its trench, and a dip ${S(Dp.depth)} ft deep with L1 ${Dp.L1}, L2 ${Dp.L2}, L3 ${Dp.L3} ft.`,
    sheet: { backfill: X, dip: Dp },
    'p-c-backfill': num(bf, { ideas: ['subtract-regions'], level: 'intermediate', unit: 'ft³', prompt: `A ${S(X.D)} ft pipe, ${X.L} ft long, in a trench ${S(X.b)} ft across the bottom, ${S(X.t)} ft across the top and ${S(X.h)} ft deep (F12). Backfill, in ft³? (A decimal.)`,
      traps: [tr(prismVolume(end, X.L), 'forgot-subtract', 'Take out the pipe.'), tr(add(prismVolume(end, X.L), cylinderVolume(X.D, X.L)), 'added-not-subtracted', 'Subtract the pipe, don’t add it.')],
      hints: H(`The end: (${S(X.b)} + ${S(X.t)}) ÷ 2 × ${S(X.h)} = ${VT(end)}.`, `Minus the circle, ${text(circleAreaD(X.D))}.`, `× ${X.L}.`), solution: `(${VT(end)} − ${text(circleAreaD(X.D))}) × ${X.L} = ${VT(bf)} ft³.` }),
    'p-c-dip': num(pr, { ideas: ['decompose-2d'], level: 'intermediate', unit: 'ft²', prompt: `A dip ${S(Dp.depth)} ft deep: ramp down ${Dp.L1} ft, bottom ${Dp.L2} ft, ramp up ${Dp.L3} ft. Profile area, in ft²?`,
      traps: [tr(dipBox(Dp.depth, Dp.L1, Dp.L2, Dp.L3), 'bounding-box', 'The ramps are triangles.'), tr(dipTris(Dp.depth, Dp.L1, Dp.L3), 'missed-piece', 'Add the flat bottom.')],
      hints: H('Triangle, rectangle, triangle.', `depth × (L1/2 + L2 + L3/2).`, `${S(Dp.depth)} × ${S(q(Dp.L1).div(2).add(Dp.L2).add(q(Dp.L3).div(2)))}.`), solution: `${S(Dp.depth)} × (${Dp.L1 / 2} + ${Dp.L2} + ${Dp.L3 / 2}) = ${VT(pr)} ft².` })
  }, 'v' + n);
}

// ================================================================ Lesson 5: The Drawings
// Words for the tables' entries (the right answer always comes from solids.js's tables).
export const SAY = { circle: 'a circle', rectangle: 'a rectangle', ellipse: 'an ellipse', triangle: 'a triangle', square: 'a square', cylinder: 'a cylinder', cone: 'a cone', sphere: 'a sphere',
  'hollow tube': 'a hollow tube', 'two cones base to base': 'two cones base to base', torus: 'a torus (a ring)', '1 rectangle': 'one rectangle', '1 rectangle + 2 circles': 'a rectangle and two circles',
  '1 sector + 1 circle': 'a sector and a circle', '1 sector': 'a sector of a circle', '4 triangles': 'four triangles', '1 square + 4 triangles': 'a square and four triangles', '5 rectangles': 'five rectangles',
  '6 rectangles': 'six rectangles', '2 triangles + 3 rectangles': 'two triangles and three rectangles' };
const sayOf = x => SAY[x] || x;
const L5H = (a, b) => H(a, b, 'Use the slicer, the spinner or the net matcher.');
const xsq = (prompt, solid, cutName, wrongs, o) => { const right = sayOf(crossSection(solid, cutName)); return choice(prompt, right, wrongs, { ...o, ideas: ['cross-sections'], hints: L5H('Picture the solid.', 'Picture the cut.'), solution: o.solution || `Sliced ${cutName}, ${'aeiou'.includes(solid[0]) ? 'an' : 'a'} ${solid} gives ${right}.` }); };
const netq = (prompt, solid, wrongs, o) => { const right = sayOf(netOf(solid)); return choice(prompt, right, wrongs, { ...o, ideas: ['nets'], hints: L5H('Count the faces.', 'Which are open?'), solution: o.solution || `Unfolded, it’s ${right}.` }); };
const revq = (prompt, shape, axis, wrongs, o) => { const right = sayOf(revolve(shape, axis)); return choice(prompt, right + (o.tail || ''), wrongs, { ...o, ideas: ['solids-of-revolution'], hints: L5H('Picture the shape.', 'Picture the axis.'), solution: o.solution || `Spun ${axis}, ${'aeiou'.includes(shape[0]) ? 'an' : 'a'} ${shape} sweeps out ${right}.` }); };
const L5 = {
  'd-xs-pipe': xsq('Slice the culvert straight across, as in the drawing’s end view (F12). The slice?', 'cylinder', 'across', [['a rectangle', 'cut-along', 'That’s the slice along it. Across, you see its round end.'], ['an ellipse', 'cut-slant', 'A square cut gives the end’s shape.'], ['a triangle', 'wrong-shape', 'Picture the cut face.']], { level: 'beginner', solution: 'Every slice across a cylinder is a copy of its circular end: a circle.' }),
  'd-xs-long': xsq('Slice it along its length, through its axis, as in the elevation view (F12). The slice?', 'cylinder', 'along', [['a circle', 'cut-across', 'That’s the slice across. Along the axis you see its side view.'], ['an ellipse', 'wrong-shape', 'Picture the cut face.'], ['a triangle', 'wrong-shape', 'Picture the cut face.']], { level: 'beginner' }),
  'd-xs-cut': xsq('The typical trail cross section (F11) slices the bench cut straight across the trail. The cut’s slice?', 'triangular prism', 'across', [['a rectangle', 'cut-along', 'Along the trail it’s a rectangle; across, you see the triangle.'], ['a trapezoid', 'wrong-shape', 'Picture the cut face.'], ['a circle', 'wrong-shape', 'Picture the cut face.']], { level: 'beginner', solution: 'The cut is a triangular prism along the trail: sliced across, a triangle.' }),
  'd-xs-pile': xsq('Slice the pile straight down through its top. The slice?', 'cone', 'through the tip', [['a circle', 'cut-across', 'A level cut gives a circle; straight down through the tip gives a triangle.'], ['a rectangle', 'wrong-shape', 'Picture the cut face.'], ['an ellipse', 'wrong-shape', 'Picture the cut face.']], { level: 'intermediate' }),
  'd-xs-sump': xsq('Slice the sump level, halfway down. The slice?', 'square pyramid', 'across', [['a triangle', 'cut-through-tip', 'Level: parallel to the top, not through the tip.'], ['a rectangle', 'wrong-shape', 'All four sides of the slice are equal.'], ['a square the size of the top', 'outline-not-slice', 'The slice is smaller partway down.']], { level: 'intermediate', tailRight: true, solution: 'A level slice of a square pyramid is a square, smaller than the top.' }),
  'd-xs-slant': xsq('Slice the pipe at a slant (not square across). The slice?', 'cylinder', 'slanted', [['a circle', 'cut-across', 'A square cut gives a circle; a slant stretches it.'], ['a rectangle', 'cut-along', 'That’s the slice along the axis.'], ['a parabola', 'wrong-shape', 'A slice is a closed shape.']], { level: 'advanced' }),
  'd-net-pipe': netq('Which net is the open culvert pipe?', 'cylinder (open pipe)', [['a rectangle and two circles', 'added-ends', 'A culvert is open at the ends.'], ['a sector of a circle', 'wrong-net', 'That folds into a cone.'], ['two circles', 'wrong-net', 'Count the faces and their shapes.']], { level: 'beginner' }),
  'd-net-box': netq('Which net is the spillway’s open-top box liner?', 'open-top box', [['six rectangles', 'added-ends', 'It’s open: no lid.'], ['four rectangles', 'missing-faces', 'Count the bottom too.'], ['a square and four triangles', 'wrong-net', 'That folds into a pyramid.']], { level: 'intermediate' }),
  'd-net-sump': netq('Which net is the sump’s liner (no top)?', 'square pyramid (open liner)', [['a square and four triangles', 'added-base', 'The liner has no top.'], ['four rectangles', 'wrong-net', 'The faces are triangles.'], ['a sector of a circle', 'wrong-net', 'That folds into a cone.']], { level: 'intermediate' }),
  'd-net-cone': choice('The pile’s tarp flattens to a sector of a circle. Its radius?', `the slant height, ${VT(PILE_SLANT)} ft`,
    [[`the pile’s radius, ${PILE.r} ft`, 'radius-not-slant', 'The sector’s radius is the slant height.'], [`the height, ${PILE.h} ft`, 'height-not-slant', 'The sector’s radius runs along the slope.'], [`the base’s circumference, ${text(piVal(PILE.d))} ft`, 'wrong-net', 'That’s the sector’s arc.']],
    { ideas: ['nets'], level: 'advanced', hints: L5H('The tarp runs from the tip to the ground.', 'Along the slope.'), solution: `The sector’s radius is the slant, ${VT(PILE_SLANT)} ft, and its arc is the base’s circumference, ${text(piVal(PILE.d))} ft.` }),
  'd-rev-pipe': revq('Spin a rectangle round one of its sides. You get…', 'rectangle', 'about a side', [['a cone', 'wrong-solid', 'A cone needs a triangle.'], ['a sphere', 'wrong-solid', 'A sphere needs a semicircle.'], ['a hollow tube', 'wrong-axis', 'Spun round its own side, there’s no hole.']], { level: 'beginner', tail: ' (the pipe)' }),
  'd-rev-pile': revq('Spin a right triangle round one of its legs.', 'right triangle', 'about a leg', [['a cylinder', 'wrong-solid', 'A cylinder needs a rectangle.'], ['a square pyramid', 'wrong-solid', 'Spinning makes round solids.'], ['two cones base to base', 'wrong-axis', 'That’s round the hypotenuse.']], { level: 'beginner', tail: ' (the pile)' }),
  'd-rev-rock': revq('Spin a semicircle round its diameter.', 'semicircle', 'about its diameter', [['a cylinder', 'wrong-solid', 'Picture it sweeping round.'], ['a cone', 'wrong-solid', 'Picture it sweeping round.'], ['a torus (a ring)', 'wrong-axis', 'Round its own diameter, there’s no hole.']], { level: 'intermediate', tail: ' (the rock)' }),
  'd-rev-wall': revq('Spin a thin rectangle round a line beside it (not touching it).', 'rectangle', 'about a line beside it', [['a cylinder', 'wrong-axis', 'The gap between the shape and the line leaves a hole.'], ['a cone', 'wrong-solid', 'A cone needs a triangle.'], ['a sphere', 'wrong-solid', 'A sphere needs a semicircle.']], { level: 'advanced', tail: ', like the pipe’s wall' }),
  'd-rev-which': (() => { const crew = [['the sump (a square pyramid)', 'square pyramid'], ['the pipe', 'cylinder'], ['the pile', 'cone'], ['the rock', 'sphere']], not = crew.filter(([, s]) => !isSolidOfRevolution(s));
    return choice('Which of the crew’s solids is not a solid of revolution?', not[0][0], crew.filter(([, s]) => isSolidOfRevolution(s)).map(([t]) => [t, 'wrong-solid', 'That one is round: spin a flat shape and you get it.']),
      { ideas: ['solids-of-revolution'], level: 'intermediate', hints: L5H('Which ones are round?', 'Spinning makes round solids.'), solution: 'A square pyramid has flat faces and corners: no spin makes it. The pipe, pile and rock are a spun rectangle, triangle and semicircle.' }); })(),
  'kc-d-1': xsq('The rock, sliced anywhere. The slice?', 'sphere', 'any', [['an ellipse', 'wrong-shape', 'Every slice of a sphere is a circle.'], ['a square', 'wrong-shape', 'Picture the cut face.'], ['a triangle', 'wrong-shape', 'Picture the cut face.']], { level: 'intermediate' }),
  'kc-d-2': netq('A closed tank’s net?', 'cylinder (capped)', [['one rectangle', 'missing-faces', 'It’s closed: add the two ends.'], ['a sector and a circle', 'wrong-net', 'That folds into a cone.'], ['two rectangles', 'wrong-net', 'Count the faces and their shapes.']], { level: 'intermediate' }),
  'kc-d-3': revq('Spin a right triangle round its longest side.', 'right triangle', 'about its hypotenuse', [['a cone', 'wrong-axis', 'That’s round a leg.'], ['a cylinder', 'wrong-solid', 'A cylinder needs a rectangle.'], ['a sphere', 'wrong-solid', 'A sphere needs a semicircle.']], { level: 'intermediate' })
};
// The right option of d-xs-sump says it's smaller than the top (the table says 'square').
L5['d-xs-sump'].options[0].text = 'a square, smaller than the top';
export const D_IDS = ['p-d-3d'];
const ROWS_3D = [...Object.entries(CROSS_SECTIONS).map(([k, v]) => ['xs', k, v]), ...Object.entries(NETS).map(([k, v]) => ['net', k, v]), ...Object.entries(REVOLUTIONS).map(([k, v]) => ['rev', k, v])];
export const P_3D = ROWS_3D;
const clash = (a, b) => (a === 'square' && b === 'rectangle') || (a === 'rectangle' && b === 'square');
function tableQuestion([kind, key, right], n) {
  const table = kind === 'xs' ? CROSS_SECTIONS : kind === 'net' ? NETS : REVOLUTIONS, code = kind === 'xs' ? 'wrong-shape' : kind === 'net' ? 'wrong-net' : 'wrong-solid';
  // Three different wrong rows; a square and a rectangle are never right and wrong together (a square is a rectangle).
  const others = [...new Set(Object.values(table))].filter(v => v !== right && !clash(v, right)), wrongs = [];
  for (let i = 0; wrongs.length < 3 && i < others.length * 2; i++) { const w = others[(n + i * 2) % others.length]; if (!wrongs.includes(w)) wrongs.push(w); }
  for (const w of others) if (wrongs.length < 3 && !wrongs.includes(w)) wrongs.push(w);
  const [a, b] = key.split('|');
  const prompt = kind === 'xs' ? `Slice a ${a} ${b === 'any' ? 'anywhere' : b === 'across' ? 'straight across its axis (or level)' : b === 'along' ? 'along its length' : b}. The slice?` : kind === 'net' ? `Which net folds into ${/^[aeiou]/.test(key) ? 'an' : 'a'} ${key}?` : `Spin a ${a} ${b}. You get…`;
  const idea = kind === 'xs' ? 'cross-sections' : kind === 'net' ? 'nets' : 'solids-of-revolution';
  return choice(prompt, sayOf(right), [...new Set(wrongs)].map(w => [sayOf(w), code, kind === 'xs' ? 'Picture the cut face.' : kind === 'net' ? 'Count the faces and their shapes.' : 'Spin it in your head: what does it sweep?']),
    { ideas: [idea], level: 'intermediate', hints: L5H(kind === 'rev' ? 'Picture the shape.' : 'Picture the solid.', kind === 'xs' ? 'Picture the cut.' : kind === 'net' ? 'Count the faces.' : 'Picture the axis.'), solution: `It’s ${sayOf(right)}.` });
}
export function drawingsPractice(n) {
  const row = pick(ROWS_3D, n, 7);
  return arrange({ brief: 'A new slice, net or spin from the table.', sheet: { row }, 'p-d-3d': tableQuestion(row, n) }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Work-Day Sheet
export const WRITTEN = {
  'a-write': { skills: ['area-formulas'], label: 'Why the cut is half of 3 × 3 (Lesson 1)', prompt: 'Explain to a new crew member why the cut’s area is half of 3 × 3, using the grid. (Saved for your tutor and printed on the Unit 8 Report.)', sample: 'The cut is a triangle with base OT = 3 ft and height 3 ft (B is 3 ft above the tread, measured square to it). Two copies of it make a parallelogram 3 ft wide and 3 ft tall, which has area 3 × 3, so the triangle is half of that: 4.5 ft².' },
  's-write': { skills: ['pyramids-cones'], label: 'Why the liner uses the slant height (Lesson 2)', prompt: 'Why does the sump’s fabric use the slant height, not the depth? (Saved for your tutor and printed on the Unit 8 Report.)', sample: 'The fabric covers the faces, and each face is a triangle whose height runs along the face, from the top edge down to the point. The depth is inside the sump, not on any face, so it’s shorter than the fabric needs.' },
  'v-write': { skills: ['pyramid-cone-volume'], label: 'Why a cone is a third (Lesson 3)', prompt: 'Why is a cone’s volume a third of a cylinder’s, not a half? Use the fill bench. (Saved for your tutor and printed on the Unit 8 Report.)', sample: 'With the same base and height, it takes three cones to fill the cylinder. The cone narrows all the way to a point, so most of its volume is near the bottom and it holds less than half.' },
  'c-write': { skills: ['subtract-regions'], label: 'How the backfill was found (Lesson 4)', prompt: 'Explain how you found the backfill, as you’d tell the crew. (Saved for your tutor and printed on the Unit 8 Report.)', sample: 'The trench’s end is a trapezoid: (1.5 + 3.5) ÷ 2 × 2 = 5 ft². The pipe takes a circle of π/4 ft² out of it, leaving about 4.21 ft². That shape runs the 8 ft length of the pipe, so the backfill is about 4.21 × 8 ≈ 33.7 ft³.' },
  'd-write': { skills: ['cross-sections'], label: 'Reading the culvert drawing (Lesson 5)', prompt: 'The culvert drawing gives an end view and an elevation view. What solid do the two slices describe, and why are two needed? (Saved for your tutor and printed on the Unit 8 Report.)', sample: 'The end view is a circle and the elevation view is a rectangle, so the pipe is a cylinder. One view alone isn’t enough: a circle could be a sphere and a rectangle could be a box.' }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'cut', n: 1, title: 'Area of Two-Dimensional Figures', short: 'Area of Two-Dimensional Figures', minutes: '30', focus: 'Area of Two-Dimensional Figures', badge: 'Area of Two-Dimensional Figures', blurb: 'Measure the cut’s triangle on the survey grid, the knick’s semicircle and the shapes of the spillway, by formula and by boxing them in.', graded: Object.keys(L1) },
  { id: 'wrap', n: 2, title: 'Surface Area', short: 'Surface Area', minutes: '30', focus: 'Surface Area', badge: 'Surface Area', blurb: 'Unroll the culvert for its fabric, then line the sump, tarp the pile and measure a rock’s surface.', graded: Object.keys(L2) },
  { id: 'haul', n: 3, title: 'Volume', short: 'Volume', minutes: '30', focus: 'Volume', badge: 'Volume', blurb: 'Turn the cut, the pipe, the pile, the sump and a rock into volumes, and into cubic yards for the truck.', graded: Object.keys(L3) },
  { id: 'backfill', n: 4, title: 'Composite Figures', short: 'Composite Figures', minutes: '30', focus: 'Composite Figures', badge: 'Composite Figures', blurb: 'The trench minus the pipe, the drain dip in three pieces, and a pile built from two solids.', graded: Object.keys(L4) },
  { id: 'drawings', n: 5, title: 'Three-Dimensional Geometry', short: 'Three-Dimensional Geometry', minutes: '30', focus: 'Three-Dimensional Geometry', badge: 'Three-Dimensional Geometry', blurb: 'Read the Forest Service drawings as slices, match nets to their solids and spin flat shapes into the crew’s solids.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
export const PRACTICE = {
  cut: { ids: A_IDS, questions: cutPractice, count: Math.max(P_CUT.length, P_GRID.length), button: 'New cross-section and stakes', note: 'A new cut on a new hillside, and four new survey stakes.' },
  wrap: { ids: S_IDS, questions: wrapPractice, count: Math.max(P_CYL.length, P_CONE.length, P_SPHERE.length), button: 'New pipe, pile and rock', note: 'A new pipe to wrap, a new pile to tarp and a new rock.' },
  haul: { ids: V_IDS, questions: haulPractice, count: Math.max(P_PRISM.length, P_VCONE.length, P_VSPHERE.length), button: 'New stretch, pile and rock', note: 'A new stretch of trail, a new pile and a new rock.' },
  backfill: { ids: C_IDS, questions: backfillPractice, count: Math.max(P_BACKFILL.length, P_DIP.length), button: 'New trench and dip', note: 'A new pipe in its trench and a new drain dip.' },
  drawings: { ids: D_IDS, questions: drawingsPractice, count: ROWS_3D.length, button: 'New slice', note: 'A new slice, net or spin.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-a-tri', 'f-a-grid', 'f-a-semi', 'f-s-cyl', 'f-s-cone', 'f-s-sphere', 'f-v-pipe', 'f-v-pyr', 'f-v-sphere', 'f-c-dip', 'f-c-pile', 'f-c-backfill', 'f-d-xs', 'f-d-net', 'f-d-rev'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-a-tri': ['polygon-areas'], 'f-a-grid': ['area-on-grid'], 'f-a-semi': ['area-formulas'],
  'f-s-cyl': ['prisms-cylinders'], 'f-s-cone': ['pyramids-cones'], 'f-s-sphere': ['spheres'],
  'f-v-pipe': ['prism-cylinder-volume'], 'f-v-pyr': ['pyramid-cone-volume'], 'f-v-sphere': ['sphere-volume'],
  'f-c-dip': ['decompose-2d'], 'f-c-pile': ['decompose-3d'], 'f-c-backfill': ['subtract-regions'],
  'f-d-xs': ['cross-sections'], 'f-d-net': ['nets'], 'f-d-rev': ['solids-of-revolution']
};
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
export function finalValues(X) {
  const c = cut(X.w), [cd, cL] = X.cyl, [cr, ch] = X.cone, cl = slantVal(ch, cr).a, [pd, pL] = X.pipe, [ps, ph] = X.pyr, [dd, d1, d2, d3] = X.dip, [pr, hc, hk] = X.pile, [b, t, h, D, L] = X.bf;
  return {
    'f-a-tri': c.area, 'f-a-grid': polygonArea(X.grid), 'f-a-semi': semicircleArea(X.knick), 'f-s-cyl': cylinderLateral(cd, cL), 'f-s-cone': coneLateral(cr, cl), 'f-s-sphere': sphereSurface(X.sph),
    'f-v-pipe': cylinderVolume(pd, pL), 'f-v-pyr': pyramidVolume(rectangleArea(ps, ps), ph), 'f-v-sphere': sphereVolume(X.vs), 'f-c-dip': dipProfile(dd, d1, d2, d3),
    'f-c-pile': add(cylinderVolume(2 * pr, hc), coneVolume(pr, hk)), 'f-c-backfill': prismVolume(sub(trapezoidArea(b, t, h), circleAreaD(D)), L)
  };
}
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), V = finalValues(X), ideas = id => FINAL_SKILLS[id];
  const c = cut(X.w), [cd, cL, cIn] = X.cyl, [cr, ch] = X.cone, cl = slantVal(ch, cr).a, [pd, pL] = X.pipe, [ps, ph] = X.pyr, [dd, d1, d2, d3] = X.dip, [pr, hc, hk] = X.pile, [b, t, h, D, L] = X.bf;
  const [xsSolid, xsCut, xsSay] = X.xs, [netSolid, netSay] = X.net, [revShape, revAxis, revSay] = X.rev;
  const xsRight = crossSection(xsSolid, xsCut), netRight = netOf(netSolid), revRight = revolve(revShape, revAxis);
  const xsWrong = { circle: 'cut-across', rectangle: 'cut-along', ellipse: 'cut-slant', triangle: 'cut-through-tip', square: 'outline-not-slice' };
  return arrange({
    brief: `Round ${X.id}: a new work day on another stretch, with new numbers. Give exact answers in terms of π (like 40.5π) or as decimals to two places.`,
    round: X,
    'f-a-tri': num(V['f-a-tri'], { ideas: ideas('f-a-tri'), level: 'beginner', unit: 'ft²', prompt: `A ${S(c.w)} ft tread on the 1:2 hillside with a 1:1 backslope: ${cutPrompt(c)}. The cut’s area, in ft²?`,
      traps: [tr(scale(V['f-a-tri'], 2), 'no-half', 'That’s base × height. Halve it.')], hints: H(`Base ${S(c.w)}.`, `Height ${S(c.height)}.`, 'Halve.'), solution: `½ · ${S(c.w)} · ${S(c.height)} = ${VT(V['f-a-tri'])} ft².` }),
    'f-a-grid': num(V['f-a-grid'], { ideas: ideas('f-a-grid'), level: 'intermediate', unit: 'ft²', prompt: `Stakes ${PTS(X.grid)}. Area, in ft²?`,
      traps: [tr(boundingBox(X.grid).area, 'bounding-box', 'That’s the box. Subtract the corner triangles.')], hints: H('Box it in.', 'Find each corner triangle.', 'Subtract.'), solution: `The box ${VT(boundingBox(X.grid).area)} − the corners ${VT(sub(boundingBox(X.grid).area, V['f-a-grid']))} = ${VT(V['f-a-grid'])} ft².` }),
    'f-a-semi': num(V['f-a-semi'], { ideas: ideas('f-a-semi'), level: 'intermediate', unit: 'ft²', prompt: `A knick modelled as a semicircle ${X.knick} ft across (F3). Area, in ft²?`,
      traps: [tr(circleAreaD(X.knick), 'full-circle', 'Halve the circle.'), tr(semicircleArea(2 * X.knick), 'diameter-as-radius', `r = ${X.knick / 2}.`)], hints: H(`r = ${X.knick / 2}.`, 'πr².', 'Half.'), solution: `½ · π · ${X.knick / 2}² = ${VT(V['f-a-semi'])} ft².` }),
    'f-s-cyl': num(V['f-s-cyl'], { ideas: ideas('f-s-cyl'), level: 'intermediate', unit: 'ft²', prompt: `A ${cIn} in (${S(cd)} ft) pipe, ${cL} ft long, open ends. Wrap, in ft²?`,
      traps: [tr(cylinderLateral(q(cd).mul(2), cL), 'diameter-as-radius', 'πd with d the diameter.'), tr(add(V['f-s-cyl'], scale(circleAreaD(cd), 2)), 'added-ends', 'Open ends: no circles.')], hints: H('Unroll it.', 'πd × length.', `π · ${S(cd)} · ${cL}.`), solution: `π · ${S(cd)} · ${cL} = ${VT(V['f-s-cyl'])} ft².` }),
    'f-s-cone': num(V['f-s-cone'], { ideas: ideas('f-s-cone'), level: 'intermediate', unit: 'ft²', prompt: `A cone pile with radius ${cr} ft and height ${ch} ft. Tarp (the curved side), in ft²?`,
      traps: [tr(coneLateral(cr, ch), 'height-not-slant', 'Use the slant height.'), tr(add(V['f-s-cone'], circleAreaD(2 * cr)), 'added-base', 'Only the curved side.')], hints: H('Slant first.', `√(${cr}² + ${ch}²) = ${S(cl)}.`, 'πrl.'), solution: `π · ${cr} · ${S(cl)} = ${VT(V['f-s-cone'])} ft².` }),
    'f-s-sphere': num(V['f-s-sphere'], { ideas: ideas('f-s-sphere'), level: 'beginner', unit: 'in²', prompt: `A rock ${X.sph} in across. Surface, in in²?`,
      traps: [tr(sphereSurface(2 * X.sph), 'diameter-as-radius', `r = ${X.sph / 2}.`), tr(circleAreaD(X.sph), 'circle-not-sphere', 'A sphere is 4πr².')], hints: H(`r = ${X.sph / 2}.`, '4πr².', 'Or πd².'), solution: `4π · ${X.sph / 2}² = ${VT(V['f-s-sphere'])} in².` }),
    'f-v-pipe': num(V['f-v-pipe'], { ideas: ideas('f-v-pipe'), level: 'intermediate', unit: 'ft³', prompt: `A ${S(pd)} ft pipe, ${pL} ft long, full of water. Volume, in ft³?`,
      traps: [tr(cylinderVolume(q(pd).mul(2), pL), 'diameter-as-radius', 'r is half the diameter.'), tr(cylinderLateral(pd, pL), 'area-not-volume', 'That’s the wrap. Volume is πr² × length.')], hints: H(`r = ${S(q(pd).div(2))}.`, 'πr².', `× ${pL}.`), solution: `π · ${S(q(pd).div(2))}² · ${pL} = ${VT(V['f-v-pipe'])} ft³.` }),
    'f-v-pyr': num(V['f-v-pyr'], { ideas: ideas('f-v-pyr'), level: 'intermediate', unit: 'ft³', prompt: `A sump ${ps} ft square across the top, ${S(ph)} ft deep. Volume, in ft³?`,
      traps: [tr(prismVolume(rectangleArea(ps, ps), ph), 'forgot-third', 'A pyramid is a third of its prism.')], hints: H(`Base: ${ps} × ${ps}.`, `× ${S(ph)}.`, '⅓.'), solution: `⅓ · ${ps * ps} · ${S(ph)} = ${VT(V['f-v-pyr'])} ft³.` }),
    'f-v-sphere': num(V['f-v-sphere'], { ideas: ideas('f-v-sphere'), level: 'intermediate', unit: 'in³', prompt: `A rock ${X.vs} in across. Volume, in in³?`,
      traps: [tr(sphereVolume(2 * X.vs), 'diameter-as-radius', `r = ${X.vs / 2}.`), tr(sphereSurface(X.vs), 'area-not-volume', 'That’s its surface.')], hints: H(`r = ${X.vs / 2}.`, '(4/3)πr³.', 'Or πd³/6.'), solution: `(4/3)π · ${X.vs / 2}³ = ${VT(V['f-v-sphere'])} in³.` }),
    'f-c-dip': num(V['f-c-dip'], { ideas: ideas('f-c-dip'), level: 'intermediate', unit: 'ft²', prompt: `A dip ${S(dd)} ft deep: L1 ${d1}, L2 ${d2}, L3 ${d3} ft. Profile area, in ft²?`,
      traps: [tr(dipBox(dd, d1, d2, d3), 'bounding-box', 'The ramps are triangles.'), tr(dipTris(dd, d1, d3), 'missed-piece', 'Add the flat bottom.')], hints: H('Triangle, rectangle, triangle.', 'depth × (L1/2 + L2 + L3/2).', `${S(dd)} × ${d1 / 2 + d2 + d3 / 2}.`), solution: `${S(dd)} × (${d1 / 2} + ${d2} + ${d3 / 2}) = ${VT(V['f-c-dip'])} ft².` }),
    'f-c-pile': num(V['f-c-pile'], { ideas: ideas('f-c-pile'), level: 'advanced', unit: 'ft³', prompt: `A pile: a cylinder of radius ${pr} ft and height ${S(hc)} ft, with a cone ${hk} ft high on top. Volume, in ft³?`,
      traps: [tr(add(cylinderVolume(2 * pr, hc), cylinderVolume(2 * pr, hk)), 'forgot-third', 'The top is a cone: ⅓.')], hints: H(`Cylinder: π · ${pr}² · ${S(hc)}.`, `Cone: ⅓ · π · ${pr}² · ${hk}.`, 'Add.'), solution: `${text(cylinderVolume(2 * pr, hc))} + ${text(coneVolume(pr, hk))} = ${VT(V['f-c-pile'])} ft³.` }),
    'f-c-backfill': num(V['f-c-backfill'], { ideas: ideas('f-c-backfill'), level: 'advanced', unit: 'ft³', prompt: `A ${S(D)} ft pipe, ${L} ft long, in a trench ${S(b)} ft across the bottom, ${S(t)} ft across the top, ${S(h)} ft deep (F12). Backfill, in ft³? (A decimal.)`,
      traps: [tr(prismVolume(trapezoidArea(b, t, h), L), 'forgot-subtract', 'Take out the pipe.'), tr(add(prismVolume(trapezoidArea(b, t, h), L), cylinderVolume(D, L)), 'added-not-subtracted', 'Subtract the pipe.')],
      hints: H(`End: ${VT(trapezoidArea(b, t, h))}.`, `Minus ${text(circleAreaD(D))}.`, `× ${L}.`), solution: `(${VT(trapezoidArea(b, t, h))} − ${text(circleAreaD(D))}) × ${L} = ${VT(V['f-c-backfill'])} ft³.` }),
    'f-d-xs': choice(`Picture ${xsSay}. The slice?`, sayOf(xsRight), ['circle', 'rectangle', 'ellipse', 'triangle', 'square'].filter(s => s !== xsRight && !clash(s, xsRight)).slice(0, 3).map(s => [sayOf(s), xsWrong[s] || 'wrong-shape', 'Picture the cut face.']),
      { ideas: ideas('f-d-xs'), hints: L5H('Picture the solid.', 'Picture the cut.'), solution: `It’s ${sayOf(xsRight)}.` }),
    'f-d-net': choice(`Which net is ${netSay}?`, sayOf(netRight), [...new Set(Object.values(NETS))].filter(s => s !== netRight).slice(0, 3).map(s => [sayOf(s), 'wrong-net', 'Count the faces and their shapes.']),
      { ideas: ideas('f-d-net'), hints: L5H('Count the faces.', 'Which are open?'), solution: `It’s ${sayOf(netRight)}.` }),
    'f-d-rev': choice(`Spin ${revSay}. You get…`, sayOf(revRight), [...new Set(Object.values(REVOLUTIONS))].filter(s => s !== revRight).slice(0, 3).map(s => [sayOf(s), ['cylinder', 'hollow tube'].includes(s) && ['cylinder', 'hollow tube'].includes(revRight) ? 'wrong-axis' : 'wrong-solid', 'Spin it in your head: what does it sweep?']),
      { ideas: ideas('f-d-rev'), hints: L5H('Picture the shape.', 'Picture the axis.'), solution: `It’s ${sayOf(revRight)}.` })
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}

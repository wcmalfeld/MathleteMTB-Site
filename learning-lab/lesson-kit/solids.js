// Lesson kit: areas, surface areas and volumes, kept exact. Every value is
// a + bπ with a and b exact fractions (frac.js), so "40 − 2π" stays exact
// until it's shown; only value() uses floating point. Also: polygon area from
// grid points (the shoelace formula, exact), slant heights as exact roots
// (triangles.js), unit conversions, and three lookup tables for 3-D shapes:
// cross-sections, nets and solids of revolution. Pure; no DOM, no eval.
//
//   import { val, add, sub, scale, value, text, cylinderVolume, … } from '../lesson-kit/solids.js';
//   cylinderVolume(1, 8) → { a: 0, b: 2 }  (2π)
// Lengths go in as numbers or Fracs; diameters, not radii, where the name says d.

import { Frac, show } from './frac.js';
import { sqrtExact } from './triangles.js';
import { piText } from './circles.js';

const F = x => (x instanceof Frac ? x : Frac.of(x));
const ZERO = Frac.of(0);

// ---------------------------------------------------------------- exact a + bπ values
export const val = (a = 0, b = 0) => ({ a: F(a), b: F(b) });
export const piVal = b => val(0, b);
export const isVal = x => !!x && x.a instanceof Frac && x.b instanceof Frac;
export const toVal = x => (isVal(x) ? x : val(x, 0));
export const add = (...xs) => xs.map(toVal).reduce((s, x) => val(s.a.add(x.a), s.b.add(x.b)), val());
export const sub = (x, y) => { const p = toVal(x), q = toVal(y); return val(p.a.sub(q.a), p.b.sub(q.b)); };
export const scale = (x, k) => { const p = toVal(x); return val(p.a.mul(F(k)), p.b.mul(F(k))); };
export const value = x => { const p = toVal(x); return Number(p.a) + Number(p.b) * Math.PI; };
export const same = (x, y) => { const p = toVal(x), q = toVal(y); return p.a.eq(q.a) && p.b.eq(q.b); };
export const hasPi = x => !toVal(x).b.eq(ZERO);
const num = f => show(f).replace(/^-/, '−');
// π times a coefficient: a unit fraction reads as π/n ("π/4", not "0.25π"); everything else as the kit's piText.
const piPart = c => (Math.abs(c.n) === 1 && c.d > 1 ? (c.n < 0 ? '−' : '') + 'π/' + c.d : piText(c));
// "4.5", "8π", "π/6", "16π/27", "40 − 2π", "5 − π/4", "30 + 2π"
export function text(x) {
  const p = toVal(x), aZero = p.a.eq(ZERO), bZero = p.b.eq(ZERO);
  if (bZero) return num(p.a);
  if (aZero) return piPart(p.b);
  const neg = Number(p.b) < 0, mag = piPart(neg ? p.b.neg() : p.b);
  return `${num(p.a)} ${neg ? '−' : '+'} ${mag}`;
}
// The form a student can type: a pure multiple of π or a plain number (null for a mix such as 40 − 2π).
export const typedForm = x => { const p = toVal(x); return p.a.eq(ZERO) || p.b.eq(ZERO) ? text(p) : null; };

// ---------------------------------------------------------------- areas
export const triangleArea = (b, h) => val(F(b).mul(F(h)).div(2));
export const parallelogramArea = (b, h) => val(F(b).mul(F(h)));
export const rectangleArea = (l, w) => val(F(l).mul(F(w)));
export const trapezoidArea = (a, b, h) => val(F(a).add(F(b)).mul(F(h)).div(2));
export const circleAreaD = d => val(0, F(d).mul(F(d)).div(4));                    // π(d/2)²
export const semicircleArea = d => val(0, F(d).mul(F(d)).div(8));                 // ½π(d/2)²
// The shoelace formula on [[x, y], …] in order round the shape: exact.
export function polygonArea(points) {
  let s = ZERO;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i], [x2, y2] = points[(i + 1) % points.length];
    s = s.add(F(x1).mul(F(y2))).sub(F(x2).mul(F(y1)));
  }
  return val((Number(s) < 0 ? s.neg() : s).div(2));
}
// The rectangle that boxes the points in, with its corners.
export function boundingBox(points) {
  const xs = points.map(p => Number(p[0])), ys = points.map(p => Number(p[1]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { x0, x1, y0, y1, width: x1 - x0, height: y1 - y0, area: rectangleArea(x1 - x0, y1 - y0) };
}

// ---------------------------------------------------------------- slant heights (exact roots: { coef, rad, value })
export const slant = (rise, run) => sqrtExact(F(rise).mul(F(rise)).add(F(run).mul(F(run))));
// A slant as a value: whole or fractional slants become exact numbers (null when it's an irrational root).
export const slantVal = (rise, run) => { const s = slant(rise, run); return s.rad === 1 ? val(s.coef) : null; };

// ---------------------------------------------------------------- surface areas
// The six faces of a box (l along, w across, h up), by name.
export const boxFaces = (l, w, h) => ({ bottom: rectangleArea(l, w), top: rectangleArea(l, w), front: rectangleArea(l, h), back: rectangleArea(l, h), left: rectangleArea(w, h), right: rectangleArea(w, h) });
// Sum of a set of faces ({ name: area }), leaving out the open ones.
export const prismSurface = (faces, open = []) => add(...Object.entries(faces).filter(([k]) => !open.includes(k)).map(([, v]) => v));
export const cylinderLateral = (d, L) => val(0, F(d).mul(F(L)));                 // πdL
export const cylinderSurface = (d, h) => add(cylinderLateral(d, h), scale(circleAreaD(d), 2));
export const squarePyramidLateral = (s, l) => val(F(s).mul(F(l)).mul(2));          // 4 · ½ · s · l
export const coneLateral = (r, l) => val(0, F(r).mul(F(l)));                     // πrl
export const sphereSurface = d => val(0, F(d).mul(F(d)));                        // 4π(d/2)² = πd²

// ---------------------------------------------------------------- volumes
export const prismVolume = (baseArea, L) => scale(baseArea, L);
export const cylinderVolume = (d, L) => val(0, F(d).mul(F(d)).mul(F(L)).div(4));  // π(d/2)²L
export const pyramidVolume = (baseArea, h) => scale(baseArea, F(h).div(3));
export const coneVolume = (r, h) => val(0, F(r).mul(F(r)).mul(F(h)).div(3));      // ⅓πr²h
export const sphereVolume = d => val(0, F(d).mul(F(d)).mul(F(d)).div(6));         // (4/3)π(d/2)³ = πd³/6

// ---------------------------------------------------------------- units
export const toCubicYards = ft3 => scale(ft3, new Frac(1, 27));
export const cubicInchesToFeet = in3 => scale(in3, new Frac(1, 1728));
export const squareInchesToFeet = in2 => scale(in2, new Frac(1, 144));

// ---------------------------------------------------------------- 3-D tables
// Cross-sections: 'solid|cut' → the shape of the slice.
export const CROSS_SECTIONS = {
  'cylinder|across': 'circle', 'cylinder|along': 'rectangle', 'cylinder|slanted': 'ellipse',
  'cone|across': 'circle', 'cone|through the tip': 'triangle',
  'square pyramid|across': 'square', 'square pyramid|through the tip': 'triangle',
  'sphere|any': 'circle',
  'triangular prism|across': 'triangle', 'triangular prism|along': 'rectangle',
  'rectangular prism|across': 'rectangle'
};
// Nets: solid → its flat pattern.
export const NETS = {
  'cylinder (capped)': '1 rectangle + 2 circles', 'cylinder (open pipe)': '1 rectangle',
  'cone (with its base)': '1 sector + 1 circle', 'cone (tarp only)': '1 sector',
  'square pyramid (open liner)': '4 triangles', 'square pyramid (closed)': '1 square + 4 triangles',
  'open-top box': '5 rectangles', 'closed box': '6 rectangles',
  'triangular prism': '2 triangles + 3 rectangles'
};
// Solids of revolution: 'shape|axis' → the solid it sweeps.
export const REVOLUTIONS = {
  'rectangle|about a side': 'cylinder', 'right triangle|about a leg': 'cone', 'semicircle|about its diameter': 'sphere',
  'rectangle|about a line beside it': 'hollow tube', 'right triangle|about its hypotenuse': 'two cones base to base',
  'circle|about a line beside it': 'torus'
};
export const crossSection = (solid, cut) => CROSS_SECTIONS[solid + '|' + cut] || null;
export const netOf = solid => NETS[solid] || null;
export const revolve = (shape, axis) => REVOLUTIONS[shape + '|' + axis] || null;
// Can the solid be made by spinning a flat shape round a line?
export const isSolidOfRevolution = solid => Object.values(REVOLUTIONS).includes(solid) || solid === 'cylinder' || solid === 'cone' || solid === 'sphere';
// The other answers in a table: distinct, never the right one (for choice options).
export const othersIn = (table, right) => [...new Set(Object.values(table))].filter(v => v !== right);

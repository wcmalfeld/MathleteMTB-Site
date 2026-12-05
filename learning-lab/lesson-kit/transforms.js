// Lesson kit: exact transformations of the coordinate plane. Translations,
// reflections over the four standard lines (and over x = a or y = b),
// rotations about the origin by multiples of 90°, dilations about any
// centre, the rotation two reflections make, and the rotational symmetry of
// evenly spaced patterns. Points are [x, y] with whole or short-decimal
// coordinates (or Fracs); every result is exact (frac.js), never a rounded
// float. Rotations are counterclockwise (the usual convention); a negative
// angle turns clockwise. Only multiples of 90° are allowed: no trigonometry.
//
//   translate(P, v)              -> [Frac, Frac]: P + ⟨a, b⟩
//   vectorBetween(P, Q)          -> [Frac, Frac]: Q − P (end minus start)
//   vectorLength2(v)             -> Frac: a² + b² (the squared length)
//   reflect(P, line)             -> line 'x-axis' | 'y-axis' | 'y=x' | 'y=-x'; anything else throws
//   reflectX(P, a), reflectY(P, b) -> over the vertical line x = a / the horizontal line y = b
//   rotate(P, deg)               -> about the origin, counterclockwise; deg a multiple of 90 (else throws)
//   dilate(P, k, C = [0, 0])     -> C + k(P − C); k a number or a Frac
//   LINE_ANGLES                  -> { 'x-axis': 0, 'y=x': 45, 'y-axis': 90, 'y=-x': 135 }
//   composeReflections(a, b)     -> reflect over the line through the origin at a°, then at b°:
//                                   the counterclockwise rotation 2(b − a), reduced to 0–359
//   rotationalOrder(...counts)   -> the order of a design made of evenly spaced patterns that
//                                   are lined up at 0° (n1 copies, n2 copies, …): their gcd
//   smallestTurn(n)              -> Frac: 360 ÷ n, the smallest turn onto itself
//   gcd(a, b)                    -> the greatest common factor of two whole numbers
// Pure; no DOM, no eval.

import { Frac } from './frac.js';

const F = x => (x instanceof Frac ? x : Frac.of(x));
const pt = P => [F(P[0]), F(P[1])];

export const translate = (P, v) => [F(P[0]).add(F(v[0])), F(P[1]).add(F(v[1]))];
export const vectorBetween = (P, Q) => [F(Q[0]).sub(F(P[0])), F(Q[1]).sub(F(P[1]))];
export const vectorLength2 = v => F(v[0]).mul(F(v[0])).add(F(v[1]).mul(F(v[1])));

const RULES = {
  'x-axis': ([x, y]) => [x, y.neg()],
  'y-axis': ([x, y]) => [x.neg(), y],
  'y=x': ([x, y]) => [y, x],
  'y=-x': ([x, y]) => [y.neg(), x.neg()]
};
export const LINE_ANGLES = { 'x-axis': 0, 'y=x': 45, 'y-axis': 90, 'y=-x': 135 };
export function reflect(P, line) {
  const r = RULES[line];
  if (!r) throw new RangeError('reflect: the line must be x-axis, y-axis, y=x or y=-x');
  return r(pt(P));
}
export const reflectX = (P, a) => [F(a).mul(2).sub(F(P[0])), F(P[1])];
export const reflectY = (P, b) => [F(P[0]), F(b).mul(2).sub(F(P[1]))];

export function rotate(P, deg) {
  if (!Number.isInteger(deg) || deg % 90 !== 0) throw new RangeError('rotate: only multiples of 90°');
  let [x, y] = pt(P);
  const quarter = ((deg / 90) % 4 + 4) % 4;
  for (let i = 0; i < quarter; i++) [x, y] = [y.neg(), x];
  return [x, y];
}

export function dilate(P, k, C = [0, 0]) {
  const K = F(k), c = pt(C), p = pt(P);
  return [c[0].add(p[0].sub(c[0]).mul(K)), c[1].add(p[1].sub(c[1]).mul(K))];
}

export const composeReflections = (a, b) => (((2 * (b - a)) % 360) + 360) % 360;

export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
export function rotationalOrder(...counts) {
  if (!counts.length || !counts.every(n => Number.isInteger(n) && n >= 1)) throw new RangeError('rotationalOrder: whole counts of at least 1');
  return counts.reduce((g, n) => gcd(g, n));
}
export function smallestTurn(n) {
  if (!Number.isInteger(n) || n < 1) throw new RangeError('smallestTurn: a whole count of at least 1');
  return F(360).div(n);
}

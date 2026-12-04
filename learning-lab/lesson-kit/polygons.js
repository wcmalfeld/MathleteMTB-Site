// Lesson kit: exact polygon facts. Angle sums and the angles of regular
// polygons, the number of sides from an angle (or null when no polygon has
// it), the most exact name of a quadrilateral from its four corners (exact
// slopes and squared lengths: no rounding, no trigonometry), the fourth
// corner of a parallelogram, and the area of a regular polygon from its
// side and apothem. Corners are [x, y] with whole or short-decimal
// coordinates; every result is an exact Frac (or a name, or null).
//
//   interiorSum(n)          -> number: (n − 2) × 180
//   regularInterior(n)      -> Frac: (n − 2) × 180 ÷ n
//   regularExterior(n)      -> Frac: 360 ÷ n (also the central angle)
//   sidesFromExterior(e)    -> n (whole, ≥ 3), or null when 360 ÷ e isn't one
//   sidesFromInterior(a)    -> n from 180 − a, or null
//   sidesFromSum(S)         -> n with (n − 2) × 180 = S, or null
//   midpoint(A, B)          -> [Frac, Frac]
//   dist2(A, B)             -> Frac: the squared distance
//   isParallel(A, B, C, D)  -> true when AB and CD have the same slope (both vertical counts)
//   quadName([A, B, C, D])  -> 'square' | 'rectangle' | 'rhombus' | 'parallelogram' |
//                              'isosceles trapezoid' | 'trapezoid' | 'kite' | 'quadrilateral'
//                              (corners in order round the shape; a trapezoid has EXACTLY one
//                              pair of parallel sides, so a parallelogram is not a trapezoid)
//   fourthVertex(P, Q, R)   -> S making PQRS a parallelogram (S is opposite Q: P + R − Q)
//   regularArea(n, s, a)    -> Frac: ½ · n · s · a (a: the apothem, given)
// Pure; no DOM, no eval.

import { Frac } from './frac.js';
import { slopeBetween } from './line.js';

const F = x => (x instanceof Frac ? x : Frac.of(x));
const whole = f => (f.d === 1 ? f.n : null);

export const interiorSum = n => (n - 2) * 180;
export const regularInterior = n => F(interiorSum(n)).div(n);
export const regularExterior = n => F(360).div(n);

export function sidesFromExterior(e) {
  const E = F(e);
  if (E.n <= 0 || Number(E) >= 180) return null;
  const n = whole(F(360).div(E));
  return n !== null && n >= 3 ? n : null;
}
export function sidesFromInterior(a) {
  const A = F(a);
  if (A.n <= 0 || Number(A) >= 180) return null;
  return sidesFromExterior(F(180).sub(A));
}
export function sidesFromSum(S) {
  const k = whole(F(S).div(180));
  return k !== null && k >= 1 ? k + 2 : null;
}

export const midpoint = (A, B) => [F(A[0]).add(F(B[0])).div(2), F(A[1]).add(F(B[1])).div(2)];
export const dist2 = (A, B) => { const dx = F(B[0]).sub(F(A[0])), dy = F(B[1]).sub(F(A[1])); return dx.mul(dx).add(dy.mul(dy)); };
const sameSlope = (m1, m2) => (m1 === null || m2 === null ? m1 === m2 : m1.eq(m2));
export const isParallel = (A, B, C, D) => sameSlope(slopeBetween(A, B), slopeBetween(C, D));
// The angle at Y (between YX and YZ) is right when the dot product is 0.
const isRight = (X, Y, Z) => F(X[0]).sub(F(Y[0])).mul(F(Z[0]).sub(F(Y[0]))).add(F(X[1]).sub(F(Y[1])).mul(F(Z[1]).sub(F(Y[1])))).zero;

export function quadName(P) {
  const [A, B, C, D] = P, s = [dist2(A, B), dist2(B, C), dist2(C, D), dist2(D, A)];
  const par1 = isParallel(A, B, D, C), par2 = isParallel(B, C, A, D);
  if (par1 && par2) {
    const allEq = s.every(v => v.eq(s[0])), rt = isRight(D, A, B);
    return allEq && rt ? 'square' : allEq ? 'rhombus' : rt ? 'rectangle' : 'parallelogram';
  }
  if (par1 || par2) return (par1 ? s[1].eq(s[3]) : s[0].eq(s[2])) ? 'isosceles trapezoid' : 'trapezoid';
  if ((s[0].eq(s[1]) && s[2].eq(s[3])) || (s[1].eq(s[2]) && s[3].eq(s[0]))) return 'kite';
  return 'quadrilateral';
}

export const fourthVertex = (P, Q, R) => [F(P[0]).add(F(R[0])).sub(F(Q[0])), F(P[1]).add(F(R[1])).sub(F(Q[1]))];
export const regularArea = (n, s, a) => F(n).mul(F(s)).mul(F(a)).div(2);

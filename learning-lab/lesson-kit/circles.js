// Lesson kit: exact circle facts. Lengths and areas that are multiples of π
// are kept as { coef, value }: coef is an exact Frac and value = coef × π
// (floating point, used only to round at the end), the same shape as
// triangles.js's roots. Arcs and angles in degrees are exact Fracs; points
// evenly spaced round a circle are numbered 0 … n − 1 clockwise. Tangent,
// chord and secant lengths are exact roots (triangles.js sqrtExact). Degrees
// only: no radians, no trigonometry.
//
//   piMultiple(coef)          -> { coef, value }: coef·π
//   circumference(d)          -> coef d (C = πd)
//   circumferenceFromR(r)     -> coef 2r (C = 2πr)
//   arcLength(d, deg)         -> coef d·deg/360
//   circleArea(r)             -> coef r²
//   sectorArea(r, deg)        -> coef r²·deg/360
//   annulusArea(R, r)         -> coef R² − r² (the band between two circles)
//   piText(P)                 -> "738π", "π", "22.5π", "1555π/6" (typed the same way, validate.js reads it)
//   diameterFrom(C), radiusFrom(C)  -> numbers: C ÷ π, C ÷ 2π (a measured C)
//   turnAngle(s, C)           -> number: 360·s ÷ C, the angle turned rolling s on a circle of circumference C
//   gapAngle(n)               -> Frac: 360 ÷ n, the central angle between neighbouring points
//   arcBetween(n, i, j)       -> Frac: the arc from point i clockwise to point j, in degrees
//   inscribedAt(n, v, a, b)   -> Frac: the angle at point v with sides through a and b
//                                (half the arc a–b that doesn't contain v)
//   oppositeInscribed(a)      -> Frac: 180 − a (opposite angles of an inscribed quadrilateral)
//   chordsAngle(arc1, arc2)   -> Frac: ½(arc1 + arc2), two chords crossing inside
//   secantsAngle(far, near)   -> Frac: ½(far − near), two secants (or tangents) from outside
//   tangentsCentral(t)        -> Frac: 180 − t, the central angle between two tangents' contact points
//   tangentLength(d, r)       -> root: √(d² − r²), from a point d from the centre
//   chordPiece(a, b, c)       -> Frac: ab ÷ c (crossing chords: a·b = c·d)
//   secantTangent(outer, whole) -> root: √(outer × whole) (tangent² = outside piece × whole secant)
//   edgeReach(r, h)           -> root: √(h(2r − h)), the half-chord h up from the bottom of the circle
// Pure; no DOM, no eval.

import { Frac, show } from './frac.js';
import { sqrtExact } from './triangles.js';
import { regularExterior } from './polygons.js';

const F = x => (x instanceof Frac ? x : Frac.of(x));
const HALF = new Frac(1, 2);

// ---------------------------------------------------------------- multiples of π
export const piMultiple = coef => { const c = F(coef); return { coef: c, value: Number(c) * Math.PI }; };
export const circumference = d => piMultiple(F(d));
export const circumferenceFromR = r => piMultiple(F(r).mul(2));
export const arcLength = (d, deg) => piMultiple(F(d).mul(F(deg)).div(360));
export const circleArea = r => piMultiple(F(r).mul(F(r)));
export const sectorArea = (r, deg) => piMultiple(F(r).mul(F(r)).mul(F(deg)).div(360));
export const annulusArea = (R, r) => piMultiple(F(R).mul(F(R)).sub(F(r).mul(F(r))));
export function piText(P) {
  const c = P && P.coef !== undefined ? F(P.coef) : F(P);
  if (c.eq(1)) return 'π';
  if (c.eq(-1)) return '−π';
  const t = show(c);
  if (!t.includes('/')) return t + 'π';
  const sign = c.n < 0 ? '−' : '', n = Math.abs(c.n);   // a fraction that doesn't end as a decimal: 1555π/6, π/3
  return sign + (n === 1 ? '' : n) + 'π/' + c.d;
}
export const diameterFrom = C => Number(C) / Math.PI;
export const radiusFrom = C => Number(C) / (2 * Math.PI);
export const turnAngle = (s, C) => 360 * Number(s) / Number(C);

// ---------------------------------------------------------------- arcs and angles (degrees)
export const gapAngle = n => regularExterior(n);
const steps = (n, i, j) => (((j - i) % n) + n) % n;
export const arcBetween = (n, i, j) => gapAngle(n).mul(steps(n, i, j));
export function inscribedAt(n, v, a, b) {
  if (v === a || v === b || a === b) throw new RangeError('the vertex and the two other points must differ');
  const ab = steps(n, a, b), av = steps(n, a, v);
  const arc = av > 0 && av < ab ? gapAngle(n).mul(n - ab) : gapAngle(n).mul(ab);   // the arc a→b clockwise holds v: use the other one
  return arc.mul(HALF);
}
export const oppositeInscribed = a => new Frac(180).sub(F(a));
export const chordsAngle = (arc1, arc2) => F(arc1).add(F(arc2)).mul(HALF);
export const secantsAngle = (far, near) => F(far).sub(F(near)).mul(HALF);
export const tangentsCentral = t => new Frac(180).sub(F(t));

// ---------------------------------------------------------------- tangent, chord and secant lengths
export function tangentLength(d, r) {
  const D = F(d), R = F(r);
  if (Number(D) < Number(R)) throw new RangeError('the point is inside the circle');
  return sqrtExact(D.mul(D).sub(R.mul(R)));
}
export const chordPiece = (a, b, c) => F(a).mul(F(b)).div(F(c));
export const secantTangent = (outer, whole) => sqrtExact(F(outer).mul(F(whole)));
export function edgeReach(r, h) {
  const H = F(h), R = F(r);
  if (Number(H) < 0 || Number(H) > 2 * Number(R)) throw new RangeError('the height must be between 0 and the diameter');
  return sqrtExact(H.mul(R.mul(2).sub(H)));
}

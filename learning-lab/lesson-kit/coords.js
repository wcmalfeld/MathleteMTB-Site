// Lesson kit: exact coordinate geometry on frac.js, line.js, polygons.js and
// triangles.js. Points are [x, y] with whole or short-decimal coordinates
// (numbers or Fracs); every slope, point and intercept is an exact Frac, and
// every distance an exact root, so a midpoint is never 569.9999 and a
// perpendicular slope of 3/4 is exactly −4/3. Pure; no DOM, no eval.
//
//   distance(A, B)          -> { coef, rad, value }: the exact root of the squared distance
//                              (triangles.js sqrtExact; 200√13 is { coef: 200, rad: 13 })
//   endpoint(M, A)          -> [Frac, Frac]: the other end of a segment with midpoint M and one end A (2M − A)
//   perpSlope(m)            -> Frac −1/m; 0 → null (vertical) and null → 0 (level)
//   lineThrough(P, m)       -> { m, b } (y = mx + b), or { vertical: x } when m is null
//   lineText(L)             -> 'y = 4/3x − 100', 'y = 100', 'x = 600' (the kit's minus sign "−")
//   pointSlopeText(L, P)    -> 'y − 340 = 3/4(x − 330)' (P on L; a level or vertical line gives lineText)
//   ascii(t)                -> the same text with "-" for "−", as equation.js's checker reads it
//   perpBisector(A, B)      -> the line through the midpoint of AB, perpendicular to AB
//   sameLine(L1, L2)        -> true when the two lines are the same
//   onLine(L, P)            -> true when P is on L
//   translate(points, by)   -> each point + by
//   placeAtOrigin(points, i = 0) -> the points slid so points[i] is at (0, 0)
//   classifyBySlopes(quad)  -> 'rectangle' | 'parallelogram' | 'trapezoid' | 'none': what slopes alone prove
//                              about [A, B, C, D] in order round the shape (no lengths, so never a square or rhombus)
//   quadProblem(quad)       -> null for a true four-sided figure, else why not: 'repeated' (two corners the same),
//                              'collinear' (three corners on one line) or 'crossed' (two sides cross: a bowtie);
//                              check it before naming a typed shape
import { Frac } from './frac.js';
import { slopeBetween } from './line.js';
import { midpoint, dist2, isParallel } from './polygons.js';
import { sqrtExact } from './triangles.js';

const F = x => (x instanceof Frac ? x : Frac.of(x));

export const distance = (A, B) => sqrtExact(dist2(A, B));
export const endpoint = (M, A) => [F(M[0]).mul(2).sub(F(A[0])), F(M[1]).mul(2).sub(F(A[1]))];
export const perpSlope = m => (m === null || m === undefined ? new Frac(0) : F(m).zero ? null : new Frac(-1).div(F(m)));
export const lineThrough = (P, m) => (m === null || m === undefined ? { vertical: F(P[0]) } : { m: F(m), b: F(P[1]).sub(F(m).mul(F(P[0]))) });
export const ascii = t => String(t).replace(/−/g, '-');

const coefText = m => (m.eq(1) ? '' : m.eq(-1) ? '−' : String(m));
export function lineText(L) {
  if (L.vertical) return `x = ${L.vertical}`;
  if (L.m.zero) return `y = ${L.b}`;
  return `y = ${coefText(L.m)}x` + (L.b.zero ? '' : L.b.n > 0 ? ` + ${L.b}` : ` − ${L.b.neg()}`);
}
const shift = (v, name) => { const f = F(v); return f.zero ? name : f.n > 0 ? `${name} − ${f}` : `${name} + ${f.neg()}`; };
export function pointSlopeText(L, P) {
  if (L.vertical || L.m.zero) return lineText(L);
  return `${shift(P[1], 'y')} = ${L.m}(${shift(P[0], 'x')})`;   // the slope always written (−1(x − 3)), so the checker sees m(x − x₁)
}
export const perpBisector = (A, B) => lineThrough(midpoint(A, B), perpSlope(slopeBetween(A, B)));
export const sameLine = (L1, L2) => (L1.vertical || L2.vertical ? !!(L1.vertical && L2.vertical && L1.vertical.eq(L2.vertical)) : L1.m.eq(L2.m) && L1.b.eq(L2.b));
export const onLine = (L, P) => (L.vertical ? L.vertical.eq(F(P[0])) : F(P[1]).eq(L.m.mul(F(P[0])).add(L.b)));
export const translate = (points, by) => points.map(p => [F(p[0]).add(F(by[0])), F(p[1]).add(F(by[1]))]);
export const placeAtOrigin = (points, i = 0) => translate(points, [F(points[i][0]).neg(), F(points[i][1]).neg()]);

// Perpendicular from slopes alone: product −1, or one level and one vertical.
const perpendicular = (a, b) => (a === null ? b !== null && b.zero : b === null ? a.zero : a.mul(b).eq(-1));
// The sign of the turn A → B → C: the cross product of AB and AC, exactly.
const turn = (A, B, C) => { const v = F(B[0]).sub(F(A[0])).mul(F(C[1]).sub(F(A[1]))).sub(F(B[1]).sub(F(A[1])).mul(F(C[0]).sub(F(A[0])))); return v.zero ? 0 : v.n > 0 ? 1 : -1; };
const crosses = (A, B, C, D) => turn(A, B, C) * turn(A, B, D) < 0 && turn(C, D, A) * turn(C, D, B) < 0;
export function quadProblem(quad) {
  const P = quad.map(p => [F(p[0]), F(p[1])]);
  if (P.length !== 4) return 'count';
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (P[i][0].eq(P[j][0]) && P[i][1].eq(P[j][1])) return 'repeated';
  for (let i = 0; i < 4; i++) if (turn(P[i], P[(i + 1) % 4], P[(i + 2) % 4]) === 0) return 'collinear';
  if (crosses(P[0], P[1], P[2], P[3]) || crosses(P[1], P[2], P[3], P[0])) return 'crossed';
  return null;
}
export function classifyBySlopes(quad) {
  const [A, B, C, D] = quad;
  const p1 = isParallel(A, B, D, C), p2 = isParallel(B, C, A, D);
  if (p1 && p2) return perpendicular(slopeBetween(A, B), slopeBetween(B, C)) ? 'rectangle' : 'parallelogram';
  return p1 || p2 ? 'trapezoid' : 'none';
}

// Lesson kit: exact triangle facts. Classification by sides and by angles
// (by angles from the side lengths alone: the longest side squared against
// the other two, so no trigonometry and no rounding), the triangle
// inequality, exact square roots (coef·√rad with rad square-free), the
// Pythagorean theorem both ways, and the two special right triangles.
// Lengths are numbers or fractions (frac.js); pass squared lengths to
// byAnglesSq when a side is itself a root (8, 8, 8√2 → 64, 64, 128).
// Pure; no DOM, no eval.

import { Frac, show, squareFree } from './frac.js';
export { Frac };
const F = x => (x instanceof Frac ? x : Frac.of(x));

// ---------------------------------------------------------------- exact square roots
// √x for a nonnegative fraction: { coef, rad, value } meaning coef·√rad, rad square-free.
export function sqrtExact(x) {
  const X = F(x);
  if (X.n < 0) throw new RangeError('even roots need a nonnegative radicand (in the reals)');
  const { s, n } = squareFree(X.n * X.d);                  // √(n/d) = √(n·d)/d
  return { coef: new Frac(s, X.d), rad: n, value: Math.sqrt(Number(X)) };
}
export function surdText(S) {
  if (S.rad === 1) return show(S.coef);
  const c = S.coef.eq(1) ? '' : S.coef.d === 1 ? String(S.coef.n) : show(S.coef);
  return `${c}√${S.rad}`;
}
// A root times a fraction stays exact: k·(coef√rad).
export const scaleSurd = (S, k) => ({ coef: S.coef.mul(F(k)), rad: S.rad, value: S.value * Number(F(k)) });
export const isWhole = S => S.rad === 1 && S.coef.d === 1;

// ---------------------------------------------------------------- classification
export function bySides(a, b, c) {
  const [x, y, z] = [a, b, c].map(v => F(v));
  if (x.eq(y) && y.eq(z)) return 'equilateral';
  return x.eq(y) || y.eq(z) || x.eq(z) ? 'isosceles' : 'scalene';
}
// By angles from the squares of the sides: the largest square against the sum of the other two.
export function byAnglesSq(a2, b2, c2) {
  const s = [a2, b2, c2].map(v => F(v)).sort((u, v) => Number(u) - Number(v));
  const d = s[2].sub(s[0].add(s[1]));
  return d.zero ? 'right' : d.n < 0 ? 'acute' : 'obtuse';
}
export const byAngles = (a, b, c) => byAnglesSq(...[a, b, c].map(v => F(v).mul(F(v))));
// From three angle measures (they must sum to 180).
export function byAngleMeasures(p, q, r) {
  const m = Math.max(Number(p), Number(q), Number(r));
  return m === 90 ? 'right' : m > 90 ? 'obtuse' : 'acute';
}

// ---------------------------------------------------------------- the triangle inequality
export function canForm(a, b, c) {
  const s = [a, b, c].map(v => F(v)).sort((u, v) => Number(u) - Number(v));
  return s[0].n > 0 && Number(s[0].add(s[1]).sub(s[2])) > 0;
}
// The third side x of a triangle with sides a and b: |a − b| < x < a + b.
export function thirdSideRange(a, b) {
  const A = F(a), B = F(b), d = A.sub(B);
  return [d.n < 0 ? d.neg() : d, A.add(B)];
}

// ---------------------------------------------------------------- the Pythagorean theorem
export const hypotenuse = (a, b) => sqrtExact(F(a).mul(F(a)).add(F(b).mul(F(b))));
export function legOf(c, a) {
  const d = F(c).mul(F(c)).sub(F(a).mul(F(a)));
  if (d.n <= 0) throw new RangeError('the hypotenuse must be the longest side');
  return sqrtExact(d);
}
export const spaceDiagonal = (l, w, h) => sqrtExact([l, w, h].reduce((s, v) => s.add(F(v).mul(F(v))), F(0)));

// ---------------------------------------------------------------- special right triangles
// 45-45-90 from a leg: legs s, hypotenuse s√2. From the hypotenuse: legs h/√2 = (h/2)√2.
export const special45 = leg => ({ leg: sqrtExact(F(leg).mul(F(leg))), hyp: sqrtExact(F(leg).mul(F(leg)).mul(2)) });
export const special45FromHyp = hyp => sqrtExact(F(hyp).mul(F(hyp)).div(2));
// 30-60-90 from the short leg s: long leg s√3, hypotenuse 2s.
export const special3060 = short => ({ short: F(short), long: sqrtExact(F(short).mul(F(short)).mul(3)), hyp: F(short).mul(2) });
// From the long leg L: short = L/√3; from the hypotenuse h: short = h/2.
export const shortFromLong = long => sqrtExact(F(long).mul(F(long)).div(3));
export const shortFromHyp = hyp => F(hyp).div(2);

// ---------------------------------------------------------------- spoken notation
// Words a screen reader hears for triangle notation: △U0L0L1 → "triangle U0 L0 L1",
// ∠T′ → "angle T prime", ≅ → "is congruent to", a spaced ~ (or SSS~) → similarity,
// 8√2 → "8 root 2", √(c² − a²) → "the square root of (c squared − a squared)", ↔ → "matches",
// a vector ⟨10, 0⟩ → "the vector 10, 0", a spaced arrow (x, y) → (x + 10, y) → "goes to"
// (an unspaced →BR, a ray, is left alone), a prime on a point name, K2′ → "K2 prime",
// ∛27 → "the cube root of 27", k² and k³ → "k squared", "k cubed", SU ∥ QR → "SU is parallel
// to QR", and an unspaced ratio 1:24,000 → "1 to 24,000" (a spaced "Round 1: 2" is left alone).
// Meant for ask.js's q.speak (opt-in: elsewhere ~ can mean "is distributed as").
const vertices = s => s.match(/[A-Z]\d*′?/g).map(v => v.replace('′', ' prime')).join(' ');
export function speakNotation(text) {
  return String(text)
    .replace(/△((?:[A-Z]\d*′?)+)/g, (_, v) => 'triangle ' + vertices(v))
    .replace(/∠((?:[A-Z]\d*′?)+)/g, (_, v) => 'angle ' + vertices(v))
    .replace(/∠/g, 'angle ')
    .replace(/△/g, 'triangle ')
    .replace(/\s*≅\s*/g, ' is congruent to ')
    .replace(/\b(SSS|SAS|AA)~/g, '$1 similarity')
    .replace(/ ~ /g, ' is similar to ')
    .replace(/√\(/g, 'the square root of (')
    .replace(/(\d)√/g, '$1 root ')
    .replace(/√/g, 'root ')
    .replace(/∛/g, 'the cube root of ')
    .replace(/²/g, ' squared')
    .replace(/³/g, ' cubed')
    .replace(/\s*∥\s*/g, ' is parallel to ')
    .replace(/(\d):(\d)/g, '$1 to $2')
    .replace(/\s*↔\s*/g, ' matches ')
    .replace(/⟨([^⟨⟩]*)⟩/g, 'the vector $1')
    .replace(/ → /g, ' goes to ')
    .replace(/\b([A-Z]\d*)′/g, '$1 prime')
    .replace(/\s*⊥\s*/g, ' is perpendicular to ')
    .replace(/π(?=[A-Za-z(])/g, 'π ')
    .replace(/(\d)π/g, '$1 pi')
    .replace(/π/g, 'pi')
    .replace(/ {2,}/g, ' ');
}

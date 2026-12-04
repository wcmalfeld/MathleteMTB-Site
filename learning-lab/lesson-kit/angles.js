// Lesson kit: angle facts for geometry lessons. Exact and pure (no DOM, no
// floating-point trigonometry): measures are whole numbers, short decimals
// or Frac values from frac.js, and come back the same way.
//
//   angleKind(deg)              'acute' | 'right' | 'obtuse' | 'straight' | 'reflex' | 'none'
//   supplement(a), complement(a)    180 − a and 90 − a
//   transversalAngles(theta, theta2?)   the eight angles where a transversal
//       crosses two lines. Numbering: at the first (upper) crossing,
//       1 upper-left, 2 upper-right, 3 lower-left, 4 lower-right; at the
//       second (lower) crossing, 5–8 in the same places. theta is angle 1
//       (between the left ray of the upper line and the upward ray of the
//       transversal); theta2 is angle 5, and equals theta when the two
//       lines are parallel.
//   pairName(i, j)              the name of the pair of angles i and j (1–8):
//       'vertical', 'linear pair', 'corresponding', 'alternate interior',
//       'alternate exterior', 'same-side interior', 'same-side exterior' or 'none'
//   pairRule(name)              for parallel lines: 'congruent', 'supplementary' or null
//   linearPairX(p, c1, q, c2, total = 180)   solves (p x + c1) + (q x + c2) = total
//   equalX(p, c1, q, c2)        solves p x + c1 = q x + c2

import { Frac } from './frac.js';

const q = x => Frac.of(x);
const back = (v, like) => (like instanceof Frac ? v : Number(v));   // same kind out as in

export function angleKind(deg) {
  const d = Number(deg);
  if (!(d > 0) || !isFinite(d)) return 'none';
  if (d < 90) return 'acute';
  if (d === 90) return 'right';
  if (d < 180) return 'obtuse';
  if (d === 180) return 'straight';
  return d < 360 ? 'reflex' : 'none';
}

export const supplement = a => back(q(180).sub(q(a)), a);
export const complement = a => back(q(90).sub(q(a)), a);

export function transversalAngles(theta, theta2 = theta) {
  const s1 = supplement(theta), s2 = supplement(theta2);
  return { 1: theta, 2: s1, 3: s1, 4: theta, 5: theta2, 6: s2, 7: s2, 8: theta2 };
}

// Where angle n sits: crossing (0 upper, 1 lower), side (0 left, 1 right),
// above (true above its line) and interior (between the two lines).
function place(n) {
  if (!Number.isInteger(n) || n < 1 || n > 8) return null;
  const k = (n - 1) % 4, crossing = n > 4 ? 1 : 0, above = k < 2;
  return { crossing, side: k % 2, above, interior: crossing === 0 ? !above : above, k };
}

export function pairName(i, j) {
  const a = place(i), b = place(j);
  if (!a || !b || i === j) return 'none';
  if (a.crossing === b.crossing) return a.k + b.k === 3 ? 'vertical' : 'linear pair';
  if (a.k === b.k) return 'corresponding';
  if (a.interior && b.interior) return a.side === b.side ? 'same-side interior' : 'alternate interior';
  if (!a.interior && !b.interior) return a.side === b.side ? 'same-side exterior' : 'alternate exterior';
  return 'none';
}

export function pairRule(name) {
  if (['vertical', 'corresponding', 'alternate interior', 'alternate exterior'].includes(name)) return 'congruent';
  if (['linear pair', 'same-side interior', 'same-side exterior'].includes(name)) return 'supplementary';
  return null;
}

// Angle equations, solved exactly (Frac). Null when there's no single solution.
export function linearPairX(p, c1, r, c2, total = 180) {
  const k = q(p).add(q(r));
  return k.zero ? null : q(total).sub(q(c1)).sub(q(c2)).div(k);
}
export function equalX(p, c1, r, c2) {
  const k = q(p).sub(q(r));
  return k.zero ? null : q(c2).sub(q(c1)).div(k);
}

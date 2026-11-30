// Lesson kit: exact slope and straight-line helpers on frac.js. Pure; no DOM.
// Points are [x, y] with whole or short-decimal coordinates; every result is
// an exact Frac (or null), so 250/600 stays 5/12 and a table's rate is never
// a floating-point near miss.
//
//   slopeBetween(p1, p2)  -> Frac, or null when the segment is vertical (run 0)
//   slopeKind(p1, p2)     -> 'positive' | 'negative' | 'zero' | 'undefined' | 'none' (the same point twice)
//   gradePercent(m)       -> Frac: slope × 100 (5/12 → 125/3)
//   tableRate(rows)       -> Frac: the one rate of change between every pair of
//                            consecutive rows, or null if the table isn't linear
//                            (uneven x steps are fine: each Δy is divided by its Δx)
//   proportionalK(rows)   -> Frac: k when every row has y = kx (a constant ratio
//                            and the line through (0, 0)), or null
//   quadrant([x, y])      -> 'I' | 'II' | 'III' | 'IV' | 'axis' (a point with a 0 coordinate is on an axis)

import { Frac } from './frac.js';

const q = x => Frac.of(x);

export function slopeBetween(p1, p2) {
  const run = q(p2[0]).sub(p1[0]);
  if (run.zero) return null;
  return q(p2[1]).sub(p1[1]).div(run);
}

export function slopeKind(p1, p2) {
  const rise = q(p2[1]).sub(p1[1]), run = q(p2[0]).sub(p1[0]);
  if (run.zero) return rise.zero ? 'none' : 'undefined';
  if (rise.zero) return 'zero';
  return (rise.n > 0) === (run.n > 0) ? 'positive' : 'negative';
}

export const gradePercent = m => q(m).mul(100);

export function tableRate(rows) {
  if (!rows || rows.length < 2) return null;
  let rate = null;
  for (let i = 1; i < rows.length; i++) {
    const m = slopeBetween(rows[i - 1], rows[i]);
    if (m === null) return null;
    if (rate && !rate.eq(m)) return null;
    rate = m;
  }
  return rate;
}

export function proportionalK(rows) {
  if (!rows || !rows.length) return null;
  let k = null;
  for (const [x, y] of rows) {
    if (q(x).zero) { if (!q(y).zero) return null; continue; }
    const r = q(y).div(x);
    if (k && !k.eq(r)) return null;
    k = r;
  }
  return k;
}

export function quadrant([x, y]) {
  if (Number(x) === 0 || Number(y) === 0) return 'axis';
  return x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III');
}

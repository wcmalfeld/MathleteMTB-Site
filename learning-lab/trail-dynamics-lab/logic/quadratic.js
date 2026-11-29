// Trail Dynamics Lab: exact quadratic algebra. The real-number part (quad,
// solve, verify, the three forms, completing the square, height and line
// equations) lives in the kit (lesson-kit/quadratic.js), shared with the
// Algebra 1 pump-track lab; the complex-number extension stays here. Pure; no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
export { Frac, show };
export { quad, solve, verify, standardText, vertexText, factoredText, factorsOverIntegers, completeSquare, atHeight, meetLine } from '../../lesson-kit/quadratic.js';
const F = x => Frac.of(x);

// ---------- complex numbers (extension) ----------
export const cx = (re, im) => ({ re: F(re), im: F(im) });
export const cadd = (z, w) => cx(z.re.add(w.re), z.im.add(w.im));
export const csub = (z, w) => cx(z.re.sub(w.re), z.im.sub(w.im));
export const cmul = (z, w) => cx(z.re.mul(w.re).sub(z.im.mul(w.im)), z.re.mul(w.im).add(z.im.mul(w.re)));
export const ipow = n => ['1', 'i', '−1', '−i'][((n % 4) + 4) % 4];
export const ctext = z => (z.im.zero ? show(z.re) : `${z.re.zero ? '' : show(z.re) + ' '}${z.re.zero ? (z.im.n < 0 ? '−' : '') : z.im.n < 0 ? '− ' : '+ '}${show(z.im.n < 0 ? z.im.neg() : z.im).replace(/^1$/, '')}i`);

// Lesson kit: two-dimensional vectors, as plain { x, y } objects (x across,
// y up). Angles are in degrees, measured from the positive x-axis
// (counterclockwise positive) unless an axis is named. Pure: no DOM.
//
//   vec(x, y)                 -> { x, y }
//   fromPolar(mag, deg)       -> the vector of that size at that angle above +x (negative: below)
//   mag(v)                    -> its size, √(x² + y²)
//   angle(v)                  -> its angle from +x, in degrees (−180, 180]
//   angleFrom(v, axis)        -> the acute angle between v and a named axis: 'horizontal' | 'vertical'
//   below(v) / above(v)       -> degrees below / above the horizontal (for a vector pointing that way)
//   add(...vs), sub(a, b), scale(v, k), neg(v), dot(a, b)
//   components(mag, deg)      -> { x, y } (the same as fromPolar; named for the lessons)
//   ratioComponents(len, across, down) -> a length along a ramp that drops `down` for every `across`,
//                                as { x, y } (y negative), with no trig: the 3-4-5 ramp is exact
//   same(a, b, tol)           -> both components within tol

const RAD = Math.PI / 180;
const clean = x => (Math.abs(x) < 1e-12 ? 0 : x);
export const vec = (x, y) => ({ x: clean(x), y: clean(y) });
export const fromPolar = (m, deg) => vec(m * Math.cos(deg * RAD), m * Math.sin(deg * RAD));
export const components = fromPolar;
export const mag = v => Math.hypot(v.x, v.y);
export const angle = v => Math.atan2(v.y, v.x) / RAD;
export function angleFrom(v, axis = 'horizontal') {
  const h = Math.atan2(Math.abs(v.y), Math.abs(v.x)) / RAD;
  return axis === 'vertical' ? 90 - h : h;
}
export const below = v => (v.y <= 0 ? angleFrom(v, 'horizontal') : -angleFrom(v, 'horizontal'));
export const above = v => -below(v);
export const add = (...vs) => vec(vs.reduce((s, v) => s + v.x, 0), vs.reduce((s, v) => s + v.y, 0));
export const sub = (a, b) => vec(a.x - b.x, a.y - b.y);
export const scale = (v, k) => vec(v.x * k, v.y * k);
export const neg = v => scale(v, -1);
export const dot = (a, b) => a.x * b.x + a.y * b.y;
export function ratioComponents(len, across, down) {
  const h = Math.hypot(across, down);
  return vec(len * across / h, -len * down / h);
}
export const same = (a, b, tol = 1e-9) => Math.abs(a.x - b.x) <= tol && Math.abs(a.y - b.y) <= tol;

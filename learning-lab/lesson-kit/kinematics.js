// Lesson kit: constant-acceleration motion and projectiles (the point-object
// model: constant acceleration on each segment, g = 9.8 m/s² straight down,
// no air resistance). Plain numbers in SI units. Pure: no DOM.
//
// One dimension
//   G                                  9.8 (m/s²), the course's g
//   solve({ dx, v0, v, a, t })         any three known → all five, plus { equations: [the equations used], missing }
//                                      (when v or v0 comes from v², the root takes the direction of motion given by the others)
//   EQUATIONS                          the four equations, each with the quantity it leaves out
//   equationFor(known, wanted)         the equation that uses the known quantities and the wanted one, leaving out
//                                      the fifth; null when none of the four does (the fifth is v₀)
//   stoppingDistance(v, a)             v² ÷ 2|a|;  stoppingTime(v, a)  v ÷ |a|
//   fallTime(h, g)                     √(2h/g), from rest;  fallSpeed(h, g)  √(2gh);  gFromDrop(h, t)  2h/t²
//   motion(segments, { x0, v0 })       segments [{ dur, a, v?, name? }] in order (v: a new starting velocity) → { T, at(t) → { x, v, a, seg }, segments: [{ t0, t1, x0, x1, v0, v1, a }] }
//                                      (t is clamped to 0…T; the acceleration is the segment's own, the later one at a boundary)
//   frameTime(frames, fps) / timeFrames(t, fps)
//
// Projectiles (x across, y up, from the launch point)
//   launch(speed, deg)                 { vx, vy }
//   timeToPeak(vy, g), peakHeight(vy, g), airtime(vy, g, dy = 0)   (back to a height dy relative to launch: the later root)
//   range(vx, vy, g)                   across, back at launch height
//   position(vx, vy, t, g)             { x, y };  velocity(vx, vy, t, g)  { x, y }
//   touchdownOnLine(vx, vy, g, m, x0)  where the path meets the line y = m(x − x0) (a landing slope from x0): the
//                                      quadratic's larger root → { t, x, y }, or null if they never meet
//   touchdownOnProfile(vx, vy, g, points)  the first touchdown on a ground profile of straight pieces: points is a
//                                      polyline [{ x, y }, …] in order of x from the launch point's x (the last point
//                                      may have x = Infinity: a level run-out). For each piece it solves
//                                      ½g t² + (m vx − vy) t + (y_p − m x_p) = 0 and keeps roots with t > 0 whose
//                                      x = vx t lies on the piece → the earliest { t, x, y, seg } (seg: the piece's
//                                      index; a touchdown on a vertex is reported once, on the earlier piece), or null

export const G = 9.8;

// ---------------------------------------------------------------- one dimension
export const EQUATIONS = [
  { id: 'v', text: 'v = v₀ + at', leaves: 'dx' },
  { id: 'x', text: 'Δx = v₀t + ½at²', leaves: 'v' },
  { id: 'v2', text: 'v² = v₀² + 2aΔx', leaves: 't' },
  { id: 'avg', text: 'Δx = ½(v₀ + v)t', leaves: 'a' }
];
export const QUANTITIES = ['dx', 'v0', 'v', 'a', 't'];
export function equationFor(known, wanted) {
  const used = new Set([...known, wanted]);
  if (used.size !== 4 || known.length !== 3 || known.includes(wanted)) return null;
  const left = QUANTITIES.find(k => !used.has(k));
  return EQUATIONS.find(e => e.leaves === left) || null;
}

const has = x => typeof x === 'number' && isFinite(x);
const sgn = (...xs) => { for (const x of xs) if (has(x) && x !== 0) return Math.sign(x); return 1; };
const root = (sq, dir) => { if (sq < -1e-9) throw new RangeError('no real solution'); return dir * Math.sqrt(Math.max(0, sq)); };
export function solve(q) {
  const k = Object.fromEntries(QUANTITIES.filter(n => has(q[n])).map(n => [n, q[n]]));
  if (Object.keys(k).length < 3) throw new Error('solve: give three of dx, v0, v, a, t');
  let { dx, v0, v, a, t } = k;
  const used = [];
  const eq = id => { if (!used.includes(id)) used.push(EQUATIONS.find(e => e.id === id).text); };
  const missing = QUANTITIES.filter(n => !has(q[n]));
  const pair = missing.slice(0, 2).sort().join(',');
  switch (pair) {
    case 'dx,v': v = v0 + a * t; dx = v0 * t + 0.5 * a * t * t; eq('v'); eq('x'); break;
    case 'a,dx': a = (v - v0) / t; dx = 0.5 * (v0 + v) * t; eq('v'); eq('avg'); break;
    case 'dx,t': t = (v - v0) / a; dx = (v * v - v0 * v0) / (2 * a); eq('v'); eq('v2'); break;
    case 'dx,v0': v0 = v - a * t; dx = 0.5 * (v0 + v) * t; eq('v'); eq('avg'); break;
    case 'a,v': a = 2 * (dx - v0 * t) / (t * t); v = v0 + a * t; eq('x'); eq('v'); break;
    case 't,v': v = root(v0 * v0 + 2 * a * dx, sgn(v0, dx)); t = a !== 0 ? (v - v0) / a : dx / v0; eq('v2'); eq('v'); break;
    case 'v,v0': v0 = (dx - 0.5 * a * t * t) / t; v = v0 + a * t; eq('x'); eq('v'); break;
    case 'a,t': t = 2 * dx / (v0 + v); a = (v - v0) / t; eq('avg'); eq('v'); break;
    case 'a,v0': v0 = 2 * dx / t - v; a = (v - v0) / t; eq('avg'); eq('v'); break;
    case 't,v0': v0 = root(v * v - 2 * a * dx, sgn(v, dx)); t = a !== 0 ? (v - v0) / a : dx / v; eq('v2'); eq('v'); break;
    default: { // all five given, or four: check nothing, fill in by the simplest route
      if (!has(v)) v = v0 + a * t; if (!has(dx)) dx = v0 * t + 0.5 * a * t * t; if (!has(a)) a = (v - v0) / t; if (!has(t)) t = (v - v0) / a; if (!has(v0)) v0 = v - a * t;
    }
  }
  return { dx, v0, v, a, t, equations: used, missing };
}

export const stoppingDistance = (v, a) => (v * v) / (2 * Math.abs(a));
export const stoppingTime = (v, a) => Math.abs(v) / Math.abs(a);
export const fallTime = (h, g = G) => Math.sqrt((2 * h) / g);
export const fallSpeed = (h, g = G) => Math.sqrt(2 * g * h);
export const gFromDrop = (h, t) => (2 * h) / (t * t);
export const frameTime = (frames, fps) => frames / fps;
export const timeFrames = (t, fps) => t * fps;

export function motion(segments, o = {}) {
  let t0 = 0, x0 = o.x0 || 0, v0 = o.v0 || 0;
  const segs = segments.map(s => {
    if (typeof s.v === 'number') v0 = s.v;   // a segment can start at a new velocity (a stop, then walking back)
    const t1 = t0 + s.dur, x1 = x0 + v0 * s.dur + 0.5 * s.a * s.dur * s.dur, v1 = v0 + s.a * s.dur;
    const out = { t0, t1, x0, x1, v0, v1, a: s.a, name: s.name || null };
    t0 = t1; x0 = x1; v0 = v1; return out;
  });
  const T = t0;
  function at(t) {
    const tt = Math.min(Math.max(t, 0), T);
    let i = segs.findIndex(s => tt < s.t1);
    if (i < 0) i = segs.length - 1;
    const s = segs[i], d = tt - s.t0;
    return { x: s.x0 + s.v0 * d + 0.5 * s.a * d * d, v: s.v0 + s.a * d, a: s.a, seg: i };
  }
  return { T, at, segments: segs };
}

// ---------------------------------------------------------------- projectiles
const RAD = Math.PI / 180;
export const launch = (speed, deg) => ({ vx: speed * Math.cos(deg * RAD), vy: speed * Math.sin(deg * RAD) });
export const timeToPeak = (vy, g = G) => vy / g;
export const peakHeight = (vy, g = G) => (vy * vy) / (2 * g);
export function airtime(vy, g = G, dy = 0) {
  // y(t) = vy t − g t²/2 = dy → (g/2) t² − vy t + dy = 0; the later root
  const disc = vy * vy - 2 * g * dy;
  if (disc < 0) return null;
  return (vy + Math.sqrt(disc)) / g;
}
export const range = (vx, vy, g = G) => vx * airtime(vy, g, 0);
export const position = (vx, vy, t, g = G) => ({ x: vx * t, y: vy * t - 0.5 * g * t * t });
export const velocity = (vx, vy, t, g = G) => ({ x: vx, y: vy - g * t });
export function touchdownOnLine(vx, vy, g, m, x0) {
  // vy t − g t²/2 = m(vx t − x0)  →  (g/2) t² + (m vx − vy) t − m x0 = 0
  const A = g / 2, B = m * vx - vy, C = -m * x0, disc = B * B - 4 * A * C;
  if (disc < 0) return null;
  const t = (-B + Math.sqrt(disc)) / (2 * A);
  if (!(t > 0)) return null;
  return { t, ...position(vx, vy, t, g) };
}
export function touchdownOnProfile(vx, vy, g, points) {
  let best = null;
  for (let i = 0; i < points.length - 1; i++) {
    const p = points[i], q = points[i + 1];
    const m = isFinite(q.x) ? (q.y - p.y) / (q.x - p.x) : 0;
    // vy t − g t²/2 = p.y + m(vx t − p.x)  →  (g/2) t² + (m vx − vy) t + (p.y − m p.x) = 0
    const A = g / 2, B = m * vx - vy, C = p.y - m * p.x, disc = B * B - 4 * A * C;
    if (disc < 0) continue;
    for (const t of [(-B - Math.sqrt(disc)) / (2 * A), (-B + Math.sqrt(disc)) / (2 * A)]) {
      if (!(t > 1e-9)) continue;
      const x = vx * t;
      if (x < p.x - 1e-9 || x > q.x + 1e-9) continue;
      if (!best || t < best.t - 1e-12) best = { t, x, y: vy * t - g * t * t / 2, seg: i };
    }
  }
  return best;
}

// The math behind the whiteboard's instruments and coordinate tools (PRD §5B–C;
// Phase 4 of product-specs/whiteboardPlan.md): the ruler's edge, the protractor's
// reading, the compass's arcs, points typed as (x, y), and functions typed as
// y = … for graphing. Plain data, no DOM: unit-tested by scripts/test-whiteboard.mjs.
//
// Coordinates are the drawing's scene units (x right, y DOWN, 1 unit = 1 px at 100%).
// Angles are "as seen": degrees counter-clockwise from the positive x direction on
// screen (so a point above the centre is at 90°).

import { UNIT } from './paper.js';

export const DEG = Math.PI / 180;
export const norm360 = a => ((a % 360) + 360) % 360;
// The as-seen angle (degrees, 0..360) of the direction from c to p.
export const angleOf = (c, p) => norm360(Math.atan2(-(p.y - c.y), p.x - c.x) / DEG);
// The point at distance r from c in direction a (as-seen degrees).
export const polar = (c, r, a) => ({ x: c.x + r * Math.cos(a * DEG), y: c.y - r * Math.sin(a * DEG) });
export const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);

// Round an angle to whole degrees, pulled onto the nearest multiple of 15° when within `pull`.
export function snapAngle(a, pull = 2) {
  const n = norm360(a), m = Math.round(n / 15) * 15;
  return norm360(Math.abs(n - m) <= pull ? m : Math.round(n));
}
// Lengths in grid units (1 unit = one grid square), rounded to a tenth, pulled onto halves.
export function snapUnits(scenePx, pull = 0.08) {
  const u = scenePx / UNIT, h = Math.round(u * 2) / 2;
  return Math.abs(u - h) <= pull ? h : Math.round(u * 10) / 10;
}
export const fmtNum = n => (Math.round(n * 100) / 100).toString().replace('-', '−');

// ---------------------------------------------------------------- the ruler
// A ruler: its edge starts at (x, y) and runs `length` scene units at angle `angle`
// (as seen); the body lies on the clockwise side of the edge (below it, when level).
export const RULER = { length: 15 * UNIT, depth: 56 };
// Where along the edge a point falls (scene units from the start, clamped to the ruler),
// and that point on the edge.
export function onEdge(ruler, p) {
  const ux = Math.cos(ruler.angle * DEG), uy = -Math.sin(ruler.angle * DEG);
  const t = Math.max(0, Math.min(ruler.length || RULER.length, (p.x - ruler.x) * ux + (p.y - ruler.y) * uy));
  return { t, x: ruler.x + t * ux, y: ruler.y + t * uy };
}
// The ruler's marks: a tick every half unit, longer and numbered on whole units.
export function rulerTicks(length = RULER.length) {
  const out = [];
  for (let i = 0; i <= Math.round(length / UNIT) * 2; i++) out.push({ at: (i / 2) * UNIT, whole: i % 2 === 0, label: i % 2 === 0 ? String(i / 2) : null });
  return out;
}

// ---------------------------------------------------------------- the protractor
// A protractor: centre (x, y), radius r, its baseline turned by `angle` (as seen).
export const PROTRACTOR = { r: 7 * UNIT };
// The reading for a direction from the centre: degrees 0..180 measured from the baseline's
// right-hand end, counter-clockwise (the inner scale). Directions below the baseline give
// the nearer end (0 or 180).
export function protractorReading(pr, p) {
  const a = norm360(angleOf(pr, p) - pr.angle);
  return a <= 180 ? a : (a < 270 ? 180 : 0);
}
// Its marks: every degree; every 5° longer; every 10° numbered on both scales.
export function protractorTicks() {
  const out = [];
  for (let d = 0; d <= 180; d++) out.push({ deg: d, size: d % 10 === 0 ? 3 : d % 5 === 0 ? 2 : 1, inner: d % 10 === 0 ? String(d) : null, outer: d % 10 === 0 ? String(180 - d) : null });
  return out;
}

// ---------------------------------------------------------------- the compass
// An arc around c of radius r from angle a0 to a1 (as seen), as points every `step`°
// (relative to the first point, as the drawing engine's line points are).
export function arcPoints(c, r, a0, a1, step = 3) {
  const sweep = a1 - a0, n = Math.max(2, Math.ceil(Math.abs(sweep) / step) + 1);
  const pts = [];
  for (let i = 0; i < n; i++) pts.push(polar(c, r, a0 + (sweep * i) / (n - 1)));
  return pts;
}
// Following the pencil round: the signed sweep so far, given the previous total and the new angle.
export function sweepTo(total, prevAngle, angle) {
  let d = angle - prevAngle;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return Math.max(-360, Math.min(360, total + d));
}

// ---------------------------------------------------------------- points and functions on the plane
const NUM = '[-−]?\\s*(?:\\d+(?:\\.\\d*)?|\\.\\d+)';
// "(2, 3), (−1, 4.5)" -> [{ x: 2, y: 3 }, { x: -1, y: 4.5 }]; throws a friendly Error.
export function parsePoints(text) {
  const s = String(text || '').trim();
  if (!s) throw new Error('Type a point like (2, 3).');
  const re = new RegExp(`\\(\\s*(${NUM})\\s*[,;]\\s*(${NUM})\\s*\\)`, 'g');
  const pts = [];
  let m, rest = s;
  while ((m = re.exec(s))) pts.push({ x: +m[1].replace(/[−\s]/g, c => (c === '−' ? '-' : '')), y: +m[2].replace(/[−\s]/g, c => (c === '−' ? '-' : '')) });
  rest = s.replace(re, '').replace(/[\s,;]/g, '');
  if (!pts.length || rest) throw new Error('Write each point as (x, y), separated by commas: (2, 3), (−1, 4).');
  if (pts.length > 50) throw new Error('At most 50 points at a time.');
  if (pts.some(p => Math.abs(p.x) > 1000 || Math.abs(p.y) > 1000)) throw new Error('Keep the numbers between −1000 and 1000.');
  return pts;
}

// A function of x, typed as "y = 2x^2 − 3", "sin(x)", "sqrt(x + 1)", "2^x"… -> { f, text }.
// Never run as code: it's read into a small tree here. Throws a friendly Error.
const FUNCS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp, asin: Math.asin, acos: Math.acos, atan: Math.atan };
export function compileFunction(raw) {
  const text = String(raw || '').trim();
  let s = text.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/i, '').toLowerCase()
    .replace(/[−–]/g, '-').replace(/\*\*/g, '^').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3').replace(/√/g, 'sqrt');
  if (!s) throw new Error('Type a function of x, like y = 2x + 1.');
  if (s.length > 120) throw new Error('That function is too long.');
  const toks = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = s.slice(i).match(/^(\d+(\.\d*)?|\.\d+)/);
    if (num) { toks.push({ t: 'n', v: +num[0] }); i += num[0].length; continue; }
    const word = s.slice(i).match(/^[a-z]+/);
    if (word) {
      let w = word[0];
      // split runs like "2xsin" or "xx": known words first, else single letters
      const known = ['asin', 'acos', 'atan', 'sqrt', 'sin', 'cos', 'tan', 'abs', 'exp', 'log', 'ln', 'pi', 'e', 'x'];
      const k = known.find(n => w.startsWith(n));
      if (!k) throw new Error(`“${w}” isn't something the graph understands. Use x, numbers, + − × ÷ ^, brackets, pi, e, sin, cos, tan, sqrt, abs, ln, log.`);
      toks.push(FUNCS[k] ? { t: 'f', v: k } : k === 'x' ? { t: 'x' } : { t: 'n', v: k === 'pi' ? Math.PI : Math.E });
      i += k.length; continue;
    }
    if ('+-*/^()'.includes(c)) { toks.push({ t: c }); i++; continue; }
    throw new Error(`“${c}” can't be used in a graph.`);
  }
  let i = 0;
  const peek = () => toks[i], take = t => (toks[i] && toks[i].t === t ? toks[i++] : null);
  const startsFactor = tk => tk && (tk.t === 'n' || tk.t === 'x' || tk.t === 'f' || tk.t === '(');
  function expr() { let a = term(); for (;;) { if (take('+')) { const b = term(), l = a; a = x => l(x) + b(x); } else if (take('-')) { const b = term(), l = a; a = x => l(x) - b(x); } else return a; } }
  function term() {
    let a = unary();
    for (;;) {
      if (take('*')) { const b = unary(), l = a; a = x => l(x) * b(x); }
      else if (take('/')) { const b = unary(), l = a; a = x => l(x) / b(x); }
      else if (startsFactor(peek())) { const b = power(), l = a; a = x => l(x) * b(x); }       // 2x, 3(x + 1), x sin(x)
      else return a;
    }
  }
  function unary() { if (take('-')) { const a = unary(); return x => -a(x); } if (take('+')) return unary(); return power(); }
  function power() { const b = atom(); if (take('^')) { const e = unary(); return x => Math.pow(b(x), e(x)); } return b; }
  function atom() {
    const tk = toks[i++];
    if (!tk) throw new Error('The function ends too soon.');
    if (tk.t === 'n') { const v = tk.v; return () => v; }
    if (tk.t === 'x') return x => x;
    if (tk.t === 'f') {
      const fn = FUNCS[tk.v];
      if (take('(')) { const a = expr(); if (!take(')')) throw new Error('A bracket isn\'t closed.'); return x => fn(a(x)); }
      const a = power(); return x => fn(a(x));                  // sin x, sqrt 2x
    }
    if (tk.t === '(') { const a = expr(); if (!take(')')) throw new Error('A bracket isn\'t closed.'); return a; }
    throw new Error(`“${tk.t}” is in the wrong place.`);
  }
  const f = expr();
  if (i < toks.length) throw new Error(`“${toks[i].t === 'n' ? toks[i].v : toks[i].t}” is in the wrong place.`);
  return { f, text: 'y = ' + text.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/i, '') };
}

// The graph of f between xmin and xmax (plane units), as unbroken pieces of [x, y]:
// a piece ends where f is undefined or jumps off the visible band (tan x near 90°, 1/x near 0).
export function sampleFunction(f, xmin, xmax, { step = 0.05, ymin = -Infinity, ymax = Infinity, maxPoints = 2000 } = {}) {
  const pieces = [];
  let cur = [];
  const n = Math.min(maxPoints, Math.ceil((xmax - xmin) / step));
  const span = ymax - ymin, far = Number.isFinite(span) ? span * 2 : 1e6;
  let prev = null;
  for (let k = 0; k <= n; k++) {
    const x = xmin + ((xmax - xmin) * k) / n;
    let y;
    try { y = f(x); } catch (e) { y = NaN; }
    const ok = Number.isFinite(y) && y >= ymin - far && y <= ymax + far;
    if (ok && prev && Math.abs(y - prev[1]) > far / 2) { if (cur.length > 1) pieces.push(cur); cur = []; }
    if (ok) { cur.push([x, y]); prev = [x, y]; } else { if (cur.length > 1) pieces.push(cur); cur = []; prev = null; }
  }
  if (cur.length > 1) pieces.push(cur);
  return pieces;
}

// ---------------------------------------------------------------- instruments shared in a live session
// Each instrument's position, as it travels between browsers (live.js keeps them in the shared
// document). What arrives from another browser is checked here first: only known instruments,
// only their own fields, only finite numbers in range; anything else is dropped (null).
export const INSTRUMENT_KINDS = ['ruler', 'protractor', 'compass'];
const FIELDS = { ruler: ['x', 'y', 'angle'], protractor: ['x', 'y', 'angle', 'arm'], compass: ['x', 'y', 'r', 'a'] };
const FAR = 1e6;                                         // scene units: far beyond any board
export function cleanInstrument(kind, st) {
  if (!INSTRUMENT_KINDS.includes(kind) || !st || typeof st !== 'object') return null;     // own kinds only (never __proto__ and the like)
  const out = {};
  for (const k of FIELDS[kind]) {
    const v = st[k];
    if (typeof v !== 'number' || !Number.isFinite(v)) return null;
    out[k] = Math.round(v * 100) / 100;
  }
  if (Math.abs(out.x) > FAR || Math.abs(out.y) > FAR) return null;
  if ('angle' in out) out.angle = norm360(out.angle);
  if ('a' in out) out.a = norm360(out.a);
  if ('arm' in out) out.arm = Math.max(0, Math.min(180, out.arm));
  if ('r' in out) out.r = Math.max(UNIT / 2, Math.min(40 * UNIT, out.r));
  return out;
}

// Landing Zone: the drawings and the interactives (spec B3, B5). Every
// drawing comes from the model (logic/model.js) through the kit's kinematics
// and vector rules, and no drawing decides a result: positions are for
// drawing only, and no graded answer reads a drawn position (the one
// observation item, z-window, counts the poles that land on the slope).
// The benches show no number a question asks for (B3's "Must NOT show"):
// no speed, slope, area, component, size, angle, airtime, peak or touchdown
// x; the zone bench steps by 0.5 m/s, so its band's edges can't be read.
// The art is the lab's own side-on line drawing of Tabletop 4 to scale (no
// photos). Every drawing has a "+" arrow for the positive direction, a text
// description and, for graphs, a table of the given values; negative values
// are written with "−", never shown by colour alone. Controls work by
// keyboard (buttons, native sliders, text boxes, radio groups). Controls are
// built once and only the display redraws, so focus stays put. The trap
// bench's dot is the only thing that moves; with reduced motion it jumps to
// the lip. Settings are kept in the lab's progress (getData / setData) so the
// report can show which tools were used. Each tool states its model.

import { el, svg, put, button, id as uid, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { say } from '../logic/questions.js';
import { G, TH, RAD, A_IN, A_RAMP, POLES, RAMP, TRAP, DECK, SLOPE, DROP, SLOPE_END, A_OUT, FILMER, V_OUT, V_OUT_SLOW, T_OUT_SLOW, SIDE_H, RUNS, CREW,
  MODEL_LINE, MODEL_NOTE, SPEED_NOTE, LEAVES_OUT, LAP20, RUNOUT_SLOW, motion, position, fly, footSpeed, lipSpeedFromFoot, stoppingDistance, fallTime, equationFor, EQUATIONS,
  vec, add, sub, fromPolar, footVel, lipVel, disp, ZONES, N, R, sig3, range } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'lzn-notes' }, ts.map(t => el('p', { class: 'ls-small lzn-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small lzn-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table lzn-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
const details = (summary, ...kids) => el('details', { class: 'ms-explain lzn-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const readout = items => el('dl', { class: 'lzn-readout' }, items.map(([k, v]) => el('div', null, el('dt', null, voice(k)), el('dd', { class: 'ms-mono' }, voice(v)))));
const tool = (name, ...kids) => el('div', { class: 'lzn-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'lzn-live', 'aria-live': 'polite' });
const S = x => N(x);
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const toggle = (label, on, onChange) => { const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(on); }, 'ls-btn--quiet lzn-toggle', { 'aria-pressed': String(!!on) }); return b; };
const speedNote = () => notes(SPEED_NOTE);
const cos = d => Math.cos(d * RAD), sin = d => Math.sin(d * RAD);
// An SVG arrow from (x1, y1) to (x2, y2) in screen units, with a drawn head.
// A drawing's frame. On a phone the drawing keeps a minimum width (styles: .lzn-draw-frame) so its labels stay
// readable, and the frame scrolls sideways; it takes keyboard focus (to scroll with the arrow keys) only while it overflows.
function frame(drawing) {
  const f = el('div', { class: 'lzn-draw-frame' }, drawing);
  const fit = () => { const over = f.scrollWidth > f.clientWidth + 1;
    if (over) { f.tabIndex = 0; f.setAttribute('role', 'region'); f.setAttribute('aria-label', 'Drawing: scroll sideways to see all of it'); }
    else { f.removeAttribute('tabindex'); f.removeAttribute('role'); f.removeAttribute('aria-label'); } };
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(f);
  return f;
}
function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'lzn-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
// A "+" direction arrow with its label; dir is 'right', 'left', 'up' or an angle in degrees (screen: 0 right, positive up).
const plusArrow = (x, y, dir = 'right', text = '+ forward', len = 44) => {
  const deg = dir === 'right' ? 0 : dir === 'left' ? 180 : dir === 'up' ? 90 : dir, dx = len * Math.cos(deg * RAD), dy = -len * Math.sin(deg * RAD);
  return svg('g', { class: 'lzn-plus' }, arrow(x, y, x + dx, y + dy, 'lzn-arrow--plus', 8), svg('text', { x: Math.min(x, x + dx), y: Math.min(y, y + dy) - 6, class: 'lzn-svg-small' }, text));
};
const view = (x0, x1, y0, y1, W, H, pad = 24) => { const sx = (W - 2 * pad) / (x1 - x0), sy = (H - 2 * pad) / (y1 - y0), s = Math.min(sx, sy); return { X: x => pad + (x - x0) * s, Y: y => H - pad - (y - y0) * s, s, W, H }; };
// A slider with a typed box beside it that snaps to the slider's steps (B3).
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input lzn-box', value: String(o.value), 'aria-label': o.label + ' (type a value; it snaps to steps of ' + o.step + ')' });
  const snap = v => Math.min(o.max, Math.max(o.min, Math.round((v - o.min) / o.step) * o.step + o.min));
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[^\d.+\-eE]/g, '')); if (!isFinite(raw) || box.value.trim() === '') { box.value = s.input.value; return; } const v = Number(snap(raw).toFixed(4)); s.set(v); box.value = String(v); o.onInput(v); });
  const show = (text, boxText) => { const out = s.node.querySelector('output'); if (out) out.textContent = text; box.value = boxText; };
  return { node: el('div', { class: 'lzn-sliderbox' }, s.node, box), set: v => { s.set(v); box.value = String(v); }, show, snap };
}
export const snapSpeed = v => Math.min(12, Math.max(5, Math.round(v * 2) / 2));   // the zone bench's steps (B3)

// ================================================================ Tabletop 4, side on, to scale (A5; metres, origin at the lip)
const FOOT = { x: -RAMP * cos(TH), y: -RAMP * sin(TH) };
export const poleAt = d => ({ x: FOOT.x - d * cos(TH), y: FOOT.y + d * sin(TH) });
const TOP = poleAt(POLES[POLES.length - 1]), X_END = SLOPE_END + 27, GATE1 = { x: -TRAP * cos(TH), y: -TRAP * sin(TH) };
// A point s metres along the snow from a start d up the inrun (the inrun, then the ramp, to the lip).
export const alongSnow = (d, s) => (s <= d ? { x: poleAt(d).x + s * cos(TH), y: poleAt(d).y - s * sin(TH) } : { x: FOOT.x + Math.min(s - d, RAMP) * cos(TH), y: FOOT.y + Math.min(s - d, RAMP) * sin(TH) });
const GROUND = [[TOP.x - 1.5 * cos(TH), TOP.y + 1.5 * sin(TH)], [FOOT.x, FOOT.y], [0, 0], [DECK, 0], [SLOPE_END, -DROP], [X_END, -DROP]];
const WIN = { full: [TOP.x - 2, X_END, -DROP - 1, TOP.y + 1.4], jump: [-4, 17.5, -DROP - 1.1, 2.4], ramp: [-3.4, 1.2, -1.5, 0.9] };
const SIZE = { full: [760, 210], jump: [760, 300], ramp: [520, 260] };
export function tabletopArt(o = {}) {
  const w = o.win || 'full', [x0, x1, y0, y1] = WIN[w], [Wd, Hd] = SIZE[w], V = view(x0, x1, y0, y1, Wd, Hd, 18), X = V.X, Y = V.Y, inWin = p => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1;
  const kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'lzn-bg' }),
    svg('polygon', { points: [...GROUND, [X_END, y0 - 5], [GROUND[0][0], y0 - 5]].map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'lzn-snow' }),
    svg('polyline', { points: GROUND.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'lzn-ground' })];
  const label = (p, text, dx = 0, dy = 16, cls = 'lzn-mid') => { if (inWin(p)) kids.push(svg('text', { x: X(p.x) + dx, y: Y(p.y) + dy, class: 'lzn-svg-small ' + cls }, text)); };
  // start poles
  if (o.poles !== false) for (const d of POLES) { const p = poleAt(d); if (!inWin(p)) continue;
    kids.push(svg('line', { x1: X(p.x), y1: Y(p.y), x2: X(p.x), y2: Y(p.y) - 16, class: 'lzn-pole' + (o.pole === d ? ' lzn-pole--hi' : '') }), svg('text', { x: X(p.x), y: Y(p.y) - 20, class: 'lzn-svg-small lzn-mid' }, `${d} m`)); }
  // the speed trap: two gates 1.00 m apart, the second at the lip
  for (const g of [GATE1, { x: 0, y: 0 }]) if (inWin(g)) kids.push(svg('line', { x1: X(g.x), y1: Y(g.y), x2: X(g.x), y2: Y(g.y) - (w === 'ramp' ? 46 : 14), class: 'lzn-gate' }));
  if (w === 'ramp') { kids.push(svg('text', { x: (X(GATE1.x) + X(0)) / 2, y: Y(0) - 52, class: 'lzn-svg-label lzn-mid' }, `gates ${S(TRAP)} m apart`)); label({ x: 0, y: 0 }, 'lip (gate 2)', 10, -10, ''); label(GATE1, 'gate 1', 10, 24, ''); label({ x: FOOT.x, y: FOOT.y }, 'foot of the ramp', 0, 20); label({ x: FOOT.x / 2 - 0.4, y: FOOT.y / 2 }, `takeoff ramp ${TH}°`, 8, 34, ''); }
  else {
    label({ x: (TOP.x + FOOT.x) / 2, y: (TOP.y + FOOT.y) / 2 }, `inrun ${TH}°`, -10, 22, 'lzn-end');
    label({ x: 0, y: 0 }, 'lip', 0, -24);
    label({ x: DECK / 2, y: 0 }, `deck ${S(DECK)} m`, 0, 18);
    if (w === 'jump') label({ x: DECK, y: 0 }, 'knuckle', -4, 16, 'lzn-end'); else label({ x: DECK, y: 0 }, 'knuckle', 6, -8, '');
    if (w === 'jump') label({ x: (DECK + SLOPE_END) / 2, y: -DROP / 2 }, `landing slope ${SLOPE}°`, -8, 20, 'lzn-end'); else label({ x: (DECK + SLOPE_END) / 2, y: -DROP / 2 }, `landing slope ${SLOPE}°`, 10, 0, '');
    label({ x: SLOPE_END, y: -DROP }, 'flat bottom', 6, 18, '');
    label({ x: Math.min(x1 - 3, SLOPE_END + 14), y: -DROP }, 'run-out', 0, w === 'jump' ? -8 : 18);
    if (w === 'jump') { kids.push(svg('line', { x1: X(SLOPE_END + 0.6), y1: Y(0), x2: X(SLOPE_END + 0.6), y2: Y(-DROP), class: 'lzn-dim' }), svg('text', { x: X(SLOPE_END + 0.9), y: Y(-DROP / 2), class: 'lzn-svg-small' }, `${S(DROP)} m below the lip`)); label({ x: FOOT.x, y: FOOT.y }, 'takeoff ramp', 20, 24, ''); }
  }
  for (const r of o.runs || []) {
    const pts = []; for (let k = 0; k <= 48; k++) { const p = position(r.vx, r.vy, r.t * k / 48); pts.push(`${X(p.x)},${Y(p.y)}`); }
    kids.push(svg('polyline', { points: pts.join(' '), class: 'lzn-path' + (r.hi ? ' lzn-path--hi' : '') }), svg('circle', { cx: X(r.x), cy: Y(r.y), r: r.hi ? 6 : 4.5, class: 'lzn-touch' }));
    if (r.label) kids.push(svg('text', { x: X(r.x), y: Y(r.y) - 10, class: 'lzn-svg-label lzn-mid' }, r.label));
  }
  if (o.extra) kids.push(...o.extra(X, Y, V));
  if (o.dot) kids.push(svg('circle', { cx: X(o.dot.x), cy: Y(o.dot.y) - 5, r: 6, class: 'lzn-dot' }));
  if (o.plus !== false) kids.push(...(o.plusArrows ? o.plusArrows(X, Y, V) : [plusArrow(V.W - 110, 28, 'right', '+ across'), plusArrow(V.W - 28, 66, 'up', '+ up')]));
  return frame(svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'lzn-draw lzn-draw--' + w, role: 'img', 'aria-label': say(o.label || defaultSaid(w)) }, kids));
}
const defaultSaid = w => w === 'ramp'
  ? `Close-up of ${CREW.jump}’s takeoff ramp, side on: ${S(RAMP)} m of snow rising at ${TH}° from the foot of the inrun to the lip. The speed trap’s two gates stand on its last metre: gate 1 is ${S(TRAP)} m before the lip, gate 2 is at the lip.`
  : `${CREW.jump} at ${CREW.park}, side on and to scale: start poles at ${POLES.join(', ')} m up an ${TH}° inrun, the ${S(RAMP)} m takeoff ramp rising at ${TH}° to the lip with the two-gate speed trap, the flat deck ${S(DECK)} m long at lip height to the knuckle, the ${SLOPE}° landing slope dropping ${S(DROP)} m, then the flat bottom and the run-out. Positive is across (down the line) and up.`;

// ================================================================ question figures (A7: every drawing an item refers to is on screen with it)
const plotFig = (spec, desc, rows) => el('figure', { class: 'lzn-fig' }, plot(spec).node, desc ? description(desc) : null, rows ? details('Show the given values as a table', rows) : null);
const sample = (M, T, dt = 0.05) => { const out = []; for (let t = 0; t <= T + 1e-9; t += dt) out.push([R(t, 4), M.at(t)]); return out; };
// x–t, v–t and a–t of a motion (M from kinematics.motion), with an optional cursor, tangent, chord and shading. Nothing is printed on them.
export function motionPlots(M, o = {}) {
  const T = M.T, pts = sample(M, T), xs = pts.map(p => p[1].x), vs = pts.map(p => p[1].v), as = M.segments.map(s => s.a);
  const cur = o.cursor !== undefined ? [{ x: o.cursor, cls: 'lzn-cursor', label: `t = ${S(o.cursor)} s` }] : [];
  const xt = { x: [0, o.xMax || T], y: [0, Math.max(...xs) + 1], xLabel: 'time t (s)', yLabel: o.xName || 'position x (m)', series: [{ points: pts.map(([t, s]) => [t, s.x]), cls: 'lzn-l-x' }], vlines: cur, marks: [], label: o.labelX || 'Position–time graph' };
  if (o.tangentLine) { const [[ta, xa], [tb, xb]] = o.tangentLine; xt.series.push({ points: [[ta, xa], [tb, xb]], cls: 'lzn-l-tan' }); xt.marks.push({ x: ta, y: xa, r: 5, cls: 'lzn-m-tan' }, { x: tb, y: xb, r: 5, cls: 'lzn-m-tan' }); }
  if (o.tangent !== undefined) { const p = M.at(o.tangent), span = T / 5; xt.series.push({ points: [[o.tangent - span, p.x - p.v * span], [o.tangent + span, p.x + p.v * span]], cls: 'lzn-l-tan' }); xt.marks.push({ x: o.tangent, y: p.x, cls: 'lzn-m-tan', r: 5 }); }
  if (o.chord) { const [a, b] = o.chord; xt.series.push({ points: [[a, M.at(a).x], [b, M.at(b).x]], cls: 'lzn-l-chord' }); xt.marks.push({ x: a, y: M.at(a).x, r: 5, cls: 'lzn-m-chord' }, { x: b, y: M.at(b).x, r: 5, cls: 'lzn-m-chord' }); }
  const vt = { x: [0, o.xMax || T], y: [Math.min(0, ...vs), Math.max(...vs) + 1], xLabel: 'time t (s)', yLabel: 'velocity v (m/s)', series: [{ points: pts.map(([t, s]) => [t, s.v]), cls: 'lzn-l-v' }], vlines: cur, hlines: [{ y: 0, cls: 'lzn-zero' }], polygons: [], label: o.labelV || 'Velocity–time graph' };
  if (o.shade) for (const piece of areaPieces(M, ...o.shade)) vt.polygons.push({ points: piece.poly, cls: 'lzn-p-pos' });
  const at = { x: [0, o.xMax || T], y: [Math.min(0, ...as) - 1, Math.max(0, ...as) + 1], xLabel: 'time t (s)', yLabel: 'acceleration a (m/s²)', series: M.segments.map(s => ({ points: [[s.t0, s.a], [s.t1, s.a]], cls: 'lzn-l-a' })), vlines: cur, hlines: [{ y: 0, cls: 'lzn-zero' }], label: o.labelA || 'Acceleration–time graph' };
  return { xt, vt, at };
}
// The area under v–t between two times, split at the segment boundaries: base and heights only (B3), never the area.
export function areaPieces(M, a, b) {
  const [t0, t1] = [Math.min(a, b), Math.max(a, b)], cuts = [t0, ...M.segments.flatMap(s => [s.t0, s.t1]).filter(t => t > t0 && t < t1), t1].sort((x, y) => x - y), out = [];
  for (let i = 0; i + 1 < cuts.length; i++) {
    const p = cuts[i], q = cuts[i + 1]; if (q - p < 1e-9) continue;
    const vp = M.at(p + 1e-9).v, vq = M.at(q - 1e-9).v;
    const shape = Math.abs(vp - vq) < 1e-9 ? 'rectangle' : Math.abs(vp) < 1e-9 || Math.abs(vq) < 1e-9 ? 'triangle' : 'trapezoid';
    out.push({ from: p, to: q, vFrom: vp, vTo: vq, shape, poly: [[p, 0], [p, vp], [q, vq], [q, 0]] });
  }
  return out;
}
const INRUN20 = motion([{ dur: RUNS[20].tIn, a: A_IN, name: 'inrun' }]);
const TAN3 = (p => [[2, p.x - p.v], [4, p.x + p.v]])(INRUN20.at(3));   // g-tangent: the tangent at 3.0 s, through t = 2.0 s and 4.0 s
const inrunDesc = `The 20 m pole run’s inrun, positions measured along the snow from the pole: from rest, the skier speeds up steadily for ${S(RUNS[20].tIn)} s and reaches the foot of the takeoff ramp ${POLES[2]} m from the pole.`;
const cornerRows = M => table(['Piece', 'Starts', 'Ends'], M.segments.map(s => [s.name || 'piece', `t = ${S(R(s.t0, 3))} s, v = ${S(R(s.v0, 3))} m/s`, `t = ${S(R(s.t1, 3))} s, v = ${S(R(s.v1, 3))} m/s`]), 'Where each straight piece of the v–t graph starts and ends');
export const FIGS = {
  trap: () => el('figure', { class: 'lzn-fig' }, tabletopArt({ win: 'ramp', plus: true, plusArrows: (X, Y, V) => [plusArrow(V.W / 2 - 30, V.H - 30, TH, '+ direction of travel')] })),
  frame: () => el('figure', { class: 'lzn-fig' }, tabletopArt({ pole: 25, plusArrows: (X, Y) => [plusArrow(X(FOOT.x) - 10, Y(FOOT.y) - 60, 180 - TH, '+ uphill', 60), svg('text', { x: X(FOOT.x), y: Y(FOOT.y) + 34, class: 'lzn-svg-label lzn-mid' }, '0 (the foot)'), svg('text', { x: X(poleAt(25).x), y: Y(poleAt(25).y) - 36, class: 'lzn-svg-label lzn-mid' }, '+25.0 m')],
    label: `${CREW.jump}’s inrun measured uphill from its foot: the foot is 0 and the 25 m pole is at +25.0 m. Positive is uphill, so anything moving down the inrun has a negative velocity.` })),
  xt: () => plotFig({ ...motionPlots(INRUN20, { xName: 'position from the pole x (m)' }).xt, xStep: 0.5, yStep: 1 }, inrunDesc + ' The x–t graph is a curve that gets steeper.',
    table(['t (s)', 'x (m)'], [0, 1, 2, 3, 4].map(t => [S(t), S(R(INRUN20.at(t).x, 4))]), 'Positions read from the graph at whole seconds')),
  'xt-tangent': () => plotFig({ ...motionPlots(INRUN20, { xName: 'position from the pole x (m)', tangentLine: TAN3 }).xt, xStep: 0.5, yStep: 1 }, inrunDesc + ` A straight tangent line touches the curve at 3.0 s; it passes through (${S(TAN3[0][0])} s, ${S(TAN3[0][1])} m) and (${S(TAN3[1][0])} s, ${S(TAN3[1][1])} m).`),
  vt: () => plotFig({ ...motionPlots(INRUN20).vt, xStep: 0.4, yStep: 1 }, inrunDesc + ' The v–t graph is a straight line rising from 0.', cornerRows(INRUN20)),
  'vt-runout': () => plotFig(motionPlots(RUNOUT_SLOW).vt, `A slower test run’s run-out: it rolls onto the flat at ${S(V_OUT_SLOW)} m/s and its v–t line falls in a straight line to 0 at ${S(T_OUT_SLOW)} s.`, cornerRows(RUNOUT_SLOW)),
  'vt-start': () => { const M = motion([{ dur: 3.8, a: 9.5 / 3.8, name: 'inrun' }]); return plotFig(motionPlots(M).vt, 'A test run from an unknown start: its v–t line rises in a straight line from 0 to 9.5 m/s in 3.8 s, at the foot of the takeoff ramp.', cornerRows(M)); },
  'vt-sheet': def => { const { v, t } = def.sheetVals, M = motion([{ dur: t, a: -v / t, name: 'run-out' }], { v0: v }); return plotFig(motionPlots(M).vt, `A run-out: the v–t line falls in a straight line from ${S(v)} m/s to 0 in ${S(t)} s.`, cornerRows(M)); },
  'inrun-arrow': () => vectorSvg([{ v: fromPolar(25, -TH), label: 'inrun', legs: true }], { grid: 5, label: `The inrun from the 25 m pole as an arrow: 25.0 m along the snow at ${TH}° below horizontal, with its dashed across and down legs.` }),
  'pole-lip': () => vectorSvg([{ v: fromPolar(25, -TH), label: 'inrun', legs: true, below: true }, { v: fromPolar(RAMP, TH), from: fromPolar(25, -TH), label: 'ramp', legs: true }, { v: disp(25), label: 'pole to lip', cls: 'lzn-arrow--sum' }], { grid: 5, label: `Tip to tail: the inrun arrow (25.0 m at ${TH}° below horizontal), then the ramp arrow (${S(RAMP)} m at ${TH}° above). The sum runs straight from the 25 m pole to the lip.` }),
  'foot-lip': () => vectorSvg([{ v: footVel(25), label: 'at the foot', legs: true }, { v: lipVel(25), label: 'at the lip', legs: true }], { grid: 2, label: `The design run’s velocity at the foot (down the inrun, ${TH}° below horizontal) and at the lip (up the ramp, ${TH}° above), drawn from one point with dashed legs.` }),
  touch: () => { const t = vec(sig3(RUNS[25].vT.x), sig3(RUNS[25].vT.y)); return vectorSvg([{ v: t, label: 'touchdown velocity', legs: true }], { grid: 2, label: `The design run’s touchdown velocity as an arrow: ${S(t.x)} m/s across and ${S(-t.y)} m/s down, with dashed legs.` }); },
  jump: () => el('figure', { class: 'lzn-fig' }, tabletopArt({ win: 'jump', poles: false })),
  drop: () => el('figure', { class: 'lzn-fig' }, dropSvg(false))
};

// ================================================================ Lesson 1: the trap bench
const STRIP_T = range(0, 2.6, 0.2);
// The filmer's view: where the skier is compared with the filmer, at equal time steps (no numbers: e-t-still, e-t-catch ask the times).
function filmerStrip() {
  const W = 640, H = 230, rel = t => (V_OUT - FILMER) * t - 0.5 * A_OUT * t * t, xs = STRIP_T.map(rel), lo = Math.min(...xs, -1.2), hi = Math.max(...xs) + 0.4, X = x => 70 + (x - lo) / (hi - lo) * (W - 120), rowY = i => 30 + i * 13;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'lzn-bg' }), svg('line', { x1: X(0), y1: 16, x2: X(0), y2: H - 26, class: 'lzn-filmer' }), svg('text', { x: X(0), y: H - 10, class: 'lzn-svg-small lzn-mid' }, 'the filmer')];
  STRIP_T.forEach((t, i) => kids.push(svg('line', { x1: X(lo), y1: rowY(i), x2: X(hi), y2: rowY(i), class: 'lzn-row' }), svg('circle', { cx: X(rel(t)), cy: rowY(i), r: 5, class: 'lzn-dot' })));
  kids.push(svg('text', { x: 10, y: rowY(0) + 4, class: 'lzn-svg-small' }, 'first'), svg('text', { x: 10, y: rowY(STRIP_T.length - 1) + 4, class: 'lzn-svg-small' }, 'later'), arrow(40, rowY(1), 40, rowY(STRIP_T.length - 2), 'lzn-arrow--time', 7),
    plusArrow(W - 110, H - 12, 'right', '+ ahead of the filmer'));
  return frame(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lzn-draw lzn-draw--strip', role: 'img', 'aria-label': `The filmer’s view of the run-out, one row per equal time step, earliest at the top. The filmer stays on the centre line. The skier’s dot starts level with the filmer, moves ahead while faster than the filmer, stops moving ahead, then drifts back and passes behind.` }, kids));
}
export function trapBench(ctx) {
  const st = recall(ctx, 'trap', { pole: 25, uphill: false, filmer: false });
  const out = el('div', { class: 'lzn-view' }), msg = live();
  let raf = null;
  function scene(s) {   // s: metres along the snow from the pole
    const d = st.pole, p = alongSnow(d, s), onRamp = s > d, dir = onRamp ? TH : -TH, sign = st.uphill ? (onRamp ? '+' : '−') : '+';
    // On the inrun the arrow and its label go under the snow line, clear of the pole labels above it.
    const extra = (X, Y) => { const x = X(p.x), y = Y(p.y) - 5, L = 40, off = onRamp ? -12 : 30; const dx = L * cos(dir), dy = -L * sin(dir); return [arrow(x, y + off, x + dx, y + off + dy, 'lzn-arrow--v', 8), svg('text', { x: x + dx + 6, y: y + off - 4 + dy + (onRamp ? 0 : 20), class: 'lzn-svg-label' }, `v ${sign === '+' ? '> 0' : '< 0'}`)]; };
    const plus = (X, Y, V) => st.uphill
      ? [plusArrow(X(FOOT.x) - 8, Y(FOOT.y) - 58, 180 - TH, '+ uphill (zero at the foot)', 56), svg('text', { x: X(FOOT.x), y: Y(FOOT.y) + 32, class: 'lzn-svg-label lzn-mid' }, '0')]
      : [plusArrow(X(poleAt(30).x) + 6, Y(poleAt(30).y) + 104, -TH, '+ direction of travel', 56)];
    return tabletopArt({ pole: d, dot: p, extra, plusArrows: plus, label: `${CREW.jump}, side on. The skier’s dot is ${onRamp ? 'on the takeoff ramp' : 'on the inrun'}, having started at the ${d} m pole. ${st.uphill ? 'Positive is uphill with zero at the foot, so the velocity is ' + (onRamp ? 'positive on the ramp (moving uphill).' : 'negative on the inrun (moving downhill).') : 'Positive is the direction of travel, so the velocity is positive everywhere.'}` });
  }
  function draw(s) {
    const r = RUNS[st.pole], total = st.pole + RAMP, sNow = s === undefined ? total : s, done = sNow >= total - 1e-9;
    put(out, scene(sNow),
      readout([['Start pole', `${st.pole} m up the inrun`], ['Speed trap (gates 1.00 m apart)', done ? `${r.trapT.toFixed(4)} s between the gates` : 'waiting for the skier…'], ['Positive direction', st.uphill ? 'uphill, zero at the foot' : 'the direction of travel']]),
      speedNote(),
      st.filmer ? el('figure', { class: 'lzn-fig' }, filmerStrip(), el('figcaption', { class: 'ls-small' }, voice(`The run-out from the filmer’s camera: the filmer glides at a steady ${S(FILMER)} m/s beside the slowing skier.`))) : null);
    if (done) msg.textContent = `${st.pole} metre pole: the trap reads ${r.trapT.toFixed(4)} seconds.`;
    remember(ctx, 'trap', st);
  }
  function run() {
    if (raf) cancelAnimationFrame(raf);
    const r = RUNS[st.pole], T = r.tIn + r.tRamp;
    if (reducedMotion() || typeof requestAnimationFrame === 'undefined') { draw(); return; }
    const t0 = performance.now(), speed = 2;   // twice real time
    const frame = now => { const t = Math.min(T, (now - t0) / 1000 * speed), s = t <= r.tIn ? 0.5 * A_IN * t * t : st.pole + r.vb * (t - r.tIn) - 0.5 * A_RAMP * (t - r.tIn) ** 2; draw(s); if (t < T) raf = requestAnimationFrame(frame); else raf = null; };
    raf = requestAnimationFrame(frame);
  }
  const poles = segs('Start pole', POLES.map(d => ({ label: `${d} m pole`, value: d })), st.pole, v => { st.pole = v; run(); });
  const flip = toggle('Flip the frame', st.uphill, on => { st.uphill = on; draw(); });
  const film = toggle('Filmer’s view', st.filmer, on => { st.filmer = on; draw(); });
  const node = tool('Trap bench', el('div', { class: 'lzn-ctl-row' }, poles), el('div', { class: 'lzn-ctl-row' }, button('Run it again', () => run(), 'ls-btn--quiet'), flip, film), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 2: the graph bench
const STRETCHES = {
  lap: { name: 'The 20 m pole run: inrun and ramp', M: LAP20, desc: `The 20 m pole run from the pole to the lip: the inrun, speeding up steadily for ${S(RUNS[20].tIn)} s, then the takeoff ramp, slowing steadily until the lip. Positions are along the snow from the pole; positive is the direction of travel.`, where: t => alongSnow(20, LAP20.at(t).x) },
  runout: { name: 'The slower run’s run-out', M: RUNOUT_SLOW, desc: `A slower run’s run-out: it rolls onto the flat at ${S(V_OUT_SLOW)} m/s and slows steadily to a stop at ${S(T_OUT_SLOW)} s. Positions are along the run-out from where it starts.`, where: t => ({ x: SLOPE_END + RUNOUT_SLOW.at(t).x, y: -DROP }) }
};
export function graphBench(ctx) {
  const st = recall(ctx, 'graphs', { run: 'lap', t: 1, show: 'none', a: 1, b: 2 });   // marks at 1 s and 2 s: no height a question asks for until the student moves them
  const out = el('div', { class: 'lzn-view' }), msg = live(), sliders = {};
  const Rn = () => STRETCHES[st.run] || STRETCHES.lap;
  function draw() {
    const { M } = Rn(), T = M.T, t = Math.min(st.t, T), a = Math.min(st.a, T), b = Math.min(st.b, T);
    const P = motionPlots(M, { cursor: t, tangent: st.show === 'tangent' ? t : undefined, chord: st.show === 'chord' ? [a, b] : undefined, shade: st.show === 'area' ? [a, b] : undefined });
    const info = [['Time cursor', `t = ${S(t)} s`]];
    if (st.show === 'chord') info.push(['Chord', a === b ? 'Pick two different times.' : `from t = ${S(Math.min(a, b))} s to t = ${S(Math.max(a, b))} s`]);
    if (st.show === 'area') { const pcs = areaPieces(M, a, b); if (!pcs.length) info.push(['Shaded area', 'Pick two different times.']); pcs.forEach((pc, i) => info.push([`Piece ${i + 1}: a ${pc.shape}`, `base ${S(pc.from)} s to ${S(R(pc.to, 3))} s; heights ${S(R(pc.vFrom, 3))} and ${S(R(pc.vTo, 3))} m/s`])); }
    const spot = Rn().where(t);
    put(out, tabletopArt({ dot: spot, label: `${CREW.jump}, side on, with the skier’s dot where they are at t = ${S(t)} s.` }),
      el('div', { class: 'lzn-stack' }, plot(P.xt).node, plot(P.vt).node, plot(P.at).node), readout(info), description(Rn().desc),
      details('Show the given values as a table', cornerRows(M)));
    msg.textContent = `t ${S(t)} seconds.`;
    remember(ctx, 'graphs', st);
  }
  const mk = (key, label, step) => (sliders[key] = slider({ label, min: 0, max: R(Rn().M.T, 2), step, value: Math.min(st[key], Rn().M.T), unit: 's', onInput: v => { st[key] = v; draw(); } }));
  const runPick = segs('Which stretch', Object.entries(STRETCHES).map(([v, r]) => ({ label: r.name, value: v })), st.run, v => {
    st.run = v; const T = R(STRETCHES[v].M.T, 2); for (const k of ['t', 'a', 'b']) { st[k] = Math.min(st[k], T); sliders[k].input.max = T; sliders[k].set(st[k]); } draw(); });
  const showPick = segs('Show', [{ label: 'Graphs only', value: 'none' }, { label: 'Tangent', value: 'tangent' }, { label: 'Chord', value: 'chord' }, { label: 'Shade area', value: 'area' }], st.show, v => { st.show = v; draw(); });
  const node = tool('Graph bench', el('div', { class: 'lzn-ctl-row' }, runPick), el('div', { class: 'lzn-ctl-row' }, showPick),
    el('div', { class: 'lzn-ctl-grid' }, mk('t', 'Time cursor', 0.1).node, mk('a', 'First marked time (chord, area)', 0.5).node, mk('b', 'Second marked time (chord, area)', 0.5).node), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 3: the inrun bench, the drop and the equation picker
// Speed bars on a 1 m/s grid, no numbers (B3).
function speedBars(cur, ghost) {
  const W = 640, H = 150, pad = 110, vmax = 14, X = v => pad + v / vmax * (W - pad - 20), rows = [['foot', 'at the foot', 34], ['lip', 'at the lip', 90]];
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'lzn-bg' })];
  for (let v = 0; v <= vmax; v++) kids.push(svg('line', { x1: X(v), y1: 14, x2: X(v), y2: H - 16, class: v % 5 ? 'lzn-grid' : 'lzn-grid lzn-grid--major' }));
  for (const [k, lab, y] of rows) {
    kids.push(svg('text', { x: 10, y: y + 16, class: 'lzn-svg-small' }, `speed ${lab}`));
    if (ghost && ghost[k] > 0) kids.push(svg('rect', { x: X(0), y: y + 22, width: X(ghost[k]) - X(0), height: 12, class: 'lzn-bar lzn-bar--ghost' }));
    if (cur[k] > 0) kids.push(svg('rect', { x: X(0), y, width: X(cur[k]) - X(0), height: 20, class: 'lzn-bar' }));
  }
  kids.push(svg('text', { x: W - 16, y: H - 2, class: 'lzn-svg-small lzn-end' }, 'grid: 1 m/s'));
  return frame(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lzn-draw lzn-draw--bars', role: 'img', 'aria-label': `Two speed bars on a grid: the speed at the foot of the ramp and, below it, the speed at the lip.${ghost ? ' Thinner dashed bars show the run before.' : ''} The lip bar is always shorter than the foot bar.` }, kids));
}
function stopBars(v) {
  const d = stoppingDistance(v, A_OUT), d2 = stoppingDistance(2 * v, A_OUT), W = 640, H = 120, pad = 110, max = stoppingDistance(28, A_OUT), X = x => pad + x / max * (W - pad - 20);
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'lzn-bg' })];
  for (let x = 0; x <= max; x += 5) kids.push(svg('line', { x1: X(x), y1: 12, x2: X(x), y2: H - 18, class: x % 25 ? 'lzn-grid' : 'lzn-grid lzn-grid--major' }));
  kids.push(svg('text', { x: 10, y: 38, class: 'lzn-svg-small' }, 'this speed'), svg('rect', { x: X(0), y: 24, width: X(d) - X(0), height: 22, class: 'lzn-bar' }),
    svg('text', { x: 10, y: 80, class: 'lzn-svg-small' }, 'twice as fast'), svg('rect', { x: X(0), y: 66, width: X(d2) - X(0), height: 22, class: 'lzn-bar lzn-bar--ghost' }),
    svg('text', { x: W - 16, y: H - 4, class: 'lzn-svg-small lzn-end' }, 'grid: 5 m'), plusArrow(pad, H - 4, 'right', '+ forward', 36));
  return frame(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lzn-draw lzn-draw--bars', role: 'img', 'aria-label': 'Stopping distance on the run-out as a bar on a 5 m grid, with a dashed ghost bar for twice the entry speed: the ghost is four times as long.' }, kids));
}
const DROP_T = range(0, 0.8, 0.1);
function dropSvg(strobe) {
  const W = 360, H = 260, top = 30, bot = H - 30, Y = y => top + y / SIDE_H * (bot - top), x = 200;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'lzn-bg' }), svg('polygon', { points: `40,${top} ${x - 20},${top} ${x - 20},${bot} 40,${bot}`, class: 'lzn-snow' }),
    svg('polyline', { points: `40,${top} ${x - 20},${top} ${x - 20},${bot} ${W - 10},${bot}`, class: 'lzn-ground' }), svg('text', { x: 50, y: top - 8, class: 'lzn-svg-small' }, 'deck'),
    svg('line', { x1: 30, y1: top, x2: 30, y2: bot, class: 'lzn-dim' }), svg('text', { x: 36, y: (top + bot) / 2, class: 'lzn-svg-small' }, `${S(SIDE_H)} m`), svg('text', { x: W - 14, y: bot + 18, class: 'lzn-svg-small lzn-end' }, 'run-out snow')];
  if (strobe) DROP_T.forEach(t => { const y = 0.5 * G * t * t; if (y <= SIDE_H) kids.push(svg('circle', { cx: x, cy: Y(y), r: 5, class: 'lzn-strobe' })); });
  else kids.push(svg('circle', { cx: x, cy: Y(0), r: 7, class: 'lzn-ball' }));
  kids.push(plusArrow(W - 60, 80, 'up', '+ up'));
  return frame(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lzn-draw lzn-draw--drop', role: 'img', 'aria-label': strobe ? `A snowball dropped from the side of the deck, ${S(SIDE_H)} m above the run-out snow, shown every 0.1 s: the gaps between the dots grow 1 : 3 : 5 : 7.` : `A snowball at the side of the deck, ${S(SIDE_H)} m above the run-out snow.` }, kids));
}
export function inrunBench(ctx) {
  const st = recall(ctx, 'inrun', { d: 20, prev: null, v: 9, drop: false });
  const out = el('div', { class: 'lzn-view' }), msg = live();
  const bars = d => { const vb = footSpeed(d), vl = vb * vb > 2 * A_RAMP * RAMP ? lipSpeedFromFoot(vb) : 0; return { foot: vb, lip: vl }; };
  function draw() {
    put(out, tabletopArt({ pole: POLES.includes(st.d) ? st.d : null, dot: poleAt(st.d), label: `${CREW.jump}, side on, with the start ${st.d} m up the inrun.` }),
      speedBars(bars(st.d), st.prev !== null && st.prev !== st.d ? bars(st.prev) : null), el('p', { class: 'ls-small' }, voice(st.prev !== null && st.prev !== st.d ? `Solid bars: the start ${st.d} m up. Dashed bars: the run before, ${st.prev} m up.` : 'Move the start to compare: the last run stays as a dashed ghost.')),
      stopBars(st.v), el('p', { class: 'ls-small' }, voice(`Run-out: entry speed ${S(st.v)} m/s, slowing at ${S(A_OUT)} m/s² (modelled). The dashed bar is for ${S(2 * st.v)} m/s.`)),
      st.drop ? el('figure', { class: 'lzn-fig' }, dropSvg(true)) : null, speedNote(), notes(MODEL_NOTE));
    msg.textContent = `Start ${st.d} metres up the inrun; run-out entry ${st.v} metres per second.`;
    remember(ctx, 'inrun', st);
  }
  let last = st.d;
  const D = slider({ label: 'Start: metres up the inrun', min: 5, max: 30, step: 1, value: st.d, unit: 'm', onInput: v => { st.prev = last; st.d = v; draw(); } });
  D.input.addEventListener('change', () => { last = st.d; });
  const Vs = slider({ label: 'Run-out entry speed', min: 4, max: 14, step: 1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  const drop = toggle('Drop a snowball', st.drop, on => { st.drop = on; draw(); });
  const node = tool('Inrun bench', el('div', { class: 'lzn-ctl-grid' }, D.node, Vs.node), el('div', { class: 'lzn-ctl-row' }, drop), out, msg, modelLine());
  draw();
  return node;
}
const QN = { dx: 'Δx (displacement)', v0: 'v₀ (starting velocity)', v: 'v (final velocity)', a: 'a (acceleration)', t: 't (time)' };
export function equationPicker(ctx) {
  const st = recall(ctx, 'picker', { known: ['v0', 'v', 'a'], want: 't' });
  const out = el('div', { class: 'lzn-view', 'aria-live': 'polite' });
  function draw() {
    const e = equationFor(st.known, st.want);
    put(out, st.known.length !== 3 ? el('p', { class: 'ls-p' }, `Tick exactly three quantities you know (you have ${st.known.length}).`)
      : st.known.includes(st.want) ? el('p', { class: 'ls-p' }, 'You already know the one you want. Pick another.')
      : e ? el('p', { class: 'ls-p lzn-pick' }, 'Use ', el('b', null, voice(e.text)), voice(`: it leaves out ${QN[e.leaves].split(' ')[0]}, the one you don’t know and don’t need.`))
      : el('p', { class: 'ls-p' }, voice('None of the four leaves out v₀. Find v₀ first with v = v₀ + at, then use any of the others.')));
    remember(ctx, 'picker', st);
  }
  const boxes = Object.keys(QN).map(k => { const i = uid('lzpk'), c = el('input', { type: 'checkbox', id: i, checked: st.known.includes(k) ? 'checked' : null }); c.addEventListener('change', () => { st.known = c.checked ? [...new Set([...st.known, k])] : st.known.filter(x => x !== k); draw(); }); return el('div', { class: 'lzn-check' }, c, el('label', { for: i }, voice(QN[k]))); });
  const want = el('select', { class: 'lzn-select', 'aria-label': 'The quantity you want' }, Object.entries(QN).map(([k, t]) => el('option', { value: k, selected: k === st.want ? 'selected' : null }, t)));
  want.addEventListener('change', () => { st.want = want.value; draw(); });
  const node = tool('Equation picker', el('fieldset', { class: 'lzn-fieldset' }, el('legend', { class: 'ls-small' }, 'What you know (tick three)'), boxes), el('div', { class: 'lzn-field' }, el('label', { class: 'ls-small' }, 'What you want'), want), out,
    details('The four equations', table(['Equation', 'Leaves out'], EQUATIONS.map(q => [q.text, QN[q.leaves].split(' ')[0]]))));
  draw();
  return node;
}

// ================================================================ Lesson 4: the vector board
// arrows: [{ v, label, legs, from, cls, below }] (below: the label goes under the arrow, clear of a sum drawn just above it) drawn to one scale on a grid with + axes. No arrow prints a component, size or angle (B3).
export function vectorSvg(arrows, o = {}) {
  const pts = [[0, 0]]; for (const a of arrows) { const f = a.from || vec(0, 0); pts.push([f.x, f.y], [f.x + a.v.x, f.y + a.v.y]); }
  const g = o.grid || 1, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.floor(Math.min(...xs) / g - 0.5) * g, x1 = Math.ceil(Math.max(...xs) / g + 0.5) * g, y0 = Math.floor(Math.min(...ys) / g - 0.5) * g, y1 = Math.ceil(Math.max(...ys) / g + 0.5) * g;
  const V = view(x0, x1, y0, y1, 640, 320, 34);
  const kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'lzn-bg' })];
  for (let x = x0; x <= x1 + 1e-9; x += g) kids.push(svg('line', { x1: V.X(x), y1: V.Y(y0), x2: V.X(x), y2: V.Y(y1), class: 'lzn-grid' }));
  for (let y = y0; y <= y1 + 1e-9; y += g) kids.push(svg('line', { x1: V.X(x0), y1: V.Y(y), x2: V.X(x1), y2: V.Y(y), class: 'lzn-grid' }));
  kids.push(svg('line', { x1: V.X(x0), y1: V.Y(0), x2: V.X(x1), y2: V.Y(0), class: 'lzn-axis' }), svg('line', { x1: V.X(0), y1: V.Y(y0), x2: V.X(0), y2: V.Y(y1), class: 'lzn-axis' }));
  for (const a of arrows) {
    const f = a.from || vec(0, 0), x1p = V.X(f.x), y1p = V.Y(f.y), x2p = V.X(f.x + a.v.x), y2p = V.Y(f.y + a.v.y);
    if (a.legs) kids.push(svg('line', { x1: x1p, y1: y1p, x2: x2p, y2: y1p, class: 'lzn-leg' }), svg('line', { x1: x2p, y1: y1p, x2: x2p, y2: y2p, class: 'lzn-leg' }));
    kids.push(arrow(x1p, y1p, x2p, y2p, a.cls || 'lzn-arrow--v'), svg('text', { x: (x1p + x2p) / 2 + (a.below ? -10 : 6), y: (y1p + y2p) / 2 + (a.below ? 24 : -8), class: 'lzn-svg-label' + (a.below ? ' lzn-end' : '') }, a.label));
  }
  kids.push(svg('text', { x: 10, y: V.H - 8, class: 'lzn-svg-small' }, `grid: ${g} ${o.unit || (g >= 5 ? 'm' : 'm/s')}`), plusArrow(V.W - 100, V.H - 14, 'right', '+ across'), plusArrow(V.W - 22, V.H - 20, 'up', '+ up'));
  return frame(svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'lzn-draw lzn-draw--vec', role: 'img', 'aria-label': say(o.label || arrows.map(a => a.label).join(', ')) }, kids));
}
export function vectorBoard(ctx) {
  const st = recall(ctx, 'board', { set: 'path', tip: false, dv: false });
  const out = el('div', { class: 'lzn-view' }), msg = live();
  function draw() {
    let drawing, said;
    if (st.set === 'path') {
      const inrun = fromPolar(25, -TH), ramp = fromPolar(RAMP, TH);
      const arrows = st.tip ? [{ v: inrun, label: 'inrun', legs: true, below: true }, { v: ramp, from: inrun, label: 'ramp', legs: true }, { v: disp(25), label: 'sum: pole to lip', cls: 'lzn-arrow--sum' }]
        : [{ v: inrun, label: 'inrun', legs: true }, { v: ramp, label: 'ramp', legs: true }];
      said = st.tip ? `The 25 m pole run: the inrun arrow (25.0 m down at ${TH}°), then the ramp arrow (${S(RAMP)} m up at ${TH}°) tip to tail, and their sum, straight from the pole to the lip. The sum is shorter than the two arrows together.`
        : `The 25 m pole run’s two displacements, drawn from one point: the inrun (25.0 m at ${TH}° below horizontal) and the ramp (${S(RAMP)} m at ${TH}° above), each with dashed legs.`;
      drawing = vectorSvg(arrows, { grid: 5, label: said });
    } else {
      const f = footVel(25), l = lipVel(25), T = RUNS[25].vT;
      const arrows = [{ v: f, label: 'at the foot', legs: true }, { v: l, label: 'at the lip', legs: true }, { v: T, label: 'touchdown', legs: true, cls: 'lzn-arrow--t' }];
      if (st.dv) arrows.push({ v: sub(l, f), from: f, label: 'change: lip − foot', cls: 'lzn-arrow--sum' });
      said = `The design run’s velocities drawn from one point, each with dashed legs: at the foot (down the inrun, ${TH}° below horizontal), at the lip (up the ramp, ${TH}° above) and at touchdown (steeply down).${st.dv ? ' The change in velocity from the foot to the lip runs from the tip of the foot arrow to the tip of the lip arrow: it points almost straight up, and it is much longer than the small change in speed.' : ''}`;
      drawing = vectorSvg(arrows, { grid: 2, label: said });
    }
    put(out, drawing, description(said));
    msg.textContent = st.set === 'path' ? (st.tip ? 'Tip to tail, with the sum.' : 'The two displacements.') : (st.dv ? 'Velocities, with the change in velocity.' : 'The three velocities.');
    remember(ctx, 'board', st);
  }
  const setPick = segs('Arrows', [{ label: 'Pole to lip (displacements)', value: 'path' }, { label: 'Velocities (design run)', value: 'vel' }], st.set, v => { st.set = v; draw(); });
  const tip = toggle('Tip to tail', st.tip, on => { st.tip = on; if (on) st.set = 'path'; draw(); });
  const dv = toggle('Change in velocity', st.dv, on => { st.dv = on; if (on) st.set = 'vel'; draw(); });
  const node = tool('Vector board', el('div', { class: 'lzn-ctl-row' }, setPick), el('div', { class: 'lzn-ctl-row' }, tip, dv), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 5: the zone bench
export const ZONE_STEPS = range(5, 12, 0.5);
// The slider's settings, shaded where they land on the landing slope (no numbers at the band's edges: B3).
function speedStrip(v) {
  const W = 640, H = 70, pad = 20, n = ZONE_STEPS.length, cw = (W - 2 * pad) / n, X = s => pad + (s - 5 + 0.25) / 0.5 * cw;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'lzn-bg' })];
  ZONE_STEPS.forEach((s, i) => kids.push(svg('rect', { x: pad + i * cw, y: 16, width: cw - 2, height: 22, class: fly(s).seg === 1 ? 'lzn-cell lzn-cell--slope' : 'lzn-cell' })));
  kids.push(svg('text', { x: pad, y: 12, class: 'lzn-svg-small' }, 'slower'), svg('text', { x: W - pad, y: 12, class: 'lzn-svg-small lzn-end' }, 'faster'));
  kids.push(svg('polygon', { points: `${X(v)},40 ${X(v) - 7},52 ${X(v) + 7},52`, class: 'lzn-pointer' }));
  kids.push(svg('text', { x: W / 2, y: H - 4, class: 'lzn-svg-small lzn-mid' }, 'shaded (hatched): settings that land on the landing slope'));
  return frame(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lzn-draw lzn-draw--strip', role: 'img', 'aria-label': 'The lip-speed settings from slowest to fastest, with the ones that land on the landing slope shaded as a narrow band in the middle; the pointer marks the current setting.' }, kids));
}
export function zoneBench(ctx) {
  const st = recall(ctx, 'zones', { v: 9, pole: null });
  const out = el('div', { class: 'lzn-view' }), msg = live();
  function draw() {
    const v = st.pole ? RUNS[st.pole].vl : st.v, r = fly(v), dots = [];
    for (let t = 0.1; t < r.t - 1e-9; t += 0.1) dots.push(position(r.vx, r.vy, t));
    const extra = (X, Y) => {
      const axY = Y(-DROP - 0.75), axX = X(-2.6), k = [];
      k.push(svg('line', { x1: X(-3.5), y1: axY, x2: X(17), y2: axY, class: 'lzn-proj-axis' }), svg('line', { x1: axX, y1: Y(2.2), x2: axX, y2: Y(-DROP - 0.9), class: 'lzn-proj-axis' }));
      for (const p of dots) k.push(svg('line', { x1: X(p.x), y1: Y(p.y), x2: X(p.x), y2: axY, class: 'lzn-proj' }), svg('line', { x1: X(p.x), y1: Y(p.y), x2: axX, y2: Y(p.y), class: 'lzn-proj' }),
        svg('circle', { cx: X(p.x), cy: axY, r: 3, class: 'lzn-proj-dot' }), svg('circle', { cx: axX, cy: Y(p.y), r: 3, class: 'lzn-proj-dot' }), svg('circle', { cx: X(p.x), cy: Y(p.y), r: 4.5, class: 'lzn-strobe' }));
      k.push(svg('text', { x: X(16.8), y: axY + 15, class: 'lzn-svg-small lzn-end' }, 'across, every 0.10 s'), svg('text', { x: axX + 6, y: Y(2.1), class: 'lzn-svg-small' }, 'up and down'));
      return k;
    };
    put(out, tabletopArt({ win: 'jump', poles: false, runs: [{ vx: r.vx, vy: r.vy, t: r.t, x: r.x, y: r.y, hi: true }], extra,
      label: `${CREW.jump}, side on, with a drag-free path off the ${TH}° lip at ${S(v)} m/s. Dots mark every 0.10 s, with dashed lines to an across axis below (the marks there are evenly spaced) and an up-and-down axis on the left (the marks there bunch near the top). The skier lands on the ${r.zone}.` }),
      speedStrip(v), readout([['Lip speed', `${S(v)} m/s${st.pole ? ` (the ${st.pole} m pole)` : ''}`], ['Lands on', `the ${r.zone}`]]), speedNote(), notes(MODEL_NOTE, LEAVES_OUT));
    msg.textContent = `${S(v)} metres per second: lands on the ${r.zone}.`;
    remember(ctx, 'zones', st);
  }
  const V = sliderBox({ label: 'Lip speed', min: 5, max: 12, step: 0.5, value: st.pole ? snapSpeed(RUNS[st.pole].vl) : st.v, unit: 'm/s', onInput: v => { st.v = v; st.pole = null; draw(); } });
  const presets = el('div', { class: 'lzn-ctl-row', role: 'group', 'aria-label': 'Start pole presets' }, POLES.map(d => button(`${d} m pole`, () => { st.pole = d; V.set(snapSpeed(RUNS[d].vl)); V.show(`${S(RUNS[d].vl)} m/s (${d} m pole)`, S(RUNS[d].vl)); draw(); }, 'ls-btn--quiet lzn-preset')));
  const node = tool('Zone bench', V.node, presets, out, msg, modelLine());
  if (st.pole) V.show(`${S(RUNS[st.pole].vl)} m/s (${st.pole} m pole)`, S(RUNS[st.pole].vl));
  draw();
  return node;
}

// ================================================================ the predict-first reveals (no numbers: A6)
// Lesson 2: the 20 m pole run's inrun and the slower run's run-out, shaded side by side on one v–t grid.
export function twoTriangles() {
  const a = RUNS[20], spec = { x: [0, 4.5], y: [0, 11], xLabel: 'time t (s)', yLabel: 'velocity v (m/s)', xDigits: 0, yDigits: 0,
    series: [{ points: [[0, 0], [a.tIn, a.vb]], cls: 'lzn-l-v' }, { points: [[0, V_OUT_SLOW], [T_OUT_SLOW, 0]], cls: 'lzn-l-chord' }],
    polygons: [{ points: [[0, 0], [a.tIn, a.vb], [a.tIn, 0]], cls: 'lzn-p-pos' }, { points: [[0, 0], [0, V_OUT_SLOW], [T_OUT_SLOW, 0]], cls: 'lzn-p-alt' }], hlines: [], vlines: [], marks: [],
    label: 'One v–t grid, both triangles shaded: the inrun’s (a solid line rising to the right) is clearly bigger than the run-out’s (a dashed line falling from the top left). The inrun covers more ground.' };
  return el('figure', { class: 'lzn-fig' }, plot(spec).node, description('Two shaded triangles on one v–t grid. The solid line is the 20 m pole run’s inrun, rising from 0; the dashed line is the slower run’s run-out, falling to 0. The inrun’s triangle is bigger, so it covers more ground.'));
}
// Lesson 3: the 20 m and 25 m starts' speed bars side by side.
export const poleBars = () => el('figure', { class: 'lzn-fig' }, speedBars({ foot: footSpeed(25), lip: lipSpeedFromFoot(footSpeed(25)) }, { foot: footSpeed(20), lip: lipSpeedFromFoot(footSpeed(20)) }),
  el('figcaption', { class: 'ls-small' }, 'Solid bars: the 25 m pole. Dashed bars: the 20 m pole. 5 m higher adds only a little speed.'));
// Lesson 4: the 25 m pole's two displacements and their sum, to scale.
export const poleSum = () => el('figure', { class: 'lzn-fig' }, FIGS['pole-lip']());

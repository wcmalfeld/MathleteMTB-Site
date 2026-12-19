// Frame by Frame: the drawings and the interactives (spec B3, B5). Every
// number shown comes from the model (logic/model.js) through the kit's
// kinematics and vector rules, never from the picture: positions are for
// drawing only, and no graded answer reads a drawn position. The art is the
// lab's own side-on line drawing of a fictional jump line (no photos). Every
// drawing has a "+" arrow for the positive direction, a text description and
// a table of its values; negative values are written with "−", never shown by
// colour alone. Controls work by keyboard (buttons, native sliders, text
// boxes, radio groups; the clip viewers also step with ← → and Shift+← →).
// Controls are built once and only the display redraws, so focus stays put.
// Nothing plays or animates: every tool steps, so reduced motion needs no
// special case. Settings are kept in the lab's progress (getData / setData) so
// the report can show which tools were used. Each tool states its model.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { say } from '../logic/questions.js';
import { G, FPS, DROP, RUN, GATES, TAKEOFF, KNUCKLE, LAND_SLOPE, GLOVE, TOWER, AIR_FRAMES, DROPIN, V_TOP, GROUND, RUN_IN, S_TAKE, T_TAKE, GATE_T, GATE_FRAMES, sAt, FRAME_TABLE,
  STOP, RUNOUT, RUNOUT_WALK, RAMP, RUN_VEC, START_TO_LIP, V_OUT, AIR_T, RANGE, LAND, V_LIP, DV, AIR_GAP, JUMP_LAB, MODEL_LINE, MODEL_NOTE, CREW,
  motion, stoppingDistance, stoppingTime, fallTime, airtime, position, velocity, touchdownOnLine, equationFor, EQUATIONS, vec, add, sub, mag, below, fromPolar, N, Q, R,
  BITE, BITE_V, BITE_T, V_LAND, LAND_DEG, SLOPE_DEG, slopeParts, CLIP02, C2_OUT, C2_LAND, CLIP03, C3_S, C3_OUT, C3_LAND, REACT } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'fbf-notes' }, ts.map(t => el('p', { class: 'ls-small fbf-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small fbf-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table fbf-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
const details = (summary, ...kids) => el('details', { class: 'ms-explain fbf-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const readout = items => el('dl', { class: 'fbf-readout' }, items.map(([k, v]) => el('div', null, el('dt', null, voice(k)), el('dd', { class: 'ms-mono' }, voice(v)))));
const tool = (name, ...kids) => el('div', { class: 'fbf-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'fbf-live', 'aria-live': 'polite' });
const S = x => N(x);                                     // numbers as shown: exact to 2 dp, else 3 s.f., with −
const signed = x => (x > 1e-12 ? '+' : '') + S(x);
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
// A step bar: −24, −1, +1, +24 frames. The region also takes ← → (Shift for 24).
function stepper(label, onStep) {
  const b = (t, d, a) => button(t, () => onStep(d), 'ls-btn--quiet fbf-step', { 'aria-label': a });
  return el('div', { class: 'fbf-steps', role: 'group', 'aria-label': label }, b('−24', -24, 'Back 24 frames'), b('−1', -1, 'Back one frame'), b('+1', 1, 'Forward one frame'), b('+24', 24, 'Forward 24 frames'));
}
const arrowKeys = (node, onStep) => node.addEventListener('keydown', e => {
  if (e.target.closest('input, select, textarea')) return;
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault(); onStep((e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 24 : 1));
});
const toggle = (label, on, onChange) => { const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(on); }, 'ls-btn--quiet fbf-toggle', { 'aria-pressed': String(!!on) }); return b; };
// An SVG arrow from (x1, y1) to (x2, y2) in screen units, with a drawn head.
function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'fbf-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
// A "+" direction arrow with its label.
const plusArrow = (x, y, dir = 'right', text = '+ forward') => svg('g', { class: 'fbf-plus' },
  dir === 'right' ? arrow(x, y, x + 46, y, 'fbf-arrow--plus', 8) : dir === 'up' ? arrow(x, y, x, y - 40, 'fbf-arrow--plus', 8) : arrow(x, y, x - 46, y, 'fbf-arrow--plus', 8),
  svg('text', { x: dir === 'up' ? x + 8 : x, y: dir === 'up' ? y - 26 : y - 8, class: 'fbf-svg-small' }, text));
const view = (x0, x1, y0, y1, W, H, pad = 24) => { const sx = (W - 2 * pad) / (x1 - x0), sy = (H - 2 * pad) / (y1 - y0), s = Math.min(sx, sy); return { X: x => pad + (x - x0) * s, Y: y => H - pad - (y - y0) * s, s, W, H }; };

// ---------------------------------------------------------------- the jump line (side-on line art, metres; for drawing only)
// The ramp drops 3 m for every 4 m across (A5); the run-in is level; a short lip; the tabletop's deck at lip height to the
// knuckle, then the landing slope (down 1 m for every 2 m); the run-out with its brake marker; the camera tower and the
// 1.0 m marker board. x across from the top of the drop-in, y up from the run-in.
const LIP_X = RAMP.x + RUN_IN, LIP_Y = 0.45, LAND_END = LIP_X + KNUCKLE + 5, RUNOUT_Y = LIP_Y + LAND_SLOPE * 5;
export function lineArt(o = {}) {
  const V = view(-1, LAND_END + 9, RUNOUT_Y - 0.5, -RAMP.y + 1.6, 760, 250, 18), X = V.X, Y = V.Y;
  const ground = [[0, -RAMP.y], [RAMP.x, 0], [LIP_X - 0.8, 0], [LIP_X, LIP_Y], [LIP_X + KNUCKLE, LIP_Y], [LIP_X + KNUCKLE + 5, RUNOUT_Y], [LAND_END + 9, RUNOUT_Y]];
  const kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'fbf-bg' }),
    svg('polyline', { points: ground.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'fbf-ground' }),
    svg('rect', { x: X(-1), y: Y(-RAMP.y), width: X(0.4) - X(-1), height: Y(RUNOUT_Y - 0.5) - Y(-RAMP.y), class: 'fbf-deck' }),
    svg('text', { x: X(0.2), y: Y(-RAMP.y) - 6, class: 'fbf-svg-small' }, 'start deck')];
  // gates on the run-in, 3 m apart
  const g1 = RAMP.x + 3, g2 = g1 + GATES.d;
  for (const g of [g1, g2]) kids.push(svg('line', { x1: X(g), y1: Y(0), x2: X(g), y2: Y(1.4), class: 'fbf-gate' }));
  kids.push(svg('text', { x: X((g1 + g2) / 2), y: Y(0) + 16, class: 'fbf-svg-small fbf-mid' }, `gates ${S(GATES.d)} m`));   // under the run-in, clear of the board's label
  kids.push(svg('text', { x: X(LIP_X), y: Y(LIP_Y) + 16, class: 'fbf-svg-small fbf-mid' }, 'lip'), svg('text', { x: X(LIP_X + KNUCKLE), y: Y(LIP_Y) - 6, class: 'fbf-svg-small fbf-mid' }, 'knuckle'));
  // brake marker on the run-out
  const bm = LAND_END + 1;
  kids.push(svg('line', { x1: X(bm), y1: Y(RUNOUT_Y), x2: X(bm), y2: Y(RUNOUT_Y + 1), class: 'fbf-gate' }), svg('text', { x: X(bm) + 4, y: Y(RUNOUT_Y + 1.1), class: 'fbf-svg-small' }, 'brake marker'));
  // camera tower (4.9 m) and the 1.0 m marker board
  const tx = RAMP.x + 6.5;
  kids.push(svg('rect', { x: X(tx), y: Y(TOWER), width: X(tx + 0.7) - X(tx), height: Y(0) - Y(TOWER), class: 'fbf-tower' }), svg('text', { x: X(tx + 0.9), y: Y(TOWER) + 10, class: 'fbf-svg-small' }, `camera tower ${S(TOWER)} m`));
  kids.push(svg('rect', { x: X(LIP_X - 3), y: Y(1), width: 6, height: Y(0) - Y(1), class: 'fbf-board' }), svg('text', { x: X(LIP_X - 3) - 4, y: Y(1) - 4, class: 'fbf-svg-small fbf-end' }, '1.0 m board'));
  // the jump's path (dashed), from the model: lip to touchdown
  const pts = []; for (let k = 0; k <= 40; k++) { const t = LAND.t * k / 40, p = position(V_OUT.vx, V_OUT.vy, t); pts.push(`${X(LIP_X + p.x)},${Y(LIP_Y + p.y)}`); }
  kids.push(svg('polyline', { points: pts.join(' '), class: 'fbf-path' }));
  if (o.rider) { const [rx, ry] = o.rider; kids.push(riderGlyph(X(rx), Y(ry))); }
  kids.push(plusArrow(X(LAND_END - 1), Y(-RAMP.y) + 6, 'right', '+ direction of travel'));   // far enough left that its label fits
  return svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'fbf-draw fbf-draw--line', role: 'img', 'aria-label': say(o.label || `${CREW.park}’s jump line, side on: the drop-in ramp from the start deck, the level run-in with two timing gates ${S(GATES.d)} m apart, the lip, the tabletop’s deck to the knuckle, the landing slope, and the run-out with its brake marker. The camera tower (${S(TOWER)} m) and a 1.0 m marker board stand beside the run-in. A dashed line shows the jump’s path. Positive is the direction of travel.`) }, kids);
}
const riderGlyph = (x, y) => svg('g', { class: 'fbf-rider' }, svg('circle', { cx: x - 7, cy: y - 5, r: 5 }), svg('circle', { cx: x + 7, cy: y - 5, r: 5 }), svg('line', { x1: x - 7, y1: y - 5, x2: x + 7, y2: y - 5 }), svg('circle', { cx: x, cy: y - 16, r: 4, class: 'fbf-rider-dot' }));

// ---------------------------------------------------------------- frame tables and the clip's own graphs (question figures)
export const frameTable = () => table(['Time t (s)', 'Frame', 'Position s (m)'], FRAME_TABLE.map(r => [S(r.t), String(r.frame), String(R(r.s, 4))]), `${CREW.clip}, the drop-in: every 0.1 s on screen; these are the samples used here. s is measured along the path from the top, positive forward.`);
const sample = (M, T, dt = 0.05) => { const out = []; for (let t = 0; t <= T + 1e-9; t += dt) out.push([R(t, 4), M.at(t)]); return out; };
// x–t, v–t and a–t of a motion (M from kinematics.motion), with optional cursor, tangent, chord and shading.
export function motionPlots(M, o = {}) {
  const T = M.T, pts = sample(M, T), xs = pts.map(p => p[1].x), vs = pts.map(p => p[1].v), as = M.segments.map(s => s.a);
  const lo = (a, pad) => Math.min(0, ...a) - pad, hi = (a, pad) => Math.max(...a) + pad;
  const cur = o.cursor !== undefined ? [{ x: o.cursor, cls: 'fbf-cursor', label: `t = ${S(o.cursor)} s` }] : [];
  const xt = { x: [0, T], y: [lo(xs, 0), hi(xs, 1)], xLabel: 'time t (s)', yLabel: 'position x (m)', series: [{ points: pts.map(([t, s]) => [t, s.x]), cls: 'fbf-l-x' }], vlines: cur, marks: [], label: o.labelX || 'Position–time graph' };
  if (o.tangent !== undefined) { const p = M.at(o.tangent), span = T / 4; xt.series.push({ points: [[o.tangent - span, p.x - p.v * span], [o.tangent + span, p.x + p.v * span]], cls: 'fbf-l-tan' }); xt.marks.push({ x: o.tangent, y: p.x, cls: 'fbf-m-tan', r: 5 }); }
  if (o.chord) { const [a, b] = o.chord; xt.series.push({ points: [[a, M.at(a).x], [b, M.at(b).x]], cls: 'fbf-l-chord' }); xt.marks.push({ x: a, y: M.at(a).x, r: 5, cls: 'fbf-m-chord' }, { x: b, y: M.at(b).x, r: 5, cls: 'fbf-m-chord' }); }
  const vt = { x: [0, T], y: [lo(vs, 0.5), hi(vs, 1)], xLabel: 'time t (s)', yLabel: 'velocity v (m/s)', series: [{ points: pts.map(([t, s]) => [t, s.v]), cls: 'fbf-l-v' }], vlines: cur, hlines: [{ y: 0, cls: 'fbf-zero' }], polygons: [], label: o.labelV || 'Velocity–time graph' };
  if (o.shade) { for (const piece of areaPieces(M, ...o.shade)) vt.polygons.push({ points: piece.poly, cls: piece.area < 0 ? 'fbf-p-neg' : 'fbf-p-pos' }); }
  // a–t: steps, drawn segment by segment
  const at = { x: [0, T], y: [Math.min(0, ...as) - 0.5, Math.max(0, ...as) + 0.5], xLabel: 'time t (s)', yLabel: 'acceleration a (m/s²)', series: M.segments.map(s => ({ points: [[s.t0, s.a], [s.t1, s.a]], cls: 'fbf-l-a' })), vlines: cur, hlines: [{ y: 0, cls: 'fbf-zero' }], label: o.labelA || 'Acceleration–time graph' };
  return { xt, vt, at };
}
// The area under v–t between two times, split at the segment boundaries and the axis, each piece with its own area.
export function areaPieces(M, a, b) {
  const [t0, t1] = [Math.min(a, b), Math.max(a, b)], cuts = [t0, ...M.segments.flatMap(s => [s.t0, s.t1]).filter(t => t > t0 && t < t1), t1].sort((x, y) => x - y), out = [];
  for (let i = 0; i + 1 < cuts.length; i++) {
    const p = cuts[i], q = cuts[i + 1]; if (q - p < 1e-9) continue;
    const vp = M.at(p + 1e-9).v, vq = M.at(q - 1e-9).v, ap = M.at(p).x, aq = M.at(q).x;
    const shape = Math.abs(vp - vq) < 1e-9 ? 'rectangle' : Math.abs(vp) < 1e-9 || Math.abs(vq) < 1e-9 ? 'triangle' : 'trapezoid';
    out.push({ from: p, to: q, area: aq - ap, shape, poly: [[p, 0], [p, vp], [q, vq], [q, 0]] });
  }
  return out;
}
const plotFig = (spec, desc) => el('figure', { class: 'fbf-fig' }, plot(spec).node, desc ? description(desc) : null);
const groundDesc = `The ground run: from rest the rider speeds up at ${S(DROP.a)} m/s² for ${S(DROP.t)} s (the drop-in) to ${S(V_TOP)} m/s, then holds ${S(V_TOP)} m/s for ${S(RUN.t)} s (the run-in), reaching the lip at ${S(S_TAKE)} m after ${S(T_TAKE)} s.`;
const runoutDesc = `The run-out: from ${S(V_TOP)} m/s the rider brakes at ${S(STOP.a)} m/s² and stops after ${S(STOP.t)} s and ${S(STOP.dx)} m.`;
const groundTable = () => details('Show the values as a table', table(['t (s)', 'x (m)', 'v (m/s)', 'a (m/s²)'], [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(t => { const p = GROUND.at(t); return [S(t), String(R(p.x, 4)), S(p.v), S(p.a)]; }), 'The ground run (a at 3.0 s is the run-in’s: 0)'));
export const FIGS = {
  frames: () => frameTable(),
  xt: () => el('div', null, plotFig(motionPlots(GROUND).xt, groundDesc + ' The x–t graph curves upward to 3.0 s, then is a straight line.'), groundTable()),
  'xt-tangent': () => el('div', null, plotFig(motionPlots(GROUND, { tangent: 2 }).xt, groundDesc + ' A tangent touches the curve at 2.0 s.'), groundTable()),
  vt: () => el('div', null, plotFig(motionPlots(GROUND).vt, groundDesc + ' The v–t graph rises in a straight line to 7.5 m/s at 3.0 s, then is level.'), groundTable()),
  'vt-runout': () => plotFig(motionPlots(RUNOUT).vt, runoutDesc + ' The v–t graph falls in a straight line to 0.'),
  'vt-sheet': def => { const { v, t1, t2 } = def.sheetVals; const M = motion([{ dur: t1, a: v / t1 }, { dur: t2, a: 0 }]); return plotFig(motionPlots(M).vt, `From rest to ${S(v)} m/s in ${S(t1)} s, then level until ${S(t1 + t2)} s.`); },
  picker: () => table(['Equation', 'Leaves out'], EQUATIONS.map(e => [e.text, ({ dx: 'Δx', v0: 'v₀', v: 'v', a: 'a', t: 't' })[e.leaves]]), 'The four constant-acceleration equations'),
  brake: () => brakeBars(V_TOP, -STOP.a),
  drop: () => dropTable(GLOVE.h),
  ramp: () => vectorSvg([{ v: RAMP, label: 'drop-in', legs: true }], { label: `The drop-in as an arrow: ${S(DROPIN.dx)} m down a ramp that drops 3 m for every 4 m across, with dashed legs ${S(RAMP.x)} m across and ${S(-RAMP.y)} m down.` }),
  sum: () => vectorSvg([{ v: RAMP, label: 'drop-in', legs: true }, { v: RUN_VEC, label: 'run-in', from: RAMP }, { v: START_TO_LIP, label: 'start to lip', cls: 'fbf-arrow--sum' }], { label: `Tip to tail: the drop-in (${S(RAMP.x)}, ${S(RAMP.y)}) m, then the run-in (${S(RUN_VEC.x)}, 0) m. The sum runs from the start to the lip: (${S(START_TO_LIP.x)}, ${S(START_TO_LIP.y)}) m.` }),
  dv: () => vectorSvg([{ v: vec(V_OUT.vx, V_OUT.vy), label: 'takeoff', legs: true }, { v: V_LIP, label: 'at lip height', legs: true }, { v: DV, label: 'change Δv', cls: 'fbf-arrow--sum', from: vec(V_OUT.vx, V_OUT.vy) }], { label: `The takeoff velocity (${S(V_OUT.vx)}, ${S(V_OUT.vy)}) m/s and the velocity at lip height (${S(V_LIP.x)}, ${S(V_LIP.y)}) m/s, both ${S(mag(V_LIP))} m/s. The change, drawn from the takeoff arrow’s tip to the other’s, is (0, ${S(DV.y)}) m/s: straight down.` }),
  air: () => airTable(clipJump()),
  landing: () => el('div', null, airSvg(clipJump(), Math.round(LAND.t * FPS), { strobe: true }), airTable(clipJump())),
  // Engineer level (spec addendum 1)
  bite: () => { const T = BITE_T + 0.25; return plotFig({ x: [0, T], y: [-BITE.a - 1, 1], xLabel: 'time t (s)', yLabel: 'acceleration a (m/s²)',
    series: [{ points: [[0, 0], [BITE.t, -BITE.a], [BITE_T, -BITE.a], [BITE_T, 0], [T, 0]], cls: 'fbf-l-a' }], hlines: [{ y: 0, cls: 'fbf-zero' }], vlines: [], marks: [], polygons: [],
    label: 'a–t graph of a stop where the brakes take time to bite' },
    `From ${S(V_TOP)} m/s: the acceleration falls in a straight line from 0 to −${S(BITE.a)} m/s² over the first ${S(BITE.t)} s, then stays at −${S(BITE.a)} m/s² until the rider stops.`); },
  slope: () => { const P = slopeParts(V_LAND), k = Math.hypot(1, LAND_SLOPE), along = vec(P.along / k, P.along * LAND_SLOPE / k);
    return vectorSvg([{ v: V_LAND, label: 'touchdown velocity' }, { v: along, label: 'along the slope', cls: 'fbf-arrow--sum' }, { v: sub(V_LAND, along), from: along, label: 'into the slope', cls: 'fbf-arrow--sum' }],
      { label: `The touchdown velocity, ${S(mag(V_LAND))} m/s at ${S(LAND_DEG)}° below horizontal, drawn with the landing slope’s own axes: one part along the slope (${S(SLOPE_DEG)}° below horizontal) and one part into it, at right angles to the slope.` }); },
  clip02: () => airSvg(otherJump(`Clip 02’s ${CLIP02.deg}° lip and the same landing`, C2_OUT, C2_LAND), 0),
  clip03: () => el('div', null, airSvg(otherJump(`Clip 03’s ${CLIP03.deg}° side lip and the same landing`, C3_OUT, C3_LAND), 0),
    table(['Frame', 't (s)', 's (m)'], [[0, 0], ...CLIP03.frames.map((f, i) => [f, C3_S[i]])].map(([f, x]) => [String(f), S(R(f / FPS, 2)), S(x)]),
      `Clip 03’s drop-in from rest (fictional, ${FPS} frames per second). The drop-in lasts ${S(CLIP03.t)} s; the lip is ${CLIP03.deg}° above horizontal; knuckle ${S(KNUCKLE)} m out, landing 1 m down for every 2 m across; run-out ${S(CLIP03.roll)} m/s, ${S(REACT)} s reaction (a classroom number for this lab), brakes ${S(CLIP03.brake)} m/s².`))
};

// ================================================================ Lesson 1: the frame scrubber
const CLIPS = {
  dropin: { name: 'Drop-in', M: GROUND, f0: 0, f1: Math.round(DROP.t * FPS), zero: 'the top of the drop-in', gates: null },
  runin: { name: 'Run-in with gates', M: GROUND, f0: Math.round(DROP.t * FPS), f1: Math.round(T_TAKE * FPS), zero: 'the top of the drop-in', gates: [DROPIN.dx + 3, DROPIN.dx + 3 + GATES.d] },
  runout: { name: 'Run-out and walk back', M: RUNOUT_WALK, f0: 0, f1: Math.round(RUNOUT_WALK.T * FPS), zero: 'the brake marker', gates: null }
};
export function frameScrubber(ctx) {
  const st = recall(ctx, 'scrub', { clip: 'dropin', frame: 480, a: null, b: null, k: 24, flip: 1 });
  const out = el('div', { class: 'fbf-view' }), msg = live();
  const C = () => CLIPS[st.clip] || CLIPS.dropin;
  const clamp = f => Math.min(C().f1, Math.max(C().f0, f));
  const sOf = f => st.flip * C().M.at(f / FPS).x, vOf = f => st.flip * C().M.at(f / FPS).v;
  const save = () => remember(ctx, 'scrub', st);
  function draw() {
    const c = C(), f = st.frame, t = f / FPS, s = sOf(f), k = st.k, lo = clamp(f - k), hi = clamp(f + k);
    const avg = hi > lo ? (sOf(hi) - sOf(lo)) / ((hi - lo) / FPS) : null;
    const strip = clipStrip(c, f, st);
    const marks = st.a !== null && st.b !== null ? (() => { const ds = sOf(st.b) - sOf(st.a), dt = (st.b - st.a) / FPS; return [['Mark A', `frame ${st.a}: s = ${S(R(sOf(st.a), 4))} m`], ['Mark B', `frame ${st.b}: s = ${S(R(sOf(st.b), 4))} m`], ['Δs, Δt', `${signed(R(ds, 4))} m in ${S(R(dt, 4))} s`], ['Average velocity A → B', dt ? `${signed(R(ds / dt, 3))} m/s` : '—']]; })()
      : [['Marks', st.a === null ? 'Press “Mark A”, step, then “Mark B”.' : `A at frame ${st.a}: now step and press “Mark B”.`]];
    put(out, strip,
      readout([['Frame', String(f)], ['Time t = frame ÷ 240', `${S(R(t, 4))} s`], ['Position s', `${signed(R(s, 4))} m`], ['Positive direction', st.flip > 0 ? 'forward (down the line)' : 'backward (up the line)']]),
      readout([[`Average over frames ${lo}–${hi} (±${k})`, avg === null ? '—' : `${signed(R(avg, 3))} m/s`], ...marks]),
      details('What the model says the velocity is at this frame', el('p', { class: 'ls-p' }, voice(`v = ${signed(R(vOf(f), 3))} m/s. Shrink the interval: on a stretch with constant acceleration, the centred average equals it.`))));
    msg.textContent = `Frame ${f}, ${S(R(t, 3))} seconds, s ${R(s, 3)} metres.`;
    save();
  }
  const step = d => { st.frame = clamp(st.frame + d); draw(); };
  const clipPick = segs('Clip section', Object.entries(CLIPS).map(([v, c]) => ({ label: c.name, value: v })), st.clip, v => { st.clip = v; st.frame = Math.round((CLIPS[v].f0 + CLIPS[v].f1) / 2); st.a = st.b = null; draw(); });
  const kPick = segs('Interval around the frame', [24, 12, 6].map(k => ({ label: `±${k} frames`, value: k })), st.k, v => { st.k = v; draw(); });
  const flip = toggle('Flip positive direction', st.flip < 0, on => { st.flip = on ? -1 : 1; draw(); });
  const node = tool('Frame scrubber',
    el('div', { class: 'fbf-ctl-row' }, clipPick),
    el('div', { class: 'fbf-ctl-row', tabindex: '0', 'aria-label': 'Clip viewer: use the left and right arrow keys to step one frame, with Shift for 24' }, stepper('Step through the clip', step),
      button('Mark A', () => { st.a = st.frame; st.b = null; draw(); }, 'ls-btn--quiet'), button('Mark B', () => { if (st.a === null) st.a = C().f0; st.b = st.frame; draw(); }, 'ls-btn--quiet'), flip),
    el('div', { class: 'fbf-ctl-row' }, kPick), out, msg, modelLine(), notes(MODEL_NOTE));
  arrowKeys(node, step);
  draw();
  return node;
}
// The clip strip: the measuring line for this section, the rider's dot, the gates and the marks.
function clipStrip(c, f, st) {
  const M = c.M, smin = Math.min(...[c.f0, c.f1].map(x => M.at(x / FPS).x), ...(c.M === RUNOUT_WALK ? [M.at(STOP.t).x] : [])), smax = Math.max(M.at(c.f0 / FPS).x, M.at(c.f1 / FPS).x, M.at(STOP.t).x * (c.M === RUNOUT_WALK ? 1 : 0));
  const W = 700, H = 110, pad = 40, X = s => pad + (s - smin) / ((smax - smin) || 1) * (W - 2 * pad), y = 62, s = M.at(f / FPS).x;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'fbf-bg' }), svg('line', { x1: X(smin), y1: y, x2: X(smax), y2: y, class: 'fbf-track' })];
  const tick = (sv, lab, cls) => kids.push(svg('line', { x1: X(sv), y1: y - 8, x2: X(sv), y2: y + 8, class: cls || 'fbf-tick' }), svg('text', { x: X(sv), y: y + 24, class: 'fbf-svg-small fbf-mid' }, lab));
  tick(smin, `${S(R(st.flip * smin, 2))} m`); tick(smax, `${S(R(st.flip * smax, 2))} m`);
  if (c.gates) c.gates.forEach((g, i) => tick(g, `gate ${i + 1}`, 'fbf-gate'));
  for (const [m, lab] of [[st.a, 'A'], [st.b, 'B']]) if (m !== null && m >= c.f0 && m <= c.f1) { const ms = M.at(m / FPS).x; kids.push(svg('text', { x: X(ms), y: y - 14, class: 'fbf-svg-label fbf-mid' }, lab)); }
  kids.push(riderGlyph(X(s), y), plusArrow(st.flip > 0 ? W - 120 : W - 60, 20, st.flip > 0 ? 'right' : 'left', st.flip > 0 ? '+ forward' : '+ backward'));
  kids.push(svg('text', { x: 12, y: 20, class: 'fbf-svg-small' }, `frame ${f} · ${S(R(f / FPS, 3))} s`));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'fbf-draw fbf-draw--strip', role: 'img', 'aria-label': say(`${c.name}: the rider at s = ${R(st.flip * s, 3)} m on the measuring line, measured from ${c.zero}, at frame ${f}.`) }, kids);
}

// ================================================================ Lesson 2: the graph bench
const RUNS = {
  ground: { name: `Drop-in and run-in (0–${S(T_TAKE)} s)`, M: GROUND, desc: groundDesc },
  runout: { name: `Run-out (0–${S(STOP.t)} s)`, M: RUNOUT, desc: runoutDesc },
  walk: { name: `Run-out and walk back (0–${S(RUNOUT_WALK.T)} s)`, M: RUNOUT_WALK, desc: runoutDesc + ` Then the rider walks the bike ${S(RUNOUT_WALK.at(STOP.t).x - RUNOUT_WALK.at(RUNOUT_WALK.T).x)} m back at ${S(RUNOUT_WALK.at(RUNOUT_WALK.T).v)} m/s for ${S(RUNOUT_WALK.T - STOP.t)} s: the velocity is negative.` }
};
export function graphBench(ctx) {
  const st = recall(ctx, 'bench', { run: 'ground', t: 2, show: 'tangent', a: 1, b: 2 });
  const out = el('div', { class: 'fbf-view' }), msg = live();
  const Rn = () => RUNS[st.run] || RUNS.ground;
  const sliders = {};
  function draw() {
    const { M } = Rn(), T = M.T, t = Math.min(st.t, T), a = Math.min(st.a, T), b = Math.min(st.b, T), p = M.at(t);
    const P = motionPlots(M, { cursor: t, tangent: st.show === 'tangent' ? t : undefined, chord: st.show === 'chord' ? [a, b] : undefined, shade: st.show === 'area' ? [a, b] : undefined });
    const info = [['At the cursor', `t = ${S(t)} s: x = ${S(R(p.x, 3))} m, v = ${signed(R(p.v, 3))} m/s, a = ${signed(p.a)} m/s²`]];
    if (st.show === 'tangent') info.push(['Tangent’s slope (x–t)', `${signed(R(p.v, 3))} m/s: the velocity at ${S(t)} s`]);
    if (st.show === 'chord') info.push(['Chord’s slope (x–t)', b !== a ? `(${S(R(M.at(b).x, 3))} − ${S(R(M.at(a).x, 3))}) ÷ (${S(b)} − ${S(a)}) = ${signed(R((M.at(b).x - M.at(a).x) / (b - a), 3))} m/s: the average velocity` : 'Pick two different times.']);
    if (st.show === 'area') { const pcs = areaPieces(M, a, b); pcs.forEach((pc, i) => info.push([`Piece ${i + 1} (${pc.shape}, ${S(pc.from)}–${S(pc.to)} s)`, `${signed(R(pc.area, 3))} m`])); info.push(['Total area = displacement', `${signed(R(pcs.reduce((s, pc) => s + pc.area, 0), 3))} m`]); }
    put(out, el('div', { class: 'fbf-stack' }, plot(P.xt).node, plot(P.vt).node, plot(P.at).node), readout(info), description(Rn().desc),
      details('Show the values as a table', table(['t (s)', 'x (m)', 'v (m/s)', 'a (m/s²)'], Array.from({ length: Math.round(T / 0.5) + 1 }, (_, i) => i * 0.5).map(tt => { const q = M.at(tt); return [S(tt), String(R(q.x, 4)), S(R(q.v, 3)), S(q.a)]; }))));
    msg.textContent = `t ${S(t)} seconds: x ${R(p.x, 2)} metres, v ${R(p.v, 2)} metres per second.`;
    remember(ctx, 'bench', st);
  }
  const mk = (key, label) => (sliders[key] = slider({ label, min: 0, max: Rn().M.T, step: 0.1, value: Math.min(st[key], Rn().M.T), unit: 's', onInput: v => { st[key] = v; draw(); } }));
  const runPick = segs('Which stretch', Object.entries(RUNS).map(([v, r]) => ({ label: r.name, value: v })), st.run, v => {
    st.run = v; const T = RUNS[v].M.T; for (const k of ['t', 'a', 'b']) { st[k] = Math.min(st[k], T); sliders[k].input.max = T; sliders[k].set(st[k]); } draw(); });
  const showPick = segs('Show', [{ label: 'Tangent', value: 'tangent' }, { label: 'Chord', value: 'chord' }, { label: 'Shade area', value: 'area' }], st.show, v => { st.show = v; draw(); });
  const node = tool('Graph bench', el('div', { class: 'fbf-ctl-row' }, runPick), el('div', { class: 'fbf-ctl-row' }, showPick),
    el('div', { class: 'fbf-ctl-grid' }, mk('t', 'Time cursor').node, mk('a', 'First time (chord, area)').node, mk('b', 'Second time (chord, area)').node), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 3: the braking bench, the drop and the equation picker
// A slider with a typed box beside it (both keep each other in step).
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input fbf-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  box.addEventListener('change', () => { const v = Math.min(o.max, Math.max(o.min, Math.round(Number(String(box.value).replace('−', '-')) / o.step) * o.step)); if (isFinite(v)) { s.set(v); box.value = String(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'fbf-sliderbox' }, s.node, box), set: v => { s.set(v); box.value = String(v); } };
}
export function brakeBars(v, a) {
  const d = stoppingDistance(v, a), d2 = stoppingDistance(2 * v, a), W = 700, H = 120, pad = 20, X = x => pad + x / d2 * (W - 2 * pad - 120);
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'fbf-draw fbf-draw--bars', role: 'img', 'aria-label': say(`Stopping distance from ${S(v)} m/s at ${S(a)} m/s²: ${S(R(d, 3))} m. The ghost bar, for double the speed (${S(2 * v)} m/s): ${S(R(d2, 3))} m, four times as far.`) },
    svg('rect', { x: 0, y: 0, width: W, height: H, class: 'fbf-bg' }),
    svg('rect', { x: X(0), y: 24, width: X(d) - X(0), height: 26, class: 'fbf-bar' }), svg('text', { x: X(d) + 6, y: 42, class: 'fbf-svg-label' }, `${S(R(d, 3))} m at ${S(v)} m/s`),
    svg('rect', { x: X(0), y: 66, width: X(d2) - X(0), height: 26, class: 'fbf-bar fbf-bar--ghost' }), svg('text', { x: Math.min(X(d2) + 6, W - 116), y: 84, class: 'fbf-svg-label' }, `${S(R(d2, 3))} m at ${S(2 * v)} m/s`),
    plusArrow(pad, 108, 'right', '+ forward'));
}
export function brakingBench(ctx) {
  const st = recall(ctx, 'brake', { v: V_TOP, a: -STOP.a });
  const out = el('div', { class: 'fbf-view' }), msg = live();
  let V, A;
  function draw() {
    const d = stoppingDistance(st.v, st.a), t = stoppingTime(st.v, st.a), M = motion([{ dur: t, a: -st.a }], { v0: st.v });
    const vt = motionPlots(M, { shade: [0, t] }).vt; vt.label = `The braking as v–t: a triangle from ${S(st.v)} m/s down to 0 in ${S(R(t, 3))} s; its area is ${S(R(d, 3))} m.`;
    put(out, brakeBars(st.v, st.a), readout([['Stopping distance d = v² ÷ 2a', `${S(st.v)}² ÷ (2 × ${S(st.a)}) = ${S(R(d, 3))} m`], ['Time to stop t = v ÷ a', `${S(R(t, 3))} s`], ['Double the speed', `${S(R(4 * d, 3))} m (× 4)`]]), el('figure', { class: 'fbf-fig' }, plot(vt).node));
    msg.textContent = `${S(st.v)} metres per second at ${S(st.a)}: stops in ${R(d, 2)} metres.`;
    remember(ctx, 'brake', st);
  }
  V = sliderBox({ label: 'Entry speed', min: 2, max: 15, step: 0.5, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  A = sliderBox({ label: 'Deceleration', min: 1, max: 6, step: 0.25, value: st.a, unit: 'm/s²', onInput: v => { st.a = v; draw(); } });
  const preset = (label, v, a) => button(label, () => { st.v = v; st.a = a; V.set(v); A.set(a); draw(); }, 'ls-btn--quiet');
  const node = tool('Braking bench', el('div', { class: 'fbf-ctl-row' }, preset(`${CREW.clip} (${S(V_TOP)} m/s, ${S(-STOP.a)} m/s²)`, V_TOP, -STOP.a), preset(`Its double (${S(2 * V_TOP)} m/s)`, 2 * V_TOP, -STOP.a)),
    el('div', { class: 'fbf-ctl-grid' }, V.node, A.node), out, msg, modelLine());
  draw();
  return node;
}
export function dropTable(h) {
  const T = fallTime(h), rows = []; for (let f = 0; f <= Math.round(T * FPS) + 1e-9; f += 24) { const t = f / FPS, y = 0.5 * G * t * t; rows.push([String(f), S(R(t, 2)), String(R(y, 4)), f ? String(R(y / (0.5 * G * 0.01), 2)) : '0']); }
  return table(['Frame', 't (s)', 'Fallen (m)', '× the first 0.1 s'], rows, `A drop from ${S(h)} m, every 24 frames (0.1 s): the distances fallen grow as 1 : 4 : 9 : 16 …`);
}
const DROPS = { glove: { name: `The glove (${S(GLOVE.h)} m)`, h: GLOVE.h }, tower: { name: `The camera tower (${S(TOWER)} m)`, h: TOWER } };
export function dropTool(ctx) {
  const st = recall(ctx, 'drop', { which: 'glove', frame: 0 });
  const out = el('div', { class: 'fbf-view' }), msg = live();
  const D = () => DROPS[st.which] || DROPS.glove, last = () => Math.round(fallTime(D().h) * FPS);
  function draw() {
    const h = D().h, f = Math.min(st.frame, last()), t = f / FPS, fallen = Math.min(h, 0.5 * G * t * t), W = 320, Hh = 260, pad = 26, Y = y => pad + y / h * (Hh - 2 * pad);
    const kids = [svg('rect', { x: 0, y: 0, width: W, height: Hh, class: 'fbf-bg' }), svg('line', { x1: 40, y1: Y(h), x2: W - 20, y2: Y(h), class: 'fbf-ground' }), svg('line', { x1: 40, y1: Y(0), x2: 120, y2: Y(0), class: 'fbf-ground' })];
    for (let g = 0; g <= f; g += 24) { const yy = 0.5 * G * (g / FPS) ** 2; if (yy <= h) kids.push(svg('circle', { cx: 160, cy: Y(yy), r: 4, class: 'fbf-strobe' }), svg('text', { x: 172, y: Y(yy) + 4, class: 'fbf-svg-small' }, `${R(yy, 3)} m`)); }
    kids.push(svg('circle', { cx: 160, cy: Y(fallen), r: 8, class: 'fbf-glove' }), plusArrow(60, Y(h) - 50, 'up', '+ up'));
    put(out, svg('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'fbf-draw fbf-draw--drop', role: 'img', 'aria-label': say(`${D().name}: at frame ${f} (${R(t, 3)} s) it has fallen ${R(fallen, 3)} m; dots mark every 24 frames.`) }, kids),
      readout([['Frame', String(f)], ['Time', `${S(R(t, 4))} s`], ['Fallen ½gt²', `${S(R(fallen, 4))} m`], ['Falling at gt', `${S(R(G * t, 3))} m/s`], ['Lands after', `${last()} frames = ${S(R(fallTime(h), 3))} s`]]), details('Show the distances as a table', dropTable(h)));
    msg.textContent = `Frame ${f}: fallen ${R(fallen, 3)} metres.`;
    remember(ctx, 'drop', st);
  }
  const step = d => { st.frame = Math.min(last(), Math.max(0, st.frame + d)); draw(); };
  const node = tool('Drop', el('div', { class: 'fbf-ctl-row' }, segs('What falls', Object.entries(DROPS).map(([v, x]) => ({ label: x.name, value: v })), st.which, v => { st.which = v; st.frame = 0; draw(); })),
    el('div', { class: 'fbf-ctl-row', tabindex: '0', 'aria-label': 'Drop viewer: use the left and right arrow keys to step one frame, with Shift for 24' }, stepper('Step through the fall', step)), out, msg, modelLine());
  arrowKeys(node, step);
  draw();
  return node;
}
const QN = { dx: 'Δx (displacement)', v0: 'v₀ (starting velocity)', v: 'v (final velocity)', a: 'a (acceleration)', t: 't (time)' };
export function equationPicker(ctx) {
  const st = recall(ctx, 'picker', { known: ['v0', 'v', 'a'], want: 'dx' });
  const out = el('div', { class: 'fbf-view', 'aria-live': 'polite' });
  function draw() {
    const e = equationFor(st.known, st.want);
    put(out, st.known.length !== 3 ? el('p', { class: 'ls-p' }, `Tick exactly three quantities you know (you have ${st.known.length}).`)
      : st.known.includes(st.want) ? el('p', { class: 'ls-p' }, 'You already know the one you want. Pick another.')
      : e ? el('p', { class: 'ls-p fbf-pick' }, 'Use ', el('b', null, voice(e.text)), voice(`: it leaves out ${QN[e.leaves].split(' ')[0]}, the one you don’t know and don’t need.`))
      : el('p', { class: 'ls-p' }, voice('None of the four leaves out v₀. Find v₀ first with v = v₀ + at, then use any of the others.')));
    remember(ctx, 'picker', st);
  }
  const boxes = Object.keys(QN).map(k => { const i = uid('pk'), c = el('input', { type: 'checkbox', id: i, checked: st.known.includes(k) ? 'checked' : null }); c.addEventListener('change', () => { st.known = c.checked ? [...new Set([...st.known, k])] : st.known.filter(x => x !== k); draw(); }); return el('div', { class: 'fbf-check' }, c, el('label', { for: i }, voice(QN[k]))); });
  const want = el('select', { class: 'fbf-select', 'aria-label': 'The quantity you want' }, Object.entries(QN).map(([k, t]) => el('option', { value: k, selected: k === st.want ? 'selected' : null }, t)));
  want.addEventListener('change', () => { st.want = want.value; draw(); });
  const node = tool('Equation picker', el('fieldset', { class: 'fbf-fieldset' }, el('legend', { class: 'ls-small' }, 'What you know (tick three)'), boxes), el('div', { class: 'fbf-field' }, el('label', { class: 'ls-small' }, 'What you want'), want), out);
  draw();
  return node;
}

// ================================================================ Lesson 4: the vector board
// arrows: [{ v, label, legs, from, cls }] in their own units; drawn to a shared scale with + axes.
export function vectorSvg(arrows, o = {}) {
  const pts = [[0, 0]]; for (const a of arrows) { const f = a.from || vec(0, 0); pts.push([f.x, f.y], [f.x + a.v.x, f.y + a.v.y]); }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), V = view(Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1, 640, 300, 34);
  const kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'fbf-bg' }), svg('line', { x1: V.X(Math.min(...xs) - 1), y1: V.Y(0), x2: V.X(Math.max(...xs) + 1), y2: V.Y(0), class: 'fbf-axis' }), svg('line', { x1: V.X(0), y1: V.Y(Math.min(...ys) - 1), x2: V.X(0), y2: V.Y(Math.max(...ys) + 1), class: 'fbf-axis' })];
  for (const a of arrows) {
    const f = a.from || vec(0, 0), x1 = V.X(f.x), y1 = V.Y(f.y), x2 = V.X(f.x + a.v.x), y2 = V.Y(f.y + a.v.y);
    if (a.legs) kids.push(svg('line', { x1, y1, x2, y2: y1, class: 'fbf-leg' }), svg('line', { x1: x2, y1, x2, y2, class: 'fbf-leg' }));
    kids.push(arrow(x1, y1, x2, y2, a.cls || 'fbf-arrow--v'), svg('text', { x: (x1 + x2) / 2 + 6, y: (y1 + y2) / 2 - 6, class: 'fbf-svg-label' }, a.label));
  }
  kids.push(plusArrow(V.W - 90, V.H - 16, 'right', '+ across'), plusArrow(V.W - 24, V.H - 20, 'up', '+ up'));
  return svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'fbf-draw fbf-draw--vec', role: 'img', 'aria-label': say(o.label || arrows.map(a => `${a.label}: (${S(R(a.v.x, 3))}, ${S(R(a.v.y, 3))})`).join('; ')) }, kids);
}
const ARROWS = {
  ramp: { name: 'Drop-in ramp', v: RAMP, unit: 'm' }, run: { name: 'Run-in', v: RUN_VEC, unit: 'm' },
  takeoff: { name: 'Takeoff velocity', v: vec(V_OUT.vx, V_OUT.vy), unit: 'm/s' }, lip: { name: 'Velocity at lip height', v: V_LIP, unit: 'm/s' }
};
export function vectorBoard(ctx) {
  const st = recall(ctx, 'board', { mode: 'one', pick: 'takeoff', custom: null });
  const out = el('div', { class: 'fbf-view' }), msg = live();
  const A = () => (st.custom && st.mode === 'one' ? { name: 'Your arrow', v: vec(st.custom.x, st.custom.y), unit: ARROWS[st.pick].unit } : ARROWS[st.pick] || ARROWS.takeoff);
  const inp = l => el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input fbf-box', 'aria-label': l });
  const I = { m: inp('Magnitude'), d: inp('Angle above horizontal, degrees (negative: below)'), x: inp('Across component'), y: inp('Up component') };
  const num = s => Number(String(s).replace('−', '-').replace(/[^\d.+\-eE]/g, ''));
  const fill = v => { I.m.value = String(R(mag(v), 3)); I.d.value = String(R(-below(v), 2)); I.x.value = String(R(v.x, 3)); I.y.value = String(R(v.y, 3)); };
  const setV = v => { st.custom = { x: v.x, y: v.y }; st.mode = 'one'; modeSeg.querySelectorAll('[role=radio]').forEach(b => b.setAttribute('aria-checked', String(b.textContent === 'One arrow'))); draw(); };
  I.m.addEventListener('change', () => { const m = num(I.m.value), d = num(I.d.value); if (isFinite(m) && isFinite(d)) setV(fromPolar(m, d)); });
  I.d.addEventListener('change', () => { const m = num(I.m.value), d = num(I.d.value); if (isFinite(m) && isFinite(d)) setV(fromPolar(m, d)); });
  I.x.addEventListener('change', () => { const x = num(I.x.value), y = num(I.y.value); if (isFinite(x) && isFinite(y)) setV(vec(x, y)); });
  I.y.addEventListener('change', () => { const x = num(I.x.value), y = num(I.y.value); if (isFinite(x) && isFinite(y)) setV(vec(x, y)); });
  function draw() {
    let drawing, info;
    if (st.mode === 'sum') {
      drawing = FIGS.sum(); info = [['Drop-in', `(${S(RAMP.x)}, ${S(RAMP.y)}) m`], ['Run-in', `(${S(RUN_VEC.x)}, 0) m`], ['Sum, tip to tail', `(${S(START_TO_LIP.x)}, ${S(START_TO_LIP.y)}) m`], ['Its size and direction', `${S(R(mag(START_TO_LIP), 3))} m, ${S(R(below(START_TO_LIP), 2))}° below horizontal`]];
    } else if (st.mode === 'dv') {
      drawing = FIGS.dv(); info = [['Takeoff', `(${S(R(V_OUT.vx, 3))}, ${S(V_OUT.vy)}) m/s`], ['At lip height', `(${S(R(V_LIP.x, 3))}, ${S(R(V_LIP.y, 3))}) m/s`], ['Change Δv = final − initial', `(0, ${S(R(DV.y, 3))}) m/s: ${S(R(mag(DV), 3))} m/s straight down`], ['Both speeds', `${S(R(mag(V_LIP), 3))} m/s`]];
    } else {
      const a = A(); fill(a.v);
      drawing = vectorSvg([{ v: a.v, label: a.name, legs: true }], { label: `${a.name}: ${S(R(mag(a.v), 3))} ${a.unit} at ${S(R(-below(a.v), 2))}° from the horizontal, with dashed legs ${S(R(a.v.x, 3))} across and ${S(R(a.v.y, 3))} up.` });
      info = [['Size', `${S(R(mag(a.v), 3))} ${a.unit}`], ['Direction', `${S(R(Math.abs(below(a.v)), 2))}° ${below(a.v) > 0 ? 'below' : 'above'} horizontal`], ['Across (A cos θ)', `${signed(R(a.v.x, 3))} ${a.unit}`], ['Up (A sin θ)', `${signed(R(a.v.y, 3))} ${a.unit}`]];
    }
    put(out, drawing, readout(info));
    msg.textContent = info.map(([k, v]) => k + ': ' + say(v)).join('. ');
    remember(ctx, 'board', st);
  }
  const modeSeg = segs('Board', [{ label: 'One arrow', value: 'one' }, { label: 'Tip to tail', value: 'sum' }, { label: 'Change in velocity', value: 'dv' }], st.mode, v => { st.mode = v; draw(); });
  const node = tool('Vector board', el('div', { class: 'fbf-ctl-row' }, modeSeg),
    el('div', { class: 'fbf-ctl-row' }, segs('Arrow', Object.entries(ARROWS).map(([v, a]) => ({ label: a.name, value: v })), st.pick, v => { st.pick = v; st.custom = null; st.mode = 'one'; draw(); })),
    el('div', { class: 'fbf-ctl-grid fbf-ctl-grid--4' }, ...[['Magnitude', I.m], ['Angle (°, above +)', I.d], ['Across', I.x], ['Up', I.y]].map(([l, i]) => el('div', { class: 'fbf-field' }, el('span', { class: 'ls-small', 'aria-hidden': 'true' }, l), i))),
    el('p', { class: 'ls-small' }, 'Type a size and angle, or the two components, and press Enter: the other form follows.'), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 5: the air frames and the Jump Lab card
// Another rider on the same landing (Clip 02, Clip 03), drawn at the lip only: the shape, not the answer.
const otherJump = (name, out, land) => ({ name, vx: out.vx, vy: out.vy, land, ground: x => (x <= KNUCKLE ? 0 : LAND_SLOPE * (x - KNUCKLE)), deck: true });
export const clipJump = () => ({ name: `${CREW.clip}’s jump`, vx: V_OUT.vx, vy: V_OUT.vy, land: LAND, ground: x => (x <= KNUCKLE ? 0 : LAND_SLOPE * (x - KNUCKLE)), deck: true });
const rollOff = () => { const vx = 3, t = fallTime(GLOVE.h); return { name: `A roll-off drop (${S(GLOVE.h)} m at ${S(vx)} m/s)`, vx, vy: 0, land: { t, x: vx * t, y: -GLOVE.h }, ground: x => (x <= 0 ? 0 : -GLOVE.h), deck: false }; };
export function airTable(J) {
  const rows = []; for (let f = 0; f <= Math.floor(J.land.t * FPS); f += 24) { const p = position(J.vx, J.vy, f / FPS), v = velocity(J.vx, J.vy, f / FPS); rows.push([String(f), S(R(f / FPS, 2)), S(R(p.x, 2)), S(R(p.y, 3)), S(R(v.y, 2))]); }
  return table(['Frame', 't (s)', 'x (m)', 'y (m)', 'v_y (m/s)'], rows, `${J.name}, every 24 frames from takeoff (x across, y up from the lip). The x column grows by the same amount each time.`);
}
export function airSvg(J, frame, o = {}) {
  const xs = [-0.5, J.land.x + 1.5], top = Math.max(0.3, J.vy * J.vy / (2 * G)) + 0.4, V = view(xs[0] - 0.4, xs[1], Math.min(J.land.y, J.ground(xs[1])) - 0.5, top, 700, 280, 30), X = V.X, Y = V.Y;
  const kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'fbf-bg' })];
  const g = []; for (let k = 0; k <= 60; k++) { const x = xs[0] + (xs[1] - xs[0]) * k / 60; g.push(`${X(x)},${Y(x < 0 ? 0 : J.ground(x))}`); }
  kids.push(svg('polyline', { points: g.join(' '), class: 'fbf-ground' }));
  if (J.deck) kids.push(svg('text', { x: X(KNUCKLE), y: Y(0) - 6, class: 'fbf-svg-small fbf-mid' }, 'knuckle'));
  const f = Math.min(frame, Math.floor(J.land.t * FPS)), t = f / FPS;
  for (let s = 0; s <= f; s += 24) { const p = position(J.vx, J.vy, s / FPS); kids.push(svg('circle', { cx: X(p.x), cy: Y(p.y), r: 4, class: 'fbf-strobe' }));
    if (o.projections) kids.push(svg('line', { x1: X(p.x), y1: Y(p.y), x2: X(p.x), y2: Y(Math.min(J.land.y, J.ground(xs[1])) - 0.5), class: 'fbf-proj' }), svg('circle', { cx: X(p.x), cy: V.H - 8, r: 3, class: 'fbf-proj-dot' }),
      svg('line', { x1: X(p.x), y1: Y(p.y), x2: X(xs[0] - 0.4), y2: Y(p.y), class: 'fbf-proj' }), svg('circle', { cx: 8, cy: Y(p.y), r: 3, class: 'fbf-proj-dot' })); }
  const p = position(J.vx, J.vy, t);
  if (o.velocity) { const v = velocity(J.vx, J.vy, t), k = 0.35 * V.s; kids.push(svg('line', { x1: X(p.x), y1: Y(p.y), x2: X(p.x) + v.x * k, y2: Y(p.y), class: 'fbf-leg' }), svg('line', { x1: X(p.x) + v.x * k, y1: Y(p.y), x2: X(p.x) + v.x * k, y2: Y(p.y) - v.y * k, class: 'fbf-leg' }), arrow(X(p.x), Y(p.y), X(p.x) + v.x * k, Y(p.y) - v.y * k, 'fbf-arrow--v')); }
  kids.push(riderGlyph(X(p.x), Y(p.y) + 4), plusArrow(V.W - 100, 24, 'right', '+ across'), plusArrow(V.W - 22, 60, 'up', '+ up'));
  return svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'fbf-draw fbf-draw--air', role: 'img', 'aria-label': say(`${J.name}, side on, as a strobe: a dot every 24 frames. At frame ${f} (${R(t, 3)} s) the rider is at x = ${R(p.x, 2)} m, y = ${R(p.y, 2)} m. The dots are evenly spaced across and bunch together near the top.`) }, kids);
}
export function airFrames(ctx) {
  const st = recall(ctx, 'air', { which: 'clip', frame: 96, vel: false, proj: true });
  const out = el('div', { class: 'fbf-view' }), msg = live();
  const J = () => (st.which === 'drop' ? rollOff() : clipJump()), last = () => Math.floor(J().land.t * FPS);
  function draw() {
    const j = J(), f = Math.min(st.frame, last()), t = f / FPS, p = position(j.vx, j.vy, t), v = velocity(j.vx, j.vy, t);
    put(out, airSvg(j, f, { velocity: st.vel, projections: st.proj }),
      readout([['Frame', `${f} (t = ${S(R(t, 3))} s)`], ['Position', `x = ${S(R(p.x, 3))} m, y = ${signed(R(p.y, 3))} m`], ['Velocity', `vₓ = ${S(R(v.x, 3))} m/s (never changes), v_y = ${signed(R(v.y, 3))} m/s`], ['Touchdown', `frame ${last()}, ${S(R(j.land.x, 3))} m across, ${S(R(j.land.y, 3))} m`]]),
      details('Show the frames as a table', airTable(j)));
    msg.textContent = `Frame ${f}: x ${R(p.x, 2)} metres, y ${R(p.y, 2)} metres.`;
    remember(ctx, 'air', st);
  }
  const step = d => { st.frame = Math.min(last(), Math.max(0, st.frame + d)); draw(); };
  const node = tool('Air frames', el('div', { class: 'fbf-ctl-row' }, segs('Which jump', [{ label: `${CREW.clip}’s jump`, value: 'clip' }, { label: `Roll-off drop (${S(GLOVE.h)} m, 3 m/s)`, value: 'drop' }], st.which, v => { st.which = v; st.frame = 0; draw(); })),
    el('div', { class: 'fbf-ctl-row', tabindex: '0', 'aria-label': 'Air viewer: use the left and right arrow keys to step one frame, with Shift for 24' }, stepper('Step through the jump', step),
      toggle('Show velocity', st.vel, on => { st.vel = on; draw(); }), toggle('Show projections', st.proj, on => { st.proj = on; draw(); })), out, msg, modelLine(), notes(MODEL_NOTE));
  arrowKeys(node, step);
  draw();
  return node;
}
export function jumpLabCard(ctx) {
  const L = JUMP_LAB, mark = () => remember(ctx, 'jumplab', { opened: true });
  return el('div', { class: 'fbf-jumplab', role: 'group', 'aria-label': 'Check it in the Projectile Motion Lab' },
    el('p', { class: 'ls-kicker' }, `${CREW.clip}’s jump in the Projectile Motion Lab`),
    el('dl', { class: 'fbf-readout' }, [['Units', L.units], ['Takeoff speed', `${S(L.kmh)} km/h (= ${S(TAKEOFF.speed)} m/s)`], ['Launch angle', `${L.deg}°`], ['Takeoff elevation', `${L.takeoffElev} m`], ['Landing elevation', `${S(L.landings[0])} m, then ${S(L.landings[1])} m`]]
      .map(([k, v]) => el('div', null, el('dt', null, k), el('dd', { class: 'ms-mono' }, voice(v))))),
    el('p', { class: 'ls-small' }, 'The Projectile Motion Lab reports the “horizontal distance to touchdown”. Write down both readings for your Unit 2 Report.'),
    el('p', null, el('a', { class: 'ls-btn ls-btn--primary', href: L.href, target: '_blank', rel: 'noopener', onclick: mark }, 'Check it in the Projectile Motion Lab', el('span', { class: 'ls-sr' }, ' (opens in a new tab)'), el('span', { 'aria-hidden': 'true' }, ' (opens in a new tab) ↗'))));
}

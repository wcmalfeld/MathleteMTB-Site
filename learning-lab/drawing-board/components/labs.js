// Drawing Board: the side-view drawing and the interactives (spec B3). Every
// number shown is computed from the model (logic/model.js), never typed in,
// and the drawing never decides a result: positions come from layout(),
// which uses trigonometry to RENDER only. Controls work by keyboard (arrow
// keys in the drawing, radio groups, native sliders) and by tap; the drawing
// comes with a text description and an angle table. Settings are kept in the
// lab's progress (getData / setData) so the report can show what was used.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { P1, M0, AT_B, FIGURES, LINES, layout, transversalAngles, pairName, pairRule, supplement, complement, angleKind, S } from '../logic/model.js';

export const tiles = items => el('div', { class: 'db-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'db-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'db-tile-k' }, k), el('p', { class: 'db-tile-v' }, v))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table db-table' }, caption ? el('caption', { class: 'ls-small' }, caption) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, c) : el('th', { scope: 'row' }, c)))))));

// ---------------------------------------------------------------- the drawing
const X0 = -820, X1 = 1260, Y1 = 860, Y0 = -490;          // viewBox in millimetres (y flipped)
const X = x => x - X0, Y = y => Y1 - y;
const rad = d => d * Math.PI / 180;
const dirOf = deg => [Math.cos(rad(deg)), Math.sin(rad(deg))];
const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
const ln = (a, b, cls, extra) => svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: cls, ...(extra || {}) });
const tx = (p, t, cls, dx = 0, dy = 0) => svg('text', { x: X(p[0]) + dx, y: Y(p[1]) + dy, class: cls }, t);
// Where each point's letter sits (offset in drawing units).
const LABEL_AT = { R: [-34, 48], B: [-8, 56], F: [26, 50], P: [-14, 50], Q: [-14, 50], S: [18, 50], G: [0, 50], H: [-44, -18], K: [26, 12], U: [30, 16], T: [-46, -8], V: [-46, -14], Z: [-40, -16], N: [0, -18] };

// Directions (degrees, counter-clockwise from the front, +x) of the rays at each vertex: rendering only.
function rays(L) {
  const h = L.head, t = L.tilt || 0;
  return { up: 180 - h, down: -h, rear: 180 - t, front: -t, seatUp: 180 - P1.seat, seatDown: -P1.seat };
}

// drawing(o): o = { head, tilt, letters, highlight, angles: 'steer' | 'seat' | null, protractor, ruler, label, extra }
export function drawing(o = {}) {
  const L = layout(o.head || P1.head, { tilt: o.tilt || 0 }), p = L.p, name = c => (o.letters ? o.letters[c] : c), R = rays(L);
  const reachDir = dirOf(-(o.tilt || 0));
  const rA = add(p.H, reachDir, p.Z[0] - p.H[0] - 170), rB = add(p.H, reachDir, 330);   // the reach line, through H (tilted in the intern's draft)
  const kids = [svg('rect', { x: 0, y: 0, width: X1 - X0, height: Y1 - Y0, class: 'db-paper' })];
  for (let gx = -800; gx <= 1200; gx += 100) kids.push(ln([gx, Y0], [gx, Y1], 'db-grid'));
  for (let gy = -400; gy <= 800; gy += 100) kids.push(ln([X0, gy], [X1, gy], 'db-grid'));
  // reference lines (dashed), with parallel arrow marks and names
  kids.push(ln([X0 + 20, -L.W], [X1 - 20, -L.W], 'db-ground'), tx([X1 - 40, -L.W], 'g', 'db-lname', 0, -14));
  kids.push(ln([X0 + 20, 0], [X1 - 20, 0], 'db-ref'), tx([X1 - 40, 0], 'ℓ', 'db-lname', 0, -14));
  kids.push(ln(rA, rB, 'db-ref'), tx(rB, 'r', 'db-lname', 10, -10));
  kids.push(ln(p.U, L.axisEnd, 'db-axis'), tx(L.axisEnd, 's', 'db-lname', -36, 6));
  kids.push(ln(p.B, p.V, 'db-ref db-stack'));
  const chevron = (at, cls) => svg('path', { d: `M${X(at[0]) - 14} ${Y(at[1]) - 14} L${X(at[0]) + 6} ${Y(at[1])} L${X(at[0]) - 14} ${Y(at[1]) + 14}`, class: 'db-par' + (cls ? ' ' + cls : '') });
  if (!o.tilt) kids.push(chevron([-620, 0]), chevron([-620, -L.W]), chevron(add(p.H, reachDir, -300)));
  else kids.push(chevron([-620, 0]), chevron([-620, -L.W]));
  // right-angle square at V (stack meets reach)
  if (!o.tilt) kids.push(svg('path', { d: `M${X(p.V[0])} ${Y(p.V[1] - 46)} L${X(p.V[0] + 46)} ${Y(p.V[1] - 46)} L${X(p.V[0] + 46)} ${Y(p.V[1])}`, class: 'db-square' }));
  // wheels and tubes (centrelines)
  kids.push(svg('circle', { cx: X(p.R[0]), cy: Y(p.R[1]), r: L.W, class: 'db-wheel' }), svg('circle', { cx: X(p.F[0]), cy: Y(p.F[1]), r: L.W, class: 'db-wheel' }));
  const seatTop = add(p.B, dirOf(R.seatUp), (L.HY - 70) / Math.sin(rad(P1.seat))), stay = add(p.B, dirOf(R.seatUp), 430);
  kids.push(ln(p.R, stay, 'db-tube db-tube--thin'), ln(seatTop, p.H, 'db-tube db-tube--thin'), ln(p.K, p.F, 'db-tube db-tube--thin'));
  kids.push(ln(p.R, p.B, 'db-tube'), ln(p.B, p.T, 'db-tube db-seat'), ln(p.B, p.K, 'db-tube'), ln(p.K, p.H, 'db-tube db-head'));
  // highlight
  if (o.highlight) kids.push(highlightOf(o.highlight, L, rA, rB));
  // angle numbers
  if (o.angles) kids.push(...angleMarks(o.angles, L, o.tilt || 0));
  // the protractor and the ruler
  if (o.protractor) kids.push(protractorMarks(o.protractor, L));
  if (o.ruler) kids.push(rulerMarks(o.ruler, L));
  // points and letters
  for (const c of Object.keys(p)) {
    if (c === 'N' && o.tilt) continue;
    const at = c === 'N' ? add(p.H, reachDir, 150) : p[c];
    kids.push(svg('circle', { cx: X(at[0]), cy: Y(at[1]), r: 12, class: 'db-pt' }), tx(at, name(c), 'db-letter', LABEL_AT[c][0], LABEL_AT[c][1]));
  }
  if (o.extra) kids.push(...o.extra(L, { X, Y }));
  return svg('svg', { viewBox: `0 0 ${X1 - X0} ${Y1 - Y0}`, class: 'db-draw', role: 'img', 'aria-label': o.label || describe(o) }, kids);
}

function highlightOf(fid, L, rA, rB) {
  const f = FIGURES.find(x => x.id === fid), p = L.p, g = svg('g', { class: 'db-hi' });
  if (!f) return g;
  const far = (a, b, k) => add(a, [b[0] - a[0], b[1] - a[1]], k);
  if (f.kind === 'point') g.appendChild(svg('circle', { cx: X(p[f.pts[0]][0]), cy: Y(p[f.pts[0]][1]), r: 30, class: 'db-hi-ring' }));
  else if (f.kind === 'segment') g.appendChild(ln(p[f.pts[0]], p[f.pts[1]], 'db-hi-line'));
  else if (f.kind === 'ray') { const [a, b] = f.pts.map(c => p[c]); g.appendChild(ln(a, far(a, b, 1.8), 'db-hi-line')); g.appendChild(svg('circle', { cx: X(a[0]), cy: Y(a[1]), r: 22, class: 'db-hi-ring' })); }
  else if (f.kind === 'line') {
    const k = f.line;
    if (k === 'axle') g.appendChild(ln([X0 + 20, 0], [X1 - 20, 0], 'db-hi-line'));
    else if (k === 'ground') g.appendChild(ln([X0 + 20, -L.W], [X1 - 20, -L.W], 'db-hi-line'));
    else if (k === 'reach') g.appendChild(ln(rA, rB, 'db-hi-line'));
    else g.appendChild(ln(p.U, L.axisEnd, 'db-hi-line'));
  } else if (f.id === 'pl-frame') g.appendChild(svg('rect', { x: 8, y: 8, width: X1 - X0 - 16, height: Y(-L.W) - 8, class: 'db-hi-plane' }));
  else g.appendChild(svg('rect', { x: 8, y: Y(-L.W) - 6, width: X1 - X0 - 16, height: 40, class: 'db-hi-plane' }));
  return g;
}

// ∠1–∠8 labels: steering axis (or seat line) across r (1–4) and the lower line (5–8).
function angleMarks(which, L, tilt) {
  const p = L.p, R = rays(L), seat = which === 'seat';
  const up = seat ? R.seatUp : R.up, down = up - 180;
  const top = seat ? p.Z : p.H, bottom = seat ? p.B : p.S;
  const bis = (a, b) => { const v = add(dirOf(a), dirOf(b)); const n = Math.hypot(v[0], v[1]) || 1; return [v[0] / n, v[1] / n]; };
  // ④ sits a little further out, clear of the K label at the foot of the head tube (review finding 4).
  const at = (c, a, b, n) => { const pos = add(c, bis(a, b), n === 4 ? 150 : 112); return [svg('circle', { cx: X(pos[0]), cy: Y(pos[1]), r: 24, class: 'db-angle-dot' }), tx(pos, String(n), 'db-angle-n', 0, 9)]; };
  const out = [];
  [[top, R.rear, R.front, 0], [bottom, 180, 0, 4]].forEach(([c, rear, front, k]) => {
    out.push(...at(c, rear, up, k + 1), ...at(c, front, up, k + 2), ...at(c, rear, down, k + 3), ...at(c, front, down, k + 4));
  });
  return out;
}

// The protractor: centred on the vertex, 0 on the first ray, two scales.
export const MEASURES = [
  { id: 'PSH', vertex: 'S', a: 'P', b: 'H', name: '∠PSH (the head angle)', value: P1.head },
  { id: 'RBT', vertex: 'B', a: 'R', b: 'T', name: '∠RBT (the seat angle)', value: AT_B.RBT },
  { id: 'TBK', vertex: 'B', a: 'K', b: 'T', name: '∠TBK', value: AT_B.TBK },
  { id: 'BVH', vertex: 'V', a: 'H', b: 'B', name: '∠BVH (stack meets reach)', value: 90 },
  { id: 'HSG', vertex: 'S', a: 'G', b: 'H', name: '∠HSG', value: M0.headSupp },
  { id: 'KBF', vertex: 'B', a: 'F', b: 'K', name: '∠KBF (the down tube, a drawing value)', value: AT_B.KBF },
  { id: 'TBF', vertex: 'B', a: 'F', b: 'T', name: '∠TBF', value: AT_B.TBF },
  { id: 'RBF', vertex: 'B', a: 'R', b: 'F', name: '∠RBF', value: AT_B.RBF }
];
const angTo = (L, v, c) => { const a = L.p[v], b = L.p[c]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
function protractorMarks(pr, L) {
  const m = MEASURES.find(x => x.id === pr.id), first = pr.flip ? m.b : m.a, second = pr.flip ? m.a : m.b;
  const c = L.p[m.vertex], a0 = angTo(L, m.vertex, first), sweep = ((angTo(L, m.vertex, second) - a0 + 540) % 360) - 180 || 180, sg = sweep < 0 ? -1 : 1, r = 250;
  const g = svg('g', { class: 'db-prot' });
  const pt = (deg, k) => add(c, dirOf(a0 + sg * deg), k);
  const arc = (k, cls) => svg('path', { d: `M${X(pt(0, k)[0])} ${Y(pt(0, k)[1])} A${k} ${k} 0 0 ${sg > 0 ? 0 : 1} ${X(pt(180, k)[0])} ${Y(pt(180, k)[1])} Z`, class: cls });
  g.appendChild(arc(r, 'db-prot-body'));
  for (let d = 0; d <= 180; d += 10) g.appendChild(ln(pt(d, r - (d % 30 ? 14 : 26)), pt(d, r), 'db-prot-tick'));
  for (let d = 0; d <= 180; d += 30) {
    g.appendChild(tx(pt(d, r - 58), String(d), 'db-prot-in', 0, 10));
    g.appendChild(tx(pt(d, r + 34), String(180 - d), 'db-prot-out', 0, 10));
  }
  g.appendChild(ln(c, pt(0, r + 70), 'db-prot-ray db-prot-ray--zero'));
  g.appendChild(ln(c, add(c, dirOf(angTo(L, m.vertex, second)), r + 70), 'db-prot-ray'));
  g.appendChild(svg('circle', { cx: X(c[0]), cy: Y(c[1]), r: 8, class: 'db-prot-centre' }));
  return g;
}
// The ruler: a bracket under a segment of the axle line or the ground line, with its length from the model.
export const RULES = [
  { id: 'RB', on: 'axle', a: 'R', b: 'B', len: P1.rc, name: 'RB (rear-centre)' }, { id: 'BF', on: 'axle', a: 'B', b: 'F', len: P1.fc, name: 'BF (front-centre)' },
  { id: 'RF', on: 'axle', a: 'R', b: 'F', len: M0.wheelbase, name: 'RF (wheelbase)' }, { id: 'PQ', on: 'ground', a: 'P', b: 'Q', len: M0.wheelbase, name: 'PQ' },
  { id: 'QS', on: 'ground', a: 'Q', b: 'S', len: P1.trail, name: 'QS (ground trail)' }, { id: 'PS', on: 'ground', a: 'P', b: 'S', len: M0.groundPS, name: 'PS' }
];
function rulerMarks(id, L) {
  const R = RULES.find(x => x.id === id), a = L.p[R.a], b = L.p[R.b], y = (R.on === 'axle' ? 0 : -L.W) - 70, g = svg('g', { class: 'db-ruler' });
  g.append(ln([a[0], y], [b[0], y], 'db-ruler-bar'), ln([a[0], y - 22], [a[0], y + 22], 'db-ruler-bar'), ln([b[0], y - 22], [b[0], y + 22], 'db-ruler-bar'),
    tx([(a[0] + b[0]) / 2, y], `${R.len} mm`, 'db-ruler-t', 0, -18));
  return g;
}

export function describe(o = {}) {
  const h = o.head || P1.head;
  return `Side view of Prototype P1 (fictional, a model). The rear axle R, bottom bracket B and front axle F lie on the axle line ℓ. The tyres touch the ground line g at P and Q, directly below the axles. The steering axis s runs through the top and bottom of the head tube, H and K, meets the ground at S ahead of Q, and continues below the ground to U; G is on the ground ahead of S. The seat line runs from B up and back through Z on the reach line to T. The stack BV is vertical and meets the horizontal reach line r at V at a right angle; the reach VH runs to H, and N is on r ahead of H. ${o.tilt ? 'In this intern’s draft the reach line is tilted by 1°, so it isn’t parallel to the ground.' : 'r, ℓ and g are parallel (arrow marks).'} Head angle ${S(h)}°, seat angle ${P1.seat}°.${o.angles ? ` Angles 1 to 4 are at ${o.angles === 'seat' ? 'Z' : 'H'} on r and 5 to 8 at ${o.angles === 'seat' ? 'B on ℓ' : 'S on g'}: 1 above and behind, 2 above and ahead, 3 below and behind, 4 below and ahead, the same at the lower crossing.` : ''}`;
}
// A static figure for questions.
export function drawingFigure(o = {}) {
  return el('figure', { class: 'db-fig' }, drawing(o), el('figcaption', { class: 'ls-small' }, o.caption || 'Prototype P1, side view (fictional; a model, not to a published scale). r ∥ ℓ ∥ g (arrow marks); stack ⊥ reach (the square at V).'));
}
export const textDescription = o => el('details', { class: 'ms-explain db-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, describe(o)));
export function angleTable(theta1, theta2 = theta1, where = ['H, on the reach line r', 'S, on the ground line g']) {
  const A = transversalAngles(theta1, theta2), pos = ['above, rear side', 'above, front side', 'below, rear side', 'below, front side'];
  return table(['Angle', 'Where', 'Measure'], [1, 2, 3, 4, 5, 6, 7, 8].map(n => ['∠' + n, `at ${n <= 4 ? where[0] : where[1]}, ${pos[(n - 1) % 4]}`, `${S(A[n])}°`]), 'The eight angles, from the model.');
}

// ---------------------------------------------------------------- Lesson 1: the drawing explorer, and the 3-D view
export function figureExplorer(ctx) {
  const P = ctx.progress; let i = Math.max(0, FIGURES.findIndex(f => f.id === P.getData('figure', 'ln-axle')));
  let view = P.getData('view3d', 'side');
  const pad = el('div', { class: 'db-pad', tabindex: '0', role: 'group', 'aria-label': 'Drawing explorer. Left and right arrow keys move between figures; the selected figure is described below.' });
  const out = el('div', { 'aria-live': 'polite' }), area = el('div');
  const pick = k => { i = (k + FIGURES.length) % FIGURES.length; P.setData('figure', FIGURES[i].id, true); draw(); };
  const draw = () => {
    const f = FIGURES[i];
    put(pad, drawing({ highlight: f.id, label: `${describe()} Selected: ${f.said}.` }));
    put(out, tiles([['Figure', f.text], ['Kind', f.kind], ['Say it', f.said]]), el('p', { class: 'ls-p db-what' }, f.what));
  };
  pad.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); pick(i + d); } if (e.key === 'Home') { e.preventDefault(); pick(0); } });
  pad.addEventListener('click', e => {
    const s = pad.querySelector('svg').getBoundingClientRect(), x = (e.clientX - s.left) * (X1 - X0) / s.width + X0, y = Y1 - (e.clientY - s.top) * (Y1 - Y0) / s.height;
    const L = layout(), near = (a, t) => Math.hypot(a[0] - x, a[1] - y) < t;
    const pt = Object.keys(L.p).find(c => near(L.p[c], 45));
    if (pt) return pick(FIGURES.findIndex(f => f.id === 'pt-' + pt));
    const onSeg = (a, b, tol) => { const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(a[0] + t * vx - x, a[1] + t * vy - y) < tol; };
    const segHit = FIGURES.find(f => (f.kind === 'segment' || f.kind === 'ray') && onSeg(L.p[f.pts[0]], L.p[f.pts[1]], 30));
    if (segHit) return pick(FIGURES.indexOf(segHit));
    const lineHit = FIGURES.find(f => f.kind === 'line' && (f.line === 'axle' ? Math.abs(y) < 30 : f.line === 'ground' ? Math.abs(y + L.W) < 30 : f.line === 'reach' ? Math.abs(y - L.HY) < 30 : onSeg(L.p.U, L.axisEnd, 30)));
    if (lineHit) return pick(FIGURES.indexOf(lineHit));
    pick(FIGURES.findIndex(f => f.id === 'pl-frame'));
  });
  const box3 = el('div');
  const drawView = () => put(box3, view === '3d' ? el('figure', { class: 'db-fig' }, planesSketch(), el('figcaption', { class: 'ls-small' }, 'The frame plane 𝒫 stands on the ground plane 𝒢; they meet in the ground line g. The rear axle passes through 𝒫 at the single point R.')) : null);
  draw(); drawView();
  return el('div', null,
    el('div', { class: 'db-presets' }, button('← Previous', () => pick(i - 1), 'ls-btn--quiet'), button('Next →', () => pick(i + 1), 'ls-btn--quiet'),
      ...[['A point', 'pt-B'], ['A line', 'ln-axle'], ['A segment', 'sg-rb'], ['A ray', 'ry-br'], ['A plane', 'pl-frame']].map(([t, fid]) => button(t, () => pick(FIGURES.findIndex(f => f.id === fid)), 'ls-btn--quiet'))),
    pad, out, textDescription({}),
    segs('View', [{ label: 'Side view only', value: 'side' }, { label: 'Add the 3-D view', value: '3d' }], view, v => { view = v; P.setData('view3d', v, true); drawView(); }), box3,
    el('p', { class: 'ls-small' }, 'Tap a point, tube or line in the drawing, or click the drawing and use the arrow keys. The buttons jump to one of each kind.'));
}
// A simple oblique sketch: the frame plane standing on the ground plane, and the rear axle through R.
export function planesSketch() {
  const depth = [70, -50], R = [210, 214];
  return svg('svg', { viewBox: '0 0 640 400', class: 'db-3d', role: 'img', 'aria-label': 'An oblique sketch: the ground plane 𝒢 drawn as a flat parallelogram, the frame plane 𝒫 standing upright on it, meeting it along the ground line g, and the rear axle passing straight through 𝒫 at the point R.' },
    svg('path', { d: 'M40 360 L500 360 L600 280 L140 280 Z', class: 'db-3d-ground' }),
    svg('text', { x: 520, y: 352, class: 'db-3d-name' }, '𝒢'),
    svg('path', { d: 'M90 320 L550 320 L550 60 L90 60 Z', class: 'db-3d-frame' }),
    svg('text', { x: 104, y: 92, class: 'db-3d-name' }, '𝒫'),
    svg('circle', { cx: 210, cy: 250, r: 68, class: 'db-3d-wheel' }), svg('circle', { cx: 430, cy: 250, r: 68, class: 'db-3d-wheel' }),
    svg('line', { x1: 210, y1: 250, x2: 330, y2: 250, class: 'db-3d-tube' }), svg('line', { x1: 330, y1: 250, x2: 300, y2: 150, class: 'db-3d-tube' }), svg('line', { x1: 330, y1: 250, x2: 400, y2: 150, class: 'db-3d-tube' }),
    svg('line', { x1: 90, y1: 320, x2: 550, y2: 320, class: 'db-3d-g' }), svg('text', { x: 560, y: 326, class: 'db-3d-name' }, 'g'),
    svg('line', { x1: R[0], y1: R[1] + 36, x2: R[0] + depth[0] * 1.2, y2: R[1] + 36 + depth[1] * 1.2, class: 'db-3d-axle db-3d-axle--behind' }),
    svg('line', { x1: R[0], y1: R[1] + 36, x2: R[0] - depth[0] * 1.2, y2: R[1] + 36 - depth[1] * 1.2, class: 'db-3d-axle' }),
    svg('circle', { cx: R[0], cy: R[1] + 36, r: 7, class: 'db-3d-pt' }), svg('text', { x: R[0] - 30, y: R[1] + 30, class: 'db-3d-name' }, 'R'),
    svg('text', { x: R[0] - depth[0] * 1.2 - 10, y: R[1] + 36 - depth[1] * 1.2 + 26, class: 'db-3d-lab' }, 'rear axle'));
}

// ---------------------------------------------------------------- Lesson 2: the protractor and the ruler
export const MEASURE_PRESETS = ['PSH', 'RBT', 'TBK', 'BVH'];
export function protractorTool(ctx) {
  const P = ctx.progress; let st = { id: 'PSH', flip: false, ruler: 'RF', ...(P.getData('protractor', {}) || {}) };
  const pad = el('div', { class: 'db-pad', tabindex: '0', role: 'group', 'aria-label': 'Protractor and ruler. Left and right arrow keys move the protractor to the next angle; up or down puts 0 on the other ray.' });
  const out = el('div', { 'aria-live': 'polite' });
  const set = o => { st = { ...st, ...o }; P.setData('protractor', st, true); draw(); };
  const draw = () => {
    const m = MEASURES.find(x => x.id === st.id), R = RULES.find(x => x.id === st.ruler);
    const first = st.flip ? m.b : m.a, second = st.flip ? m.a : m.b;
    put(pad, drawing({ protractor: { id: st.id, flip: st.flip }, ruler: st.ruler, label: `${describe()} The protractor is centred on ${m.vertex} with 0 on ray ${m.vertex}${first}; the ruler is under ${R.id}.` }));
    put(out, tiles([['Measuring', m.name], [`Scale at 0 on ray ${m.vertex}${first}`, `${m.value}°`, 'is-on'], ['The other scale', `${180 - m.value}°`], ['Kind', angleKind(m.value)], ['Ruler', `${R.name}: ${R.len} mm`]]),
      el('p', { class: 'ls-small' }, `Read the scale that starts at 0 on ray ${m.vertex}${first}: ${m.value}°. The other scale reads ${180 - m.value}°, which is the angle on the other side, ∠ from ray ${m.vertex}${second} to the opposite ray.`));
  };
  const ids = MEASURES.map(x => x.id);
  pad.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); set({ id: ids[(ids.indexOf(st.id) + (e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length] }); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); set({ flip: !st.flip }); }
  });
  // Tap a vertex (S, B or V) to move the protractor there; tap the same vertex again for its next angle.
  pad.addEventListener('click', e => {
    const s = pad.querySelector('svg').getBoundingClientRect(), x = (e.clientX - s.left) * (X1 - X0) / s.width + X0, y = Y1 - (e.clientY - s.top) * (Y1 - Y0) / s.height, L = layout();
    const v = ['S', 'B', 'V'].find(c => Math.hypot(L.p[c][0] - x, L.p[c][1] - y) < 90);
    if (!v) return;
    const here = MEASURES.filter(m => m.vertex === v), cur = MEASURES.find(m => m.id === st.id);
    set({ id: cur.vertex === v ? here[(here.indexOf(cur) + 1) % here.length].id : here[0].id, flip: false });
  });
  draw();
  return el('div', null,
    el('div', { class: 'db-presets', role: 'group', 'aria-label': 'Angles to measure' }, MEASURES.map(m => button(m.name.split(' (')[0], () => set({ id: m.id }), 'ls-btn--quiet' + (MEASURE_PRESETS.includes(m.id) ? ' db-preset' : '')))),
    el('div', { class: 'ls-actions' }, button('Put 0 on the other ray', () => set({ flip: !st.flip }), 'ls-btn--quiet')),
    pad, out,
    el('p', { class: 'ls-kicker' }, 'Ruler: segments on the axle line and the ground line'),
    segs('Ruler', RULES.map(r => ({ label: r.id, value: r.id })), st.ruler, v => set({ ruler: v })),
    el('p', { class: 'ls-small' }, 'Tap S, B or V in the drawing to move the protractor there (tap again for the next angle), or click the drawing and use the arrow keys, or the buttons. Readouts come from the model, not from the picture.'));
}

// ---------------------------------------------------------------- Lesson 3: the head-angle slider
export const HEAD_PRESETS = [63, 64, 65, 66];
export function headSlider(ctx, notes) {
  const P = ctx.progress; let h = P.getData('headAngle', P1.head);
  const pad = el('div', { class: 'db-pad' }), out = el('div', { 'aria-live': 'polite' });
  const draw = () => {
    const A = transversalAngles(h);
    put(pad, drawing({ head: h, angles: 'steer', label: describe({ head: h, angles: 'steer' }) }));
    put(out, tiles([['∠5, the head angle', `${S(A[5])}°`, 'is-on'], ['∠6 (= ∠HSG)', `${S(A[6])}°`], ['∠8 (= ∠GSU)', `${S(A[8])}°`], ['From vertical', `${S(complement(h))}°`]]),
      el('p', { class: 'ls-eq-main db-sums' }, `∠5 + ∠6 = ${S(A[5])} + ${S(A[6])} = 180`), el('p', { class: 'ls-eq-main db-sums' }, `angle from vertical + ∠5 = ${S(complement(h))} + ${S(h)} = 90`));
  };
  const sl = slider({ label: 'Head angle', min: 63, max: 66, step: 0.5, value: h, unit: '°', format: v => S(v), describe: v => `head angle ${S(v)} degrees; angle 6 is ${S(supplement(v))} degrees`, onInput: v => { h = v; P.setData('headAngle', v, true); draw(); } });
  draw();
  return el('div', null, sl.node, el('div', { class: 'db-presets' }, HEAD_PRESETS.map(v => button(v + '°', () => { h = v; sl.set(v); P.setData('headAngle', v, true); draw(); }, 'ls-btn--quiet'))), notes || null, pad, out);
}

// ---------------------------------------------------------------- Lesson 4: the transversal explorer
export const PAIR_PRESETS = [[4, 5], [1, 5], [3, 5]];
export function transversalExplorer(ctx) {
  const P = ctx.progress; let st = { a: 4, b: 5, draft: false, seat: false, ...(P.getData('transversal', {}) || {}) };
  const pad = el('div', { class: 'db-pad' }), out = el('div', { 'aria-live': 'polite' }), tableBox = el('div');
  const set = o => { st = { ...st, ...o }; P.setData('transversal', st, true); draw(); };
  const n8 = [1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ label: '∠' + n, value: n }));
  const pickA = el('div'), pickB = el('div');
  const draw = () => {
    const theta = st.seat ? P1.seat : P1.head, t1 = st.draft ? theta - 1 : theta, A = transversalAngles(t1, theta);
    const name = pairName(st.a, st.b), rule = pairRule(name), same = st.a === st.b;
    const where = st.seat ? ['Z, on the reach line r', 'B, on the axle line ℓ'] : ['H, on the reach line r', 'S, on the ground line g'];
    put(pad, drawing({ angles: st.seat ? 'seat' : 'steer', tilt: st.draft ? 1 : 0, label: describe({ angles: st.seat ? 'seat' : 'steer', tilt: st.draft ? 1 : 0 }) }));
    put(pickA, segs('First angle', n8, st.a, v => set({ a: v })));
    put(pickB, segs('Second angle', n8, st.b, v => set({ b: v })));
    const across = (st.a <= 4) !== (st.b <= 4);
    let verdict;
    if (same) verdict = 'Pick two different angles.';
    else if (name === 'none') verdict = `∠${st.a} and ∠${st.b} aren’t one of the named pairs.`;
    else if (st.draft && across) verdict = `In the intern’s draft r isn’t parallel to the ground: ∠${st.a} = ${S(A[st.a])}° and ∠${st.b} = ${S(A[st.b])}°, so the ${rule === 'congruent' ? 'pair isn’t equal' : 'pair doesn’t add to 180°'}. Not parallel: extended far enough, r and ${st.seat ? 'ℓ' : 'g'} meet, off the page.`;
    else verdict = `${name[0].toUpperCase() + name.slice(1)} angles ${rule === 'congruent' ? 'are equal' : 'add to 180°'}${across ? ` because r ∥ ${st.seat ? 'ℓ' : 'g'}` : ''}: ${S(A[st.a])}° ${rule === 'congruent' ? '=' : '+'} ${S(A[st.b])}°${rule === 'congruent' ? '' : ' = 180°'}.`;
    put(out, tiles([['Pair', same ? '—' : name], [`∠${st.a}`, `${S(A[st.a])}°`], [`∠${st.b}`, `${S(A[st.b])}°`]]), el('p', { class: 'ls-p db-what' }, verdict));
    put(tableBox, angleTable(t1, theta, where));
  };
  draw();
  return el('div', null,
    el('div', { class: 'db-presets' }, PAIR_PRESETS.map(([a, b]) => button(`∠${a} and ∠${b}`, () => set({ a, b }), 'ls-btn--quiet'))),
    el('p', { class: 'ls-kicker' }, 'First angle'), pickA, el('p', { class: 'ls-kicker' }, 'Second angle'), pickB,
    segs('Transversal', [{ label: 'The steering axis', value: false }, { label: 'The seat line', value: true }], st.seat, v => set({ seat: v })),
    segs('Reach line', [{ label: 'The finished drawing', value: false }, { label: 'The intern’s draft (1° off)', value: true }], st.draft, v => set({ draft: v })),
    pad, out, tableBox, textDescription({ angles: 'steer' }));
}
export { LINES };

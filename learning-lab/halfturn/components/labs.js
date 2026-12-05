// Halfturn: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js) or the kit's exact
// transformation rules (lesson-kit/transforms.js), never from the picture:
// positions use floating-point geometry (and trigonometry, for the 30° and
// 60° copies of the cutouts and slots) to RENDER only, and no graded answer
// reads a drawn position. Rotors are plain outlines in the lab's palette,
// never a real rotor's design or logo (B8). Controls work by keyboard (arrow
// keys on the drawings, radio groups, native sliders, buttons) and by tap.
// Every drawing comes with a text description and a table. Nothing animates:
// each change redraws in one step, so reduced motion needs nothing extra.
// Settings are kept in the lab's progress (getData / setData) so the report
// can show which tools were used.

import { el, svg, put, button } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { speakNotation } from '../../lesson-kit/triangles.js';
import { SIZES, RADIUS, scale, move, BOLT_R, BOLT_ANGLES, BOLTS, BOLT1, STAR, CLASSIC_ANGLES, KITE, KITE_PTS, CLASSIC, SWEEP_ANGLES, SLOT, SLOT_PTS, SWEEP, DESIGNS, orderOf, linesOf, patternFacts,
  FRONT, FRONT_GAP, frontAt, REAR, rearAt, rearVector, BADGE, H_PTS, Frac, S, r2, pt, vec, RT, FR, ruleText, sqrtExact, dist2, shoelace, translate, vectorBetween, reflect, rotate, dilate, composeReflections, rotationalOrder, smallestTurn, LINE_ANGLES,
  FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, STAR_FACT, CENTER_LOCK, ARROW_FACT } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
export const voice = text => (typeof text === 'string' && speakNotation(text) !== text ? sym(text, speakNotation(text)) : text);
export const tiles = items => el('div', { class: 'ht-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'ht-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'ht-tile-k' }, voice(k)), el('p', { class: 'ht-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ht-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(c)) : el('th', { scope: 'row' }, voice(c))))))));
export const notes = (...ts) => el('div', { class: 'ht-notes' }, ts.map(t => el('p', { class: 'ls-small ht-note' }, voice(t))));
export const description = text => el('details', { class: 'ms-explain ht-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(text)));
// Redraw a tool without losing keyboard focus: if focus was on a control inside `root`, put it back on the
// redrawn control with the same key (its data-key, or its role and label).
const focusKey = e => [e.tagName, e.getAttribute('role') || '', e.dataset.key || e.getAttribute('aria-label') || e.textContent.trim()].join('|');
const keepFocus = (root, paint) => () => {
  const a = document.activeElement, k = a && a !== document.body && root.contains(a) ? focusKey(a) : null;
  paint();
  if (k && !root.contains(a)) [...root.querySelectorAll('button, [tabindex="0"], input')].find(e => focusKey(e) === k)?.focus();
};
const presets = (label, items) => el('div', { class: 'ht-presets', role: 'group', 'aria-label': label }, items);
const mark = (ok, yes, no) => el('span', { class: 'ht-mark ' + (ok ? 'is-on' : 'is-off') }, el('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : '✗ '), ok ? yes : no);
const sizeItems = () => SIZES.map(s => ({ label: `H6-${s}`, value: s }));

// ---------------------------------------------------------------- drawing helpers (rendering only)
// A canvas in drawing units (mm), y up; k = pixels per unit.
function canvas(x0, x1, y0, y1, k) {
  const X = x => (x - x0) * k, Y = y => (y1 - y) * k;
  const c = {
    X, Y, k, w: (x1 - x0) * k, h: (y1 - y0) * k,
    line: (a, b, cls) => svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: cls }),
    text: (p, t, cls, dx = 0, dy = 0) => svg('text', { x: X(p[0]) + dx, y: Y(p[1]) + dy, class: cls }, t),
    dot: (p, r, cls) => svg('circle', { cx: X(p[0]), cy: Y(p[1]), r, class: cls }),
    poly: (pts, cls) => svg('polygon', { points: pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' '), class: cls }),
    circle: (p, r, cls) => svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: r * k, class: cls }),
    paper: () => svg('rect', { x: 0, y: 0, width: c.w, height: c.h, class: 'ht-paper' }),
    done: (kids, label, cls) => svg('svg', { viewBox: `0 0 ${c.w} ${c.h}`, width: Math.round(c.w), class: 'ht-draw' + (cls ? ' ' + cls : ''), role: 'img', 'aria-label': speakNotation(label) }, kids)
  };
  return c;
}
const RAD = Math.PI / 180;
const turnF = (p, deg) => { const a = deg * RAD, x = Number(p[0]), y = Number(p[1]); return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
const N = p => p.map(Number);
const bounds = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; };
// A mirror line through the origin at `deg`, clipped to the canvas, dashed and labelled (B5).
function mirrorLine(c, deg, ext, label, cls) {
  const u = [Math.cos(deg * RAD), Math.sin(deg * RAD)], a = [-u[0] * ext, -u[1] * ext], b = [u[0] * ext, u[1] * ext];
  return svg('g', null, c.line(a, b, cls || 'ht-mirror'), label ? c.text([u[0] * ext * 0.86, u[1] * ext * 0.86], label, 'ht-mirror-t', 0, -6) : null);
}

// ---------------------------------------------------------------- the rotor (every lesson, the opening and the sheet)
// o: { size, design: 'classic' | 'sweep' | 'bolts', k (design scale from the 160), dilateAll, turn (°, ccw), flip, caliper: 'front' | 'rear',
//      ghost (the holes before the turn), match: { bolts, cuts } (features on a match, lit with a ✓ on the bolts), mirrors: [[deg, label]], arrow, star (bolt index lit), px, ext, grid, label }
export function rotorDrawing(o = {}) {
  const size = o.size || 160, kD = o.k !== undefined ? Number(o.k) : Number(scale(160, size)), R = 80 * kD;
  const boltR = o.dilateAll ? BOLT_R * kD : BOLT_R, turn = o.turn || 0, fx = o.flip ? -1 : 1, ext = o.ext || 130;
  const T = p => { const r = turnF(p, turn); return [fx * r[0], r[1]]; };
  const mB = !!(o.match && o.match.bolts), cutCls = 'ht-cut' + (o.match && o.match.cuts ? ' is-match' : '');
  const c = canvas(-ext, ext, -ext, ext, o.px || 2.2), kids = [c.paper()];
  if (o.grid) for (let v = -Math.floor(ext / 10) * 10; v <= ext; v += 10) kids.push(c.line([v, -ext], [v, ext], v === 0 ? 'ht-axis' : 'ht-grid'), c.line([-ext, v], [ext, v], v === 0 ? 'ht-axis' : 'ht-grid'));
  kids.push(c.circle([0, 0], R, 'ht-rotor'), c.circle([0, 0], R - 14 * kD, 'ht-band'), c.circle([0, 0], 12, 'ht-hub'), c.circle([0, 0], boltR, 'ht-boltcircle'));
  if (o.ghost) BOLT_ANGLES.forEach(a => kids.push(c.circle(turnF([BOLT_R, 0], a).map((v, i) => (i ? v : fx * v)), 4.2, 'ht-ghost')));
  if (o.design === 'classic' || !o.design) CLASSIC_ANGLES.forEach(a => kids.push(c.poly(KITE_PTS.map(p => T(turnF(N(p).map(v => v * kD), a - 90))), cutCls)));
  if (o.design === 'sweep') SWEEP_ANGLES.forEach(a => kids.push(c.poly(SLOT_PTS.map(p => T(turnF(N(p).map(v => v * kD), a))), cutCls)));
  BOLT_ANGLES.forEach((a, i) => { const p = T(turnF([boltR, 0], a)); kids.push(c.circle(p, 3.2, 'ht-bolt' + (o.star === i ? ' is-lit' : '') + (mB ? ' is-match' : ''))); if (o.numbers !== false) kids.push(c.text(p.map(v => v * (boltR + 9) / boltR), String(i + 1) + (mB ? '✓' : ''), 'ht-num' + (mB ? ' is-match' : ''), 0, 4)); });
  if (o.arrow) {   // a direction arrow just inside the edge: counterclockwise from the rotor's own side, clockwise when flipped
    const r = R - 7 * kD, a0 = 100, a1 = 140, p0 = [fx * r * Math.cos(a0 * RAD), r * Math.sin(a0 * RAD)], p1 = [fx * r * Math.cos(a1 * RAD), r * Math.sin(a1 * RAD)];
    const tip = p1, back = [fx * (r - 4) * Math.cos((a1 - 6) * RAD), (r - 4) * Math.sin((a1 - 6) * RAD)], back2 = [fx * (r + 4) * Math.cos((a1 - 6) * RAD), (r + 4) * Math.sin((a1 - 6) * RAD)];
    kids.push(svg('path', { d: `M${c.X(p0[0])} ${c.Y(p0[1])} A${r * c.k} ${r * c.k} 0 0 ${o.flip ? 1 : 0} ${c.X(p1[0])} ${c.Y(p1[1])}`, class: 'ht-arrow' }),
      svg('path', { d: `M${c.X(back[0])} ${c.Y(back[1])} L${c.X(tip[0])} ${c.Y(tip[1])} L${c.X(back2[0])} ${c.Y(back2[1])}`, class: 'ht-arrow' }));
  }
  for (const [deg, label] of o.mirrors || []) kids.push(mirrorLine(c, deg, ext, label));
  if (o.caliper === 'front') {
    const F = frontAt(size), x = Number(F.U[0]);
    kids.push(svg('rect', { x: c.X(R - 9), y: c.Y(30), width: 23 * c.k, height: 60 * c.k, rx: 6, class: 'ht-caliper' }), c.line(N(F.U), N(F.L), 'ht-gap'), c.dot(N(F.U), 5, 'ht-pt'), c.dot(N(F.L), 5, 'ht-pt'),
      c.text(N(F.U), `U${size !== 160 ? '′' : ''}${pt(F.U)}`, 'ht-label', 0, -10), c.text(N(F.L), `L${size !== 160 ? '′' : ''}${pt(F.L)}`, 'ht-label', 0, 22));
    if (size !== 160) kids.push(c.dot(FRONT.U, 4, 'ht-pt ht-pt--old'), c.dot(FRONT.L, 4, 'ht-pt ht-pt--old'), c.line(FRONT.U, [x, FRONT.U[1]], 'ht-move'));
  }
  if (o.caliper === 'rear') {
    const Rr = rearAt(size), p = N(Rr.R), d = N(REAR.dir);
    kids.push(c.line([0, 0], [d[0] * 125, d[1] * 125], 'ht-move'), c.dot(N(REAR.R), 4, 'ht-pt ht-pt--old'), c.dot(p, 6, 'ht-pt ht-pt--pad'), c.text(p, `R${size !== 160 ? '′' : ''}${pt(Rr.R)}`, 'ht-label', 0, 24));
  }
  for (const m of o.marks || []) kids.push(c.text(m.p, m.text, 'ht-label ht-label--mark', 0, 4));
  return c.done(kids, o.label || describeRotor(o), 'ht-draw--rotor');
}
const designName = d => ({ classic: 'the Classic (six kite cutouts between the bolts)', sweep: 'the Sweep (twelve slanted slots)', bolts: 'the bolt pattern alone' })[d || 'classic'];
export function describeRotor(o = {}) {
  const size = o.size || 160;
  return `The H6-${size} rotor, ${designName(o.design)}, drawn as an outline with the hub at the centre: an edge circle of radius ${S(RADIUS[size])} mm, six bolt holes on a radius-${o.dilateAll ? S(scale(160, size).mul(BOLT_R)) : BOLT_R} circle numbered 1 to 6 counterclockwise from the right${o.turn ? `, turned ${o.turn}° counterclockwise` : ''}${o.flip ? ', seen from its other side (mirrored left to right)' : ''}.${o.arrow ? ` A direction arrow shows the wheel turning ${o.flip ? 'clockwise' : 'counterclockwise'}.` : ''}`;
}
export const boltTable = () => table(['Bolt', 'Angle', 'Coordinates (mm)'], BOLTS.map(b => [String(b.n), `${b.angle}°`, b.text]), `The six bolt holes on the radius-${BOLT_R} circle (exact; ${RT(sqrtExact(new Frac(363)))} for 11√3).`);
export const featureTable = design => design === 'sweep'
  ? table(['Feature', 'Where'], [['Slots', `twelve, at ${SWEEP_ANGLES.join('°, ')}°`], ['The slot at 0°', SLOT_PTS.map((p, i) => `S${i + 1}${pt(p)}`).join(', ')], ['Its long edges', `slope ${String(SWEEP.slope)}`]], 'The Sweep’s slots, by angle and coordinate.')
  : table(['Feature', 'Where'], [['Cutouts', `six, at ${CLASSIC_ANGLES.join('°, ')}°`], ['The cutout at 90°', KITE_PTS.map((p, i) => `K${i + 1}${pt(p)}`).join(', ')], ['Its sides', `${RT(CLASSIC.side1)} and ${RT(CLASSIC.side2)} mm`], ['Its area', `${S(CLASSIC.area)} mm²`]], 'The Classic’s cutouts, by angle and coordinate.');
export const rotorFigure = (o = {}) => el('figure', { class: 'ht-fig' + (o.small ? ' ht-fig--small' : '') }, rotorDrawing(o), el('figcaption', { class: 'ls-small' }, voice(o.caption || `The H6-${o.size || 160} ${o.design === 'sweep' ? 'Sweep' : o.design === 'bolts' ? 'bolt pattern' : 'Classic'}: a plain outline, not a real rotor.`)), description(describeRotor(o)));

// ---------------------------------------------------------------- the design grid (points and shapes; 1 unit = 1 mm)
// shapes: [{ pts, names, cls, label }], o: { lines: [[deg, label]], hLine: [y, label], x0, x1, y0, y1, step }
export function gridDrawing(shapes, o = {}) {
  const all = shapes.flatMap(s => s.pts.map(N)).concat(o.extra || []), [bx0, bx1, by0, by1] = bounds(all.length ? all : [[0, 0]]);
  const step = o.step || 10, x0 = Math.min(o.x0 ?? bx0, bx0, 0) - step, x1 = Math.max(o.x1 ?? bx1, bx1, 0) + step, y0 = Math.min(o.y0 ?? by0, by0, 0) - step, y1 = Math.max(o.y1 ?? by1, by1, 0) + step;
  const gx0 = Math.floor(x0 / step) * step, gx1 = Math.ceil(x1 / step) * step, gy0 = Math.floor(y0 / step) * step, gy1 = Math.ceil(y1 / step) * step;
  const k = Math.min(9, 560 / (gx1 - gx0), 460 / (gy1 - gy0)), c = canvas(gx0, gx1, gy0, gy1, k), kids = [c.paper()];
  for (let x = gx0; x <= gx1; x += step) kids.push(c.line([x, gy0], [x, gy1], x === 0 ? 'ht-axis' : 'ht-grid'), x && x !== gx0 && x !== gx1 ? c.text([x, 0], String(x).replace('-', '−'), 'ht-tick', 0, 14) : null);
  for (let y = gy0; y <= gy1; y += step) kids.push(c.line([gx0, y], [gx1, y], y === 0 ? 'ht-axis' : 'ht-grid'), y && y !== gy0 && y !== gy1 ? c.text([0, y], String(y).replace('-', '−'), 'ht-tick', -14, 4) : null);
  kids.push(c.dot([0, 0], 4, 'ht-origin'), c.text([0, 0], 'O', 'ht-label', -10, 16));
  const ext = Math.max(Math.abs(gx0), gx1, Math.abs(gy0), gy1) * 1.5;
  for (const [deg, label] of o.lines || []) kids.push(svg('g', null, c.line([-ext * Math.cos(deg * RAD), -ext * Math.sin(deg * RAD)], [ext * Math.cos(deg * RAD), ext * Math.sin(deg * RAD)], 'ht-mirror'),
    (() => { const t = Math.min((gx1 - 4) / Math.max(1e-9, Math.abs(Math.cos(deg * RAD))), (gy1 - 4) / Math.max(1e-9, Math.abs(Math.sin(deg * RAD)))) * 0.92; return c.text([t * Math.cos(deg * RAD), t * Math.sin(deg * RAD)], label, 'ht-mirror-t', 0, -6); })()));
  if (o.hLine) kids.push(c.line([gx0, o.hLine[0]], [gx1, o.hLine[0]], 'ht-mirror'), c.text([gx1 - 3 * step, o.hLine[0]], o.hLine[1], 'ht-mirror-t', 0, -6));
  for (const s of shapes) {
    const P = s.pts.map(N);
    if (P.length > 2) kids.push(c.poly(P, s.cls || 'ht-shape')); else if (P.length === 2) kids.push(c.line(P[0], P[1], s.cls || 'ht-gap'));
    P.forEach((p, i) => { kids.push(c.dot(p, 4.5, 'ht-pt' + (s.dim ? ' ht-pt--old' : ''))); if (s.names && s.names[i]) kids.push(c.text(p, s.names[i], 'ht-label', 0, -9)); });
  }
  return c.done(kids, o.label || shapes.map(s => (s.label || '') + ' ' + s.pts.map((p, i) => ((s.names || [])[i] || '') + pt(p)).join(', ')).join('; '), 'ht-draw--grid');
}
const coordsTable = (rows, caption) => table(['Point', 'Coordinates (mm)'], rows.map(([n, p]) => [n, pt(p)]), caption);
// Question figures: the drawing each question needs, with the asked-for value never drawn.
export const slotFigure = (o = {}) => el('figure', { class: 'ht-fig ht-fig--small' }, gridDrawing([{ pts: SLOT_PTS, names: ['S1', 'S2', 'S3', 'S4'] }], { label: `The Sweep slot at 0° on the design grid: ${SLOT_PTS.map((p, i) => `S${i + 1}${pt(p)}`).join(', ')}, joined in order. It’s a parallelogram whose long edges have slope ${String(SWEEP.slope)}.`, ...o }),
  el('figcaption', { class: 'ls-small' }, 'The Sweep slot at 0°, a slanted parallelogram.'), coordsTable(SLOT_PTS.map((p, i) => ['S' + (i + 1), p]), 'The slot’s corners.'));
export const kiteFigure = () => el('figure', { class: 'ht-fig ht-fig--small' }, gridDrawing([{ pts: KITE_PTS, names: ['K1', 'K2', 'K3', 'K4'] }], { label: `The Classic cutout at 90° on the design grid, a kite symmetric about the y-axis: ${KITE_PTS.map((p, i) => `K${i + 1}${pt(p)}`).join(', ')}. Its diagonals are ${S(CLASSIC.d1)} and ${S(CLASSIC.d2)} mm.` }),
  el('figcaption', { class: 'ls-small' }, 'The Classic cutout at 90°, a kite.'), coordsTable(KITE_PTS.map((p, i) => ['K' + (i + 1), p]), 'The cutout’s corners.'));
export const mountFigure = () => el('figure', { class: 'ht-fig ht-fig--small' }, gridDrawing([{ pts: [FRONT.U, FRONT.L], names: ['U', 'L'] }], { x0: 0, step: 10, label: `The fork’s post-mount bolts on the design grid: U${pt(FRONT.U)} and L${pt(FRONT.L)}, ${RT(FRONT_GAP)} mm apart on the line x = ${FRONT.U[0]}.` }),
  el('figcaption', { class: 'ls-small' }, `The front caliper’s mount bolts, ${RT(FRONT_GAP)} mm apart.`), coordsTable([['U', FRONT.U], ['L', FRONT.L]], 'The mount bolts.'));
export const rearFigure = () => el('figure', { class: 'ht-fig ht-fig--small' }, gridDrawing([{ pts: [[0, 0], REAR.R], names: ['', 'R'], cls: 'ht-move' }], { label: `The rear caliper’s pad centre R${pt(REAR.R)}, ${S(RADIUS[160])} mm from the hub on the H6-160’s edge, along the direction ${vec(REAR.dir)} from the hub.` }),
  el('figcaption', { class: 'ls-small' }, 'The rear pad centre R, on the line from the hub.'), coordsTable([['R', REAR.R]], 'The rear pad centre.'));
export function badgeDrawing(o = {}) {
  const pts = o.scaled ? H_PTS.map(p => dilate(p, BADGE.k, BADGE.C)) : H_PTS;
  return gridDrawing([...(o.scaled ? [{ pts: H_PTS, cls: 'ht-shape ht-shape--old' }] : []), { pts }, ...(o.point ? [{ pts: [BADGE.C], names: ['C'] }, { pts: [BADGE.P], names: ['P'] }] : [])],
    { step: 5, x0: 0, y0: 0, lines: [], label: `The Halfturn H badge, a block letter H, ${o.scaled ? `drawn at ${BADGE.k}× about its corner C${pt(BADGE.C)} over the original` : `with its corner at C${pt(BADGE.C)}`}. ${o.point ? `P${pt(BADGE.P)} is marked.` : ''} It has a vertical and a horizontal line of symmetry and matches itself after a half turn.` });
}
export const badgeFigure = (o = {}) => el('figure', { class: 'ht-fig ht-fig--small' }, badgeDrawing(o), el('figcaption', { class: 'ls-small' }, o.point ? `The badge drawing, with C${pt(BADGE.C)} and P${pt(BADGE.P)}.` : 'The H badge (outline only).'));
export const boltFigure = (o = {}) => el('figure', { class: 'ht-fig ht-fig--small' }, rotorDrawing({ design: 'bolts', ...o }), el('figcaption', { class: 'ls-small' }, 'The six bolt holes, numbered counterclockwise from bolt 1 at (22, 0).'), boltTable());

// ================================================================ Lesson 1: the caliper slide
export function caliperSlide(ctx) {
  const P = ctx.progress; let st = { size: 160, view: 'front', ...(P.getData('slide', {}) || {}) };
  const save = () => P.setData('slide', st, true), root = el('div'), pad = el('div', { class: 'ht-pad' }), out = el('div', { class: 'ht-live', 'aria-live': 'polite' });
  const draw = keepFocus(root, () => {
    const s = st.size, F = frontAt(s), Rr = rearAt(s), v = st.view === 'front' ? F.v : Rr.v;
    put(pad, rotorDrawing({ size: s, design: 'classic', caliper: st.view, label: st.view === 'front' ? `The H6-${s} Classic with the front caliper. The post-mount bolts have slid ${vec(F.v)} to U′${pt(F.U)} and L′${pt(F.L)}, still ${RT(sqrtExact(dist2(F.U, F.L)))} mm apart.` : `The H6-${s} Classic with the rear caliper. The pad centre has slid ${vec(Rr.v)} along the line from the hub, to R′${pt(Rr.R)}.` }));
    put(out, tiles([['Rotor', `H6-${s}: radius ${S(RADIUS[s])} mm`], ['Move from the 160', `(${s} − 160) ÷ 2 = ${S(move(160, s))} mm`], ['Vector', vec(v), 'is-on'], ['Rule', ruleText(v)],
      ...(st.view === 'front' ? [['Upper bolt', `${pt(FRONT.U)} → ${pt(F.U)}`], ['Lower bolt', `${pt(FRONT.L)} → ${pt(F.L)}`], ['Bolts apart', `${RT(sqrtExact(dist2(F.U, F.L)))} mm (fits the 74 mm post mount)`]]
        : [['Pad centre', `${pt(REAR.R)} → ${pt(Rr.R)}`], ['Move length', `${S(move(160, s))} mm, in the direction ${vec(rearVector(10))} per 10 mm`]])]));
  });
  put(root, presets('Rotor size', [segs('Rotor size', sizeItems(), st.size, v => { st.size = v; save(); draw(); })]), presets('View', [segs('Caliper', [{ label: 'Front (fork)', value: 'front' }, { label: 'Rear (frame)', value: 'rear' }], st.view, v => { st.view = v; save(); draw(); })]), pad, out,
    el('p', { class: 'ls-small' }, 'Pick a size: the caliper jumps to its new place (no slide animation). Every readout is exact, from the model; the move is always half the size change.'));
  draw();
  return root;
}

// ================================================================ Lesson 1: the slot mover
export const SLOT_PRESETS = { start: [0, 0], lesson: [-12, 5] };
export function slotMover(ctx) {
  const P = ctx.progress; let st = { v: [0, 0], ...(P.getData('mover', {}) || {}) };
  const save = () => P.setData('mover', st, true);
  const pad = el('div', { class: 'ht-pad ht-pad--focus', tabindex: '0', role: 'group', 'aria-label': 'The design grid. Arrow keys move the slot 1 mm; hold Shift for 5 mm.' }), out = el('div', { class: 'ht-live', 'aria-live': 'polite' });
  const draw = () => {
    const im = SLOT_PTS.map(p => translate(p, st.v)), edges = [[0, 1], [1, 2], [2, 3], [3, 0]];
    const slopeOf = (A, B) => { const d = vectorBetween(A, B); return d[0].zero ? 'undefined' : String(d[1].div(d[0])); };
    put(pad, gridDrawing([{ pts: SLOT_PTS, cls: 'ht-shape ht-shape--old', dim: true }, { pts: im, names: ['S1′', 'S2′', 'S3′', 'S4′'] }], { x0: -30, x1: 80, y0: -30, y1: 50,
      label: `The Sweep slot (dashed) and its image after the move ${vec(st.v)}: ${im.map((p, i) => `S${i + 1}′${pt(p)}`).join(', ')}.` }));
    put(out, tiles([['Vector so far', vec(st.v), 'is-on'], ['Rule', ruleText(st.v)]]),
      table(['Corner', 'Before', 'After'], SLOT_PTS.map((p, i) => [`S${i + 1}`, pt(p), pt(im[i])]), 'Each corner, exact.'),
      table(['Edge', 'Slope before', 'Slope after'], edges.map(([i, j]) => [`S${i + 1}S${j + 1}`, slopeOf(SLOT_PTS[i], SLOT_PTS[j]), slopeOf(im[i], im[j])]), 'Compare: every edge keeps its slope.'));
  };
  const nudge = (dx, dy) => { st.v = [Math.max(-60, Math.min(60, st.v[0] + dx)), Math.max(-60, Math.min(60, st.v[1] + dy))]; save(); draw(); };
  pad.addEventListener('keydown', e => { const m = e.shiftKey ? 5 : 1, d = { ArrowLeft: [-m, 0], ArrowRight: [m, 0], ArrowUp: [0, m], ArrowDown: [0, -m] }[e.key]; if (d) { e.preventDefault(); nudge(...d); } });
  draw();
  return el('div', null, presets('Preset moves', [button('Start (no move)', () => { st.v = SLOT_PRESETS.start.slice(); save(); draw(); }, 'ls-btn--quiet'), button('The lesson’s move ⟨−12, 5⟩', () => { st.v = SLOT_PRESETS.lesson.slice(); save(); draw(); }, 'ls-btn--quiet')]),
    presets('Move the slot', [['←', -1, 0, 'Left 1 mm'], ['→', 1, 0, 'Right 1 mm'], ['↑', 0, 1, 'Up 1 mm'], ['↓', 0, -1, 'Down 1 mm']].map(([t, dx, dy, lab]) => button(t, () => nudge(dx, dy), 'ls-btn--quiet ht-arrowbtn', { 'aria-label': lab }))),
    pad, out, el('p', { class: 'ls-small' }, 'Click the grid, then use the arrow keys (Shift: 5 mm), or the arrow buttons. The slot slides; it never stretches or turns.'));
}

// ================================================================ Lesson 2: the mirror bench
export const MIRRORS = [['x-axis', 'x-axis (the Classic’s 0° line)'], ['y=x', 'y = x (45°)'], ['y-axis', 'y-axis (90°)'], ['y=-x', 'y = −x (135°)'], ['c30', 'the Classic’s 30° line']];
export const MIRROR_ANGLE = { ...LINE_ANGLES, c30: 30 };
export const MIRROR_PRESETS = { x: ['x-axis', null], xy: ['x-axis', 'y-axis'], xd: ['x-axis', 'y=x'], classic: ['x-axis', 'c30'] };
// The image of a point over a mirror: exact for the four rules; the 30° line is drawn only (no simple coordinate rule).
const mirrorOf = (p, m) => (m === 'c30' ? null : reflect(p, m));
const reflF = (p, deg) => { const a = 2 * deg * RAD, x = Number(p[0]), y = Number(p[1]); return [x * Math.cos(a) + y * Math.sin(a), x * Math.sin(a) - y * Math.cos(a)]; };
export function namedTurn(t) { return t === 0 ? 'no turn: back where it started' : `a rotation by ${t}° counterclockwise${t > 180 ? ` (${360 - t}° clockwise)` : ''}`; }
export function mirrorBench(ctx) {
  const P = ctx.progress; let st = { first: 'x-axis', second: null, flip: false, ...(P.getData('bench', {}) || {}) };
  const save = () => P.setData('bench', st, true), root = el('div'), body = el('div');
  const name = m => MIRRORS.find(x => x[0] === m)[1];
  const draw = keepFocus(root, () => {
    const a = MIRROR_ANGLE[st.first], b = st.second ? MIRROR_ANGLE[st.second] : null;
    const one = SLOT_PTS.map(p => reflF(p, a)), two = b === null ? null : one.map(p => reflF(p, b));
    const ex1 = SLOT_PTS.map(p => mirrorOf(p, st.first)), ex2 = b === null || ex1.some(x => !x) || st.second === 'c30' ? null : ex1.map(p => reflect(p, st.second));
    const t = b === null ? null : composeReflections(a, b);
    const lines = [[a, name(st.first).replace(/ \(.*\)/, '')], ...(b === null || b === a ? [] : [[b, name(st.second).replace(/ \(.*\)/, '')]])];
    const shapes = [{ pts: SLOT_PTS, names: ['S1', 'S2', 'S3', 'S4'] }, { pts: one, cls: 'ht-shape ht-shape--one', names: two ? [] : ['S1′', '', '', ''] }, ...(two ? [{ pts: two, cls: 'ht-shape ht-shape--two', names: ['S1″', '', '', ''] }] : [])];
    const fmt = (ex, fl) => ex ? ex.map(pt) : fl.map(p => `≈ (${r2(p[0])}, ${r2(p[1])}) drawn only`);
    put(body,
      el('div', { class: 'ht-pad' }, gridDrawing(shapes, { x0: -60, x1: 60, y0: -60, y1: 60, lines, label: `The Sweep slot S1 to S4 and its image over ${name(st.first)}${b !== null ? `, then over ${name(st.second)}` : ''}. ${t !== null ? 'Together the two mirrors make ' + namedTurn(t) + '.' : ''}` })),
      el('div', { class: 'ht-live', 'aria-live': 'polite' },
        tiles([['First mirror', name(st.first)], ['Second mirror', st.second ? name(st.second) : 'none'], ...(t !== null ? [['Two mirrors make', namedTurn(t), 'is-on'], ['Angle between', `${Math.abs(b - a)}°, doubled: ${t}°`]] : [])]),
        table(['Corner', 'Start', 'After mirror 1', ...(two ? ['After mirror 2'] : [])], SLOT_PTS.map((p, i) => [`S${i + 1}`, pt(p), fmt(ex1, one)[i], ...(two ? [fmt(ex2, two)[i]] : [])]), 'Exact for the four rule lines; the 30° line has no simple coordinate rule, so those corners are drawn only.'),
        t !== null && t % 90 === 0 && ex2 ? el('p', { class: 'ls-small' }, mark(ex2.every((p, i) => pt(p) === pt(rotate(SLOT_PTS[i], t))), `the same as turning every corner ${t}° (the rotation rule)`, 'not a match')) : null),
      el('div', { class: 'ht-flip' }, el('h4', { class: 'ls-h4' }, st.flip ? 'The Sweep from its other side' : 'The Sweep from its own side'),
        rotorDrawing({ design: 'sweep', arrow: true, flip: st.flip, px: 1.5, ext: 95 }),
        el('p', { class: 'ls-small' }, st.flip ? 'Mirrored over the y-axis: the slots lean the other way and the arrow points clockwise.' : 'The arrow points counterclockwise: the drawing’s forward-rolling direction.')));
  });
  const seg1 = el('div'), seg2 = el('div'), flipBox = el('div');
  const build = () => {
    put(seg1, segs('First mirror', MIRRORS.map(([v, l]) => ({ label: l, value: v })), st.first, v => { st.first = v; save(); draw(); }));
    put(seg2, segs('Second mirror', [{ label: 'No second mirror', value: null }, ...MIRRORS.map(([v, l]) => ({ label: l, value: v }))], st.second, v => { st.second = v; save(); draw(); }));
  };
  const flipBtn = button('Flip the rotor', () => { st.flip = !st.flip; flipBtn.setAttribute('aria-pressed', String(st.flip)); save(); draw(); }, 'ls-btn--quiet', { 'aria-pressed': String(!!st.flip) });
  const go = k => { [st.first, st.second] = MIRROR_PRESETS[k]; save(); build(); draw(); };
  put(flipBox, presets('Flip', [flipBtn]));
  put(root, presets('Preset mirrors', [button('x-axis', () => go('x'), 'ls-btn--quiet'), button('x-axis then y-axis', () => go('xy'), 'ls-btn--quiet'), button('x-axis then y = x', () => go('xd'), 'ls-btn--quiet'), button('0° then 30° (the Classic)', () => go('classic'), 'ls-btn--quiet')]),
    el('p', { class: 'ls-small ht-seglabel' }, 'First mirror'), seg1, el('p', { class: 'ls-small ht-seglabel' }, 'Second mirror'), seg2, flipBox, body,
    el('p', { class: 'ls-small' }, 'Images appear in one step. Two mirrors through the hub always make a turn of twice the angle from the first to the second.'));
  build();
  draw();
  return root;
}

// ================================================================ Lesson 3: the turntable
export const TURN_DESIGNS = [['classic', 'Classic'], ['sweep', 'Sweep'], ['bolts', 'Bolts only']];
// Which features land on a match after a turn: bolts and the Classic's cutouts every 60°, the Sweep's slots every 30° (smallestTurn of each count).
export function turnMatches(design, t) {
  const on = n => q360(t).div(smallestTurn(n)).d === 1;
  const rows = [['Bolts', on(6)], ...(design === 'classic' ? [['Cutouts', on(6)]] : design === 'sweep' ? [['Slots', on(12)]] : [])];
  return { rows, all: rows.every(r => r[1]) && on(orderOf(design === 'bolts' ? 'bolts' : design)) };
}
const q360 = t => Frac.of(((t % 360) + 360) % 360);
// Bolt 1's place after a turn: exact on a bolt place (multiples of 60°) or a quarter-turn rule; otherwise drawn only.
export function bolt1After(t) {
  const a = ((t % 360) + 360) % 360;
  if (a % 60 === 0) return `${BOLTS[a / 60].text}, bolt ${a / 60 + 1}’s place`;
  if (a % 90 === 0) return `${pt(rotate(BOLT1, a))}, by the ${a}° rule: no hole there`;
  return 'between holes (drawn only: no 30° coordinate rule)';
}
export function turntable(ctx) {
  const P = ctx.progress; let st = { design: 'classic', turn: 0, matched: [], star: -1, ...(P.getData('turntable', {}) || {}) };
  const save = () => P.setData('turntable', st, true), root = el('div');
  const pad = el('div', { class: 'ht-pad ht-pad--focus', tabindex: '0', role: 'group', 'aria-label': 'The turntable. Left and right arrows turn the rotor 30°.' }), out = el('div', { class: 'ht-live', 'aria-live': 'polite' });
  const draw = () => {
    const M = turnMatches(st.design, st.turn), starBolt = st.star >= 0 ? STAR[st.star] - 1 : null;
    if (M.all && !st.matched.includes(st.turn)) { st.matched = [...st.matched, st.turn].sort((a, b) => a - b); save(); }
    put(pad, rotorDrawing({ design: st.design, turn: st.turn, ghost: true, star: starBolt, match: { bolts: M.rows[0][1], cuts: !!(M.rows[1] && M.rows[1][1]) }, px: 2, ext: 100, label: `${describeRotor({ design: st.design, turn: st.turn })} The dashed circles show where the holes started. ${M.rows.map(([n, ok]) => `${n}: ${ok ? 'on a match' : 'not on a match'}`).join('; ')}.` }));
    put(out, tiles([['Turned', `${st.turn}° counter\u00ADclockwise`], ...M.rows.map(([n, ok]) => [n, ok ? '✓ each lands on a matching one' : '✗ off their places', ok ? 'is-on' : 'is-warn']),
      ['Whole design', M.all ? '✓ looks exactly the same' : '✗ looks different', M.all ? 'is-on' : 'is-warn'], ['Bolt 1 is at', bolt1After(st.turn)],
      ['Matching turns so far', st.matched.filter(a => a > 0).length ? st.matched.filter(a => a > 0).map(a => a + '°').join(', ') : 'none yet (0° always matches)'],
      ['Smallest matching turn', `360 ÷ ${orderOf(st.design)} = ${S(smallestTurn(orderOf(st.design)))}°`]]),
      st.star >= 0 ? el('p', { class: 'ls-p' }, `Star pattern: bolt ${STAR.slice(0, st.star + 1).join(' → ')}. ${st.star === 0 ? 'Start at bolt 1.' : st.star === 3 ? 'Every other bolt done once round: start again at bolt 2.' : `Bolt ${STAR[st.star - 1]} to bolt ${STAR[st.star]}: a 120° turn (two steps of 60°).`}`) : null);
  };
  const step = d => { st.turn = (((st.turn + d) % 360) + 360) % 360; save(); draw(); };
  pad.addEventListener('keydown', e => { const d = { ArrowRight: 30, ArrowLeft: -30, ArrowUp: 30, ArrowDown: -30 }[e.key]; if (d) { e.preventDefault(); step(d); } });
  put(root, presets('Design', [segs('Design', TURN_DESIGNS.map(([v, l]) => ({ label: l, value: v })), st.design, v => { st.design = v; st.matched = []; save(); draw(); })]),
    presets('Turn', [button('Turn back 30°', () => step(-30), 'ls-btn--quiet'), button('Turn 30° counterclockwise', () => step(30), 'ls-btn--primary'), button('Back to 0°', () => { st.turn = 0; save(); draw(); }, 'ls-btn--quiet')]),
    pad, out,
    presets('Star pattern', [button('Star pattern: next bolt', () => { st.star = st.star >= STAR.length - 1 ? 0 : st.star + 1; save(); draw(); }, 'ls-btn--quiet'), button('Clear the star pattern', () => { st.star = -1; save(); draw(); }, 'ls-btn--quiet')]),
    el('p', { class: 'ls-small' }, 'The rotor turns in 30° steps, one redraw at a time. A feature that lands on a matching one is outlined in gold, each bolt number gets a ✓, and the words say it too.'));
  draw();
  return root;
}

// ================================================================ Lesson 4: the size bench
export function sizeFacts(k) {
  const pts = KITE_PTS.map(p => dilate(p, k));
  return { k, pts, side: sqrtExact(dist2(pts[1], pts[2])), area: shoelace(pts) };
}
export function sizeBench(ctx) {
  const P = ctx.progress; let st = { size: 180, mode: 'fixed', half: false, ...(P.getData('sizes', {}) || {}) };
  const save = () => P.setData('sizes', st, true), root = el('div'), pad = el('div', { class: 'ht-pad' }), out = el('div', { class: 'ht-live', 'aria-live': 'polite' });
  const draw = keepFocus(root, () => {
    const k = st.half ? new Frac(1, 2) : scale(160, st.size), Fx = sizeFacts(k), all = st.half || st.mode === 'all', boltR = all ? k.mul(BOLT_R) : Frac.of(BOLT_R), fits = boltR.eq(BOLT_R);
    put(pad, rotorDrawing({ size: st.half ? 160 : st.size, k, dilateAll: all, design: 'classic', px: 2, ext: 108, label: st.half ? `The H6-160 drawn at half size (k = 1/2): radius ${S(RADIUS[160].div(2))} mm on the page, everything scaled.` : `The Classic dilated from the hub by k = ${FR(k)} to the H6-${st.size}; the bolt circle ${all ? `dilated too, to radius ${S(boltR)}: off the hub’s pattern` : `kept at radius ${BOLT_R}: it fits the hub`}.` }));
    put(out, tiles([['Scale factor k', st.half ? '1/2 (half-size print)' : `${S(RADIUS[st.size])} ÷ ${S(RADIUS[160])} = ${FR(k)}`, 'is-on'], ['Edge radius', `${S(RADIUS[160].mul(k))} mm`],
      ['Cutout corners', Fx.pts.map((p, i) => `K${i + 1}′${pt(p)}`).join(', ')], ['Side K2′K3′', `${RT(Fx.side)} mm (× k)`], ['Cutout area', `${S(CLASSIC.area)} × k² = ${Fx.area.d === 1 || String(Fx.area.n / Fx.area.d).split('.')[1]?.length <= 2 ? S(Fx.area) : '≈ ' + r2(Fx.area)} mm²`],
      ['Angles', 'unchanged'], ['Bolt circle', st.half ? `radius ${S(boltR)} on the page (a drawing, not a part)` : `radius ${S(boltR)} mm`, st.half ? '' : fits ? 'is-on' : 'is-warn']]),
      st.half ? null : el('p', { class: 'ls-p' }, mark(fits, `fits the hub: the six bolts stay on the radius-${BOLT_R} circle (Halfturn’s way).`, `off the hub’s pattern: bolt 1 would be at ${pt(dilate(BOLT1, k))}, not ${pt(BOLT1)}.`)));
  });
  put(root, presets('Rotor size', [segs('Rotor size', sizeItems(), st.size, v => { st.size = v; st.half = false; save(); draw(); })]),
    presets('Bolt circle', [segs('Bolt circle', [{ label: 'Halfturn’s way: bolt circle fixed', value: 'fixed' }, { label: 'Dilate everything', value: 'all' }], st.mode, v => { st.mode = v; save(); draw(); })]),
    presets('Print', [button('Half-size print of the 160', () => { st.half = !st.half; save(); draw(); }, 'ls-btn--quiet', { 'data-key': 'half' })]), pad, out,
    el('p', { class: 'ls-small' }, 'Lengths go up by k and area by k²; the angles never change. The hub fit is the one thing a real size change keeps fixed.'));
  draw();
  return root;
}

// ================================================================ Lesson 5: the pattern designer
export const PATTERN_PRESETS = { classic: { name: 'Classic (6 symmetric, bolts)', m: 6, style: 'symmetric', bolts: true }, sweep: { name: 'Sweep (12 slanted, bolts)', m: 12, style: 'slanted', bolts: true }, eight: { name: '8 slanted slots with 6 bolts', m: 8, style: 'slanted', bolts: true } };
export function patternDrawing(m, slanted, bolts, o = {}) {
  const c = canvas(-95, 95, -95, 95, o.px || 2.2), kids = [c.paper(), c.circle([0, 0], 80, 'ht-rotor'), c.circle([0, 0], 12, 'ht-hub')];
  const F = patternFacts(m, slanted, bolts);
  if (!slanted) for (let i = 0; i < F.lines; i++) kids.push(mirrorLine(c, (180 * i) / F.lines, 92, i === 0 ? 'mirror' : null));
  const cut = slanted ? SLOT_PTS.map(p => [Number(p[0]) * 0.95, Number(p[1]) * 0.95]) : [[38, 0], [48, 6], [66, 0], [48, -6]];
  const shrink = Math.min(1, 9 / m * 1.15);
  for (let i = 0; i < m; i++) kids.push(c.poly(cut.map(p => turnF([p[0], p[1] * (slanted ? shrink : Math.min(1, 8 / m * 1.5))], (360 * i) / m)), 'ht-cut'));
  if (bolts) BOLT_ANGLES.forEach(a => kids.push(c.circle(turnF([BOLT_R, 0], a), 3.2, 'ht-bolt')));
  return c.done(kids, o.label || `A design with ${m} ${slanted ? 'slanted' : 'symmetric'} slots${bolts ? ' and the six bolts, slot 1 lined up with bolt 1' : ''}: ${F.lines} line${F.lines === 1 ? '' : 's'} of symmetry, order ${F.order}.`, 'ht-draw--pattern');
}
export function patternDesigner(ctx) {
  const P = ctx.progress; let st = { m: 12, style: 'slanted', bolts: true, ...(P.getData('designer', {}) || {}) };
  const save = () => P.setData('designer', st, true), root = el('div'), pad = el('div', { class: 'ht-pad' }), out = el('div', { class: 'ht-live', 'aria-live': 'polite' }), ctl = el('div');
  const draw = keepFocus(root, () => {
    const F = patternFacts(st.m, st.style === 'slanted', st.bolts);
    put(pad, patternDrawing(st.m, st.style === 'slanted', st.bolts));
    put(out, tiles([['Slots', `${st.m}, ${st.style}`], ['Bolts', st.bolts ? 'six, lined up with slot 1' : 'off'], ['Lines of symmetry', `${F.lines}${st.style === 'slanted' ? ' (a slanted slot has no mirror line)' : ''}`, F.lines ? 'is-on' : 'is-warn'],
      ['Order', st.bolts ? `greatest common factor of ${st.m} and 6 = ${F.order}` : `${F.order}`, 'is-on'], ['Smallest turn', `360 ÷ ${F.order} = ${S(F.turn)}°`], ['Arrow needed?', F.arrow ? '✓ yes: no mirror line' : 'no: it has mirror lines', F.arrow ? 'is-warn' : 'is-on']]));
  });
  const build = () => {
    const sl = slider({ label: 'Number of slots', min: 3, max: 24, step: 1, value: st.m, describe: v => `${v} slots`, onInput: v => { st.m = v; save(); draw(); } });
    put(ctl, sl.node, presets('Slot style', [segs('Slot style', [{ label: 'Symmetric', value: 'symmetric' }, { label: 'Slanted', value: 'slanted' }], st.style, v => { st.style = v; save(); draw(); })]),
      presets('Bolts', [segs('Bolts', [{ label: 'Six bolts on', value: true }, { label: 'Bolts off', value: false }], st.bolts, v => { st.bolts = v; save(); draw(); })]));
  };
  put(root, presets('Preset designs', Object.values(PATTERN_PRESETS).map(D => button(D.name, () => { st = { m: D.m, style: D.style, bolts: D.bolts }; save(); build(); draw(); }, 'ls-btn--quiet'))), ctl, pad, out,
    el('p', { class: 'ls-small' }, 'The designer lines slot 1 up with bolt 1. Order = the greatest common factor of the slot and bolt counts; any slanted pattern needs an arrow.'));
  build(); draw();
  return root;
}
export { FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, STAR_FACT, CENTER_LOCK, ARROW_FACT };

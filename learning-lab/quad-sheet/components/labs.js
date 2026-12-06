// Quad Sheet: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js) or the kit's exact rules, never
// from the picture: positions use floating-point coordinates to RENDER only,
// and no graded answer reads a drawn position. The sheet is a generic
// topographic-style drawing (a grid, decorative contours, labelled trails, a
// scale bar), never a copy of a real USGS sheet (B8). Trails are told apart
// by label and line style (solid, dashed, dotted), never colour alone.
// Controls work by keyboard (radio groups, native sliders, buttons, arrow
// keys on the move pad) and by tap. Every drawing comes with a text
// description and a table. Nothing animates: each change redraws in one step,
// so reduced motion needs nothing extra. Settings are kept in the lab's
// progress (getData / setData) so the report can show which tools were used.

import { el, svg, put, button } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { speakNotation, hypotenuse, surdText } from '../../lesson-kit/triangles.js';
import { Frac, q, S, r2, pt, vec, FR, SCALE, POCKET_SCALE, ALASKA, MILE, ftPerIn, toFt, toMap, toMiles, WINDOW, PAGE, PTS, NAMES, TRAILS, TRAIL, PQ, QR, PR, LOOP, ANGLE_P, LOOP_AREA, MAIN_LOOP, KNOB_LOOP, SPUR_LOOP,
  middleAt, isParallel, ratios, similar, K, MOVE, POCKET, translate, dilate, RIDGE, RIDGE_VOL, BOARD, EXAGGERATION, scaled } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
export const voice = text => (typeof text === 'string' && speakNotation(text) !== text ? sym(text, speakNotation(text)) : text);
export const tiles = items => el('div', { class: 'qs-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'qs-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'qs-tile-k' }, voice(k)), el('p', { class: 'qs-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table qs-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(c)) : el('th', { scope: 'row' }, voice(c))))))));
export const notes = (...ts) => el('div', { class: 'qs-notes' }, ts.map(t => el('p', { class: 'ls-small qs-note' }, voice(t))));
export const description = text => el('details', { class: 'ms-explain qs-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(text)));
// Redraw a tool without losing keyboard focus: if focus was on a control inside `root`, put it back on the redrawn control with the same key.
const focusKey = e => [e.tagName, e.getAttribute('role') || '', e.dataset.key || e.getAttribute('aria-label') || e.textContent.trim()].join('|');
const keepFocus = (root, paint) => () => {
  const a = document.activeElement, k = a && a !== document.body && root.contains(a) ? focusKey(a) : null;
  paint();
  if (k && !root.contains(a)) [...root.querySelectorAll('button, [tabindex="0"], input')].find(e => focusKey(e) === k)?.focus();
};
const presets = (label, items) => el('div', { class: 'qs-presets', role: 'group', 'aria-label': label }, items);
const mark = (ok, yes, no) => el('span', { class: 'qs-mark ' + (ok ? 'is-on' : 'is-off') }, el('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : '✗ '), ok ? yes : no);
const approx = v => { const f = q(v); return f.mul(100).d === 1 ? S(f) : '≈ ' + S(r2(f)); };
const exactLen = (A, B) => { const h = hypotenuse(q(B[0]).sub(A[0]), q(B[1]).sub(A[1])); return h.rad === 1 ? { v: h.coef, text: S(h.coef) } : { v: q(r2(h.value)), text: `${surdText(h)} ≈ ${r2(h.value).toFixed(2)}` }; };

// ---------------------------------------------------------------- drawing helpers (rendering only)
// A canvas in map inches, y up; k = pixels per inch.
function canvas(x0, x1, y0, y1, k) {
  const X = x => (x - x0) * k, Y = y => (y1 - y) * k, N = p => p.map(Number);
  const c = {
    X, Y, k, w: (x1 - x0) * k, h: (y1 - y0) * k,
    line: (a, b, cls) => { a = N(a); b = N(b); return svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: cls }); },
    text: (p, t, cls, dx = 0, dy = 0) => { p = N(p); return svg('text', { x: X(p[0]) + dx, y: Y(p[1]) + dy, class: cls }, t); },
    dot: (p, r, cls) => { p = N(p); return svg('circle', { cx: X(p[0]), cy: Y(p[1]), r, class: cls }); },
    rect: (x, y, w, h, cls) => svg('rect', { x: X(Number(x)), y: Y(Number(y) + Number(h)), width: Number(w) * k, height: Number(h) * k, class: cls }),
    poly: (pts, cls) => svg('polygon', { points: pts.map(N).map(p => X(p[0]) + ',' + Y(p[1])).join(' '), class: cls }),
    ellipse: (p, rx, ry, cls) => svg('ellipse', { cx: X(p[0]), cy: Y(p[1]), rx: rx * k, ry: ry * k, class: cls }),
    done: (kids, label, cls, attrs = {}) => svg('svg', { viewBox: `0 0 ${c.w} ${c.h}`, width: Math.round(c.w), class: 'qs-draw' + (cls ? ' ' + cls : ''), role: 'img', 'aria-label': speakNotation(label), ...attrs }, kids)
  };
  return c;
}
// Labels near the Middle Line, offset in pixels so they stay clear at every drawing size: S below-right of its point (clear of Creek Climb's
// name, left of the trail); U straight below its point; "Middle Line" on two short lines just above its segment; "Return Run" outside, under its own line.
// In the connector planner U moves along the whole of Return Run, so its label sits inside the triangle (straight above U), away from
// "Return Run" (outside) and from S's label (below) when the two points are close.
const LABEL_AT = { S: [12, 18], U: [0, 22], movingU: [0, -10] };
const STYLE = { solid: 'qs-trail', dashed: 'qs-trail qs-trail--dashed', dotted: 'qs-trail qs-trail--dotted' };
const KNOB = [2.7, 3.7];   // Cinder Knob's summit on the sheet (decorative contours only)
const CONTOURS = [[0.25, 0.2], [0.5, 0.4], [0.75, 0.6], [1.0, 0.8], [1.2, 0.95]];
// The trails, the points, the knob's contours and the grid, drawn on canvas c after the map transform f (sheet inches → canvas inches).
function network(c, f, o = {}) {
  const T = p => f(p), unit = o.unit || 1, kids = [];
  if (o.grid !== false) for (let x = 0; x <= WINDOW.w; x += 0.5) kids.push(c.line(T([x, 0]), T([x, WINDOW.h]), x % 1 ? 'qs-grid' : 'qs-grid qs-grid--inch'));
  if (o.grid !== false) for (let y = 0; y <= WINDOW.h; y += 0.5) kids.push(c.line(T([0, y]), T([WINDOW.w, y]), y % 1 ? 'qs-grid' : 'qs-grid qs-grid--inch'));
  for (const [rx, ry] of CONTOURS) { const ctr = T(KNOB); kids.push(c.ellipse(ctr, rx * unit, ry * unit, 'qs-contour')); }
  kids.push(c.text(T([KNOB[0], KNOB[1] - 0.05]), 'Cinder Knob', 'qs-place'));
  for (const t of TRAILS) kids.push(c.line(T(PTS[t.from]), T(PTS[t.to]), STYLE[t.style] + (o.highlight === t.id || o.highlight === 'loop' ? ' is-lit' : '')));
  if (o.middle) kids.push(c.line(T(PTS.S), T(PTS.U), 'qs-trail qs-trail--middle'));
  for (const [n, dx, dy] of [['P', -14, 18], ['Q', -14, -8], ['R', 14, -8]]) kids.push(c.dot(T(PTS[n]), 5, 'qs-pt'), c.text(T(PTS[n]), n, 'qs-label', dx, dy));
  if (o.middle) for (const n of ['S', 'U']) kids.push(c.dot(T(PTS[n]), 4, 'qs-pt qs-pt--small'), c.text(T(PTS[n]), n, 'qs-label', ...LABEL_AT[n]));
  if (o.trailLabels !== false) {
    const cc = T([0.84, 1.75]).map(Number), ccx = c.X(cc[0]), ccy = c.Y(cc[1]);   // Creek Climb's name runs up beside its trail
    kids.push(svg('text', { x: ccx, y: ccy, class: 'qs-seglabel', transform: `rotate(-90 ${ccx} ${ccy})` }, 'Creek Climb'), c.text(T([2, 2.68]), 'Ridge Traverse', 'qs-seglabel'), c.text(T([2.2, 1.9]), 'Return Run', 'qs-seglabel qs-seglabel--start', 8, 18));   // (2.2, 1.9) is on Return Run
    if (o.middle) kids.push(c.text(T(PTS.S), 'Middle', 'qs-seglabel qs-seglabel--start', 8, -26), c.text(T(PTS.S), 'Line', 'qs-seglabel qs-seglabel--start', 8, -8));   // two short lines just above the segment, inside the triangle
  }
  return kids;
}
const sheetTable = (middle) => table(['Point', 'Sheet coordinates (in)', 'What it is'], ['P', 'Q', 'R', ...(middle ? ['S', 'U'] : [])].map(n => [n, pt(PTS[n]), NAMES[n]]), 'Points on the sheet, in map inches from the corner O of the 4 × 5 in window.');
export const SHEET_TEXT = `The sheet: a 4 by 5 inch map window with a half-inch grid. Cinder Knob’s contours ring a summit near the top. The trailhead P${pt(PTS.P)}, Knob Junction Q${pt(PTS.Q)} and Ash Saddle R${pt(PTS.R)} form a right triangle: Creek Climb runs north from P to Q (solid line, ${S(PQ)} in), Ridge Traverse east from Q to R (dashed, ${S(QR)} in), and Return Run straight back from R to P (dotted, ${S(PR)} in).`;

// The 1:24,000 sheet (every lesson). o: { highlight, middle, px, scaleBar, label }
export function sheetDrawing(o = {}) {
  const alt = o.altScale, px = o.px || 96, c = canvas(-0.25, WINDOW.w + 0.25, alt ? -0.95 : -0.55, WINDOW.h + 0.2, px), kids = [c.rect(0, 0, WINDOW.w, WINDOW.h, 'qs-paper')];
  kids.push(...network(c, p => p, o));
  const bar = o.scaleBar === false ? [] : [c.line([0.2, -0.3], [1.2, -0.3], 'qs-bar'), c.line([0.2, -0.36], [0.2, -0.24], 'qs-bar'), c.line([1.2, -0.36], [1.2, -0.24], 'qs-bar'), c.text([1.35, -0.3], alt ? `Sheet 1:${S(SCALE)} · 1 in = ${S(ftPerIn(SCALE))} ft` : `1 in = ${S(ftPerIn(SCALE))} ft · 1:${S(SCALE)}`, 'qs-bar-t', 0, 4)];
  if (alt && o.scaleBar !== false) {   // the chosen scale's bar: 1,000 ft drawn at 1:n (spec A6 L1 item 6)
    const len = q(1000).div(ftPerIn(alt)), x1 = 0.2 + Number(len);
    bar.push(c.line([0.2, -0.7], [x1, -0.7], 'qs-bar'), c.line([0.2, -0.76], [0.2, -0.64], 'qs-bar'), c.line([x1, -0.76], [x1, -0.64], 'qs-bar'), c.text([x1 + 0.15, -0.7], `At 1:${S(alt)} · 1,000 ft${approx(len).startsWith('≈') ? ' ' : ' = '}${approx(len)} in`, 'qs-bar-t', 0, 4));
  }
  return el('figure', { class: 'qs-fig' }, c.done([...kids, ...bar], o.label || SHEET_TEXT), description(SHEET_TEXT + (o.middle ? ` The Middle Line runs from S${pt(PTS.S)} on Creek Climb to U${pt(PTS.U)} on Return Run, parallel to Ridge Traverse.` : '') + (alt ? ` Below the sheet’s own scale bar, a second bar shows 1,000 ft at 1:${S(alt)}: ${approx(q(1000).div(ftPerIn(alt)))} in.` : '')), sheetTable(o.middle));
}

// The pocket map on a Letter page (Lesson 3 and the ride map). st: { k, move, stretch }
export function pageDrawing(st = {}, o = {}) {
  const k = q(st.k === undefined ? K : st.k), m = (st.move || MOVE).map(v => q(v)), sx = st.stretch ? PAGE.w.div(WINDOW.w) : k, sy = st.stretch ? PAGE.h.div(WINDOW.h) : k;
  const f = p => [q(p[0]).mul(sx).add(st.stretch ? 0 : m[0]), q(p[1]).mul(sy).add(st.stretch ? 0 : m[1])];
  const px = o.px || 40, c = canvas(-0.3, Number(PAGE.w) + 0.3, -0.3, Number(PAGE.h) + 0.3, px);
  const kids = [c.rect(0, 0, PAGE.w, PAGE.h, 'qs-page'), c.text([Number(PAGE.w) / 2, Number(PAGE.h) - 0.25], 'Letter page, 8.5 × 11 in', 'qs-page-t')];
  const lo = f([0, 0]), hi = f([WINDOW.w, WINDOW.h]);
  kids.push(c.rect(lo[0], lo[1], hi[0].sub(lo[0]), hi[1].sub(lo[1]), 'qs-paper qs-paper--map'));
  kids.push(...network(c, p => f(p).map(Number), { ...o, grid: true, unit: Number(st.stretch ? sx : k), trailLabels: Number(k) >= 1.5 || st.stretch }));
  const label = st.stretch ? `The window stretched to fill the page: × ${S(sx)} across and × ${S(sy)} up. Not similar: the triangle of trails changes shape.` : `The sheet dilated by ${S(k)} from O, then moved ${vec(m)}: the window is ${S(q(WINDOW.w).mul(k))} × ${S(q(WINDOW.h).mul(k))} in, with P at ${pt(f(PTS.P))}, Q at ${pt(f(PTS.Q))} and R at ${pt(f(PTS.R))}.`;
  return c.done(kids, label, 'qs-draw--page');
}

// Two triangles side by side (Lesson 3's loop tester): sides as [legA, legB, hyp] right triangles drawn from their two shorter sides when they are right, else from the three sides.
export function loopsDrawing(A, B, names) {
  const px = 60, c = canvas(-0.2, 5.6, -0.4, 3, px), kids = [];
  const tri = (sides, x0, cls, name) => {
    const [a, b, h] = sides.map(Number).sort((u, v) => u - v);
    const cx = (a * a + h * h - b * b) / (2 * h), cy = Math.sqrt(Math.max(0, a * a - cx * cx));   // apex from the base h
    const pts = [[x0, 0], [x0 + h, 0], [x0 + cx, cy]];
    return [c.poly(pts, cls), c.text([x0 + h / 2, -0.22], `${name}: ${sides.map(S).join(', ')} in`, 'qs-seglabel')];
  };
  kids.push(...tri(A, 0, 'qs-shape', names[0]), ...tri(B, 2.9, 'qs-shape qs-shape--two', names[1]));
  return c.done(kids, `${names[0]} with sides ${A.map(S).join(', ')} in, and ${names[1]} with sides ${B.map(S).join(', ')} in, each drawn on its longest side.`, 'qs-draw--loops');
}

// The ridge piece (Lesson 4): a triangular prism in an oblique view. o: { k, exaggerate }
export function ridgeDrawing(o = {}) {
  const k = Number(o.k || 1), e = Number(o.exaggerate || 1), b = Number(RIDGE.base) * k, h = Number(RIDGE.height) * k * e, L = Number(RIDGE.length) * k;
  const px = 40, dx = 0.5, dy = 0.35, c = canvas(-0.3, 4 * 3 * 0.5 + 5, -0.6, 4, px);
  const back = p => [p[0] + L * dx, p[1] + L * dy];
  const F = [[0, 0], [b, 0], [b / 2, h]], B = F.map(back);
  const kids = [c.poly(F, 'qs-solid'), c.poly([F[1], B[1], B[2], F[2]], 'qs-solid qs-solid--side'), c.poly([F[0], B[0], B[2], F[2]], 'qs-solid qs-solid--top'),
    c.text([b / 2, -0.3], `${S(q(RIDGE.base).mul(o.k || 1))} in wide`, 'qs-seglabel'), c.text([b / 2 + 0.05, h / 2], `${S(q(RIDGE.height).mul(o.k || 1).mul(e))} in tall`, 'qs-seglabel', 34),
    c.text([b + L * dx / 2 + 0.2, L * dy / 2 - 0.15], `${S(q(RIDGE.length).mul(o.k || 1))} in long`, 'qs-seglabel', 40)];
  return c.done(kids, `The ridge piece, a triangular prism ${S(q(RIDGE.base).mul(o.k || 1))} in wide, ${S(q(RIDGE.height).mul(o.k || 1).mul(e))} in tall and ${S(q(RIDGE.length).mul(o.k || 1))} in long${e > 1 ? `, with heights stretched × ${e}` : ''}.`, 'qs-draw--ridge');
}

// ---------------------------------------------------------------- L1: the map table
const SCALES = [{ label: '1:24,000', value: SCALE }, { label: '1:12,000', value: POCKET_SCALE }, { label: '1:63,360', value: ALASKA }];
const PICKS = [...TRAILS.map(t => ({ label: t.name, value: t.id })), { label: 'The loop', value: 'loop' }, { label: 'Two points', value: 'points' }];
export function mapTable(ctx) {
  const P = ctx.progress; let st = { pick: 'creek', scale: SCALE, a: 'S', b: 'R', ...(P.getData('table', {}) || {}) };
  const save = () => P.setData('table', st, true), root = el('div'), pad = el('div', { class: 'qs-pad' }), pts = el('div'), out = el('div', { class: 'qs-live', 'aria-live': 'polite' });
  const draw = keepFocus(root, () => {
    let sheetIn, label;
    if (st.pick === 'loop') { sheetIn = { v: LOOP, text: S(LOOP) }; label = 'The loop: Creek Climb, Ridge Traverse and Return Run'; }
    else if (st.pick === 'points') { sheetIn = exactLen(PTS[st.a], PTS[st.b]); label = `Straight from ${st.a} to ${st.b}`; }
    else { sheetIn = { v: TRAIL[st.pick].len, text: S(TRAIL[st.pick].len) }; label = TRAIL[st.pick].name; }
    const feet = toFt(sheetIn.v), mapHere = toMap(feet, st.scale), sameSheet = st.a === st.b;
    put(pad, sheetDrawing({ highlight: st.pick === 'points' ? null : st.pick, middle: st.pick === 'points', px: 88, altScale: st.scale }));
    put(pts, st.pick === 'points' ? presets('Two points', [segs('From', ['P', 'Q', 'R', 'S', 'U'].map(n => ({ label: 'From ' + n, value: n })), st.a, v => { st.a = v; save(); draw(); }), segs('To', ['P', 'Q', 'R', 'S', 'U'].map(n => ({ label: 'To ' + n, value: n })), st.b, v => { st.b = v; save(); draw(); })]) : null);
    put(out, sameSheet && st.pick === 'points' ? el('p', { class: 'ls-p' }, 'Pick two different points.') : tiles([['Measuring', label], ['On the 1:24,000 sheet', `${sheetIn.text} in`],
      ['Ground inches', `${st.pick === 'points' && sheetIn.text.includes('≈') ? '≈ ' : ''}${S(q(sheetIn.v).mul(SCALE))} in`], ['Ground feet', `÷ 12 = ${st.pick === 'points' && sheetIn.text.includes('≈') ? '≈ ' : ''}${S(feet)} ft`, 'is-on'], ['Miles', `÷ ${S(MILE)} ${approx(toMiles(feet)).startsWith('≈') ? '' : '= '}${approx(toMiles(feet))} mi`],
      [`On a 1:${S(st.scale)} map`, `${approx(mapHere)} in (1 in = ${S(ftPerIn(st.scale))} ft)`]]));
  });
  put(root, presets('What to measure', [segs('What to measure', PICKS, st.pick, v => { st.pick = v; save(); draw(); })]), pts, presets('Map scale', [segs('Map scale', SCALES, st.scale, v => { st.scale = v; save(); draw(); })]), pad, out,
    el('p', { class: 'ls-small' }, 'Pick a trail or two points: the ruler readout fills in the chain map inches → ground inches → feet → miles. Switch the scale to see the same ground length drawn at another size: the second scale bar shows 1,000 ft at the chosen scale. Every readout is exact, from the model.'));
  draw();
  return root;
}

// ---------------------------------------------------------------- L2: the connector planner
export function connectorPlanner(ctx) {
  const P = ctx.progress; let st = { ps: 6, tilt: false, ...(P.getData('connector', {}) || {}) };
  const save = () => P.setData('connector', st, true), root = el('div'), pad = el('div', { class: 'qs-pad' }), out = el('div', { class: 'qs-live', 'aria-live': 'polite' });
  const draw = keepFocus(root, () => {
    const m = middleAt(q(st.ps, 10)), tilted = m.PU.add(q(3, 10)), PU = !st.tilt ? m.PU : Number(tilted) < Number(PR) - 0.1 ? tilted : m.PU.sub(q(3, 10)), UR = PR.sub(PU);   // tilted: U moved 0.3 in along Return Run
    const S0 = [q(PTS.P[0]), q(PTS.P[1]).add(m.PS)], U0 = [q(PTS.P[0]).add(PU.mul(QR).div(PR)), q(PTS.P[1]).add(PU.mul(PQ).div(PR))];
    const par = isParallel(m.PS, m.SQ, PU, UR), su = exactLen(S0, U0);
    const c = canvas(-0.25, WINDOW.w + 0.25, -0.2, WINDOW.h + 0.2, 88), kids = [c.rect(0, 0, WINDOW.w, WINDOW.h, 'qs-paper'), ...network(c, p => p, { middle: false, trailLabels: true }), c.line(S0, U0, 'qs-trail qs-trail--middle'), c.dot(S0, 5, 'qs-pt'), c.dot(U0, 5, 'qs-pt'), c.text(S0, 'S', 'qs-label', ...LABEL_AT.S), c.text(U0, 'U', 'qs-label', ...LABEL_AT.movingU)];
    put(pad, c.done(kids, `The connector from S${pt(S0)} on Creek Climb to U on Return Run${par ? ', parallel to Ridge Traverse' : ', tilted: not parallel to Ridge Traverse'}.`));
    put(out, tiles([['PS', `${S(m.PS)} in`], ['SQ', `${S(m.SQ)} in`], ['PU', `${S(PU)} in`], ['UR', `${S(UR)} in`], ['PS/SQ', FR(m.PS.div(m.SQ))], ['PU/UR', FR(PU.div(UR))],
      ['The connector SU', par ? `${S(m.SU)} in → ${S(toFt(m.SU))} ft` : `${su.text} in`, par ? 'is-on' : 'is-warn']]), el('p', { class: 'ls-p' }, mark(par, 'parallel: the two ratios are equal.', 'not parallel: the two ratios differ.')));
  });
  const step = d => { st.ps = Math.min(14, Math.max(1, st.ps + d)); save(); draw(); };
  put(root, presets('Move S along Creek Climb', [button('S down 0.1 in', () => step(-1), 'ls-btn--quiet qs-arrowbtn', { 'data-key': 'down' }), button('S up 0.1 in', () => step(1), 'ls-btn--quiet qs-arrowbtn', { 'data-key': 'up' }),
    button('The Middle Line (PS = 0.6)', () => { st.ps = 6; st.tilt = false; save(); draw(); }, 'ls-btn--quiet', { 'data-key': 'preset' })]),
    presets('Connector', [segs('Connector', [{ label: 'Parallel to Ridge Traverse', value: false }, { label: 'Tilted', value: true }], st.tilt, v => { st.tilt = v; save(); draw(); })]), pad, out,
    el('p', { class: 'ls-small' }, 'Step S along Creek Climb in 0.1 in steps. The ratios match exactly when, and only when, the connector is parallel.'));
  draw();
  return root;
}

// ---------------------------------------------------------------- L3: the enlarger and the loop tester
export function enlarger(ctx) {
  const P = ctx.progress; let st = { k: 2, mx: 1, my: 2, stretch: false, ...(P.getData('enlarger', {}) || {}) };   // move in quarter inches
  const save = () => P.setData('enlarger', st, true), root = el('div'), pad = el('div', { class: 'qs-pad', tabindex: '0', role: 'group', 'aria-label': 'Move pad: arrow keys move the map on the page by 0.25 in' }), out = el('div', { class: 'qs-live', 'aria-live': 'polite' });
  const kq = () => q(Math.round(st.k * 8), 8), mv = () => [q(st.mx, 4), q(st.my, 4)];
  const ks = slider({ label: 'Scale factor k', min: 0.5, max: 2.5, step: 0.125, value: st.k, onInput: v => { st.k = v; st.stretch = false; save(); draw(); }, format: v => S(q(Math.round(v * 8), 8)) });
  const draw = keepFocus(root, () => {
    const k = kq(), m = mv(), im = n => (st.stretch ? [PTS[n][0].mul(PAGE.w.div(WINDOW.w)), PTS[n][1].mul(PAGE.h.div(WINDOW.h))] : translate(dilate(PTS[n], k), m));
    const lo = st.stretch ? [q(0), q(0)] : m, hi = st.stretch ? [PAGE.w, PAGE.h] : [m[0].add(k.mul(WINDOW.w)), m[1].add(k.mul(WINDOW.h))];
    const fits = Number(lo[0]) >= 0 && Number(lo[1]) >= 0 && Number(hi[0]) <= Number(PAGE.w) && Number(hi[1]) <= Number(PAGE.h);
    const lens = st.stretch ? TRAILS.map(t => exactLen(im(t.from), im(t.to))) : MAIN_LOOP.map(x => ({ v: x.mul(k), text: S(x.mul(k)) })), sides = lens.map(l => l.text);
    const sideRatios = lens.map((l, i) => l.text.includes('≈') ? approx(q(l.v).div(MAIN_LOOP[i])) : S(q(l.v).div(MAIN_LOOP[i])));   // image side ÷ sheet side, in the order Creek Climb, Ridge Traverse, Return Run
    const angle = st.stretch ? Math.round(Math.atan2(Number(im('R')[0].sub(im('P')[0])), Number(im('R')[1].sub(im('P')[1]))) * 180 / Math.PI) : ANGLE_P;
    put(pad, pageDrawing({ k, move: m, stretch: st.stretch }, { px: 40 }));
    put(out, tiles([['k', st.stretch ? `× ${S(PAGE.w.div(WINDOW.w))} across, × ${S(PAGE.h.div(WINDOW.h))} up` : S(k), 'is-on'], ['Move', st.stretch ? 'none' : vec(m)],
      ['P′, Q′, R′', ['P', 'Q', 'R'].map(n => pt(im(n))).join(', ')], ['Loop sides', sides.join(', ') + ' in'], ['Ratios to the sheet', sideRatios.join(', '), st.stretch ? 'is-warn' : 'is-on'], ['Angle at P', `${st.stretch ? '≈ ' : ''}${angle}°`],
      ['Fits the page', fits ? 'yes' : 'no', fits ? 'is-on' : 'is-warn']]),
      el('p', { class: 'ls-p' }, mark(!st.stretch, `similar to the sheet: every length × ${S(k)}, every angle the same.`, 'not similar: two different factors, so the angle at P changes.')));
  });
  const nudge = (dx, dy) => { st.mx += dx; st.my += dy; st.stretch = false; save(); draw(); };
  pad.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); nudge(...d); } });
  put(root, ks.node, presets('Move the map', [button('← 0.25 in', () => nudge(-1, 0), 'ls-btn--quiet qs-arrowbtn', { 'data-key': 'left', 'aria-label': 'Move left 0.25 in' }), button('→ 0.25 in', () => nudge(1, 0), 'ls-btn--quiet qs-arrowbtn', { 'data-key': 'right', 'aria-label': 'Move right 0.25 in' }),
    button('↑ 0.25 in', () => nudge(0, 1), 'ls-btn--quiet qs-arrowbtn', { 'data-key': 'upm', 'aria-label': 'Move up 0.25 in' }), button('↓ 0.25 in', () => nudge(0, -1), 'ls-btn--quiet qs-arrowbtn', { 'data-key': 'downm', 'aria-label': 'Move down 0.25 in' })]),
    presets('Presets', [button('The pocket map (k 2, ⟨0.25, 0.5⟩)', () => { st = { k: 2, mx: 1, my: 2, stretch: false }; ks.set(2); save(); draw(); }, 'ls-btn--quiet', { 'data-key': 'pocket' }),
      button('Largest fit (k 2.125)', () => { st = { k: 2.125, mx: 0, my: 1, stretch: false }; ks.set(2.125); save(); draw(); }, 'ls-btn--quiet', { 'data-key': 'fit' }),
      button('Stretch to fill', () => { st.stretch = true; save(); draw(); }, 'ls-btn--quiet', { 'data-key': 'stretch' })]), pad, out,
    el('p', { class: 'ls-small' }, 'Slide k, then move the map with the buttons or the arrow keys on the page. The map redraws in place. Readouts are exact, from the model.'));
  draw();
  return root;
}
export function loopTester(ctx) {
  const P = ctx.progress; let st = { loop: 'knob', ...(P.getData('tester', {}) || {}) };
  const save = () => P.setData('tester', st, true), root = el('div'), pad = el('div', { class: 'qs-pad' }), out = el('div', { class: 'qs-live', 'aria-live': 'polite' });
  const draw = keepFocus(root, () => {
    const other = st.loop === 'knob' ? KNOB_LOOP : SPUR_LOOP, name = st.loop === 'knob' ? 'The Knob Loop' : 'The Spur Loop', rs = ratios(MAIN_LOOP, other), sim = similar(MAIN_LOOP, other);
    put(pad, loopsDrawing(MAIN_LOOP, other, ['The main loop', name]));
    put(out, table(['Pair', 'Main loop', name, 'Ratio'], [0, 1, 2].map(i => [['Shortest', 'Middle', 'Longest'][i], `${S(MAIN_LOOP[i])} in`, `${S(other[i])} in`, approx(rs[i])])),
      el('p', { class: 'ls-p' }, mark(sim, `similar: every ratio is ${S(rs[0])}.`, 'not similar: the ratios aren’t all equal.')));
  });
  put(root, presets('Loop', [segs('Compare with the main loop', [{ label: 'The Knob Loop', value: 'knob' }, { label: 'The Spur Loop', value: 'spur' }], st.loop, v => { st.loop = v; save(); draw(); })]), pad, out);
  draw();
  return root;
}

// ---------------------------------------------------------------- L4: the print and resin bench
export function resinBench(ctx) {
  const P = ctx.progress; let st = { k: '2', ex: 1, ...(P.getData('bench', {}) || {}) };
  const save = () => P.setData('bench', st, true), root = el('div'), pad = el('div', { class: 'qs-pad qs-pair' }), out = el('div', { class: 'qs-live', 'aria-live': 'polite' });
  const draw = keepFocus(root, () => {
    const k = st.k === '1/2' ? q(1, 2) : q(Number(st.k)), ex = st.ex, sim = ex === 1;
    const per = WINDOW.w * 2 + WINDOW.h * 2, vol = scaled(RIDGE_VOL, k, 3).mul(ex);
    const win = c => c.done([c.rect(0, 0, q(WINDOW.w).mul(k), q(WINDOW.h).mul(k), 'qs-paper'), c.text([Number(k) * WINDOW.w / 2, Number(k) * WINDOW.h / 2], `${S(q(WINDOW.w).mul(k))} × ${S(q(WINDOW.h).mul(k))} in`, 'qs-seglabel')],
      `The map window at k = ${S(k)}: ${S(q(WINDOW.w).mul(k))} by ${S(q(WINDOW.h).mul(k))} in.`, 'qs-draw--window');
    put(pad, win(canvas(-0.1, 12.1, -0.1, 15.1, 14)), ridgeDrawing({ k, exaggerate: ex }));
    put(out, tiles([['k', S(k), 'is-on'], ['Window perimeter', `${S(per)} × k = ${S(q(per).mul(k))} in`], ['Window area', `${S(BOARD)} × k² = ${S(scaled(BOARD, k, 2))} sq in`],
      ['Loop area', `${S(LOOP_AREA)} × k² = ${S(scaled(LOOP_AREA, k, 2))} sq in`], ['Ridge resin', sim ? `${S(RIDGE_VOL)} × k³ = ${S(vol)} cu in` : `${S(RIDGE_VOL)} × k³ × ${ex} (heights only) = ${S(vol)} cu in`, sim ? '' : 'is-warn'],
      ['Similar to the ridge?', sim ? 'yes' : 'no: only the heights stretched', sim ? 'is-on' : 'is-warn']]));
  });
  put(root, presets('Scale factor', [segs('Scale factor k', ['1/2', '1', '2', '3'].map(v => ({ label: 'k = ' + (v === '1/2' ? '½' : v), value: v })), st.k, v => { st.k = v; save(); draw(); })]),
    presets('Exaggerate heights', [segs('Exaggerate heights', [{ label: 'Heights × 1', value: 1 }, { label: `Heights × ${EXAGGERATION}`, value: EXAGGERATION }], st.ex, v => { st.ex = v; save(); draw(); })]), pad, out,
    el('p', { class: 'ls-small' }, 'Lengths grow by k, areas by k² and volumes by k³. Stretching only the heights breaks similarity, so the k³ rule stops working.'));
  draw();
  return root;
}

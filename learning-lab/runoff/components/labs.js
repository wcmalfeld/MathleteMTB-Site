// Runoff: the drawings and the interactives (spec B3, B5). Every number shown
// comes from the model (logic/model.js) and the kit's solids rules
// (lesson-kit/solids.js), never from the picture: positions are for drawing
// only, and no graded answer reads a drawn position. The drawings are the
// lab's own, "after the Forest Service's standard drawings": no Forest
// Service logo, sheet or title block is reproduced. Regions are told apart by
// label, words and hatching (the removed pipe is hatched and labelled
// "removed"), never colour alone. Controls work by keyboard: radio groups
// (the kit's segs, with arrow keys), native sliders, selects and text inputs;
// each redraw keeps focus on the control just used, even when that control
// is itself rebuilt (keepFocus finds its replacement by its group's name or
// its data-fk key). Every drawing has a text
// description and a table of its values. Nothing animates (no pouring,
// unfolding or spinning), so reduced motion needs no special case. Settings
// are kept in the lab's progress (getData / setData) so the report can show
// which tools were used.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { q, S, R, VT, val, add, sub, scale, value, text, triangleArea, rectangleArea, trapezoidArea, circleAreaD, semicircleArea, polygonArea, boundingBox,
  slantVal, boxFaces, prismSurface, cylinderLateral, cylinderSurface, squarePyramidLateral, coneLateral, sphereSurface, prismVolume, cylinderVolume, pyramidVolume, coneVolume, sphereVolume,
  toCubicYards, cubicInchesToFeet, crossSection, netOf, revolve, isSolidOfRevolution, CROSS_SECTIONS, NETS, REVOLUTIONS,
  CUT, APRON, PARA, KNICK_D, PIPE, trench, dipProfile, DIP, DIP_MIN, dipType, SUMP, BOX, PILE, TANK, ROCK, CUT_VOL } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const tiles = items => el('div', { class: 'ro-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'ro-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'ro-tile-k' }, voice(k)), el('p', { class: 'ro-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ro-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
export const notes = (...ts) => el('div', { class: 'ro-notes' }, ts.map(t => el('p', { class: 'ls-small ro-note' }, voice(t))));
export const description = t => el('details', { class: 'ms-explain ro-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(t)));
const field = (label, control) => { const i = uid('f'); control.id = i; if (!control.getAttribute('data-fk')) control.setAttribute('data-fk', label); return el('div', { class: 'ro-field' }, el('label', { for: i, class: 'ls-small' }, label), control); };
const select = (options, value, onChange) => { const s = el('select', { class: 'ro-select' }, options.map(([v, t]) => el('option', { value: String(v), selected: String(v) === String(value) ? 'selected' : null }, t))); s.addEventListener('change', () => onChange(s.value)); return s; };
// Redraw, then put focus back on the control that changed (B3, B7.8). A control
// the redraw rebuilt is found again in the same tool: a radio group by its name
// (its checked option), anything else by its data-fk key.
const keepFocus = fn => {
  const a = typeof document !== 'undefined' ? document.activeElement : null;
  const tool = a && a.closest ? a.closest('.ro-tool') : null, group = a && a.closest ? a.closest('[role=radiogroup]') : null, keyed = a && a.closest ? a.closest('[data-fk]') : null;
  const name = group ? group.getAttribute('aria-label') : null, key = keyed ? keyed.getAttribute('data-fk') : null;
  fn();
  if (!a) return;
  if (a.isConnected) { if (a !== document.activeElement) a.focus({ preventScroll: true }); return; }
  if (!tool || !tool.isConnected) return;
  const t = name !== null ? [...tool.querySelectorAll('[role=radiogroup]')].find(g => g.getAttribute('aria-label') === name)?.querySelector('[aria-checked="true"]')
    : key !== null ? [...tool.querySelectorAll('[data-fk]')].find(e => e.getAttribute('data-fk') === key) : null;
  if (t) t.focus({ preventScroll: true });
};
const N = x => Number(x);
const hatch = idp => svg('defs', null, svg('pattern', { id: idp, width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, svg('line', { x1: 0, y1: 0, x2: 0, y2: 8, class: 'ro-hatch' })));

// ---------------------------------------------------------------- the survey grid (feet, rendering only)
// points: [[x, y], …]; o: { size, box, corners, height: { base: [i, j] }, label, extra: elements, semicircle: d }
export function gridSvg(points, o = {}) {
  const n = o.size || 8, u = 40, pad = 30, W = n * u + 2 * pad, X = x => pad + N(x) * u, Y = y => pad + (n - N(y)) * u;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: W, class: 'ro-bg' })];
  for (let i = 0; i <= n; i++) kids.push(svg('line', { x1: X(i), y1: Y(0), x2: X(i), y2: Y(n), class: 'ro-gridline' }), svg('line', { x1: X(0), y1: Y(i), x2: X(n), y2: Y(i), class: 'ro-gridline' }),
    svg('text', { x: X(i), y: Y(0) + 20, class: 'ro-axis-t' }, String(i)), svg('text', { x: X(0) - 12, y: Y(i) + 4, class: 'ro-axis-t' }, String(i)));
  kids.push(svg('text', { x: X(n) + 16, y: Y(0) + 20, class: 'ro-axis-t' }, 'ft'), svg('text', { x: X(0) - 12, y: Y(n) - 12, class: 'ro-axis-t' }, 'ft'));
  if (o.semicircle) {
    const r = N(o.semicircle) / 2, cx = 0.5 + r, rr = r * u * Math.min(1, (n - 1) / (2 * r));
    kids.push(svg('path', { d: `M ${X(0.5)} ${Y(0.5)} A ${rr} ${rr} 0 0 1 ${X(0.5) + 2 * rr} ${Y(0.5)} Z`, class: 'ro-shape' }));
  } else if (points.length) {
    if (o.box) { const B = boundingBox(points); kids.push(svg('rect', { x: X(B.x0), y: Y(B.y1), width: B.width * u, height: B.height * u, class: 'ro-box' })); }
    if (o.corners) for (const tri of cornerTriangles(points)) kids.push(svg('polygon', { points: tri.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'ro-corner' }));
    kids.push(svg('polygon', { points: points.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'ro-shape' }));
    if (o.height) { const [i, j] = o.height.base, a = points[i], b = points[j], top = points.reduce((m, p) => (N(p[1]) > N(m[1]) ? p : m), points[0]);
      kids.push(svg('line', { x1: X(top[0]), y1: Y(top[1]), x2: X(top[0]), y2: Y(a[1]), class: 'ro-height' }), svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(top[0]), y2: Y(a[1]), class: 'ro-ext' }),
        svg('rect', { x: X(top[0]) - 10, y: Y(a[1]) - 10, width: 10, height: 10, class: 'ro-right' }), svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: 'ro-base' })); }
    points.forEach((p, i) => kids.push(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 6, class: 'ro-stake' }), svg('text', { x: X(p[0]) + 8, y: Y(p[1]) - 8, class: 'ro-stake-t' }, (o.names || [])[i] || `(${S(p[0])}, ${S(p[1])})`)));
  }
  return svg('svg', { viewBox: `0 0 ${W} ${W}`, class: 'ro-draw ro-draw--grid', role: 'img', 'aria-label': say(o.label || `A survey grid in feet with stakes at ${points.map(p => `(${S(p[0])}, ${S(p[1])})`).join(', ')}.`) }, kids, o.extra || null);
}
// The right triangles between a convex polygon and its box (for the box method).
export function cornerTriangles(points) {
  const B = boundingBox(points), out = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i].map(N), b = points[(i + 1) % points.length].map(N);
    if (a[0] === b[0] || a[1] === b[1]) continue;
    const cands = [[a[0], b[1]], [b[0], a[1]]], corner = cands.find(c => (c[0] === B.x0 || c[0] === B.x1) && (c[1] === B.y0 || c[1] === B.y1) && !points.some(p => N(p[0]) === c[0] && N(p[1]) === c[1]) && outside(points, c));
    if (corner) out.push({ pts: [a, b, corner], area: triangleArea(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) });
  }
  return out;
}
function outside(points, c) { // c not strictly inside the polygon (ray casting)
  let ins = false; for (let i = 0, j = points.length - 1; i < points.length; j = i++) { const [xi, yi] = points[i].map(N), [xj, yj] = points[j].map(N); if ((yi > c[1]) !== (yj > c[1]) && c[0] < (xj - xi) * (c[1] - yi) / (yj - yi) + xi) ins = !ins; }
  return !ins;
}
export const parseStakes = t => { const m = [...String(t).matchAll(/\(?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)?/g)].map(x => [Number(x[1]), Number(x[2])]); return m.length >= 3 && m.length <= 6 && m.every(p => p.every(v => v >= 0 && v <= 8)) ? m : null; };

// ---------------------------------------------------------------- L1: the survey grid
const GRID_PRESETS = {
  cut: { label: 'The bench cut', points: CUT.points.map(p => p.map(N)), names: ['O (0, 0)', 'T (3, 0)', 'B (6, 3)'], base: [0, 1], note: 'The cut across the trail (A1): base OT on the tread, height square to it.' },
  apron: { label: 'The spillway apron', points: APRON, base: [0, 1], note: 'A trapezoid: its parallel sides are level.' },
  para: { label: 'The dip bottom', points: [[0, 0], [PARA.b, 0], [PARA.b + 4, PARA.h], [4, PARA.h]], base: [0, 1], note: `A parallelogram ${PARA.b} ft by ${PARA.h} ft high, with slanted sides ${PARA.side} ft long.` },
  knick: { label: 'The knick', points: [], semicircle: KNICK_D, note: `A semicircle ${KNICK_D} ft across (F3), drawn to fit the grid.` }
};
export function surveyGrid(ctx) {
  const P = ctx.progress; let st = { preset: 'cut', box: false, height: true, custom: '', ...(P.getData('grid', {}) || {}) };
  const save = () => P.setData('grid', st, true), pad = el('div', { class: 'ro-pad' }), out = el('div', { class: 'ro-live', 'aria-live': 'polite' }), desc = el('div');
  const input = el('input', { type: 'text', class: 'ro-input', value: st.custom, placeholder: '(1, 0) (5, 1) (4, 4) (0, 3)', inputmode: 'text', autocomplete: 'off' });
  const msg = el('p', { class: 'ls-small', role: 'status' });
  function draw() {
    const G = st.preset === 'custom' ? { label: 'Your stakes', points: parseStakes(st.custom) || [], base: [0, 1], note: 'Your own stakes.' } : GRID_PRESETS[st.preset];
    if (G.semicircle) {
      const A = semicircleArea(G.semicircle);
      put(pad, gridSvg([], { semicircle: G.semicircle, label: `A semicircle ${G.semicircle} ft across on the grid: the knick.` }));
      put(out, tiles([['Diameter', `${G.semicircle} ft`], ['Radius', `${G.semicircle / 2} ft`], ['Whole circle πr²', VT(circleAreaD(G.semicircle)) + ' ft²'], ['Semicircle ½πr²', VT(A) + ' ft²', 'is-on']]));
      put(desc, description(`${G.note} Its area is half of π × ${G.semicircle / 2}², ${VT(A)} square feet.`)); return;
    }
    const partial = st.preset === 'custom' && !parseStakes(st.custom) ? [...String(st.custom).matchAll(/\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)].map(a => [+a[1], +a[2]]) : [];
    if (!G.points.length) { put(pad, partial.length ? gridSvg(partial, { label: `A survey grid in feet with ${partial.length} stake${partial.length > 1 ? 's' : ''} placed.` }) : gridSvg([], { label: 'An empty survey grid.' })); put(out, el('p', { class: 'ls-small' }, 'Type three to six stakes, like (1, 0) (5, 1) (4, 4) (0, 3), each between 0 and 8.')); put(desc); return; }
    const A = polygonArea(G.points), B = boundingBox(G.points), C = cornerTriangles(G.points), cornersSum = add(...C.map(c => c.area)), boxWorks = same(sub(B.area, cornersSum), A);
    const level = G.points.length >= 3 && N(G.points[G.base[0]][1]) === N(G.points[G.base[1]][1]);
    put(pad, gridSvg(G.points, { box: st.box, corners: st.box, height: st.height && level ? { base: G.base } : null, names: G.names, label: `${G.label} on the survey grid${st.box ? ', boxed in, with its corner triangles shaded' : ''}.` }));
    const rows = [['Stakes', G.points.map(p => `(${S(p[0])}, ${S(p[1])})`).join(' ')], ['Area (shoelace)', VT(A) + ' ft²', 'is-on']];
    if (st.box) rows.push(['Box', `${B.width} × ${B.height} = ${VT(B.area)} ft²`], ['Corner triangles', C.length ? C.map(c => VT(c.area)).join(' + ') + ` = ${VT(cornersSum)} ft²` : 'none'], ['Box − corners', boxWorks ? `${VT(sub(B.area, cornersSum))} ft² ✓` : 'split this shape another way', boxWorks ? '' : 'is-warn']);
    if (st.height && level) { const top = G.points.reduce((m, p) => (N(p[1]) > N(m[1]) ? p : m), G.points[0]); rows.push(['Base (level)', `${S(Math.abs(N(G.points[G.base[1]][0]) - N(G.points[G.base[0]][0])))} ft`], ['Height (square to it)', `${S(N(top[1]) - N(G.points[G.base[0]][1]))} ft`]); }
    put(out, tiles(rows));
    put(desc, description(`${G.note} The stakes are ${G.points.map(p => `(${S(p[0])}, ${S(p[1])})`).join(', ')}, in feet. The area is ${VT(A)} square feet.${st.box ? ` The box round it is ${VT(B.area)} square feet, and its corner triangles add to ${VT(cornersSum)}.` : ''}`),
      table(['Stake', 'x (ft)', 'y (ft)'], G.points.map((p, i) => [String(i + 1), S(p[0]), S(p[1])])));
  }
  const pick = segs('Preset', [...Object.entries(GRID_PRESETS).map(([k, v]) => ({ label: v.label, value: k })), { label: 'Your stakes', value: 'custom' }], st.preset, v => { st.preset = v; save(); keepFocus(draw); });
  const boxBtn = button('Box it in', () => { st.box = !st.box; boxBtn.setAttribute('aria-pressed', String(st.box)); save(); keepFocus(draw); }, 'ls-btn--quiet', { 'aria-pressed': String(st.box) });
  const hBtn = button('Show base and height', () => { st.height = !st.height; hBtn.setAttribute('aria-pressed', String(st.height)); save(); keepFocus(draw); }, 'ls-btn--quiet', { 'aria-pressed': String(st.height) });
  input.addEventListener('change', () => { const pts = parseStakes(input.value); msg.textContent = pts ? `${pts.length} stakes placed.` : 'Type 3 to 6 stakes like (1, 0) (5, 1) (4, 4), each between 0 and 8.'; st.custom = input.value; if (pts) { st.preset = 'custom'; markCustom(); } save(); keepFocus(draw); });
  // Show "Your stakes" as picked (a radio group is one Tab stop: the checked button).
  const markCustom = () => pick.querySelectorAll('[role=radio]').forEach(b => { const on = b.textContent === 'Your stakes'; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  // Tap the grid to place a stake at the nearest whole point (B3); typing the pairs does the same by keyboard.
  pad.addEventListener('click', e => {
    const g = e.target.closest ? e.target.closest('svg') : null; if (!g || !g.getScreenCTM) return;
    const m = g.getScreenCTM(); if (!m) return; const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const x = Math.round((pt.x - 30) / 40), y = Math.round(8 - (pt.y - 30) / 40); if (x < 0 || x > 8 || y < 0 || y > 8) return;
    const pts = (st.preset === 'custom' && parseStakes(st.custom)) || (st.preset === 'custom' ? [...String(st.custom).matchAll(/\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)].map(a => [+a[1], +a[2]]) : []);
    if (pts.length >= 6) { msg.textContent = 'Six stakes is the most: clear them to start again.'; return; }
    pts.push([x, y]); st.custom = pts.map(p => `(${p[0]}, ${p[1]})`).join(' '); input.value = st.custom; st.preset = 'custom';
    msg.textContent = pts.length < 3 ? `Stake (${x}, ${y}) placed: ${3 - pts.length} more to make a shape.` : `Stake (${x}, ${y}) placed: ${pts.length} stakes.`;
    save(); draw(); markCustom();
  });
  const clear = button('Clear stakes', () => { st.custom = ''; input.value = ''; st.preset = 'custom'; msg.textContent = 'Stakes cleared: tap the grid or type them.'; save(); keepFocus(draw); markCustom(); }, 'ls-btn--quiet');
  const layout = () => [segsBox(pick), el('div', { class: 'ro-pickers' }, field('Your stakes (x, y in feet)', input), boxBtn, hBtn, clear), el('p', { class: 'ls-small' }, 'Tap the grid to place stakes, or type them.'), msg, pad, out, desc];
  const segsBox = s => el('div', { class: 'ro-segbox' }, s);
  const root = el('div', { class: 'ro-tool' }, ...layout());
  draw();
  return root;
}
const same = (a, b) => value(a) === value(b) || Math.abs(value(a) - value(b)) < 1e-9;

// ---------------------------------------------------------------- simple solid drawings (an oblique view; rendering only)
// kind: 'cylinder' | 'cone' | 'pyramid' | 'sphere' | 'box' | 'prism' | 'tube' | 'double cone' | 'torus';
// o: { plane: 'across' | 'along' | 'slanted' | 'tip' | 'level' | 'any', slant: { h, a, l } (labels for the right triangle
// inside a cone or pyramid: height, radius or half the base, slant), label }
export function solidSvg(kind, o = {}) {
  const W = 260, H = 200, k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' })];
  const E = (cx, cy, rx, ry, cls, half) => half ? svg('path', { d: `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`, class: cls }) : svg('ellipse', { cx, cy, rx, ry, class: cls });
  if (kind === 'cylinder') k.push(svg('path', { d: 'M 60 60 L 200 60 L 200 140 L 60 140 Z', class: 'ro-solid' }), E(60, 100, 18, 40, 'ro-solid ro-end'), E(200, 100, 18, 40, 'ro-edge', false));
  if (kind === 'cone') k.push(svg('path', { d: 'M 130 30 L 60 160 L 200 160 Z', class: 'ro-solid' }), E(130, 160, 70, 16, 'ro-solid ro-end'));
  if (kind === 'pyramid') k.push(svg('path', { d: 'M 50 50 L 190 50 L 220 80 L 80 80 Z', class: 'ro-solid ro-end' }), svg('path', { d: 'M 50 50 L 135 170 L 80 80 M 220 80 L 135 170 L 190 50', class: 'ro-solid' }));
  if (kind === 'sphere') k.push(svg('circle', { cx: 130, cy: 100, r: 70, class: 'ro-solid' }), E(130, 100, 70, 18, 'ro-edge', true));
  if (kind === 'box') k.push(svg('path', { d: 'M 50 80 L 180 80 L 180 150 L 50 150 Z M 180 80 L 220 55 L 220 125 L 180 150 M 50 80 L 90 55 L 220 55', class: 'ro-solid' }));
  if (kind === 'prism') k.push(svg('path', { d: 'M 40 150 L 100 150 L 130 100 Z', class: 'ro-solid ro-end' }), svg('path', { d: 'M 40 150 L 180 110 L 240 110 L 100 150 M 130 100 L 240 110', class: 'ro-solid' }));
  // Solids of revolution, standing on their (dashed) axis.
  if (kind === 'tube') k.push(svg('path', { d: 'M 60 40 L 60 160 A 70 16 0 0 0 200 160 L 200 40', class: 'ro-solid' }), E(130, 40, 70, 16, 'ro-solid ro-end'), E(130, 40, 38, 9, 'ro-hole'), E(130, 160, 38, 9, 'ro-edge ro-hidden', true));
  if (kind === 'double cone') k.push(svg('path', { d: 'M 130 22 L 70 100 L 130 178 L 190 100 Z', class: 'ro-solid' }), E(130, 100, 60, 14, 'ro-edge', true));
  if (kind === 'torus') k.push(E(130, 100, 105, 58, 'ro-solid'), E(130, 96, 42, 16, 'ro-hole'));
  if (['tube', 'double cone', 'torus'].includes(kind)) k.push(svg('line', { x1: 130, y1: 8, x2: 130, y2: 192, class: 'ro-axis' }));
  if (o.slant && (kind === 'cone' || kind === 'pyramid')) {
    // cone: apex (130, 30), base centre (130, 160), rim (200, 160); the sump (apex down): apex (135, 170), top centre (135, 65), front edge's middle (150, 80)
    const [A, C, M] = kind === 'cone' ? [[130, 30], [130, 160], [200, 160]] : [[135, 170], [135, 65], [150, 80]], up = kind === 'cone' ? -1 : 1;
    k.push(svg('line', { x1: A[0], y1: A[1], x2: C[0], y2: C[1], class: 'ro-height' }), svg('line', { x1: C[0], y1: C[1], x2: M[0], y2: M[1], class: 'ro-height' }),
      svg('line', { x1: A[0], y1: A[1], x2: M[0], y2: M[1], class: 'ro-slant' }),
      kind === 'cone' ? svg('rect', { x: C[0], y: C[1] - 8, width: 8, height: 8, class: 'ro-right' }) : null,
      svg('text', { x: C[0] - 8, y: (A[1] + C[1]) / 2, class: 'ro-axis-t ro-t-end' }, `h ${o.slant.h}`),
      svg('text', { x: (C[0] + M[0]) / 2 + (kind === 'cone' ? 0 : 22), y: C[1] + (kind === 'cone' ? 32 : -4), class: 'ro-axis-t' }, o.slant.a),
      svg('text', { x: (A[0] + M[0]) / 2 + 14, y: (A[1] + M[1]) / 2 + up * -4, class: 'ro-axis-t ro-t-start' }, `slant ${o.slant.l}`));
  }
  const plane = { across: 'M 130 20 L 150 20 L 150 180 L 130 180 Z', level: 'M 30 95 L 230 95 L 230 110 L 30 110 Z', along: 'M 30 96 L 230 96 L 230 104 L 30 104 Z', slanted: 'M 100 30 L 125 30 L 165 175 L 140 175 Z', tip: 'M 126 15 L 134 15 L 134 185 L 126 185 Z', any: 'M 30 120 L 230 80 L 230 92 L 30 132 Z' }[o.plane];
  if (plane) k.push(svg('path', { d: plane, class: 'ro-plane' }));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--solid', role: 'img', 'aria-label': say(o.label || `A ${kind}.`) }, k);
}
// Nets (rendering only): drawn from the table's words.
export function netSvg(net, o = {}) {
  const W = 300, H = 200, k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' })];
  const rect = (x, y, w, h) => svg('rect', { x, y, width: w, height: h, class: 'ro-face' }), circ = (cx, cy, r) => svg('circle', { cx, cy, r, class: 'ro-face' }), tri = pts => svg('polygon', { points: pts, class: 'ro-face' });
  if (/rectangle \+ 2 circles/.test(net)) k.push(rect(60, 70, 180, 60), circ(150, 40, 28), circ(150, 160, 28));
  else if (net === '1 rectangle') k.push(rect(60, 70, 180, 60));
  else if (/sector/.test(net)) { k.push(svg('path', { d: 'M 150 30 L 60 150 A 150 150 0 0 0 240 150 Z', class: 'ro-face' })); if (/circle/.test(net)) k.push(circ(150, 175, 20)); }
  else if (/4 triangles/.test(net)) { if (/square/.test(net)) k.push(rect(120, 70, 60, 60)); k.push(tri('120,70 180,70 150,20'), tri('180,70 180,130 235,100'), tri('120,130 180,130 150,185'), tri('120,70 120,130 65,100')); }
  else if (/5 rectangles|6 rectangles/.test(net)) { k.push(rect(110, 70, 80, 50), rect(110, 40, 80, 30), rect(110, 120, 80, 30), rect(60, 70, 50, 50), rect(190, 70, 50, 50)); if (/6/.test(net)) k.push(rect(110, 150, 80, 50)); }
  else if (/2 triangles/.test(net)) k.push(rect(40, 80, 220, 30), rect(40, 110, 220, 40), rect(40, 150, 220, 30), tri('40,80 90,80 65,40'), tri('40,180 90,180 65,198'));
  for (const [x1, y1, x2, y2] of o.lines || []) k.push(svg('line', { x1, y1, x2, y2, class: 'ro-slant' }));
  for (const [x, y, t, cls] of o.labels || []) k.push(svg('text', { x, y, class: 'ro-axis-t ro-net-t' + (cls ? ' ' + cls : '') }, t));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--net', role: 'img', 'aria-label': say(o.label || `A net: ${net}.`) }, k);
}

// The flat shape and the line it spins round (dashed), for the spinner.
export function spinShapeSvg(key) {
  const W = 180, H = 200, k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' })], ax = x => svg('line', { x1: x, y1: 10, x2: x, y2: 190, class: 'ro-axis' });
  const shape = {
    'rectangle|about a side': () => [svg('rect', { x: 60, y: 40, width: 70, height: 120, class: 'ro-face' }), ax(60)],
    'right triangle|about a leg': () => [svg('polygon', { points: '60,40 60,160 140,160', class: 'ro-face' }), svg('rect', { x: 60, y: 152, width: 8, height: 8, class: 'ro-right' }), ax(60)],
    'semicircle|about its diameter': () => [svg('path', { d: 'M 60 30 A 70 70 0 0 1 60 170 Z', class: 'ro-face' }), ax(60)],
    'rectangle|about a line beside it': () => [svg('rect', { x: 100, y: 40, width: 30, height: 120, class: 'ro-face' }), ax(55)],
    'right triangle|about its hypotenuse': () => [svg('polygon', { points: '60,30 60,170 130,100', class: 'ro-face' }), svg('rect', { x: 120, y: 94, width: 8, height: 8, class: 'ro-right', transform: 'rotate(45 126 100)' }), ax(60)],
    'circle|about a line beside it': () => [svg('circle', { cx: 120, cy: 100, r: 30, class: 'ro-face' }), ax(55)]
  }[key];
  if (shape) k.push(...shape());
  const [sh, axis] = key.split('|');
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--flat', role: 'img', 'aria-label': `A ${sh}, with a dashed line ${axis.replace('about ', 'along ').replace('a line beside it', 'beside it, not touching')}: the line it spins round.` }, k);
}
// The slice itself, for the slicer.
export function sliceSvg(shape) {
  const W = 160, H = 200, k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' })];
  const d = { circle: svg('circle', { cx: 80, cy: 95, r: 55, class: 'ro-slice' }), ellipse: svg('ellipse', { cx: 80, cy: 95, rx: 65, ry: 38, class: 'ro-slice' }),
    rectangle: svg('rect', { x: 20, y: 65, width: 120, height: 60, class: 'ro-slice' }), square: svg('rect', { x: 35, y: 50, width: 90, height: 90, class: 'ro-slice' }),
    triangle: svg('polygon', { points: '80,30 20,160 140,160', class: 'ro-slice' }) }[shape];
  if (d) k.push(d, svg('text', { x: 80, y: 188, class: 'ro-axis-t' }, 'the slice'));
  else k.push(svg('text', { x: 80, y: 100, class: 'ro-axis-t' }, 'no slice'));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--slice', role: 'img', 'aria-label': d ? `The slice: ${shape === 'ellipse' ? 'an' : 'a'} ${shape}.` : 'No slice for that cut.' }, k);
}
// Which solid each net folds into (the net matcher's picture).
const NET_SOLID = { 'cylinder (capped)': 'cylinder', 'cylinder (open pipe)': 'cylinder', 'cone (with its base)': 'cone', 'cone (tarp only)': 'cone', 'square pyramid (open liner)': 'pyramid', 'square pyramid (closed)': 'pyramid', 'open-top box': 'box', 'closed box': 'box', 'triangular prism': 'prism' };

// ---------------------------------------------------------------- L2: the unroller
const UNROLL = {
  pipe: { label: 'The culvert', solid: 'cylinder', netLabels: o => [[150, 94, `${PIPE.L} ft long`], [150, 116, `π · ${PIPE.d} ≈ ${R(Math.PI * PIPE.d)} ft around`], ...(o.ends ? [[184, 44, `d ${PIPE.d} ft`, 'ro-t-start']] : [])], faces: o => [['Curved side (unrolled: 8 by π)', cylinderLateral(PIPE.d, PIPE.L)], ...(o.ends ? [['End', circleAreaD(PIPE.d)], ['End', circleAreaD(PIPE.d)]] : [])], toggle: ['ends', 'Ends capped', false], net: o => (o.ends ? '1 rectangle + 2 circles' : '1 rectangle'), dims: `${PIPE.d} ft across, ${PIPE.L} ft long` },
  tank: { label: 'The water tank', solid: 'cylinder', netLabels: o => [[150, 94, `${S(TANK.h)} ft tall`], [150, 116, `π · ${TANK.d} ≈ ${R(Math.PI * TANK.d)} ft around`], ...(o.ends ? [[184, 44, `d ${TANK.d} ft`, 'ro-t-start']] : [])], faces: o => [['Curved side', cylinderLateral(TANK.d, TANK.h)], ...(o.ends ? [['Top', circleAreaD(TANK.d)], ['Bottom', circleAreaD(TANK.d)]] : [])], toggle: ['ends', 'Ends capped', true], net: o => (o.ends ? '1 rectangle + 2 circles' : '1 rectangle'), dims: `${TANK.d} ft across, ${S(TANK.h)} ft tall` },
  sump: { label: 'The sump', solid: 'pyramid', slant: { h: `${SUMP.h}`, a: `${S(SUMP.s / 2)}`, l: `${S(slantVal(SUMP.h, SUMP.s / 2).a)}` }, netLines: [[150, 20, 150, 70]], netLabels: o => [[186, 34, `slant ${S(slantVal(SUMP.h, SUMP.s / 2).a)}`, 'ro-t-start'], [150, 104, o.top ? `${SUMP.s} × ${SUMP.s}` : `${SUMP.s} ft`]], faces: o => [...Array(4)].map(() => ['Sloping face (½ · 3 · 2.5)', triangleArea(SUMP.s, slantVal(SUMP.h, SUMP.s / 2).a)]).concat(o.top ? [['Top', rectangleArea(SUMP.s, SUMP.s)]] : []), toggle: ['top', 'Top covered', false], net: o => (o.top ? '1 square + 4 triangles' : '4 triangles'), dims: `${SUMP.s} ft across, ${SUMP.h} ft deep, slant ${S(slantVal(SUMP.h, SUMP.s / 2).a)} ft` },
  pile: { label: 'The gravel pile', solid: 'cone', slant: { h: `${PILE.h}`, a: `r ${PILE.r}`, l: `${S(slantVal(PILE.h, PILE.r).a)}` }, netLabels: () => [[98, 86, `slant ${S(slantVal(PILE.h, PILE.r).a)}`, 'ro-t-end'], [150, 138, `arc ${2 * PILE.r}π ≈ ${R(Math.PI * PILE.d)} ft`]], faces: o => [['Curved side (π · 4 · 5)', coneLateral(PILE.r, slantVal(PILE.h, PILE.r).a)], ...(o.base ? [['Base', circleAreaD(PILE.d)]] : [])], toggle: ['base', 'Base covered', false], net: o => (o.base ? '1 sector + 1 circle' : '1 sector'), dims: `${PILE.d} ft across, ${PILE.h} ft high, slant ${S(slantVal(PILE.h, PILE.r).a)} ft` },
  box: { label: 'The spillway box', solid: 'box', netLabels: o => [[150, 99, `${BOX.l} × ${BOX.w}`], [150, 59, `${BOX.l} × ${BOX.h}`], [150, 139, `${BOX.l} × ${BOX.h}`], [85, 99, `${BOX.w} × ${BOX.h}`], [215, 99, `${BOX.w} × ${BOX.h}`], ...(o.top ? [[150, 179, `${BOX.l} × ${BOX.w}`]] : [])], faces: o => Object.entries(boxFaces(BOX.l, BOX.w, BOX.h)).filter(([n]) => o.top || n !== 'top').map(([n, a]) => [n[0].toUpperCase() + n.slice(1), a]), toggle: ['top', 'Lid on', false], net: o => (o.top ? '6 rectangles' : '5 rectangles'), dims: `${BOX.l} × ${BOX.w} × ${BOX.h} ft` }
};
export function unroller(ctx) {
  const P = ctx.progress; let st = { solid: 'pipe', unrolled: true, flags: {}, ...(P.getData('unroll', {}) || {}) };
  const save = () => P.setData('unroll', st, true), pad = el('div', { class: 'ro-pad ro-pair' }), out = el('div', { class: 'ro-live', 'aria-live': 'polite' }), desc = el('div'), tog = el('div', { class: 'ro-pickers' });
  function draw() {
    const U = UNROLL[st.solid], [flag, flagLabel, dflt] = U.toggle, on = st.flags[st.solid + ':' + flag] ?? dflt, o = { [flag]: on }, faces = U.faces(o), total = add(...faces.map(f => f[1])), net = U.net(o);
    put(tog, el('label', { class: 'ro-check' }, el('input', { type: 'checkbox', 'data-fk': 'flag', checked: on ? 'checked' : null, onchange: e => { st.flags[st.solid + ':' + flag] = e.target.checked; save(); keepFocus(draw); } }), ' ', flagLabel),
      button(st.unrolled ? 'Roll it back up' : 'Unroll', () => { st.unrolled = !st.unrolled; save(); keepFocus(draw); }, 'ls-btn--quiet', { 'aria-pressed': String(st.unrolled), 'data-fk': 'unroll' }));
    put(pad, solidSvg(U.solid, { slant: U.slant, label: `${U.label}: ${U.dims}.${U.slant ? ` A right triangle inside it: height ${U.slant.h}, ${U.slant.a.startsWith('r') ? 'radius ' + U.slant.a.slice(2) : 'half the edge ' + U.slant.a}, slant ${U.slant.l} ft.` : ''}` }),
      st.unrolled ? netSvg(net, { labels: U.netLabels(o), lines: U.netLines, label: `${U.label} unrolled flat: ${say(netWords(net))}, labelled ${U.netLabels(o).map(l => l[2]).join('; ')}.` }) : null);
    put(out, tiles([...faces.map(([n, a]) => [n, VT(a) + ' ft²']), ['Total', VT(total) + ' ft²', 'is-on']]));
    put(desc, description(`${U.label}, ${U.dims}. Laid flat it is ${netWords(net)}. The pieces add to ${VT(total)} square feet.`), table(['Piece', 'Area (ft²)'], [...faces.map(([n, a]) => [n, VT(a)]), ['Total', VT(total)]]));
  }
  const root = el('div', { class: 'ro-tool' }, el('div', { class: 'ro-segbox' }, segs('Solid', Object.entries(UNROLL).map(([k, v]) => ({ label: v.label, value: k })), st.solid, v => { st.solid = v; save(); keepFocus(draw); })), tog, pad, out, desc);
  draw();
  return root;
}
const NET_WORDS = { '1 rectangle': 'one rectangle', '1 rectangle + 2 circles': 'a rectangle and two circles', '1 sector': 'a sector of a circle', '1 sector + 1 circle': 'a sector and a circle', '4 triangles': 'four triangles', '1 square + 4 triangles': 'a square and four triangles', '5 rectangles': 'five rectangles', '6 rectangles': 'six rectangles', '2 triangles + 3 rectangles': 'two triangles and three rectangles' };
export const netWords = n => NET_WORDS[n] || n;

// ---------------------------------------------------------------- L3: the fill bench
// A unit cube cut into n × n × n smaller cubes (front, top and side faces gridded).
export function cubeSvg(n, said) {
  const W = 200, H = 180, s = 100, d = 40, x0 = 30, y0 = 60, k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' })];
  k.push(svg('path', { d: `M ${x0} ${y0} h ${s} v ${s} h ${-s} Z`, class: 'ro-cube' }), svg('path', { d: `M ${x0} ${y0} l ${d} ${-d} h ${s} l ${-d} ${d} Z`, class: 'ro-cube' }), svg('path', { d: `M ${x0 + s} ${y0} l ${d} ${-d} v ${s} l ${-d} ${d} Z`, class: 'ro-cube' }));
  for (let i = 1; i < n; i++) { const f = i / n;
    k.push(svg('line', { x1: x0 + s * f, y1: y0, x2: x0 + s * f, y2: y0 + s, class: 'ro-gridline' }), svg('line', { x1: x0, y1: y0 + s * f, x2: x0 + s, y2: y0 + s * f, class: 'ro-gridline' }),
      svg('line', { x1: x0 + s * f, y1: y0, x2: x0 + s * f + d, y2: y0 - d, class: 'ro-gridline' }), svg('line', { x1: x0 + d * f, y1: y0 - d * f, x2: x0 + s + d * f, y2: y0 - d * f, class: 'ro-gridline' }),
      svg('line', { x1: x0 + s + d * f, y1: y0 - d * f, x2: x0 + s + d * f, y2: y0 + s - d * f, class: 'ro-gridline' }), svg('line', { x1: x0 + s, y1: y0 + s * f, x2: x0 + s + d, y2: y0 + s * f - d, class: 'ro-gridline' })); }
  k.push(svg('text', { x: x0 + s / 2, y: y0 + s + 18, class: 'ro-axis-t' }, n === 12 ? '12 in = 1 ft' : n === 3 ? '3 ft = 1 yd' : '1 ft'));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--slice', role: 'img', 'aria-label': said }, k);
}
export function fillBench(ctx) {
  const P = ctx.progress; let st = { pair: 'cone', r: PILE.r, h: PILE.h, fills: 0, unit: 'ft', ...(P.getData('fill', {}) || {}) };
  const save = () => P.setData('fill', st, true), pad = el('div', { class: 'ro-pad' }), out = el('div', { class: 'ro-live', 'aria-live': 'polite' }), units = el('div'), desc = el('div');
  function picture(small, big, fills) {
    const W = 320, H = 200, k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' })], cone = st.pair === 'cone';
    k.push(cone ? svg('path', { d: 'M 70 40 L 20 170 L 120 170 Z', class: 'ro-solid' }) : svg('path', { d: 'M 70 40 L 20 160 L 100 175 L 120 150 Z M 70 40 L 100 175', class: 'ro-solid' }));
    k.push(svg('rect', { x: 180, y: 40, width: 110, height: 130, class: 'ro-solid' }));
    for (let i = 0; i < Math.min(3, fills); i++) k.push(svg('rect', { x: 182, y: 170 - (i + 1) * (130 / 3), width: 106, height: 130 / 3 - 2, class: 'ro-fillband' }), svg('text', { x: 235, y: 170 - i * (130 / 3) - 16, class: 'ro-axis-t' }, `fill ${i + 1}`));
    k.push(svg('text', { x: 70, y: 192, class: 'ro-axis-t' }, cone ? 'cone' : 'pyramid'), svg('text', { x: 235, y: 192, class: 'ro-axis-t' }, cone ? 'cylinder' : 'prism'));
    return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--fill', role: 'img', 'aria-label': say(`A ${cone ? 'cone' : 'pyramid'} beside a ${cone ? 'cylinder' : 'prism'} with the same base and height; ${Math.min(3, fills)} of 3 fills poured in, shown as stacked bands.`) }, k);
  }
  function draw() {
    const cone = st.pair === 'cone', small = cone ? coneVolume(st.r, st.h) : pyramidVolume(rectangleArea(2 * st.r, 2 * st.r), st.h), big = cone ? cylinderVolume(2 * st.r, st.h) : prismVolume(rectangleArea(2 * st.r, 2 * st.r), st.h);
    put(pad, picture(small, big, st.fills));
    put(out, tiles([[cone ? `Cone ⅓πr²h` : 'Pyramid ⅓Bh', VT(small) + ' ft³'], [cone ? 'Cylinder πr²h' : 'Prism Bh', VT(big) + ' ft³'], ['Fills so far', `${Math.min(3, st.fills)} of 3`], ['Big ÷ small', R(value(big) / value(small), 0) + ' (the small one is ⅓)', 'is-on']]));
    const U = { ft: [small, 'ft³', 'cubic feet', 1, 'One cubic foot: a cube 1 ft on each side.'], yd: [toCubicYards(small), 'yd³', 'cubic yards (÷ 27)', 3, 'One cubic yard: a cube 3 ft on each side, so 3 × 3 × 3 = 27 cubic feet.'],
      in: [scale(small, 1728), 'in³', 'cubic inches (× 1,728)', 12, 'One cubic foot: a cube 12 in on each side, so 12 × 12 × 12 = 1,728 cubic inches.'] }[st.unit];
    put(units, el('div', { class: 'ro-pair' }, cubeSvg(U[3], U[4]), tiles([[`The ${cone ? 'cone' : 'pyramid'} in ${U[2]}`, VT(U[0]) + ' ' + U[1], 'is-on'], ['The rock: 12 in across', `${VT(sphereVolume(ROCK.d))} in³ = ${VT(cubicInchesToFeet(sphereVolume(ROCK.d)))} ft³ (÷ 1,728)`]])));
    rS.node.querySelector('label').textContent = cone ? 'Radius' : 'Half the base edge';
    put(desc, description(`A ${cone ? `cone of radius ${st.r} ft` : `square pyramid ${2 * st.r} ft across`} and ${st.h} ft high holds ${VT(small)} cubic feet. The ${cone ? 'cylinder' : 'prism'} with the same base and height holds ${VT(big)}: three times as much.`),
      table(['Solid', 'Volume (ft³)'], [[cone ? 'Cone' : 'Pyramid', VT(small)], [cone ? 'Cylinder' : 'Prism', VT(big)]]));
  }
  const rS = slider({ label: st.pair === 'cone' ? 'Radius' : 'Half the base edge', min: 1.5, max: 6, step: 0.5, value: st.r, unit: 'ft', onInput: v => { st.r = v; st.fills = 0; save(); draw(); } });
  const hS = slider({ label: 'Height', min: 1, max: 5, step: 0.5, value: st.h, unit: 'ft', onInput: v => { st.h = v; st.fills = 0; save(); draw(); } });
  const fill = button('Fill', () => { st.fills = st.fills >= 3 ? 0 : st.fills + 1; save(); keepFocus(draw); }, 'ls-btn--primary');
  const root = el('div', { class: 'ro-tool' }, el('div', { class: 'ro-segbox' }, segs('Pair', [{ label: 'Cone and cylinder', value: 'cone' }, { label: 'Pyramid and prism', value: 'pyramid' }], st.pair, v => { st.pair = v; st.fills = 0; save(); keepFocus(draw); })),
    el('div', { class: 'ro-pickers' }, rS.node, hS.node), el('div', { class: 'ls-actions' }, fill, button('The pile (r 4, h 3)', () => { st.pair = 'cone'; st.r = PILE.r; st.h = PILE.h; st.fills = 0; rS.set(st.r); hS.set(st.h); markPair(); save(); keepFocus(draw); }, 'ls-btn--quiet'),
      button(`The sump (${SUMP.s} ft square, ${SUMP.h} ft deep)`, () => { st.pair = 'pyramid'; st.r = SUMP.s / 2; st.h = SUMP.h; st.fills = 0; rS.set(st.r); hS.set(st.h); markPair(); save(); keepFocus(draw); }, 'ls-btn--quiet')),
    pad, out, el('div', { class: 'ro-segbox' }, segs('Units', [{ label: 'ft³', value: 'ft' }, { label: 'yd³', value: 'yd' }, { label: 'in³', value: 'in' }], st.unit, v => { st.unit = v; save(); keepFocus(draw); })), units, desc);
  const markPair = () => root.querySelectorAll('[aria-label="Pair"] [role=radio]').forEach((b, i) => { const on = (i === 0) === (st.pair === 'cone'); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  draw();
  return root;
}

// ---------------------------------------------------------------- L4: the trench builder and the dip
export function trenchSvg(T, o = {}) {
  const u = 60, pad = 30, b = N(T.b), t = N(T.t), h = N(T.h), D = N(T.D), W = t * u + 2 * pad, H = h * u + 2 * pad + 20, cx = W / 2, y0 = pad, y1 = pad + h * u, idp = uid('hatch');
  const k = [hatch(idp), svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' }),
    svg('polygon', { points: `${cx - t * u / 2},${y0} ${cx + t * u / 2},${y0} ${cx + b * u / 2},${y1} ${cx - b * u / 2},${y1}`, class: 'ro-shape' }),
    svg('circle', { cx, cy: y1 - (0.5 + D / 2) * u, r: D * u / 2, class: 'ro-removed', fill: `url(#${idp})` }),
    svg('text', { x: cx, y: y1 - (0.5 + D / 2) * u + 4, class: 'ro-axis-t ro-removed-t' }, 'removed'),
    svg('text', { x: cx, y: y0 - 8, class: 'ro-axis-t' }, `top ${S(T.t)} ft`), svg('text', { x: cx, y: y1 + 18, class: 'ro-axis-t' }, `bottom ${S(T.b)} ft`)];
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--trench', role: 'img', 'aria-label': say(o.label || `The trench's end: a trapezoid ${S(T.b)} ft across the bottom, ${S(T.t)} ft across the top and ${S(T.h)} ft deep, with the ${S(T.D)} ft pipe's circle hatched and labelled removed.`) }, k);
}
export function dipSvg(depth, L1, L2, L3, o = {}) {
  const L = L1 + L2 + L3, sx = 8, sy = 60, pad = 20, W = L * sx + 2 * pad, H = 2 * pad + N(depth) * sy + 30, y0 = pad + 10, y1 = y0 + N(depth) * sy, X = x => pad + x * sx;
  const k = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ro-bg' }), svg('line', { x1: X(0), y1: y0, x2: X(L), y2: y0, class: 'ro-base' }),
    svg('polygon', { points: `${X(0)},${y0} ${X(L1)},${y1} ${X(L1)},${y0}`, class: 'ro-piece ro-piece--a' }), svg('polygon', { points: `${X(L1)},${y0} ${X(L1)},${y1} ${X(L1 + L2)},${y1} ${X(L1 + L2)},${y0}`, class: 'ro-piece ro-piece--b' }),
    svg('polygon', { points: `${X(L1 + L2)},${y0} ${X(L1 + L2)},${y1} ${X(L)},${y0}`, class: 'ro-piece ro-piece--a' }),
    svg('text', { x: X(L1 / 2), y: y1 + 20, class: 'ro-axis-t' }, `L1 ${L1}`), svg('text', { x: X(L1 + L2 / 2), y: y1 + 20, class: 'ro-axis-t' }, `L2 ${L2}`), svg('text', { x: X(L1 + L2 + L3 / 2), y: y1 + 20, class: 'ro-axis-t' }, `L3 ${L3}`)];
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ro-draw ro-draw--dip', role: 'img', 'aria-label': say(o.label || `A drain dip's profile along the trail, ${S(depth)} ft deep: a ramp down ${L1} ft, a flat bottom ${L2} ft and a ramp up ${L3} ft; the depth is stretched to be seen.`) }, k);
}
export function trenchBuilder(ctx, notesEl) {
  const P = ctx.progress; let st = { tab: 'trench', dIn: PIPE.dIn, room: 2.5, L: PIPE.L, depth: 0.5, L1: DIP.L1, L2: DIP.L2, L3: DIP.L3, ...(P.getData('trench', {}) || {}) };
  const save = () => P.setData('trench', st, true), body = el('div');
  function drawTrench() {
    const D = q(st.dIn).div(12), T = { ...trench(D, D.add(q(st.room))), D }, end = trapezoidArea(T.b, T.t, T.h), circ = circleAreaD(D), left = sub(end, circ), bf = prismVolume(left, st.L);
    const L = slider({ label: 'Length of pipe', min: 6, max: 12, step: 1, value: st.L, unit: 'ft', onInput: v => { st.L = v; save(); put(out, tl()); } });
    const out = el('div', { class: 'ro-live', 'aria-live': 'polite' });
    const tl = () => { const b2 = prismVolume(left, st.L); return tiles([['Trench end (trapezoid)', `(${S(T.b)} + ${S(T.t)}) ÷ 2 × ${S(T.h)} = ${VT(end)} ft²`], ['Pipe’s circle (removed)', VT(circ) + ' ft²'], ['What’s left', VT(left) + ' ft²'], [`× ${st.L} ft = backfill`, VT(b2) + ' ft³', 'is-on'], ['In cubic yards', R(value(toCubicYards(b2))) + ' yd³']]); };
    put(out, tl());
    put(body, el('div', { class: 'ro-pickers' }, field('Pipe diameter', select([9, 12, 15, 18, 24].map(d => [d, `${d} in`]), st.dIn, v => { st.dIn = +v; save(); keepFocus(drawTrench); })),
      field('Room beside the pipe', select([[2, '12 in each side at the top (the minimum)'], [2.5, '15 in each side at the top']], st.room, v => { st.room = +v; save(); keepFocus(drawTrench); }))), L.node,
      el('div', { class: 'ro-pad' }, trenchSvg(T)), out,
      description(`The trench is drawn from the Standard Culvert drawing’s minimums (F12): its bottom is 1.5 × the ${S(D)} ft pipe = ${S(T.b)} ft, its top leaves room beside the pipe (${S(T.t)} ft across), and it is 6 in of bedding + the pipe + 6 in of cover = ${S(T.h)} ft deep. The end is ${VT(end)} square feet; the pipe removes ${VT(circ)}, leaving ${VT(left)}.`),
      table(['Measure', 'Value'], [['Pipe', `${st.dIn} in = ${S(D)} ft`], ['Bottom', `${S(T.b)} ft`], ['Top', `${S(T.t)} ft`], ['Depth', `${S(T.h)} ft`], ['End area', VT(end) + ' ft²'], ['Pipe circle', VT(circ) + ' ft²'], ['Left', VT(left) + ' ft²']]));
  }
  function drawDip() {
    const pr = dipProfile(q(st.depth), st.L1, st.L2, st.L3), vol = prismVolume(pr, DIP.width), num = (label, key, min) => { const i = el('input', { type: 'number', class: 'ro-input ro-input--n', min, step: 1, value: st[key] }); i.addEventListener('change', () => { st[key] = Math.max(min, Math.round(+i.value || min)); save(); keepFocus(drawDip); }); return field(label + ` (min ${min} ft, F13)`, i); };
    put(body, el('div', { class: 'ro-pickers' }, num('L1, ramp down', 'L1', DIP_MIN.L1), num('L2, bottom', 'L2', DIP_MIN.L2), num('L3, ramp up', 'L3', DIP_MIN.L3),
      field('Depth (fictional)', select([[0.5, '0.5 ft'], [0.75, '0.75 ft'], [1, '1 ft']], st.depth, v => { st.depth = +v; save(); keepFocus(drawDip); }))),
      el('div', { class: 'ro-pad' }, dipSvg(q(st.depth), st.L1, st.L2, st.L3)),
      el('div', { class: 'ro-live', 'aria-live': 'polite' }, tiles([['Ramp down (triangle)', VT(triangleArea(st.L1, q(st.depth))) + ' ft²'], ['Bottom (rectangle)', VT(rectangleArea(st.L2, q(st.depth))) + ' ft²'], ['Ramp up (triangle)', VT(triangleArea(st.L3, q(st.depth))) + ' ft²'], ['Profile', VT(pr) + ' ft²', 'is-on'], [`× ${DIP.width} ft across the tread`, VT(vol) + ' ft³']])),
      description(`The dip’s profile is a triangle ${st.L1} ft long, a rectangle ${st.L2} ft long and a triangle ${st.L3} ft long, all ${st.depth} ft deep: ${VT(pr)} square feet. On a ${DIP.grade}% trail the drawing calls for type ${dipType(DIP.grade)}.`));
  }
  const draw = () => (st.tab === 'trench' ? drawTrench() : drawDip());
  const root = el('div', { class: 'ro-tool' }, el('div', { class: 'ro-segbox' }, segs('Builder', [{ label: 'The trench', value: 'trench' }, { label: 'The drain dip', value: 'dip' }], st.tab, v => { st.tab = v; save(); keepFocus(draw); })), body, notesEl || null);
  draw();
  return root;
}

// ---------------------------------------------------------------- L5: the slicer, the spinner and the net matcher
// Cuts the kit's table leaves out, so the slicer never calls a real cut impossible (review N2).
const MORE_SLICES = { 'cone|along': 'triangle', 'cone|slanted': 'ellipse', 'cone|any': null, 'sphere|across': 'circle', 'sphere|along': 'circle', 'sphere|slanted': 'circle', 'square pyramid|along': 'triangle', 'triangular prism|slanted': 'triangle' };
const NO_SLICE = { 'through the tip': 'This solid has no tip: try another cut.', any: 'Only a sphere gives the same slice anywhere: try another cut.' };
const SLICE_SOLIDS = { pipe: ['cylinder', 'The pipe', 'cylinder'], pile: ['cone', 'The pile', 'cone'], sump: ['square pyramid', 'The sump', 'pyramid'], rock: ['sphere', 'A rock', 'sphere'], cut: ['triangular prism', 'The cut', 'prism'] };
const CUTS = [['across', 'Across'], ['along', 'Along'], ['through the tip', 'Through the tip'], ['slanted', 'Slanted'], ['any', 'Anywhere']];
const SPIN = [['rectangle|about a side', 'A rectangle round a side'], ['right triangle|about a leg', 'A right triangle round a leg'], ['semicircle|about its diameter', 'A semicircle round its diameter'], ['rectangle|about a line beside it', 'A rectangle round a line beside it'], ['right triangle|about its hypotenuse', 'A right triangle round its hypotenuse'], ['circle|about a line beside it', 'A circle round a line beside it']];
const SAY_SHAPE = { circle: 'a circle', rectangle: 'a rectangle', ellipse: 'an ellipse', triangle: 'a triangle', square: 'a square (smaller than the top when cut level partway down)', cylinder: 'a cylinder', cone: 'a cone', sphere: 'a sphere', 'hollow tube': 'a hollow tube', 'two cones base to base': 'two cones base to base', torus: 'a torus (a ring)' };
export function slicer(ctx) {
  const P = ctx.progress; let st = { tool: 'slice', solid: 'pipe', cut: 'across', spin: SPIN[0][0], net: 'cylinder (open pipe)', ...(P.getData('slicer', {}) || {}) };
  const save = () => P.setData('slicer', st, true), body = el('div');
  function draw() {
    if (st.tool === 'slice') {
      const [solid, name, kind] = SLICE_SOLIDS[st.solid], res = crossSection(solid, st.cut) || MORE_SLICES[solid + '|' + st.cut] || null;
      put(body, el('div', { class: 'ro-segbox' }, segs('Solid', Object.entries(SLICE_SOLIDS).map(([k, v]) => ({ label: v[1], value: k })), st.solid, v => { st.solid = v; save(); keepFocus(draw); })),
        el('div', { class: 'ro-segbox' }, segs('Cut', CUTS.map(([v, l]) => ({ label: l, value: v })), st.cut, v => { st.cut = v; save(); keepFocus(draw); })),
        el('div', { class: 'ro-pad ro-pair' }, solidSvg(kind, { plane: st.cut === 'across' && kind !== 'cylinder' && kind !== 'prism' ? 'level' : st.cut === 'through the tip' ? 'tip' : st.cut, label: `${name} with a ${st.cut} cutting plane.` }), sliceSvg(res)),
        el('div', { class: 'ro-live', 'aria-live': 'polite' }, tiles([['Solid', `${name} (${solid})`], ['Cut', st.cut], ['The slice', res ? SAY_SHAPE[res] : NO_SLICE[st.cut] || 'Try another cut.', res ? 'is-on' : 'is-warn']])),
        description(res ? `${name}, a ${solid}, sliced ${st.cut}: the slice is ${SAY_SHAPE[res]}.` : `${NO_SLICE[st.cut] || 'That cut doesn’t apply.'} (${name}, a ${solid}.)`));
    } else if (st.tool === 'spin') {
      const [shape, axis] = st.spin.split('|'), res = revolve(shape, axis);
      put(body, el('div', { class: 'ro-segbox' }, segs('Shape and axis', SPIN.map(([v, l]) => ({ label: l, value: v })), st.spin, v => { st.spin = v; save(); keepFocus(draw); })),
        el('div', { class: 'ro-live', 'aria-live': 'polite' }, tiles([['Shape', shape], ['Axis', axis], ['It sweeps out', SAY_SHAPE[res] || res, 'is-on']])),
        el('div', { class: 'ro-pad ro-pair' }, spinShapeSvg(st.spin), solidSvg({ cylinder: 'cylinder', cone: 'cone', sphere: 'sphere', 'hollow tube': 'tube', 'two cones base to base': 'double cone', torus: 'torus' }[res], { label: `The finished solid: ${SAY_SHAPE[res] || res}.` })),
        description(`A ${shape} spun ${axis} sweeps out ${SAY_SHAPE[res] || res}. The crew’s pipe, pile and rock are solids of revolution; the sump (a square pyramid) ${isSolidOfRevolution('square pyramid') ? 'is' : 'isn’t'}.`));
    } else {
      const net = netOf(st.net);
      put(body, field('Solid', select(Object.keys(NETS).map(k => [k, k]), st.net, v => { st.net = v; save(); keepFocus(draw); })),
        el('div', { class: 'ro-pad ro-pair' }, netSvg(net, { label: `The net of a ${st.net}: ${netWords(net)}.` }), solidSvg(NET_SOLID[st.net], { label: `Folded up: a ${st.net}.` })),
        el('div', { class: 'ro-live', 'aria-live': 'polite' }, tiles([['Solid', st.net], ['Its net', netWords(net), 'is-on']])), description(`Folded up, ${netWords(net)} make a ${st.net}.`));
    }
  }
  const root = el('div', { class: 'ro-tool' }, el('div', { class: 'ro-segbox' }, segs('Tool', [{ label: 'Slicer', value: 'slice' }, { label: 'Spinner', value: 'spin' }, { label: 'Net matcher', value: 'net' }], st.tool, v => { st.tool = v; save(); keepFocus(draw); })), body);
  draw();
  return root;
}

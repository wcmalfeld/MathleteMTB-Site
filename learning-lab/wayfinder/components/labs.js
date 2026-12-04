// Wayfinder: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js) or the kit's exact polygon and
// triangle facts (lesson-kit/polygons.js, triangles.js), never from the
// picture: positions use floating-point geometry (and trigonometry) to RENDER
// only, and no graded answer reads a drawn position. Signs are drawn as plain
// outlines in the lab's palette, never as real sign faces (B8). Controls work
// by keyboard (arrow keys on the drawings, radio groups, native sliders,
// buttons) and by tap. Every drawing comes with a text description and a
// table. Nothing animates: each change redraws in one step, so reduced motion
// needs nothing extra. Settings are kept in the lab's progress (getData /
// setData) so the report can show which tools were used.

import { el, svg, put, button } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { speakNotation } from '../../lesson-kit/triangles.js';
import { an, An, SIGNS, OCT, YIELD, DIAMOND, PLAQUE, BOARD, TRAP, KITE, KITE_FACTS, SLASH, SLASH_DRAFT, RHOMBUS, LOOP, KIOSK, POST, FAMILY, QUAD_NAMES, familiesOf, nameOf,
  Frac, S, RT, AB, r2, pt, sqrtExact, surdText, hypotenuse, dist2, midpoint, slopeBetween, isParallel, quadName, interiorSum, regularInterior, regularExterior,
  octFlat, octCut, octAreaByCorners, FICTION_NOTE, RATING_NOTE, DRAWN } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
export const voice = text => (typeof text === 'string' && speakNotation(text) !== text ? sym(text, speakNotation(text)) : text);
export const tiles = items => el('div', { class: 'wf-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'wf-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'wf-tile-k' }, voice(k)), el('p', { class: 'wf-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table wf-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(c)) : el('th', { scope: 'row' }, voice(c))))))));
export const notes = (...ts) => el('div', { class: 'wf-notes' }, ts.map(t => el('p', { class: 'ls-small wf-note' }, voice(t))));
const description = text => el('details', { class: 'ms-explain wf-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(text)));
// Redraw a tool without losing keyboard focus: if focus was on a control inside `root`, put it back on the
// redrawn control with the same key (its data-key, or its role and label).
const focusKey = e => [e.tagName, e.getAttribute('role') || '', e.dataset.key || e.getAttribute('aria-label') || e.textContent.trim()].join('|');
const keepFocus = (root, paint) => () => {
  const a = document.activeElement, k = a && a !== document.body && root.contains(a) ? focusKey(a) : null;
  paint();
  if (k && !root.contains(a)) [...root.querySelectorAll('button, [tabindex="0"], input')].find(e => focusKey(e) === k)?.focus();
};
const presets = (label, items) => el('div', { class: 'wf-presets', role: 'group', 'aria-label': label }, items);
const len = s => (s.rad === 1 ? S(s.coef) : `${surdText(s)} ≈ ${r2(s.value).toFixed(2)}`);
const slopeText = m => (m === null ? 'undefined (vertical)' : S(m));

// ---------------------------------------------------------------- drawing helpers (rendering only)
// A canvas in drawing units (inches or grid units), y up; k = pixels per unit.
function canvas(x0, x1, y0, y1, k) {
  const X = x => (x - x0) * k, Y = y => (y1 - y) * k;
  const c = {
    X, Y, k, w: (x1 - x0) * k, h: (y1 - y0) * k,
    line: (a, b, cls) => svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: cls }),
    text: (p, t, cls, dx = 0, dy = 0) => svg('text', { x: X(p[0]) + dx, y: Y(p[1]) + dy, class: cls }, t),
    dot: (p, r, cls) => svg('circle', { cx: X(p[0]), cy: Y(p[1]), r, class: cls }),
    poly: (pts, cls) => svg('polygon', { points: pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' '), class: cls }),
    circle: (p, r, cls) => svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: r * k, class: cls }),
    arc(C, p, q, r, cls) {
      const a0 = Math.atan2(Y(p[1]) - Y(C[1]), X(p[0]) - X(C[0])), a1 = Math.atan2(Y(q[1]) - Y(C[1]), X(q[0]) - X(C[0]));
      let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const sx = X(C[0]) + r * Math.cos(a0), sy = Y(C[1]) + r * Math.sin(a0), ex = X(C[0]) + r * Math.cos(a0 + d), ey = Y(C[1]) + r * Math.sin(a0 + d);
      return svg('path', { d: `M${sx} ${sy} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${ex} ${ey}`, class: cls });
    },
    angleText(C, p, q, dist, t, cls) {
      const u = unit(C, p), v = unit(C, q), b = [u[0] + v[0], u[1] + v[1]], n = Math.hypot(b[0], b[1]) || 1;
      return svg('text', { x: X(C[0]) + dist * b[0] / n, y: Y(C[1]) - dist * b[1] / n + 5, class: cls || 'wf-ang-t' }, t);
    },
    square(C, p, q, s, cls) {
      const u = unit(C, p), v = unit(C, q), P1 = [C[0] + u[0] * s, C[1] + u[1] * s], P2 = [P1[0] + v[0] * s, P1[1] + v[1] * s], P3 = [C[0] + v[0] * s, C[1] + v[1] * s];
      return svg('path', { d: `M${X(P1[0])} ${Y(P1[1])} L${X(P2[0])} ${Y(P2[1])} L${X(P3[0])} ${Y(P3[1])}`, class: cls || 'wf-square' });
    },
    // n tick marks across the middle of ab (equal sides, or a bisected diagonal's halves)
    ticks(a, b, n, cls) {
      const m = mid(a, b), u = unit(a, b), nrm = [-u[1], u[0]], g = svg('g', { class: cls || 'wf-tick' }), L = 7 / k, gap = 6 / k;
      for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * gap, c0 = [m[0] + u[0] * o, m[1] + u[1] * o]; g.appendChild(c.line([c0[0] - nrm[0] * L, c0[1] - nrm[1] * L], [c0[0] + nrm[0] * L, c0[1] + nrm[1] * L], 'wf-tick')); }
      return g;
    },
    // n parallel-arrow chevrons at the middle of ab, pointing from a toward b
    arrows(a, b, n, cls) {
      const m = mid(a, b), u = unit(a, b), nrm = [-u[1], u[0]], g = svg('g'), L = 7 / k;
      for (let i = 0; i < n; i++) { const tip = [m[0] + u[0] * (i * 7 / k), m[1] + u[1] * (i * 7 / k)], back = [tip[0] - u[0] * L, tip[1] - u[1] * L];
        g.appendChild(svg('path', { d: `M${X(back[0] + nrm[0] * L)} ${Y(back[1] + nrm[1] * L)} L${X(tip[0])} ${Y(tip[1])} L${X(back[0] - nrm[0] * L)} ${Y(back[1] - nrm[1] * L)}`, class: cls || 'wf-par' })); }
      return g;
    },
    paper: () => svg('rect', { x: 0, y: 0, width: c.w, height: c.h, class: 'wf-paper' }),
    done: (kids, label, cls) => svg('svg', { viewBox: `0 0 ${c.w} ${c.h}`, class: 'wf-draw' + (cls ? ' ' + cls : ''), role: 'img', 'aria-label': speakNotation(label) }, kids)
  };
  return c;
}
function unit(a, b) { const d = [b[0] - a[0], b[1] - a[1]], n = Math.hypot(d[0], d[1]) || 1; return [d[0] / n, d[1] / n]; }
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const N = p => p.map(Number);
const bounds = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; };
// A regular n-gon's corners (rendering only), centre c, circumradius R, one side flat at the bottom.
export function regularPts(n, R = 1, c = [0, 0]) {
  const a0 = -Math.PI / 2 - Math.PI / n;
  return Array.from({ length: n }, (_, i) => [c[0] + R * Math.cos(a0 + 2 * Math.PI * i / n), c[1] + R * Math.sin(a0 + 2 * Math.PI * i / n)]);
}
// The octagon cut from a w × w square with corners x (rendering only).
export function octPts(x, w = OCT.width) { return [[x, 0], [w - x, 0], [w, x], [w, w - x], [w - x, w], [x, w], [0, w - x], [0, x]]; }

// ---------------------------------------------------------------- the sign set (outlines, Lesson 1 and the schedule)
// Outline corners in inches (rendering only). The diamond is the 18 in square turned 45°.
const d2 = DIAMOND.diag.value / 2;
export const SIGN_OUTLINES = {
  stop: { label: 'STOP: regular octagon', pts: octPts(OCT.corner.value) },
  yield: { label: 'YIELD: equilateral triangle, point down', pts: [[0, YIELD.height.value], [YIELD.side, YIELD.height.value], [YIELD.side / 2, 0]] },
  diamond: { label: 'Trail Crossing warning: square on its point', pts: [[d2, 0], [2 * d2, d2], [d2, 2 * d2], [0, d2]] },
  plaque: { label: 'Plaque: rectangle', pts: [[0, 0], [18, 0], [18, 12], [0, 12]] },
  isoTrap: { label: 'Guide sign: isosceles trapezoid', pts: [[0, 0], [30, 0], [24, 6], [6, 6]] },
  rightTrap: { label: 'Guide sign: right trapezoid', pts: [[0, 0], [30, 0], [24, 6], [0, 6]] }
};
export function describeSigns() {
  return `The Basin Loop sign set as plain outlines (fictional network; shapes and off-road sizes from the MUTCD, trapezoid sizes classroom numbers): a regular octagon ${OCT.width} in across (STOP); an equilateral triangle with ${YIELD.side} in sides, point down (YIELD); ${an(DIAMOND.side)} ${DIAMOND.side} in square on its point (the Trail Crossing warning, the “diamond”); ${an(SIGNS.plaque.w)} ${SIGNS.plaque.w} × ${SIGNS.plaque.h} in rectangle (its plaque); an isosceles trapezoid, bases ${SIGNS.isoTrap.bottom} and ${SIGNS.isoTrap.top} in, ${SIGNS.isoTrap.height} in high; and a right trapezoid, bases ${SIGNS.rightTrap.bottom} and ${SIGNS.rightTrap.top} in, ${SIGNS.rightTrap.height} in high. No sign faces, colours or legends are drawn.`;
}
export function signLineup() {
  const order = ['stop', 'yield', 'diamond', 'plaque', 'isoTrap', 'rightTrap'], gap = 5;
  const place = [], kids = [];
  let x = 0, row = 0, rowH = 0, y0 = 0;
  for (const k of order) {
    const b = bounds(SIGN_OUTLINES[k].pts), w = b[1] - b[0], h = b[3] - b[2];
    if (x + w > 96) { x = 0; y0 -= rowH + 12; rowH = 0; row++; }
    place.push([k, x - b[0], y0 - h - b[2], w, h]); x += w + gap; rowH = Math.max(rowH, h);
  }
  const minY = Math.min(...place.map(p => p[2])) - 8, c = canvas(-2, 98, minY, 4, 6.4);
  kids.push(c.paper());
  for (const [k, dx, dy, w] of place) {
    const pts = SIGN_OUTLINES[k].pts.map(p => [p[0] + dx, p[1] + dy]);
    kids.push(c.poly(pts, 'wf-sign'), c.text([dx + w / 2 + (k === 'diamond' ? 0 : 0), Math.min(...pts.map(p => p[1])) - 1], SIGN_OUTLINES[k].label.split(':')[0], 'wf-small-t', 0, 14));
  }
  return c.done(kids, describeSigns(), 'wf-draw--signs');
}
export const signTable = () => table(['Sign', 'Shape', 'Size (in)', 'Where it comes from'], [
  ['STOP', 'regular octagon', `${OCT.width} across`, 'MUTCD shape and off-road size'], ['YIELD', 'equilateral triangle, point down', `${YIELD.side} each side`, 'MUTCD shape and off-road size'],
  ['Trail Crossing warning', 'square on its point (“diamond”)', `${DIAMOND.side} × ${DIAMOND.side}`, 'MUTCD shape and off-road size'], ['Its plaque', 'rectangle', `${SIGNS.plaque.w} × ${SIGNS.plaque.h}`, 'MUTCD off-road size'],
  ['Guide sign', 'isosceles trapezoid', `bases ${SIGNS.isoTrap.bottom} and ${SIGNS.isoTrap.top}, height ${SIGNS.isoTrap.height}`, 'MUTCD shape; classroom size'], ['Guide sign', 'right trapezoid', `bases ${SIGNS.rightTrap.bottom} and ${SIGNS.rightTrap.top}, height ${SIGNS.rightTrap.height}`, 'MUTCD shape; classroom size'],
  ['Trailhead map board', 'rectangle', `${SIGNS.board.w} × ${SIGNS.board.h}`, 'classroom size']], 'The Basin Loop sign set, from the model.');
export const signFigure = () => el('figure', { class: 'wf-fig' }, signLineup(), el('figcaption', { class: 'ls-small' }, 'The Basin Loop sign set, drawn as plain outlines (not real sign faces).'), description(describeSigns()));

// The difficulty symbols as plain shapes (no colours needed: each is named).
export function symbolsFigure() {
  const c = canvas(0, 36, -3, 10, 12), kids = [c.paper()];
  kids.push(c.circle([5, 4.5], 3.4, 'wf-symbol'), c.text([5, -0.4], 'green circle', 'wf-small-t', 0, 12));
  kids.push(c.poly([[14.6, 1.1], [21.4, 1.1], [21.4, 7.9], [14.6, 7.9]], 'wf-symbol'), c.text([18, -0.4], 'blue square', 'wf-small-t', 0, 12));
  kids.push(c.poly([[31, 0.7], [34.8, 4.5], [31, 8.3], [27.2, 4.5]], 'wf-symbol wf-symbol--dark'), c.text([31, -0.4], 'black diamond', 'wf-small-t', 0, 12));
  return el('figure', { class: 'wf-fig wf-fig--small' }, c.done(kids, 'Three trail difficulty symbols as plain shapes: a circle (the green circle), a square sitting flat (the blue square), and a square turned onto its point (the black diamond).', 'wf-draw--symbols'),
    el('figcaption', { class: 'ls-small' }, 'The difficulty symbols, drawn as plain shapes. The black diamond is a square turned 45°.'));
}

// ---------------------------------------------------------------- the guide sign (an isosceles trapezoid)
export function describeTrap(o = {}) {
  const T = SIGNS.isoTrap, u = o.unknown;
  return `The isosceles guide sign: bottom base ${T.bottom} in and top base ${T.top} in, parallel (arrow marks), height ${T.height} in. Each overhang is ${TRAP.overhang} in, and the two legs are equal (tick marks)${u === 'leg' ? '' : `, ${len(TRAP.leg)} in`}. The base angles are ${u === 'angles' ? `${TRAP.base}°; the top angles are the unknowns` : `${TRAP.base}° and the top angles ${TRAP.top}°`}.${o.mid ? ` The midsegment, dashed, joins the legs’ midpoints halfway up${u === 'mid' ? '; its length is the unknown' : `: ${S(TRAP.mid)} in`}.` : ''}${o.diag ? ` A diagonal runs from the bottom left corner to the top right corner${u === 'diag' ? '; its length is the unknown' : ''}.` : ''}`;
}
export function trapDrawing(top = SIGNS.isoTrap.top, o = {}) {
  const T = SIGNS.isoTrap, b = T.bottom, h = T.height, ov = (b - top) / 2, A = [0, 0], B = [b, 0], C = [b - ov, h], D = [ov, h];
  const c = canvas(-4, b + 4, -4, h + 4, 17), kids = [c.paper()];
  kids.push(c.poly([A, B, C, D], 'wf-sign'));
  if (o.mid !== false) kids.push(c.line(mid(A, D), mid(B, C), 'wf-mid'));
  if (o.diag) kids.push(c.line(A, C, 'wf-diag'));
  if (ov > 0) kids.push(c.line(D, [ov, 0], 'wf-height'), c.square([ov, 0], [b, 0], D, 0.9));
  kids.push(c.arrows(A, B, 1), c.arrows(D, C, 1));
  if (ov > 0) kids.push(c.ticks(A, D, 1), c.ticks(B, C, 1)); else kids.push(c.square(A, B, D, 0.9), c.square(B, A, C, 0.9));
  if (o.angles !== false && ov > 0) kids.push(c.arc(A, B, D, 26, 'wf-arc'), c.angleText(A, B, D, 44, ov === TRAP.overhang ? `${TRAP.base}°` : 'a'), c.arc(D, C, A, 22, 'wf-arc'), c.angleText(D, C, A, 40, o.unknown === 'angles' ? '?' : ov === TRAP.overhang ? `${TRAP.top}°` : '180 − a'));
  kids.push(c.text(mid(A, B), `${b}`, 'wf-len', 0, 20), c.text(mid(D, C), `${top}`, 'wf-len', 0, -8));
  if (o.mid !== false) kids.push(c.text(mid(mid(A, D), mid(B, C)), o.unknown === 'mid' ? '?' : S(new Frac(b + top, 2)), 'wf-len wf-len--mid', 0, -6));
  return c.done(kids, o.label || describeTrap(o), 'wf-draw--trap');
}
export const trapFigure = (o = {}) => el('figure', { class: 'wf-fig' }, trapDrawing(SIGNS.isoTrap.top, o), el('figcaption', { class: 'ls-small' }, o.caption || 'The isosceles guide sign. Arrow marks: the bases are parallel. Tick marks: the legs are equal. The dashed line is the midsegment.'), description(describeTrap(o)));
export const trapTable = () => table(['Part', 'Measure'], [['Bases', `${SIGNS.isoTrap.bottom} and ${SIGNS.isoTrap.top} in (parallel)`], ['Height', `${SIGNS.isoTrap.height} in`], ['Overhang', `${TRAP.overhang} in each side`], ['Legs', `${len(TRAP.leg)} in`], ['Base angles', `${TRAP.base}°`], ['Top angles', `${TRAP.top}°`], ['Midsegment', `${S(TRAP.mid)} in`], ['Area', `${S(TRAP.area)} in²`]], 'The guide sign, from the model.');

// ---------------------------------------------------------------- markers on the design grid (1 unit = 1 in)
export function gridDrawing(pts, names, o = {}) {
  const P = pts.map(N), [x0, x1, y0, y1] = bounds(P), gx0 = Math.floor(Math.min(x0, o.x0 ?? x0)) - 1, gx1 = Math.ceil(Math.max(x1, o.x1 ?? x1)) + 1, gy0 = Math.floor(Math.min(y0, o.y0 ?? y0)) - 1, gy1 = Math.ceil(Math.max(y1, o.y1 ?? y1)) + 1;
  const k = Math.min(36, 520 / (gx1 - gx0)), c = canvas(gx0, gx1, gy0, gy1, k), kids = [c.paper()];
  for (let x = gx0; x <= gx1; x++) kids.push(c.line([x, gy0], [x, gy1], x === 0 ? 'wf-axis' : 'wf-grid'));
  for (let y = gy0; y <= gy1; y++) kids.push(c.line([gx0, y], [gx1, y], y === 0 ? 'wf-axis' : 'wf-grid'));
  kids.push(o.open ? svg('polyline', { points: P.map(p => c.X(p[0]) + ',' + c.Y(p[1])).join(' '), class: 'wf-marker wf-marker--open' }) : c.poly(P, 'wf-marker'));
  if (o.diagonals) kids.push(c.line(P[0], P[2], 'wf-diag'), c.line(P[1], P[3], 'wf-diag'));
  if (o.bisect) kids.push(c.ticks(P[0], N(o.m), 1), c.ticks(N(o.m), P[2], 1), c.ticks(P[1], N(o.m), 2), c.ticks(N(o.m), P[3], 2));
  // parallel pairs: side i (corner i to i + 1) and the side opposite it, drawn the same way round, with n arrows each
  if (o.par) for (const [i, n] of o.par) kids.push(c.arrows(P[i], P[(i + 1) % 4], n), c.arrows(P[(i + 3) % 4], P[(i + 2) % 4], n));
  if (o.m) kids.push(c.dot(N(o.m), 4, 'wf-pt wf-pt--m'), c.text(N(o.m), 'M', 'wf-letter', 14, -6));
  const cen = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  P.forEach((p, i) => { const u = unit(cen, p); kids.push(c.dot(p, 5, 'wf-pt' + (o.selected === i ? ' wf-pt--sel' : '')), svg('text', { x: c.X(p[0]) + u[0] * 18, y: c.Y(p[1]) - u[1] * 18 + 5, class: 'wf-letter' }, (names ? names[i] : '') + (o.coords ? pt(pts[i]) : ''))); });
  if (o.unknown) { const u = N(o.unknown); kids.push(c.dot(u, 6, 'wf-pt wf-pt--q'), c.text(u, '?', 'wf-letter', 12, -8)); }
  return c.done(kids, o.label || `On the design grid (1 unit = 1 in): ${pts.map((p, i) => (names ? names[i] : '') + pt(p)).join(', ')}, joined in order.`, 'wf-draw--grid');
}
const coordsTable = (pts, names, caption) => table(['Corner', 'Coordinates'], pts.map((p, i) => [names[i], pt(p)]), caption);
export function kiteFigure(o = {}) {
  const pts = [KITE.T, KITE.R, KITE.B, KITE.L], names = ['T', 'R', 'B', 'L'];
  const say = `The arrow marker, a kite on the design grid: T${pt(KITE.T)}, R${pt(KITE.R)}, B${pt(KITE.B)}, L${pt(KITE.L)}. TR = TL = ${S(KITE_FACTS.TR.coef)} (one tick) and RB = LB = ${surdText(KITE_FACTS.RB)} (two ticks). The diagonals TB and LR cross at right angles at M${pt(KITE.M)}; LM = MR (LR is cut in half), but TM ≠ MB.`;
  return el('figure', { class: 'wf-fig' }, gridDrawing(pts, names, { diagonals: o.diagonals !== false, m: KITE.M, label: say }), el('figcaption', { class: 'ls-small' }, 'The arrow marker (a kite). The long diagonal TB is its line of symmetry.'),
    coordsTable(pts.concat([KITE.M]), names.concat(['M (diagonals cross)']), 'The arrow marker’s corners.'));
}
export function slashFigure(o = {}) {
  const S0 = o.draft ? SLASH_DRAFT : SLASH, pts = [S0.P, S0.Q, S0.R, o.hideS ? null : S0.S].filter(Boolean), names = ['P', 'Q', 'R', 'S'];
  const m = o.diagonals && !o.hideS ? midpoint(S0.P, S0.R) : null;
  const say = o.hideS ? `The slash marker’s first three corners on the design grid: P${pt(S0.P)}, Q${pt(S0.Q)}, R${pt(S0.R)}. The fourth corner, S, is the unknown.` : `The ${o.draft ? 'draft ' : ''}slash marker on the design grid: P${pt(S0.P)}, Q${pt(S0.Q)}, R${pt(S0.R)}, S${pt(S0.S)}, joined in order.${o.draft ? '' : ' Arrow marks: PQ and SR are parallel (one arrow), QR and PS are parallel (two arrows).'}${m ? ` The diagonals PR and QS cross at their shared midpoint M${pt(m)}; tick marks show each is cut in half.` : ''}`;
  const draw = o.hideS ? gridDrawing(pts, names.slice(0, 3), { open: true, label: say, x1: 11, y1: 5 }) : gridDrawing(pts, names, { diagonals: !!o.diagonals, bisect: !!m, m, par: o.draft ? null : [[0, 1], [1, 2]], label: say });
  return el('figure', { class: 'wf-fig' }, draw, el('figcaption', { class: 'ls-small' }, o.caption || (o.draft ? 'The draft slash marker, with S at (4, 5).' : 'The slash marker, a parallelogram. Arrow marks show the parallel pairs.')),
    coordsTable(pts, names.slice(0, pts.length), 'The marker’s corners.'));
}

// ---------------------------------------------------------------- the rhombus, the board, the diamond on its post
export function rhombusDrawing(d1 = RHOMBUS.d1, d2 = RHOMBUS.d2, o = {}) {
  const A = [0, d2 / 2], B = [d1 / 2, 0], C = [d1, d2 / 2], D = [d1 / 2, d2], M = [d1 / 2, d2 / 2];
  const c = canvas(-3, d1 + 3, -3, d2 + 3, Math.min(22, 440 / (d1 + 6))), kids = [c.paper()];
  [[A, B], [B, C], [C, D], [D, A]].forEach(([p, q], i) => kids.push(c.poly([p, q, M], 'wf-quarter' + (i % 2 ? ' wf-quarter--b' : ''))));
  kids.push(c.poly([A, B, C, D], 'wf-marker'), c.line(A, C, 'wf-diag'), c.line(B, D, 'wf-diag'), c.square(M, C, D, Math.min(d1, d2) / 14));
  kids.push(c.ticks(A, M, 1), c.ticks(M, C, 1), c.ticks(B, M, 2), c.ticks(M, D, 2));
  kids.push(c.text(mid(A, M), `${S(new Frac(d1, 2))}`, 'wf-len', 0, -6), c.text(mid(M, D), `${S(new Frac(d2, 2))}`, 'wf-len', 16, 4), c.text(mid(C, D), o.unknown ? '?' : len(hypotenuse(d1 / 2, d2 / 2)), 'wf-len', 26, -6));
  return c.done(kids, o.label || `A rhombus with diagonals ${d1} and ${d2} in. They cross at right angles (the square mark) and cut each other in half (tick marks), making four congruent right triangles with legs ${S(new Frac(d1, 2))} and ${S(new Frac(d2, 2))}.${o.unknown ? ' The side is the unknown.' : ` Each side is ${len(hypotenuse(d1 / 2, d2 / 2))} in.`}`, 'wf-draw--rhombus');
}
export const rhombusFigure = (o = {}) => el('figure', { class: 'wf-fig wf-fig--small' }, rhombusDrawing(RHOMBUS.d1, RHOMBUS.d2, o), el('figcaption', { class: 'ls-small' }, 'The rhombus marker. The square marks the right angle where the diagonals cross; tick marks show each diagonal cut in half.'));
export function rectDrawing(w, h, o = {}) {
  const A = [0, 0], B = [w, 0], C = [w, h], D = [0, h], k = Math.min(10, 440 / (w + 6)), c = canvas(-3, w + 3, -3, h + 3, k), kids = [c.paper()];
  kids.push(c.poly([A, B, C, D], 'wf-sign'), c.line(A, C, 'wf-diag'), c.line(B, D, 'wf-diag'), c.square(A, B, D, Math.min(w, h) / 12), c.square(C, D, B, Math.min(w, h) / 12));
  kids.push(c.text(mid(A, B), `${w}`, 'wf-len', 0, 18), c.text(mid(B, C), `${h}`, 'wf-len', 18, 4), c.text(mid(A, C), o.unknown ? '?' : len(hypotenuse(w, h)), 'wf-len', -14, -8));
  return c.done(kids, o.label || `${An(w)} ${w} × ${h} in rectangle with both diagonals drawn${o.unknown ? '; a diagonal’s length is the unknown' : `, each ${len(hypotenuse(w, h))} in`}. Squares mark the right angles.`, 'wf-draw--rect');
}
export const rectFigure = (w, h, o = {}) => el('figure', { class: 'wf-fig wf-fig--small' }, rectDrawing(w, h, o), el('figcaption', { class: 'ls-small' }, o.caption || `${An(w)} ${w} × ${h} in rectangle and its diagonals.`));
export function diamondPostDrawing(o = {}) {
  const ft = 12, base = POST.bottom * ft, d = DIAMOND.diag.value, C = [0, base + d / 2];
  const pts = [[0, base], [d / 2, base + d / 2], [0, base + d], [-d / 2, base + d / 2]];
  const c = canvas(-32, 40, -6, base + d + 10, 4.4), kids = [c.paper()];
  kids.push(c.line([-30, 0], [38, 0], 'wf-ground'), c.line([0, 0], [0, base], 'wf-postline'), c.poly(pts, 'wf-sign'), c.line(pts[0], pts[2], 'wf-diag'));
  kids.push(c.line([22, 0], [22, base], 'wf-dim'), c.text([22, base / 2], `${POST.bottom} ft`, 'wf-len', 22, 4), c.line([22, base], [22, base + d], 'wf-dim'), c.text([22, base + d / 2], o.unknown ? '?' : `${len(DIAMOND.diag)} in`, 'wf-len', 34, 4));
  kids.push(c.square(pts[1], pts[0], pts[2], 2.2), c.text(mid(pts[0], pts[1]), `${DIAMOND.side}`, 'wf-len', 14, 10));
  return c.done(kids, o.label || `The Trail Crossing warning, ${an(DIAMOND.side)} ${DIAMOND.side} in square, hung on its point on a post. Its lowest point is ${POST.bottom} ft up (the MUTCD’s minimum for a post-mounted sign). On its point it stands one diagonal tall${o.unknown ? ', so the height of its top is the unknown' : `, ${len(DIAMOND.diag)} in, so its top is ${AB(DIAMOND.top)} ft up`}. Not to scale above the ground line.`, 'wf-draw--post');
}
export const diamondFigure = (o = {}) => el('figure', { class: 'wf-fig wf-fig--small' }, diamondPostDrawing(o), el('figcaption', { class: 'ls-small' }, 'The warning diamond on its post. On its point, it stands a diagonal tall.'));

// ---------------------------------------------------------------- the octagon, the YIELD triangle, the kiosk hexagon
export function octagonDrawing(x = OCT.corner.value, o = {}) {
  const w = OCT.width, c = canvas(-3, w + 3, -3, w + 3, 18), kids = [c.paper()], P = octPts(x);
  kids.push(svg('rect', { x: c.X(0), y: c.Y(w), width: w * c.k, height: w * c.k, class: 'wf-blank' }));
  if (x > 0) for (const [a, b, cn] of [[P[7], P[0], [0, 0]], [P[1], P[2], [w, 0]], [P[3], P[4], [w, w]], [P[5], P[6], [0, w]]]) kids.push(c.poly([a, b, cn], 'wf-corner'));
  kids.push(c.poly(P, 'wf-sign'));
  if (o.apothem) kids.push(c.line([w / 2, w / 2], [w / 2, 0], 'wf-height'), c.dot([w / 2, w / 2], 3.5, 'wf-pt'), c.text([w / 2, w / 4], `${OCT.apothem}`, 'wf-len', 14, 4));
  // o.unknown: label the corner, the flat and the cut in letters (a question's figure never shows its answer)
  if (x > 0) kids.push(c.text([x / 2, 0], o.unknown ? 'x' : r2(x).toFixed(2), 'wf-len', 0, 18), c.text(mid(P[0], P[1]), o.unknown ? '18 − 2x' : r2(octFlat(x)).toFixed(2), 'wf-len', 0, -8), c.text(mid(P[7], P[0]), o.unknown ? 'x√2' : r2(octCut(x)).toFixed(2), 'wf-len wf-len--cut', 22, -6));
  kids.push(c.text([w / 2, w], `${w} in`, 'wf-len', 0, -8));
  return c.done(kids, o.label || (o.unknown ? `An octagon cut from ${an(w)} ${w} in square: each corner cut off is a right isosceles triangle with legs x, so each cut edge is x√2 and each flat side left is 18 − 2x.` : `An octagon cut from ${an(w)} ${w} in square: each corner cut off is a right isosceles triangle with legs ${r2(x).toFixed(2)} in, so each cut edge is ${r2(octCut(x)).toFixed(2)} in (leg × √2) and each flat side left is ${r2(octFlat(x)).toFixed(2)} in.`) + `${o.apothem ? ` The apothem, from the centre to the middle of a side, is ${OCT.apothem} in.` : ''}`, 'wf-draw--oct');
}
export const octagonFigure = (o = {}) => el('figure', { class: 'wf-fig wf-fig--small' }, octagonDrawing(OCT.corner.value, o), el('figcaption', { class: 'ls-small' }, o.caption || 'The STOP octagon cut from an 18 in square (outline only).'));
export function regularDrawing(n, side, o = {}) {
  const R = 1, P = regularPts(n, R), c = canvas(-1.35, 1.35, -1.35, 1.35, 150), kids = [c.paper()], O = [0, 0];
  if (o.fan) P.forEach((p, i) => kids.push(c.poly([O, p, P[(i + 1) % n]], 'wf-quarter' + (i % 2 ? ' wf-quarter--b' : ''))));
  kids.push(c.poly(P, 'wf-sign'));
  const m0 = mid(P[0], P[1]);
  if (o.apothem) kids.push(c.line(O, m0, 'wf-height'), c.square(m0, O, P[1], 0.07), c.text(mid(O, m0), o.apothemText || '', 'wf-len', 18, 0));
  if (o.fan) kids.push(c.arc(O, P[0], P[1], 26, 'wf-arc'), c.angleText(O, P[0], P[1], 44, `${S(regularExterior(n))}°`, 'wf-ang-t'));
  if (o.angles) { const ext = [P[1][0] + (P[1][0] - P[0][0]) * 0.55, P[1][1] + (P[1][1] - P[0][1]) * 0.55]; kids.push(c.line(P[1], ext, 'wf-ext'), c.arc(P[1], P[0], P[2], 22, 'wf-arc'), c.angleText(P[1], P[0], P[2], 40, `${S(regularInterior(n))}°`), c.arc(P[1], ext, P[2], 30, 'wf-arc wf-arc--ext'), c.angleText(P[1], ext, P[2], 52, `${S(regularExterior(n))}°`, 'wf-ang-t wf-ang-t--ext')); }
  if (side) kids.push(c.text(m0, side, 'wf-len', 0, 20));
  P.forEach(p => kids.push(c.dot(p, 3, 'wf-pt')));
  return c.done(kids, o.label || `A regular ${nameOf(n)}${side ? ` with ${side} sides` : ''}.`, 'wf-draw--regular');
}
export const yieldFigure = () => el('figure', { class: 'wf-fig wf-fig--small' }, (() => {
  const s = YIELD.side, h = YIELD.height.value, A = [0, h], B = [s, h], C = [s / 2, 0], c = canvas(-3, s + 3, -3, h + 3, 20), kids = [c.paper()];
  kids.push(c.poly([A, B, C], 'wf-sign'), c.line([s / 2, h], C, 'wf-height'), c.square([s / 2, h], B, C, 0.9), c.ticks(A, B, 1), c.ticks(B, C, 1), c.ticks(C, A, 1));
  kids.push(c.text(mid(A, B), `${s}`, 'wf-len', 0, -8), c.text([s / 2, h / 2], surdText(YIELD.height), 'wf-len', 22, 4));
  return c.done(kids, `The YIELD triangle, equilateral with ${s} in sides (tick marks), point down. Its height, from the middle of the top side to the point, is ${surdText(YIELD.height)} in (a 30-60-90 triangle: half the side times √3).`, 'wf-draw--yield');
})(), el('figcaption', { class: 'ls-small' }, 'The YIELD triangle (outline only). The dashed line is its height.'));
export const kioskFigure = () => el('figure', { class: 'wf-fig wf-fig--small' }, regularDrawing(6, `${KIOSK.side} ft`, { fan: true, apothem: true, apothemText: surdText(KIOSK.apothem), label: `The kiosk roof from above: a regular hexagon with ${KIOSK.side} ft sides, split into six equilateral triangles from the centre. The apothem, from the centre to the middle of a side, is ${surdText(KIOSK.apothem)} ft (the long leg of a 30-60-90 triangle with short leg 3).` }),
  el('figcaption', { class: 'ls-small' }, 'The kiosk roof, a regular hexagon, with its apothem.'));

// ---------------------------------------------------------------- the loop on the trailhead map
// A closed loop with the given corners (degrees), traced clockwise (right turns): leg lengths chosen so it closes (rendering only).
export function loopPts(corners) {
  const n = corners.length, turns = corners.map(a => 180 - Number(a)), head = [0];
  for (let i = 1; i < n; i++) head.push(head[i - 1] - turns[i]);
  const u = head.map(h => [Math.cos(h * Math.PI / 180), Math.sin(h * Math.PI / 180)]);
  const L = Array(n).fill(10);
  // the last two legs close the loop: L[n−2]·u[n−2] + L[n−1]·u[n−1] = −Σ others
  const rx = -u.slice(0, n - 2).reduce((s, v, i) => s + L[i] * v[0], 0), ry = -u.slice(0, n - 2).reduce((s, v, i) => s + L[i] * v[1], 0);
  const [a, b] = u[n - 2], [cc, dd] = u[n - 1], det = a * dd - b * cc;
  L[n - 2] = (rx * dd - ry * cc) / det; L[n - 1] = (a * ry - b * rx) / det;
  if (!(L[n - 2] > 0 && L[n - 1] > 0)) return regularPts(n, 10).reverse();
  const P = [[0, 0]];
  for (let i = 0; i < n - 1; i++) P.push([P[i][0] + L[i] * u[i][0], P[i][1] + L[i] * u[i][1]]);
  return P;
}
export function loopDrawing(corners, o = {}) {
  const P = loopPts(corners), n = P.length, [x0, x1, y0, y1] = bounds(P), pad = (x1 - x0) * 0.22, k = 460 / (x1 - x0 + 2 * pad), c = canvas(x0 - pad, x1 + pad, y0 - pad, y1 + pad, k), kids = [c.paper()];
  kids.push(svg('rect', { x: 0, y: 0, width: c.w, height: c.h, class: 'wf-map' }));
  if (o.fan) for (let i = 1; i < n - 1; i++) kids.push(c.poly([P[0], P[i], P[i + 1]], 'wf-quarter' + (i % 2 ? '' : ' wf-quarter--b')));
  kids.push(c.poly(P, 'wf-loop'));
  const at = o.at ?? null;
  P.forEach((p, i) => {
    const prev = P[(i - 1 + n) % n], next = P[(i + 1) % n];
    if (o.corners !== false) kids.push(c.arc(p, prev, next, 18, 'wf-arc'), c.angleText(p, prev, next, 34, o.hide === i ? '?' : `${S(corners[i])}°`));
    if (o.turns) { const ext = [p[0] + (p[0] - prev[0]) * 0.35, p[1] + (p[1] - prev[1]) * 0.35]; kids.push(c.line(p, ext, 'wf-ext'), c.arc(p, ext, next, 26, 'wf-arc wf-arc--ext'), c.angleText(p, ext, next, 44, o.hideTurn === i ? '?' : `${S(Frac.of(180).sub(corners[i]))}°`, 'wf-ang-t wf-ang-t--ext')); }
    kids.push(c.dot(p, 4, 'wf-pt'), c.text(p, String.fromCharCode(65 + i), 'wf-letter', (p[0] - (x0 + x1) / 2) > 0 ? 16 : -16, (p[1] - (y0 + y1) / 2) > 0 ? -10 : 20));
  });
  if (at !== null) { const p = P[at % n]; kids.push(c.dot(p, 9, 'wf-rider')); }
  const say = o.label || `The ${o.name || 'loop'} on the trailhead map (fictional): ${n} straight legs joining corners ${P.map((_, i) => String.fromCharCode(65 + i)).join(', ')}, ridden clockwise, every turn to the right. Corner angles: ${corners.map((a, i) => `${String.fromCharCode(65 + i)} ${o.hide === i ? 'unknown' : S(a) + '°'}`).join(', ')}.${o.turns ? ` Turns (180° minus each corner): ${corners.map((a, i) => (o.hideTurn === i ? 'unknown' : S(Frac.of(180).sub(a)) + '°')).join(', ')}.` : ''}${o.fan ? ` From corner A, diagonals split it into ${n - 2} triangles.` : ''}${at !== null ? ` The rider is at corner ${String.fromCharCode(65 + (at % n))}.` : ''}`;
  return c.done(kids, say, 'wf-draw--loop');
}
export const loopFigure = (o = {}) => el('figure', { class: 'wf-fig' }, loopDrawing(o.corners || LOOP.corners, { name: 'Basin Loop', ...o }), el('figcaption', { class: 'ls-small' }, o.caption || 'The Basin Loop on the trailhead map (fictional), drawn as five straight legs.'),
  table(['Corner', 'Interior angle', 'Turn'], (o.corners || LOOP.corners).map((a, i) => [String.fromCharCode(65 + i), o.hide === i ? '?' : `${a}°`, o.hideTurn === i || o.hide === i ? '?' : `${180 - a}°`]), 'The loop’s corners and turns.'));

// ================================================================ Lesson 1: the shape sorter
const SORT_SHAPES = {
  diamond: { name: 'Warning diamond', pts: [[9, 0], [18, 9], [9, 18], [0, 9]] },
  plaque: { name: 'Plaque', pts: [[0, 0], [18, 0], [18, 12], [0, 12]] },
  isoTrap: { name: 'Guide sign (isosceles)', pts: [[0, 0], [30, 0], [24, 6], [6, 6]] },
  rightTrap: { name: 'Guide sign (right)', pts: [[0, 0], [30, 0], [24, 6], [0, 6]] },
  kite: { name: 'Arrow marker', pts: [KITE.T, KITE.R, KITE.B, KITE.L] },
  blue: { name: 'Blue square symbol', pts: [[0, 0], [6, 0], [6, 6], [0, 6]] },
  black: { name: 'Black diamond symbol', pts: [[3, 0], [6, 3], [3, 6], [0, 3]] }
};
export const SORT_KEYS = Object.keys(SORT_SHAPES);
// Why a family fails, from the exact facts (the first property the shape lacks).
function failReason(pts, fam) {
  const name = quadName(pts), has = familiesOf(name);
  if (has.has(fam)) return null;
  if (fam === 'kite' && has.has('rhombus')) return 'in this lab a kite’s opposite sides aren’t equal, and these are: it’s a rhombus.';
  const missing = [fam, ...[...familiesOf(fam)].filter(f => f !== fam && f !== 'quadrilateral')].reverse().find(f => !has.has(f)) || fam;
  return `It needs ${FAMILY[missing].needs}, and it doesn’t have ${missing === 'trapezoid' && has.has('parallelogram') ? 'exactly one pair: it has two' : 'them'}.`;
}
function shapeThumb(pts) {
  const P = pts.map(N), [x0, x1, y0, y1] = bounds(P), s = Math.max(x1 - x0, y1 - y0), c = canvas(x0 - s * 0.1, x0 + s * 1.1, y0 - s * 0.1, y0 + s * 1.1, 48 / (s * 1.2));
  return svg('svg', { viewBox: `0 0 ${c.w} ${c.h}`, class: 'wf-thumb', 'aria-hidden': 'true' }, c.poly(P, 'wf-sign'));
}
export function shapeSorter(ctx) {
  const P = ctx.progress; let st = { pick: null, placed: {}, msg: '', ...(P.getData('sorter', {}) || {}) };
  const save = () => P.setData('sorter', st, true);
  const shapesBox = el('div'), treeBox = el('div'), out = el('div', { class: 'wf-live', 'aria-live': 'polite' }), root = el('div');
  const paint = () => {
    put(shapesBox, el('div', { class: 'wf-shapes', role: 'group', 'aria-label': 'Shapes to sort: pick one, then a family' }, SORT_KEYS.map(k => {
      const sh = SORT_SHAPES[k], done = (st.placed[k] || []).length;
      return el('button', { type: 'button', class: 'wf-shape' + (st.pick === k ? ' is-picked' : ''), 'data-key': 'shape-' + k, 'aria-pressed': String(st.pick === k), onclick: () => { st.pick = k; st.msg = `${sh.name} picked: now choose a family.`; save(); draw(); } },
        shapeThumb(sh.pts), el('span', null, sh.name), done ? el('span', { class: 'ls-small' }, ` (${done} ${done === 1 ? 'family' : 'families'})`) : null);
    })));
    put(treeBox, el('div', { class: 'wf-tree', role: 'group', 'aria-label': 'The family tree: choose a family for the picked shape' }, ['quadrilateral', ...QUAD_NAMES].map(f => {
      const here = SORT_KEYS.filter(k => (st.placed[k] || []).includes(f));
      return el('div', { class: 'wf-fam wf-fam--' + f.replace(/ /g, '-') },
        button(f, () => place(f), 'ls-btn--quiet wf-fam-btn'),
        el('p', { class: 'ls-small wf-fam-needs' }, FAMILY[f].needs),
        el('ul', { class: 'wf-fam-list' }, here.map(k => el('li', null, SORT_SHAPES[k].name))));
    })));
    const blue = familiesOf(quadName(SORT_SHAPES.blue.pts)), black = familiesOf(quadName(SORT_SHAPES.black.pts));
    const both = (st.placed.blue || []).length && (st.placed.black || []).length;
    put(out, el('p', { class: 'ls-p' }, st.msg || 'Pick a shape, then a family box. A shape can sit in every family whose properties it has.'),
      both ? el('p', { class: 'ls-small' }, `The blue square sits in ${[...blue].filter(f => f !== 'quadrilateral').join(', ')}; the black diamond in ${[...black].filter(f => f !== 'quadrilateral').join(', ')}. ${[...blue].sort().join() === [...black].sort().join() ? 'The same families: they’re the same shape, a square, one of them turned 45°.' : ''}`) : null);
  };
  const draw = keepFocus(root, paint);
  const place = f => {
    if (!st.pick) { st.msg = 'Pick a shape first.'; save(); draw(); return; }
    const sh = SORT_SHAPES[st.pick], why = failReason(sh.pts, f);
    if (why) st.msg = `Not ${an(f)} ${f}: ${why}`;
    else { st.placed[st.pick] = [...new Set([...(st.placed[st.pick] || []), f])]; st.msg = `Yes: the ${sh.name.toLowerCase()} is ${an(f)} ${f}.${f === quadName(sh.pts) ? ' That’s its most exact name.' : ''}`; }
    save(); draw();
  };
  paint();
  return put(root, el('p', { class: 'ls-kicker' }, '1. Pick a shape'), shapesBox, el('p', { class: 'ls-kicker' }, '2. Choose a family'), treeBox, out,
    button('Clear the tree', () => { st = { pick: null, placed: {}, msg: '' }; save(); draw(); }, 'ls-btn--quiet'),
    el('p', { class: 'ls-small' }, 'Tab to a shape and press Enter, then Tab to a family and press Enter. The sorter checks the exact sides, slopes and right angles, not the picture.'));
}

// ================================================================ Lesson 1: the trapezoid stretcher
export function trapStretcher(ctx) {
  const P = ctx.progress, T = SIGNS.isoTrap; let st = { top: T.top, ...(P.getData('stretcher', {}) || {}) };
  const pad = el('div', { class: 'wf-pad' }), out = el('div', { class: 'wf-live', 'aria-live': 'polite' });
  const draw = () => {
    const ov = new Frac(T.bottom - st.top, 2), leg = hypotenuse(ov, T.height), m = new Frac(T.bottom + st.top, 2), area = m.mul(T.height), name = quadName([[0, 0], [T.bottom, 0], [T.bottom - Number(ov), T.height], [Number(ov), T.height]]);
    const angles = ov.zero ? '90° and 90° (right angles)' : ov.eq(T.height) ? `${TRAP.base}° at the base, ${TRAP.top}° at the top` : 'equal base angles; each top angle is 180° minus a base angle';
    put(pad, trapDrawing(st.top, { label: `An isosceles trapezoid with bottom ${T.bottom} in and top ${st.top} in, ${T.height} in high: ${name}. Overhang ${S(ov)} in, legs ${len(leg)} in, midsegment ${S(m)} in.` }));
    put(out, tiles([['Top base', `${st.top} in`], ['Midsegment', `(${T.bottom} + ${st.top}) ÷ 2 = ${S(m)} in`, 'is-on'], ['Legs', `${len(leg)} in`], ['Angles', angles], ['Area', `${S(m)} × ${T.height} = ${S(area)} in²`], ['Name', name, name === 'rectangle' ? 'is-warn' : '']]),
      el('p', { class: 'ls-small' }, name === 'rectangle' ? 'At 30 the top equals the bottom: the legs are parallel too, so it’s a rectangle (a parallelogram), and it leaves the trapezoid branch.' : 'The midsegment is always the average of the bases.'));
  };
  const sl = slider({ label: 'Top base', min: 6, max: 30, step: 2, value: st.top, unit: 'in', describe: v => `top base ${v} inches`, onInput: v => { st.top = v; P.setData('stretcher', st, true); draw(); } });
  draw();
  return el('div', null, presets('Preset', [button('The guide sign (18 in)', () => { st.top = T.top; sl.set(T.top); P.setData('stretcher', st, true); draw(); }, 'ls-btn--quiet')]), sl.node, pad, out,
    el('p', { class: 'ls-small' }, 'The slider moves in 2 in steps (arrow keys work). Every readout is exact, from the model. Only the guide sign’s 45° base angle is a special-triangle angle; the lab never works out an angle with trigonometry.'));
}

// ================================================================ Lesson 2: the grid builder
export const GRID_PRESETS = {
  slash: { name: 'Slash marker', pts: [SLASH.P, SLASH.Q, SLASH.R, SLASH.S] },
  draft: { name: 'Draft (S at (4, 5))', pts: [SLASH_DRAFT.P, SLASH_DRAFT.Q, SLASH_DRAFT.R, SLASH_DRAFT.S] },
  kite: { name: 'Arrow kite', pts: [KITE.T, KITE.R, KITE.B, KITE.L] },
  trap: { name: 'Isosceles trapezoid', pts: [[0, 0], [10, 0], [8, 4], [2, 4]] },
  rect: { name: 'Rectangle', pts: [[0, 0], [8, 0], [8, 5], [0, 5]] }
};
const GB = { x: [-4, 14], y: [-1, 10] };
const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
export function isConvex(pts) {
  const s = pts.map((p, i) => cross(p, pts[(i + 1) % 4], pts[(i + 2) % 4]));
  return s.every(v => v > 0) || s.every(v => v < 0);
}
// Opposite angles equal, exactly: compare the squared cosines (dot² / |u|²|v|²) and the dot products' signs. No trigonometry.
function angleKey(Pv, A, B) {
  const u = [A[0] - Pv[0], A[1] - Pv[1]], v = [B[0] - Pv[0], B[1] - Pv[1]], dot = u[0] * v[0] + u[1] * v[1];
  return [Math.sign(dot), new Frac(dot * dot, (u[0] ** 2 + u[1] ** 2) * (v[0] ** 2 + v[1] ** 2))];
}
const angEq = (a, b) => a[0] === b[0] && a[1].eq(b[1]);
export function proofFacts(pts) {
  const [A, B, C, D] = pts, s = [dist2(A, B), dist2(B, C), dist2(C, D), dist2(D, A)];
  const p1 = isParallel(A, B, D, C), p2 = isParallel(B, C, A, D), m1 = midpoint(A, C), m2 = midpoint(B, D);
  const ang = [angleKey(A, D, B), angleKey(B, A, C), angleKey(C, B, D), angleKey(D, C, A)];
  return {
    parallel: p1 && p2, equal: s[0].eq(s[2]) && s[1].eq(s[3]), bisect: m1[0].eq(m2[0]) && m1[1].eq(m2[1]), angles: angEq(ang[0], ang[2]) && angEq(ang[1], ang[3]),
    onePair: (p1 && s[0].eq(s[2])) || (p2 && s[1].eq(s[3])), m1, m2
  };
}
export function gridBuilder(ctx) {
  const P = ctx.progress; let st = { pts: GRID_PRESETS.slash.pts.map(p => p.slice()), sel: 3, ...(P.getData('grid', {}) || {}) };
  const names = ['P', 'Q', 'R', 'S'];
  const save = () => P.setData('grid', st, true);
  const pad = el('div', { class: 'wf-pad wf-pad--focus', tabindex: '0', role: 'group', 'aria-label': 'The design grid. Arrow keys move the selected corner one unit; 1 to 4 select a corner.' });
  const selBox = el('div'), out = el('div', { class: 'wf-live', 'aria-live': 'polite' }), facts = el('div');
  const move = (dx, dy) => {
    const p = st.pts[st.sel], q = [Math.max(GB.x[0], Math.min(GB.x[1], p[0] + dx)), Math.max(GB.y[0], Math.min(GB.y[1], p[1] + dy))];
    if (st.pts.some((r, i) => i !== st.sel && r[0] === q[0] && r[1] === q[1])) return;
    st.pts[st.sel] = q; save(); draw();
  };
  const draw = () => {
    const pts = st.pts, convex = isConvex(pts), name = convex ? quadName(pts) : null, F = proofFacts(pts);
    put(selBox, segs('Corner to move', names.map((n, i) => ({ label: `${n} ${pt(pts[i])}`, value: i })), st.sel, v => { st.sel = v; save(); draw(); pad.focus(); }));
    put(pad, gridDrawing(pts, names, { diagonals: true, selected: st.sel, x0: GB.x[0], x1: GB.x[1], y0: GB.y[0], y1: GB.y[1],
      label: `The design grid with corners ${pts.map((p, i) => names[i] + pt(p)).join(', ')}, joined in order, and both diagonals. ${names[st.sel]} is selected. ${convex ? `Most exact name: ${name}.` : 'The shape isn’t convex (or its sides cross).'}` }));
    const sides = [[0, 1], [1, 2], [3, 2], [0, 3]].map(([i, j]) => [names[i] + names[j], slopeText(slopeBetween(pts[i], pts[j])), len(sqrtExact(dist2(pts[i], pts[j])))]);
    put(out, table(['Side', 'Slope', 'Length'], sides, 'Each side, exact.'),
      tiles([['Midpoint of PR', pt(F.m1)], ['Midpoint of QS', pt(F.m2)], ['Most exact name', convex ? name : 'not a convex quadrilateral', convex && F.parallel ? 'is-on' : 'is-warn']]));
    const row = (ok, t) => el('li', { class: ok ? 'is-on' : '' }, el('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : '· '), t, el('span', { class: 'ls-sr' }, ok ? ': holds' : ': doesn’t hold'));
    put(facts, el('div', { class: 'wf-proof' }, el('p', { class: 'ls-kicker' }, 'Proof panel'), el('ul', null,
      row(F.parallel, 'Both pairs of opposite sides parallel (equal slopes)'), row(F.equal, 'Both pairs of opposite sides equal'), row(F.angles, 'Both pairs of opposite angles equal'),
      row(F.bisect, 'The diagonals bisect each other (same midpoint)'), row(F.onePair, 'One pair of opposite sides parallel and equal')),
      el('p', { class: 'ls-small' }, convex && F.parallel ? 'Every test holds: it’s a parallelogram. The diagonal midpoints match exactly when it is.' : 'Not a parallelogram: move a corner and watch the midpoints.')));
  };
  pad.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (d) { e.preventDefault(); move(...d); }
    if (['1', '2', '3', '4'].includes(e.key)) { e.preventDefault(); st.sel = +e.key - 1; save(); draw(); }
  });
  // Tap or click the grid: the selected corner jumps to the nearest grid point.
  pad.addEventListener('click', e => {
    const s = pad.querySelector('svg'); if (!s) return;
    const r = s.getBoundingClientRect(), vb = s.viewBox.baseVal, k = Math.min(36, 520 / (GB.x[1] - GB.x[0] + 2));
    const x = Math.round(GB.x[0] - 1 + (e.clientX - r.left) * vb.width / r.width / k), y = Math.round(GB.y[1] + 1 - (e.clientY - r.top) * vb.height / r.height / k);
    const p = st.pts[st.sel]; move(x - p[0], y - p[1]);
  });
  draw();
  return el('div', null, presets('Preset markers', Object.values(GRID_PRESETS).map(G => button(G.name, () => { st.pts = G.pts.map(p => p.slice()); save(); draw(); }, 'ls-btn--quiet'))),
    selBox, pad, notes(FICTION_NOTE), out, facts,
    el('p', { class: 'ls-small' }, 'Choose a corner, then use the arrow keys on the grid (or tap a grid point). Slopes, lengths and midpoints are exact; the name comes from them, not from the picture.'));
}

// ================================================================ Lesson 3: the diagonal tester
export function diagonalTester(ctx) {
  const P = ctx.progress; let st = { view: 'blank', w: SIGNS.plaque.w, h: SIGNS.plaque.h, skew: 0, turn: 45, d1: RHOMBUS.d1, d2: RHOMBUS.d2, ...(P.getData('tester', {}) || {}) };
  const save = () => P.setData('tester', st, true);
  const body = el('div'), root = el('div');
  const draw = keepFocus(root, () => put(body, ({ blank: drawBlank, diamond: drawDiamond, rhombus: drawRhombus })[st.view]()));
  // The blank: opposite sides kept equal; the top edge slides by `skew` inches.
  const drawBlank = () => {
    const { w, h, skew } = st, pts = [[0, 0], [w, 0], [w + skew, h], [skew, h]], dA = hypotenuse(w + skew, h), dB = hypotenuse(w - skew, h), same = dA.coef.eq(dB.coef) && dA.rad === dB.rad;
    const sc = Math.min(9, 440 / (w + 12)), c = canvas(-6, w + 6 + 4, -3, h + 3, sc), kids = [c.paper(), c.poly(pts, 'wf-sign'), c.line(pts[0], pts[2], 'wf-diag'), c.line(pts[1], pts[3], 'wf-diag')];
    kids.push(c.text(mid(pts[0], pts[1]), `${w}`, 'wf-len', 0, 18), c.text(mid(pts[0], pts[3]), `${len(hypotenuse(skew, h))}`, 'wf-len', -22, 4));
    const pad = el('div', { class: 'wf-pad wf-pad--focus', tabindex: '0', role: 'group', 'aria-label': 'The blank. Left and right arrow keys slide its top edge one inch.' }, c.done(kids, `${An(w)} ${w} × ${h} in blank${skew ? `, its top edge slid ${Math.abs(skew)} in ${skew > 0 ? 'right' : 'left'}: a parallelogram with sides ${w} and ${len(hypotenuse(skew, h))} in` : ': a rectangle'}. Its diagonals measure ${len(dA)} and ${len(dB)} in.`, 'wf-draw--rect'));
    pad.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); st.skew = Math.max(-4, Math.min(4, st.skew + d)); save(); draw(); body.querySelector('.wf-pad--focus')?.focus(); } });
    return el('div', null, presets('Preset blanks', [button(`Plaque ${SIGNS.plaque.w} × ${SIGNS.plaque.h}`, () => { Object.assign(st, { w: SIGNS.plaque.w, h: SIGNS.plaque.h, skew: 0 }); save(); draw(); }, 'ls-btn--quiet'), button(`Map board ${SIGNS.board.w} × ${SIGNS.board.h}`, () => { Object.assign(st, { w: SIGNS.board.w, h: SIGNS.board.h, skew: 0 }); save(); draw(); }, 'ls-btn--quiet')]),
      presets('Skew', [button('← Slide the top', () => { st.skew = Math.max(-4, st.skew - 1); save(); draw(); }, 'ls-btn--quiet'), button('Slide the top →', () => { st.skew = Math.min(4, st.skew + 1); save(); draw(); }, 'ls-btn--quiet')]),
      pad, el('div', { class: 'wf-live', 'aria-live': 'polite' }, tiles([['Diagonal 1', `${len(dA)} in`], ['Diagonal 2', `${len(dB)} in`], ['True rectangle?', same ? 'yes: the diagonals are equal' : 'no: the diagonals differ', same ? 'is-on' : 'is-warn']])),
      el('p', { class: 'ls-small' }, 'The opposite sides stay equal as it skews, so it’s always a parallelogram. Only equal diagonals make it a rectangle.'));
  };
  // The diamond: the 18 in square turned in 15° steps, from flat to on its point. Heights are exact (special triangles) except at 15°, which is given data read from the drawing (DRAWN in model.js).
  const HEIGHT = { 0: [`${DIAMOND.side} in`, true], 15: [`about ${DRAWN.diamond15.toFixed(2)} in (read from the drawing)`, false], 30: [`9 + 9√3 ≈ ${r2(9 + 9 * Math.sqrt(3)).toFixed(2)} in (30-60-90)`, true], 45: [`${len(DIAMOND.diag)} in (the diagonal)`, true] };
  const drawDiamond = () => {
    const th = st.turn * Math.PI / 180, s = DIAMOND.side, cs = Math.cos(th), sn = Math.sin(th);   // rendering only
    const base = [[0, 0], [s, 0], [s, s], [0, s]].map(([x, y]) => [x * cs - y * sn, x * sn + y * cs]), lo = Math.min(...base.map(p => p[1])), lx = Math.min(...base.map(p => p[0]));
    const pts = base.map(p => [p[0] - lx, p[1] - lo]), [, x1, , y1] = bounds(pts), c = canvas(-4, x1 + 4, -3, y1 + 3, 11);
    const kids = [c.paper(), c.poly(pts, 'wf-sign'), c.square(pts[0], pts[1], pts[3], 2), c.ticks(pts[0], pts[1], 1), c.ticks(pts[1], pts[2], 1), c.ticks(pts[2], pts[3], 1), c.ticks(pts[3], pts[0], 1)];
    const pad = el('div', { class: 'wf-pad wf-pad--focus', tabindex: '0', role: 'group', 'aria-label': 'The diamond. Left and right arrow keys turn it 15 degrees.' }, c.done(kids, `The ${s} in square turned ${st.turn}°${st.turn === 45 ? ', on its point' : st.turn === 0 ? ', flat' : ''}. Four equal sides (ticks) and a right angle (the square): still a square. It stands ${HEIGHT[st.turn][0]} tall.`, 'wf-draw--diamond'));
    pad.addEventListener('keydown', e => { const d = { ArrowLeft: -15, ArrowRight: 15 }[e.key]; if (d) { e.preventDefault(); st.turn = Math.max(0, Math.min(45, st.turn + d)); save(); draw(); body.querySelector('.wf-pad--focus')?.focus(); } });
    return el('div', null, segs('Turn', [0, 15, 30, 45].map(v => ({ label: v + '°', value: v })), st.turn, v => { st.turn = v; save(); draw(); }), pad,
      el('div', { class: 'wf-live', 'aria-live': 'polite' }, tiles([['Turned', `${st.turn}°`], ['Name', 'square', 'is-on'], ['Height', HEIGHT[st.turn][0]], ['Top above the ground', st.turn === 45 ? `${POST.bottom} ft + ${len(DIAMOND.diag)} in = ${AB(DIAMOND.top)} ft` : st.turn === 0 ? `${POST.bottom} ft + ${s} in = ${S(new Frac(POST.bottom * 12 + s, 12))} ft` : '—']])),
      notes(RATING_NOTE),
      el('p', { class: 'ls-small' }, `Turning doesn’t change the shape: the name stays “square”. With its bottom ${POST.bottom} ft up (F7), the top height is worked out only where it’s exact.`));
  };
  const drawRhombus = () => {
    const mk = (k, label) => slider({ label, min: 4, max: 24, step: 2, value: st[k], unit: 'in', describe: v => `${label} ${v} inches`, onInput: v => { st[k] = v; save(); put(live, readout()); put(fig, rhombusDrawing(st.d1, st.d2)); } });
    const readout = () => { const sd = hypotenuse(st.d1 / 2, st.d2 / 2), a = new Frac(st.d1 * st.d2, 2); return tiles([['Half-diagonals', `${S(new Frac(st.d1, 2))} and ${S(new Frac(st.d2, 2))}`], ['Side', `√(${S(new Frac(st.d1, 2))}² + ${S(new Frac(st.d2, 2))}²) = ${len(sd)} in`, 'is-on'], ['Area', `½ × ${st.d1} × ${st.d2} = ${S(a)} in²`], ['Name', st.d1 === st.d2 ? 'square (equal diagonals)' : 'rhombus']]); };
    const live = el('div', { class: 'wf-live', 'aria-live': 'polite' }, readout()), fig = el('div', { class: 'wf-pad' }, rhombusDrawing(st.d1, st.d2));
    return el('div', null, presets('Preset', [button(`Rhombus marker ${RHOMBUS.d1} and ${RHOMBUS.d2}`, () => { st.d1 = RHOMBUS.d1; st.d2 = RHOMBUS.d2; save(); draw(); }, 'ls-btn--quiet')]),
      el('div', { class: 'wf-sliders' }, mk('d1', 'Diagonal 1').node, mk('d2', 'Diagonal 2').node), fig, live,
      el('p', { class: 'ls-small' }, 'The four right triangles have legs half of each diagonal. Make the diagonals equal and the rhombus is a square.'));
  };
  draw();
  return put(root, segs('View', [{ label: 'The blank', value: 'blank' }, { label: 'The diamond', value: 'diamond' }, { label: 'The rhombus', value: 'rhombus' }], st.view, v => { st.view = v; save(); draw(); }), body);
}

// ================================================================ Lesson 4: the corner cutter and the polygon fan
// "Regular" when the stepper sits on the exact corner, 18 − 9√2, to its 0.01 resolution (B2).
export const isRegularCut = x => Math.abs(x - OCT.corner.value) < 0.005;
export function cornerCutter(ctx) {
  const P = ctx.progress; let st = { x: 6, ...(P.getData('cutter', {}) || {}) };
  const pad = el('div', { class: 'wf-pad' }), out = el('div', { class: 'wf-live', 'aria-live': 'polite' });
  const draw = () => {
    const x = st.x, flat = octFlat(x), cut = octCut(x), reg = isRegularCut(x), byCorners = octAreaByCorners(x);
    put(pad, octagonDrawing(x, { apothem: reg }));
    put(out, tiles([['Corner x', `${x.toFixed(2)} in`], ['Flat side (18 − 2x)', `${r2(flat).toFixed(2)} in`], ['Cut edge (x√2)', `${r2(cut).toFixed(2)} in`], ['Regular octagon?', reg ? 'yes: every side equal' : flat > cut ? 'no: the flats are longer' : 'no: the cuts are longer', reg ? 'is-on' : 'is-warn'],
      ['Area: square minus corners', `${OCT.width ** 2} − 2 × ${x.toFixed(2)}² ≈ ${r2(byCorners).toFixed(2)} in²`], ['Area: ½ × perimeter × apothem', reg ? `½ × ${r2(OCT.perimeter.value).toFixed(2)} × ${OCT.apothem} ≈ ${r2(OCT.area.value).toFixed(2)} in²` : 'only for a regular octagon']]));
  };
  const sl = slider({ label: 'Corner size x', min: 0, max: 9, step: 0.01, value: st.x, unit: 'in', format: v => v.toFixed(2), describe: v => `corner ${v.toFixed(2)} inches`, onInput: v => { st.x = Math.round(v * 100) / 100; P.setData('cutter', st, true); draw(); } });
  sl.input.addEventListener('keydown', e => { const d = { PageUp: 0.5, PageDown: -0.5 }[e.key]; if (d) { e.preventDefault(); const v = Math.max(0, Math.min(9, Math.round((st.x + d) * 100) / 100)); st.x = v; sl.set(v); P.setData('cutter', st, true); draw(); } });
  const go = v => { st.x = v; sl.set(v); P.setData('cutter', st, true); draw(); };
  draw();
  return el('div', null, presets('Preset corners', [button(`STOP (x = ${r2(OCT.corner.value).toFixed(2)})`, () => go(r2(OCT.corner.value)), 'ls-btn--quiet'), button('Thirds (x = 6)', () => go(6), 'ls-btn--quiet')]), sl.node, pad, out,
    el('p', { class: 'ls-small' }, 'Arrow keys move 0.01 in; Page Up and Page Down move 0.5 in. “Regular” means the flat and the cut edge are equal, at x = 18 − 9√2 ≈ 5.27.'));
}
export function polygonFan(ctx) {
  const P = ctx.progress; let st = { n: 8, ...(P.getData('fan', {}) || {}) };
  const pad = el('div', { class: 'wf-pad' }), out = el('div', { class: 'wf-live', 'aria-live': 'polite' });
  const draw = () => {
    const n = st.n, ci = regularExterior(n), ii = regularInterior(n);
    put(pad, regularDrawing(n, null, { fan: true, angles: true, label: `A regular ${nameOf(n)} (${n} sides) split into ${n} congruent triangles from the centre. The central angle is ${S(ci)}°, each interior angle ${S(ii)}°, and each exterior angle (the turn) ${S(ci)}°.` }));
    put(out, tiles([['Name', `${nameOf(n)} (${n} sides)`], ['Central angle', `360 ÷ ${n} = ${S(ci)}°`], ['Interior angle', `(${n} − 2) × 180 ÷ ${n} = ${S(ii)}°`, 'is-on'], ['Exterior angle', `360 ÷ ${n} = ${S(ci)}°`], ['Interior + exterior', `${S(ii.add(ci))}°`]]));
  };
  const sl = slider({ label: 'Number of sides n', min: 3, max: 12, step: 1, value: st.n, describe: v => `${v} sides, ${an(nameOf(v))} ${nameOf(v)}`, onInput: v => { st.n = v; P.setData('fan', st, true); draw(); } });
  const go = v => { st.n = v; sl.set(v); P.setData('fan', st, true); draw(); };
  draw();
  return el('div', null, presets('Preset polygons', [button('YIELD (3)', () => go(3), 'ls-btn--quiet'), button('Kiosk (6)', () => go(6), 'ls-btn--quiet'), button('STOP (8)', () => go(8), 'ls-btn--quiet')]), sl.node, pad, out,
    el('p', { class: 'ls-small' }, 'More sides: bigger corners and smaller turns, but the turns always add to 360°.'));
}

// ================================================================ Lesson 5: the loop walker
export const LOOP_PRESETS = { basin: { name: 'Basin Loop (pentagon)', corners: LOOP.corners }, square: { name: 'Square loop', corners: [90, 90, 90, 90] }, hex: { name: 'Kiosk hexagon', corners: Array(6).fill(regularInterior(6)) } };
const F = a => (a instanceof Frac ? a : Frac.of(a)), turnOf = a => Frac.of(180).sub(F(a));
const loopOf = k => Array(k).fill(regularInterior(k));   // exact (Frac) corners
export function loopWalker(ctx) {
  const P = ctx.progress; let st = { preset: 'basin', k: 5, at: 0, ...(P.getData('walker', {}) || {}) };
  const save = () => P.setData('walker', st, true);
  const corners = () => (st.preset ? LOOP_PRESETS[st.preset].corners : loopOf(st.k));
  const pad = el('div', { class: 'wf-pad wf-pad--focus', tabindex: '0', role: 'group', 'aria-label': 'The loop. Right arrow: ride to the next corner. Left arrow: back one corner.' }), out = el('div', { class: 'wf-live', 'aria-live': 'polite' });
  const draw = () => {
    const cs = corners(), n = cs.length, done = Math.min(st.at, n), turned = cs.slice(0, done).reduce((s, a) => s.add(turnOf(a)), Frac.of(0)), isum = interiorSum(n);
    put(pad, loopDrawing(cs, { turns: true, fan: true, at: st.at % n, name: st.preset ? LOOP_PRESETS[st.preset].name : `${n}-corner loop` }));
    put(out, tiles([['Corners', `${n}`], ['Turns so far', `${done} of ${n}`], ['Total turned', `${S(turned)}°`, done === n ? 'is-on' : ''], ['Interior sum', `(${n} − 2) × 180 = ${isum}°: ${n - 2} triangles`]]),
      el('p', { class: 'ls-p' }, done === n ? `Back at the start, facing the way you set off: the turns add to 360°.` : done ? `Turn at corner ${String.fromCharCode(64 + done)}: 180 − ${S(cs[done - 1])} = ${S(turnOf(cs[done - 1]))}°.` : 'Ride to the first corner.'));
  };
  const step = d => { const n = corners().length; st.at = Math.max(0, Math.min(n, st.at + d)); save(); draw(); };
  pad.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); step(d); } });
  const sl = slider({ label: 'Corners', min: 4, max: 9, step: 1, value: st.k, describe: v => `${v} corners`, onInput: v => { st.k = v; st.preset = null; st.at = 0; save(); draw(); } });
  draw();
  return el('div', null, presets('Preset loops', Object.entries(LOOP_PRESETS).map(([k, L]) => button(L.name, () => { st.preset = k; st.at = 0; save(); draw(); }, 'ls-btn--quiet'))), sl.node,
    presets('Ride', [button('← Back a corner', () => step(-1), 'ls-btn--quiet'), button('Next corner →', () => step(1), 'ls-btn--primary'), button('Start again', () => { st.at = 0; save(); draw(); }, 'ls-btn--quiet')]),
    pad, out, el('p', { class: 'ls-small' }, 'The rider jumps corner to corner (no animation). The corner-count slider draws a regular loop with that many corners; its turns still add to 360°.'));
}

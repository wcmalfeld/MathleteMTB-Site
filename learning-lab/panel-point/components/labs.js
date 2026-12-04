// Panel Point: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js) or the kit's exact triangle
// facts (lesson-kit/triangles.js), never from the picture: positions use
// floating-point geometry (and trigonometry) to RENDER only, and no graded
// answer reads a drawn position. Controls work by keyboard (arrow keys on the
// drawings, radio groups, native sliders, checkboxes) and by tap. Every
// drawing comes with a text description and a table of its lengths and
// angles. Nothing animates: each change redraws in one step, so reduced
// motion needs nothing extra. Settings are kept in the lab's progress
// (getData / setData) so the report can show which tools were used.

import { el, svg, put, button } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { speakNotation } from '../../lesson-kit/triangles.js';
import { BRIDGE as B, M0, SHAPES, LAYOUTS, D45, WARREN_H, BRACE, trussPoints, diagonals, criterionFor, Frac, S, RT, r2, surdText,
  bySides, byAnglesSq, canForm, GUIDANCE_NOTE, GEOMETRY_NOTE, READING_NOTE } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
// Any text: shown as written, heard with △ ≅ ∠ ~ √ in words (the kit's speakNotation).
export const voice = text => (typeof text === 'string' && speakNotation(text) !== text ? sym(text, speakNotation(text)) : text);
export const tiles = items => el('div', { class: 'pp-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'pp-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'pp-tile-k' }, voice(k)), el('p', { class: 'pp-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table pp-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(c)) : el('th', { scope: 'row' }, voice(c))))))));
export const notes = (...ts) => el('div', { class: 'pp-notes' }, ts.map(t => el('p', { class: 'ls-small pp-note' }, voice(t))));
const description = text => el('details', { class: 'ms-explain pp-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(text)));
const A = M0.ang;

// ---------------------------------------------------------------- drawing helpers (rendering only)
// A canvas in feet, y up; k = drawing units per foot.
function canvas(x0, x1, y0, y1, k) {
  const X = x => (x - x0) * k, Y = y => (y1 - y) * k;
  const c = {
    X, Y, k, w: (x1 - x0) * k, h: (y1 - y0) * k,
    line: (a, b, cls, extra) => svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: cls, ...(extra || {}) }),
    text: (p, t, cls, dx = 0, dy = 0) => svg('text', { x: X(p[0]) + dx, y: Y(p[1]) + dy, class: cls }, t),
    dot: (p, r, cls) => svg('circle', { cx: X(p[0]), cy: Y(p[1]), r, class: cls }),
    poly: (pts, cls) => svg('polygon', { points: pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' '), class: cls }),
    // the arc of the angle at C between the rays toward p and q (the smaller one), radius r in drawing units
    arc(C, p, q, r, cls) {
      const a0 = Math.atan2(Y(p[1]) - Y(C[1]), X(p[0]) - X(C[0])), a1 = Math.atan2(Y(q[1]) - Y(C[1]), X(q[0]) - X(C[0]));
      let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const sx = X(C[0]) + r * Math.cos(a0), sy = Y(C[1]) + r * Math.sin(a0), ex = X(C[0]) + r * Math.cos(a0 + d), ey = Y(C[1]) + r * Math.sin(a0 + d);
      return svg('path', { d: `M${sx} ${sy} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${ex} ${ey}`, class: cls });
    },
    // a label on the bisector of the angle at C, dist drawing units out
    angleText(C, p, q, dist, t, cls) {
      const u = unit(C, p), v = unit(C, q), b = [u[0] + v[0], u[1] + v[1]], n = Math.hypot(b[0], b[1]) || 1;
      return svg('text', { x: X(C[0]) + dist * b[0] / n, y: Y(C[1]) - dist * b[1] / n + 6, class: cls || 'pp-ang-t' }, t);
    },
    // the right-angle square at C, s feet on a side
    square(C, p, q, s, cls) {
      const u = unit(C, p), v = unit(C, q), P1 = [C[0] + u[0] * s, C[1] + u[1] * s], P2 = [P1[0] + v[0] * s, P1[1] + v[1] * s], P3 = [C[0] + v[0] * s, C[1] + v[1] * s];
      return svg('path', { d: `M${X(P1[0])} ${Y(P1[1])} L${X(P2[0])} ${Y(P2[1])} L${X(P3[0])} ${Y(P3[1])}`, class: cls || 'pp-square' });
    },
    // n tick marks across the middle of segment ab (equal sides)
    ticks(a, b, n, cls) {
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = unit(a, b), nrm = [-u[1], u[0]], g = svg('g', { class: cls || 'pp-tick' }), L = 9 / k, gap = 7 / k;
      for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * gap, c0 = [m[0] + u[0] * o, m[1] + u[1] * o]; g.appendChild(c.line([c0[0] - nrm[0] * L, c0[1] - nrm[1] * L], [c0[0] + nrm[0] * L, c0[1] + nrm[1] * L], 'pp-tick')); }
      return g;
    },
    // a parallel-arrow chevron on a horizontal line at p, pointing right
    chevron: (p, cls) => svg('path', { d: `M${X(p[0]) - 8} ${Y(p[1]) - 8} L${X(p[0]) + 3} ${Y(p[1])} L${X(p[0]) - 8} ${Y(p[1]) + 8}`, class: cls || 'pp-par' }),
    paper: () => svg('rect', { x: 0, y: 0, width: c.w, height: c.h, class: 'pp-paper' }),
    done: (kids, label, cls) => svg('svg', { viewBox: `0 0 ${c.w} ${c.h}`, class: 'pp-draw' + (cls ? ' ' + cls : ''), role: 'img', 'aria-label': speakNotation(label) }, kids)
  };
  return c;
}
function unit(a, b) { const d = [b[0] - a[0], b[1] - a[1]], n = Math.hypot(d[0], d[1]) || 1; return [d[0] / n, d[1] / n]; }
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// ---------------------------------------------------------------- the truss elevation
export function describeTruss(o = {}) {
  return `Side view of one side truss of the ${B.name} (fictional; a classroom model). The bottom chord runs along the deck through panel points L0 to L${B.panels}; the top chord runs ${B.depth} ft above it through U0 to U${B.panels}, each Ui directly above Li. Vertical posts join each Li to Ui. Each of the ${B.panels} panels is ${B.panel} ft long, so the span is ${M0.span} ft. Each panel has one diagonal sloping down toward the middle: U0L1, U1L2, U2L3 and U3L4 on the left half, and U${B.panels}L${B.panels - 1}, U7L6, U6L5 and U5L4 on the right, mirror images.${o.railing ? ` The railing runs ${S(M0.rail)} ft above the deck (${B.railIn} in), parallel to the chords (arrow marks).` : ''}`;
}
export function trussDrawing(o = {}) {
  const c = canvas(-5, B.span + 5, -6, B.depth + 3.6, 10), p = trussPoints(), kids = [c.paper()];
  kids.push(svg('rect', { x: c.X(-5), y: c.Y(0), width: 5 * c.k, height: 4 * c.k, class: 'pp-bank' }), svg('rect', { x: c.X(B.span), y: c.Y(0), width: 5 * c.k, height: 4 * c.k, class: 'pp-bank' }));
  kids.push(svg('path', { d: `M${c.X(2)} ${c.Y(-3.4)} q ${3 * c.k} -6 ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0 t ${6 * c.k} 0`, class: 'pp-creek' }));
  if (o.highlight === 'end') kids.push(c.poly([p.U0, p.L0, p.L1, p.U1], 'pp-hi-fill'));
  if (o.railing) kids.push(c.line([0, Number(M0.rail)], [B.span, Number(M0.rail)], 'pp-rail'), c.chevron([B.span / 2 + 4, Number(M0.rail)]), c.chevron([B.span / 2 + 4, 0]));
  kids.push(c.line(p.L0, p['L' + B.panels], 'pp-chord'), c.line(p.U0, p['U' + B.panels], 'pp-chord'));
  for (let i = 0; i <= B.panels; i++) kids.push(c.line(p['L' + i], p['U' + i], 'pp-post'));
  for (const [u, l] of diagonals()) kids.push(c.line(p[u], p[l], 'pp-diag'));
  for (let i = 0; i <= B.panels; i++) {
    kids.push(c.dot(p['L' + i], 3.5, 'pp-pt'), c.dot(p['U' + i], 3.5, 'pp-pt'));
    if (o.labels !== false) kids.push(c.text(p['L' + i], 'L' + i, 'pp-letter', 0, 22), c.text(p['U' + i], 'U' + i, 'pp-letter', 0, -10));
  }
  if (o.lengths) {
    kids.push(c.line([0, -5], [B.span, -5], 'pp-dim'), c.line([0, -4.4], [0, -5.6], 'pp-dim'), c.line([B.span, -4.4], [B.span, -5.6], 'pp-dim'),
      svg('rect', { x: c.X(B.span / 2) - 52, y: c.Y(-5) - 11, width: 104, height: 20, class: 'pp-dim-bg' }), c.text([B.span / 2, -5], `span ${M0.span} ft`, 'pp-dim-t', 0, 5));
  }
  return c.done(kids, o.label || describeTruss(o), 'pp-draw--truss');
}
export const trussTable = () => table(['Member', 'Length', 'How many'], [
  ['Bottom chord segment (LiLi+1)', `${B.panel} ft`, String(B.panels)], ['Top chord segment (UiUi+1)', `${B.panel} ft`, String(B.panels)],
  ['Post (LiUi)', `${B.depth} ft`, String(B.panels + 1)], ['Diagonal', `${RT(M0.diag)} ft (Lesson 5)`, String(B.panels)], ['Span', `${M0.span} ft`, '—']], 'The truss’s members, from the model.');
export function trussFigure(o = {}) {
  return el('figure', { class: 'pp-fig' }, trussDrawing(o), el('figcaption', { class: 'ls-small' }, o.caption || `The ${B.name}, one side truss (fictional; a classroom model). Diagonals slope down toward the middle.${o.railing ? ' The railing and the chords are parallel (arrow marks).' : ''}`));
}

// ---------------------------------------------------------------- the end panel (most questions' figure)
const E = { L0: [0, 0], L1: [B.panel, 0], U0: [0, B.depth], U1: [B.panel, B.depth] };
export function describeEnd(o = {}) {
  const u = o.unknown, ang = o.angles !== false;
  return `The end panel: post U0L0 (${B.depth} ft, vertical), chord L0L1 (${B.panel} ft, horizontal), top chord U0U1 and post L1U1, and the diagonal U0L1 (${u === 'diag' ? 'its length is the unknown' : RT(M0.diag) + ' ft'}). Right angles at L0 and U1 (squares).${ang ? ` The drawing reads ${u === 'L1' ? 'an unknown angle' : A.L1 + '°'} at L1, between the chord and the diagonal, and ${u === 'U0' ? 'an unknown angle' : A.U0 + '°'} at U0, between the post and the diagonal.` : ''}${o.exterior ? ` The chord is extended past L1 toward L2; the exterior angle there, between the extension and the diagonal, is ${u === 'ext' ? 'the unknown' : M0.exterior + '°'}.` : ''}${o.railing ? ` The railing crosses the post at R0, ${S(M0.above)} ft below U0, and the diagonal at R1; it’s parallel to the chord (arrow marks), cutting off the small triangle U0R0R1.` : ''}${o.congruent ? ` Tick marks: the two chords match (one tick), the two posts match (two ticks); the diagonal is shared. Arcs mark the matching ${A.L1}° angles at L1 and U0.` : ''}`;
}
export function endPanel(o = {}) {
  const c = canvas(-2.6, o.exterior ? 12 : 10.2, -1.9, 7.8, 40), kids = [c.paper()];
  if (o.congruent) kids.push(c.poly([E.U0, E.L0, E.L1], 'pp-tri-a'), c.poly([E.L1, E.U1, E.U0], 'pp-tri-b'));
  if (o.railing) kids.push(c.poly([E.U0, [0, Number(M0.rail)], [Number(M0.railCut), Number(M0.rail)]], 'pp-hi-fill'));
  kids.push(c.line(E.L0, E.L1, 'pp-chord'), c.line(E.U0, E.U1, 'pp-chord'), c.line(E.L0, E.U0, 'pp-post'), c.line(E.L1, E.U1, 'pp-post'), c.line(E.U0, E.L1, 'pp-diag'));
  kids.push(c.square(E.L0, E.L1, E.U0, 0.55), c.square(E.U1, E.U0, E.L1, 0.55));
  if (o.exterior) kids.push(c.line(E.L1, [11.4, 0], 'pp-ext'), c.text([11.4, 0], 'toward L2', 'pp-small-t', -30, 24), c.arc(E.L1, [11.4, 0], E.U0, 46, 'pp-arc pp-arc--ext'), c.angleText(E.L1, [11.4, 0], E.U0, 74, o.unknown === 'ext' ? '?' : `${M0.exterior}°`, 'pp-ang-t pp-ang-t--ext'));
  if (o.angles !== false) {
    kids.push(c.arc(E.L1, E.L0, E.U0, 52, 'pp-arc'), c.angleText(E.L1, E.L0, E.U0, 84, o.unknown === 'L1' ? '?' : `${A.L1}°`));
    kids.push(c.arc(E.U0, E.L0, E.L1, 40, 'pp-arc'), c.angleText(E.U0, E.L0, E.L1, 74, o.unknown === 'U0' ? '?' : `${A.U0}°`));
  }
  if (o.congruent) kids.push(c.arc(E.U0, E.U1, E.L1, 52, 'pp-arc'), c.angleText(E.U0, E.U1, E.L1, 84, `${A.L1}°`), c.ticks(E.L0, E.L1, 1), c.ticks(E.U0, E.U1, 1), c.ticks(E.L0, E.U0, 2), c.ticks(E.L1, E.U1, 2));
  if (o.railing) {
    const R0 = [0, Number(M0.rail)], R1 = [Number(M0.railCut), Number(M0.rail)];
    kids.push(c.line(R0, [B.panel, Number(M0.rail)], 'pp-rail'), c.chevron([5.4, Number(M0.rail)]), c.chevron([5.4, 0]), c.dot(R0, 5, 'pp-pt'), c.dot(R1, 5, 'pp-pt'),
      c.text(R0, 'R0', 'pp-letter', -26, 6), c.text(R1, 'R1', 'pp-letter', 22, -10), c.text([0, 5.25], `${S(M0.above)}`, 'pp-len', -38, 6));
  }
  if (o.lengths !== false) kids.push(c.text(mid(E.L0, E.L1), `${B.panel}`, 'pp-len', 0, 30), c.text(o.railing ? [0, 2.2] : mid(E.L0, E.U0), `${B.depth}`, 'pp-len', -32, 6), c.text(mid(E.U0, E.L1), o.unknown === 'diag' ? '?' : `${RT(M0.diag)}`, 'pp-len', 24, -14));
  for (const [n, p, dx, dy] of [['L0', E.L0, -16, 26], ['L1', E.L1, 16, 26], ['U0', E.U0, -18, -10], ['U1', E.U1, 18, -10]]) kids.push(c.dot(p, 5, 'pp-pt'), c.text(p, n, 'pp-letter', dx, dy));
  return c.done(kids, o.label || describeEnd(o), 'pp-draw--panel');
}
export const endTable = () => table(['Part', 'Measure'], [['Post U0L0', `${B.depth} ft`], ['Chord L0L1', `${B.panel} ft`], ['Diagonal U0L1', `${RT(M0.diag)} ft`], ['∠L0', '90°'], ['∠U0 (post–diagonal)', `${A.U0}° (drawing)`], ['∠L1 (chord–diagonal)', `${A.L1}° (drawing)`], ['Exterior angle at L1', `${M0.exterior}°`]], 'The end triangle △U0L0L1, from the model.');
export function endFigure(o = {}) {
  return el('figure', { class: 'pp-fig' }, endPanel(o), el('figcaption', { class: 'ls-small' }, o.caption || `The end panel. The squares mark the right angles at L0 and U1. ${READING_NOTE}`));
}

// ---------------------------------------------------------------- the outriggers (end view)
export function describeOutrigger(o = {}) {
  return `End view of the bridge: the floor beam runs across under the deck and sticks out ${B.outLeg} ft past each truss post. At each panel point an outrigger brace runs from the end of the floor beam up to the post, ${B.outLeg} ft above the beam. Each outrigger is a right triangle: a ${B.outLeg} ft post leg, a ${B.outLeg} ft floor-beam leg (the square marks the right angle where they meet) and the brace, ${o.unknown === 'brace' ? 'whose length is the unknown' : RT(BRACE) + ' ft'}. ${o.unknown === 'top' ? ' The angle at the corner is 90° and at the brace’s foot 45°; the angle at the top is the unknown.' : ' Its angles are 90°, 45° and 45°.'}${o.exterior ? ` The floor beam is extended past the brace’s foot; the exterior angle there is ${o.unknown === 'ext' ? 'the unknown' : '135°'}.` : ''}`;
}
export function outriggerFigure(o = {}) {
  const L = B.outLeg, W = B.width, c = canvas(-L - 1.4, W + L + 1.4, -1.6, B.depth + 1.2, 44), kids = [c.paper()];
  const C = [0, 0], F = [-L, 0], T = [0, L], C2 = [W, 0], F2 = [W + L, 0], T2 = [W, L];
  kids.push(c.poly([T, C, F], 'pp-hi-fill'), c.line([-L, 0], [W + L, 0], 'pp-chord'), c.line([0, 0], [0, B.depth], 'pp-post'), c.line([W, 0], [W, B.depth], 'pp-post'),
    svg('rect', { x: c.X(0), y: c.Y(0.45), width: W * c.k, height: 0.45 * c.k, class: 'pp-deck' }), c.line(F, T, 'pp-diag'), c.line(F2, T2, 'pp-diag'));
  if (o.exterior) kids.push(c.line(F, [-L - 1.2, 0], 'pp-ext'), c.arc(F, [-L - 1.2, 0], T, 30, 'pp-arc pp-arc--ext'), c.angleText(F, [-L - 1.2, 0], T, 56, o.unknown === 'ext' ? '?' : '135°', 'pp-ang-t pp-ang-t--ext'));
  kids.push(c.square(C, T, F, 0.4), c.arc(F, C, T, 40, 'pp-arc'), c.angleText(F, C, T, 66, '45°'), c.arc(T, C, F, 34, 'pp-arc'), c.angleText(T, C, F, 60, o.unknown === 'top' ? '?' : '45°'));
  kids.push(c.text(mid(C, F), `${L}`, 'pp-len', 0, 28), c.text(mid(C, T), `${L}`, 'pp-len', 20, 6), c.text(mid(F, T), o.unknown === 'brace' ? '?' : surdText(BRACE), 'pp-len', -30, -6),
    c.text([W / 2, 0.45], 'deck', 'pp-small-t', 0, -8), c.text([0, B.depth], 'post', 'pp-small-t', 0, -8), c.text([W, B.depth], 'post', 'pp-small-t', 0, -8), c.text([W + L, 0], 'floor beam', 'pp-small-t', -26, 26));
  for (const [n, p, dx, dy] of [['C', C, 14, 24], ['F', F, -6, 26], ['T', T, -18, -6]]) kids.push(c.dot(p, 5, 'pp-pt'), c.text(p, n, 'pp-letter', dx, dy));
  return el('figure', { class: 'pp-fig' }, c.done(kids, describeOutrigger(o), 'pp-draw--panel'), el('figcaption', { class: 'ls-small' }, `End view, with an outrigger at each post (F4 calls for them at every panel point on fiberglass side-truss bridges of 30 ft or more). The left one is shaded: post leg CT, floor-beam leg CF, brace FT; the square marks the right angle at C.`));
}

// ---------------------------------------------------------------- the shadow scene
export function shadowFigure(o = {}) {
  const post = o.post || 6, s = o.shadow || 8, H = o.height || 33, Sh = o.treeShadow || 44, gap = 5, x0 = s + gap;
  const c = canvas(-6, x0 + Sh + 2, -3.8, H + 3, 640 / (x0 + Sh + 8)), kids = [c.paper()];
  kids.push(c.line([-6, 0], [x0 + Sh + 2, 0], 'pp-ground'), c.line([0, 0], [0, post], 'pp-post'), c.line([0, post], [s, 0], 'pp-ray'), c.line([0, 0], [s, 0], 'pp-shadow'));
  kids.push(c.line([x0, 0], [x0, H], 'pp-tree'), c.line([x0, H * 0.7], [x0 - H * 0.12, H * 0.82], 'pp-tree pp-tree--b'), c.line([x0, H * 0.55], [x0 + H * 0.1, H * 0.68], 'pp-tree pp-tree--b'), c.line([x0, H], [x0 + Sh, 0], 'pp-ray'), c.line([x0, 0], [x0 + Sh, 0], 'pp-shadow'));
  kids.push(c.text([0, post], `post ${S(post)} ft`, 'pp-len', 6, -12), c.text([s / 2, 0], `${S(s)} ft`, 'pp-len', 0, 26), c.text([x0, H], o.unknown ? 'tree: ? ft' : `tree ${S(H)} ft`, 'pp-len', 10, -10), c.text([x0 + Sh / 2, 0], `${S(Sh)} ft`, 'pp-len', 0, 26));
  const label = `A ${S(post)} ft post and its ${S(s)} ft shadow, and a dead tree by the creek with its ${S(Sh)} ft shadow, at the same moment. The sun’s rays (dashed) are parallel, so the two triangles of height, shadow and ray are similar.${o.unknown ? ' The tree’s height is the unknown.' : ` The tree is ${S(H)} ft tall.`}`;
  return el('figure', { class: 'pp-fig' }, c.done(kids, label, 'pp-draw--shadow'), el('figcaption', { class: 'ls-small' }, 'The sun’s rays are parallel (dashed), so height ÷ shadow is the same for the post and the tree. Fictional measurements.'));
}

// ---------------------------------------------------------------- a triangle from its vertices (L1 builder, L2 reader)
// pts: three points in feet; o: { names, sides: [text ×3] (side i opposite vertex i), angles: [text ×3], hi (vertex index),
// exterior (vertex index), remote ([vertex indices]), ticks: [n ×3], right (vertex index), label }
export function triangleDrawing(pts, o = {}) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), ext = o.exterior != null ? extPoint(pts, o.exterior) : null;
  if (ext) { xs.push(ext[0]); ys.push(ext[1]); }
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1), m = span * 0.2;
  const c = canvas(Math.min(...xs) - m, Math.max(...xs) + m, Math.min(...ys) - m, Math.max(...ys) + m, 420 / (span * 1.4)), kids = [c.paper()];
  kids.push(c.poly(pts, 'pp-tri-fill'));
  pts.forEach((p, i) => { const a = pts[(i + 1) % 3], b = pts[(i + 2) % 3]; kids.push(c.line(a, b, 'pp-member')); });
  if (ext) kids.push(c.line(pts[o.exterior], ext, 'pp-ext'));
  if (o.ticks) o.ticks.forEach((n, i) => { if (n) kids.push(c.ticks(pts[(i + 1) % 3], pts[(i + 2) % 3], n)); });
  pts.forEach((p, i) => {
    const a = pts[(i + 1) % 3], b = pts[(i + 2) % 3];
    if (o.right === i) kids.push(c.square(p, a, b, span * 0.06));
    else if (o.angles && o.angles[i] != null) kids.push(c.arc(p, a, b, 34, 'pp-arc' + (o.hi === i ? ' pp-arc--hi' : o.remote && o.remote.includes(i) ? ' pp-arc--remote' : '')));
    if (o.angles && o.angles[i] != null) kids.push(c.angleText(p, a, b, 66, o.angles[i], 'pp-ang-t' + (o.hi === i ? ' pp-ang-t--hi' : o.remote && o.remote.includes(i) ? ' pp-ang-t--remote' : '')));
  });
  if (ext) { const p = pts[o.exterior], other = pts[(o.exterior + 1) % 3]; kids.push(c.arc(p, ext, other, 44, 'pp-arc pp-arc--ext'), c.angleText(p, ext, other, 78, o.extText || '', 'pp-ang-t pp-ang-t--ext')); }
  if (o.sides) pts.forEach((p, i) => { const a = pts[(i + 1) % 3], b = pts[(i + 2) % 3], mm = mid(a, b), cen = [(xs[0] + xs[1] + xs[2]) / 3, (ys[0] + ys[1] + ys[2]) / 3], u = unit(cen, mm); if (o.sides[i]) kids.push(svg('text', { x: c.X(mm[0]) + u[0] * 26, y: c.Y(mm[1]) - u[1] * 26 + 6, class: 'pp-len' }, o.sides[i])); });
  if (o.names) pts.forEach((p, i) => { const cen = [(xs[0] + xs[1] + xs[2]) / 3, (ys[0] + ys[1] + ys[2]) / 3], u = unit(cen, p); kids.push(c.dot(p, 4, 'pp-pt'), svg('text', { x: c.X(p[0]) + u[0] * 22, y: c.Y(p[1]) - u[1] * 22 + 7, class: 'pp-letter' }, o.names[i])); });
  return c.done(kids, o.label || 'A triangle.', 'pp-draw--tri');
}
// The exterior angle at vertex i: the side from the previous vertex, continued past i.
function extPoint(pts, i) { const from = pts[(i + 2) % 3], at = pts[i], u = unit(from, at), len = Math.hypot(at[0] - from[0], at[1] - from[1]) * 0.45; return [at[0] + u[0] * len, at[1] + u[1] * len]; }
// Three side lengths → vertices for drawing (side a = BC, b = CA, c = AB; AB on the ground). Rendering only.
export function trianglePoints(a, b, c) {
  const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x));
  return [[0, 0], [c, 0], [x, y]];
}

// ---------------------------------------------------------------- Lesson 1: the triangle builder
export const BUILDER_PRESETS = [[6, 8, 10, 'The 6-8-10 panel'], [8, 8, 8, 'The Warren 8-8-8'], [10, 10, 16, 'The shallow 10-10-16'], [4, 5, 9, '4-5-9'], [3, 4, 8, '3-4-8']];
export function triangleBuilder(ctx) {
  const P = ctx.progress; let st = { a: 6, b: 8, c: 10, ...(P.getData('builder', {}) || {}) };
  const pad = el('div', { class: 'pp-pad' }), out = el('div', { 'aria-live': 'polite' });
  const sl = {};
  const set = o => { st = { ...st, ...o }; P.setData('builder', st, true); for (const k of ['a', 'b', 'c']) sl[k].set(st[k]); draw(); };
  const draw = () => {
    const t = [st.a, st.b, st.c].slice().sort((x, y) => x - y), sum = t[0] + t[1], ok = canForm(st.a, st.b, st.c), flat = sum === t[2];
    const lengths = `${st.a}, ${st.b} and ${st.c} ft`;
    if (ok) {
      const pts = trianglePoints(t[0], t[1], t[2]), sides = bySides(...t), angles = byAnglesSq(t[0] ** 2, t[1] ** 2, t[2] ** 2);
      const eqT = (i, j) => t[i] === t[j];
      const ticks = [eqT(0, 1) || eqT(0, 2) ? 1 : 0, eqT(1, 0) || eqT(1, 2) ? 1 : 0, eqT(2, 0) || eqT(2, 1) ? 1 : 0];
      put(pad, triangleDrawing(pts, { sides: t.map(String), ticks, right: angles === 'right' ? 2 : null, label: `A triangle with sides ${lengths}: ${sides}, ${angles}.${ticks.some(Boolean) ? ' Tick marks show the equal sides.' : ''}${angles === 'right' ? ' The square marks the right angle.' : ''}` }));
      put(out, tiles([['The members', lengths], ['Do they meet?', `yes: ${t[0]} + ${t[1]} = ${sum} > ${t[2]}`, 'is-on'], ['By sides', sides], ['By angles', angles]]),
        el('p', { class: 'ls-eq-main pp-sums' }, `longest² = ${t[2] ** 2}  ${angles === 'right' ? '=' : angles === 'acute' ? '<' : '>'}  ${t[0] ** 2} + ${t[1] ** 2} = ${t[0] ** 2 + t[1] ** 2}`),
        el('p', { class: 'ls-small' }, angles === 'right' ? 'Equal: the angle opposite the longest side is a right angle.' : angles === 'acute' ? 'Less: even the largest angle is under 90°, so every angle is acute.' : 'More: the angle opposite the longest side is over 90°, obtuse.'));
    } else {
      put(pad, gapDrawing(t, flat));
      put(out, tiles([['The members', lengths], ['Do they meet?', flat ? `flat: ${t[0]} + ${t[1]} = ${t[2]} exactly` : `no: ${t[0]} + ${t[1]} = ${sum} < ${t[2]}`, 'is-warn'], ['By sides', '—'], ['By angles', '—']]),
        el('p', { class: 'ls-small' }, flat ? 'The two shorter members lie flat along the longest one: no triangle.' : `There’s a ${t[2] - sum} ft gap: the two shorter members can’t reach each other.`));
    }
  };
  for (const [k, name] of [['a', 'Member 1'], ['b', 'Member 2'], ['c', 'Member 3']]) sl[k] = slider({ label: name, min: 2, max: 16, step: 1, value: st[k], unit: 'ft', describe: v => `${name}: ${v} feet`, onInput: v => { st[k] = v; P.setData('builder', st, true); draw(); } });
  draw();
  return el('div', null, el('div', { class: 'pp-presets', role: 'group', 'aria-label': 'Preset member sets' }, BUILDER_PRESETS.map(([a, b, c, t]) => button(t, () => set({ a, b, c }), 'ls-btn--quiet'))),
    el('div', { class: 'pp-sliders' }, sl.a.node, sl.b.node, sl.c.node), pad, out,
    el('p', { class: 'ls-small' }, 'Use the sliders (arrow keys work) or a preset. The verdict uses the exact side test, not the picture.'));
}
// The members laid along the longest one: flat, or a gap.
function gapDrawing(t, flat) {
  const [s1, s2, L] = t, c = canvas(-1, L + 1, -2, 3, 600 / (L + 2)), kids = [c.paper()];
  kids.push(c.line([0, 0], [L, 0], 'pp-member'), c.text([L / 2, 0], `${L} ft`, 'pp-len', 0, 30));
  kids.push(c.line([0, 1.2], [s1, 1.2], 'pp-member pp-member--a'), c.text([s1 / 2, 1.2], `${s1}`, 'pp-len', 0, -10));
  kids.push(c.line([L - s2, 1.2], [L, 1.2], 'pp-member pp-member--b'), c.text([L - s2 / 2, 1.2], `${s2}`, 'pp-len', 0, -10));
  if (!flat) kids.push(c.line([s1, 1.2], [L - s2, 1.2], 'pp-gap'), c.text([(s1 + L - s2) / 2, 1.2], `gap ${L - s1 - s2}`, 'pp-gap-t', 0, 30));
  return c.done(kids, flat ? `Members ${s1} and ${s2} ft laid along the ${L} ft member: they add exactly to ${L}, so they lie flat.` : `Members ${s1} and ${s2} ft laid along the ${L} ft member: they fall ${L - s1 - s2} ft short of meeting.`, 'pp-draw--gap');
}

// ---------------------------------------------------------------- Lesson 2: the angle reader
// Each triangle: vertices (feet, for drawing only), names, and the A5 angles at each vertex.
const READER = {
  pratt: { name: 'The end triangle △U0L0L1', said: 'The end triangle U0 L0 L1', pts: [[0, B.depth], [0, 0], [B.panel, 0]], names: ['U0', 'L0', 'L1'], angles: [A.U0, 90, A.L1] },
  warren: { name: 'A Warren panel', said: 'A Warren panel', pts: [[0, 0], [8, 0], [4, WARREN_H.value]], names: ['A', 'B', 'C'], angles: [60, 60, 60] },
  shallow: { name: 'The shallow Warren', said: 'The shallow Warren', pts: [[0, 0], [16, 0], [8, 6]], names: ['A', 'B', 'C'], angles: SHAPES.shallow.angles },
  outrigger: { name: 'An outrigger', said: 'An outrigger', pts: [[0, B.outLeg], [0, 0], [-B.outLeg, 0]], names: ['T', 'C', 'F'], angles: [45, 90, 45] }
};
export function angleReader(ctx) {
  const P = ctx.progress; let st = { shape: 'pratt', at: 0, ...(P.getData('reader', {}) || {}) };
  const pad = el('div', { class: 'pp-pad', tabindex: '0', role: 'group', 'aria-label': 'Angle reader. Left and right arrow keys move the unknown marker between the three angles and the three exterior angles.' });
  const out = el('div', { 'aria-live': 'polite' }), pickBox = el('div');
  const set = o => { st = { ...st, ...o }; P.setData('reader', st, true); draw(); };
  const SPOTS = [0, 1, 2].flatMap(i => [{ i, ext: false }, { i, ext: true }]);
  const draw = () => {
    const T = READER[st.shape], sp = SPOTS[st.at % 6], i = sp.i, others = [0, 1, 2].filter(j => j !== i), ang = T.angles;
    const labels = ang.map((a, j) => (!sp.ext && j === i ? '?' : `${a}°`));
    const extVal = ang[others[0]] + ang[others[1]];
    put(pad, triangleDrawing(T.pts, { names: T.names, angles: labels, hi: sp.ext ? null : i, remote: sp.ext ? others : null, exterior: sp.ext ? i : null, extText: '?', right: null,
      label: `${T.said}, angles ${T.names.map((n, j) => `${n} ${ang[j]} degrees`).join(', ')}. The unknown marker is on ${sp.ext ? 'the exterior angle at ' + T.names[i] : 'the angle at ' + T.names[i]}.` }));
    put(pickBox, segs('Where the unknown marker is', SPOTS.map((s, k) => ({ label: voice((s.ext ? 'Exterior at ' : '∠') + T.names[s.i]), value: k })), st.at % 6, v => set({ at: v })));
    const nm = j => T.names[j];
    put(out, sp.ext
      ? [tiles([[`Exterior angle at ${nm(i)}`, `${extVal}°`, 'is-on'], [`Remote: ∠${nm(others[0])}`, `${ang[others[0]]}°`], [`Remote: ∠${nm(others[1])}`, `${ang[others[1]]}°`], [`Interior ∠${nm(i)}`, `${ang[i]}°`]]),
        el('p', { class: 'ls-eq-main pp-sums' }, `exterior = ${ang[others[0]]} + ${ang[others[1]]} = ${extVal}°`), el('p', { class: 'ls-eq-main pp-sums' }, `and 180 − ${ang[i]} = ${180 - ang[i]}°`)]
      : [tiles([[`∠${nm(i)} (the unknown)`, `${ang[i]}°`, 'is-on'], [`∠${nm(others[0])}`, `${ang[others[0]]}°`], [`∠${nm(others[1])}`, `${ang[others[1]]}°`], ['Sum', `${ang[0] + ang[1] + ang[2]}°`]]),
        el('p', { class: 'ls-eq-main pp-sums' }, voice(`∠${nm(i)} = 180 − ${ang[others[0]]} − ${ang[others[1]]} = ${ang[i]}°`))],
      el('p', { class: 'ls-small' }, READING_NOTE));
  };
  pad.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); set({ at: (st.at + d + 6) % 6 }); } });
  draw();
  return el('div', null, segs('Triangle', Object.entries(READER).map(([k, T]) => ({ label: voice(T.name.replace('△U0L0L1', '').trim() || T.name), value: k })), st.shape, v => set({ shape: v, at: 0 })),
    el('p', { class: 'ls-kicker' }, 'The unknown marker'), pickBox, pad, out,
    el('p', { class: 'ls-small' }, 'Pick a triangle, then put the “?” on any angle or exterior angle (the buttons, or click the drawing and use the arrow keys).'));
}
export const readerTable = () => table(['Triangle', 'Angles', 'Sum'], Object.values(READER).map(T => [T.name, T.angles.map(a => a + '°').join(', '), `${T.angles.reduce((s, a) => s + a, 0)}°`]), 'The angle reader’s triangles (A5; 37° and 53° are drawing readings).');

// ---------------------------------------------------------------- Lesson 3: the panel matcher
// Pairs of triangles: vertex names in matching order, the six parts' words (side i is opposite vertex i), the right angle.
export const PAIRS = {
  halves: { name: 'Two halves of one panel', t1: ['U0', 'L0', 'L1'], t2: ['L1', 'U1', 'U0'], rightAt: 1,
    sides: ['L0L1 = U1U0 (chords, 8 ft)', 'U0L1 = L1U0 (the shared diagonal)', 'U0L0 = L1U1 (posts, 6 ft)'],
    angles: [[`∠U0 = ∠L1 (${A.U0}°, drawing)`, `angle U0 equals angle L1 (${A.U0} degrees, drawing)`], ['∠L0 = ∠U1 (right angles)', 'angle L0 equals angle U1 (right angles)'], [`∠L1 = ∠U0 (${A.L1}°, drawing)`, `angle L1 equals angle U0 (${A.L1} degrees, drawing)`]] },
  mirror: { name: 'Mirror panels at the two ends', t1: ['U0', 'L0', 'L1'], t2: ['U8', 'L8', 'L7'], rightAt: 1,
    sides: ['L0L1 = L8L7 (chords, 8 ft)', 'U0L1 = U8L7 (diagonals)', 'U0L0 = U8L8 (posts, 6 ft)'],
    angles: [[`∠U0 = ∠U8 (${A.U0}°, drawing)`, `angle U0 equals angle U8 (${A.U0} degrees, drawing)`], ['∠L0 = ∠L8 (right angles)', 'angle L0 equals angle L8 (right angles)'], [`∠L1 = ∠L7 (${A.L1}°, drawing)`, `angle L1 equals angle L7 (${A.L1} degrees, drawing)`]] },
  outriggers: { name: 'Two outriggers', t1: ['T', 'C', 'F'], t2: ['T′', 'C′', 'F′'], rightAt: 1,
    sides: [`CF = C′F′ (floor-beam legs, ${B.outLeg} ft)`, `TF = T′F′ (braces, ${surdText(BRACE)} ft)`, `TC = T′C′ (post legs, ${B.outLeg} ft)`],
    angles: [['∠T = ∠T′ (45°)', 'angle T equals angle T prime (45 degrees)'], ['∠C = ∠C′ (right angles)', 'angle C equals angle C prime (right angles)'], ['∠F = ∠F′ (45°)', 'angle F equals angle F prime (45 degrees)']] }
};
const PAIR_PTS = {
  halves: [[E.U0, E.L0, E.L1], [E.L1, E.U1, E.U0]],
  mirror: [[[0, 6], [0, 0], [8, 0]], [[20, 6], [20, 0], [12, 0]]],
  outriggers: [[[0, 3], [0, 0], [-3, 0]], [[9, 3], [9, 0], [12, 0]]]
};
// The mirror pair's rigid motion, in steps (no animation, so reduced motion needs nothing): flip the right-end
// panel over its middle (a reflection), then slide it left until it lies on the left-end panel.
const FLIP = [
  { button: 'Flip the right panel over', say: '' },
  { button: 'Slide it onto the left panel', say: 'Step 1: the right-end panel is flipped over (a reflection). Its shape and size haven’t changed.' },
  { button: 'Put it back', say: 'Step 2: slid left, it lies exactly on the left-end panel: U8 on U0, L8 on L0, L7 on L1. Same size and shape: congruent.' }
];
const flipped = (pts, step) => (step ? pts.map(([x, y]) => [32 - x - (step === 2 ? 12 : 0), y]) : pts);
const WHY = { SSS: 'Three pairs of sides: SSS.', SAS: 'Two pairs of sides and the angle between them: SAS.', ASA: 'Two pairs of angles and the side between them: ASA.', AAS: 'Two pairs of angles and a side not between them: AAS.', HL: 'Right triangles with equal hypotenuses and a pair of equal legs: HL.',
  'not enough': 'Not enough yet. Two sides and an angle that isn’t between them (SSA), or angles alone (AAA), don’t prove congruence. Tick more parts.' };
export function panelMatcher(ctx) {
  const P = ctx.progress; let st = { lean: 0, diag: false, pair: 'halves', flip: 0, known: { sides: [false, false, false], angles: [false, false, false] }, ...(P.getData('matcher', {}) || {}) };
  const save = () => P.setData('matcher', st, true);
  const pad = el('div', { class: 'pp-pad', tabindex: '0', role: 'group', 'aria-label': 'The hinged panel. Left and right arrow keys push it; D adds or removes the diagonal.' });
  const leanOut = el('div', { 'aria-live': 'polite' }), pairPad = el('div', { class: 'pp-pad' }), pairOut = el('div', { 'aria-live': 'polite' }), checks = el('div'), flipBox = el('div');
  const push = d => { if (st.diag) { st.lean = 0; } else st.lean = Math.max(-3, Math.min(3, st.lean + d)); save(); drawPanel(); };
  const drawPanel = () => {
    const th = st.lean * 8 * Math.PI / 180, L0 = [0, 0], L1 = [B.panel, 0], U0 = [B.depth * Math.sin(th), B.depth * Math.cos(th)], U1 = [B.panel + U0[0], U0[1]];
    const c = canvas(-3.4, B.panel + 3.4, -1.4, B.depth + 1.4, 40), kids = [c.paper()];
    kids.push(c.line(L0, L1, 'pp-chord'), c.line(U0, U1, 'pp-chord'), c.line(L0, U0, 'pp-post'), c.line(L1, U1, 'pp-post'));
    if (st.diag) kids.push(c.line(U0, L1, 'pp-diag'));
    for (const [n, p, dx, dy] of [['L0', L0, -16, 26], ['L1', L1, 16, 26], ['U0', U0, -18, -10], ['U1', U1, 18, -10]]) kids.push(c.dot(p, 7, 'pp-hinge'), c.text(p, n, 'pp-letter', dx, dy));
    const deg = Math.abs(st.lean * 8);
    put(pad, c.done(kids, st.diag ? 'The panel with its diagonal: two triangles, rigid. Pushing doesn’t change its shape.' : `A four-sided panel with hinged joints and no diagonal, ${deg ? `leaning ${deg} degrees ${st.lean < 0 ? 'left' : 'right'}` : 'standing square'}. Every member keeps its length.`, 'pp-draw--panel'));
    put(leanOut, tiles([['Diagonal', st.diag ? 'yes: two triangles' : 'no: four sides'], ['Lean', st.diag ? 'none: rigid' : `${deg}°${deg ? (st.lean < 0 ? ' left' : ' right') : ''}`, st.diag ? 'is-on' : ''], ['Member lengths', `${B.panel}, ${B.depth}, ${B.panel}, ${B.depth} ft (unchanged)`]]),
      el('p', { class: 'ls-small' }, st.diag ? 'With the diagonal, each half is a triangle with three fixed sides. By SSS a triangle has only one shape, so the panel can’t lean.' : 'Without a diagonal, the same four lengths make many shapes: the rectangle leans into a parallelogram.'));
  };
  pad.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); push(e.key === 'ArrowLeft' ? -1 : 1); }
    if (e.key === 'd' || e.key === 'D') { e.preventDefault(); st.diag = !st.diag; if (st.diag) st.lean = 0; save(); drawPanel(); }
  });
  let dragX = null;
  pad.addEventListener('pointerdown', e => { dragX = e.clientX; });
  pad.addEventListener('pointerup', e => { if (dragX != null && Math.abs(e.clientX - dragX) > 12) push(e.clientX > dragX ? 1 : -1); dragX = null; });
  const drawPair = () => {
    const Pr = PAIRS[st.pair], [p1, p0] = PAIR_PTS[st.pair], all = p1.concat(p0), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const step = st.pair === 'mirror' ? st.flip || 0 : 0, p2 = flipped(p0, step);
    const c = canvas(Math.min(...xs) - 2, Math.max(...xs) + 2, Math.min(...ys) - 1.6, Math.max(...ys) + 1.6, 520 / (Math.max(...xs) - Math.min(...xs) + 4)), kids = [c.paper()], labelled = new Set();
    for (const [pts, names, cls] of [[p1, Pr.t1, 'pp-tri-a'], [p2, step === 2 ? null : Pr.t2, 'pp-tri-b']]) {
      kids.push(c.poly(pts, cls));
      pts.forEach((p, i) => { const a = pts[(i + 1) % 3], b = pts[(i + 2) % 3]; kids.push(c.line(a, b, 'pp-member' + (st.known.sides[i] ? ' pp-member--known' : ''))); });
      pts.forEach((p, i) => { const a = pts[(i + 1) % 3], b = pts[(i + 2) % 3]; if (i === Pr.rightAt) kids.push(c.square(p, a, b, 0.5, 'pp-square' + (st.known.angles[i] ? ' pp-square--known' : ''))); else if (st.known.angles[i]) kids.push(c.arc(p, a, b, 30, 'pp-arc pp-arc--hi')); });
      if (names) pts.forEach((p, i) => { const key = `${p[0]},${p[1]},${names[i]}`; if (labelled.has(key)) return; labelled.add(key); const cen = [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3], u = unit(cen, p); kids.push(c.dot(p, 4, 'pp-pt'), svg('text', { x: c.X(p[0]) + u[0] * 20, y: c.Y(p[1]) - u[1] * 20 + 7, class: 'pp-letter' }, names[i])); });
    }
    const crit = criterionFor(st.known, Pr.rightAt), list = [...Pr.sides.filter((_, i) => st.known.sides[i]), ...Pr.angles.filter((_, i) => st.known.angles[i]).map(x => x[0])];
    put(pairPad, c.done(kids, `${Pr.name}: △${Pr.t1.join('')} and △${Pr.t2.join('')}, in matching order.${step ? ' ' + FLIP[step].say : ''} Known parts are drawn heavier: ${list.length ? list.join('; ') : 'none ticked yet'}.`, 'pp-draw--pair'));
    put(flipBox, st.pair === 'mirror' ? el('div', { class: 'pp-presets' }, button(FLIP[step].button, () => { st.flip = (step + 1) % FLIP.length; save(); drawPair(); }, 'ls-btn--quiet'), el('p', { class: 'ls-small', 'aria-live': 'polite' }, FLIP[step].say)) : null);
    put(pairOut, tiles([['Known pairs', String(list.length)], ['Criterion', crit, crit === 'not enough' ? 'is-warn' : 'is-on']]), el('p', { class: 'ls-p pp-what' }, WHY[crit]));
  };
  const drawChecks = () => {
    const Pr = PAIRS[st.pair];
    const box = (kind, i, text) => {
      const inp = el('input', { type: 'checkbox' }); inp.checked = !!st.known[kind][i];
      inp.addEventListener('change', () => { st.known = { ...st.known, [kind]: st.known[kind].map((v, j) => (j === i ? inp.checked : v)) }; save(); drawPair(); });
      return el('label', { class: 'pp-check' }, inp, ' ', Array.isArray(text) ? sym(text[0], text[1]) : text);
    };
    put(checks, el('fieldset', { class: 'pp-checks' }, el('legend', null, voice(`Parts you know are equal in △${Pr.t1.join('')} and △${Pr.t2.join('')}`)),
      Pr.sides.map((t, i) => box('sides', i, t)), Pr.angles.map((t, i) => box('angles', i, t))));
  };
  drawPanel(); drawChecks(); drawPair();
  return el('div', null,
    el('p', { class: 'ls-kicker' }, 'Push the panel'),
    el('div', { class: 'pp-presets' }, button('← Push left', () => push(-1), 'ls-btn--quiet'), button('Push right →', () => push(1), 'ls-btn--quiet'),
      button('Add or remove the diagonal', () => { st.diag = !st.diag; if (st.diag) st.lean = 0; save(); drawPanel(); }, 'ls-btn--quiet')),
    pad, leanOut, notes(GUIDANCE_NOTE, GEOMETRY_NOTE),
    el('p', { class: 'ls-kicker' }, 'Match two triangles'),
    segs('Which two triangles', Object.entries(PAIRS).map(([k, Pr]) => ({ label: Pr.name, value: k })), st.pair, v => { st.pair = v; st.flip = 0; st.known = { sides: [false, false, false], angles: [false, false, false] }; save(); drawChecks(); drawPair(); }),
    checks, flipBox, pairPad, pairOut,
    el('p', { class: 'ls-small' }, 'Push with the buttons, by dragging across the panel, or with the arrow keys (D for the diagonal). Then tick the parts you know match; the matcher names the criterion, or says “not enough”. The right angles are equal too: tick them if you use them.'));
}

// ---------------------------------------------------------------- Lesson 4: the scale bench
export const SCALES = [8, 12, 16, 24];
export function scaleBench(ctx) {
  const P = ctx.progress; let st = { scale: B.scale, railing: false, sun: 8, ...(P.getData('bench', {}) || {}) };
  const set = o => { st = { ...st, ...o }; P.setData('bench', st, true); draw(); };
  const modelOut = el('div', { 'aria-live': 'polite' }), panelBox = el('div'), sunBox = el('div', { 'aria-live': 'polite' });
  const TREE = 33, POST = B.depth;   // the dead tree by the creek (ts-shadow: 6/8 = 33/44)
  const draw = () => {
    const k = st.scale, inch = ft => new Frac(ft * 12, k), diagIn = new Frac(Number(M0.diag.coef) * 12, k);
    put(modelOut, tiles([['Scale', `1:${k}`, 'is-on'], ['Panel (chord)', `${B.panel} ft → ${S(inch(B.panel))} in`], ['Post', `${B.depth} ft → ${S(inch(B.depth))} in`], ['Diagonal', `${S(M0.diag.coef)} ft → ${S(diagIn)} in`]]),
      el('p', { class: 'ls-eq-main pp-sums' }, `model = real × 12 ÷ ${k}`), el('p', { class: 'ls-small' }, `Every member shrinks by the same factor, 1/${k}, so the model panel is the same shape: ${S(inch(B.depth))} : ${S(inch(B.panel))} : ${S(diagIn)} = 6 : 8 : 10.`));
    put(panelBox, st.railing ? [endFigure({ railing: true, angles: false, caption: `The railing (${B.railIn} in = ${S(M0.rail)} ft above the deck) is parallel to the chord (arrow marks), so the small triangle U0R0R1 is similar to U0L0L1 by AA.` }),
      tiles([['Factor', `${S(M0.above)} ÷ ${B.depth} = ${S(M0.k)}`, 'is-on'], ['R0R1', `${B.panel} × ${S(M0.k)} = ${S(M0.railCut)} ft`], ['U0R1', `${S(M0.diag.coef)} × ${S(M0.k)} = ${S(M0.railDiag)} ft`]])] : null);
    const s = new Frac(Math.round(st.sun * 2), 2), treeS = s.mul(TREE).div(POST);
    put(sunBox, shadowFigure({ post: POST, shadow: Number(s), height: TREE, treeShadow: Number(treeS) }),
      tiles([['Post', `${POST} ft, shadow ${S(s)} ft`], ['Tree', `${TREE} ft, shadow ${S(treeS)} ft`], ['Height ÷ shadow', `${S(new Frac(POST).div(s))} for both`, 'is-on']]));
  };
  const sun = slider({ label: 'Sun (the post’s shadow)', min: 3, max: 12, step: 0.5, value: st.sun, unit: 'ft', describe: v => `post shadow ${v} feet`, onInput: v => set({ sun: v }) });
  draw();
  return el('div', null,
    segs('Model scale', SCALES.map(k => ({ label: `1:${k}`, value: k })), st.scale, v => set({ scale: v })), modelOut,
    segs('Railing', [{ label: 'Hide the railing', value: false }, { label: 'Show the railing', value: true }], st.railing, v => set({ railing: v })), panelBox,
    el('p', { class: 'ls-kicker' }, 'The shadows'), sun.node, sunBox,
    el('p', { class: 'ls-small' }, 'Every length here is computed from the model with exact fractions. The shadows redraw in one step (no animation).'));
}

// ---------------------------------------------------------------- Lesson 5: the squaring tape and the deck box
export const TAPE_PRESETS = [[6, 8, 10], [6, 8, 9.8], [6, 8, 10.4], [9, 12, 15]];
export function squaringTape(ctx) {
  const P = ctx.progress; let st = { a: 6, b: 8, c: 10, turn: 0, ...(P.getData('tape', {}) || {}) };
  const pad = el('div', { class: 'pp-pad' }), out = el('div', { 'aria-live': 'polite' }), boxPad = el('div', { class: 'pp-pad', tabindex: '0', role: 'group', 'aria-label': 'The deck box. Left and right arrow keys turn it in steps.' }), boxOut = el('div');
  const sl = {};
  const save = () => P.setData('tape', st, true);
  const set = o => { st = { ...st, ...o }; save(); sl.a.set(st.a); sl.b.set(st.b); sl.c.set(st.c); draw(); };
  const draw = () => {
    const c = new Frac(Math.round(st.c * 10), 10), c2 = c.mul(c), ab = st.a * st.a + st.b * st.b, d = c2.sub(ab);
    const closes = Number(c) < st.a + st.b && Number(c) > Math.abs(st.a - st.b);
    const kind = d.zero ? 'right' : d.n < 0 ? 'acute' : 'obtuse', word = { right: 'square (right)', acute: 'too tight (acute)', obtuse: 'too open (obtuse)' }[kind];
    if (closes) {
      const pts = [[0, 0], [st.a, 0], null], cosC = (st.a * st.a + st.b * st.b - Number(c2)) / (2 * st.a * st.b), C = Math.acos(Math.max(-1, Math.min(1, cosC)));   // rendering only
      pts[2] = [st.b * Math.cos(C), st.b * Math.sin(C)];
      put(pad, triangleDrawing([pts[2], pts[0], pts[1]], { sides: [`${st.a}`, `${S(c)}`, `${st.b}`], right: kind === 'right' ? 1 : null, angles: [null, kind === 'right' ? null : kind === 'acute' ? '< 90°' : '> 90°', null], hi: 1, label: `A corner laid out with legs ${st.a} and ${st.b} ft and a diagonal of ${S(c)} ft: the corner is ${word}.` }));
    } else put(pad, el('p', { class: 'ls-p' }, `A ${S(c)} ft diagonal can’t close a corner with ${st.a} and ${st.b} ft legs (the triangle inequality, Lesson 1).`));
    put(out, tiles([['c²', `${S(c)}² = ${S(c2)}`], ['a² + b²', `${st.a}² + ${st.b}² = ${ab}`], ['The corner', closes ? word : '—', kind === 'right' ? 'is-on' : 'is-warn']]),
      el('p', { class: 'ls-small' }, kind === 'right' ? 'Equal: the corner is exactly square.' : `${S(c2)} ${kind === 'acute' ? '<' : '>'} ${ab}: not square. Square means exactly equal.`));
    drawBox();
  };
  const drawBox = () => {
    const yaw = [20, 35, 50, 65][st.turn % 4] * Math.PI / 180, l = B.panel, w = B.width, h = B.depth;
    const pr = ([x, y, z]) => { const xr = x * Math.cos(yaw) - y * Math.sin(yaw), yr = x * Math.sin(yaw) + y * Math.cos(yaw); return [xr, z + 0.4 * yr]; };   // rendering only
    const V = { O: [0, 0, 0], X: [l, 0, 0], Y: [0, w, 0], XY: [l, w, 0], Z: [0, 0, h], XZ: [l, 0, h], YZ: [0, w, h], XYZ: [l, w, h] };
    const Q = Object.fromEntries(Object.entries(V).map(([k, p]) => [k, pr(p)])), xs = Object.values(Q).map(p => p[0]), ys = Object.values(Q).map(p => p[1]);
    const c = canvas(Math.min(...xs) - 1.6, Math.max(...xs) + 1.6, Math.min(...ys) - 1.2, Math.max(...ys) + 1.2, 34), kids = [c.paper()];
    for (const [a, b] of [['O', 'X'], ['O', 'Y'], ['X', 'XY'], ['Y', 'XY'], ['Z', 'XZ'], ['Z', 'YZ'], ['XZ', 'XYZ'], ['YZ', 'XYZ'], ['O', 'Z'], ['X', 'XZ'], ['Y', 'YZ'], ['XY', 'XYZ']]) kids.push(c.line(Q[a], Q[b], 'pp-box'));
    kids.push(c.poly([Q.O, Q.XY, Q.X], 'pp-tri-a'), c.poly([Q.O, Q.XY, Q.XYZ], 'pp-tri-b'), c.line(Q.O, Q.XY, 'pp-diag'), c.line(Q.O, Q.XYZ, 'pp-diag pp-diag--space'), c.line(Q.XY, Q.XYZ, 'pp-post'));
    kids.push(c.text(mid(Q.O, Q.X), `${l}`, 'pp-len', 0, 24), c.text(mid(Q.X, Q.XY), `${w}`, 'pp-len', 18, 14), c.text(mid(Q.XY, Q.XYZ), `${h}`, 'pp-len', 16, 0));
    put(boxPad, c.done(kids, `The box made by one panel (${l} ft), the deck width (${w} ft) and the truss depth (${h} ft), turned to view ${st.turn % 4 + 1} of 4. The floor diagonal (${RT(M0.deckBrace)} ft) is the hypotenuse of a right triangle on the deck; the space diagonal (${RT(M0.box)} ft) is the hypotenuse of a second right triangle standing on the floor diagonal, with the ${h} ft depth as its other leg.`, 'pp-draw--box'));
    put(boxOut, tiles([['Floor diagonal', `√(${l}² + ${w}²) = ${RT(M0.deckBrace)} ft`], ['Space diagonal', `√(${S(M0.deckBrace.coef.mul(M0.deckBrace.coef).mul(M0.deckBrace.rad))} + ${h}²) = ${RT(M0.box)} ft`, 'is-on']]));
  };
  boxPad.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); st.turn = (st.turn + d + 4) % 4; save(); drawBox(); } });
  sl.a = slider({ label: 'Leg a', min: 3, max: 15, step: 1, value: st.a, unit: 'ft', describe: v => `leg a ${v} feet`, onInput: v => { st.a = v; save(); draw(); } });
  sl.b = slider({ label: 'Leg b', min: 3, max: 15, step: 1, value: st.b, unit: 'ft', describe: v => `leg b ${v} feet`, onInput: v => { st.b = v; save(); draw(); } });
  sl.c = slider({ label: 'Measured diagonal', min: 1, max: 25, step: 0.1, value: st.c, unit: 'ft', format: v => (Math.round(v * 10) / 10).toFixed(1), describe: v => `diagonal ${(Math.round(v * 10) / 10).toFixed(1)} feet`, onInput: v => { st.c = Math.round(v * 10) / 10; save(); draw(); } });
  draw();
  return el('div', null,
    el('div', { class: 'pp-presets', role: 'group', 'aria-label': 'Preset corners' }, TAPE_PRESETS.map(([a, b, c]) => button(`${a}-${b}-${c}`, () => set({ a, b, c }), 'ls-btn--quiet'))),
    el('div', { class: 'pp-sliders' }, sl.a.node, sl.b.node, sl.c.node), pad, out, notes(GUIDANCE_NOTE),
    el('p', { class: 'ls-kicker' }, 'The deck box (3-D)'),
    el('div', { class: 'pp-presets' }, button('← Turn', () => { st.turn = (st.turn + 3) % 4; save(); drawBox(); }, 'ls-btn--quiet'), button('Turn →', () => { st.turn = (st.turn + 1) % 4; save(); drawBox(); }, 'ls-btn--quiet')),
    boxPad, boxOut,
    el('p', { class: 'ls-small' }, 'The verdict compares c² with a² + b² exactly; the picture only shows it. The box turns in steps (buttons, or click it and use the arrow keys).'));
}

// ---------------------------------------------------------------- Lesson 6: the layout switcher
export function layoutDrawing(selected) {
  const rows = [['crew', B.depth], ['warren', WARREN_H.value], ['square', B.panel]], gap = 3.4, n = 3, len = n * B.panel;
  const total = rows.reduce((s, [, d]) => s + d + gap, 0), c = canvas(-1.5, len + 5, -1, total, 16), kids = [c.paper()];
  let top = total;
  for (const [id, d] of rows) {
    const y0 = top - gap + 0.6 - d, on = id === selected, cls = on ? ' pp-on' : ' pp-off', name = LAYOUTS.find(x => x.id === id).name;
    kids.push(c.text([0, y0 + d], name + (on ? ' (selected)' : ''), 'pp-row-t' + cls, 0, -10));
    kids.push(c.line([0, y0], [len, y0], 'pp-chord' + cls));
    if (id === 'warren') {
      kids.push(c.line([B.panel / 2, y0 + d], [len - B.panel / 2, y0 + d], 'pp-chord' + cls));
      for (let i = 0; i < n; i++) kids.push(c.line([i * B.panel, y0], [i * B.panel + B.panel / 2, y0 + d], 'pp-diag' + cls), c.line([i * B.panel + B.panel / 2, y0 + d], [(i + 1) * B.panel, y0], 'pp-diag' + cls));
    } else {
      kids.push(c.line([0, y0 + d], [len, y0 + d], 'pp-chord' + cls));
      for (let i = 0; i <= n; i++) kids.push(c.line([i * B.panel, y0], [i * B.panel, y0 + d], 'pp-post' + cls));
      for (let i = 0; i < n; i++) kids.push(c.line([i * B.panel, y0 + d], [(i + 1) * B.panel, y0], 'pp-diag' + cls));
    }
    kids.push(c.text([len, y0 + d / 2], `${r2(d)} ft`, 'pp-len' + cls, 28, 6));
    top = y0;
  }
  return c.done(kids, `Three layouts of the same ${B.panel} ft panels, one above the other: the crew’s truss, ${B.depth} ft deep, with one diagonal per panel; a Warren truss of equilateral triangles, ${RT(WARREN_H)} ft deep; and a 45° truss of ${B.panel} ft squares with diagonals, ${B.panel} ft deep. Selected: ${LAYOUTS.find(x => x.id === selected).name}.`, 'pp-draw--layouts');
}
export function layoutSwitcher(ctx) {
  const P = ctx.progress; let cur = P.getData('layout', 'crew');
  const pad = el('div', { class: 'pp-pad' }), out = el('div', { 'aria-live': 'polite' });
  const draw = () => {
    const L = LAYOUTS.find(x => x.id === cur);
    put(pad, layoutDrawing(cur));
    put(out, tiles([['Layout', L.name], ['Depth', RT(L.depth) + ' ft', 'is-on'], ['Diagonal', RT(L.diag) + ' ft'], ['Diagonal meets the chord at', L.angleNote]]),
      el('p', { class: 'ls-small' }, cur === 'crew' ? `A ${B.depth}-${B.panel}-${S(M0.diag.coef)} right triangle: Pythagoras gives the diagonal.` : cur === 'warren' ? `Half an equilateral triangle is 30-60-90: short leg ${B.panel / 2}, so the depth is ${surdText(WARREN_H)}.` : `Half a square is 45-45-90: the diagonal is ${B.panel}√2.`));
  };
  draw();
  return el('div', null, segs('Layout', LAYOUTS.map(L => ({ label: L.name, value: L.id })), cur, v => { cur = v; P.setData('layout', v, true); draw(); }), pad, out, layoutTable());
}
export const layoutTable = () => table(['Layout', 'Depth', 'Diagonal', 'Diagonal angle'], LAYOUTS.map(L => [L.name, RT(L.depth) + ' ft', RT(L.diag) + ' ft', L.angleNote]), `With ${B.panel} ft panels, computed from the model (exact, and to two decimals).`);
export { D45 };

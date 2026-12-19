// Lap Map: the venue map and the five interactives (spec B2, B3, B5). Every
// number shown comes from the model (logic/model.js) and the kit's exact
// coordinate geometry (lesson-kit/coords.js); positions are for drawing only,
// and no graded answer reads a drawn position. The map is the lab's own: north
// up, east right, a north arrow, grid lines labelled in metres, every point a
// labelled marker, sections named, crossings dashed with a small square for
// each right angle. Lines are told apart by dash, weight and label, never
// colour alone. Controls work by keyboard: radio groups (the kit's segs, with
// arrow keys), native sliders, buttons and text inputs; each redraw keeps
// focus on the control just used. Every drawing has a text description and a
// points table. Nothing animates (no tracing, sliding or stepping), so reduced
// motion needs no special case. Settings are kept in the lab's progress
// (getData / setData) so the report can show which tools were used.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs, status } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { F, S, PT, DT, R2, num as N, eqPt, slopeText, slopeBetween, slopeKind, midpoint, dist2, quadName, bySides, byAnglesSq, distance, endpoint, perpSlope, lineThrough, lineText, pointSlopeText,
  perpBisector, onLine, placeAtOrigin, classifyBySlopes, quadProblem, real, MODEL_NOTE, MAP_NOTE, COORDS_LABEL, POINTS, PT_OF, SECTIONS, SECTION_OF, LAP, SIDES, LAP_LEN, B, W1, W2, W3, W4, J, K, L, E, FL,
  ARROW_BEFORE, ARROW_AFTER, ARROW_XCC, J2, J2_AFTER, STAKE1, STAKE2, BOX, BOX_PTS, FIN, FZ, MED, TOWER, CROSSINGS, PAD_SQ, PAD_RH } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const tiles = items => el('div', { class: 'lm-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'lm-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'lm-tile-k' }, voice(k)), el('p', { class: 'lm-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table lm-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, typeof c === 'string' ? voice(c) : c) : el('th', { scope: 'row' }, voice(String(c)))))))));
export const notes = (...ts) => el('div', { class: 'lm-notes' }, ts.map(t => el('p', { class: 'ls-small lm-note' }, voice(t))));
export const description = t => el('details', { class: 'ms-explain lm-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(t)));
export const pointsTable = (pts, caption = COORDS_LABEL) => el('details', { class: 'ms-explain lm-desc' }, el('summary', null, 'Points table'),
  table(['Point', 'x (east, m)', 'y (north, m)'], pts.map(([n, p, what]) => [what ? `${n}: ${what}` : n, S(p[0]), S(p[1])]), caption));
// Redraw, then put focus back on the control that changed (B3, B7.8): a rebuilt radio group by its name, anything else by its data-fk key.
const keepFocus = fn => {
  const a = typeof document !== 'undefined' ? document.activeElement : null;
  const tool = a && a.closest ? a.closest('.lm-tool') : null, group = a && a.closest ? a.closest('[role=radiogroup]') : null, keyed = a && a.closest ? a.closest('[data-fk]') : null;
  const name = group ? group.getAttribute('aria-label') : null, key = keyed ? keyed.getAttribute('data-fk') : null;
  fn();
  if (!a) return;
  if (a.isConnected) { if (a !== document.activeElement) a.focus({ preventScroll: true }); return; }
  if (!tool || !tool.isConnected) return;
  const t = name !== null ? [...tool.querySelectorAll('[role=radiogroup]')].find(g => g.getAttribute('aria-label') === name)?.querySelector('[aria-checked="true"]')
    : key !== null ? [...tool.querySelectorAll('[data-fk]')].find(e => e.getAttribute('data-fk') === key) : null;
  if (t) t.focus({ preventScroll: true });
};
const field = (label, control) => { const i = uid('f'); control.id = i; if (!control.getAttribute('data-fk')) control.setAttribute('data-fk', label); return el('div', { class: 'lm-field' }, el('label', { for: i, class: 'ls-small' }, label), control); };
const toggle = (label, on, fn) => { const b = button(label, () => { fn(); }, 'ls-btn--quiet', { 'aria-pressed': String(!!on), 'data-fk': label }); return b; };
export const parsePoints = t => [...String(t).replace(/[−–]/g, '-').matchAll(/\(?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)?/g)].map(x => [Number(x[1]), Number(x[2])]);
// A radio group with its name shown above it (the kit's segs names it for screen readers only).
const segsL = (label, ...r) => el('div', { class: 'lm-segbox' }, el('p', { class: 'ls-small lm-seglabel', 'aria-hidden': 'true' }, label), segs(label, ...r));
const pickerItems = names => names.map(n => ({ label: n, value: n }));
const MAP_NAMES = ['B', 'L', 'E', 'W1', 'W2', 'W3', 'W4', 'J', 'K', 'F', 'M', 'T'];
const nm = n => (n === 'J₂' ? 'J₂' : n);

// ---------------------------------------------------------------- the venue map (metres; rendering only)
const VENUE = [0, 0, 1100, 760];
// Clip a line ({ m, b } or { vertical }) to a box; returns two points or null.
function clip(Ln, [x0, y0, x1, y1]) {
  if (Ln.vertical) { const x = N(Ln.vertical); return x < x0 || x > x1 ? null : [[x, y0], [x, y1]]; }
  const m = N(Ln.m), b = N(Ln.b), pts = [];
  for (const x of [x0, x1]) { const y = m * x + b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) pts.push([x, y]); }
  if (m !== 0) for (const y of [y0, y1]) { const x = (y - b) / m; if (x > x0 && x < x1) pts.push([x, y]); }
  if (pts.length < 2) return null;
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]); return [pts[0], pts[pts.length - 1]];
}
// o: { view: [x0, y0, x1, y1], width, base: true (the venue features), seg: [A, B], legs: true, lines: [{ L, label, cls }], walked: n,
//      extra: [{ p, name, cls }], polys: [{ pts, cls, label }], hiSections: [{ id, label }], arrow: [from, to], names: true, label }
export function mapSvg(o = {}) {
  const [x0, y0, x1, y1] = o.view || VENUE, Wd = o.width || 720, k = Wd / (x1 - x0), pad = 34, Ht = (y1 - y0) * k;
  const X = x => pad + (N(x) - x0) * k, Y = y => pad + (y1 - N(y)) * k, P = p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`;
  const span = Math.max(x1 - x0, y1 - y0), stepG = span > 600 ? 100 : span > 250 ? 50 : span > 120 ? 20 : 10, lab = (y1 - y0) / stepG > 12 ? 2 : 1;
  const kids = [svg('rect', { x: 0, y: 0, width: Wd + 2 * pad, height: Ht + 2 * pad, class: 'lm-bg' })];
  let i = 0;
  for (let x = Math.ceil(x0 / stepG) * stepG; x <= x1; x += stepG, i++) kids.push(svg('line', { x1: X(x), y1: Y(y0), x2: X(x), y2: Y(y1), class: x === 0 ? 'lm-axis' : 'lm-gridline' }), i % lab ? null : svg('text', { x: X(x), y: Y(y0) + 20, class: 'lm-axis-t' }, String(x)));
  i = 0;
  for (let y = Math.ceil(y0 / stepG) * stepG; y <= y1; y += stepG, i++) kids.push(svg('line', { x1: X(x0), y1: Y(y), x2: X(x1), y2: Y(y), class: y === 0 ? 'lm-axis' : 'lm-gridline' }), i % lab ? null : svg('text', { x: X(x0) - 6, y: Y(y) + 4, class: 'lm-axis-t lm-t-end' }, String(y)));
  kids.push(svg('text', { x: X(x1), y: Y(y0) + 32, class: 'lm-axis-t lm-t-end' }, 'east (m)'), svg('text', { x: 4, y: pad - 14, class: 'lm-axis-t lm-t-start' }, 'north (m)'));
  // the north arrow
  const nx = Wd + pad - 18, ny = pad + 8;
  kids.push(svg('path', { d: `M ${nx} ${ny} L ${nx - 7} ${ny + 22} L ${nx} ${ny + 16} L ${nx + 7} ${ny + 22} Z`, class: 'lm-north' }), svg('text', { x: nx, y: ny + 36, class: 'lm-axis-t' }, 'N'));
  const line = (a, b, cls) => svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: cls });
  const mark = (p, name, cls = '', out) => { const lx = out ? X(p[0]) + out[0] * 12 : X(p[0]) + 8, ly = out ? Y(p[1]) - out[1] * 12 + 4 : Y(p[1]) - 8, anchor = out ? (out[0] < -0.35 ? ' lm-t-end' : out[0] > 0.35 ? ' lm-t-start' : ' lm-t-mid') : '';
    return [svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 5, class: 'lm-pt ' + cls }, svg('title', null, `${name ? name + ' ' : ''}${PT(p)}`)), name ? svg('text', { x: lx, y: ly + (out && out[1] < -0.35 ? 10 : 0), class: 'lm-pt-t ' + cls + anchor }, name) : null]; };
  if (o.base !== false) {
    kids.push(svg('polygon', { points: LAP.map(P).join(' '), class: 'lm-lap' }));
    kids.push(line(J, K, 'lm-cut'));
    kids.push(svg('polygon', { points: BOX_PTS.map(P).join(' '), class: 'lm-box' }), svg('polygon', { points: FIN.map(P).join(' '), class: 'lm-box' }));
    for (const [n, p, Ln] of CROSSINGS) {
      const s = clip(Ln, [N(p[0]) - 40, N(p[1]) - 40, N(p[0]) + 40, N(p[1]) + 40]); if (!s) continue;
      kids.push(line(s[0], s[1], 'lm-cross'), svg('text', { x: X(s[1][0]) + 4, y: Y(s[1][1]) - 4, class: 'lm-pt-t lm-small' }, n));
      // The right-angle mark: a small square in screen units, along the crossing and along its section.
      const sec = SECTIONS.find(q => onLine(lineThrough(PT_OF[q.a], slopeBetween(PT_OF[q.a], PT_OF[q.b])), p) && q.id !== 'cut');
      if (sec) { const unit = (a, b) => { const dx = X(b[0]) - X(a[0]), dy = Y(b[1]) - Y(a[1]), l = Math.hypot(dx, dy) || 1; return [dx / l * 8, dy / l * 8]; };
        const u = unit(p, PT_OF[sec.b]), v = unit(s[0], s[1]), x0 = X(p[0]), y0 = Y(p[1]);
        kids.push(svg('path', { d: `M ${x0 + u[0]} ${y0 + u[1]} L ${x0 + u[0] + v[0]} ${y0 + u[1] + v[1]} L ${x0 + v[0]} ${y0 + v[1]}`, class: 'lm-right lm-right--cross' })); }
    }
    // Section names sit 30% of the way along each section and 14 px outside the lap, clear of the points at the midpoints.
    if (o.sectionNames !== false && span > 600) { const cx = LAP.reduce((t, q) => t + X(q[0]), 0) / 5, cy = LAP.reduce((t, q) => t + Y(q[1]), 0) / 5;
      for (const q of SECTIONS) { const a = PT_OF[q.a], b = PT_OF[q.b], mx = X(a[0]) * 0.7 + X(b[0]) * 0.3, my = Y(a[1]) * 0.7 + Y(b[1]) * 0.3, dx = X(b[0]) - X(a[0]), dy = Y(b[1]) - Y(a[1]), l = Math.hypot(dx, dy) || 1;
        let nx = -dy / l, ny = dx / l; if (q.id !== 'cut' && (mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
        const tx = mx + nx * 14, ty = my + ny * 14 + 4;
        kids.push(svg('text', { x: tx, y: ty, class: 'lm-sec-t' + (nx > 0.4 ? ' lm-t-start' : nx < -0.4 ? ' lm-t-end' : '') }, q.name.replace(/^the /, ''))); } }
    if (o.names !== false) for (const [n, p] of POINTS) if (!'PQRS'.includes(n) || span < 300) kids.push(...mark(p, n));
    if (span < 300) for (const p of [ARROW_BEFORE, ARROW_AFTER, J2_AFTER, endpoint(J2, J2_AFTER), STAKE1, STAKE2]) kids.push(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3, class: 'lm-arrowpt' }));
  }
  for (const h of o.hiSections || []) { const s = SECTION_OF[h.id]; kids.push(line(PT_OF[s.a], PT_OF[s.b], 'lm-hi'), svg('text', { x: X(PT_OF[s.a][0]) * 0.3 + X(PT_OF[s.b][0]) * 0.7 + 8, y: Y(PT_OF[s.a][1]) * 0.3 + Y(PT_OF[s.b][1]) * 0.7 + 16, class: 'lm-hi-t' }, h.label)); }
  if (o.walked) for (let w = 0; w < o.walked; w++) kids.push(line(LAP[w], LAP[(w + 1) % 5], 'lm-walk'));
  for (const pl of o.polys || []) kids.push(svg('polygon', { points: pl.pts.map(P).join(' '), class: pl.cls || 'lm-shape' }));
  for (const ln of o.lines || []) { const s = clip(ln.L, [x0, y0, x1, y1]); if (s) kids.push(line(s[0], s[1], ln.cls || 'lm-line'), ln.label ? svg('text', { x: X(s[0][0] * 0.2 + s[1][0] * 0.8) + 6, y: Y(s[0][1] * 0.2 + s[1][1] * 0.8) - 6, class: 'lm-line-t' }, ln.label) : null); }
  if (o.seg) {
    const [a, b] = o.seg, c = [b[0], a[1]];
    if (o.legs && N(a[0]) !== N(b[0]) && N(a[1]) !== N(b[1])) {
      kids.push(line(a, c, 'lm-leg'), line(c, b, 'lm-leg'));
      const sx = N(b[0]) > N(a[0]) ? -1 : 1, sy = N(b[1]) > N(a[1]) ? 1 : -1;
      kids.push(svg('rect', { x: Math.min(X(c[0]), X(c[0]) + sx * 9), y: Math.min(Y(c[1]), Y(c[1]) - sy * 9), width: 9, height: 9, class: 'lm-right' }));
      kids.push(svg('text', { x: (X(a[0]) + X(c[0])) / 2, y: Y(a[1]) + (sy > 0 ? 16 : -8), class: 'lm-leg-t' }, o.legLabels ? o.legLabels[0] : `Δx = ${S(N(b[0]) - N(a[0]))}`),
        svg('text', { x: X(c[0]) + 6, y: (Y(a[1]) + Y(b[1])) / 2, class: 'lm-leg-t' }, o.legLabels ? o.legLabels[1] : `Δy = ${S(N(b[1]) - N(a[1]))}`));
    }
    kids.push(line(a, b, 'lm-seg'), ...mark(a, o.segNames ? o.segNames[0] : null, 'is-on'), ...mark(b, o.segNames ? o.segNames[1] : null, 'is-on'));
  }
  if (o.arrow) { const [a, b] = o.arrow; kids.push(line(a, b, 'lm-move'), svg('circle', { cx: X(b[0]), cy: Y(b[1]), r: 4, class: 'lm-move-end' })); }
  for (const e of o.extra || []) kids.push(...mark(e.p, e.name, e.cls || 'is-on', e.out));
  return svg('svg', { viewBox: `0 0 ${Wd + 2 * pad} ${Ht + 2 * pad}`, class: 'lm-draw', role: 'img', 'aria-label': say(o.label || 'The Fallow Ridge venue map: north up, east right, grid lines labelled in metres.') }, kids);
}
const VENUE_DESC = `The venue map (fictional), north up and east right, with grid lines every 100 m. The lap runs B ${PT(B)} → W1 ${PT(W1)} → W2 ${PT(W2)} → W3 ${PT(W3)} → W4 ${PT(W4)} → back to B. The cut-through runs from J ${PT(J)} straight south to K ${PT(K)}. The start box sits along the start straight near B, the finish zone on the bottom straight near F ${PT(FL)}, and four dashed spectator crossings cross the course at right angles.`;
export const venueMap = (o = {}) => el('div', null, el('div', { class: 'lm-pad' }, mapSvg(o)), description(o.desc || VENUE_DESC), pointsTable(POINTS));
const viewAround = (pts, padM = 20) => { const xs = pts.map(p => N(p[0])), ys = pts.map(p => N(p[1])); const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), s = Math.max(w, h) / 2 + padM, cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  return [Math.floor((cx - s) / 10) * 10, Math.floor((cy - s * 0.7) / 10) * 10, Math.ceil((cx + s) / 10) * 10, Math.ceil((cy + s * 0.7) / 10) * 10]; };

// ---------------------------------------------------------------- L1: the grid reader
const READER_PRESETS = { start: ['the start straight', 'B', 'W1'], climb: ['the climb', 'W1', 'W2'], descent: ['the descent W3 → W4', 'W3', 'W4'], bottom: ['the bottom straight', 'W4', 'B'], w1w3: ['W1 to W3', 'W1', 'W3'] };
export function gridReader(ctx) {
  const P = ctx.progress; let st = { a: 'B', b: 'W1', real: false, walk: 0, from: '', to: '', typed: false, ...(P.getData('grid', {}) || {}) };
  const save = () => P.setData('grid', st, true), pad = el('div', { class: 'lm-pad' }), out = el('div', { class: 'lm-live', 'aria-live': 'polite' }), walkOut = el('div', { class: 'lm-live', 'aria-live': 'polite' }), desc = el('div'), msg = el('p', { class: 'ls-small', role: 'status' });
  const ends = () => { if (st.typed) { const a = parsePoints(st.from)[0], b = parsePoints(st.to)[0]; if (a && b) return [a, b, `(${a})`, `(${b})`]; } return [PT_OF[st.a], PT_OF[st.b], st.a, st.b]; };
  const realText = p => `${S(real(p)[0])} E, ${S(real(p)[1])} N`;
  function draw() {
    const [a, b, na, nb] = ends(), d = distance(a, b), dx = N(b[0]) - N(a[0]), dy = N(b[1]) - N(a[1]);
    put(pad, mapSvg({ seg: [a, b], legs: true, segNames: [nm(na), nm(nb)], walked: st.walk, label: `The venue map with the segment from ${na} ${PT(a)} to ${nb} ${PT(b)} and its right triangle along the grid lines.` }));
    put(out, tiles([[`From ${na}`, st.real ? `${PT(a)} · real ${realText(a)}` : PT(a)], [`To ${nb}`, st.real ? `${PT(b)} · real ${realText(b)}` : PT(b)], ['Δx (east leg)', `${S(dx)} m`], ['Δy (north leg)', `${S(dy)} m`],
      ['d² = Δx² + Δy²', `${S(dx * dx)} + ${S(dy * dy)} = ${S(dx * dx + dy * dy)}`], ['Distance d', `${DT(d)} m`, 'is-on']]));
    put(desc, description(`From ${na} ${PT(a)} to ${nb} ${PT(b)}: ${S(Math.abs(dx))} m ${dx >= 0 ? 'east' : 'west'} and ${S(Math.abs(dy))} m ${dy >= 0 ? 'north' : 'south'}. Those are the legs of a right triangle along the grid lines; the straight line is its hypotenuse, ${DT(d)} m.${st.real ? ` On the real grid the points are ${realText(a)} and ${realText(b)}: the same changes.` : ''}`));
    const done = SIDES.slice(0, st.walk);
    put(walkOut, st.walk ? el('div', null, tiles(done.map((s, i) => [`${['B → W1', 'W1 → W2', 'W2 → W3', 'W3 → W4', 'W4 → B'][i]}`, `${DT(s)} m`]).concat([[st.walk === 5 ? 'The map lap' : 'Running total', `${S(done.reduce((t, s) => t + s.value, 0))} m`, 'is-on']])),
      st.walk === 5 ? notes(MAP_NOTE) : null) : el('p', { class: 'ls-small' }, 'Press “Walk the lap” to add the sides one at a time.'));
  }
  const pa = segsL('From point', pickerItems(MAP_NAMES), st.a, v => { st.a = v; st.typed = false; save(); keepFocus(draw); });
  const pb = segsL('To point', pickerItems(MAP_NAMES), st.b, v => { st.b = v; st.typed = false; save(); keepFocus(draw); });
  const pre = segsL('Preset', Object.entries(READER_PRESETS).map(([k, v]) => ({ label: v[0], value: k })), null, v => { [, st.a, st.b] = READER_PRESETS[v]; st.typed = false; save(); rebuild(); });
  const fromIn = el('input', { type: 'text', class: 'lm-input', value: st.from, placeholder: '(150, 100)', autocomplete: 'off' }), toIn = el('input', { type: 'text', class: 'lm-input', value: st.to, placeholder: '(330, 340)', autocomplete: 'off' });
  const apply = () => { st.from = fromIn.value; st.to = toIn.value; const ok = parsePoints(st.from)[0] && parsePoints(st.to)[0]; st.typed = !!ok; msg.textContent = ok ? 'Your two points are drawn.' : 'Type two points like (150, 100) and (330, 340).'; save(); keepFocus(draw); };
  fromIn.addEventListener('change', apply); toIn.addEventListener('change', apply);
  const realBtn = toggle('Show real-size coordinates', st.real, () => { st.real = !st.real; realBtn.setAttribute('aria-pressed', String(st.real)); save(); keepFocus(draw); });
  const walkBtn = button('Walk the lap: add the next side', () => { st.walk = st.walk >= 5 ? 0 : st.walk + 1; save(); keepFocus(draw); }, 'ls-btn--quiet', { 'data-fk': 'walk' });
  const root = el('div', { class: 'lm-tool' });
  function rebuild() { put(root, el('div', { class: 'lm-segbox' }, pre), el('div', { class: 'lm-segbox' }, pa), el('div', { class: 'lm-segbox' }, pb),
    el('div', { class: 'lm-pickers' }, field('Or type a point (from)', fromIn), field('and another (to)', toIn), realBtn), msg, pad, out, desc, el('div', { class: 'lm-pickers' }, walkBtn), walkOut); draw(); }
  rebuild();
  return root;
}

// ---------------------------------------------------------------- L2: the arrow placer
const ARROW_MODES = {
  J: { label: 'Junction J', centre: J, a: ARROW_BEFORE, b: ARROW_AFTER, names: ['before', 'J', 'after'], turnable: true, note: 'On the climb: the arrows sit 10 m either side of J along the straight.' },
  J2: { label: 'Junction J₂', centre: J2, a: endpoint(J2, J2_AFTER), b: J2_AFTER, names: ['before', 'J₂', 'after'], note: 'On the descent W3 → W4.' },
  stakes: { label: 'Start-line stakes', centre: L, a: STAKE1, b: STAKE2, names: ['stake', 'L', 'stake'], note: 'The start line’s two end stakes, centred on L.' },
  diag: { label: 'Box diagonals', centre: midpoint(BOX.P, BOX.R), a: BOX.P, b: BOX.R, a2: BOX.Q, b2: BOX.S, names: ['P', 'centre', 'R'], note: 'The start box’s diagonals PR and QS.' }
};
export function arrowPlacer(ctx) {
  const P = ctx.progress; let st = { mode: 'J', turn: false, lose: false, gx: '', gy: '', ma: 'B', mb: 'W1', ...(P.getData('arrows', {}) || {}) };
  const save = () => P.setData('arrows', st, true), pad = el('div', { class: 'lm-pad' }), out = el('div', { class: 'lm-live', 'aria-live': 'polite' }), desc = el('div'), loseOut = el('div', { class: 'lm-live', role: 'status' }), midOut = el('div', { class: 'lm-live', 'aria-live': 'polite' }), midPad = el('div', { class: 'lm-pad' });
  const gx = el('input', { type: 'text', class: 'lm-input lm-input--n', inputmode: 'decimal', value: st.gx, autocomplete: 'off' }), gy = el('input', { type: 'text', class: 'lm-input lm-input--n', inputmode: 'decimal', value: st.gy, autocomplete: 'off' });
  function draw() {
    const A = ARROW_MODES[st.mode], b = st.turn && A.turnable ? ARROW_XCC : A.b, mid = midpoint(A.a, b), atCentre = eqPt(mid, A.centre);
    const extra = [{ p: A.a, name: A.names[0] }, ...(st.lose ? [] : [{ p: b, name: A.names[2] }]), { p: A.centre, name: A.names[1], cls: 'is-centre' }, ...(atCentre ? [] : [{ p: mid, name: 'midpoint', cls: 'is-mid' }])];
    if (A.a2) extra.push({ p: A.a2, name: 'Q' }, { p: A.b2, name: 'S' });
    const view = viewAround([A.a, A.b, A.centre, ...(A.a2 ? [A.a2, A.b2] : []), ...(st.turn && A.turnable ? [ARROW_XCC] : [])], st.mode === 'diag' ? 20 : 12);
    put(pad, mapSvg({ view, base: false, width: 520, polys: st.mode === 'diag' ? [{ pts: BOX_PTS, cls: 'lm-box' }] : [], lines: st.mode === 'diag' ? [] : [], extra, seg: st.lose ? null : [A.a, b], label: `A close-up of ${A.label} with ${st.lose ? 'one arrow hidden' : 'both arrows'}.` }));
    const s1 = [N(A.centre[0]) - N(A.a[0]), N(A.centre[1]) - N(A.a[1])], s2 = [N(b[0]) - N(A.centre[0]), N(b[1]) - N(A.centre[1])];
    put(out, tiles([[A.names[0], PT(A.a)], [A.names[1], PT(A.centre)], [A.names[2], st.lose ? 'hidden' : PT(b)], ['Step in', `(${S(s1[0])}, ${S(s1[1])})`], ['Step out', st.lose ? '?' : `(${S(s2[0])}, ${S(s2[1])})`],
      ['Midpoint of the ends', st.lose ? '?' : PT(mid), st.lose ? '' : atCentre ? 'is-on' : 'is-warn']]),
      st.lose ? null : el('p', { class: 'ls-small' }, atCentre ? status(true, `The midpoint is ${A.names[1]}: the two steps are equal, so the ends line up through it.`, '') : status(false, '', `The midpoint ${PT(mid)} isn’t J: the route turns here, so the midpoint rule only works on a straight.`)),
      A.a2 ? el('p', { class: 'ls-small' }, `QS’s midpoint is ${PT(midpoint(A.a2, A.b2))} too: the diagonals bisect each other.`) : null);
    put(desc, description(`${A.note} ${A.names[0]} ${PT(A.a)}, ${A.names[1]} ${PT(A.centre)}${st.lose ? ', and the other end hidden' : `, ${A.names[2]} ${PT(b)}`}.${st.lose ? '' : ` The midpoint of the ends is ${PT(mid)}.`}`));
  }
  const check = () => { st.gx = gx.value; st.gy = gy.value; save(); const A = ARROW_MODES[st.mode], b = st.turn && A.turnable ? ARROW_XCC : A.b, x = Number(String(gx.value).replace(/[−–]/g, '-')), y = Number(String(gy.value).replace(/[−–]/g, '-'));
    if (!isFinite(x) || !isFinite(y) || gx.value === '' || gy.value === '') { put(loseOut, el('p', { class: 'ls-small' }, 'Type the hidden end’s x and y.')); return; }
    const m = midpoint(A.a, [x, y]), right = eqPt([x, y], b);
    put(loseOut, el('p', { class: 'ls-small' }, right ? status(true, `Found it: the midpoint of ${PT(A.a)} and ${PT([x, y])} is ${PT(m)}, the ${A.names[1]}.`, '') : status(false, '', `The midpoint of ${PT(A.a)} and ${PT([x, y])} is ${PT(m)}, not ${A.names[1]} ${PT(A.centre)}. Step from ${A.names[0]} to ${A.names[1]}, then the same step again.`))); };
  const modeSeg = segsL('Junction', Object.entries(ARROW_MODES).map(([k, v]) => ({ label: v.label, value: k })), st.mode, v => { st.mode = v; if (v !== 'J') st.turn = false; turnBtn.setAttribute('aria-pressed', String(st.turn)); turnBtn.disabled = v !== 'J'; save(); put(loseOut); keepFocus(draw); });
  const turnBtn = toggle('Turn here (short track)', st.turn, () => { st.turn = !st.turn; turnBtn.setAttribute('aria-pressed', String(st.turn)); save(); keepFocus(draw); });
  turnBtn.disabled = st.mode !== 'J';
  const loseBtn = toggle('Lose a stake', st.lose, () => { st.lose = !st.lose; loseBtn.setAttribute('aria-pressed', String(st.lose)); loseBox.hidden = !st.lose; put(loseOut); save(); keepFocus(draw); });
  const loseBox = el('div', { class: 'lm-pickers' }, field('Hidden end: x', gx), field('y', gy), button('Check by the midpoint', check, 'ls-btn--quiet', { 'data-fk': 'check-stake' }));
  loseBox.hidden = !st.lose;
  function drawMid() { const a = PT_OF[st.ma], b = PT_OF[st.mb], M = midpoint(a, b);
    put(midPad, mapSvg({ seg: [a, b], segNames: [st.ma, st.mb], extra: [{ p: M, name: 'midpoint', cls: 'is-mid' }], label: `The venue map with ${st.ma} and ${st.mb} joined and their midpoint ${PT(M)} marked.` }));
    put(midOut, tiles([[st.ma, PT(a)], [st.mb, PT(b)], ['Midpoint', `((${S(a[0])} + ${S(b[0])}) ÷ 2, (${S(a[1])} + ${S(b[1])}) ÷ 2) = ${PT(M)}`, 'is-on']])); }
  const NAMES = [...MAP_NAMES, 'P', 'Q', 'R', 'S'];
  const ma = segsL('Midpoint tool: first point', pickerItems(NAMES), st.ma, v => { st.ma = v; save(); keepFocus(drawMid); });
  const mb = segsL('Midpoint tool: second point', pickerItems(NAMES), st.mb, v => { st.mb = v; save(); keepFocus(drawMid); });
  const root = el('div', { class: 'lm-tool' }, el('div', { class: 'lm-segbox' }, modeSeg), el('div', { class: 'lm-pickers' }, turnBtn, loseBtn), loseBox, loseOut, pad, out, desc,
    el('h4', { class: 'ls-h3 lm-sub' }, 'The midpoint tool'), el('div', { class: 'lm-segbox' }, ma), el('div', { class: 'lm-segbox' }, mb), midPad, midOut);
  draw(); drawMid();
  return root;
}

// ---------------------------------------------------------------- L3: the slope probe
export function slopeProbe(ctx) {
  const P = ctx.progress; let st = { a: 'B', b: 'W1', cmp: 'off', grade: false, ...(P.getData('probe', {}) || {}) };
  const save = () => P.setData('probe', st, true), pad = el('div', { class: 'lm-pad' }), out = el('div', { class: 'lm-live', 'aria-live': 'polite' }), desc = el('div'), side = el('div');
  function draw() {
    const a = PT_OF[st.a], b = PT_OF[st.b], m = slopeBetween(a, b), kind = slopeKind(a, b), dx = N(b[0]) - N(a[0]), dy = N(b[1]) - N(a[1]);
    const want = st.cmp === 'par' ? m : st.cmp === 'perp' ? (m === null ? F(0) : perpSlope(m)) : undefined;
    const same = (u, v) => (u === null || v === null ? u === v : u.eq(v));
    const hi = st.cmp === 'off' || kind === 'none' ? [] : SECTIONS.filter(s => same(slopeBetween(PT_OF[s.a], PT_OF[s.b]), want)).map(s => ({ id: s.id, label: `${st.cmp === 'par' ? '∥' : '⟂'} ${s.name}` }));
    put(pad, mapSvg({ seg: [a, b], legs: true, segNames: [st.a, st.b], legLabels: [`run Δx = ${S(dx)}`, `rise Δy = ${S(dy)}`], hiSections: hi, label: `The venue map with ${st.a} to ${st.b} and its rise-and-run triangle.${hi.length ? ' Matching sections are drawn thick and dashed, and labelled.' : ''}` }));
    put(out, tiles([['Δy (north)', S(dy)], ['Δx (east)', S(dx)], ['Slope Δy ÷ Δx', kind === 'none' ? 'pick two different points' : m === null ? `${S(dy)} ÷ 0: undefined` : `${S(dy)} ÷ ${S(dx)} = ${S(m)}`, 'is-on'], ['Kind', kind === 'none' ? '—' : kind]]),
      st.cmp === 'off' ? null : el('p', { class: 'ls-small' }, hi.length ? `${st.cmp === 'par' ? 'Parallel (equal slopes)' : 'Perpendicular (slopes multiply to −1, or level against north–south)'}: ${hi.map(h => h.label.slice(2)).join('; ')}.` : `No lap section is ${st.cmp === 'par' ? 'parallel' : 'perpendicular'} to this one.`));
    put(desc, description(`From ${st.a} ${PT(a)} to ${st.b} ${PT(b)} the rise is ${S(dy)} m north and the run ${S(dx)} m east, so the slope is ${slopeText(m)}${kind !== 'none' ? ` (${kind})` : ''}.`));
    put(side, st.grade ? el('div', { class: 'lm-pair' }, gradeSvg('map'), gradeSvg('side'), el('p', { class: 'ls-small' }, 'Same formula, different picture. On the map (a view from above), slope is a direction: north over east. In Algebra 1’s Linear Relationships lab (a side view), slope is a grade: rise in height over run. The map can’t show height.')) : null);
  }
  const pre = segsL('Preset', SECTIONS.map(q => ({ label: q.name.replace(/^the /, ''), value: q.id })), null, v => { st.a = SECTION_OF[v].a; st.b = SECTION_OF[v].b; save(); rebuild(); });
  const cmp = segsL('Compare', [{ label: 'No comparison', value: 'off' }, { label: 'Parallel sections', value: 'par' }, { label: 'Perpendicular sections', value: 'perp' }], st.cmp, v => { st.cmp = v; save(); keepFocus(draw); });
  const gBtn = toggle('Show the grade picture beside it', st.grade, () => { st.grade = !st.grade; gBtn.setAttribute('aria-pressed', String(st.grade)); save(); keepFocus(draw); });
  const root = el('div', { class: 'lm-tool' });
  // A preset rebuilds the two pickers so they show the section's ends.
  function rebuild() { const pa2 = segsL('From point', pickerItems(MAP_NAMES), st.a, v => { st.a = v; save(); keepFocus(draw); }), pb2 = segsL('To point', pickerItems(MAP_NAMES), st.b, v => { st.b = v; save(); keepFocus(draw); });
    put(root, pre, pa2, pb2, cmp, el('div', { class: 'lm-pickers' }, gBtn), pad, out, desc, side); draw(); }
  rebuild();
  return root;
}
// The two pictures of slope, schematic (no numbers): a map from above and a trail profile from the side.
function gradeSvg(kind) {
  const k = [svg('rect', { x: 0, y: 0, width: 240, height: 170, class: 'lm-bg' })];
  if (kind === 'map') k.push(svg('line', { x1: 40, y1: 130, x2: 190, y2: 40, class: 'lm-seg' }), svg('line', { x1: 40, y1: 130, x2: 190, y2: 130, class: 'lm-leg' }), svg('line', { x1: 190, y1: 130, x2: 190, y2: 40, class: 'lm-leg' }),
    svg('text', { x: 115, y: 148, class: 'lm-leg-t' }, 'east'), svg('text', { x: 196, y: 90, class: 'lm-leg-t' }, 'north'), svg('text', { x: 10, y: 20, class: 'lm-pt-t' }, 'Map: from above'));
  else k.push(svg('path', { d: 'M 20 140 L 80 140 L 200 60 L 230 60', class: 'lm-profile' }), svg('line', { x1: 80, y1: 140, x2: 200, y2: 140, class: 'lm-leg' }), svg('line', { x1: 200, y1: 140, x2: 200, y2: 60, class: 'lm-leg' }),
    svg('text', { x: 140, y: 158, class: 'lm-leg-t' }, 'run'), svg('text', { x: 206, y: 104, class: 'lm-leg-t' }, 'rise (height)'), svg('text', { x: 10, y: 20, class: 'lm-pt-t' }, 'Grade: from the side'));
  return svg('svg', { viewBox: '0 0 240 170', class: 'lm-draw lm-draw--small', role: 'img', 'aria-label': kind === 'map' ? 'A map from above: a section with its east and north changes.' : 'A trail profile from the side: its run and its rise in height.' }, k);
}

// ---------------------------------------------------------------- L4: the crossing tool
const CROSS_SECTIONS = ['start', 'climb', 'desc1', 'desc2', 'bottom'];
const sectionStep = s => { const a = PT_OF[s.a], b = PT_OF[s.b], len = distance(a, b).value; return { a, b, len, n: len / 10, step: [(N(b[0]) - N(a[0])) / len * 10, (N(b[1]) - N(a[1])) / len * 10] }; };
const CROSS_PRESETS = { x1: ['X₁ at E', 'cross', 'start', 15], x2: ['X₂', 'cross', 'desc1', 5], x3: ['X₃', 'cross', 'bottom', 24], x4: ['X₄', 'cross', 'desc2', 5], tower: ['The announcer’s line', 'bis', 'L', 'F'] };
const reduce = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : Math.abs(x)); const d = g(Math.abs(a), Math.abs(b)) || 1; return [a / d, b / d]; };
export function crossingTool(ctx) {
  const P = ctx.progress; let st = { mode: 'cross', sec: 'start', pos: 15, a: 'B', b: 'W1', t: 0, ...(P.getData('cross', {}) || {}) };
  const save = () => P.setData('cross', st, true), pad = el('div', { class: 'lm-pad' }), out = el('div', { class: 'lm-live', 'aria-live': 'polite' }), desc = el('div'), controls = el('div');
  function draw() {
    if (st.mode === 'cross') {
      const s = SECTION_OF[st.sec], g = sectionStep(s), pos = Math.max(0, Math.min(g.n, st.pos)), C = [N(g.a[0]) + g.step[0] * pos, N(g.a[1]) + g.step[1] * pos], ms = slopeBetween(g.a, g.b), Ls = lineThrough(g.a, ms), Lc = lineThrough(C, perpSlope(ms));
      put(pad, mapSvg({ lines: [{ L: Lc, label: 'crossing', cls: 'lm-line lm-line--cross' }], hiSections: [{ id: s.id, label: s.name }], extra: [{ p: C, name: `${PT(C)}`, cls: 'is-mid' }], label: `The venue map with ${s.name} highlighted and a dashed crossing through ${PT(C)}, perpendicular to it.` }));
      put(out, tiles([['Section (slope-intercept)', lineText(Ls)], ['Section (point-slope)', pointSlopeText(Ls, g.a)], ['Crossing point', PT(C)], ['Crossing', lineText(Lc), 'is-on'],
        ['Slopes', ms === null ? 'north–south ⟂ level' : ms.zero ? 'level ⟂ north–south' : `${S(ms)} × (${S(perpSlope(ms))}) = ${S(ms.mul(perpSlope(ms)))}`]]), notes(MODEL_NOTE));
      put(desc, description(`${s.name.replace(/^./, c => c.toUpperCase())} is ${lineText(Ls)}. A crossing at ${PT(C)}, ${pos * 10} m from ${s.a}, perpendicular to it, is ${lineText(Lc)}.`));
    } else {
      const a = PT_OF[st.a], b = PT_OF[st.b];
      if (eqPt(a, b)) { put(pad, mapSvg({ label: 'The venue map.' })); put(out, el('p', { class: 'ls-small' }, 'Pick two different points.')); put(desc); return; }
      const Lb = perpBisector(a, b), M = midpoint(a, b), dir = reduce(-(N(b[1]) - N(a[1])), N(b[0]) - N(a[0])), scale = Math.max(1, Math.round(20 / Math.hypot(...dir))), probe = [N(M[0]) + dir[0] * scale * st.t, N(M[1]) + dir[1] * scale * st.t];
      const da = distance(probe, a), db = distance(probe, b);
      put(pad, mapSvg({ seg: [a, b], segNames: [st.a, st.b], lines: [{ L: Lb, label: 'perpendicular bisector', cls: 'lm-line' }], extra: [{ p: M, name: 'midpoint', cls: 'is-mid' }, { p: probe, name: 'probe', cls: 'is-centre' }], label: `The venue map with ${st.a} and ${st.b}, their perpendicular bisector and a probe point on it.` }));
      put(out, tiles([['Midpoint', PT(M)], ['Bisector', lineText(Lb), 'is-on'], ['Probe', PT(probe)], [`Probe to ${st.a}`, `${DT(da)} m`], [`Probe to ${st.b}`, `${DT(db)} m`], ['Equal?', dist2(probe, a).eq(dist2(probe, b)) ? 'yes, exactly (computed)' : 'no']]), notes(MODEL_NOTE));
      put(desc, description(`The perpendicular bisector of ${st.a} ${PT(a)} and ${st.b} ${PT(b)} goes through their midpoint ${PT(M)}: ${lineText(Lb)}. The probe at ${PT(probe)} is ${DT(da)} m from both.`));
    }
  }
  function buildControls() {
    if (st.mode === 'cross') {
      const g = sectionStep(SECTION_OF[st.sec]);
      const sec = segsL('Section', CROSS_SECTIONS.map(id => ({ label: SECTION_OF[id].name, value: id })), st.sec, v => { st.sec = v; st.pos = Math.min(st.pos, sectionStep(SECTION_OF[v]).n); save(); keepFocus(() => { buildControls(); draw(); }); });
      const sl = slider({ label: 'Crossing point along the section', min: 0, max: g.n, step: 1, value: Math.min(st.pos, g.n), format: v => `${v * 10}`, unit: 'm', describe: v => `${v * 10} metres from ${SECTION_OF[st.sec].a}`, onInput: v => { st.pos = v; save(); draw(); } });
      sl.input.setAttribute('data-fk', 'pos');
      put(controls, el('div', { class: 'lm-segbox' }, sec), sl.node);
    } else {
      const names = [...MAP_NAMES, 'P', 'Q', 'R', 'S'];
      const pa = segsL('First point', pickerItems(names), st.a, v => { st.a = v; st.t = 0; save(); keepFocus(() => { buildControls(); draw(); }); });
      const pb = segsL('Second point', pickerItems(names), st.b, v => { st.b = v; st.t = 0; save(); keepFocus(() => { buildControls(); draw(); }); });
      const sl = slider({ label: 'Probe along the bisector', min: -10, max: 10, step: 1, value: st.t, format: v => `step ${v}`, describe: v => `step ${v} from the midpoint`, onInput: v => { st.t = v; save(); draw(); } });
      sl.input.setAttribute('data-fk', 'probe');
      put(controls, el('div', { class: 'lm-segbox' }, pa), el('div', { class: 'lm-segbox' }, pb), sl.node);
    }
  }
  const pre = segsL('Preset', Object.entries(CROSS_PRESETS).map(([k, v]) => ({ label: v[0], value: k })), null, v => { const p = CROSS_PRESETS[v]; st.mode = p[1]; if (p[1] === 'cross') { st.sec = p[2]; st.pos = p[3]; } else { st.a = p[2]; st.b = p[3]; st.t = 0; } save(); rebuild(); });
  const root = el('div', { class: 'lm-tool' });
  function rebuild() { const m2 = segsL('Mode', [{ label: 'Crossings', value: 'cross' }, { label: 'Bisector', value: 'bis' }], st.mode, v => { st.mode = v; save(); keepFocus(() => { buildControls(); draw(); }); });
    put(root, el('div', { class: 'lm-segbox' }, pre), el('div', { class: 'lm-segbox' }, m2), controls, pad, out, desc); buildControls(); draw(); }
  rebuild();
  return root;
}

// ---------------------------------------------------------------- L5: the proof bench
const FIGURES = {
  box: { label: 'The start box', pts: BOX_PTS, names: ['P', 'Q', 'R', 'S'] },
  // Corner names the venue map doesn't use (review N8): the venue's B, J, W and X stay the venue's.
  finish: { label: 'The finish zone', pts: FIN, names: ['Z₁', 'Z₂', 'Z₃', 'Z₄'] },
  pad1: { label: 'Pad 1', pts: PAD_SQ, names: ['G₁', 'G₂', 'G₃', 'G₄'] },
  pad2: { label: 'Pad 2', pts: PAD_RH, names: ['H₁', 'H₂', 'H₃', 'H₄'] },
  tri: { label: 'Triangle W1 W2 W3', pts: [W1, W2, W3], names: ['W1', 'W2', 'W3'] }
};
function facts(pts, names) {
  const n = pts.length, rows = [];
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], s = `${names[i]}${names[(i + 1) % n]}`, m = slopeBetween(a, b), d = distance(a, b);
    rows.push({ k: s, slope: slopeText(m), len: DT(d), pin: `slope ${s} = ${slopeText(m)}; ${s} = ${DT(d)} m` }); }
  if (n === 4) for (const [i, j] of [[0, 2], [1, 3]]) { const s = `${names[i]}${names[j]}`, M = midpoint(pts[i], pts[j]), d = distance(pts[i], pts[j]);
    rows.push({ k: `diagonal ${s}`, slope: `midpoint ${PT(M)}`, len: DT(d), pin: `diagonal ${s}: midpoint ${PT(M)}, length ${DT(d)} m` }); }
  return rows;
}
// Why a typed shape can't be named (review N5): the kit's quadProblem, in words.
export const PROBLEM_TEXT = { repeated: 'Two of those corners are the same point, so this isn’t a four-sided shape. Type four different corners.',
  collinear: 'Three of those corners lie on one straight line, so this isn’t a four-sided shape. Move a corner off the line.',
  crossed: 'Two of the sides cross each other: the corners aren’t in order round the shape. Type them in order, going round.' };
export function verdict(pts) {
  if (pts.length === 4 && quadProblem(pts)) return PROBLEM_TEXT[quadProblem(pts)];
  if (pts.length === 3) { const [a, b, c] = pts; return `${bySides(distance(a, b).value, distance(b, c).value, distance(c, a).value)}, ${byAnglesSq(dist2(a, b), dist2(b, c), dist2(c, a))}`; }
  const bySlope = classifyBySlopes(pts);
  return `slopes alone: ${bySlope === 'none' ? 'no parallel sides' : bySlope}; with lengths too: ${quadName(pts)}`;
}
const tests = pts => { const [a, b, c, d] = pts, sl = [slopeBetween(a, b), slopeBetween(b, c), slopeBetween(c, d), slopeBetween(d, a)], same = (u, v) => (u === null || v === null ? u === v : u.eq(v));
  const pairs = (same(sl[0], sl[2]) ? 1 : 0) + (same(sl[1], sl[3]) ? 1 : 0), perp = (u, v) => (u === null ? v !== null && v.zero : v === null ? u.zero : u.mul(v).eq(-1));
  const lens = [dist2(a, b), dist2(b, c), dist2(c, d), dist2(d, a)];
  return [['Parallel pairs (equal slopes)', String(pairs)], ['A right angle (slopes × = −1)', perp(sl[0], sl[1]) ? 'yes' : 'no'], ['All four sides equal', lens.every(v => v.eq(lens[0])) ? 'yes' : 'no'],
    ['Diagonals share a midpoint', eqPt(midpoint(a, c), midpoint(b, d)) ? 'yes' : 'no'], ['Diagonals equal', dist2(a, c).eq(dist2(b, d)) ? 'yes' : 'no'], ['Most exact name', quadName(pts), 'is-on']]; };
// The direction to put a corner's label: outward along the corner's angle bisector (screen-free, in map units).
function outward(pts, i) {
  const n = pts.length, p = pts[i].map(N), u = q => { const d = [N(q[0]) - p[0], N(q[1]) - p[1]], l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l]; };
  const a = u(pts[(i + n - 1) % n]), b = u(pts[(i + 1) % n]); let o = [-(a[0] + b[0]), -(a[1] + b[1])]; const l = Math.hypot(...o);
  if (l < 1e-6) o = [-a[1], a[0]]; else o = [o[0] / l, o[1] / l];
  return o;
}
export function proofBench(ctx) {
  const P = ctx.progress; let st = { fig: 'box', corner: 0, slid: false, pins: [], typed: '', ...(P.getData('bench', {}) || {}) };
  const save = () => P.setData('bench', st, true), pad = el('div', { class: 'lm-pad' }), out = el('div', { class: 'lm-live', 'aria-live': 'polite' }), desc = el('div'), pinsOut = el('div', { class: 'lm-live', 'aria-live': 'polite' }), clsOut = el('div', { class: 'lm-live', 'aria-live': 'polite' }), cornerBox = el('div', { class: 'lm-segbox' });
  const input = el('input', { type: 'text', class: 'lm-input', value: st.typed, placeholder: '(0, 0) (40, 0) (40, 30) (0, 30)', autocomplete: 'off' });
  function drawPins() { put(pinsOut, st.pins.length ? el('div', null, el('ol', { class: 'lm-pins' }, st.pins.map(p => el('li', { class: 'ls-p' }, voice(p)))), button('Clear the proof notes', () => { st.pins = []; save(); keepFocus(drawPins); }, 'ls-btn--quiet', { 'data-fk': 'clear-pins' }))
    : el('p', { class: 'ls-small' }, 'Pin facts from the table to build your proof notes.')); }
  function draw() {
    const Fg = FIGURES[st.fig], corner = Math.min(st.corner, Fg.pts.length - 1), shown = st.slid ? placeAtOrigin(Fg.pts, corner) : Fg.pts.map(p => p.map(F)), view = viewAround([...Fg.pts, ...shown, [0, 0]].map(p => p.map(N)), 30);
    put(pad, mapSvg({ view, base: false, width: 560, polys: [...(st.slid ? [{ pts: Fg.pts, cls: 'lm-ghost' }] : []), { pts: shown, cls: 'lm-shape' }], extra: shown.map((p, i) => ({ p, name: `${Fg.names[i]} ${PT(p)}`, out: outward(shown, i) })),
      arrow: st.slid ? [Fg.pts[corner], [0, 0]] : null, label: `${Fg.label}${st.slid ? `, slid so ${Fg.names[corner]} is at the origin (the original is drawn dashed, with the translation arrow)` : ''}.` }));
    const rows = facts(shown, Fg.names);
    put(out, table(['Side or diagonal', 'Slope (or midpoint)', 'Length (m)', 'Proof'], rows.map(r => [r.k, r.slope, r.len, button('Pin to proof', () => { st.pins = [...st.pins, r.pin].slice(-12); save(); drawPins(); }, 'ls-btn--quiet lm-pin', { 'data-fk': 'pin-' + r.k })]), `${Fg.label}: every value computed from the coordinates.`),
      el('p', { class: 'ls-small' }, el('b', null, 'Verdict: '), verdict(shown)));
    put(desc, description(`${Fg.label}: ${shown.map((p, i) => `${Fg.names[i]} ${PT(p)}`).join(', ')}. ${st.slid ? `It was slid by (${S(-N(Fg.pts[corner][0]))}, ${S(-N(Fg.pts[corner][1]))}), which keeps every length and slope.` : ''}`));
  }
  function drawCls() { const pts = parsePoints(st.typed); const why = pts.length === 4 && quadProblem(pts);
    put(clsOut, pts.length === 4 && !why ? tiles(tests(pts)) : el('p', { class: 'ls-small' }, why ? PROBLEM_TEXT[why] : st.typed ? 'Type exactly four corners, in order round the shape.' : 'Type four corners in order round the shape, like (0, 0) (40, 0) (40, 30) (0, 30).')); }
  function corners() { put(cornerBox, segsL('Corner to put at the origin', FIGURES[st.fig].names.map((n, i) => ({ label: n, value: i })), Math.min(st.corner, FIGURES[st.fig].pts.length - 1), v => { st.corner = v; save(); keepFocus(draw); })); }
  const fig = segsL('Figure', Object.entries(FIGURES).map(([k, v]) => ({ label: v.label, value: k })), st.fig, v => { st.fig = v; st.corner = 0; save(); keepFocus(() => { corners(); draw(); }); });
  const slide = toggle('Slide to origin', st.slid, () => { st.slid = !st.slid; slide.setAttribute('aria-pressed', String(st.slid)); save(); keepFocus(draw); });
  input.addEventListener('change', () => { st.typed = input.value; save(); keepFocus(drawCls); });
  const root = el('div', { class: 'lm-tool' }, el('div', { class: 'lm-segbox' }, fig), cornerBox, el('div', { class: 'lm-pickers' }, slide), pad, out, desc,
    el('h4', { class: 'ls-h3 lm-sub' }, 'Your proof notes'), pinsOut, el('h4', { class: 'ls-h3 lm-sub' }, 'The classifier'), field('Four corners, in order', input), clsOut);
  corners(); draw(); drawPins(); drawCls();
  return root;
}
export { FZ, MED, TOWER, LAP_LEN, R2 };

// Lesson kit: plotting ordered pairs on a grid (the ask.js 'points' type).
// The cursor snaps to a lattice (spec.snap, usually half a gridline), so a
// placed point is always an exact pair of numbers; the answer is checked
// against the lab's model numbers, never against pixels.
//
//   checkPoints(spec, placed) -> { correct, code, message }      pure, no DOM
//   pointsGrid(spec, { initial, onChange }) -> { node, get(), lock() }
//
// spec = { answer: [[x, y], …],            the model's points (order doesn't matter)
//          grid: { x: [x0, x1], y: [y0, y1], xStep, yStep,   gridlines (labelled ticks)
//                  snap: [sx, sy],                           the cursor's step (default: the gridlines)
//                  xLabel, yLabel, xUnit, yUnit, label },     axis titles, units for read-outs, an accessible name
//          traps: [{ points: [[x, y], …], code, message }] } a placed point equal to one of these names the mistake
//
// Pointer: tap the grid to place a point at the nearest lattice point, tap
// it again to remove it. Keyboard: the grid is one focusable control; the
// arrow keys move the cursor one snap step (Shift: one gridline), Enter or
// Space places or removes a point, Delete removes. Every move and every
// placed point is announced, and the placed points are also listed as text.

import { el, svg, put, button, id as uid } from './dom.js';

const fmt = v => String(Number(Number(v).toFixed(6))).replace('-', '−');
const pt = p => `(${fmt(p[0])}, ${fmt(p[1])})`;
export const pointsText = pts => (pts || []).map(pt).join('; ');
const snapOf = g => g.snap || [g.xStep, g.yStep];
const same = (a, b, s) => Math.abs(a[0] - b[0]) <= s[0] / 2 + 1e-9 && Math.abs(a[1] - b[1]) <= s[1] / 2 + 1e-9;

export function checkPoints(spec, placed) {
  const s = snapOf(spec.grid), ans = spec.answer, got = placed || [];
  if (!got.length) return { correct: false, code: 'empty', message: 'Place a point on the grid first.' };
  const hit = got.filter(p => ans.some(a => same(a, p, s)));
  const extra = got.filter(p => !ans.some(a => same(a, p, s)));
  const missing = ans.filter(a => !got.some(p => same(a, p, s)));
  if (!extra.length && !missing.length && got.length === ans.length) return { correct: true, code: 'correct', message: null };
  for (const t of spec.traps || []) if (extra.some(p => t.points.some(q => same(q, p, s)))) return { correct: false, code: t.code || 'wrong', message: t.message || null };
  const n = ans.length;
  if (extra.length === 1 && missing.length === 1) {
    const [p] = extra, [a] = missing;
    if (Math.abs(p[0] - a[0]) <= s[0] / 2 + 1e-9) return { correct: false, code: 'wrong', message: `${pt(p)} is the right distance across. Check how far up it goes.` };
    if (Math.abs(p[1] - a[1]) <= s[1] / 2 + 1e-9) return { correct: false, code: 'wrong', message: `${pt(p)} is at the right height. Check how far across it goes.` };
  }
  if (got.length < n && !extra.length) return { correct: false, code: 'missed', message: `${hit.length} of ${n} points are right. Place the rest.` };
  return { correct: false, code: 'wrong', message: n > 1 ? `${hit.length} of ${n} points are in the right place.` : null };
}

const W = 640, M = { l: 70, r: 18, t: 16, b: 50 };

export function pointsGrid(spec, o = {}) {
  const g = spec.grid, s = snapOf(g), [x0, x1] = g.x, [y0, y1] = g.y;
  const cols = (x1 - x0) / g.xStep, rows = (y1 - y0) / g.yStep;
  const pw = W - M.l - M.r, cell = pw / cols, ph = Math.max(160, Math.min(420, cell * rows)), H = ph + M.t + M.b;
  const X = x => M.l + (x - x0) / (x1 - x0) * pw, Y = y => M.t + ph - (y - y0) / (y1 - y0) * ph;
  const snapX = x => Math.min(x1, Math.max(x0, x0 + Math.round((x - x0) / s[0]) * s[0])), snapY = y => Math.min(y1, Math.max(y0, y0 + Math.round((y - y0) / s[1]) * s[1]));
  const tidy = v => Number(v.toFixed(6));
  let points = (o.initial || []).map(p => [p[0], p[1]]), cur = [tidy(snapX((x0 + x1) / 2)), tidy(snapY(y0))], locked = false;
  const helpId = uid('pgh'), live = el('p', { class: 'ls-small ls-pts-live', role: 'status', 'aria-live': 'polite' });
  const list = el('p', { class: 'ls-small ls-pts-list' });
  const box = el('div', { class: 'ls-pts-svg' });
  const unit = (v, u) => fmt(v) + (u ? ' ' + u : '');
  const where = p => `${unit(p[0], g.xUnit)} across, ${unit(p[1], g.yUnit)} up`;
  const at = p => points.findIndex(q => same(q, p, s));

  function draw() {
    const kids = [];
    for (let i = 0; i <= cols; i++) { const v = x0 + i * g.xStep; kids.push(svg('line', { x1: X(v), y1: M.t, x2: X(v), y2: M.t + ph, class: 'ls-pts-grid' }), svg('text', { x: X(v), y: M.t + ph + 18, class: 'ms-svg-small ms-mid' }, fmt(v))); }
    for (let j = 0; j <= rows; j++) { const v = y0 + j * g.yStep; kids.push(svg('line', { x1: M.l, y1: Y(v), x2: M.l + pw, y2: Y(v), class: 'ls-pts-grid' }), svg('text', { x: M.l - 8, y: Y(v) + 4, class: 'ms-svg-small ms-end' }, fmt(v))); }
    kids.push(svg('line', { x1: M.l, y1: M.t + ph, x2: M.l + pw, y2: M.t + ph, class: 'ms-axis' }), svg('line', { x1: M.l, y1: M.t, x2: M.l, y2: M.t + ph, class: 'ms-axis' }),
      svg('text', { x: M.l + pw / 2, y: H - 8, class: 'ms-svg-label ms-mid' }, g.xLabel || 'x'),
      svg('text', { x: 16, y: M.t + ph / 2, class: 'ms-svg-label ms-mid', transform: `rotate(-90 16 ${M.t + ph / 2})` }, g.yLabel || 'y'));
    if (!locked) kids.push(svg('path', { d: `M${X(cur[0])} ${M.t + ph} V${Y(cur[1])} H${M.l}`, class: 'ls-pts-guide' }),
      svg('circle', { cx: X(cur[0]), cy: Y(cur[1]), r: 11, class: 'ls-pts-cursor' }));
    points.forEach(p => kids.push(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 7, class: 'ls-pts-pt' })));
    const node = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-pts-plot', role: 'img', 'aria-label': g.label || 'Grid' }, kids);
    put(box, node);
    list.textContent = points.length ? `Your points (${points.length}): ${pointsText(points)}` : 'No points placed yet.';
  }
  const say = t => { live.textContent = t; };
  function toggle(p) {
    if (locked) return;
    const i = at(p);
    if (i >= 0) { points.splice(i, 1); say(`Removed ${pt(p)}. ${points.length} point${points.length === 1 ? '' : 's'} placed.`); }
    else { points.push([p[0], p[1]]); say(`Placed ${pt(p)}: ${where(p)}. ${points.length} point${points.length === 1 ? '' : 's'} placed.`); }
    draw(); if (o.onChange) o.onChange(points.slice());
  }
  const pad = el('div', { class: 'ls-pts', tabindex: '0', role: 'group', 'aria-label': (g.label || 'Grid') + ': plot points', 'aria-describedby': helpId,
    onkeydown: e => {
      if (locked) return;
      const k = e.key, big = e.shiftKey, dx = big ? g.xStep : s[0], dy = big ? g.yStep : s[1];
      const mv = { ArrowLeft: [-dx, 0], ArrowRight: [dx, 0], ArrowUp: [0, dy], ArrowDown: [0, -dy] }[k];
      if (mv) { e.preventDefault(); cur = [tidy(snapX(cur[0] + mv[0])), tidy(snapY(cur[1] + mv[1]))]; draw(); say(`Cursor ${pt(cur)}: ${where(cur)}${at(cur) >= 0 ? ' (a point is here)' : ''}.`); return; }
      if (k === 'Enter' || k === ' ') { e.preventDefault(); toggle(cur); return; }
      if ((k === 'Delete' || k === 'Backspace') && at(cur) >= 0) { e.preventDefault(); toggle(cur); }
    },
    onpointerdown: e => {
      if (locked) return;
      const svgEl = box.querySelector('svg'); if (!svgEl) return;
      const r = svgEl.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * H / r.height;
      if (px < M.l - 12 || px > M.l + pw + 12 || py < M.t - 12 || py > M.t + ph + 12) return;
      cur = [tidy(snapX(x0 + (px - M.l) / pw * (x1 - x0))), tidy(snapY(y0 + (M.t + ph - py) / ph * (y1 - y0)))];
      toggle(cur);
    } }, box);
  const clearBtn = button('Clear points', () => { if (locked) return; points = []; draw(); say('All points cleared.'); if (o.onChange) o.onChange([]); }, 'ls-btn--quiet');
  draw();
  const node = el('div', { class: 'ls-pts-wrap' }, pad,
    el('p', { class: 'ls-small', id: helpId }, `Tap the grid to place a point (tap it again to remove it). With a keyboard: arrow keys move the cursor ${fmt(s[0])}${g.xUnit ? ' ' + g.xUnit : ''} across or ${fmt(s[1])}${g.yUnit ? ' ' + g.yUnit : ''} up (Shift: one gridline), Enter places or removes a point.`),
    live, list, el('div', { class: 'ls-actions' }, clearBtn));
  return { node, get: () => points.map(p => [p[0], p[1]]), lock() { locked = true; clearBtn.disabled = true; pad.setAttribute('tabindex', '-1'); draw(); } };
}

// Lift Line: the interactives (spec B3). Each returns an element; every
// number shown is computed from the model (logic/model.js), never typed in,
// and the drawing never decides a result. Controls work by keyboard (arrow
// keys, radio groups, native sliders); charts come with a table. Settings are
// kept in the lab's progress (getData / setData) so the proposal sheet and
// the report can show what the student used.

import { el, svg, put, button, id as uid, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { SUMMIT, M0, LANDMARKS, TOWERS, CABLE_POINTS, SEGMENTS, KIND_MARKS, REAL_LIFTS, TABLE_SLOW, RIDE_TIMES, PROFILE, RUN_NOTE,
  quadrant, quadrantName, slopeBetween, slopeKind, gradePercent, tableRate, Frac, S, frac, D, pair, thousands } from '../logic/model.js';

const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table lift-table' }, caption ? el('caption', { class: 'ls-small' }, caption) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, c) : el('th', { scope: 'row' }, c)))))));
const tiles = items => el('div', { class: 'lift-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'lift-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'lift-tile-k' }, k), el('p', { class: 'lift-tile-v' }, v))));
export { table, tiles };

// ---------------------------------------------------------------- the mountain map (plan view)
const MW = 520, MH = 520, MP = 34, U = (MW - 2 * MP) / 12;
const mx = x => MP + (x + 6) * U, my = y => MP + (6 - y) * U;
function mapSvg(marks, cursor, label) {
  const kids = [svg('rect', { x: MP, y: MP, width: 12 * U, height: 12 * U, class: 'lift-map-snow' })];
  for (let i = -6; i <= 6; i++) kids.push(svg('line', { x1: mx(i), y1: my(-6), x2: mx(i), y2: my(6), class: 'lift-map-grid' }), svg('line', { x1: mx(-6), y1: my(i), x2: mx(6), y2: my(i), class: 'lift-map-grid' }));
  for (let i = -4; i <= 4; i += 2) if (i) kids.push(svg('text', { x: mx(i), y: my(0) + 16, class: 'lift-map-tick ms-mid' }, S(i)), svg('text', { x: mx(0) - 8, y: my(i) + 4, class: 'lift-map-tick ms-end' }, S(i)));
  kids.push(svg('line', { x1: mx(-6), y1: my(0), x2: mx(6), y2: my(0), class: 'lift-map-axis' }), svg('line', { x1: mx(0), y1: my(-6), x2: mx(0), y2: my(6), class: 'lift-map-axis' }),
    svg('text', { x: mx(6) - 4, y: my(0) - 8, class: 'lift-map-lab ms-end' }, 'x (east)'), svg('text', { x: mx(0) + 8, y: my(6) + 14, class: 'lift-map-lab' }, 'y (north)'));
  [['I', 3, 5.3], ['II', -3, 5.3], ['III', -3, -5.6], ['IV', 3, -5.6]].forEach(([n, x, y]) => kids.push(svg('text', { x: mx(x), y: my(y), class: 'lift-map-quad ms-mid' }, n)));
  const b = marks.find(m => m.id === 'bottom'), t = marks.find(m => m.id === 'top');
  if (b && t) kids.push(svg('line', { x1: mx(b.p[0]), y1: my(b.p[1]), x2: mx(t.p[0]), y2: my(t.p[1]), class: 'lift-map-lift' }));
  marks.forEach(m => kids.push(svg('circle', { cx: mx(m.p[0]), cy: my(m.p[1]), r: 7, class: 'lift-map-pt' }), svg('text', { x: mx(m.p[0]) + (m.p[0] > 3 ? -10 : 10), y: my(m.p[1]) - 10, class: 'lift-map-name' + (m.p[0] > 3 ? ' ms-end' : '') }, m.name)));
  if (cursor) kids.push(svg('circle', { cx: mx(cursor[0]), cy: my(cursor[1]), r: 12, class: 'lift-cursor' }));
  return svg('svg', { viewBox: `0 0 ${MW} ${MH}`, class: 'lift-map', role: 'img', 'aria-label': label }, kids);
}
const listText = marks => marks.map(m => m.name).join(', ');
// A static map for questions (names only: the coordinates are the question).
export function mapFigure(marks = LANDMARKS) {
  return el('figure', { class: 'lift-fig' }, mapSvg(marks, null, `Mountain map, 1 square = 100 m, origin at the base lodge. Landmarks: ${listText(marks)}. Use the map reader to hear each one’s position.`),
    el('figcaption', { class: 'ls-small' }, 'Mountain map (plan view, fictional). 1 square = 100 m; the base lodge is the origin.'));
}

// Move a cursor over the map and read its coordinates and quadrant.
export function mapReader(ctx) {
  const P = ctx.progress; let cur = P.getData('mapCursor', [0, 0]);
  const box = el('div', { class: 'lift-pad', tabindex: '0', role: 'group', 'aria-label': 'Mountain map reader. Arrow keys move the cursor one square.' });
  const out = el('div', { 'aria-live': 'polite' });
  const draw = () => {
    const here = LANDMARKS.find(m => m.p[0] === cur[0] && m.p[1] === cur[1]);
    put(box, mapSvg(LANDMARKS, cur, 'Mountain map with a cursor'));
    put(out, tiles([['Cursor', pair(cur)], ['Where', quadrantName(cur)], ['On the ground', `${S(cur[0] * 100)} m east, ${S(cur[1] * 100)} m north of the lodge`], ['Landmark', here ? here.name : 'none here']]));
  };
  const move = p => { cur = [Math.max(-6, Math.min(6, p[0])), Math.max(-6, Math.min(6, p[1]))]; P.setData('mapCursor', cur, true); draw(); };
  box.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); move([cur[0] + d[0], cur[1] + d[1]]); } });
  box.addEventListener('pointerdown', e => { const s = box.querySelector('svg').getBoundingClientRect(); move([Math.round(((e.clientX - s.left) * MW / s.width - MP) / U - 6), Math.round(6 - ((e.clientY - s.top) * MH / s.height - MP) / U)]); });
  draw();
  return el('div', null, el('div', { class: 'lift-presets' }, LANDMARKS.map(m => button(m.name, () => move(m.p), 'ls-btn--quiet'))), box, out,
    el('p', { class: 'ls-small' }, 'Tap the map or use the arrow keys (click the map first). The buttons jump to each landmark.'));
}

// The profile with two vertical scales: the same climb looks steeper or flatter.
export function profileReader(ctx) {
  const P = ctx.progress; let up = P.getData('profileScale', PROFILE.up), x = P.getData('profileX', 300);
  const box = el('div'), out = el('div', { 'aria-live': 'polite' });
  const draw = () => {
    const top = SUMMIT.base + 5 * up;   // always five squares tall, so the drawn steepness changes with the scale
    const p = plot({ x: [0, 600], y: [SUMMIT.base, top], xStep: PROFILE.across, yStep: up, xDigits: 0, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', label: `Lift profile, ${PROFILE.across} m per square across and ${up} m per square up`,
      series: [{ points: [[0, SUMMIT.base], [600, M0.top]], cls: 'lift-cable' }], guides: [{ x, y: Number(M0.E(x)) }], marks: [{ x, y: Number(M0.E(x)), cls: 'lift-chair', label: pair([x, Number(M0.E(x))]) }] });
    put(box, p.node);
    put(out, tiles([['Point', pair([x, Number(M0.E(x))])], ['Across', `${x} m = ${S(new Frac(x, PROFILE.across))} squares`], ['Up from 2,400 m', `${S(M0.E(x).sub(SUMMIT.base))} m = ${S(M0.E(x).sub(SUMMIT.base).div(up))} squares`], ['Slope (any scale)', frac(M0.m)]]));
  };
  const sl = slider({ label: 'Distance across', min: 0, max: 600, step: 60, value: x, unit: 'm', onInput: v => { x = v; P.setData('profileX', v, true); draw(); } });
  draw();
  return el('div', null, segs('Vertical scale', [{ label: '50 m per square up', value: 50 }, { label: '100 m per square up', value: 100 }], up, v => { up = v; P.setData('profileScale', v); draw(); }), sl.node, box, out,
    el('p', { class: 'ls-small' }, 'Switch the vertical scale: the slope stays ', frac(M0.m), ', but at 50 m per square the line is drawn twice as tall.'));
}

// ---------------------------------------------------------------- Lesson 2: the ground under the towers
export function groundView(ctx) {
  const P = ctx.progress; let show = P.getData('showGround', false);
  const box = el('div');
  const draw = () => {
    const p = plot({ x: [0, 600], y: [2400, 2650], xStep: 60, yStep: 50, xDigits: 0, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', label: show ? 'Tower tops on a straight line; the ground points under them zig-zag' : 'Tower tops on a straight line',
      series: [{ points: [[0, 2400], [600, M0.top]], cls: 'lift-cable' }, ...(show ? [{ points: [[0, 2400], ...TOWERS.map(t => [t.x, t.ground]), [600, M0.top]], cls: 'lift-ground' }] : [])],
      marks: [...TOWERS.map(t => ({ x: t.x, y: t.top, cls: 'lift-top', r: 5 })), ...(show ? TOWERS.map(t => ({ x: t.x, y: t.ground, cls: 'lift-gpt', r: 5 })) : [])] });
    TOWERS.forEach(t => show && p.node.append(svg('line', { x1: p.X(t.x), y1: p.Y(t.ground), x2: p.X(t.x), y2: p.Y(t.top), class: 'lift-tower' })));
    put(box, p.node, show ? table(['Tower', 'Across (m)', 'Top (m)', 'Height (m)', 'Ground (m)', 'Step up from the last (m)'], TOWERS.map((t, i) => [t.name, String(t.x), thousands(t.top), String(t.h), thousands(t.ground), i ? S(t.ground - TOWERS[i - 1].ground) : '—']), 'Ground = tower top − tower height (heights fictional)') : null);
  };
  draw();
  return el('div', null, segs('Show the ground', [{ label: 'Tower tops only', value: false }, { label: 'Show the ground', value: true }], show, v => { show = v; P.setData('showGround', v); draw(); }), box);
}

// ---------------------------------------------------------------- Lesson 3: the slope triangle
export const SLOPE_PRESETS = [['Terminals', 'B', 'T'], ['T2 → T7', 'T2', 'T7']];
export function slopeTriangle(ctx) {
  const P = ctx.progress; let pick = P.getData('slopePick', ['B', 'T']);
  const ptOf = id => CABLE_POINTS.find(c => c.id === id);
  const box = el('div'), out = el('div', { 'aria-live': 'polite' });
  const sel = i => { const s = el('select', { class: 'ls-input', id: uid('sp') }, CABLE_POINTS.map(c => el('option', { value: c.id }, `${c.name} ${pair(c.p)}`))); s.value = pick[i]; s.addEventListener('change', () => set(i === 0 ? [s.value, pick[1]] : [pick[0], s.value])); return s; };
  const selA = sel(0), selB = sel(1);
  function set(p) { pick = p; selA.value = p[0]; selB.value = p[1]; P.setData('slopePick', p, true); draw(); }
  function draw() {
    const a = ptOf(pick[0]).p, b = ptOf(pick[1]).p, m = slopeBetween(a, b);
    const pl = plot({ x: [0, 600], y: [2400, 2650], xStep: 60, yStep: 50, xDigits: 0, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', label: `Slope triangle from ${pair(a)} to ${pair(b)}`,
      series: [{ points: [[0, 2400], [600, M0.top]], cls: 'lift-cable' }, { points: [a, [b[0], a[1]], b], cls: 'lift-tri' }], marks: CABLE_POINTS.map(c => ({ x: c.p[0], y: c.p[1], r: pick.includes(c.id) ? 7 : 4, cls: pick.includes(c.id) ? 'lift-chair' : 'lift-top' })) });
    put(box, pl.node);
    put(out, m === null ? tiles([['Pick two different points', '—']]) : tiles([['Rise', `${S(b[1] - a[1])} m`], ['Run', `${S(b[0] - a[0])} m`], ['Slope (fraction)', frac(m)], ['Decimal', D(m, 4)], ['Percent grade', `${D(gradePercent(m), 1)} %`]]));
  }
  draw();
  return el('div', null, el('div', { class: 'lift-presets' }, SLOPE_PRESETS.map(([n, a, b]) => button(n, () => set([a, b]), 'ls-btn--quiet'))),
    el('div', { class: 'lift-two' }, el('label', { class: 'ls-field' }, 'First point', selA), el('label', { class: 'ls-field' }, 'Second point', selB)), box, out,
    el('p', { class: 'ls-small' }, 'Every pair of different points on the cable gives the same slope.'));
}

// Real lifts: climb per metre of cable (published figures, F1–F5), with a table.
export function realLiftChart() {
  const rows = [...REAL_LIFTS.map(l => ({ name: l.name, where: l.resort + ' · real installation (' + l.src + ')', v: l.perCable, real: true })), { name: 'Summit Express', where: 'Ptarmigan Ridge · fictional', v: M0.perCable, real: false }];
  const max = 0.45;
  return el('div', null,
    el('ul', { class: 'lift-bars', 'aria-hidden': 'true' }, rows.map(r => el('li', { class: r.real ? '' : 'is-ours' }, el('span', null, r.name), el('span', { class: 'lift-bar-track' }, el('span', { class: 'lift-bar', style: { width: (100 * Number(r.v) / max).toFixed(1) + '%' } })), el('b', null, D(r.v, 3))))),
    table(['Lift', 'Where', 'Climb per metre of cable'], rows.map(r => [r.name, r.where, D(r.v, 3)]), 'Climb per metre of cable = vertical rise ÷ inclined length. Real lifts: Doppelmayr Group Yearbook 2023.'));
}

// ---------------------------------------------------------------- Lesson 4: the sorting board
export function sortingBoard(ctx) {
  const P = ctx.progress, picks = P.getData('sort', {});
  return el('div', { class: 'lift-sort' }, SEGMENTS.map(s => {
    const res = el('p', { class: 'ls-small lift-sort-res', 'aria-live': 'polite' });
    const show = v => { const ok = v === s.kind; res.textContent = `${ok ? '✓ Yes' : '✗ Not quite'}: rise = ${thousands(s.p2[1])} − ${thousands(s.p1[1])} = ${S(s.rise)}, run = ${s.p2[0]} − ${s.p1[0]} = ${S(s.run)}, so ${s.run === 0 ? `${S(s.rise)} ÷ 0 is undefined` : `${S(s.rise)} ÷ ${s.run} = ${frac(s.m)}`}: ${KIND_MARKS[s.kind]} ${s.kind}.`; res.className = 'ls-small lift-sort-res ' + (ok ? 'is-ok' : 'is-no'); };
    const g = segs(`Slope of ${s.short}`, ['positive', 'negative', 'zero', 'undefined'].map(k => ({ label: KIND_MARKS[k] + ' ' + k, value: k })), picks[s.id] || null, v => { picks[s.id] = v; P.setData('sort', picks, true); show(v); });
    if (picks[s.id]) show(picks[s.id]);
    return el('div', { class: 'lift-sort-row' }, el('p', { class: 'lift-sort-h' }, el('b', null, s.id + '. ' + s.name), ` ${pair(s.p1)} → ${pair(s.p2)}`), g, res, s.id === 'B' ? el('p', { class: 'ls-small' }, RUN_NOTE) : null);
  }));
}
// The Ptarmigan Bowl run on its own profile (for sg-run), with the run note (B6, string 5).
export function runFigure() {
  const s = SEGMENTS.find(x => x.id === 'B');
  const p = plot({ x: [0, 750], y: [2400, 2650], xStep: 150, yStep: 50, xDigits: 0, xLabel: 'Horizontal distance from the top (m)', yLabel: 'Elevation (m)', label: `The Ptarmigan Bowl run, from ${pair(s.p1)} down to ${pair(s.p2)}`, series: [{ points: [s.p1, s.p2], cls: 'lift-run' }], marks: [{ x: s.p1[0], y: s.p1[1], label: 'top' }, { x: s.p2[0], y: s.p2[1], label: 'bottom' }] });
  return el('figure', { class: 'lift-fig' }, p.node, el('figcaption', { class: 'ls-small' }, 'The Ptarmigan Bowl run (fictional). ' + RUN_NOTE));
}

// ---------------------------------------------------------------- Lesson 5: the ride
export function rideSim(ctx) {
  const P = ctx.progress; let t = P.getData('rideT', 50), real = P.getData('realRide', false);
  const graphs = el('div', { class: 'lift-graphs' }), out = el('div', { 'aria-live': 'polite' }), tab = el('div'), scene = el('div');
  function draw() {
    const d = M0.d(t), E = M0.Et(t), x = M0.xt(t);
    const pr = plot({ x: [0, 600], y: [2400, 2650], xStep: 100, yStep: 50, xDigits: 0, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', label: `The chair at ${S(x)} m across, ${S(E)} m up`, series: [{ points: [[0, 2400], [600, M0.top]], cls: 'lift-cable' }], marks: [{ x: Number(x), y: Number(E), cls: 'lift-chair', r: 9, label: `t = ${t} s` }] });
    if (!reducedMotion()) pr.node.classList.add('lift-anim');
    put(scene, pr.node);
    put(out, tiles([['Time', `${t} s`], ['Along the cable, d = 5.2t', `${S(d)} m`], ['Metres climbed, h = 2t', `${S(M0.h(t))} m`], ['Elevation, E = 2400 + 2t', `${thousands(Number(E))} m`]]));
    const dt = plot({ x: [0, 125], y: [0, 650], xStep: 25, yStep: 130, xDigits: 0, xLabel: 't (s)', yLabel: 'd (m)', label: 'Distance along the cable against time: a straight line through (0, 0) with slope 5.2', series: [{ points: [[0, 0], [125, 650]], cls: 'lift-cable' }], marks: [{ x: t, y: Number(d), cls: 'lift-chair' }] });
    const et = plot({ x: [0, 125], y: [2400, 2650], xStep: 25, yStep: 50, xDigits: 0, xLabel: 't (s)', yLabel: 'E (m)', label: 'Elevation against time: a straight line from (0, 2400) with slope 2', series: [{ points: [[0, 2400], [125, M0.top]], cls: 'lift-cable' }], marks: [{ x: t, y: Number(E), cls: 'lift-chair' }] });
    put(graphs, el('figure', { class: 'lift-fig' }, dt.node, el('figcaption', { class: 'ls-small' }, 'd against t')), el('figure', { class: 'lift-fig' }, et.node, el('figcaption', { class: 'ls-small' }, 'E against t')));
    const rows = [...new Set([...RIDE_TIMES, t])].sort((a, b) => a - b);
    put(tab, table(['t (s)', 'd (m)', 'E (m)', 'change in d'], rows.map((r, i) => [String(r), S(M0.d(r)), thousands(Number(M0.Et(r))), i ? `+${S(M0.d(r).sub(M0.d(rows[i - 1])))} in ${r - rows[i - 1]} s` : '—']), 'The model’s ride, computed from d = 5.2t and E = 2400 + 2t'),
      real ? el('div', { class: 'lift-real' }, el('p', { class: 'ls-p' }, el('b', null, 'A real ride (fictional numbers): '), 'a chair slowing in the terminal.'),
        table(['t (s)', 'd (m)', 'change in d'], TABLE_SLOW.map((r, i) => [String(r[0]), String(r[1]), i ? `+${r[1] - TABLE_SLOW[i - 1][1]}` : '—']), 'Fictional slowdown table'),
        el('p', { class: 'ls-small' }, tableRate(TABLE_SLOW) ? 'Constant rate.' : 'The changes aren’t equal, so this table isn’t linear.')) : null);
  }
  const sl = slider({ label: 'Time on the lift', min: 0, max: 125, step: 5, value: t, unit: 's', onInput: v => { t = v; P.setData('rideT', v, true); draw(); } });
  draw();
  return el('div', null, el('div', { class: 'lift-presets' }, [0, 25, 50, 100, 125].map(v => button(`t = ${v} s`, () => { t = v; sl.set(v); P.setData('rideT', v, true); draw(); }, 'ls-btn--quiet'))), sl.node,
    segs('Ride model', [{ label: 'Constant speed (model)', value: false }, { label: 'Add a real-ride slowdown', value: true }], real, v => { real = v; P.setData('realRide', v); draw(); }), scene, out, graphs, tab);
}

// ---------------------------------------------------------------- Lesson 6: the capacity planner
export function capacityPlanner(ctx) {
  const P = ctx.progress; let mins = P.getData('capMins', 15);
  const out = el('div', { 'aria-live': 'polite' }), box = el('div');
  function draw() {
    const R = M0.R(mins), chairs = M0.chairsPerMinute.mul(mins);
    put(out, tiles([['Minutes', String(mins)], ['Riders, R = 40m', thousands(Number(R))], ['Chairs (every seat full)', thousands(Number(chairs))], ['k', `${S(M0.k)} riders per minute`]]));
    const p = plot({ x: [0, 60], y: [0, 2400], xStep: 10, yStep: 400, xDigits: 0, xLabel: 'Minutes (m)', yLabel: 'Riders (R)', label: 'Riders against minutes: a straight line through (0, 0) with slope 40', series: [{ points: [[0, 0], [60, 2400]], cls: 'lift-cable' }], marks: [{ x: 1, y: 40, cls: 'lift-top', label: '(1, 40)' }, { x: mins, y: Number(R), cls: 'lift-chair' }] });
    put(box, p.node);
  }
  const sl = slider({ label: 'Minutes', min: 0, max: 60, step: 1, value: mins, unit: 'min', onInput: v => { mins = v; P.setData('capMins', v, true); draw(); } });
  draw();
  return el('div', null, el('div', { class: 'lift-presets' }, [1, 5, 15, 60].map(v => button(`${v} min`, () => { mins = v; sl.set(v); P.setData('capMins', v, true); draw(); }, 'ls-btn--quiet'))), sl.node, out, box,
    el('h4', { class: 'ls-h3' }, 'Real lifts’ published capacities'),
    table(['Lift', 'Where', 'Persons per hour', 'Per minute (÷ 60)'], REAL_LIFTS.map(l => [l.name, l.resort + ' · real installation (' + l.src + ')', thousands(l.cap), D(new Frac(l.cap).div(60), 1)]), 'Published design capacities (Doppelmayr Group Yearbook 2023). These are data points, not claims about any lift line.'));
}

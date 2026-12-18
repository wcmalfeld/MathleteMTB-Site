// Soft Landings: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js) through the kit's kinematics and
// vector rules, never from the picture: positions are for drawing only, and
// no graded answer reads a drawn position. The art is the lab's own side-on
// line drawing of a fictional tabletop (no photos); the skier is a stick
// figure. Every drawing has a "+" arrow for the positive direction, a text
// description, and its values in words or a table; negative values are
// written with "−", never shown by colour alone, and the along-the-snow and
// into-the-snow arrows differ by line style and label. Controls work by
// keyboard (buttons, native sliders, text boxes, radio groups). Controls are
// built once and only the display redraws, so focus stays put. Nothing
// animates: every view is static, so reduced motion needs no special case.
// Settings are kept in the lab's progress (getData / setData) so the report
// can show which tools were used. Each tool states its model (B3).

import { el, svg, put, button } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { say } from '../logic/questions.js';
import { G, M, MASS, TAKEOFF_DEG, DECK, SLOPE_DEG, DROP, DT, DESIGN_EFH, LEGS_EFH, SLOPE_END, SPEEDS, RUNS, V_DECK_END, V_SLOPE_END, WEIGHT, SLED, BUMP, COM, CREW,
  MODEL_LINE, MODEL_NOTE, EFH_NOTE, groundY, run, momentum, ke, together, elastic, com, launch, position, N, R } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'sfl-notes' }, ts.map(t => el('p', { class: 'ls-small sfl-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small sfl-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table sfl-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
const details = (summary, ...kids) => el('details', { class: 'ms-explain sfl-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const readout = items => el('dl', { class: 'sfl-readout' }, items.map(([k, v]) => el('div', null, el('dt', null, voice(k)), el('dd', { class: 'ms-mono' }, voice(v)))));
const tool = (name, ...kids) => el('div', { class: 'sfl-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'sfl-live ls-sr', 'aria-live': 'polite' });
const S = x => N(x);                                     // numbers as shown: exact to 4 dp, else 3 s.f., with −
const signed = x => (x > 1e-12 ? '+' : '') + S(x);
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet sfl-preset');
const toggle = (label, on, onChange) => { const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(on); }, 'ls-btn--quiet sfl-toggle', { 'aria-pressed': String(!!on) }); return b; };
// A slider with a typed box beside it (both keep each other in step).
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input sfl-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const snap = v => Math.round(Math.min(o.max, Math.max(o.min, v)) / o.step) * o.step;
  box.addEventListener('change', () => { const v = +snap(Number(String(box.value).replace('−', '-'))).toFixed(4); if (isFinite(v)) { s.set(v); box.value = String(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'sfl-sliderbox' }, s.node, box), set: v => { s.set(v); box.value = String(v); } };
}
// An SVG arrow from (x1, y1) to (x2, y2) in screen units, with a drawn head.
function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'sfl-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
// A "+" direction arrow with its label.
const plusArrow = (x, y, dir = 'right', text = '+ across') => svg('g', { class: 'sfl-plus' },
  dir === 'right' ? arrow(x, y, x + 46, y, 'sfl-arrow--plus', 8) : dir === 'up' ? arrow(x, y, x, y - 40, 'sfl-arrow--plus', 8) : arrow(x, y, x - 46, y, 'sfl-arrow--plus', 8),
  svg('text', { x: dir === 'up' ? x + 8 : x, y: dir === 'up' ? y - 26 : y - 8, class: 'sfl-svg-small' }, text));
const view = (x0, x1, y0, y1, W, H, pad = 24) => { const sx = (W - 2 * pad) / (x1 - x0), sy = (H - 2 * pad) / (y1 - y0), s = Math.min(sx, sy); return { X: x => pad + (x - x0) * s, Y: y => H - pad - (y - y0) * s, s, W, H }; };
const ZONE = { deck: 'on the deck', slope: 'on the landing slope', flat: 'past the slope, on the flat' };

// ---------------------------------------------------------------- Tabletop 3 (side-on line art, metres; for drawing only)
// x across and y up from the kicker's lip (A5): the 20° kicker, the flat deck to the knuckle at 6 m, the 30° landing slope
// dropping 4 m to about 12.9 m, then the flat run-out with the crew's gear sled.
const KICK_X = -2.5, KICK_Y = KICK_X * Math.tan(TAKEOFF_DEG * Math.PI / 180), X_END = 17.5;
export function tabletopArt(o = {}) {
  const V = view(-4.5, X_END, -DROP - 0.8, 2.4, 760, 250, 18), X = V.X, Y = V.Y;
  const ground = [[-4.5, KICK_Y], [KICK_X, KICK_Y], [0, 0], [DECK, 0], [SLOPE_END, -DROP], [X_END, -DROP]];
  const kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'sfl-bg' }),
    svg('polygon', { points: [...ground, [X_END, -DROP - 0.8], [-4.5, -DROP - 0.8]].map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'sfl-snow' }),
    svg('polyline', { points: ground.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'sfl-ground' }),
    svg('text', { x: X(-1.4), y: Y(KICK_Y) + 16, class: 'sfl-svg-small sfl-mid' }, `kicker ${TAKEOFF_DEG}°`),
    svg('text', { x: X(0), y: Y(0) - 8, class: 'sfl-svg-small sfl-mid' }, 'lip'),
    svg('text', { x: X(DECK / 2), y: Y(0) + 16, class: 'sfl-svg-small sfl-mid' }, `deck ${DECK} m`),
    svg('text', { x: X(DECK) - 4, y: Y(0) + 16, class: 'sfl-svg-small sfl-end' }, 'knuckle'),   // below the deck, clear of the flight paths (review 2, N1)
    svg('text', { x: X((DECK + SLOPE_END) / 2) - 12, y: Y(-DROP / 2) + 16, class: 'sfl-svg-small sfl-end' }, `landing slope ${SLOPE_DEG}°`)];
  const runOutLabel = svg('text', { x: X(X_END) - 6, y: Y(-DROP) + 22, class: 'sfl-svg-small sfl-end' }, `run-out, ${DROP} m below the lip`);
  // the crew's gear sled on the run-out
  const sx = 15.6;
  kids.push(svg('rect', { x: X(sx), y: Y(-DROP + 0.45), width: X(sx + 1.3) - X(sx), height: Y(-DROP) - Y(-DROP + 0.45), rx: 3, class: 'sfl-sled' }), svg('text', { x: X(sx + 0.65), y: Y(-DROP + 0.45) - 5, class: 'sfl-svg-small sfl-mid' }, 'gear sled'));
  for (const r of o.runs || []) {
    const pts = []; for (let k = 0; k <= 40; k++) { const p = position(r.vx, r.vy, r.t * k / 40); pts.push(`${X(p.x)},${Y(p.y)}`); }
    kids.push(svg('polyline', { points: pts.join(' '), class: 'sfl-path' + (r.hi ? ' sfl-path--hi' : '') }), svg('circle', { cx: X(r.x), cy: Y(r.y), r: r.hi ? 6 : 4.5, class: 'sfl-touch' }));
    if (r.label) kids.push(svg('text', { x: X(r.x), y: Y(r.y) - 30, class: 'sfl-svg-label sfl-mid' }, r.label));   // higher above the touchdown: the steep incoming path is well left by then (review 2, N1)
  }
  if (o.arrows) kids.push(...o.arrows(X, Y));
  kids.push(runOutLabel);   // drawn after the arrows, so its halo stays readable where a touchdown arrow crosses it (review 2, N1)
  kids.push(plusArrow(V.W - 120, 26, 'right', '+ across'), plusArrow(V.W - 30, 66, 'up', '+ up'));
  const runsSaid = (o.runs || []).map(r => `${r.label || 'the run'} lands ${ZONE[r.zone]} at x = ${S(r.x)} m`).join('; ');
  return svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'sfl-draw sfl-draw--park', role: 'img', 'aria-label': say(o.label || `${CREW.jump} at ${CREW.park}, side on: a ${TAKEOFF_DEG}° kicker, a flat deck ${DECK} m long at lip height to the knuckle, a ${SLOPE_DEG}° landing slope dropping ${DROP} m, then the flat run-out with the crew’s gear sled. ${runsSaid ? 'Dashed paths: ' + runsSaid + '.' : ''} Positive is across (down the line) and up.`) }, kids);
}
export const THREE_RUNS = () => Object.entries(RUNS).map(([k, r]) => ({ ...r, label: 'Run ' + k }));
const runsTable = () => table(['Run', 'Takeoff', 'Lands', 'At x', 'Touchdown speed', 'v⊥', 'EFH'], Object.entries(RUNS).map(([k, r]) => [k, `${S(r.v0)} m/s`, ZONE[r.zone], `${S(r.x)} m`, `${S(r.speed)} m/s`, `${S(r.vPerp)} m/s`, `${S(r.efh)} m`]), 'The three test runs, from the model');

// ---------------------------------------------------------------- force–time traces (simulated; question figures and the landing bench)
const triPoints = (peak, t) => [[0, 0], [t / 2, peak], [t, 0]];
function ftPlot(points, o) {
  const top = o.yMax, spec = { x: [0, o.xMax], y: [0, top], xLabel: 'time t (s)', yLabel: 'force F (N)', series: [{ points, cls: 'sfl-l-f' }], polygons: [{ points, cls: 'sfl-p-area' }], hlines: o.avg ? [{ y: o.avg, cls: 'sfl-avg', label: o.avgLabel || `average ${S(R(o.avg, 0))} N` }] : [], label: o.label };
  return plot(spec).node;
}
const ftFig = (points, xMax, yMax, desc, rows) => el('figure', { class: 'sfl-fig' }, ftPlot(points, { xMax, yMax, label: desc }), description(desc + ' The trace is simulated from the model, not measured.'), details('Show the values as a table', table(['t (s)', 'F (N)'], rows.map(([t, f]) => [S(t), S(f)]), 'The trace’s corners; it’s straight between them')));
export const FIGS = {
  tri: () => ftFig(triPoints(1600, 0.25), 0.3, 1800, 'A force–time trace: a triangle rising from 0 to a 1600 N peak at 0.125 s and back to 0 at 0.25 s.', triPoints(1600, 0.25)),
  trap: () => { const pts = [[0, 0], [0.05, 2000], [0.15, 2000], [0.2, 0]]; return ftFig(pts, 0.25, 2200, 'A force–time trace: rising from 0 to 2000 N in 0.05 s, holding 2000 N for 0.10 s, then falling to 0 in 0.05 s (0.20 s in all).', pts); }
};

// ================================================================ Lesson 1: the momentum bench
function momentumArrow(p, deg) {
  const W = 520, H = 230, ox = 60, oy = 190, k = 380 / 1000, r = deg * Math.PI / 180, px = p * Math.cos(r), py = p * Math.sin(r), x2 = ox + px * k, y2 = oy - py * k;
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sfl-draw sfl-draw--vec', role: 'img', 'aria-label': say(`The momentum arrow: ${S(p)} kg·m/s at ${deg}° above horizontal, with dashed legs ${S(px)} across and ${S(py)} up.`) },
    svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sfl-bg' }), svg('line', { x1: ox - 20, y1: oy, x2: W - 20, y2: oy, class: 'sfl-axis' }), svg('line', { x1: ox, y1: oy + 20, x2: ox, y2: 16, class: 'sfl-axis' }),
    svg('line', { x1: ox, y1: oy, x2: x2, y2: oy, class: 'sfl-leg' }), svg('line', { x1: x2, y1: oy, x2: x2, y2: y2, class: 'sfl-leg' }), arrow(ox, oy, x2, y2, 'sfl-arrow--p'),
    svg('text', { x: (ox + x2) / 2, y: oy + 16, class: 'sfl-svg-small sfl-mid' }, `across ${S(px)}`), svg('text', { x: x2 + 6, y: (oy + y2) / 2, class: 'sfl-svg-small' }, `up ${S(py)}`),
    svg('text', { x: (ox + x2) / 2 - 10, y: (oy + y2) / 2 - 10, class: 'sfl-svg-label sfl-end' }, `p = ${S(p)} kg·m/s`), plusArrow(W - 110, 30, 'right'), plusArrow(W - 30, 80, 'up', '+ up'));
}
// Horizontal bars, each scaled within its own group (momentum, energy).
function bars(groups, label) {
  const rows = groups.reduce((n, g) => n + g.items.length, 0), W = 640, rowH = 30, H = 20 + rows * rowH + groups.length * 22, x0 = 150, wMax = W - x0 - 150;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sfl-bg' })];
  let y = 18;
  for (const g of groups) {
    kids.push(svg('text', { x: 10, y: y + 4, class: 'sfl-svg-label' }, g.title)); y += 12;
    const max = Math.max(...g.items.map(i => Math.abs(i.value)), 1e-9);
    for (const it of g.items) {
      const w = Math.abs(it.value) / max * wMax;
      kids.push(svg('text', { x: x0 - 8, y: y + 17, class: 'sfl-svg-small sfl-end' }, it.name), svg('rect', { x: x0, y: y + 4, width: Math.max(w, 1), height: 18, class: 'sfl-bar' + (it.cls ? ' ' + it.cls : '') }),
        svg('text', { x: x0 + w + 6, y: y + 17, class: 'sfl-svg-small' }, it.text));
      y += rowH;
    }
    y += 10;
  }
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sfl-draw sfl-draw--bars', role: 'img', 'aria-label': say(label || groups.map(g => g.title + ': ' + g.items.map(i => `${i.name} ${i.text}`).join(', ')).join('. ')) }, kids);
}
export function momentumBench(ctx) {
  const st = recall(ctx, 'momentum', { v: 10, m: M, compare: false });
  const out = el('div', { class: 'sfl-view' }), msg = live();
  let V, mSeg;
  function draw() {
    const p = momentum(st.m, st.v), K = ke(st.m, st.v), other = st.m === M ? 50 : M, vo = p / other;
    const items = [{ name: `${st.m} kg at ${S(st.v)} m/s`, value: p, text: `${S(p)} kg·m/s` }], kitems = [{ name: `${st.m} kg at ${S(st.v)} m/s`, value: K, text: `${S(K)} J` }];
    if (st.compare) { items.push({ name: `${other} kg at ${S(vo)} m/s`, value: p, text: `${S(p)} kg·m/s (the same)`, cls: 'sfl-bar--alt' }); kitems.push({ name: `${other} kg at ${S(vo)} m/s`, value: ke(other, vo), text: `${S(ke(other, vo))} J`, cls: 'sfl-bar--alt' }); }
    items.push({ name: `double: ${S(2 * st.v)} m/s`, value: 2 * p, text: `${S(2 * p)} kg·m/s (× 2)`, cls: 'sfl-bar--ghost' }); kitems.push({ name: `double: ${S(2 * st.v)} m/s`, value: 4 * K, text: `${S(4 * K)} J (× 4)`, cls: 'sfl-bar--ghost' });
    const r = TAKEOFF_DEG * Math.PI / 180;
    put(out, momentumArrow(p, TAKEOFF_DEG), readout([['Momentum p = mv', `${st.m} × ${S(st.v)} = ${S(p)} kg·m/s`], ['Across p cos 20°', `${S(p * Math.cos(r))} kg·m/s`], ['Up p sin 20°', `${S(p * Math.sin(r))} kg·m/s`], ['Kinetic energy ½mv²', `${S(K)} J`]]),
      bars([{ title: 'Momentum', items }, { title: 'Kinetic energy', items: kitems }]),
      st.compare ? el('p', { class: 'ls-small' }, voice(`Same momentum, ${S(p)} kg·m/s: the ${other < st.m ? 'lighter, faster' : 'heavier, slower'} skier has ${S(ke(other, vo))} J against ${S(K)} J.`)) : null);
    msg.textContent = say(`${st.m} kg at ${S(st.v)} m/s: momentum ${S(p)} kg·m/s, kinetic energy ${S(K)} J.`);
    remember(ctx, 'momentum', st);
  }
  V = sliderBox({ label: 'Takeoff speed', min: 7, max: 13, step: 0.5, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  mSeg = segs('Mass (with skis and boots)', [{ label: `${M} kg (the test skier)`, value: M }, { label: '50 kg', value: 50 }], st.m, v => { st.m = v; draw(); });
  const cmp = toggle('Compare a skier with the same momentum', st.compare, on => { st.compare = on; draw(); });
  const set = (v, m, c) => { st.v = v; st.m = m; st.compare = c; V.set(v); mSeg.querySelectorAll('[role=radio]').forEach((b, i) => b.setAttribute('aria-checked', String((i === 0) === (m === M)))); cmp.setAttribute('aria-pressed', String(c)); draw(); };
  const node = tool('Momentum bench', el('div', { class: 'sfl-ctl-row' }, preset(`10.0 m/s, ${M} kg`, () => set(10, M, false)), preset(`8.0 m/s at ${M} kg vs 12 m/s at 50 kg`, () => set(8, M, true))),
    el('div', { class: 'sfl-ctl-grid' }, V.node, el('div', { class: 'sfl-field' }, mSeg, cmp)), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 2: the landing bench
function efhBar(efh) {
  const W = 640, H = 120, x0 = 20, max = Math.max(5, Math.ceil(efh * 1.1)), X = h => x0 + h / max * (W - 2 * x0);
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sfl-bg' }), svg('rect', { x: X(0), y: 58, width: Math.max(1, X(efh) - X(0)), height: 24, class: 'sfl-bar' }),
    svg('text', { x: Math.min(X(efh) + 6, W - 150), y: 75, class: 'sfl-svg-label' }, `EFH ${S(efh)} m`)];
  for (let h = 0; h <= max; h++) kids.push(svg('line', { x1: X(h), y1: 86, x2: X(h), y2: 92, class: 'sfl-tick' }), svg('text', { x: X(h), y: 106, class: 'sfl-svg-small sfl-mid' }, `${h} m`));
  kids.push(svg('line', { x1: X(DESIGN_EFH), y1: 20, x2: X(DESIGN_EFH), y2: 92, class: 'sfl-ref' }), svg('text', { x: X(DESIGN_EFH) + 4, y: 18, class: 'sfl-svg-small' }, `${S(DESIGN_EFH)} m: a research jump’s design EFH (F4)`),
    svg('line', { x1: X(LEGS_EFH), y1: 36, x2: X(LEGS_EFH), y2: 92, class: 'sfl-ref sfl-ref--dot' }), svg('text', { x: X(LEGS_EFH) + 4, y: 46, class: 'sfl-svg-small' }, `${S(LEGS_EFH)} m: a figure researchers cite (F9)`));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sfl-draw sfl-draw--bars', role: 'img', 'aria-label': say(`Equivalent fall height: ${S(efh)} m, on a scale to ${max} m. A dashed line marks ${S(DESIGN_EFH)} m, a research jump’s design value (F4); a dotted line marks ${S(LEGS_EFH)} m, a figure researchers cite (F9).`) }, kids);
}
export function landingBench(ctx) {
  const st = recall(ctx, 'landing', { v: SPEEDS.B, dt: DT });
  const out = el('div', { class: 'sfl-view' }), msg = live();
  let V, T;
  function draw() {
    const r = run(st.v), a = r.surface * Math.PI / 180, k = 5.5;
    const along = { x: Math.cos(a), y: -Math.sin(a) }, into = { x: -Math.sin(a), y: -Math.cos(a) };
    const arrows = (X, Y) => { const x = X(r.x), y = Y(r.y), aEnd = [x + along.x * r.vPar * k, y - along.y * r.vPar * k], iEnd = [x + into.x * r.vPerp * k, y - into.y * r.vPerp * k];
      const ox = Math.sin(a) * 7, oy = -Math.cos(a) * 7;   // the along arrow sits just above the snow, so the surface line doesn't hide it (N4)
      return [arrow(x + ox, y + oy, aEnd[0] + ox, aEnd[1] + oy, 'sfl-arrow--along'), svg('text', { x: (x + aEnd[0]) / 2 + Math.sin(a) * 34 + 4, y: (y + aEnd[1]) / 2 - Math.cos(a) * 34, class: 'sfl-svg-small' }, `along ${S(r.vPar)} m/s (rides on)`),
        arrow(x, y, iEnd[0], iEnd[1], 'sfl-arrow--into'), svg('text', { x: iEnd[0] - 6, y: iEnd[1] + 14, class: 'sfl-svg-small sfl-end' }, `into the snow ${S(r.vPerp)} m/s (stopped)`)]; };
    const Fnet = r.J / st.dt, peak = 2 * Fnet, yMax = 2 * r.J / 0.1 * 1.08;
    const ftDesc = `A simulated force–time triangle lasting ${S(st.dt)} s. Its area is the impulse, M × v⊥, and the dashed line marks its average force (the area ÷ the time). A longer time gives a lower, wider triangle with the same area.`;
    put(out, tabletopArt({ runs: [{ ...r, hi: true, label: `${S(st.v)} m/s` }], arrows, label: `${CREW.jump}, side on, with a takeoff at ${S(st.v)} m/s: it lands ${ZONE[r.zone]} at x = ${S(r.x)} m, at ${S(r.speed)} m/s, ${S(r.below)}° below horizontal. A dashed arrow along the snow shows the ${S(r.vPar)} m/s that rides on; a solid arrow into the snow shows the ${S(r.vPerp)} m/s that is stopped.` }),
      readout([['Lands', `${ZONE[r.zone]}, x = ${S(r.x)} m`], ['Touchdown', `${S(r.speed)} m/s, ${S(r.below)}° below horizontal`], ['Into the snow v⊥', `${S(r.vPerp)} m/s`], ['Equivalent fall height v⊥²/2g', `${S(r.efh)} m`]]),
      efhBar(r.efh), notes(EFH_NOTE),
      el('p', { class: 'ls-small' }, voice(`The model’s zones: the deck below about ${S(V_DECK_END)} m/s, the landing slope from there to about ${S(V_SLOPE_END)} m/s, the flat above that.`)),
      el('figure', { class: 'sfl-fig' }, ftPlot(triPoints(peak, st.dt), { xMax: 0.45, yMax, avg: Fnet, avgLabel: 'average force (area ÷ time)', label: ftDesc }), description(ftDesc),
        details('Show the values as a table', table(['t (s)', 'F (N)'], triPoints(peak, st.dt).map(([t, f]) => [S(t), S(f)]), 'The triangle’s corners'))));
    msg.textContent = say(`${S(st.v)} m/s: lands ${ZONE[r.zone]}; v⊥ ${S(r.vPerp)} m/s; EFH ${S(r.efh)} m; impact time ${S(st.dt)} s.`);
    remember(ctx, 'landing', st);
  }
  V = sliderBox({ label: 'Takeoff speed', min: 7, max: 13, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  T = slider({ label: 'Impact time (simplified)', min: 0.1, max: 0.4, step: 0.05, value: st.dt, unit: 's', onInput: v => { st.dt = v; draw(); } });
  const go = v => { st.v = v; V.set(v); draw(); };
  const node = tool('Landing bench', el('div', { class: 'sfl-ctl-row' }, ...Object.entries(SPEEDS).map(([k, v]) => preset(`Run ${k} (${S(v)} m/s)`, () => go(v)))),
    el('div', { class: 'sfl-ctl-grid' }, V.node, T.node), out, msg, modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}

// ================================================================ Lesson 3: the bump table
const skierGlyph = (x, y, cls) => svg('g', { class: 'sfl-skier ' + (cls || '') }, svg('circle', { cx: x, cy: y - 34, r: 5 }), svg('line', { x1: x, y1: y - 29, x2: x - 3, y2: y - 12 }), svg('line', { x1: x - 3, y1: y - 12, x2: x - 8, y2: y - 2 }), svg('line', { x1: x - 3, y1: y - 12, x2: x + 4, y2: y - 2 }), svg('line', { x1: x - 18, y1: y, x2: x + 16, y2: y, class: 'sfl-ski' }));
const sledGlyph = (x, y) => svg('rect', { x: x - 22, y: y - 20, width: 44, height: 18, rx: 4, class: 'sfl-sled' });
function bumpStrip(B) {
  const W = 640, H = 220, rows = [['Before', 80, B.before], ['After', 180, B.after]], maxP = Math.max(...[...B.before, ...B.after].map(o => Math.abs(o.p)), 1e-9), k = 110 / maxP;
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sfl-bg' })];
  for (const [name, y, objs] of rows) {
    kids.push(svg('line', { x1: 10, y1: y, x2: W - 10, y2: y, class: 'sfl-track' }), svg('text', { x: 12, y: y - 52, class: 'sfl-svg-label' }, name));
    // two objects close together: their labels split left and right of the gap, so they don't overlap
    const close = objs.length === 2 && Math.abs(objs[0].x - objs[1].x) < 140, mid = close ? (objs[0].x + objs[1].x) / 2 : 0;
    for (const [i, o] of objs.entries()) {
      kids.push(o.kind === 'skier' ? skierGlyph(o.x, y) : sledGlyph(o.x, y));
      if (Math.abs(o.p) > 1e-9) kids.push(arrow(o.x, y - 46 - (close ? i * 8 : 0), o.x + o.p * k, y - 46 - (close ? i * 8 : 0), 'sfl-arrow--p'));
      const left = close && (o.x < objs[1 - i].x || (o.x === objs[1 - i].x && i === 0));
      kids.push(svg('text', { x: close ? mid + (left ? -6 : 6) : o.x, y: y + 16, class: 'sfl-svg-small ' + (close ? (left ? 'sfl-end' : '') : 'sfl-mid') }, `${o.name}: ${signed(o.v)} m/s`));
    }
    const cx = objs.reduce((s, o) => s + o.m * o.x, 0) / objs.reduce((s, o) => s + o.m, 0);
    kids.push(svg('circle', { cx, cy: y + 26, r: 5, class: 'sfl-com' }), svg('text', { x: cx + 8, y: y + 30, class: 'sfl-svg-small' }, 'center of mass'));
  }
  kids.push(plusArrow(W - 80, 22, 'right', '+ forward'));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sfl-draw sfl-draw--strip', role: 'img', 'aria-label': say(`Before and after the bump, side on. ${rows.map(([n, , objs]) => n + ': ' + objs.map(o => `${o.name} ${signed(o.v)} m/s, momentum ${signed(o.p)} kg·m/s`).join('; ')).join('. ')}. Arrows show each momentum; a dot marks the center of mass. Positive is forward.`) }, kids);
}
function topView(m1, v1, m2, v2n) {
  const W = 460, H = 300, ox = 150, oy = 240, p1 = m1 * v1, p2 = m2 * v2n, maxP = Math.max(p1, p2, Math.hypot(p1, p2), 1e-9), k = 190 / maxP, x2 = ox + p1 * k, y2 = oy - p2 * k;
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sfl-draw sfl-draw--vec', role: 'img', 'aria-label': say(`Seen from above: the skier’s momentum ${S(p1)} kg·m/s east and the sled’s ${S(p2)} kg·m/s north, tip to tail. Together after the bump: ${S(Math.hypot(p1, p2))} kg·m/s, the same total, pointing between them.`) },
    svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sfl-bg' }), arrow(ox, oy, x2, oy, 'sfl-arrow--p'), svg('text', { x: (ox + x2) / 2, y: oy + 18, class: 'sfl-svg-small sfl-mid' }, `skier ${S(p1)} east`),
    p2 > 1e-9 ? arrow(x2, oy, x2, y2, 'sfl-arrow--p') : svg('g'), p2 > 1e-9 ? svg('text', { x: x2 + 6, y: (oy + y2) / 2, class: 'sfl-svg-small' }, `sled ${S(p2)} north`) : svg('g'),
    arrow(ox, oy, x2, y2, 'sfl-arrow--sum'), svg('text', { x: (ox + x2) / 2 - 8, y: (oy + y2) / 2 - 8, class: 'sfl-svg-label sfl-end' }, `together ${S(Math.hypot(p1, p2))} kg·m/s`),
    plusArrow(W - 110, H - 16, 'right', '+ east'), plusArrow(W - 26, H - 20, 'up', '+ north'));
}
export function bumpTable(ctx) {
  const st = recall(ctx, 'bump', { m1: M, m2: SLED, v: BUMP.v, kind: 'sticky', dim: '1d', north: BUMP.north });
  const out = el('div', { class: 'sfl-view' }), msg = live();
  const C = {};
  function result() {
    const { m1, m2, v } = st;
    if (st.dim === '2d') {
      const vx = m1 * v / (m1 + m2), vy = m2 * st.north / (m1 + m2);
      return { two: true, vx, vy, speed: Math.hypot(vx, vy), deg: Math.atan2(vy, vx) * 180 / Math.PI, keBefore: ke(m1, v) + ke(m2, st.north), keAfter: ke(m1 + m2, Math.hypot(vx, vy)), vcm: [vx, vy] };
    }
    if (st.kind === 'push') { const v1 = -(m2 * v) / m1; return { before: [[0, 0], [0, 0]], after: [v1, v], keBefore: 0, keAfter: ke(m1, v1) + ke(m2, v), pBefore: 0, pAfter: 0 }; }
    const after = st.kind === 'sticky' ? [together(m1, v, m2), together(m1, v, m2)] : (e => [e.v1, e.v2])(elastic(m1, v, m2));
    return { after, keBefore: ke(m1, v), keAfter: ke(m1, after[0]) + ke(m2, after[1]), pBefore: m1 * v, pAfter: m1 * after[0] + m2 * after[1] };
  }
  function draw() {
    const { m1, m2, v } = st, R0 = result(), vcm = R0.two ? null : (m1 * (st.kind === 'push' ? 0 : v)) / (m1 + m2);
    let pic, info;
    if (R0.two) {
      pic = topView(m1, v, m2, st.north);
      info = [['East momentum', `${S(m1 * v)} kg·m/s before and after`], ['North momentum', `${S(m2 * st.north)} kg·m/s before and after`], ['Together after', `(${S(R0.vx)}, ${S(R0.vy)}) m/s: ${S(R0.speed)} m/s at ${S(R0.deg)}° north of east`],
        ['Kinetic energy', `${S(R0.keBefore)} J before, ${S(R0.keAfter)} J after (${S(R0.keBefore - R0.keAfter)} J lost)`], ['Center of mass velocity', `(${S(R0.vx)}, ${S(R0.vy)}) m/s, before and after`]];
    } else {
      const push = st.kind === 'push', before = push ? [{ kind: 'skier', name: `skier ${m1} kg`, m: m1, v: 0, p: 0, x: 280 }, { kind: 'sled', name: `sled ${m2} kg`, m: m2, v: 0, p: 0, x: 340 }]
        : [{ kind: 'skier', name: `skier ${m1} kg`, m: m1, v, p: m1 * v, x: 130 }, { kind: 'sled', name: `sled ${m2} kg`, m: m2, v: 0, p: 0, x: 380 }];
      const [a1, a2] = R0.after, after = push ? [{ kind: 'skier', name: 'skier', m: m1, v: a1, p: m1 * a1, x: 200 }, { kind: 'sled', name: 'sled', m: m2, v: a2, p: m2 * a2, x: 430 }]
        : st.kind === 'sticky' ? [{ kind: 'skier', name: 'skier', m: m1, v: a1, p: m1 * a1, x: 400 }, { kind: 'sled', name: 'sled', m: m2, v: a2, p: m2 * a2, x: 450 }]
          : [{ kind: 'skier', name: 'skier', m: m1, v: a1, p: m1 * a1, x: 330 }, { kind: 'sled', name: 'sled', m: m2, v: a2, p: m2 * a2, x: 500 }];
      pic = el('div', null, bumpStrip({ before, after }), bars([{ title: 'Total momentum', items: [{ name: 'before', value: R0.pBefore, text: `${S(R0.pBefore)} kg·m/s` }, { name: 'after', value: R0.pAfter, text: `${S(R0.pAfter)} kg·m/s` }] },
        { title: 'Total kinetic energy', items: [{ name: 'before', value: R0.keBefore, text: `${S(R0.keBefore)} J` }, { name: 'after', value: R0.keAfter, text: `${S(R0.keAfter)} J`, cls: 'sfl-bar--alt' }] }]));
      info = [['Skier after', `${signed(a1)} m/s`], ['Sled after', `${signed(a2)} m/s`], ['Total momentum', push ? `0 before; ${signed(m1 * a1)} + ${signed(m2 * a2)} = 0 after` : `${S(R0.pBefore)} kg·m/s before and after`],
        ['Kinetic energy', push ? `0 before, ${S(R0.keAfter)} J after (from the skier’s push)` : `${S(R0.keBefore)} J before, ${S(R0.keAfter)} J after (${S(R0.keBefore - R0.keAfter)} J lost)`], ['Center of mass velocity', `${signed(vcm)} m/s, before and after`]];
    }
    put(out, pic, readout(info), st.kind === 'springy' && !R0.two ? el('p', { class: 'ls-small' }, 'The springy bumper is idealized as perfectly elastic: no kinetic energy lost. A real bumper loses a little.') : null,
      R0.two ? el('p', { class: 'ls-small' }, 'In 2-D the table shows the bump where they move off together.') : null);
    msg.textContent = say(info.map(([k2, v2]) => k2 + ': ' + v2).join('. '));
    remember(ctx, 'bump', st);
  }
  C.m1 = slider({ label: 'Skier mass', min: 50, max: 90, step: 5, value: st.m1, unit: 'kg', onInput: v => { st.m1 = v; draw(); } });
  C.m2 = slider({ label: 'Sled mass', min: 10, max: 30, step: 5, value: st.m2, unit: 'kg', onInput: v => { st.m2 = v; draw(); } });
  C.v = slider({ label: 'Speed (skier; the sled’s in a push-off)', min: 1, max: 4, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  C.n = slider({ label: 'Sled sliding north (2-D)', min: 0, max: 3, step: 0.5, value: st.north, unit: 'm/s', onInput: v => { st.north = v; draw(); } });
  const mark = (box, val) => box.querySelectorAll('[role=radio]').forEach((b, i, all) => b.setAttribute('aria-checked', String(b.dataset.v === String(val))));
  const kindSeg = segs('The bump', [{ label: 'Sticky', value: 'sticky' }, { label: 'Springy', value: 'springy' }, { label: 'Push-off', value: 'push' }], st.kind, v => { st.kind = v; if (v !== 'sticky') { st.dim = '1d'; markDim(); } draw(); });
  const dimSeg = segs('Dimensions', [{ label: '1-D (a line)', value: '1d' }, { label: '2-D (from above)', value: '2d' }], st.dim, v => { st.dim = v; if (v === '2d') { st.kind = 'sticky'; markKind(); } draw(); });
  kindSeg.querySelectorAll('[role=radio]').forEach((b, i) => { b.dataset.v = ['sticky', 'springy', 'push'][i]; });
  dimSeg.querySelectorAll('[role=radio]').forEach((b, i) => { b.dataset.v = ['1d', '2d'][i]; });
  const markKind = () => mark(kindSeg, st.kind), markDim = () => mark(dimSeg, st.dim);
  const set = o => { Object.assign(st, o); C.m1.set(st.m1); C.m2.set(st.m2); C.v.set(st.v); C.n.set(st.north); markKind(); markDim(); draw(); };
  const node = tool('Bump table', el('div', { class: 'sfl-ctl-row' },
    preset(`Sticky bump (${M}, ${SLED}, ${S(BUMP.v)} m/s)`, () => set({ m1: M, m2: SLED, v: BUMP.v, kind: 'sticky', dim: '1d' })), preset('Springy bump', () => set({ m1: M, m2: SLED, v: BUMP.v, kind: 'springy', dim: '1d' })),
    preset(`Push-off (sled ${S(BUMP.push)} m/s)`, () => set({ m1: M, m2: SLED, v: BUMP.push, kind: 'push', dim: '1d' })), preset('2-D bump', () => set({ m1: M, m2: SLED, v: BUMP.v, kind: 'sticky', dim: '2d', north: BUMP.north }))),
    el('div', { class: 'sfl-ctl-row' }, kindSeg, dimSeg), el('div', { class: 'sfl-ctl-grid' }, C.m1.node, C.m2.node, C.v.node, C.n.node), out, msg, modelLine());
  draw();
  return node;
}

// ================================================================ Lesson 4: the spin strobe and the balance beam
const MOVES = { straight: 'Straight air', spin: '360', grab: 'Grab' };
const ALL_MOVES = Object.keys(MOVES);   // B3: every trace stays drawn from the start (review 2, N2)
// A stick figure about its center of mass (cx, cy), tilted by ang degrees; fold (0–1) pulls the skis up and the body
// down a little. turn (degrees) is a spin about the vertical axis, the way a skier's 360 goes: seen side on, the figure
// stays upright, the skis shorten to end-on and back, and a nose mark shows which way the skier faces (I2).
function figure(cx, cy, ang, fold, turn = 0) {
  const up = 16 - 4 * fold, down = 12 - 9 * fold, r = ang * Math.PI / 180, rot = (dx, dy) => [cx + dx * Math.cos(r) - dy * Math.sin(r), cy + dx * Math.sin(r) + dy * Math.cos(r)];
  const t = turn * Math.PI / 180, half = Math.max(2, 14 * Math.abs(Math.cos(t)));
  const head = rot(0, -up - 5), hip = rot(0, 2 * fold), feet = rot(0, down), skiA = rot(-half, down), skiB = rot(half, down);
  const kids = [svg('circle', { cx: head[0], cy: head[1], r: 4 }), svg('line', { x1: head[0], y1: head[1], x2: hip[0], y2: hip[1] }), svg('line', { x1: hip[0], y1: hip[1], x2: feet[0], y2: feet[1] }), svg('line', { x1: skiA[0], y1: skiA[1], x2: skiB[0], y2: skiB[1], class: 'sfl-ski' })];
  if (turn) { const nose = rot(5.5 * Math.cos(t), -up - 5); if (Math.sin(t) < 0.5) kids.push(svg('circle', { cx: nose[0], cy: nose[1], r: 1.6, class: 'sfl-nose' })); }
  return svg('g', { class: 'sfl-skier sfl-skier--air' }, kids);
}
function strobe(seen, move) {
  const B = RUNS.B, V = view(-1, 13.5, -DROP - 0.5, 1.6, 760, 300, 20), X = V.X, Y = V.Y, kids = [svg('rect', { x: 0, y: 0, width: V.W, height: V.H, class: 'sfl-bg' })];
  const g = [[-1, KICK_Y * 0.4], [0, 0], [DECK, 0], [SLOPE_END, -DROP], [13.5, -DROP]];
  kids.push(svg('polyline', { points: g.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), class: 'sfl-ground' }));
  const trace = [], DASH = { straight: 'sfl-trace', spin: 'sfl-trace sfl-trace--dash', grab: 'sfl-trace sfl-trace--dot' };
  for (let k = 0; k <= 40; k++) { const p = position(B.vx, B.vy, B.t * k / 40); trace.push(`${X(p.x)},${Y(p.y)}`); }
  for (const m of Object.keys(MOVES)) if (seen.includes(m)) kids.push(svg('polyline', { points: trace.join(' '), class: DASH[m] }));
  const n = Math.floor(B.t / 0.1 + 1e-9);
  for (let i = 0; i <= n; i++) {
    const t = i * 0.1, p = position(B.vx, B.vy, t), f = t / B.t, cx = X(p.x), cy = Y(p.y) - 2;
    const ang = -8 + 16 * f, fold = move === 'grab' ? Math.sin(Math.PI * f) : 0, turn = move === 'spin' ? 360 * f : 0;
    kids.push(figure(cx, cy, ang, fold, turn), svg('circle', { cx, cy, r: 3.5, class: 'sfl-com' }));
  }
  kids.push(svg('circle', { cx: X(B.x), cy: Y(B.y), r: 5, class: 'sfl-touch' }), svg('text', { x: X(B.x) + 8, y: Y(B.y) - 6, class: 'sfl-svg-small' }, `touchdown x = ${S(B.x)} m`), plusArrow(V.W - 120, 26, 'right'), plusArrow(V.W - 30, 66, 'up', '+ up'));
  return svg('svg', { viewBox: `0 0 ${V.W} ${V.H}`, class: 'sfl-draw sfl-draw--park', role: 'img', 'aria-label': say(`Run B as a strobe, a frame every 0.1 s, doing a ${MOVES[move]}. ${move === 'spin' ? 'The skier turns about the vertical axis, upright, as a 360 does. ' : ''}A dot marks the center of mass in every frame: it follows one parabola and lands at x = ${S(B.x)} m. The traces of ${seen.map(m => MOVES[m]).join(', ')} lie exactly on top of each other.`) }, kids);
}
export function spinStrobe(ctx) {
  const st = recall(ctx, 'spin', { move: 'straight', seen: ['straight'] });
  const out = el('div', { class: 'sfl-view' }), msg = live();
  function draw() {
    if (!st.seen.includes(st.move)) st.seen = [...st.seen, st.move];
    const B = RUNS.B;
    put(out, strobe(ALL_MOVES, st.move), readout([['Doing', MOVES[st.move]], ['Center of mass path', 'the same parabola in every move'], ['Touchdown', `x = ${S(B.x)} m, ${ZONE[B.zone]}`], ['Traces drawn', ALL_MOVES.map(m => MOVES[m]).join(', ')]]),
      el('p', { class: 'ls-small' }, 'Traces: straight air solid, 360 dashed, grab dotted. Where they overlap, they’re the same path.'));
    msg.textContent = say(`${MOVES[st.move]}: the center of mass follows the same parabola and lands at x = ${S(B.x)} m, the same as before.`);
    remember(ctx, 'spin', st);
  }
  const node = tool('Spin strobe', el('div', { class: 'sfl-ctl-row' }, segs('What the skier does in the air', Object.entries(MOVES).map(([v, l]) => ({ label: l, value: v })), st.move, v => { st.move = v; draw(); })), out, msg, modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}
function beamSvg(b) {
  const W = 640, H = 150, x0 = 40, span = 5, X = x => x0 + x / span * (W - 2 * x0), y = 80, c = com(b.m1, b.x1, b.m2, b.x2), r = m => 6 + Math.sqrt(m) * 2.2;
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sfl-draw sfl-draw--bars', role: 'img', 'aria-label': say(`A balance beam marked 0 to ${span} m: ${b.m1} kg at ${S(b.x1)} m and ${b.m2} kg at ${S(b.x2)} m. It balances at ${S(c)} m, nearer the heavier mass.`) },
    svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sfl-bg' }), svg('line', { x1: X(0), y1: y, x2: X(span), y2: y, class: 'sfl-beam' }),
    ...[0, 1, 2, 3, 4, 5].flatMap(t => [svg('line', { x1: X(t), y1: y + 2, x2: X(t), y2: y + 8, class: 'sfl-tick' }), svg('text', { x: X(t), y: y + 44, class: 'sfl-svg-small sfl-mid' }, `${t} m`)]),
    svg('circle', { cx: X(b.x1), cy: y - r(b.m1), r: r(b.m1), class: 'sfl-mass' }), svg('text', { x: X(b.x1), y: y - 2 * r(b.m1) - 6, class: 'sfl-svg-small sfl-mid' }, `${b.m1} kg`),
    svg('circle', { cx: X(b.x2), cy: y - r(b.m2), r: r(b.m2), class: 'sfl-mass sfl-mass--b' }), svg('text', { x: X(b.x2), y: y - 2 * r(b.m2) - 6, class: 'sfl-svg-small sfl-mid' }, `${b.m2} kg`),
    svg('polygon', { points: `${X(c)},${y + 2} ${X(c) - 10},${y + 26} ${X(c) + 10},${y + 26}`, class: 'sfl-fulcrum' }), svg('text', { x: X(c), y: y + 58 > H - 4 ? H - 4 : y + 58, class: 'sfl-svg-label sfl-mid' }, `balance point ${S(c)} m`), plusArrow(W - 90, 22, 'right', '+ x'));
}
export function balanceBeam(ctx) {
  const st = recall(ctx, 'beam', { m1: MASS.body, x1: COM.body, m2: MASS.gear, x2: COM.gear });
  const out = el('div', { class: 'sfl-view' }), msg = live(), C = {};
  function draw() {
    const c = com(st.m1, st.x1, st.m2, st.x2);
    put(out, beamSvg(st), readout([['x_cm = (m₁x₁ + m₂x₂) ÷ (m₁ + m₂)', `(${st.m1} × ${S(st.x1)} + ${st.m2} × ${S(st.x2)}) ÷ ${st.m1 + st.m2} = ${S(c)} m`]]));
    msg.textContent = say(`Balance point ${S(c)} m.`);
    remember(ctx, 'beam', st);
  }
  C.m1 = slider({ label: 'First mass', min: 5, max: 100, step: 5, value: st.m1, unit: 'kg', onInput: v => { st.m1 = v; draw(); } });
  C.x1 = slider({ label: 'First position', min: 0, max: 5, step: 0.05, value: st.x1, unit: 'm', onInput: v => { st.x1 = v; draw(); } });
  C.m2 = slider({ label: 'Second mass', min: 5, max: 100, step: 5, value: st.m2, unit: 'kg', onInput: v => { st.m2 = v; draw(); } });
  C.x2 = slider({ label: 'Second position', min: 0, max: 5, step: 0.05, value: st.x2, unit: 'm', onInput: v => { st.x2 = v; draw(); } });
  const set = o => { Object.assign(st, o); for (const k of ['m1', 'x1', 'm2', 'x2']) C[k].set(st[k]); draw(); };
  const node = tool('Balance beam', el('div', { class: 'sfl-ctl-row' }, preset(`Body and gear (${MASS.body} kg at ${S(COM.body)} m, ${MASS.gear} kg at ${S(COM.gear)} m)`, () => set({ m1: MASS.body, x1: COM.body, m2: MASS.gear, x2: COM.gear })),
    preset(`Skier and sled (${M} kg at 0, ${SLED} kg at ${S(COM.sledX)} m)`, () => set({ m1: M, x1: 0, m2: SLED, x2: COM.sledX }))),
    el('p', { class: 'ls-small' }, 'For the body and gear, the beam stands for height above the snow.'), el('div', { class: 'sfl-ctl-grid' }, C.m1.node, C.x1.node, C.m2.node, C.x2.node), out, msg);
  draw();
  return node;
}
export { runsTable };

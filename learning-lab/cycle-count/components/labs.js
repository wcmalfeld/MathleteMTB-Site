// Cycle Count: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js), never from a picture. Controls
// work by keyboard and by tap: segmented pickers (radio groups), native
// sliders, steppers (two buttons with a live readout) and native number
// boxes. Each chart has a text description and a table of its points; the
// 80% line and the reserve line are dashed and labelled in words, and the
// two models use a solid and a dashed line named in a legend, never colour
// alone. Nothing animates: each change redraws in one step, so reduced
// motion needs nothing extra. Settings are kept in the lab's progress
// (getData / setData) so the report can show which tools were used.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { GUEST, GUIDE, R, LIN_LOSS, EOL, RESERVE, PLANNER_SIZES, N, r1, kWh, sumK, left, firstReading, lapsToReserve, reserveOf, cap, lin, blocksGeo, blocksLin,
  arithSum, lifeGeo, ceiling, sigma, termCount, sigmaText, sigmaWords, speak, CEILING_NOTE } from '../logic/model.js';

// ---------------------------------------------------------------- small pieces
// Notation a screen reader hears in words (B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
export const voice = text => (typeof text === 'string' && speak(text) !== text ? sym(text, speak(text)) : text);
export const tiles = items => el('div', { class: 'cc-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'cc-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'cc-tile-k' }, voice(k)), el('p', { class: 'cc-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table cc-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(c)) : el('th', { scope: 'row' }, voice(c))))))));
export const notes = (...ts) => el('div', { class: 'cc-notes' }, ts.map(t => el('p', { class: 'ls-small cc-note' }, voice(t))));
export const description = text => el('details', { class: 'ms-explain cc-desc' }, el('summary', null, 'Describe the chart in words'), el('p', { class: 'ls-p' }, voice(text)));
const mark = (ok, yes, no) => el('span', { class: 'cc-mark ' + (ok ? 'is-on' : 'is-off') }, el('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : '! '), ok ? yes : no);

// Σ with stacked limits (B2): drawn for the eye; the prompt beside it already says it in words.
export function sigmaFigure({ lo, hi, term }, o = {}) {
  return el('div', { class: 'cc-sigfig' + (o.big ? ' cc-sigfig--big' : ''), 'aria-hidden': o.label ? null : 'true', role: o.label ? 'img' : null, 'aria-label': o.label ? sigmaWords(lo, hi, term) : null },
    el('span', { class: 'cc-sig' }, el('span', { class: 'cc-sig-hi' }, String(hi)), el('span', { class: 'cc-sig-s' }, 'Σ'), el('span', { class: 'cc-sig-lo' }, `k = ${lo}`)),
    el('span', { class: 'cc-sig-term' }, term));
}

// A stepper: − and + buttons around a live readout (keyboard: Tab to a button, Enter or Space).
export function stepper({ label, min, max, step, value, unit, format, onChange }) {
  let v = value, lo = min, hi = max;
  const show = x => (format ? format(x) : N(x)) + (unit ? ' ' + unit : '');
  const out = el('output', { class: 'cc-step-out', 'aria-live': 'polite' });
  const minus = el('button', { type: 'button', class: 'ls-btn ls-btn--quiet cc-step-btn', 'aria-label': `${label}: less` }, '−');
  const plus = el('button', { type: 'button', class: 'ls-btn ls-btn--quiet cc-step-btn', 'aria-label': `${label}: more` }, '+');
  const sync = () => { out.textContent = show(v); minus.disabled = v <= lo + 1e-9; plus.disabled = v >= hi - 1e-9; };
  const go = dir => { const n = Number((v + dir * step).toFixed(6)); if (n < lo - 1e-9 || n > hi + 1e-9) return; v = n; sync(); onChange(v); };
  minus.addEventListener('click', () => go(-1)); plus.addEventListener('click', () => go(1));
  sync();
  return { node: el('div', { class: 'cc-step', role: 'group', 'aria-label': label }, el('span', { class: 'cc-step-label' }, label), minus, out, plus),
    set(x) { v = x; sync(); }, range(a, b) { lo = a; hi = b; if (v > hi) v = hi; if (v < lo) v = lo; sync(); return v; }, get value() { return v; } };
}
// A number box (native: arrow keys step it); invalid input is ignored until it reads as a number in range.
function numberBox({ label, value, step, min, max, onChange }) {
  const iid = uid('cn'), input = el('input', { id: iid, type: 'number', class: 'ls-input cc-num', value: String(value), step: String(step), min: String(min), max: String(max), inputmode: 'decimal' });
  input.addEventListener('input', () => { const x = Number(input.value); if (input.value.trim() !== '' && isFinite(x) && x >= min && x <= max) onChange(x); });
  return { node: el('div', { class: 'ls-field cc-numfield' }, el('label', { for: iid }, label), input), set(x) { input.value = String(x); } };
}
const toggle = (label, on, onFlip) => { const b = el('button', { type: 'button', class: 'ls-btn ls-btn--quiet cc-toggle', 'aria-pressed': String(!!on) }, label); b.addEventListener('click', () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(v)); onFlip(v); }); return b; };
const presets = (label, items) => el('div', { class: 'cc-presets', role: 'group', 'aria-label': label }, items);

// ---------------------------------------------------------------- the battery gauge
export function gauge(F, value, o = {}) {
  const W = 520, H = 70, x0 = 10, w = W - 20, X = v => x0 + w * Math.max(0, Math.min(1, v / F)), res = reserveOf(F);
  const below = value < res;
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cc-gauge', role: 'img', 'aria-label': o.label || `Battery gauge: ${N(value)} Wh of ${N(F)} Wh. The reserve line is at ${N(res)} Wh (20%); the reading is ${below ? 'below' : 'at or above'} it.` },
    svg('rect', { x: x0, y: 14, width: w, height: 30, rx: 6, class: 'cc-gauge-shell' }),
    svg('rect', { x: x0, y: 14, width: Math.max(0, X(value) - x0), height: 30, rx: 6, class: 'cc-gauge-fill' + (below ? ' is-low' : '') }),
    svg('line', { x1: X(res), y1: 6, x2: X(res), y2: 52, class: 'cc-reserve' }),
    svg('text', { x: X(res) + 4, y: 64, class: 'cc-gauge-text' }, '20% reserve'),
    svg('text', { x: x0 + 6, y: 34, class: 'cc-gauge-num' }, `${N(value)} Wh`));
}

// ---------------------------------------------------------------- Lesson 1: the lap planner
export function lapPlanner(ctx) {
  const P = ctx.progress; let st = { F: GUEST.F, d: GUEST.d, lap: 0, ...(P.getData('planner', {}) || {}) };
  const save = () => P.setData('planner', st, true), out = el('div', { class: 'cc-live' });
  const maxLap = () => Math.floor(st.F / st.d);
  const lapStep = stepper({ label: 'Laps ridden', min: 0, max: maxLap(), step: 1, value: Math.min(st.lap, maxLap()), onChange: v => { st.lap = v; save(); draw(); } });
  const dStep = stepper({ label: 'Wh per lap', min: 30, max: 60, step: 5, value: st.d, unit: 'Wh', onChange: v => { st.d = v; st.lap = lapStep.range(0, maxLap()); save(); draw(); } });
  const size = segs('Battery', PLANNER_SIZES.map(F => ({ label: `${F} Wh`, value: F })), st.F, v => { st.F = v; st.lap = lapStep.range(0, maxLap()); save(); draw(); });
  const preset = (label, F, d) => button(label, () => { st = { F, d, lap: 0 }; dStep.set(d); lapStep.range(0, maxLap()); lapStep.set(0); size.querySelectorAll('[role="radio"]').forEach(b => b.setAttribute('aria-checked', String(b.textContent === `${F} Wh`))); save(); draw(); }, 'ls-btn--quiet');
  function draw() {
    const { F, d, lap } = st, now = left(F, d, lap), res = reserveOf(F), laps = lapsToReserve(F, d), rows = [];
    for (let n = Math.max(0, lap - 12); n <= lap; n++) rows.push([n === 0 ? 'Full' : `Lap ${n}`, `${N(left(F, d, n))} Wh`, n === 0 ? '—' : `${N(-d)} Wh`]);
    put(out, gauge(F, now),
      tiles([['After lap ' + lap, `${N(now)} Wh`, now < res ? 'is-warn' : 'is-on'], ['Explicit rule', `aₙ = ${firstReading(F, d)} − ${d}(n − 1) = ${F} − ${d}n`], ['Recursive rule', `a₁ = ${firstReading(F, d)}, aₙ = aₙ₋₁ − ${d}`], ['Laps before the reserve', `${laps} (${N(left(F, d, laps))} Wh left)`]]),
      el('p', null, mark(now >= res, `At or above the ${N(res)} Wh reserve.`, `Below the ${N(res)} Wh reserve: the guides would have turned back after lap ${laps}.`)),
      table(['Reading', 'Energy left', 'Difference'], rows, 'The readings so far (the last 13), each with its change from the one before: the same every lap.'));
  }
  draw();
  return el('div', null, presets('Bikes', [preset(`Guest bike (${GUEST.F} Wh, ${GUEST.d} per lap)`, GUEST.F, GUEST.d), preset(`Guide’s bike (${GUIDE.F} Wh, ${GUIDE.d} per lap)`, GUIDE.F, GUIDE.d)]),
    el('div', { class: 'cc-controls' }, el('div', { class: 'ls-control' }, el('p', { class: 'cc-step-label' }, 'Battery'), size), dStep.node, lapStep.node), out,
    el('p', { class: 'ls-small' }, 'Step through the laps: the gauge jumps (no drain animation). Every number is from the model; the lap counts assume the same energy every lap.'));
}

// ---------------------------------------------------------------- Lesson 2: the fade bench
// Points (blocks done, capacity at the start of the next block) for both models.
export function fadePoints(F, r, L, blocks) {
  return Array.from({ length: blocks + 1 }, (_, j) => ({ j, k: j + 1, geo: cap(F, r, j + 1), lin: lin(F, L, j + 1) }));
}
export function fadeChart(F, r, L, blocks, o = {}) {
  const pts = fadePoints(F, r, L, blocks), lo = Math.min(EOL * F, ...pts.map(p => Math.min(p.geo, p.lin)));
  const y0 = Math.max(0, Math.floor((lo - 25) / 25) * 25), y1 = Math.ceil((F + 10) / 25) * 25;
  return plot({ x: [0, Math.max(1, blocks)], y: [y0, y1], xLabel: 'Blocks of 100 cycles done', yLabel: 'Capacity (Wh)', xDigits: 0, yDigits: 0, xStep: blocks > 10 ? 2 : 1,
    label: o.label || `Capacity against blocks of 100 cycles: the geometric model (solid) keeps ${N(r * 100)}% a block; the linear model (dashed) loses ${L} Wh a block. The dashed 80% line is at ${N(EOL * F)} Wh.`,
    series: [{ points: pts.map(p => [p.j, p.geo]), cls: 'cc-geo' }, { points: pts.map(p => [p.j, p.lin]), cls: 'cc-lin' }],
    hlines: [{ y: EOL * F, cls: 'cc-eol', label: `80% line (${N(EOL * F)} Wh)` }] }).node;
}
const legend = () => el('p', { class: 'ls-small cc-legend' }, el('span', { class: 'cc-key cc-key--geo', 'aria-hidden': 'true' }), ' Geometric model (solid line)   ', el('span', { class: 'cc-key cc-key--lin', 'aria-hidden': 'true' }), ' Linear model (dashed line)   ', el('span', { class: 'cc-key cc-key--eol', 'aria-hidden': 'true' }), ' 80% line (dashed, labelled)');
export function fadeBench(ctx) {
  const P = ctx.progress, F = GUEST.F; let st = { blocks: 12, r: R, L: LIN_LOSS, ...(P.getData('fade', {}) || {}) };
  const save = () => P.setData('fade', st, true), out = el('div', { class: 'cc-live' });
  const bl = slider({ label: 'Blocks of 100 cycles', min: 0, max: 15, step: 1, value: st.blocks, onInput: v => { st.blocks = v; save(); draw(); }, describe: v => `${v} blocks, ${N(100 * v)} cycles` });
  const rs = stepper({ label: 'Keeps per block', min: 0.96, max: 0.99, step: 0.01, value: st.r, format: v => N(r1(v, 2)), onChange: v => { st.r = v; save(); draw(); } });
  const Ls = stepper({ label: 'Loses per block', min: 10, max: 20, step: 1, value: st.L, unit: 'Wh', onChange: v => { st.L = v; save(); draw(); } });
  function draw() {
    const { blocks, r, L } = st, pts = fadePoints(F, r, L, blocks), eg = blocksGeo(F, r), el_ = blocksLin(F, L);
    put(out, fadeChart(F, r, L, blocks), legend(),
      tiles([['Geometric, block ' + (blocks + 1), `${N(r1(cap(F, r, blocks + 1)))} Wh`, 'is-on'], ['Linear, block ' + (blocks + 1), `${N(r1(lin(F, L, blocks + 1)))} Wh`], ['Geometric end of life', `runs ${eg} blocks (${N(100 * eg)} cycles)`], ['Linear end of life', `runs ${el_} blocks (${N(100 * el_)} cycles)`]]),
      description(`The solid geometric line starts at ${F} Wh and bends gently: each block it loses ${N(100 * (1 - r))}% of a smaller capacity. The dashed linear line drops ${L} Wh every block in a straight line. The geometric model is above the 80% line (${N(EOL * F)} Wh) for ${eg} blocks; the linear one for ${el_}.`),
      table(['Block k', 'Cycles done', 'Geometric Cₖ (Wh)', 'Difference', 'Ratio', `Linear ${F} − ${L}(k − 1)`], pts.map((p, i) => [String(p.k), N(100 * p.j), N(r1(p.geo)), i ? N(r1(p.geo - pts[i - 1].geo, 2)) : '—', i ? N(r1(p.geo / pts[i - 1].geo, 3)) : '—', N(r1(p.lin))]),
        'The chart’s points. The geometric model’s ratio is the same every block; its difference shrinks. A block runs only if it starts above 80%.'));
  }
  draw();
  return el('div', null, presets('Presets', [button(`The lesson’s pair (${R} and ${LIN_LOSS} Wh)`, () => { st = { blocks: 12, r: R, L: LIN_LOSS }; bl.set(12); rs.set(R); Ls.set(LIN_LOSS); save(); draw(); }, 'ls-btn--quiet')]),
    el('div', { class: 'cc-controls' }, bl.node, rs.node, Ls.node), out);
}

// ---------------------------------------------------------------- Lesson 3: the recharge tally
export function rechargeTally(ctx) {
  const P = ctx.progress; let st = { m: 8, d: GUEST.d, pair: false, ...(P.getData('tally', {}) || {}) };
  const save = () => P.setData('tally', st, true), out = el('div', { class: 'cc-live' });
  const ms = stepper({ label: 'Bikes', min: 2, max: 12, step: 1, value: st.m, onChange: v => { st.m = v; save(); draw(); } });
  const ds = stepper({ label: 'Wh per lap', min: 20, max: 60, step: 5, value: st.d, unit: 'Wh', onChange: v => { st.d = v; save(); draw(); } });
  const pt = toggle('Pair them up', st.pair, v => { st.pair = v; save(); draw(); });
  function draw() {
    const { m, d, pair } = st, total = d * sumK(m), maxE = d * m;
    const bars = el('ol', { class: 'cc-bikes', 'aria-label': 'Each bike’s recharge' }, Array.from({ length: m }, (_, i) => { const k = i + 1;
      return el('li', null, el('span', { class: 'cc-bike-k' }, `Bike ${k}: ${k} lap${k === 1 ? '' : 's'}`), el('span', { class: 'cc-bar', style: `width: ${Math.round(100 * d * k / maxE)}%`, 'aria-hidden': 'true' }), el('span', { class: 'ms-mono' }, `${N(d * k)} Wh`)); }));
    const pairs = [];
    for (let i = 1; i <= Math.floor(m / 2); i++) pairs.push([`Bike ${i} + bike ${m + 1 - i}`, `${N(d * i)} + ${N(d * (m + 1 - i))} = ${N(d * (m + 1))} Wh`]);
    if (m % 2) pairs.push([`Bike ${(m + 1) / 2} (the middle)`, `${N(d * (m + 1) / 2)} Wh: half a pair`]);
    put(out, bars, pair ? table(['Pair', 'Energy'], pairs, `Every pair adds to ${N(d * (m + 1))} Wh, the first plus the last. ${m} bikes make ${N(m / 2)} pairs.`) : null,
      tiles([['Bikes (n)', String(m)], ['First, last', `${N(d)}, ${N(d * m)} Wh`], ['n(a₁ + aₙ)/2', `${m}(${N(d)} + ${N(d * m)})/2`], ['Recharge total', `${N(total)} Wh`, 'is-on']]));
  }
  draw();
  return el('div', null, el('div', { class: 'cc-controls' }, ms.node, ds.node, el('div', { class: 'ls-control' }, pt)), out,
    el('p', { class: 'ls-small' }, 'Bike k did k laps (fictional). The pairs appear at once, without animation.'));
}

// ---------------------------------------------------------------- Lesson 3: the lifetime meter
export function lifetimePoints(model, upTo) {
  const F = GUEST.F, pts = []; let s = 0;
  for (let k = 1; k <= upTo; k++) { const e = model === 'geo' ? 100 * cap(F, R, k) : 100 * lin(F, LIN_LOSS, k); s += e; pts.push({ k, e, s }); }
  return pts;
}
export function lifetimeMeter(ctx) {
  const P = ctx.progress, F = GUEST.F, eg = blocksGeo(F, R), el_ = blocksLin(F, LIN_LOSS), CEIL = ceiling(F, R);
  let st = { block: eg, model: 'geo', past: false, ...(P.getData('meter', {}) || {}) };
  const save = () => P.setData('meter', st, true), out = el('div', { class: 'cc-live' }), side = el('div');
  const maxOf = () => (st.model === 'geo' ? (st.past ? 150 : eg) : el_);
  const bs = stepper({ label: 'Blocks added', min: 1, max: maxOf(), step: 1, value: Math.min(st.block, maxOf()), onChange: v => { st.block = v; save(); draw(); } });
  const pastBtn = toggle('Keep going past 80%', st.past, v => { st.past = v; st.block = bs.range(1, maxOf()); save(); draw(); });
  const model = segs('Model', [{ label: 'Geometric', value: 'geo' }, { label: 'Linear', value: 'lin' }], st.model, v => { st.model = v; st.block = bs.range(1, maxOf()); save(); draw(); });
  function draw() {
    const geo = st.model === 'geo', n = st.block, pts = lifetimePoints(st.model, n), eol = geo ? eg : el_, Sn = pts[pts.length - 1].s;
    pastBtn.disabled = !geo;
    const x1 = Math.max(n, eol + 4), y1 = geo ? CEIL * 1.35 : Math.max(Sn, 100) * 1.15;
    const working = pts.filter(p => p.k <= eol), past = pts.filter(p => p.k >= eol);
    put(out, plot({ x: [0, x1], y: [0, y1 / 1000], xLabel: 'Blocks of 100 cycles', yLabel: 'Running total Sₙ (kWh)', xDigits: 0, yDigits: 0,
      label: `The running total of the energy delivered, ${geo ? 'geometric' : 'linear'} model, after ${n} blocks: ${N(kWh(Sn))} kWh. End of life after block ${eol}.${geo ? ` The ceiling S∞ is ${N(r1(CEIL / 1000))} kWh, never reached.` : ''}`,
      series: [{ points: [[0, 0], ...working.map(p => [p.k, p.s / 1000])], cls: 'cc-geo' }, ...(past.length > 1 ? [{ points: past.map(p => [p.k, p.s / 1000]), cls: 'cc-past' }] : [])],
      vlines: [{ x: eol, cls: 'cc-eol', label: 'end of life' }], hlines: geo ? [{ y: CEIL / 1000, cls: 'cc-ceil', label: `ceiling S∞ = ${N(r1(CEIL / 1000))} kWh (never reached)` }] : [] }).node,
      el('p', { class: 'ls-small cc-legend' }, 'Solid line: the working life. ', geo && st.past ? 'Grey line: past 80%, where no real battery goes. ' : '', 'Dashed lines: end of life and, for the geometric model, the ceiling.'),
      tiles([['Block ' + n + ' delivers', `${N(kWh(pts[n - 1].e))} kWh`], ['Running total Sₙ', `${N(kWh(Sn))} kWh`, 'is-on'], ...(geo ? [['Share of the ceiling', `${N(r1(100 * Sn / CEIL))}%`], ['Ceiling S∞', `${N(r1(CEIL / 1000))} kWh`]] : [['End of life', `after block ${eol}`]])]),
      description(geo ? `The running total climbs quickly at first, then more slowly as each block delivers less. It levels off toward the ceiling of ${N(r1(CEIL / 1000))} kWh but never reaches it; the real battery stops at block ${eg}, at ${N(kWh(lifeGeo(F, R, eg)))} kWh.` : `The linear model’s running total climbs by a little less each block, and the battery stops at block ${el_}, at ${N(kWh(sigma(1, el_, k => 100 * lin(F, LIN_LOSS, k))))} kWh. A linear fade has no ceiling: its blocks would eventually reach zero.`),
      table(['Block k', 'Energy this block (kWh)', 'Running total Sₙ (kWh)'], pts.slice(-12).map(p => [String(p.k) + (p.k > eol ? ' (past 80%)' : ''), N(kWh(p.e)), N(kWh(p.s))]), 'The last 12 points of the chart.'));
    put(side, geo ? notes(CEILING_NOTE) : null);
  }
  draw();
  return el('div', null, el('div', { class: 'cc-controls' }, el('div', { class: 'ls-control' }, el('p', { class: 'cc-step-label' }, 'Model'), model), bs.node, el('div', { class: 'ls-control' }, pastBtn)), out, side);
}

// ---------------------------------------------------------------- Lesson 4: the sigma builder
export const SIGMA_PRESETS = {
  recharge: { label: 'Tonight’s recharge', shape: 'arith', a: 0, d: GUEST.d, lo: 1, hi: 8 },
  linear: { label: 'The linear lifetime', shape: 'arith', a: 100 * (GUEST.F + LIN_LOSS), d: -100 * LIN_LOSS, lo: 1, hi: blocksLin(GUEST.F, LIN_LOSS) },
  geometric: { label: 'The geometric lifetime', shape: 'geo', c: 100 * GUEST.F, r: R, lo: 1, hi: blocksGeo(GUEST.F, R) },
  cycles: { label: 'The cycle count', shape: 'arith', a: 100, d: 0, lo: 1, hi: blocksGeo(GUEST.F, R) }
};
export const termText = s => (s.shape === 'geo' ? `${N(s.c)}(${s.r})ᵏ⁻¹` : s.d === 0 ? N(s.a) : s.a === 0 ? `${N(s.d)}k` : `(${N(s.a)} ${s.d < 0 ? '−' : '+'} ${N(Math.abs(s.d))}k)`);
export const termOf = s => (s.shape === 'geo' ? k => s.c * s.r ** (k - 1) : k => s.a + s.d * k);
// The total two ways: term by term, and by the properties (Σa + dΣk) or the geometric formula. They must agree.
export function sigmaTotals(s) {
  const n = termCount(s.lo, s.hi), byTerms = sigma(s.lo, s.hi, termOf(s));
  const sk = sumK(s.hi) - sumK(s.lo - 1);
  const byRule = s.shape === 'geo' ? (s.r === 1 ? s.c * n : s.c * s.r ** (s.lo - 1) * (1 - s.r ** n) / (1 - s.r)) : n * s.a + s.d * sk;
  return { n, byTerms, byRule, sk };
}
// Σ(a + dk) = Σa + d Σk, showing only the parts that aren't zero.
const propsLine = (st, T, fmt) => {
  const L = [], Rr = [];
  if (st.a) { L.push(`Σ${N(st.a)}`); Rr.push(`${T.n} × ${N(st.a)}`); }
  if (st.d) { L.push(`${N(st.d)} Σk`); Rr.push(`${N(st.d)} × ${N(T.sk)}`); }
  return L.length ? `${L.join(' + ')} = ${Rr.join(' + ')} = ${fmt(T.byRule)}` : `Every term is 0, so the sum is 0.`;
};
export function sigmaBuilder(ctx) {
  const P = ctx.progress; let st = { ...SIGMA_PRESETS.recharge, ...(P.getData('sigma', {}) || {}) };
  const save = () => P.setData('sigma', st, true), out = el('div', { class: 'cc-live' }), boxes = el('div', { class: 'cc-controls' });
  const fmt = v => (Number.isInteger(v) ? N(v) : '≈ ' + N(r1(v, 1)));
  const shapePick = segs('Term shape', [{ label: 'a + dk', value: 'arith' }, { label: 'c · rᵏ⁻¹', value: 'geo' }], st.shape, v => { st = v === 'geo' ? { ...SIGMA_PRESETS.geometric, lo: st.lo, hi: st.hi } : { ...SIGMA_PRESETS.recharge, lo: st.lo, hi: st.hi }; save(); drawBoxes(); draw(); });
  function drawBoxes() {
    const num = (label, key, step, min, max) => numberBox({ label, value: st[key], step, min, max, onChange: v => { st[key] = v; if (key === 'lo' && st.hi < v) st.hi = v; save(); draw(); } }).node;
    put(boxes, ...(st.shape === 'geo' ? [num('c (first term)', 'c', 100, -1000000, 1000000), num('r (ratio)', 'r', 0.01, 0.5, 0.99)] : [num('a (constant)', 'a', 5, -100000, 100000), num('d (times k)', 'd', 5, -10000, 10000)]),
      num('Lower limit', 'lo', 1, 0, 20), num('Upper limit', 'hi', 1, 0, 60));
  }
  function draw() {
    if (st.hi < st.lo) { put(out, el('p', { class: 'ls-small' }, 'The upper limit must be at least the lower limit.')); return; }
    const f = termOf(st), T = sigmaTotals(st), ks = []; for (let k = st.lo; k <= st.hi; k++) ks.push(k);
    const shown = ks.length > 5 ? [...ks.slice(0, 4).map(k => fmt(f(k))), '…', fmt(f(st.hi))] : ks.map(k => fmt(f(k)));
    const agree = Math.abs(T.byTerms - T.byRule) < 1e-6 * Math.max(1, Math.abs(T.byTerms));
    put(out, sigmaFigure({ lo: st.lo, hi: st.hi, term: termText(st) }, { big: true, label: true }),
      tiles([['Expanded', shown.join(' + ').replace(/\+ −/g, '− ')], ['Number of terms', `${st.hi} − ${st.lo} + 1 = ${T.n}`], ['Term by term', fmt(T.byTerms), 'is-on']]),
      el('div', { class: 'cc-props' }, el('p', { class: 'ls-kicker' }, 'The properties'),
        st.shape === 'geo' ? el('p', { class: 'ms-mono' }, voice(`a₁(1 − rⁿ)/(1 − r) = ${fmt(f(st.lo))}(1 − ${st.r}${''}ⁿ)/(1 − ${st.r}) with n = ${T.n}: ${fmt(T.byRule)}`))
          : el('p', { class: 'ms-mono' }, voice(propsLine(st, T, fmt))),
        el('p', null, mark(agree, 'Same total both ways.', 'The two totals differ.'))));
  }
  const preset = key => button(SIGMA_PRESETS[key].label, () => { st = { ...SIGMA_PRESETS[key] }; shapePick.querySelectorAll('[role="radio"]').forEach((b, i) => b.setAttribute('aria-checked', String((i === 1) === (st.shape === 'geo')))); save(); drawBoxes(); draw(); }, 'ls-btn--quiet');
  drawBoxes(); draw();
  return el('div', null, presets('Presets', Object.keys(SIGMA_PRESETS).map(preset)), el('div', { class: 'ls-control' }, el('p', { class: 'cc-step-label' }, 'Term shape'), shapePick), boxes, out,
    el('p', { class: 'ls-small' }, 'Type the numbers (arrow keys step them). Every total is worked out from the term you build, never typed in.'));
}

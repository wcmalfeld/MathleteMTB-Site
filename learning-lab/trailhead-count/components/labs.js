// Trailhead Count: the interactives (spec B3) and the lab's drawings. Every
// number shown comes from the model (logic/model.js) and the kit's statistics
// engine; the graphs are the kit's (lesson-kit/statplots.js), so a drawing
// never decides a result. Values a question asks for stay hidden on a bench
// until that question is answered (the survey percents, the log's bins of 50,
// the quartiles, fences and cleaned summaries, the web day's night share):
// those benches sit in ctx.live, so they redraw after every answer. Weekdays
// are solid and weekends striped; flagged days are hollow points with their
// count beside them; colour is never the only signal. Controls work by
// keyboard (the kit's segs and native sliders, number inputs, checkboxes and
// radios), and each redraw keeps focus on the control just used. Nothing
// animates. Settings live in the lab's progress (getData / setData), so the
// report and the brief can use them, and they survive a reload.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { dotPlot, histogramPlot, boxPlots, barChart, cumulativePlot } from '../../lesson-kit/statplots.js';
import { K, LOG_ROWS, LOG, WD, WE, WEEKS, WEB, SEASON_ROWS, WEB_DAY, SEASONC, SEASON_CUM, HOURS, night, pct, KINDS, NORTH, CREEK, N_TOTAL, C_TOTAL, counter, COUNTER_PRESETS, FLYER, drawnRatio, TRUE_RATIO,
  CASES, applyDecisions, sd, PASSES_NOTE, FAULT_NOTE, SEASON_NOTE, STORY, weekdays } from '../logic/model.js';
import { R } from '../logic/questions.js';

export const notes = (...ts) => el('div', { class: 'thc-notes' }, ts.map(t => el('p', { class: 'ls-small thc-note' }, t)));
export const tiles = items => el('div', { class: 'thc-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'thc-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'thc-tile-k' }, k), el('p', { class: 'thc-tile-v' }, v))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap thc-scroll' }, el('table', { class: 'ls-table thc-table' }, caption ? el('caption', { class: 'ls-small' }, caption) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows.map(r => el('tr', { class: r.cls || null }, r.map((c, i) => (i ? el('td', { class: 'ms-mono' }, String(c)) : el('th', { scope: 'row' }, String(c)))))))));
const done = (P, ids) => ids.every(id => { const r = P.question(id); return r && (r.correct || r.revealed); });
// Redraw, then put focus back on the control that changed (B3). A control the redraw rebuilt is found again by its data-fk key or its group's name.
const keepFocus = fn => {
  const a = typeof document !== 'undefined' ? document.activeElement : null;
  const tool = a && a.closest ? a.closest('.thc-tool') : null, group = a && a.closest ? a.closest('[role=radiogroup]') : null, keyed = a && a.closest ? a.closest('[data-fk]') : null;
  const name = group ? group.getAttribute('aria-label') : null, key = keyed ? keyed.getAttribute('data-fk') : null;
  fn();
  if (!a) return;
  if (a.isConnected) { if (a !== document.activeElement) a.focus({ preventScroll: true }); return; }
  if (!tool || !tool.isConnected) return;
  const t = name !== null ? [...tool.querySelectorAll('[role=radiogroup]')].find(g => g.getAttribute('aria-label') === name)?.querySelector('[aria-checked="true"]')
    : key !== null ? [...tool.querySelectorAll('[data-fk]')].find(e => e.getAttribute('data-fk') === key) : null;
  if (t) t.focus({ preventScroll: true });
};

// ---------------------------------------------------------------- the opening art: a trailhead post with a small, generic counter (no brand, no model)
export function openingArt() {
  const tree = (x, y, s) => svg('g', { class: 'thc-tree' }, svg('path', { d: `M ${x} ${y - 60 * s} L ${x - 22 * s} ${y - 10 * s} L ${x + 22 * s} ${y - 10 * s} Z` }), svg('path', { d: `M ${x} ${y - 85 * s} L ${x - 16 * s} ${y - 45 * s} L ${x + 16 * s} ${y - 45 * s} Z` }), svg('rect', { x: x - 3 * s, y: y - 10 * s, width: 6 * s, height: 12 * s, class: 'thc-trunk' }));
  return el('figure', { class: 'thc-open-fig' },
    svg('svg', { viewBox: '0 0 640 260', class: 'thc-art', role: 'img', 'aria-label': 'A trail winds past a wooden trailhead post between pine trees. A small box on the post, the infrared counter, faces the trail; a dashed line shows its beam crossing the trail.' },
      svg('rect', { x: 0, y: 0, width: 640, height: 260, class: 'thc-sky' }), svg('path', { d: 'M 0 190 Q 160 150 320 175 T 640 160 L 640 260 L 0 260 Z', class: 'thc-ground' }),
      svg('path', { d: 'M 120 260 C 220 210 300 205 360 185 S 520 150 640 150', class: 'thc-trail' }),
      tree(60, 200, 1.2), tree(110, 185, 0.9), tree(560, 160, 1.1), tree(610, 170, 0.8), tree(470, 165, 0.7),
      svg('rect', { x: 300, y: 100, width: 14, height: 95, class: 'thc-post' }), svg('rect', { x: 296, y: 92, width: 22, height: 10, class: 'thc-post' }),
      svg('rect', { x: 314, y: 132, width: 18, height: 14, rx: 2, class: 'thc-counter' }), svg('circle', { cx: 330, cy: 139, r: 2.5, class: 'thc-lens' }),
      svg('path', { d: 'M 334 139 L 430 150', class: 'thc-beam' }),
      svg('text', { x: 340, y: 124, class: 'thc-art-t' }, 'counter'), svg('text', { x: 250, y: 88, class: 'thc-art-t' }, STORY.site)),
    el('figcaption', { class: 'ls-small' }, `The ${STORY.site} trailhead of the ${STORY.trail}, drawn for this lab. The counter adds one each time something warm goes by.`));
}

// ---------------------------------------------------------------- the log, as a scrolling table
export function logTable(o = {}) {
  return table(['Day', 'Week', 'Weekday', 'Weather', 'High (°F)', 'Passes', 'Site code'], LOG_ROWS.map(r => { const row = [`Day ${r.n}`, r.week, r.day, r.weather, r.temp, r.passes, r.code]; row.cls = r.weekend ? 'thc-we' : null; return row; }),
    o.caption || `The counter’s log: 28 days at ${STORY.site} (site code 2). Weekend rows are shaded and marked in the Weekday column.`);
}

// ---------------------------------------------------------------- L1: the counter bench
export function counterBench(ctx) {
  const P = ctx.progress; let st = { out: 50, once: 0, pairs: 0, ...(P.getData('counter', {}) || {}) };
  const out = el('div', { class: 'thc-live', 'aria-live': 'polite' }), save = () => P.setData('counter', st, true);
  const stepper = (key, label) => { const i = uid('n'), inp = el('input', { type: 'number', id: i, min: 0, max: 200, step: 1, value: st[key], class: 'ls-input thc-num', 'data-fk': key });
    inp.addEventListener('input', () => { const v = Math.max(0, Math.min(200, Math.round(Number(inp.value) || 0))); st[key] = v; save(); draw(); });
    return { node: el('div', { class: 'thc-field' }, el('label', { for: i, class: 'ls-small' }, label), inp), set: v => { inp.value = v; } }; };
  const A = stepper('out', 'Riders out and back (pass twice)'), B = stepper('once', 'Riders through once (pass once)'), C = stepper('pairs', 'Pairs side by side (two people, one pass)');
  function draw() { const c = counter(st.out, st.once, st.pairs); put(out, tiles([['Passes logged', String(c.passes), 'is-on'], ['People who passed', String(c.people)], ['Passes ÷ people', c.people ? R(c.passes / c.people) : '—']])); }
  const preset = ([a, b, c]) => button(`${a}, ${b}, ${c}`, () => { st = { out: a, once: b, pairs: c }; A.set(a); B.set(b); C.set(c); save(); keepFocus(draw); }, 'ls-btn--quiet');
  draw();
  return el('div', { class: 'thc-tool' }, el('div', { class: 'thc-pickers' }, A.node, B.node, C.node),
    el('div', { class: 'ls-actions' }, el('span', { class: 'ls-small' }, 'Try:'), COUNTER_PRESETS.map(preset)), out, notes(PASSES_NOTE));
}

// ---------------------------------------------------------------- L2: count or percent (both trailheads), and the flyer
export function surveyBench(ctx) {
  const P = ctx.progress, asked = ['w-rel', 'w-creek', 'w-table', 'w-bar'];
  let mode = P.getData('survey', 'count');
  const box = el('div');
  function draw() {
    const open = done(P, asked), pc = mode === 'percent';
    const series = [{ label: `North Gate (${N_TOTAL} asked)`, values: NORTH }, { label: `Mill Creek (${C_TOTAL} asked)`, values: CREEK, pattern: 'stripe' }];
    const chart = barChart(KINDS, series, { percent: pc, max: pc ? 70 : 130, step: pc ? 10 : 20, axis: pc ? 'Percent of that trailhead’s visitors' : 'Visitors surveyed (count)', label: 'Main activity of visitors surveyed at the two trailheads.',
      conceal: pc && !open ? 'The percents appear here once you’ve answered the four questions on them below. Until then, compare the bar heights.' : null });
    put(box, chart, pc && open ? table(['Main activity', 'North Gate', 'Mill Creek'], KINDS.map((k, i) => [k, R(pct(NORTH[i], N_TOTAL)) + '%', R(pct(CREEK[i], C_TOTAL)) + '%']), 'Relative frequency: each count ÷ its own trailhead’s total.')
      : table(['Main activity', 'North Gate', 'Mill Creek'], [...KINDS.map((k, i) => [k, NORTH[i], CREEK[i]]), ['Total', N_TOTAL, C_TOTAL]], 'Counts: one answer per visitor.'));
  }
  draw();
  return el('div', { class: 'thc-tool' }, el('div', { class: 'thc-segbox' }, segs('Show', [{ label: 'Counts', value: 'count' }, { label: 'Percents', value: 'percent' }], mode, v => { mode = v; P.setData('survey', v, true); keepFocus(draw); })), box);
}
export function flyerBench(ctx) {
  const P = ctx.progress; let s = P.getData('flyer', 0);
  const pad = el('div'), out = el('div', { class: 'thc-live', 'aria-live': 'polite' });
  function draw() {
    put(pad, barChart(['Last summer', 'This summer'], [{ label: 'Average passes a day', values: FLYER }], { start: s, max: 100, step: s >= 75 ? 5 : s >= 40 ? 10 : 20, axis: 'Average passes a day', label: `The flyer’s bar chart, axis starting at ${s}.` }));
    put(out, tiles([['Drawn ratio', `${R(drawnRatio(s))}× as tall`, s ? 'is-warn' : 'is-on'], ['True ratio', `${R(TRUE_RATIO)}× (${R(pct(FLYER[1] - FLYER[0], FLYER[0]))}% more)`], ['Axis starts at', String(s)]]));
  }
  const sl = slider({ label: 'Where the axis starts', min: 0, max: 75, step: 5, value: s, unit: 'passes', onInput: v => { s = v; P.setData('flyer', s, true); draw(); } });
  draw();
  return el('div', { class: 'thc-tool' }, sl.node, el('div', { class: 'ls-actions' }, el('span', { class: 'ls-small' }, 'Try:'), [0, 40, 75].map(v => button(`From ${v}`, () => { s = v; sl.set(v); P.setData('flyer', s, true); keepFocus(draw); }, 'ls-btn--quiet'))), out, pad);
}

// ---------------------------------------------------------------- L3: the bin bench and the cumulative reader
export function binBench(ctx) {
  const P = ctx.progress; let st = { data: 'season', w: 100, split: false, ...(P.getData('bins', {}) || {}) };
  const box = el('div'), save = () => P.setData('bins', st, true);
  function draw() {
    const season = st.data === 'season', rows = season ? SEASON_ROWS.filter(r => r.day !== WEB_DAY) : LOG_ROWS;
    if (!season && st.w === 50 && !done(P, ['s-bins'])) { put(box, el('p', { class: 'ls-p thc-locked' }, 'Sort the log into bins of 50 yourself first: it’s a question below. This view opens once you’ve answered it. Try bins of 100 or 25 meanwhile.')); return; }
    const series = st.split ? [{ label: 'Weekdays', values: rows.filter(r => !r.weekend).map(r => r.passes) }, { label: 'Weekends', values: rows.filter(r => r.weekend).map(r => r.passes), pattern: 'stripe' }]
      : [{ label: 'Days', values: rows.map(r => r.passes) }];
    put(box, histogramPlot(series, { lo: 0, hi: 500, w: st.w, axis: `Passes per day (bins of ${st.w})`, countAxis: 'Days', unit: 'passes', label: season ? `The season: ${SEASONC.length} days.` : 'The 28-day log.', note: season ? SEASON_NOTE : null }),
      season ? notes(SEASON_NOTE) : null);
  }
  draw();
  const set = k => v => { st[k] = v; save(); keepFocus(draw); };
  return el('div', { class: 'thc-tool' },
    el('div', { class: 'thc-segbox' }, segs('Data', [{ label: 'The season', value: 'season' }, { label: 'The 28-day log', value: 'log' }], st.data, set('data')), segs('Bin width', [{ label: '100', value: 100 }, { label: '50', value: 50 }, { label: '25', value: 25 }], st.w, set('w')),
      segs('Groups', [{ label: 'All days', value: false }, { label: 'Weekdays and weekends', value: true }], st.split, set('split'))),
    el('div', { class: 'ls-actions' }, el('span', { class: 'ls-small' }, 'Presets:'), button('One lump', () => { st = { ...st, data: 'season', w: 100 }; save(); sync(); keepFocus(draw); }, 'ls-btn--quiet'), button('Two peaks', () => { st = { ...st, data: 'season', w: 25 }; save(); sync(); keepFocus(draw); }, 'ls-btn--quiet')),
    box);
  function sync() { const root = box.parentNode; if (!root) return; root.querySelectorAll('[role=radiogroup]').forEach(g => { const name = g.getAttribute('aria-label'), cur = name === 'Data' ? st.data : name === 'Bin width' ? st.w : st.split; const labels = { Data: ['season', 'log'], 'Bin width': [100, 50, 25], Groups: [false, true] }[name]; g.querySelectorAll('[role=radio]').forEach((b, i) => { const on = labels[i] === cur; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; }); }); }
}
export function cumulativeReader(ctx) {
  const P = ctx.progress; let x = P.getData('cum', 150);
  const pad = el('div'), out = el('div', { class: 'thc-live', 'aria-live': 'polite' });
  function draw() {
    const pt = SEASON_CUM.find(c => c.below === x), p = x === 0 ? 0 : pt.percent, n = x === 0 ? 0 : pt.count;
    put(pad, cumulativePlot(SEASON_CUM, { lo: 0, hi: 500, step: 50, axis: 'Passes per day', unit: 'passes', marker: x, label: `The season’s ${SEASONC.length} days.` }));
    put(out, tiles([['Passes (on the axis)', String(x)], ['Height: percent of days below', `${R(p)}%`, 'is-on'], ['Days below, of 100', String(n)]]));
  }
  const sl = slider({ label: 'Marker', min: 0, max: 500, step: 50, value: x, unit: 'passes', onInput: v => { x = v; P.setData('cum', x, true); draw(); } });
  draw();
  return el('div', { class: 'thc-tool' }, sl.node, el('div', { class: 'ls-actions' }, el('span', { class: 'ls-small' }, 'Try:'), [100, 200].map(v => button(`At ${v}`, () => { x = v; sl.set(v); P.setData('cum', x, true); keepFocus(draw); }, 'ls-btn--quiet'))), out, pad, notes(SEASON_NOTE));
}

// ---------------------------------------------------------------- L4: drag a day
export function dragDay(ctx) {
  // The IQR is shown for all 20 weekdays (spec Addendum 1): with only five values each half holds two,
  // so the dragged day would move Q3 almost one for one and the tile would contradict the lesson.
  const P = ctx.progress, base = weekdays(4), tue = WD.indexOf(base[1]); let t = P.getData('drag', 100);
  const pad = el('div'), out = el('div', { class: 'thc-live', 'aria-live': 'polite' });
  function draw() {
    const a = [base[0], t, ...base.slice(2)], s = K.summary(a), all = WD.map((v, i) => (i === tue ? t : v)), s20 = K.summary(all);
    put(pad, dotPlot(a, { lo: 50, hi: 500, step: 50, axis: 'Passes per weekday', unit: 'passes', hollow: [t], markers: [{ value: s.mean, label: 'Mean' }, { value: s.median, label: 'Median' }], label: `Week 4’s weekdays with Tuesday at ${t}. Tuesday is the hollow dot.` }));
    put(out, el('p', { class: 'ls-small' }, 'Week 4’s five weekdays:'), tiles([['Mean', R(s.mean), 'is-on'], ['Median', R(s.median), 'is-on'], ['Range', R(s.range)], ['Standard deviation', R(sd(a))]]),
      el('p', { class: 'ls-small' }, `All ${WD.length} weekdays, with this Tuesday among them:`), tiles([['Median', R(s20.median)], ['IQR', R(s20.iqr), 'is-on'], ['Range', R(s20.range)]]),
      el('p', { class: 'ls-small' }, `The IQR is shown for all ${WD.length} weekdays. With only five values, each half holds two, so one day can move a quartile a long way.`));
  }
  const sl = slider({ label: 'Tuesday’s count', min: 60, max: 500, step: 20, value: t, unit: 'passes', onInput: v => { t = v; P.setData('drag', t, true); draw(); } });
  draw();
  return el('div', { class: 'thc-tool' }, el('p', { class: 'ls-small' }, `Week 4’s other weekdays stay at ${[base[0], ...base.slice(2)].join(', ')}.`), sl.node,
    el('div', { class: 'ls-actions' }, el('span', { class: 'ls-small' }, 'Try:'), [100, 400].map(v => button(`Tuesday ${v}`, () => { t = v; sl.set(v); P.setData('drag', t, true); keepFocus(draw); }, 'ls-btn--quiet'))), out, pad);
}

// ---------------------------------------------------------------- L5: the evidence board
const HOUR = h => (h === 0 ? '12a' : h < 12 ? h + 'a' : h === 12 ? '12p' : (h - 12) + 'p');
const isNight = h => h >= 20 || h < 5;
export function hourlyChart(hours, label) {
  const W = 640, H = 220, L = 40, R2 = 10, Tp = 14, B = 44, pw = W - L - R2, ph = H - Tp - B, top = Math.max(10, Math.ceil(Math.max(...hours) / 10) * 10), bw = pw / 24, Y = v => Tp + ph - v / top * ph, idp = uid('night');
  const kids = [svg('defs', null, svg('pattern', { id: idp, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, svg('rect', { width: 6, height: 6, class: 'ls-sp-stripe-bg' }), svg('line', { x1: 0, y1: 0, x2: 0, y2: 6, class: 'ls-sp-stripe' }))),
    svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-sp-bg' })];
  for (let v = 0; v <= top; v += top / 5) kids.push(svg('line', { x1: L, y1: Y(v), x2: W - R2, y2: Y(v), class: 'ls-sp-grid' }), svg('text', { x: L - 6, y: Y(v) + 4, class: 'ls-sp-tick ls-sp-tick--y' }, String(v)));
  hours.forEach((v, h) => { if (v) kids.push(svg('rect', { x: L + h * bw + 1, y: Y(v), width: bw - 2, height: Tp + ph - Y(v), class: 'ls-sp-bar' + (isNight(h) ? ' ls-sp-bar--stripe' : ''), style: isNight(h) ? { fill: `url(#${idp})` } : null })); if (h % 3 === 0) kids.push(svg('text', { x: L + h * bw + bw / 2, y: H - B + 16, class: 'ls-sp-tick' }, HOUR(h))); });
  kids.push(svg('line', { x1: L, y1: Tp + ph, x2: W - R2, y2: Tp + ph, class: 'ls-sp-axis' }), svg('text', { x: L + pw / 2, y: H - 8, class: 'ls-sp-axtitle' }, 'Hour of the day (night hours, 8 pm to 5 am, striped)'));
  const desc = `${label} Passes in each hour from midnight: ${hours.join(', ')}. Total ${K.sum(hours)}; between 8 pm and 5 am, ${night(hours)}.`;
  return el('figure', { class: 'ls-sp' }, svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': desc }, kids),
    el('details', { class: 'ls-sp-alt' }, el('summary', null, 'Show the values as a table'), table(['Hour', 'Passes'], hours.map((v, h) => [HOUR(h) + (isNight(h) ? ' (night)' : ''), v]))));
}
export const BOARD_AFTER = ['o-five', 'o-fence', 'o-flags', 'o-whisker'];
export const decisionsOf = P => P.getData('decisions', {}) || {};
export const choiceOf = (P, id) => (decisionsOf(P)[id] || {}).choice || null;
const dec = P => Object.fromEntries(Object.entries(decisionsOf(P)).map(([k, v]) => [k, v.choice]));
export function decidedLists(P) { const d = dec(P); return { all: applyDecisions(() => true, d), weekdays: applyDecisions(r => !r.weekend, d), weekends: applyDecisions(r => r.weekend, d) }; }
export function evidenceBoard(ctx) {
  // Closed until the four questions above it are answered (spec Addendum 1): the board's flagged
  // points, whiskers and case list would otherwise give away o-flags and o-whisker.
  if (!done(ctx.progress, BOARD_AFTER)) return el('div', { class: 'thc-tool thc-board' }, el('p', { class: 'ls-small' }, 'The evidence board opens once you’ve answered the four questions above: the five-number summary, the fences, the flags and the whisker.'));
  const P = ctx.progress; let st = { all: true, weekdays: true, weekends: true, fences: false, open: 'web', ...(P.getData('board', {}) || {}) };
  const save = () => P.setData('board', st, true), plots = el('div'), sums = el('div'), cs = el('div'), msg = el('p', { class: 'ls-small', role: 'status', 'aria-live': 'polite' });
  const qOpen = done(P, ['o-five', 'o-fence']), cleanOpen = done(P, ['o-clean']), nightOpen = done(P, ['o-night']);
  function drawPlots() {
    const L = decidedLists(P), rows = [['all', 'All days'], ['weekdays', 'Weekdays'], ['weekends', 'Weekends']].filter(([k]) => st[k]).map(([k, label]) => ({ label, values: L[k] }));
    if (!rows.length) { put(plots, el('p', { class: 'ls-small' }, 'Tick at least one group to draw its box plot.')); return; }
    put(plots, boxPlots(rows, { lo: 0, hi: 500, step: 50, axis: 'Passes per day', unit: 'passes', fences: st.fences, label: 'The log’s box plots, after your decisions.',
      conceal: qOpen ? null : 'The quartiles and fences appear here once you’ve answered the five-number summary and fence questions below. Flagged days already show as hollow points.' }));
    const anyRemoved = Object.values(dec(P)).includes('remove');
    put(sums, qOpen ? table(['Group', 'Days', 'Median', 'IQR', 'Mean', 'SD', 'Fences', 'Flagged'], rows.map(r => { const s = K.summary(r.values), f = K.fences(r.values), concealRow = anyRemoved && !cleanOpen;
      return [r.label, s.n, concealRow ? '…' : R(s.median), concealRow ? '…' : R(s.iqr), concealRow ? '…' : R(s.mean), concealRow ? '…' : R(sd(r.values)), concealRow ? '…' : `${R(f.lo)} to ${R(f.hi)}`, K.flagged(r.values).join(', ') || 'none']; }),
      anyRemoved && !cleanOpen ? 'Summaries after a removal appear once you’ve answered the question on the cleaned weekdays.' : 'Summaries after your decisions.') : null);
  }
  function drawCase() {
    const C = CASES.find(c => c.id === st.open), r = C.row, d = decisionsOf(P)[C.id] || {}, name = uid('dec'), rid = uid('why');
    const why = el('textarea', { id: rid, class: 'ls-textarea', rows: 2, 'data-fk': 'why' }); why.value = d.reason || '';
    const radio = (v, label) => { const i = uid('o'); return el('label', { class: 'ls-choice', for: i }, el('input', { type: 'radio', id: i, name, value: v, checked: d.choice === v ? 'checked' : null }), el('span', null, label)); };
    const fs = el('fieldset', { class: 'ls-choices ls-choices--inline' }, el('legend', { class: 'ls-small' }, 'Your decision'), radio('keep', 'Keep it, with a note'), radio('remove', 'Remove it, with a reason'));
    const nightShare = pct(night(C.hours), r.passes);
    put(cs, el('h4', { class: 'ls-h3' }, `Week ${r.week}, ${r.day}: ${r.passes} passes`),
      hourlyChart(C.hours, `The hourly log for week ${r.week}, ${r.day}.`),
      tiles([['Weather', `${r.weather}, high ${r.temp} °F`], ['Calendar', C.calendar], ['Technician’s notes', C.note], ['8 pm to 5 am', C.id !== 'web' || nightOpen ? `${night(C.hours)} passes (${R(nightShare, 1)}%)` : `${night(C.hours)} passes (the percent: a question below)`]]),
      C.id === 'web' ? notes(FAULT_NOTE) : null,
      fs, el('div', { class: 'ls-field ls-field--wide' }, el('label', { for: rid }, 'Your reason, in a few words (it goes in your brief)'), why),
      el('div', { class: 'ls-actions' }, button('Save the decision', () => {
        const c = fs.querySelector('input:checked'), words = why.value.trim().split(/\s+/).filter(Boolean).length;
        if (!c) { msg.textContent = 'Choose keep or remove first.'; return; }
        if (words < 3) { msg.textContent = 'Write a reason of at least a few words first: it goes in your brief.'; return; }
        P.setData('decisions', { ...decisionsOf(P), [C.id]: { choice: c.value, reason: why.value.trim() } }, true);
        msg.textContent = `Saved: ${c.value === 'keep' ? 'kept' : 'removed'}. The box plots, the summaries and your brief now use this decision. You can change it any time.`;
        drawPlots(); drawList();
      }, 'ls-btn--primary')), msg);
  }
  const list = el('div');
  function drawList() {
    const d = decisionsOf(P);
    put(list, segs('Flagged day', CASES.map(c => ({ label: `Wk ${c.row.week} ${c.row.day3}: ${c.row.passes}${d[c.id] ? (d[c.id].choice === 'keep' ? ' · kept' : ' · removed') : ''}`, value: c.id })), st.open, v => { st.open = v; save(); msg.textContent = ''; keepFocus(drawCase); }));
  }
  const check = (k, label) => { const i = uid('c'), c = el('input', { type: 'checkbox', id: i, checked: st[k] ? 'checked' : null, 'data-fk': k, disabled: k === 'fences' && !qOpen ? 'disabled' : null }); c.addEventListener('change', () => { st[k] = c.checked; save(); keepFocus(drawPlots); }); return el('label', { class: 'thc-check', for: i }, c, ' ', label); };
  drawPlots(); drawList(); drawCase();
  return el('div', { class: 'thc-tool thc-board' },
    el('div', { class: 'thc-checks', role: 'group', 'aria-label': 'Groups and fences' }, check('all', 'All days'), check('weekdays', 'Weekdays'), check('weekends', 'Weekends'), check('fences', qOpen ? 'Show fences' : 'Show fences (after the fence question)')),
    plots, sums, el('h4', { class: 'ls-h3' }, 'Open a flagged day'), list, cs);
}

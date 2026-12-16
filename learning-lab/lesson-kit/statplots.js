// Lesson kit: statistics graphs drawn from data. Every position comes from a
// value computed by stats.js; a drawing never decides a result. Each graph is
// a <figure> with an SVG (or, for a stemplot, a table) whose screen-reader
// label describes it (shape facts, centre, spread and flagged values where the
// caller gives them), and a "Show the values as a table" alternative.
// Groups are told apart by pattern and words (solid and striped bars, hollow
// points with their value beside them), never by colour alone. Nothing
// animates. Axes carry a title with units.
//
// Pure part (no DOM), for tests and for words:
//   ticks(lo, hi, step) -> [values]           axis ticks from lo to hi
//   dotPlotModel(values, o) -> { stacks: [{ value, count }], lo, hi, desc, head, rows }
//   stemplotModel(values, o) -> { plot (stats.stemplot), lines: ['8 | 4 7', …], key, desc }
//   histogramModel(series, o) -> { bins: [{ from, to, counts: [..], total }], max, desc, head, rows }
//   boxPlotModel(rows, o) -> [{ label, five: { min, q1, median, q3, max }, fences, whiskers, flagged, desc }]
//   barChartModel(categories, series, o) -> { bars: [{ category, series, value, height }], drawnRatio(i, j), desc, head, rows }
//   cumulativeModel(points, o) -> { points: [[x, percent]], at(x), desc, head, rows }
//
// Drawing part (dom.js only), each -> <figure class="ls-sp">:
//   dotPlot(values, { lo, hi, step, axis, unit, hollow: [values], markers: [{ value, label }], label })
//   stemplotTable(values, { unit, hi, lo, key: [stem, leaf, 'means 84 passes'], label })
//   histogramPlot(series, { lo, hi, w, axis, countAxis, percent, label, note })
//       series: [{ label, values, pattern: 'solid' | 'stripe' }]  (one or two, stacked)
//   boxPlots(rows, { lo, hi, step, axis, fences: bool, label })  rows: [{ label, values }]
//   barChart(categories, series, { percent, start, max, step, axis, label })
//       series: [{ label, values: [one per category], pattern }]  (one or two, side by side)
//   cumulativePlot(points, { lo, hi, step, axis, marker, label })  points: stats.cumulative(…)
//   conceal (barChart and boxPlots): a sentence shown in place of the values a
//       question still asks for: no value labels, fences or table, only the
//       bars or boxes (flagged points keep their values). The caller decides
//       when to stop concealing, e.g. once the question is answered.
//
// Styles: lesson-kit.css (.ls-sp-*). A striped bar's pattern is set inline, so the
// stylesheet's bar fill can't hide it. Names no lab.

import { el, svg } from './dom.js';
import { tally, histogram, summary, fences, flagged, whiskers, stemplot } from './stats.js';

const nf = x => { const r = Math.round(x * 100) / 100; return String(r).replace('-', '−'); };
const said = x => String(nf(x)).replace('−', 'minus ');
export function ticks(lo, hi, step) { const out = []; for (let v = lo; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6); return out; }
const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ls-sp-table' }, caption ? el('caption', { class: 'ls-small' }, caption) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => (i ? el('td', { class: 'ls-sp-num' }, String(c)) : el('th', { scope: 'row' }, String(c)))))))));
const figure = (graphic, desc, head, rows, cls) => el('figure', { class: 'ls-sp' + (cls ? ' ' + cls : '') }, graphic,
  el('details', { class: 'ls-sp-alt' }, el('summary', null, 'Show the values as a table'), el('p', { class: 'ls-small' }, desc), table(head, rows)));
const T = (x, y, text, cls, extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, text);
const stripes = idp => svg('defs', null, svg('pattern', { id: idp, width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
  svg('rect', { x: 0, y: 0, width: 7, height: 7, class: 'ls-sp-stripe-bg' }), svg('line', { x1: 0, y1: 0, x2: 0, y2: 7, class: 'ls-sp-stripe' })));
let uid = 0;
const pid = () => 'ls-sp-p' + (++uid);
const unitWord = o => (o.unit ? ' ' + o.unit : '');

// ---------------------------------------------------------------- dot plot
export function dotPlotModel(values, o = {}) {
  const stacks = tally(values), lo = o.lo ?? Math.min(...values), hi = o.hi ?? Math.max(...values), u = unitWord(o);
  const hollow = (o.hollow || []).filter(v => values.includes(v));
  const desc = `${o.label ? o.label + ' ' : ''}A dot plot of ${values.length} values from ${said(Math.min(...values))} to ${said(Math.max(...values))}${u}, one dot each.`
    + (hollow.length ? ` Drawn hollow and labelled: ${hollow.map(said).join(', ')}.` : '') + (o.markers || []).map(m => ` ${m.label}: ${said(m.value)}.`).join('');
  return { stacks, lo, hi, desc, head: [o.axis || 'Value', 'Dots'], rows: stacks.map(s => [nf(s.value), s.count]) };
}
export function dotPlot(values, o = {}) {
  const M = dotPlotModel(values, o), W = 640, L = 24, R = 24, tallest = Math.max(...M.stacks.map(s => s.count)), r = 6, gap = 14, top = 30;
  const H = top + tallest * gap + 74, base = H - 58, X = v => L + (v - M.lo) / ((M.hi - M.lo) || 1) * (W - L - R);
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-sp-bg' }), svg('line', { x1: L, y1: base + 10, x2: W - R, y2: base + 10, class: 'ls-sp-axis' })];
  for (const v of ticks(M.lo, M.hi, o.step || ((M.hi - M.lo) / 10 || 1))) kids.push(svg('line', { x1: X(v), y1: base + 10, x2: X(v), y2: base + 16, class: 'ls-sp-axis' }), T(X(v), base + 30, nf(v), 'ls-sp-tick'));
  kids.push(T(W / 2, H - 8, o.axis || 'Value', 'ls-sp-axtitle'));
  const hollow = new Set(o.hollow || []);
  for (const s of M.stacks) for (let k = 0; k < s.count; k++) {
    const cy = base - k * gap, open = hollow.has(s.value);
    kids.push(svg('circle', { cx: X(s.value), cy, r, class: 'ls-sp-dot' + (open ? ' ls-sp-dot--open' : '') }));
    if (open && k === s.count - 1) kids.push(T(X(s.value), cy - 11, nf(s.value), 'ls-sp-val'));
  }
  (o.markers || []).forEach((m, i) => { const x = X(m.value); kids.push(svg('line', { x1: x, y1: top - 6, x2: x, y2: base + 10, class: 'ls-sp-marker' + (i % 2 ? ' ls-sp-marker--alt' : '') }), T(x, 14 + (i % 2) * 13, `${m.label} ${nf(m.value)}`, 'ls-sp-mlabel')); });
  return figure(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': M.desc }, kids), M.desc, M.head, M.rows, 'ls-sp--dots');
}

// ---------------------------------------------------------------- stemplot (a table, so every digit can be read)
export function stemplotModel(values, o = {}) {
  const plot = stemplot(values, o), u = unitWord(o);
  const [ks, kl, kt] = o.key || (plot.stems.length ? [plot.stems[0].stem, plot.stems[0].leaves[0] ?? 0, null] : [0, 0, null]);
  const key = `Key: ${ks} | ${kl} means ${kt || (ks * plot.unit + kl) + u}`;
  const lines = plot.stems.map(s => `${s.stem} | ${s.leaves.join(' ')}`.trimEnd());
  const desc = `${o.label ? o.label + ' ' : ''}A stemplot of ${values.length} values. ${key}. ` + plot.stems.map(s => `Stem ${s.stem}: ${s.leaves.length ? 'leaves ' + s.leaves.join(', ') : 'no leaves'}`).join('. ') + '.'
    + (plot.hi.length ? ` Listed apart, high: ${plot.hi.join(', ')}.` : '') + (plot.lo.length ? ` Listed apart, low: ${plot.lo.join(', ')}.` : '');
  return { plot, lines, key, desc };
}
export function stemplotTable(values, o = {}) {
  const M = stemplotModel(values, o);
  const t = el('table', { class: 'ls-sp-stem', 'aria-label': M.desc },
    el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Stem'), el('th', { scope: 'col' }, 'Leaves'))),
    el('tbody', null, M.plot.stems.map(s => el('tr', null, el('th', { scope: 'row' }, String(s.stem)), el('td', null, s.leaves.join(' ') || ' '))),
      M.plot.lo.length ? el('tr', null, el('th', { scope: 'row' }, 'LO'), el('td', null, M.plot.lo.join(', '))) : null,
      M.plot.hi.length ? el('tr', null, el('th', { scope: 'row' }, 'HI'), el('td', null, M.plot.hi.join(', '))) : null));
  return el('figure', { class: 'ls-sp ls-sp--stem' }, el('div', { class: 'ls-table-wrap' }, t), el('figcaption', { class: 'ls-small' }, M.key));
}

// ---------------------------------------------------------------- histogram (one or two groups, stacked)
export function histogramModel(series, o = {}) {
  const per = series.map(s => histogram(s.values, o.lo, o.hi, o.w)), n = series.reduce((t, s) => t + s.values.length, 0);
  const bins = per[0].map((b, i) => ({ from: b.from, to: b.to, counts: per.map(p => p[i].count), total: per.reduce((t, p) => t + p[i].count, 0) }));
  const max = Math.max(1, ...bins.map(b => b.total)), u = unitWord(o), pc = c => (o.percent ? nf(100 * c / n) + '%' : String(c));
  const desc = `${o.label ? o.label + ' ' : ''}A histogram of ${n} values in bins ${nf(o.w)} wide, from ${nf(o.lo)} to ${nf(o.hi)}${u}. Each bin includes its left edge.`
    + (series.length > 1 ? ` Bars are split into ${series.map(s => `${s.label} (${s.pattern === 'stripe' ? 'striped' : 'solid'})`).join(' and ')}.` : '')
    + ' ' + bins.map(b => `${nf(b.from)} up to ${nf(b.to)}: ${pc(b.total)}`).join('; ') + '.' + (o.note ? ' ' + o.note : '');
  const head = ['Bin', ...(series.length > 1 ? series.map(s => s.label) : []), o.percent ? 'Percent' : 'Count'];
  const rows = bins.map(b => [`${nf(b.from)} up to ${nf(b.to)}`, ...(series.length > 1 ? b.counts : []), pc(b.total)]);
  return { bins, max, n, desc, head, rows };
}
export function histogramPlot(series, o = {}) {
  const M = histogramModel(series, o), W = 640, H = 300, L = 56, R = 16, Tp = 18, B = 62, pw = W - L - R, ph = H - Tp - B;
  const top = o.percent ? Math.ceil(100 * M.max / M.n / 5) * 5 : M.max, val = c => (o.percent ? 100 * c / M.n : c), Y = v => Tp + ph - v / (top || 1) * ph, bw = pw / M.bins.length;
  const ids = series.map(s => (s.pattern === 'stripe' ? pid() : null)), kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-sp-bg' })];
  ids.forEach(i => i && kids.push(stripes(i)));
  const step = o.countStep || Math.max(1, Math.ceil(top / 6 / (o.percent ? 5 : 1)) * (o.percent ? 5 : 1));
  for (const v of ticks(0, top, step)) kids.push(svg('line', { x1: L, y1: Y(v), x2: W - R, y2: Y(v), class: 'ls-sp-grid' }), T(L - 8, Y(v) + 4, nf(v), 'ls-sp-tick ls-sp-tick--y'));
  M.bins.forEach((b, i) => {
    let acc = 0;
    b.counts.forEach((c, k) => { if (!c) return; const y1 = Y(val(acc + c)), y0 = Y(val(acc)); acc += c;
      kids.push(svg('rect', { x: L + i * bw, y: y1, width: bw, height: y0 - y1, class: 'ls-sp-bar' + (ids[k] ? ' ls-sp-bar--stripe' : ''), style: ids[k] ? { fill: `url(#${ids[k]})` } : null })); });
  });
  const every = Math.ceil(M.bins.length / 10);
  M.bins.forEach((b, i) => { if (i % every === 0) kids.push(T(L + i * bw, H - B + 18, nf(b.from), 'ls-sp-tick')); });
  kids.push(T(W - R, H - B + 18, nf(M.bins[M.bins.length - 1].to), 'ls-sp-tick'), svg('line', { x1: L, y1: Tp + ph, x2: W - R, y2: Tp + ph, class: 'ls-sp-axis' }),
    T(L + pw / 2, H - 22, o.axis || 'Value', 'ls-sp-axtitle'), T(14, Tp + ph / 2, o.countAxis || (o.percent ? 'Percent' : 'Count'), 'ls-sp-axtitle', { transform: `rotate(-90 14 ${Tp + ph / 2})` }));
  if (series.length > 1) series.forEach((s, k) => { const x = L + 8 + k * 170; kids.push(svg('rect', { x, y: H - 14, width: 14, height: 10, class: 'ls-sp-bar' + (ids[k] ? ' ls-sp-bar--stripe' : ''), style: ids[k] ? { fill: `url(#${ids[k]})` } : null }), T(x + 20, H - 5, s.label + (s.pattern === 'stripe' ? ' (striped)' : ' (solid)'), 'ls-sp-legend')); });
  return figure(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': M.desc }, kids), M.desc, M.head, M.rows, 'ls-sp--hist');
}

// ---------------------------------------------------------------- box plots on one scale
export function boxPlotModel(rows, o = {}) {
  const u = unitWord(o);
  return rows.map(r => {
    const s = summary(r.values), f = fences(r.values), w = whiskers(r.values), fl = flagged(r.values);
    const desc = `${r.label}: ${r.values.length} values. Minimum ${said(s.min)}, Q1 ${said(s.q1)}, median ${said(s.median)}, Q3 ${said(s.q3)}, maximum ${said(s.max)}${u}.`
      + (fl.length ? ` Flagged by the 1.5 × IQR rule and drawn as points: ${fl.map(said).join(', ')}. The whiskers end at ${said(w.lo)} and ${said(w.hi)}.` : ' Nothing is flagged.')
      + (o.fences ? ` Fences: ${said(f.lo)} and ${said(f.hi)}.` : '');
    return { label: r.label, five: { min: s.min, q1: s.q1, median: s.median, q3: s.q3, max: s.max }, fences: f, whiskers: w, flagged: fl, desc };
  });
}
export function boxPlots(rows, o = {}) {
  const M = boxPlotModel(rows, o), W = 640, L = 110, R = 20, rowH = 74, H = M.length * rowH + 64, X = v => L + (v - o.lo) / (o.hi - o.lo) * (W - L - R);
  const cx = v => Math.max(L - 6, Math.min(W - R + 6, X(v)));
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-sp-bg' })];
  for (const v of ticks(o.lo, o.hi, o.step || (o.hi - o.lo) / 10)) kids.push(svg('line', { x1: X(v), y1: 12, x2: X(v), y2: H - 50, class: 'ls-sp-grid' }), T(X(v), H - 34, nf(v), 'ls-sp-tick'));
  kids.push(T(L + (W - L - R) / 2, H - 10, o.axis || 'Value', 'ls-sp-axtitle'));
  M.forEach((b, i) => {
    const y = 20 + i * rowH + 26, h = 30, { q1, median, q3 } = b.five;
    kids.push(T(L - 12, y + 5, b.label, 'ls-sp-rowlabel'),
      svg('line', { x1: X(b.whiskers.lo), y1: y, x2: X(q1), y2: y, class: 'ls-sp-whisker' }), svg('line', { x1: X(q3), y1: y, x2: X(b.whiskers.hi), y2: y, class: 'ls-sp-whisker' }),
      svg('line', { x1: X(b.whiskers.lo), y1: y - 9, x2: X(b.whiskers.lo), y2: y + 9, class: 'ls-sp-whisker' }), svg('line', { x1: X(b.whiskers.hi), y1: y - 9, x2: X(b.whiskers.hi), y2: y + 9, class: 'ls-sp-whisker' }),
      svg('rect', { x: X(q1), y: y - h / 2, width: Math.max(1, X(q3) - X(q1)), height: h, class: 'ls-sp-box' }), svg('line', { x1: X(median), y1: y - h / 2, x2: X(median), y2: y + h / 2, class: 'ls-sp-median' }));
    for (const v of b.flagged) kids.push(svg('circle', { cx: cx(v), cy: y, r: 6, class: 'ls-sp-dot ls-sp-dot--open' }), T(cx(v), y - 12, nf(v), 'ls-sp-val'));
    if (o.fences && !o.conceal) for (const v of [b.fences.lo, b.fences.hi]) if (v >= o.lo && v <= o.hi) kids.push(svg('line', { x1: X(v), y1: y - 22, x2: X(v), y2: y + 22, class: 'ls-sp-fence' }), T(X(v), y + 34, 'fence ' + nf(v), 'ls-sp-ftext'));
  });
  // o.conceal: a sentence shown instead of the quartiles and fences (no fences, no table), for values a question still asks for. Flagged points keep their values.
  if (o.conceal) { const d = `${o.label ? o.label + ' ' : ''}Box plots on one scale for ${M.map(b => b.label).join(', ')}.` + M.map(b => (b.flagged.length ? ` ${b.label}: drawn as points, ${b.flagged.map(said).join(', ')}.` : '')).join('') + ' ' + o.conceal;
    return el('figure', { class: 'ls-sp ls-sp--box' }, svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': d }, kids), el('p', { class: 'ls-small' }, o.conceal)); }
  const desc = (o.label ? o.label + ' ' : '') + 'Box plots on one scale' + (o.unit ? ', in' + unitWord(o) : '') + '. ' + M.map(b => b.desc).join(' ');
  const head = ['Group', 'Min', 'Q1', 'Median', 'Q3', 'Max', ...(o.fences ? ['Fences'] : []), 'Flagged'];
  const trs = M.map(b => [b.label, nf(b.five.min), nf(b.five.q1), nf(b.five.median), nf(b.five.q3), nf(b.five.max), ...(o.fences ? [`${nf(b.fences.lo)} to ${nf(b.fences.hi)}`] : []), b.flagged.map(nf).join(', ') || 'none']);
  return figure(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': desc }, kids), desc, head, trs, 'ls-sp--box');
}

// ---------------------------------------------------------------- bar chart (categories; counts or percents; any axis start)
export function barChartModel(categories, series, o = {}) {
  const start = o.start || 0, totals = series.map(s => s.values.reduce((t, v) => t + v, 0));
  const value = (k, i) => (o.percent ? 100 * series[k].values[i] / totals[k] : series[k].values[i]);
  const bars = categories.flatMap((c, i) => series.map((s, k) => ({ category: c, series: s.label, value: value(k, i), height: Math.max(0, value(k, i) - start) })));
  const drawnRatio = (a, b) => bars[a].height / bars[b].height, trueRatio = (a, b) => bars[a].value / bars[b].value;
  const what = o.percent ? 'percent of each group' : 'count';
  const desc = `${o.label ? o.label + ' ' : ''}A bar chart of the ${what}, one bar per ${series.length > 1 ? 'group in each category' : 'category'}, with the axis starting at ${nf(start)}. `
    + categories.map((c, i) => `${c}: ${series.map((s, k) => `${series.length > 1 ? s.label + ' ' : ''}${nf(value(k, i))}${o.percent ? '%' : ''}`).join(', ')}`).join('; ') + '.';
  const head = ['Category', ...series.map(s => (s.label || 'Value') + (o.percent ? ' (%)' : ''))];
  const rows = categories.map((c, i) => [c, ...series.map((s, k) => nf(value(k, i)))]);
  return { bars, drawnRatio, trueRatio, desc, head, rows, start };
}
export function barChart(categories, series, o = {}) {
  const M = barChartModel(categories, series, o), W = 640, H = 300, L = 58, R = 14, Tp = 18, B = 70, pw = W - L - R, ph = H - Tp - B;
  const top = o.max ?? Math.max(...M.bars.map(b => b.value)), start = M.start, Y = v => Tp + ph - (v - start) / ((top - start) || 1) * ph;
  const ids = series.map(s => (s.pattern === 'stripe' ? pid() : null)), kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-sp-bg' })];
  ids.forEach(i => i && kids.push(stripes(i)));
  for (const v of ticks(start, top, o.step || ((top - start) / 5 || 1))) kids.push(svg('line', { x1: L, y1: Y(v), x2: W - R, y2: Y(v), class: 'ls-sp-grid' }), T(L - 8, Y(v) + 4, nf(v), 'ls-sp-tick ls-sp-tick--y'));
  const slot = pw / categories.length, bw = Math.min(70, (slot - 18) / series.length);
  categories.forEach((c, i) => {
    series.forEach((s, k) => { const b = M.bars[i * series.length + k], x = L + i * slot + (slot - bw * series.length) / 2 + k * bw, y = Y(Math.max(start, b.value));
      kids.push(svg('rect', { x, y, width: bw - 3, height: Tp + ph - y, class: 'ls-sp-bar' + (ids[k] ? ' ls-sp-bar--stripe' : ''), style: ids[k] ? { fill: `url(#${ids[k]})` } : null }));
      if (o.values !== false && !o.conceal) kids.push(T(x + (bw - 3) / 2, y - 5, nf(b.value) + (o.percent ? '%' : ''), 'ls-sp-val')); });
    kids.push(T(L + i * slot + slot / 2, H - B + 18, c, 'ls-sp-tick ls-sp-cat'));
  });
  kids.push(svg('line', { x1: L, y1: Tp + ph, x2: W - R, y2: Tp + ph, class: 'ls-sp-axis' }), T(14, Tp + ph / 2, o.axis || (o.percent ? 'Percent' : 'Count'), 'ls-sp-axtitle', { transform: `rotate(-90 14 ${Tp + ph / 2})` }));
  if (start) kids.push(T(L + 4, Tp + ph - 6, `axis starts at ${nf(start)}`, 'ls-sp-warn'));
  if (series.length > 1) series.forEach((s, k) => { const x = L + 8 + k * 190; kids.push(svg('rect', { x, y: H - 18, width: 14, height: 10, class: 'ls-sp-bar' + (ids[k] ? ' ls-sp-bar--stripe' : ''), style: ids[k] ? { fill: `url(#${ids[k]})` } : null }), T(x + 20, H - 9, s.label + (s.pattern === 'stripe' ? ' (striped)' : ' (solid)'), 'ls-sp-legend')); });
  // o.conceal: a sentence shown instead of the values (no labels on the bars, no table), for a value a question still asks for.
  if (o.conceal) return el('figure', { class: 'ls-sp ls-sp--bar' }, svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': `${o.label ? o.label + ' ' : ''}A bar chart of ${categories.join(', ')}. ${o.conceal}` }, kids), el('p', { class: 'ls-small' }, o.conceal));
  return figure(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': M.desc }, kids), M.desc, M.head, M.rows, 'ls-sp--bar');
}

// ---------------------------------------------------------------- cumulative relative frequency graph
// points: stats.cumulative(…) ([{ below, percent }]); the graph starts at (lo, 0).
export function cumulativeModel(points, o = {}) {
  const lo = o.lo ?? 0, pts = [[lo, 0], ...points.map(p => [p.below, p.percent])], u = unitWord(o);
  const at = x => { const p = pts.find(q => Math.abs(q[0] - x) < 1e-9); if (p) return p[1]; for (let i = 1; i < pts.length; i++) if (x < pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return 100; };
  const desc = `${o.label ? o.label + ' ' : ''}A cumulative relative frequency graph: the height at each value is the percent of values below it. ` + points.map(p => `Below ${nf(p.below)}${u}: ${nf(p.percent)}%`).join('; ') + '.';
  return { points: pts, at, desc, head: [`Below${u ? ' (' + u.trim() + ')' : ''}`, 'Percent below'], rows: points.map(p => [nf(p.below), nf(p.percent) + '%']) };
}
export function cumulativePlot(points, o = {}) {
  const M = cumulativeModel(points, o), W = 640, H = 300, L = 58, R = 18, Tp = 16, B = 62, pw = W - L - R, ph = H - Tp - B, lo = o.lo ?? 0, hi = o.hi ?? points[points.length - 1].below;
  const X = v => L + (v - lo) / (hi - lo) * pw, Y = p => Tp + ph - p / 100 * ph, kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-sp-bg' })];
  for (const p of ticks(0, 100, 20)) kids.push(svg('line', { x1: L, y1: Y(p), x2: W - R, y2: Y(p), class: 'ls-sp-grid' }), T(L - 8, Y(p) + 4, p + '%', 'ls-sp-tick ls-sp-tick--y'));
  for (const v of ticks(lo, hi, o.step || (hi - lo) / 10)) kids.push(T(X(v), H - B + 18, nf(v), 'ls-sp-tick'));
  kids.push(svg('polyline', { points: M.points.map(([x, p]) => `${X(x)},${Y(p)}`).join(' '), class: 'ls-sp-line' }), ...M.points.map(([x, p]) => svg('circle', { cx: X(x), cy: Y(p), r: 3.5, class: 'ls-sp-dot' })),
    svg('line', { x1: L, y1: Tp + ph, x2: W - R, y2: Tp + ph, class: 'ls-sp-axis' }), T(L + pw / 2, H - 22, o.axis || 'Value', 'ls-sp-axtitle'),
    T(14, Tp + ph / 2, 'Percent below', 'ls-sp-axtitle', { transform: `rotate(-90 14 ${Tp + ph / 2})` }));
  if (o.marker !== undefined && o.marker !== null) { const x = X(o.marker), p = M.at(o.marker);
    kids.push(svg('line', { x1: x, y1: Tp + ph, x2: x, y2: Y(p), class: 'ls-sp-marker' }), svg('line', { x1: L, y1: Y(p), x2: x, y2: Y(p), class: 'ls-sp-marker' }), T(x + 6, Y(p) - 6, `${nf(p)}% below ${nf(o.marker)}`, 'ls-sp-mlabel ls-sp-mlabel--start')); }
  return figure(svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-sp-svg', role: 'img', 'aria-label': M.desc }, kids), M.desc, M.head, M.rows, 'ls-sp--cum');
}

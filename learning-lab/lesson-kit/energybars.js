// Lesson kit: energy bar charts (the "LOL" charts of physics teaching). A
// system's energy before, the work done on it from outside (in) and by it
// (out), and its energy after, as labelled bars in joules.
//
// Pure part (no DOM):
//   ledger({ before: { KE, GPE, EPE }, in: [{ label, J }], out: [{ label, J }], after: { KE, GPE, EPE } })
//     -> { bars: [{ group, key, label, J }], totals: { before, in, out, after }, balanced, gap }
//   Missing forms count as 0. If after.KE is left out it's solved for (before + in − out − the other
//   after forms), so a caller can ask "what's left as motion?". balanced: before + in − out = after,
//   within 1e-9 (relative to the biggest total). Work in and out are amounts (J ≥ 0); a negative
//   amount is an error. GPE may be negative (below the zero level).
//   barGroups(L) -> the bars grouped for drawing: [{ title, bars: [{ label, J, kind }] }]
//
// Drawing part (dom.js only):
//   energyChart(groups, { label, title, unit, scaleTo }) -> a <figure>: an SVG bar chart with a zero line,
//     each bar labelled with its value ("+150 J", "−549 J"), a screen-reader description, and a
//     "Show the values as a table" alternative. Work in and work out differ by position, a
//     written label and a dashed (out) or solid (in) outline, never by colour alone.
//   energyLedgerChart(L, o) -> energyChart(barGroups(L), o)
//
// Styles: lesson-kit.css (.ls-eb-*). Names no lab.

import { el, svg } from './dom.js';

const FORMS = [['KE', 'kinetic'], ['GPE', 'gravitational'], ['EPE', 'spring']];
const val = x => (isFinite(x) ? Number(x) : 0);

export function ledger(o = {}) {
  const before = o.before || {}, ins = o.in || [], outs = o.out || [], after = { ...(o.after || {}) };
  for (const w of [...ins, ...outs]) if (!(val(w.J) >= 0)) throw new Error('ledger: work in and out are amounts (J ≥ 0): ' + w.label);
  const sum = s => FORMS.reduce((t, [k]) => t + val(s[k]), 0);
  const tIn = ins.reduce((t, w) => t + val(w.J), 0), tOut = outs.reduce((t, w) => t + val(w.J), 0), tBefore = sum(before);
  if (after.KE === undefined) after.KE = tBefore + tIn - tOut - val(after.GPE) - val(after.EPE);
  const tAfter = sum(after), gap = tBefore + tIn - tOut - tAfter, scale = Math.max(1, Math.abs(tBefore), Math.abs(tAfter), tIn, tOut);
  const bars = [
    ...FORMS.map(([k, w]) => ({ group: 'before', key: k, label: k + ' before', J: val(before[k]), form: w })),
    ...ins.map((w, i) => ({ group: 'in', key: 'in' + i, label: w.label, J: val(w.J) })),
    ...outs.map((w, i) => ({ group: 'out', key: 'out' + i, label: w.label, J: val(w.J) })),
    ...FORMS.map(([k, w]) => ({ group: 'after', key: k, label: k + ' after', J: val(after[k]), form: w }))
  ];
  return { bars, after, totals: { before: tBefore, in: tIn, out: tOut, after: tAfter }, gap, balanced: Math.abs(gap) <= 1e-9 * scale };
}

export function barGroups(L, o = {}) {
  const keep = b => o.showEmpty || b.J !== 0 || b.group === 'before' || b.group === 'after';
  const forms = g => L.bars.filter(b => b.group === g && (o.forms ? o.forms.includes(b.key) : true)).map(b => ({ label: b.key, J: b.J, kind: g }));
  return [
    { title: 'Before', bars: forms('before') },
    { title: 'Work in', bars: L.bars.filter(b => b.group === 'in' && keep(b)).map(b => ({ label: b.label, J: b.J, kind: 'in' })) },
    { title: 'Work out', bars: L.bars.filter(b => b.group === 'out' && keep(b)).map(b => ({ label: b.label, J: b.J, kind: 'out' })) },
    { title: 'After', bars: forms('after') }
  ].filter(g => g.bars.length);
}

// ---------------------------------------------------------------- drawing
const sf = x => { const v = Math.abs(x) < 1e-9 ? 0 : x, e = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6; return (e ? String(Math.round(v * 100) / 100) : (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3))).replace('-', '−'); };
const signed = (x, kind) => (kind === 'in' ? '+' : kind === 'out' ? '−' : '') + sf(kind === 'out' ? Math.abs(x) : x);
const GROUP_WORD = { before: 'before', in: 'work in', out: 'work out', after: 'after' };

export function energyChart(groups, o = {}) {
  const unit = o.unit || 'J', all = groups.flatMap(g => g.bars), n = all.length;
  const hi = Math.max(1e-9, o.scaleTo || 0, ...all.map(b => (b.kind === 'out' ? 0 : b.J))), lo = Math.min(0, ...all.map(b => (b.kind === 'out' ? 0 : b.J)));
  const outMax = Math.max(0, ...all.filter(b => b.kind === 'out').map(b => b.J)), top = Math.max(hi, outMax), span = top - lo || 1;
  const W = Math.max(360, 70 + n * 62 + groups.length * 14), H = 260, padT = o.title ? 46 : 34, padB = 54, plotH = H - padT - padB;
  const Y = v => padT + (top - v) / span * plotH, y0 = Y(0);
  const kids = [svg('rect', { x: 0, y: 0, width: W, height: H, class: 'ls-eb-bg' })];
  let x = 40;
  for (const g of groups) {
    const gx = x;
    for (const b of g.bars) {
      // Every bar rises from the zero line (a negative GPE hangs below it). Work out is an amount, drawn up from zero with a dashed outline and a "−" value.
      const v = b.J, yTop = Math.min(Y(v), y0), h = Math.max(1, Math.abs(Y(v) - y0));
      kids.push(svg('rect', { x, y: yTop, width: 44, height: h, class: 'ls-eb-bar ls-eb-bar--' + b.kind + (v < 0 ? ' ls-eb-bar--neg' : '') }),
        svg('text', { x: x + 22, y: v < 0 ? yTop + h + 13 : yTop - 5, class: 'ls-eb-val' }, `${signed(v, b.kind)}`),
        svg('text', { x: x + 22, y: H - padB + 16, class: 'ls-eb-lab' }, b.label.length > 9 ? b.label.slice(0, 9) + '…' : b.label));
      x += 54;
    }
    kids.push(svg('text', { x: (gx + x - 10) / 2, y: H - 14, class: 'ls-eb-group' }, g.title));
    x += 18;
    if (g !== groups[groups.length - 1]) kids.push(svg('line', { x1: x - 13, y1: padT - 10, x2: x - 13, y2: H - 30, class: 'ls-eb-sep' }));
  }
  kids.push(svg('line', { x1: 30, y1: y0, x2: W - 10, y2: y0, class: 'ls-eb-zero' }), svg('text', { x: 26, y: y0 + 4, class: 'ls-eb-axis' }, '0'));
  if (o.title) kids.push(svg('text', { x: 10, y: 18, class: 'ls-eb-title' }, o.title));
  const said = groups.map(g => g.title + ': ' + g.bars.map(b => `${b.label} ${signed(b.J, b.kind).replace('−', 'minus ').replace('+', 'plus ')} ${unit === 'J' ? 'joules' : unit}`).join(', ')).join('. ');
  const desc = (o.label ? o.label + ' ' : '') + 'An energy bar chart, in ' + (unit === 'J' ? 'joules' : unit) + '. ' + said + '.';
  const table = el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ls-eb-table' },
    el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Part'), el('th', { scope: 'col' }, 'Bar'), el('th', { scope: 'col' }, `Energy (${unit})`))),
    el('tbody', null, groups.flatMap(g => g.bars.map(b => el('tr', null, el('th', { scope: 'row' }, g.title), el('td', null, b.label), el('td', { class: 'ls-eb-num' }, signed(b.J, b.kind))))))));
  // Drawn no bigger than about 1.6 × its own width, so a three-bar chart doesn't fill the page.
  return el('figure', { class: 'ls-eb', style: { maxWidth: Math.round(W * 1.6) + 'px' } },
    svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-eb-svg', role: 'img', 'aria-label': desc }, kids),
    el('details', { class: 'ls-eb-alt' }, el('summary', null, 'Show the values as a table'), table));
}
export const energyLedgerChart = (L, o = {}) => energyChart(barGroups(L, o), o);

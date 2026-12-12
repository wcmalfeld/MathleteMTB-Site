#!/usr/bin/env node
// Tests for the lesson kit's energy bar charts (learning-lab/lesson-kit/energybars.js):
// the pure ledger() (totals, solving for the KE after, the balance check, negative
// GPE, refusing a negative work amount), barGroups(), and the drawn chart
// (through a tiny stand-in for the DOM): signed values, a zero line, a
// screen-reader description, a table alternative, no colour-only cues. Also
// checks the module names no lab and builds no HTML from strings.
//   node scripts/test-energybars.mjs   (add -v to list every check)

// A minimal stand-in for the DOM, enough for dom.js's el() and svg().
class Node0 {
  constructor(tag, ns) { this.tagName = tag; this.ns = ns || null; this.attrs = {}; this.children = []; this.listeners = {}; this.style = {}; this._text = null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  appendChild(c) { this.children.push(c); return c; }
  addEventListener(t, f) { this.listeners[t] = f; }
  set textContent(t) { this.children = [new Text0(t)]; }
  get textContent() { return this.children.map(c => c.textContent).join(''); }
  get firstChild() { return this.children[0] || null; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); }
  all(pred, out = []) { if (pred(this)) out.push(this); for (const c of this.children) if (c instanceof Node0) c.all(pred, out); return out; }
}
class Text0 { constructor(t) { this.textContent = String(t); } }
globalThis.document = { createElement: t => new Node0(t), createElementNS: (ns, t) => new Node0(t, ns), createTextNode: t => new Text0(t) };

const EB = await import(new URL('../learning-lab/lesson-kit/energybars.js', import.meta.url));
const { readFileSync } = await import('node:fs');
const src = readFileSync(new URL('../learning-lab/lesson-kit/energybars.js', import.meta.url), 'utf8');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 500) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---- the pure ledger ----
const L1 = EB.ledger({ before: { KE: 1440 }, in: [{ label: 'legs', J: 150 }], out: [{ label: 'rolling resistance → heat', J: 125.44 }] });
ok('ledger(): solves the KE after (1440 + 150 − 125.44 = 1464.56 J) and balances', near(L1.after.KE, 1464.56) && L1.balanced && near(L1.gap, 0));
ok('ledger(): totals before, in, out and after', near(L1.totals.before, 1440) && near(L1.totals.in, 150) && near(L1.totals.out, 125.44) && near(L1.totals.after, 1464.56));
ok('ledger(): the bars are before (KE, GPE, EPE), each work in, each work out, then after (KE, GPE, EPE)', L1.bars.map(b => b.group).join() === 'before,before,before,in,out,after,after,after' && L1.bars.filter(b => b.group === 'before').map(b => b.key).join() === 'KE,GPE,EPE');
const L2 = EB.ledger({ before: { KE: 1440, GPE: 0 }, out: [{ label: 'heat', J: 62.72 }], after: { GPE: 392 } });
ok('ledger(): with GPE after, the KE after is what’s left (1440 − 62.72 − 392 = 985.28 J)', near(L2.after.KE, 985.28) && L2.balanced);
const L3 = EB.ledger({ before: { KE: 1000, GPE: 200, EPE: 14 }, in: [{ label: 'a', J: 50 }, { label: 'b', J: 25 }], out: [{ label: 'c', J: 10 }], after: { KE: 1279, GPE: 0, EPE: 0 } });
ok('ledger(): several works in and out, every form, and a given after that balances', L3.balanced && near(L3.totals.in, 75) && L3.bars.filter(b => b.group === 'in').length === 2);
const L4 = EB.ledger({ before: { KE: 1000 }, after: { KE: 900 } });
ok('ledger(): an after that doesn’t add up is not balanced, with the gap (100 J)', !L4.balanced && near(L4.gap, 100));
const L5 = EB.ledger({ before: { KE: 1440, GPE: -548.8 }, after: { KE: 1440 + -548.8 - 0, GPE: 0 } });
ok('ledger(): GPE may be negative (below the zero level)', L5.balanced && L5.bars.find(b => b.group === 'before' && b.key === 'GPE').J === -548.8);
let threw = false; try { EB.ledger({ before: { KE: 10 }, out: [{ label: 'x', J: -5 }] }); } catch (e) { threw = true; }
ok('ledger(): a negative work amount is an error (work in and out are amounts)', threw);
ok('ledger(): missing or non-numeric forms count as 0', (L => L.totals.before === 5 && L.balanced)(EB.ledger({ before: { KE: 5, GPE: undefined, EPE: NaN } })));
ok('ledger(): balance is checked relative to the biggest total (at 10⁶ J a 10⁻⁶ J rounding balances; 0.01 J doesn’t)', EB.ledger({ before: { KE: 1e6 }, after: { KE: 1e6 + 1e-6 } }).balanced === true && EB.ledger({ before: { KE: 1e6 }, after: { KE: 1e6 + 0.01 } }).balanced === false);

// ---- grouping ----
const G1 = EB.barGroups(L1);
ok('barGroups(): Before, Work in, Work out, After, each bar with its kind', G1.map(g => g.title).join() === 'Before,Work in,Work out,After' && G1[1].bars[0].kind === 'in' && G1[2].bars[0].kind === 'out' && G1[0].bars.every(b => b.kind === 'before'));
ok('barGroups(): a ledger with no work drops the empty groups; forms can be chosen', EB.barGroups(L4).map(g => g.title).join() === 'Before,After' && EB.barGroups(L1, { forms: ['KE'] })[0].bars.map(b => b.label).join() === 'KE');

// ---- the chart ----
const fig = EB.energyLedgerChart(L1, { title: 'One roller', label: 'The worked example.' });
const svgEl = fig.all(n => n.tagName === 'svg')[0];
const texts = fig.all(n => n.tagName === 'text').map(n => n.textContent);
ok('The chart is a <figure> with an SVG (role img) and an aria-label description that starts with the caller’s label', fig.tagName === 'figure' && svgEl && svgEl.getAttribute('role') === 'img' && /^The worked example\. An energy bar chart, in joules\./.test(svgEl.getAttribute('aria-label')));
ok('The description reads every bar with words for its sign (plus 150, minus 125.44 joules)', /Work in: legs plus 150 joules/.test(svgEl.getAttribute('aria-label')) && /minus 125\.44 joules/.test(svgEl.getAttribute('aria-label')), svgEl.getAttribute('aria-label'));
ok('Values are signed: work in “+150”, work out “−125.44”, the KE after 1464.56 (no e-notation)', texts.includes('+150') && texts.includes('−125.44') && texts.includes('1464.56') && !texts.some(t => /e[+-]\d/.test(t)), texts);
ok('A zero line and its “0” label are drawn', fig.all(n => n.getAttribute && n.getAttribute('class') === 'ls-eb-zero').length === 1 && texts.includes('0'));
ok('Work in and work out differ by class (solid / dashed in the kit CSS) and by group title, not colour alone', fig.all(n => /ls-eb-bar--in/.test(n.getAttribute('class') || '')).length === 1 && fig.all(n => /ls-eb-bar--out/.test(n.getAttribute('class') || '')).length === 1 && texts.includes('Work in') && texts.includes('Work out'));
const tbl = fig.all(n => n.tagName === 'table')[0];
ok('A “Show the values as a table” alternative lists every bar (Part, Bar, Energy)', fig.all(n => n.tagName === 'details').length === 1 && fig.all(n => n.tagName === 'summary')[0].textContent === 'Show the values as a table' && tbl && tbl.all(n => n.tagName === 'tr').length === 1 + G1.flatMap(g => g.bars).length);
const neg = EB.energyLedgerChart(L5);
ok('A negative GPE bar hangs below the zero line, marked “−549” and with its own (dotted) class', neg.all(n => /ls-eb-bar--neg/.test(n.getAttribute('class') || '')).length === 1 && neg.all(n => n.tagName === 'text').some(n => n.textContent === '−548.8' || n.textContent === '−549'), neg.all(n => n.tagName === 'text').map(n => n.textContent));
ok('Long labels are shortened on the drawing but kept whole in the table', texts.some(t => t.endsWith('…')) && tbl.all(n => n.tagName === 'td').some(n => n.textContent === 'rolling resistance → heat'));
ok('Another unit can be named (kJ) in the description and the table head', (f => /in kJ\./.test(f.all(n => n.tagName === 'svg')[0].getAttribute('aria-label')) && f.all(n => n.tagName === 'th').some(n => n.textContent === 'Energy (kJ)'))(EB.energyChart(EB.barGroups(L1), { unit: 'kJ' })));

// ---- the module itself ----
ok('energybars.js names no lab and builds no HTML from strings, with no eval and no window/document use', !/speed-without-pedals|speed without pedals|kettle creek|jules|line 2|energy ledger|pump track|mathlete/i.test(src) && !/innerHTML|\beval\(|new Function|document\.|window\./.test(src) && /from '\.\/dom\.js'/.test(src));

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

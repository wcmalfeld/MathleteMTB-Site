// Trailhead Count: the Trail Use Brief (spec A9). One printable Letter page
// in black, built from the student’s own work: their five written answers,
// the bin width they last chose on the histogram bench,
// and their keep-or-remove decisions on the evidence board. The summaries
// and box plots follow from those decisions (computed with the kit, and
// labelled as computed); if a decision differs from the lesson's, the brief
// shows the student's and adds "Check this decision against the hourly log".
// The print rules are in styles/trailhead-count.css.

import { el, button } from '../../lesson-kit/dom.js';
import { histogramPlot, boxPlots } from '../../lesson-kit/statplots.js';
import { K, KINDS, NORTH, CREEK, N_TOTAL, C_TOTAL, pct, SEASONC_WD, SEASONC_WE, CASES, sd, DISCLAIMERS, STORY, REFS, SEASON_NOTE } from '../logic/model.js';
import { WRITTEN, R } from '../logic/questions.js';
import { decisionsOf, decidedLists } from './labs.js';

const words = (P, id) => el('p', { class: 'ls-p thc-written' }, P.written(id) || el('span', { class: 'ls-small' }, `Not written yet (${WRITTEN[id].label}).`));
const section = (n, title, ...kids) => el('section', { class: 'thc-brief-block' }, el('h3', { class: 'ls-h3' }, `${n}. ${title}`), ...kids);
const tbl = (head, rows) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table thc-table' }, el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, h)))),
  el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => (i ? el('td', { class: 'ms-mono' }, c) : el('th', { scope: 'row' }, c))))))));
export const LIMITS = ['The counter counts passes, not people: one visitor out and back makes two, and two side by side may make one.', 'No calibration against people counted in person has been applied.', 'One trailhead, one summer: these counts can’t say what other trails or other years are like.', 'Counts can’t say why: no causes are claimed.'];

export function trailUseBrief(ctx, cert) {
  const P = ctx.progress, D = decisionsOf(P), L = decidedLists(P), bins = (P.getData('bins', {}) || {}).w || 100;
  const wd = K.summary(L.weekdays), we = K.summary(L.weekends);
  return el('article', { class: 'thc-brief' },
    el('div', { class: 'thc-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, from your own work: your written answers, the survey tables, your bin width and your decisions. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Trail Use Brief', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.org} · data volunteer`), el('h2', { class: 'ls-h2' }, `${STORY.brief}: how busy is ${STORY.site} on a typical day?`),
      el('p', { class: 'ls-small' }, `For ${STORY.manager}. `, cert ? `${STORY.final}: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'thc-brief-grid' },
      section(1, 'The question', words(P, 'l-write'), el('p', { class: 'ls-small' }, 'Data: a counter’s log of passes per day at North Gate, 28 days (the individuals are days), inside a 101-day season, and visitor surveys at North Gate and Mill Creek (the individuals are visitors).')),
      section(2, 'Who visits', tbl(['Main activity', 'North Gate %', 'Mill Creek %'], KINDS.map((k, i) => [k, R(pct(NORTH[i], N_TOTAL)), R(pct(CREEK[i], C_TOTAL))])),
        el('p', { class: 'ls-small' }, `Computed: each count ÷ its own trailhead’s total (${N_TOTAL} and ${C_TOTAL} visitors asked).`), words(P, 'w-write')),
      section(3, 'The season', histogramPlot([{ label: 'Weekdays', values: SEASONC_WD }, { label: 'Weekends', values: SEASONC_WE, pattern: 'stripe' }],
        { lo: 0, hi: 500, w: bins, axis: `Passes per day (bins of ${bins}, your last choice)`, countAxis: 'Days', unit: 'passes', note: SEASON_NOTE }), el('p', { class: 'ls-small' }, 'Day 74 is left out of this graph (see section 5).'), words(P, 's-write')),
      section(4, 'A typical weekday', el('p', { class: 'ls-small' }, `Computed from your decisions: ${wd.n} weekdays, median ${R(wd.median)}, IQR ${R(wd.iqr)}, mean ${R(wd.mean)}, standard deviation ${R(sd(L.weekdays))} passes.`), words(P, 't-write')),
      section(5, 'Weekdays and weekends', boxPlots([{ label: 'Weekdays', values: L.weekdays }, { label: 'Weekends', values: L.weekends }], { lo: 0, hi: 500, step: 50, axis: 'Passes per day', unit: 'passes', label: 'After your decisions.' }),
        el('p', { class: 'ls-small' }, `Weekends: median ${R(we.median)}, IQR ${R(we.iqr)} (${we.n} days).`),
        el('ul', { class: 'ls-small thc-decisions' }, CASES.map(c => { const d = D[c.id]; return el('li', null, el('b', null, `Week ${c.row.week}, ${c.row.day} (${c.row.passes}): `), d ? `${d.choice === 'keep' ? 'kept' : 'removed'}. ${d.reason}` : 'no decision yet.', d && d.choice !== c.truth ? el('b', null, ' Check this decision against the hourly log.') : ''); })),
        words(P, 'o-write')),
      section(6, 'What these data can’t say', el('ul', { class: 'ls-small' }, LIMITS.map(t => el('li', null, t))))),
    el('section', { class: 'thc-sources' }, el('p', { class: 'ls-small' }, 'Sources for the real-world facts: ', REFS.slice(0, 5).map(([t], i) => (i ? '; ' : '') + t).join(''), '.')),
    el('footer', { class: 'thc-notes' }, el('h3', { class: 'ls-h3' }, '7. Notes'), DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, t))));
}

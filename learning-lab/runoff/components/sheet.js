// Runoff: the opening art and the Work-Day Sheet (spec A9). One printable
// Letter page in black, filled only from the student's saved answers (nothing
// on it is recalculated; given values are labelled as given): the cut on its
// grid, the culvert, the dip, the outlet and the pile, the student's five
// written answers, the sources (F1–F15) and all four disclaimers. The print
// rules are in styles/runoff.css. The drawings are the lab's own, after the
// Forest Service's standard drawings; no photo (the owner's choice at Gate A).

import { el, button } from '../../lesson-kit/dom.js';
import { CREW, DISCLAIMERS, ROUND_UP_NOTE, REFS, CUT, PIPE, TRENCH, DIP, SUMP, PILE, STRETCH, q, S } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { gridSvg, trenchSvg, dipSvg, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'ro-open-fig' }, el('div', { class: 'ro-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.name} · work day`), el('span', null, 'cut · culvert · dip')),
    el('div', { class: 'ro-pair' },
      gridSvg(CUT.points, { names: ['O', 'T', 'B'], height: { base: [0, 1] }, label: 'The trail sliced straight across: the bench cut is a triangle on the hillside, from the tread’s outer edge O at (0, 0) to its inner edge T at (3, 0) and up the backslope to B at (6, 3), in feet.' }),
      trenchSvg({ ...TRENCH, D: q(PIPE.d) }, { label: 'The culvert’s end view: the pipe’s circle, hatched and labelled removed, in a trapezoid trench 1.5 ft across the bottom, 3.5 ft across the top and 2 ft deep.' })),
    el('figcaption', { class: 'ls-small' }, 'Two of the day’s slices, drawn after the Forest Service’s standard drawings: the bench cut across the trail (left) and the culvert in its trench (right). The trail and its numbers are fictional.'));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = (v, unit) => (v ? el('span', null, voice(String(v.text) + (unit && !/[a-z²³]\s*$/i.test(v.text) ? ' ' + unit : '')), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, art) => el('section', { class: 'ro-wds-block' }, el('h3', { class: 'ls-h3' }, title), art || null,
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ro-table' }, el('tbody', null, rows))));

export function workDaySheet(ctx, cert) {
  const P = ctx.progress, A = (id, unit) => cell(saved(P, id), unit);
  return el('article', { class: 'ro-wds' },
    el('div', { class: 'ro-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Work-Day Sheet', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.name} · quantity planner`), el('h2', { class: 'ls-h2' }, `${CREW.sheet}: ${CREW.trail}, ${STRETCH} ft`),
      el('p', { class: 'ls-small' }, cert ? `Drainage Planner: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'ro-wds-grid' },
      block('The cut', [row('Cross-section', given(`O (0, 0), T (3, 0), B (6, 3)`)), row('Its area', A('a-tri', 'ft²')), row(`Volume over ${STRETCH} ft`, A('v-cut', 'ft³')), row('To haul', A('v-yards', 'yd³'))],
        gridSvg(CUT.points, { size: 7, names: ['O', 'T', 'B'], label: 'The bench cut on its grid.' })),
      block('The culvert', [row('Pipe', given(`${PIPE.dIn} in × ${PIPE.L} ft`)), row('Fabric wrap', A('s-wrap', 'ft²')), row('Pipe volume', A('v-pipe', 'ft³')), row('Backfill', A('c-backfill-3d', 'ft³')), row('Backfill to order', A('c-backfill-yd', 'yd³'))],
        trenchSvg({ ...TRENCH, D: q(PIPE.d) }, { label: 'The culvert in its trench, end view.' })),
      block('The drain dip', [row('Lengths', given(`L1 ${DIP.L1}, L2 ${DIP.L2}, L3 ${DIP.L3} ft; ${S(DIP.depth)} ft deep`)), row('Profile area', A('c-dip-profile', 'ft²')), row('Volume dug', A('c-dip-vol', 'ft³'))],
        dipSvg(DIP.depth, DIP.L1, DIP.L2, DIP.L3, { label: 'The drain dip’s profile.' })),
      block('The outlet and the pile', [row('Sump', given(`${SUMP.s} ft across, ${SUMP.h} ft deep`)), row('Sump liner', A('s-pyr', 'ft²')), row('Sump volume', A('v-sump', 'ft³')),
        row('Pile', given(`cone ${PILE.d} ft across, ${PILE.h} ft high`)), row('Tarp', A('s-cone', 'ft²')), row('Gravel', A('v-pile', 'ft³')), row('Gravel to order', A('v-pile-yd', 'yd³'))])),
    el('section', { class: 'ro-wds-notes' }, el('h3', { class: 'ls-h3' }, 'The crew’s notes (your words)'),
      ['a-write', 's-write', 'v-write', 'c-write', 'd-write'].map(id => el('div', { class: 'ro-wds-note' }, el('p', { class: 'ls-small ro-wds-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p ro-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'ro-sources' }, el('h3', { class: 'ls-h3' }, 'Sources (F1–F15)'), el('ul', { class: 'ls-small' }, REFS.slice(0, 8).map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))),
    el('footer', { class: 'ro-notes' }, [...DISCLAIMERS, ROUND_UP_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))));
}

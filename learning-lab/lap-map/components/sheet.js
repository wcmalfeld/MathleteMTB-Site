// Lap Map: the opening art and the Venue Map Sheet (spec A9). One printable
// Letter page in black, filled only from the student's saved answers (nothing
// on it is recalculated; given values are labelled as given): the venue map,
// the lap and the short-track loop, the arrows and the feed zone, the
// headings, the crossings and posts, the start box and its proof, the
// student's five written answers, the sources and the four disclaimers (spec A9). The print
// rules are in styles/lap-map.css. The map is the lab's own drawing; no
// photo (the owner's choice at Gate B).

import { el, button } from '../../lesson-kit/dom.js';
import { CREW, DISCLAIMERS, MODEL_NOTE, OFFICIALS_NOTE, REFS, BOX, PT } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { mapSvg, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'lm-open-fig' }, el('div', { class: 'lm-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.org} · ${CREW.venue}`), el('span', null, 'venue map · metres')),
    el('div', { class: 'lm-pad' }, mapSvg({ label: 'The Fallow Ridge venue map (fictional): a five-sided lap from the start zone at B round W1, W2, W3 and W4, with the short-track cut-through from J down to K, the start box, the finish zone and four dashed spectator crossings. North is up.' })),
    el('figcaption', { class: 'ls-small' }, 'The venue map: north up, east right, grid lines every 100 m. The course, the venue and every coordinate are fictional.'));
}

// A saved answer as text: point answers ("x (east, m): 570; y (north, m): 520") are shown as (570, 520).
const asText = t => { const m = String(t).match(/x \(east, m\):\s*([^;]+);\s*y \(north, m\):\s*(.+)$/); return m ? `(${m[1].trim()}, ${m[2].trim()})` : String(t).replace(/\s*Working:[\s\S]*$/, ''); };
const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: asText(r.answer), right: !!r.correct } : null; };
const cell = (v, unit) => (v ? el('span', null, voice(v.text + (unit && !/[a-z]\s*$/i.test(v.text) ? ' ' + unit : '')), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows) => el('section', { class: 'lm-vms-block' }, el('h3', { class: 'ls-h3' }, title), el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table lm-table' }, el('tbody', null, rows))));

export function venueMapSheet(ctx, cert) {
  const P = ctx.progress, A = (id, unit) => cell(saved(P, id), unit), done = id => { const r = P.question(id); return r && r.correct ? 'proved' : r && r.attempts ? 'not yet complete' : 'not answered yet'; };
  return el('article', { class: 'lm-vms' },
    el('div', { class: 'lm-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Venue Map Sheet', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.org} · junior mapper`), el('h2', { class: 'ls-h2' }, `${CREW.sheet}: ${CREW.venue} ${CREW.race}`),
      el('p', { class: 'ls-small' }, cert ? `Venue Mapper: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'lm-vms-top' }, el('div', { class: 'lm-vms-map' }, mapSvg({ width: 420, label: 'The venue map, with the lap, the cut-through, the start box, the finish zone and the crossings.' })),
      el('div', { class: 'lm-vms-grid' },
        block('The map', [row('Map lap', A('d-lap', 'm')), row('Short-track loop', A('d-xcc', 'm')), row('Start box perimeter', A('d-box', 'm'))]),
        block('The arrows', [row('J’s arrows’ midpoint', A('m-arrows')), row('J₂’s before-arrow', A('m-end-1')), row('Feed zone (the lab’s rule)', A('m-fz'))]),
        block('The headings', [row('Start straight', A('s-bw1')), row('Descent W2 → W3', A('s-w2w3')), row('W3 → W4 is parallel to', A('s-par')), row('Right angle at W2', A('s-right'))]))),
    el('div', { class: 'lm-vms-grid' },
      block('The crossings', [row('X₁', A('l-x1')), row('X₂', A('l-x2')), row('X₃', A('l-x3')), row('X₄', A('kc-l-2')), row('Medical post y', A('l-med')), row('Announcer’s line', A('l-bis-2'))]),
      block('The start box', [row('Stakes', given(`P ${PT(BOX.P)}, Q ${PT(BOX.Q)}, R ${PT(BOX.R)}, S ${PT(BOX.S)}`)), row('R with P at the origin', A('c-place-1')), row('Slopes PQ, QR', A('c-slopes')), row('Sides PQ, QR', A('c-sides')), row('Rectangle proof', el('span', null, done('c-proof')))])),
    el('section', { class: 'lm-vms-notes' }, el('h3', { class: 'ls-h3' }, 'The crew’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'lm-vms-note' }, el('p', { class: 'ls-small lm-vms-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p lm-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'lm-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.slice(0, 4).map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))),
    el('footer', { class: 'lm-notes' }, [...DISCLAIMERS, MODEL_NOTE, OFFICIALS_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))));
}

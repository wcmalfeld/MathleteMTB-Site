// Soft Landings: the opening art and the Landing Report (spec A9). One
// printable Letter page in black, filled only from the student's saved
// answers (nothing on it is recalculated; given values are labelled as
// given): the jump with the three runs' touchdowns, momentum, the landings,
// the run-out bump, the spin check, four written answers, the sources
// (F1–F16) and the disclaimers. The print rules are in
// styles/soft-landings.css. The art is the lab's own line drawing (no photos).

import { el, button } from '../../lesson-kit/dom.js';
import { CREW, SAFETY_NOTE, EFH_NOTE, FICTION_NOTE, REFS, M, SPEEDS, SLED, BUMP, N } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { tabletopArt, THREE_RUNS, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'sfl-open-fig' }, el('div', { class: 'sfl-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.park} · ${CREW.jump}`), el('span', null, 'three test runs · side on')),
    tabletopArt({ runs: THREE_RUNS() }), el('figcaption', { class: 'ls-small' }, `${CREW.jump}, side on, with the three test runs’ paths. The park, the crew, the skier and every number are fictional.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'sfl-lr-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table sfl-table' }, el('tbody', null, rows))), extra || null);

export function landingReport(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  return el('article', { class: 'sfl-lr' },
    el('div', { class: 'sfl-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Landing Report', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.park} · park impact analyst`), el('h2', { class: 'ls-h2' }, `${CREW.report}: ${CREW.jump}`),
      el('p', { class: 'ls-small' }, cert ? `Park Impact Analyst: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'sfl-lr-jump' }, tabletopArt({ runs: THREE_RUNS(), label: `${CREW.jump}, side on, with the three test runs’ touchdowns: Run A on the deck, Run B on the landing slope, Run C past it on the flat.` })),
    el('div', { class: 'sfl-notes sfl-lr-top-notes' }, [SAFETY_NOTE, FICTION_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))),
    el('div', { class: 'sfl-lr-grid' },
      block('Momentum', [row('Skier', given(`${M} kg with skis and boots, ${N(SPEEDS.B)} m/s off a 20° kicker`)), row('Momentum', A('mo-p')), row('Across part', A('mo-px')), row('Up part', A('mo-py')), row('KE, 75 kg at 10 m/s', A('mo-ke')), row('KE, 50 kg at 12 m/s', A('mo-ke-light'))]),
      block('The landings', [row('Run A on the deck: EFH', A('im-efh-deck')), row('Run B into the slope: v⊥', A('im-perp')), row('Run B: EFH', A('im-efh-slope')), row('Run C on the flat: EFH', A('im-efh-flat')), row('C ÷ B', A('im-ratio')),
        row('Run B: average net force', A('im-favg')), row('Run A: the snow’s push', A('im-snow')), row('× body weight', A('im-bw'))], el('p', { class: 'ls-small sfl-lr-efh' }, voice(EFH_NOTE))),
      block('The run-out bump', [row('Given', given(`skier ${M} kg at ${N(BUMP.v)} m/s; sled ${SLED} kg at rest`)), row('Sticky: speed after', A('co-stick')), row('Sticky: KE lost', A('co-ke-lost')), row('Springy: sled after', A('co-bumper')), row('2-D: speed after', A('co-2d-mag')), row('2-D: direction', A('co-2d-angle'))]),
      block('The spin check', [row('Skier’s center of mass', A('cm-height')), row('Run B’s peak above the lip', A('cm-peak'))])),
    el('section', { class: 'sfl-lr-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'sfl-lr-note' }, el('p', { class: 'ls-small sfl-lr-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p sfl-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'sfl-sources' }, el('h3', { class: 'ls-h3' }, 'Sources (F1–F16)'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))));
}

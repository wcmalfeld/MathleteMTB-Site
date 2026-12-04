// Drawing Board: the opening art and the P1 geometry chart sheet (spec A9).
// The sheet is built only from the student's saved work (their last answers
// and their written explanation): nothing on it is recalculated. Angles no
// question asked for are left as blanks to fill in by hand. It carries
// disclaimers 1 to 4 and prints on one page.

import { el, button } from '../../lesson-kit/dom.js';
import { P1, STUDIO, DISCLAIMERS } from '../logic/model.js';
import { drawing, describe } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'db-open-fig' }, el('div', { class: 'db-titleblock', 'aria-hidden': 'true' }, el('span', null, STUDIO), el('span', null, `${P1.name} · side view · draft`)),
    drawing({ label: describe() }));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = (v, unit = '') => (v ? [v.text + unit, v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'));
const blank = () => el('span', { class: 'db-blank', 'aria-label': 'blank: write it in' }, '______');

export function chartSheet(ctx, cert) {
  const P = ctx.progress;
  const row = (k, v, src) => el('tr', null, el('th', { scope: 'row' }, k), el('td', { class: 'ms-mono' }, v), el('td', { class: 'ls-small' }, src));
  const chart = el('table', { class: 'ls-table db-table' }, el('thead', null, el('tr', null, ['Chart number', 'Value', 'Where it came from'].map(h => el('th', { scope: 'col' }, h)))),
    el('tbody', null,
      row('Head angle', `${P1.head}°`, 'the brief (given)'), row('Seat angle (effective)', `${P1.seat}°`, 'the brief (given)'),
      row('Rear-centre RB', `${P1.rc} mm`, 'the brief (given)'), row('Front-centre BF', `${P1.fc} mm`, 'the brief (given)'),
      row('Wheelbase RF', cell(saved(P, 'sa-wheelbase'), ' mm'), 'your answer, Mission 2'), row('Ground trail QS', cell(saved(P, 'sa-trail'), ' mm'), 'your answer, Mission 2'),
      row('Reach VH', `${P1.reach} mm`, 'the brief (given)'), row('Stack BV', 'drawn, no value', 'perpendicular to the reach')));
  const ang = [['∠1', 'pp-corresponding'], ['∠2', null], ['∠3', 'pp-same-side'], ['∠4', 'pp-alt-int'], ['∠5 (head angle, measured)', 'sa-measure-head'], ['∠6 (= ∠HSG)', 'ar-supp'], ['∠7', null], ['∠8 (= ∠GSU)', 'ar-vertical']];
  const atB = [['∠RBT (seat angle)', null, `${P1.seat}° (given)`], ['∠TBK', 'sa-angle-missing'], ['∠KBF (down tube)', null, `${P1.down}° (drawing value)`], ['∠RBK', 'sa-angle-add'], ['∠TBF', 'kc-sa-3']];
  const prove = saved(P, 'pp-prove');
  return el('article', { class: 'db-sheet' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${STUDIO} · geometry chart`), el('h2', { class: 'ls-h2' }, `${P1.name}: geometry chart sheet`),
      el('p', { class: 'ls-small' }, cert ? `Frame Drafter Certified: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', null, el('h3', { class: 'ls-h3' }, '1. The side-view drawing'), el('figure', { class: 'db-fig' }, drawing({ angles: 'steer', label: describe({ angles: 'steer' }) }),
      el('figcaption', { class: 'ls-small' }, 'r ∥ ℓ ∥ g (arrow marks); stack ⊥ reach (the square at V).')),
      el('ul', { class: 'ms-miscon' }, [['The axle line', 'pl-line-name'], ['The rear-centre', 'pl-segment'], ['The ray from B through R', 'pl-ray'], ['The frame plane', 'pl-plane']].map(([k, id]) => el('li', null, `${k}: `, cell(saved(P, id)))))),
    el('section', null, el('h3', { class: 'ls-h3' }, '2. The chart'), el('div', { class: 'ls-table-wrap' }, chart)),
    el('section', null, el('h3', { class: 'ls-h3' }, '3. The angles you found'),
      el('div', { class: 'db-two' },
        el('div', null, el('p', { class: 'ls-kicker' }, 'Around the steering axis'), el('ul', { class: 'ms-miscon' }, ang.map(([k, id]) => el('li', null, `${k}: `, id ? cell(saved(P, id), '°') : blank())))),
        el('div', null, el('p', { class: 'ls-kicker' }, 'At the bottom bracket'), el('ul', { class: 'ms-miscon' }, atB.map(([k, id, given]) => el('li', null, `${k}: `, id ? cell(saved(P, id), '°') : given))))),
      el('p', { class: 'ls-small' }, 'Blanks are angles no question asked for: fill them in from the angle pairs.')),
    el('section', null, el('h3', { class: 'ls-h3' }, '4. Why the reach line is parallel to the ground (your reason)'), el('p', { class: 'ls-p' }, prove ? cell(prove) : el('span', { class: 'ls-small' }, 'Not answered yet (Mission 4).'))),
    el('section', null, el('h3', { class: 'ls-h3' }, '5. Why slacker makes ∠HSG bigger (your words)'), el('p', { class: 'ls-p' }, P.written('ar-why') || el('span', { class: 'ls-small' }, 'Not written yet (Mission 3).'))),
    el('footer', { class: 'db-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, t))),
    el('div', { class: 'ls-actions db-noprint' }, button('Print the chart sheet', () => window.print(), 'ls-btn--primary')));
}

// Panel Point: the opening art and the Fernback Creek bridge layout sheet
// (spec A9). The sheet is built only from the student's saved work (their
// last answers and their written explanation): nothing on it is
// recalculated, and given values are labelled as given. It carries
// disclaimers 1 to 4 and prints on one Letter page in black (the print rules in
// styles/panel-point.css).

import { el, button } from '../../lesson-kit/dom.js';
import { BRIDGE as B, M0, CREW, LAYOUTS, DISCLAIMERS, RT } from '../logic/model.js';
import { trussDrawing, describeTruss, endPanel, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'pp-open-fig' }, el('div', { class: 'pp-titleblock', 'aria-hidden': 'true' }, el('span', null, CREW), el('span', null, `${B.name} · side truss · layout`)),
    trussDrawing({ lengths: true, label: describeTruss() }));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
// A long typed decimal shows to the hundredth (6.928203… → ≈ 6.93); exact forms and short decimals show as typed.
const tidy = text => String(text).replace(/-?\d+\.\d{3,}/g, m => '≈ ' + Math.round(Number(m) * 100) / 100);
const cell = (v, unit = '') => (v ? [tidy(v.text) + unit, v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'));

export function layoutSheet(ctx, cert) {
  const P = ctx.progress;
  const row = (k, v, src) => el('tr', null, el('th', { scope: 'row' }, voice(k)), el('td', { class: 'ms-mono' }, voice(v)), el('td', { class: 'ls-small' }, src));
  const tbl = (rows, head = ['Item', 'Value', 'Where it came from']) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table pp-table' }, el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows)));
  const facts = saved(P, 'tg-prove-facts');
  const crew = LAYOUTS.find(x => x.id === 'crew'), sq = LAYOUTS.find(x => x.id === 'square');
  return el('article', { class: 'pp-sheet' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW} · layout sheet`), el('h2', { class: 'ls-h2' }, `${B.name}: layout sheet`),
      el('p', { class: 'ls-small' }, cert ? `Truss Layout Certified: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', null, el('h3', { class: 'ls-h3' }, '1. The truss'), el('figure', { class: 'pp-fig' }, trussDrawing({ lengths: true, label: describeTruss() }),
      el('figcaption', { class: 'ls-small' }, 'One side truss, panel points L0–L8 and U0–U8.')),
      tbl([row('Span', `${M0.span} ft`, 'the brief (given)'), row('Panels', `${B.panels} × ${B.panel} ft`, 'the brief (given)'), row('Depth (posts)', `${B.depth} ft`, 'the brief (given)'),
        row('Diagonal', cell(saved(P, 'tp-diagonal'), ' ft'), 'your answer, Lesson 5')])),
    el('section', { class: 'pp-sheet-side' }, el('h3', { class: 'ls-h3' }, '2. The end panel’s angles'), el('figure', { class: 'pp-fig pp-fig--small' }, endPanel({ exterior: true })),
      tbl([row('∠L0 (post meets chord)', '90°', 'given'), row('∠U0 (post–diagonal)', cell(saved(P, 'ta-sum-pratt'), '°'), 'your answer, Lesson 2'),
        row('∠L1 (chord–diagonal)', `${M0.ang.L1}°`, 'the drawing'), row('Exterior angle at L1', cell(saved(P, 'ta-exterior'), '°'), 'your answer, Lesson 2')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '3. Why the panels match'),
      el('p', { class: 'ls-p' }, el('b', null, 'The facts you chose for SSS: '), facts ? cell(facts) : el('span', { class: 'ls-small' }, 'Not answered yet (Lesson 3).')),
      el('p', { class: 'ls-p' }, el('b', null, 'Why every panel is split into triangles (your words): '), P.written('tg-why') || el('span', { class: 'ls-small' }, 'Not written yet (Lesson 3).'))),
    el('section', null, el('h3', { class: 'ls-h3' }, '4. The railing and the 1:16 model'),
      tbl([row('Railing height', `${B.railIn} in`, 'Forest Service figure (F6)'), row('R0R1 (along the railing)', cell(saved(P, 'ts-railing-cut'), ' ft'), 'your answer, Lesson 4'), row('U0R1 (down the diagonal)', cell(saved(P, 'ts-railing-diag'), ' ft'), 'your answer, Lesson 4'),
        row('Model panel (1:16)', cell(saved(P, 'ts-scale-model'), ' in'), 'your answer, Lesson 4'), row('Model post (1:16)', cell(saved(P, 'ts-scale-depth'), ' in'), 'your answer, Lesson 4')])),
    el('section', null, el('h3', { class: 'ls-h3' }, `5. Comparing layouts (${B.panel} ft panels)`),
      tbl([row(crew.name, `${RT(crew.depth)} ft deep, diagonal ${RT(crew.diag)} ft`, 'the model'), row('Warren panel', cell(saved(P, 'tr-warren-height'), ' ft deep'), 'your answer, Lesson 6'),
        row(sq.name, [`${RT(sq.depth)} ft deep, diagonal `, cell(saved(P, 'tr-45-diag'), ' ft')], 'your answer, Lesson 6')], ['Layout', 'Depth and diagonal', 'Where it came from'])),
    el('footer', { class: 'pp-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, t))),
    el('div', { class: 'ls-actions pp-noprint' }, button('Print the layout sheet', () => window.print(), 'ls-btn--primary')));
}

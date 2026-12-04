// Wayfinder: the opening art and the Basin Loop sign schedule (spec A9). The
// schedule is built only from the student's saved work (their last answers
// and their written explanation): nothing on it is recalculated, and given
// values are labelled as given. It carries disclaimers 1 to 4 and prints on
// one Letter page in black (the print rules in styles/wayfinder.css).

import { el, button } from '../../lesson-kit/dom.js';
import { NETWORK, SIGNS, OCT, YIELD, DIAMOND, SLASH, LOOP, DISCLAIMERS, pt } from '../logic/model.js';
import { signLineup, describeSigns, loopDrawing, voice, symbolsFigure } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'wf-open-fig' }, el('div', { class: 'wf-titleblock', 'aria-hidden': 'true' }, el('span', null, NETWORK.group), el('span', null, 'sign set · design grid · trailhead map')),
    signLineup(), el('figcaption', { class: 'ls-small' }, voice(describeSigns())));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
// A long typed decimal shows to the hundredth (268.4062… → ≈ 268.41); exact forms and short decimals show as typed.
const tidy = text => String(text).replace(/-?\d+\.\d{3,}/g, m => '≈ ' + Math.round(Number(m) * 100) / 100);
const cell = (v, unit = '') => (v ? [tidy(v.text) + unit, v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'));

export function signSchedule(ctx, cert) {
  const P = ctx.progress;
  const row = (...cells) => el('tr', null, el('th', { scope: 'row' }, voice(cells[0])), cells.slice(1).map((c, i) => el('td', { class: i === cells.length - 2 ? 'ls-small' : 'ms-mono' }, voice(c))));
  const tbl = (head, rows) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table wf-table' }, el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows)));
  const sum = a => a.reduce((s, v) => s + v, 0);
  return el('article', { class: 'wf-sheet' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${NETWORK.group} · sign schedule`), el('h2', { class: 'ls-h2' }, `${NETWORK.schedule}`),
      el('p', { class: 'ls-small' }, cert ? `Wayfinding Certified: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', null, el('h3', { class: 'ls-h3' }, '1. The signs'), el('figure', { class: 'wf-fig' }, signLineup(), el('figcaption', { class: 'ls-small' }, 'Plain outlines, not sign faces.')),
      tbl(['Sign', 'Shape (most exact name)', 'Size', 'Key measurement', 'Where it came from'], [
        row('STOP', 'regular octagon', `${OCT.width} in across (given)`, ['side ', cell(saved(P, 'rp-side'), ' in'), '; area ', cell(saved(P, 'rp-area'), ' in²')], 'your answers, Lesson 4'),
        row('YIELD', 'equilateral triangle', `${YIELD.side} in sides (given)`, cell(saved(P, 'rp-yield-area'), ' in²'), 'your answer, Lesson 4'),
        row('Trail Crossing warning', ['square (', cell(saved(P, 'qp-diamond-name')), ')'], `${DIAMOND.side} × ${DIAMOND.side} in (given)`, ['diagonal ', cell(saved(P, 'rr-diamond-diag'), ' in'), '; top ', cell(saved(P, 'rr-diamond-height'), ' ft'), ' up'], 'your answers, Lessons 1 and 3'),
        row('Its plaque', ['rectangle (', cell(saved(P, 'qp-plaque-name')), ')'], `${SIGNS.plaque.w} × ${SIGNS.plaque.h} in (given)`, ['diagonal ', cell(saved(P, 'rr-plaque-diag'), ' in')], 'your answers, Lessons 1 and 3'),
        row('Guide sign', ['isosceles trapezoid (', cell(saved(P, 'qp-trap-name')), ')'], `bases ${SIGNS.isoTrap.bottom} and ${SIGNS.isoTrap.top} in (given)`, ['midsegment ', cell(saved(P, 'qp-trap-midsegment'), ' in')], 'your answers, Lesson 1')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '2. The slash marker'),
      tbl(['Step', 'Value', 'Where it came from'], [
        row('Corners', `P${pt(SLASH.P)}, Q${pt(SLASH.Q)}, R${pt(SLASH.R)} (given)`, 'the design'),
        row('Slope of QR', cell(saved(P, 'pg-coord-slope')), 'your answer, Lesson 2'),
        row('Midpoint of PR', cell(saved(P, 'pg-coord-midpoint')), 'your answer, Lesson 2'),
        row('The fourth corner S', cell(saved(P, 'pg-coord-fourth')), 'your answer, Lesson 2')])),
    el('section', { class: 'wf-sheet-loop' }, el('h3', { class: 'ls-h3' }, '3. The Basin Loop'), el('figure', { class: 'wf-fig wf-fig--small' }, loopDrawing(LOOP.corners, { turns: true, name: 'Basin Loop' })),
      tbl(['Corner', 'Interior angle', 'Turn'], [...LOOP.corners.map((a, i) => row(String.fromCharCode(65 + i), `${a}°`, `${LOOP.turns[i]}°`)), row('Total', `${sum(LOOP.corners)}°`, `${sum(LOOP.turns)}°`)])),
    el('section', { class: 'wf-sheet-sym' }, el('h3', { class: 'ls-h3' }, '4. The square and the diamond'), symbolsFigure(),
      el('p', { class: 'ls-p' }, el('b', null, 'Are the blue square and the black diamond the same shape? (your words): '), P.written('qp-why') || el('span', { class: 'ls-small' }, 'Not written yet (Lesson 1).'))),
    el('footer', { class: 'wf-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, t))),
    el('div', { class: 'ls-actions wf-noprint' }, button('Print the sign schedule', () => window.print(), 'ls-btn--primary')));
}

// Cycle Count: the opening art and the Battery Life Card (spec A9). The card
// is built only from the student's saved work (their last answers and their
// written answer): nothing on it is recalculated from their answers, and
// given values are labelled as given. Its small chart draws the lesson's two
// fade models from the model. It carries disclaimers 1 to 5 and prints on
// one Letter page in black (the print rules in styles/cycle-count.css).
// The art is original SVG: a plain e-MTB outline and a loop map, never a
// real bike, battery or logo (B5, B8).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { COMPANY, GUEST, R, LIN_LOSS, DISCLAIMERS, M, N, kWh } from '../logic/model.js';
import { fadeChart, voice } from './labs.js';

// A plain e-mountain-bike outline: two wheels, a frame, a battery on the down tube and a motor at the cranks.
export function bikeArt(o = {}) {
  return svg('svg', { viewBox: '0 0 300 170', class: 'cc-bike-art', role: 'img', 'aria-label': o.label || 'A plain outline of an e-mountain bike, with its battery on the down tube and the motor at the cranks. It isn’t a real bike.' },
    svg('circle', { cx: 62, cy: 118, r: 44, class: 'cc-art-wheel' }), svg('circle', { cx: 238, cy: 118, r: 44, class: 'cc-art-wheel' }),
    svg('path', { d: 'M62 118 L128 120 L196 58 L238 118 M128 120 L112 50 L196 58 M112 50 L100 40 M196 58 L204 34 L222 30', class: 'cc-art-frame' }),
    svg('rect', { x: 140, y: 74, width: 52, height: 16, rx: 5, transform: 'rotate(-42 166 82)', class: 'cc-art-battery' }),
    svg('circle', { cx: 128, cy: 120, r: 11, class: 'cc-art-motor' }),
    svg('path', { d: 'M92 40 L112 40', class: 'cc-art-frame' }));
}
// The tour loop as a simple map line, with the start.
export function loopArt() {
  return svg('svg', { viewBox: '0 0 220 150', class: 'cc-loop-art', role: 'img', 'aria-label': 'A map of the fictional tour loop: one closed line that starts and ends at the base, where the bikes are charged.' },
    svg('path', { d: 'M40 110 C 20 70, 60 20, 110 30 C 160 38, 200 40, 190 85 C 182 120, 140 128, 110 115 C 85 105, 60 130, 40 110 Z', class: 'cc-art-loop' }),
    svg('circle', { cx: 40, cy: 110, r: 7, class: 'cc-art-base' }), svg('text', { x: 52, y: 135, class: 'cc-art-label' }, 'Base: start and charging'));
}
export function openingArt() {
  return el('figure', { class: 'cc-open-fig' }, el('div', { class: 'cc-titleblock', 'aria-hidden': 'true' }, el('span', null, `${COMPANY.name} · battery log`), el('span', null, 'Laps · charges · lifetime · Σ')),
    el('div', { class: 'cc-pair' }, bikeArt(), loopArt()),
    el('figcaption', { class: 'ls-small' }, 'A tour e-bike and the tour loop, drawn as plain outlines. The company, its loop and its bikes are fictional.'));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const tidy = text => String(text).replace(/-?\d+\.\d{3,}/g, m => '≈ ' + Math.round(Number(m) * 10) / 10);
const cell = (v, unit = '') => (v ? [voice(tidy(v.text) + unit), v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'));

export function batteryCard(ctx, cert) {
  const P = ctx.progress;
  const row = (label, v, from) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, v), el('td', { class: 'ls-small' }, from));
  const tbl = rows => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table cc-table' }, el('thead', null, el('tr', null, ['Item', 'Your value', 'Where it came from'].map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows)));
  return el('article', { class: 'cc-card' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${COMPANY.name} · battery log`), el('h2', { class: 'ls-h2' }, COMPANY.card),
      el('p', { class: 'ls-small' }, cert ? `Fleet Battery Certified: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.'),
      el('p', { class: 'ls-small' }, `The guest battery (given): ${N(GUEST.F)} Wh, ${GUEST.d} Wh per lap; keeps ${N(100 * R)}% per block of 100 cycles in the model.`)),
    el('section', null, el('h3', { class: 'ls-h3' }, '1. Today’s ride'),
      tbl([row('Energy left after lap n', cell(saved(P, 'ar-explicit')), 'your rule, Lesson 1'), row('Recursive rule', cell(saved(P, 'ar-recursive')), 'your choice, Lesson 1'), row('Laps before the 20% reserve', cell(saved(P, 'ar-reserve')), 'your answer, Lesson 1')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '2. The fade'),
      tbl([row('Capacity at the start of block k', cell(saved(P, 'ge-rule')), 'your rule, Lesson 2'), row('After 1,000 cycles', cell(saved(P, 'ge-1000'), ' Wh'), 'your answer, Lesson 2'), row('As a percentage', cell(saved(P, 'ge-percent'), '%'), 'your answer, Lesson 2'), row('Working blocks', cell(saved(P, 'ge-eol')), 'your answer, Lesson 2')]),
      el('div', { class: 'cc-card-chart' }, fadeChart(GUEST.F, R, LIN_LOSS, 15, { label: `The two models over 15 blocks of 100 cycles: geometric (solid, keeps ${N(100 * R)}%) and linear (dashed, loses ${LIN_LOSS} Wh), with the dashed 80% line.` }),
        el('p', { class: 'ls-small' }, 'Solid: geometric model. Dashed: linear model. Dashed, labelled: the 80% line.'))),
    el('section', null, el('h3', { class: 'ls-h3' }, '3. Lifetime energy'),
      tbl([row('Tonight’s recharge', cell(saved(P, 'se-recharge'), ' Wh'), 'your answer, Lesson 3'), row('Working-life energy', cell(saved(P, 'se-geo-life'), ' kWh'), 'your answer, Lesson 3'), row('The ceiling (never reached)', cell(saved(P, 'se-infinite'), ' kWh'), 'your answer, Lesson 3'), row('Share of the ceiling', cell(saved(P, 'se-share'), '%'), 'your answer, Lesson 3')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '4. In Σ'),
      tbl([row('Tonight’s recharge: the term', cell(saved(P, 'sg-write-term')), 'your term, Lesson 4 (k = 1 to 8)'), row('The working life: the term', cell(saved(P, 'sg-write-geo')), 'your term, Lesson 4 (k = 1 to 12)')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '5. For Jo'),
      el('p', { class: 'ls-p cc-written' }, el('b', null, `What ${N(Math.round(kWh(M.lifeGeoWh)))} kWh means, and why ${N(M.ceilingWh / 1000)} kWh isn’t a forecast (your words): `), P.written('se-explain') || el('span', { class: 'ls-small' }, 'Not written yet (Lesson 3).'))),
    el('footer', { class: 'cc-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, t))),
    el('div', { class: 'ls-actions cc-noprint' }, button('Print the Battery Life Card', () => window.print(), 'ls-btn--primary')));
}

// Wheel Bench: the opening art and the Know Your Wheel page (spec A9). One
// printable Letter page: a card for each wheel, side by side, each with the
// wheel drawn to the same scale (the tire, the rim circle, the 32 holes and
// the shaded graphic sector), filled only from the student's saved answers
// (nothing on it is recalculated; given values are labelled as given), then
// the student's ts-write answer, the Sources card (F1–F4) and all five
// disclaimers. Printed in black on one page (the print rules in
// styles/wheel-bench.css).

import { el, button } from '../../lesson-kit/dom.js';
import { SHOP, DISCLAIMERS, REFS, W29, W27, LEDGE, GRAPHIC_DEG } from '../logic/model.js';
import { wheelSvg, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'tr-open-fig' }, el('div', { class: 'tr-titleblock', 'aria-hidden': 'true' }, el('span', null, `${SHOP.name} · wheel bench`), el('span', null, '622 · 584 · 32 holes')),
    el('div', { class: 'tr-pair' },
      wheelSvg(W29, { px: Math.round(W29.d * 0.34), valve: true, label: `The 29er from the side: ${W29.d} mm across, a ${W29.rim} mm rim circle with 32 spoke holes.` }),
      wheelSvg(W27, { px: Math.round(W27.d * 0.34), valve: true, label: `The 27.5 from the side: ${W27.d} mm across, a ${W27.rim} mm rim circle with 32 spoke holes.` })),
    el('figcaption', { class: 'ls-small' }, 'The bench’s two fictional wheels, drawn to the same scale: the 29er (left) and the 27.5.'));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const tidy = text => String(text).replace(/\b\d{4,}(\.\d+)?\b/g, m => Number(m).toLocaleString('en-US', { maximumFractionDigits: 6 }));   // 2318.5 → 2,318.5, as the lab writes numbers
const cell = (v, unit) => (v ? el('span', null, voice(tidy(v.text) + (unit && !/[a-z²°π]\s*$/i.test(v.text) ? (unit === '°' ? '°' : ' ' + unit) : '')), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = text => el('span', null, voice(text), el('span', { class: 'ls-small' }, ' (given)'));

function wheelCard(P, w, ids) {
  const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
  return el('section', { class: 'tr-kyw-card' },
    el('h3', { class: 'ls-h3' }, w === W29 ? 'The 29er' : 'The 27.5'),
    wheelSvg(w, { px: Math.round(w.d * 0.3), sector: { deg: GRAPHIC_DEG, ring: 'band' }, label: `${w.name} to scale: the tire, the ${w.rim} mm rim circle, 32 holes and the shaded ${GRAPHIC_DEG}° graphic sector of the sidewall band.` }),
    el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table tr-table' }, el('tbody', null,
      row('Rim (bead seat)', given(`${w.rim} mm`)), row('Outer diameter', cell(saved(P, ids.d), 'mm')),
      row('Circumference', cell(saved(P, ids.c), 'mm')), ids.chart ? row('Against the chart’s 2,326 mm', cell(saved(P, ids.chart), 'mm')) : null,
      row('Spoke-hole gap', cell(saved(P, 'al-gap-angle'), '°')), ids.gap ? row('Gap along the rim circle', cell(saved(P, ids.gap), 'mm')) : null,
      row('Sidewall band', cell(saved(P, ids.band), 'cm²')), ids.graphic ? row(`The ${GRAPHIC_DEG}° graphic`, cell(saved(P, ids.graphic), 'cm²')) : null,
      row(`Ledge reach x at h = ${LEDGE} mm`, cell(saved(P, ids.ledge), 'mm'))))));
}

export function knowYourWheel(ctx, cert) {
  const P = ctx.progress;
  return el('article', { class: 'tr-kyw' },
    el('div', { class: 'tr-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print Know Your Wheel', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${SHOP.name} · bench technician`), el('h2', { class: 'ls-h2' }, `${SHOP.card}: the 29er and the 27.5`),
      el('p', { class: 'ls-small' }, cert ? `Wheel Bench Technician: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'tr-kyw-cards' },
      wheelCard(P, W29, { d: 'cf-outer-d', c: 'cf-29', chart: 'cf-chart', gap: 'al-gap-len', band: 'ar-band', graphic: 'ar-sector-q', ledge: 'ts-ledge-x' }),
      wheelCard(P, W27, { d: 'cf-27-d', c: 'cf-27', band: 'ar-band-27', ledge: 'ts-ledge-27' })),
    el('section', null, el('h3', { class: 'ls-h3' }, 'For the customer: a bigger wheel and a square step (your words)'), el('p', { class: 'ls-p tr-written' }, P.written('ts-write') || el('span', { class: 'ls-small' }, 'Not written yet (Lesson 5).'))),
    el('section', { class: 'tr-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.slice(0, 4).map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))),
    el('footer', { class: 'tr-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, voice(t)))));
}

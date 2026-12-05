// Halfturn: the opening art and the H6 design sheet (spec A9). The sheet is
// built only from the student's saved work (their last answers and their
// written explanation): nothing on it is recalculated, and given values are
// labelled as given. It carries disclaimers 1 to 4 and prints on one Letter
// page in black (the print rules in styles/halfturn.css).

import { el, button } from '../../lesson-kit/dom.js';
import { STUDIO, SIZES, RADIUS, FRONT, REAR, BOLT_R, DISCLAIMERS, S, pt } from '../logic/model.js';
import { rotorDrawing, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'ht-open-fig' }, el('div', { class: 'ht-titleblock', 'aria-hidden': 'true' }, el('span', null, `${STUDIO.name} · design studio`), el('span', null, 'H6 · six-bolt · 160 / 180 / 203')),
    el('div', { class: 'ht-pair' }, rotorDrawing({ design: 'classic', px: 1.3, ext: 92, numbers: false, label: 'The H6 Classic: six kite cutouts between the six bolts.' }), rotorDrawing({ design: 'sweep', arrow: true, px: 1.3, ext: 92, numbers: false, label: 'The H6 Sweep: twelve slanted slots, with a direction arrow.' })),
    el('figcaption', { class: 'ls-small' }, 'The two H6 designs, drawn as plain outlines: the Classic (left) and the Sweep (right). Both are the lesson’s own designs, not real rotors.'));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
// Saved answers as the student typed them, tidied: "x: 100; y: 37" → (100, 37), "a (across): 10; b (up): 0" → ⟨10, 0⟩; long decimals to the hundredth.
const tidy = text => String(text).replace(/^x: (.*); y: (.*)$/, '($1, $2)').replace(/^a \(across\): (.*); b \(up\): (.*)$/, '⟨$1, $2⟩').replace(/-?\d+\.\d{4,}/g, m => '≈ ' + Math.round(Number(m) * 100) / 100);
const cell = (v, unit = '') => (v ? [tidy(v.text) + unit, v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'));

export function designSheet(ctx, cert) {
  const P = ctx.progress;
  const row = (...cells) => el('tr', null, el('th', { scope: 'row' }, voice(cells[0])), cells.slice(1).map((c, i) => el('td', { class: i === cells.length - 2 ? 'ls-small' : 'ms-mono' }, typeof c === 'string' ? voice(c) : c)));
  const tbl = (head, rows) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ht-table' }, el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows)));
  return el('article', { class: 'ht-sheet' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${STUDIO.name} · design studio`), el('h2', { class: 'ls-h2' }, 'H6 design sheet'),
      el('p', { class: 'ls-small' }, cert ? `H6 Design Certified: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'ht-sheet-draw' }, el('h3', { class: 'ls-h3' }, '1. The H6-160'),
      el('div', { class: 'ht-pair' }, rotorDrawing({ design: 'classic', ext: 92, label: 'The H6-160 Classic with its bolt circle.' }), rotorDrawing({ design: 'sweep', arrow: true, ext: 92, label: 'The H6-160 Sweep with its bolt circle and direction arrow.' })),
      el('p', { class: 'ls-small' }, `The Classic (left) and the Sweep (right). Bolt circle radius ${BOLT_R} mm on every size (given).`)),
    el('section', null, el('h3', { class: 'ls-h3' }, '2. Sizes and caliper moves'),
      tbl(['Rotor', 'Radius (given)', 'Scale factor from the 160', 'Where it came from'], SIZES.map(s => row(`H6-${s}`, `${S(RADIUS[s])} mm`, s === 160 ? '1' : cell(saved(P, s === 180 ? 'di-k-180' : 'di-k-203')), s === 160 ? 'the design' : 'your answer, Lesson 4'))),
      tbl(['Item', 'Your value', 'Where it came from'], [
        row('Cutout area on the H6-180', cell(saved(P, 'di-area'), ' mm²'), 'your answer, Lesson 4'),
        row('Front caliper move, 160 → 180', cell(saved(P, 'tr-vector-read')), 'your answer, Lesson 1'),
        row(`Upper mount bolt U${pt(FRONT.U)} for the 203`, cell(saved(P, 'tr-203')), 'your answer, Lesson 1'),
        row(`Rear pad R${pt(REAR.R)} for the 180`, cell(saved(P, 'tr-rear')), 'your answer, Lesson 1')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '3. The bolt pattern'),
      tbl(['Item', 'Your value', 'Where it came from'], [row('Angle from one bolt to the next', cell(saved(P, 'ro-bolt-angle'), '°'), 'your answer, Lesson 3'), row('Bolt 2', cell(saved(P, 'ro-b2')), 'your answer, Lesson 3')])),
    el('section', null, el('h3', { class: 'ls-h3' }, '4. The Sweep'),
      tbl(['Item', 'Your value', 'Where it came from'], [row('S2 seen from the other side', cell(saved(P, 'rf-seen-other-side')), 'your answer, Lesson 2'), row('Lines of symmetry', cell(saved(P, 'sy-sweep-lines')), 'your answer, Lesson 5'), row('Order (with the bolts)', cell(saved(P, 'sy-sweep-order-rotor')), 'your answer, Lesson 5')]),
      el('p', { class: 'ls-p ht-written' }, el('b', null, 'Why the Sweep keeps its arrow (your words): '), P.written('sy-write') || el('span', { class: 'ls-small' }, 'Not written yet (Lesson 5).'))),
    el('footer', { class: 'ht-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, t))),
    el('div', { class: 'ls-actions ht-noprint' }, button('Print the design sheet', () => window.print(), 'ls-btn--primary')));
}

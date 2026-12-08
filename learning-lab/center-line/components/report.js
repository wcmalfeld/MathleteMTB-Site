// Center Line: the opening art and the Inspection Report (spec A9). One
// printable Letter page for a frame the student picks from the log (one of the
// frames they reasoned about in Lesson 1), filled only from the student's
// saved answers: nothing on it is recalculated, and the log row is labelled as
// given. Then the rule and its contrapositive, the half-hub proof and the
// frame's center distance, the mirror (congruence and paragraph proof), why
// both checks matter, the sources and all four disclaimers. Printed in black
// on one page (the print rules in styles/center-line.css).

import { el, button, put } from '../../lesson-kit/dom.js';
import { SHOP, DISCLAIMERS, REFS, LOG, frame, S } from '../logic/model.js';
import { HALF_HUB_ROWS } from '../logic/questions.js';
import { frameSvg, logTable, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'cl-open-fig' }, el('div', { class: 'cl-titleblock', 'aria-hidden': 'true' }, el('span', null, `${SHOP.name} · inspection table`), el('span', null, 'H · S · L · R')),
    el('div', { class: 'cl-open-draw' }, frameSvg({ gauge: true, axle: true, label: 'A frame’s rear triangle from above, not to scale: the head-tube point H, the seat-tube point S and the dropouts L and R, with a generic alignment gauge along the left side and the center line through H, S and the midpoint M of LR.' })),
    el('figcaption', { class: 'ls-small' }, 'A generic frame from above, not to scale: the gauge compares the left triangle HSL with the right triangle HSR.'));
}

// The frames the student reasoned about, each with its own deduction item and its hub's center item.
export const REPORT_FRAMES = { 4: { deduce: 'lr-detach', centre: 'gp-mid' }, 8: { deduce: 'lr-detach-2', centre: 'kc-gp-2' }, 9: { deduce: 'kc-lr-3', centre: 'gp-mid-148' } };
const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = (v, unit) => (v ? el('span', null, voice(String(v.text) + (unit && !/[a-z°]\s*$/i.test(v.text) ? ' ' + unit : '')), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const written = (P, id, where) => P.written(id) || el('span', { class: 'ls-small' }, `Not written yet (${where}).`);
const row = (k, v) => el('tr', null, el('th', { scope: 'row' }, k), el('td', null, v));

export function inspectionReport(ctx, cert) {
  const P = ctx.progress, box = el('div');
  function draw() {
    const id = Number(P.getData('reportFrame', 4)), F = frame(id), X = REPORT_FRAMES[id];
    const sid = 'cl-report-frame', pick = el('select', { id: sid, class: 'cl-select' }, Object.keys(REPORT_FRAMES).map(n => el('option', { value: n }, 'Frame ' + n)));
    pick.value = String(id); pick.addEventListener('change', () => { P.setData('reportFrame', Number(pick.value), true); draw(); });
    const proofRec = P.question('gp-proof-1');
    put(box, el('article', { class: 'cl-report' },
      el('div', { class: 'cl-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Pick the frame, then print it in black and white.'),
        el('div', { class: 'cl-pickers' }, el('div', { class: 'ls-field cl-field' }, el('label', { for: sid }, 'The frame on the report'), pick)),
        el('div', { class: 'ls-actions' }, button('Print the Inspection Report', () => window.print(), 'ls-btn--primary'))),
      el('header', null, el('p', { class: 'ls-kicker' }, `${SHOP.name} · ${SHOP.role}`), el('h2', { class: 'ls-h2' }, `${SHOP.report}: frame ${id}`),
        el('p', { class: 'ls-small' }, cert ? `Alignment Inspector: final ${cert.right} of ${cert.total}, round ${cert.round}. Signed off by ${SHOP.mechanic} (fictional).` : 'Draft: the final isn’t passed yet.')),
      el('section', null, el('h3', { class: 'ls-h3' }, 'The reading and the verdict'), logTable([F], { caption: `Frame ${id}’s row of the log (given, fictional).` }),
        el('table', { class: 'ls-table cl-table' }, el('tbody', null, row('Your conclusion from the rules', cell(saved(P, X.deduce)))))),
      el('section', null, el('h3', { class: 'ls-h3' }, 'The rule: R2 and its contrapositive (your words)'), el('p', { class: 'ls-p cl-written' }, written(P, 'cs-write', 'Lesson 2'))),
      el('section', null, el('h3', { class: 'ls-h3' }, 'The center: the half-hub proof'),
        el('table', { class: 'ls-table cl-table cl-proof' }, el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Statement'), el('th', { scope: 'col' }, 'Reason'))),
          el('tbody', null, HALF_HUB_ROWS.map(([s, r], i) => el('tr', null, el('td', { class: 'ms-mono' }, `${i + 1}. `, voice(s)), el('td', null, r))))),
        el('p', { class: 'ls-small' }, proofRec && proofRec.correct ? 'Your reasons for statements 2, 3, 4 and 7: right.' : proofRec && proofRec.attempts ? 'Your reasons for statements 2, 3, 4 and 7: not yet right.' : 'The proof’s blanks: not answered yet (Lesson 3).'),
        el('table', { class: 'ls-table cl-table' }, el('tbody', null, row(`Center to each dropout face on this frame’s ${F.hub} mm hub`, cell(saved(P, X.centre), 'mm'))))),
      el('section', null, el('h3', { class: 'ls-h3' }, 'The mirror'),
        el('table', { class: 'ls-table cl-table' }, el('tbody', null, row('Your congruence statement', cell(saved(P, 'cg-write'))))),
        el('p', { class: 'ls-p cl-written' }, written(P, 'cg-para', 'Lesson 4'))),
      el('section', null, el('h3', { class: 'ls-h3' }, 'Why both checks (your words)'), el('p', { class: 'ls-p cl-written' }, written(P, 'lr-write', 'Lesson 1'))),
      el('section', { class: 'cl-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.slice(0, 8).map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))),
      el('footer', { class: 'cl-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, voice(t))))));
  }
  draw();
  return box;
}

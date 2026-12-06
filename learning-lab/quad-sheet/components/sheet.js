// Quad Sheet: the opening art and the Cinder Ridge Pocket Ride Map (spec A9).
// Page 1 is the map drawn at 1:12,000 at actual size: an 8 × 10 in frame,
// placed ⟨0.25, 0.5⟩ in from the Letter page's lower-left corner (the
// student's translation), with a scale bar and disclaimers 1–3. Page 2 is the
// legend and the relief-model card, built only from the student's saved work
// (their last answers and their written explanation): nothing on it is
// recalculated, and given values are labelled as given. Page 2 carries all
// five disclaimers. Printed in black on two Letter pages (the print rules in
// styles/quad-sheet.css); the map's size in print comes from CSS inches.

import { el, svg, button } from '../../lesson-kit/dom.js';
import { ALLIANCE, DISCLAIMERS, MAP_NOTES, S, pt, vec, POCKET_SCALE, POCKET_FT_PER_IN, PTS, TRAILS, WINDOW, K, MOVE, POCKET } from '../logic/model.js';
import { sheetDrawing, voice } from './labs.js';
import { speakNotation } from '../../lesson-kit/triangles.js';

export function openingArt() {
  return el('figure', { class: 'qs-open-fig' }, el('div', { class: 'qs-titleblock', 'aria-hidden': 'true' }, el('span', null, `${ALLIANCE.name} · planning sheet`), el('span', null, '1:24,000 · 1 in = 2,000 ft')),
    sheetDrawing({ px: 70, label: 'The alliance’s planning sheet: Cinder Knob’s contours, and the triangle of trails Creek Climb, Ridge Traverse and Return Run.' }),
    el('figcaption', { class: 'ls-small' }, 'The Cinder Ridge planning sheet, a fictional map drawn in the style of a USGS 1:24,000 topographic map.'));
}

// Page 1: the map at actual size. Drawn in page inches (96 units per inch), so the frame is exactly 8 × 10 in when printed at 100%.
const U = 96;
function pocketMap() {
  const W = Number(WINDOW.w) * Number(K), Hh = Number(WINDOW.h) * Number(K), X = x => x * U, Y = y => (Hh - y) * U;   // map-frame inches, y up
  const P2 = p => [Number(p[0]) * Number(K), Number(p[1]) * Number(K)];
  const kids = [svg('rect', { x: 0, y: 0, width: W * U, height: Hh * U, class: 'qs-frame' })];
  for (let x = 0; x <= W; x += 1) kids.push(svg('line', { x1: X(x), y1: 0, x2: X(x), y2: Hh * U, class: 'qs-grid' }));
  for (let y = 0; y <= Hh; y += 1) kids.push(svg('line', { x1: 0, y1: Y(y), x2: W * U, y2: Y(y), class: 'qs-grid' }));
  const knob = P2([2.7, 3.7]);
  for (const [rx, ry] of [[0.25, 0.2], [0.5, 0.4], [0.75, 0.6], [1.0, 0.8], [1.2, 0.95]]) kids.push(svg('ellipse', { cx: X(knob[0]), cy: Y(knob[1]), rx: rx * 2 * U, ry: ry * 2 * U, class: 'qs-contour' }));
  kids.push(svg('text', { x: X(knob[0]), y: Y(knob[1]) + 6, class: 'qs-place' }, 'Cinder Knob'));
  const STY = { solid: 'qs-trail', dashed: 'qs-trail qs-trail--dashed', dotted: 'qs-trail qs-trail--dotted' };
  for (const t of TRAILS) { const a = P2(PTS[t.from]), b = P2(PTS[t.to]); kids.push(svg('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: STY[t.style] })); }
  const s = P2(PTS.S), u = P2(PTS.U);
  kids.push(svg('line', { x1: X(s[0]), y1: Y(s[1]), x2: X(u[0]), y2: Y(u[1]), class: 'qs-trail qs-trail--middle' }));
  for (const [n, name, dx, dy] of [['P', 'Trailhead', -12, 30], ['Q', 'Knob Junction', -12, -12], ['R', 'Ash Saddle', 12, -12]]) { const p = P2(PTS[n]); kids.push(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 7, class: 'qs-pt' }), svg('text', { x: X(p[0]) + dx, y: Y(p[1]) + dy, class: 'qs-label' + (dx < 0 ? ' qs-label--end' : '') }, name)); }
  const lab = (p, t) => svg('text', { x: X(p[0]), y: Y(p[1]), class: 'qs-seglabel' }, t);
  kids.push(lab([1.15, 3.6], 'Creek Climb'), lab([4, 5.3], 'Ridge Traverse'), lab([4.75, 3.15], 'Return Run'), lab([2.75, 3.33], 'Middle Line'));
  // title, scale bar and notes inside the frame (the title on a white block, so the knob’s outer contour runs behind it)
  kids.push(svg('rect', { x: X(0.15), y: Y(Hh - 0.15), width: 5.6 * U, height: 0.75 * U, class: 'qs-titlebg' }));
  kids.push(svg('text', { x: X(0.3), y: Y(Hh - 0.45), class: 'qs-map-title' }, ALLIANCE.card), svg('text', { x: X(0.3), y: Y(Hh - 0.75), class: 'qs-map-sub' }, `1:${S(POCKET_SCALE)} · 1 in = ${S(POCKET_FT_PER_IN)} ft · print at actual size (100%)`));
  kids.push(svg('line', { x1: X(0.3), y1: Y(1.3), x2: X(1.3), y2: Y(1.3), class: 'qs-bar' }), svg('line', { x1: X(0.3), y1: Y(1.22), x2: X(0.3), y2: Y(1.38), class: 'qs-bar' }), svg('line', { x1: X(1.3), y1: Y(1.22), x2: X(1.3), y2: Y(1.38), class: 'qs-bar' }),
    svg('text', { x: X(1.45), y: Y(1.3) + 5, class: 'qs-bar-t' }, `1 in = ${S(POCKET_FT_PER_IN)} ft`));
  const wrap = (t, n) => { const words = t.split(' '), lines = ['']; for (const w of words) { if ((lines[lines.length - 1] + ' ' + w).length > n) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim(); } return lines; };
  let y = 1.0;
  for (const line of MAP_NOTES.flatMap(t => wrap(t, 118))) { kids.push(svg('text', { x: X(0.3), y: Y(y), class: 'qs-map-note' }, line)); y -= 0.17; }
  const label = `The Cinder Ridge Pocket Ride Map at 1:${S(POCKET_SCALE)}, 8 by 10 inches: the trailhead at ${pt(POCKET.P)} on the page, Knob Junction at ${pt(POCKET.Q)}, Ash Saddle at ${pt(POCKET.R)}, with the Middle Line, Cinder Knob’s contours and a scale bar.`;
  return svg('svg', { viewBox: `0 0 ${W * U} ${Hh * U}`, class: 'qs-pocket', role: 'img', 'aria-label': speakNotation(label) }, kids);
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const tidy = text => String(text).replace(/^x: (.*); y: (.*)$/, '($1, $2)').replace(/-?\d+\.\d{4,}/g, m => '≈ ' + Math.round(Number(m) * 100) / 100).replace(/\b\d{4,}(\.\d+)?\b/g, m => Number(m).toLocaleString('en-US', { maximumFractionDigits: 6 }));   // 12000 → 12,000, as the lab writes numbers
const cell = (v, unit = '') => (v ? [tidy(v.text) + unit, v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'));

export function rideMap(ctx, cert) {
  const P = ctx.progress;
  const row = (...cells) => el('tr', null, el('th', { scope: 'row' }, voice(cells[0])), cells.slice(1).map((c, i) => el('td', { class: i === cells.length - 2 ? 'ls-small' : 'ms-mono' }, typeof c === 'string' ? voice(c) : c)));
  const tbl = (head, rows) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table qs-table' }, el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows)));
  const L = 'your answer, Lesson ';
  return el('article', { class: 'qs-ride' },
    el('div', { class: 'qs-noprint' }, el('p', { class: 'ls-p' }, 'Two Letter pages. Page 1 is the map at actual size: print at 100% (“Actual size”, not “Fit to page”), and its frame measures 8 × 10 in, placed ', voice(vec(MOVE)), ' in from the page’s lower-left corner: your translation from Lesson 3.'),
      el('div', { class: 'ls-actions' }, button('Print the ride map', () => window.print(), 'ls-btn--primary'))),
    el('section', { class: 'qs-page1' }, pocketMap()),
    el('section', { class: 'qs-page2' },
      el('header', null, el('p', { class: 'ls-kicker' }, `${ALLIANCE.name} · volunteer mapper`), el('h2', { class: 'ls-h2' }, `${ALLIANCE.card}: legend and relief card`),
        el('p', { class: 'ls-small' }, cert ? `Cinder Ridge Mapper: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
      el('section', null, el('h3', { class: 'ls-h3' }, '1. The trails'),
        tbl(['Trail', 'Ground length', 'Where it came from'], [
          row('Creek Climb', cell(saved(P, 'sd-creek'), ' ft'), L + '1'), row('Ridge Traverse', cell(saved(P, 'sd-traverse'), ' ft'), L + '1'),
          row('Return Run', cell(saved(P, 'sd-diagonal-ft'), ' ft'), L + '1'), row('The Middle Line', cell(saved(P, 'pr-ss-su'), ' ft'), L + '2'),
          row('The loop', cell(saved(P, 'sd-loop-ft'), ' ft'), L + '1'), row('The loop, in miles', cell(saved(P, 'sd-loop-mi'), ' mi'), L + '1')])),
      el('section', null, el('h3', { class: 'ls-h3' }, '2. The scales'),
        tbl(['Item', 'Your value', 'Where it came from'], [
          row('1 in on the 1:24,000 sheet', cell(saved(P, 'sd-scale-ft'), ' ft'), L + '1'), row('The pocket map’s scale, 1 : ?', cell(saved(P, 'sd-redraw-scale')), L + '1'),
          row('Scale factor, sheet → pocket map', cell(saved(P, 'sc-k')), L + '4')])),
      el('section', null, el('h3', { class: 'ls-h3' }, '3. The relief card'),
        tbl(['Item', 'Your value', 'Where it came from'], [
          row('Cinder Knob at true scale (1,200 ft, given)', cell(saved(P, 'sc-true-height'), ' in'), L + '4'),
          row('Resin: desk copy, k = ½', cell(saved(P, 'sc-vol-half'), ' cu in'), L + '4'), row('Resin: true scale', cell(saved(P, 'sc-ridge-vol'), ' cu in'), L + '4'),
          row('Resin: large copy, k = 2', cell(saved(P, 'sc-vol-double'), ' cu in'), L + '4'), row('Resin: 2× exaggerated display model', cell(saved(P, 'sc-exaggerated'), ' cu in'), L + '4')]),
        el('p', { class: 'ls-p qs-written' }, el('b', null, 'Is the exaggerated model similar? (your words): '), P.written('sc-write') || el('span', { class: 'ls-small' }, 'Not written yet (Lesson 4).'))),
      el('footer', { class: 'qs-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, voice(t))))));
}

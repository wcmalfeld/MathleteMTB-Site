// Lift Line: the opening art and the Summit Express proposal (spec A9).
// The proposal is built only from the student's saved work (their last
// answers, the segments they sorted, their written explanation, the real
// lift they chose): nothing on it is recalculated. It carries disclaimers
// 1 to 3 and prints on one page.

import { el, svg, button } from '../../lesson-kit/dom.js';
import { plot } from '../../lesson-kit/plot.js';
import { SUMMIT, M0, TOWERS, SEGMENTS, KIND_MARKS, REAL_LIFTS, realLift, DISCLAIMERS, D, thousands } from '../logic/model.js';

// The opening picture: a mountain, the lift line with its towers and a chair (original SVG).
export function openingArt() {
  const W = 560, H = 380, X = x => 60 + x * 0.75, Y = e => 330 - (e - 2400) * 1.05;
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lift-open-art', role: 'img', 'aria-label': 'A snowy mountain with a straight chairlift line from the base to the summit ridge, its towers and one chair on the cable' },
    svg('path', { d: `M0 ${H} L0 300 L150 210 L260 120 L330 60 L400 110 L470 80 L560 150 L560 ${H} Z`, class: 'lift-art-mtn' }),
    svg('path', { d: 'M300 86 L330 60 L362 88 L346 82 L330 92 L316 84 Z', class: 'lift-art-cap' }),
    svg('path', { d: `M0 ${H} L0 330 L560 330 L560 ${H} Z`, class: 'lift-art-base' }),
    ...TOWERS.map(t => svg('line', { x1: X(t.x), y1: Y(t.top), x2: X(t.x), y2: Y(t.ground) + 6, class: 'lift-art-tower' })),
    svg('line', { x1: X(0), y1: Y(2400), x2: X(600), y2: Y(M0.top), class: 'lift-art-cable' }),
    svg('rect', { x: X(0) - 16, y: Y(2400) - 6, width: 32, height: 18, class: 'lift-art-term' }), svg('rect', { x: X(600) - 16, y: Y(M0.top) - 6, width: 32, height: 18, class: 'lift-art-term' }),
    svg('g', { transform: `translate(${X(250)} ${Y(Number(M0.E(250)))})` }, svg('line', { x1: 0, y1: 0, x2: 0, y2: 16, class: 'lift-art-hanger' }), svg('rect', { x: -12, y: 16, width: 24, height: 9, rx: 2, class: 'lift-art-chair' })),
    svg('text', { x: X(600) - 22, y: Y(M0.top) - 12, class: 'lift-art-label lift-art-label--sky ms-end' }, `${thousands(M0.top)} m`), svg('text', { x: X(0) + 6, y: Y(2400) + 32, class: 'lift-art-label' }, `${thousands(SUMMIT.base)} m`));
}

const parsePoints = text => [...String(text || '').matchAll(/\((−?-?[\d.]+), (−?-?[\d.]+)\)/g)].map(m => [Number(m[1].replace('−', '-')), Number(m[2].replace('−', '-'))]);
const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const line = (label, v, note) => el('div', null, el('dt', null, label), el('dd', null, v ? [v.text, v.right ? '' : ' (not yet right)'] : el('span', { class: 'ls-small' }, 'not answered yet'), note ? el('span', { class: 'ls-small' }, ' ' + note) : null));

// A segment's kind: from the sorting board if the student used it, otherwise
// from their graded answer (only once it's right); if neither, a link back.
const GRADED = { A: 'sg-up', B: 'sg-run', C: 'sg-ramp', D: 'sg-tower' };
function segmentKind(P, s, sort) {
  if (sort[s.id]) return `${KIND_MARKS[sort[s.id]] || ''} ${sort[s.id]}`;
  const r = P.question(GRADED[s.id] || 'sg-sort');
  if (r && r.correct) return [`${KIND_MARKS[s.kind] || ''} ${s.kind}`, el('span', { class: 'ls-small' }, ' (from your answer in Mission 4)')];
  return el('span', { class: 'ls-small' }, 'not sorted yet: ', el('a', { href: '#signs' }, 'sort it in Mission 4'));
}

export function proposalSheet(ctx, cert) {
  const P = ctx.progress, pick = P.getData('compare', 'colter');
  const plotted = saved(P, 'tow-table'), pts = plotted ? parsePoints(plotted.text) : [];
  const prof = plot({ x: [0, 600], y: [2400, 2650], xStep: 60, yStep: 50, xDigits: 0, xLabel: 'Horizontal distance (m)', yLabel: 'Elevation (m)', label: pts.length ? 'The survey points you plotted' : 'No survey points plotted yet', marks: pts.map(p => ({ x: p[0], y: p[1], cls: 'lift-top' })) });
  const sort = P.getData('sort', {});
  const choose = el('select', { class: 'ls-input', id: 'lift-compare' }, REAL_LIFTS.map(l => el('option', { value: l.id }, `${l.name}, ${l.resort}`)));
  choose.value = pick;
  const L = realLift(pick);
  choose.addEventListener('change', () => { P.setData('compare', choose.value); ctx.rerender(); });
  return el('article', { class: 'lift-proposal' },
    el('header', null, el('p', { class: 'ls-kicker' }, 'Ptarmigan Ridge · mountain operations'), el('h2', { class: 'ls-h2' }, 'Unit 3 Report: the Summit Express'),
      el('p', { class: 'ls-small' }, cert ? `Unit 3 Final passed: ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', null, el('h3', { class: 'ls-h3' }, '1. The tower survey you plotted'), prof.node),
    el('dl', { class: 'ms-stats lift-prop-list' },
      line('Slope you found', saved(P, 'gr-slope')), line('Percent grade you found', saved(P, 'gr-grade'), '%'),
      line('Elevation equation', saved(P, 'ln-eq')), line('Capacity equation', saved(P, 'pr-eq'))),
    el('section', null, el('h3', { class: 'ls-h3' }, '2. Every part of the trip, as you classified it'),
      el('ul', { class: 'ms-miscon' }, SEGMENTS.map(s => el('li', null, `${s.short}: `, segmentKind(P, s, sort))))),
    el('section', null, el('h3', { class: 'ls-h3' }, '3. Why a tower has no slope (your words)'), el('p', { class: 'ls-p' }, P.written('sg-why-text') || el('span', { class: 'ls-small' }, 'Not written yet (Mission 4).'))),
    el('section', null, el('h3', { class: 'ls-h3' }, '4. One real lift for comparison'), el('label', { class: 'ls-field', for: 'lift-compare' }, 'Compare with', choose),
      el('p', { class: 'ls-p' }, `${L.name} (${L.resort}, a real installation, ${L.src}): ${thousands(L.rise)} m rise over ${thousands(L.incl)} m of cable, ${L.v} m/s, ${thousands(L.cap)} persons per hour. Climb per metre of cable: ${D(L.perCable, 3)}. The Summit Express (fictional): ${D(M0.perCable, 3)}.`)),
    el('footer', { class: 'lift-prop-notes' }, DISCLAIMERS.slice(0, 3).map(t => el('p', { class: 'ls-small' }, t))),
    el('div', { class: 'ls-actions lift-noprint' }, button('Print the Unit 3 Report', () => window.print(), 'ls-btn--primary')));
}

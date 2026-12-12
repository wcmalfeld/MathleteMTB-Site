// Two Bodies: the opening art and the Hop Report (spec A9). One printable
// Letter page in black, laid out as Tamsin's "Can the test rider clear the
// box?" sheet and filled only from the student's saved answers (nothing on it
// is recalculated; given values are labelled as given): the question with
// disclaimers 1 and 5, the two momenta, the landing with disclaimers 3 and 4,
// the push and pull, clearing the box, the analyst's four written answers, the
// careers and the sources (F1–F15). The print rules are in
// styles/two-bodies.css. The art is the lab's own line drawing (no photos, no
// brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { LAB_STORY, HOP_NOTE, MODEL_NOTE, STUDY_NOTE, FICTION_NOTE, REFS, CAREERS, MASS, M, VX, BOX, H, STUDY, SLOPE, YCM, N, N2, an, An } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, figure, plusArrow, txt, strobeSvg } from './labs.js';

// The opening: the test pair rolling toward the 33 cm box, side on. No strobe, so the tuck's answer isn't given away.
export function openingArt() {
  const Wd = 640, Ht = 230, gy = 210, sy = 110, Y = y => gy - y * sy, bx = 220;
  return el('figure', { class: 'twb-open-fig' }, el('div', { class: 'twb-titleblock', 'aria-hidden': 'true' }, el('span', null, `${LAB_STORY.lab} · the hop study`), el('span', null, 'side on')),
    svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--open', role: 'img', 'aria-label': 'The test rider and bike rolling toward a 33 cm box, side on, on flat ground, with their center of mass marked between the rider’s hips and the bike.' },
      svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }), svg('line', { x1: 0, y1: gy, x2: Wd, y2: gy, class: 'twb-ground' }),
      svg('rect', { x: 470, y: Y(BOX), width: 0.12 * 380, height: BOX * sy, class: 'twb-obstacle' }), txt(470 + 0.12 * 380 + 8, Y(BOX) + 14, '33 cm box (F1)'),
      figure(bx, Y, sy, 0, 0, 'twb-key'), svg('circle', { cx: bx, cy: Y(YCM), r: 6, class: 'twb-com' }), txt(bx - 50, Y(YCM) + 4, 'center of mass', 'twb-svg-small twb-end'),
      plusArrow(40, 30)),
    el('figcaption', { class: 'ls-small' }, `${LAB_STORY.lab} and ${LAB_STORY.lead} are fictional; the hop and drop data come from two published studies (sources at the end).`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'twb-lr-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table twb-table' }, el('tbody', null, rows))), extra || null);
const small = (...ts) => el('div', { class: 'twb-notes' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));

export function hopReport(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id)), S = strobeSvg(true);
  return el('article', { class: 'twb-lr' },
    el('div', { class: 'twb-noprint' }, el('p', { class: 'ls-p' }, `One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white for ${LAB_STORY.first}’s study file.`),
      el('div', { class: 'ls-actions' }, button(`Print the ${LAB_STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${LAB_STORY.lab} · two-body analyst`), el('h2', { class: 'ls-h2' }, `${LAB_STORY.report}: can the test rider clear the box?`),
      el('p', { class: 'ls-small' }, cert ? `Two-Body Analyst: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'twb-lr-question' }, el('div', { class: 'twb-lr-art' }, S.node),
      block('The question', [row('The box (F1)', given(`${N(BOX * 100)} cm high`)), row('The center of mass’s rise', A('cm-rise')), row('How much higher the bike must lift than that rise', A('cm-clear'))]),
      small(HOP_NOTE, FICTION_NOTE)),
    el('div', { class: 'twb-lr-grid' },
      block('Two momenta', [row('The test pair', given(`${MASS.rider} kg rider + ${MASS.bike} kg bike = ${M} kg, at ${N(VX)} m/s`)), row('The rider’s momentum', A('mo-p-rider')), row('The bike’s momentum', A('mo-p-bike')), row('The pair’s momentum', A('mo-p-total')),
        row('After the pull: the bike’s KE', A('mo-ke-bike')), row('After the pull: the rider’s KE', A('mo-ke-rider'))]),
      block('The landing (48 cm)', [row('Study weight (F13)', given(`${N(STUDY.W)} N`)), row('Δp to stop', A('im-dp')), row('Average net force, stopped in 0.12 s (model)', A('im-favg')), row('The ground’s average push (net force + weight)', A('im-ground')), row('Measured peak ÷ weight (F13)', A('im-peak-x')),
        row(`Into the ground on ${an(SLOPE)} ${SLOPE}° downslope`, A('im-perp')), row('How many times less Δp on the downslope', A('im-slope-x'))], small(MODEL_NOTE, STUDY_NOTE)),
      block('Push and pull', [row('The rider after the in-air pull', A('co-rider-up')), row('Together after the catch', A('co-catch')), row('KE lost in the catch', A('co-ke-lost')), row('The 2-D push: the rider’s speed', A('co-2d-mag')), row('… its direction above horizontal', A('co-2d-angle'))]),
      block('Clear the box', [row('Centers of mass (model)', given(`rider ${N2(H.rider)} m, bike ${N2(H.bike)} m`)), row('The pair’s center of mass', A('cm-height')), row('The tuck: the bike’s rise', A('cm-tuck'))])),
    el('section', { class: 'twb-lr-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'twb-lr-note' }, el('p', { class: 'ls-small twb-lr-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p twb-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'twb-careers twb-lr-careers' }, el('h3', { class: 'ls-h3' }, 'Who does this for a living'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, q, u]) => el('li', null, el('b', null, t), ': ', q, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(BLS)'))))),
    el('section', { class: 'twb-sources' }, el('h3', { class: 'ls-h3' }, 'Sources (F1–F15)'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))));
}

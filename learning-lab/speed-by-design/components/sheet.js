// Speed by Design: the opening art and the Line Review (spec A9). One
// printable Letter page in black, laid out as Teo's review sheet for the
// Corvid Line and filled only from the student's saved answers (nothing on it
// is recalculated; given values are labelled as given): the question and the
// features in order with disclaimers 1, 2 and 4; the turn table; inslope and
// berm with disclaimer 3; crests and dips; the gravity row with disclaimer 5;
// the analyst's five written answers; the careers and the sources (F1–F17).
// The print rules are in styles/speed-by-design.css. The art is the lab's own
// line drawing (no photos, no brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { STORY, RIDE_NOTE, GUIDE_NOTE, MODEL_NOTE, FICTION_NOTE, PLANET_NOTE, REFS, CAREERS, MASS, MU, SWITCHBACK, WIDE, SWITCHBERM, BERM, CREST, DIP, ABRUPT, V_TURN, V_CREST, BODY, N, N1 } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, txt } from './labs.js';

// The opening: the Corvid Line from above, its features in order. No numbers a question asks for.
const FEATURES = [
  ['Switchback 1', `radius ${N1(SWITCHBACK.r)} m (8 ft, F3)`], ['The wide turn', `radius ${N1(WIDE.r)} m (F4)`], ['The switchberm', `${SWITCHBERM.grade}% inslope (F6)`],
  ['The berm', `22 ft diameter (F6), ${BERM.deg}° (model)`], ['The crest', `a grade reversal, ${N1(CREST.r)} m arc (model)`], ['The dip', `a rolling grade dip, ${N1(DIP.r)} m arc (model)`]
];
export function openingArt() {
  const Wd = 640, Ht = 260, pts = [[40, 40], [150, 40], [190, 80], [150, 120], [70, 120], [60, 170], [140, 210], [300, 210], [360, 150], [430, 120], [500, 150], [560, 200], [610, 230]];
  const marks = [[190, 80, 'Switchback 1'], [70, 140, 'the wide turn'], [300, 210, 'the switchberm'], [430, 120, 'the berm'], [500, 150, 'the crest'], [560, 200, 'the dip']];
  return el('figure', { class: 'sbd-open-fig' }, el('div', { class: 'sbd-titleblock', 'aria-hidden': 'true' }, el('span', null, `${STORY.park} · ${STORY.trail}`), el('span', null, 'plan view, not to scale')),
    svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'sbd-draw sbd-draw--open', role: 'img', 'aria-label': `The plan of ${STORY.trail} seen from above, descending from top left to bottom right: switchback 1, the wide turn, the switchberm, the berm, a crest and a dip.` },
      svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'sbd-bg' }),
      svg('polyline', { points: pts.map(p => p.join(',')).join(' '), class: 'sbd-trail' }),
      ...marks.map(([x, y, t]) => svg('g', null, svg('circle', { cx: x, cy: y, r: 5, class: 'sbd-dot' }), txt(x + 8, y - 8, t))),
      txt(16, Ht - 12, 'start (top) → finish (bottom)')),
    el('figcaption', { class: 'ls-small' }, `${STORY.park}, ${STORY.trail} and ${STORY.lead} are fictional; the guidance and planet data are real and credited (sources at the end).`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const none = () => el('span', { class: 'ls-small' }, '—');
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'sbd-lr-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table sbd-table' }, el('tbody', null, rows))), extra || null);
const small = (...ts) => el('div', { class: 'sbd-notes' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));

export function lineReview(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  const head = ['Turn', 'Radius', `a at ${N1(V_TURN)} m/s`, `Flat grip limit (μ ${MU})`, 'On Mars'];
  const turnRows = [
    [SWITCHBACK.name, given(`${N1(SWITCHBACK.r)} m`), A('uc-acc'), A('ft-vmax'), A('gv-mars-vmax')],
    ['The wide turn', given(`${N1(WIDE.r)} m`), A('uc-wide'), A('ft-vmax-wide'), none()],
    ['The berm', given(`${N1(BERM.r)} m`), none(), none(), none()]
  ];
  return el('article', { class: 'sbd-lr' },
    el('div', { class: 'sbd-noprint' }, el('p', { class: 'ls-p' }, `One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white for ${STORY.first}’s plan file.`),
      el('div', { class: 'ls-actions' }, button(`Print the ${STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.park} · physics analyst`), el('h2', { class: 'ls-h2' }, `${STORY.report}: what speed does each feature of ${STORY.trail} allow?`),
      el('p', { class: 'ls-small' }, cert ? `Line Reviewer: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'sbd-lr-question' },
      el('p', { class: 'ls-p' }, voice(`${STORY.first} asked: “The handbooks say these turns and dips manage riders’ speed. I want the physics: what speed does each one actually allow, and why?” The rider and bike: ${MASS} kg, one point mass (model).`)),
      el('ol', { class: 'ls-small sbd-lr-features' }, FEATURES.map(([n, d]) => el('li', null, el('b', null, n), ': ', voice(d)))),
      small(RIDE_NOTE, GUIDE_NOTE, FICTION_NOTE)),
    el('section', { class: 'sbd-lr-block' }, el('h3', { class: 'ls-h3' }, 'Turn table'),
      el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table sbd-table' }, el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))),
        el('tbody', null, turnRows.map(([n, ...c]) => el('tr', null, el('th', { scope: 'row' }, n), c.map(x => el('td', { class: 'ms-mono' }, x)))))))),
    el('div', { class: 'sbd-lr-grid' },
      block('Inslope and berm', [row(`The switchberm (${SWITCHBERM.grade}% inslope): bank angle`, A('bk-angle')), row('… its design speed', A('bk-design-sb')),
        row(`The berm (${BERM.deg}°, model): design speed`, A('bk-design')), row('… its grip limit', A('bk-vmax'))], small(MODEL_NOTE)),
      block('Crests and dips', [row(`Over the crest (${N1(CREST.r)} m) at ${N1(V_CREST)} m/s: N`, A('cr-crest')), row('… × weight', A('cr-crest-x')),
        row(`Through the dip (${N1(DIP.r)} m) at ${N1(V_CREST)} m/s: N`, A('cr-dip')), row('… × weight', A('cr-dip-x')),
        row(`Go-light speed, the ${N1(CREST.r)} m crest`, A('cr-leave')), row(`Go-light speed, the abrupt ${N1(ABRUPT.r)} m crest`, A('cr-abrupt'))]),
      block('Gravity', [row('g on Earth, from G, M and R', A('gv-earth')), row('g on Mars', A('gv-mars')), row('g on the Moon (F16)', given(`${BODY.Moon.g} m/s²`))], small(PLANET_NOTE))),
    el('section', { class: 'sbd-lr-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'sbd-lr-note' }, el('p', { class: 'ls-small sbd-lr-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p sbd-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'sbd-careers sbd-lr-careers' }, el('h3', { class: 'ls-h3' }, 'Who does this for a living'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, q, u]) => el('li', null, el('b', null, t), ': ', q, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(O*NET)'))))),
    el('section', { class: 'sbd-sources' }, el('h3', { class: 'ls-h3' }, 'Sources (F1–F17)'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))));
}

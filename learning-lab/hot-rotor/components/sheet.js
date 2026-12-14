// Hot Rotor: the opening art and the Heat Sheet (spec A9). One printable
// Letter page in black, laid out as the team mechanic's sheet and filled only
// from the student's saved answers (nothing on it is recalculated; given
// values are labelled as given): the race and the question with all six
// disclaimers; the limit (the study's halt, the pads' best grip, DOT 4 as
// context); one hard stop; the steep section; the tires; one way; the
// mechanic's notes (the five written answers); the careers; and the sources.
// The print rules are in styles/hot-rotor.css. The art is the lab's own line
// drawing (no photos, no logos, no brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { STORY, BRAKE_NOTE, SERVICE_NOTE, MODEL_NOTE, STUDY_NOTE, RACE_NOTE, BODY_NOTE, DOT_NOTE, REFS, MAKER_REFS, CAREERS, MASS, M_RING, SPLIT, V_STOP, H_VAL, H_TOP, SET, T_TENT, TIRE } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, txt, rotor } from './labs.js';

// The opening: the race's mountain side on, from the glacier start to the valley finish, and the two-part rotor.
// Only the two altitudes the race publishes (F17) are written on it.
export function openingArt() {
  const Wd = 640, Ht = 280;
  return el('figure', { class: 'hr-open-fig' },
    svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw hr-draw--open', role: 'img', 'aria-label': 'A mountain side on: a glacier at the top right where the race starts and a long descent to the valley at the bottom left. In front, a two-part brake rotor: a steel ring joined by six arms to an aluminium centre, with heat shimmer rising from the ring.' },
      svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
      svg('polygon', { points: '20,250 120,236 220,200 300,150 380,110 460,72 540,44 620,30 620,270 20,270', class: 'hr-mountain' }),
      svg('polygon', { points: '520,50 620,30 620,58 560,70 510,66', class: 'hr-glacier' }),
      svg('polyline', { points: '600,52 540,80 470,92 420,124 360,138 300,170 230,206 160,224 80,244', class: 'hr-route' }),
      rotor(150, 120, 70, 1),
      txt(612, 22, `start: ${H_TOP.toLocaleString('en-US')} m, on the glacier`, 'hr-svg-small hr-end'), txt(30, 266, `finish: ${H_VAL} m`, 'hr-svg-small'), txt(150, 34, 'a two-part rotor: steel ring, aluminium centre', 'hr-svg-small hr-mid')),
    el('figcaption', { class: 'ls-small' }, `${STORY.team}, ${STORY.manager} and ${STORY.rider} are fictional. The race is real and is named only to set the scene; the physics sources are credited at the end.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
// Display only: long digit runs grouped in threes (2580000 J → 2,580,000 J); the saved answer itself is unchanged.
const groupDigits = t => t.replace(/(^|[^\d.,])(\d{5,})(?!\d)/g, (m, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
const cell = v => (v ? el('span', null, voice(groupDigits(String(v.text))), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'hr-sp-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table hr-table' }, el('tbody', null, rows))), extra || null);
const small = (...ts) => el('div', { class: 'hr-notes' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));

export function heatSheet(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  return el('article', { class: 'hr-sp' },
    el('div', { class: 'hr-noprint' }, el('p', { class: 'ls-p' }, `One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white for ${STORY.first}’s race file.`),
      el('div', { class: 'ls-actions' }, button(`Print the ${STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.team} · team mechanic`), el('h2', { class: 'ls-h2' }, `${STORY.report}: where the descent’s energy goes`),
      el('p', { class: 'ls-small' }, cert ? `Heat Mechanic: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'hr-sp-question' },
      el('p', { class: 'ls-p' }, voice(`${STORY.first} asked: how hot does the rotor get on the way down, where does the heat go, what does the cold do to the tire, and could any of it come back? ${STORY.rider} and the bike: ${MASS} kg (model). Start ${H_TOP.toLocaleString('en-US')} m, finish ${H_VAL.toLocaleString('en-US')} m (F17).`)),
      el('p', { class: 'ls-small ms-mono' }, voice(`Front ring ${M_RING.toFixed(3)} kg of steel · front share ${Math.round(SPLIT * 100)}% · one stop from ${V_STOP} m/s · tire set to ${SET} kPa gauge in a ${T_TENT} °C tent (model values).`)),
      small(BRAKE_NOTE, SERVICE_NOTE, MODEL_NOTE, STUDY_NOTE, RACE_NOTE, BODY_NOTE)),
    el('div', { class: 'hr-sp-grid' },
      block('The limit', [row('The study’s halt, 550 K, in °C', A('rd-k-c')), row('The pads’ best grip, in °C', A('rd-peak')), row('DOT 4 dry minimum, 230 °C, in K', A('rd-c-k')), row('… in °F', A('rd-c-f'))], small(DOT_NOTE)),
      block('One hard stop', [row('Into the front ring', A('sp-front')), row('The ring’s rise, in °C', A('sp-dt')), row('Its temperature after, in °C', A('sp-final')), row('Aluminium ring instead: rise, in °C', A('sp-al')), row('Water instead: rise, in °C', A('sp-water')), row('Speed that reaches the halt', A('sp-speed'))])),
    el('div', { class: 'hr-sp-grid' },
      block('The steep section', [row('Brake power', A('sp-brake-p')), row('20 s, no cooling: rise, in °C', A('sp-section')), row('Plateau, h = 4.0 W/°C, in °C', A('ht-steady')), row('Plateau, bigger area, in °C', A('ht-steady-big')), row('Aluminium ÷ stainless arms', A('ht-cond-ratio'))]),
      block('The tires', [row('Unit 8’s answer at the start (no cold)', given(`${TIRE.unit8.toFixed(1)} kPa`)), row('At the start, with the cold', A('gl-top-gauge')), row('Warm, back in the valley', A('gl-warm'))]),
      block('One way', [row('The descent’s PE', A('en-pe')), row('Food energy to pedal it up', A('en-food')), row('… of it as heat', A('en-heat')), row('Total entropy change', A('en-ds-total'))], small(BODY_NOTE))),
    el('section', { class: 'hr-sp-notes' }, el('h3', { class: 'ls-h3' }, 'The mechanic’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'hr-sp-note' }, el('p', { class: 'ls-small hr-sp-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p hr-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'hr-careers hr-sp-careers' }, el('h3', { class: 'ls-h3' }, 'Who does this for a living'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, q, u]) => el('li', null, el('b', null, t), ': ', q, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(O*NET)'))))),
    el('section', { class: 'hr-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))), MAKER_REFS.map(t => el('li', null, t)))));
}

// Glacier to Valley: the opening art and the Pressure Sheet (spec A9). One
// printable Letter page in black, laid out as the team mechanic's sheet for
// race day and filled only from the student's saved answers (nothing on it is
// recalculated; given values are labelled as given): the question and the
// model's numbers with all six disclaimers; the tire; the brake chain; the
// lift; the parts box; the damper; the mechanic's notes (the four written
// answers); the careers; and the sources. The print rules are in
// styles/glacier-to-valley.css. The art is the lab's own line drawing (no
// photos, no logos, no brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { STORY, SETUP_NOTE, BRAKE_NOTE, SERVICE_NOTE, RACE_NOTE, MODEL_NOTE, SIZES_NOTE, REFS, MAKER_REFS, CAREERS, MASS, SET_BAR, H_VAL, H_TOP, D_MASTER, D_CALIPER, LEVER, FINGER, D_PISTON, PORTS, D_PORT, BOLTS } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, txt } from './labs.js';

// The opening: the race's mountain side on, from the glacier start to the valley finish, with the cable car. Only
// the two altitudes the race publishes (F2) are written on it.
export function openingArt() {
  const Wd = 640, Ht = 280;
  const ridge = '20,250 120,236 220,200 300,150 380,110 460,72 540,44 620,30 620,270 20,270';
  return el('figure', { class: 'gtv-open-fig' },
    svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw gtv-draw--open', role: 'img', 'aria-label': 'A mountain side on: a glacier at the top right where the race starts, a long descent down the slope to a village in the valley at the bottom left, and a cable car line running up beside it.' },
      svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
      svg('polygon', { points: ridge, class: 'gtv-mountain' }),
      svg('polygon', { points: '520,50 620,30 620,58 560,70 510,66', class: 'gtv-glacier' }),
      svg('polyline', { points: '600,52 540,80 470,92 420,124 360,138 300,170 230,206 160,224 80,244', class: 'gtv-route' }),
      svg('line', { x1: 70, y1: 214, x2: 560, y2: 14, class: 'gtv-cable' }), svg('rect', { x: 300, y: 98, width: 26, height: 18, rx: 4, class: 'gtv-car' }),
      ...[40, 56, 72].map(x => svg('rect', { x, y: 236, width: 12, height: 14, class: 'gtv-house' })),
      txt(612, 22, `start: ${H_TOP.toLocaleString('en-US')} m, on the glacier`, 'gtv-svg-small gtv-end'), txt(30, 226, `finish: ${H_VAL} m`, 'gtv-svg-small'), txt(250, 92, 'cable car', 'gtv-svg-small')),
    el('figcaption', { class: 'ls-small' }, `${STORY.team}, ${STORY.manager} and ${STORY.rider} are fictional. The race is real and is named only to set the scene; the physics sources are credited at the end.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'gtv-sp-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table gtv-table' }, el('tbody', null, rows))), extra || null);
const small = (...ts) => el('div', { class: 'gtv-notes' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));

export function pressureSheet(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  return el('article', { class: 'gtv-sp' },
    el('div', { class: 'gtv-noprint' }, el('p', { class: 'ls-p' }, `One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white for ${STORY.first}’s race-day file.`),
      el('div', { class: 'ls-actions' }, button(`Print the ${STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.team} · team mechanic`), el('h2', { class: 'ls-h2' }, `${STORY.report}: glacier to valley, what the fluids do`),
      el('p', { class: 'ls-small' }, cert ? `Glacier Mechanic: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'gtv-sp-question' },
      el('p', { class: 'ls-p' }, voice(`${STORY.first} asked: what does the tire gauge really say on the mountain, how does a squeeze stop the bike, and what does the fork’s oil do? ${STORY.rider} and the bike: ${MASS} kg (model). Start ${H_TOP.toLocaleString('en-US')} m, finish ${H_VAL.toLocaleString('en-US')} m (F2).`)),
      el('p', { class: 'ls-small ms-mono' }, voice(`Tire set to ${SET_BAR.toFixed(2)} bar gauge in the valley · brake: ${D_MASTER} mm master, ${D_CALIPER} mm caliper pistons, two a side; lever ${LEVER} : 1, finger ${FINGER} N (model) · damper: ${D_PISTON} mm piston, ${PORTS} ports of ${D_PORT} mm (model).`)),
      small(SETUP_NOTE, BRAKE_NOTE, SERVICE_NOTE, RACE_NOTE, MODEL_NOTE, SIZES_NOTE)),
    el('div', { class: 'gtv-sp-grid' },
      block('The tire', [row('Setting in kPa', A('sg-bar-kpa')), row('… in psi', A('sg-psi')), row('Rear patch', A('sg-patch')), row('Front patch', A('sg-patch-front')), row('Gauge 200 kPa at sea level, absolute', A('sg-abs'))]),
      block('The brake chain', [row('Line pressure', A('sq-pressure')), row('Force on one caliper piston', A('sq-piston-f')), row('Clamp per side', A('sq-clamp')), row('Finger → clamp: times', A('sq-ma')), row('Each caliper piston moves', A('sq-travel')), row('Force at the tire', A('sq-tire')), row('Deceleration', A('sq-decel'))])),
    el('div', { class: 'gtv-sp-grid' },
      block('The lift', [row('Air in the valley', A('lf-p-valley')), row('Air at the start', A('lf-p-top')), row('Tire, absolute', A('lf-abs')), row('Tire gauge at the start', A('lf-top-gauge')), row('… in bar', A('lf-top-bar')), row('ρgh, per 100 m', A('lf-rhogh')), row('ρgh, valley to start', A('lf-rhogh-long'))]),
      block('The parts box', [row('Bolt A', given(`${BOLTS.ti.air.toFixed(2)} g in air, ${BOLTS.ti.water.toFixed(2)} g in water`)), row('Bolt A volume', A('lf-buoy-v')), row('Bolt A density', A('lf-buoy-rho')), row('Bolt B density', A('lf-steel'))]),
      block('The damper', [row('Piston ÷ port area', A('fk-ratio')), row('Oil speed, slow push', A('fk-slow')), row('Oil speed, hard hit', A('fk-fast')), row('… with three ports', A('fk-three'))])),
    el('section', { class: 'gtv-sp-notes' }, el('h3', { class: 'ls-h3' }, 'The mechanic’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'gtv-sp-note' }, el('p', { class: 'ls-small gtv-sp-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p gtv-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'gtv-careers gtv-sp-careers' }, el('h3', { class: 'ls-h3' }, 'Who does this for a living'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, q, u]) => el('li', null, el('b', null, t), ': ', q, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(O*NET)'))))),
    el('section', { class: 'gtv-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))), MAKER_REFS.map(t => el('li', null, t)))));
}

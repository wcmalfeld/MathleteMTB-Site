// Float: the opening art and the Snow Lab Notebook (spec A9). One printable
// Letter page in black, filled only from the student's saved answers (nothing
// on it is recalculated; given values are labelled as given): the morning and
// the question, the snow, the blade, the line, the squeeze, the four written
// answers, careers, the sources (F1–F16) and the disclaimers. The print rules
// are in styles/float.css. The art is the lab's own line drawing (no photos,
// no brands; a generic snowcat, not any maker's shape).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { CREW, SNOW_NOTE, SIZE_NOTE, SPEED_NOTE, CREW_NOTE, MODEL_NOTE, SOURCE_NOTE, FICTION_NOTE, CAREERS, REFS } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice } from './labs.js';

export function openingArt() {
  const Wd = 760, H = 280;
  return el('figure', { class: 'flt-open-fig' }, el('div', { class: 'flt-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.resort} · ${CREW.lab}`), el('span', null, 'one powder morning')),
    svg('svg', { viewBox: `0 0 ${Wd} ${H}`, class: 'flt-draw flt-draw--open', role: 'img', 'aria-label': 'Before dawn at Cinder Peak: a snowcat with its front blade raised sits on deep new snow at the foot of the mountain, a skier on wide skis stands on top of the powder, and the snowmaking line climbs the slope from the pump house to a hydrant near the top. No dimensions: a drawing, not a design.' },
      svg('rect', { x: 0, y: 0, width: Wd, height: H, class: 'flt-bg' }),
      svg('polygon', { points: `0,${H} 0,210 260,200 520,70 ${Wd},30 ${Wd},${H}`, class: 'flt-snow' }),
      svg('line', { x1: 300, y1: 190, x2: 640, y2: 55, class: 'flt-pipe' }), svg('rect', { x: 286, y: 176, width: 28, height: 18, class: 'flt-boxpart' }), svg('rect', { x: 636, y: 40, width: 8, height: 12, class: 'flt-hydrant' }),
      svg('text', { x: 266, y: 214, class: 'flt-svg-small' }, 'pump house'), svg('text', { x: 600, y: 34, class: 'flt-svg-small' }, 'top hydrant'),
      // a generic snowcat: cab, body, two tracks, a raised front blade
      svg('rect', { x: 70, y: 196, width: 140, height: 26, rx: 12, class: 'flt-track' }), svg('rect', { x: 86, y: 160, width: 110, height: 38, class: 'flt-catbody' }), svg('rect', { x: 140, y: 132, width: 50, height: 30, class: 'flt-catbody' }),
      svg('rect', { x: 34, y: 168, width: 12, height: 44, class: 'flt-bladepart' }), svg('line', { x1: 46, y1: 190, x2: 86, y2: 182, class: 'flt-rod' }), svg('text', { x: 70, y: 244, class: 'flt-svg-small' }, 'snowcat, blade raised'),
      // a skier on wide skis, standing on the powder
      svg('line', { x1: 380, y1: 172, x2: 450, y2: 158, class: 'flt-skiline' }), svg('line', { x1: 415, y1: 165, x2: 415, y2: 120, class: 'flt-limb' }), svg('circle', { cx: 415, cy: 110, r: 9, class: 'flt-head' }),
      svg('line', { x1: 415, y1: 132, x2: 398, y2: 150, class: 'flt-limb' }), svg('line', { x1: 415, y1: 132, x2: 432, y2: 148, class: 'flt-limb' }), svg('text', { x: 372, y: 192, class: 'flt-svg-small' }, 'wide skis on powder')),
    el('figcaption', { class: 'ls-small' }, `${CREW.Lab} at ${CREW.resort}, before the lifts open: ${CREW.cat}, a skier on the new snow, and the snowmaking line. The resort, the crew, the machines and every number are fictional.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.revealed || r.attempts) ? { text: r.answer, right: !!r.correct, shown: !!r.revealed && !r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text || '—')), v.right ? '' : el('span', { class: 'ls-small' }, v.shown ? ' (shown)' : ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const small = t => el('p', { class: 'ls-small flt-nb-note' }, voice(t));
const block = (title, rows, ...extra) => el('section', { class: 'flt-nb-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table flt-table' }, el('tbody', null, rows))), ...extra);

export function notebook(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  return el('article', { class: 'flt-nb' },
    el('div', { class: 'flt-noprint ls-actions' }, button('Print the Unit 8 Report', () => window.print(), 'ls-btn')),
    el('p', { class: 'ls-kicker' }, `${CREW.resort} · ${CREW.notebook}`),
    el('h2', { class: 'ls-h2' }, 'Why does a skier stay near the top of snow that’s more than 90% air?'),
    el('div', { class: 'flt-nb-top-notes' }, small(SNOW_NOTE), small(SOURCE_NOTE), small(FICTION_NOTE)),
    cert ? el('p', { class: 'ls-small' }, `Unit 8 Final: passed round ${cert.round || ''}, ${cert.right} of ${cert.total} right on the first try.`) : null,
    el('div', { class: 'flt-nb-grid' },
      block('Page 1 · the snow', [row('New snow’s density', A('ai-core')), row('…% air', A('ai-air')), row('Machine snow’s density', A('ai-machine')), row('…% air', A('ai-machine-air')),
        row('Model skier, 784 N', given('80 kg with gear')), row('In boots', A('ai-boots')), row('On narrow skis', A('ai-skis')), row('On powder skis', A('ai-powder')), row('The snowcat', A('ai-cat')), row('…in psi', A('ai-psi')), row('…in kgf/cm²', A('ai-ksc'))], small(SIZE_NOTE)),
      block('Page 2 · the blade', [row('Blade assembly', given('1,500 kg on two 80 mm cylinders; 20 mm pump piston')), row('Pressure to hold it', A('bl-hold-p')), row('Pump piston’s push', A('bl-pump-f')), row('Force multiplication', A('bl-ma')),
        row('Oil to lift it 0.30 m', A('bl-volume')), row('Pump strokes', A('bl-strokes')), row('Pump piston’s travel', A('bl-travel'))], small(CREW_NOTE)),
      block('Page 3 · the line', [row('Line', given('pump house 1,800 m to top hydrant 2,300 m')), row('Water column', A('ln-column')), row('Pump gauge for 20 bar at the top', A('ln-pump')), row('With a 720 psi pump, the top reads', A('ln-720')),
        row('Air at the pump house', A('ln-p-base')), row('Air at the top hydrant', A('ln-p-top')), row('Water’s change ÷ air’s', A('ln-ratio')), row('Buoyancy in powder', A('ln-buoy-snow')), row('…% of the weight', A('ln-buoy-pct'))]),
      block('Page 4 · the squeeze', [row('Snow gun', given('100 L/min, 50 mm hose, three 2.5 mm nozzles')), row('Water in the hose', A('sq-hose-v')), row('Water in the nozzles', A('sq-noz-v')), row('Damper oil, slow push', A('sq-damp-slow')), row('Damper oil, sharp jolt', A('sq-damp-fast'))], small(SPEED_NOTE), small(MODEL_NOTE))),
    el('section', { class: 'flt-nb-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes'),
      Object.entries(WRITTEN).map(([id, w]) => el('div', { class: 'flt-nb-note-item' }, el('p', { class: 'flt-nb-note-h' }, w.label), el('p', { class: 'ls-p flt-written' }, P.written(id) || 'Not written yet.')))),
    el('section', null, el('h3', { class: 'ls-h3' }, 'Careers'), CAREERS.map(([k, t]) => el('p', { class: 'ls-small' }, el('b', null, k + ': '), t))),
    el('section', { class: 'flt-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', null, REFS.map(([t, u]) => el('li', { class: 'ls-small' }, el('a', { href: u, rel: 'noopener' }, t))))));
}

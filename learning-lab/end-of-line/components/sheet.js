// End of Line: the opening art and the Unit 11 Report (spec A9, B7 #12). One printable Letter page in black,
// filled only from the student's saved answers (nothing on it is recalculated; given values are labelled as given):
// the six stations' key numbers, the six written answers, the careers, the sources and disclaimers 1–5. A second page,
// the Engineer page (the six benches, the T-36 XL and the note on it), prints only once the Engineer challenge is done.
// The print rules are in styles/end-of-line.css. The art is the lab's own line drawing (no photos, no real product).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { STORY, DISCLAIMERS, REFS, CAREERS, PACK, S, P as P_STR, CELL, N, M_XL } from '../logic/model.js';
import { WRITTEN, ENGINEER, CHALLENGE_IDS, QUESTIONS, TOPIC_TITLES } from '../logic/questions.js';
import { voice } from './labs.js';

// A fictional e-MTB side view on the line's conveyor (B5: no real brand's shape, colours or logo).
export function bikeArt(label) {
  const W = 640, H = 250, wheel = (cx) => svg('g', null, svg('circle', { cx, cy: 180, r: 52, class: 'eol-wheel-big' }), svg('circle', { cx, cy: 180, r: 5, class: 'eol-hub' }));
  return svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'eol-draw eol-draw--bike', role: 'img', 'aria-label': label || `The ${STORY.company} ${STORY.bike} (fictional), side on, hanging from the paint line's conveyor: a full-suspension e-MTB with the battery in its down tube and the motor at the cranks.` },
    svg('rect', { x: 0, y: 0, width: W, height: H, class: 'eol-bg' }),
    svg('line', { x1: 20, y1: 22, x2: 620, y2: 22, class: 'eol-conveyor' }), ...[120, 320, 520].map(x => svg('g', null, svg('circle', { cx: x, cy: 22, r: 5, class: 'eol-hub' }))),
    svg('line', { x1: 320, y1: 27, x2: 320, y2: 92, class: 'eol-wire' }),
    wheel(205), wheel(455),
    svg('path', { d: 'M205 180 L300 170 L330 100 L420 92 L455 180', class: 'eol-frame' }), svg('path', { d: 'M300 170 L380 120 L420 92', class: 'eol-frame' }),
    svg('rect', { x: 318, y: 112, width: 70, height: 16, rx: 7, transform: 'rotate(-31 353 120)', class: 'eol-battery' }), svg('circle', { cx: 300, cy: 170, r: 15, class: 'eol-motor' }),
    svg('line', { x1: 420, y1: 92, x2: 430, y2: 70, class: 'eol-frame' }), svg('line', { x1: 415, y1: 68, x2: 450, y2: 66, class: 'eol-frame' }), svg('line', { x1: 330, y1: 100, x2: 322, y2: 80, class: 'eol-frame' }), svg('line', { x1: 306, y1: 78, x2: 338, y2: 78, class: 'eol-frame' }),
    svg('text', { x: 40, y: 236, class: 'eol-svg-label' }, `${STORY.company} ${STORY.bike} (fictional)`), svg('text', { x: 600, y: 236, class: 'eol-svg-small eol-end' }, 'battery in the down tube · motor at the cranks'));
}
export function openingArt() {
  return el('figure', { class: 'eol-open-fig' }, el('div', { class: 'eol-titleblock', 'aria-hidden': 'true' }, el('span', null, `${STORY.company} · end of the line`), el('span', null, 'electrical test')),
    bikeArt(), el('figcaption', { class: 'ls-small' }, `The ${STORY.bike} on the line. The company, its people, its bike and every model number are fictional.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows) => el('section', { class: 'eol-ls-block' }, el('h3', { class: 'ls-h3' }, title), el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table eol-table' }, el('tbody', null, rows))));
const CORE_WRITTEN = ['pt-write', 'hn-write', 'pk-write', 'pw-write', 'mt-write', 'rd-write'];
const shortLabel = id => { const p = String((QUESTIONS[id] || {}).prompt || id).replace(/\s*\(three significant figures\)$/, ''); return p.length > 70 ? p.slice(0, 67).replace(/\s+\S*$/, '') + '…' : p; };
const written = (P, id) => el('div', { class: 'eol-ls-note' }, el('p', { class: 'ls-small eol-ls-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p eol-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.')));

export function unitReport(ctx, cert, lead, challengeDone) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  const sheet = el('article', { class: 'eol-ls' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.company} · electrical test engineer`), el('h2', { class: 'ls-h2' }, `${STORY.report}: the ${STORY.bike}`),
      el('p', { class: 'ls-small' }, cert ? `${STORY.final}: ${cert.right} of ${cert.total}, round ${cert.round}.` : `Draft: the ${STORY.final} isn’t passed yet.`)),
    el('div', { class: 'eol-ls-bike' }, bikeArt(`The ${STORY.bike} (fictional), side on.`)),
    el('div', { class: 'eol-notes eol-ls-top-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, voice(t)))),
    el('div', { class: 'eol-ls-grid' },
      block(TOPIC_TITLES[0], [row('Given', given('grains 2.0 pC and 3.0 pC; gun 100 kV, 100 μA (F4)')), row('Force at 1.0 mm', A('pt-force')), row('Force at 2.0 mm', A('pt-double')), row('Field of the 3.0 pC grain at 1.0 mm', A('pt-field-calc')), row('2.5 C through 36 V', A('pt-energy'))]),
      block(TOPIC_TITLES[1], [row('Given', given('copper 1.72 × 10⁻⁸ Ω·m; main cable 1.0 m')), row('21 Ah in coulombs', A('hn-ah-c')), row('Thick cable (2.5 mm²)', A('hn-res-thick')), row('Thin cable (0.5 mm²)', A('hn-res-thin')), row('Drop at the peak (thick)', A('hn-ohm-v'))]),
      block(TOPIC_TITLES[2], [row('Given', given(`${S}S${P_STR}P of cells ${N(CELL.V)} V, ${N(CELL.Ah)} Ah, ${CELL.r.toFixed(3)} Ω`)), row('Pack voltage', A('pk-v')), row('Capacity', A('pk-ah')), row('Energy', A('pk-wh')), row('Internal resistance', A('pk-int-r')), row('Terminal voltage at the peak', A('pk-sag'))]),
      block(TOPIC_TITLES[3], [row('Given', given('rated 250 W (F27); model peak 600 W; 80% efficient; 100 kg at 3.0 m/s up 15%')), row('Rated current', A('pw-rated-i')), row('Peak current', A('pw-peak-i')), row('Heat in the pack at the peak', A('pw-pack-heat')),
        row('Climb power', A('pw-climb-mech')), row('Electrical power for the motor', A('pw-motor-elec')), row('Range at 20 Wh/km (model)', A('pw-range'))]),
      block(TOPIC_TITLES[4], [row('Given', given('wheel 2.326 m (F26); 300 m descent')), row('Cable field 1.0 cm away', A('mt-cable-b')), row('Pulses per second at 25 km/h', A('mt-sensor-hz')), row('Model coil torque', A('mt-torque')),
        row('Test coil emf', A('mt-faraday')), row('Descent ceiling', A('mt-regen-wh')), row('Ceiling, share of the pack', A('mt-regen-pct'))]),
      block(TOPIC_TITLES[5], [row('Given', given('c = 3.00 × 10⁸ m/s; h = 4.14 × 10⁻¹⁵ eV·s')), row('Bluetooth wavelength', A('rd-ble-lambda')), row('GPS wavelength', A('rd-gps-lambda')), row('Blue LED frequency', A('rd-led-f')), row('One LED photon', A('rd-photon')), row('Bluetooth LE channels', A('rd-channels'))])),
    el('section', { class: 'eol-ls-notes' }, el('h3', { class: 'ls-h3' }, 'The test engineer’s notes (your words)'), CORE_WRITTEN.map(id => written(P, id))),
    el('section', { class: 'eol-ls-careers' }, el('h3', { class: 'ls-h3' }, 'Careers'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', d, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))),
    el('section', { class: 'eol-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, el('span', { class: 'eol-url' }, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))),
      el('p', { class: 'ls-small eol-print-only' }, 'Each source’s link is on this page in the lab.')));
  const benchRows = Object.values(ENGINEER).flat().map(id => row(shortLabel(id), A(id)));
  const engineer = challengeDone ? el('article', { class: 'eol-ls eol-ls--engineer' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.company} · Engineer page`), el('h2', { class: 'ls-h2' }, `Engineer benches and the ${STORY.xl}`),
      el('p', { class: 'ls-small' }, lead ? `${STORY.challenge}: all six benches and the ${STORY.xl} done.` : `${STORY.challenge}: not yet (all six benches and the ${STORY.xl} earn it).`)),
    el('div', { class: 'eol-ls-grid' }, block('The six benches', benchRows),
      block(STORY.xl, [row('Given', given(`10S6P of the same cells; ${N(PACK.Wh)} Wh pack on the ${STORY.bike}; ${N(M_XL)} kg with rider`)), ...CHALLENGE_IDS.map(id => row(shortLabel(id), A(id)))])),
    el('section', { class: 'eol-ls-notes' }, written(P, 'ch-write')),
    el('div', { class: 'eol-notes' }, DISCLAIMERS.map(t => el('p', { class: 'ls-small' }, voice(t)))))
    : el('p', { class: 'ls-small eol-noprint' }, `The Engineer page appears here (and prints as a second page) once the Engineer challenge on the ${STORY.xl} is done.`);
  return el('div', null,
    el('div', { class: 'eol-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button(`Print the ${STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    sheet, engineer);
}

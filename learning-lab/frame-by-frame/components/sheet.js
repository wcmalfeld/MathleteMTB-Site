// Frame by Frame: the opening art and the Run Report (spec A9). One printable
// Letter page in black, filled only from the student's saved answers (nothing
// on it is recalculated; given values are labelled as given): the clip, the
// timing, the graphs, the braking, the arrows and the jump, the student's
// Jump Lab readings and five written answers, the sources (F1–F11) and the
// disclaimers. The print rules are in styles/frame-by-frame.css. The art is
// the lab's own line drawing (no photos).

import { el, button } from '../../lesson-kit/dom.js';
import { plot } from '../../lesson-kit/plot.js';
import { CREW, FICTION_NOTE, PHYSICS_NOTE, FILM_NOTE, REFS, F3_SOURCE, FPS, GATES, GATE_FRAMES, V_TOP, STOP, TAKEOFF, KNUCKLE, GROUND, N, REACT, CLIP02, CLIP03, FPS_SLOW } from '../logic/model.js';
import { WRITTEN, CHALLENGE_IDS } from '../logic/questions.js';
import { lineArt, motionPlots, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'fbf-open-fig' }, el('div', { class: 'fbf-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.park} · ${CREW.clip}`), el('span', null, `${FPS} fps · side on`)),
    lineArt(), el('figcaption', { class: 'ls-small' }, `${CREW.clip}: one run down ${CREW.park}’s intermediate jump line, drawn side on from the clip. The park, the rider and every number are fictional.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, art) => el('section', { class: 'fbf-rr-block' }, el('h3', { class: 'ls-h3' }, title), art || null,
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table fbf-table' }, el('tbody', null, rows))));

// The Engineer page (spec addendum 1, A9): a second Letter page, only once Clip 03 is done (its 8 parts and the note).
const engineerDone = P => CHALLENGE_IDS.every(id => P.done(id)) && !!String(P.written('ch-write') || '').trim();
function engineerSheet(P, lead) {
  const A = id => cell(saved(P, id));
  const note = id => el('div', { class: 'fbf-rr-note' }, el('p', { class: 'ls-small fbf-rr-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p fbf-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.')));
  return el('article', { class: 'fbf-rr fbf-rr--engineer' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.park} · ride-data analyst · Engineer level`), el('h2', { class: 'ls-h2' }, `${CREW.report}: Engineer page`),
      el('p', { class: 'ls-small' }, lead ? 'Unit 2 Challenge: all five Engineer benches and Clip 03.' : 'Clip 03 is done; the Unit 2 Challenge badge also needs all five Engineer benches.')),
    el('div', { class: 'fbf-rr-grid' },
      block('Measurement', [row('Gate speed, one frame either way', A('e-m-range')), row(`Spread at ${FPS_SLOW} fps`, A('e-m-spread30')), row('Acceleration from three frames', A('e-g-second-diff'))]),
      block('Stopping with a reaction', [row('Reaction time', given(`${N(REACT)} s, a classroom number for this lab`)), row(`From ${N(V_TOP)} m/s`, A('e-c-react')), row(`From ${N(2 * V_TOP)} m/s`, A('e-c-react2'))]),
      block('The touchdown', [row('Speed; angle below horizontal', A('e-v-touch')), row('Part into the landing slope', A('e-v-perp'))]),
      block('Clip 02', [row('Peak', given(`${CLIP02.peakFrames} frames after takeoff, ${CLIP02.deg}° lip`)), row('Takeoff speed', A('e-p-inv-v'))]),
      block('Clip 03, from the frames to the stop', [row('Lip', given(`${CLIP03.deg}°; frames ${CLIP03.frames.join(', ')}`)), row('Acceleration', A('ch-acc')), row('Takeoff speed', A('ch-takeoff')), row(el('span', null, 'v', el('sub', null, 'x'), ' (across)'), A('ch-vx')), row(el('span', null, 'v', el('sub', null, 'y'), ' (up)'), A('ch-vy')),
        row('Peak above the lip', A('ch-peak')), row('Touchdown, across', A('ch-land')), row('Touchdown speed', A('ch-touch-speed')), row('Reaction and braking', A('ch-stop'))])),
    el('section', { class: 'fbf-rr-notes' }, el('h3', { class: 'ls-h3' }, 'Engineer notes (your words)'), note('e-p-drag'), note('ch-write')),
    el('footer', { class: 'fbf-notes' }, [FICTION_NOTE, PHYSICS_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))));
}

export function runReport(ctx, cert, lead) {
  const P = ctx.progress, main = runReportMain(ctx, cert);
  if (!engineerDone(P)) return main;
  return el('div', { class: 'fbf-rr-pages' }, main, engineerSheet(P, !!lead));
}
function runReportMain(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id)), G = motionPlots(GROUND);
  const small = spec => { const n = plot({ ...spec, label: spec.label }).node; n.classList.add('fbf-rr-plot'); return n; };
  return el('article', { class: 'fbf-rr' },
    el('div', { class: 'fbf-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Unit 2 Report', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.park} · ride-data analyst`), el('h2', { class: 'ls-h2' }, `${CREW.report}: ${CREW.clip}`),
      el('p', { class: 'ls-small' }, cert ? `Unit 2 Final: ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'fbf-rr-clip' }, lineArt({ label: `${CREW.clip}, side on: the drop-in, the run-in with its gates, the tabletop and the run-out.` })),
    el('div', { class: 'fbf-rr-grid' },
      block('Timing', [row('Gates', given(`${N(GATES.d)} m apart, ${GATE_FRAMES} frames apart, ${FPS} fps`)), row('Frames → seconds', A('m-frames')), row('Gate speed', A('m-gate')), row('Velocity at frame 480', A('m-inst'))]),
      block('Graphs', [row('Run-in slope (x–t)', A('g-xt-slope')), row('Drop-in slope (v–t)', A('g-vt-slope')), row('Area to the lip', A('g-area-total'))],
        el('div', { class: 'fbf-rr-plots' }, small({ ...G.xt, label: 'x–t of the ground run' }), small({ ...G.vt, label: 'v–t of the ground run' }), small({ ...G.at, label: 'a–t of the ground run' }))),
      block('Braking', [row('Entry', given(`${N(V_TOP)} m/s at ${N(-STOP.a)} m/s²`)), row('Stopping distance', A('c-stop')), row('At double the speed', A('c-double')), row('g from the glove', A('c-glove-g'))]),
      block('Vectors', [row('Start to lip, straight line', A('v-sum-mag')), row('Its direction (below horizontal)', A('v-sum-angle')), row('Takeoff, across', A('v-take-x')), row('Takeoff, up', A('v-take-y'))]),
      block('The jump', [row('Takeoff', given(`${N(TAKEOFF.speed)} m/s at ${TAKEOFF.deg}°; knuckle ${N(KNUCKLE)} m`)), row('Airtime to lip height', A('p-airtime')), row('Peak above the lip', A('p-peak')), row('Range at lip height', A('p-range')), row('Touchdown, across', A('p-land-x'))])),
    el('section', { class: 'fbf-rr-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes (your words)'),
      ['m-write', 'g-write', 'c-write', 'v-write', 'p-write'].map(id => el('div', { class: 'fbf-rr-note' }, el('p', { class: 'ls-small fbf-rr-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p fbf-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'fbf-sources' }, el('h3', { class: 'ls-h3' }, 'Sources (F1–F11)'), el('ul', { class: 'ls-small' }, [...REFS.slice(0, 2).map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))), el('li', null, F3_SOURCE),
      ...REFS.slice(2, 6).map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u)))])),
    el('footer', { class: 'fbf-notes' }, [FICTION_NOTE, PHYSICS_NOTE, FILM_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))));
}

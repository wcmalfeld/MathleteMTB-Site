// Landing Zone: the opening art and the Line Sheet (spec A9). One printable
// Letter page in black, filled only from the student's saved answers
// (nothing on it is recalculated; given values are labelled as given): the
// jump, the trap, the lap's graphs, the two stages, the arrows, the landing
// zones, five written answers, the sources and disclaimers 1, 2 and 3. A
// second page, the Engineer page, holds the five benches, Test Run 7 and the
// Engineer note, printed only when there's Engineer work saved. The print
// rules are in styles/landing-zone.css. The art is the lab's own line
// drawing (no photos).

import { el, button } from '../../lesson-kit/dom.js';
import { CREW, SAFETY_NOTE, SPEED_NOTE, FICTION_NOTE, REFS, K_REFS, POLES, TRAP, RAMP, A_IN, A_RAMP, A_OUT, V_OUT, TH, DECK, SLOPE, DROP, RUN7, RUNS, N } from '../logic/model.js';
import { WRITTEN, ENGINEER, CHALLENGE_IDS, QUESTIONS } from '../logic/questions.js';
import { tabletopArt, voice } from './labs.js';

export function openingArt() {
  return el('figure', { class: 'lzn-open-fig' }, el('div', { class: 'lzn-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.park} · ${CREW.jump}`), el('span', null, 'test day · side on')),
    tabletopArt(), el('figcaption', { class: 'ls-small' }, `${CREW.jump}, side on and to scale, with its five start poles and the speed trap at the lip. The park, the crew, the skiers and every number are fictional.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'lzn-ls-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table lzn-table' }, el('tbody', null, rows))), extra || null);
const CORE_WRITTEN = ['t-write', 'g-write', 'c-write', 'v-write', 'z-write'];
const ENG_WRITTEN = ['e-z-model', 'ch-write'];
// A short label for an Engineer item: the first words of its prompt.
const shortLabel = id => { const p = String((QUESTIONS[id] || {}).prompt || id).replace(/\s*\(three significant figures\)$/, ''); return p.length > 70 ? p.slice(0, 67).replace(/\s+\S*$/, '') + '…' : p; };

export function lineSheet(ctx, cert, lead) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  const engIds = [...Object.values(ENGINEER).flat(), ...CHALLENGE_IDS], engDone = engIds.some(id => saved(P, id)) || ENG_WRITTEN.some(id => String(P.written(id) || '').trim());
  const sheet = el('article', { class: 'lzn-ls' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.park} · line analyst`), el('h2', { class: 'ls-h2' }, `${CREW.sheet}: ${CREW.jump}`),
      el('p', { class: 'ls-small' }, cert ? `Line Analyst: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('div', { class: 'lzn-ls-jump' }, tabletopArt({ label: `${CREW.jump}, side on and to scale: the five start poles, the inrun, the takeoff ramp with the speed trap, the deck, the knuckle, the landing slope and the flat bottom.` })),
    el('div', { class: 'lzn-notes lzn-ls-top-notes' }, [SAFETY_NOTE, SPEED_NOTE, FICTION_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))),
    el('div', { class: 'lzn-ls-grid' },
      block('The speed trap', [row('Given', given(`gates ${N(TRAP)} m apart, gate 2 at the lip; design run ${RUNS[25].trapT.toFixed(4)} s`)), row('Average across the trap', A('t-trap')), row('Speed at the lip', A('t-lip')),
        row('Inrun acceleration', A('t-acc-inrun')), row('Ramp acceleration', A('t-acc-ramp')), row('Uphill frame: velocity at the foot', A('t-frame-vel'))]),
      block('The lap’s graphs', [row('Tangent at 3.0 s', A('g-tangent')), row('Slower run-out: acceleration', A('g-vt-slope')), row('Slower run-out: distance (area)', A('g-area-runout')), row('Unknown start: distance up the inrun', A('g-area-start'))]),
      block('Two stages and the run-out', [row('Given', given(`inrun ${TH}° at ${N(A_IN)} m/s²; ramp ${N(RAMP)} m at −${N(A_RAMP)} m/s²; run-out −${N(A_OUT)} m/s²`)), row('15 m pole: speed at the foot', A('c-foot')), row('15 m pole: speed at the lip', A('c-lip')),
        row('Design run: stopping distance', A('c-stop')), row('Snowball off the deck: fall time', A('c-fall-t'))]),
      block('Arrows at the lip', [row('25 m pole to lip: size', A('v-sum-mag')), row('25 m pole to lip: direction', A('v-sum-angle')), row('Foot to lip: change in v_y', A('v-dvy')), row('Touchdown speed', A('v-touch')), row('Touchdown direction', A('v-touch-angle'))]),
      block('Landing zones', [row('Given', given(`deck ${N(DECK)} m; landing slope ${SLOPE}°, dropping ${N(DROP)} m; poles at ${POLES.join(', ')} m`)), row('15 m pole: peak above the lip', A('z-peak')), row('15 m pole: lands on the deck at', A('z-deck-x')),
        row('Design run: lands on the slope at', A('z-slope-x')), row('30 m pole: lands on the flat at', A('z-flat-x')), row('Poles that reach the slope', A('z-window'))])),
    el('section', { class: 'lzn-ls-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes (your words)'),
      CORE_WRITTEN.map(id => el('div', { class: 'lzn-ls-note' }, el('p', { class: 'ls-small lzn-ls-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p lzn-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'lzn-sources' }, el('h3', { class: 'ls-h3' }, 'Sources (F1–F17, careers)'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))));
  const benchRows = Object.entries(ENGINEER).map(([m, ids]) => ids.map(id => row(shortLabel(id), A(id)))).flat();
  const engineer = engDone ? el('article', { class: 'lzn-ls lzn-ls--engineer' },
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.park} · Engineer page`), el('h2', { class: 'ls-h2' }, `Engineer benches and ${CREW.run7}`),
      el('p', { class: 'ls-small' }, lead ? 'Lead Line Analyst: all five benches and Test Run 7 done.' : 'Lead Line Analyst: not yet (all five benches and Test Run 7 earn it).')),
    el('div', { class: 'lzn-ls-grid' },
      block('The five benches', benchRows),
      block(CREW.run7, [row('Given', given(`trap ${RUN7.trap.toFixed(4)} s; second timing pair ${N(RUN7.outSpeed)} m/s`)), ...CHALLENGE_IDS.map(id => row(shortLabel(id), A(id)))])),
    el('section', { class: 'lzn-ls-notes' }, el('h3', { class: 'ls-h3' }, 'Engineer notes (your words)'),
      ENG_WRITTEN.map(id => el('div', { class: 'lzn-ls-note' }, el('p', { class: 'ls-small lzn-ls-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p lzn-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('div', { class: 'lzn-notes' }, [SAFETY_NOTE, FICTION_NOTE].map(t => el('p', { class: 'ls-small' }, voice(t)))),
    el('section', { class: 'lzn-sources' }, el('h3', { class: 'ls-h3' }, 'Engineer sources'), el('ul', { class: 'ls-small' }, K_REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))))
    : el('p', { class: 'ls-small lzn-noprint' }, 'The Engineer page appears here (and prints as a second page) once you’ve saved any Engineer bench or Test Run 7 work.');
  return el('div', null,
    el('div', { class: 'lzn-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Line Sheet', () => window.print(), 'ls-btn--primary'))),
    sheet, engineer);
}

// Assist Mode: the opening art and the Assist Spec (spec A9). One printable
// Letter page in black, laid out as Torvane's spec sheet for the TR-1 and
// filled only from the student's saved answers (nothing on it is
// recalculated; given values are labelled as given): the question and the
// TR-1's numbers with disclaimers 1, 5, 6 and 7; the motor; the limits as
// spin rates; the Test Loop (best setup and time per loop against the rival,
// and the lab sheet the student filled for that round) with disclaimer 2; the
// climb with disclaimer 4; balance; spinning mass with disclaimer 8; the
// engineer's notes (the five written answers and the last mechanic's
// answer); the careers; and the sources. The print rules are in
// styles/assist-mode.css. The art is the lab's own line drawing (no photos,
// no logos, no brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { STORY, RIDE_NOTE, GEAR_NOTE, GRADE_NOTE, LAW_NOTE, LIMIT_NOTE, FICTION_NOTE, BENCH_NOTE, REFS, MAKER_REFS, CAREERS, LOOPS, LOOP_IDS, MASS, TMAX, PMAX, PRATED, SUPPORT, PEAK_RPM, CRANK, RING, C,
  runLoop, mmss } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, txt } from './labs.js';
import { loopBests, loopBestRuns, sheetKey, CELLS, CELL_HEAD, setupText } from './loop.js';

// The opening: the TR-1 side on, a line drawing with its parts named. No numbers a question asks for.
export function openingArt() {
  const Wd = 640, Ht = 300, rx = 170, fx = 470, wy = 210, R = 88;
  const parts = [[300, 236, 'mid-drive motor'], [352, 150, 'battery'], [404, 76, 'handlebar'], [110, 118, 'cassette'], [262, 286, 'crank and chainring']];
  return el('figure', { class: 'asm-open-fig' }, el('div', { class: 'asm-titleblock', 'aria-hidden': 'true' }, el('span', null, `${STORY.company} · ${STORY.bike}`), el('span', null, 'side view, not to scale')),
    svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw asm-draw--open', role: 'img', 'aria-label': `${STORY.Bike}, an electric mountain bike, side on: two large wheels, a frame with a motor at the cranks and a battery along the down tube, a cassette on the rear wheel and a handlebar at the front.` },
      svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
      ...[rx, fx].map(x => svg('g', null, svg('circle', { cx: x, cy: wy, r: R, class: 'asm-wheel' }), svg('circle', { cx: x, cy: wy, r: R - 10, class: 'asm-rim' }), svg('circle', { cx: x, cy: wy, r: 4, class: 'asm-hub' }))),
      svg('circle', { cx: rx, cy: wy, r: 24, class: 'asm-sprocket' }),
      svg('polyline', { points: `${rx},${wy} 300,${wy + 6} 262,110 ${rx},${wy}`, class: 'asm-frame' }), svg('polyline', { points: `262,110 404,98 300,${wy + 6}`, class: 'asm-frame' }),
      svg('line', { x1: 404, y1: 98, x2: fx, y2: wy, class: 'asm-frame' }), svg('line', { x1: 396, y1: 84, x2: 430, y2: 74, class: 'asm-frame' }), svg('line', { x1: 404, y1: 98, x2: 404, y2: 80, class: 'asm-frame' }),
      svg('line', { x1: 262, y1: 110, x2: 252, y2: 92, class: 'asm-frame' }), svg('line', { x1: 236, y1: 90, x2: 272, y2: 90, class: 'asm-frame' }),
      svg('rect', { x: 286, y: wy - 12, width: 32, height: 30, rx: 6, class: 'asm-motor' }),
      svg('rect', { x: 316, y: 149, width: 72, height: 16, rx: 5, class: 'asm-battery', transform: `rotate(${Math.atan2(98 - (wy + 6), 404 - 300) * 180 / Math.PI} 352 157)` }),   // along the down tube
      svg('circle', { cx: 300, cy: wy + 6, r: 30, class: 'asm-sprocket' }), svg('line', { x1: 300, y1: wy + 6, x2: 330, y2: wy + 44, class: 'asm-crank' }),
      svg('line', { x1: rx, y1: wy - 24, x2: 300, y2: wy - 24, class: 'asm-chain' }), svg('line', { x1: rx, y1: wy + 24, x2: 300, y2: wy + 36, class: 'asm-chain' }),
      ...parts.map(([x, y, t]) => txt(x, y, t))),
    el('figcaption', { class: 'ls-small' }, `${STORY.company}, ${STORY.lead} and ${STORY.bike} are fictional; the motor numbers, laws, parts and research are real and credited (sources at the end).`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'asm-sp-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table asm-table' }, el('tbody', null, rows))), extra || null);
const small = (...ts) => el('div', { class: 'asm-notes' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));

// The Test Loop: per loop, the best run against the rival, and the lab sheet filled for that round.
function loopBlock(P) {
  const B = loopBests(P), BR = loopBestRuns(P), rec = (c, k) => { const r = P.question(c, k); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : r && r.revealed ? { text: 'shown', right: false } : null; };
  const runs = LOOP_IDS.map(id => { const X = LOOPS[id], riv = runLoop(X, X.rival.ring, X.rival.cogs).total; return { id, X, riv, best: B[id], run: BR[id] }; });
  const done = runs.filter(r => r.best);
  const sheetFor = r => r.run && r.run.sheet ? el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table asm-table asm-sp-sheet' },
    el('caption', { class: 'ls-small' }, `${r.X.name}: your lab sheet for that round (${setupText(r.run.sheet)})`),
    el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Section'), CELLS.map(c => el('th', { scope: 'col' }, CELL_HEAD[c][0])))),
    el('tbody', null, r.X.sections.map((s, i) => el('tr', null, el('th', { scope: 'row' }, s[0]), CELLS.map(c => el('td', { class: 'ms-mono' }, cell(rec(c, sheetKey(r.id, r.run.sheet, i)))))))))) : null;
  return el('section', { class: 'asm-sp-block asm-sp-loop' }, el('h3', { class: 'ls-h3' }, 'The Test Loop'),
    el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table asm-table' },
      el('thead', null, el('tr', null, ['Loop', 'Your best setup', 'Your best time', 'The rival'].map(h => el('th', { scope: 'col' }, h)))),
      el('tbody', null, runs.map(r => el('tr', null, el('th', { scope: 'row' }, r.X.name), el('td', { class: 'ms-mono' }, r.run ? setupText(r.run) : el('span', { class: 'ls-small' }, 'not run yet')),
        el('td', { class: 'ms-mono' }, r.best ? mmss(r.best) : '—'), el('td', { class: 'ms-mono' }, `${r.X.rival.name}: ${mmss(r.riv)} (given)`)))))),
    done.length ? sheetFor(done.reduce((a, b) => (b.run && b.run.sheet && (!a.run || !a.run.sheet || b.best - b.riv < a.best - a.riv) ? b : a))) : el('p', { class: 'ls-small' }, 'Finish a Test Loop round and your lab sheet appears here.'),
    small(GEAR_NOTE));
}

export function assistSpec(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  return el('article', { class: 'asm-sp' },
    el('div', { class: 'asm-noprint' }, el('p', { class: 'ls-p' }, `One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white for ${STORY.first}’s file.`),
      el('div', { class: 'ls-actions' }, button(`Print the ${STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.company} · test engineer`), el('h2', { class: 'ls-h2' }, `${STORY.report}: what does the motor really add, and where are the limits?`),
      el('p', { class: 'ls-small' }, cert ? `Assist Engineer: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'asm-sp-question' },
      el('p', { class: 'ls-p' }, voice(`${STORY.first} asked: the motor's data sheet and the law, as physics. ${STORY.Bike} and rider: ${MASS} kg (model). Crank ${Math.round(CRANK * 1000)} mm, ${RING} T ring, a 10–50 cassette, a 29 × 2.3 tire ${C} m around.`)),
      el('p', { class: 'ls-small ms-mono' }, voice(`Motor (data sheet): ${TMAX} N·m maximum · ${PMAX} W maximum, at ${PEAK_RPM} rpm · ${PRATED} W rated · ${Math.round(SUPPORT * 100)}% support. EU: assistance off before 25 km/h. US: under 750 W and 20 mph.`)),
      small(RIDE_NOTE, LAW_NOTE, LIMIT_NOTE, FICTION_NOTE)),
    el('div', { class: 'asm-sp-grid' },
      block('The motor', [row(`Torque at ${PMAX} W, ${PEAK_RPM} rpm`, A('tl-motor-t')), row(`Torque at the rated ${PRATED} W`, A('tl-rated-t')), row('Rider + motor at 60 rpm, crank torque', A('tl-assist'))]),
      block('The limits as spin rates', [row('25 km/h: wheel ω', A('sr-cut-omega')), row('… in rpm', A('sr-cut-rpm')), row('20 mph in m/s', A('sr-us')), row('Cadence at 25 km/h in 32 × 14', A('sr-gear-cad'))]),
      block('The climb', [row('Gravity’s pull on a 25% grade', A('tl-grade')), row('The cog that turns on the 25% pitch', A('tl-cog'))], small(GRADE_NOTE))),
    loopBlock(P),
    el('div', { class: 'asm-sp-grid' },
      block('Balance', [row('Front load: rider and frame', A('tp-front')), row('Front load: the TR-1', A('tp-ebike-front')), row('Front lifts: rider and frame (%)', A('tp-climb')), row('Front lifts: the TR-1 (%)', A('tp-climb-e')),
        row('Pitch-over, flat (g)', A('tp-flat-po')), row('… down 35% (g)', A('tp-slope')), row('… down 50% (g)', A('tp-slope-50')), row('… the TR-1, flat (g)', A('tp-ebike-po'))]),
      block('Spinning mass', [row('Rear wheel spin energy at 5 m/s', A('sm-ke-rot')), row('Front wheel spin energy', A('sm-ke-front')), row('Both wheels’ share of the bike’s 1250 J (%)', A('sm-share')), row('Rear wheel', given('2 kg, 0.30 m, 0.12 kg·m² (F3)'))], small(BENCH_NOTE))),
    el('section', { class: 'asm-sp-notes' }, el('h3', { class: 'ls-h3' }, 'The engineer’s notes (your words)'),
      [...Object.keys(WRITTEN).map(id => [WRITTEN[id].label, P.written(id)]), ['The mechanic’s question (your last Test Loop round)', P.written('tl-mech')]].map(([label, text]) =>
        el('div', { class: 'asm-sp-note' }, el('p', { class: 'ls-small asm-sp-note-h' }, label), el('p', { class: 'ls-p asm-written' }, text || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'asm-careers asm-sp-careers' }, el('h3', { class: 'ls-h3' }, 'Who does this for a living'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, q, u]) => el('li', null, el('b', null, t), ': ', q, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(O*NET)'))))),
    el('section', { class: 'asm-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))), MAKER_REFS.map(t => el('li', null, t)))));
}

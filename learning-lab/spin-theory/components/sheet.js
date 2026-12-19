// Spin Theory: the opening art and the Unit 7 Report (spec A9). One printable
// Letter page in black, filled only from the student's saved answers (nothing
// on it is recalculated; given values are labelled as given): the question,
// the spin, the Lift Room (with the student's Drive Sheet), balance, the Spin
// Lab, the five written answers, careers, the sources (F1–F17) and the
// disclaimers. The print rules are in styles/spin-theory.css. The art is the
// lab's own line drawing (no photos, no brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { CREW, PARK_NOTE, COACH_NOTE, LIFT_NOTE, SKI_NOTE, STUDY_NOTE, FICTION_NOTE, STANCE_NOTE, CAREERS, REFS, M, D_BW, V, RATIO, driveName, N } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, sideSkier, driveChain } from './labs.js';
import { savedSheets } from './drive.js';

export function openingArt() {
  const W = 760, Hh = 290, lip = [250, 205], gy = 255;
  // Six frames of the 1080 (every 216°), upright about the vertical axis, along a simplified arc from the lip to the landing.
  const frames = [0, 1, 2, 3, 4, 5].map(i => { const t = i / 5, x = lip[0] + 55 + t * 370, y = lip[1] - 12 - 80 * 4 * t * (1 - t) + 30 * t; return sideSkier(x, y, 216 * i, 44, i === 5 ? 'spt-plan--last' : 'spt-plan--ghost'); });
  return el('figure', { class: 'spt-open-fig' }, el('div', { class: 'spt-titleblock', 'aria-hidden': 'true' }, el('span', null, `${CREW.park} · ${CREW.kicker}`), el('span', null, 'one spin · one lift')),
    svg('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'spt-draw spt-draw--open', role: 'img', 'aria-label': 'The big-air kicker, side on, with the test skier spinning upright through the air above it, turning about the vertical axis. No dimensions: a drawing, not a design.' },
      svg('rect', { x: 0, y: 0, width: W, height: Hh, class: 'spt-bg' }),
      svg('polygon', { points: `0,${Hh} 0,${gy} ${lip[0] - 120},${gy} ${lip[0]},${lip[1]} ${lip[0] + 20},${Hh}`, class: 'spt-snow' }), svg('polygon', { points: `${W - 170},${Hh} ${W - 160},${lip[1] + 15} ${W},${Hh - 15} ${W},${Hh}`, class: 'spt-snow' }),
      svg('text', { x: lip[0] - 40, y: Hh - 10, class: 'spt-svg-small' }, 'kicker'), svg('text', { x: W - 90, y: Hh - 24, class: 'spt-svg-small' }, 'landing'), ...frames),
    driveChain(RATIO, { label: 'The Park Chair’s drive station, the Lift Room: the motor, a gearbox, the bullwheel and the rope.' }),
    el('figcaption', { class: 'ls-small' }, `${CREW.kicker[0].toUpperCase() + CREW.kicker.slice(1)}, side on, and the test skier’s spin; below, the Park Chair’s drive station. The park, the crew, the skier, the lift and every number are fictional.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
const cell = v => (v ? el('span', null, voice(String(v.text)), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const given = t => el('span', null, voice(t), el('span', { class: 'ls-small' }, ' (given)'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const small = t => el('p', { class: 'ls-small spt-ss-note' }, voice(t));
const block = (title, rows, ...extra) => el('section', { class: 'spt-ss-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table spt-table' }, el('tbody', null, rows))), ...extra);
const typed = r => (r && (r.correct || r.revealed || r.attempts) ? `${r.answer || '—'}${r.revealed && !r.correct ? ' (shown)' : r.correct ? '' : ' (not yet right)'}` : '—');

export function spinSheet(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id)), sheets = savedSheets(P), last = sheets[sheets.length - 1];
  return el('article', { class: 'spt-ss' },
    el('div', { class: 'spt-noprint' }, el('p', { class: 'ls-p' }, 'One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.'),
      el('div', { class: 'ls-actions' }, button('Print the Unit 7 Report', () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${CREW.park} · spin analyst`), el('h2', { class: 'ls-h2' }, `${CREW.sheet}: a 1080 and the lift that carried the skier up`),
      el('p', { class: 'ls-small' }, cert ? `Unit 7 Final: ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.'),
      el('p', { class: 'ls-small spt-ss-q' }, voice(`${CREW.first}’s question: a skier gets about two seconds in the air. How fast do they have to turn to finish a 1080? Why do they spin faster when they pull their arms in, and slower with skis on? And what does all that turning have in common with the chairlift that carried them up?`))),
    el('div', { class: 'spt-ss-top-notes' }, [PARK_NOTE, COACH_NOTE, FICTION_NOTE].map(small)),
    el('div', { class: 'spt-ss-grid' },
      block('The spin', [row('A 1080, in turns', A('sc-revs')), row('… in radians', A('sc-rad')), row('Average rate (2.0 s)', A('sc-rate')), row('… in rad/s', A('sc-rad-s')), row('… in rpm', A('sc-rpm')), row('A 1440 in 2.58 s (research)', A('sc-1440'))], small(STUDY_NOTE)),
      block('The Lift Room', [row('Bullwheel', given(`${N(D_BW)} m across, rope ${N(V)} m/s, ${RATIO} : 1 at 95%`)), row('Bullwheel ω', A('sc-bull-omega')), row('… in rpm', A('sc-bull-rpm')), row('Start-up α', A('sc-alpha')), row('Rope pull difference', A('ld-pull')), row('Bullwheel torque', A('ld-bw-torque')),
        row('Motor rpm', A('ld-motor-rpm')), row('Motor torque', A('ld-motor-t')), row('Motor power', A('ld-motor-p')), row('60 : 1: motor torque', A('ld-60')), row('60 : 1: motor rpm', A('ld-60-rpm'))],
        last ? el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table spt-table spt-ss-drive' }, el('caption', { class: 'ls-small' }, voice(`Your Drive Sheet: ${N(last.v)} m/s, ${Math.round(last.P / 1000)} kW (given)`)),
          el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Drive'), el('th', { scope: 'col' }, 'Motor rpm'), el('th', { scope: 'col' }, 'Motor torque'))),
          el('tbody', null, last.rows.map(r => el('tr', null, el('th', { scope: 'row' }, driveName(r.n)), el('td', { class: 'ms-mono' }, voice(typed(r.rpm))), el('td', { class: 'ms-mono' }, voice(typed(r.torque)))))))) : small('No Drive Sheet filled in yet.'),
        small(LIFT_NOTE)),
      block('Balance', [row('Bullwheel drive torque (165 / 125 kN)', A('bl-drive')), row('Frame force', A('bl-frame')), row('Test skier', given(`${M} kg with skis and boots`)), row('Front contact', A('bl-front')), row('Tail contact', A('bl-tail')),
        row('Tip-forward limit, flat', A('bl-po-flat')), row('… facing down 20°', A('bl-po-20')), row('… facing down 30°', A('bl-po-30'))], small(STANCE_NOTE)),
      block('Rotational Inertia and Angular Momentum', [row('One ski about its middle', A('in-rod')), row('… about the spin axis', A('in-par')), row('Skier with skis, arms in', A('in-pair')), row('Pull-in: new rate', A('in-pull')), row('Same L, no skis', A('in-noski')),
        row('Spin energy, arms wide', A('in-ke-wide')), row('… arms in', A('in-ke-in')), row('Aerialist’s tuck: flip rate', A('in-flip'))], small(SKI_NOTE), small(STUDY_NOTE))),
    el('section', { class: 'spt-ss-notes' }, el('h3', { class: 'ls-h3' }, 'The analyst’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'spt-ss-note-item' }, el('p', { class: 'ls-small spt-ss-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p spt-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'spt-ss-careers' }, el('h3', { class: 'ls-h3' }, 'Careers that use this'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, d]) => el('li', null, el('b', null, t + ': '), d)))),
    el('section', { class: 'spt-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))))));
}

// Good Vibrations: the opening art and the Test Sheet (spec A9). One printable
// Letter page in black, laid out as the test team's sheet and filled only from
// the student's saved answers (nothing on it is recalculated; given values are
// labelled as given): the bike and the question; the fork; the bumps; the
// wheel; the sound; the technician's notes (the four written answers); the
// careers; and the sources. All five disclaimers and the truing caution are
// on it. The print rules are in styles/good-vibrations.css. The art is the
// lab's own line drawing (no photos, no logos, no brands).

import { el, svg, button } from '../../lesson-kit/dom.js';
import { STORY, SETUP_NOTE, MECHANIC_NOTE, RIDING_NOTE, SOUND_NOTE, TEAM_NOTE, TRUING_NOTE, REFS, MAKER_REFS, CAREERS, M_FRONT, K_FORK, TRAVEL_MM, X_BOUNCE, KEEP, D_BUMP,
  L_SPOKE, T_SPOKE, MU_SPOKE, CIRC, V_COAST, V_FAST } from '../logic/model.js';
import { WRITTEN } from '../logic/questions.js';
import { voice, txt, forkArt } from './labs.js';

// The opening: the test bench side on. A fork on a stand, a wheel over a row of bumps, a spoke, and sound rings
// from a hub. No numbers, no brands.
export function openingArt() {
  const Wd = 640, Ht = 240;
  return el('figure', { class: 'gv-open-fig' },
    svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw gv-draw--open', role: 'img', 'aria-label': 'The test bench: on the left, the front of a bike on a stand, a block on a coil spring, with wavy lines showing it bouncing. In the middle, a wheel rolling over a row of evenly spaced bumps. On the right, a hub with rings of sound spreading out from it.' },
      svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gv-bg' }),
      svg('g', { transform: 'translate(10 20)' }, forkArt()),
      svg('line', { x1: 240, y1: 200, x2: 440, y2: 200, class: 'gv-axis' }),
      ...[260, 310, 360, 410].map(x => svg('path', { d: `M ${x - 14} 200 Q ${x} 184 ${x + 14} 200`, class: 'gv-bump' })),
      svg('circle', { cx: 330, cy: 160, r: 40, class: 'gv-wheel' }), svg('circle', { cx: 330, cy: 160, r: 4, class: 'gv-hub' }),
      ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return svg('line', { x1: 330, y1: 160, x2: 330 + 38 * Math.cos(a), y2: 160 + 38 * Math.sin(a), class: 'gv-spoke-thin' }); }),
      svg('circle', { cx: 540, cy: 120, r: 18, class: 'gv-hubshell' }),
      ...[34, 54, 74, 94].map(r => svg('circle', { cx: 540, cy: 120, r, class: 'gv-front' })),
      txt(120, 232, 'the fork', 'gv-svg-small gv-mid'), txt(340, 232, 'the bumps and the spokes', 'gv-svg-small gv-mid'), txt(540, 232, 'the sound', 'gv-svg-small gv-mid')),
    el('figcaption', { class: 'ls-small' }, `${STORY.team}, ${STORY.engineer} and ${STORY.rider} are fictional. The physics sources are credited at the end.`));
}

const saved = (P, id) => { const r = P.question(id); return r && (r.correct || r.attempts) ? { text: r.answer, right: !!r.correct } : null; };
// Display only: long digit runs grouped in threes (12500 → 12,500); the saved answer itself is unchanged.
const groupDigits = t => t.replace(/(^|[^\d.,])(\d{5,})(?!\d)/g, (m, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
const cell = v => (v ? el('span', null, voice(groupDigits(String(v.text))), v.right ? '' : el('span', { class: 'ls-small' }, ' (not yet right)')) : el('span', { class: 'ls-small' }, 'not answered yet'));
const row = (label, value) => el('tr', null, el('th', { scope: 'row' }, voice(label)), el('td', { class: 'ms-mono' }, value));
const block = (title, rows, extra) => el('section', { class: 'gv-sp-block' }, el('h3', { class: 'ls-h3' }, title),
  el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table gv-table' }, el('tbody', null, rows))), extra || null);
const small = (...ts) => el('div', { class: 'gv-notes' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));

export const SHEET_IDS = ['bn-sag-mm', 'bn-sag-pct', 'bn-period', 'bn-freq', 'bn-heavier', 'bn-energy', 'bn-vmax', 'bm-energy-left', 'bm-amp-left', 'bm-drive', 'bm-res-speed', 'bm-res-stiffer',
  'sw-string-v', 'sw-f1', 'sw-tight', 'fh-clicks', 'fh-faster', 'fh-db-two', 'fh-db-ten', 'fh-dop-app', 'fh-dop-rec'];

export function testSheet(ctx, cert) {
  const P = ctx.progress, A = id => cell(saved(P, id));
  return el('article', { class: 'gv-sp' },
    el('div', { class: 'gv-noprint' }, el('p', { class: 'ls-p' }, `One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white for ${STORY.first}’s test file.`),
      el('div', { class: 'ls-actions' }, button(`Print the ${STORY.report}`, () => window.print(), 'ls-btn--primary'))),
    el('header', null, el('p', { class: 'ls-kicker' }, `${STORY.team} · ride test`), el('h2', { class: 'ls-h2' }, `${STORY.report}: the test bike’s vibrations`),
      el('p', { class: 'ls-small' }, cert ? `${STORY.final}: final ${cert.right} of ${cert.total}, round ${cert.round}.` : 'Draft: the final isn’t passed yet.')),
    el('section', { class: 'gv-sp-question' },
      el('p', { class: 'ls-p' }, voice(`${STORY.first} asked: how far does the fork sink and how fast does it bounce, why does one speed over the bumps feel awful, why does a spoke ring, and what does the freehub’s buzz do as ${STORY.rider} rides past?`)),
      el('p', { class: 'ls-small ms-mono' }, voice(`Front ${M_FRONT} kg on ${K_FORK.toLocaleString('en-US')} N/m · travel ${TRAVEL_MM} mm · a ${X_BOUNCE * 1000} mm bounce · damper keeps ${Math.round(KEEP * 100)}% a cycle · bumps ${D_BUMP.toFixed(1)} m apart · spoke ${L_SPOKE} m, ${T_SPOKE.toLocaleString('en-US')} N, ${MU_SPOKE.toFixed(4)} kg/m · wheel ${CIRC.toFixed(2)} m around · coasting ${V_COAST.toFixed(1)} and ${V_FAST} m/s (model values).`)),
      small(SETUP_NOTE, TEAM_NOTE)),
    el('div', { class: 'gv-sp-grid' },
      block('The fork', [row('Sag at rest, in mm', A('bn-sag-mm')), row('Sag, as a % of the travel', A('bn-sag-pct')), row('Period', A('bn-period')), row('Frequency', A('bn-freq')), row('Period with a 60 kg front', A('bn-heavier')), row('A 30 mm bounce: energy', A('bn-energy')), row('… top speed', A('bn-vmax'))], small(SETUP_NOTE, MECHANIC_NOTE)),
      block('The bumps', [row('Energy left after two cycles', A('bm-energy-left')), row('Amplitude left, in mm', A('bm-amp-left')), row('Driving frequency at 4.0 m/s', A('bm-drive')), row('Resonance speed', A('bm-res-speed')), row('… with a 15,000 N/m spring', A('bm-res-stiffer'))], small(RIDING_NOTE))),
    el('div', { class: 'gv-sp-grid' },
      block('The wheel', [row('Wave speed on the spoke', A('sw-string-v')), row('Its first note, f₁', A('sw-f1')), row('Four times as tight: f₁', A('sw-tight'))], small(TRUING_NOTE)),
      block('The sound', [row('Clicks at 5 m/s, 54 points', A('fh-clicks')), row('… at 10 m/s', A('fh-faster')), row('Two hubs, in dB', A('fh-db-two')), row('Ten hubs, in dB', A('fh-db-ten')), row('Heard as Teo comes', A('fh-dop-app')), row('… as he goes', A('fh-dop-rec'))], small(SOUND_NOTE))),
    el('section', { class: 'gv-sp-notes' }, el('h3', { class: 'ls-h3' }, 'The technician’s notes (your words)'),
      Object.keys(WRITTEN).map(id => el('div', { class: 'gv-sp-note' }, el('p', { class: 'ls-small gv-sp-note-h' }, WRITTEN[id].label), el('p', { class: 'ls-p gv-written' }, P.written(id) || el('span', { class: 'ls-small' }, 'Not written yet.'))))),
    el('section', { class: 'gv-careers gv-sp-careers' }, el('h3', { class: 'ls-h3' }, 'Who does this for a living'), el('ul', { class: 'ls-small' }, CAREERS.map(([t, q, u]) => el('li', null, el('b', null, t), ': ', q, ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, '(O*NET)'))))),
    el('section', { class: 'gv-sources' }, el('h3', { class: 'ls-h3' }, 'Sources'), el('ul', { class: 'ls-small' }, REFS.map(([t, u]) => el('li', null, t, ': ', el('a', { href: u, rel: 'noopener', target: '_blank' }, u))), MAKER_REFS.map(t => el('li', null, t)))));
}

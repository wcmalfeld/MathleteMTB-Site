// Assist Mode: the Test Loop (Lesson 3; spec A6, B3). Gear Ratio Lab's round,
// ported: the same phases (Spec → Plan → Lab → Race → Tune, then Results), the
// loop board with profile sketches, the setup editor (a chainring and one cog
// per section), "Run the numbers", the race against a named rival (two dots and
// a ghost of the best run on the profile, 5 s per shift), "Make one change"
// with a prediction, the mechanic's written question with its four-part
// rubric, the round score and medal, ranks and past rounds. What changed: SI
// units (km/h and mph accepted), F7's rings, F8's cogs and the 29er only; the
// torque the rider and motor can give, with the legal cut-off, decides whether
// a gear turns (logic/model.js runSection) instead of a "push limit"; three new
// loops; Gear Ratio Lab's "math class" picker is dropped (Lesson 1 teaches its
// one on-topic task). Every number comes from the model.
//
// Grading: the run-the-numbers cells are graded with the kit's checkers and
// recorded through the lab's progress as loop-ratio, loop-dev, loop-speed and
// loop-time (±1%), keyed by loop, setup and section, so a new setup counts as
// new questions; loop-predict (±5%) is keyed by the setup and the change. A
// row's speed, time, motor and turn/walk results are shown only after every
// cell in that row has been checked (B3). The round itself (phase, setups,
// prediction, rubric) is kept with getData / setData; finishing a round sets
// "loopDone", which Lesson 3's badge needs (A9). Past rounds and best times
// stay on this device (the lab's progress). The race animates over about 6 s,
// and shows the final positions at once under reduced motion.

import { el, svg, put, button, reducedMotion, id as uidOf } from '../../lesson-kit/dom.js';
import { checkQuantity, windowOf } from '../../lesson-kit/quantity.js';
import { LOOPS, LOOP_IDS, RINGS, CASS, C, RW, EU, WALK, SHIFT, STORY, GEAR_NOTE, PEDAL_NOTE, GRADE_NOTE, LAW_NOTE, LIMIT_NOTE, BENCH_NOTE,
  runLoop, runSection, timeline, positionAt, profile, changeCount, scoreRound, RANKS, rankOf, mmss, kmh, N, N1, Q } from '../logic/model.js';
import { loopCells, mechanicQuestions, say, FEEDBACK } from '../logic/questions.js';
import { voice, notes, modelLine, arrow, txt, live, description } from './labs.js';

const PHASES = [['spec', 'Spec', 'Pick a loop'], ['plan', 'Plan', 'Choose your gears'], ['lab', 'Lab', 'Run the numbers'], ['race', 'Race', 'Take on the rival'], ['tune', 'Tune', 'One change, one prediction']];
const CELLS = ['loop-ratio', 'loop-dev', 'loop-speed', 'loop-time'];
const CELL_HEAD = { 'loop-ratio': ['Ratio', 'ring ÷ cog'], 'loop-dev': ['Distance per crank turn', '2.326 m × ratio'], 'loop-speed': ['Speed', 'distance per turn × cadence ÷ 60'], 'loop-time': ['Section time', 'length ÷ speed (1.3 m/s if you walk)'] };
const RUBRIC = ['Uses numbers', 'Explains the trade-off', 'Answers the question asked', 'Clear conclusion'];
const FRESH = { phase: 'spec', loop: null, setup: null, locked: null, tune: null, tuned: null, pred: '', raced: false, q: 0, rubric: [0, 0, 0, 0], answer: '', result: null, shown: false };
const setupText = s => `${s.ring} T × ${s.cogs.join('/')}`;
const setupKey = s => `${s.ring}x${s.cogs.join('-')}`;
const gradeWord = g => (g > 0 ? `+${g}%` : g < 0 ? `−${-g}%` : '0%');

// ---------------------------------------------------------------- state
const getS = P => ({ ...FRESH, ...(P.getData('loop', null) || {}) });
const putS = (P, S) => P.setData('loop', S);
const hist = P => P.getData('loopHistory', []);
const bests = P => P.getData('loopBest', {});
export const loopDone = P => !!P.getData('loopDone', false);
export const loopBests = P => bests(P);
export const loopHistory = P => hist(P);
// The run each best came from (for the Assist Spec): { [loopId]: { ring, cogs, total, sheet } }; sheet is the round's locked setup, whose lab sheet was filled in.
export const loopBestRuns = P => P.getData('loopBestRun', {});
export const rankNow = P => rankOf(hist(P).reduce((a, h) => a + h.score, 0));

// ---------------------------------------------------------------- checking a cell
const plain = raw => { const t = String(raw || '').trim().replace('−', '-').replace(/,/g, ''); return t === '' ? null : /^[-+]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : NaN; };
function checkCell(spec, raw) {
  if (spec.type === 'quantity') {
    // A time may also be typed as m:ss.
    const ms = /^\s*(\d+):([0-5]\d)(\.\d+)?\s*$/.exec(String(raw || ''));
    return checkQuantity(spec, ms ? `${Number(ms[1]) * 60 + Number(ms[2] + (ms[3] || ''))} s` : raw);
  }
  const x = plain(raw);
  if (x === null) return { correct: false, code: 'empty', message: 'Type an answer first.' };
  if (!isFinite(x)) return { correct: false, code: 'unreadable', message: 'Type a number, like 1.52.' };
  if (Math.abs(x - spec.answer) <= spec.tolerance + 1e-12) return { correct: true, code: 'correct' };
  for (const t of spec.traps || []) if (Math.abs(x - t.value) <= windowOf(t.value)) return { correct: false, code: t.code, message: t.message || FEEDBACK[t.code] || null };
  return { correct: false, code: 'wrong', message: null };
}
const COUNTS = ['empty', 'unreadable', 'no-unit'];   // not counted as an attempt (the kit's rule for quantities)

// ---------------------------------------------------------------- drawings
// A loop's profile: distance across, height up (from each section's length and grade). Dots for the race.
function profileSvg(L, o = {}) {
  const Wd = o.w || 760, Ht = o.h || 220, pl = 16, pr = 16, pt = o.small ? 8 : 44, pb = o.small ? 8 : 40, pts = profile(L);
  const d = pts[pts.length - 1][0], lo = Math.min(...pts.map(p => p[1])), hi = Math.max(...pts.map(p => p[1])), span = Math.max(hi - lo, 60);
  const sx = v => pl + v / d * (Wd - pl - pr), sy = v => pt + (1 - (v - lo) / span) * (Ht - pt - pb);
  const line = pts.map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ');
  const at = dist => { let k = 1; while (k < pts.length - 1 && dist > pts[k][0]) k++; const a = pts[k - 1], b = pts[k], f = (dist - a[0]) / ((b[0] - a[0]) || 1); return [sx(dist), sy(a[1] + (b[1] - a[1]) * f) - 9]; };
  const dot = (dist, cls, label) => { if (dist === null || dist === undefined) return null; const [x, y] = at(dist); return svg('g', { class: 'asm-racer ' + cls }, svg('circle', { cx: x, cy: y, r: 8 }), label ? txt(Math.min(x - 4, Wd - pr - 30), y - 12, label, 'asm-svg-label') : null); };
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw asm-draw--profile' + (o.small ? ' asm-draw--spark' : ''), role: 'img', 'aria-label': o.label || `The profile of ${L.name}: ${L.sections.map(s => `${s.name} ${gradeWord(s[2])}`).join(', ')}.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    svg('polygon', { points: `${sx(0)},${Ht - pb} ${line} ${sx(d)},${Ht - pb}`, class: 'asm-hill' }), svg('polyline', { points: line, class: 'asm-trail' }),
    ...(o.small ? [] : pts.slice(1, -1).map(p => svg('line', { x1: sx(p[0]), x2: sx(p[0]), y1: pt, y2: Ht - pb, class: 'asm-grid' }))),
    ...(o.small ? [] : L.sections.map((s, i) => txt((sx(pts[i][0]) + sx(pts[i + 1][0])) / 2, Ht - 12, `${i + 1}`, 'asm-svg-small asm-mid'))),
    dot(o.ghost, 'asm-racer--ghost', o.ghost !== undefined && o.ghost !== null ? 'best' : null), dot(o.rival, 'asm-racer--rival', o.rival !== undefined ? 'R' : null), dot(o.you, 'asm-racer--you', o.you !== undefined ? 'you' : null),
    o.clock !== undefined ? txt(pl, 20, mmss(o.clock), 'asm-svg-label') : null);
}
// One section's torque needed vs available (unnumbered bars), and the motor and turn/walk words.
function sectionVerdict(row) {
  const top = Math.max(row.need, row.avail) * 1.1 || 1, k = 150 / top, over = !row.turns;
  return el('div', { class: 'asm-verdict' },
    svg('svg', { viewBox: '0 0 200 70', class: 'asm-draw asm-draw--bars', role: 'img', 'aria-label': `Torque needed is ${over ? 'more than' : 'within'} the torque available.` },
      svg('rect', { x: 0, y: 0, width: 200, height: 70, class: 'asm-bg' }),
      txt(4, 14, 'needed'), svg('rect', { x: 50, y: 4, width: Math.max(1, row.need * k), height: 14, class: 'asm-bar' + (over ? ' asm-bar--over' : '') }),
      txt(4, 40, 'available'), svg('rect', { x: 50, y: 30, width: Math.max(1, row.avail * k), height: 14, class: 'asm-bar asm-bar--avail' }),
      svg('line', { x1: 50 + row.avail * k, y1: 0, x2: 50 + row.avail * k, y2: 50, class: 'asm-limit' }), txt(4, 64, over ? '✕ too hard: the rider walks' : '✓ the gear turns', 'asm-svg-small' + (over ? ' asm-warn' : ''))),
    el('p', { class: 'ls-small asm-words' }, el('span', { class: 'asm-chip ' + (row.motorOn ? 'is-on' : 'is-off') }, row.motorOn ? '⚡ motor on' : '⊘ motor off'), ' ',
      el('span', { class: 'asm-chip ' + (row.turns ? 'is-on' : 'is-off') }, row.turns ? '✓ turns' : '🚶 walk')));
}
// A drivetrain preview: ring and cog to scale with their teeth counts (no other numbers).
function previewSvg(ring, cog) {
  const k = 1.6, rR = ring * k, rC = cog * k, cx1 = 90, cx2 = 260, cy = 90;
  return svg('svg', { viewBox: '0 0 360 180', class: 'asm-draw asm-draw--small', role: 'img', 'aria-label': `A ${ring} T chainring driving a ${cog} T cog.` },
    svg('rect', { x: 0, y: 0, width: 360, height: 180, class: 'asm-bg' }),
    svg('line', { x1: cx1, y1: cy - rR, x2: cx2, y2: cy - rC, class: 'asm-chain' }), svg('line', { x1: cx1, y1: cy + rR, x2: cx2, y2: cy + rC, class: 'asm-chain' }),
    svg('circle', { cx: cx1, cy, r: rR, class: 'asm-sprocket' }), svg('circle', { cx: cx2, cy, r: rC, class: 'asm-sprocket' }),
    txt(cx1 - 30, 172, `${ring} T ring`), txt(cx2 - 24, 172, `${cog} T cog`));
}

// ---------------------------------------------------------------- the Test Loop
export function testLoop(ctx) {
  const P = ctx.progress, root = el('div', { class: 'asm-loop' }), msg = live();
  let S = getS(P), raf = 0, focusId = null;
  const save = () => putS(P, S);
  const L = () => LOOPS[S.loop];
  const go = phase => { S.phase = phase; save(); draw(); const h = root.querySelector('h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); } };

  // ---- the head: rank, phases, work order
  function head() {
    const r = rankNow(P), cur = PHASES.findIndex(p => p[0] === S.phase), B = bests(P);
    return el('div', { class: 'asm-loop-head' },
      el('div', { class: 'asm-rank' }, el('b', null, r.rank.name), el('span', { class: 'ms-mono' }, ` ${r.points} pts`), r.next ? el('span', { class: 'ls-small' }, ` · ${r.next.at - r.points} to ${r.next.name}`) : null,
        el('div', { class: 'asm-meter', role: 'progressbar', 'aria-label': 'Progress to the next rank', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(r.pct * 100)) }, el('i', { style: `width:${Math.round(r.pct * 100)}%` }))),
      el('ol', { class: 'asm-phases', 'aria-label': 'Round phases' }, PHASES.map(([id, t, d], k) => el('li', { class: k === cur ? 'is-on' : k < cur || S.phase === 'results' ? 'is-done' : '', ...(k === cur ? { 'aria-current': 'step' } : {}) },
        el('span', { class: 'asm-phase-n', 'aria-hidden': 'true' }, k < cur || S.phase === 'results' ? '✓' : String(k + 1)), el('span', null, el('b', null, t), el('span', { class: 'ls-small' }, ' ' + d))))),
      S.loop ? el('dl', { class: 'asm-order' }, [['Loop', L().name], ['Setup', S.locked ? setupText(S.locked) + ' (locked)' : S.setup ? `${S.setup.ring} T ring` : '—'], ['Rival', L().rival.name], ['Your best', B[S.loop] ? mmss(B[S.loop]) : '—']]
        .map(([k, v]) => el('div', null, el('dt', null, k), el('dd', null, v)))) : null);
  }

  // ---- Spec: the loop board
  function spec() {
    const B = bests(P);
    return el('section', { class: 'asm-panel' }, el('p', { class: 'ls-kicker' }, 'Spec · pick a loop'), el('h3', { class: 'ls-h3' }, 'The loop board'),
      el('details', { class: 'ms-explain' }, el('summary', null, 'How a round works'), el('ol', { class: 'ls-small' },
        el('li', null, el('b', null, 'Spec. '), 'Pick a test loop. Each section lists its length, its grade and the test rider’s cadence.'),
        el('li', null, el('b', null, 'Plan. '), 'Choose a chainring and one cog per section. If the rider and motor can’t turn a gear on a climb, the rider walks at 1.3 m/s. Each cog change costs 5 s.'),
        el('li', null, el('b', null, 'Lab. '), 'Work out the ratio, distance per crank turn, speed and time for every section.'),
        el('li', null, el('b', null, 'Race. '), `Your setup races the rival’s on the loop’s profile.`),
        el('li', null, el('b', null, 'Tune. '), 'Change one part, predict your new time, test it, and answer the mechanic’s question.'))),
      el('div', { class: 'asm-loops' }, LOOP_IDS.map(id => {
        const X = LOOPS[id], riv = runLoop(X, X.rival.ring, X.rival.cogs), steep = Math.max(...X.sections.map(s => s[2])), len = X.sections.reduce((a, s) => a + s[1], 0);
        return el('article', { class: 'asm-loopcard' }, el('h4', { class: 'ls-h4' }, X.name), el('p', { class: 'ls-small' }, X.blurb), profileSvg(X, { w: 260, h: 70, small: true }),
          el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table asm-table' }, el('caption', { class: 'ls-sr' }, `${X.name}: sections`),
            el('thead', null, el('tr', null, ['Section', 'Length', 'Grade', 'Cadence'].map(h => el('th', { scope: 'col' }, h)))),
            el('tbody', null, X.sections.map(([n, l, g, c]) => el('tr', null, el('th', { scope: 'row' }, n), el('td', { class: 'ms-mono' }, `${l} m`), el('td', { class: 'ms-mono' }, voice(gradeWord(g))), el('td', { class: 'ms-mono' }, `${c} rpm`)))))),
          el('dl', { class: 'asm-loopfacts' }, [['Distance', `${N(len / 1000)} km`], ['Steepest', `${steep}%`], [`${X.rival.name}’s time`, mmss(riv.total)], ['Your best', B[id] ? mmss(B[id]) : '—']].map(([k, v]) => el('div', null, el('dt', null, k), el('dd', { class: 'ms-mono' }, v)))),
          el('details', { class: 'ms-explain' }, el('summary', null, `${X.rival.name}’s setup`), el('p', { class: 'ls-small ms-mono' }, setupText(X.rival))),
          button(`Take ${X.name}`, () => { S = { ...FRESH, loop: id, phase: 'plan', setup: { ring: 32, cogs: X.sections.map(() => null) }, q: hist(P).length % 4 }; save(); draw(); const h = root.querySelector('h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }, 'ls-btn--primary'));
      })), notes(GRADE_NOTE));
  }

  // ---- the setup editor (Plan, and Tune's one change)
  function editor(st, label, onChange) {
    const X = L();
    const rings = el('div', { class: 'ls-segs', role: 'radiogroup', 'aria-label': `${label}: chainring` }, RINGS.map(r => el('button', { type: 'button', role: 'radio', class: 'ls-seg', 'aria-checked': String(st.ring === r), tabindex: st.ring === r ? '0' : '-1', onclick: () => { st.ring = r; onChange(); } }, `${r} T`)));
    rings.addEventListener('keydown', e => { const i = RINGS.indexOf(st.ring), n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!n) return; e.preventDefault(); st.ring = RINGS[(i + n + RINGS.length) % RINGS.length]; focusId = 'ring'; onChange(); });
    const rows = X.sections.map(([n, l, g, c], i) => {
      const sid = uidOf('cog');
      const sel = el('select', { id: sid, class: 'asm-select', 'data-row': String(i) }, el('option', { value: '' }, 'Pick a cog'), CASS.map(cg => el('option', { value: String(cg), ...(st.cogs[i] === cg ? { selected: 'selected' } : {}) }, `${cg} T`)));
      sel.addEventListener('change', () => { st.cogs[i] = sel.value ? Number(sel.value) : null; focusId = 'row' + i; onChange(); });
      return el('tr', null, el('th', { scope: 'row' }, n), el('td', { class: 'ms-mono' }, `${l} m`), el('td', { class: 'ms-mono' }, voice(gradeWord(g))), el('td', { class: 'ms-mono' }, `${c} rpm`),
        el('td', null, el('label', { class: 'ls-sr', for: sid }, `Cog for ${n}`), sel));
    });
    return el('div', { class: 'asm-editor' }, el('p', { class: 'ls-small' }, el('b', null, 'Chainring (F7)')), rings,
      el('div', { class: 'ls-table-wrap asm-scroll', tabindex: '0', role: 'region', 'aria-label': `${label}: a cog per section` }, el('table', { class: 'ls-table asm-table' },
        el('thead', null, el('tr', null, ['Section', 'Length', 'Grade', 'Cadence', 'Cog (F8)'].map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows))));
  }
  function plan() {
    const st = S.setup, ready = st.cogs.every(Boolean), last = st.cogs.map((c, i) => [c, i]).filter(([c]) => c).pop();
    return el('section', { class: 'asm-panel' }, el('p', { class: 'ls-kicker' }, `Plan · ${L().name}`), el('h3', { class: 'ls-h3' }, 'Build your setup'),
      el('p', { class: 'ls-small' }, 'Pick a chainring and a cog for every section. On a climb the gear must be easy enough for the rider and motor to turn; on a flat, past 25 km/h the motor stops and the model rider alone can’t hold the gear. No ratios or speeds are shown: that’s your job in the Lab.'),
      editor(st, 'Your setup', () => { save(); draw(); }),
      el('div', { class: 'asm-row' }, last ? previewSvg(st.ring, last[0]) : null,
        el('div', { class: 'asm-formula' }, el('p', { class: 'ls-kicker' }, 'Formula card'), el('p', { class: 'ms-mono' }, voice('ratio = ring ÷ cog')), el('p', { class: 'ms-mono' }, voice('distance per crank turn = 2.326 m × ratio')), el('p', { class: 'ms-mono' }, voice('speed = distance per turn × cadence ÷ 60')), el('p', { class: 'ms-mono' }, voice('τ_wheel = τ_crank × cog ÷ ring')))),
      el('div', { class: 'ls-actions' }, button('Back to the loop board', () => { S = { ...FRESH }; save(); draw(); }, 'ls-btn--quiet'),
        button('Lock the setup', () => { if (!ready) return; S.locked = { ring: st.ring, cogs: [...st.cogs] }; S.tune = { ring: st.ring, cogs: [...st.cogs] }; go('lab'); }, 'ls-btn--primary', ready ? {} : { disabled: 'disabled', 'aria-disabled': 'true' }),
        el('span', { class: 'ls-small' }, ready ? 'A locked setup races as it is. You get one change in the Tune phase.' : 'Pick a cog for every section.')),
      notes(GEAR_NOTE, PEDAL_NOTE, GRADE_NOTE));
  }

  // ---- Lab: run the numbers
  const keyOf = i => `${S.loop}:${setupKey(S.locked)}:${i}`;
  const rowDone = i => CELLS.every(c => { const r = P.question(c, keyOf(i)); return r && (r.attempts > 0 || r.revealed || r.correct); });
  const allDone = () => L().sections.every((s, i) => rowDone(i));
  function lab() {
    const res = runLoop(L(), S.locked.ring, S.locked.cogs);
    const rows = res.rows.map((row, i) => {
      const cells = loopCells(row);
      const tds = CELLS.map(c => {
        const spec = cells[c], key = keyOf(i), rec = P.question(c, key), fid = `asm-${c}-${i}`, ok = rec && rec.correct, shown = rec && rec.revealed;
        const input = el('input', { id: fid, type: 'text', inputmode: c === 'loop-ratio' ? 'decimal' : 'text', class: 'ls-input asm-cell', value: rec && rec.answer ? rec.answer : '', autocomplete: 'off', spellcheck: 'false',
          'aria-describedby': fid + '-fb', ...(ok || shown ? { readonly: 'readonly' } : {}) });
        const fb = el('p', { id: fid + '-fb', class: 'ls-small asm-fb', 'aria-live': 'polite' }, ok ? '✓ right' : shown ? voice(`Answer: ${spec.show || N(spec.answer)}`) : rec && rec.attempts ? (rec.lastMsg ? voice('✕ ' + rec.lastMsg) : '✕ not yet') : '');
        const check = () => {
          if (ok || shown) return;
          const r = checkCell(spec, input.value);
          if (COUNTS.includes(r.code)) { fb.textContent = r.message; return; }
          P.attempt(c, key, input.value, r.correct, { code: r.correct ? 'correct' : r.code, prompt: `${L().name}, ${row.name}, ${setupText(S.locked)}: ${CELL_HEAD[c][0].toLowerCase()}`, correctAnswer: spec.show || N(spec.answer) });
          const q = P.question(c, key); if (q) q.lastMsg = r.message || null;   // the stored record: saved with the next change
          focusId = fid; draw();
        };
        input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
        return el('td', { class: ok ? 'is-ok' : shown ? 'is-shown' : rec && rec.attempts ? 'is-no' : '' }, el('label', { class: 'ls-sr', for: fid }, `${row.name}: ${CELL_HEAD[c][0]}`), input,
          ok || shown ? null : button('Check', check, 'ls-btn--quiet asm-check', { 'aria-label': `Check ${row.name}: ${CELL_HEAD[c][0]}` }), fb);
      });
      const done = rowDone(i);
      return el('tr', null, el('th', { scope: 'row', class: 'asm-sticky' }, el('b', null, row.name), el('span', { class: 'ls-small ms-mono asm-sub' }, voice(`${row.ring} × ${row.cog} · ${row.cad} rpm · ${row.len} m · ${gradeWord(row.grade)}`))),
        ...tds, el('td', { class: 'asm-after' }, done ? sectionVerdict(row) : el('span', { class: 'ls-small' }, 'Check this row to see the motor and whether the gear turns.')));
    });
    const firstRight = keyRight(), total = L().sections.length * CELLS.length;
    return el('section', { class: 'asm-panel' }, el('p', { class: 'ls-kicker' }, `Lab sheet · ${setupText(S.locked)}`), el('h3', { class: 'ls-h3' }, 'Run the numbers'),
      el('p', { class: 'ls-small' }, voice('Ratio is a plain number. Type the distance in m, the speed in m/s (km/h or mph work too) and the time in s (min or m:ss work too). Three significant figures are enough; each is accepted within 1%. If a gear doesn’t turn, the rider walks at 1.3 m/s: use that for the time.')),
      el('div', { class: 'ls-table-wrap asm-scroll', tabindex: '0', role: 'region', 'aria-label': 'Run the numbers: the lab sheet' }, el('table', { class: 'ls-table asm-table asm-labsheet' },
        el('thead', null, el('tr', null, el('th', { scope: 'col', class: 'asm-sticky' }, 'Section'), CELLS.map(c => el('th', { scope: 'col' }, CELL_HEAD[c][0], el('span', { class: 'asm-sub ls-small' }, voice(CELL_HEAD[c][1])))), el('th', { scope: 'col' }, 'Motor and gear'))),
        el('tbody', null, rows))),
      el('p', { class: 'ls-small' }, `${firstRight} of ${total} right on the first try so far.`),
      el('div', { class: 'ls-actions' }, allDone() ? null : button('Show the answers I haven’t got', () => { L().sections.forEach((s, i) => CELLS.forEach(c => { const r = P.question(c, keyOf(i)); if (!r || !r.correct) P.reveal(c, keyOf(i)); })); draw(); }, 'ls-btn--quiet'),
        button('Race it', () => { if (allDone()) { S.raced = false; go('race'); } }, 'ls-btn--primary', allDone() ? {} : { disabled: 'disabled', 'aria-disabled': 'true' }),
        allDone() ? null : el('span', { class: 'ls-small' }, 'Check every cell first.')),
      notes(PEDAL_NOTE, LAW_NOTE, LIMIT_NOTE));
  }
  const keyRight = () => L().sections.reduce((a, s, i) => a + CELLS.filter(c => { const r = P.question(c, keyOf(i)); return r && r.firstTry === true && !r.revealed; }).length, 0);

  // ---- Race
  function race() {
    const X = L(), you = timeline(X, S.locked.ring, S.locked.cogs), riv = timeline(X, X.rival.ring, X.rival.cogs), mine = runLoop(X, S.locked.ring, S.locked.cogs), them = runLoop(X, X.rival.ring, X.rival.cogs), bt = bests(P)[S.loop];
    // The race (and its still frame) ends when the first rider crosses the line, so the other dot shows where they are (review N5).
    const end = Math.min(you.total, riv.total), board = el('div', { class: 'asm-raceview' }), still = reducedMotion();
    const frame = t => put(board, profileSvg(X, { you: positionAt(you, Math.min(t, you.total)), rival: positionAt(riv, Math.min(t, riv.total)), ghost: bt ? Math.min(you.length, t * you.length / bt) : null, clock: t,
      label: `${X.name}: your rider and ${X.rival.name} racing on the profile.` }));
    const run = () => { cancelAnimationFrame(raf); if (still) { frame(end); finish(); return; } const t0 = performance.now(), dur = 6000;
      const step = now => { if (!board.isConnected) return; const t = Math.min(end, (now - t0) / dur * end); frame(t); if (t < end) raf = requestAnimationFrame(step); else finish(); }; raf = requestAnimationFrame(step); };
    const finish = () => { if (!S.raced) { S.raced = true; save(); draw(); msg.textContent = 'The race is over.'; } };
    const gap = mine.total - them.total;
    frame(S.raced ? end : 0);
    const banner = !S.raced ? null : el('p', { class: 'asm-banner ' + (gap < -1e-9 ? 'is-win' : gap <= 0.5 ? 'is-close' : 'is-lose') }, gap < -1e-9 ? `✓ You beat ${X.rival.name} by ${mmss(-gap)}.` : gap <= 0.5 ? `${X.rival.name} won by ${mmss(gap)}. Close enough for half the race points.` : `${X.rival.name} won by ${mmss(gap)}. Find the time in the Tune phase.`);
    const out = el('section', { class: 'asm-panel' }, el('p', { class: 'ls-kicker' }, X.name), el('h3', { class: 'ls-h3' }, 'Race day'),
      el('div', { class: 'ls-actions' }, button(S.raced ? 'Replay' : 'Start the race', run, S.raced ? 'ls-btn--quiet' : 'ls-btn--primary'), S.raced ? button('Go to the Tune phase', () => go('tune'), 'ls-btn--primary') : null),
      board, el('p', { class: 'ls-small' }, el('span', { class: 'asm-key asm-key--you' }, '● you'), ' ', el('span', { class: 'asm-key asm-key--rival' }, `● R: ${X.rival.name}`), bt ? el('span', { class: 'asm-key asm-key--ghost' }, ' ◌ best: your best time here') : null, ' · each shift is a 5 s stop'),
      S.raced ? el('dl', { class: 'asm-board' }, [['Your time', mmss(mine.total), `${mine.shifts} shift${mine.shifts === 1 ? '' : 's'} · +${mine.shifts * SHIFT} s`], [X.rival.name, mmss(them.total), `${them.shifts} shifts · +${them.shifts * SHIFT} s`], ['Walking', mine.walked ? 'Walked' : 'None', mine.walked ? 'A gear was too hard to turn.' : '+10 points']]
        .map(([k, v, s]) => el('div', null, el('dt', null, k), el('dd', { class: 'ms-mono' }, v), el('p', { class: 'ls-small' }, s)))) : el('p', { class: 'ls-small' }, still ? 'Start the race to see where everyone finishes.' : 'Start the race to watch both riders on the profile.'),
      banner,
      S.raced ? el('div', { class: 'ls-table-wrap asm-scroll', tabindex: '0', role: 'region', 'aria-label': 'Section by section' }, el('table', { class: 'ls-table asm-table' },
        el('thead', null, el('tr', null, ['Section', 'Your gear', 'Your speed', 'Your time', `${X.rival.name}’s gear`, `${X.rival.name}’s time`].map(h => el('th', { scope: 'col' }, h)))),
        el('tbody', null, mine.rows.map((a, i) => { const b = them.rows[i]; return el('tr', null, el('th', { scope: 'row', class: 'asm-sticky' }, a.name), el('td', { class: 'ms-mono' }, `${a.ring} × ${a.cog}`, a.turns ? '' : el('b', null, ' 🚶 walk'), a.motorOn ? '' : el('span', null, ' ⊘ motor off')),
          el('td', { class: 'ms-mono' }, voice(`${N(a.v)} m/s (${N1(kmh(a.v))} km/h)`)), el('td', { class: 'ms-mono' }, mmss(a.time)), el('td', { class: 'ms-mono' }, `${b.ring} × ${b.cog}`, b.turns ? '' : ' 🚶 walk'), el('td', { class: 'ms-mono' }, mmss(b.time))); })))) : null,
      notes(LAW_NOTE, LIMIT_NOTE));
    return out;
  }

  // ---- Tune: one change, one prediction, the mechanic's question
  function tune() {
    const X = L(), base = runLoop(X, S.locked.ring, S.locked.cogs), t = S.tune, n = changeCount(S.locked, t);
    const prompts = mechanicQuestions(X, S.locked, base, X.rival.name), prompt = prompts[S.q % prompts.length];
    const pkey = `${S.loop}:${setupKey(S.locked)}>${setupKey(t)}`;
    let body;
    if (S.tuned) {
      const err = Math.abs(S.tuned.pred - S.tuned.total) / S.tuned.total * 100;
      body = el('dl', { class: 'asm-board' }, [['Predicted', mmss(S.tuned.pred), ''], ['Actual', mmss(S.tuned.total), S.tuned.total < base.total ? `Faster by ${mmss(base.total - S.tuned.total)}` : S.tuned.total > base.total ? `Slower by ${mmss(S.tuned.total - base.total)}` : 'The same'], ['Prediction error', `${N1(err)}%`, err <= 5 ? '✓ within 5%: full 15 points' : err <= 10 ? 'within 10%: 8 points' : '0 points']]
        .map(([k, v, s]) => el('div', null, el('dt', null, k), el('dd', { class: 'ms-mono' }, v), s ? el('p', { class: 'ls-small' }, s) : null)));
    } else {
      const pid = uidOf('pred'), box = el('input', { id: pid, type: 'text', class: 'ls-input asm-cell', value: S.pred || '', placeholder: 'e.g. 9:40 or 580 s', autocomplete: 'off', 'aria-describedby': pid + '-fb' });
      const fb = el('p', { id: pid + '-fb', class: 'ls-small asm-fb', 'aria-live': 'polite' });
      box.addEventListener('input', () => { S.pred = box.value; save(); });
      const test = () => {
        if (n !== 1) return;
        const res = runLoop(X, t.ring, t.cogs), spec = { type: 'quantity', answer: res.total, unit: 's', tolerance: 0.05 * res.total, traps: [] };
        const r = checkCell(spec, box.value);
        if (COUNTS.includes(r.code) || r.code === 'wrong-unit') { fb.textContent = r.message || 'Type a time, like 9:40 or 580 s.'; return; }
        P.attempt('loop-predict', pkey, box.value, r.correct, { code: r.correct ? 'correct' : 'wrong', prompt: `${X.name}: predict the new total after one change (${setupText(S.locked)} → ${setupText(t)})`, correctAnswer: mmss(res.total) });
        S.tuned = { pred: r.value, total: res.total, setup: { ring: t.ring, cogs: [...t.cogs] } }; save(); draw();
      };
      body = el('div', null, editor(t, 'Your one change', () => { save(); draw(); }),
        el('div', { class: 'asm-predict' }, el('label', { for: pid }, 'Predicted new total time (m:ss, s or min)'), box,
          button('Test it', test, 'ls-btn--primary', n === 1 ? {} : { disabled: 'disabled', 'aria-disabled': 'true' }),
          el('span', { class: 'ls-small' + (n > 1 ? ' asm-warn-text' : '') }, n === 0 ? 'Change one part first.' : n === 1 ? 'One change: ready to test.' : `${n} changes: undo all but one.`), fb));
    }
    const aid = uidOf('mech'), ta = el('textarea', { id: aid, class: 'ls-textarea', rows: 5, placeholder: 'Use ratios, torques or times from your lab sheet.' });
    ta.value = S.answer || '';
    ta.addEventListener('change', () => { S.answer = ta.value; save(); P.write('tl-mech', `${prompt}\n\n${ta.value}`); });
    const rubric = el('div', { class: 'asm-rubric' }, RUBRIC.map((c, i) => { const rid = uidOf('rb'), sel = el('select', { id: rid, class: 'asm-select' }, [0, 1, 2, 3, 4, 5].map(v => el('option', { value: String(v), ...(S.rubric[i] === v ? { selected: 'selected' } : {}) }, String(v))));
      sel.addEventListener('change', () => { S.rubric[i] = Number(sel.value); save(); }); return el('label', { for: rid, class: 'asm-field' }, el('span', { class: 'ls-small' }, c), sel); }));
    return el('section', { class: 'asm-panel' }, el('p', { class: 'ls-kicker' }, `Tune · your time ${mmss(base.total)}`), el('h3', { class: 'ls-h3' }, 'Make one change'),
      el('p', { class: 'ls-small' }, 'Change exactly one thing: the chainring, or one section’s cog. Predict the new total time, then test it. A prediction within 5% of the model’s time counts as right.'),
      body,
      el('div', { class: 'asm-coach' }, el('p', { class: 'ls-kicker' }, 'The mechanic’s question'), el('p', { class: 'ls-p' }, voice(prompt)),
        el('label', { for: aid, class: 'ls-small' }, 'Your answer (saved for your tutor and printed on the Unit 7 Report)'), ta,
        el('p', { class: 'ls-kicker' }, 'Rubric · your tutor scores 0–5 each'), rubric),
      el('div', { class: 'ls-actions' }, button('Finish the round', () => { if (!S.tuned) return; S.answer = ta.value; if (ta.value) P.write('tl-mech', `${prompt}\n\n${ta.value}`); finishRound(); }, 'ls-btn--primary', S.tuned ? {} : { disabled: 'disabled', 'aria-disabled': 'true' }),
        S.tuned ? null : el('span', { class: 'ls-small' }, 'Test your one change first.')),
      notes(GEAR_NOTE, LAW_NOTE, LIMIT_NOTE));
  }
  function finishRound() {
    const X = L(), mine = runLoop(X, S.locked.ring, S.locked.cogs), them = runLoop(X, X.rival.ring, X.rival.cogs);
    const R = scoreRound({ cellsRight: keyRight(), cells: X.sections.length * CELLS.length, gap: mine.total - them.total, walked: mine.walked, predErr: Math.abs(S.tuned.pred - S.tuned.total) / S.tuned.total, mech: S.rubric.reduce((a, b) => a + b, 0) });
    S.result = { ...R, gap: mine.total - them.total, cellsRight: keyRight(), cells: X.sections.length * CELLS.length };
    // Best time: the faster of the locked run and the tuned one.
    const runs = [{ ring: S.locked.ring, cogs: S.locked.cogs, total: mine.total }, { ...S.tuned.setup, total: S.tuned.total }].sort((a, b) => a.total - b.total);
    const B = bests(P), BR = loopBestRuns(P);
    if (!B[S.loop] || runs[0].total < B[S.loop] - 1e-9) { B[S.loop] = runs[0].total; BR[S.loop] = { ...runs[0], sheet: { ring: S.locked.ring, cogs: [...S.locked.cogs] } }; P.setData('loopBest', B); P.setData('loopBestRun', BR); }
    P.setData('loopHistory', [...hist(P), { loop: S.loop, name: X.name, setup: setupText(S.locked), time: mine.total, score: R.total, medal: R.medal, at: Date.now() }].slice(-40));
    P.setData('loopDone', true);
    S.phase = 'results'; save(); draw(); ctx.refresh && ctx.refresh();
    const h = root.querySelector('h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }
  function results() {
    const R = S.result, X = L(), mn = { gold: 'Gold', silver: 'Silver', bronze: 'Bronze', none: 'No medal yet' }[R.medal];
    const rows = [['Accurate lab sheet', `${R.cellsRight} of ${R.cells} right on the first try`, R.lab, 35], ['Race result', R.gap < 0 ? `Beat ${X.rival.name} by ${mmss(-R.gap)}` : `${X.rival.name} won by ${mmss(R.gap)}`, R.race, 20],
      ['No walking', R.walk ? 'Every gear turned' : 'At least one section walked', R.walk, 10], ['Tune prediction', `Predicted ${mmss(S.tuned.pred)}, actual ${mmss(S.tuned.total)}`, R.tune, 15], ['Mechanic’s answer', 'Rubric total', R.mech, 20]];
    return el('section', { class: 'asm-panel' }, el('p', { class: 'ls-kicker' }, `${X.name} · results`), el('h3', { class: 'ls-h3' }, `${mn}: ${R.total} points`),
      el('p', { class: 'ls-small' }, 'Gold 90, silver 75, bronze 60. ✓ Round complete: it counts toward the Gears and Drivetrains badge.'),
      el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table asm-table' }, el('thead', null, el('tr', null, ['Category', 'Why', 'Points'].map(h => el('th', { scope: 'col' }, h)))),
        el('tbody', null, rows.map(([a, b, c, d]) => el('tr', null, el('th', { scope: 'row' }, a), el('td', { class: 'ls-small' }, b), el('td', { class: 'ms-mono' }, `${c} / ${d}`)))))),
      el('p', { class: 'ls-small' }, `Your best time on ${X.name}: `, el('b', { class: 'ms-mono' }, mmss(bests(P)[S.loop]))),
      el('div', { class: 'ls-actions' }, button('New round', () => { S = { ...FRESH }; save(); draw(); }, 'ls-btn--primary'),
        button(`Try ${X.name} again`, () => { const id = S.loop; S = { ...FRESH, loop: id, phase: 'plan', setup: { ring: 32, cogs: LOOPS[id].sections.map(() => null) }, q: hist(P).length % 4 }; save(); draw(); }, 'ls-btn--quiet')));
  }
  function history() {
    const h = hist(P);
    return el('section', { class: 'asm-panel asm-history' }, el('p', { class: 'ls-kicker' }, 'Test log'), el('h3', { class: 'ls-h4' }, 'Past rounds'),
      h.length ? el('ul', { class: 'asm-hist' }, h.slice().reverse().slice(0, 12).map(x => el('li', null, el('b', null, x.name), ` · ${x.setup} · `, el('span', { class: 'ms-mono' }, `${mmss(x.time)} · ${x.score} pts · ${x.medal === 'none' ? 'no medal' : x.medal}`))))
        : el('p', { class: 'ls-small' }, 'No rounds yet. Finish a round and it lands here, with points toward your next test-rider rank.'),
      el('p', { class: 'ls-small' }, 'Ranks: ', RANKS.map(r => `${r.name} (${r.at})`).join(' · ')));
  }

  function draw() {
    cancelAnimationFrame(raf);
    const view = S.phase === 'spec' || !S.loop ? spec() : S.phase === 'plan' ? plan() : S.phase === 'lab' ? lab() : S.phase === 'race' ? race() : S.phase === 'tune' ? tune() : results();
    put(root, head(), view, history(), modelLine(), notes(BENCH_NOTE), msg,
      description('The Test Loop has five phases. Spec: three loops, each with a profile sketch (distance across, height up), its sections and the rival’s time. Plan: a chainring and a cog for each section. Lab: a table to fill in; once a row is checked, two bars with no numbers compare the torque the section needs with what the rider and motor can give, with “motor on” or “motor off” and “turns” or “walk” in words. Race: your dot, the rival’s dot marked R and, if you have one, your best time as a hollow dot, move along the profile, with a clock. Tune: change one part, predict, and test.'));
    if (focusId) { const f = focusId.startsWith('row') ? root.querySelector(`select[data-row="${focusId.slice(3)}"]`) : focusId === 'ring' ? root.querySelector('.asm-editor [aria-checked="true"]') : document.getElementById(focusId); if (f) f.focus(); focusId = null; }
  }
  draw();
  return root;
}
export const sheetKey = (loopId, setup, i) => `${loopId}:${setupKey(setup)}:${i}`;
export { CELLS, CELL_HEAD, setupText };

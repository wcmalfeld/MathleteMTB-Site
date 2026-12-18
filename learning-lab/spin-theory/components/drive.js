// Spin Theory: the Drive Sheet (Lesson 3; spec A6, B3). One row per drive
// (50, 60, 75 and 90 : 1 at 95%, and gearless with no loss); the student fills
// in the motor's rpm and torque for the sheet's rope speed and demand, on the
// Park Chair's 2.5 m-radius bullwheel. Each cell is graded with the kit's
// quantity checker (±1%, any unit of the right kind) and recorded through the
// lab's progress as drive-rpm and drive-torque, keyed by sheet and drive, so a
// new sheet counts as new questions. A row's bars (no numbers) fill in only
// after both its cells are answered (B3). The first sheet is a quieter morning
// (4.5 m/s, 250 kW, model); "New sheet" steps through 4.0–6.0 m/s and
// 200–400 kW, never the guided items' 5.0 m/s and 300 kW. Filling a whole
// sheet sets "driveDone", which Lesson 3's badge needs (A9).

import { el, put, button } from '../../lesson-kit/dom.js';
import { checkQuantity } from '../../lesson-kit/quantity.js';
import { DRIVES, DRIVE_FIRST, DRIVE_SPACE, LIFT_NOTE, driveRow, driveName, pick, N } from '../logic/model.js';
import { driveCells, DRIVE_CELLS, FEEDBACK } from '../logic/questions.js';
import { voice, notes, modelLine, logFrac } from './labs.js';

const HEAD = { 'drive-rpm': ['Motor’s rpm', 'bullwheel rpm × ratio'], 'drive-torque': ['Motor’s torque', 'bullwheel torque ÷ (ratio × 0.95)'] };
const NOT_COUNTED = ['empty', 'unreadable', 'no-unit'];   // the kit's rule for quantities: explained, not a try
export const sheetKey = s => `${s.v}:${Math.round(s.P / 1000)}`;
export const driveKey = (s, n) => `${sheetKey(s)}:${n}`;
export const driveDone = P => !!P.getData('driveDone', false);
export const driveSheets = P => P.getData('driveSheets', []);
const current = P => { const s = P.getData('driveSheet', null); return s && isFinite(s.v) && isFinite(s.P) ? s : DRIVE_FIRST; };
const rowDone = (P, s, n) => DRIVE_CELLS.every(c => { const r = P.question(c, driveKey(s, n)); return r && (r.attempts > 0 || r.revealed || r.correct); });
export const sheetDone = (P, s) => DRIVES.every(n => rowDone(P, s, n));
const RPMMAX = driveRow(6, 400e3, 90).rpm;

export function driveSheet(ctx) {
  const P = ctx.progress, out = el('div', { class: 'spt-sheet' });
  let focusId = null;
  function draw() {
    const s = current(P), maxRow = DRIVES.map(n => driveRow(s.v, s.P, n));
    const rows = DRIVES.map((n, i) => {
      const cells = driveCells(s.v, s.P, n), key = driveKey(s, n);
      const tds = DRIVE_CELLS.map(c => {
        const spec = cells[c], rec = P.question(c, key), fid = `spt-${c}-${n}`, ok = rec && rec.correct, shown = rec && rec.revealed;
        const input = el('input', { id: fid, type: 'text', inputmode: 'text', class: 'ls-input spt-cell', value: rec && rec.answer ? rec.answer : '', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': fid + '-fb', ...(ok || shown ? { readonly: 'readonly' } : {}) });
        const fb = el('p', { id: fid + '-fb', class: 'ls-small spt-fb', 'aria-live': 'polite' }, ok ? '✓ right' : shown ? voice(`Answer: ${spec.show}`) : rec && rec.attempts ? (rec.lastMsg ? voice('✕ ' + rec.lastMsg) : '✕ not yet') : '');
        const check = () => {
          if (ok || shown) return;
          const r = checkQuantity(spec, input.value);
          if (NOT_COUNTED.includes(r.code)) { fb.textContent = r.message || 'Type a number with its unit.'; return; }
          const msg = r.correct ? null : r.message || FEEDBACK[r.code] || null;
          P.attempt(c, key, input.value, r.correct, { code: r.correct ? 'correct' : r.code, prompt: `Drive Sheet, ${N(s.v)} m/s and ${Math.round(s.P / 1000)} kW: ${spec.prompt}`, correctAnswer: spec.show });
          const q = P.question(c, key); if (q) q.lastMsg = msg;   // the stored record: saved with the next change
          finish(s); focusId = fid; draw();
        };
        input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
        return el('td', { class: ok ? 'is-ok' : shown ? 'is-shown' : rec && rec.attempts ? 'is-no' : '' }, el('label', { class: 'ls-sr', for: fid }, `${driveName(n)}: ${HEAD[c][0]}`), input,
          ok || shown ? null : button('Check', check, 'ls-btn--quiet spt-check', { 'aria-label': `Check ${driveName(n)}: ${HEAD[c][0]}` }), fb);
      });
      const done = rowDone(P, s, n), row = maxRow[i];
      const barsCell = done ? el('div', { class: 'spt-rowbars', role: 'img', 'aria-label': `${driveName(n)}: the motor’s rpm and torque as bars with no numbers (torque on a log scale).` },
        el('span', { class: 'spt-minibar' }, el('span', { class: 'spt-minibar-fill', style: `width:${Math.max(2, row.rpm / RPMMAX * 100).toFixed(1)}%` })), el('span', { class: 'ls-small' }, 'rpm'),
        el('span', { class: 'spt-minibar' }, el('span', { class: 'spt-minibar-fill spt-minibar-fill--torque', style: `width:${Math.max(2, logFrac(row.torque) * 100).toFixed(1)}%` })), el('span', { class: 'ls-small' }, 'torque (log)'))
        : el('span', { class: 'ls-small' }, 'Answer both cells to fill this row’s bars.');
      return el('tr', null, el('th', { scope: 'row', class: 'spt-sticky' }, el('b', null, driveName(n)), el('span', { class: 'ls-small spt-sub' }, n === 1 ? 'no gearbox, no loss' : 'gearbox at 95%')), ...tds, el('td', { class: 'spt-after' }, barsCell));
    });
    const firstRight = DRIVES.reduce((a, n) => a + DRIVE_CELLS.filter(c => { const r = P.question(c, driveKey(s, n)); return r && r.firstTry === true && !r.revealed; }).length, 0);
    const all = sheetDone(P, s), seen = driveSheets(P);
    put(out, el('p', { class: 'ls-kicker' }, `Drive Sheet · ${seen.length ? `sheet ${seen.length + (seen.includes(sheetKey(s)) ? 0 : 1)}` : 'first sheet'}`),
      el('h3', { class: 'ls-h3' }, voice(`Rope ${N(s.v)} m/s · demand ${Math.round(s.P / 1000)} kW (model)`)),
      el('p', { class: 'ls-small' }, voice(`The Park Chair’s bullwheel has a 2.5 m radius. For each drive, type the motor’s rpm and its torque in N·m (kN·m works too). Three significant figures are enough; each is accepted within 1%.`)),
      el('div', { class: 'ls-table-wrap spt-scroll', tabindex: '0', role: 'region', 'aria-label': 'The Drive Sheet' }, el('table', { class: 'ls-table spt-table spt-drivesheet' },
        el('thead', null, el('tr', null, el('th', { scope: 'col', class: 'spt-sticky' }, 'Drive'), DRIVE_CELLS.map(c => el('th', { scope: 'col' }, HEAD[c][0], el('span', { class: 'spt-sub ls-small' }, voice(HEAD[c][1])))), el('th', { scope: 'col' }, 'Bars (no numbers)'))),
        el('tbody', null, rows))),
      el('p', { class: 'ls-small' }, `${firstRight} of ${DRIVES.length * DRIVE_CELLS.length} right on the first try on this sheet.`),
      el('div', { class: 'ls-actions' }, all ? null : button('Show the answers I haven’t got', () => { DRIVES.forEach(n => DRIVE_CELLS.forEach(c => { const r = P.question(c, driveKey(s, n)); if (!r || !r.correct) P.reveal(c, driveKey(s, n)); })); finish(s); draw(); }, 'ls-btn--quiet'),
        all ? button('New sheet', () => { const k = seen.length; const next = pick(DRIVE_SPACE, k + 1, 7); P.setData('driveSheet', next); draw(); }, 'ls-btn--primary') : el('span', { class: 'ls-small' }, 'Fill in every cell for a new sheet.')),
      driveDone(P) ? el('p', { class: 'ls-small spt-done' }, '✓ One Drive Sheet filled in: that counts toward the Drive Reader badge.') : null,
      modelLine(), notes(LIFT_NOTE));
    if (focusId) { const f = out.querySelector('#' + focusId); if (f) f.focus(); focusId = null; }
  }
  function finish(s) {
    if (!sheetDone(P, s)) return;
    const seen = driveSheets(P), k = sheetKey(s);
    if (!seen.includes(k)) P.setData('driveSheets', [...seen, k]);
    if (!driveDone(P)) { P.setData('driveDone', true); ctx.refresh(); }
  }
  draw();
  return out;
}
// The student's Drive Sheets, as saved (for the Spin Sheet): [{ v, P, rows: [{ n, rpm, torque }] }], answers as typed.
export function savedSheets(P) {
  return driveSheets(P).map(k => { const [v, kw] = k.split(':').map(Number); const s = { v, P: kw * 1000 };
    return { v, P: s.P, rows: DRIVES.map(n => ({ n, rpm: P.question('drive-rpm', driveKey(s, n)), torque: P.question('drive-torque', driveKey(s, n)) })) }; });
}

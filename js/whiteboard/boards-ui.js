// The Boards panel: session history and reopening previous work (PRD §9 Board
// Organization and Reopening Previous Work; Phase 3 of product-specs/whiteboardPlan.md).
// Attached by workspace.js for signed-in members.
//
// - Student: their boards, by course then lab (newest first): their own practice
//   boards (open and keep drawing, rename) and the sessions their tutor ran with
//   them (look at them, view only, or copy one to their own boards to keep working).
//   "New board" starts a clean board for this lab; the old one stays in the list.
// - Tutor: their own boards, or a student's (one student, or all of them): the
//   sessions they ran (resume one that's still open, reopen one that ended, or look
//   at it) and the student's own practice boards (view only).
// A board opened from the list replaces the lab's board on screen until "Back to this
// lab's board". The database decides what each member can see and change; this panel
// only offers what it allows. Not while a live session runs (its board is the shared one).

import { boardKind, groupBoards, pageCount } from './boards.js';
import { sessionApi } from './session.js';

const WHEN = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const when = iso => { const d = new Date(iso); return isNaN(d) ? '' : WHEN.format(d); };

export function attachBoards(ws) {
  const { h, tool } = ws;
  const base = ws.store;
  if (!base || base.mode !== 'account' || !base.sb) return { refresh() {} };     // boards are kept in an account
  const me = base.userId, db = ws.boardsApi(), people = sessionApi({ sb: base.sb, me });

  const btn = tool('boards', 'Boards', { class: 'mwb-tool mwb-boards-btn', 'aria-expanded': 'false', 'aria-controls': 'mwb-boards', title: 'Your boards: earlier sessions and other labs' });
  ws.tools.insertBefore(btn, ws.tools.querySelector('.mwb-pages-btn'));
  const panel = h('aside', { class: 'mwb-live mwb-boards', id: 'mwb-boards', 'aria-label': 'Boards', hidden: true });
  ws.main.appendChild(panel);

  let role = null, students = [], who = 'mine', boards = [], maps = null, names = new Map();
  let note = '', busy = false, loading = false, renaming = null, loadedFor = null;

  ws.side('boards', () => setPanel(false));
  function setPanel(open) {
    if (open) ws.sideOpened('boards');
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    ws.layer.classList.toggle('has-boards', open);
    if (ws.api) requestAnimationFrame(() => ws.api.refresh());
  }
  btn.addEventListener('click', async () => {
    const open = panel.hidden;
    setPanel(open);
    if (open) { render(); await load(); }
  });

  const isTutor = () => role === 'tutor' || role === 'admin';
  async function load() {
    loading = true; render();
    try {
      if (role === null) {
        role = await people.role();
        if (isTutor()) students = await people.students().catch(() => []);
      }
      maps = await db.catalog();
      boards = who === 'mine' ? await db.mine() : await db.tutored(who === 'all' ? null : who);
      const ids = boards.flatMap(b => [b.student_id, b.tutor_id]).filter(id => id && id !== me && !names.has(id));
      if (ids.length) for (const [k, v] of await people.names(ids)) names.set(k, v);
      loadedFor = who; note = '';
    } catch (e) { boards = []; note = 'Your boards couldn’t be loaded. Check your connection and try again.'; }
    loading = false; render();
  }

  // One action at a time; a failed one says why in the panel.
  const act = (text, run, attrs = {}) => h('button', { type: 'button', class: 'mwb-btn', ...attrs, disabled: busy || !!attrs.disabled,
    onclick: async () => {
      if (busy) return;
      busy = true; note = ''; render();
      try { await run(); } catch (e) { note = (e && e.message && !/fetch|network|JWT|row-level|violates/i.test(e.message)) ? e.message : 'That didn’t work. Check your connection and try again.'; }
      busy = false; render();
    } }, text);

  const nameOf = id => names.get(id) || (id === me ? 'You' : 'Student');
  function describe(b) {
    const k = boardKind(b, me), n = pageCount(b), bits = [when(b.updated_at)];
    if (n != null) bits.push(n === 1 ? '1 page' : `${n} pages`);
    if (k === 'shared') bits.push('with ' + nameOf(b.tutor_id));
    if (k === 'run' || (k === 'watch' && who === 'all')) bits.push(k === 'run' ? 'with ' + nameOf(b.student_id) : nameOf(b.student_id) + '’s board');
    if (b.tutor_id) bits.push(b.status === 'active' ? 'session open' : 'session ended');
    return bits.filter(Boolean).join(' · ');
  }
  function actions(b) {
    const k = boardKind(b, me), here = ws.board.id === b.id, out = [];
    if (here) out.push(h('span', { class: 'mwb-board-here' }, 'Open now'));
    if (k === 'own') {
      if (!here) out.push(act('Open', () => ws.openBoard(b, { readOnly: b.status !== 'active' })));
      out.push(act('Rename', () => { renaming = b.id; }, { 'data-k': 'rename-' + b.id }));
    } else if (k === 'run') {
      if (b.status === 'active') out.push(act('Resume live', () => ws.resumeLive(b), { class: 'mwb-btn mwb-btn--go' }));
      else out.push(act('Reopen', async () => { await db.reopen(b.id); await ws.resumeLive({ ...b, status: 'active' }); }, { title: 'Open the session again and resume it live' }));
      if (!here) out.push(act('Look', () => ws.openBoard(b, { readOnly: true, why: 'a session you ran' })));
    } else if (k === 'shared') {
      if (!here) out.push(act('Look', () => ws.openBoard(b, { readOnly: true, why: 'a session with your tutor' })));
      out.push(act('Copy to my boards', async () => {
        const copy = await db.copyToMine(b);
        await ws.openBoard(copy, { readOnly: false });
        note = 'Copied. This copy is yours to draw on.';
      }, { title: 'A copy you can draw on; the session stays as it was' }));
    } else if (!here) out.push(act('Look', () => ws.openBoard(b, { readOnly: true, why: nameOf(b.student_id) + '’s board' })));
    return out;
  }
  function renameForm(b) {
    const input = h('input', { type: 'text', id: 'mwb-board-name', maxlength: '120', value: b.title || '' });
    const done = () => { renaming = null; render(); };
    const form = h('form', { class: 'mwb-form', onsubmit: async e => {
      e.preventDefault();
      try { b.title = await db.rename(b.id, input.value); if (ws.board.id === b.id) ws.board.retitle(b.title); } catch (err) { note = 'The name couldn’t be saved.'; }
      done();
    } },
    h('label', { for: 'mwb-board-name' }, 'Board name'), input,
    h('div', { class: 'mwb-form-row' }, h('button', { type: 'submit', class: 'mwb-btn mwb-btn--go' }, 'Save'), h('button', { type: 'button', class: 'mwb-btn', onclick: done }, 'Cancel')));
    form.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); done(); } });
    setTimeout(() => { input.focus(); input.select(); }, 0);
    return form;
  }

  function render() {
    const kids = [h('h2', { class: 'mwb-live-title' }, 'Boards')];
    const live = ws.inLive();
    const cur = ws.board;
    if (live) kids.push(h('p', { class: 'mwb-note' }, 'A live session is on. Leave it to open another board.'));
    else {
      kids.push(h('p', { class: 'mwb-note' }, cur.id && cur.opened ? `Showing: ${cur.title}${cur.readOnly ? ' (view only)' : ''}.` : 'Showing this lab’s board.'));
      const row = [];
      if (cur.opened) row.push(act('Back to this lab’s board', () => ws.backToLab(), { 'data-k': 'back' }));
      row.push(act('New board', async () => { await ws.newBoard(); note = 'A new board for this lab. Your other boards stay in this list.'; },
        { title: 'Start a clean board for this lab; the current one stays saved', 'data-k': 'new' }));
      kids.push(h('div', { class: 'mwb-form-row' }, ...row));
    }
    if (isTutor()) {
      const sel = h('select', { id: 'mwb-boards-who', class: 'mwb-select', disabled: busy || loading, onchange: async e => { who = e.target.value; await load(); } },
        h('option', { value: 'mine', selected: who === 'mine' }, 'My own boards'),
        h('option', { value: 'all', selected: who === 'all' }, 'All my students'),
        ...students.map(s => h('option', { value: s.id, selected: who === s.id }, s.name)));
      kids.push(h('div', { class: 'mwb-live-form' }, h('label', { for: 'mwb-boards-who' }, 'Whose boards'), sel));
    }
    if (loading) kids.push(h('p', { class: 'mwb-note', role: 'status' }, 'Loading boards…'));
    else if (loadedFor !== null && !boards.length) kids.push(h('p', { class: 'mwb-note' }, who === 'mine' ? 'No saved boards yet. Draw on a lab’s whiteboard and it’s saved here.' : 'No boards yet.'));
    else for (const g of groupBoards(boards, maps)) {
      kids.push(h('h3', null, g.course));
      for (const lab of g.labs) {
        kids.push(h('p', { class: 'mwb-board-lab' }, lab.lab));
        kids.push(h('ul', { class: 'mwb-live-list mwb-board-list' }, lab.boards.map(b => h('li', { class: ws.board.id === b.id ? 'is-here' : '' },
          h('span', { class: 'mwb-board-name' }, b.title || 'Whiteboard', h('small', null, describe(b))),
          renaming === b.id ? renameForm(b) : h('span', { class: 'mwb-live-acts' }, ...(live ? [] : actions(b)))))));
      }
    }
    if (note) kids.push(h('p', { class: 'mwb-live-note', role: 'status' }, note));
    if (busy) panel.setAttribute('aria-busy', 'true'); else panel.removeAttribute('aria-busy');
    const focused = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    panel.replaceChildren(...kids);
    if (focused) { const f = panel.querySelector(`[data-k="${focused}"]`); if (f) f.focus(); }
  }

  return { refresh() { if (!panel.hidden) { render(); load(); } }, render() { if (!panel.hidden) render(); } };
}

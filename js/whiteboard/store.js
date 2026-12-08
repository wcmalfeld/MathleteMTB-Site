// Whiteboard saving (PRD §9). Two places a board can live, behind one interface:
// - "account": a signed-in member's board, saved to Supabase (whiteboard_sessions
//   + whiteboard_pages; supabase/whiteboard.sql). The board for a lab is the
//   member's most recent active board opened from that lab; it's created on the
//   first save, so opening the whiteboard and closing it leaves nothing behind.
// - "local": a scratch board in this browser, for visitors who aren't signed in
//   (or whose account can't save boards). Kept per lab in localStorage.
// Saving sends only the pages that changed. If an account save fails (offline),
// the unsaved pages are kept in localStorage and restored on the next open.
// No DOM here; the save logic is unit-tested by scripts/test-whiteboard.mjs.

import { sortPages } from './pages.js';

const LOCAL = lab => 'mathlete.whiteboard.local.' + lab;
const UNSAVED = (user, lab) => `mathlete.whiteboard.unsaved.${user}.${lab}`;

// A short fingerprint of what would be saved for a page: changes when its title,
// paper, position or any element (id + version) changes.
export function pageSig(p) {
  const els = (p.canvas_state && p.canvas_state.elements) || [];
  let h = 5381;
  const s = `${p.title || ''}|${p.background_type}|${p.page_order}|` + els.map(e => e.id + ':' + e.version + (e.isDeleted ? 'x' : '')).join(',');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return s.length + ':' + h;
}

// What to send: pages to insert (never saved), pages to update (changed), ids to delete.
export function changes(pages, saved) {
  const insert = [], update = [];
  for (const p of pages) {
    if (!saved.has(p.id)) insert.push(p);
    else if (saved.get(p.id) !== pageSig(p)) update.push(p);
  }
  const keep = new Set(pages.map(p => p.id));
  const remove = [...saved.keys()].filter(id => !keep.has(id));
  return { insert, update, remove, any: insert.length + update.length + remove.length > 0 };
}

const row = p => ({ title: p.title, background_type: p.background_type, canvas_state: { elements: (p.canvas_state && p.canvas_state.elements) || [] }, page_order: p.page_order });

function readJSON(storage, key) { try { return JSON.parse(storage.getItem(key) || 'null'); } catch (e) { return null; } }

// ---------------------------------------------------------------- local scratch board
export function localStore({ labId, storage = globalThis.localStorage, reason = 'signed-out' }) {
  const saved = new Map();
  return {
    mode: 'local', reason,
    async load() {
      const s = readJSON(storage, LOCAL(labId));
      const pages = sortPages(s && Array.isArray(s.pages) ? s.pages : []);
      if (s && Array.isArray(s.pages)) for (const p of pages) saved.set(p.id, pageSig(p));
      return { pages, recovered: false };
    },
    async save(pages) {
      const c = changes(pages, saved);
      if (!c.any) return { saved: false };
      storage.setItem(LOCAL(labId), JSON.stringify({ at: Date.now(), pages: pages.map(p => ({ id: p.id, ...row(p) })) }));   // throws when storage is full
      saved.clear(); for (const p of pages) saved.set(p.id, pageSig(p));
      return { saved: true };
    },
    pending: pages => changes(pages, saved).any
  };
}

// ---------------------------------------------------------------- the member's account
// boardId: a particular board (a live session saved by its tutor's browser, or a board
// reopened from the history) instead of the member's own board for this lab. It must
// exist already; it's never created here.
// readOnly: look, don't save (someone else's board, or a session that has ended).
// fresh: a new board for this lab (Boards → New board): nothing is loaded, and it's
// created on the first save like any other.
// course: the course name to file a new board under, or an async function giving it
// (looked up in the catalog only when a board is created).
export function accountStore({ labId, labTitle, course = null, sb, userId, boardId = null, readOnly = false, fresh = false, storage = globalThis.localStorage }) {
  const saved = new Map();          // page id -> signature as last saved to the server
  let board = null;                 // { id, updated_at }
  const key = boardId ? 'live-' + boardId : labId;
  const stash = pages => { try { storage.setItem(UNSAVED(userId, key), JSON.stringify({ at: Date.now(), board: board && board.id, pages: pages.map(p => ({ id: p.id, ...row(p) })) })); } catch (e) { /* storage full: nothing more to do */ } };
  const unstash = () => { try { storage.removeItem(UNSAVED(userId, key)); } catch (e) { /* ignore */ } };
  const must = ({ data, error }) => { if (error) throw new Error(error.message || 'save failed'); return data; };

  return {
    mode: 'account', reason: null, sb, userId, live: !!boardId, readOnly: !!readOnly,
    get boardId() { return board && board.id; },
    async load() {
      if (fresh && !boardId) { board = null; saved.clear(); return { pages: sortPages([]), recovered: false }; }
      const found = boardId
        ? must(await sb.from('whiteboard_sessions').select('id,updated_at').eq('id', boardId).limit(1))
        : must(await sb.from('whiteboard_sessions').select('id,updated_at')
          .eq('student_id', userId).is('tutor_id', null).eq('activity_id', labId).eq('status', 'active')
          .order('updated_at', { ascending: false }).limit(1));
      board = found && found[0] ? found[0] : null;
      let pages = [];
      if (board) {
        const loaded = must(await sb.from('whiteboard_pages').select('id,title,background_type,canvas_state,page_order')
          .eq('session_id', board.id).order('page_order', { ascending: true }).order('created_at', { ascending: true })) || [];
        pages = sortPages(loaded);
        // Signatures of the pages as stored, so a page renumbered by sortPages is saved again.
        for (const p of loaded) saved.set(p.id, pageSig(p));
      } else pages = sortPages([]);
      // Work that couldn't be saved last time (offline), if it's newer than the server's copy.
      const s = readOnly ? null : readJSON(storage, UNSAVED(userId, key));   // nothing to bring back on a board this member only looks at
      if (s && Array.isArray(s.pages) && s.pages.length && (!board || s.board === board.id || !s.board) &&
          (!board || !board.updated_at || s.at > Date.parse(board.updated_at))) {
        return { pages: sortPages(s.pages), recovered: true };
      }
      if (s) unstash();
      return { pages, recovered: false };
    },
    // The board's id, creating the board first if it hasn't been saved yet (an upload needs it).
    async ensureBoard() {
      if (readOnly) throw new Error('This board is view only.');
      if (!board) {
        if (boardId) throw new Error('This session can no longer be saved.');
        let c = course;
        if (typeof c === 'function') { try { c = await c(); } catch (e) { c = null; } }
        const made = must(await sb.from('whiteboard_sessions').insert({ student_id: userId, activity_id: labId, course: c ? String(c).slice(0, 40) : null,
          title: labTitle ? String(labTitle).slice(0, 120) : null, created_by: userId }).select('id,updated_at'));
        board = made[0];
      }
      return board.id;
    },
    async save(pages) {
      if (readOnly) return { saved: false };
      const c = changes(pages, saved);
      if (!c.any) return { saved: false };
      try {
        await this.ensureBoard();
        if (c.remove.length) must(await sb.from('whiteboard_pages').delete().in('id', c.remove));
        if (c.insert.length) must(await sb.from('whiteboard_pages').insert(c.insert.map(p => ({ id: p.id, session_id: board.id, ...row(p) }))));
        for (const p of c.update) {
          const done = must(await sb.from('whiteboard_pages').update(row(p)).eq('id', p.id).select('id'));
          if (!done || !done.length) throw new Error('This board can no longer be saved.');
        }
      } catch (e) {
        stash(pages);
        throw e;
      }
      for (const id of c.remove) saved.delete(id);
      for (const p of [...c.insert, ...c.update]) saved.set(p.id, pageSig(p));
      unstash();
      return { saved: true };
    },
    stash(pages) { if (!readOnly) stash(pages); },
    pending: pages => !readOnly && changes(pages, saved).any
  };
}

// Which store to use on this page: the member's account when they're signed in
// with access, otherwise a scratch board in this browser.
export async function chooseStore({ labId, labTitle, course = null, auth = globalThis.MathleteAuth }) {
  if (!auth || !auth.configured || !auth.hasStoredSession || !auth.hasStoredSession()) return localStore({ labId, reason: 'signed-out' });
  try {
    const sb = await auth.client();
    const { data } = await sb.auth.getSession();
    const user = data && data.session && data.session.user;
    if (!user) return localStore({ labId, reason: 'signed-out' });
    const access = await sb.rpc('has_tool_access');
    if (access.error || access.data !== true) return localStore({ labId, reason: 'no-access' });
    return accountStore({ labId, labTitle, course, sb, userId: user.id });
  } catch (e) {
    return localStore({ labId, reason: 'offline' });
  }
}

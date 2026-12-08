// The Live panel: live tutoring on the whiteboard (PRD §3, §7, §8; Phase 2 of
// product-specs/whiteboardPlan.md). Attached by workspace.js for signed-in members.
//
// Tutor: open a lab → Whiteboard → Live → pick a student → Start live session →
//   send the link (or the student opens the same lab's whiteboard) → let them in
//   from the waiting room → both draw on the same board. In the session the tutor
//   can turn "Student can draw" on or off, protect their own drawing, remove the
//   student, close or reopen the invitation, leave (the session stays open to
//   resume) or end it. The tutor's browser saves the session's pages, and acts as
//   referee for protected work and for drawing while drawing is off.
// Student: open the lab → Whiteboard → the live session shows → Join → wait to be
//   let in → draw (or watch, when drawing is off). Leave takes them back to their
//   own board.
// Live cursors and the laser pointer use the drawing engine's own collaborator
// display; each person keeps one colour. The connection shows as Live,
// Reconnecting… or Offline, and nothing drawn while offline is thrown away.

import { createLive, readPages, seed, writePages, colourFor, readInstruments, writeInstrument } from './live.js';
import { bindPage, refereeChanges, lockFor } from './binding.js';
import { sessionApi, inviteLink, joinIdFrom } from './session.js';
import { accountStore } from './store.js';
import { newPage } from './pages.js';

const POLL_TUTOR = 4000, POLL_WAIT = 3000, POLL_STUDENT = 15000, POLL_IDLE = 10000, SEED_WAIT = 1500;
const CONN = {
  connecting: ['Connecting…', 'Joining the live session…'],
  connected: ['Live', 'Connected: changes are shared as you draw.'],
  reconnecting: ['Reconnecting…', 'Reconnecting: keep drawing, it will be sent when the connection is back.'],
  offline: ['Offline', 'Offline: your drawing stays on this screen and is sent when you’re back online.']
};

export function attachLive(ws) {
  const { h, icon, tool, X } = ws;
  const base = ws.store;
  if (!base || base.mode !== 'account' || !base.sb) {
    // Live sessions need an account (no guest links).
    return { join() { ws.say('Sign in to join your tutor’s live session.', 'warn'); }, get state() { return 'off'; } };
  }
  const me = base.userId, db = sessionApi({ sb: base.sb, me });

  // ------------------------------------------------------------ elements
  const liveBtn = tool('live', 'Live', { class: 'mwb-tool mwb-live-btn', 'aria-expanded': 'false', 'aria-controls': 'mwb-live', title: 'Live session with your tutor or student' });
  const drawBtn = tool('pencil', 'Student can draw: on', { class: 'mwb-tool mwb-draw-btn', 'aria-pressed': 'true', hidden: true });
  ws.tools.prepend(liveBtn, drawBtn);
  const conn = h('span', { class: 'mwb-conn', role: 'status', hidden: true });
  ws.bar.insertBefore(conn, ws.bar.querySelector('.mwb-status'));
  const panel = h('aside', { class: 'mwb-live', id: 'mwb-live', 'aria-label': 'Live session', hidden: true });
  ws.main.appendChild(panel);
  const miniLive = h('span', { class: 'mwb-mini-live', hidden: true }, 'Live');
  const miniTitle = ws.mini.querySelector('.mwb-mini-title');
  miniTitle.after(miniLive);

  // ------------------------------------------------------------ state
  let role = null, myName = null, isTutor = false;
  let state = 'idle';                       // idle | waiting | live
  let session = null, rt = null, ctrl = null, binding = null, pageId = null;
  let rows = [], peers = new Map(), cursors = new Map(), protect = true, canDraw = true, studentsCanDraw = true, hasBoard = false;
  let students = [], pick = '', openList = [], invites = [], tutorNames = new Map(), note = '', confirmEnd = false, busy = false;
  let pollTimer = null, lastCheck = 0, checking = false, recheck = false, leaving = false;
  const ready = init();

  async function init() {
    try {
      [role, myName] = await Promise.all([db.role(), db.myName()]);
      isTutor = role === 'tutor' || role === 'admin';
      await refreshLists();
      // A student whose tutor has started a session on this lab sees it straight away.
      if (!isTutor && invites.some(s => !s.activity_id || s.activity_id === ws.labId)) setPanel(true);
    } catch (e) { note = 'Live sessions aren’t available right now.'; }
    render();
  }
  async function refreshLists() {
    if (isTutor) {
      [students, openList] = await Promise.all([db.students(), db.openSessions()]);
      if (!pick && students[0]) pick = students[0].id;
      const n = await db.names(openList.map(s => s.student_id));
      for (const s of openList) s.who = n.get(s.student_id) || 'Student';
    } else {
      invites = await db.invitations();
      tutorNames = await db.names(invites.map(s => s.tutor_id));
    }
  }

  // ------------------------------------------------------------ the panel
  ws.side('live', () => setPanel(false));      // the Live and Boards panels share the right-hand side
  function setPanel(open) {
    if (open) ws.sideOpened('live');
    panel.hidden = !open;
    if (open && state === 'idle') poll(POLL_IDLE, async () => { if (panel.hidden || state !== 'idle' || !ws.mode) return; await refreshLists(); render(); });
    liveBtn.setAttribute('aria-expanded', String(open));
    ws.layer.classList.toggle('has-live', open);
    if (ws.api) requestAnimationFrame(() => ws.api.refresh());
  }
  liveBtn.addEventListener('click', async () => { setPanel(panel.hidden); if (!panel.hidden && state === 'idle') { await refreshLists().catch(() => {}); render(); } });

  // Panel buttons: one action at a time; while it runs the panel says it's busy and its buttons are disabled.
  const btn = (text, onclick, attrs = {}) => h('button', { type: 'button', class: 'mwb-btn', ...attrs, disabled: !!attrs.disabled || busy,
    onclick: async e => { if (busy) return; setBusy(true); try { await onclick(e); } catch (err) { note = friendly(err); } finally { setBusy(false); } } }, text);
  function setBusy(on) { busy = on; if (on) panel.setAttribute('aria-busy', 'true'); else panel.removeAttribute('aria-busy'); render(); }
  const friendly = err => (/invite_open|row-level security|violates/i.test(err && err.message) ? 'That isn’t possible right now (the invitation may be closed, or the session ended).' : 'Something went wrong. Check your connection and try again.');
  const looks = new Map();
  const lookOf = id => {
    const slot = session && id === session.tutor_id ? 0 : 1 + Math.max(0, rows.filter(r => r.role === 'student').findIndex(r => r.user_id === id));
    const k = id + ':' + slot;
    if (!looks.has(k)) looks.set(k, colourFor(id, slot));
    return looks.get(k);
  };
  const colorOf = id => lookOf(id).color;
  const nameOf = id => (rows.find(r => r.user_id === id) || {}).name || (peers.get(id) || {}).name || tutorNames.get(id) || 'Someone';

  // The panel is rebuilt only when what it shows has changed, so polling never swallows a click.
  let shown = '';
  function render() {
    renderBar();
    const key = JSON.stringify([busy, state, isTutor, note, confirmEnd, hasBoard, canDraw, protect, studentsCanDraw, session, rows, [...peers.keys()].sort(),
      students, pick, openList.map(s => [s.id, s.who, s.title, s.activity_id]), invites, [...tutorNames]]);
    if (key === shown) return;
    shown = key;
    const focused = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    const kids = [];
    if (state === 'live') kids.push(...(isTutor ? tutorLive() : studentLive()));
    else if (state === 'waiting') kids.push(...waiting());
    else kids.push(...(isTutor ? tutorIdle() : studentIdle()));
    if (note) kids.push(h('p', { class: 'mwb-live-note', role: 'status' }, note));
    panel.replaceChildren(h('h2', { class: 'mwb-live-title' }, state === 'live' ? 'Live with ' + otherName() : state === 'waiting' ? 'Waiting room' : 'Live session'), ...kids);
    if (focused) { const f = panel.querySelector(`[data-k="${focused}"]`); if (f) f.focus(); }
  }
  function renderBar() {
    liveBtn.classList.toggle('is-on', state === 'live');
    drawBtn.hidden = !(state === 'live' && isTutor);
    drawBtn.disabled = busy;
    drawBtn.setAttribute('aria-pressed', String(studentsCanDraw));
    drawBtn.querySelector('.mwb-tool-text').textContent = 'Student can draw: ' + (studentsCanDraw ? 'on' : 'off');
    drawBtn.setAttribute('aria-label', 'Student can draw: ' + (studentsCanDraw ? 'on' : 'off'));
    conn.hidden = miniLive.hidden = state !== 'live';
  }
  const otherName = () => (isTutor ? (rows.find(r => r.role === 'student') || {}).name || 'your student' : nameOf(session && session.tutor_id));

  function tutorIdle() {
    const out = [h('p', null, 'Teach on this board with one of your students. They join from this lab’s whiteboard or from a link you send, and you let them in.')];
    if (!students.length) out.push(h('p', { class: 'mwb-note' }, 'You have no students assigned yet.'));
    else {
      const sel = h('select', { id: 'mwb-live-student', class: 'mwb-select', 'data-k': 'student', onchange: e => { pick = e.target.value; } },
        students.map(s => h('option', { value: s.id, selected: s.id === pick }, s.name)));
      out.push(h('div', { class: 'mwb-live-form' }, h('label', { for: 'mwb-live-student' }, 'Student'), sel,
        btn('Start live session', async () => { const s = await db.start({ studentId: pick || sel.value, labId: ws.labId, title: ws.labTitle }); await goLive(s, { fresh: true }); }, { class: 'mwb-btn mwb-btn--go', 'data-k': 'start' })));
    }
    if (openList.length) {
      out.push(h('h3', null, 'Still open'), h('ul', { class: 'mwb-live-list' }, openList.map(s => h('li', null,
        h('span', null, `With ${s.who}`, s.title ? h('small', null, ' · ' + s.title) : null),
        h('span', { class: 'mwb-live-acts' },
          btn('Resume', () => (s.activity_id && s.activity_id !== ws.labId ? go(s) : goLive(s)), { 'data-k': 'resume-' + s.id }),
          btn('End', async () => { await db.end(s.id); await refreshLists(); }, { 'data-k': 'end-' + s.id }))))));
    }
    return out;
  }
  function studentIdle() {
    if (!invites.length) return [h('p', null, 'No live session right now. When your tutor starts one, it shows here.'), btn('Check again', refreshLists, { 'data-k': 'again' })];
    return [...invites.map(s => h('div', { class: 'mwb-live-card' },
      h('p', null, `${tutorNames.get(s.tutor_id) || 'Your tutor'} started a live session`, s.title ? ` (${s.title})` : '', '.'),
      s.invite_open ? btn(s.activity_id && s.activity_id !== ws.labId ? 'Go to the session' : 'Join', () => joinSession(s), { class: 'mwb-btn mwb-btn--go', 'data-k': 'join-' + s.id })
        : h('p', { class: 'mwb-note' }, 'The invitation is closed. Ask your tutor to reopen it.'))),
    btn('Check again', refreshLists, { 'data-k': 'again' })];
  }
  function waiting() {
    return [h('p', { class: 'mwb-live-wait' }, `Waiting for ${nameOf(session.tutor_id)} to let you in…`),
      btn('Stop waiting', async () => { stopPoll(); state = 'idle'; session = null; note = ''; clearHash(); await refreshLists(); }, { 'data-k': 'stop' })];
  }
  function people() {
    const list = rows.filter(r => r.admitted);
    return h('ul', { class: 'mwb-people' }, list.map(r => {
      const online = r.user_id === me || peers.has(r.user_id);
      const acts = isTutor && r.role === 'student' ? h('span', { class: 'mwb-live-acts' },
        btn(r.can_draw ? 'Can draw' : 'View only', () => setDraw([r.user_id], !r.can_draw), { 'aria-pressed': String(r.can_draw), 'aria-label': `${r.name} can draw`, 'data-k': 'draw-' + r.user_id }),
        btn('Remove', () => removeOne(r), { class: 'mwb-btn mwb-btn--danger', 'data-k': 'rm-' + r.user_id })) : null;
      return h('li', { class: online ? 'is-online' : '' },
        h('span', { class: 'mwb-dot', style: `background:${colorOf(r.user_id)}`, 'aria-hidden': 'true' }),
        h('span', { class: 'mwb-person' }, r.user_id === me ? `${r.name} (you)` : r.name, h('small', null, ` · ${r.role === 'tutor' ? 'Tutor' : 'Student'} · ${online ? 'online' : 'offline'}`)),
        acts);
    }));
  }
  function tutorLive() {
    const out = [h('h3', null, 'People'), people()];
    const queue = rows.filter(r => !r.admitted);
    if (queue.length) {
      out.push(h('h3', null, 'Waiting room'), h('ul', { class: 'mwb-live-list' }, queue.map(r => h('li', null, h('span', null, `${r.name} wants to join`),
        h('span', { class: 'mwb-live-acts' },
          btn('Let in', async () => { await db.admit(session.id, r.user_id, studentsCanDraw); rows = await db.participants(session.id); }, { class: 'mwb-btn mwb-btn--go', 'data-k': 'admit-' + r.user_id }),
          btn('Not now', async () => { await db.remove(session.id, r.user_id); rows = await db.participants(session.id); }, { 'data-k': 'decline-' + r.user_id }))))));
    }
    const link = inviteLink(session);
    out.push(h('h3', null, 'Invitation'),
      h('p', { class: 'mwb-note' }, session.invite_open ? 'Send this link to your student. Only they can use it, and you let them in.' : 'The invitation is closed: your student can’t ask to join until you reopen it.'),
      h('div', { class: 'mwb-live-form' },
        h('input', { type: 'text', readonly: true, value: link, 'aria-label': 'Invitation link', class: 'mwb-live-link', 'data-k': 'link', onfocus: e => e.target.select() }),
        btn('Copy link', async () => { await navigator.clipboard.writeText(link); note = 'Link copied.'; }, { 'data-k': 'copy', disabled: !session.invite_open }),
        btn(session.invite_open ? 'Close invitation' : 'Reopen invitation', async () => { session = { ...session, ...(await db.update(session.id, { invite_open: !session.invite_open })) }; }, { 'data-k': 'invite' })),
      h('label', { class: 'mwb-live-check' },
        h('input', { type: 'checkbox', checked: protect, 'data-k': 'protect', onchange: e => setProtect(e.target.checked) }),
        ' Protect my drawing (your student can’t change or erase it)'));
    out.push(confirmEnd
      ? h('div', { class: 'mwb-form', role: 'group', 'aria-label': 'End the session' },
        h('p', null, 'End the session for everyone? Its pages stay saved.'),
        h('div', { class: 'mwb-form-row' }, btn('End session', endSession, { class: 'mwb-btn mwb-btn--danger', 'data-k': 'end-yes' }), btn('Keep going', () => { confirmEnd = false; }, { 'data-k': 'end-no' })))
      : h('div', { class: 'mwb-form-row' },
        btn('Leave', () => leave('You left the session. It stays open: resume it from Live.'), { title: 'The session stays open to resume', 'data-k': 'leave' }),
        btn('End session', () => { confirmEnd = true; }, { class: 'mwb-btn mwb-btn--danger', 'data-k': 'end' })));
    return out;
  }
  function studentLive() {
    return [h('h3', null, 'People'), people(),
      h('p', { class: 'mwb-note' }, !hasBoard ? 'Getting the board from your tutor…' : canDraw ? 'You can draw on this board.' : 'View only: your tutor has turned drawing off for now.'),
      protect ? h('p', { class: 'mwb-note' }, 'Your tutor’s drawing is protected, so it can’t be changed by mistake.') : null,
      btn('Leave session', () => leave(''), { 'data-k': 'leave' })].filter(Boolean);
  }

  // ------------------------------------------------------------ joining
  const clearHash = () => { if (joinIdFrom(location.hash)) history.replaceState(null, '', location.pathname + location.search); };
  const go = s => { location.href = inviteLink(s); };     // the session is on another lab
  async function joinSession(s) {
    s = (await db.get(s.id)) || s;            // the invitation may have changed since the list was read
    if (s.activity_id && s.activity_id !== ws.labId) return go(s);
    if (s.status !== 'active') { note = 'This session has ended.'; return; }
    if (isTutor && s.tutor_id === me) return goLive(s);
    if (s.student_id !== me) { note = 'This invitation is for another student.'; return; }
    session = s;
    const r = await db.myRow(s.id);
    if (r && r.admitted) return goLive(s);
    if (!r) {
      if (!s.invite_open) { note = 'The invitation is closed. Ask your tutor to reopen it.'; session = null; return; }
      await db.knock(s.id);
    }
    state = 'waiting'; note = ''; setPanel(true); render();
    poll(POLL_WAIT, async () => {
      const [row, now] = await Promise.all([db.myRow(s.id), db.get(s.id)]);
      if (!now || now.status !== 'active') { stopPoll(); state = 'idle'; session = null; note = 'Your tutor ended the session.'; render(); return; }
      if (row && row.admitted) { stopPoll(); await goLive(now); return; }
      if (!row) { stopPoll(); state = 'idle'; session = null; note = 'Your tutor didn’t let you in this time.'; await refreshLists(); render(); }
    });
  }
  async function join(id) {
    await ready;
    await ws.open('full');
    setPanel(true);
    try {
      const s = await db.get(id);
      if (!s) { note = 'This invitation isn’t for this account, or it has ended.'; clearHash(); render(); return; }
      setBusy(true);
      await joinSession(s);
    } catch (e) { note = friendly(e); } finally { setBusy(false); }
  }

  // ------------------------------------------------------------ in the session
  // fresh: a session just started here (nobody else can have its board yet).
  async function goLive(s, { fresh = false } = {}) {
    stopPoll();
    session = s; protect = s.protect_tutor_work !== false; hasBoard = false; confirmEnd = false; note = '';
    let saved = null;
    if (isTutor && s.tutor_id === me) {
      await db.enterAsTutor(s);
      rows = await db.participants(s.id);
      const st = rows.filter(r => r.role === 'student' && r.admitted);
      studentsCanDraw = st.length ? st.every(r => r.can_draw) : studentsCanDraw;
      const store = accountStore({ labId: ws.labId, labTitle: ws.labTitle, sb: base.sb, userId: me, boardId: s.id });
      saved = { store, loaded: await store.load() };
    } else {
      isTutor = false;
      const r = await db.myRow(s.id);
      if (!r || !r.admitted) { note = 'You haven’t been let in yet.'; return; }
      canDraw = r.can_draw;
      rows = await db.participants(s.id).catch(() => []);
    }
    rt = createLive({ Y: X.Y, sb: base.sb, me, name: myName || (isTutor ? 'Tutor' : 'Student'), role: isTutor ? 'tutor' : 'student', sessionId: s.id, epoch: s.channel_epoch || 0, canSend: isTutor || canDraw, handlers });
    rt.restore(Date.parse(s.updated_at) || 0);      // this browser's copy, if it's newer than the last save
    hasBoard = !!readPages(rt.doc).length;
    ctrl = makeCtrl(saved ? saved.store : { mode: 'live', reason: null, save: async () => ({ saved: false }), pending: () => false, stash() {} });
    await ws.enterLive(ctrl);
    rt.doc.getMap('meta').observe(onMeta);
    const startBoard = () => {
      // Saved drawing goes through the engine's repair (restoreElements) first, as it does when a
      // board opens: an old or damaged element would otherwise reach everyone's screen as it is.
      const fix = p => ({ ...p, canvas_state: { ...(p.canvas_state || {}), elements: X.restoreElements((p.canvas_state && p.canvas_state.elements) || [], null) } });
      const pages = saved.loaded.pages.length ? saved.loaded.pages.map(fix) : [newPage()];
      seed(rt.doc, pages, pages[0].id);
      if (saved.loaded.recovered) ws.changed();
    };
    if (isTutor && fresh && !hasBoard) startBoard();
    ws.setViewOnly(!drawable());              // nobody draws until the board is here (it would land on a page nobody else has)
    clearHash();
    state = 'live';
    if (!window.matchMedia('(max-width: 760px)').matches) setPanel(true);   // on a phone the board gets the whole screen
    status(rt.status); render();
    await rt.start();
    if (isTutor) {
      // Nobody else has the board yet: start it from the saved pages.
      const mine = rt;
      if (!hasBoard) setTimeout(() => { if (rt === mine && !readPages(rt.doc).length) startBoard(); }, SEED_WAIT);
      poll(POLL_TUTOR, async () => { rows = await db.participants(s.id); render(); drawCursors(); });
    } else poll(POLL_STUDENT, () => check(true));
  }
  function makeCtrl(store) {
    const placeholder = newPage();
    const rt = currentRt();                  // this session's channel, even while leaving
    const metaMap = () => rt.doc.getMap('meta');
    return {
      isTutor, store, doc: rt.doc, sessionId: session.id,
      pages: () => { const p = readPages(rt.doc); return p.length ? p : [placeholder]; },
      currentId: () => metaMap().get('current') || placeholder.id,
      bind(id) {
        if (binding) binding.unbind();
        pageId = id;
        const ymap = rt.doc.getMap('p:' + id);
        binding = bindPage({
          api: ws.api, ymap, me, reconcileElements: X.reconcileElements, CaptureUpdateAction: X.CaptureUpdateAction,
          guard: isTutor ? (changes, origin) => refereeChanges(changes, { origin, me, protect, tutorIds: [me], canDraw: id2 => { const r = rows.find(x => x.user_id === id2); return !r || (r.admitted && r.can_draw); } }) : null,
          decorate: isTutor ? null : el => lockFor({ protect, tutorIds: [session.tutor_id], ymap })(el)
        });
        binding.load();
        drawCursors();
      },
      push() { if (binding && (isTutor || canDraw)) binding.pushLocal(); if (!rt.stopped) rt.flush(); },
      local() { if (binding && (isTutor || canDraw)) binding.pushLocal(); },
      setPages(pages, id) { writePages(rt.doc, pages, id); ws.changed(); },
      setCurrent(id) { rt.doc.transact(() => metaMap().set('current', id), 'local'); ws.changed(); },
      pointer(p) {
        if (!(isTutor || canDraw) || !p || !p.pointer) return;
        rt.cursor({ x: Math.round(p.pointer.x), y: Math.round(p.pointer.y), tool: p.pointer.tool === 'laser' ? 'laser' : 'pointer', button: p.button === 'down' ? 'down' : 'up', page: pageId });
      },
      stash() { rt.stash(); },
      unbind() { if (binding) binding.unbind(); binding = null; },
      // The ruler, protractor and compass, shared by everyone in the session (instruments.js setShared).
      instruments: {
        read: () => readInstruments(rt.doc),
        write: (kind, state) => { if (isTutor || canDraw) writeInstrument(rt.doc, kind, state); },
        subscribe(fn) {
          const m = rt.doc.getMap('inst');
          const f = (ev, tr) => { if (tr.origin !== 'local') fn(); };
          m.observe(f);
          return () => m.unobserve(f);
        },
        canMove: () => drawable()
      }
    };
  }
  const drawable = () => hasBoard && (isTutor || canDraw);
  const currentRt = () => rt;
  function onMeta() {
    if (!hasBoard && readPages(rt.doc).length) { hasBoard = true; ws.refreshLive(); ws.setViewOnly(!drawable()); render(); return; }
    ws.refreshLive();
  }
  const handlers = {
    onStatus: s => status(s),
    onPeers: p => { peers = p; for (const id of [...cursors.keys()]) if (!peers.has(id)) cursors.delete(id); drawCursors(); render(); },
    onCursor: m => { cursors.set(m.from, m); drawCursors(); },
    onRemote: () => ws.changed(),
    onTrouble: () => check(false),
    onControl: (m, from) => {
      if (!session || from !== session.tutor_id || from === me) return;
      if (m.kind === 'ended') return leave('Your tutor ended the session. Your own board is back.');
      if (m.kind === 'settings') { protect = !!m.protect; if (binding) binding.redecorate(); render(); return; }
      if (m.kind === 'rotate') {
        if ((m.removed || []).includes(me)) return leave('Your tutor removed you from the session.');
        return check(true);
      }
    }
  };
  function status(s) {
    const [text, long] = CONN[s] || CONN.connecting;
    conn.textContent = text; conn.title = long; conn.dataset.state = s;
    miniLive.textContent = s === 'connected' ? 'Live' : text; miniLive.dataset.state = s; miniLive.title = long;
  }
  // Is the session still on, am I still in it, and has the channel moved on?
  async function check(force) {
    if (checking && force) recheck = true;     // something changed while checking: look again straight after
    if (!rt || checking || (!force && Date.now() - lastCheck < 3000)) return;
    checking = true; lastCheck = Date.now();
    try {
      const s = await db.get(session.id);
      if (!s || s.status !== 'active') { checking = false; return leave(isTutor ? 'This session has ended.' : 'Your tutor ended the session. Your own board is back.'); }
      if (!isTutor) {
        const r = await db.myRow(s.id);
        if (!r || !r.admitted) { checking = false; return leave('Your tutor removed you from the session.'); }
        if (r.can_draw !== canDraw) { canDraw = r.can_draw; rt.setCanSend(canDraw); ws.setViewOnly(!drawable()); }
        if (s.protect_tutor_work !== protect) { protect = s.protect_tutor_work; if (binding) binding.redecorate(); }
        rows = await db.participants(s.id).catch(() => rows);
      }
      session = s;
      if ((s.channel_epoch || 0) !== rt.epoch) await rt.moveTo(s.channel_epoch || 0);
      render();
    } catch (e) { /* offline: the channel's own retry carries on */ }
    checking = false;
    if (recheck && rt) { recheck = false; check(true); }
  }

  // ------------------------------------------------------------ cursors
  function drawCursors() {
    if (!ws.api || state !== 'live') return;
    const map = new Map();
    for (const [id, p] of peers) {
      const c = cursors.get(id), color = colorOf(id);
      map.set(id, { id: lookOf(id).key, username: p.name || nameOf(id), color: { background: color, stroke: color },
        ...(c && c.page === pageId ? { pointer: { x: c.x, y: c.y, tool: c.tool }, button: c.button } : {}) });
    }
    ws.setCollaborators(map);
  }

  // ------------------------------------------------------------ the tutor's controls
  async function rotate(removed = []) {
    const s2 = await db.nextEpoch(session);
    rt.control({ kind: 'rotate', epoch: s2.channel_epoch, removed });
    session = { ...session, ...s2 };
    await new Promise(r => setTimeout(r, 200));            // let the message go before leaving the old channel
    await rt.moveTo(s2.channel_epoch);
  }
  async function setDraw(ids, on) {
    await db.setCanDraw(session.id, ids, on);
    rows = rows.map(r => (ids.includes(r.user_id) ? { ...r, can_draw: on } : r));
    const st = rows.filter(r => r.role === 'student' && r.admitted);
    studentsCanDraw = st.length ? st.every(r => r.can_draw) : on;
    await rotate();
    note = on ? 'Your student can draw.' : 'Drawing is off: your student can watch but not draw.';
  }
  drawBtn.addEventListener('click', async () => {
    if (busy || !session) return;
    setBusy(true);
    try {
      const on = !studentsCanDraw;
      const ids = rows.filter(r => r.role === 'student').map(r => r.user_id);
      if (ids.length) await setDraw(ids, on); else { studentsCanDraw = on; }
    } catch (e) { note = friendly(e); } finally { setBusy(false); }
  });
  async function removeOne(r) {
    await db.remove(session.id, r.user_id);
    rows = rows.filter(x => x.user_id !== r.user_id);
    await rotate([r.user_id]);
    note = `${r.name} has left the session. They can ask to join again while the invitation is open.`;
  }
  async function setProtect(on) {
    protect = !!on;
    session = { ...session, ...(await db.update(session.id, { protect_tutor_work: protect })) };
    rt.control({ kind: 'settings', protect });
    note = protect ? 'Your drawing is protected.' : 'Your student can change your drawing too.';
    render();
  }
  async function endSession() {
    rt.flush();
    await db.end(session.id);
    rt.control({ kind: 'ended' });
    await new Promise(r => setTimeout(r, 200));
    await leave('Session ended. Its pages are saved.');
  }

  // ------------------------------------------------------------ leaving
  async function leave(message) {
    if (leaving) return;
    leaving = true;
    stopPoll();
    const was = rt;
    state = 'idle'; note = message || ''; confirmEnd = false;
    cursors.clear(); peers = new Map();
    try { await ws.leaveLive(); } catch (e) { console.error('Whiteboard: leaving the live session', e); }
    hasBoard = false; rt = null;
    if (was) { was.clearStash(); await was.stop(); }     // the copy kept for a refresh isn't needed once you've left
    leaving = false;
    binding = null; ctrl = null; session = null; rows = [];
    clearHash();
    await refreshLists().catch(() => {});
    if (role === 'tutor' || role === 'admin') isTutor = true;
    render();
  }

  let pollGen = 0;
  function poll(every, fn) {
    stopPoll();
    const gen = ++pollGen;
    const tick = async () => { try { await fn(); } catch (e) { /* try again next time */ } if (gen === pollGen) pollTimer = setTimeout(tick, every); };
    pollTimer = setTimeout(tick, every);
  }
  function stopPoll() { pollGen++; clearTimeout(pollTimer); pollTimer = null; }

  // Resume a session this tutor ran (from the Boards panel): here if it's this lab's, otherwise on its own lab.
  async function resume(s) {
    await ready;
    const now = (await db.get(s.id)) || s;
    if (now.activity_id && now.activity_id !== ws.labId) return go(now);
    if (now.status !== 'active' || now.tutor_id !== me) throw new Error('This session can’t be resumed.');
    setPanel(true);
    setBusy(true);
    try { await goLive(now); } finally { setBusy(false); }
  }

  render();
  return { join, resume, get state() { return state; }, get session() { return session; }, get live() { return rt; } };
}

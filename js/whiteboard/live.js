// Live whiteboard: the shared board (a Yjs document) and the private Realtime
// channel it travels over (Phase 2 of product-specs/whiteboardPlan.md).
//
// The document
// - meta: 'pages' (each page's id, title, paper and order) and 'current' (the page
//   everyone is on). Only the tutor's browser writes meta.
// - one map per page, 'p:<page id>', with one entry per drawn element (binding.js).
// - 'inst': the ruler, protractor and compass that are out, and where (instruments.js),
//   written by whoever moves them (anyone who can draw). Not saved with the pages.
//
// The channel: 'wb:<session id>:<epoch>', private, so supabase/whiteboard.sql
// decides who may receive (admitted participants) and who may send (those who may
// draw). When the tutor changes someone's permissions the epoch moves on and
// everyone still allowed in moves to the new channel (moveTo).
// Messages:
// - 'yjs'     a drawing update (base64), split into parts when large;
// - 'sync'    catching someone up: the part of the document they don't have yet;
// - 'cursor'  where someone's pointer is (and the laser pointer);
// - 'control' the tutor's instructions: rotate (move channel), settings, ended.
// Catching up: everyone shows their state vector in presence; when someone joins
// (or rejoins after a dropped connection, or refreshes it every 20 s), the others
// send them what they're missing, and get what they're missing back. Nothing is
// lost while the connection is down: the document keeps it and sends it on return.
// No DOM; unit-tested by scripts/test-whiteboard.mjs with a stand-in channel.

import { sortPages } from './pages.js';
import { INSTRUMENT_KINDS, cleanInstrument } from './geometry.js';

export const topicFor = (id, epoch = 0) => `wb:${id}:${epoch}`;
// Each person's colour. The drawing engine colours a collaborator's pointer from a hash of
// their id (one of 37 hues), so we give it a key that lands on the hue we chose for them:
// the tutor orange, students blue, green, purple… (never the same for tutor and student).
export const HUES = [2, 21, 12, 28, 33, 18];          // × 10 degrees
const engineHash = s => { let t = 0; for (let i = 0; i < s.length; i++) t = (t << 5) - t + s.charCodeAt(i); return t; };
export const hueOfKey = key => (Math.abs(engineHash(key)) % 37) * 10;
export function colourFor(userId, slot) {
  const hue = HUES[slot % HUES.length] * 10;
  let key = userId;
  for (let n = 0; n < 2000 && hueOfKey(key) !== hue; n++) key = userId + '#' + n;
  return { key, color: `hsl(${hueOfKey(key)}, 100%, 83%)` };
}
export const PART = 60000;                 // characters per message part (Realtime messages are limited in size)
const REFRESH = 20000, PUSH_EVERY = 40, CURSOR_EVERY = 50, REJOIN_AFTER = 500, STUCK = 15000, LEAVE_WAIT = 2000;

export function toB64(u) {
  let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}
export const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

// Split a long base64 string into message parts, and put them back together.
export function split(u, size = PART) {
  if (u.length <= size) return [{ u }];
  const id = Math.random().toString(36).slice(2, 10), n = Math.ceil(u.length / size);
  return Array.from({ length: n }, (_, i) => ({ u: u.slice(i * size, (i + 1) * size), id, i, n }));
}
export function joiner(now = () => Date.now()) {
  const open = new Map();
  return msg => {
    if (!msg || typeof msg.u !== 'string') return null;
    if (!msg.n) return msg.u;
    for (const [k, v] of open) if (now() - v.at > 30000) open.delete(k);     // parts that never completed
    const key = (msg.from || '') + ':' + msg.id;
    const got = open.get(key) || { at: now(), parts: new Array(msg.n) };
    got.parts[msg.i] = msg.u; open.set(key, got);
    if (got.parts.filter(p => typeof p === 'string').length < msg.n) return null;
    open.delete(key);
    return got.parts.join('');
  };
}

// The document's pages, as the workspace keeps them (elements from each page's map).
export const metaOf = p => ({ id: p.id, title: p.title || null, background_type: p.background_type, page_order: p.page_order });
export function readPages(doc) {
  const list = doc.getMap('meta').get('pages') || [];
  if (!list.length) return [];              // not here yet (the tutor's browser hasn't sent it)
  return sortPages(list.map(p => ({ ...p, canvas_state: { elements: [...doc.getMap('p:' + p.id).values()].filter(e => !e.isDeleted) } })));
}
// Start the shared document from saved pages (the tutor's browser, when nobody else has it).
export function seed(doc, pages, currentId, origin = 'local') {
  doc.transact(() => {
    const meta = doc.getMap('meta');
    meta.set('pages', pages.map(metaOf));
    meta.set('current', currentId || (pages[0] && pages[0].id));
    for (const p of pages) {
      const m = doc.getMap('p:' + p.id);
      for (const e of (p.canvas_state && p.canvas_state.elements) || []) if (!m.has(e.id)) m.set(e.id, JSON.parse(JSON.stringify(e)));
    }
  }, origin);
}
// The tutor changes the pages (add, rename, reorder, paper…) or moves everyone to another page.
export function writePages(doc, pages, currentId, origin = 'local') {
  doc.transact(() => {
    const meta = doc.getMap('meta');
    const next = pages.map(metaOf);
    if (JSON.stringify(next) !== JSON.stringify(meta.get('pages'))) meta.set('pages', next);
    if (currentId && meta.get('current') !== currentId) meta.set('current', currentId);
    for (const p of pages) {          // a new or duplicated page brings its drawing with it
      const m = doc.getMap('p:' + p.id);
      if (m.size === 0) for (const e of (p.canvas_state && p.canvas_state.elements) || []) m.set(e.id, JSON.parse(JSON.stringify(e)));
    }
  }, origin);
}

// The instruments that are out in the session (checked: anything malformed is left out).
export function readInstruments(doc) {
  const m = doc.getMap('inst'), out = {};
  for (const k of INSTRUMENT_KINDS) { const st = cleanInstrument(k, m.get(k)); if (st) out[k] = st; }
  return out;
}
// Put an instrument out, move it (state), or put it away (null).
export function writeInstrument(doc, kind, state, origin = 'local') {
  if (!INSTRUMENT_KINDS.includes(kind)) return;
  const st = state === null ? null : cleanInstrument(kind, state);
  if (state !== null && !st) return;
  doc.transact(() => { const m = doc.getMap('inst'); if (st) m.set(kind, st); else if (m.has(kind)) m.delete(kind); }, origin);
}

// ------------------------------------------------------------------ the channel
// handlers: onStatus(status), onPeers(Map user_id -> { name, role }), onCursor(msg),
// onControl(msg, from), onRemote(origin), onJoined(), onTrouble(status).
export function createLive({ Y, sb, me, name, role, sessionId, epoch = 0, canSend = true, handlers = {}, storage = globalThis.localStorage, online = () => globalThis.navigator ? navigator.onLine !== false : true }) {
  const doc = new Y.Doc();
  const join = joiner();
  let ch = null, status = 'connecting', stopped = false, outbox = [], pushTimer = null, refreshTimer = null, lastCursor = 0, cursorTimer = null, pendingCursor = null, rejoinTimer = null, rejoining = false, statusAt = Date.now();
  const peers = new Map();
  const call = (k, ...a) => { try { if (handlers[k]) handlers[k](...a); } catch (e) { console.error('Whiteboard live:', e); } };
  const setStatus = s => { if (s !== status) { status = s; statusAt = Date.now(); call('onStatus', s); } };
  // Leave a channel without waiting long: on a dead connection the library's goodbye can hang.
  const drop = c => (c ? Promise.race([Promise.resolve().then(() => sb.removeChannel(c)).catch(() => {}), new Promise(r => setTimeout(r, LEAVE_WAIT))]) : Promise.resolve());
  const ready = () => ch && status === 'connected';

  doc.on('update', (u, origin) => {
    if (origin === 'local') { outbox.push(u); if (!pushTimer) pushTimer = setTimeout(flush, PUSH_EVERY); }
    else call('onRemote', origin);
  });
  function send(event, payload) {
    if (!ready()) return false;
    ch.send({ type: 'broadcast', event, payload: { ...payload, from: me } }).catch(() => {});
    return true;
  }
  function sendUpdate(event, u, extra = {}) {
    for (const part of split(toB64(u))) if (!send(event, { ...extra, ...part })) return false;
    return true;
  }
  // Send what's been drawn here since the last time (merged into one update).
  function flush() {
    clearTimeout(pushTimer); pushTimer = null;
    if (!outbox.length) return;
    const u = outbox.length === 1 ? outbox[0] : Y.mergeUpdates(outbox);
    outbox = [];
    if (canSend) sendUpdate('yjs', u);       // if this doesn't arrive, catching up on reconnect covers it
  }
  // Send someone the part of the document they don't have (sv: their state vector).
  function catchUp(to, sv, askBack) {
    if (!canSend || !ready()) return;
    let u;
    try { u = Y.encodeStateAsUpdate(doc, sv); } catch (e) { u = Y.encodeStateAsUpdate(doc); }
    if (u.length <= 2 && !askBack) return;     // nothing they're missing
    sendUpdate('sync', u, { to, ...(askBack ? { sv: toB64(Y.encodeStateVector(doc)) } : {}) });
  }
  const trackMe = () => ch && ch.track({ user_id: me, name, role, sv: toB64(Y.encodeStateVector(doc)), at: Date.now() }).catch(() => {});

  async function connect() {
    if (stopped) return;
    setStatus(online() ? (status === 'connected' ? 'reconnecting' : status) : 'offline');
    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session) await sb.realtime.setAuth(data.session.access_token);
    } catch (e) { /* the channel's own retry will try again */ }
    if (stopped) return;
    const c = sb.channel(topicFor(sessionId, epoch), { config: { private: true, broadcast: { self: false, ack: false }, presence: { key: me } } });
    ch = c;
    c.on('broadcast', { event: 'yjs' }, ({ payload }) => {
      const u = join(payload); if (u) Y.applyUpdate(doc, fromB64(u), { from: payload.from });
    });
    c.on('broadcast', { event: 'sync' }, ({ payload }) => {
      if (!payload || payload.to !== me) return;
      const u = join(payload); if (!u) return;
      Y.applyUpdate(doc, fromB64(u), { from: payload.from, sync: true });
      if (payload.sv) catchUp(payload.from, fromB64(payload.sv), false);
      call('onSynced', payload.from);
    });
    c.on('broadcast', { event: 'cursor' }, ({ payload }) => { if (payload && payload.from !== me) call('onCursor', payload); });
    c.on('broadcast', { event: 'control' }, ({ payload }) => { if (payload) call('onControl', payload, payload.from); });
    c.on('presence', { event: 'sync' }, () => {
      peers.clear();
      for (const [key, metas] of Object.entries(c.presenceState())) {
        const m = metas[metas.length - 1];
        if (key !== me && m) peers.set(key, { name: m.name, role: m.role });
      }
      call('onPeers', new Map(peers));
    });
    c.on('presence', { event: 'join' }, ({ key, newPresences }) => {
      if (key === me || c !== ch) return;
      const m = newPresences && newPresences[newPresences.length - 1];
      if (m && m.sv) { try { catchUp(key, fromB64(m.sv), true); } catch (e) { /* a bad state vector: they'll ask again */ } }
    });
    c.subscribe((st, err) => {
      if (c !== ch || stopped) return;
      if (st === 'SUBSCRIBED') { setStatus('connected'); trackMe(); call('onJoined'); }
      else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') {
        setStatus(online() ? 'reconnecting' : 'offline');
        call('onTrouble', st, err);
      }
    });
  }

  // Back online: join the channel again instead of waiting for the library. After a short drop the
  // old connection can look alive while messages were lost (what was drawn offline never arrives),
  // and only a fresh join makes everyone catch up (presence join -> sync both ways).
  async function rejoin() {
    if (stopped || rejoining) return;
    rejoining = true;
    try {
      const old = ch; ch = null;
      await drop(old);
      if (stopped) return;
      setStatus(online() ? 'reconnecting' : 'offline');
      await connect();
    } finally { rejoining = false; }
  }
  const onOnline = () => {
    if (stopped) return;
    if (status !== 'connected') setStatus('reconnecting');
    clearTimeout(rejoinTimer); rejoinTimer = setTimeout(rejoin, REJOIN_AFTER);
  };
  const onOffline = () => { if (!stopped) setStatus('offline'); };
  if (globalThis.addEventListener) { globalThis.addEventListener('online', onOnline); globalThis.addEventListener('offline', onOffline); }
  // Every 20 s: refresh presence, or, if still reconnecting after 15 s while online, join again.
  refreshTimer = setInterval(() => { if (ready()) trackMe(); else if (status === 'reconnecting' && online() && Date.now() - statusAt > STUCK) rejoin(); }, REFRESH);

  const STASH = 'mathlete.whiteboard.live.' + sessionId + '.' + me;
  return {
    doc, Y,
    get status() { return status; },
    get stopped() { return stopped; },
    get epoch() { return epoch; },
    get canSend() { return canSend; },
    get peers() { return new Map(peers); },
    start: connect,
    flush,
    setCanSend(on) { canSend = !!on; },
    // Move to the channel for a new epoch (the tutor changed someone's permissions).
    async moveTo(next) {
      if (stopped || next === epoch && ready()) return;
      epoch = next;
      const old = ch; ch = null;
      await drop(old);
      setStatus(online() ? 'reconnecting' : 'offline');
      await connect();
    },
    control(msg) { return send('control', msg); },
    cursor(msg) {                                 // at most every 50 ms; the last position always goes
      pendingCursor = msg;
      const wait = lastCursor + CURSOR_EVERY - Date.now();
      if (wait <= 0) { lastCursor = Date.now(); send('cursor', pendingCursor); pendingCursor = null; }
      else if (!cursorTimer) cursorTimer = setTimeout(() => { cursorTimer = null; lastCursor = Date.now(); if (pendingCursor) send('cursor', pendingCursor); pendingCursor = null; }, wait);
    },
    // Keep this browser's copy, so a refresh or a closed tab doesn't lose what hadn't been sent.
    stash() {
      try { const s = toB64(Y.encodeStateAsUpdate(doc)); if (s.length < 3e6) storage.setItem(STASH, JSON.stringify({ at: Date.now(), s })); } catch (e) { /* storage full */ }
    },
    restore(newerThan = 0) {
      try {
        const v = JSON.parse(storage.getItem(STASH) || 'null');
        if (v && v.s && v.at > newerThan && Date.now() - v.at < 7 * 864e5) { Y.applyUpdate(doc, fromB64(v.s), 'stash'); return true; }
      } catch (e) { /* ignore a damaged copy */ }
      return false;
    },
    clearStash() { try { storage.removeItem(STASH); } catch (e) { /* ignore */ } },
    async stop() {
      stopped = true;
      clearTimeout(pushTimer); clearTimeout(cursorTimer); clearTimeout(rejoinTimer); clearInterval(refreshTimer);
      flush();
      if (globalThis.removeEventListener) { globalThis.removeEventListener('online', onOnline); globalThis.removeEventListener('offline', onOffline); }
      const old = ch; ch = null;
      if (old) { try { await old.untrack(); } catch (e) { /* ignore */ } try { await sb.removeChannel(old); } catch (e) { /* ignore */ } }
      doc.destroy();
    }
  };
}

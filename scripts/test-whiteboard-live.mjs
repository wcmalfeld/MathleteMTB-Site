#!/usr/bin/env node
// Whiteboard live test against your real Supabase project (Node 22+, for
// its built-in WebSocket). Run it after supabase/whiteboard.sql, and again
// whenever that file changes:
//   node scripts/test-whiteboard-live.mjs
// Needs SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in
// .env. It creates four throwaway accounts (a tutor, their student, a
// signed-in outsider, and a second tutor with no students), checks who can
// see and change whiteboard sessions, then joins each account to the
// session's private Realtime channel and checks who can receive, send and
// show presence, and (part 4) who can store, read, copy and delete files in
// the private bucket. Then it deletes all of it, stored files included. No
// real student's data is read or touched.
//
// Optional: WB_BROWSER_CHECK=<module>[,<module>…] runs extra browser checks
// (the drawing engine over this channel, the board saving to an account)
// with the same accounts, before clean-up. The module's default export gets { BASE, ANON, people, session }
// and returns a list of [name, pass, detail].

import { readFileSync, existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const env = { ...process.env };
const envFile = new URL('../.env', import.meta.url);
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}
const BASE = (env.SUPABASE_URL || '').trim().replace(/\/+$/, '').replace(/\/(rest|auth|storage|realtime)\/v1$/, '');
const ANON = env.SUPABASE_ANON_KEY || '';
const SERVICE = env.SUPABASE_SERVICE_ROLE_KEY || '';

if (typeof WebSocket !== 'function') { console.error('Needs Node 22+ for WebSocket (try: nvm use 22).'); process.exit(1); }
if (!BASE || !ANON || !SERVICE) { console.error('Set SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env.'); process.exit(1); }

async function call(method, path, { key = ANON, token, body, headers = {} } = {}) {
  const h = { apikey: key, Authorization: 'Bearer ' + (token || key), ...headers };
  let payload;
  if (body !== undefined) { payload = JSON.stringify(body); h['Content-Type'] = 'application/json'; }
  const res = await fetch(BASE + path, { method, headers: h, body: payload });
  const text = await res.text();
  let data = text;
  try { data = text ? JSON.parse(text) : null; } catch {}
  return { status: res.status, ok: res.ok, data, text };
}
const admin = (m, p, o = {}) => call(m, p, { ...o, key: SERVICE });
const as = (who, m, p, o = {}) => call(m, p, { ...o, token: people[who].token });
const rows = r => (Array.isArray(r.data) ? r.data : []);
// Storage (part 4): files go up and come down as bytes, with the member's own token.
const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da63f8ffff3f0005fe02fea7d6a4e30000000049454e44ae426082', 'hex');
const JPG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 74, 70, 73, 70, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xff, 0xd9]);
const stored = new Set();
async function put(who, path, bytes = PNG, type = 'image/png', upsert = false) {
  const res = await fetch(`${BASE}/storage/v1/object/whiteboard-files/${path}`, { method: 'POST', headers: { apikey: ANON, Authorization: 'Bearer ' + (who ? people[who].token : ANON), 'Content-Type': type, 'x-upsert': String(upsert) }, body: bytes });
  const text = await res.text();
  if (res.ok) stored.add(path);
  return { ok: res.ok, status: res.status, text };
}
async function get(who, path) {
  const res = await fetch(`${BASE}/storage/v1/object/authenticated/whiteboard-files/${path}`, { headers: { apikey: ANON, Authorization: 'Bearer ' + (who ? people[who].token : ANON) } });
  return { ok: res.ok, status: res.status, buf: Buffer.from(await res.arrayBuffer()) };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
// Presence is batched by the server, so wait for it (up to 8 s) rather than a fixed time.
async function until(test, ms = 8000) { const end = Date.now() + ms; while (Date.now() < end) { if (test()) return true; await wait(200); } return test(); }

const results = [];
function record(name, pass, detail) {
  results.push(pass);
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail !== undefined && !pass ? '  (' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) + ')' : ''}`);
}

const tag = randomBytes(4).toString('hex');
const pw = () => randomBytes(12).toString('base64url') + 'aA1!';
const people = {
  T: { role: 'tutor' },     // the tutor
  S: { role: 'student' },   // T's student
  O: { role: 'student' },   // a signed-in outsider (another student)
  U: { role: 'tutor' }      // a tutor with no students
};
const login = (email, password) => call('POST', '/auth/v1/token?grant_type=password', { body: { email, password } });

// ---------- a minimal Realtime client (Phoenix protocol, JSON v1) ----------
// Enough for the checks: join a private channel, broadcast, track presence.
class Channel {
  constructor(who, topic) {
    this.who = who; this.topic = 'realtime:' + topic; this.ref = 0; this.inbox = []; this.replies = new Map(); this.presence = {};
  }
  open() {
    const url = BASE.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(ANON) + '&vsn=1.0.0';
    this.ws = new WebSocket(url);
    this.ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.event === 'phx_reply' && this.replies.has(m.ref)) { this.replies.get(m.ref)(m.payload); this.replies.delete(m.ref); return; }
      if (m.topic !== this.topic) return;
      if (m.event === 'broadcast') this.inbox.push(m.payload);
      if (m.event === 'presence_state') Object.assign(this.presence, m.payload);
      if (m.event === 'presence_diff') {   // leaves first, by phx_ref, then joins (Phoenix's own order)
        for (const [k, v] of Object.entries(m.payload.leaves || {})) {
          const gone = new Set(v.metas.map(x => x.phx_ref));
          const keep = ((this.presence[k] || {}).metas || []).filter(x => !gone.has(x.phx_ref));
          if (keep.length) this.presence[k] = { metas: keep }; else delete this.presence[k];
        }
        for (const [k, v] of Object.entries(m.payload.joins || {})) this.presence[k] = { metas: [...((this.presence[k] || {}).metas || []), ...v.metas] };
      }
      if (m.event === 'system' || m.event === 'phx_error' || m.event === 'phx_close') this.inbox.push({ system: m.event, payload: m.payload });
    };
    this.beat = setInterval(() => this.raw('phoenix', 'heartbeat', {}), 20000);
    return new Promise((res, rej) => { this.ws.onopen = res; this.ws.onerror = () => rej(new Error('websocket error')); });
  }
  raw(topic, event, payload) {
    const ref = String(++this.ref);
    this.ws.send(JSON.stringify({ topic, event, payload, ref, join_ref: this.joinRef }));
    return ref;
  }
  request(event, payload, timeout = 5000) {
    const ref = this.raw(this.topic, event, payload);
    return new Promise(res => {
      const t = setTimeout(() => { this.replies.delete(ref); res({ status: 'timeout' }); }, timeout);
      this.replies.set(ref, p => { clearTimeout(t); res(p); });
    });
  }
  async join() {
    this.joinRef = String(this.ref + 1);
    return this.request('phx_join', {
      config: { broadcast: { ack: true, self: false }, presence: { key: this.who, enabled: true }, postgres_changes: [], private: true },
      access_token: people[this.who].token
    });
  }
  send(body) { return this.request('broadcast', { type: 'broadcast', event: 'yjs', payload: body }); }
  track(state) { return this.request('presence', { type: 'presence', event: 'track', payload: state }); }
  got(id) { return this.inbox.some(m => m.payload && m.payload.id === id); }
  close() { clearInterval(this.beat); try { this.ws.close(); } catch {} }
}
const channels = [];
async function connect(who, topic) {
  const c = new Channel(who, topic); channels.push(c);
  await c.open();
  c.joined = await c.join();
  return c;
}
const joinedOk = c => c.joined && c.joined.status === 'ok';
const msg = from => ({ id: from + '-' + randomBytes(4).toString('hex'), from, update: 'AQ' });   // stands in for a Yjs update

let session = null;

async function main() {
  // --- setup ---
  for (const [k, p] of Object.entries(people)) {
    p.email = `whiteboard-test-${k.toLowerCase()}-${tag}@example.com`;
    p.password = pw();
    const r = await admin('POST', '/auth/v1/admin/users', { body: { email: p.email, password: p.password, email_confirm: true } });
    if (!r.ok) throw new Error('could not create test user: ' + r.text);
    p.id = r.data.id;
    const m = await admin('POST', '/rest/v1/members', { body: { user_id: p.id, email: p.email, active: true, note: 'whiteboard test' }, headers: { Prefer: 'return=minimal' } });
    if (!m.ok) throw new Error('could not add member row: ' + m.text);
    const pr = await admin('POST', '/rest/v1/profiles', { body: { user_id: p.id, role: p.role, display_name: 'Test ' + k }, headers: { Prefer: 'return=minimal' } });
    if (!pr.ok) throw new Error('could not add profile: ' + pr.text);
  }
  let r = await admin('POST', '/rest/v1/student_tutors', { body: { student_id: people.S.id, tutor_id: people.T.id }, headers: { Prefer: 'return=minimal' } });
  if (!r.ok) throw new Error('could not assign tutor: ' + r.text);
  for (const p of Object.values(people)) {
    const l = await login(p.email, p.password);
    if (!l.ok) throw new Error('could not log in test user: ' + l.text);
    p.token = l.data.access_token;
  }

  // --- sessions: who can create and see them ---
  r = await as('T', 'POST', '/rest/v1/whiteboard_sessions', { body: { student_id: people.S.id, tutor_id: people.T.id, activity_id: 'uplift', course: 'algebra-1' }, headers: { Prefer: 'return=representation' } });
  if (r.status === 404 || /whiteboard_sessions/.test(r.text) && !r.ok && /exist|schema cache/.test(r.text)) throw new Error('whiteboard tables not found (did you run supabase/whiteboard.sql?): ' + r.text);
  session = rows(r)[0];
  record('A tutor can start a session for their own student', r.ok && !!session && session.created_by === people.T.id, r.text);
  r = await as('U', 'POST', '/rest/v1/whiteboard_sessions', { body: { student_id: people.S.id, tutor_id: people.U.id }, headers: { Prefer: 'return=representation' } });
  record('A tutor cannot start a session for someone else\'s student', !r.ok, `HTTP ${r.status}`);
  r = await as('O', 'POST', '/rest/v1/whiteboard_sessions', { body: { student_id: people.S.id }, headers: { Prefer: 'return=representation' } });
  record('A student cannot start a board in another student\'s name', !r.ok, `HTTP ${r.status}`);
  r = await as('O', 'POST', '/rest/v1/whiteboard_sessions', { body: { student_id: people.O.id }, headers: { Prefer: 'return=representation' } });
  record('A student can start their own practice board', r.ok && rows(r).length === 1 && rows(r)[0].tutor_id === null, r.text);
  r = await as('S', 'GET', '/rest/v1/whiteboard_sessions?select=id');
  record('The student sees their session', rows(r).some(x => x.id === session.id), r.text);
  r = await as('O', 'GET', `/rest/v1/whiteboard_sessions?select=id&id=eq.${session.id}`);
  record('An outsider cannot see it', r.ok && rows(r).length === 0, r.text);
  r = await call('GET', `/rest/v1/whiteboard_sessions?select=id`);
  record('Signed-out visitors see nothing', !r.ok || rows(r).length === 0, r.text);

  // --- participants: the waiting room ---
  r = await as('T', 'POST', '/rest/v1/whiteboard_participants', { body: { session_id: session.id, user_id: people.T.id, role: 'tutor', admitted: true }, headers: { Prefer: 'return=minimal' } });
  record('The tutor admits themself', r.ok, r.text);
  r = await as('O', 'POST', '/rest/v1/whiteboard_participants', { body: { session_id: session.id, user_id: people.O.id, role: 'student', admitted: true }, headers: { Prefer: 'return=minimal' } });
  record('An outsider cannot add themself to the session', !r.ok, `HTTP ${r.status}`);
  r = await as('S', 'POST', '/rest/v1/whiteboard_participants', { body: { session_id: session.id, user_id: people.S.id, role: 'student', admitted: true }, headers: { Prefer: 'return=minimal' } });
  record('The student cannot admit themself', !r.ok, `HTTP ${r.status}`);
  r = await as('S', 'POST', '/rest/v1/whiteboard_participants', { body: { session_id: session.id, user_id: people.S.id, role: 'student' }, headers: { Prefer: 'return=minimal' } });
  record('The student can join the waiting room', r.ok, r.text);

  // The channel is named by session and epoch (part 3): 'wb:<session id>:<epoch>'.
  const topicAt = n => `wb:${session.id}:${n}`;
  const topic = topicAt(0);
  const sWaiting = await connect('S', topic);
  record('Live channel: a student still waiting is refused', !joinedOk(sWaiting), sWaiting.joined);
  sWaiting.close();

  r = await as('S', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { admitted: true }, headers: { Prefer: 'return=representation' } });
  record('The student cannot admit themself by editing their row', rows(r).length === 0, r.text);
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { admitted: true }, headers: { Prefer: 'return=representation' } });
  record('The tutor admits the student', rows(r).length === 1 && rows(r)[0].admitted === true, r.text);

  // --- the live channel ---
  const t = await connect('T', topic);
  record('Live channel: the tutor joins the private channel', joinedOk(t), t.joined);
  const s = await connect('S', topic);
  record('Live channel: the admitted student joins', joinedOk(s), s.joined);
  const oldName = await connect('T', 'wb:' + session.id);
  record('Live channel: the old name without an epoch is refused', !joinedOk(oldName), oldName.joined);
  oldName.close();
  const o = await connect('O', topic);
  record('Live channel: a signed-in outsider is refused', !joinedOk(o), o.joined);
  const u = await connect('U', topic);
  record('Live channel: a tutor who isn\'t this student\'s is refused', !joinedOk(u), u.joined);
  const pub = new Channel('S', topic); channels.push(pub); await pub.open();
  pub.joinRef = String(pub.ref + 1);
  pub.joined = await pub.request('phx_join', { config: { broadcast: { ack: true, self: false }, presence: { key: 'anon' }, postgres_changes: [], private: true } });
  record('Live channel: joining with no sign-in is refused', !joinedOk(pub), pub.joined);
  pub.close();
  await wait(500);

  let m1 = msg('T'), ack = await t.send(m1); await wait(1200);
  record('Sync: the tutor\'s update reaches the student', ack.status === 'ok' && s.got(m1.id), { ack, inbox: s.inbox.length });
  let m2 = msg('S'); ack = await s.send(m2); await wait(1200);
  record('Sync: the student\'s update reaches the tutor', ack.status === 'ok' && t.got(m2.id), { ack, inbox: t.inbox.length });
  record('Sync: the refused outsider received nothing', !o.got(m1.id) && !o.got(m2.id));

  await t.track({ name: 'Test T', role: 'tutor', x: 120, y: 80 });
  await s.track({ name: 'Test S', role: 'student', x: 300, y: 200 });
  const seen = c => Object.keys(c.presence).sort().join();
  const cursor = (c, k) => (((c.presence[k] || {}).metas || []).slice(-1)[0] || {});
  await until(() => seen(t) === 'S,T' && seen(s) === 'S,T');
  record('Presence: each sees both people online', seen(t) === 'S,T' && seen(s) === 'S,T', { t: seen(t), s: seen(s) });
  await until(() => cursor(s, 'T').x === 120);
  record('Presence: the student sees the tutor\'s cursor', cursor(s, 'T').x === 120 && cursor(s, 'T').y === 80, cursor(s, 'T'));
  await s.track({ name: 'Test S', role: 'student', x: 310, y: 222 }); await until(() => cursor(t, 'S').x === 310);
  record('Presence: a moved cursor updates for the tutor', cursor(t, 'S').x === 310 && cursor(t, 'S').y === 222, cursor(t, 'S'));

  // --- Student Can Draw: OFF ---
  r = await as('S', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { can_draw: true }, headers: { Prefer: 'return=representation' } });
  record('The student cannot change their own drawing permission', rows(r).length === 0, r.text);
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { can_draw: false }, headers: { Prefer: 'return=representation' } });
  record('The tutor turns Student Can Draw off', rows(r).length === 1 && rows(r)[0].can_draw === false, r.text);

  // Realtime checks the send policy when a channel is joined (and when a new
  // token is sent), so this measures what an already-open channel does.
  let m3 = msg('S'); ack = await s.send(m3); await wait(1200);
  record('[measured] Can Draw off, student still on the channel opened before: their update is ' + (t.got(m3.id) ? 'STILL DELIVERED' : 'blocked'), true);
  const staleDelivered = t.got(m3.id);

  s.close(); await wait(300);
  const s2 = await connect('S', topic);
  record('Can Draw off: the student can still join and watch', joinedOk(s2), s2.joined);
  await wait(500);
  let m4 = msg('T'); await t.send(m4); await wait(1200);
  record('Can Draw off: the student still receives the tutor\'s updates', s2.got(m4.id), s2.inbox.length);
  let m5 = msg('S'); ack = await s2.send(m5); await wait(1500);
  record('Can Draw off: the server refuses the student\'s drawing updates', !t.got(m5.id), { ack });
  await s2.track({ name: 'Test S', role: 'student', x: 50, y: 60 }); await until(() => cursor(t, 'S').x === 50);
  record('Can Draw off: the student\'s cursor still shows (presence allowed)', cursor(t, 'S').x === 50, cursor(t, 'S'));

  r = await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { can_draw: true }, headers: { Prefer: 'return=minimal' } });
  s2.close(); await wait(300);
  const s3 = await connect('S', topic); await wait(500);
  let m6 = msg('S'); ack = await s3.send(m6); await wait(1200);
  record('Can Draw back on: the student\'s updates arrive again', joinedOk(s3) && t.got(m6.id), { joined: s3.joined, ack });

  // --- part 3: moving the channel on (epoch) when the tutor changes permissions ---
  const patchMe = (who, body) => as(who, 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body, headers: { Prefer: 'return=representation' } });
  const patchSession = (who, body) => as(who, 'PATCH', `/rest/v1/whiteboard_sessions?id=eq.${session.id}`, { body, headers: { Prefer: 'return=representation' } });
  r = await patchSession('S', { channel_epoch: 1 });
  record('Epoch: the student cannot move the channel on', rows(r).length === 0, r.text);
  await patchMe('T', { can_draw: false });
  r = await patchSession('T', { channel_epoch: 1 });
  record('Epoch: the tutor turns Can Draw off and moves the channel on', rows(r).length === 1 && rows(r)[0].channel_epoch === 1, r.text);
  const t1 = await connect('T', topicAt(1));
  record('Epoch: the tutor joins the new channel', joinedOk(t1), t1.joined);
  await wait(500);
  let m7 = msg('S'); await s3.send(m7); await wait(1200);
  record('Epoch: the student\'s channel from before (opened while they could draw) reaches nobody now', !t1.got(m7.id));
  const sOld = await connect('S', topic);
  record('Epoch: the old channel can\'t be joined any more', !joinedOk(sOld), sOld.joined);
  sOld.close();
  const s5 = await connect('S', topicAt(1));
  record('Epoch: the student joins the new channel to watch', joinedOk(s5), s5.joined);
  await wait(500);
  let m8 = msg('T'); await t1.send(m8); await wait(1200);
  record('Epoch: ...receives the tutor\'s drawing there', s5.got(m8.id), s5.inbox.length);
  let m9 = msg('S'); await s5.send(m9); await wait(1500);
  record('Epoch: ...and can\'t draw there (Can Draw is off)', !t1.got(m9.id));
  await patchMe('T', { can_draw: true }); await patchSession('T', { channel_epoch: 2 });
  const t2 = await connect('T', topicAt(2)), s6 = await connect('S', topicAt(2)); await wait(500);
  let m10 = msg('S'); await s6.send(m10); await wait(1200);
  record('Epoch: Can Draw back on and moved on: the student draws again', joinedOk(s6) && t2.got(m10.id), { joined: s6.joined });

  // removing the student, and the invitation
  r = await as('T', 'DELETE', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { headers: { Prefer: 'return=representation' } });
  await patchSession('T', { channel_epoch: 3 });
  record('Remove: the tutor removes the student', rows(r).length === 1, r.text);
  const sGone = await connect('S', topicAt(3));
  record('Remove: the removed student can\'t join the moved-on channel', !joinedOk(sGone), sGone.joined);
  sGone.close();
  r = await patchSession('S', { invite_open: true });
  record('Invitation: the student cannot open or close it', rows(r).length === 0, r.text);
  r = await patchSession('T', { invite_open: false });
  record('Invitation: the tutor closes it', rows(r).length === 1 && rows(r)[0].invite_open === false, r.text);
  r = await as('S', 'POST', '/rest/v1/whiteboard_participants', { body: { session_id: session.id, user_id: people.S.id, role: 'student' }, headers: { Prefer: 'return=minimal' } });
  record('Invitation closed: the student can\'t ask to join', !r.ok, `HTTP ${r.status}`);
  await patchSession('T', { invite_open: true });
  r = await as('S', 'POST', '/rest/v1/whiteboard_participants', { body: { session_id: session.id, user_id: people.S.id, role: 'student' }, headers: { Prefer: 'return=minimal' } });
  record('Invitation reopened: the student asks again (waiting room)', r.ok, r.text);
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { admitted: true }, headers: { Prefer: 'return=representation' } });
  record('...and the tutor lets them back in', rows(r).length === 1 && rows(r)[0].admitted, r.text);
  const s7 = await connect('S', topicAt(3));
  record('...who can join the current channel again', joinedOk(s7), s7.joined);
  r = await patchSession('S', { protect_tutor_work: false });
  record('Protect: the student cannot switch off protection of the tutor\'s work', rows(r).length === 0, r.text);
  r = await patchSession('T', { protect_tutor_work: false });
  record('Protect: the tutor can', rows(r).length === 1 && rows(r)[0].protect_tutor_work === false, r.text);
  await patchSession('T', { protect_tutor_work: true });
  session.channel_epoch = 3;

  // --- ending the session closes the channel to new joins ---
  r = await as('S', 'PATCH', `/rest/v1/whiteboard_sessions?id=eq.${session.id}`, { body: { status: 'ended' }, headers: { Prefer: 'return=representation' } });
  record('The student cannot end the tutor\'s session', rows(r).length === 0, r.text);

  // --- pages (part 2) ---
  const page = (who, body) => as(who, 'POST', '/rest/v1/whiteboard_pages', { body, headers: { Prefer: 'return=representation' } });
  // A complete stroke, as the drawing engine saves one: the browser checks later open this board.
  const stroke = { elements: [{ id: 'e1', type: 'freedraw', version: 3, versionNonce: 1, index: 'a0', x: 100, y: 100, width: 10, height: 4, angle: 0,
    strokeColor: '#1e1e1e', backgroundColor: 'transparent', fillStyle: 'solid', strokeWidth: 2, strokeStyle: 'solid', roughness: 1, opacity: 100,
    seed: 1, groupIds: [], frameId: null, roundness: null, boundElements: null, updated: 1, link: null, locked: false, isDeleted: false,
    points: [[0, 0], [10, 4]], pressures: [], simulatePressure: true, lastCommittedPoint: null }] };
  const before = rows(await admin('GET', `/rest/v1/whiteboard_sessions?select=updated_at&id=eq.${session.id}`))[0];
  await wait(1100);
  r = await page('T', { session_id: session.id, page_order: 0, background_type: 'graph', canvas_state: stroke });
  if (r.status === 404 || /whiteboard_pages/.test(r.text) && /exist|schema cache/.test(r.text)) throw new Error('whiteboard_pages not found (run the updated supabase/whiteboard.sql, part 2): ' + r.text);
  const tPage = rows(r)[0];
  record('Pages: the tutor running the session saves a page', r.ok && !!tPage && tPage.background_type === 'graph', r.text);
  const after = rows(await admin('GET', `/rest/v1/whiteboard_sessions?select=updated_at&id=eq.${session.id}`))[0];
  record('Pages: saving a page marks the board as updated', before && after && Date.parse(after.updated_at) > Date.parse(before.updated_at), [before, after]);
  r = await as('S', 'GET', `/rest/v1/whiteboard_pages?select=id,canvas_state&session_id=eq.${session.id}`);
  record('Pages: the student can read the session\'s pages', rows(r).length === 1 && rows(r)[0].canvas_state.elements[0].id === 'e1', r.text);
  r = await page('S', { session_id: session.id, page_order: 1 });
  record('Pages: the student can\'t add pages to the tutor\'s session (the tutor\'s side saves)', !r.ok, `HTTP ${r.status}`);
  r = await as('S', 'PATCH', `/rest/v1/whiteboard_pages?id=eq.${tPage.id}`, { body: { canvas_state: { elements: [] } }, headers: { Prefer: 'return=representation' } });
  record('Pages: ...or change them', rows(r).length === 0, r.text);
  r = await as('O', 'GET', `/rest/v1/whiteboard_pages?select=id&session_id=eq.${session.id}`);
  record('Pages: an outsider sees none of them', r.ok && rows(r).length === 0, r.text);
  r = await as('U', 'GET', `/rest/v1/whiteboard_pages?select=id&session_id=eq.${session.id}`);
  record('Pages: neither does a tutor who isn\'t this student\'s', r.ok && rows(r).length === 0, r.text);
  r = await page('T', { session_id: session.id, page_order: 1, background_type: 'isometric' });
  record('Pages: an unknown paper is refused', !r.ok, `HTTP ${r.status}`);
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_pages?id=eq.${tPage.id}`, { body: { background_type: 'coordinate' }, headers: { Prefer: 'return=representation' } });
  record('Pages: the coordinate-plane paper is allowed (part 5)', r.ok && rows(r).length === 1 && rows(r)[0].background_type === 'coordinate', r.text);
  r = await page('T', { session_id: session.id, page_order: 1, canvas_state: { elements: [{ id: 'big', text: 'x'.repeat(5100000) }] } });
  record('Pages: a page over 5 MB is refused', !r.ok, `HTTP ${r.status}`);

  // the student's own practice board for a lab
  r = await as('S', 'POST', '/rest/v1/whiteboard_sessions', { body: { student_id: people.S.id, activity_id: 'uplift', title: 'Uplift' }, headers: { Prefer: 'return=representation' } });
  const practice = rows(r)[0];
  record('Practice board: the student starts their own board for a lab', r.ok && practice && practice.tutor_id === null && practice.activity_id === 'uplift', r.text);
  r = await page('S', { session_id: practice.id, page_order: 0, title: 'Shuttle plan', background_type: 'lined', canvas_state: stroke });
  const sPage = rows(r)[0];
  record('Practice board: the student saves pages to it', r.ok && !!sPage, r.text);
  r = await as('S', 'PATCH', `/rest/v1/whiteboard_pages?id=eq.${sPage.id}`, { body: { title: 'Fleet plan', page_order: 0 }, headers: { Prefer: 'return=representation' } });
  record('Practice board: ...renames them', rows(r).length === 1 && rows(r)[0].title === 'Fleet plan', r.text);
  r = await as('T', 'GET', `/rest/v1/whiteboard_pages?select=title&session_id=eq.${practice.id}`);
  record('Practice board: the student\'s tutor can look at it', rows(r).length === 1 && rows(r)[0].title === 'Fleet plan', r.text);
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_pages?id=eq.${sPage.id}`, { body: { title: 'changed by tutor' }, headers: { Prefer: 'return=representation' } });
  record('Practice board: ...but can\'t change it', rows(r).length === 0, r.text);
  r = await as('O', 'GET', `/rest/v1/whiteboard_sessions?select=id&id=eq.${practice.id}`);
  record('Practice board: an outsider can\'t see it', r.ok && rows(r).length === 0, r.text);
  r = await as('S', 'POST', '/rest/v1/whiteboard_pages', { body: Array.from({ length: 60 }, (_, i) => ({ session_id: practice.id, page_order: i + 1 })), headers: { Prefer: 'return=minimal' } });
  record('Practice board: one request adding 60 pages is refused (none are added)', !r.ok && rows(await as('S', 'GET', `/rest/v1/whiteboard_pages?select=id&session_id=eq.${practice.id}`)).length === 1, `HTTP ${r.status}`);
  const many = Array.from({ length: 49 }, (_, i) => ({ session_id: practice.id, page_order: i + 1 }));
  r = await as('S', 'POST', '/rest/v1/whiteboard_pages', { body: many, headers: { Prefer: 'return=minimal' } });
  const fifty = r.ok;
  r = await page('S', { session_id: practice.id, page_order: 50 });
  record('Practice board: 50 pages is the limit', fifty && !r.ok, `49 more: ${fifty}; 51st: HTTP ${r.status}`);
  r = await as('S', 'DELETE', `/rest/v1/whiteboard_pages?session_id=eq.${practice.id}&page_order=gt.0`, { headers: { Prefer: 'return=representation' } });
  record('Practice board: the student deletes pages', rows(r).length === 49, `${rows(r).length} deleted`);

  // --- files (part 4): the private bucket and whiteboard_files ---
  r = await admin('GET', '/storage/v1/bucket/whiteboard-files');
  if (r.status === 404 || (r.status === 400 && /not found/i.test(r.text))) throw new Error('the whiteboard-files bucket was not found (run the updated supabase/whiteboard.sql, part 4): ' + r.text);
  record('Files: the bucket is private, 15 MB, PDF/PNG/JPEG only', r.ok && r.data.public === false && r.data.file_size_limit === 15728640 &&
    ['application/pdf', 'image/jpeg', 'image/png'].join() === [...(r.data.allowed_mime_types || [])].sort().join(), r.text);
  await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { can_draw: true }, headers: { Prefer: 'return=minimal' } });
  const tPath = `${session.id}/${crypto.randomUUID()}.png`;
  let f = await put('T', tPath);
  record('Files: the tutor running the session uploads an image', f.ok, f.text);
  const efid = randomBytes(20).toString('hex');
  r = await as('T', 'POST', '/rest/v1/whiteboard_files', { body: { session_id: session.id, kind: 'image', file_name: 'diagram.png', file_type: 'image/png', byte_size: PNG.length, storage_path: tPath, element_file_id: efid }, headers: { Prefer: 'return=representation' } });
  const tFile = rows(r)[0];
  record('Files: ...and lists it (uploaded_by is them)', r.ok && tFile && tFile.uploaded_by === people.T.id, r.text);
  f = await get('S', tPath);
  record('Files: the admitted student downloads it with their own sign-in', f.ok && f.buf.equals(PNG), `HTTP ${f.status}`);
  r = await as('S', 'GET', `/rest/v1/whiteboard_files?select=id&session_id=eq.${session.id}`);
  record('Files: ...and sees it listed', rows(r).length === 1, r.text);
  f = await get('O', tPath);
  record('Files: an outsider can\'t download it', !f.ok, `HTTP ${f.status}`);
  f = await get('U', tPath);
  record('Files: neither can a tutor who isn\'t this student\'s', !f.ok, `HTTP ${f.status}`);
  r = await as('O', 'GET', `/rest/v1/whiteboard_files?select=id&session_id=eq.${session.id}`);
  record('Files: an outsider sees none listed', r.ok && rows(r).length === 0, r.text);
  f = await fetch(`${BASE}/storage/v1/object/public/whiteboard-files/${tPath}`);
  record('Files: there is no public link', !f.ok, `HTTP ${f.status}`);
  f = await get(null, tPath);
  record('Files: signed-out visitors can\'t download it', !f.ok, `HTTP ${f.status}`);
  const sPath = `${session.id}/${crypto.randomUUID()}.jpg`;
  f = await put('S', sPath, JPG, 'image/jpeg');
  r = await as('S', 'POST', '/rest/v1/whiteboard_files', { body: { session_id: session.id, kind: 'image', file_name: 'photo.jpg', file_type: 'image/jpeg', byte_size: JPG.length, storage_path: sPath, element_file_id: randomBytes(20).toString('hex') }, headers: { Prefer: 'return=minimal' } });
  record('Files: the admitted student, drawing on, adds a photo', f.ok && r.ok, f.text + ' ' + r.text);
  r = await as('S', 'POST', '/rest/v1/whiteboard_files', { body: { session_id: session.id, uploaded_by: people.T.id, kind: 'image', file_name: 'x.jpg', file_type: 'image/jpeg', byte_size: JPG.length, storage_path: `${session.id}/${crypto.randomUUID()}.jpg`, element_file_id: randomBytes(20).toString('hex') }, headers: { Prefer: 'return=minimal' } });
  record('Files: ...but can\'t list a file in the tutor\'s name', !r.ok, `HTTP ${r.status}`);
  await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { can_draw: false }, headers: { Prefer: 'return=minimal' } });
  f = await put('S', `${session.id}/${crypto.randomUUID()}.jpg`, JPG, 'image/jpeg');
  record('Files: with drawing off, the student can\'t upload', !f.ok, `HTTP ${f.status}`);
  await as('T', 'PATCH', `/rest/v1/whiteboard_participants?session_id=eq.${session.id}&user_id=eq.${people.S.id}`, { body: { can_draw: true }, headers: { Prefer: 'return=minimal' } });
  f = await put('O', `${session.id}/${crypto.randomUUID()}.png`);
  record('Files: an outsider can\'t upload into the session', !f.ok, `HTTP ${f.status}`);
  f = await put('T', tPath, PNG, 'image/png', true);
  record('Files: a stored file can\'t be overwritten', !f.ok, `HTTP ${f.status}`);
  f = await put('T', `${session.id}/not-a-uuid.png`);
  record('Files: a path that isn\'t <board>/<uuid>.<ext> is refused', !f.ok, `HTTP ${f.status}`);
  f = await put('T', `${session.id}/${crypto.randomUUID()}.png`, Buffer.from('GIF89a'), 'image/gif');
  record('Files: a type other than PDF, PNG or JPEG is refused by the bucket', !f.ok, `HTTP ${f.status}`);
  f = await put('T', `${session.id}/${crypto.randomUUID()}.pdf`, Buffer.alloc(15728640 + 1024, 32), 'application/pdf');
  record('Files: a file over 15 MB is refused by the bucket', !f.ok, `HTTP ${f.status}`);
  r = await as('T', 'POST', '/rest/v1/whiteboard_files', { body: { session_id: session.id, kind: 'image', file_name: 'x.png', file_type: 'image/png', byte_size: 10, storage_path: `${crypto.randomUUID()}/${crypto.randomUUID()}.png`, element_file_id: randomBytes(20).toString('hex') }, headers: { Prefer: 'return=minimal' } });
  record('Files: a listing whose path is under another board is refused', !r.ok, `HTTP ${r.status}`);
  r = await as('T', 'POST', '/rest/v1/whiteboard_files', { body: { session_id: session.id, kind: 'document', file_name: 'x.pdf', file_type: 'application/pdf', byte_size: 10, storage_path: `${session.id}/${crypto.randomUUID()}.pdf`, element_file_id: randomBytes(20).toString('hex') }, headers: { Prefer: 'return=minimal' } });
  record('Files: a PDF listing can\'t carry a drawing id (only its page pictures do)', !r.ok, `HTTP ${r.status}`);
  r = await as('S', 'DELETE', `/rest/v1/whiteboard_files?id=eq.${tFile.id}`, { headers: { Prefer: 'return=representation' } });
  f = await call('DELETE', '/storage/v1/object/whiteboard-files', { token: people.S.token, body: { prefixes: [tPath] } });
  record('Files: the student can\'t delete the tutor\'s file (listing or stored file)', rows(r).length === 0 && (await get('T', tPath)).ok, r.text + ' ' + f.text);
  // the student's own practice board
  const pPath = `${practice.id}/${crypto.randomUUID()}.png`;
  f = await put('S', pPath);
  r = await as('S', 'POST', '/rest/v1/whiteboard_files', { body: { session_id: practice.id, kind: 'image', file_name: 'mine.png', file_type: 'image/png', byte_size: PNG.length, storage_path: pPath, element_file_id: randomBytes(20).toString('hex') }, headers: { Prefer: 'return=minimal' } });
  record('Files: the student adds an image to their own board', f.ok && r.ok, f.text + ' ' + r.text);
  record('Files: their tutor can look at it', (await get('T', pPath)).ok);
  f = await put('T', `${practice.id}/${crypto.randomUUID()}.png`);
  record('Files: ...but can\'t add files to the student\'s own board', !f.ok, `HTTP ${f.status}`);
  const cPath = `${practice.id}/${crypto.randomUUID()}.png`;
  f = await call('POST', '/storage/v1/object/copy', { token: people.S.token, body: { bucketId: 'whiteboard-files', sourceKey: tPath, destinationKey: cPath } });
  if (f.ok) stored.add(cPath);
  record('Files: "copy to my boards": the student copies a session file to their own board', f.ok && (await get('S', cPath)).buf.equals(PNG), f.text);
  f = await call('POST', '/storage/v1/object/copy', { token: people.O.token, body: { bucketId: 'whiteboard-files', sourceKey: tPath, destinationKey: `${people.O.id}/${crypto.randomUUID()}.png` } });
  record('Files: an outsider can\'t copy it anywhere', !f.ok, `HTTP ${f.status}`);
  const lots = Array.from({ length: 199 }, () => ({ session_id: practice.id, kind: 'image', file_name: 'n.png', file_type: 'image/png', byte_size: 1, storage_path: `${practice.id}/${crypto.randomUUID()}.png`, element_file_id: randomBytes(20).toString('hex') }));
  r = await as('S', 'POST', '/rest/v1/whiteboard_files', { body: lots, headers: { Prefer: 'return=minimal' } });
  const twoHundred = r.ok;
  r = await as('S', 'POST', '/rest/v1/whiteboard_files', { body: { ...lots[0], storage_path: `${practice.id}/${crypto.randomUUID()}.png`, element_file_id: randomBytes(20).toString('hex') }, headers: { Prefer: 'return=minimal' } });
  record('Files: 200 files is a board\'s limit', twoHundred && !r.ok, `199 more: ${twoHundred}; 201st: HTTP ${r.status}`);
  r = await as('S', 'DELETE', `/rest/v1/whiteboard_files?session_id=eq.${practice.id}&file_name=eq.n.png`, { headers: { Prefer: 'return=representation' } });
  record('Files: the lead of a board deletes its listings', rows(r).length === 199, `${rows(r).length} deleted`);
  f = await call('DELETE', '/storage/v1/object/whiteboard-files', { token: people.T.token, body: { prefixes: [sPath] } });
  record('Files: the tutor (lead) deletes a stored file from the session', f.ok && !(await get('T', sPath)).ok, f.text);

  if (process.env.WB_BROWSER_CHECK) {
    for (const file of process.env.WB_BROWSER_CHECK.split(',')) {
      const mod = await import(pathToFileURL(file).href);
      for (const [name, pass, detail] of await mod.default({ BASE, ANON, people, session })) record('Browser: ' + name, pass, detail);
    }
  }
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_sessions?id=eq.${session.id}`, { body: { status: 'ended', ended_at: new Date().toISOString() }, headers: { Prefer: 'return=representation' } });
  record('The tutor ends the session', rows(r).length === 1 && rows(r)[0].status === 'ended', r.text);
  const late = await connect('S', topicAt(3));
  record('Live channel: nobody can join an ended session', !joinedOk(late), late.joined);
  let f2 = await put('T', `${session.id}/${crypto.randomUUID()}.png`);
  record('Files: nobody can add files to an ended session', !f2.ok, `HTTP ${f2.status}`);
  record('Files: ...its files can still be read', (await get('S', tPath)).ok);
  r = await as('T', 'PATCH', `/rest/v1/whiteboard_sessions?id=eq.${session.id}`, { body: { status: 'active', ended_at: null }, headers: { Prefer: 'return=representation' } });
  record('Boards: the tutor reopens the ended session (Boards → Reopen)', rows(r).length === 1 && rows(r)[0].status === 'active', r.text);
  r = await as('S', 'PATCH', `/rest/v1/whiteboard_sessions?id=eq.${session.id}`, { body: { status: 'ended' }, headers: { Prefer: 'return=representation' } });
  record('Boards: the student can\'t end or reopen the tutor\'s session', rows(r).length === 0, r.text);
  await as('T', 'PATCH', `/rest/v1/whiteboard_sessions?id=eq.${session.id}`, { body: { status: 'ended', ended_at: new Date().toISOString() }, headers: { Prefer: 'return=minimal' } });

  return { staleDelivered };
}

async function cleanup() {
  for (const c of channels) c.close();
  // Stored files aren't removed with the accounts: delete every one this run stored.
  if (stored.size) await admin('DELETE', '/storage/v1/object/whiteboard-files', { body: { prefixes: [...stored] } }).catch(() => {});
  // Deleting a test user deletes their profile, sessions and participant rows with them.
  for (const p of Object.values(people)) if (p.id) await admin('DELETE', `/auth/v1/admin/users/${p.id}`).catch(() => {});
  if (!session) return true;
  const left = await admin('GET', `/rest/v1/whiteboard_sessions?select=id&id=eq.${session.id}`);
  return left.ok && rows(left).length === 0;
}

let outcome = {}, finishing = false;
async function finish() {
  if (finishing) return; finishing = true;
  const clean = await cleanup();
  record('Deleting the test accounts removed every whiteboard record they made', clean);
  const failed = results.filter(p => !p).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed. Test accounts removed.`);
  if (outcome.staleDelivered) console.log('Note: a channel opened before Can Draw was turned off kept sending until it rejoined (see the plan, §6a).');
  process.exit(failed ? 1 : 0);
}
process.on('uncaughtException', e => { record('Uncaught error', false, e.message); finish(); });
main()
  .then(o => { outcome = o || {}; })
  .catch(e => { record('Setup / run error', false, e.message); })
  .finally(finish);

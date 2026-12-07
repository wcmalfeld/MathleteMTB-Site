#!/usr/bin/env node
// Offline unit tests for the whiteboard's plain modules (js/whiteboard/paper.js,
// pages.js, store.js, and for live sessions binding.js, live.js, session.js).
// No browser, no network (the shared map is a small stand-in for Yjs here; the
// real one is exercised by the browser run in scripts/test-whiteboard-live.mjs):
//   node scripts/test-whiteboard.mjs
// The live database rules are tested by scripts/test-whiteboard-live.mjs.

import { PAPERS, isPaper, paperCss, paperMarks, mod, GRID, MAJOR, LINE } from '../js/whiteboard/paper.js';
import { newPage, pageName, sortPages, addPage, duplicatePage, deletePage, movePage, renamePage, setPaper, MAX_PAGES, MAX_TITLE } from '../js/whiteboard/pages.js';
import { pageSig, changes, localStore, accountStore } from '../js/whiteboard/store.js';
import { labContext } from '../js/whiteboard/workspace.js';
import { bindPage, refereeChanges, lockFor } from '../js/whiteboard/binding.js';
import { topicFor, split, joiner, toB64, fromB64, PART, readPages, seed, writePages, metaOf, colourFor, hueOfKey, HUES, createLive } from '../js/whiteboard/live.js';
import { sessionApi, inviteLink, joinIdFrom } from '../js/whiteboard/session.js';

let pass = 0, fail = 0;
const check = (name, ok, detail) => { ok ? pass++ : fail++; if (!ok) console.log('FAIL  ' + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : '')); };
const el = (id, version = 1) => ({ id, version, type: 'freedraw', isDeleted: false });

// ---------------------------------------------------------------- paper
check('four papers: blank, graph, lined, dot', PAPERS.map(p => p.id).join() === 'blank,graph,lined,dot');
check('isPaper rejects anything else', isPaper('graph') && !isPaper('coordinate') && !isPaper(''));
check('mod is never negative', mod(-5, 20) === 15 && mod(45, 20) === 5 && mod(0, 20) === 0);
let c = paperCss('graph', 0, 0, 1);
check('graph paper at rest: 20 px minor and 100 px major squares', c.backgroundSize === '100px 100px, 100px 100px, 20px 20px, 20px 20px', c);
c = paperCss('graph', 7, -3, 2);
check('graph paper follows scroll and zoom (scene x at (x + scroll) × zoom)', c.backgroundSize.startsWith('200px 200px') && c.backgroundPosition.split(', ')[2] === '14px 34px', c.backgroundPosition);
c = paperCss('lined', 60, 40, 1);
check('lined paper: 32 px rules and the margin line at scene x = 0', c.backgroundSize.endsWith(`${LINE}px ${LINE}px`) && c.backgroundPosition.startsWith('60px 0'), c);
c = paperCss('dot', 0, 0, 1);
check('dot grid: 20 px spacing', c.backgroundSize === `${GRID}px ${GRID}px`, c);
check('every paper sets the same five CSS properties (so switching never leaves one behind)',
  PAPERS.every(p => Object.keys(paperCss(p.id, 3, 4, 1.5)).sort().join() === 'backgroundColor,backgroundImage,backgroundPosition,backgroundRepeat,backgroundSize'));
check('dark mode: dark paper with lighter lines, for every paper', PAPERS.every(p => paperCss(p.id, 0, 0, 1, 'dark').backgroundColor === '#121614') &&
  /#3a4842/.test(paperCss('graph', 0, 0, 1, 'dark').backgroundImage) && paperCss('graph', 0, 0, 1).backgroundColor === '#ffffff');
check('downloads stay on light paper whatever the mode', paperMarks('graph', 0, 0, 100, 100).lines.every(l => /^#(dbe4ee|b7c6d6)$/.test(l.color)));
check('blank paper has no pattern', paperCss('blank').backgroundImage === 'none' && paperCss('nonsense').backgroundImage === 'none');
let m = paperMarks('graph', -10, -10, 220, 120);
const vx = m.lines.filter(l => l.x1 === l.x2).map(l => l.x1);
check('exported graph lines sit on multiples of 20, majors on multiples of 100', vx.join() === '0,20,40,60,80,100,120,140,160,180,200' &&
  m.lines.filter(l => l.color === '#b7c6d6').every(l => (l.x1 === l.x2 ? mod(l.x1, GRID * MAJOR) : mod(l.y1, GRID * MAJOR)) === 0), vx);
m = paperMarks('lined', -50, 0, 100, 100);
check('exported lined paper: rules every 32 and one margin line', m.lines.filter(l => l.y1 === l.y2).map(l => l.y1).join() === '0,32,64,96' && m.lines.filter(l => l.x1 === 0 && l.x2 === 0).length === 1);
m = paperMarks('dot', 0, 0, 40, 40);
check('exported dot grid: a dot at every 20 × 20 point', m.dots.length === 9 && m.lines.length === 0);
check('nothing drawn for blank paper', paperMarks('blank', 0, 0, 500, 500).lines.length === 0);

// ---------------------------------------------------------------- pages
let pages = sortPages([]);
check('a new board has one blank page called Page 1', pages.length === 1 && pages[0].background_type === 'blank' && pageName(pages, 0) === 'Page 1');
check('page ids are UUIDs (the database column is uuid)', /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(pages[0].id));
let r = addPage(pages, 0);
check('a new page goes after the current one, with the same paper, and opens', r.pages.length === 2 && r.current === 1);
pages = setPaper(r.pages, 1, 'graph').pages;
r = addPage(pages, 1);
check('...a page added after a graph page is graph paper', r.pages[2].background_type === 'graph');
pages = r.pages.map((p, i) => ({ ...p, canvas_state: { elements: [el('e' + i)] } }));
r = duplicatePage(pages, 1);
check('duplicate copies the drawing and paper into a new page after it', r.pages.length === 4 && r.current === 2 && r.pages[2].id !== pages[1].id &&
  r.pages[2].canvas_state.elements[0].id === 'e1' && r.pages[2].canvas_state.elements !== pages[1].canvas_state.elements && r.pages[2].background_type === 'graph');
check('page_order always matches position', r.pages.every((p, i) => p.page_order === i));
pages = r.pages;
r = movePage(pages, 3, -1);
check('move up swaps with the page above', r.current === 2 && r.pages[2].id === pages[3].id && r.pages[3].id === pages[2].id && r.pages.every((p, i) => p.page_order === i));
check('can\'t move the first page up or the last page down', movePage(pages, 0, -1) === null && movePage(pages, pages.length - 1, 1) === null);
r = renamePage(pages, 0, '  Shuttle   plan  ');
check('rename tidies spaces', r.pages[0].title === 'Shuttle plan' && pageName(r.pages, 0) === 'Shuttle plan');
check('a blank name goes back to "Page n"', renamePage(r.pages, 0, '   ').pages[0].title === null);
check('names are cut to 60 characters', renamePage(pages, 0, 'x'.repeat(80)).pages[0].title.length === MAX_TITLE);
r = deletePage(pages, 3);
check('deleting the last page shows the one before it', r.pages.length === 3 && r.current === 2);
r = deletePage(pages, 1);
check('deleting a middle page shows the one after it', r.current === 1 && r.pages[1].id === pages[2].id);
check('the only page can\'t be deleted', deletePage([newPage()], 0) === null);
let big = Array.from({ length: MAX_PAGES }, () => newPage());
check('no more than 50 pages (the database limit)', addPage(big, 0) === null && duplicatePage(big, 0) === null);
check('setPaper refuses an unknown paper', setPaper(pages, 0, 'coordinate') === null);
const loaded = sortPages([{ ...newPage(), id: 'b', page_order: 4 }, { ...newPage(), id: 'a', page_order: 1 }, { ...newPage(), id: 'c', page_order: 4 }]);
check('loaded pages sort by order, ties in loaded order, then renumber', loaded.map(p => p.id + p.page_order).join() === 'a0,b1,c2');

// ---------------------------------------------------------------- saving: what changed
const p1 = { ...newPage(), canvas_state: { elements: [el('x', 1)] } };
const saved = new Map([[p1.id, pageSig(p1)]]);
check('an unchanged page isn\'t sent again', !changes([p1], saved).any);
const p1b = { ...p1, canvas_state: { elements: [el('x', 2)] } };
check('a stroke edit (new version) is sent as an update', changes([p1b], saved).update.length === 1);
check('a new paper is an update', changes([{ ...p1, background_type: 'dot' }], saved).update.length === 1);
check('a new position is an update', changes([{ ...p1, page_order: 3 }], saved).update.length === 1);
const p2 = newPage();
const cs = changes([p1, p2], saved);
check('a page never saved is an insert', cs.insert.length === 1 && cs.insert[0].id === p2.id && !cs.update.length);
check('a page that\'s gone is a delete', changes([p2], saved).remove.join() === p1.id);

// ---------------------------------------------------------------- the local scratch board
const memory = () => { const m = new Map(); return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), map: m }; };
let storage = memory();
let local = localStore({ labId: 'uplift', storage });
let got = await local.load();
check('local: a first visit gets one blank page', got.pages.length === 1 && !got.recovered);
let lp = got.pages.map(p => ({ ...p, canvas_state: { elements: [el('s1')] } }));
let res = await local.save(lp);
check('local: saves to this browser, per lab', res.saved && storage.map.has('mathlete.whiteboard.local.uplift'));
check('local: nothing to save when nothing changed', (await local.save(lp)).saved === false && !local.pending(lp));
local = localStore({ labId: 'uplift', storage });
got = await local.load();
check('local: reopening brings the page back', got.pages.length === 1 && got.pages[0].canvas_state.elements[0].id === 's1');
check('local: a different lab has its own board', (await localStore({ labId: 'wrap-lab', storage }).load()).pages[0].canvas_state.elements.length === 0);
const full = { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); }, removeItem: () => {} };
let threw = false; try { await localStore({ labId: 'x', storage: full }).save([newPage()]); } catch (e) { threw = true; }
check('local: a full browser storage is reported (not silently lost)', threw);

// ---------------------------------------------------------------- the account store, against a fake Supabase
function fakeSb({ failWrites = false } = {}) {
  const db = { whiteboard_sessions: [], whiteboard_pages: [] }, log = [];
  const q = (table) => {
    const st = { table, filters: [], op: 'select', rows: null, patch: null, sel: false };
    const run = () => {
      log.push(st.op + ' ' + table);
      if (failWrites && st.op !== 'select') return { data: null, error: { message: 'offline' } };
      const match = r => st.filters.every(([k, v, how]) => how === 'in' ? v.includes(r[k]) : how === 'is' ? (r[k] ?? null) === v : r[k] === v);
      if (st.op === 'insert') {
        const rows = (Array.isArray(st.rows) ? st.rows : [st.rows]).map(r => ({ id: r.id || 'board-' + (db[table].length + 1), updated_at: new Date().toISOString(), ...(table === 'whiteboard_sessions' ? { status: 'active', tutor_id: null } : {}), ...r }));
        db[table].push(...rows); return { data: rows, error: null };
      }
      if (st.op === 'update') { const hit = db[table].filter(match); hit.forEach(r => Object.assign(r, st.patch)); return { data: hit, error: null }; }
      if (st.op === 'delete') { db[table] = db[table].filter(r => !match(r)); return { data: null, error: null }; }
      return { data: db[table].filter(match).map(r => ({ ...r })), error: null };
    };
    const chain = {
      select() { st.sel = true; return chain; }, insert(rows) { st.op = 'insert'; st.rows = rows; return chain; },
      update(patch) { st.op = 'update'; st.patch = patch; return chain; }, delete() { st.op = 'delete'; return chain; },
      eq(k, v) { st.filters.push([k, v, 'eq']); return chain; }, is(k, v) { st.filters.push([k, v, 'is']); return chain; },
      in(k, v) { st.filters.push([k, v, 'in']); return chain; }, order() { return chain; }, limit() { return chain; },
      then(ok, bad) { return Promise.resolve(run()).then(ok, bad); }
    };
    return chain;
  };
  return { from: q, db, log };
}
let sb = fakeSb(); storage = memory();
let acc = accountStore({ labId: 'uplift', labTitle: 'Uplift', sb, userId: 'u1', storage });
got = await acc.load();
check('account: opening the whiteboard creates nothing until something is drawn', got.pages.length === 1 && sb.db.whiteboard_sessions.length === 0);
let ap = got.pages.map(p => ({ ...p, canvas_state: { elements: [el('a1')] } }));
await acc.save(ap);
check('account: the first save creates the board (tied to the lab) and its page', sb.db.whiteboard_sessions.length === 1 && sb.db.whiteboard_sessions[0].activity_id === 'uplift' &&
  sb.db.whiteboard_sessions[0].student_id === 'u1' && sb.db.whiteboard_pages.length === 1 && sb.db.whiteboard_pages[0].session_id === sb.db.whiteboard_sessions[0].id);
const writes = sb.log.length;
await acc.save(ap);
check('account: nothing is sent when nothing changed', sb.log.length === writes);
ap = addPage(ap, 0).pages;
await acc.save(ap);
check('account: a new page is inserted; the unchanged page isn\'t rewritten', sb.db.whiteboard_pages.length === 2 && sb.log.slice(writes).join() === 'insert whiteboard_pages', sb.log.slice(writes));
ap = deletePage(ap, 0).pages;
await acc.save(ap);
check('account: a deleted page is deleted, and the other renumbered', sb.db.whiteboard_pages.length === 1 && sb.db.whiteboard_pages[0].page_order === 0);
acc = accountStore({ labId: 'uplift', labTitle: 'Uplift', sb, userId: 'u1', storage });
got = await acc.load();
check('account: reopening finds the most recent board for this lab', got.pages.length === 1 && got.pages[0].id === ap[0].id && !got.recovered);
// offline: the save fails, the work is kept in this browser and comes back on the next open
const sbDown = fakeSb({ failWrites: true }); storage = memory();
acc = accountStore({ labId: 'uplift', sb: sbDown, userId: 'u2', storage });
got = await acc.load();
threw = false; try { await acc.save(got.pages.map(p => ({ ...p, canvas_state: { elements: [el('off1')] } }))); } catch (e) { threw = true; }
check('account: a failed save is reported', threw);
check('...and the unsaved work is kept in this browser', storage.map.has('mathlete.whiteboard.unsaved.u2.uplift'));
acc = accountStore({ labId: 'uplift', sb: fakeSb(), userId: 'u2', storage });
got = await acc.load();
check('...and brought back on the next open, marked recovered', got.recovered && got.pages[0].canvas_state.elements[0].id === 'off1');
await acc.save(got.pages);
check('...and cleared once it saves', !storage.map.has('mathlete.whiteboard.unsaved.u2.uplift'));
check('account: unsaved work is kept per person, so another account on this browser doesn\'t get it',
  !(await accountStore({ labId: 'uplift', sb: fakeSb(), userId: 'u3', storage }).load()).recovered);

// ---------------------------------------------------------------- lab context
check('the board is tied to the lab it was opened from', labContext({ pathname: '/learning-lab/wheel-bench/' }, 'Wheel Bench: circles at the bike shop — Mathlete MTB').labId === 'wheel-bench' &&
  labContext({ pathname: '/learning-lab/wheel-bench/' }, 'Wheel Bench: circles — Mathlete MTB').labTitle === 'Wheel Bench');
check('outside a lab, the board is a general scratch board', labContext({ pathname: '/index.html' }, 'Mathlete').labId === 'scratch');

// ---------------------------------------------------------------- live: a stand-in for the shared document
// Maps with observe/transact like Yjs, and two "browsers" linked by a pretend network.
function fakeDoc() {
  const maps = new Map();
  let tx = null;
  const doc = {
    getMap(name) { if (!maps.has(name)) maps.set(name, fakeMap(doc)); return maps.get(name); },
    transact(fn, origin = null) {
      if (tx) { fn(); return; }
      tx = { origin, changed: new Map() };
      try { fn(); } finally {
        const t = tx; tx = null;
        for (const [m, keys] of t.changed) m.fire(keys, t);
      }
    },
    note(m, k, old) { const keys = tx.changed.get(m) || new Map(); if (!keys.has(k)) keys.set(k, { oldValue: old }); tx.changed.set(m, keys); },
    get inTx() { return !!tx; }
  };
  return doc;
}
function fakeMap(doc) {
  const data = new Map(), obs = [];
  const m = {
    doc,
    get: k => data.get(k), has: k => data.has(k), values: () => data.values(), get size() { return data.size; },
    set(k, v) { if (!doc.inTx) return doc.transact(() => m.set(k, v)); doc.note(m, k, data.get(k)); data.set(k, v); },
    observe: f => obs.push(f), unobserve: f => { const i = obs.indexOf(f); if (i >= 0) obs.splice(i, 1); },
    fire(keys, t) { const ev = { keysChanged: new Set(keys.keys()), changes: { keys } }; for (const f of [...obs]) f(ev, t); }
  };
  return m;
}
// The drawing engine: a scene of elements; reconcile keeps the higher version (as the engine does).
function fakeEngine() {
  let els = [];
  return {
    getSceneElementsIncludingDeleted: () => els, getAppState: () => ({}),
    updateScene({ elements }) { if (elements) els = elements; },
    draw(e) { els = [...els.filter(x => x.id !== e.id), e]; },
    find: id => els.find(e => e.id === id)
  };
}
const reconcile = (local, remote) => {
  const out = new Map(local.map(e => [e.id, e]));
  for (const r of remote) { const l = out.get(r.id); if (!l || r.version > l.version) out.set(r.id, r); }
  return [...out.values()];
};
const NEVER = { NEVER: 'never' };
const tick = () => new Promise(r => setTimeout(r, 0));
// Two browsers: what one writes locally reaches the other (origin { from }).
function pair() {
  const T = { me: 'tutor', doc: fakeDoc(), api: fakeEngine() }, S = { me: 'student', doc: fakeDoc(), api: fakeEngine() };
  for (const [a, b] of [[T, S], [S, T]]) {
    a.doc.getMap('p:1').observe((ev, t) => {
      if (t.origin !== 'local' || a.offline) return;
      const vals = [...ev.keysChanged].map(k => [k, JSON.parse(JSON.stringify(a.doc.getMap('p:1').get(k)))]);
      b.doc.transact(() => { for (const [k, v] of vals) b.doc.getMap('p:1').set(k, v); }, { from: a.me });
    });
  }
  return { T, S };
}
const live = { protect: true, rows: { student: { admitted: true, can_draw: true } } };
function bindBoth({ T, S }) {
  T.b = bindPage({ api: T.api, ymap: T.doc.getMap('p:1'), me: 'tutor', reconcileElements: reconcile, CaptureUpdateAction: NEVER,
    guard: (changes, origin) => refereeChanges(changes, { origin, me: 'tutor', protect: live.protect, tutorIds: ['tutor'], canDraw: id => { const r = live.rows[id]; return !r || (r.admitted && r.can_draw); } }) });
  S.b = bindPage({ api: S.api, ymap: S.doc.getMap('p:1'), me: 'student', reconcileElements: reconcile, CaptureUpdateAction: NEVER,
    decorate: e => lockFor({ protect: live.protect, tutorIds: ['tutor'], ymap: S.doc.getMap('p:1') })(e) });
}
let net = pair(); bindBoth(net);
let { T, S } = net;
T.api.draw(el('t1')); T.b.pushLocal();
check('live: the tutor draws; the shared copy records who drew it (by) and who changed it last', T.doc.getMap('p:1').get('t1').customData.by === 'tutor' && T.doc.getMap('p:1').get('t1').customData.last === 'tutor');
check('...and the student\'s board shows it', S.api.find('t1') && S.api.find('t1').version === 1);
check('...without the engine sharing the map\'s own object (the engine changes elements in place)', S.api.find('t1') !== S.doc.getMap('p:1').get('t1'));
check('pushing again sends nothing new', T.b.pushLocal() === 0 && S.b.pushLocal() === 0);
check('the tutor\'s work is locked on the student\'s screen while it\'s protected', S.api.find('t1').locked === true);
check('...but the lock stays on that screen: the shared copy isn\'t locked', !S.doc.getMap('p:1').get('t1').locked && !T.api.find('t1').locked);
S.api.draw(el('s1')); S.b.pushLocal();
check('the student draws; the tutor sees it, marked as the student\'s', T.api.find('s1') && T.doc.getMap('p:1').get('s1').customData.by === 'student');
S.api.draw({ ...el('t1', 2), x: 99 }); S.b.pushLocal(); await tick();
check('protected: the student changes the tutor\'s drawing; the tutor\'s browser refuses it', T.api.find('t1').x === undefined && T.api.find('t1').version === 3, T.api.find('t1'));
check('...and puts it back for the student too (a higher version, so it wins)', S.api.find('t1').x === undefined && S.api.find('t1').version === 3, S.api.find('t1'));
S.api.draw({ ...el('t1', 4), isDeleted: true }); S.b.pushLocal(); await tick();
check('protected: the student can\'t erase the tutor\'s drawing either', !T.api.find('t1').isDeleted && !S.api.find('t1').isDeleted);
T.api.draw({ ...el('s1', 2), x: 5 }); T.b.pushLocal();
check('the tutor can change the student\'s drawing', S.api.find('s1').x === 5);
check('...and it stays the student\'s (by), changed last by the tutor', S.doc.getMap('p:1').get('s1').customData.by === 'student' && S.doc.getMap('p:1').get('s1').customData.last === 'tutor');
S.api.draw({ ...el('s1', 3), x: 6 }); S.b.pushLocal(); await tick();
check('the student can still change their own drawing after the tutor touched it', T.api.find('s1').x === 6);
live.protect = false; S.b.redecorate();
check('protection off: the tutor\'s work unlocks on the student\'s screen', !S.api.find('t1').locked);
S.api.draw({ ...el('t1', 6), x: 42 }); S.b.pushLocal(); await tick();
check('...and the student may change it', T.api.find('t1').x === 42 && S.api.find('t1').x === 42);
live.protect = true; S.b.redecorate();
check('protection on again: locked again', S.api.find('t1').locked === true);
live.rows.student.can_draw = false;
S.api.draw(el('s2')); S.b.pushLocal(); await tick();
check('drawing off: something the student still sends is removed by the tutor\'s browser', T.api.find('s2').isDeleted === true && S.api.find('s2').isDeleted === true);
S.api.draw({ ...el('s1', 4), x: 7 }); S.b.pushLocal(); await tick();
check('...and a change to their own drawing is undone', T.api.find('s1').x === 6 && S.api.find('s1').x === 6, [T.api.find('s1'), S.api.find('s1')]);
live.rows.student.can_draw = true;
// offline: the student keeps drawing; it's kept and sent when they're back (catching up = sending the map's contents)
S.offline = true; S.api.draw(el('s3')); S.b.pushLocal();
check('offline: what the student draws stays on their board', S.api.find('s3') && !T.api.find('s3'));
S.offline = false;
T.doc.transact(() => T.doc.getMap('p:1').set('s3', JSON.parse(JSON.stringify(S.doc.getMap('p:1').get('s3')))), { from: 'student', sync: true });
check('...and arrives when they\'re back', T.api.find('s3') && T.api.find('s3').customData.by === 'student');
// repair: the shared copy goes back to an older version (two browsers started the board at once): the newer one is put back
T.doc.transact(() => T.doc.getMap('p:1').set('s1', { ...T.doc.getMap('p:1').get('s1'), version: 1, x: 0 }), { from: 'student', sync: true });
await tick();
check('repair: an older shared copy doesn\'t replace a newer drawing, and the newer one is written back', T.api.find('s1').x === 6 && T.doc.getMap('p:1').get('s1').version === T.api.find('s1').version);
T.b.unbind();
S.api.draw(el('s4')); S.b.pushLocal();
check('unbound: a page that\'s no longer open isn\'t drawn into the engine', !T.api.find('s4'));
// the referee on its own
const old = { ...el('k', 3), customData: { by: 'tutor', last: 'tutor' } };
check('referee: the tutor\'s own change is never refused', !refereeChanges([{ id: 'k', oldValue: old, newValue: { ...old, version: 4, customData: { by: 'tutor', last: 'tutor' } } }], { origin: { from: 'tutor' }, me: 'tutor', protect: true, tutorIds: ['tutor'], canDraw: () => false }).length);
check('referee: a catch-up from the student that carries the tutor\'s own change is fine',
  !refereeChanges([{ id: 'k', oldValue: old, newValue: { ...old, version: 4, customData: { by: 'tutor', last: 'tutor' } } }], { origin: { from: 'student', sync: true }, me: 'tutor', protect: true, tutorIds: ['tutor'], canDraw: () => true }).length);
let back = refereeChanges([{ id: 'k', oldValue: old, newValue: { ...old, version: 9, x: 1, customData: { by: 'tutor', last: 'student' } } }], { origin: { from: 'student' }, me: 'tutor', protect: true, tutorIds: ['tutor'], canDraw: () => true });
check('referee: a refused change is put back as it was, with a version above both', back.length === 1 && back[0].version === 10 && back[0].x === undefined);
back = refereeChanges([{ id: 'n', oldValue: undefined, newValue: { ...el('n', 1), customData: { by: 'student', last: 'student' } } }], { origin: { from: 'student' }, me: 'tutor', protect: true, tutorIds: ['tutor'], canDraw: () => false });
check('referee: a new element from someone who can\'t draw is deleted', back.length === 1 && back[0].isDeleted && back[0].version === 2);

// ---------------------------------------------------------------- live: the channel's helpers
check('the channel is named by session and epoch (the database checks both)', topicFor('abc', 3) === 'wb:abc:3' && topicFor('abc') === 'wb:abc:0');
const bytes = Uint8Array.from({ length: 70000 }, (_, i) => (i * 37) % 256);
check('updates travel as base64, unchanged', fromB64(toB64(bytes)).every((b, i) => b === bytes[i]));
const long = toB64(bytes), parts = split(long);
check('a large update is split into parts under the message size', parts.length === Math.ceil(long.length / PART) && parts.every(p => p.u.length <= PART && p.n === parts.length));
check('a small one isn\'t split', split('abc').length === 1 && !split('abc')[0].n);
let J = joiner();
const got2 = [...parts].reverse().map(p => J({ ...p, from: 'x' }));
check('the parts are put back together, in any order', got2.filter(Boolean).length === 1 && got2[got2.length - 1] === long);
let t0 = 0; J = joiner(() => t0);
J({ ...parts[0], from: 'x' }); t0 = 60000; J({ u: 'z', id: 'other', i: 0, n: 2, from: 'y' });
check('parts that never complete are dropped after 30 s', J({ ...parts[1], from: 'x' }) === null);
const ld = fakeDoc();
check('no pages yet: the board hasn\'t arrived', readPages(ld).length === 0);
const lp1 = { ...newPage('graph', [el('a', 2)]), title: 'Warm-up' }, lp2 = { ...newPage(), page_order: 1 };
seed(ld, [lp1, lp2], lp1.id);
let rp = readPages(ld);
check('seed: the saved pages start the shared board, with their drawings and paper', rp.length === 2 && rp[0].title === 'Warm-up' && rp[0].background_type === 'graph' && rp[0].canvas_state.elements[0].id === 'a' && ld.getMap('meta').get('current') === lp1.id);
check('only page details go in the shared page list (drawings live in each page\'s map)', JSON.stringify(ld.getMap('meta').get('pages')[0]) === JSON.stringify(metaOf(lp1)) && !('canvas_state' in ld.getMap('meta').get('pages')[0]));
ld.getMap('p:' + lp1.id).set('gone', { ...el('gone', 3), isDeleted: true });
check('erased elements aren\'t saved as part of a page', !readPages(ld)[0].canvas_state.elements.some(e => e.id === 'gone'));
const dup = duplicatePage(readPages(ld), 0);
writePages(ld, dup.pages, dup.pages[dup.current].id);
rp = readPages(ld);
check('the tutor duplicates a page: everyone gets the copy, with its drawing, and moves to it', rp.length === 3 && rp[1].canvas_state.elements.length === 1 && ld.getMap('meta').get('current') === rp[1].id);
let fired = 0; ld.getMap('meta').observe(() => fired++);
writePages(ld, readPages(ld), ld.getMap('meta').get('current'));
check('writing the same pages again changes nothing (no needless updates)', fired === 0);

// The engine's own pointer colour (Excalidraw 0.18.1: hsl(|hash(id)| % 37 × 10, 100%, 83%)), copied here to check against.
const engineColour = id => { let t = 0; for (let i = 0; i < id.length; i++) t = (t << 5) - t + id.charCodeAt(i); return `hsl(${Math.abs(t) % 37 * 10}, 100%, 83%)`; };
const uids = ['11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222222', 'a9e0c7d2-5b1f-4e8a-9c3d-0f6b2e7a1c45'];
const looks = uids.map((u, i) => colourFor(u, i));
check('colours: each person\'s pointer key gives the engine exactly the colour shown in the panel', looks.every(l => engineColour(l.key) === l.color));
check('colours: the tutor is orange, students blue then green, so tutor and student never match', looks.map(l => hueOfKey(l.key)).join() === HUES.slice(0, 3).map(h => h * 10).join() && new Set(looks.map(l => l.color)).size === 3);
check('colours: the same person always gets the same key', colourFor(uids[1], 1).key === looks[1].key);

// ---------------------------------------------------------------- live: sessions in the database
check('the invitation link opens the session\'s lab with #wb-join', inviteLink({ id: 'S1', activity_id: 'uplift' }, { href: 'https://mathletemtb.com/learning-lab/wheel-bench/?from=x#top' }) === 'https://mathletemtb.com/learning-lab/uplift/#wb-join=S1');
const sid = '0a1b2c3d-1111-4222-8333-444455556666';
check('only a well-formed invitation is read from the address', joinIdFrom('#wb-join=' + sid) === sid && joinIdFrom('#wb-join=nope') === null && joinIdFrom('#top') === null);
function fakeSb2() {
  const base = fakeSb();
  base.db.whiteboard_participants = []; base.db.profiles = [{ user_id: 'tutor', display_name: 'Coach Kim' }, { user_id: 'stu', display_name: 'Ava' }, { user_id: 'stu2', display_name: 'Ben' }];
  const from = base.from;
  base.from = table => {
    const ch = from(table);
    const ins = ch.insert;
    ch.insert = rows => {
      if (table === 'whiteboard_participants' && base.db.whiteboard_participants.some(r => r.session_id === rows.session_id && r.user_id === rows.user_id)) {
        const failed = { then: ok => Promise.resolve({ data: null, error: { code: '23505', message: 'duplicate key' } }).then(ok) };
        return failed;
      }
      return ins(rows);
    };
    ch.not = () => ch;
    return ch;
  };
  base.rpc = async name => ({ data: name === 'my_student_ids' ? ['stu2', 'stu'] : name === 'my_role' ? 'tutor' : null, error: null });
  return base;
}
const sb2 = fakeSb2(), api = sessionApi({ sb: sb2, me: 'tutor' });
check('tutor: their students, by name', JSON.stringify(await api.students()) === JSON.stringify([{ id: 'stu', name: 'Ava' }, { id: 'stu2', name: 'Ben' }]));
const ses = await api.start({ studentId: 'stu', labId: 'uplift', title: 'Uplift' });
check('tutor: starting a session ties it to the student and the lab, run by the tutor', ses.student_id === 'stu' && ses.tutor_id === 'tutor' && ses.activity_id === 'uplift' && ses.created_by === 'tutor');
check('...and lets the tutor in (admitted, can draw)', sb2.db.whiteboard_participants.length === 1 && sb2.db.whiteboard_participants[0].role === 'tutor' && sb2.db.whiteboard_participants[0].admitted);
await api.enterAsTutor(ses);
check('...resuming doesn\'t add the tutor twice', sb2.db.whiteboard_participants.length === 1);
const stuApi = sessionApi({ sb: sb2, me: 'stu' });
await stuApi.knock(ses.id); await stuApi.knock(ses.id);
check('student: asking to join puts them in the waiting room once (not admitted)', sb2.db.whiteboard_participants.filter(r => r.user_id === 'stu').length === 1 && !sb2.db.whiteboard_participants.find(r => r.user_id === 'stu').admitted);
let ppl = await api.participants(ses.id);
check('tutor: the waiting room shows the student by name', ppl.some(r => r.user_id === 'stu' && r.name === 'Ava' && !r.admitted));
await api.admit(ses.id, 'stu', false);
check('tutor: letting them in uses the session\'s Can Draw setting', (await stuApi.myRow(ses.id)).admitted && (await stuApi.myRow(ses.id)).can_draw === false);
sb2.db.whiteboard_sessions[0].channel_epoch = 0;
let s2 = await api.nextEpoch({ ...ses, channel_epoch: 0 });
check('tutor: the channel moves on to the next epoch', s2.channel_epoch === 1);
s2 = await api.nextEpoch({ ...ses, channel_epoch: 0 });
check('...and if it already moved on, the current epoch is used (never goes back)', s2.channel_epoch === 1);
await api.remove(ses.id, 'stu');
check('tutor: removing the student deletes their place', !(await stuApi.myRow(ses.id)));
await api.end(ses.id);
check('tutor: ending the session marks it ended', sb2.db.whiteboard_sessions[0].status === 'ended' && !!sb2.db.whiteboard_sessions[0].ended_at);

// ---------------------------------------------------------------- reconnecting (createLive)
// A stand-in Y and Supabase client: enough for createLive's channel handling.
{
  const FY = { Doc: class { on() {} getMap() { return new Map(); } transact(f) { f(); } destroy() {} }, encodeStateVector: () => new Uint8Array([0]), encodeStateAsUpdate: () => new Uint8Array([0, 0]), applyUpdate() {} };
  const chans = [], removed = [];
  const fsb = {
    auth: { getSession: async () => ({ data: { session: { access_token: 't' } } }) },
    realtime: { setAuth: async () => {} },
    channel(topic) { const c = { topic, cb: null, tracked: 0, on() { return c; }, subscribe(cb) { c.cb = cb; return c; }, send: async () => 'ok', track: async () => { c.tracked++; }, untrack: async () => {}, presenceState: () => ({}) }; chans.push(c); return c; },
    removeChannel: async c => { removed.push(c); }
  };
  const et = new EventTarget(), oldAdd = globalThis.addEventListener, oldRemove = globalThis.removeEventListener;
  globalThis.addEventListener = et.addEventListener.bind(et); globalThis.removeEventListener = et.removeEventListener.bind(et);
  let net = true; const statuses = [];
  const rt = createLive({ Y: FY, sb: fsb, me: 'stu', name: 'S', role: 'student', sessionId: '00000000-0000-0000-0000-000000000001', epoch: 2, storage: { getItem: () => null, setItem() {}, removeItem() {} }, online: () => net, handlers: { onStatus: s => statuses.push(s) } });
  await rt.start();
  chans[0].cb('SUBSCRIBED');
  check('live: joins wb:<session>:<epoch> and says connected', chans.length === 1 && chans[0].topic === 'wb:00000000-0000-0000-0000-000000000001:2' && rt.status === 'connected', statuses);
  net = false; et.dispatchEvent(new Event('offline'));
  check('live: the browser goes offline: the status says so', rt.status === 'offline');
  net = true; et.dispatchEvent(new Event('online'));
  check('live: back online: reconnecting at once, still on the old channel for a moment', rt.status === 'reconnecting' && chans.length === 1);
  await new Promise(r => setTimeout(r, 650));
  check('live: ...then it leaves the old channel and joins the same one again (the old one may have lost messages)', removed[0] === chans[0] && chans.length === 2 && chans[1].topic === chans[0].topic, { removed: removed.length, chans: chans.length });
  chans[0].cb && chans[0].cb('SUBSCRIBED');
  check('live: the old channel can no longer change the status', rt.status === 'reconnecting');
  chans[1].cb('SUBSCRIBED');
  check('live: the new channel connects and shows presence (so everyone catches up)', rt.status === 'connected' && chans[1].tracked >= 1);
  et.dispatchEvent(new Event('online')); et.dispatchEvent(new Event('online'));
  await new Promise(r => setTimeout(r, 650));
  check('live: several online events close together rejoin once', chans.length === 3, chans.length);
  await rt.stop();
  et.dispatchEvent(new Event('online')); await new Promise(r => setTimeout(r, 650));
  check('live: after stop, going online does nothing', chans.length === 3);
  globalThis.addEventListener = oldAdd; globalThis.removeEventListener = oldRemove;
}

console.log(`${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

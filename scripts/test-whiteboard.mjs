#!/usr/bin/env node
// Offline unit tests for the whiteboard's plain modules (js/whiteboard/paper.js,
// pages.js, store.js, for live sessions binding.js, live.js, session.js, for
// documents and history files.js, pdf-out.js, boards.js, and for the math tools
// geometry.js, equation.js, templates.js and the coordinate plane in paper.js).
// No browser, no network (the shared map is a small stand-in for Yjs here; the
// real one is exercised by the browser run in scripts/test-whiteboard-live.mjs):
//   node scripts/test-whiteboard.mjs
// The live database rules are tested by scripts/test-whiteboard-live.mjs.

import { PAPERS, isPaper, paperCss, paperMarks, mod, GRID, MAJOR, LINE, UNIT, toPlane, toScene, labelStep, axisLabels, labelOffset, COLORS } from '../js/whiteboard/paper.js';
import * as G from '../js/whiteboard/geometry.js';
import { SNIPPETS, insertSnippet, checkTex, prepareSvg, svgDataUrl, equationFileId, isEquation, MAX_TEX, FONT } from '../js/whiteboard/equation.js';
import { TEMPLATES, STAMPS, templateById, stampById } from '../js/whiteboard/templates.js';
import { newPage, pageName, sortPages, addPage, duplicatePage, deletePage, movePage, renamePage, setPaper, insertPages, MAX_PAGES, MAX_TITLE } from '../js/whiteboard/pages.js';
import { pageSig, changes, localStore, accountStore } from '../js/whiteboard/store.js';
import { labContext } from '../js/whiteboard/workspace.js';
import { bindPage, refereeChanges, lockFor } from '../js/whiteboard/binding.js';
import { topicFor, split, joiner, toB64, fromB64, PART, readPages, seed, writePages, metaOf, colourFor, hueOfKey, HUES, createLive, readInstruments, writeInstrument } from '../js/whiteboard/live.js';
import { sessionApi, inviteLink, joinIdFrom } from '../js/whiteboard/session.js';
import { BUCKET, LIMITS, sniff, fileUuid, elementFileId, safeName, toDataURL, fileStore, imageIds } from '../js/whiteboard/files.js';
import { makePdf, pageSize } from '../js/whiteboard/pdf-out.js';
import { boardKind, canEdit, catalogMaps, groupBoards, boardsApi, pageCount } from '../js/whiteboard/boards.js';

let pass = 0, fail = 0;
const check = (name, ok, detail) => { ok ? pass++ : fail++; if (!ok) console.log('FAIL  ' + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : '')); };
const el = (id, version = 1) => ({ id, version, type: 'freedraw', isDeleted: false });

// ---------------------------------------------------------------- paper
check('five papers: blank, graph, lined, dot, coordinate plane', PAPERS.map(p => p.id).join() === 'blank,graph,lined,dot,coordinate');
check('isPaper rejects anything else', isPaper('graph') && isPaper('coordinate') && !isPaper('isometric') && !isPaper(''));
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
check('setPaper refuses an unknown paper', setPaper(pages, 0, 'isometric') === null);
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
    delete(k) { if (!doc.inTx) return doc.transact(() => m.delete(k)); doc.note(m, k, data.get(k)); data.delete(k); },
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

// ---------------------------------------------------------------- Phase 3: files, the PDF, board history
{
  // A fake Supabase with any table, .neq, and Storage.
  function fakeSb3({ failInsert = null } = {}) {
    const db = {}, objects = new Map(), log = [];
    const T = t => (db[t] = db[t] || []);
    const from = table => {
      const st = { filters: [], op: 'select', rows: null, patch: null };
      const run = () => {
        log.push(st.op + ' ' + table);
        if (st.op === 'insert' && failInsert === table) return { data: null, error: { message: 'new row violates row-level security policy' } };
        const match = r => st.filters.every(([k, v, how]) => how === 'in' ? v.includes(r[k]) : how === 'is' ? (r[k] ?? null) === v : how === 'neq' ? r[k] !== v : r[k] === v);
        if (st.op === 'insert') {
          const rows = (Array.isArray(st.rows) ? st.rows : [st.rows]).map((r, i) => ({ id: r.id || `${table}-${T(table).length + i + 1}`, created_at: new Date(Date.now() + T(table).length).toISOString(), updated_at: new Date().toISOString(),
            ...(table === 'whiteboard_sessions' ? { status: 'active', tutor_id: null } : {}), ...r }));
          T(table).push(...rows); return { data: rows, error: null };
        }
        if (st.op === 'update') { const hit = T(table).filter(match); hit.forEach(r => Object.assign(r, st.patch)); return { data: hit, error: null }; }
        if (st.op === 'delete') { db[table] = T(table).filter(r => !match(r)); return { data: null, error: null }; }
        return { data: T(table).filter(match).map(r => ({ ...r })), error: null };
      };
      const chain = {
        select() { return chain; }, insert(rows) { st.op = 'insert'; st.rows = rows; return chain; }, update(p) { st.op = 'update'; st.patch = p; return chain; },
        delete() { st.op = 'delete'; return chain; }, eq(k, v) { st.filters.push([k, v, 'eq']); return chain; }, neq(k, v) { st.filters.push([k, v, 'neq']); return chain; },
        is(k, v) { st.filters.push([k, v, 'is']); return chain; }, in(k, v) { st.filters.push([k, v, 'in']); return chain; }, order() { return chain; }, limit() { return chain; },
        then(ok, bad) { return Promise.resolve(run()).then(ok, bad); }
      };
      return chain;
    };
    const storage = { from: bucket => ({
      async upload(path, blob, opts) { log.push('upload ' + bucket + ' ' + path); if (objects.has(path) && !opts.upsert) return { data: null, error: { message: 'exists' } }; objects.set(path, { blob, type: opts.contentType }); return { data: { path }, error: null }; },
      async download(path) { const o = objects.get(path); return o ? { data: o.blob, error: null } : { data: null, error: { message: 'not found' } }; },
      async copy(a, b) { const o = objects.get(a); if (!o) return { data: null, error: { message: 'not found' } }; objects.set(b, o); return { data: { path: b }, error: null }; },
      async remove(paths) { for (const p of paths) objects.delete(p); log.push('remove ' + paths.join()); return { data: [], error: null }; }
    }) };
    return { from, storage, db, objects, log, T };
  }
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  const PATH = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|png|jpg)$/;   // supabase/whiteboard.sql
  const PNG = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
  const JPG = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 74, 70, 73, 70, 0, 1, 0xff, 0xd9]);
  const PDF = new TextEncoder().encode('%PDF-1.7\n%âãÏÓ\n');

  // ---- what a file really is
  check('files: a file is known by its first bytes (PDF, PNG, JPEG)', sniff(PDF) === 'application/pdf' && sniff(PNG) === 'image/png' && sniff(JPG) === 'image/jpeg');
  check('files: anything else is refused (GIF, SVG, HTML, a renamed text file, nothing)', [new TextEncoder().encode('GIF89a'), new TextEncoder().encode('<svg xmlns'), new TextEncoder().encode('<!DOCTYPE html>'),
    new TextEncoder().encode('PDF-1.4'), new Uint8Array(0), null].every(b => sniff(b) === null));
  check('files: names lose folders and control characters, and are cut to 200 characters', safeName('C:\\Users\\kid\\hw 3.pdf') === 'hw 3.pdf' && safeName('../../a\u0000b\n.png') === 'ab.png' &&
    safeName('   ') === 'file' && safeName('', 'image') === 'image' && safeName('x'.repeat(300)).length === 200);
  const efids = new Set(Array.from({ length: 200 }, () => elementFileId()));
  check('files: drawing-engine file ids are 40 hex characters, unique, and fit the database\'s check', efids.size === 200 && [...efids].every(id => /^[0-9a-f]{40}$/.test(id) && /^[A-Za-z0-9_-]{8,80}$/.test(id)));
  check('files: storage ids are UUIDs', Array.from({ length: 50 }, () => fileUuid()).every(id => UUID.test(id)));
  const url = await toDataURL(new Blob([PNG]), 'image/png');
  check('files: bytes become a data: URL without the DOM', url === 'data:image/png;base64,' + Buffer.from(PNG).toString('base64'));
  check('files: the limits are the database\'s (15 MB, 30 PDF pages, 200 files)', LIMITS.bytes === 15728640 && LIMITS.pdfPages === 30 && LIMITS.boardFiles === 200 && BUCKET === 'whiteboard-files');
  check('files: the images a page needs (live, image elements only, each once)', imageIds([{ canvas_state: { elements: [{ type: 'image', fileId: 'a' }, { type: 'image', fileId: 'a' }, { type: 'image', fileId: 'b', isDeleted: true }, { type: 'freedraw' }] } },
    { elements: [{ type: 'image', fileId: 'c' }] }]).join() === 'a,c');

  // ---- storing files
  const sid = '0a1b2c3d-1111-4222-8333-444455556666', sid2 = '9f8e7d6c-5555-4666-8777-888899990000';
  let sb3 = fakeSb3();
  let fs3 = fileStore({ sb: sb3, sessionId: sid });
  const efA = elementFileId();
  const rowA = await fs3.put({ blob: new Blob([PNG]), type: 'image/png', kind: 'image', name: 'my/graph.png', pageId: 'p1', elementFileId: efA });
  check('files: a file is stored at <board>/<uuid>.<ext> (the path the database and bucket accept) and listed', PATH.test(rowA.storage_path) && rowA.storage_path.startsWith(sid + '/') &&
    sb3.objects.has(rowA.storage_path) && sb3.T('whiteboard_files').length === 1 && rowA.file_name === 'graph.png' && rowA.byte_size === PNG.length, rowA);
  check('files: an upload never overwrites a stored file', sb3.log.includes('upload whiteboard-files ' + rowA.storage_path));
  let threw3 = null;
  try { await fs3.put({ blob: new Blob(['x']), type: 'image/gif', kind: 'image', name: 'a.gif' }); } catch (e) { threw3 = e.message; }
  check('files: only PDF, PNG and JPEG are stored', /Only PDF, PNG and JPEG/.test(threw3));
  threw3 = null;
  try { await fs3.put({ blob: { size: LIMITS.bytes + 1 }, type: 'image/png', kind: 'image', name: 'big.png' }); } catch (e) { threw3 = e.message; }
  check('files: nothing over 15 MB', /15 MB/.test(threw3));
  const sbNo = fakeSb3({ failInsert: 'whiteboard_files' });
  threw3 = null;
  try { await fileStore({ sb: sbNo, sessionId: sid }).put({ blob: new Blob([PNG]), type: 'image/png', kind: 'image', name: 'x.png', elementFileId: elementFileId() }); } catch (e) { threw3 = e.message; }
  check('files: if the database refuses the row, the stored file is removed again', threw3 && sbNo.objects.size === 0 && sbNo.log.some(l => l.startsWith('remove ')));
  const imgs = await fs3.images([efA, 'missing', efA]);
  check('files: a page\'s images come back as data: URLs for the drawing engine (missing ones left out)', imgs.length === 1 && imgs[0].id === efA && imgs[0].mimeType === 'image/png' && imgs[0].dataURL === url);
  check('files: asking for no images asks nothing', (await fs3.images([])).length === 0);
  const docRow = await fs3.put({ blob: new Blob([PDF]), type: 'application/pdf', kind: 'document', name: 'worksheet.pdf', pageId: 'p1' });
  const efP = elementFileId();
  await fs3.put({ blob: new Blob([JPG]), type: 'image/jpeg', kind: 'document-page', name: 'worksheet.pdf page 1', pageId: 'p2', elementFileId: efP, parentId: docRow.id, pageNumber: 1 });
  check('files: a PDF is kept as .pdf, its page pictures as .jpg tied to it', docRow.storage_path.endsWith('.pdf') && sb3.T('whiteboard_files').some(r => r.parent_id === docRow.id && r.storage_path.endsWith('.jpg') && r.page_number === 1));
  const copied = await fs3.copyTo(sid2);
  const copies = sb3.T('whiteboard_files').filter(r => r.session_id === sid2);
  const cDoc = copies.find(r => r.kind === 'document'), cPage = copies.find(r => r.kind === 'document-page');
  check('files: copying a board copies its files to the new board, with new ids and paths', copied === 3 && copies.length === 3 && copies.every(r => PATH.test(r.storage_path) && r.storage_path.startsWith(sid2 + '/') && sb3.objects.has(r.storage_path)) &&
    !copies.some(c => sb3.T('whiteboard_files').some(r => r.session_id === sid && r.id === c.id)));
  check('...keeping the drawing\'s image ids, and each PDF page tied to the copied PDF', cPage.element_file_id === efP && cPage.parent_id === cDoc.id && copies.some(r => r.element_file_id === efA));

  // ---- the PDF download
  const fakeJpeg = n => Uint8Array.from({ length: n }, (_, i) => (i === 0 ? 0xff : i === 1 ? 0xd8 : i % 251));
  const pdf = makePdf([{ jpeg: fakeJpeg(500), width: 1600, height: 2070 }, { jpeg: fakeJpeg(300), width: 1200, height: 800 }], { title: 'Café 😀', date: new Date(Date.UTC(2026, 11, 7, 9, 5, 3)) });
  const txt = Buffer.from(pdf).toString('latin1');
  check('pdf: a PDF 1.4 file that ends properly', txt.startsWith('%PDF-1.4\n') && txt.endsWith('%%EOF\n'));
  const xrefAt = +txt.match(/startxref\n(\d+)\n%%EOF/)[1];
  check('pdf: startxref points at the cross-reference table', txt.slice(xrefAt, xrefAt + 5) === 'xref\n');
  const offs = [...txt.slice(xrefAt).matchAll(/^(\d{10}) 00000 n $/gm)].map(m => +m[1]);
  check('pdf: every object is where the table says (10 objects for 2 pages)', offs.length === 9 && offs.every((o, i) => txt.slice(o).startsWith(`${i + 1} 0 obj\n`)) && /\/Size 10 /.test(txt), offs);
  check('pdf: two pages, each the shape of its picture, the longer side 11 in (792 pt)', /\/Count 2 /.test(txt) && txt.includes('/MediaBox [0 0 612.17 792]') && txt.includes('/MediaBox [0 0 792 528]'));
  check('pdf: the pictures go in as JPEG at full size', (txt.match(/\/Filter \/DCTDecode/g) || []).length === 2 && txt.includes('/Width 1600 /Height 2070') && txt.includes('/Length 500 >>'));
  check('pdf: the title is stored as UTF-16 (any name is safe) with the date', txt.includes('/Title <FEFF00430061006600E90020D83DDE00>') && txt.includes('/CreationDate (D:20261207090503Z)'));
  check('pdf: page size helper', pageSize(1000, 500).w === 792 && pageSize(1000, 500).h === 396);
  let pdfErr = 0;
  try { makePdf([]); } catch (e) { pdfErr++; }
  try { makePdf([{ jpeg: PNG, width: 10, height: 10 }]); } catch (e) { pdfErr++; }
  check('pdf: no pages, or a picture that isn\'t a JPEG, is refused', pdfErr === 2);

  // ---- a PDF's pages go into the board
  const blankP = newPage(), drawn = { ...newPage(), canvas_state: { elements: [el('d1')] } }, named = { ...newPage(), title: 'Notes' };
  const add3 = [newPage(), newPage(), newPage()];
  let ins = insertPages([drawn, blankP], 1, add3);
  check('pages: a PDF on an empty page takes its place', ins.pages.length === 4 && ins.pages[1].id === add3[0].id && ins.current === 1 && !ins.pages.some(p => p.id === blankP.id) && ins.pages.every((p, i) => p.page_order === i));
  ins = insertPages([drawn, blankP], 0, add3);
  check('pages: after a page with drawing on it, it goes after it', ins.pages.length === 5 && ins.pages[0].id === drawn.id && ins.pages[1].id === add3[0].id && ins.pages[4].id === blankP.id && ins.current === 1);
  ins = insertPages([named], 0, add3);
  check('pages: a named page counts as used', ins.pages.length === 4 && ins.pages[0].id === named.id);
  check('pages: never more than 50 pages', insertPages(Array.from({ length: 48 }, () => ({ ...newPage(), title: 'x' })), 0, add3) === null &&
    insertPages([...Array.from({ length: 47 }, () => ({ ...newPage(), title: 'x' })), newPage()], 47, add3).pages.length === 50 && insertPages([blankP], 0, []) === null);

  // ---- board history
  const me = 'u-me', tutorId = 'u-tutor', kid = 'u-kid';
  check('boards: own practice board, a session I ran, a session with my tutor, a student\'s board',
    boardKind({ student_id: me, tutor_id: null }, me) === 'own' && boardKind({ student_id: kid, tutor_id: me }, me) === 'run' &&
    boardKind({ student_id: me, tutor_id: tutorId }, me) === 'shared' && boardKind({ student_id: kid, tutor_id: null }, me) === 'watch');
  check('boards: only an open board of one\'s own can be drawn on from the list', canEdit({ student_id: me, tutor_id: null, status: 'active' }, me) &&
    !canEdit({ student_id: me, tutor_id: null, status: 'ended' }, me) && !canEdit({ student_id: me, tutor_id: tutorId, status: 'active' }, me));
  const maps3 = catalogMaps([{ id: 'algebra-1', type: 'course', course_id: 'algebra-1', name: 'Algebra 1' }, { id: 'uplift', type: 'lab', course_id: 'algebra-1', name: 'Uplift' },
    { id: 'wrap-lab', type: 'lab', course_id: 'algebra-1', name: 'Wrap Lab' }, { id: 'halfturn', type: 'lab', course_id: 'geometry', name: 'Halfturn' }]);
  check('boards: course and lab names come from the catalog', maps3.labs.get('uplift').course === 'Algebra 1' && maps3.labs.get('halfturn').course === null && maps3.courses.size === 1);
  const at = d => new Date(Date.UTC(2026, 11, d)).toISOString();
  const grouped = groupBoards([
    { id: 'b1', activity_id: 'uplift', updated_at: at(1) }, { id: 'b2', activity_id: 'wrap-lab', updated_at: at(5) }, { id: 'b3', activity_id: 'uplift', updated_at: at(3) },
    { id: 'b4', activity_id: null, title: 'Loose', updated_at: at(9) }, { id: 'b5', activity_id: 'halfturn', course: 'Geometry', updated_at: at(2) }], maps3);
  check('boards: grouped by course then lab, newest first, "Other" last', grouped.map(g => g.course).join() === 'Algebra 1,Geometry,Other' &&
    grouped[0].labs.map(l => l.lab).join() === 'Wrap Lab,Uplift' && grouped[0].labs[1].boards.map(b => b.id).join() === 'b3,b1' && grouped[2].labs[0].lab === 'Loose', grouped);
  check('boards: page counts from the embedded count', pageCount({ whiteboard_pages: [{ count: 4 }] }) === 4 && pageCount({}) === null);

  const sb4 = fakeSb3();
  sb4.T('resources').push({ id: 'algebra-1', type: 'course', course_id: 'algebra-1', name: 'Algebra 1' }, { id: 'uplift', type: 'lab', course_id: 'algebra-1', name: 'Uplift' });
  sb4.T('whiteboard_sessions').push(
    { id: sid, student_id: me, tutor_id: tutorId, activity_id: 'uplift', course: null, title: 'Uplift', status: 'ended', updated_at: at(4) },
    { id: 's-own', student_id: me, tutor_id: null, activity_id: 'uplift', course: 'Algebra 1', title: 'Uplift', status: 'active', updated_at: at(3) },
    { id: 's-other', student_id: kid, tutor_id: me, activity_id: 'uplift', title: 'Uplift', status: 'ended', updated_at: at(2) });
  sb4.T('whiteboard_pages').push({ id: 'pg1', session_id: sid, title: 'Warm-up', background_type: 'graph', canvas_state: { elements: [el('t1')] }, page_order: 0 },
    { id: 'pg2', session_id: sid, title: null, background_type: 'blank', canvas_state: { elements: [] }, page_order: 1 });
  const ef5 = elementFileId();
  await fileStore({ sb: sb4, sessionId: sid }).put({ blob: new Blob([PNG]), type: 'image/png', kind: 'image', name: 'a.png', elementFileId: ef5 });
  const api4 = boardsApi({ sb: sb4, me });
  check('boards: "mine" lists the boards where I\'m the student', (await api4.mine()).map(b => b.id).sort().join() === [sid, 's-own'].sort().join());
  check('boards: a tutor\'s list is their students\' boards (one student, or all)', (await api4.tutored()).map(b => b.id).join() === 's-other' && (await api4.tutored('nobody')).length === 0);
  check('boards: the catalog is read once', (await api4.catalog()) === (await api4.catalog()) && sb4.log.filter(l => l === 'select resources').length === 1);
  check('boards: rename tidies the name (blank goes back to none)', (await api4.rename('s-own', '  My   board ')) === 'My board' && (await api4.rename('s-own', '   ')) === null);
  let r4 = null; try { await api4.rename('nope', 'x'); } catch (e) { r4 = e.message; }
  check('boards: renaming a board that isn\'t yours says so', /can’t be renamed/.test(r4));
  r4 = null; try { await api4.reopen(sid); } catch (e) { r4 = e.message; }
  check('boards: only the tutor who ran a session can reopen it', /Only the tutor/.test(r4) && sb4.T('whiteboard_sessions').find(s => s.id === sid).status === 'ended');
  await boardsApi({ sb: sb4, me: tutorId }).reopen(sid);
  check('boards: reopening makes the session active again', sb4.T('whiteboard_sessions').find(s => s.id === sid).status === 'active' && sb4.T('whiteboard_sessions').find(s => s.id === sid).ended_at === null);
  const copy = await api4.copyToMine({ id: sid, activity_id: 'uplift', course: null, title: 'Uplift' }, { course: 'Algebra 1' });
  const cPages = sb4.T('whiteboard_pages').filter(p => p.session_id === copy.id);
  check('boards: "copy to my boards" makes my own practice board for the same lab', copy.student_id === me && !copy.tutor_id && copy.activity_id === 'uplift' && copy.title === 'Uplift (copy)' && copy.course === 'Algebra 1');
  check('...with the session\'s pages (in order, new ids) and files', cPages.length === 2 && cPages.map(p => p.title).join() === 'Warm-up,' && !cPages.some(p => p.id === 'pg1') &&
    cPages[0].canvas_state.elements[0].id === 't1' && sb4.T('whiteboard_files').some(f => f.session_id === copy.id && f.element_file_id === ef5));

  // ---- the store: view only, a new board, the board's id for uploads
  const st5 = memory();
  const ro = accountStore({ labId: 'uplift', sb: sb4, userId: me, boardId: sid, readOnly: true, storage: st5 });
  const roLoaded = await ro.load();
  const roEdit = roLoaded.pages.map(p => ({ ...p, canvas_state: { elements: [el('zz')] } }));
  const before = sb4.log.length;
  check('store: a view-only board loads its pages', roLoaded.pages.length === 2 && roLoaded.pages[0].title === 'Warm-up' && ro.readOnly);
  check('store: ...never saves, never counts as unsaved, never keeps a copy in the browser', (await ro.save(roEdit)).saved === false && !ro.pending(roEdit) && (ro.stash(roEdit), st5.map.size === 0) && sb4.log.length === before);
  r4 = null; try { await ro.ensureBoard(); } catch (e) { r4 = e.message; }
  check('store: ...and can\'t take uploads', /view only/.test(r4));
  const nb = accountStore({ labId: 'uplift', labTitle: 'Uplift', course: async () => 'Algebra 1', sb: sb4, userId: me, fresh: true, storage: st5 });
  const nbLoaded = await nb.load();
  check('store: a new board starts blank even though the lab has a board', nbLoaded.pages.length === 1 && !(nbLoaded.pages[0].canvas_state.elements || []).length && !nb.boardId);
  const nSessions = sb4.T('whiteboard_sessions').length;
  const nbId = await nb.ensureBoard();
  check('store: an upload creates the board first, filed under the course (looked up then)', nbId && nb.boardId === nbId && sb4.T('whiteboard_sessions').length === nSessions + 1 &&
    sb4.T('whiteboard_sessions').find(s => s.id === nbId).course === 'Algebra 1');
  check('store: ...only once', (await nb.ensureBoard()) === nbId && sb4.T('whiteboard_sessions').length === nSessions + 1);
  await nb.save(nbLoaded.pages.map(p => ({ ...p, canvas_state: { elements: [el('n1')] } })));
  check('store: the new board\'s pages save to it', sb4.T('whiteboard_pages').filter(p => p.session_id === nbId).length === 1);
  r4 = null; try { await accountStore({ labId: 'uplift', sb: fakeSb3(), userId: me, boardId: 'gone', storage: st5 }).ensureBoard(); } catch (e) { r4 = e.message; }
  check('store: a session that\'s gone isn\'t recreated by an upload', /no longer be saved/.test(r4));
}

// ---------------------------------------------------------------- Phase 4: the coordinate plane (paper.js)
check('plane: one unit is one grid square; y goes up', UNIT === GRID && toPlane(40, -60).x === 2 && toPlane(40, -60).y === 3 && toScene(2, 3).x === 40 && toScene(2, 3).y === -60);
check('plane: numbers every 2 units at 100% (34 px apart at least), every 1 when zoomed in, further apart zoomed out',
  labelStep(1) === 2 && labelStep(2) === 1 && labelStep(0.5) === 5 && labelStep(0.1) === 20);
let al = axisLabels(-60, -60, 200, 120, 1);
check('plane: the numbers in view, with a true minus sign and one 0 at the origin', al.map(l => l.axis + l.text).join(' ') === 'x−2 x2 x4 x6 y−2 y2 o0', al);
check('plane: each number sits on its tick', al.every(l => (l.axis === 'x' ? l.y === 0 && l.x === Number(l.text.replace('−', '-')) * UNIT : l.axis === 'y' ? l.x === 0 && l.y === -Number(l.text.replace('−', '-')) * UNIT : l.x === 0 && l.y === 0)));
check('plane: no y numbers when the y axis is out of view', axisLabels(100, -60, 200, 120, 1).every(l => l.axis === 'x'));
check('plane: nothing when both axes are out of view', axisLabels(100, 100, 200, 120, 1).length === 0);
check('plane: numbers below the x axis, left of the y axis', labelOffset({ axis: 'x' }).base === 'top' && labelOffset({ axis: 'y' }).align === 'right' && labelOffset({ axis: 'o' }).dx < 0);
c = paperCss('coordinate', 100, 50, 1);
check('plane on screen: graph paper plus two axes through the origin', c.backgroundImage.split('linear-gradient').length - 1 === 6 && c.backgroundPosition.startsWith('99px 0, 0 49px') && c.backgroundRepeat === 'no-repeat, no-repeat, repeat, repeat, repeat, repeat', c);
check('plane on screen: the axes follow scrolling and zoom', paperCss('coordinate', 100, 50, 2).backgroundPosition.startsWith('199px 0, 0 99px'));
m = paperMarks('coordinate', -50, -50, 200, 200);
check('plane in downloads: the axes drawn darker and thicker', m.lines.filter(l => l.color === COLORS.axis && l.width === 2).length === 2);
check('plane in downloads: with its numbers', m.labels.some(l => l.text === '0') && m.labels.some(l => l.text === '4' && l.axis === 'x'));
check('graph paper has no numbers', paperMarks('graph', -50, -50, 200, 200).labels.length === 0);
check('a page can be switched to the coordinate plane', setPaper([newPage()], 0, 'coordinate').pages[0].background_type === 'coordinate' && newPage('coordinate').background_type === 'coordinate');

// ---------------------------------------------------------------- Phase 4: instruments and graphs (geometry.js)
const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
check('angles are as seen: up is 90°, left 180°, down 270°', G.angleOf({ x: 0, y: 0 }, { x: 0, y: -5 }) === 90 && G.angleOf({ x: 0, y: 0 }, { x: -5, y: 0 }) === 180 && G.angleOf({ x: 0, y: 0 }, { x: 0, y: 5 }) === 270);
let pt = G.polar({ x: 10, y: 10 }, 20, 90);
check('polar goes the same way round', near(pt.x, 10) && near(pt.y, -10));
check('angles snap onto 15° marks within 2°, else whole degrees', G.snapAngle(44.2) === 45 && G.snapAngle(41.6) === 42 && G.snapAngle(-1) === 0 && G.snapAngle(359.4) === 0 && G.snapAngle(181.3) === 180);
check('lengths: tenths of a unit, pulled onto halves', G.snapUnits(3 * UNIT + 1) === 3 && G.snapUnits(3.3 * UNIT) === 3.3 && G.snapUnits(2.46 * UNIT) === 2.5);
check('numbers shown with a true minus sign', G.fmtNum(-2.5) === '−2.5' && G.fmtNum(1 / 3) === '0.33' && G.fmtNum(4) === '4');
const ruler = { x: 0, y: 0, angle: 0, length: G.RULER.length };
check('ruler: 15 units, a tick every half unit, numbers on whole units', G.RULER.length === 15 * UNIT && G.rulerTicks().length === 31 && G.rulerTicks().filter(t => t.label).length === 16 && G.rulerTicks()[30].label === '15');
let oe = G.onEdge(ruler, { x: 55, y: 30 });
check('ruler: a point is read off square to the edge', oe.t === 55 && oe.x === 55 && oe.y === 0);
check('ruler: ...and stays on the ruler', G.onEdge(ruler, { x: -40, y: 0 }).t === 0 && G.onEdge(ruler, { x: 900, y: 0 }).t === G.RULER.length);
oe = G.onEdge({ x: 0, y: 0, angle: 90, length: 300 }, { x: 5, y: -100 });
check('ruler: turned to 90°, it reads upwards', near(oe.t, 100) && near(oe.x, 0) && near(oe.y, -100));
const pr = { x: 0, y: 0, angle: 0 };
check('protractor: the reading is the angle from its baseline, 0 to 180', near(G.protractorReading(pr, G.polar(pr, 50, 60)), 60) && near(G.protractorReading(pr, G.polar(pr, 50, 135)), 135));
check('protractor: below the baseline reads the nearer end', G.protractorReading(pr, G.polar(pr, 50, 200)) === 180 && G.protractorReading(pr, G.polar(pr, 50, 330)) === 0);
check('protractor: turned 30°, a ray at 100° reads 70°', near(G.protractorReading({ x: 0, y: 0, angle: 30 }, G.polar(pr, 50, 100)), 70));
const pt2 = G.protractorTicks();
check('protractor: 181 marks, both scales numbered every 10° (inner 0→180, outer 180→0)', pt2.length === 181 && pt2.filter(t => t.inner).length === 19 && pt2[30].inner === '30' && pt2[30].outer === '150');
const arc = G.arcPoints({ x: 0, y: 0 }, 100, 0, 90);
check('compass: an arc\'s points are all on its circle, end to end', arc.every(p => near(Math.hypot(p.x, p.y), 100, 1e-6)) && near(arc[0].x, 100) && near(arc[arc.length - 1].y, -100) && arc.length === 31);
check('compass: the swing follows the pencil past 180° and stops at a full turn', G.sweepTo(170, 170, -170) === 190 && G.sweepTo(0, 10, 350) === -20 && G.sweepTo(355, 0, 20) === 360);
check('points: (x, y) pairs, with minus signs and decimals', JSON.stringify(G.parsePoints('(2, 3), (−1, 4.5); (-0.5,-2)')) === JSON.stringify([{ x: 2, y: 3 }, { x: -1, y: 4.5 }, { x: -0.5, y: -2 }]));
const throwsWith = (f, re) => { try { f(); return false; } catch (e) { return re.test(e.message); } };
check('points: friendly errors', throwsWith(() => G.parsePoints(''), /Type a point/) && throwsWith(() => G.parsePoints('(2, 3) (4)'), /\(x, y\)/) && throwsWith(() => G.parsePoints('2, 3'), /\(x, y\)/) &&
  throwsWith(() => G.parsePoints('(2000, 1)'), /1000/) && throwsWith(() => G.parsePoints(Array(51).fill('(1,1)').join(',')), /50/));
const fx = (t, x) => G.compileFunction(t).f(x);
check('graphs: y = 2x^2 − 3, implied multiplication, brackets', fx('y = 2x^2 − 3', 2) === 5 && fx('3(x + 1)', 1) === 6 && fx('f(x) = (x − 1)^2', 4) === 9 && fx('x^2x', 2) === 8);
check('graphs: functions, pi and e, powers (right to left) and a leading minus', near(fx('sin(pi/2)', 0), 1) && near(fx('sqrt x', 9), 3) && near(fx('2^x', 3), 8) && fx('2^3^2', 0) === 512 && fx('-x^2', 3) === -9 && near(fx('e^x', 1), Math.E) && near(fx('ln(e)', 0), 1) && fx('log(100)', 0) === 2 && fx('abs(x)', -4) === 4 && fx('2×x÷4', 6) === 3);
check('graphs: the name keeps what was typed', G.compileFunction('y = 0.5x^2').text === 'y = 0.5x^2' && G.compileFunction('x + 1').text === 'y = x + 1');
check('graphs: anything else is refused, never run', throwsWith(() => G.compileFunction('z + 1'), /understands/) && throwsWith(() => G.compileFunction('alert(1)'), /understands/) &&
  throwsWith(() => G.compileFunction('(x + 1'), /bracket/) && throwsWith(() => G.compileFunction('x +'), /ends too soon/) && throwsWith(() => G.compileFunction('x; 1'), /can't be used/) &&
  throwsWith(() => G.compileFunction('x'.repeat(121)), /too long/) && throwsWith(() => G.compileFunction(''), /Type a function/));
let pcs = G.sampleFunction(x => 2 * x + 1, -5, 5, { step: 0.5 });
check('graphs: a line is one piece, end to end', pcs.length === 1 && pcs[0][0][0] === -5 && pcs[0][0][1] === -9 && pcs[0].at(-1)[0] === 5);
check('graphs: 1/x breaks at 0', G.sampleFunction(G.compileFunction('1/x').f, -5, 5, { step: 0.1, ymin: -10, ymax: 10 }).length === 2);
check('graphs: tan x breaks at each asymptote', G.sampleFunction(G.compileFunction('tan x').f, -5, 5, { step: 0.01, ymin: -10, ymax: 10 }).length === 5);
check('graphs: sqrt x starts at 0', G.sampleFunction(G.compileFunction('sqrt(x)').f, -5, 5, { step: 0.5 })[0][0][0] === 0);
check('graphs: never more than maxPoints', G.sampleFunction(x => x, -1000, 1000, { step: 0.001, maxPoints: 1500 })[0].length === 1501);

// ---------------------------------------------------------------- Phase 4: equations (equation.js)
check('equations: buttons for fractions, powers, roots, subscripts, sums, Greek letters, trig and symbols',
  ['Fraction', 'Power (exponent)', 'Square root', 'Subscript', 'Sum', 'theta', 'pi', 'sine', 'less than or equal to'].every(n => SNIPPETS.some(g => g.items.some(i => i.name === n))));
let ins = insertSnippet('x = ', 4, 4, SNIPPETS[0].items[0]);
check('equations: a fraction goes in at the cursor, the cursor in its top', ins.value === 'x = \\frac{}{}' && ins.caret === 10);
ins = insertSnippet('1 + 2', 0, 5, SNIPPETS[0].items[0]);
check('equations: a selection becomes the top of the fraction', ins.value === '\\frac{1 + 2}{}' && ins.caret === ins.value.length);
ins = insertSnippet('ab', 1, 1, SNIPPETS[2].items[0]);
check('equations: a Greek letter goes where the cursor is', ins.value === 'a\\alpha b' && ins.caret === 8);
ins = insertSnippet('x+1', 0, 3, SNIPPETS[0].items[5]);
check('equations: growing brackets wrap a selection', ins.value === '\\left( x+1 \\right)');
check('equations: empty or too long is refused', /Type an equation/.test(checkTex('  ')) && /too long/.test(checkTex('x'.repeat(MAX_TEX + 1))) && checkTex('x'.repeat(MAX_TEX)) === null);
check('equations: commands that load files, make links or define macros are refused', ['\\href{a}{b}', '\\require{x}', '\\url{x}', '\\style{color:red}{x}', '\\def\\a{1}', '\\newcommand{\\a}{1}', '\\includegraphics{x}', '\\class{a}{b}', '\\data{a}{b}', '\\unicode{65}'].every(t => checkTex(t)));
check('equations: ordinary LaTeX is fine', ['\\frac{a}{b}', 'x^{2} + y_{1}', '\\sqrt[3]{x}', '\\sum_{i=1}^{n} i', '\\theta = 30^{\\circ}', '\\left| x \\right| \\le 3', '\\textcolor{red}{x}'].every(t => checkTex(t) === null));
const mj = '<svg style="vertical-align: -0.5ex;" xmlns="http://www.w3.org/2000/svg" width="5ex" height="2ex" role="img" focusable="false" viewBox="0 -750 2000 1000"><g stroke="currentColor" fill="currentColor"><path d="M0 0"/></g></svg>';
let ps = prepareSvg(mj, '#1971c2');
check('equations: MathJax\'s picture sized to the board (28 units per em, a little padding)', ps.width === Math.round((2000 + 2 * (4000 / FONT)) / 1000 * FONT) && ps.height === Math.round((1000 + 2 * (4000 / FONT)) / 1000 * FONT), ps);
check('equations: ...in the pen\'s colour, with its own size, and nothing else from MathJax\'s tag', !/currentColor/.test(ps.svg) && /fill="#1971c2"/.test(ps.svg) && /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" xmlns:xlink="http:\/\/www\.w3\.org\/1999\/xlink" width="\d+" height="\d+" viewBox="[-\d. ]+">/.test(ps.svg) && !/vertical-align|role=/.test(ps.svg));
check('equations: a colour that isn\'t a hex colour falls back to ink', /fill="#1e1e1e"/.test(prepareSvg(mj, 'red;" onload="x').svg));
check('equations: MathJax\'s error is shown, not drawn', prepareSvg('<svg viewBox="0 0 1 1"><g data-mjx-error="Missing close brace"></g></svg>').error === 'Missing close brace');
check('equations: a data: URL (works without a DOM)', svgDataUrl('<svg>é</svg>') === 'data:image/svg+xml;base64,' + Buffer.from('<svg>é</svg>').toString('base64'));
const id1 = await equationFileId('x^2', '#1e1e1e'), id2 = await equationFileId('x^2', '#1e1e1e'), id3 = await equationFileId('x^2', '#e03131'), id4 = await equationFileId('x^3', '#1e1e1e');
check('equations: the same LaTeX and colour always give the same picture id (40 characters, starting eq)', id1 === id2 && id1 !== id3 && id1 !== id4 && /^eq[0-9a-f]{38}$/.test(id1));
check('equations: ...which can\'t be mistaken for a stored file\'s id', !/^eq/.test(elementFileId()) && elementFileId().length === 40);
check('equations: told apart from other pictures', isEquation({ type: 'image', customData: { equation: { tex: 'x' } } }) && !isEquation({ type: 'image', customData: { doc: 'a' } }) && !isEquation({ type: 'text', customData: { equation: { tex: 'x' } } }) && !isEquation(null));
check('equations: the board never asks Storage for them', imageIds([{ elements: [{ type: 'image', fileId: 'a' }, { type: 'image', fileId: id1, customData: { equation: { tex: 'x' } } }].filter(e => !isEquation(e)) }]).join() === 'a');

// ---------------------------------------------------------------- Phase 4: templates and shapes (templates.js)
const TYPES = new Set(['line', 'arrow', 'rectangle', 'ellipse', 'text']);
const okSkeleton = list => Array.isArray(list) && list.length > 0 && list.every(k => TYPES.has(k.type) && Number.isFinite(k.x) && Number.isFinite(k.y) &&
  (k.type === 'text' ? typeof k.text === 'string' && k.text.length > 0 : true) &&
  (k.type === 'line' || k.type === 'arrow' ? k.points.length >= 2 && k.points[0][0] === 0 && k.points[0][1] === 0 && k.points.flat().every(Number.isFinite) : true) &&
  (k.type === 'rectangle' || k.type === 'ellipse' ? k.width > 0 && k.height > 0 : true));
check('templates: six, each on a real paper, with a page name and a well-formed outline',
  TEMPLATES.length === 6 && TEMPLATES.every(t => isPaper(t.paper) && t.title && t.title.length <= MAX_TITLE && okSkeleton(t.build())), TEMPLATES.map(t => t.id));
check('templates: ids are unique', new Set(TEMPLATES.map(t => t.id)).size === TEMPLATES.length && new Set(STAMPS.map(s => s.id)).size === STAMPS.length);
check('templates: MTB ones (trail profile, bike side view) and a coordinate-plane one', ['trail-profile', 'bike-side'].every(id => templateById(id)) && templateById('table-graph').paper === 'coordinate');
check('templates: each build is fresh (changing one page\'s outline never changes the next)', (() => { const a = templateById('worked').build(); a[0].x = 999; return templateById('worked').build()[0].x !== 999; })());
check('templates: the bike is labelled simplified, and the trail fictional', templateById('bike-side').build().some(k => k.type === 'text' && /simplified, not to scale/.test(k.text)) && templateById('trail-profile').build().some(k => k.type === 'text' && /fictional/.test(k.text)));
check('shapes: wheel, bike, jump take-off and berm, each well-formed', ['wheel', 'bike', 'ramp', 'berm'].every(id => stampById(id) && okSkeleton(stampById(id).build())) && stampById('nope') === null && templateById('nope') === null);

// ---------------------------------------------------------------- Phase 4+: instruments shared in a live session
check('shared instruments: three kinds', G.INSTRUMENT_KINDS.join() === 'ruler,protractor,compass');
check('shared instruments: a ruler keeps only its own fields, rounded, its angle 0–360', JSON.stringify(G.cleanInstrument('ruler', { x: 10.123, y: -4, angle: -30, length: 999, evil: '<script>' })) === JSON.stringify({ x: 10.12, y: -4, angle: 330 }));
check('shared instruments: the protractor\'s arm stays 0–180, the compass\'s width ½ to 40 units', G.cleanInstrument('protractor', { x: 0, y: 0, angle: 0, arm: 270 }).arm === 180 &&
  G.cleanInstrument('compass', { x: 0, y: 0, r: 1, a: 725 }).r === UNIT / 2 && G.cleanInstrument('compass', { x: 0, y: 0, r: 1e9, a: 725 }).r === 40 * UNIT && G.cleanInstrument('compass', { x: 0, y: 0, r: 80, a: 725 }).a === 5);
check('shared instruments: anything malformed is dropped', [
  ['ruler', null], ['ruler', 'x'], ['ruler', { x: 1, y: 2 }], ['ruler', { x: '1', y: 2, angle: 0 }], ['ruler', { x: NaN, y: 2, angle: 0 }], ['ruler', { x: Infinity, y: 2, angle: 0 }],
  ['ruler', { x: 2e6, y: 0, angle: 0 }], ['set-square', { x: 0, y: 0, angle: 0 }], ['__proto__', {}]].every(([k, v]) => G.cleanInstrument(k, v) === null));
{
  const d = fakeDoc(); let seen = [];
  d.getMap('inst').observe((ev, t) => seen.push(t.origin));
  writeInstrument(d, 'ruler', { x: 40, y: 20, angle: 15, length: 300 });
  check('shared instruments: putting one out writes it to the session\'s document (as this person)', JSON.stringify(readInstruments(d)) === JSON.stringify({ ruler: { x: 40, y: 20, angle: 15 } }) && seen.join() === 'local');
  writeInstrument(d, 'ruler', { x: 60, y: 20, angle: 15 });
  writeInstrument(d, 'compass', { x: 0, y: 0, r: 80, a: 0 });
  check('shared instruments: moving one replaces where it is; several can be out', readInstruments(d).ruler.x === 60 && Object.keys(readInstruments(d)).join() === 'ruler,compass');
  writeInstrument(d, 'ruler', null);
  check('shared instruments: putting one away removes it', Object.keys(readInstruments(d)).join() === 'compass' && !d.getMap('inst').has('ruler'));
  const before = seen.length;
  writeInstrument(d, 'compass', { x: 'nope' }); writeInstrument(d, 'pen', { x: 0, y: 0 });
  check('shared instruments: nothing malformed is written', seen.length === before && readInstruments(d).compass.r === 80);
  d.getMap('inst').set('protractor', { x: 1, y: 1, angle: 0, arm: 'wide' });
  d.getMap('inst').set('ruler', { x: 5, y: 5, angle: 0, onclick: 'x' });
  check('shared instruments: what arrives malformed is left out; extra fields are dropped', !('protractor' in readInstruments(d)) && JSON.stringify(readInstruments(d).ruler) === JSON.stringify({ x: 5, y: 5, angle: 0 }));
}

console.log(`${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

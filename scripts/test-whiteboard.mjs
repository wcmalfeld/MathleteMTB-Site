#!/usr/bin/env node
// Offline unit tests for the whiteboard's plain modules (js/whiteboard/paper.js,
// pages.js, store.js). No browser, no network:
//   node scripts/test-whiteboard.mjs
// The live database rules are tested by scripts/test-whiteboard-live.mjs.

import { PAPERS, isPaper, paperCss, paperMarks, mod, GRID, MAJOR, LINE } from '../js/whiteboard/paper.js';
import { newPage, pageName, sortPages, addPage, duplicatePage, deletePage, movePage, renamePage, setPaper, MAX_PAGES, MAX_TITLE } from '../js/whiteboard/pages.js';
import { pageSig, changes, localStore, accountStore } from '../js/whiteboard/store.js';
import { labContext } from '../js/whiteboard/workspace.js';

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

console.log(`${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);

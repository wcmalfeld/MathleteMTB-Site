// The whiteboard workspace (PRD §2B, §4–6, §9–10; Phase 1 of product-specs/whiteboardPlan.md).
// Loaded by js/whiteboard.js the first time someone opens the board.
//
// - Two sizes of the same board (one board per lab):
//   * full screen: a layer above the lesson (a modal dialog). The lesson underneath
//     isn't touched: its scroll position, answers and Lock In music carry on.
//   * scratch paper: a small window in the corner, draggable and resizable, while
//     the lesson stays readable and usable underneath (not modal).
//   "Expand" and "Scratch paper" move the board between them without losing anything.
//   The floating calculator stays on top and usable in both.
// - The drawing engine is Excalidraw (MIT), vendored in js/vendor/whiteboard/.
//   Its own toolbar gives pen, eraser, select, text, line, arrow, rectangle,
//   ellipse (circle), laser pointer, colours, thickness and undo/redo. This bar
//   adds what the PRD asks for on top: the highlighter, a triangle, the paper
//   (blank, graph, lined, dot), pages, PNG download and the save status.
// - Saving: js/whiteboard/store.js (a member's account, or this browser for
//   visitors), automatically, a moment after each change.
// - Live tutoring (Phase 2): js/whiteboard/live-ui.js adds the Live panel. While a
//   session runs, the board's pages come from the shared document (live.js) instead
//   of the member's own board, and the member's board comes back when they leave.
// No innerHTML: every node is built with h() below.

import { PAPERS, paperCss, drawPaper } from './paper.js';
import { pageName, addPage, duplicatePage, deletePage, movePage, renamePage, setPaper, MAX_TITLE } from './pages.js';
import { chooseStore, localStore } from './store.js';
import { attachLive } from './live-ui.js';

const VENDOR = new URL('../vendor/whiteboard/', import.meta.url).href;
const SAVE_DELAY = 1200, SAVE_MAX_WAIT = 8000, START_VIEW = { scrollX: 60, scrollY: 40 };
const HIGHLIGHTER = { currentItemStrokeColor: '#ffd43b', currentItemOpacity: 40, currentItemStrokeWidth: 10 };

const h = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return n;
};
const SVG = 'http://www.w3.org/2000/svg';
const ICONS = {
  back: ['M15 5l-7 7 7 7'],
  pages: ['M7 4h9l3 3v13H7z', 'M4 7v13h12'],
  highlighter: ['M14 4l6 6-8 8H6v-6z', 'M4 21h9'],
  triangle: ['M12 4l9 16H3z'],
  download: ['M12 4v11', 'M7 11l5 5 5-5', 'M5 20h14'],
  plus: ['M12 5v14', 'M5 12h14'],
  copy: ['M8 8h11v11H8z', 'M5 16V5h11'],
  rename: ['M4 20h4L19 9l-4-4L4 16z'],
  up: ['M12 19V5', 'M6 11l6-6 6 6'],
  down: ['M12 5v14', 'M6 13l6 6 6-6'],
  trash: ['M5 7h14', 'M9 7V4h6v3', 'M7 7l1 13h8l1-13'],
  expand: ['M14 4h6v6', 'M20 4l-7 7', 'M10 20H4v-6', 'M4 20l7-7'],
  shrink: ['M4 14h6v6', 'M10 14l-6 6', 'M20 10h-6V4', 'M14 10l6-6'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  move: ['M12 3v18', 'M3 12h18', 'M9 6l3-3 3 3', 'M9 18l3 3 3-3', 'M6 9l-3 3 3 3', 'M18 9l3 3-3 3'],
  resize: ['M20 12l-8 8', 'M20 17l-3 3'],
  moon: ['M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'],
  live: ['M12 12h.01', 'M8.5 8.5a5 5 0 0 0 0 7', 'M15.5 8.5a5 5 0 0 1 0 7', 'M5.6 5.6a9 9 0 0 0 0 12.8', 'M18.4 5.6a9 9 0 0 1 0 12.8'],
  pencil: ['M4 20h4L19 9l-4-4L4 16z', 'M13 7l4 4']
};
function icon(name) {
  const s = document.createElementNS(SVG, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
  for (const d of ICONS[name]) {
    const p = document.createElementNS(SVG, 'path');
    for (const [k, v] of Object.entries({ d, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) p.setAttribute(k, v);
    s.appendChild(p);
  }
  return s;
}
// A bar button: icon + text; the text hides on narrow screens but stays the accessible name.
const tool = (name, text, attrs = {}) => h('button', { type: 'button', class: 'mwb-tool', ...attrs }, icon(name), h('span', { class: 'mwb-tool-text' }, text));

export function labContext(loc = location, title = document.title) {
  const m = String(loc.pathname).match(/\/learning-lab\/([a-z0-9]+(?:-[a-z0-9]+)*)\//);
  return { labId: m ? m[1] : 'scratch', labTitle: String(title).split(' — ')[0].split(':')[0].trim() || 'Whiteboard' };
}

export async function createWorkspace({ root, openers = {} }) {
  const { labId, labTitle } = labContext();
  window.EXCALIDRAW_ASSET_PATH = VENDOR;                 // fonts load from our own copy, never a CDN
  const css = VENDOR + 'excalidraw.css';
  if (![...document.querySelectorAll('link[rel="stylesheet"]')].some(l => l.href === css)) {
    await new Promise(res => { const l = h('link', { rel: 'stylesheet', href: css }); l.onload = l.onerror = res; document.head.appendChild(l); });
  }
  const X = await import('../vendor/whiteboard/whiteboard-vendor.js');

  // ------------------------------------------------------------ the layer
  const status = h('p', { class: 'mwb-status', role: 'status' });
  const paperSelect = h('select', { class: 'mwb-select', id: 'mwb-paper', 'aria-label': 'Paper for this page' },
    PAPERS.map(p => h('option', { value: p.id }, p.label)));
  const pagesBtn = tool('pages', 'Pages', { 'aria-expanded': 'false', 'aria-controls': 'mwb-pages', class: 'mwb-tool mwb-pages-btn' });
  const pagesCount = h('span', { class: 'mwb-count' });
  pagesBtn.appendChild(pagesCount);
  const hlBtn = tool('highlighter', 'Highlighter', { 'aria-pressed': 'false' });
  const triBtn = tool('triangle', 'Triangle', { title: 'Add a triangle' });
  const dlBtn = tool('download', 'PNG', { 'aria-label': 'Download this page as a PNG image' });
  const darkBtn = tool('moon', 'Dark', { 'aria-pressed': 'false', 'aria-label': 'Dark mode', class: 'mwb-tool mwb-dark-btn' });
  const toScratchBtn = tool('shrink', 'Scratch paper', { class: 'mwb-tool mwb-to-scratch', 'aria-label': 'Shrink to scratch paper, so you can see the lesson' });
  const backBtn = h('button', { type: 'button', class: 'mwb-back' }, icon('back'), h('span', null, 'Back to lesson'));
  const title = h('h2', { class: 'mwb-title', id: 'mwb-title' }, h('span', { class: 'mwb-kicker' }, 'Whiteboard'), h('span', { class: 'mwb-lab' }, labTitle));
  const bar = h('header', { class: 'mwb-bar' },
    backBtn, title,
    h('div', { class: 'mwb-tools', role: 'toolbar', 'aria-label': 'Whiteboard tools' }, pagesBtn, hlBtn, triBtn,
      h('label', { class: 'mwb-paper', for: 'mwb-paper' }, h('span', { class: 'mwb-tool-text' }, 'Paper'), paperSelect), dlBtn, darkBtn, toScratchBtn),
    status);
  const list = h('ol', { class: 'mwb-page-list', 'aria-label': 'Pages' });
  const actions = h('div', { class: 'mwb-page-actions' });
  const panel = h('aside', { class: 'mwb-pages', id: 'mwb-pages', 'aria-label': 'Pages', hidden: true }, list, actions);
  const paper = h('div', { class: 'mwb-paper-layer', 'aria-hidden': 'true' });
  const host = h('div', { class: 'mwb-host' });
  const board = h('div', { class: 'mwb-board' }, paper, host);
  const main = h('div', { class: 'mwb-main' }, panel, board);
  const layer = h('div', { class: 'mwb-layer', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mwb-title', hidden: true }, bar, main);
  // the scratch-paper window
  const miniStatus = h('span', { class: 'mwb-mini-status', 'aria-hidden': 'true' });
  const moveBtn = h('button', { type: 'button', class: 'mwb-mini-move', 'aria-label': 'Move scratch paper (arrow keys)', title: 'Drag to move' }, icon('move'));
  const expandBtn = h('button', { type: 'button', class: 'mwb-mini-btn', 'aria-label': 'Expand to the full-screen whiteboard', title: 'Full screen' }, icon('expand'));
  const miniDark = h('button', { type: 'button', class: 'mwb-mini-btn', 'aria-pressed': 'false', 'aria-label': 'Dark mode', title: 'Dark mode' }, icon('moon'));
  const miniClose = h('button', { type: 'button', class: 'mwb-mini-btn', 'aria-label': 'Close scratch paper', title: 'Close' }, icon('close'));
  const resizeBtn = h('button', { type: 'button', class: 'mwb-mini-resize', 'aria-label': 'Resize scratch paper (arrow keys)', title: 'Drag to resize' }, icon('resize'));
  const miniBar = h('header', { class: 'mwb-mini-bar' }, moveBtn,
    h('h2', { class: 'mwb-mini-title', id: 'mwb-mini-title' }, 'Scratch paper'), miniStatus, miniDark, expandBtn, miniClose);
  const miniBody = h('div', { class: 'mwb-mini-body' });
  const mini = h('div', { class: 'mwb-mini', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'mwb-mini-title', hidden: true }, miniBar, miniBody, resizeBtn);
  root.append(layer, mini);

  // ------------------------------------------------------------ state
  // If the account's board can't be loaded (offline, or the database isn't set up yet), the board
  // still opens: it uses this browser instead and says so, rather than failing to open at all.
  let store = await chooseStore({ labId, labTitle });
  let loaded;
  try { loaded = await store.load(); } catch (e) {
    console.warn('Whiteboard: couldn’t load the board from the account; using this browser.', e);
    store = localStore({ labId, reason: 'offline' });
    loaded = await store.load();
  }
  let { pages, recovered } = loaded;
  let current = 0, shownId = null, api = null, mounted = null, mode = null, switching = false;
  let dirtyAt = 0, saveTimer = null, saving = null, lastVersion = -1, hlSaved = null;
  const views = new Map();               // page id -> { scrollX, scrollY, zoom } while this page is open
  const thumbs = new Map();              // page id -> { sig, url }
  let panelMode = null;                  // null | 'rename' | 'delete'
  let live = null, practice = null, viewOnly = false, enforcing = false;   // the live session's controller (live-ui.js), the member's own board while it runs

  const say = (text, tone = '') => {
    if (status.textContent !== text) status.textContent = text;
    status.dataset.tone = tone;
    miniStatus.textContent = tone === 'warn' ? 'Not saved yet' : /Saved/.test(text) ? 'Saved' : text;
    miniStatus.title = text; miniStatus.dataset.tone = tone;
  };
  const savedText = () => live ? (live.isTutor ? 'Saved to this session' : 'Your tutor’s board keeps this session')
    : store.mode === 'account' ? 'Saved to your account'
    : store.reason === 'no-access' ? 'Saved in this browser only (your account can’t save boards yet)'
      : store.reason === 'offline' ? 'Saved in this browser only (couldn’t reach your account)'
        : 'Saved in this browser only. Sign in to keep your boards.';

  // ------------------------------------------------------------ light or dark (remembered in this browser)
  const THEME_KEY = 'mathlete.whiteboard.theme';
  let theme = 'light';
  try { if (localStorage.getItem(THEME_KEY) === 'dark') theme = 'dark'; } catch (e) { /* private mode */ }
  function setTheme(t, { remember = false } = {}) {
    theme = t === 'dark' ? 'dark' : 'light';
    if (api && api.getAppState().theme !== theme) api.updateScene({ appState: { theme }, captureUpdate: X.CaptureUpdateAction.NEVER });
    board.classList.toggle('is-dark', theme === 'dark');
    for (const b of [darkBtn, miniDark]) { b.setAttribute('aria-pressed', String(theme === 'dark')); }
    darkBtn.querySelector('.mwb-tool-text').textContent = theme === 'dark' ? 'Light' : 'Dark';
    applyPaper();
    if (remember) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* private mode */ } }
  }
  for (const b of [darkBtn, miniDark]) b.addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark', { remember: true }));

  // ------------------------------------------------------------ paper
  function applyPaper() {
    if (!api) return;
    const a = api.getAppState();
    Object.assign(paper.style, paperCss(pages[current].background_type, a.scrollX, a.scrollY, a.zoom.value, theme));
    paper.dataset.paper = pages[current].background_type;
  }

  // ------------------------------------------------------------ the current page <-> the engine
  const sceneElements = () => api.getSceneElements().map(e => JSON.parse(JSON.stringify(e)));
  function syncCurrent() {
    if (!api || switching) return;
    if (live) { live.push(); pages = live.pages(); current = Math.max(0, pages.findIndex(p => p.id === shownId)); return; }
    const elements = sceneElements();
    pages = pages.map((p, i) => (i === current ? { ...p, canvas_state: { elements } } : p));
  }
  function showPage(i, { keepHistory = false } = {}) {
    switching = true;
    if (api && shownId) {
      const a = api.getAppState();
      views.set(shownId, { scrollX: a.scrollX, scrollY: a.scrollY, zoom: a.zoom });
    }
    current = Math.max(0, Math.min(i, pages.length - 1));
    const p = pages[current];
    shownId = p.id;
    const view = views.get(p.id) || { ...START_VIEW, zoom: { value: 1 } };
    api.updateScene({
      elements: X.restoreElements(p.canvas_state.elements || [], null),
      appState: { ...view, selectedElementIds: {}, editingTextElement: null },
      captureUpdate: X.CaptureUpdateAction.NEVER
    });
    if (!keepHistory) api.history.clear();     // undo stays on its own page
    if (!views.has(p.id) && (p.canvas_state.elements || []).length) api.scrollToContent(undefined, { fitToViewport: false, animate: false });
    if (live) live.bind(p.id);          // the page's shared drawing, kept in step from here on
    lastVersion = X.getSceneVersion(api.getSceneElementsIncludingDeleted());
    switching = false;
    paperSelect.value = p.background_type;
    applyPaper();
    renderPages();
  }

  // ------------------------------------------------------------ saving
  function changed() {
    if (!dirtyAt) dirtyAt = Date.now();
    clearTimeout(saveTimer);
    const wait = Math.max(0, Math.min(SAVE_DELAY, dirtyAt + SAVE_MAX_WAIT - Date.now()));
    saveTimer = setTimeout(save, wait);
    status.classList.add('is-pending');
  }
  async function save() {
    clearTimeout(saveTimer); saveTimer = null;
    if (saving) { await saving; if (!dirtyAt) return; }
    syncCurrent();
    const snapshot = pages;
    dirtyAt = 0;
    saving = (async () => {
      try {
        status.classList.add('is-saving');
        await store.save(snapshot);
        if (!dirtyAt) { status.classList.remove('is-pending'); say(savedText(), 'ok'); }
        renderThumb(current);
      } catch (e) {
        say(store.mode === 'account' ? 'Not saved yet: we’ll keep trying. Your work is kept in this browser meanwhile.' : 'This browser’s storage is full, so the board can’t be saved here.', 'warn');
        if (store.mode === 'account') { if (!dirtyAt) dirtyAt = Date.now(); clearTimeout(saveTimer); saveTimer = setTimeout(save, 5000); }
      } finally { status.classList.remove('is-saving'); saving = null; }
    })();
    return saving;
  }
  function flushNow() {                    // the page is going away: keep what we can, synchronously
    if (!api) return;
    syncCurrent();
    if (live) live.stash();
    if (!store.pending(pages)) return;
    if (store.mode === 'account') { store.stash(pages); save(); } else { try { store.save(pages); } catch (e) { /* storage full */ } }
  }
  window.addEventListener('pagehide', flushNow);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirtyAt) save(); });

  // ------------------------------------------------------------ pages panel
  async function renderThumb(i) {
    const p = pages[i]; if (!p) return;
    const els = (p.canvas_state.elements || []).filter(e => !e.isDeleted);
    const sig = p.background_type + ':' + X.getSceneVersion(els) + ':' + els.length;
    const have = thumbs.get(p.id);
    if (have && have.sig === sig) return;
    let url = null;
    if (els.length) {
      try {
        // Repaired first (restoreElements), as when the page opens: a damaged saved element would break the drawing.
        const c = await X.exportToCanvas({ elements: X.restoreElements(els, null), appState: { exportBackground: true, viewBackgroundColor: '#ffffff' }, files: api ? api.getFiles() : {}, maxWidthOrHeight: 160, exportPadding: 12 });
        url = c.toDataURL('image/png');
      } catch (e) { url = null; }
    }
    thumbs.set(p.id, { sig, url });
    const img = list.querySelector(`[data-page="${p.id}"] .mwb-thumb`);
    if (img) paintThumb(img, p);
  }
  function paintThumb(box, p) {
    box.replaceChildren();
    box.dataset.paper = p.background_type;
    const t = thumbs.get(p.id);
    if (t && t.url) box.appendChild(h('img', { src: t.url, alt: '' }));
  }
  function renderPages() {
    pagesCount.textContent = ` ${current + 1}/${pages.length}`;
    pagesBtn.setAttribute('aria-label', `Pages: page ${current + 1} of ${pages.length}`);
    list.replaceChildren(...pages.map((p, i) => {
      const box = h('span', { class: 'mwb-thumb' });
      paintThumb(box, p);
      return h('li', { 'data-page': p.id },
        h('button', { type: 'button', class: 'mwb-page' + (i === current ? ' is-current' : ''), 'aria-current': i === current ? 'page' : null,
          disabled: live && !live.isTutor && i !== current, title: live && !live.isTutor ? 'Your tutor chooses the page' : null,
          onclick: () => {
            if (i !== current) { syncCurrent(); renderThumb(current); if (live) live.setCurrent(pages[i].id); else { showPage(i); changedIfNeeded(); } }
            if (narrow()) { setPanel(false); pagesBtn.focus(); }
          } },
        box, h('span', { class: 'mwb-page-name' }, pageName(pages, i))));
    }));
    renderActions();
    if (!panel.hidden) pages.forEach((_, i) => renderThumb(i));
  }
  function apply(result, { show = true } = {}) {
    if (!result) return false;
    if (live) {                        // in a live session the tutor changes the shared pages; everyone follows
      if (!live.isTutor) return false;
      live.setPages(result.pages, result.pages[result.current].id);
      return true;
    }
    pages = result.pages;
    if (show) showPage(result.current); else { current = result.current; renderPages(); }
    changed();
    return true;
  }
  function changedIfNeeded() { if (store.pending(pages)) changed(); }
  function renderActions() {
    const name = pageName(pages, current);
    if (live && !live.isTutor) { actions.replaceChildren(h('p', { class: 'mwb-note' }, 'Your tutor chooses the pages in a live session.')); return; }
    if (panelMode === 'rename') {
      const input = h('input', { type: 'text', id: 'mwb-rename', maxlength: String(MAX_TITLE), value: pages[current].title || '', placeholder: `Page ${current + 1}` });
      const form = h('form', { class: 'mwb-form', onsubmit: e => { e.preventDefault(); panelMode = null; apply(renamePage(pages, current, input.value), { show: false }); focusAction('rename'); } },
        h('label', { for: 'mwb-rename' }, 'Page name'), input,
        h('div', { class: 'mwb-form-row' }, h('button', { type: 'submit', class: 'mwb-btn mwb-btn--go' }, 'Save'),
          h('button', { type: 'button', class: 'mwb-btn', onclick: () => { panelMode = null; renderActions(); focusAction('rename'); } }, 'Cancel')));
      form.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); panelMode = null; renderActions(); focusAction('rename'); } });
      actions.replaceChildren(form);
      input.focus(); input.select();
      return;
    }
    if (panelMode === 'delete') {
      const keep = h('button', { type: 'button', class: 'mwb-btn', onclick: () => { panelMode = null; renderActions(); focusAction('delete'); } }, 'Keep it');
      actions.replaceChildren(h('div', { class: 'mwb-form', role: 'group', 'aria-label': 'Delete page' },
        h('p', null, `Delete “${name}” and everything on it? This can’t be undone.`),
        h('div', { class: 'mwb-form-row' },
          h('button', { type: 'button', class: 'mwb-btn mwb-btn--danger', onclick: () => { panelMode = null; thumbs.delete(pages[current].id); apply(deletePage(pages, current)); focusAction('delete'); } }, 'Delete page'),
          keep)));
      keep.focus();
      return;
    }
    const act = (iconName, text, onclick, disabled) => h('button', { type: 'button', class: 'mwb-act', 'data-act': iconName, 'aria-label': text, title: text, disabled: !!disabled, onclick }, icon(iconName));
    actions.replaceChildren(h('div', { class: 'mwb-acts', role: 'group', 'aria-label': `Change ${name}` },
      act('plus', 'New page', () => { syncCurrent(); renderThumb(current); apply(addPage(pages, current)); }, pages.length >= 50),
      act('copy', `Duplicate ${name}`, () => { syncCurrent(); apply(duplicatePage(pages, current)); }, pages.length >= 50),
      act('rename', `Rename ${name}`, () => { panelMode = 'rename'; renderActions(); }),
      act('up', `Move ${name} up`, () => { syncCurrent(); apply(movePage(pages, current, -1), { show: false }); focusAction('up'); }, current === 0),
      act('down', `Move ${name} down`, () => { syncCurrent(); apply(movePage(pages, current, 1), { show: false }); focusAction('down'); }, current === pages.length - 1),
      act('trash', `Delete ${name}`, () => { syncCurrent(); panelMode = 'delete'; renderActions(); }, pages.length <= 1)));
  }
  function focusAction(which) {
    const b = actions.querySelector(`[data-act="${which}"]`);
    (b && !b.disabled ? b : actions.querySelector('.mwb-act:not([disabled])') || pagesBtn).focus();
  }
  function setPanel(open) {
    panel.hidden = !open;
    pagesBtn.setAttribute('aria-expanded', String(open));
    layer.classList.toggle('has-pages', open);
    if (open) { syncCurrent(); pages.forEach((_, i) => renderThumb(i)); }
    if (api) requestAnimationFrame(() => api.refresh());     // the board moved: keep the pointer lined up
  }
  pagesBtn.addEventListener('click', () => setPanel(panel.hidden));
  const narrow = () => window.matchMedia('(max-width: 760px)').matches;

  // ------------------------------------------------------------ bar tools
  function highlighter(on) {
    const a = api.getAppState();
    if (on) {
      hlSaved = { currentItemStrokeColor: a.currentItemStrokeColor, currentItemOpacity: a.currentItemOpacity, currentItemStrokeWidth: a.currentItemStrokeWidth };
      api.updateScene({ appState: HIGHLIGHTER, captureUpdate: X.CaptureUpdateAction.NEVER });
      api.setActiveTool({ type: 'freedraw' });
    } else if (hlSaved) {
      api.updateScene({ appState: hlSaved, captureUpdate: X.CaptureUpdateAction.NEVER });
      hlSaved = null;
    }
    hlBtn.setAttribute('aria-pressed', String(on));
    layer.classList.toggle('is-highlighting', on);
  }
  hlBtn.addEventListener('click', () => {
    if (hlSaved) { highlighter(false); api.setActiveTool({ type: 'freedraw' }); } else highlighter(true);
  });
  triBtn.addEventListener('click', () => {
    if (hlSaved) highlighter(false);
    const a = api.getAppState(), z = a.zoom.value;
    const w = 160, ht = 140;
    const cx = -a.scrollX + a.width / 2 / z, cy = -a.scrollY + a.height / 2 / z;
    const [tri] = X.convertToExcalidrawElements([{
      type: 'line', x: cx - w / 2, y: cy - ht / 2, points: [[w / 2, 0], [w, ht], [0, ht], [w / 2, 0]],
      strokeColor: a.currentItemStrokeColor, backgroundColor: a.currentItemBackgroundColor, fillStyle: a.currentItemFillStyle,
      strokeWidth: a.currentItemStrokeWidth, roughness: a.currentItemRoughness, opacity: a.currentItemOpacity
    }]);
    api.updateScene({ elements: [...api.getSceneElementsIncludingDeleted(), tri], appState: { selectedElementIds: { [tri.id]: true } }, captureUpdate: X.CaptureUpdateAction.IMMEDIATELY });
    api.setActiveTool({ type: 'selection' });
    focusBoard();                     // so Escape, Delete and the arrow keys act on the new triangle
  });
  function focusBoard() { const t = host.querySelector('.excalidraw'); if (t) t.focus(); }
  paperSelect.addEventListener('change', () => { syncCurrent(); if (apply(setPaper(pages, current, paperSelect.value), { show: false })) { applyPaper(); renderThumb(current); } });
  dlBtn.addEventListener('click', downloadPng);
  async function downloadPng() {
    syncCurrent();
    const els = api.getSceneElements();
    if (!els.length) { say('There’s nothing on this page to download yet.', 'warn'); return; }
    const pad = 32, scale = 2;
    const art = await X.exportToCanvas({
      elements: els, files: api.getFiles(), exportPadding: pad,
      appState: { ...api.getAppState(), exportBackground: false, exportWithDarkMode: false, viewBackgroundColor: 'transparent' },   // downloads stay on light paper
      getDimensions: (w, hgt) => ({ width: w * scale, height: hgt * scale, scale })
    });
    const [minX, minY] = X.getCommonBounds(els);
    const out = document.createElement('canvas'); out.width = art.width; out.height = art.height;
    const ctx = out.getContext('2d');
    drawPaper(ctx, pages[current].background_type, { x0: minX - pad, y0: minY - pad, scale, width: out.width, height: out.height });
    ctx.drawImage(art, 0, 0);
    const blob = await new Promise(res => out.toBlob(res, 'image/png'));
    const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page';
    const a = h('a', { href: URL.createObjectURL(blob), download: `${labId}-whiteboard-${slug(pageName(pages, current))}.png` });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    say('Downloaded ' + pageName(pages, current) + ' as a PNG.', 'ok');
  }

  // ------------------------------------------------------------ the engine
  async function mountEngine() {
    const first = pages[current];
    mounted = X.mountExcalidraw(host, {
      initialData: {
        elements: X.restoreElements(first.canvas_state.elements || [], null),
        appState: { viewBackgroundColor: 'transparent', currentItemRoughness: 0, theme, ...START_VIEW, zoom: { value: 1 } },
        scrollToContent: (first.canvas_state.elements || []).length > 0     // a page drawn on a wider screen opens with its drawing in view
      },
      langCode: 'en', name: labTitle + ' whiteboard', autoFocus: true, aiEnabled: false,
      onPointerUpdate: p => { if (live) live.pointer(p); },
      validateEmbeddable: () => false,
      UIOptions: {
        canvasActions: { loadScene: false, saveToActiveFile: false, export: false, saveAsImage: false, toggleTheme: null, changeViewBackgroundColor: false, clearCanvas: true },
        tools: { image: false }
      }
    }, { menu: [{ label: 'Light / dark mode', onSelect: () => setTheme(theme === 'dark' ? 'light' : 'dark', { remember: true }) }] });
    api = await mounted.ready;
    shownId = first.id;
    lastVersion = X.getSceneVersion(api.getSceneElementsIncludingDeleted());
    api.onScrollChange(() => applyPaper());
    api.onChange((elements, appState) => {
      if (switching) return;
      if (viewOnly && !appState.viewModeEnabled && !enforcing) {      // drawing is off in this live session: put view only back
        enforcing = true;
        setTimeout(() => { enforcing = false; if (viewOnly) setViewOnly(true); }, 0);
        return;
      }
      if (hlSaved && appState.activeTool.type !== 'freedraw') highlighter(false);
      if (appState.theme !== theme) setTheme(appState.theme, { remember: true });   // the engine's own shortcut (Alt+Shift+D)
      const v = X.getSceneVersion(elements);
      if (v !== lastVersion) { lastVersion = v; if (live) { live.local(); if (live.isTutor) changed(); } else changed(); }
    });
    paperSelect.value = first.background_type;
    setTheme(theme);
    renderPages();
  }

  // ------------------------------------------------------------ the scratch-paper window: position and size
  const GEO_KEY = 'mathlete.whiteboard.scratch', MIN_W = 260, MIN_H = 240, EDGE = 8;
  let geo = null;
  try { geo = JSON.parse(localStorage.getItem(GEO_KEY) || 'null'); } catch (e) { geo = null; }
  function defaultGeo() {
    const vw = window.innerWidth, vh = window.innerHeight;
    if (vw <= 520) { const hgt = Math.round(Math.min(380, vh * 0.45)); return { w: vw - 2 * EDGE, h: hgt, x: EDGE, y: vh - hgt - 76 }; }
    const w = Math.min(440, vw - 2 * EDGE), hgt = Math.min(420, vh - 120);
    return { w, h: hgt, x: vw - w - 16, y: vh - hgt - 84 };     // bottom right, just above the buttons
  }
  function placeMini() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const g = { ...(geo || defaultGeo()) };
    g.w = Math.max(Math.min(MIN_W, vw - 2 * EDGE), Math.min(g.w, vw - 2 * EDGE));
    g.h = Math.max(Math.min(MIN_H, vh - 2 * EDGE), Math.min(g.h, vh - 2 * EDGE));
    g.x = Math.max(EDGE, Math.min(g.x, vw - g.w - EDGE));
    g.y = Math.max(EDGE, Math.min(g.y, vh - g.h - EDGE));
    Object.assign(mini.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px' });
    return g;
  }
  let refreshQueued = false;
  const refreshSoon = () => { if (!api || refreshQueued) return; refreshQueued = true; requestAnimationFrame(() => { refreshQueued = false; api.refresh(); applyPaper(); }); };
  function setGeo(g, { persist = true } = {}) {
    geo = g; geo = placeMini(); refreshSoon();
    if (persist) { try { localStorage.setItem(GEO_KEY, JSON.stringify(geo)); } catch (e) { /* private mode */ } }
  }
  // Drag the header (or the move button) to move; drag the corner to resize. Arrow keys on those buttons do the same.
  function dragger(handle, apply) {
    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0 || (handle === miniBar && e.target.closest('button:not(.mwb-mini-move)'))) return;
      e.preventDefault();
      const start = { px: e.clientX, py: e.clientY, g: { ...placeMini() } };
      handle.setPointerCapture(e.pointerId);
      mini.classList.add('is-dragging');
      const move = ev => setGeo(apply(start.g, ev.clientX - start.px, ev.clientY - start.py), { persist: false });
      const up = () => { handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); mini.classList.remove('is-dragging'); setGeo(geo); };
      handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
    });
  }
  const moveBy = (g, dx, dy) => ({ ...g, x: g.x + dx, y: g.y + dy });
  const sizeBy = (g, dx, dy) => ({ ...g, w: Math.max(MIN_W, g.w + dx), h: Math.max(MIN_H, g.h + dy) });
  dragger(miniBar, moveBy);
  dragger(resizeBtn, sizeBy);
  const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  for (const [btn, fn] of [[moveBtn, moveBy], [resizeBtn, sizeBy]]) {
    btn.addEventListener('keydown', e => {
      const d = ARROWS[e.key]; if (!d) return;
      e.preventDefault();
      const step = e.shiftKey ? 80 : 20;
      setGeo(fn(placeMini(), d[0] * step, d[1] * step));
    });
  }
  window.addEventListener('resize', () => { if (mode === 'scratch') { placeMini(); refreshSoon(); } });

  // ------------------------------------------------------------ open and close
  const outside = () => [...document.body.children].filter(n => n !== root && n.id !== 'mcalc-root' && n.tagName !== 'SCRIPT' && n.tagName !== 'LINK');
  let inerted = [], prevOverflow = '';
  function canEscape(target) {
    if (!host.contains(target)) return true;   // focus in our bar, panel or the window's header
    const a = api.getAppState();
    return !a.editingTextElement && !a.newElement && !a.openDialog && !a.openMenu && !a.openPopup && !a.openSidebar &&
      a.activeTool.type === 'selection' && !Object.keys(a.selectedElementIds || {}).length && !hlSaved;
  }
  const onEscape = e => {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (mode === 'full' && !panel.hidden && narrow() && panel.contains(e.target) && !panelMode) { e.preventDefault(); setPanel(false); pagesBtn.focus(); return; }
    if (canEscape(e.target)) { e.preventDefault(); close(); }
  };
  layer.addEventListener('keydown', onEscape, true);
  mini.addEventListener('keydown', onEscape, true);
  backBtn.addEventListener('click', () => close());
  miniClose.addEventListener('click', () => close());
  expandBtn.addEventListener('click', () => open('full'));
  toScratchBtn.addEventListener('click', () => open('scratch'));

  function leaveFull() {
    layer.hidden = true;
    document.body.classList.remove('mwb-open');
    inerted.forEach(n => { n.inert = false; }); inerted = [];
    document.documentElement.style.overflow = prevOverflow;
  }
  function leaveScratch() {
    mini.hidden = true;
    document.body.classList.remove('mwb-scratch');
  }
  // open('full') or open('scratch'); from the other size, the board moves across as it is.
  async function open(to = 'full') {
    if (mode === to) { focusBoard(); return; }
    const from = mode;
    if (from === 'full') leaveFull();
    if (from === 'scratch') leaveScratch();
    mode = to;
    if (hlSaved && to === 'scratch') highlighter(false);
    if (to === 'full') {
      panel.after(board);                 // between the pages panel and the Live panel
      prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      inerted = outside().filter(n => !n.inert);
      inerted.forEach(n => { n.inert = true; });
      layer.hidden = false;
      document.body.classList.add('mwb-open');
    } else {
      miniBody.appendChild(board);
      placeMini();
      mini.hidden = false;
      document.body.classList.add('mwb-scratch');
    }
    syncOpeners();
    if (!api) {
      say('Loading…');
      await mountEngine();
      if (to === 'full' && window.matchMedia('(min-width: 1100px)').matches) setPanel(true);
      say(recovered ? 'Brought back work that hadn’t been saved. Saving it now…' : savedText(), recovered ? 'warn' : 'ok');
      if (recovered) changed();
    } else {
      refreshSoon();
      // moving between sizes: bring the drawing into view in the new size
      if (from && api.getSceneElements().length) requestAnimationFrame(() => requestAnimationFrame(() => { api.scrollToContent(undefined, { fitToViewport: false, animate: false }); applyPaper(); }));
    }
    applyPaper();
    focusBoard();
  }
  function close() {
    if (!mode) return;
    const was = mode;
    if (hlSaved) highlighter(false);
    syncCurrent();
    if (store.pending(pages)) save();
    if (was === 'full') leaveFull(); else leaveScratch();
    mode = null;
    syncOpeners();
    const back = openers[was] || openers.full;
    if (back) back.focus();
  }
  function syncOpeners() {
    if (openers.scratch) openers.scratch.setAttribute('aria-expanded', String(mode === 'scratch'));
  }

  // ------------------------------------------------------------ live sessions (js/whiteboard/live-ui.js)
  // ctrl: { isTutor, store, pages(), currentId(), bind(pageId), push(), local(), setPages(), setCurrent(), pointer(), stash(), unbind() }
  async function enterLive(ctrl) {
    if (!api) await open('full');
    syncCurrent();
    if (!live) { if (store.pending(pages)) await save().catch(() => {}); practice = { store, pages, current }; }
    else live.unbind();
    clearTimeout(saveTimer); dirtyAt = 0;
    if (hlSaved) highlighter(false);
    live = ctrl; store = ctrl.store;
    views.clear(); thumbs.clear(); panelMode = null;
    pages = ctrl.pages();
    showPage(Math.max(0, pages.findIndex(p => p.id === ctrl.currentId())));
    api.history.clear();
    paperSelect.disabled = !ctrl.isTutor;
    layer.classList.add('is-live'); mini.classList.add('is-live');
    say(savedText(), 'ok');
  }
  // The shared pages changed (another page, a new page, the paper…): show them.
  function refreshLive() {
    if (!live || !api) return;
    const next = live.pages();
    const at = Math.max(0, next.findIndex(p => p.id === live.currentId()));
    pages = next;
    if (next[at].id !== shownId) showPage(at);
    else { current = at; paperSelect.value = next[at].background_type; applyPaper(); renderPages(); }
  }
  async function leaveLive() {
    if (!live) return;
    syncCurrent();
    if (live.isTutor && store.pending(pages)) await save().catch(() => {});
    clearTimeout(saveTimer); dirtyAt = 0;
    live.unbind(); live = null;
    setViewOnly(false); setCollaborators(new Map());
    ({ store, pages, current } = practice); practice = null;
    views.clear(); thumbs.clear(); panelMode = null; shownId = null;
    showPage(current);
    api.history.clear();
    paperSelect.disabled = false;
    layer.classList.remove('is-live'); mini.classList.remove('is-live');
    say(savedText(), 'ok');
  }
  function setViewOnly(on) {
    viewOnly = !!on;
    if (api && api.getAppState().viewModeEnabled !== viewOnly) api.updateScene({ appState: { viewModeEnabled: viewOnly }, captureUpdate: X.CaptureUpdateAction.NEVER });
    if (viewOnly && hlSaved) highlighter(false);
    hlBtn.disabled = triBtn.disabled = viewOnly;
    layer.classList.toggle('is-view-only', viewOnly);
  }
  function setCollaborators(map) { if (api) api.updateScene({ collaborators: map, captureUpdate: X.CaptureUpdateAction.NEVER }); }

  const ws = {
    X, h, icon, tool, labId, labTitle, root, layer, main, mini, tools: bar.querySelector('.mwb-tools'), bar, say,
    get api() { return api; }, get store() { return practice ? practice.store : store; }, get mode() { return mode; },
    get shownPageId() { return shownId; }, open, enterLive, leaveLive, refreshLive, setViewOnly, setCollaborators,
    changed: () => { if (live && live.isTutor) changed(); }, savedText: () => savedText()
  };
  const liveUi = attachLive(ws);

  return {
    open, close, get mode() { return mode; }, get isOpen() { return !!mode; }, get api() { return api; }, get store() { return store; }, save, get pages() { return pages; },
    join: id => liveUi.join(id), get live() { return liveUi; }
  };
}

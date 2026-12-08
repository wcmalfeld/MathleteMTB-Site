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
// - Documents and history (Phase 3):
//   * Upload: a PDF worksheet (each page becomes a whiteboard page, the PDF's page
//     locked underneath so writing on it never changes it) or a photo or image (added
//     to this page). Files are stored with the board (files.js, uploads.js); a member
//     has to be signed in to add them.
//   * PDF: the whole board as one PDF (pdf-out.js); PNG stays for one page.
//   * Boards (boards-ui.js): every board the member can see, by course and lab; open
//     one (view only if it isn't theirs to change), start a new one, copy a session.
// - Math tools (Phase 4): the Math menu (math-ui.js) has the equation editor (equation-ui.js,
//   MathJax), the ruler, protractor and compass (instruments.js), plotting points and graphing
//   y = … on coordinate-plane paper (paper.js, geometry.js), template pages and MTB shapes
//   (templates.js). Double-click an equation to change it.
// No innerHTML: every node is built with h() below.

import { PAPERS, paperCss, drawPaper, axisLabels, labelOffset, toScene, UNIT } from './paper.js';
import { pageName, addPage, duplicatePage, deletePage, movePage, renamePage, setPaper, insertPages, newPage, MAX_TITLE, MAX_PAGES } from './pages.js';
import { chooseStore, localStore, accountStore } from './store.js';
import { attachLive } from './live-ui.js';
import { attachBoards } from './boards-ui.js';
import { boardsApi } from './boards.js';
import { fileStore, sniff, elementFileId, imageIds, safeName, toDataURL, LIMITS } from './files.js';
import { prepareImage, openPdf, jpegBytes } from './uploads.js';
import { makePdf } from './pdf-out.js';
import { isEquation } from './equation.js';
import { equationFiles, equationFile, openEquationEditor } from './equation-ui.js';
import { createInstruments } from './instruments.js';
import { attachMath } from './math-ui.js';
import { templateById, stampById } from './templates.js';
import { sampleFunction, fmtNum } from './geometry.js';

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
  pencil: ['M4 20h4L19 9l-4-4L4 16z', 'M13 7l4 4'],
  upload: ['M12 16V4', 'M7 9l5-5 5 5', 'M5 20h14'],
  pdf: ['M7 3h7l5 5v13H7z', 'M14 3v5h5', 'M10 13h6', 'M10 17h6'],
  boards: ['M4 6h6l2 2h8v11H4z', 'M4 10h16'],
  math: ['M3 13h3l3 6 5-15h7', 'M15 10l5 5', 'M20 10l-5 5']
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
// 'mwb-tool--short' tools show only their icon on mid-sized screens (css/whiteboard.css); the title says what they are.
const tool = (name, text, attrs = {}) => h('button', { type: 'button', class: 'mwb-tool', title: text, ...attrs }, icon(name), h('span', { class: 'mwb-tool-text' }, text));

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
  const triBtn = tool('triangle', 'Triangle', { title: 'Add a triangle', class: 'mwb-tool mwb-tool--short' });
  const upBtn = tool('upload', 'Upload', { title: 'Add a PDF worksheet, a photo or an image (PDF, PNG or JPG, up to 15 MB)', 'aria-label': 'Upload a PDF, photo or image' });
  const upInput = h('input', { type: 'file', accept: 'application/pdf,image/png,image/jpeg,.pdf,.png,.jpg,.jpeg', class: 'mwb-file', tabindex: '-1', 'aria-hidden': 'true' });
  const dlBtn = tool('download', 'PNG', { 'aria-label': 'Download this page as a PNG image', title: 'Download this page as a PNG', class: 'mwb-tool mwb-tool--short' });
  const pdfBtn = tool('pdf', 'PDF', { 'aria-label': 'Download the whole board as a PDF', title: 'Download every page as one PDF', class: 'mwb-tool mwb-tool--short' });
  const darkBtn = tool('moon', 'Dark', { 'aria-pressed': 'false', 'aria-label': 'Dark mode', class: 'mwb-tool mwb-tool--short mwb-dark-btn' });
  const toScratchBtn = tool('shrink', 'Scratch paper', { class: 'mwb-tool mwb-to-scratch', 'aria-label': 'Shrink to scratch paper, so you can see the lesson' });
  const paperLabel = h('label', { class: 'mwb-paper', for: 'mwb-paper' }, h('span', { class: 'mwb-tool-text' }, 'Paper'), paperSelect);
  const backBtn = h('button', { type: 'button', class: 'mwb-back' }, icon('back'), h('span', null, 'Back to lesson'));
  const title = h('h2', { class: 'mwb-title', id: 'mwb-title' }, h('span', { class: 'mwb-kicker' }, 'Whiteboard'), h('span', { class: 'mwb-lab' }, labTitle));
  const bar = h('header', { class: 'mwb-bar' },
    backBtn, title,
    h('div', { class: 'mwb-tools', role: 'toolbar', 'aria-label': 'Whiteboard tools' }, pagesBtn, hlBtn, triBtn,
      paperLabel, upBtn, upInput, dlBtn, pdfBtn, darkBtn, toScratchBtn),
    status);
  const list = h('ol', { class: 'mwb-page-list', 'aria-label': 'Pages' });
  const actions = h('div', { class: 'mwb-page-actions' });
  const panel = h('aside', { class: 'mwb-pages', id: 'mwb-pages', 'aria-label': 'Pages', hidden: true }, list, actions);
  const axes = h('div', { class: 'mwb-axis-labels' });          // the coordinate plane's numbers
  const paper = h('div', { class: 'mwb-paper-layer', 'aria-hidden': 'true' }, axes);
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
  // A new board is filed under this lab's course (from the catalog), looked up only when it's created.
  let history = null;
  const boardsDb = () => { if (!history && store && store.sb) history = boardsApi({ sb: store.sb, me: store.userId }); return history; };
  const courseOf = async () => { const b = boardsDb(); return b ? ((await b.catalog()).labs.get(labId) || {}).course || null : null; };
  let store = await chooseStore({ labId, labTitle, course: courseOf });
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
  let live = null, practice = null, viewOnly = false, liveViewOnly = false, enforcing = false;   // the live session's controller (live-ui.js), the member's own board while it runs
  let uploading = false, exporting = false;
  let instruments = null, mathUi = null, eqEditor = null, viewAt = '';   // Phase 4: the instruments layer, the Math menu, the open equation editor
  const acct = () => (practice ? practice.store : store);     // the member's own store (it has their account, if they're signed in)
  // A board opened from the history (boards-ui.js): { row, readOnly, why } while it's shown, null for this lab's own board.
  let opened = null;

  const say = (text, tone = '') => {
    if (status.textContent !== text) status.textContent = text;
    status.dataset.tone = tone;
    miniStatus.textContent = tone === 'warn' ? 'Not saved yet' : /Saved/.test(text) ? 'Saved' : text;
    miniStatus.title = text; miniStatus.dataset.tone = tone;
  };
  // A message about something the member just did (an upload, a download) stays a few seconds
  // before the save status takes the line back.
  let holdUntil = 0, holdTimer = null;
  const notify = (text, tone = 'ok') => {
    say(text, tone);
    holdUntil = Date.now() + 6000;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { if (!dirtyAt && !saving && !uploading && !exporting) say(savedText(), 'ok'); }, 6000);
  };
  const held = () => Date.now() < holdUntil || uploading;
  const savedText = () => live ? (live.isTutor ? 'Saved to this session' : 'Your tutor’s board keeps this session')
    : opened && opened.readOnly ? 'View only: ' + opened.why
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
    darkBtn.querySelector('.mwb-tool-text').textContent = darkBtn.title = theme === 'dark' ? 'Light' : 'Dark';
    applyPaper();
    if (remember) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* private mode */ } }
  }
  for (const b of [darkBtn, miniDark]) b.addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark', { remember: true }));

  // ------------------------------------------------------------ paper
  function applyPaper() {
    if (!api) return;
    const a = api.getAppState(), type = pages[current].background_type, z = a.zoom.value;
    Object.assign(paper.style, paperCss(type, a.scrollX, a.scrollY, z, theme));
    paper.dataset.paper = type;
    if (type === 'coordinate') {
      const sig = [a.scrollX, a.scrollY, z, a.width, a.height].join();
      if (axes.dataset.sig !== sig) {
        axes.dataset.sig = sig;
        axes.replaceChildren(...axisLabels(-a.scrollX, -a.scrollY, a.width / z, a.height / z, z).map(l => {
          const o = labelOffset(l);
          return h('span', { class: 'mwb-axis-num is-' + l.axis, style: `left:${((l.x + a.scrollX) * z + o.dx).toFixed(1)}px;top:${((l.y + a.scrollY) * z + o.dy).toFixed(1)}px` }, l.text);
        }));
      }
    } else if (axes.firstChild) { axes.replaceChildren(); axes.dataset.sig = ''; }
    if (instruments) instruments.update();
  }
  // A coordinate plane opens with its origin in the middle of the board.
  function centreOrigin() {
    const a = api.getAppState(), z = a.zoom.value;
    api.updateScene({ appState: { scrollX: a.width / 2 / z, scrollY: a.height / 2 / z }, captureUpdate: X.CaptureUpdateAction.NEVER });
  }

  // ------------------------------------------------------------ the current page <-> the engine
  const sceneElements = () => api.getSceneElements().map(e => JSON.parse(JSON.stringify(e)));
  function syncCurrent() {
    if (!api || switching) return;
    if (live) { live.push(); pages = live.pages(); current = Math.max(0, pages.findIndex(p => p.id === shownId)); return; }
    const elements = sceneElements();
    pages = pages.map((p, i) => (i === current ? { ...p, canvas_state: { elements } } : p));
  }
  // A page first opens with its drawing in view; a PDF page opens at its top, as wide as the board allows.
  const sheetOf = p => ((p && p.canvas_state && p.canvas_state.elements) || []).find(e => e.type === 'image' && e.locked && !e.isDeleted && e.customData && e.customData.page);
  function toContent(p) {
    if (p && p.background_type === 'coordinate') { centreOrigin(); return; }
    const sheet = sheetOf(p);
    if (!sheet) { api.scrollToContent(undefined, { fitToViewport: false, animate: false }); return; }
    const a = api.getAppState();
    const zoom = Math.max(0.25, Math.min(1, (a.width - 48) / sheet.width));
    api.updateScene({ appState: { zoom: { value: zoom }, scrollX: (a.width / zoom - sheet.width) / 2 - sheet.x, scrollY: 72 / zoom - sheet.y }, captureUpdate: X.CaptureUpdateAction.NEVER });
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
    if (!views.has(p.id) && ((p.canvas_state.elements || []).length || p.background_type === 'coordinate')) toContent(p);
    if (live) live.bind(p.id);          // the page's shared drawing, kept in step from here on
    // Pictures this browser already has (a PDF page just added, a page seen before) are handed to the engine
    // again now that their elements are on screen, so it draws them rather than a placeholder.
    const have = api.getFiles(), known = imageIds([p]).map(id => have[id]).filter(Boolean);
    if (known.length) api.addFiles(known);
    loadFiles(p.canvas_state.elements || []);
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
    if (store.pending(snapshot) && !held()) say('Saving…');      // the saved / saving indicator (the dot shows unsaved changes meanwhile)
    saving = (async () => {
      try {
        status.classList.add('is-saving');
        await store.save(snapshot);
        if (!dirtyAt) { status.classList.remove('is-pending'); if (!held()) say(savedText(), 'ok'); }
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
    const files = api ? api.getFiles() : {};
    const sig = p.background_type + ':' + X.getSceneVersion(els) + ':' + els.length + ':' + els.filter(e => e.type === 'image' && files[e.fileId]).length;
    if (els.some(e => e.type === 'image' && !files[e.fileId])) loadFiles(els);
    const have = thumbs.get(p.id);
    if (have && have.sig === sig) return;
    let url = null;
    if (els.length) {
      try {
        // Repaired first (restoreElements), as when the page opens: a damaged saved element would break the drawing.
        const c = await X.exportToCanvas({ elements: X.restoreElements(els, null), appState: { exportBackground: true, viewBackgroundColor: '#ffffff' }, files, maxWidthOrHeight: 160, exportPadding: 12 });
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
    if (!live && opened && opened.readOnly) { actions.replaceChildren(h('p', { class: 'mwb-note' }, 'View only: look through the pages, or download them as a PNG or PDF.')); return; }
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
  paperSelect.addEventListener('change', () => { setPaperTo(paperSelect.value); });
  function setPaperTo(type) {
    syncCurrent();
    const empty = !api.getSceneElements().length;
    if (!apply(setPaper(pages, current, type), { show: false })) return false;
    paperSelect.value = type;
    if (type === 'coordinate' && empty) centreOrigin();
    applyPaper(); renderThumb(current);
    return true;
  }
  dlBtn.addEventListener('click', downloadPng);
  pdfBtn.addEventListener('click', downloadPdf);
  // A page as a picture on its paper (light, whatever the screen's mode), its images loaded first. null: nothing on it.
  async function renderPageCanvas(p, { maxSide = 4000 } = {}) {
    const els = X.restoreElements(((p.canvas_state && p.canvas_state.elements) || []).filter(e => !e.isDeleted), null);
    if (!els.length) return null;
    await loadFiles(els);
    const pad = 32;
    const [minX, minY, maxX, maxY] = X.getCommonBounds(els);
    const scale = Math.max(0.25, Math.min(2, maxSide / (Math.max(maxX - minX, maxY - minY) + 2 * pad)));
    const art = await X.exportToCanvas({
      elements: els, files: api.getFiles(), exportPadding: pad,
      appState: { exportBackground: false, exportWithDarkMode: false, viewBackgroundColor: 'transparent' },   // downloads stay on light paper
      getDimensions: (w, hgt) => ({ width: w * scale, height: hgt * scale, scale })
    });
    const out = document.createElement('canvas'); out.width = art.width; out.height = art.height;
    const ctx = out.getContext('2d');
    drawPaper(ctx, p.background_type, { x0: minX - pad, y0: minY - pad, scale, width: out.width, height: out.height });
    ctx.drawImage(art, 0, 0);
    return out;
  }
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page';
  const boardName = () => (opened && opened.row.title) || labTitle || 'Whiteboard';
  function download(blob, name) {
    const a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  async function downloadPng() {
    syncCurrent();
    const out = await renderPageCanvas(pages[current]);
    if (!out) { notify('There’s nothing on this page to download yet.', 'warn'); return; }
    download(await new Promise(res => out.toBlob(res, 'image/png')), `${labId}-whiteboard-${slug(pageName(pages, current))}.png`);
    notify('Downloaded ' + pageName(pages, current) + ' as a PNG.', 'ok');
  }
  // Every page with something on it, as one PDF (PRD §9: "Download the complete session as a PDF").
  async function downloadPdf() {
    if (exporting) return;
    exporting = true; pdfBtn.disabled = true;
    try {
      syncCurrent();
      const list = [...pages], images = [];
      for (let i = 0; i < list.length; i++) {
        notify(`Making the PDF: page ${i + 1} of ${list.length}…`);
        const c = await renderPageCanvas(list[i], { maxSide: 2400 });
        if (c) images.push({ jpeg: await jpegBytes(c, 0.88), width: c.width, height: c.height });
      }
      if (!images.length) { notify('There’s nothing on this board to download yet.', 'warn'); return; }
      const pdf = makePdf(images, { title: boardName() });
      download(new Blob([pdf], { type: 'application/pdf' }), `${slug(boardName())}-whiteboard.pdf`);
      const left = list.length - images.length;
      notify(`Downloaded the board as a PDF (${images.length} ${images.length === 1 ? 'page' : 'pages'}${left ? `; ${left} empty ${left === 1 ? 'page' : 'pages'} left out` : ''}).`, 'ok');
    } catch (e) {
      console.error('Whiteboard: PDF', e);
      notify('The PDF couldn’t be made. Try again, or download pages as PNGs.', 'warn');
    } finally { exporting = false; pdfBtn.disabled = false; }
  }

  // ------------------------------------------------------------ files on the board (files.js, uploads.js)
  // Images and PDF pages are stored with the board; their pictures are fetched when a page shows them.
  const fileLoads = new Map(), fileFailed = new Map();       // '<board>:<file id>' -> promise, or when it last failed
  const filesBoard = () => (live ? live.sessionId : store.boardId) || null;
  function loadFiles(elements) {
    const eqs = loadEquations(elements);
    const sb = acct().sb, sid = filesBoard();
    if (!api || !sb || !sid) return eqs;
    const have = api.getFiles(), ids = imageIds([{ elements: elements.filter(e => !isEquation(e)) }]).filter(id => !have[id]);
    const want = ids.filter(id => !fileLoads.has(sid + ':' + id) && !(Date.now() - (fileFailed.get(sid + ':' + id) || 0) < 10000));
    if (want.length) {
      const p = fileStore({ sb, sessionId: sid }).images(want).then(list => {
        if (list.length && api) { api.addFiles(list); if (!panel.hidden) pages.forEach((_, i) => renderThumb(i)); }
      }, e => { for (const id of want) { fileLoads.delete(sid + ':' + id); fileFailed.set(sid + ':' + id, Date.now()); } console.warn('Whiteboard: couldn’t load images', e); });
      for (const id of want) fileLoads.set(sid + ':' + id, p);
    }
    return Promise.all([eqs, ...ids.map(id => fileLoads.get(sid + ':' + id)).filter(Boolean)]);
  }
  // Equations aren't stored: this browser draws each one from its LaTeX (equation-ui.js).
  const eqLoads = new Map();                 // file id -> promise
  function loadEquations(elements) {
    if (!api) return Promise.resolve();
    const have = api.getFiles(), need = (elements || []).filter(e => isEquation(e) && !e.isDeleted && !have[e.fileId]);
    if (!need.length) return Promise.resolve();
    const fresh = need.filter(e => !eqLoads.has(e.fileId));
    if (fresh.length) {
      const p = equationFiles(fresh, have).then(list => {
        if (list.length && api) { api.addFiles(list.map(({ width, height, ...f }) => f)); if (!panel.hidden) pages.forEach((_, i) => renderThumb(i)); }
      }, e => { for (const el of fresh) eqLoads.delete(el.fileId); console.warn('Whiteboard: couldn’t draw equations', e); });
      for (const el of fresh) eqLoads.set(el.fileId, p);
    }
    return Promise.all(need.map(e => eqLoads.get(e.fileId)));
  }
  // Why a file can't be added right now (null: it can).
  function uploadBlocked(type) {
    if (uploading) return 'Still adding the last file…';
    if (!acct().sb || acct().mode !== 'account') return 'Sign in to add PDFs and images to your board.';
    if (viewOnly) return opened && opened.readOnly && !live ? 'This board is view only. Copy it to your boards to add to it.' : 'Drawing is off for now, so files can’t be added.';
    if (type === 'application/pdf' && live && !live.isTutor) return 'In a live session your tutor adds PDFs. You can add a photo or image.';
    return null;
  }
  upBtn.addEventListener('click', () => {
    const why = uploadBlocked();
    if (why) { notify(why, 'warn'); return; }
    upInput.value = '';
    upInput.click();
  });
  upInput.addEventListener('change', () => { const file = upInput.files && upInput.files[0]; if (file) addFile(file); });
  // Files dropped on the board, or pasted, take the same way in (never straight into the drawing, where they wouldn't be stored).
  const hasFiles = e => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files');
  board.addEventListener('dragover', e => { if (hasFiles(e)) { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy'; } }, true);
  board.addEventListener('drop', e => {
    if (!hasFiles(e)) return;
    e.preventDefault(); e.stopPropagation();
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) addFile(file);
  }, true);
  // Pasting a file while the board is open: caught before the drawing engine sees it (the engine's own onPaste is the fallback).
  const pastedFile = e => { const fl = e && e.clipboardData && e.clipboardData.files; return fl && fl.length ? fl[0] : null; };
  document.addEventListener('paste', e => {
    const file = pastedFile(e);
    if (!file || !mode || !(board.contains(e.target) || e.target === document.body || e.target === document.documentElement)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    addFile(file);
  }, true);
  const onPaste = (data, event) => { const file = pastedFile(event); if (file) { addFile(file); return false; } return true; };
  async function addFile(file) {
    let why = uploadBlocked();
    if (why) { notify(why, 'warn'); return; }
    if (file.size > LIMITS.bytes) { notify('That file is over 15 MB. Try a smaller one.', 'warn'); return; }
    const type = sniff(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
    if (!type) { notify('Only PDF, PNG and JPG files can be added.', 'warn'); return; }
    why = uploadBlocked(type);
    if (why) { notify(why, 'warn'); return; }
    uploading = true; upBtn.disabled = true; status.classList.add('is-saving');
    try {
      syncCurrent();
      const sessionId = live ? live.sessionId : await store.ensureBoard();
      const files = fileStore({ sb: acct().sb, sessionId });
      if (type === 'application/pdf') await addPdf(file, files); else await addImage(file, type, files);
    } catch (e) {
      console.warn('Whiteboard: upload', e);
      notify(e && e.friendly ? e.message : 'That file couldn’t be added. Check your connection and try again.', 'warn');
    } finally { uploading = false; status.classList.remove('is-saving'); applyViewOnly(); }
  }
  const friendly = text => Object.assign(new Error(text), { friendly: true });
  async function show(efid, blob, type) {
    api.addFiles([{ id: efid, dataURL: await toDataURL(blob, type), mimeType: type, created: Date.now() }]);
    fileLoads.set(filesBoard() + ':' + efid, Promise.resolve());
  }
  // A photo or image: added to this page, in the middle of the view, selected (to move or resize it).
  async function addImage(file, type, files) {
    notify('Adding the image…');
    let img;
    try { img = await prepareImage(file, type); } catch (e) { throw friendly('That image couldn’t be read.'); }
    const efid = elementFileId(), name = safeName(file.name, 'image');
    await files.put({ blob: img.blob, type: img.type, kind: 'image', name, pageId: pages[current].id, elementFileId: efid });
    await show(efid, img.blob, img.type);
    const a = api.getAppState(), z = a.zoom.value, vw = a.width / z, vh = a.height / z;
    const k = Math.min(1, (vw * 0.6) / img.width, (vh * 0.6) / img.height);
    const w = Math.round(img.width * k), ht = Math.round(img.height * k);
    const [el] = X.convertToExcalidrawElements([{ type: 'image', fileId: efid, status: 'saved', x: -a.scrollX + vw / 2 - w / 2, y: -a.scrollY + vh / 2 - ht / 2, width: w, height: ht }]);
    api.updateScene({ elements: [...api.getSceneElementsIncludingDeleted(), { ...el, status: 'saved' }], appState: { selectedElementIds: { [el.id]: true } }, captureUpdate: X.CaptureUpdateAction.IMMEDIATELY });
    api.setActiveTool({ type: 'selection' });
    notify('Added ' + name + '. Drag it to move it; drag a corner to resize it.', 'ok');
    focusBoard();
  }
  // A PDF: each of its pages becomes a whiteboard page, with the PDF's page locked underneath.
  const PDF_PAGE_WIDTH = 800;
  async function addPdf(file, files) {
    notify('Opening the PDF…');
    const bytes = new Uint8Array(await file.arrayBuffer());
    let doc;
    // A copy goes to pdf.js (it hands its bytes to its worker); the original is stored below.
    try { doc = await openPdf(bytes.slice()); } catch (e) { throw friendly(e.message || 'That PDF couldn’t be read.'); }
    try {
      const n = doc.pages;
      if (n > LIMITS.pdfPages) throw friendly(`That PDF has ${n} pages; a board takes at most ${LIMITS.pdfPages} at a time. Split it into smaller PDFs first.`);
      if (!insertPages(pages, current, Array.from({ length: n }, () => newPage()))) throw friendly(`That PDF has ${n} pages, which would take this board over ${MAX_PAGES} pages. Start a new board (Boards → New board) or delete some pages.`);
      const name = safeName(file.name, 'worksheet.pdf'), base = name.replace(/\.pdf$/i, '').trim() || 'Worksheet';
      const parent = await files.put({ blob: new Blob([bytes], { type: 'application/pdf' }), type: 'application/pdf', kind: 'document', name, pageId: pages[current].id });
      const added = [];
      let failed = null;
      for (let i = 1; i <= n; i++) {
        notify(`Adding page ${i} of ${n}…`);
        try {
          const img = await doc.render(i);
          const efid = elementFileId(), page = newPage('blank');
          const tag = n > 1 ? ` (p. ${i})` : '';
          page.title = base.slice(0, MAX_TITLE - tag.length) + tag;
          await files.put({ blob: img.blob, type: img.type, kind: 'document-page', name: `${name} page ${i}`, pageId: page.id, elementFileId: efid, parentId: parent.id, pageNumber: i });
          await show(efid, img.blob, img.type);
          const [el] = X.convertToExcalidrawElements([{ type: 'image', fileId: efid, status: 'saved', x: 0, y: 0, width: PDF_PAGE_WIDTH, height: Math.round(PDF_PAGE_WIDTH * img.height / img.width) }]);
          page.canvas_state = { elements: [JSON.parse(JSON.stringify({ ...el, status: 'saved', locked: true, customData: { doc: parent.id, page: i } }))] };
          added.push(page);
        } catch (e) { failed = e; break; }
      }
      if (added.length) {
        syncCurrent();
        if (!apply(insertPages(pages, current, added))) throw friendly('The pages couldn’t be added to this board.');
      }
      if (failed) throw friendly(added.length ? `Added the first ${added.length} of ${n} pages; page ${added.length + 1} couldn’t be added. Check your connection and try the rest again.` : 'That PDF’s pages couldn’t be added. Check your connection and try again.');
      notify(`Added ${name} (${n} ${n === 1 ? 'page' : 'pages'}). Write on it: the PDF underneath stays as it was.`, 'ok');
    } finally { doc.close(); }
  }

  // ------------------------------------------------------------ math tools (Phase 4: math-ui.js, equation-ui.js, instruments.js, templates.js)
  const canDraw = () => !viewOnly;
  const canAddPage = () => !viewOnly && !(live && !live.isTutor);
  const inkColor = () => { const c = api ? api.getAppState().currentItemStrokeColor : ''; return /^#[0-9a-f]{3,8}$/i.test(c || '') ? c : '#1e1e1e'; };
  const newId = () => Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
  // Add drawing to this page in the current pen's colour and thickness (one undo step).
  function addElements(skeletons, { group = false, select = true } = {}) {
    if (!api || !skeletons.length) return [];
    if (hlSaved) highlighter(false);
    const a = api.getAppState();
    const base = { strokeColor: inkColor(), strokeWidth: a.currentItemStrokeWidth, roughness: 0, opacity: 100 };
    let els = X.convertToExcalidrawElements(skeletons.map(k => ({ ...base, ...k })));
    const gid = group && els.length > 1 ? 'g' + newId() : null;
    if (gid) els = els.map(e => ({ ...e, groupIds: [gid] }));
    api.updateScene({
      elements: [...api.getSceneElementsIncludingDeleted(), ...els],
      appState: select ? { selectedElementIds: Object.fromEntries(els.map(e => [e.id, true])), selectedGroupIds: gid ? { [gid]: true } : {} } : {},
      captureUpdate: X.CaptureUpdateAction.IMMEDIATELY
    });
    if (select) api.setActiveTool({ type: 'selection' });
    return els;
  }
  const viewRect = () => { const a = api.getAppState(), z = a.zoom.value; return { x0: -a.scrollX, y0: -a.scrollY, w: a.width / z, h: a.height / z }; };
  // Plotting and graphing want the coordinate plane: switch this page to it when that's allowed.
  function ensurePlane() {
    if (pages[current].background_type === 'coordinate') return true;
    return !paperSelect.disabled && setPaperTo('coordinate');
  }
  function plotPoints(points, { labels = true } = {}) {
    const switched = pages[current].background_type !== 'coordinate', plane = ensurePlane(), ink = inkColor(), sk = [];
    for (const p of points) {
      const q = toScene(p.x, p.y);
      sk.push({ type: 'ellipse', x: q.x - 4, y: q.y - 4, width: 8, height: 8, backgroundColor: ink, fillStyle: 'solid', strokeWidth: 1 });
      if (labels) sk.push({ type: 'text', x: q.x + 7, y: q.y - 24, text: `(${fmtNum(p.x)}, ${fmtNum(p.y)})`, fontSize: 16 });
    }
    addElements(sk, { group: true });
    notify(`Plotted ${points.length} ${points.length === 1 ? 'point' : 'points'}${switched && plane ? ' (this page is a coordinate plane now)' : !plane ? ' (only your tutor can switch this page to the coordinate plane, to show the axes)' : ''}.`, 'ok');
  }
  function graphFunction({ f, text }) {
    const switched = pages[current].background_type !== 'coordinate';
    ensurePlane();
    const v = viewRect(), pad = v.w * 0.5;
    const pieces = sampleFunction(f, (v.x0 - pad) / UNIT, (v.x0 + v.w + pad) / UNIT, { step: (2 * v.w) / UNIT / 1200, ymin: -(v.y0 + v.h) / UNIT, ymax: -v.y0 / UNIT, maxPoints: 1500 });
    if (!pieces.length) throw new Error('That graph has no points here. Check the function, or move the board to where it should be.');
    const sk = pieces.map(pc => { const pts = pc.map(([x, y]) => toScene(x, y)); return { type: 'line', x: pts[0].x, y: pts[0].y, points: pts.map(q => [q.x - pts[0].x, q.y - pts[0].y]) }; });
    // its name beside the right-most point that's on screen (and not under the edge)
    const inView = q => q.x > v.x0 + 20 && q.x < v.x0 + v.w - 140 && q.y > v.y0 + 40 && q.y < v.y0 + v.h - 20;
    let at = null;
    for (const pc of pieces) for (const [x, y] of pc) { const q = toScene(x, y); if (inView(q) && (!at || q.x > at.x)) at = q; }
    if (at) sk.push({ type: 'text', x: at.x + 8, y: at.y - 30, text, fontSize: 18 });
    addElements(sk, { group: true });
    notify(`Graphed ${text}${switched && pages[current].background_type === 'coordinate' ? ' (this page is a coordinate plane now)' : ''}.`, 'ok');
  }
  // A template: a new page with a locked outline to write on.
  function addTemplate(id) {
    const t = templateById(id);
    if (!t || !api) return;
    if (!canAddPage()) { notify('Pages can’t be added here right now.', 'warn'); return; }
    syncCurrent(); renderThumb(current);
    const els = X.convertToExcalidrawElements(t.build().map(k => ({ roughness: 0, ...k })))
      .map(e => ({ ...e, locked: true, customData: { ...(e.customData || {}), template: t.id } }));
    const page = newPage(t.paper, JSON.parse(JSON.stringify(els)));
    page.title = t.title;
    const res = insertPages(pages, current, [page]);
    if (!res) { notify(`A board holds at most ${MAX_PAGES} pages. Delete a page or start a new board.`, 'warn'); return; }
    if (apply(res)) notify(`Added a “${t.label}” page. Its outline is locked, so write straight on it.`, 'ok');
  }
  // A shape for this page, in the middle of the view, grouped and selected.
  function addStamp(id) {
    const st = stampById(id);
    if (!st || !api) return;
    if (!canDraw()) { notify('Drawing is off for this board right now.', 'warn'); return; }
    const sk = st.build(), v = viewRect();
    const els = addElements(sk.map(k => ({ ...k, x: k.x + v.x0 + v.w / 2, y: k.y + v.y0 + v.h / 2 })), { group: true });
    if (els.length) { const [x0, y0, x1, y1] = X.getCommonBounds(els); const dx = (x1 - x0) / 2, dy = (y1 - y0) / 2;
      api.updateScene({ elements: api.getSceneElementsIncludingDeleted().map(e => els.some(n => n.id === e.id) ? { ...e, x: e.x - dx, y: e.y - dy } : e), captureUpdate: X.CaptureUpdateAction.NEVER }); }
    notify(`Added a ${st.label.toLowerCase()}. Drag it to move it; drag a corner to resize it.`, 'ok');
    focusBoard();
  }
  // Equations: an image element drawn from its LaTeX (customData.equation = { tex, color, w, h }).
  function selectedEquation() {
    if (!api) return null;
    const ids = Object.keys(api.getAppState().selectedElementIds || {});
    if (ids.length !== 1) return null;
    const el = api.getSceneElements().find(e => e.id === ids[0]);
    return isEquation(el) ? el : null;
  }
  function editEquation(target = selectedEquation()) {
    if (!api) return;
    if (!canDraw()) { notify('Drawing is off for this board right now.', 'warn'); return; }
    if (eqEditor && eqEditor.open) eqEditor.close();
    const color = target ? (target.customData.equation.color || '#1e1e1e') : inkColor();
    const targetId = target ? target.id : null;
    eqEditor = openEquationEditor({
      h, parent: board, tex: target ? target.customData.equation.tex : '', editing: !!target, color,
      onClose: () => { eqEditor = null; focusBoard(); },
      onDone: async ({ tex }) => {
        if (!api || !canDraw()) return { error: 'Drawing is off for this board right now.' };
        const f = await equationFile(tex, color);
        if (f.error) return f;
        api.addFiles([{ id: f.id, dataURL: f.dataURL, mimeType: f.mimeType, created: f.created }]);
        const all = api.getSceneElementsIncludingDeleted(), old = targetId && all.find(e => e.id === targetId && !e.isDeleted);
        const equation = { tex, color, w: f.width, h: f.height };
        if (old) {                         // keep its place and its size relative to the text
          const k = old.customData.equation.w ? old.width / old.customData.equation.w : 1;
          const next = { ...old, fileId: f.id, width: Math.round(f.width * k), height: Math.round(f.height * k), customData: { ...old.customData, equation },
            version: old.version + 1, versionNonce: Math.floor(Math.random() * 2 ** 31), updated: Date.now() };
          api.updateScene({ elements: all.map(e => (e.id === old.id ? next : e)), appState: { selectedElementIds: { [old.id]: true } }, captureUpdate: X.CaptureUpdateAction.IMMEDIATELY });
          notify('Updated the equation.', 'ok');
        } else {
          const v = viewRect();
          const [el] = X.convertToExcalidrawElements([{ type: 'image', fileId: f.id, status: 'saved', x: Math.round(v.x0 + v.w / 2 - f.width / 2), y: Math.round(v.y0 + v.h / 2 - f.height / 2), width: f.width, height: f.height }]);
          api.updateScene({ elements: [...all, { ...el, status: 'saved', customData: { equation } }], appState: { selectedElementIds: { [el.id]: true } }, captureUpdate: X.CaptureUpdateAction.IMMEDIATELY });
          api.setActiveTool({ type: 'selection' });
          notify('Added the equation. Drag it to move it; double-click it to change it.', 'ok');
        }
        return null;
      }
    });
  }
  // Double-click an equation to change it (instead of the engine's picture cropping).
  board.addEventListener('dblclick', e => {
    if (!api || !host.contains(e.target)) return;
    const el = selectedEquation();
    if (!el) return;
    const r = host.getBoundingClientRect(), a = api.getAppState(), z = a.zoom.value;
    const x = (e.clientX - r.left) / z - a.scrollX, y = (e.clientY - r.top) / z - a.scrollY;
    if (x < el.x || x > el.x + el.width || y < el.y || y > el.y + el.height) return;
    e.preventDefault(); e.stopPropagation();
    editEquation(el);
  }, true);
  instruments = createInstruments({
    board, getApi: () => api, canDraw, say: (t, tone) => notify(t, tone),
    draw: (sk, message, { group = false } = {}) => { addElements(sk, { group, select: false }); notify(message, 'ok'); },
    onChange: () => mathUi && mathUi.refresh()
  });
  mathUi = attachMath({
    h, tool, layer, board, tools: bar.querySelector('.mwb-tools'), before: paperLabel, instruments,
    canDraw, canAddPage, notify, focusBoard: () => focusBoard(),
    equation: () => editEquation(), selectedEquation, plot: plotPoints, graph: graphFunction, template: addTemplate, stamp: addStamp
  });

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
      onPaste,
      UIOptions: {
        canvasActions: { loadScene: false, saveToActiveFile: false, export: false, saveAsImage: false, toggleTheme: null, changeViewBackgroundColor: false, clearCanvas: true },
        tools: { image: false }
      }
    }, { menu: [{ label: 'Light / dark mode', onSelect: () => setTheme(theme === 'dark' ? 'light' : 'dark', { remember: true }) }] });
    api = await mounted.ready;
    shownId = first.id;
    if (sheetOf(first) || first.background_type === 'coordinate') toContent(first);
    lastVersion = X.getSceneVersion(api.getSceneElementsIncludingDeleted());
    api.onScrollChange(() => applyPaper());
    api.onChange((elements, appState) => {
      if (switching) return;
      if (viewOnly && !appState.viewModeEnabled && !enforcing) {      // drawing is off in this live session: put view only back
        enforcing = true;
        setTimeout(() => { enforcing = false; if (viewOnly) applyViewOnly(); }, 0);
        return;
      }
      if (hlSaved && appState.activeTool.type !== 'freedraw') highlighter(false);
      const at = appState.scrollX + ',' + appState.scrollY + ',' + appState.zoom.value;
      if (at !== viewAt) { viewAt = at; applyPaper(); }     // zoom buttons and pinches don't always count as scrolling
      if (appState.theme !== theme) setTheme(appState.theme, { remember: true });   // the engine's own shortcut (Alt+Shift+D)
      const v = X.getSceneVersion(elements);
      if (v !== lastVersion) { lastVersion = v; loadFiles(elements); if (live) { live.local(); if (live.isTutor) changed(); } else if (!(opened && opened.readOnly)) changed(); }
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
    if (e.target && e.target.closest && e.target.closest('[data-mwb-own-escape]')) return;    // the Math menu, an equation or graph window, an instrument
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
    if (to === 'scratch') mathUi.hide();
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
      if (from && api.getSceneElements().length) requestAnimationFrame(() => requestAnimationFrame(() => { toContent(pages[current]); applyPaper(); }));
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
    mathUi.hide();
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
    if (!live) { if (store.pending(pages)) await save().catch(() => {}); practice = { store, pages, current, opened }; opened = null; }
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
    applyViewOnly(); showTitle();
    instruments.setShared(ctrl.instruments || null);     // everyone in the session sees the same instruments
    say(savedText(), 'ok');
    boardsUi.render();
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
    instruments.setShared(null);                         // back to this member's own (none out)
    setViewOnly(false); setCollaborators(new Map());
    ({ store, pages, current, opened } = practice); practice = null;
    views.clear(); thumbs.clear(); panelMode = null; shownId = null;
    showPage(current);
    api.history.clear();
    paperSelect.disabled = false;
    layer.classList.remove('is-live'); mini.classList.remove('is-live');
    applyViewOnly(); showTitle();
    say(savedText(), 'ok');
    boardsUi.render();
  }
  // View only: drawing is off in a live session (liveViewOnly), or the board on screen isn't this member's to change.
  function setViewOnly(on) { liveViewOnly = !!on; applyViewOnly(); }
  function applyViewOnly() {
    const was = viewOnly;
    viewOnly = liveViewOnly || !!(!live && opened && opened.readOnly);
    if (api && api.getAppState().viewModeEnabled !== viewOnly) api.updateScene({ appState: { viewModeEnabled: viewOnly }, captureUpdate: X.CaptureUpdateAction.NEVER });
    if (viewOnly && hlSaved) highlighter(false);
    hlBtn.disabled = triBtn.disabled = upBtn.disabled = viewOnly;
    if (uploading) upBtn.disabled = true;
    paperSelect.disabled = viewOnly || !!(live && !live.isTutor);
    layer.classList.toggle('is-view-only', viewOnly);
    if (viewOnly) { if (eqEditor && eqEditor.open) eqEditor.close(); mathUi.closeDialog(); }
    instruments.refresh();
    mathUi.refresh();
    if (api && was !== viewOnly) renderActions();
  }

  // ------------------------------------------------------------ other boards (boards-ui.js)
  // opened: a board from the Boards list, shown instead of this lab's board until "Back to this lab's board".
  const labName = title.querySelector('.mwb-lab');
  function showTitle() {
    labName.textContent = !live && opened ? (opened.row.title || 'Whiteboard') : labTitle;
    labName.title = !live && opened ? 'A board from your Boards list' : '';
  }
  async function leaveBoard() {
    if (live) throw new Error('Leave the live session first.');
    if (!api) await open('full');
    syncCurrent();
    if (store.pending(pages)) await save();
    clearTimeout(saveTimer); saveTimer = null; dirtyAt = 0;
  }
  function switchTo(next, loaded, nextOpened) {
    holdUntil = 0; clearTimeout(holdTimer);
    store = next; pages = loaded.pages; opened = nextOpened;
    views.clear(); thumbs.clear(); panelMode = null; shownId = null;
    showPage(0);
    api.history.clear();
    applyViewOnly(); showTitle();
    say(loaded.recovered ? 'Brought back work that hadn’t been saved. Saving it now…' : savedText(), loaded.recovered ? 'warn' : 'ok');
    if (loaded.recovered) changed();
    boardsUi.render();
  }
  async function openBoard(row, { readOnly = false, why = '' } = {}) {
    await leaveBoard();
    const own = acct();
    const next = accountStore({ labId: row.activity_id || labId, labTitle: row.title, sb: own.sb, userId: own.userId, boardId: row.id, readOnly });
    const loaded = await next.load();
    switchTo(next, loaded, { row, readOnly: !!readOnly, why: why || (row.status !== 'active' ? 'this board has ended' : 'it isn’t yours to change') });
  }
  async function newBoard() {
    await leaveBoard();
    const own = acct();
    const next = accountStore({ labId, labTitle, course: courseOf, sb: own.sb, userId: own.userId, fresh: true });
    switchTo(next, await next.load(), null);
  }
  async function backToLab() {
    await leaveBoard();
    const own = acct();
    const next = accountStore({ labId, labTitle, course: courseOf, sb: own.sb, userId: own.userId });
    switchTo(next, await next.load(), null);
  }
  function setCollaborators(map) { if (api) api.updateScene({ collaborators: map, captureUpdate: X.CaptureUpdateAction.NEVER }); }

  // The Live and Boards panels share the right-hand side: opening one closes the other.
  const sides = new Map();
  let boardsUi = { render() {}, refresh() {} };
  const ws = {
    X, h, icon, tool, labId, labTitle, root, layer, main, mini, tools: bar.querySelector('.mwb-tools'), bar, say,
    get api() { return api; }, get store() { return practice ? practice.store : store; }, get mode() { return mode; },
    get shownPageId() { return shownId; }, open, enterLive, leaveLive, refreshLive, setViewOnly, setCollaborators,
    changed: () => { if (live && live.isTutor) changed(); }, savedText: () => savedText(),
    side: (name, close) => sides.set(name, close),
    sideOpened: name => { for (const [n, close] of sides) if (n !== name) close(); },
    // Boards (boards-ui.js)
    boardsApi: () => boardsDb(), inLive: () => !!live, openBoard, newBoard, backToLab,
    resumeLive: row => liveUi.resume(row),
    get board() {
      return { id: live ? null : store.boardId || null, opened: !live && !!opened, readOnly: !!(opened && opened.readOnly),
        title: (opened && opened.row.title) || labTitle, retitle(t) { if (opened) { opened.row = { ...opened.row, title: t }; showTitle(); } } };
    }
  };
  const liveUi = attachLive(ws);
  boardsUi = attachBoards(ws);

  return {
    open, close, get mode() { return mode; }, get isOpen() { return !!mode; }, get api() { return api; }, get store() { return store; }, save, get pages() { return pages; },
    join: id => liveUi.join(id), get live() { return liveUi; }
  };
}

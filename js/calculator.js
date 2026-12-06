// Mathlete floating calculator: the FloatingCalculatorButton and the CalculatorPanel
// (product-specs/floatingCalculator.md; write-up docs/CALCULATOR.md).
//
// One shared site script, loaded by every lab and lesson page with a single tag:
//   <script type="module" src="../../js/calculator.js?v=1"></script>
// The site has no app shell (each lab is its own page), so the shared component is this module.
// check-site makes sure every lab page loads it, once. The lesson kit and the labs know nothing about it.
//
// - The math is in calc-engine.js (parser, no eval) and the editing in calc-state.js. Both are unit-tested
//   by scripts/test-calculator.mjs.
// - The button is fixed bottom right, above lesson content. The panel floats above it, can be dragged by
//   its header (kept inside the viewport, reset on reload) and never moves or reflows the page.
// - Closing keeps the calculation. It's also kept in sessionStorage for this tab, so it's still there in
//   the next lab, and it expires after 30 minutes away.
// - Owner decision (2026-12-06): it steps aside during a lab's final challenge (the mission shell's
//   .ms-final page), so certification shows what the student can do alone. The calculation is kept.
// - The keyboard works when focus is in the panel. Escape closes it. Focus is never trapped.

import { CalcState } from './calc-state.js';
import { speakExpression } from './calc-engine.js';

const ROOT_ID = 'mcalc-root', KEY = 'mathlete.calculator', KEEP_MS = 30 * 60 * 1000;

function mount() {
  if (window.MathleteCalculator || document.getElementById(ROOT_ID)) return;   // one calculator per page, however often the script loads

  // ---------------------------------------------------------------- state, kept for this tab
  let saved = null;
  try { const s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && Date.now() - s.at < KEEP_MS) saved = s.state; } catch (e) { /* private mode */ }
  const state = new CalcState(saved);
  const persist = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), state: state.snapshot() })); } catch (e) { /* private mode */ } };

  // ---------------------------------------------------------------- styles
  const href = new URL('../css/calculator.css?v=1', import.meta.url).href;
  if (![...document.querySelectorAll('link[rel="stylesheet"]')].some(l => l.href === href)) {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.appendChild(link);
  }

  // ---------------------------------------------------------------- DOM helpers (no innerHTML)
  const h = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) { if (v === null || v === undefined || v === false) continue; if (k === 'class') n.className = v; else n.setAttribute(k, v === true ? '' : v); }
    for (const k of kids.flat()) if (k !== null && k !== undefined) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
    return n;
  };
  const SVG = 'http://www.w3.org/2000/svg';
  const icon = which => {
    const s = document.createElementNS(SVG, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
    const add = (t, a) => { const e = document.createElementNS(SVG, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); s.appendChild(e); };
    const line = { fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    if (which === 'close') { add('path', { d: 'M6 6l12 12M18 6L6 18', ...line }); return s; }
    add('rect', { x: '5', y: '3', width: '14', height: '18', rx: '2.5', ...line });
    add('rect', { x: '8', y: '6', width: '8', height: '3.5', rx: '0.8', ...line });
    for (const [x, y] of [[9, 13], [12, 13], [15, 13], [9, 16.5], [12, 16.5], [15, 16.5]]) add('circle', { cx: String(x), cy: String(y), r: '1', fill: 'currentColor' });
    return s;
  };

  // ---------------------------------------------------------------- the keys
  // [key, label (string or [base, sup]), accessible name, style]
  const SCI = [
    ['sin', 'sin', 'sine', 'fn'], ['cos', 'cos', 'cosine', 'fn'], ['tan', 'tan', 'tangent', 'fn'], ['log', 'log', 'log base 10', 'fn'], ['ln', 'ln', 'natural log', 'fn'],
    ['asin', ['sin', '−1'], 'inverse sine', 'fn'], ['acos', ['cos', '−1'], 'inverse cosine', 'fn'], ['atan', ['tan', '−1'], 'inverse tangent', 'fn'], ['π', 'π', 'pi', 'fn'], ['e', 'e', 'Euler’s number e', 'fn'],
    ['²', ['x', '2'], 'square', 'fn'], ['^', ['x', 'y'], 'power', 'fn'], ['sqrt', '√x', 'square root', 'fn'], ['⁻¹', '1/x', 'reciprocal', 'fn'], ['!', 'x!', 'factorial', 'fn']
  ];
  const MAIN = [
    ['AC', 'AC', 'all clear', 'ctl'], ['DEL', '⌫', 'delete', 'ctl'], ['(', '(', 'open bracket', 'ctl'], [')', ')', 'close bracket', 'ctl'], ['÷', '÷', 'divide', 'op'],
    ['7'], ['8'], ['9'], ['%', '%', 'percent', 'ctl'], ['×', '×', 'multiply', 'op'],
    ['4'], ['5'], ['6'], ['±', '±', 'change sign', 'ctl'], ['−', '−', 'minus', 'op'],
    ['1'], ['2'], ['3'], ['.', '.', 'decimal point', 'ctl'], ['+', '+', 'plus', 'op'],
    ['0', '0', null, 'wide'], ['=', '=', 'equals', 'eq']
  ];
  const keyButton = ([key, label = key, name, style]) => {
    const text = Array.isArray(label) ? [label[0], h('sup', {}, label[1])] : [label];
    return h('button', { type: 'button', class: 'mcalc-key' + (style ? ' mcalc-key--' + style : ''), 'data-key': key, 'aria-label': name || null }, ...text);
  };

  // ---------------------------------------------------------------- build
  const fab = h('button', { type: 'button', class: 'mcalc-fab', 'aria-label': 'Open calculator', 'aria-expanded': 'false', 'aria-controls': 'mcalc-panel', title: 'Calculator' }, icon('calc'));
  const modeBtn = m => h('button', { type: 'button', class: 'mcalc-mode', 'data-mode': m, 'aria-pressed': String(state.mode === m), 'aria-label': m === 'DEG' ? 'Degrees' : 'Radians' }, m);
  const modes = h('div', { class: 'mcalc-modes', role: 'group', 'aria-label': 'Angle mode' }, modeBtn('DEG'), modeBtn('RAD'));
  const closeBtn = h('button', { type: 'button', class: 'mcalc-x', 'aria-label': 'Close calculator' }, icon('close'));
  const head = h('div', { class: 'mcalc-head', title: 'Drag to move' }, h('span', { class: 'mcalc-grip', 'aria-hidden': 'true' }, '⋮⋮'), h('h2', { class: 'mcalc-title', id: 'mcalc-title' }, 'Calculator'), modes, closeBtn);
  const badge = h('span', { class: 'mcalc-badge', 'aria-hidden': 'true' });
  const exprEl = h('p', { class: 'mcalc-expr', id: 'mcalc-expr' });
  const resultEl = h('p', { class: 'mcalc-result', id: 'mcalc-result' });
  const live = h('p', { class: 'mcalc-sr', 'aria-live': 'polite', 'aria-atomic': 'true' });
  const display = h('div', { class: 'mcalc-display' }, badge, exprEl, resultEl);
  const sci = h('div', { class: 'mcalc-grid mcalc-sci', id: 'mcalc-sci', role: 'group', 'aria-label': 'Scientific functions' }, SCI.map(keyButton));
  const fnToggle = h('button', { type: 'button', class: 'mcalc-fn-toggle', 'aria-expanded': 'false', 'aria-controls': 'mcalc-sci' }, 'Functions: sin, log, √, xʸ …');
  const main = h('div', { class: 'mcalc-grid mcalc-main', role: 'group', 'aria-label': 'Numbers and operations' }, MAIN.map(keyButton));
  const panel = h('section', { class: 'mcalc-panel', id: 'mcalc-panel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'mcalc-title', 'aria-describedby': 'mcalc-help', tabindex: '-1', hidden: true },
    head, display, live, fnToggle, sci, main,
    h('p', { class: 'mcalc-sr', id: 'mcalc-help' }, 'Type with the keyboard or the keys. Enter or equals evaluates, Backspace deletes, Escape closes. The calculation is kept when you close it.'));
  const note = h('p', { class: 'mcalc-note', role: 'status', hidden: true });
  const root = h('div', { class: 'mcalc', id: ROOT_ID }, fab, panel, note);
  document.body.appendChild(root);
  document.body.appendChild(h('div', { class: 'mcalc-spacer', 'aria-hidden': 'true' }));
  document.body.classList.add('mcalc-on');

  // ---------------------------------------------------------------- render
  let compact = false, sciOpen = false;
  function render() {
    const v = state.view(), expr = state.expression;
    exprEl.textContent = state.done ? expr + ' =' : expr;
    exprEl.setAttribute('aria-label', 'Expression: ' + (expr ? speakExpression(expr) : 'empty'));
    exprEl.scrollLeft = exprEl.scrollWidth;
    resultEl.textContent = v.text;
    resultEl.dataset.kind = v.kind;
    resultEl.setAttribute('aria-label', v.kind === 'error' ? 'Error: ' + v.text : v.kind === 'empty' ? 'Result: none yet' : (v.kind === 'preview' ? 'Preview: ' : 'Result: ') + speakExpression(v.text));
    resultEl.scrollLeft = 0;
    badge.textContent = state.mode;
    for (const b of modes.querySelectorAll('.mcalc-mode')) b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode));
    sci.hidden = compact && !sciOpen;
    fnToggle.setAttribute('aria-expanded', String(!sci.hidden));
    persist();
  }
  const announce = text => { live.textContent = ''; requestAnimationFrame(() => { live.textContent = text; }); };
  function press(key) {
    const r = state.press(key);
    render();
    const v = state.view();
    if (r === 'evaluated') announce(`${speakExpression(state.expression)} equals ${speakExpression(v.text)}`);
    else if (v.kind === 'error') announce(v.text);
    else if (key === 'AC') announce('Cleared');
  }

  // ---------------------------------------------------------------- open, close
  let open = false, suspended = false;
  function setOpen(next, { focus = true } = {}) {
    if (next === open || (next && suspended)) return;
    open = next;
    fab.setAttribute('aria-expanded', String(open));
    fab.setAttribute('aria-label', open ? 'Close calculator' : 'Open calculator');
    fab.replaceChildren(icon(open ? 'close' : 'calc'));
    document.body.classList.toggle('mcalc-open', open);
    if (open) {
      panel.hidden = false;
      clampIntoView();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { panel.classList.add('is-entering'); requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.remove('is-entering'))); }
      if (focus) panel.focus({ preventScroll: true });   // ready to type; the page doesn't scroll
      render();
    } else {
      const hadFocus = panel.contains(document.activeElement);
      panel.hidden = true;
      if (focus && hadFocus) fab.focus({ preventScroll: true });
    }
  }

  // ---------------------------------------------------------------- events
  fab.addEventListener('click', () => setOpen(!open));
  closeBtn.addEventListener('click', () => setOpen(false));
  modes.addEventListener('click', e => { const b = e.target.closest('.mcalc-mode'); if (!b) return; state.setMode(b.dataset.mode); render(); announce(b.dataset.mode === 'DEG' ? 'Degrees' : 'Radians'); });
  fnToggle.addEventListener('click', () => { sciOpen = !sciOpen; render(); });
  panel.addEventListener('click', e => { const b = e.target.closest('.mcalc-key'); if (b && panel.contains(b)) press(b.dataset.key); });

  const KEYMAP = { '*': '×', 'x': '×', '/': '÷', '-': '−', '+': '+', '^': '^', '(': '(', ')': ')', '.': '.', ',': '.', '%': '%', '!': '!', '=': '=', 'Enter': '=', 'Backspace': 'DEL', 'Delete': 'AC', 'p': 'π' };
  panel.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
    // Enter or Space on a focused button presses that button, as buttons always do; Enter elsewhere in the panel means “=”.
    const onButton = e.target instanceof HTMLButtonElement;
    if ((e.key === 'Enter' || e.key === ' ') && onButton) return;
    const key = /^[0-9]$/.test(e.key) ? e.key : KEYMAP[e.key];
    if (!key) return;
    e.preventDefault();
    press(key);
    const b = panel.querySelector(`.mcalc-key[data-key="${CSS.escape(key)}"]`);
    if (b) { b.classList.add('is-pressed'); setTimeout(() => b.classList.remove('is-pressed'), 90); }
  });
  // Escape also closes it when focus is on the button, or on nothing in particular (not inside another control).
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !open || e.defaultPrevented) return;
    const a = document.activeElement;
    if (a === fab || a === document.body || a === null || a === document.documentElement) setOpen(false);
  });

  // ---------------------------------------------------------------- dragging by the header (optional in the spec)
  let drag = null;
  head.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button')) return;      // the mode and close buttons still click
    const r = panel.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId };
    panel.classList.add('is-moved'); panel.style.width = r.width + 'px';
    place(r.left, r.top);
    head.setPointerCapture(e.pointerId); head.classList.add('is-dragging');
  });
  head.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) place(e.clientX - drag.dx, e.clientY - drag.dy); });
  const endDrag = e => { if (drag && e.pointerId === drag.id) { drag = null; head.classList.remove('is-dragging'); } };
  head.addEventListener('pointerup', endDrag); head.addEventListener('pointercancel', endDrag);
  function place(x, y) {
    const r = panel.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight;
    panel.style.left = Math.round(Math.max(8, Math.min(x, vw - r.width - 8))) + 'px';
    panel.style.top = Math.round(Math.max(8, Math.min(y, vh - r.height - 8))) + 'px';
  }
  function clampIntoView() { if (panel.classList.contains('is-moved')) { const r = panel.getBoundingClientRect(); place(r.left, r.top); } }

  // ---------------------------------------------------------------- compact layout on small or short screens
  const small = matchMedia('(max-width: 520px), (max-height: 720px)');
  const applyCompact = () => { compact = small.matches; root.dataset.compact = String(compact); render(); clampIntoView(); };
  small.addEventListener ? small.addEventListener('change', applyCompact) : small.addListener(applyCompact);
  window.addEventListener('resize', clampIntoView);
  applyCompact();

  // ---------------------------------------------------------------- stepping aside for a final challenge
  let noteTimer = 0;
  const inFinal = () => !!document.querySelector('.ms-final');
  function checkFinal() {
    const f = inFinal();
    if (f === suspended) return;
    suspended = f;
    if (f) {
      const wasOpen = open;
      setOpen(false, { focus: false });
      fab.hidden = true;
      document.body.classList.remove('mcalc-on');
      if (wasOpen || document.activeElement === fab) {
        note.textContent = 'The calculator is off during the final challenge. Your calculation is saved.';
        note.hidden = false; clearTimeout(noteTimer); noteTimer = setTimeout(() => { note.hidden = true; }, 4500);
      }
    } else {
      fab.hidden = false; note.hidden = true;
      document.body.classList.add('mcalc-on');
    }
  }
  let queued = false;
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; checkFinal(); }); } })
    .observe(document.body, { childList: true, subtree: true });
  window.addEventListener('hashchange', () => requestAnimationFrame(checkFinal));
  checkFinal();

  window.addEventListener('pagehide', persist);
  render();

  // A small API, used by the browser tests.
  window.MathleteCalculator = {
    open: () => setOpen(true), close: () => setOpen(false), toggle: () => setOpen(!open), press,
    isOpen: () => open, isSuspended: () => suspended,
    state: () => ({ expression: state.expression, view: state.view(), mode: state.mode, ans: state.ans })
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

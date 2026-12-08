// The equation editor (PRD §5A; Phase 4 of product-specs/whiteboardPlan.md).
//
// MathJax (Apache-2.0, vendored in js/vendor/mathjax/) turns LaTeX into an SVG
// picture. It's loaded only when someone opens the editor or a page with an
// equation on it, from our own copy (never a CDN), with the TeX extensions that
// load files or make links switched off. equation.js has the pure parts.
//
// - equationFiles(elements): the pictures for equation elements this browser
//   doesn't have yet (every browser draws them from the LaTeX; nothing is stored).
// - openEquationEditor(...): the dialog: LaTeX box, buttons, live preview.
// No innerHTML: nodes are built with the workspace's h(); MathJax's SVG is
// serialised with XMLSerializer and shown as an <img>.

import { SNIPPETS, checkTex, prepareSvg, svgDataUrl, equationFileId, insertSnippet, isEquation, MAX_TEX } from './equation.js';

const SRC = new URL('../vendor/mathjax/tex-svg-full.js', import.meta.url).href;
let loading = null;

export function loadMathJax() {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    if (window.MathJax && window.MathJax.tex2svgPromise) { resolve(window.MathJax); return; }
    window.MathJax = {
      loader: { load: [] },
      startup: {
        typeset: false,
        ready() { window.MathJax.startup.defaultReady(); window.MathJax.startup.promise.then(() => resolve(window.MathJax), reject); }
      },
      options: { enableMenu: false, enableAssistiveMml: false, enableEnrichment: false, enableExplorer: false },
      tex: { packages: { '[-]': ['require', 'autoload', 'html', 'noerrors', 'noundefined'] } },
      svg: { fontCache: 'none' }
    };
    const s = document.createElement('script');
    s.src = SRC; s.async = true;
    s.onerror = () => { loading = null; reject(new Error('The equation editor couldn’t load. Check your connection and try again.')); };
    document.head.appendChild(s);
  });
  return loading;
}

// LaTeX -> { svg, width, height } (the picture for the board) or { error }.
const cache = new Map();
export async function texToSvg(tex, color = '#1e1e1e') {
  const bad = checkTex(tex);
  if (bad) return { error: bad };
  const key = color + '|' + tex;
  if (cache.has(key)) return cache.get(key);
  const MJ = await loadMathJax();
  let out;
  try {
    const node = await MJ.tex2svgPromise(tex, { display: true });
    const svg = node.querySelector('svg');
    out = svg ? prepareSvg(new XMLSerializer().serializeToString(svg), color) : { error: 'That equation couldn’t be drawn.' };
  } catch (e) { out = { error: (e && e.message) || 'That equation has an error.' }; }
  if (!out.error) { if (cache.size > 200) cache.clear(); cache.set(key, out); }
  return out;
}

// The drawing engine's file for an equation: { id, dataURL, mimeType, created }.
export async function equationFile(tex, color) {
  const pic = await texToSvg(tex, color);
  if (pic.error) return { error: pic.error };
  return { id: await equationFileId(tex, color), dataURL: svgDataUrl(pic.svg), mimeType: 'image/svg+xml', created: Date.now(), width: pic.width, height: pic.height };
}

// The pictures for these elements' equations that `have` (the engine's files) lacks.
export async function equationFiles(elements, have = {}) {
  const want = new Map();
  for (const e of elements || []) if (isEquation(e) && !e.isDeleted && !have[e.fileId]) want.set(e.fileId, e.customData.equation);
  const out = [];
  for (const [id, eq] of want) {
    const f = await equationFile(eq.tex, eq.color || '#1e1e1e');
    if (!f.error) out.push({ ...f, id });        // the element's own id (the same as the computed one, unless the LaTeX was edited by hand)
  }
  return out;
}

// The editor: a small window over the board (not modal: the board stays usable).
// onDone({ tex }) adds or updates the equation; the window stays open on errors.
export function openEquationEditor({ h, parent, tex = '', editing = false, color = '#1e1e1e', onDone, onClose }) {
  const box = h('textarea', { id: 'mwb-eq-tex', class: 'mwb-eq-tex', rows: '3', maxlength: String(MAX_TEX), spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-describedby': 'mwb-eq-help' });
  box.value = tex;
  const preview = h('div', { class: 'mwb-eq-preview', 'aria-live': 'polite' });
  const err = h('p', { class: 'mwb-eq-error', role: 'alert' });
  const go = h('button', { type: 'submit', class: 'mwb-btn mwb-btn--go' }, editing ? 'Update equation' : 'Add to board');
  const cancel = h('button', { type: 'button', class: 'mwb-btn' }, 'Cancel');
  const keys = SNIPPETS.map(g => h('div', { class: 'mwb-eq-group', role: 'group', 'aria-label': g.group },
    h('span', { class: 'mwb-eq-group-name', 'aria-hidden': 'true' }, g.group),
    g.items.map(s => h('button', { type: 'button', class: 'mwb-eq-key', title: s.name, 'aria-label': s.name, onclick: () => {
      const r = insertSnippet(box.value, box.selectionStart, box.selectionEnd, s);
      box.value = r.value.slice(0, MAX_TEX);
      box.focus(); box.setSelectionRange(r.caret, r.caret);
      refresh();
    } }, s.label))));
  const form = h('form', { class: 'mwb-dlg mwb-eq', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'mwb-eq-title', 'data-mwb-own-escape': '' },
    h('div', { class: 'mwb-dlg-head' }, h('h3', { id: 'mwb-eq-title' }, editing ? 'Edit equation' : 'Equation'),
      h('button', { type: 'button', class: 'mwb-dlg-x', 'aria-label': 'Close the equation editor', onclick: () => close() }, '×')),
    h('div', { class: 'mwb-eq-keys' }, keys),
    h('label', { for: 'mwb-eq-tex', class: 'mwb-dlg-label' }, 'Equation (LaTeX)'), box,
    h('p', { id: 'mwb-eq-help', class: 'mwb-dlg-help' }, 'Type it, or use the buttons: \\frac{a}{b} is a fraction, x^{2} a power, \\sqrt{x} a root, x_{1} a subscript.'),
    h('div', { class: 'mwb-eq-preview-wrap' }, h('span', { class: 'mwb-dlg-label' }, 'Preview'), preview), err,
    h('div', { class: 'mwb-form-row' }, go, cancel));
  let seq = 0, timer = null, closed = false;
  async function refresh() {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const n = ++seq, t = box.value;
      if (!t.trim()) { preview.replaceChildren(h('span', { class: 'mwb-eq-empty' }, 'Your equation shows here.')); err.textContent = ''; return; }
      preview.replaceChildren(h('span', { class: 'mwb-eq-empty' }, 'Drawing…'));
      let pic;
      try { pic = await texToSvg(t, color); } catch (e) { pic = { error: e.message }; }
      if (n !== seq || closed) return;
      if (pic.error) { preview.replaceChildren(); err.textContent = pic.error; return; }
      err.textContent = '';
      preview.replaceChildren(h('img', { src: svgDataUrl(pic.svg), alt: 'Preview of ' + t, width: String(pic.width), height: String(pic.height) }));
    }, 180);
  }
  function close() {
    if (closed) return;
    closed = true; clearTimeout(timer); form.remove();
    if (onClose) onClose();
  }
  box.addEventListener('input', refresh);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    go.disabled = true;
    try {
      const why = checkTex(box.value);
      if (why) { err.textContent = why; return; }
      const res = await onDone({ tex: box.value.trim() });
      if (res && res.error) { err.textContent = res.error; return; }
      close();
    } catch (x) { err.textContent = (x && x.message) || 'That equation couldn’t be added.'; } finally { go.disabled = false; }
  });
  cancel.addEventListener('click', () => close());
  form.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); form.requestSubmit(); }
    e.stopPropagation();                           // typing here never reaches the drawing engine's shortcuts
  });
  parent.appendChild(form);
  refresh();
  box.focus(); box.setSelectionRange(box.value.length, box.value.length);
  return { close, get open() { return !closed; } };
}

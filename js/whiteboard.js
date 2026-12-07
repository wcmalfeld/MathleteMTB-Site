// Mathlete whiteboard: the Whiteboard button on every lab and lesson page
// (PRD product-specs/whiteBoard.md; plan product-specs/whiteboardPlan.md;
// write-up docs/WHITEBOARD.md).
//
// One shared site script, loaded by every lab page with a single tag:
//   <script type="module" src="../../js/whiteboard.js?v=1"></script>
// check-site makes sure every lab page loads it, once. The lesson kit and the
// labs know nothing about it.
//
// This file is small on purpose: it only draws the button. The workspace and
// the drawing engine (js/whiteboard/, js/vendor/whiteboard/) load the first
// time someone clicks it. The board opens as a full-screen layer above the
// lesson, so the lesson underneath keeps its place, its answers and its music.

const ROOT_ID = 'mwb-root';

function mount() {
  if (window.MathleteWhiteboard || document.getElementById(ROOT_ID)) return;   // one per page

  const href = new URL('../css/whiteboard.css?v=1', import.meta.url).href;
  if (![...document.querySelectorAll('link[rel="stylesheet"]')].some(l => l.href === href)) {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.appendChild(link);
  }

  const SVG = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(SVG, 'svg');
  icon.setAttribute('viewBox', '0 0 24 24'); icon.setAttribute('aria-hidden', 'true'); icon.setAttribute('focusable', 'false');
  for (const [tag, a] of [
    ['rect', { x: '3', y: '4', width: '18', height: '13', rx: '2' }],
    ['path', { d: 'M8 21l4-4 4 4' }],
    ['path', { d: 'M7 13.5c1.5-3 3-4.5 4.2-2.6 1 1.6 2.3 1.4 3.8-1.4' }]
  ]) {
    const e = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries({ ...a, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) e.setAttribute(k, v);
    icon.appendChild(e);
  }
  const label = document.createElement('span'); label.className = 'mwb-fab-label'; label.textContent = 'Whiteboard';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'mwb-fab'; btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-label', 'Open the whiteboard');
  btn.append(icon, label);
  const root = document.createElement('div'); root.id = ROOT_ID; root.className = 'mwb';
  root.appendChild(btn);
  document.body.appendChild(root);
  document.body.classList.add('mwb-on');

  let workspace = null, opening = false;
  async function open() {
    if (opening) return;
    opening = true; btn.setAttribute('aria-busy', 'true'); btn.classList.add('is-loading'); label.textContent = 'Opening…';
    try {
      if (!workspace) {
        const m = await import('./whiteboard/workspace.js?v=1');
        workspace = await m.createWorkspace({ root, opener: btn });
      }
      await workspace.open();
    } catch (e) {
      console.error('Whiteboard failed to open', e);
      label.textContent = 'Whiteboard';
      btn.classList.add('is-error');
      btn.title = 'The whiteboard couldn’t load. Check your connection and try again.';
    } finally {
      opening = false; btn.removeAttribute('aria-busy'); btn.classList.remove('is-loading');
      if (!btn.classList.contains('is-error')) label.textContent = 'Whiteboard';
    }
  }
  btn.addEventListener('click', () => { btn.classList.remove('is-error'); btn.removeAttribute('title'); open(); });
  window.MathleteWhiteboard = { open, get isOpen() { return !!(workspace && workspace.isOpen); } };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

// Mathlete whiteboard: the Whiteboard button on every lab and lesson page
// (PRD product-specs/whiteBoard.md; plan product-specs/whiteboardPlan.md;
// write-up docs/WHITEBOARD.md).
//
// One shared site script, loaded by every lab page with a single tag:
//   <script type="module" src="../../js/whiteboard.js?v=6"></script>
// check-site makes sure every lab page loads it, once. The lesson kit and the
// labs know nothing about it.
//
// The button is split: "Whiteboard" opens the full-screen board; "Scratch"
// opens the same board as a small window over the lesson, so the question
// stays in view (draggable and resizable).
//
// This file is small on purpose: it only draws the button. The workspace and
// the drawing engine (js/whiteboard/, js/vendor/whiteboard/) load the first
// time someone clicks it. The board opens as a full-screen layer above the
// lesson, so the lesson underneath keeps its place, its answers and its music.

const ROOT_ID = 'mwb-root';

function mount() {
  if (window.MathleteWhiteboard || document.getElementById(ROOT_ID)) return;   // one per page

  const href = new URL('../css/whiteboard.css?v=10', import.meta.url).href;
  if (![...document.querySelectorAll('link[rel="stylesheet"]')].some(l => l.href === href)) {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.appendChild(link);
  }

  const SVG = 'http://www.w3.org/2000/svg';
  const icon = paths => {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    for (const d of paths) {
      const e = document.createElementNS(SVG, 'path');
      for (const [k, v] of Object.entries({ d, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) e.setAttribute(k, v);
      svg.appendChild(e);
    }
    return svg;
  };
  // A split button: the full-screen whiteboard, and scratch paper (a small window over the lesson).
  const half = (cls, paths, text, aria) => {
    const label = document.createElement('span'); label.className = 'mwb-fab-label'; label.textContent = text;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mwb-fab-btn ' + cls; b.setAttribute('aria-label', aria);
    b.append(icon(paths), label);
    return b;
  };
  const fullBtn = half('mwb-fab-full', ['M4 5h16v11H4z', 'M8 20l4-4 4 4', 'M7.5 12.5c1.4-2.6 2.8-3.9 3.9-2.2.9 1.4 2.1 1.2 3.4-1.2'], 'Whiteboard', 'Open the full-screen whiteboard');
  fullBtn.setAttribute('aria-haspopup', 'dialog');
  const scratchBtn = half('mwb-fab-scratch', ['M6 3h9l3 3v15H6z', 'M9 10h6', 'M9 14h6', 'M9 18h3'], 'Scratch', 'Open scratch paper beside the lesson');
  scratchBtn.setAttribute('aria-expanded', 'false');
  const group = document.createElement('div'); group.className = 'mwb-fab'; group.setAttribute('role', 'group'); group.setAttribute('aria-label', 'Whiteboard');
  group.append(fullBtn, scratchBtn);
  const root = document.createElement('div'); root.id = ROOT_ID; root.className = 'mwb';
  root.appendChild(group);
  document.body.appendChild(root);
  document.body.classList.add('mwb-on');

  let workspace = null, opening = false;
  async function open(mode = 'full') {
    if (opening) return;
    const btn = mode === 'scratch' ? scratchBtn : fullBtn;
    if (mode === 'scratch' && workspace && workspace.mode === 'scratch') { workspace.close(); return; }   // the Scratch button toggles
    opening = true; btn.setAttribute('aria-busy', 'true'); group.classList.add('is-loading'); group.classList.remove('is-error'); group.removeAttribute('title');
    try {
      if (!workspace) {
        const m = await import('./whiteboard/workspace.js?v=7');
        workspace = await m.createWorkspace({ root, openers: { full: fullBtn, scratch: scratchBtn } });
      }
      await workspace.open(mode);
    } catch (e) {
      console.error('Whiteboard failed to open', e);
      group.classList.add('is-error');
      group.title = 'The whiteboard couldn’t load. Check your connection and try again.';
    } finally {
      opening = false; btn.removeAttribute('aria-busy'); group.classList.remove('is-loading');
    }
  }
  fullBtn.addEventListener('click', () => open('full'));
  scratchBtn.addEventListener('click', () => open('scratch'));
  window.MathleteWhiteboard = { open, close: () => workspace && workspace.close(), get mode() { return workspace ? workspace.mode : null; }, get workspace() { return workspace; } };
  // An invitation link from a tutor (…/#wb-join=<session>) opens the board and asks to join their live session.
  const joinLink = () => { if (/^#wb-join=[0-9a-f-]{36}$/.test(location.hash)) open('full').then(() => workspace && workspace.join(location.hash.slice(9))); };
  joinLink();
  window.addEventListener('hashchange', joinLink);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

// The Math menu on the whiteboard's bar (PRD §5; Phase 4 of product-specs/whiteboardPlan.md):
// - Write: the equation editor (equation-ui.js), or "Edit equation" when one is selected.
// - Measure and construct: the ruler, protractor and compass (instruments.js).
// - Coordinate plane: plot points typed as (x, y); graph a function typed as y = …
//   (geometry.js reads it: never run as code). Both switch the page to coordinate-plane
//   paper when they can.
// - New page from a template, and MTB shapes for this page (templates.js).
// The workspace does the drawing: m (below) is its side of the bargain.
//
// m: { h, tool, layer, board, instruments, canDraw(), notify(text, tone),
//      equation(), selectedEquation(), plot(points, { labels }), graph(compiled),
//      template(id), canAddPage(), stamp(id) }

import { TEMPLATES, STAMPS } from './templates.js';
import { parsePoints, compileFunction } from './geometry.js';
import { NAMES } from './instruments.js';

export function attachMath(m) {
  const { h } = m;
  const btn = m.tool('math', 'Math', { 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-controls': 'mwb-math-menu', class: 'mwb-tool mwb-math-btn', title: 'Equations, ruler, protractor, compass, graphs and templates' });
  const menu = h('div', { class: 'mwb mwb-menu', id: 'mwb-math-menu', role: 'menu', 'aria-label': 'Math tools', hidden: true, 'data-mwb-own-escape': '' });
  m.layer.appendChild(menu);

  // ------------------------------------------------------------ the menu
  const item = (label, onSelect, { disabled = false, checked = null, hint = null } = {}) => h('button', {
    type: 'button', class: 'mwb-menu-item', role: checked === null ? 'menuitem' : 'menuitemcheckbox', 'aria-checked': checked === null ? null : String(checked),
    'aria-disabled': disabled ? 'true' : null, title: hint,
    onclick: () => { if (disabled) { if (hint) m.notify(hint, 'warn'); return; } hide(); onSelect(); }
  }, h('span', null, label));
  const group = (name, ...items) => h('div', { class: 'mwb-menu-group', role: 'group', 'aria-label': name }, h('p', { class: 'mwb-menu-head', 'aria-hidden': 'true' }, name), ...items);
  function build() {
    const draw = m.canDraw(), off = 'Drawing is off for this board right now.';
    const eq = m.selectedEquation();
    const pageOk = m.canAddPage();
    menu.replaceChildren(
      group('Write',
        item(eq ? 'Edit equation…' : 'Equation…', () => m.equation(), { disabled: !draw, hint: draw ? null : off })),
      group('Measure and construct',
        ...['ruler', 'protractor', 'compass'].map(k => item(NAMES[k], () => m.instruments.toggle(k), { checked: m.instruments.has(k),
          disabled: m.instruments.locked, hint: m.instruments.locked ? 'Drawing is off for now: the instruments can be watched but not moved.' : null }))),
      group('Coordinate plane',
        item('Plot points…', () => showPlot(), { disabled: !draw, hint: draw ? null : off }),
        item('Graph y = …', () => showGraph(), { disabled: !draw, hint: draw ? null : off })),
      group('New page from a template',
        ...TEMPLATES.map(t => item(t.label, () => m.template(t.id), { disabled: !pageOk, hint: pageOk ? null : 'Pages can’t be added here right now.' }))),
      group('Add a shape (MTB)',
        ...STAMPS.map(s => item(s.label, () => m.stamp(s.id), { disabled: !draw, hint: draw ? null : off }))));
  }
  const items = () => [...menu.querySelectorAll('.mwb-menu-item')];
  function show() {
    build();
    const r = btn.getBoundingClientRect(), w = 260;
    menu.hidden = false;
    menu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    menu.style.top = (r.bottom + 6) + 'px';
    menu.style.maxHeight = Math.max(200, window.innerHeight - r.bottom - 20) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    const first = items()[0]; if (first) first.focus();
    document.addEventListener('pointerdown', outside, true);
  }
  function hide({ focus = false } = {}) {
    if (menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', outside, true);
    if (focus) btn.focus();
  }
  const outside = e => { if (!menu.contains(e.target) && !btn.contains(e.target)) hide(); };
  btn.addEventListener('click', () => (menu.hidden ? show() : hide()));
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && menu.hidden) { e.preventDefault(); show(); } });
  menu.addEventListener('keydown', e => {
    const list = items(), at = list.indexOf(document.activeElement);
    const go = i => { e.preventDefault(); list[(i + list.length) % list.length].focus(); };
    if (e.key === 'ArrowDown') go(at + 1);
    else if (e.key === 'ArrowUp') go(at - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(list.length - 1);
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide({ focus: true }); }
    else if (e.key === 'Tab') hide();
    e.stopPropagation();
  });

  // ------------------------------------------------------------ small windows: plot points, graph
  let dlg = null;
  function closeDialog() { if (dlg) { const d = dlg; dlg = null; d.close(); } }
  function dialog({ id, title, label, placeholder, help, extra = null, submit, onSubmit }) {
    closeDialog();
    const input = h('input', { type: 'text', id, class: 'mwb-dlg-input', placeholder, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-describedby': id + '-help ' + id + '-err' });
    const err = h('p', { class: 'mwb-eq-error', id: id + '-err', role: 'alert' });
    const form = h('form', { class: 'mwb-dlg', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': id + '-title', 'data-mwb-own-escape': '' },
      h('div', { class: 'mwb-dlg-head' }, h('h3', { id: id + '-title' }, title),
        h('button', { type: 'button', class: 'mwb-dlg-x', 'aria-label': 'Close', onclick: () => closeDialog() }, '×')),
      h('label', { for: id, class: 'mwb-dlg-label' }, label), input,
      h('p', { id: id + '-help', class: 'mwb-dlg-help' }, help), extra, err,
      h('div', { class: 'mwb-form-row' }, h('button', { type: 'submit', class: 'mwb-btn mwb-btn--go' }, submit),
        h('button', { type: 'button', class: 'mwb-btn', onclick: () => closeDialog() }, 'Close')));
    form.addEventListener('submit', e => {
      e.preventDefault();
      try { const msg = onSubmit(input.value); err.textContent = ''; if (msg) { input.select(); } } catch (x) { err.textContent = x.message; input.focus(); }
    });
    form.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); closeDialog(); m.focusBoard(); } e.stopPropagation(); });
    m.board.appendChild(form);
    input.focus();
    dlg = { close: () => form.remove() };
  }
  function showPlot() {
    const labels = h('input', { type: 'checkbox', id: 'mwb-plot-labels', checked: true });
    dialog({
      id: 'mwb-plot', title: 'Plot points', label: 'Points', placeholder: '(2, 3), (−1, 4)', submit: 'Plot',
      help: 'Write each point as (x, y). One unit is one grid square; the origin is where the axes cross.',
      extra: h('label', { class: 'mwb-dlg-check', for: 'mwb-plot-labels' }, labels, ' Write the coordinates beside each point'),
      onSubmit: v => { m.plot(parsePoints(v), { labels: labels.checked }); return true; }
    });
  }
  function showGraph() {
    dialog({
      id: 'mwb-graph', title: 'Graph a function', label: 'y =', placeholder: '0.5x^2 − 3', submit: 'Graph',
      help: 'Use x, numbers, + − × ÷, ^ for powers, brackets, and sqrt, abs, sin, cos, tan (radians), ln, log, pi, e. Examples: 2x + 1, (x − 1)^2, sqrt(x).',
      onSubmit: v => { m.graph(compileFunction(v)); return true; }
    });
  }

  m.tools.insertBefore(btn, m.before || null);
  return { button: btn, hide, closeDialog, refresh: () => { if (!menu.hidden) build(); } };
}

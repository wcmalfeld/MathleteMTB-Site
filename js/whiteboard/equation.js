// Equations on the whiteboard (PRD §5A; Phase 4 of product-specs/whiteboardPlan.md).
//
// An equation is typed as LaTeX (with buttons for fractions, powers, roots, Greek
// letters and symbols), drawn by MathJax as an SVG picture (equation-ui.js), and
// placed on the board as an image element that keeps its LaTeX in
// customData.equation = { tex, color }. The picture is never stored: every browser
// draws it again from the LaTeX (the same LaTeX and colour always give the same
// file id), so equations work on a signed-out board, in a live session and in
// downloads without any upload, and can be edited later.
//
// No DOM here: unit-tested by scripts/test-whiteboard.mjs.

export const MAX_TEX = 600;
export const FONT = 28;                 // scene units per em: an equation's text is about this tall
const PAD = 4;                          // scene units of space around it

// The buttons. caret: where the cursor goes after inserting (default: the end);
// a selection is put in the first empty braces.
export const SNIPPETS = [
  { group: 'Structure', items: [
    { label: 'a⁄b', name: 'Fraction', tex: '\\frac{}{}', caret: 6 },
    { label: 'xⁿ', name: 'Power (exponent)', tex: '^{}', caret: 2 },
    { label: 'xₙ', name: 'Subscript', tex: '_{}', caret: 2 },
    { label: '√', name: 'Square root', tex: '\\sqrt{}', caret: 6 },
    { label: 'ⁿ√', name: 'nth root', tex: '\\sqrt[]{}', caret: 6 },
    { label: '( )', name: 'Brackets that grow', tex: '\\left(  \\right)', caret: 7 },
    { label: '|x|', name: 'Absolute value', tex: '\\left|  \\right|', caret: 7 },
    { label: 'Σ', name: 'Sum', tex: '\\sum_{i=1}^{n} ' },
    { label: '∫', name: 'Integral', tex: '\\int_{a}^{b} ' }
  ] },
  { group: 'Functions', items: [
    { label: 'sin', name: 'sine', tex: '\\sin ' }, { label: 'cos', name: 'cosine', tex: '\\cos ' }, { label: 'tan', name: 'tangent', tex: '\\tan ' },
    { label: 'log', name: 'log', tex: '\\log ' }, { label: 'ln', name: 'natural log', tex: '\\ln ' }
  ] },
  { group: 'Greek', items: [
    { label: 'α', name: 'alpha', tex: '\\alpha ' }, { label: 'β', name: 'beta', tex: '\\beta ' }, { label: 'γ', name: 'gamma', tex: '\\gamma ' },
    { label: 'θ', name: 'theta', tex: '\\theta ' }, { label: 'π', name: 'pi', tex: '\\pi ' }, { label: 'σ', name: 'sigma', tex: '\\sigma ' },
    { label: 'μ', name: 'mu', tex: '\\mu ' }, { label: 'λ', name: 'lambda', tex: '\\lambda ' }, { label: 'ω', name: 'omega', tex: '\\omega ' },
    { label: 'Δ', name: 'capital delta', tex: '\\Delta ' }, { label: 'Ω', name: 'capital omega', tex: '\\Omega ' }
  ] },
  { group: 'Symbols', items: [
    { label: '≤', name: 'less than or equal to', tex: '\\le ' }, { label: '≥', name: 'greater than or equal to', tex: '\\ge ' },
    { label: '≠', name: 'not equal to', tex: '\\ne ' }, { label: '≈', name: 'approximately equal to', tex: '\\approx ' },
    { label: '±', name: 'plus or minus', tex: '\\pm ' }, { label: '×', name: 'times', tex: '\\times ' }, { label: '÷', name: 'divided by', tex: '\\div ' },
    { label: '·', name: 'dot (times)', tex: '\\cdot ' }, { label: '°', name: 'degrees', tex: '^{\\circ}' }, { label: '∞', name: 'infinity', tex: '\\infty ' },
    { label: '→', name: 'arrow', tex: '\\to ' }, { label: '∠', name: 'angle', tex: '\\angle ' }, { label: '△', name: 'triangle', tex: '\\triangle ' }
  ] }
];

// Insert a snippet into text where the selection is: -> { value, caret }.
export function insertSnippet(value, start, end, snip) {
  const v = String(value || ''), a = Math.max(0, Math.min(start, v.length)), b = Math.max(a, Math.min(end, v.length));
  const sel = v.slice(a, b);
  let tex = snip.tex, caret = snip.caret == null ? tex.length : snip.caret;
  if (sel) {                                     // the selection goes in the first slot, the cursor after the snippet
    const slot = tex.indexOf('{}');
    if (slot >= 0) { tex = tex.slice(0, slot + 1) + sel + tex.slice(slot + 1); caret = tex.length; }
    else if (/\\left/.test(tex)) { tex = tex.replace('  ', ' ' + sel + ' '); caret = tex.length; }
    else { tex = tex + sel; caret = tex.length; }
  }
  return { value: v.slice(0, a) + tex + v.slice(b), caret: a + caret };
}

// Is this LaTeX safe to hand to MathJax? (Its own commands only; nothing that loads files or makes links.)
export function checkTex(tex) {
  const t = String(tex || '');
  if (!t.trim()) return 'Type an equation, or use the buttons.';
  if (t.length > MAX_TEX) return `That's too long for one equation (at most ${MAX_TEX} characters).`;
  if (/\\(require|href|url|class|cssId|style|data|html|unicode|includegraphics|input|def|newcommand|renewcommand|let)\b/.test(t)) return 'That command isn’t available here.';
  return null;
}

// MathJax's SVG -> the picture for the board: the colour filled in, a little padding, and its
// size in scene units. MathJax measures in thousandths of an em (its viewBox).
export function prepareSvg(svgText, color = '#1e1e1e') {
  const s = String(svgText);
  if (/data-mjx-error/.test(s)) {
    const m = s.match(/data-mjx-error="([^"]*)"/);
    return { error: m ? m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&') : 'That equation has an error.' };
  }
  const vb = s.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/);
  if (!vb) return { error: 'That equation couldn’t be drawn.' };
  const p = (PAD * 1000) / FONT;
  const [x, y, w, h] = vb.slice(1).map(Number);
  const box = [x - p, y - p, w + 2 * p, h + 2 * p];
  const width = Math.max(8, Math.round((box[2] / 1000) * FONT)), height = Math.max(8, Math.round((box[3] / 1000) * FONT));
  const safe = /^#[0-9a-f]{3,8}$/i.test(color) ? color : '#1e1e1e';
  const svg = s
    .replace(/^<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width * 4}" height="${height * 4}" viewBox="${box.join(' ')}">`)
    .replace(/currentColor/g, safe);
  return { svg, width, height };
}

// The picture as a data: URL (no DOM, so it also runs in Node).
export function svgDataUrl(svg) {
  const bytes = new TextEncoder().encode(svg);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return 'data:image/svg+xml;base64,' + btoa(bin);
}

// The drawing engine's file id for an equation: the same LaTeX and colour always give the same id.
export async function equationFileId(tex, color) {
  const d = await crypto.subtle.digest('SHA-1', new TextEncoder().encode('mwb-eq-1|' + color + '|' + tex));
  return 'eq' + [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 38);
}
export const isEquation = el => !!(el && el.type === 'image' && el.customData && el.customData.equation && typeof el.customData.equation.tex === 'string');

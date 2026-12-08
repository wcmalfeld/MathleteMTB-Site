// Whiteboard pages (PRD §6): add, rename, delete, duplicate, reorder, move
// between. Plain data, no DOM: unit-tested by scripts/test-whiteboard.mjs.
// A page: { id, title, background_type, canvas_state: { elements: [] }, page_order }.

import { isPaper } from './paper.js';

export const MAX_PAGES = 50;          // the database allows 50 per board
export const MAX_TITLE = 60;

const uuid = () => (globalThis.crypto && crypto.randomUUID ? crypto.randomUUID()
  : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));

export function newPage(background = 'blank', elements = []) {
  return { id: uuid(), title: null, background_type: isPaper(background) ? background : 'blank', canvas_state: { elements }, page_order: 0 };
}

// The name shown for a page: its own title, or "Page n".
export const pageName = (pages, i) => (pages[i] && pages[i].title) || `Page ${i + 1}`;

// page_order always equals the position, so saving the order is just saving each page's index.
export const renumber = pages => pages.map((p, i) => (p.page_order === i ? p : { ...p, page_order: i }));

// Pages as loaded from storage, in order (ties keep their loaded order); never empty.
export function sortPages(pages) {
  const list = (pages || []).map((p, i) => ({ p, i })).sort((a, b) => (a.p.page_order - b.p.page_order) || (a.i - b.i)).map(x => x.p);
  return renumber(list.length ? list : [newPage()]);
}

// Each operation returns { pages, current } (current = the index to show next), or null if it can't be done.
export function addPage(pages, current, background) {
  if (pages.length >= MAX_PAGES) return null;
  const next = [...pages.slice(0, current + 1), newPage(background || pages[current].background_type), ...pages.slice(current + 1)];
  return { pages: renumber(next), current: current + 1 };
}

export function duplicatePage(pages, current) {
  if (pages.length >= MAX_PAGES) return null;
  const src = pages[current];
  const copy = newPage(src.background_type, JSON.parse(JSON.stringify(src.canvas_state.elements || [])));
  copy.title = src.title ? (src.title + ' (copy)').slice(0, MAX_TITLE) : null;
  const next = [...pages.slice(0, current + 1), copy, ...pages.slice(current + 1)];
  return { pages: renumber(next), current: current + 1 };
}

export function deletePage(pages, current) {
  if (pages.length <= 1) return null;          // a board always has a page
  const next = pages.filter((_, i) => i !== current);
  return { pages: renumber(next), current: Math.min(current, next.length - 1) };
}

export function movePage(pages, current, by) {
  const to = current + by;
  if (to < 0 || to >= pages.length || by === 0) return null;
  const next = [...pages];
  const [p] = next.splice(current, 1);
  next.splice(to, 0, p);
  return { pages: renumber(next), current: to };
}

// A blank or whitespace title goes back to "Page n".
export function renamePage(pages, current, title) {
  const t = String(title || '').replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE) || null;
  return { pages: pages.map((p, i) => (i === current ? { ...p, title: t } : p)), current };
}

export function setPaper(pages, current, background) {
  if (!isPaper(background)) return null;
  return { pages: pages.map((p, i) => (i === current ? { ...p, background_type: background } : p)), current };
}

// A PDF's pages (or any ready-made pages) go after the current page. If the current page is
// still empty (nothing drawn, no name), they take its place instead of leaving a blank page.
export function insertPages(pages, current, added) {
  if (!added || !added.length) return null;
  const cur = pages[current];
  const empty = cur && !cur.title && !((cur.canvas_state && cur.canvas_state.elements) || []).some(e => !e.isDeleted);
  const before = pages.slice(0, empty ? current : current + 1), after = pages.slice(current + 1);
  if (before.length + added.length + after.length > MAX_PAGES) return null;
  return { pages: renumber([...before, ...added, ...after]), current: before.length };
}

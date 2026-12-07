# Whiteboard

**Spec:** `product-specs/whiteBoard.md` (PRD) · **Plan:** `product-specs/whiteboardPlan.md` · Phase 0 done 2026-12-06 · **Phase 1 (the core whiteboard) built 2026-12-06**

A split button sits in the bottom-right corner of every lab and lesson, beside the calculator:
- **Whiteboard** opens a full-screen board above the lesson. **Back to lesson** (or Escape) returns to the exact spot.
- **Scratch** opens the same board as **scratch paper**: a small window in the corner while the question stays in view, and the lesson stays usable underneath. It can be dragged by its header and resized from its corner (or with the arrow keys on those buttons). It reopens where it was left.
  - Its **Expand** button turns it into the full-screen board, and **Scratch paper** in the full-screen bar shrinks it back, without losing anything.
  - On a phone it opens across the bottom half, leaving the question above.

Students write and draw straight away, and the board saves itself.

## What Phase 1 gives students

| PRD asks for | How it works |
|---|---|
| Pen, eraser, select, text, line, arrow, rectangle, circle, laser pointer, colours, thickness, undo/redo | The drawing engine's own toolbar (Excalidraw). The pen uses stylus pressure where the device reports it. The eraser removes whole strokes and objects. The laser pointer is under "More tools". |
| Highlighter | **Highlighter** in our bar: a wide, see-through yellow pen. Its colour can be changed like the pen's. Choosing another tool puts the pen back to its own colour and thickness. |
| Triangle | **Triangle** in our bar adds a triangle in the middle of the view, selected, ready to move or resize. |
| Blank, graph, lined and dot paper, per page | **Paper** in our bar. The paper is drawn behind the drawing and pans and zooms with it. |
| Multiple pages | **Pages** opens a side panel with thumbnails: new, duplicate, rename, move up or down, delete (it asks first). Each page keeps its own drawing, paper and undo history. |
| Clear page | The menu (☰) → "Reset the canvas", which asks for confirmation first. |
| Basic export | **PNG** downloads the current page on its paper, at twice screen resolution, named after the lab and page (e.g. `uplift-whiteboard-shuttle-plan.png`). |
| Automatic saving | About a second after each change, with no Save button. The status line says where the board is saved. |

**Where a board is saved:**
- **Signed in, with access:** to the member's account (`whiteboard_sessions` + `whiteboard_pages`). Each lab has its own board, and opening the whiteboard on a lab reopens the most recent one. A board is created only when something is drawn, so opening the whiteboard and closing it leaves nothing behind.
  - If a save fails (offline), the status says so. The work is kept in this browser, it retries by itself, and the work is restored on the next open if it never got through.
  - A student's tutors can look at their students' boards but can't change them.
- **Not signed in:** a scratch board kept in this browser, per lab. The status says so and suggests signing in.

**It doesn't disturb the lesson.** The board is a layer over the page:
- the lesson underneath keeps its scroll position, answers and Lock In music
- the lesson is made inert while the board is open, so keyboard focus stays on the board
- the floating calculator stays on top and usable

The board is a `role="dialog"`. Focus moves in when it opens and returns to the Whiteboard button when it closes. Escape closes it unless you're in the middle of something on the board (typing, a selection, an open menu); then Escape does that first.

**Dark mode:** **Dark** in the full-screen bar, the moon button in the scratch window, or "Light / dark mode" in the board's ☰ menu (the way on a phone). It darkens the board, its tools and the paper (dark paper with lighter lines), and is remembered in this browser. Downloaded PNGs stay on light paper so they print cleanly.

**If the account's board can't be loaded** (offline, or the database not set up yet), the board still opens and saves in this browser, saying it couldn't reach the account.

**Scratch paper isn't modal:** the lesson isn't made inert and still scrolls, so a student can read and answer the question while working beside it. Escape (or ✕, or Scratch again) closes it.

**Phones and tablets:** the full-screen board fills the screen, the bar's buttons become 44 px icons with spoken labels, and the pages panel starts closed. While the board is open the calculator button moves up, clear of the board's own bottom bar.

## How it's built

```
js/whiteboard.js              the split button (one tag on every lab page; check-site enforces it). Tiny: no imports.
js/whiteboard/workspace.js    the board, in its two sizes (full-screen layer; scratch-paper window), bar, pages panel, paper,
                              saving, export. Loaded on the first click. One engine instance moves between the two sizes.
js/whiteboard/paper.js        paper geometry, shared by the screen (CSS) and the PNG (canvas). No DOM.
js/whiteboard/pages.js        page operations. No DOM.
js/whiteboard/store.js        saving: the account (Supabase) or this browser. No DOM.
css/whiteboard.css            every rule scoped under .mwb
js/vendor/whiteboard/         the drawing engine, vendored (below)
supabase/whiteboard.sql       part 1: sessions, participants, live channel · part 2: pages
```

**The drawing engine** is Excalidraw 0.18.1 (MIT) with React 18.3.1 and Yjs 13.6.33, bundled once into `js/vendor/whiteboard/` by `scripts/build-whiteboard-vendor.mjs` and committed. The live site keeps no build step and loads nothing from another site when the board opens.
- **Size:** the first open downloads about 1.4 MB (about 450 KB compressed). Lessons that never open the board don't load it.
- **On disk:** 9.2 MB. Most of it is on-demand pieces (languages, a diagram converter) that are never loaded.
- **Fonts** come from our own copy. The 12 MB Chinese handwriting font is left out.
- **Licences:** `LICENSES.md` there lists every bundled package (130, all permissive) with its licence text.
- **Upgrading:** change the versions in the script and run `node scripts/build-whiteboard-vendor.mjs` (it needs npm and the network).

**Kept inside the site:** Excalidraw's links to its own website, cloud and social accounts are switched off or hidden. That covers the AI tools, web embeds, image upload, file open and save, the library, and its help links. check-site checks this.

**Saved format:** each page saves the engine's own elements as JSON (`canvas_state = { elements: [...] }`), plus its title, paper and position. Only the pages that changed are sent. The plan had suggested saving the live document (Yjs). Plain elements are readable, restorable by any version of the engine, and need no Yjs on a solo board, so the live session (Phase 2) will save the same JSON from the tutor's side.

## Setup (owner)

Run `supabase/whiteboard.sql` in the Supabase SQL Editor. Running it again is safe, and it now includes part 2 (pages).

## Tests

- `node scripts/test-whiteboard.mjs` (offline, 57 checks): paper geometry, page operations, what gets saved, the scratch board, the account store against a stand-in database (including offline recovery), and the lab context.
- `node scripts/test-whiteboard-live.mjs` (Node 22, live Supabase; run on purpose only): throwaway accounts check the database rules for sessions, the live channel and pages. These include who can read or write a page, a tutor reading their student's board without changing it, the 50-page and 5 MB limits, and the last-saved time.
- `node scripts/check-site.mjs`: the tag is on every lab page; no `innerHTML`/`eval`; scoped styles; the button loads the engine only on click; the vendored engine and its licences are present; no third-party URLs or outside links; the kit doesn't know about it.
- **Browser run-throughs** (puppeteer, in the session scratchpad):
  - signed out: 48 checks for the full-screen board, 13 for dark mode and the account fallback, 26 for scratch paper (moving, resizing, keyboard, Expand and back, reopening where it was, the lesson staying usable, phone)
  - signed in to the live project: saving, reopening, offline and back, and a tutor getting their own board
- **Live result (2026-12-06, after whiteboard.sql part 2 was run): 75 of 75 pass**, covering the database rules, the live channel and both browser checks. The test accounts are removed afterwards.

## Not in Phase 1 (the plan's later phases)

- **Phase 2:** live tutoring (sessions, admitting, live sync, cursors, Student Can Draw, protected tutor work).
- **Phase 3:** a list of earlier boards to reopen (today a lab reopens its most recent board), images and PDFs, and PDF export.
- **Phase 4:** coordinate-plane paper, equations, ruler, protractor and compass.

**Engine limits:**
- the eraser has no size setting (it erases whole strokes)
- "Reset the canvas" is the engine's own wording for clearing a page

## Owner decision

**It stays available during a final challenge, as scratch paper** (2026-12-06). The calculator steps aside there (docs/CALCULATOR.md), but working on paper is part of showing what a student can do alone.

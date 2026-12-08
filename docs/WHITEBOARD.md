# Whiteboard

**Spec:** `product-specs/whiteBoard.md` (PRD) · **Plan:** `product-specs/whiteboardPlan.md` · Phase 0 done 2026-12-06 · **Phase 1 (the core whiteboard) built 2026-12-06** · **Phase 2 (live tutoring) built 2026-12-07** · **Phase 3 (documents and history) built 2026-12-07** · **Phase 4 (math tools) built 2026-12-07**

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

## Live tutoring (Phase 2)

A tutor and their student share one board, live. It needs accounts (no guest links), and only a student's own tutors can run a session with them.

**Tutor:** open a lab → **Whiteboard** → **Live** → pick the student → **Start live session**. The panel shows:
- **Invitation:** a link to send (`…/learning-lab/<lab>/#wb-join=<session>`). Only that student can use it, and only to ask to join. **Close invitation** stops new requests; **Reopen invitation** allows them again.
- **Waiting room:** the student appears here; **Let in** or **Not now**.
- **People:** who's in, their role, their colour, and whether they're online. Per student: **Can draw / View only**, and **Remove**.
- **Protect my drawing** (on by default): the student can't change or erase what the tutor drew.
- **Leave** (the session stays open and is listed under "Still open" to **Resume**) and **End session** (it asks first; the pages stay saved).
- In the toolbar: **Student can draw: on / off**, and the connection (**Live**, **Reconnecting…**, **Offline**).

**Student:** open the lab → **Whiteboard**. If their tutor has started a session, the Live panel opens with it: **Join** → "Waiting for … to let you in" → the shared board. The invitation link does the same in one step. **Leave session** takes them back to their own board; they can rejoin while the session is open. Their own board is never touched by a live session.

**On the shared board:**
- Both draw at once. Each sees the other's pointer, with their name and colour, and the tutor's **laser pointer** (the engine's laser, K) shows on the student's board.
- **Pages follow the tutor:** the tutor adds, renames, reorders and changes the paper of pages, and moves everyone between them. The student's page controls say so.
- **View only:** when drawing is off, the student's board can't be edited (they can't switch that off themselves), and the server refuses anything they send (below).
- **Undo** only undoes your own work.
- **The instruments are shared:** a ruler, protractor or compass put out by either person shows on both boards, in the same place, and moves for both as it's dragged or turned (about 20 times a second). Either can move it, put it away or draw with it. With drawing off, the student watches them but can't move them (they show a grey edge, and the Math menu says why). They leave the student's screen when the session ends.
- **The tutor's browser saves the session** (its pages, as on a solo board, with who drew each thing). The student's status says the tutor's board keeps the session.

**When the connection drops:** the status changes to Reconnecting… or Offline, and drawing carries on. When the connection is back, each side sends the other what they missed, so nothing drawn offline is lost. A copy is kept in the browser too, so a refresh mid-session doesn't lose unsent work.

**How the rules are enforced:**
- **The database (`supabase/whiteboard.sql`, part 3):** only the student can ask to join, and only while the invitation is open; only the tutor admits, changes Can Draw, removes or ends. The live channel is private: receiving needs an admitted participant, and sending needs one who may draw.
- **Changes take effect at once.** Realtime checks those rules when someone joins a channel, so when the tutor changes Can Draw or removes someone, their browser moves the session to a new channel (the session's `channel_epoch`, in the channel name `wb:<session>:<epoch>`). Everyone still allowed in follows, checked afresh; anyone removed can't join, and the old channel is left empty.
- **The tutor's browser is the referee** for protected work: a change to the tutor's drawing from the student, or anything sent by someone who can't draw, is put straight back. The student's screen also locks the tutor's drawing while it's protected. This stops mistakes and casual changes, not someone rewriting the page's code; the database rules above are the hard limits.

## Documents and history (Phase 3)

Signed-in members only: a visitor's board in this browser has no Upload (it asks them to sign in) and no Boards list.

**Upload** (in the bar; a file can also be dropped on the board or pasted):
- **A photo or image** (PNG or JPG) goes on the current page, in the middle of the view, selected so it can be moved or resized. It's saved again in the browser before it's stored: at most 2400 px on its longer side, turned the right way up, and without its hidden details (a phone photo's location, its camera). Diagrams stay PNG; photos become JPEG.
- **A PDF worksheet** (up to 30 pages) becomes whiteboard pages, one per PDF page, named after the file ("worksheet (p. 1)"…). They go after the current page, or take its place if it's still empty. Each page shows the PDF's page as a picture, **locked underneath**: students write, draw and highlight on top, and nothing they do (Delete, the eraser) changes the PDF. A PDF page opens at its top, as wide as the board allows. The original PDF is stored as it was uploaded.
- **Checked:** the file's first bytes must be a PDF, PNG or JPEG (whatever its name says), up to 15 MB; a password-protected or damaged PDF says so. The status line says what was added, or why not.
- **In a live session:** the tutor adds PDFs (pages follow the tutor); a student who can draw adds photos and images. The other side sees them as soon as they arrive.

**PDF** (in the bar) downloads the whole board as one PDF: every page with something on it, each on its paper, sized to its drawing (the longer side 11 in, so it prints on Letter or A4). **PNG** still downloads the current page.

**Boards** (in the bar) lists every board the member can see, by course then lab, newest first, with the date, page count and who it was with:
- **Student:** their own boards (**Open**, **Rename**), and the sessions their tutor ran with them (**Look**, view only, or **Copy to my boards**: a copy of its pages and files they can keep working on).
- **Tutor:** their own boards, or a student's (one, or all of them): sessions they ran (**Resume live** if still open, **Reopen** if it ended, or **Look**), and the student's own practice boards (**Look**, view only).
- **New board** starts a clean board for this lab; the old one stays in the list. **Back to this lab's board** returns from a board opened from the list.
- **View only** means: drawing, Upload, the highlighter, triangle, paper and page tools are off, nothing is saved, and the status says why; PNG and PDF still work.
- New boards are filed under the lab's course (from the catalog). While a live session runs, the list says to leave it first.

**Saving indicator:** the status line says **Saving…** while a save is being sent and **Saved to your account** (or this browser) when it's done; a dot shows unsaved changes in between. A message about something just done (an upload, a download) stays for a few seconds first.

**How the rules are enforced (`supabase/whiteboard.sql`, part 4):**
- Files live in a **private Storage bucket**, `whiteboard-files`, at `<board>/<file>.<pdf|png|jpg>`, listed in `whiteboard_files` (which board and page, who uploaded it, its drawing id, and a PDF page's PDF). There are no public or signed links: the site downloads a file with the member's own sign-in.
- **Reading:** whoever can see the board (its student, its tutor, the student's tutors). **Adding:** the board's lead (the student on their own board, the tutor in a session), or a student let into a live session with drawing on. **Deleting:** the lead. **Nobody can overwrite** a stored file.
- The bucket itself refuses anything but PDF, PNG and JPEG, and anything over 15 MB. A board holds at most 200 files.

## Math tools (Phase 4)

A **Math** button in the bar opens a menu (arrow keys move through it; Escape closes it):

**Coordinate-plane paper** (also in the **Paper** list): graph paper with the two axes drawn darker through the origin and numbered along them (every 2 units at 100%, every unit zoomed in, further apart zoomed out; a true minus sign). One unit is one grid square. An empty page opens with the origin in the middle. The numbers are in PNG and PDF downloads too, and turn light in dark mode.

**Write → Equation…** opens the equation editor beside the board:
- a LaTeX box with buttons for fractions, powers, subscripts, square and nth roots, growing brackets, absolute value, sums and integrals, sin/cos/tan/log/ln, Greek letters (α β γ θ π σ μ λ ω Δ Ω) and symbols (≤ ≥ ≠ ≈ ± × ÷ · ° ∞ → ∠ △). A selection goes into the button's first slot (select `1 + 2`, press Fraction: `\frac{1 + 2}{}`).
- a live preview; a mistake (an unclosed brace) is shown, not drawn. Commands that load files, make links or define macros (`\href`, `\require`, `\url`, `\style`, `\def`…) are refused.
- **Add to board** puts it in the middle of the view, in the pen's colour, about the height of text, selected so it can be moved or resized. **Double-click** an equation (or select it and choose **Edit equation…**) to change it: it keeps its place and size.
- **How it's kept:** the equation is a picture element that carries its LaTeX (`customData.equation`). The picture itself is never stored or uploaded: every browser draws it again from the LaTeX, so equations work signed out, in a live session (the other side sees it at once), in thumbnails and in downloads, and nothing goes to Storage.
- It's drawn by **MathJax 3.2.2** (Apache-2.0), vendored in `js/vendor/mathjax/` and loaded only the first time an equation is needed (the editor, or a page with an equation on it).

**Measure and construct:** the **ruler**, **protractor** and **compass**, laid over the board. They pan and zoom with it, and more than one can be out. On your own board they're yours and aren't saved; in a live session they're shared (above). What they draw is ordinary drawing, saved and shared like the rest.
- **Ruler** (15 units, a tick every half unit): drag it to move it; the round handle turns it about 0 (snapping to 15° marks); drag along the orange strip on its edge to draw a line, its length shown as you go ("5 units"), snapped to tenths (and halves when close).
- **Protractor** (two scales, 0–180 both ways): drag to move, the handle turns it; drag the orange knob on the arm to read an angle (it snaps to whole degrees, and to 15° marks when close); **Draw angle** draws its two rays, an arc and the size ("90°").
- **Compass:** drag the pin to move it; drag ↔ to set the width (r, in units, shown); drag the orange pencil round the pin to draw an arc (all the way round makes a circle); **Circle** draws a whole one.
- **Keyboard:** each one can be tabbed to. Arrows move it (Shift: 5 units); `[` and `]` turn it (Shift: 15°); on the protractor `-` and `+` change the angle and Enter draws it; on the compass `-` and `+` change the width, `[` `]` swing the pencil and Enter draws a circle; Escape puts it away.
- When drawing is off (a view-only board, or Can Draw off in a live session) they still measure; they just don't draw, and say so.

**Coordinate plane → Plot points…:** type points as `(2, 3), (−1, 4)` (up to 50); each gets a dot in the pen's colour and, if wanted, its coordinates beside it, grouped. **Graph y = …:** type a function of x (`0.5x^2 − 3`, `sqrt(x)`, `2^x`, `sin(x)`, `abs(x − 1)`, `1/x`…): it's drawn across the view and beyond, broken where it's undefined or jumps (1/x, tan x), and labelled with what was typed. What's typed is read by the board's own small parser (`geometry.js`), never run as code. Both switch the page to the coordinate plane when they can (in a live session, only the tutor changes the paper).

**New page from a template** (a new page after this one, with a locked outline to write on; unlock it from the right-click menu to change it): Worked problem (lined), Table and graph (coordinate plane), Trail profile (MTB; a fictional trail's elevation axes for rise over run), Bike side view (MTB; simplified, not to scale, to measure the head and seat angles and the wheelbase), Free-body diagram, Notice and wonder.

**The bar** stays on two rows on laptop screens (761–1500 px wide): PNG, PDF, Dark and Triangle show just their icons there (with a tooltip; screen readers still hear their names), and the word "Paper" is dropped beside its list.

**Add a shape (MTB):** a wheel, a bike from the side, a jump take-off (rise and run) and a berm cross-section (bank angle), grouped, in the middle of the view.

## How it's built

```
js/whiteboard.js              the split button (one tag on every lab page; check-site enforces it). Tiny: no imports.
                              Also opens the board for an invitation link (#wb-join=…).
js/whiteboard/workspace.js    the board, in its two sizes (full-screen layer; scratch-paper window), bar, pages panel, paper,
                              saving, export. Loaded on the first click. One engine instance moves between the two sizes.
                              In a live session its pages come from the shared document instead of the member's own board.
js/whiteboard/paper.js        paper geometry, shared by the screen (CSS) and the PNG (canvas). No DOM.
js/whiteboard/pages.js        page operations. No DOM.
js/whiteboard/store.js        saving: the account (Supabase) or this browser; a live session's pages (boardId). No DOM.
js/whiteboard/live-ui.js      the Live panel: tutor and student, waiting room, controls, cursors, connection status
js/whiteboard/live.js         the shared document (Yjs) and the private Realtime channel: sync, catching up, cursors. No DOM.
js/whiteboard/binding.js      one page of the engine bound to the shared document; the referee; locking on the student's screen. No DOM.
js/whiteboard/session.js      the session's database calls (start, admit, Can Draw, remove, invitation, epoch, end). No DOM.
js/whiteboard/files.js        stored files: checking a file's type, storing and listing, loading a page's pictures, copying a board's files. No DOM.
js/whiteboard/uploads.js      getting a file ready in the browser: re-saving a photo; opening a PDF with pdf.js and drawing its pages
js/whiteboard/pdf-out.js      the whole board as a PDF (written directly: one JPEG per page). No DOM.
js/whiteboard/boards.js       board history: listing, grouping by course and lab, rename, reopen, copy. No DOM.
js/whiteboard/boards-ui.js    the Boards panel
js/whiteboard/math-ui.js      the Math menu, and the Plot points and Graph windows
js/whiteboard/equation-ui.js  loading MathJax (on first use), drawing an equation as an SVG picture, the equation editor
js/whiteboard/equation.js     the editor's buttons, checking LaTeX, sizing and colouring MathJax's picture, equation ids. No DOM.
js/whiteboard/instruments.js  the ruler, protractor and compass (an SVG layer over the board)
js/whiteboard/geometry.js     their math (edges, readings, arcs, snapping), points typed as (x, y), and y = … read and sampled. No DOM.
js/whiteboard/templates.js    the templates and MTB shapes, as plain drawing data. No DOM.
js/vendor/mathjax/            MathJax 3.2.2 (Apache-2.0), vendored by scripts/build-mathjax-vendor.mjs; loaded only when an equation is needed
js/vendor/pdfjs/              pdf.js 6.5.438 (Apache-2.0), vendored by scripts/build-pdfjs-vendor.mjs; loaded only when a PDF is uploaded
css/whiteboard.css            every rule scoped under .mwb
js/vendor/whiteboard/         the drawing engine, vendored (below)
supabase/whiteboard.sql       part 1: sessions, participants, live channel · part 2: pages · part 3: invitation, protection, channel epoch
                              · part 4: whiteboard_files and the private Storage bucket · part 5: coordinate-plane paper
```

**The shared document:** a Yjs document per session. `meta` holds the page list and the current page (the tutor writes it); each page is a map with one entry per drawn element, so two people changing different things never collide, and for the same element the higher version wins. `inst` holds the instruments that are out (`ruler`, `protractor`, `compass`: position, turn, the protractor's arm, the compass width and pencil); every value is checked and rounded on the way in and out (`cleanInstrument`), and only people who can draw send it. Updates travel over the session's private channel (split into parts when large). Everyone shows their state vector in presence, so whoever joins, rejoins or refreshes it (every 20 s) is sent just what they're missing.

**The drawing engine** is Excalidraw 0.18.1 (MIT) with React 18.3.1 and Yjs 13.6.33, bundled once into `js/vendor/whiteboard/` by `scripts/build-whiteboard-vendor.mjs` and committed. The live site keeps no build step and loads nothing from another site when the board opens.
- **Size:** the first open downloads about 1.4 MB (about 450 KB compressed). Lessons that never open the board don't load it.
- **On disk:** 9.2 MB. Most of it is on-demand pieces (languages, a diagram converter) that are never loaded.
- **Fonts** come from our own copy. The 12 MB Chinese handwriting font is left out.
- **Licences:** `LICENSES.md` there lists every bundled package (130, all permissive) with its licence text.
- **Upgrading:** change the versions in the script and run `node scripts/build-whiteboard-vendor.mjs` (it needs npm and the network).

**Kept inside the site:** Excalidraw's links to its own website, cloud and social accounts are switched off or hidden. That covers the AI tools, web embeds, its own image tool, file open and save, the library, and its help links. check-site checks this. Images come in only through the board's own Upload (dropping or pasting a file takes the same way), so every picture on a board is a stored file.

**pdf.js** (Mozilla, Apache-2.0) turns a PDF's pages into pictures. It's the "legacy" build, which also runs in older browsers, loaded only when someone uploads a PDF (about 1.9 MB on disk). It opens PDFs with scripting and `eval` off. Its standard fonts are left out (some are GPL-licensed), so a PDF that doesn't embed its fonts uses the browser's own; so are the character maps for Chinese, Japanese and Korean PDFs (about 1.5 MB). To upgrade: change the version in `scripts/build-pdfjs-vendor.mjs` and run it.

**MathJax** (Apache-2.0) turns LaTeX into SVG. The vendored file is its ready-built `tex-svg-full.js` (about 2.3 MB on disk, every TeX extension built in, so nothing else is fetched), loaded with a script tag the first time an equation is needed. SVG output draws letters as shapes, so no fonts are needed. The extensions that load files or make links (`require`, `autoload`, `html`) are switched off, its menu too, and the editor refuses those commands before MathJax sees them. The owner chose MathJax over the plan's KaTeX (2026-12-07): KaTeX makes HTML, which can't be turned into a picture on the board reliably (on iPads especially); MathJax makes SVG directly. To upgrade: change the version in `scripts/build-mathjax-vendor.mjs` and run it.

**The PDF download** needs no library: a PDF of pictures is simple enough to write directly (`pdf-out.js`), so the plan's jsPDF wasn't added.

**Saved format:** each page saves the engine's own elements as JSON (`canvas_state = { elements: [...] }`), plus its title, paper and position. Only the pages that changed are sent. The plan had suggested saving the live document (Yjs). Plain elements are readable, restorable by any version of the engine, and need no Yjs on a solo board, so a live session saves the same JSON from the tutor's side (each element keeps `customData.by`, who drew it, so protection still works after a resume).

## Setup (owner)

Run `supabase/whiteboard.sql` in the Supabase SQL Editor. Running it again is safe. It includes part 4 (Phase 3): the `whiteboard_files` table and the private Storage bucket `whiteboard-files` with its rules; nothing needs setting up by hand in the Storage dashboard. **Part 5 (Phase 4)** lets a page's paper be the coordinate plane; until it's run, choosing that paper on a signed-in board can't be saved to the account.

## Tests

- `node scripts/test-whiteboard.mjs` (offline, 242 checks): paper geometry, page operations, what gets saved, the scratch board, the account store against a stand-in database (including offline recovery), and the lab context. For live sessions: two boards linked through a stand-in shared document (drawing both ways, who drew what, protected work refused and put back, drawing off, offline and back, repairing an older copy), the referee, message parts, the shared page list, pointer colours, and the session's database calls. For Phase 3: recognising files by their first bytes, file names, storing and listing (and tidying up when the listing is refused), loading pictures, copying a board's files, the PDF download (its structure checked byte by byte), placing a PDF's pages, board history (kinds, grouping, rename, reopen, copy), and view-only and new boards. For Phase 4: the coordinate plane (units, axis numbers and where they sit, on screen and in downloads), the ruler, protractor and compass math (edges, readings both ways round, arcs, the swing past 180°, snapping), points typed as (x, y), functions typed as y = … (what they understand, what they refuse, never run as code; 1/x and tan x broken at their asymptotes), the equation buttons, LaTeX checks, MathJax's picture sized and coloured, equation ids, and every template and shape well-formed. Shared instruments: what goes into the shared document is checked (unknown instruments, odd numbers, out-of-range widths and angles), and two linked boards see each other's instruments come and go.
- `node scripts/test-whiteboard-live.mjs` (Node 22, live Supabase; run on purpose only): throwaway accounts check the database rules for sessions, the live channel and pages. These include who can read or write a page, a tutor reading their student's board without changing it, the 50-page and 5 MB limits, and the last-saved time. For Phase 2 they also cover the old channel name being refused, moving the channel on (a channel from before reaches nobody; the old one can't be joined; the student watches but can't draw on the new one), removing the student, closing and reopening the invitation, and who may change protection. For Phase 3 (after part 4 is run): the bucket's settings; who can upload, download, copy and delete files (tutor, student with drawing on or off, outsider, another tutor, signed out); no public link; no overwriting; the path, type, 15 MB and 200-file limits; no files added to an ended session; reopening a session. The files it stores are deleted afterwards. For Phase 4 (after part 5 is run): the coordinate-plane paper is allowed, and an unknown paper still refused.
- `node scripts/check-site.mjs`: the tag is on every lab page; no `innerHTML`/`eval`; scoped styles; the button loads the engine only on click; the vendored engine and its licences are present; no third-party URLs or outside links; the kit doesn't know about it. For Phase 3: pdf.js vendored with its licence and without the GPL fonts, loaded only on upload with scripting off; Storage reached only through files.js, private, no public links; files checked by their first bytes and photos re-saved; the file rules in the SQL. For Phase 4: MathJax vendored with its licence, loaded only when needed from our own copy without its file-loading extensions; equations never uploaded; the coordinate paper in the SQL; the Math menu wired; instruments shared only through the session's document, cleaned both ways, moved only by people who can draw; the math helpers have no DOM.
- **Browser run-throughs** (puppeteer, in the session scratchpad):
  - signed out: 48 checks for the full-screen board, 13 for dark mode and the account fallback, 26 for scratch paper (moving, resizing, keyboard, Expand and back, reopening where it was, the lesson staying usable, phone)
  - signed in to the live project: saving, reopening, offline and back, and a tutor getting their own board
  - **documents and history** (73 checks, against a stand-in database and Storage): a phone photo with a location in it (stored without it), refused files, a 2-page PDF (pages, pictures, locked underneath, the text really drawn), writing over it, a reload bringing back every picture, the PDF download read back by pdf.js, Boards (new board, open, rename, a tutor's session view only, copying it, back to the lab's board), dropping and pasting files, signed out, a phone, and a live session where the tutor adds a PDF and the student adds a photo
  - **math tools** (79 checks): the Math menu by keyboard; the coordinate plane (origin in the middle, numbers in the right places, zoomed, not on graph paper); plotting points and graphing (every point on the curve; 1/x in two pieces; refused input explained); the equation editor (buttons, MathJax loading only now and from our own copy, preview, errors and refused commands, adding, editing by double-click in place, a reload drawing it again); the ruler (a line exactly 5 units long, moving, turning by keyboard), the protractor (reading 90° by dragging, drawing exactly 90°), the compass (a circle of the set radius, an arc with every point on it, setting the width); templates and shapes; a PNG of a coordinate page; dark mode; a phone; and, signed in, that an equation is saved as LaTeX with nothing uploaded. Nothing is fetched from another site.
  - **a whole live session in two browsers** (73 checks), first against a stand-in database and channel, and on the live project once part 3 is run. It covers: starting, the link, the waiting room, letting in, drawing both ways, presence, pointers and the laser, protected work, Can Draw off and on (the channel moving on), pages following the tutor, saving, offline and back, a refresh and rejoin, scratch paper while live, shared instruments (the tutor's ruler on the student's board and moving with it, the student's protractor and its reading on the tutor's, locked for the student with drawing off and still following the tutor, put away on both, gone after leaving), removing, closing and reopening the invitation, leaving and resuming, and ending.
- **Live result (2026-12-06, after whiteboard.sql part 2 was run): 75 of 75 pass**, covering the database rules, the live channel and both browser checks. The test accounts are removed afterwards.
- **Live result (2026-12-07, after whiteboard.sql part 3 was run): 146 of 146 pass, four runs in a row**, with all three browser checks (the engine over the channel, the account board, and the whole two-browser live session). The first run found three things, fixed the same day:
  - **Back online after a short drop:** the board waited for the Supabase client to rejoin by itself. If the connection never fully dropped, that never happened, so the badge stayed on "Reconnecting" and what was drawn offline never reached the tutor. Now the board rejoins the channel itself half a second after the browser is back online. It also rejoins if it has said "Reconnecting" for more than 15 seconds while online. The fresh join makes both sides catch up (`live.js` `rejoin`; 8 new offline checks).
  - **Saved drawing is repaired everywhere it's shown:** page thumbnails, and the pages the tutor's browser puts on the live channel, now go through the engine's `restoreElements`, as a board does when it opens.
  - Test fixes: the database test's sample stroke is now complete, the waiting-room check looks for the tutor's own shape, and a click retries if the panel re-rendered under it.

- **Live result (2026-12-07, after whiteboard.sql part 4 was run): 179 of 179 pass, two runs in a row**, including 33 new checks of the file rules (the private bucket, who can upload, download, copy and delete, the limits, ended and reopened sessions) and all three browser checks. The files the test stores are deleted afterwards.

- **Live result (2026-12-07, after whiteboard.sql part 5 was run): 180 of 180 pass, two runs in a row**, including the new check that the coordinate-plane paper is accepted (and an unknown paper still refused), with all three browser checks.

- **Live result (2026-12-07, shared instruments; no SQL change): 191 of 191 pass, two runs in a row**, including 11 new checks over the real channel: the tutor's ruler on the student's board and moving with it, the student's protractor and its reading on the tutor's, locked for the student with drawing off and still following the tutor after the channel moves on, put away on both, and gone after the student is removed.

## Not yet (the plan's later phases)

- **Phase 3, not done:**
  - deleting a board, or a file from a board. Deleting a page leaves its stored files, and deleting a member's account removes the listings but not the stored files (Storage isn't cleared by the database); a tidy-up would need an admin step.
  - a parent seeing boards; a second tutor joining live.
- **Phase 4, not done:**
  - the equation editor takes LaTeX with buttons, not a point-and-click (WYSIWYG) editor; a templates gallery with previews.

**Engine limits:**
- the eraser has no size setting (it erases whole strokes)
- "Reset the canvas" is the engine's own wording for clearing a page

## Owner decision

**It stays available during a final challenge, as scratch paper** (2026-12-06). The calculator steps aside there (docs/CALCULATOR.md), but working on paper is part of showing what a student can do alone.

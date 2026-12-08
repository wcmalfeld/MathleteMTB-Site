# Whiteboard: implementation plan

**For:** `product-specs/whiteBoard.md` (the PRD) · **Status:** decisions made 2026-12-06; Phase 0 complete (2026-12-06); Phase 1 built and live-tested 2026-12-06 (75/75; docs/WHITEBOARD.md), with scratch paper and dark mode; Phase 2 (live tutoring) built 2026-12-07 and live-tested after whiteboard.sql part 3 (146/146, four runs; reconnect fix); Phase 3 (documents and history) built 2026-12-07 and live-tested after whiteboard.sql part 4 (179/179, two runs); Phase 4 (math tools: equations with MathJax, coordinate plane, ruler, protractor, compass, templates) built 2026-12-07 and live-tested after whiteboard.sql part 5 (180/180, two runs) · **Drafted:** 2026-12-06

The PRD (§20) asks for an inspection and a plan before any code. This is that plan. Nothing has been built yet.

## 1. What the codebase already gives us

| Need | What exists | Where |
|---|---|---|
| A button on every lab | One shared module per lab page, loaded with a single tag; check-site makes sure every lab has it. The calculator and Lock In both work this way. | `js/calculator.js`, `js/lock-in.js`, `scripts/check-site.mjs` |
| Sign-in | Supabase Auth, supabase-js 2.45.4 from jsDelivr | `js/auth.js` |
| Tutor and student roles | `profiles.role` (`student`, `tutor`, `admin`, …) and `student_tutors` links, with `my_role()`, `my_student_ids()` and `my_tutor_ids()` for row-level security | `supabase/progress.sql` |
| Secure invitations | Hashed, expiring, revocable tokens, created and redeemed by Edge Functions | `supabase/organizations.sql`, `supabase/functions/invite`, `join` |
| Course and lesson context | Every lab knows its id, course and topic | `content/classes/activities.mjs` |
| Calculator inside the board | The floating calculator, one per page | `js/calculator.js` |

**What doesn't exist yet:**
- a build step
- npm packages
- Supabase Realtime
- Supabase Storage
- any React

The site is plain HTML and ES modules on GitHub Pages.

## 2. Recommended stack

### Drawing engine: Excalidraw (MIT), loaded only when the board opens

- **Why:** the PRD's own recommendation. It has the most of the PRD's tools built in:
  - pen (with pressure), shapes and arrows
  - text, images, eraser, laser pointer
  - lock, undo/redo, grid, PNG/SVG export
  - per-element `customData`, where we record who drew each object
- **Licence:** MIT. Free to use, ship and modify.
- **The catch:** Excalidraw is a React component, and this site has no build step. Two ways to ship it:
  - **(Recommended) A vendored bundle.** A small script (`scripts/build-whiteboard-vendor.mjs`) bundles Excalidraw and React once, with esbuild, into `js/vendor/whiteboard/`. The bundle is committed and rebuilt only when we upgrade. The live site stays build-free, and it doesn't depend on a third-party CDN when a student opens the board.
  - Loading from an ESM CDN (esm.sh) at runtime. No bundle to commit, but the board breaks if that CDN does, and the code isn't pinned in our repo.
- **Size:** about 1–2 MB, loaded only when someone clicks Whiteboard. Lessons don't load it otherwise.
- **tldraw** was considered: production use needs a paid licence key, so it's not recommended (the PRD says not to use it without approval).

### Real-time collaboration: Yjs over Supabase Realtime

- **Yjs** (MIT) is the shared data model (a CRDT). Each object is a separate entry, so two people drawing at once never overwrite each other, and each person's undo only undoes their own changes (`Y.UndoManager`). This meets the PRD's "no whole-canvas broadcasting" rule.
- **Supabase Realtime** carries the updates (Broadcast) and who's online, with cursors (Presence). It's part of the Supabase project we already pay for, so there's no new provider, account or vendor holding students' data.
- **The binding** between Excalidraw and Yjs: the MIT `y-excalidraw` package if it holds up in a spike, or our own small binding (about 200 lines) if not.
- **Liveblocks** was considered: it works well, but it's a new paid vendor that would hold children's work. Not recommended unless Supabase Realtime proves too slow in the spike.

### Other libraries (all MIT or Apache-2.0, loaded only when needed)

- **KaTeX** (MIT): the equation editor, Phase 4. *Replaced by MathJax (Apache-2.0) at the owner's choice, 2026-12-07: see §6e.*
- **pdf.js** (Apache-2.0): showing uploaded PDFs, Phase 3.
- **jsPDF** (MIT): PDF export, Phase 3. Phase 1's export is PNG, which Excalidraw already does.

## 3. Security model (Supabase)

New SQL file `supabase/whiteboard.sql`. Tables, adapted from the PRD's §12:

| Table | Holds |
|---|---|
| `whiteboard_sessions` | student, tutor (null for solo practice), lab id, course, status, timestamps |
| `whiteboard_participants` | who's in a session, their role, `can_draw`, admitted or waiting |
| `whiteboard_pages` | order, title, background, and the saved Yjs state for that page |
| `whiteboard_files` | uploads: storage path, type, uploader (Phase 3) |
| `whiteboard_invitations` | token hash, expiry, revoked (same pattern as `invitations`) |

**How access is enforced, on the server:**
- **Rows:** row-level security. A student sees their own boards. A tutor sees boards for students in `my_student_ids()`. No one else sees anything.
- **Live channels:** Supabase Realtime private channels, authorized with row-level security on `realtime.messages`:
  - Only admitted participants can join a session's channel and receive its updates.
  - Only participants with `can_draw` can send drawing updates. So **"Student Can Draw: OFF" is enforced by the server**, not just hidden in the toolbar.
- **Invitations:** an Edge Function issues and redeems unguessable hashed tokens, as `invite`/`join` do now. A tutor can revoke one.
- **Uploads:** a private Storage bucket, served by short-lived signed URLs, with type and size checks (PDF, PNG, JPG; for example 15 MB and 30 pages).

**One honest limit: protected tutor work.**
- Each object records who drew it, and the student's board won't let them select, move or erase the tutor's protected objects.
- But a CRDT relays changes without the server reading each one. So the server can't check, object by object, that a tampered browser didn't edit a protected object.
- **Recommended safeguard:** the tutor's browser acts as the referee. If a change to a protected object arrives from a student, it's reverted at once, and the saved copy is written by the tutor's side.
- Full server-side checking of every stroke would need a custom relay server, which is new infrastructure. It's not recommended for the MVP.

## 4. How it fits the site

- **`js/whiteboard.js`:** the button, on every lab page, through the same single-tag pattern as the calculator, with a check-site rule. The heavy editor loads only on click.
- **The workspace:** a full-screen overlay above the lesson. The lesson underneath isn't touched, so its scroll position, answers and Lock In music carry on. "Back to lesson" closes the overlay, and Escape works too.
- **The calculator:** the existing floating calculator stays usable on top of the board. Nothing is duplicated.
- **Lesson context:** the board is tied to the lab's id and course automatically.
- **Files:** `js/whiteboard/` (workspace, toolbar, pages, collaboration, sessions, persistence, export), as the PRD's §11 suggests, with `css/whiteboard.css`.

## 5. Phases (the PRD's §16), each one reviewed before the next

| Phase | What | Needs from you |
|---|---|---|
| **0. Spike** (about a day) | Bundle Excalidraw, prove it runs in a lab page with no build step, and measure the load size. Prove Yjs sync between two browsers over Supabase Realtime, with a private channel refusing an outsider. | Nothing yet, but the realtime half needs Realtime enabled on the Supabase project (it usually is). |
| **1. Core whiteboard** | Button on every lab; the overlay; pen, highlighter, eraser, text, shapes, arrows, colours, thickness; undo/redo; blank, graph, lined and dot pages; multiple pages; PNG export. Signed-in users' boards save to Supabase; signed-out visitors get a local scratch board. | Run `whiteboard.sql`. |
| **2. Live tutoring** | Sessions, invitations, waiting room and admitting, live sync, cursors, presence, connection status, Student Can Draw, protected tutor work, reconnection. | Deploy one Edge Function. Turn off "allow public access" for Realtime channels. |
| **3. Documents and history** | Autosave, session history, reopening, PDF and image upload, annotation over PDFs, PDF export. | Create the private Storage bucket (SQL provided). |
| **4. Math tools** | Equation editor (KaTeX), ruler and protractor, then compass; coordinate-plane pages; templates. | Nothing new. |

Each phase ends with its acceptance tests from the PRD's §18 and §19: two real browser sessions as tutor and student, run with puppeteer as for the labs.

## 6. Decisions needed before Phase 0

1. **How to ship Excalidraw:** a vendored bundle (recommended) or an ESM CDN at runtime.
2. **Collaboration provider:** Yjs over Supabase Realtime (recommended) or Liveblocks.
3. **Guest invitations:** the PRD allows students without accounts to join by link. Recommended: **accounts only** for the MVP. Mathlete is invite-only, every student already has an account, and it keeps children's data under the same sign-in and row-level security as everything else. Guest links can come later.
4. **Protected tutor work:** accept the "tutor's browser as referee" approach above for the MVP.

### Owner decisions (2026-12-06)

All four recommendations were chosen:
1. **Excalidraw ships as a vendored bundle** in `js/vendor/whiteboard/`, built once by a script and committed.
2. **Yjs over Supabase Realtime** carries live sessions.
3. **Accounts only:** no guest links in the MVP.
4. **Protected tutor work:** the tutor's browser acts as referee. "Student Can Draw: OFF" is enforced by the server.

## 6a. Phase 0 results (2026-12-06, in the session scratchpad; nothing added to the repo yet)

**The bundle:**
- **Packages:** `@excalidraw/excalidraw` 0.18.1, `react`/`react-dom` 18.3.1 and `yjs` 13.6.33, all MIT.
- **How it was built:** bundled with esbuild 0.24.2 (`--bundle --splitting --format=esm --minify`) from a 10-line entry. The entry exports `mountExcalidraw`, `reconcileElements`, `CaptureUpdateAction`, the export helpers and `Y`.
- **Size:** opening the board loads **1.4 MB (about 450 KB compressed)**. Languages, the diagram converter and font subsetting sit in about 350 on-demand chunks (8.5 MB on disk, mostly never loaded).
- **Fonts:** self-hosted with `window.EXCALIDRAW_ASSET_PATH`. Everything except the 12 MB Chinese font comes to about 480 KB.

**It runs without a build step:**
- in a plain HTML page, ready about 80 ms after the module loads
- the pen and rectangle tools draw
- **no requests to any outside site**

**Sync, Excalidraw ↔ Yjs** (`binding.js`, about 40 lines): each element is one entry in a shared `Y.Map`, and incoming changes are merged with Excalidraw's own `reconcileElements`. Two real browsers, with a local channel standing in for Supabase Broadcast, **6 of 6 checks pass**:
- the tutor draws and the student sees it
- both draw while disconnected; on reconnecting, nothing is lost and the boards match
- the student's undo removes only the student's stroke, on both boards
- the tutor's undo removes only the tutor's shape
- a late joiner receives the whole board
- no errors

**Found and fixed in the spike:** merging without `reconcileElements` made the two boards keep renumbering each other's elements (versions climbed to 650 in seconds). With it, versions stay stable and deletions arrive every time.

**The Realtime half (2026-12-06): proven on the live project. 46 of 46 checks pass, three runs in a row; the test accounts are deleted each time.**
- **Tables:**
  - a tutor starts boards only for their own students, and a student only for themself
  - outsiders and signed-out visitors see nothing
  - a student can join the waiting room but can't admit themself, change Can Draw or end the session
- **Live channel:** the tutor and the admitted student join. Refused: a student still waiting, a signed-in outsider, a tutor who isn't this student's, anyone signed out, and anyone after the session ends.
- **Sync:** updates go both ways, and the refused outsider receives nothing.
- **Presence:** both people show as online, and cursors update. Presence arrives in batches, usually at once and sometimes after about a second.
- **Excalidraw over Supabase, in two real browsers:**
  - each person's drawing appears on the other's board, and the boards match
  - the student's undo removes only their own stroke
  - an outsider's board is refused and stays blank
  - reopening the board brings the whole drawing back
  - no errors
- **Student Can Draw: OFF:** after the student rejoins, the server refuses their drawing updates. They can still watch, and their cursor still shows. Turning it back on works.
- **Found: a channel already open keeps its permission.** Realtime checks the send rule when a channel is joined, not on every message. A student whose channel was open when the tutor turned drawing off could still send until they reconnected (measured). **Phase 2 must close this gap:**
  - when the tutor turns Can Draw off, the tutor's browser ignores that student's drawing updates (the referee role it already has for protected work)
  - the student's board reconnects when told to
  - a tampered browser can ignore that request, but the tutor's referee still drops what it sends, and from its next join the server refuses it
  - the saved copy is written from the tutor's side

**Before the spike was proven: written, waiting for the owner to run the SQL.**
- `supabase/whiteboard.sql` part 1: `whiteboard_sessions`, `whiteboard_participants` (with the waiting room and `can_draw`), their row-level security, and policies on `realtime.messages` for private `wb:<session id>` channels.
- `scripts/test-whiteboard-live.mjs` (Node 22, no dependencies): throwaway tutor, student, outsider and unrelated tutor. It checks the table rules, then joins each account to the live channel to check sync, presence, refusals and Student Can Draw. It also measures whether a channel opened *before* Can Draw was turned off keeps sending (Realtime checks the policies when a channel joins).
- A browser check (scratchpad, run through the test's `WB_BROWSER_CHECK` hook) draws with Excalidraw over the same live channel.

**Phase 0 is complete.**

## 6b. Phase 1: the core whiteboard (built 2026-12-06)

What it does, how it's built and how it's tested: **`docs/WHITEBOARD.md`**.

**Changes from this plan:**
- Pages save the drawing engine's elements as JSON, not the Yjs document (§3's table). Phase 2 saves the same JSON from the tutor's side.
- A tutor can read every board of their assigned students, as §3 says. Only the board's lead (its student, or the tutor running a live session) can change it.
- The 50-page limit is a trigger, so a single request can't add more.

**Owner decision (2026-12-06):** the whiteboard stays available during a lab's final challenge, as scratch paper (the calculator still steps aside there).

## 6c. Phase 2: live tutoring (built 2026-12-07)

What it does, how it's built and how it's tested: **`docs/WHITEBOARD.md`** → Live tutoring.

**How the Phase 0 gap is closed:** when the tutor changes Can Draw or removes someone, the session's `channel_epoch` moves on (`supabase/whiteboard.sql` part 3) and the channel is named `wb:<session>:<epoch>`. Everyone still allowed in joins the new channel and is checked afresh; the old one is left empty, so a channel opened earlier reaches nobody. The tutor's browser also refuses anything sent by someone who can't draw.

**Changes from this plan:**
- The invitation is the lab's address with `#wb-join=<session>`, not a separate token. That's safe because only the session's own student can ask to join, and the tutor must let them in. The tutor can close and reopen it (`invite_open`).
- A session has one tutor and one student (the session's `tutor_id` and `student_id`), as part 1's rules already said.
- Pages, the paper and moving between pages follow the tutor. The student draws, but doesn't manage pages.
- Pointer colours: the drawing engine colours a pointer from a hash of the collaborator's id, so each person is given a key that lands on their colour (the tutor orange, the student blue), and the panel shows the same colour.

**Not yet:** a second tutor or a parent watching, and a cursor for a student whose drawing is off (they can't send on the channel). (The list of past sessions came in Phase 3.)

## 6d. Phase 3: documents and history (built 2026-12-07)

What it does, how it's built and how it's tested: **`docs/WHITEBOARD.md`** → Documents and history.

**What you need to do:** run `supabase/whiteboard.sql` again. Part 4 creates the `whiteboard_files` table, the private Storage bucket and its rules (the "SQL provided" in §5), so nothing is set up by hand in the dashboard. Then the live test checks the file rules.

**Changes from this plan:**
- **No jsPDF:** a PDF made of page pictures is small enough to write directly (`js/whiteboard/pdf-out.js`, tested byte by byte), so one dependency fewer.
- **pdf.js** (as planned; Apache-2.0) is vendored without its standard fonts, some of which are GPL-licensed. A PDF that doesn't embed its fonts uses the browser's own.
- **A PDF page is a picture, locked under the page** rather than a separate PDF layer. Annotations stay apart from it, the drawing engine needs nothing new, and the same page works live, in thumbnails and in the PDF download.
- **Autosave** already existed (Phase 1); Phase 3 adds the Saving… / Saved indicator and keeps it honest (it says Saving… only while a save is being sent).
- **Board organisation by student and course:** each board is filed under its lab's course (from the catalog) and listed by course, then lab; a tutor picks a student, or all of them.
- **Reopening:** a tutor can reopen a session they ended and resume it live. A student can look at a session with their tutor, or copy it to their own boards to keep working; they can't change the session itself.

**Not yet:** deleting a board or a file (see the doc), and clearing stored files when an account is deleted.

## 6e. Phase 4: math tools (built 2026-12-07)

What it does, how it's built and how it's tested: **`docs/WHITEBOARD.md`** → Math tools.

**What you need to do:** run `supabase/whiteboard.sql` again. Part 5 allows the coordinate-plane paper (the database only knew blank, graph, lined and dot). Then the live test checks it.

**Changes from this plan:**
- **MathJax instead of KaTeX** (owner's choice, 2026-12-07). MathJax draws SVG, which goes on the board as a picture on every device; KaTeX draws HTML, which can't be turned into a picture reliably (on iPads especially). Vendored like pdf.js, loaded only when an equation is needed.
- **Equations aren't stored as pictures:** each keeps its LaTeX and every browser draws it again, so they need no upload, work signed out and live, and stay editable.
- **The compass came in the same phase** as the ruler and protractor.
- **"Coordinate plane tools"** are plotting points and graphing y = …, read by the board's own parser (never run as code).
- **"Improved board templates"** are six template pages with locked outlines; **"MTB-specific drawing tools"** are a trail-profile template, a bike side view to measure, and four shapes (wheel, bike, jump take-off, berm). All simplified and labelled as such.
- **The scientific calculator** the plan lists here already exists on every lab (the floating calculator), so nothing was added.

**Shared instruments** (2026-12-07): in a live session the ruler, protractor and compass are shared, moving for both as either moves them; with drawing off the student watches them.

**Not yet:** a point-and-click equation editor.

## 6f. Follow-ups (proposed 2026-12-07, not approved)

All five planned phases are done and live-tested. This section gathers what's still open (the "Not yet" lines above and in `docs/WHITEBOARD.md`) into small steps. Each step is built, tested (offline, browser, then live) and committed on its own, with an owner go-ahead before each.

| Step | What | Size | SQL | New dependency |
|---|---|---|---|---|
| **5a. Deleting boards and files** | Delete a board, a page's files, a single upload; Storage tidied as they go; an admin tidy-up for leftovers | medium | yes (part 6) | none |
| **5b. A pointer for a view-only student** | With drawing off, the tutor still sees where the student is pointing | small | none | none |
| **5c. Templates gallery** | The Math menu's templates and shapes shown as picture previews | small | none | none |
| **5d. A second tutor watching** | A tutor invites another tutor into a live session to watch (never draw) | medium | yes (part 7) | none |
| **5e. Point-and-click equations** | Build an equation with boxes (fractions, powers, roots) instead of typing LaTeX | medium | none | probably (see below) |
| **Later: parents** | A parent sees their child's saved boards | large | yes | none |

**Recommended order:** 5a, 5b, 5c, 5d, then 5e once its dependency is decided. 5a comes first because it's about students' data: today nothing a student uploads can ever be removed.

### 5a. Deleting boards and files

**Today:** a page can be deleted, but its stored files stay in Storage. Boards (`whiteboard_sessions`) have no delete rule at all. When an account is deleted the database rows go (cascade), but the Storage objects don't, because the database can't empty a bucket.

**Proposed:**
- **Who deletes what:**
  - a student deletes their own practice boards
  - a tutor deletes the session boards they ran
  - a student can't delete a session board, but can hide it from their own list
  - uploads: whoever can delete the board (the session's lead) can delete a single file, as now
- **Order of work, so nothing is left behind:** the browser lists the board's files, removes them from Storage, then deletes the board row (pages, files and participants follow by cascade). If the Storage step fails, the board isn't deleted and says why.
- **Boards panel:** a Delete button with a plain confirmation ("Delete 'Fractions practice' and its 3 pages? This can't be undone."). It isn't offered while a session is live.
- **Leftovers:** `scripts/whiteboard-tidy.mjs`, run by the owner with the service key from `.env`: it lists Storage objects with no `whiteboard_files` row (deleted pages, deleted accounts, interrupted uploads) older than a day, prints them, and removes them only with `--delete`.
- **SQL, part 6:** delete rules for `whiteboard_sessions` (the student for practice boards, the tutor for sessions they led, never while live), and a `hidden_by_student` flag.
- **Tests:** offline (the order of work, refusal handling), browser (delete from Boards, confirmation, a live board not offered), live (who can and can't delete; Storage really emptied; the tidy-up finds a planted leftover).

### 5b. A pointer for a view-only student

**Today:** with drawing off, the student can't send on the channel, so the tutor loses their pointer.
**Proposed:** send the view-only student's pointer through presence, which the channel rules already allow for every admitted participant (`whiteboard.sql` part 1). Presence is slower and rate-limited, so it's about 5 updates a second instead of 20. No SQL change. Tests: browser and live (the pointer moves on the tutor's board with drawing off; the student still can't draw).

### 5c. Templates gallery

A grid of small previews (drawn from the same template data, as SVG) in a dialog, in place of the plain menu list, with keyboard navigation. No new data and no SQL.

### 5d. A second tutor watching

**Proposed:** the lead tutor invites another tutor (from their organization) by the same invitation link. They join as an **observer**: they see everything, their pointer shows, and they can't draw, change pages or admit anyone. The channel rules already stop people without `can_draw` from sending; part 7 adds the observer role and limits who can be invited. Tests: live, with a third browser.

### 5e. Point-and-click equations

**Options:**
1. **MathLive** (MIT), a ready-made point-and-click math editor that outputs LaTeX, which goes into the existing equation flow (MathJax still draws it). It would be vendored like MathJax and loaded only when the editor opens. Its size is to be measured in a short spike before deciding.
2. **Our own box editor:** a fraction, power, root and brackets palette that builds LaTeX in structured boxes. No dependency, but it handles less and takes longer to get right on tablets.

**Recommendation:** a half-day spike of MathLive (size, iPad typing, keyboard and screen-reader behaviour), then the owner chooses. Either way, typing LaTeX stays available.

### Later: parents

The site has a `parent` role but no link between a parent and a child's account, so "parent access to saved work" (PRD §17) needs that link first (who creates it, consent, what else a parent sees). That's a site-wide decision, not a whiteboard one, so it isn't planned here.

### Not planned

The engine's own limits (the eraser has no size; "Reset the canvas" wording), and the PRD's other §17 ideas (voice and video, recording, a shared calculator, AI explanations), which stay out of this work as §7 says.

**Decisions needed before 5a:**
1. Approve the order (or change it).
2. Deleting: is the rule above right (students delete practice boards, tutors delete sessions they ran, students hide session boards)? Should deleted boards be gone at once, or kept 30 days first?
3. 5e: OK to spike MathLive (a possible new dependency) when we get there?

## 7. Not in this work (as the PRD says)

Video, audio, recording, AI transcription, group classrooms, advertising and tracking.

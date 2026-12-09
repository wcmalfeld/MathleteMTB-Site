---
slug: geometry-u8-area-and-volume
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u8-area-and-volume.md
---

# Implementation report: Runoff: Drainage Day

Built 2026-12-08. Lab id `runoff`, at `learning-lab/runoff/`. Write-up: `docs/RUNOFF.md`.

## 1. Gate check

- The spec is at `lesson-specifications/approved/geometry/geometry-u8-area-and-volume.md`, `status: approved`, approved on 2026-12-08 (note: "Approved in chat (Gate B): “approve the Runoff spec”. Approved as written: the B1 drainage hooks, the 12 of 15 pass mark, the new lesson-kit/solids.js module and the earlier-grade surface-area standards.").
- The spec was read in full: yes.
- No earlier implementation report existed.
- A first `/implement-mathlete-lesson` run, made before approval, stopped at this gate. Nothing was built until Gate B.

## 2. Spec verification (before coding)

The spec's own script (A10.1) was extracted from the spec and run from the repository root, before the build and again after it:

```
node runoff-keys.mjs "$PWD"
Checks: 238 passed, 0 failed.
```

`scripts/test-runoff.mjs` then recomputes the values a second time with its own formulas, independent of the spec's script and the lab's model:

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| The cut (3 ft tread, 1 in 2 hillside, 1:1 backslope) | B (6, 3), 4.5 ft² | B (6, 3), 4.5 | top where y = s·x meets x = w + y/k; ½·w·y | yes |
| Over 120 ft | 540 ft³ = 20 yd³ | 540, 20 | × 120, ÷ 27 | yes |
| Trench end, backfill | 5 ft²; 40 − 2π ≈ 33.72 ft³ ≈ 1.25 yd³ | same | (1.5 + 3.5)/2 × 2; (5 − π/4) × 8 | yes |
| Wrap, pipe volume | 8π, 2π | same | πdL; π(d/2)²L | yes |
| Dip | 15 ft², 45 ft³ | same | ½·20·0.5 + 10·0.5 + ½·20·0.5; × 3 | yes |
| Pile, sump, rock | 20π, 16π, 16π/27 yd³; 15, 6; 144π, 288π, π/6 ft³ | same | πrl, ⅓πr²h; 4·½·s·l, ⅓s²h; πd², πd³/6 | yes |
| All 46 lesson number items and their traps | A10 table | all match | test-runoff §2 | yes |
| Final rounds A–D (12 number items each, 3 choice items each) | A10 table | all match | test-runoff §4, from the round's inputs written out | yes |
| Practice spaces (sizes 27, 40, 19, 22, 17, 81, 18, 9, 32, 54; 26 table rows) | A10 | all match; every sheet recomputed | test-runoff §3 | yes |

**Corrections:** none after approval. The two practice-count corrections (p-v-cone 20 → 18, p-v-sphere 10 → 9) were made while the spec was being authored, before Gate B, and are in the approved text.

## 3. What was built

A five-lesson lab on the kit's mission shell, following Wheel Bench (`learning-lab/wheel-bench/`). It reuses the shared Algebra 1 workbench, predict-first, written-response, tutor panel and report components. Every answer is computed from `logic/model.js` with the new kit module `lesson-kit/solids.js`, which keeps every area and volume exact as a + bπ.

**The lessons and their tools:**
- the cut and the survey grid (box it in, show base and height, your own stakes)
- the wrap and the unroller (five solids, their nets side by side)
- the haul and the fill bench (cone into cylinder, pyramid into prism)
- the backfill and the trench builder (the pipe hatched and labelled "removed"; the drain dip)
- the drawings and the slicer, spinner and net matcher

**The end of the lab:**
- the final, Drainage Planner: 15 items, pass mark 12, first try, four rounds
- the Work-Day Sheet: one printable Letter page
- the session report, with seven slip groups and the crew's notes

**Decisions within the spec's latitude:**
- **Practice counts:** each lesson's practice count is the largest of its spaces (cut 40, wrap 22, haul 81, backfill 54, drawings 26). The shorter spaces cycle through every sheet.
- **Traps that collide:**
  - A trap within 1.6% of its answer is dropped on the sheets where two formulas agree. For a 6 in rock, the surface and the volume are both 36π. For r = 3, πrh = ⅓πr²h.
  - Where two traps give the same number, the first is kept. For a 1 ft pipe, d² = d, so "diameter as radius" and "area, not volume" agree (final round C, `f-v-pipe`).
  - None of the spec's own lesson traps is dropped (test-runoff checks this).
- **The final's cross-section item:**
  - It reads "Picture {the solid, sliced …}. The slice?". Filled into the spec's template "Slice {solid} {cut}.", round A's phrase would have read "Slice the sump, sliced level halfway down."
  - Its wrong options and the practice table's never put "a square" against "a rectangle" (a square is a rectangle).
  - Every practice table sheet now has three wrong options, as B1 asks. Before, a repeat could leave two.
- **Speech (B5):** π is read "pi", √ "the square root of", and units in full ("square feet", "cubic yards"; a bare ft or yd after a number reads "feet" or "yards").
- **The Work-Day Sheet:**
  - Each written answer prints up to six whole lines, ending in "…" if longer. The full text stays on screen and in the report. This keeps the sheet to one page with five long answers.
  - It adds the line "Quantities are rounded up and checked by the crew leader before anything is ordered." This is the spec's A9 rounding note.
- **Names:** "Kestrel Fork Trail Crew" is distinct from Cycle Count's "Kestrel Ridge". Both are on check-site's kit-coupling list.

**Spec item kept as written, flagged for review:** `d-xs-sump` offers "a rectangle" as a wrong option against "a square, smaller than the top" (A7: rectangle → `wrong-shape`, with the feedback "All four sides of the slice are equal"). A square is also a rectangle, so a student could argue it. The spec chose this distractor, so it's left for review rather than changed.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/runoff/index.html` | new | the lab's page |
| `learning-lab/runoff/main.js` | new | the site connection (progress, back link); question ids `runoff:<id>` |
| `learning-lab/runoff/runoff.js` | new | the five lesson pages and the LAB config |
| `learning-lab/runoff/logic/model.js` | new | the model, disclaimers, facts, sources, practice spaces, rounds A–D |
| `learning-lab/runoff/logic/questions.js` | new | every question, practice, the final, `questionKinds()`, speech |
| `learning-lab/runoff/logic/workbench.js` | new | 14 workbench cards |
| `learning-lab/runoff/components/labs.js` | new | the drawings and five interactives |
| `learning-lab/runoff/components/sheet.js` | new | the opening art and the Work-Day Sheet |
| `learning-lab/runoff/styles/runoff.css` | new | styles scoped under `.ro`; print rules for one Letter page |
| `learning-lab/lesson-kit/solids.js` | new | the kit module (B2) |
| `scripts/test-runoff.mjs` | new | the lab's tests (195) |
| `scripts/test-solids.mjs` | new | the kit module's tests (29) |
| `docs/RUNOFF.md` | new | the build write-up |
| `content/classes/activities.mjs` | modified | the Runoff activity, stages and tracking |
| `content/classes/curriculum.mjs` | modified | the five B1 drainage hooks (the old jump hooks replaced; Surface Area and 3D had none) |
| `supabase/rewards.sql` | modified | the activity row and `runoff.final` (15 kinds) |
| `scripts/check-site.mjs` | modified | the LABS entry; the Unit 8 block (B6 strings and placement, topic links, Ski "Also in", the kit); the kit-coupling list gains runoff, kestrel fork, hollow line, sol marchetti, and `evolve` becomes `\bevolve\b` so `revolve` isn't read as Project Evolve |
| `curriculum/mtb-research/used-concepts.md` | modified | the Runoff row, and the "trail drainage" candidate updated |
| `lesson-specifications/reports/geometry-u8-area-and-volume-implementation.md` | new | this report |

**Generated** (by `build-classes`, `build-catalog`, `build-teacher-curriculum`, `build-knowledge-base`):
- the Geometry course and topic pages: `classes/geometry/…` and `ski/classes/geometry/…` (the five Unit 8 topics, the course page, and one neighbouring topic's prev/next link)
- `classes/index.html`, `classes/topic-index.json`, the home page's course cards (`index.html`)
- `supabase/curriculum.sql` and `supabase/catalog.sql`
- `teacher-curriculum/geometry/index.html` (the hooks changed)
- `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md` and `curriculum/mtb-research/sources.md`

Also untracked from the earlier stages, and not changed here: the research brief and the approved spec.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec script | `node runoff-keys.mjs "$PWD"` | `Checks: 238 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-runoff.mjs` | `195/195 checks passed.` |
| Kit unit tests | `node scripts/test-solids.mjs` | `29/29 checks passed.` |
| Site checks | `node scripts/check-site.mjs` | `668/668 checks passed.` (one NOTE, about Frame the Line's photo credits, from before this build) |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase suites (access, coaching, organizations, progress, library, rewards, teacher-curriculum, whiteboard-live) | all 40 exit 0. Among them: wheel-bench 198/198, center-line 124, circles 37, cycle-count 53, quad-sheet 58, uplift 124, whiteboard 242/242 |
| Browser run-through | `node ro-e2e.mjs http://127.0.0.1:8780 ro` (puppeteer-core in the scratchpad, local Chrome, the repo served on port 8780) | `46/46 browser checks passed.` `console errors: []` (the git-ignored `js/supabase-config.js` 404s locally, as on every lab) |
| Screenshots reviewed | the opening, each lesson, the five tools, the Work-Day Sheet's PDFs (filled, long answers, blank), 390 px | looked at; the fixes are below |

**check-site, Runoff's lines:**

```
PASS  Runoff styles are all scoped under .ro, braces balanced
PASS  Runoff module doesn’t depend on the site (only its page connects it)
PASS  Runoff page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Runoff runs on the shared mission shell
PASS  Runoff practice sets are wired the way the shell expects
PASS  Runoff never builds HTML from strings
PASS  Runoff question kinds are registered in supabase/curriculum.sql (99)  (lab: 99 | sql: 99)
PASS  Runoff is linked from its home topic and a related one
PASS  Runoff earns lab XP on certification, and its final counts as an assessment
PASS  Runoff carries its four disclaimers word for word (fiction, Forest Service sources and no affiliation, geometry not trail building, simplified shapes)
PASS  Runoff shows the disclaimers where the spec says: all four on the opening and on the Work-Day Sheet, string 4 beside the fill bench (Lesson 3), strings 2 and 3 beside the trench builder (Lesson 
PASS  Each Geometry Unit 8 topic page opens Runoff at its own lesson, listed first
PASS  Runoff is under “Also in Mountain Biking” on the five Ski Geometry Unit 8 topic pages, opening the same lesson
PASS  Runoff computes every answer from the model with the kit (solids.js and frac.js), and no answer is typed in as a decimal
PASS  Area, surface-area and volume rules live in the kit (lesson-kit/solids.js), exact and with no eval, built on frac.js, triangles.js and circles.js, and Runoff uses them
PASS  Lesson kit doesn’t depend on the site or on any one lesson
668/668 checks passed.
```

**The browser run-through, every check:**

```
ok   opening shows all four disclaimers
ok   opening names the crew, the trail and the crew leader; Lock In and the calculator are present
ok   opening has no NaN/undefined/null text
ok   s-wrap: “8pi” accepted  (Right, first try.)
ok   s-wrap: 25.12 (π as 3.14) accepted  (Right, first try.)
ok   s-wrap: 16π (d as r) is named  (2πr with r = 0.5, or πd with d = 1.
ok   c-backfill-3d: 40 (forgot to subtract the pipe) is named  (Take the pipe’s volume out.
ok   c-backfill-3d: 33.72 accepted  (Right.)
ok   v-rock-ft: π/6 accepted  (Right, first try.)
ok   #cut: answered 13 questions through the page (2 wrong first), wrote 1 answer
ok   #cut: nothing left unanswered  (0)
ok   #cut: badge earned  (Lesson complete: CUT SHEET badge earned.)
ok   #cut: no NaN/undefined/null text
ok   #wrap: answered 17 questions through the page (2 wrong first), wrote 1 answer
ok   #wrap: nothing left unanswered  (0)
ok   #wrap: badge earned  (Lesson complete: WRAPPED badge earned.)
ok   #wrap: no NaN/undefined/null text
ok   #haul: answered 16 questions through the page (2 wrong first), wrote 1 answer
ok   #haul: nothing left unanswered  (0)
ok   #haul: badge earned  (Lesson complete: TRUCKLOAD badge earned.)
ok   #haul: no NaN/undefined/null text
ok   #backfill: answered 14 questions through the page (2 wrong first), wrote 1 answer
ok   #backfill: nothing left unanswered  (0)
ok   #backfill: badge earned  (Lesson complete: BACKFILLED badge earned.)
ok   #backfill: no NaN/undefined/null text
ok   #drawings: answered 19 questions through the page (2 wrong first), wrote 1 answer
ok   #drawings: nothing left unanswered  (0)
ok   #drawings: badge earned  (Lesson complete: PLAN READER badge earned.)
ok   #drawings: no NaN/undefined/null text
ok   Lesson 3: the simplified-shapes note beside the fill bench
ok   Lesson 4: the sources and geometry notes beside the trench builder
ok   board shows 5 of 5 missions  (5/5 missions)
ok   after a reload the board still shows 5 of 5, and the written answers are kept
ok   the calculator is on the board, and steps aside on the final  ({"final":true,"fabHidden":true})
ok   round 1 at 11 of 15 first try does not certify  (right 11/15, certified null)
ok   a failed round offers a new round  (Start a new round)
ok   final round 2: f-s-sphere accepts 256pi  (Right, first try.)
ok   round 2 at 12 of 15 first try certifies (saved state; page says Drainage Planner)  (right 12/15, certified {"at":"2026-12-08T22:57:55.145Z","round":2,"right":12,"firstTry":12,"total":15})
ok   Work-Day Sheet renders from saved work (4.5, 540, 20, 25.13 or 8π, 6.28, 33.72, 1.25, 15, 45, 15, 6, 62.83, 50.27, 1.86), the five written answers, all four disclaimers and the Sources  (One Lett
ok   report renders with the slip groups and the written answers
ok   the filled Work-Day Sheet prints on one Letter page  (1)
ok   in print, every heading, cell and paragraph is black  (0)
ok   with five long written answers it still prints on one page  (1 pages, 4545 chars)
ok   the blank Work-Day Sheet prints on one Letter page  (1)
ok   390 px: no page scrolls sideways
ok   390 px: lab controls are at least 44 px tall
```

**Found and fixed during the run-through:**
- the Work-Day Sheet printed on 2 pages: a block with no drawing squeezed its table into the drawing's column, and small text kept its screen size
- long written answers were cut mid-line; they now end on whole lines
- the Fresh-start button was 40 px, now 44 px within `.ro`
- the speech read "ft squared", "root 2" and "squaredh"
- the final round C trap collision
- the cross-section square/rectangle options

The tests were re-run after each fix.

## 6. Incomplete or not verified

- **Screen readers:** checked through the accessible text (the speech strings and the drawings' descriptions), not with a real screen reader.
- **Keyboard:** partly checked. Focus stays in the tool after a button press (the trench builder), and every control is a native button, select, input or radio. A full keyboard-only pass of every tool is left to the review.
- **Reduced motion:** a CSS rule only. The lab has no animation to check.
- **The site's Whiteboard/Scratch button prints on the Work-Day Sheet** (bottom-right corner). This isn't Runoff's code: `css/whiteboard.css` has no print rule, unlike the calculator and Lock In. It affects every lab's printable page; I confirmed it on Wheel Bench's Know Your Wheel. The fix is one line in `css/whiteboard.css`: `@media print { .mwb-fab { display: none !important; } }`. It's left for the owner, because it changes a site feature outside this lab.
- **Live progress saving** (signed in) wasn't tested. The live-Supabase suites aren't run unprompted, and the SQL hasn't been re-run yet.
- **`d-xs-sump`** is kept as the spec wrote it (section 3), for the review to judge.

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`. Center Line's re-run is still pending too; the same three files cover both.
2. **Optional:** `node scripts/admin.mjs lessons-upload`. `build-teacher-curriculum` rewrote the Geometry teacher page for the new hooks.
3. **Decide:** whether to add the whiteboard's print rule (section 6). It's site-wide and one line.
4. **Next:** `review-mathlete-lesson geometry-u8-area-and-volume`. Nothing is committed.

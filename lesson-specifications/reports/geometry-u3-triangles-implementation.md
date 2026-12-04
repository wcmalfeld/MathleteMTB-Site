---
slug: geometry-u3-triangles
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u3-triangles.md
---

# Implementation report: Panel Point: Lay Out a Trail Bridge

**Mathlete MTB · Geometry · Unit 3: Triangles** · `learning-lab/panel-point/` · built 2026-12-03. Build write-up: `docs/PANEL-POINT.md`.

## 1. Gate check

- **The spec:** `lesson-specifications/approved/geometry/geometry-u3-triangles.md`, `status: approved`, approved on 2026-12-03. The note reads: "Approved in chat: “Spec approved: geometry-u3-triangles” (authoring decisions kept as drafted: two skills lesson-only in the final; drawing-read angles 37°/53°; lesson-kit/triangles.js proposed, with sqrtExact moved into the kit)".
- **Not already built:** no implementation report existed for this slug.
- **The spec was read in full:** yes.

## 2. Spec verification (before coding)

The spec's own script (A10.1) was extracted to the scratchpad and run against the current kit. It was re-run after the build, with the same result:

```
$ node panel-point-keys.mjs
MODEL: span 64 panels 8 × 8 depth 6 diagonal 10 | rail 9/2 ft, post above rail 3/2 k = 1/4
  half-panel angles (drawing): 90 53 37 (exact 53.13 36.87) | shallow Warren 37 37 106
  45° panel diagonal 8√2 ≈ 11.31 | Warren height 4√3 ≈ 6.93 | outrigger brace 3√2 ≈ 4.24
  1:16 model: panel 6 in, depth 9/2 in, diagonal 15/2 in
  9.8² = 2401/25 | 10.4² = 2704/25

LESSON ITEMS:
   tc-sides-pratt         scalene
   … (all 78 lesson items with their traps, matching A10) …
   kc-tr-3                5√3 ≈ 8.66                                   short-for-long=5

FINAL ROUNDS:
Round A: truss 12 × 5 ft panels, diagonal 13, span 96 ft (timber sawn 50–100)
Round B: truss 15 × 8 ft panels, diagonal 17, span 120 ft (steel 50–240)
Round C: truss 12 × 9 ft panels, diagonal 15, span 96 ft (timber sawn 50–100)
Round D: truss 10 × 7.5 ft panels, diagonal 25/2, span 80 ft (timber sawn 50–100)
     … (12 items per round with traps, matching A9/A10) …

Practice combinations checked: 414

Checks: all passed
exit 0
```

`scripts/test-panel-point.mjs` recomputes every value below independently, with the kit's `frac.js` and the new `triangles.js`, and compares each with the spec's number written out as a literal.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Span, panels, depth, diagonal | 64 ft, 8 × 8, 6, 10 | same | `hypotenuse(8, 6)` | ✓ |
| Railing above deck; post above rail; k | 9/2 ft; 3/2; 1/4 | same | `frac.js` | ✓ |
| Railing cut R0R1; railing to diagonal | 2; 5/2 | 2; 5/2 | k × 8, k × 10 | ✓ |
| Drawing readings ∠L1, ∠U0; exterior at L1 | 37, 53; 143 | 37, 53 (exact 36.87, 53.13); 143 | test (DRAWN vs exact) | ✓ |
| 45° diagonal; Warren height; outrigger brace | 8√2 ≈ 11.31; 4√3 ≈ 6.93; 3√2 ≈ 4.24 | same | `special45`, `special3060`, `surdText` | ✓ |
| 1:16 model panel, depth, diagonal | 6, 9/2, 15/2 in | same | real × 12 ÷ 16 | ✓ |
| Deck-box floor and space diagonals | 4√5 ≈ 8.94; 2√29 ≈ 10.77 | same | `spaceDiagonal(8, 4, 6)` | ✓ |
| Tree by shadows | 33 ft | 33 | 6/8 = H/44 | ✓ |
| Lesson answers (78 items) | A10 table | all match | test KEY literals | ✓ |
| Misconception codes | 56 (A8) | 56, each used and named | test | ✓ |
| Final rounds A–D (12 items each) | A9/A10 tables | all match | test RV tables | ✓ |
| Practice combinations | clean | 414 by the spec script; 400 sheets × 6 lessons and 1,000 sheets per generator by the test | both | ✓ |

**Corrections:** none. No number in the spec was wrong, and no question or answer was changed.

## 3. What was built

A six-lesson lab on the kit's mission shell. The student joins the fictional Fernback Trail Crew and lays out one side truss of the Fernback Creek bridge.

| Lesson | Route | Interactive | Badge |
|---|---|---|---|
| The Cut List | `#classify` | triangle builder | Cut List Checker |
| Reading the Angles | `#angles` | angle reader | Angle Reader |
| Matching Panels | `#congruence` | panel matcher | Panel Matcher |
| The Scale Model | `#similar` | scale bench and shadows | Scale Modeler |
| Sizing the Diagonals | `#pythagoras` | squaring tape and deck box | Diagonal Sizer |
| Special Panels | `#special` | layout switcher | Special Panel Pro |

- **The final:** the Truss Layout Certification. 12 items, 2 per lesson, in four rounds; it passes at 10 of 12 on the first try.
- **The extension:** the printable Fernback Creek bridge layout sheet, built from saved answers.
- **Shared components:** workbench, predictions, written response (`tg-why`), tutor panel and report.

`docs/PANEL-POINT.md` has the full experience.

**Decisions within the spec's latitude**
- **Ids and classes:** the lab id is `panel-point`, the root class `.panel` and the event prefix `panelpoint`. Question ids are `panel-point:<kind>`, 104 kinds, all lowercase.
- **Next step:** the default exit is `classes/geometry/triangle-classification/`, and the next-unit line names "Quadrilaterals and Polygons".
- **The kit module** was planned in the spec (B3) and built as `lesson-kit/triangles.js`:
  - it is exact and has no eval
  - it names no lab
  - `sqrtExact` and `surdText` moved in from the Enduro Route lab, whose `rational.js` re-exports them
- **`validate.js` reads roots and feet/inches,** so typed answers like `8√2`, `√80`, `12/√2` and `10 ft` are accepted.

### Deviations and notes (for the review)

1. **Drawing readings are data, not computed.** The first draft of `model.js` derived the drawn angles 37°/53° with `atan2`, which breaks B8 (no trigonometry in the logic). It now exports `DRAWN = { L1: 37, U0: 53, shallowBase: 37 }` as given data, like a protractor reading. The tests check that each one rounds the exact angle, and check-site forbids trig in the model, questions and sheet. The rendering code still uses floating-point trig to place lines and arcs, which B8 allows.
2. **Two practice traps are dropped when they would equal the answer.**
   - In `anglePractice`, when the two known angles sum to 90, "sum-not-third" and "interior-for-exterior" both equal the right answer.
   - In the isosceles sheet, "apex-copy" equals the answer when the apex is 60° or 90°.
   - On those sheets the trap is left off, so no trap ever equals the answer, and the answers are unchanged. A10's ranges allow these sheets, so this is a gap in the spec's ranges, not a number error. The review may want the ranges tightened instead.
3. **`said` (screen-reader text) works on options only.** ask.js applies `said` to choice and tick-all options but not to prompts. Where B7 asks for spoken symbols, the options carry `said`, for example in tg-prove-facts, ts-aa and ts-sss-check. The prompts' △/∠ text relies on the screen reader's own symbol names.
4. **Touch targets are fixed in this lab's CSS only.** The shell's top-bar links (`.ls-back`, `.ls-skip`) and the shared tutor checkbox (`.dl-check`) are under 44 px in every lab. Panel Point enlarges them in its own scoped CSS (`.panel …`), and the kit is unchanged. A kit-wide fix is the owner's call.
5. **Generated teacher-curriculum pages.** `build-teacher-curriculum.mjs` was re-run so the teacher lessons for the six topics launch Panel Point. That changed 7 `teacher-curriculum/geometry/` pages and the git-ignored `private-content/build/teacher-lessons.json`, which needs `lessons-upload` (§7).
6. **Visual fixes from the screenshots:**
   - The creek line crossed the truss's L labels, so it was moved down.
   - The matcher drew the shared corners' labels twice ("U0U0"); they're now drawn once.
   - The end panel's "10" sat on the diagonal; it's now offset.
   - The shadow figure clipped "post 6 ft" and the shadow lengths, and the layout switcher clipped "6.93 ft"; both canvases are wider now.
   - Every check was re-run afterwards (§5).

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/panel-point/index.html` | new | the lab page: progress tracking, kit, shell and shared styles, then the lab |
| `learning-lab/panel-point/main.js` | new | the only file that talks to the site (progress, auth, exit link) |
| `learning-lab/panel-point/panel-point.js` | new | the LAB config, six lesson pages, figure map, final, extension, report |
| `learning-lab/panel-point/logic/model.js` | new | the bridge model, drawing readings, rounds, generators' data, notes, references |
| `learning-lab/panel-point/logic/questions.js` | new | 78 lesson questions, 6 practice generators, the final, 56 misconception codes, skills map |
| `learning-lab/panel-point/logic/workbench.js` | new | the 19 workbench cards (Simple / Advanced) |
| `learning-lab/panel-point/components/labs.js` | new | the drawings (each with a description or table) and the six interactives |
| `learning-lab/panel-point/components/sheet.js` | new | the opening art and the printable layout sheet |
| `learning-lab/panel-point/styles/panel-point.css` | new | styles scoped under `.panel`, including the symbol font and touch targets |
| `learning-lab/lesson-kit/triangles.js` | new | the kit's exact triangle engine (B3) |
| `learning-lab/lesson-kit/validate.js` | modified | `parseNumber` reads square roots and ft/feet/foot/in/inches |
| `learning-lab/enduro-route-lab/logic/rational.js` | modified | `sqrtExact` and `surdText` now come from the kit (re-exported) |
| `content/classes/activities.mjs` | modified | the `panel-point` activity, its six stages and its skills map |
| `supabase/rewards.sql` | modified | the `panel-point` activity row and the `panel-point.final` assessment |
| `scripts/check-site.mjs` | modified | the LABS entry, disclaimers and placement, topic links, Ski "Also in", no-trig, triangles.js and Enduro re-export checks, kit-coupling words |
| `scripts/test-panel-point.mjs` | new | the lab's 53 unit checks |
| `curriculum/mtb-research/used-concepts.md` | modified | the "Trail bridges" row |
| `docs/PANEL-POINT.md` | new | the build write-up |
| `lesson-specifications/reports/geometry-u3-triangles-implementation.md` | new | this report |

**Generated:**
- **`node scripts/build-classes.mjs`:**
  - `classes/geometry/` index and topic pages: triangle-classification, triangle-angle-relationships, triangle-congruence, similar-triangles, pythagorean-theorem, special-right-triangles, plus the "nearby topics" line on congruence-statements and properties-of-quadrilaterals
  - `ski/classes/geometry/` index and the six topic pages
  - `classes/index.html`, `index.html` (the Geometry activity count, 2 → 3), `supabase/curriculum.sql`
- **`node scripts/build-catalog.mjs`:** `supabase/catalog.sql`
- **`node scripts/build-teacher-curriculum.mjs`:** 7 `teacher-curriculum/geometry/` pages, and the git-ignored `private-content/build/teacher-lessons.json`
- **`node scripts/build-knowledge-base.mjs`:**
  - `curriculum/course-map/geometry.md` (Unit 3: Panel Point)
  - `curriculum/lesson-library/index.md`
  - `curriculum/mtb-research/sources.md`
  - `curriculum/standards/index.md`

**Not part of this build:** some uncommitted changes in the working tree come from the Drawing Board session:
- the Gate C note in `lesson-specifications/reports/geometry-u1-foundations-of-geometry-review.md`
- the approved spec file `lesson-specifications/approved/geometry/geometry-u3-triangles.md`, from Gate B

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-panel-point.mjs` | `53/53 checks passed.` |
| Site checks | `node scripts/check-site.mjs` | `505/505 checks passed.` (Panel Point lines below) |
| Spec key script | `node panel-point-keys.mjs` (A10.1) | `Practice combinations checked: 414` / `Checks: all passed`, exit 0 |
| Offline unit suites | the 27 `scripts/test-*.mjs` other than the seven live-Supabase suites | all pass (below) |
| Browser run-through | `node pp-e2e.mjs http://127.0.0.1:8765 …` (puppeteer-core with local Chrome, in the scratchpad) | `69 ok, 0 failed` (below) |
| Screenshots reviewed | full pages for each lesson, the final, the sheet and 390 px width, plus close-ups of all six interactives, the truss, end panel, outrigger, railing and AA figures, and a zoomed glyph line at 3× | reviewed; six visual defects found and fixed (§3 note 6), then every check re-run |

**check-site, Panel Point lines:**

```
PASS  Panel Point styles are all scoped under .panel, braces balanced
PASS  Panel Point module doesn’t depend on the site (only its page connects it)
PASS  Panel Point page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Panel Point runs on the shared mission shell
PASS  Panel Point practice sets are wired the way the shell expects
PASS  Panel Point never builds HTML from strings
PASS  Panel Point question kinds are registered in supabase/curriculum.sql (104)  (lab: 104 | sql: 104)
PASS  Panel Point is linked from its home topic and a related one
PASS  Panel Point earns lab XP on certification, and its final counts as an assessment
PASS  Panel Point carries its four disclaimers word for word (fiction and Forest Service figures, not bridge guidance, geometry only, no affiliation)
PASS  Panel Point shows the disclaimers where the spec says: all four on the opening and the layout sheet, string 2 beside the panel matcher and the squaring tape, string 3 in Lessons 1 and 3
PASS  Each Geometry Unit 3 topic page opens Panel Point at its own lesson, listed first
PASS  Panel Point is under “Also in Mountain Biking” on the six Ski Geometry Unit 3 topic pages, opening the same lesson
PASS  Panel Point never computes an angle from sides or a length from an angle outside the drawings (no trigonometry in its logic or sheet), and its drawing readings are given data
PASS  Triangle facts live in the kit (lesson-kit/triangles.js), exact and with no eval; Panel Point uses them and the Enduro Route lab imports sqrtExact from there
…
505/505 checks passed.
```

**Offline suites** (the live-Supabase suites were not run: test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards, test-teacher-curriculum):

```
test-berm-lab: 67/67 passed
test-bike-park-blueprint-lab: 66/66 checks passed.
test-carve-lab: 83/83 passed
test-drawing-board: 51/51 checks passed.
test-dream-line-goes-pro: 64/64 checks passed.
test-dream-line-project: 64/64 checks passed.
test-enduro-route-lab: 71/71 checks passed.
test-frame-the-line: 59/59 checks passed.
test-intro-to-physics: 80/80 passed
test-jump-lab: 42/42 passed
test-lift-line: 54/54 checks passed.
test-map-the-line: 44/44 checks passed.
test-newtons-laws: 92/92 passed
test-panel-point: 53/53 checks passed.
test-project-evolve: 46/46 checks passed.
test-pump-track-architect: 36/36 checks passed.
test-pump-track-lab: 48/48 checks passed.
test-race-day-workshop: 92/92 checks passed.
test-race-intelligence-lab: 54/54 checks passed.
test-ride-systems-lab: 70/70 checks passed.
test-slope-lab: 161/161 passed
test-split-report: 42/42 checks passed.
test-sports: 53 passed, 0 failed
test-suspension-systems-lab: 48/48 checks passed.
test-trail-dynamics-lab: 49/49 checks passed.
test-uplift: 54/54 checks passed.
test-wrap-lab: 43/43 checks passed.
```

**Browser run-through** (served locally with `python3 -m http.server`, signed out):

```
ok   opening shows all four disclaimers
ok   opening has no NaN/undefined/null text
ok   trap 143 for ta-sum-pratt names the mistake (that angle is outside)  (180 − 37 is the angle outside. Subtract both angles. …)
ok   53 accepted  (Right.)
ok   trap 16 for tr-45-diag: multiply by √2, not 2  (Multiply by √2, not by 2. …)
ok   the exact form 8√2 is accepted as typed  (Right.)
ok   #classify: answered 16 questions through the page (2 wrong first)
ok   #classify: nothing left unanswered  (0)
ok   #classify: mission complete message  (Mission 1 complete.)
ok   #classify: no NaN/undefined/null text
ok   #angles: answered 16 questions through the page (2 wrong first)
ok   #angles: nothing left unanswered  (0)
ok   #angles: mission complete message  (Mission 2 complete.)
ok   #angles: no NaN/undefined/null text
ok   #congruence: answered 16 questions through the page (2 wrong first)
ok   #congruence: nothing left unanswered  (0)
ok   #congruence: mission complete message  (Mission 3 complete.)
ok   #congruence: no NaN/undefined/null text
ok   #similar: answered 15 questions through the page (2 wrong first)
ok   #similar: nothing left unanswered  (0)
ok   #similar: mission complete message  (Mission 4 complete.)
ok   #similar: no NaN/undefined/null text
ok   #pythagoras: answered 15 questions through the page (2 wrong first)
ok   #pythagoras: nothing left unanswered  (0)
ok   #pythagoras: mission complete message  (Mission 5 complete.)
ok   #pythagoras: no NaN/undefined/null text
ok   #special: answered 14 questions through the page (2 wrong first)
ok   #special: nothing left unanswered  (0)
ok   #special: mission complete message  (Mission 6 complete.)
ok   #special: no NaN/undefined/null text
ok   board shows 6 of 6 missions  (6/6 missions)
ok   after a reload the board still shows 6 of 6
ok   round 1 at 9 of 12 first try does not certify  (right 9/12, certified null)
ok   a failed round offers a new round
ok   round 2 at 10 of 12 first try certifies (saved state; page says Truss Layout Certified)
ok   layout sheet renders from saved work (diagonal 10, ∠U0 53, railing 2) with all 4 disclaimers
ok   report renders with the seven slip groups and the written answer block
ok   triangle builder: member slider moves by keyboard and the verdict updates  (4 | 4, 8 and 10 ft / yes: 4 + 8 = 12 > 10 / scalene / obtuse)
ok   angle reader: arrow key moves the marker to the exterior angle  (exterior = 90 + 37 = 127° and 180 − 53 = 127°)
ok   panel matcher: arrow keys lean the panel, D adds the diagonal and it goes rigid
ok   panel matcher: three sides → SSS; one side left → not enough
ok   panel matcher: string 2 sits beside it
ok   squaring tape: the 6-8-9.8 preset reads too tight (96.04 < 100)  (… √(8² + 4²) = 4√5 ≈ 8.94 ft / √(80 + 6²) = 2√29 ≈ …)
ok   layout switcher: Warren panel shows 4√3 ≈ 6.93 ft deep  (Warren panel / 4√3 ≈ 6.93 ft / 8 ft / 60°)
ok   sliders are at least 44 px tall  (99)
ok   no sideways scroll at 390 px on #board  (390 vs 390)
ok   touch targets ≥ 44 px at 390 px on #board
… (the same two checks pass for #classify, #angles, #congruence, #similar, #pythagoras, #special, #final, #extension and #report)
ok   reduced motion: nothing animating after moving the slider  (0)
ok   every input and select in the lab has a label  (0)
ok   every drawing (svg role=img) is labelled  (0)
ok   no console errors besides the git-ignored supabase-config.js 404

69 ok, 0 failed
```

**Glyph check (B7):** a 40 px line, "∠U0 ≅ △L1U1U0 ~ √80 = 4√5 ≈ 8.94 C′", was screenshotted at 3× inside `.panel`. Its computed font is `"Panel Symbols", "Public Sans", …`. Every symbol renders as a clean glyph with no boxes or fallback gaps, and a real prompt containing ≅ renders the same way.

## 6. Incomplete or not verified

- **Signed in:** the run-through was done signed out (local progress). Saving to Supabase, XP and the final's assessment row weren't exercised, because the live-Supabase suites aren't run without the owner's say-so. check-site covers the wiring statically.
- **Screen readers:** no screen reader was used. Labels, `aria-label`s, descriptions and `said` were checked structurally, not by listening.
- **Browsers:** only Chrome on macOS was tested (desktop and 390 px emulation). The symbol font relies on a system math font (STIX Two Math, Cambria Math, Apple Symbols, Segoe UI Symbol or DejaVu Sans), so Windows, Android and iOS weren't seen.
- **Print:** the layout sheet's print styles exist but weren't printed to paper or PDF.
- **Spec questions** from §3 for the review: the practice-range gap (note 2) and `said` on prompts (note 3).

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:**
   - `supabase/curriculum.sql`: the 104 Panel Point question kinds
   - `supabase/catalog.sql`: the resource row
   - `supabase/rewards.sql`: the activity and the `panel-point.final` assessment
2. **Upload the teacher lessons:** run `node scripts/admin.mjs lessons-upload`, since the Geometry Unit 3 teacher lessons now link to Panel Point.
3. **Sign off the kit changes:**
   - `lesson-kit/triangles.js`
   - the move of `sqrtExact`/`surdText` into it
   - `validate.js` reading roots and ft/in
   **Signed off 2026-12-03:** the owner approved the kit changes in chat: "I sign off triangles.js and validate.js changes".
4. **Decide** whether the 44 px top-bar and tutor-checkbox fix should go into the kit for every lab (note 4).
5. **Commit** when you're ready (nothing is staged or committed). Leave out `private-content/`.
6. **Next step:** `review-mathlete-lesson geometry-u3-triangles` (Gate C).

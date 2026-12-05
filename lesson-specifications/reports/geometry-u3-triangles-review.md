---
slug: geometry-u3-triangles
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u3-triangles-implementation.md
reviewed_on: 2026-12-03
fixes_applied: 2026-12-04
signed_off_by: owner
signed_off_on: 2026-12-04
---

# Review: Panel Point: Lay Out a Trail Bridge

**Spec:** `lesson-specifications/approved/geometry/geometry-u3-triangles.md` · **Lab:** `learning-lab/panel-point/` · **Rubric:** `curriculum/review-rubric.md`

**Gate check:** `reports/geometry-u3-triangles-implementation.md` exists with `status: complete`. No earlier review exists.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | NEEDS REVISION | An independent audit recomputed all 78 lesson answers, 6,000 practice sheets and the four final rounds: no wrong answer. Two problems in student-facing text, both from the spec: `tg-ssa`'s numbers can't make two triangles (F1), and the Lesson 1 hook counts 32 members where the truss has 33 (F2). |
| 2 | Answer keys and checking | PASS | 159,565 audit checks through the kit's own checkers, 0 failed: each answer accepted to 2 dp and in its exact forms (`4√5`, `12/√2`, `9/2`); every trap returns its A8 code; random wrong values rejected; every choice has exactly one right option; every tick-all set is exact. ask.js holds the solution back until two tries. |
| 3 | Instructional quality | PASS | All six lessons follow A6: hook, objectives, workbench, prediction, worked example, interactive, guided practice, a three-question check, 24 practice sheets and a badge. Feedback names the misconception. The final covers all six lessons (16 of 18 skills, as the spec decided), pass mark 10/12. |
| 4 | Sport authenticity and honesty | PASS | F1–F6 re-read on the live Forest Service pages (2026-12-03), F7 and the standards fetched: every quote matches. The four disclaimers are where B6 puts them. No real bridge, brand or design advice. Two small wording nits (F5, F6). |
| 5 | Curriculum alignment | PASS | `questionKinds()`: 104 kinds covering all 18 skills, matching curriculum.sql (check-site). The six MTB topic pages open their own lessons, and Ski lists it under "Also in". The course map shows Unit 3 covered for MTB. |
| 6 | Functionality | PASS | test-panel-point 53/53, check-site 505/505, all 27 offline suites pass. Browser run-through 69/69: reload, the final failing at 9 and certifying at 10, sheet, report, no console errors. |
| 7 | Accessibility | NEEDS REVISION | Keyboard, labels, reduced motion, 390 px and 44 px targets all pass. But B5's spoken names for △ ≅ ∠ are missing from question prompts, worked-example text and the workbench: only tick-box options carry `said` (F3). |
| 8 | Student experience | PASS | The story holds from cut list to layout sheet, and the sheet is built from the student's own answers. Tone is encouraging. Phone layout is readable. |

**Overall verdict: NEEDS REVISION.** No category fails. Categories 1 and 7 need revision.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 1 Math | `logic/questions.js:253` (`tg-ssa`); spec A7 `tg-ssa` | The solution says SSA "can make two different triangles", but with these numbers it can't. | Sides 10 and 6, with a 37° angle not between them. Opposite the 6 ft side: 10·sin 37° ≈ 6.02 > 6, so **no** triangle exists, and at the true 36.87° there's exactly **one** (the panel's own right triangle, really HL). Opposite the 10 ft side there's one triangle. A student who checks finds the claim false for this question. | **Spec change (author):** use an angle that really gives two triangles, e.g. 30° (10·sin 30° = 5 < 6 < 10). Or keep the numbers and reword the solution so it doesn't say "two triangles". |
| F2 | important | 1 Math | Lesson 1 hook: `panel-point.js:69` and `:198`; spec A6 L1 hook | "The crew's cut list has 32 members." The truss drawn has 16 chord segments, 9 posts and 8 diagonals: **33**. | Counting the members in the Lesson 1 drawing gives 33, not 32. | **Spec change:** say 33, or drop the count. The lab takes the number from the spec's text. |
| F3 | important | 7 Access. | 10 prompts with △, 3 with ∠, 2 with ≅ (`tc-sides-pratt`, `ta-sum-pratt`, `tg-prove-facts`, `tg-use-angle`, `ts-aa`, …); the worked-example titles; the workbench cards | B5 asks for spoken names ("triangle U0 L0 L1", "is congruent to", "is similar to", "angle"). ask.js supports `said` only on options, so prompts and page text go out raw. | Unicode names these symbols "white up-pointing triangle", "approximately equal to" (≅) and "tilde". So "△U0L0L1 ≅ △L1U1U0" may be read with the wrong meaning; exact wording varies by screen reader (not tested). | **Kit (owner sign-off):** let ask.js take a spoken version of the prompt, the same way options take `said`, or add a kit text helper that wraps △ ≅ ∠ ~ √ in screen-reader-only words. Use the lab's `sym()` for page text. |
| F4 | nit | 1 / 3 | `anglePractice`, `questions.js:225-228`; spec A6 L2 ranges | When a + b = 90, or the apex is 60° or 90°, a spec trap equals the answer and is dropped. The implementation report says so. | 76 of 1,000 angle sheets lose a trap. The answers stay right, but those sheets give generic feedback for that mistake. | **Spec:** narrow the ranges (b ≠ 90 − a; apex ≠ 60, 90), or accept as is. |
| F5 | nit | 4 | Outrigger caption, `components/labs.js:145` | "F4 calls for them at every panel point on longer side-truss bridges": F4 says this of **FRP (fiberglass)** side-truss bridges of 30 ft or more. | The caption reads as a general rule for every side truss. | "…on fiberglass side-truss bridges of 30 ft or more". |
| F6 | nit | 4 | `FOREST_FACTS`, `logic/model.js:166` | "A mountain-bike trail bridge gets … a 54 in railing" leaves out F6's note that 54 in is "the minimum if railing is required". | It reads as though every MTB bridge has a 54 in railing. | Add "(the minimum, where a railing is required)". The spec's A4 already says it. |
| F7 | nit | 6 | Layout sheet §5, `components/sheet.js` | The sheet echoes exactly what the student typed. | In the run-through, a full-precision answer printed as "6.928203230275509 ft deep". A student typing many decimals would see the same. | Show the student's answer to 2 dp when it's a plain decimal (exact forms as typed). |
| F8 | nit | 3 | Spec A3 vs build | A3 promises a "flip animation of the mirror panel" (Lesson 3) and Workbench recaps "with a link to Drawing Board". Neither was built: the mirror pair is drawn, and the Unit 1 recaps are text without a link. | — | Add a Drawing Board link to the Unit 1 recap cards. Show the flip as a stepped redraw (reduced motion). Or drop both from A3. |
| F9 | nit | code | `tc-both`, `questions.js:144` | Classifies "8, 8 and about 11.31" with `bySides(8, 8, 9)`, using 9 as a stand-in for 8√2. | The result (isosceles) is right, but the code doesn't model the stated triangle. | Use `bySides(8, 8, D45.value)`. |

## Spec vs build

| Spec section | Built | Deviation (approved?) |
|---|---|---|
| A1 metadata, role, levels | as specified | — |
| A2 objectives (18 skills) | all 18 tracked; the page objectives are student wording | — |
| A3 prerequisites | recaps are in the workbench (linear pair, alternate and corresponding angles, simplifying √n) | no Drawing Board link, no flip animation (F8, not approved) |
| A4 context, disclaimers | as specified; facts F1–F7 verified | F5, F6 wording nits |
| A5 model | exact; drawing readings `DRAWN` 37/53 as given data | reported in the implementation report; consistent with B8 and the spec's own authoring decision |
| A6 lessons 1–6 | every step present; interactives as in B3 | L2's "radio group" is built as segmented buttons (fine) |
| A7 question bank (78 items) | every id, answer, trap and hint matches | spoken names on options only (F3) |
| A8 misconceptions (56) | every code used and named | — |
| A9 final, mastery, sheet | 12 items, rounds A–D, 10/12 first try, 16/18 skills; sheet from saved answers with disclaimers 1–4 | — |
| A10 keys | recomputed independently: all match | spec content issues F1, F2 |
| B1 placement | six topic pages first, Ski "Also in", `?from=` back links, default exit | — |
| B2 reuse, kit | `triangles.js` and the `sqrtExact` move (signed off by the owner 2026-12-03); validate.js roots and ft/in (signed off) | — |
| B3 interactives | all six, keyboard-operable, computed from the model | — |
| B4 progress, XP, report | 104 kinds, rewards rows, seven slip groups, written answer | — |
| B5 visuals, accessibility | original SVG, marks with words, descriptions and tables, symbol font | prompt notation without spoken names (F3, not approved) |
| B6 disclaimers | enforced word for word by check-site, at every required place | — |
| B7 acceptance | 1–12 met, except B7.8's spirit for notation (F3) | — |
| B8 non-goals | no trigonometry in the logic (check-site), no loads, no real bridge | — |

Deviations listed in the implementation report:
- **`DRAWN` as data:** fine.
- **Dropped traps:** F4.
- **`said` on options only:** F3.
- **Lab-scoped 44 px CSS:** fine. A kit-wide fix is still the owner's decision.
- **Teacher-curriculum rebuild:** fine.

## Evidence log

**Independent audit:** `pp-audit.mjs` in the session scratchpad, written for this review and not shared with the lab's tests. It recomputes expected values from plain arithmetic, then runs every question through the kit's `checkNumber` / `checkFields` / `checkChoice` / `checkMulti`.

```
$ node pp-audit.mjs /Users/…/MathleteMTB-Site
NOTES:
angle sheets with a dropped trap: 76 of 1000
cut-list triangles seen: 12 of 12; apex values seen: 71 of 71
final skills: 16 of 18; missing: prove-congruent,similarity-criteria
question kinds: 104
tg-ssa: with the 37° angle opposite the 6 ft side, the height is 10·sin37° = 6.018 (> 6: no triangle at 37°; exactly 6 at the true 36.87°: one right triangle). With it opposite the 10 ft side, 10 > 6 gives one triangle. So these numbers never make two triangles.

sheets: 1000 per lesson × 6; checks: 159565 passed, 0 failed
```

What the audit covered:
- the 78 lesson items against A7/A10
- every practice sheet's answer recomputed from its own sheet data, plus the spec's ranges:
  - L1: the 12-triangle list, pairs 3–15 ft, offcuts 2–15 ft
  - L2: angles in steps of 5°, an even apex from 20° to 160°
  - L4: answers in quarter inches, shadows 2–8 times as long
  - L5: triples × 1–3, measured 1 ft off
  - L6: legs from 2 to 12 ft
- rounds A–D against A10's final table
- each round's span inside F3's ranges
- final choice items' right-answer position varies across rounds
- the 18 skills tracked

**Member count (F2):**

```
$ node -e "…trussPoints(), diagonals()…"
points 18 diagonals 8 chords 16 posts 9 total 33
```

**Lab tests, site checks, offline suites** (re-run by the reviewer):

```
node scripts/test-panel-point.mjs      → 53/53 checks passed.
node scripts/check-site.mjs            → 505/505 checks passed.
offline suites (27, live-Supabase ones skipped): berm 67/67; bike-park-blueprint 66/66; carve 83/83;
drawing-board 51/51; dream-line-goes-pro 64/64; dream-line-project 64/64; enduro-route 71/71;
frame-the-line 59/59; intro-to-physics 80/80; jump-lab 42/42; lift-line 54/54; map-the-line 44/44;
newtons-laws 92/92; panel-point 53/53; project-evolve 46/46; pump-track-architect 36/36; pump-track 48/48;
race-day-workshop 92/92; race-intelligence 54/54; ride-systems 70/70; slope-lab 161/161; split-report 42/42;
sports 53 passed, 0 failed; suspension-systems 48/48; trail-dynamics 49/49; uplift 54/54; wrap-lab 43/43
```

**Topic links** (grep of the built pages): each of the six `classes/geometry/<topic>/` and `ski/classes/geometry/<topic>/` pages links to `learning-lab/panel-point/?from=…#<route>`, with the right route: classify, angles, congruence, similar, pythagoras, special.

**Browser run-through** (headless Chrome, puppeteer-core, local server, signed out). Re-run by the reviewer: `69 ok, 0 failed`. It covered:
- every mission, with two wrong answers first, through the page
- the board after a reload
- the final not certifying at 9/12 and certifying at 10/12
- the sheet and the report
- keyboard on all six interactives
- 390 px with no sideways scroll and touch targets ≥ 44 px on every route
- reduced motion
- labelled inputs and drawings
- no console errors

**Screenshots looked at:**
- the 390 px report
- the full layout sheet
- the implementation's close-ups after its fixes: builder, gap, reader, matcher, bench, tape, layouts, railing, outrigger, end panel, the truss, and the 3× glyph line

Every one renders cleanly. The sheet shows F7.

**Sources** (fetched 2026-12-03):
- **Forest Service pages, read directly:** F1 "intended to help land managers and engineers select trail bridge types…"; F2 "supported by two or more longitudinal trusses"; F3 "supported by two longitudinal trusses", "Timber—Sawn Typical span 50 to 100 feet", "Steel Typical span 50 to 240 feet"; F4 "Bottom chords, posts, diagonals, and the top chords are added in sequence…", "30 feet or more, side-truss FRP bridges should have outriggers at all panel points"; F5 "two basic types of FRP pedestrian bridges are the deck-truss and side-truss (pony-truss)"; F6 "Mountain Bike 4 feet … 54 inches", "minimum if railing is required".
- **F7 (BLS) and the Common Core pages,** through the page-fetch tool: both careers quotes match; HSG-CO.B.7, B.8, C.10; HSG-SRT.A.2, A.3, B.5, C.6, C.8; 8.G.A.5, B.6, B.7; 7.G.A.1, A.2 all exist and say what A2 cites them for.

## Not verified

- **Screen readers:** no real screen reader was used, so how each one reads △ ≅ ~ (F3) is inferred from the Unicode names.
- **Signed in:** saving to Supabase, XP and the `panel-point.final` row weren't exercised, because the live-Supabase suites aren't run without the owner's say-so. check-site checks the wiring statically.
- **Browsers:** only Chrome on macOS; the symbol font on Windows, Android and iOS wasn't seen.
- **Print:** the sheet wasn't printed.
- **Pacing:** the stated 30 minutes per lesson wasn't timed with a student.

## Changes made during review

None.

## Fixes applied (2026-12-04)

**Approval:** the owner, in chat: "I approve all the fixes, and I sign off the kit change". The spec fixes (F1, F2, F4, and F8's A3 wording) were made in the approved spec, which now has `revised_on: 2026-12-04` and a `revision_note`. Then the lab was changed to match.

| # | Fix | Where |
|---|---|---|
| F1 | `tg-ssa` now uses a **30°** angle at one end of the 10 ft diagonal, opposite the 6 ft side. The height is 10 × ½ = 5 ft, the 30-60-90 rule from Lesson 6, so no trigonometry. A 6 ft side is between 5 and 10 ft, so it meets the angle's other arm twice: two triangles, with third sides of about 5.34 ft and 11.98 ft (law of cosines, checked by the reviewer in Node). The solution explains this instead of claiming it. | spec A7; `questions.js` `SSA`, `tg-ssa` |
| F2 | The hook says **33 members**, computed by `memberCount()` in the model: 16 chord segments, 9 posts and 8 diagonals. | spec A6 L1; `model.js`, `panel-point.js` (both places) |
| F3 | **Kit (signed off):** `triangles.js` `speakNotation`, and ask.js `q.speak`, applied to the prompt, options without `said`, hints, feedback and solution. Every Panel Point question carries it. The lab's worked examples, workbench cards, tiles, tables, notes, layout sheet and drawing `aria-label`s go through `voice()` / `speakNotation`. | `lesson-kit/triangles.js`, `lesson-kit/ask.js`; `questions.js` `arrange`; `labs.js`, `sheet.js`, `panel-point.js`; spec B5 |
| F4 | Angle sheets: b ≠ 90 − a, and the apex is never 60° or 90°. Every sheet keeps all four traps, and the guards that dropped them are gone. | spec A6 L2 item 9; `model.js` `angleSheet`, `questions.js` `anglePractice` |
| F5 | Outrigger caption: "…on fiberglass side-truss bridges of 30 ft or more". | `labs.js` |
| F6 | `FOREST_FACTS`: "…and, where a railing is required, a railing at least 54 in high…". | `model.js` |
| F7 | The layout sheet shows a long typed decimal to the hundredth ("≈ 6.93"); exact forms and short decimals show as typed. | `sheet.js` `tidy` |
| F8 | The mirror pair in the panel matcher has a **"Flip the right panel over" → "Slide it onto the left panel" → "Put it back"** button. Each step is a redraw with no motion, described in the drawing's label and a live region. The angle-sum, exterior-angle and similar-triangles workbench cards link to Drawing Board (`#parallel`, `#angles`). | `labs.js` `FLIP`, `panel-point.js` `RECAP`; spec A3 |
| F9 | `tc-both` classifies from the squares 64, 64, 128 (`SHAPES.half45.sq`), not 8, 8, 9. | `questions.js` |

**Checks re-run after the fixes:**

```
node <spec A10.1 script, extracted>      → Practice combinations checked: 414 … Checks: all passed
                                            (now also: tg-ssa 5 < 6 < 10; 16 + 9 + 8 = 33)
node scripts/test-panel-point.mjs        → 63/63 checks passed.   (10 new checks, one per fix and two for F3)
node scripts/check-site.mjs              → 505/505 checks passed.
offline suites (27, live-Supabase ones skipped), all passing:
  berm 67/67; bike-park-blueprint 66/66; carve 83/83; drawing-board 51/51; dream-line-goes-pro 64/64;
  dream-line-project 64/64; enduro-route 71/71; frame-the-line 59/59; intro-to-physics 80/80; jump-lab 42/42;
  lift-line 54/54; map-the-line 44/44; newtons-laws 92/92; panel-point 63/63; project-evolve 46/46;
  pump-track-architect 36/36; pump-track 48/48; race-day-workshop 92/92; race-intelligence 54/54;
  ride-systems 70/70; slope-lab 161/161; split-report 42/42; sports 53 passed, 0 failed;
  suspension-systems 48/48; trail-dynamics 49/49; uplift 54/54; wrap-lab 43/43
reviewer's independent audit (pp-audit.mjs) → angle sheets with a dropped trap: 0 of 1000;
                                            checks: 159961 passed, 0 failed
browser run-through (pp-e2e.mjs)         → 69 ok, 0 failed
browser checks for the fixes (pp-fix-e2e.mjs) → 17 ok, 0 failed:
  hook says 33; "triangle U0 L0 L1" spoken in a worked-example title; workbench "angle A + angle B + angle C";
  a ∠ prompt shows the symbols hidden from screen readers and speaks words; "is congruent to" in a ≅ prompt;
  tg-ssa's 30° prompt; the flip's three steps, their descriptions and live region; no flip on other pairs;
  the fiberglass caption; Drawing Board links; the only 404 is the git-ignored js/supabase-config.js
```

The audit's fixed `tg-ssa` note still describes the old 37° numbers; the 30° case was checked separately (above).

**Screenshots looked at:** the matcher's flip, step 1 (reflected) and step 2 (lying on L0–L1–U0). Both render cleanly.

**Still not verified:** a real screen reader (the words are in the DOM and the symbols are `aria-hidden`; how each reader voices them wasn't heard), other browsers, signed-in saving, printing.

**Status:** every finding is fixed.

## Gate C

**Signed off 2026-12-04** by the owner, in chat: "I sign off Panel Point (Gate C)". The same day the teacher-curriculum bundle was rebuilt and uploaded (`node scripts/admin.mjs lessons-upload`: 41 lesson plans uploaded, 0 unchanged).

## Later fix: the printed layout sheet (2026-12-04)

The Wayfinder review (`reports/geometry-u4-quadrilaterals-and-polygons-review.md`) found that Panel Point had the same print bug as Wayfinder:
- The screen theme's light headings and row labels printed near-white on white.
- The layout sheet printed on **3 pages**, though A9 asks for one printable page.

The owner approved the fix in chat: "do 1, 2 and 4 now. I sign off on all of them."

**What changed:**
- **`styles/panel-point.css`:** new print rules.
  - Letter page with 0.45 in margins.
  - All sheet text is forced to black.
  - Type and figures are compacted for print.
  - Sections don't split across pages.
  - The wrapper's screen padding and full-height minimum are removed in print.
  - The notes box gets a plain black rule.
- **`components/sheet.js`:** section 2 gets the class `pp-sheet-side`, so in print its end-panel figure sits beside its table. The header comment now says where the print rules live.
- **The screen view is unchanged.**

**Checks:**

| Check | Result |
|---|---|
| Print PDF, Chrome Letter | `/Count 1` empty and `/Count 1` with an 80-word `tg-why` answer (3 pages each before) |
| Rendered page | Looked at: black, legible, all five sections and the notes on the page |
| `node scripts/test-panel-point.mjs` | `64/64 checks passed.` (one new print check) |
| `node scripts/check-site.mjs` | `521/521 checks passed.` |
| The Panel Point browser run-through | `69 ok, 0 failed` |

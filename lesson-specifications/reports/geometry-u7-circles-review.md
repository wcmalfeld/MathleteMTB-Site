---
slug: geometry-u7-circles
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u7-circles-implementation.md
reviewed_on: 2026-12-06
---

# Review: True Round: The Wheel Bench

> **Renamed 2026-12-06 (owner, at Gate C):** this lab was specified, built and reviewed as **True Round**. It's now **Wheel Bench: Measure Every Circle**, id `wheel-bench`, at `learning-lab/wheel-bench/` (tests `scripts/test-wheel-bench.mjs`, write-up `docs/WHEEL-BENCH.md`). Lesson 5's badge is now **Ledge Line**. The text below keeps the original name; file paths are updated.

**Spec:** `lesson-specifications/approved/geometry/geometry-u7-circles.md` · **Lab:** `learning-lab/wheel-bench/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | My own scripts checked every value against the spec. The 74 lesson items match the A7 table, parsed from the spec text. The 60 final cells match my plain-float recomputation and the A10 table. All 1,200 practice items (120 sheets × 10 kinds) match a recomputation from their own prompt text. The spec's key script passes 459/459. |
| 2 | Answer keys and checking | NEEDS REVISION | Through the kit's checker: every A7 accepted form is accepted, every spec trap returns its named code, random wrong values are rejected, and the 7 choice items have exactly one right option. One weak final item: in round A of `f-cf-roll`, the answer equals a number given in the prompt (finding 1). |
| 3 | Instructional quality | PASS | All five lessons have the full framework sequence: objectives, workbench (concept and plain), predict, worked example, tool, guided questions, knowledge check, practice and badge. Difficulty rises beginner → advanced. Every trap names a misconception from A8. The final covers all five topics, and the pass mark (12/15) is stated. |
| 4 | Sport authenticity and honesty | PASS | Every real-world statement is a quote of F1–F6. All six source pages were opened today and the quotes are present. The five B6 disclaimers are on screen where the spec places them. There's no riding or setup advice. Wheels were on the "not yet used" list. One quote nit (finding 3). |
| 5 | Curriculum alignment | PASS | All 15 Unit 7 skills are practised and tracked (`questionKinds()` gives 100 kinds, and the activity's tracking maps every skill). The nine cited Common Core standards were confirmed on thecorestandards.org today and are relevant; the (+) standard is marked "related". |
| 6 | Functionality | PASS | test-true-round 194/194, test-circles 37/37, check-site 597/597, and all 34 offline suites pass. The browser run went 81 ok, 0 failed: every mission, a reload, the final failing at 11/15 and certifying at 12/15, Know Your Wheel and the report, and no console errors or NaN text. |
| 7 | Accessibility | PASS | Every control works by keyboard (dial, hole pickers, scene tabs), and no tool button drops focus (38 pressed). There's no sideways scroll at 390 px, targets are ≥ 44 px, and every input is labelled. Every drawing has a label, a description and a table. Reduced motion is respected. π, ⊥ and ° are spoken as words. |
| 8 | Student experience | PASS | The story holds together: the shop, Ari, two wheels, and the student makes the Know Your Wheel cards. The tone is encouraging. There are small polish nits (findings 4–6). |

**Overall verdict: NEEDS REVISION.** Category 2 needs revision, and no category fails. The one item behind it is a spec value, so the fix goes through a spec addendum (Gate B) rather than straight into the build.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | important (spec) | 2 | `f-cf-roll`, round A (spec A10; `logic/model.js` ROUNDS A `roll: [2100, 1000]`) | 1,000 turns of a 2,100 mm wheel is 2,100 m, so the answer is the same number as the circumference given in the prompt. Hint 2 ("2,100 × 1,000 mm") makes it more obvious. | On the calculator-free final, a student who copies "2,100" from the prompt is marked right first try without converting units. Rounds B–D (800, 1,200, 600 turns) don't have this problem. | A spec addendum: change round A to, say, 900 turns → 1,890 m (traps 945 and 1,890,000). Recheck that no lesson answer repeats. |
| 2 | nit | 8 | the opening (`wheel-bench.js` opening text) | It says "Five lessons (about 2½ hours in all)". The activity card says "3 hours (5 lessons)", and spec A1 says about 3 hours with the final and the cards. | A teacher planning from the opening sees half an hour less than the course page. | Say "about 3 hours with the final and the cards", or note that the 2½ hours is the five lessons only. |
| 3 | nit | 4 | `logic/model.js` `CURVE_FACT` | BikeRadar's sentence is quoted as ending at "…roll over obstacles easier.", but on the page it continues "…and allow frames to have lower centres of gravity." | The quote reads as a complete sentence that has been cut short. | End it with "easier …" or quote the full sentence. |
| 4 | nit | 8 | the area tiles and solutions (`piText` coefficients) | π coefficients of 1,000 or more have no thousands comma, though B5 asks for commas in decimals. | "1361.61π ≈ 4,277.6 cm²" in the graphic planner and the `ar-wheel` solution, where the spec writes "1,361.61π". | Format the coefficient with a comma in the lab's display (keep `piText` plain for typed answers). |
| 5 | nit | 8 | every lesson | The hook appears twice: in the mission header and again in the first card. | Lesson 1 shows the customer's question twice, back to back. | This is the shared mission-shell pattern (Quad Sheet does the same). Optional: drop the hook in the first card. |
| 6 | nit | 2 | `kc-cf-3` hint 2 | "927,200 mm." contains the answer's digits (927). | It's still a step away (÷ 1,000), and it matches the spec's hint. | None needed; recorded for completeness. |

## Spec vs build

- **A1–A6 (metadata, objectives, model, lessons):** built as specified. The names, the five missions in story order, the hooks, the facts and the recaps (Halfturn, Wayfinder, Panel Point) are all there.
- **A7 (question bank):**
  - All 74 checked items match on answer, accepted forms, level, skill and trap codes.
  - The prompts cite sources by name ("(Park Tool)"), not by F#. Fine for students.
  - Arcs are written in words ("the arc from hole 0 to hole 8") instead of A7's "0→8". This follows B5.
  - Solutions add the π form ("= 184.5π"), which is additive.
  - `pi-rounded` traps were added to 11 items under A7's own rule.
- **A8 (misconceptions):** every code used exists, and the seven report groups match.
- **A9 (assessment):** 15 items, rounds A–D, 12/15 on the first try, calculator-free with π answers. Built as specified.
- **A10 (keys):** match (§1). Finding 1 is a weakness in the spec's own round A.
- **B1 (placement):** routes, stages, the five topic pages (listed first), Ski "Also in", the back link and the Exit default are as specified. The hooks in `curriculum.mjs` are untouched.
- **B2 (reuse):** the mission shell, `ask.js`, the new `circles.js` (every function named in B2), `validate.js` π forms and the shared components are as specified.
  - **Deviation, reported:** B2 asks `speakNotation` to voice ° as "degrees". That broke Panel Point's test, which B7 requires to stay unchanged, so the lab voices ° through its own `say`. Students hear "degrees" either way (checked). The owner decides whether it moves into the kit.
- **B3 (interactives):** all five tools have the controls and presets in the table. Checked in the browser:
  - the rollout bench (738π ≈ 2,318.5; 7.5 mm, 0.3%; the customer's 720 mm)
  - the dial (90 → 101.25° by keyboard)
  - the template (67.5, 67.5, 45; opposite angles sum to 180)
  - the planner (394.4π ≈ 1,239.0; 309.8)
  - the scenes (252.6, the 350 mm square, ⊥)

  No graded answer reads a drawn position (check-site; there's no trigonometry in the logic).
- **B4 (progress):** 100 kinds, as B4 states, but with `ts-write` registered and not graded. The deviation is reported. `rewards.sql` has the activity and final rows.
- **Other deviations, reported:** the `cf-turns` units trap is 2.07 with a 0.5 tolerance (the spec says 2; typing 2 still gets `turns-units`, checked). `validate.js` gained a per-trap tolerance and cm units (generic, tested).
- **B5–B7 (visuals, disclaimers, acceptance):** met. Each of B7's 14 criteria is covered by the evidence below. The print fits one Letter page in black three ways (filled, blank, long answer).
- **B8 (non-goals):** respected. There's no setup advice, no real product presented as the shop's, no radians or trigonometry, and no chain content.

## Evidence log

My own scripts are in the session scratchpad (`trr/`). They don't import the lab's tests.

```
$ node trr/a7.mjs "$PWD"
spec rows (lesson): 74 built lesson items: 74
ISSUES 0
NOTES 11            (the added pi-rounded traps: cf-rim-c, cf-29, kc-cf-1, al-gap-len, al-quarter, al-arc-deg, ar-wheel, ar-rim, ar-band, ar-band-27, ar-sector-disc)

$ node trr/final.mjs "$PWD"     # recomputed in plain floats from each A10 cell's inputs
final cells checked 60 ISSUES 0

$ node trr/prac.mjs "$PWD"      # final trap codes vs A7 (no differences), then practice recomputed from the prompt text
practice items checked 1200 bad 0

$ node trr/text.mjs "$PWD"      # hints, prompts, solutions vs A7
hint diffs 9 prompt diffs 1 solution diffs 5   (arcs written in words per B5; "(F2)" → "(Park Tool)"; π forms added)

$ node true-round-keys.mjs "$PWD"                 → Checks: 459 passed, 0 failed.
$ node scripts/test-wheel-bench.mjs                → 194/194 checks passed.
$ node scripts/test-circles.mjs                   → 37 passed, 0 failed.
$ node scripts/check-site.mjs                     → 597/597 checks passed.
offline suites (34, the live-Supabase seven skipped) → offline suites failing: 0
$ node e2e/tr-e2e.mjs http://localhost:8765 …    → 81 ok, 0 failed
```

**The hint scan** (did hint 1 or 2 contain the answer?): 3 hits.
- `kc-cf-3`: finding 6.
- `ts-secant-out`: 45 there is an input, not the answer.
- `f-cf-roll` round A: finding 1.

**Sources** were opened on 2026-12-06. All six loaded, and every quote is present: Michelin (3 quotes), Park Tool (3 quotes plus the 584/622 table), Garmin (2 quotes plus 2,288, 2,298 and 2,326), BikeRadar (2; one truncated, finding 3), and O*NET 49-3091.00 and 17-2141.00.

**Standards** were opened the same day: HSG-C.A.2, C.A.3, C.A.4 (+), C.B.5; 7.G.B.4; HSG-GMD.A.1; HSG-MG.A.1 and A.3; HSN-Q.A.1. All exist and match their descriptions.

**The geometry behind "less steep" at the ledge:** the angle at the edge is asin(x/r). That's asin(252.6/369) ≈ 43.2° for the 29er against asin(244.9/350) ≈ 44.4° for the 27.5, so the lab's statement is correct.

**Screenshots looked at** (from the implementation run, same build): the opening, Lesson 1 after a roll, Know Your Wheel (screen and print view), Lesson 2 at 390 px, and the zoomed symbols. Re-run screenshots are in the scratchpad (`trr/shots/`).

## Not verified

- **A real screen reader** (VoiceOver or NVDA): only the spoken text was checked.
- **Real phones and tablets:** only headless Chrome at 390 px.
- **Arrow keys on the hole pickers:** they're native selects, and headless Chrome on macOS opens the menu on ↓, so typing was used instead.
- **Live Supabase saving:** the live suites weren't run, by rule. The 100 kinds are confirmed in `curriculum.sql`, but that SQL hasn't been re-run yet.

## Changes made during review

None.

## After the review (2026-12-06)

The owner approved the recommendations: "approve the True Round fixes, go with your recommendations".
- **Finding 1:** fixed by spec addendum 1 (`approved/geometry/geometry-u7-circles-addendum-1.md`): round A is now 900 turns → 1,890 m. A new test checks every round for an answer that can be copied from its prompt.
- **Findings 2, 3, 4:** fixed in the build (the 3-hour opening, the quote marked "easier …", π commas).
- **Findings 5, 6:** left as they are.

Re-run checks: the key script 459/459, test-true-round 198/198, test-circles 37/37, check-site 597/597, 34 offline suites passing, browser run 81 ok / 0 failed. Details: `reports/geometry-u7-circles-addendum-1-implementation.md`. With finding 1 fixed, category 2 meets PASS, so every category is PASS. **Waiting for the owner's Gate C sign-off.**

**Gate C: signed off by the owner, 2026-12-06** ("I sign off"), covering the lab with addendum 1 and the kit changes (`circles.js`, the π forms in `validate.js`, `speakNotation`'s π and ⊥). The owner asked for a new name in place of "True Round": a rename is pending.

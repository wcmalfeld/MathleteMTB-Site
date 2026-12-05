---
slug: geometry-u5-transformations
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u5-transformations-implementation.md
reviewed_on: 2026-12-04
---

# Review: Halfturn: Design the H6 Rotor

**Spec:** `lesson-specifications/approved/geometry/geometry-u5-transformations.md` · **Lab:** `learning-lab/halfturn/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Values recomputed independently (frac.js plus my own coordinate rules, not transforms.js): the model, 49 lesson answers, 200 practice sheets per lesson and all 40 final answers. They match the spec, and the spec's A10.1 script passes 45,307 checks. |
| 2 | Answer keys and checking | NEEDS REVISION | Every checker accepts its answer and its exact forms, names each trap, and rejects a random wrong value: lessons, 150 sheets per lesson and 4 rounds. But some answers are repeating decimals, and the prompt never says which form to type (F1). |
| 3 | Instructional quality | PASS | Each lesson has a hook, objectives, workbench cards, predict-first, a worked example, an interactive, guided items, a knowledge check, practice and a badge. Feedback names the misconception ("That's clockwise"). The final covers all five topics, with the pass mark stated. Ordering nits only (F3, F4). |
| 4 | Sport authenticity and honesty | NEEDS REVISION | Park Tool's four quotes were checked on the live page, word for word. The disclaimers are present and enforced, and there's no setup advice. One overstatement of Shimano's adapter chart, inherited from the spec (F2). |
| 5 | Curriculum alignment | PASS | All 15 skills are practised and tracked (100 kinds mapped in `activities.mjs`). The course map shows every Unit 5 topic covered for MTB. All 12 cited standards were found on their pages and are relevant. |
| 6 | Functionality | PASS | test-halfturn 59/59, check-site 536/536, 28 other offline suites exit 0. Browser walkthrough 73/73: every lesson, a reload, the final at 7 (no) and 8 (yes), the sheet, the report, a one-page print. No console errors. |
| 7 | Accessibility | PASS | Keyboard on every tool, with no focus lost on any button; labelled inputs and drawings; ✓/✗ plus words; polite live feedback; reduced motion; 390 px with no sideways scroll and targets ≥ 44 px. |
| 8 | Student experience | PASS | The story holds from start to finish (studio → sizes → sheet). Tone is encouraging. Readable on a phone (screenshots at 390 px). Minor nits (F5, F6). |

**Overall verdict: NEEDS REVISION** (categories 2 and 4). Neither finding makes the lesson's math wrong. Both are small text fixes.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 2, 8 | `logic/questions.js:376` (`p-di-area`), `di-k-back` | When the answer is a repeating decimal, the prompt doesn't say what form to type. The checker takes the fraction or the decimal to ± 0.01 (spec A7's rule), but the student is never told. About 8 of the 24 "New sizes" sheets are affected: every radius pair with k² = 16/9 or 4/9. | Sheet 5: "A cutout has area 336 mm² on a rotor of radius 60 mm … dilated to radius 80 mm: its area?" Answer 1792/3. **597.3 and "597 1/3" are marked wrong**; 597.33 and 1792/3 pass. `di-k-back` (8/9): 0.9 is marked wrong. | Add "(a fraction, or a decimal to the nearest hundredth)" to any number prompt whose answer has more than two decimals: `p-di-area`, `di-k-back` and `di-k-203`. Optionally accept a tolerance of 0.05 when the prompt says "nearest tenth". |
| F2 | important | 4 | `logic/model.js:45` (`MOUNT_FACTS`); the same sentence is in spec A4 (line 111) | "Shimano's chart lists an adapter for each step from a 160 mm direct mount" overstates the source. Shimano C-193's 160 mm direct-post-mount row lists adapters for ø180, ø200 and ø203, and **none for ø220** ("-"). | Opened on 2026-12-04: https://productinfo.shimano.com/en/compatibility/C-193 | Reword in the lab and in spec A4: "Shimano's chart lists adapters from a 160 mm direct mount for 180, 200 and 203 mm rotors." This is spec wording, so it needs the owner's approval. |
| F3 | nit | 3 | `halfturn.js` | In Lessons 1 and 3, the worked example comes after the interactive, where A6 puts it before (steps 5 → 6). A few items sit in a different order from A6's guided-practice list: `rf-line-other` comes before the composition items, `di-half` sits in the first card, and the rotation-rule items follow the symmetry items. | Lesson 3: the S1 90° example is in the third card, after the turntable. | Optional: move the two worked examples ahead of their predict steps, and follow A6's item order. |
| F4 | nit | 3 | `components/labs.js` (turntable) | A6 says each bolt, cutout and slot that lands on a match "lights up with a ✓". The build marks matches per feature group in the readout tiles (✓ plus words), not on each drawn feature. | Turning to 60° shows "Bolts ✓ each lands on a matching one", but nothing on the drawing changes colour. | Optional: highlight the matched features in the drawing too (the words are already there). |
| F5 | nit | 8 | `styles/halfturn.css`, `.ht-tile-v` | Long words break mid-word in the narrow readout tiles. | At 1280 px, the turntable's "Turned" tile reads "0° counterclock / wise". | `overflow-wrap: break-word` with `hyphens: auto`, or a slightly smaller tile font. |
| F6 | nit | 8 | caliper slide, rear view | The rear readout gives the direction as ⟨4/5, −3/5⟩, while A6 and the questions use "⟨8, −6⟩ per 10 mm". It's the same direction in two notations. | The rear view says "10 mm along ⟨4/5, −3/5⟩"; `tr-rear-203` says "the same direction as ⟨8, −6⟩ (which is 10 mm long)". | Show "⟨8, −6⟩ per 10 mm" in the tile. |

## Spec vs build

- **A1–A3 (metadata, objectives, prerequisites):** as specified. The lab id, title, five routes and five badges all match.
- **A4 (context):** every statement traces to a brief fact (F1–F13), except F2's overstatement, which the spec itself makes. The 22 mm bolt circle and the 10 mm move are labelled as the lesson's own (`BOLT_NOTE`, `MOVE_NOTE`).
- **A5 (model):** matches A10, recomputed independently.
- **A6 (lessons):**
  - All five lessons follow the framework.
  - All six interactives are built with the spec's controls and presets. The mirror bench's presets are a superset: x-axis, x-axis then y-axis, x-axis then y = x, and 0° then 30°.
  - The slot mover's "compare overlay" is a table comparing every edge's slope before and after.
  - Ordering nits: F3, F4.
- **A7 (questions):** all items are present. Accepted forms follow A7's rule, but the prompts don't state it (F1).
  - **Deviation awaiting the owner's decision:** `sy-write` is written work (saved, shown to the tutor, printed and in the report) rather than a graded kind. That gives **100** tracked kinds, where B4 says 101.
- **A8 (misconceptions):** exactly the 43 codes, all used, all in the report's eight slip groups.
- **A9 (assessment):** four rounds, a pass mark of 8/10 on the first try, the "H6 Design Certified" title, and the one-page sheet. All verified in the browser.
- **A10 (keys):** recomputed; no corrections.
- **B1:** placement, routes, and the topic and Ski pages all match.
- **B2 (reuse):** the shared components are reused.
  - **Kit additions awaiting the owner's sign-off:** `transforms.js`, `comboTraps` and the `speakNotation` additions. Wayfinder's and Panel Point's suites still pass.
- **B3–B5:** interaction, progress and the report, visuals and accessibility all as specified.
- **B6:** the four strings, word for word, in the spec's places, enforced by check-site.
- **B7:** criteria 1–13 met (12: the print is one page whether blank or with a long answer; 13: the walkthrough including the focus check and the zoomed symbols).
- **B8 (non-goals):** respected. There's no torque or rider-weight sizing, no real rotor drawn, and no brand names in the drawings.

## Evidence log

**Commands (run by the reviewer on 2026-12-04):**

```
node scripts/test-halfturn.mjs                 → 59 passed, 0 failed.
node scripts/check-site.mjs                    → 536/536 checks passed.
offline suites (28 others, live-Supabase ones skipped) → every one exit 0
node halfturn-keys.mjs "$PWD" (spec A10.1)     → Checks: all 45307 passed.
node review/ht-review.mjs "$PWD" (independent) → 17 passed, 2 failed
   FAIL rf-line-other prompt check: the reviewer's assumption was wrong (the line is y = 50; 2·50 − 37 = 63, the lab's answer). Not a defect.
   FAIL hints check: sheets 71 and 103 of p-di-area. A false positive: the answer 100 equals the radius 100 named in hint 1. The hint gives k, not the answer.
node ht-e2e.mjs (browser walkthrough)          → 73 ok, 0 failed
node ht-extra.mjs                              → Exit link ../../classes/geometry/rotations/ from ?from=; feedback aria-live polite;
   the trap (4, −30) for ro-rule-90 → "That's clockwise"; the solution unlocks after 2 tries (or after all 3 hints, the kit's rule)
```

**What the independent script recomputed:**
- **The model** with frac.js and the reviewer's own reflect, rotate and dilate rules (not `transforms.js`):
  - radii and k
  - B2 by trigonometry
  - the Classic's sides and area (192 → 243 → 309.07)
  - the Sweep's slot
  - the caliper moves and the rear pad (as dilations)
  - the badge
- **Lesson answers:** 49 numeric and point answers, plus the choice and tick-all keys.
- **Practice:** 200 sheets per lesson, including ranges and prompts.
- **The final:** all 40 answers, against the spec's table and recomputed from each round's inputs.
- **Checkers,** on the lessons, 150 sheets per lesson and 4 rounds: the right answer, the fraction and decimal forms, the true minus sign, every trap and combination trap, and a random wrong value.

**Sources opened:**
- **Park Tool** (all four quotes, word for word): https://www.parktool.com/en-us/blog/repair-help/disc-brake-rotor-removal-installation
- **Shimano C-193** (F2): https://productinfo.shimano.com/en/compatibility/C-193
- **thecorestandards.org:** the HSG-CO, HSG-SRT, HSN-VM, 8.G and 4.G pages. All 12 cited codes are present and relevant.

**Screenshots looked at:**
- the opening, the caliper slide, the mirror bench, the turntable, the size bench, the pattern designer
- the design sheet, on screen and in print with a long answer
- Lessons 1, 3 and 5 at 390 px
- the zoomed √ ⟨ ⟩ → line

## Not verified

- **Real devices:** no real phone or screen reader (headless Chrome only).
- **Signed-in progress:** not checked; the live-Supabase suites weren't run, as CLAUDE.md asks.
- **Not re-fetched:** SRAM's PDF (F1–F3), BikeRadar (F9–F11), O*NET and BLS (F12–F13). They were checked at research time, and the lab quotes them as the brief records.

## Changes made during review

None.

## Fixes applied after review (2026-12-04)

The owner approved all six fixes ("I approve all the fixes, and I sign off the kit change"). The kit additions (`lesson-kit/transforms.js`, `comboTraps` in `validate.js` and `ask.js`, and the `speakNotation` additions) are **signed off**.

| # | What changed | Where |
|---|---|---|
| F1 | Any number question whose answer has more than two decimal places now ends "(A fraction, or a decimal to the nearest hundredth.)". That covers `di-k-203`, `di-k-back`, `di-pad-link` (1.125, found by the re-check) and every `p-di-area` sheet whose area isn't a whole number of hundredths. The note is added by `formNote()`, computed from the answer. | `logic/questions.js` |
| F2 | The sentence is now "Shimano’s chart lists adapters from a 160 mm direct mount for 180, 200 and 203 mm rotors." Changed in the lab and in spec A4 (line 111). | `logic/model.js` (`MOUNT_FACTS`), the approved spec |
| F3 | The worked examples now come before the activities in Lessons 1 and 3, inside the prediction's reveal. Guided practice follows A6's order: in L1, card 3 is now "More caliper moves"; in L2, `rf-line-other` comes last; in L3, `ro-star`, `ro-maps-onto`, `ro-sym-angle` and `ro-sweep-angle` follow the rotation rules; in L4, `di-half` sits after `di-bolt-fit`. | `halfturn.js` |
| F4 | On the turntable, the matching cutouts or slots and the bolts are outlined in gold, and each bolt number gets a ✓, as well as the existing words in the tiles. | `components/labs.js`, `styles/halfturn.css` |
| F5 | The tiles wrap overlong words (`overflow-wrap: break-word`), and "counter­clockwise" carries a soft hyphen, so it breaks as "counter- / clockwise". | `styles/halfturn.css`, `components/labs.js` |
| F6 | The rear view's tile now reads "10 mm, in the direction ⟨8, −6⟩ per 10 mm", matching the questions. | `components/labs.js` |

**Checks after the fixes:**

```
node scripts/test-halfturn.mjs        → 59 passed, 0 failed.
node scripts/test-wayfinder.mjs       → 66 passed, 0 failed.
node scripts/test-panel-point.mjs     → 64/64 checks passed.
node scripts/check-site.mjs           → 536/536 checks passed.
node halfturn-keys.mjs (spec A10.1)   → Checks: all 45307 passed.
node review/ht-review.mjs             → 17 passed, 2 failed (the same two known false positives as above)
form-note scan (lessons, 200 sheets per practice set, 4 final rounds) → checked 2102 questions; missing a form note: none
node ht-e2e.mjs (browser walkthrough) → 73 ok, 0 failed
   (two turntable checks first failed only because the script matched "counterclockwise" as one string;
   it now ignores the soft hyphen)
node ht-fixes.mjs (browser)           → L1/L3 worked example ahead of the activity, A6 item order in L1–L4;
   at 60°: 6 cutouts + 6 bolts lit, ticks "1✓ … 6✓"; at 90°: none lit; the rear tile reads
   "… in the direction ⟨8, −6⟩ per 10 mm"; the three scale-factor prompts carry the form note
```

With F1 and F2 fixed, categories 2 and 4 meet the PASS bar. **Still with the owner:** Gate C, and the 100-vs-101 kinds decision (`sy-write` ungraded).

## Gate C

**Signed off 2026-12-04** by the owner, in chat. That covers:
- **The kit changes:** "I approve all the fixes, and I sign off the kit change". This covers `lesson-kit/transforms.js`, `comboTraps` in `validate.js` and `ask.js`, and the `speakNotation` additions.
- **Halfturn itself (Gate C):** "I sign off Halfturn (Gate C) and accept 100 kinds".
- **The deviation from B4:** **100** tracked kinds are accepted. `sy-write` stays written work (saved for the tutor, printed on the design sheet and shown in the report) rather than a graded kind.

**Still to do:** re-run `supabase/curriculum.sql`, `catalog.sql` and `rewards.sql` in the Supabase SQL Editor.

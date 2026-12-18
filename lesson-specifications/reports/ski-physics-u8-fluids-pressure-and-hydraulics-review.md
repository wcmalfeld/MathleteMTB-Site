---
slug: ski-physics-u8-fluids-pressure-and-hydraulics
stage: review
verdict: fail
previous: lesson-specifications/reports/ski-physics-u8-fluids-pressure-and-hydraulics-implementation.md
reviewed_on: 2026-12-17
fixes_applied_on: 2026-12-17
gate_c: signed off
signed_off_by: owner
signed_off_on: 2026-12-17
sign_off_note: 'Signed off in chat (Gate C): "Float signed off, run the SQL and commit", after the approved fixes, spec addendum 1 and the re-run checks were reported.'
---

# Review: Float

**Spec:** `lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md` · **Lab:** `learning-lab/float/` · **Rubric:** `curriculum/review-rubric.md`

The same session built and reviewed this lab, so two things were done to keep the review independent:
- **The content review was done by a separate agent:** instructional quality, honesty, student experience, and spec against build. It was given the lab, the spec, the brief and the framework, but not the implementation report or the builder's conclusions.
- **The math and checker audits were checked against the spec's own printed answer table (A10.2)** and against raw formulas, never against the lab's tests. Every finding below was confirmed by re-running it.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | NEEDS REVISION | The model's A5 values match raw formulas (no kit). All 65 number and quantity keys match the spec's A10.2 table, and so do all 44 number final answers. All 135 practice sheets match raw formulas. But one practice solution prints false arithmetic (F1), and the Bernoulli workbench example is a poor physical case (I3). |
| 2 | Answer keys and checking | **FAIL** | Every checker accepts the right answer (typed, at three figures, in other units of its kind), gives each trap its code and rejects a random wrong value. Every choice item has exactly one right option. But 11 of the 33 "New footprint" practice sheets print a ski width of 0.12 m while the key uses 0.115 m, so a student who works correctly from the numbers shown is marked wrong (F1). |
| 3 | Instructional quality | NEEDS REVISION | Every lesson has the framework's parts in order, guided items open one at a time, and samples wait for the student's saved answer. But the knowledge checks and practice are never locked (I1), and the Lesson 3 workbench gives away `ln-ratio`, `ln-air-rho` and `ln-gauge-air` (I2). |
| 4 | Sport authenticity and honesty | PASS | Every fact, career and source matches the brief's F1–F16, with nothing strengthened. Fiction and model values are labelled. All seven B6 disclaimers are where B6 says. No maker is named in visible text, and nothing reads as a terrain, snow-safety or equipment decision. The scenario is new to Ski (`used-concepts.md`). |
| 5 | Curriculum alignment | PASS | All 15 skills of the unit are tracked by `questionKinds()` and listed in `activities.mjs`. The four stages open the four routes. The standards are as cited in A2. |
| 6 | Functionality | PASS | `test-float` 62/62, check-site 930/930, all offline suites pass. Each of the four Ski topic pages links to its own route. Browser run-through 40/40: progress survives a reload, the final certifies at exactly 10 of 12, the Notebook prints on one page, the report renders, and there are no page errors. |
| 7 | Accessibility | PASS | Keyboard pass 20 of 21. Sliders move by arrow key, "Pump one stroke" works with Space, focus is visible, there is no focus trap, every input is labelled, every drawing has a text alternative, and feedback regions are `aria-live`. The NASA graph has a data table. At 390 px nothing scrolls sideways and targets are 44 px or taller. Reduced motion is respected. Nit: Lesson 4's three benches have no visible word description (N8). |
| 8 | Student experience | NEEDS REVISION | The story holds: Tavi and Juno have clear roles, `sq-write` answers the central question, and the Notebook works as the artifact. But practice marks right work wrong (F1), number display is inconsistent (N1), and "Mission" and "Lesson" are mixed (N6). |

**Overall verdict:** **FAIL**, because category 2 fails (rubric: FAIL if any category fails). The failure is one practice generator, and the fix is small. Everything else is NEEDS REVISION or PASS.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | **blocker** | 2, 1, 8 | `logic/questions.js:231,233,235` (`airPractice`) | Widths of 0.1 m or more are printed with `toFixed(2)`, so the powder ski's 0.115 m shows as "0.12 m" in the brief, the prompt and the solution. The key still uses 0.115. | Sheet n = 2: "700 N on two skis, each 1.85 m × 0.12 m". Key 1.645 kPa (window ±0.016). Working from the numbers shown gives 1.577 kPa, which is marked wrong. The solution prints "A = 2 × 1.85 × 0.12 = 0.4255 m²", which is false. 11 of 33 sheets are affected. `test-float` missed it because it recomputes from `sheet.sheet`, not from the printed numbers. | Print widths with `String(f.w)` (0.115, 0.064, 0.0675…). Add a test that recomputes every practice key from the numbers in its prompt. |
| I1 | important | 3 | `float.js:116-117, 139-140, 162-163, 185-186` | The knowledge check and independent practice cards sit outside every `gate()`, so they show on page load, before guided practice. Some checks need concept cards that are still locked. | `kc-bl-2` and `kc-bl-4` need the travel and chain cards (locked card 3). `kc-ln-3` needs the buoyancy card. `kc-sq-2` needs the viscosity card. This breaks framework §3's order (guided → check → independent). | Wrap both cards in `gate(ctx, [<the lesson's last guided id>], …)`: `ai-abs`, `bl-net`, `ln-ice` and `sq-air-snow`. |
| I2 | important | 3 | `logic/workbench.js:68` (air card, advanced view; **spec A6 L3 asks for this line**) and `:72` (gauges card, build's own) | (a) "Water is about 1,000 times denser than the air up here" is shown in card 1, before the water-vs-air prediction. (b) The gauges card says the air correction is "about a thousandth of the column", right above `ln-gauge-air`. | (a) "1000" is accepted for `ln-ratio` (998, ±9.98), and "1 kg/m³" for `ln-air-rho` (1.002, ±0.010). (b) It settles `ln-gauge-air`'s right option, "about 0.05 bar". | (a) Needs a **spec addendum**: keep the air card qualitative and move the "1,000 times" sentence into `ln-air-rho`'s solution, where A7 already has it. (b) Build fix: drop the "thousandth" line. |
| I3 | important | 1 | `logic/workbench.js:96` (Bernoulli card example, build's own) | "A stream narrows between two rocks… its pressure there is lower than in the wide pool above." An open stream's surface is at air pressure, so this isn't a clean Bernoulli case, and the brief doesn't source it. | A student may carry a wrong picture of open-channel flow. | Use a closed pipe that narrows (a Venturi tube in a school lab), avoiding the final's four cases. Or point to the nozzle bench's own tubes. |
| I4 | important | 3 | `logic/workbench.js:47` (Pascal card's properties, build's own) | "Air in the line squashes instead of passing the push on" states `bl-air`'s answer just above it. | `bl-air` becomes matching text instead of reasoning. | Drop or rephrase the property ("Oil hardly squashes"), and leave the air case to `bl-air`. |
| N1 | nit | 1, 8 | `float.js:157`, `workbench.js:67`, every `qt()` | `N()` shows exact decimals ("T = 1.7355 °C", "274.8355 ÷ 288.08"); the spec has 1.74 and 274.84. `Q()` drops thousands commas ("2700 N" beside "2,700 N"; "4900 kPa"). | Mixed precision in worked examples. | Round the worked-example steps to the spec's figures, and use commas in `qt()` output. |
| N2 | nit | 8 | `float.js:105`, `workbench.js:29` | "Air = 1 − 90 ÷ 917 = 90.2%" | The notation is wrong as written. | "(1 − 90 ÷ 917) × 100 = 90.2%". |
| N3 | nit | 4 | `workbench.js:42` | The gauge card says the air is "about 80–100 kPa up here"; the model's air is 76.7–81.6 kPa. | A small inconsistency with the lab's own numbers. | "about 77–82 kPa at Cinder Peak". |
| N4 | nit | 3 | **spec A7** | Some trap feedback doesn't fit its slip: `kc-ai-3`'s 5 is coded `same-value` (it's psi read as bar); "faster" in `sq-cold-oil` and `kc-sq-2` is coded `viscosity-is-density`; `ai-water`'s 700 is coded `inverted-conversion`. Two step-2 hints are one step from the answer (`ai-water` "70 ÷ 10", `ln-air-drop` "81.6 − 76.7"). | Feedback names a different slip. | Spec addendum if wanted: recode (e.g. `kpa-for-bar`) and soften the hints. |
| N5 | nit | 3 | **spec A6/A7** | The chain card's simple text is `bl-chain`'s right option word for word, and the Bernoulli card's plain text answers `sq-bern`. Both items are Foundation recall, placed right after the card. | Recall by matching. | Owner's call. These are Foundation items, so acceptable as recall, or reword in an addendum. |
| N6 | nit | 8 | kit mission header, report buttons | "Mission 1" and "Revisit a mission" sit beside "Lesson 1" on the cards and board. Each hook shows twice (the kit header and card 1), the same as in Glacier to Valley. | Naming drift. | Use `stageWord: 'Lesson'` in the report options, and drop `Pa(HOOKS…)` from card 1. |
| N7 | nit | 8 | `float.js` `squeezePage` card 4 | `SPEED_NOTE` shows three times in card 4 (the card, the seq and the snow view) and `MODEL_NOTE` twice. | Repetition. | Keep the snow view's notes and the one before `sq-air-snow`, and drop the card-level `notes(SPEED_NOTE, MODEL_NOTE)`. |
| N8 | nit | 7 | `components/labs.js` `flowBench`, `damperBench`, `snowView` | B5 asks for a text description of every bench. These three have `aria-label`s but no visible "Describe the drawing in words" box, unlike the other benches. | Sighted readers who want words get none. | Add `description(…)` to the three. |
| N9 | nit | 4 | `model.js` `SOURCES_NOTE` | It says "no maker is named in this lab", while disclaimer 6 says makers "are named only as the source". The F8, F9 and F13 links carry maker names in their URLs (the link text is generic). | A mild wording contradiction. | "Makers are not named; their published figures are cited as 'a maker's data'". |
| N10 | nit | — | **spec** | `sq-damp-fast`: A7 lists two traps, while A10.1 adds a third (`ratio-upside-down`). The build follows A7. | Spec inconsistency. | Note only. |

## Spec vs build

**Part A**
- **A2–A5:** as specified, with all 15 skills and all A5 values.
- **A6:**
  - Every lesson has its hook, objectives, workbench cards (simple and advanced), prediction, worked examples (as A6, re-verified), bench, guided items in A7 order, written answer, knowledge check, practice and badge.
  - Card 1 shows the objectives before the hook. The spec puts the hook first; this is minor, and Spin Theory does the same.
  - The A6 lines that would give answers away (16, 32, 7%) were left out of the workbench. "1,000 times" was kept (I2).
- **A7:**
  - All 85 items and the 4 written answers are present, with the spec's skill, level, type and keys.
  - The prompts drop the spec's reference codes ("(A4)").
  - The spec's "…" hints were written by the builder.
  - Option feedback is often more specific than A7's.
  - Two trap differences, both explained: `ai-machine`'s second trap shares a window with the first, and `sq-damp-fast` follows A7 (N10).
- **A8:** every code is named and grouped (8 groups). The kit's `no-unit` is named.
- **A9:** the final has 12 items, pass mark 10, first try, rounds A–D as specified. The Notebook has four pages and the written answers, but prints each answer cut to five lines (the full text is on screen).

**Part B**
- **B2:** kit additions as specified and tested.
- **B3 deviations:**
  - The footprint load slider steps by 2 N instead of 50, with a typed box as well (reported).
  - The blade bench's cylinder slider runs 40–100 mm instead of 50–100, needed for the spec's own 40 mm prediction (reported).
  - The blade bench's joystick, valve and pump piston are static; only the blade, the pressure levels and the travel strip move. B3 says the joystick, valve, oil and pistons move. **Not reported.**
  - The pond moved to its own view in the buoyancy card.
  - Lesson 4 has three tools (nozzle, damper, snow) instead of one bench.
- **B4:** wiring as specified. The four video spaces are present.
- **B5:**
  - Unit kinds show in the answer boxes. Cues are words and arrows.
  - Lesson 4 benches have no visible word descriptions (N8).
  - The Notebook's sources show labels instead of URLs (reported decision).
- **B6:** all seven disclaimers, word for word, in every place listed.
- **B7:** criteria 1–12 are met, except as findings F1, I1 and I2 note.

## Evidence log

- **Independent key audit:** `node scratchpad/flt-review/keys.mjs <repo>` (output in `flt-review/keys.out`):
  - A5 values against raw formulas: PASS (11 values)
  - "Every number/quantity item's key matches the spec's printed A10.2 table (65 rows)": PASS
  - Units: PASS
  - Final answers against A10.2 (11 items × 4 rounds): PASS. `f-sq-bern`'s right option is the fastest place in every round.
  - All 135 practice sheets against raw formulas, with ranges 1.18–15.6, 1,270–23,400, 19.8–88.8 and 50.9–340 (= spec): PASS
  - Checkers on 85 items, every 3rd practice sheet and all final rounds: right answer, three figures, alternative units (bar and Pa and psi, MPa and N/mm², L and mL and m³, …), every trap's code, and a random wrong value rejected. No failures except three hint flags, which were false positives: in each, an input number equals the answer (24 mm → 24 m/s, 16 mm → 16 mm, a 1.85 m ski → 1.84 kPa).
  - Trap differences against A10.2: `ai-machine` `multiplied` and `sq-damp-fast` `ratio-upside-down` only.
- **F1 reproduced:** practice sheet n = 2 printed "1.85 m × 0.12 m". Key 1.6451; 11 powder sheets.
- **I2 reproduced:**
  - `workbench.js:68` contains "about 1,000 times denser".
  - `ln-gauge-air`'s right option is "slightly higher, by about 0.05 bar".
  - Spec A6 line 323 contains the "1,000 times" sentence.
- **Suites:**
  - `node scripts/test-float.mjs` → `Float: 62 passed, 0 failed`
  - `node scripts/check-site.mjs` → `930/930 checks passed.`
  - test-fluids `30 passed, 0 failed`, test-quantity `166/166 passed`, test-sports `57 passed, 0 failed`, test-video-spaces `13 passed, 0 failed.`, test-glacier-to-valley `1369 passed, 0 failed.`, test-mistakes `23 passed, 0 failed`
  - The full offline set (67 suites) passed earlier today, with no lab code changed since.
- **Topic links:** each Ski page links to its own route: `pressure-and-density` → `#air`, `fluids` → `#blade`, `fluid-statics` → `#line`, `fluid-flow` → `#squeeze`.
- **Browser** (headless Chrome, served from the repo): the run-through passed `40/40`. Keyboard and labelling pass (`flt-review/kbd.mjs`): `20/21`, the one failure being N8. The bench screenshots at 1280 and 390 px are in `scratchpad/flt/` and were looked at.
- **Content audit** (separate agent): every `*_FACT`, CAREERS and REFS entry was checked against F1–F16, and the disclaimer placements against B6's "Where" list. All of them passed.

## Not verified

- **The standards links (A2)** weren't re-opened in this review. They were last read for Units 6–8 between 2026-12-08 and 2026-12-14, as the spec records.
- **Screen reader:** no live screen-reader session. Only the labels, `aria-live` and text alternatives were checked.
- **Real devices:** no real phone or tablet; 390 px was emulated.
- **The live database:** not touched (the SQL hasn't been run).

## Changes made during review

None.

## Fixes applied (2026-12-17)

**Approval:** the owner wrote "I approve all fixes, including N4 and N5", in answer to the list of build fixes and Spec Addendum 1.

| Finding | Outcome |
|---|---|
| F1 (blocker) | **Fixed.** "New footprint" sheets print each width exactly (0.115 m). A new test recomputes every practice key from the numbers printed in its own prompt: all 135 sheets agree. |
| I1 | **Fixed.** Each lesson's knowledge check and independent practice wait for the last guided item (`ai-abs`, `bl-net`, `ln-ice`, `sq-air-snow`), with the line "Finish the lesson's questions above; then this opens." Checked in the browser (the Lesson 1 knowledge check is hidden until then). |
| I2 | **Fixed.** (a) The air card no longer gives the "1,000 times" ratio (addendum). (b) The gauges card no longer says "a thousandth". Its new example, a hydrant 200 m above a pump at a lower resort, uses numbers that are in no answer's window. |
| I3 | **Fixed.** The Bernoulli example is a school lab's Venturi tube. |
| I4 | **Fixed.** The Pascal card's property is "Oil hardly squashes…". |
| N1–N3, N6–N9 | **Fixed** as listed in the addendum's §2. |
| N4, N5 | **Fixed by Spec Addendum 1.** A new code, `thicker-faster`; five traps recoded; two items get new hints; `bl-chain` reworded to the floor jack; the Bernoulli card's plain text made general. |
| N10 | Recorded in the addendum: the build follows A7. |
| Found while fixing | Two A8 feedback lines gave a later answer: the altitude slip said "~1,000 times" before `ln-ratio`, and the buoyancy slip said "7%" before `ln-buoy-pct`. Both are reworded (addendum §1, A8), and a test now guards against it. |
| Not in the fix list | The blade bench's joystick and valve stay static (see "Spec vs build"). They are unchanged. |

**Spec Addendum 1:** `lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics-addendum-1.md` (approved). `test-float.mjs` reads its changed rows, so the spec-vs-build checks compare against the spec as amended.

### Re-run checks

```
$ node scripts/test-float.mjs
Float: 68 passed, 0 failed          (62 before; adds the addendum, F1, I1, I2–I4/N5, A8 and N6/N8/N9 checks)

$ node scripts/build-mistakes.mjs
wrote supabase/mistakes.sql: 1821 names; every code named

$ node scripts/check-site.mjs
930/930 checks passed.

offline suites (every scripts/test-*.mjs except the 11 live-Supabase ones): 67 suites, 0 with failures
$ node scripts/test-mistakes.mjs
23 passed, 0 failed
```

- **Browser run-through:** `41/41` (one new check for I1; the board now says "4 of 4 lessons"). The script now matches a choice option by its full text, because the new `bl-chain` options share a long opening.
- **Keyboard and labelling pass:** `21/21` (N8 now passes).
- **Screenshots:** the nozzle and damper benches at 1280 px and 390 px, each with "Describe the drawing in words". Nothing overlaps or is cut off. The local server was stopped afterwards.

### Verdict after fixes

The blocker and every important finding are fixed, and every check passes. All eight categories now meet PASS. **The owner signed off (Gate C) on 2026-12-17.**

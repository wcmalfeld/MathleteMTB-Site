---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: review
verdict: fail
previous: lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-implementation.md
reviewed_on: 2026-12-11
---

# Review: Soft Landings

**Spec:** `lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md` · **Lab:** `learning-lab/soft-landings/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | **FAIL** | My own recompute (independent of the lab's model and tests) passes 2601 checks, 0 failures: every number is right. But the Lesson 1 written prompt (`mo-write`, from the spec) states a false physics claim as fact (B1). |
| 2 | Answer keys and checking | PASS | All 54 number keys: the three-figure answer and equivalent units are accepted, every spec trap is rejected with a named code, a random wrong value is rejected, the opposite sign is caught. 12 choices each have exactly one right option and coded feedback. All practice sheets and 4 final rounds were recomputed from their own prompts. |
| 3 | Instructional quality | NEEDS REVISION | Every lesson follows the framework's sequence. But several answers appear on screen before their questions are asked, mostly in additions the spec didn't ask for (I1). |
| 4 | Sport authenticity and honesty | NEEDS REVISION | F1–F10 quotes match the arXiv paper. The four disclaimers are where B6 says. Nothing gives terrain, safety or equipment advice. But the spin strobe draws a "360" as a flip in the side-on plane, with the skier upside down (I2). |
| 5 | Curriculum alignment | PASS | 84 kinds, all mapped; all 13 unit skills tracked. The 4 Ski topic pages link to their 4 routes; the MTB pages show "Also in Skiing". All 6 standards pages load and match. |
| 6 | Functionality | PASS | test-soft-landings 168/168; check-site 700/700; all 45 offline suites pass; browser run-through 46/46 with no console errors. |
| 7 | Accessibility | PASS | Keyboard-only pass 26/26 (predictions, sliders, segmented controls, answers, aria-live feedback, visible focus). Reduced motion: no animations. 390 px: no sideways scroll, controls ≥ 44 px. Graphs have descriptions and tables. |
| 8 | Student experience | PASS | The story holds together across the four lessons and the report; the tone is calm and encouraging. Only nits (N1–N3). |

**Overall verdict: FAIL.** The rubric fails any category where a student would learn something false, and B1 does that. B1 itself is a one-sentence fix in the spec. With B1 fixed, the verdict would be NEEDS REVISION (I1, I2).

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| B1 | **blocker** (spec) | 1 | `mo-write`: spec A7 Lesson 1; `logic/questions.js:408` | The prompt says the heavier of two skiers with equal momentum is "harder to stop in a short distance". That's false. At equal momentum, stopping takes the same impulse, so the same force for the same time. Stopping in a distance d takes force F = KE/d, and KE = p²/2m is smaller for the heavier skier. So the heavier one is *easier* to stop in a short distance. The sample answer avoids the problem by switching to "a heavier skier at the same speed", which is a different comparison. | Marlo asks: "…why might … the heavier one [be] harder to stop in a short distance?" For 600 kg·m/s each: 75 kg at 8 m/s has 2400 J, 50 kg at 12 m/s has 3600 J. With the same force, the heavier skier stops in 2400/3600 = ⅔ of the distance. | **Spec addendum (authoring):** reword the prompt, e.g. "Two skiers have the same momentum. Why does stopping each take the same impulse, but the lighter one need more distance (or more padding) to stop?". Then align the sample answer and rubric. |
| I1 | important (mostly build) | 3 | `soft-landings.js:72` (L1 note), `:96` (L2 worked example), `components/labs.js:183` (landing readout), `:314` (strobe readout) | Answers appear on screen just before the questions that ask for them, in places the spec didn't ask for: (a) Lesson 1's predict-reveal note gives "3600 J and 2400 J", the answers to `mo-ke-light` and `mo-compare`. (b) Lesson 2's worked example ends with a sentence that isn't in A6: "Run C … EFH is 4.72 m, about 11.9 times Run B's", the answers to `im-efh-flat` and `im-ratio`. (c) The landing bench prints impulse, average net force, the snow's push and × body weight; B3 lists none of these. Run A gives `im-snow` (1560 N) and `im-bw` (2.12); 0.10 s gives `im-stiff`. (d) The spin strobe prints "0.597 m above the lip, at 0.349 s", the answers to `cm-peak-t` and `cm-peak`. **Spec part:** A6's worked examples use the same numbers as the guided items that follow (`mo-p/px/py`, `im-perp/efh-slope/j/favg`, `co-total/stick/ke-before/ke-lost`, `cm-height`). | A student opens #spin, presses "Straight air", reads "0.597 m … 0.349 s" and types both answers without working. | **Build:** (a) drop the J values from the note (keep "the lighter, faster skier has more energy"); (b) remove the added Run C sentence; (c) show only what B3 lists (zone, touchdown, v⊥ and EFH, the F–t triangle, which already shows the average line); (d) show the peak in the drawing only, or after `cm-peak` is answered. **Spec (optional, authoring):** give the guided items different numbers from the worked example. |
| I2 | important (build) | 4 | `components/labs.js:303` (`strobe`, `ang = 360 * f`) | "360" rotates the stick figure in the side-on picture plane, so the frames show an inverted skier doing a flip. In freestyle skiing a 360 is a flat spin about the vertical axis. The drawing misnames the trick, and it shows an inverted aerial the lesson never discusses. | The #spin strobe with "360" shows the skier upside down mid-air (screenshot `spin-360.png`); one inverted frame's head dips below the deck line. | Draw the 360 as a turn about the vertical axis: keep the figure upright and show the turn by foreshortening (skis shortening to end-on and back) or a facing marker that swaps sides. The center-of-mass dot and traces stay as they are. |
| N1 | nit | 8 | `logic/model.js` practice and final prompts | "A 80 kg skier", "A 85 kg skier": 52 generated prompts use "A" before 80 and 85. | `p-mo-p`, `f-co-stick` round A: "A 80 kg skier at 2.5 m/s…" | Use "An" before 8, 11 and 18. |
| N2 | nit | 8 | `soft-landings.js` opening `meta` | Says "about 2½ hours"; A1 says about 2¾ hours. | Opening screen. | "about 2¾ hours". |
| N3 | nit | 3 | spin strobe | B3 says "the other traces stay drawn". The lab draws a trace only after its move has been viewed, so at first only straight air shows. | Open #spin: one trace, not three. | Draw all three traces from the start (the readout already says they coincide), or keep it as it is and say so in B3. |
| N4 | nit | 8 | landing bench drawing | The dashed "along the snow" arrow lies on the slope line and is nearly invisible (noted in the implementation report). | Run B preset. | Offset it a few px above the surface, or draw it thicker. |
| N5 | nit (site-wide, known) | 6 | `css/whiteboard.css` | The Whiteboard/Scratch dock prints on the Landing Report (bottom right). This is the open site-wide print rule first logged in the Runoff review (N10). | Print preview of #extension. | The one-line print rule already proposed for `css/whiteboard.css`. |
| N6 | nit (spec) | 3 | `cm-line` hint 2 | "(0 + 100) ÷ 100" is effectively the answer at hint 2. | `cm-line`, second hint. | Hint 2: "Put the skier at 0: (75 × 0 + 25 × 4.0) ÷ (75 + 25)", leaving the arithmetic to the student. |
| N7 | nit (kit, latent) | 1 | `lesson-kit/quantity.js` `quantityText` | A non-round value of 1000 or more would display in e-notation ("1.47e+3 N"). No current item hits it, and the lab's own `N()` is fixed. | `quantityText(1472.56, 'N')` | Use the same `Number(toPrecision(3))` fix in the kit, with a test in `test-quantity.mjs`. |
| N8 | nit | 4 | `REFS` (OpenStax) | A11 asks the implementer to record the section links; the lab links only chapter 8's introduction. | Sources list on the report. | Add the 8.1–8.6 section links, or leave it as a chapter citation. |

## Spec vs build

- **A1 metadata:** the name, id, role, jump and artifact are as specified. The time estimate differs (N2).
- **A2 objectives:** shown as plain-language bullets on each lesson card, condensed from A2's wording.
- **A4 context and disclaimers:**
  - The facts (EFH, design, why, force) are worded as A4 has them, with their F-numbers.
  - The F10 figure is stated once.
  - Disclaimer 1 is on every mission and the report; 2 is beside the EFH bar, after the facts, and in the report; 3 is on the opening and the report; 4 is beside the landing bench and the spin strobe.
  - check-site enforces all four strings.
- **A5 model:** every A5 value was recomputed from scratch and matches, including the zone edges and the cliff (0.59 → 4.64 m).
- **A6 lessons:**
  - The hooks are word for word, and the predict prompts, worked examples and practice pools match (99/19/100/175/80 distinct sheets), as do the badges.
  - **Deviations, not approved:** the added Run C sentence in L2's worked example (I1b); L1's predict note with J values (I1a); L1 shows the bench before its worked example (A6 has the worked example first; harmless).
- **A7 bank:**
  - All 67 items are present with the spec's ids, and no extras.
  - The keys match within each item's window. `cm-peak` and `cm-peak-t` are keyed from the shown v_y 3.42, as A7's rule says.
  - `mo-write` carries B1.
- **A8 misconceptions:** every spec trap fires with its code.
- **A9 assessment:** 12 items, rounds A–D equal to the A9 table, pass mark 10, a new round after a fail. The Landing Report has every A9 block, prints on one Letter page in black, and clamps long written answers to 6 lines (by design).
- **B1 placement:** as specified.
- **B2 reuse:** the kit change (four unit kinds) is as specified, with a test that no spelling resolves to two kinds.
- **B3 interactives:**
  - **Deviations, not approved:** extra numeric readouts on the landing bench and the spin strobe (I1c, I1d); the 360's drawing (I2); traces drawn only once viewed (N3).
  - **Within B3:** the momentum bench's "compare" toggle is consistent with its preset.
- **B4:**
  - **Rewards:** the rewards row uses `min_attempts` 5. That matches Frame by Frame's form, which B4 asks for.
  - **Wiring:** the report groups and the activity entry are as specified.
- **B5, B6, B7:** met, except N5 (site-wide print) and the I1/I2 changes above.
- **B8 non-goals:**
  - No technique, speed, sizing or equipment advice.
  - No skier-to-skier collisions.
  - No angular momentum.
  - I2's inverted figure is a drawing problem, not advice.

## Evidence log

- **Independent recompute** (`scratchpad/review/sfl-review.mjs`, my own; it doesn't import the lab's model):
  - What it covers:
    - A5 from first principles (deck, slope and flat touchdown by quadratic)
    - the zone edges by bisection
    - all 54 number keys against the spec's A7 values
    - the kit checkers on the lab's live question objects (three-figure answer, N·s ↔ kg·m/s, kN, kJ, cm, km/h, ms, deg, missing unit, wrong-kind unit, every spec trap, a random wrong value, the opposite sign)
    - 12 choices (one right, distinct, coded feedback, 4 options)
    - bank ids against the spec, both ways
    - every sheet of every practice pool recomputed from its own prompt, with the distinct-sheet counts
    - all 4 final rounds recomputed from their prompts and compared with A9's table, with traps checked
  - Result: `2601 passed, 0 failed`.
- **Spec key script:** `Checks: 688 passed, 0 failed.`
- **Suites:**
  - `node scripts/test-soft-landings.mjs` → `168/168 passed`
  - `node scripts/check-site.mjs` → `700/700 checks passed.`
  - `test-quantity` → `71/71 passed`
  - `test-sports` → `57 passed, 0 failed`
  - Every other offline suite exited 0 (live-Supabase suites not run).
- **Browser run-through** (headless Chrome, scratchpad puppeteer-core, local server) → `46/46 browser checks passed.` `console errors: []`. It covered:
  - each lesson, with 2 wrong answers then right
  - a reload
  - the final failed at 9/12, then passed at 10/12
  - the Landing Report from saved answers, printed on 1 Letter page (filled, long answers, blank), all black
  - 390 px width
- **Keyboard and reduced-motion pass** (`sfl-kbd.mjs`) → 26/26. It covered:
  - each predict locked by Space, Tab and Enter
  - every tool control labelled
  - arrow keys moving sliders, with the readout updating and a 3 px focus outline
  - segmented controls by arrow keys
  - aria-live on every tool
  - an answer checked by Enter, with polite live feedback
  - no running animations under reduced motion
- **Screenshots looked at:**
  - opening, each mission top
  - the five tools at 1280 and 390 px
  - the 360 and grab strobes
  - the final, the Landing Report on screen and as a printed PDF
- **Sources:**
  - arXiv 1611.04448 (ar5iv) read: F1, F2, F3, F4, F7, F8, F9 and F10 match word for word. F5 says "less than 30° (assumed to be the practical limit for the snowcat)", which matches the lab's wording. F6 says "approximate volume 100 m3", consistent with "about 100 m³".
  - **Standards:** HS-PS2-2 and HS-PS2-3 (text, boundaries, clarification) match. The AP Physics 1 page lists Unit 4 Linear Momentum at 10%–15% of the multiple-choice section. HSN-VM.A.3 (+), HSA-CED.A.4 and HSG-SRT.C.8 match.
  - **Unit skills:** the course map's 13 skills for the four topics equal the 13 tracked.
- **Hints and solutions:** each number item has 3 hints and a solution. The kit's `ask.js` holds the solution back until two tries or all the hints (tutors can allow it any time), as in every lab.

## Not verified

- **The Löfquist & Björklund 2020 article (PMC7745909: F11–F15, and the F16 citation):** the PMC page returned a reCAPTCHA page to the fetcher, and a request through the Europe PMC API was blocked by this session's permission settings. These quotes rest on the brief's record (read 2026-12-10). The owner may want to spot-check F11 ("1446 ± 367 N (2.04 ± 0.46 times body mass)") and F15 in a browser.
- **Signed-in behaviour** (live Supabase progress, XP, the `soft-landings.final` assessment): the live suites weren't run, and the SQL hasn't been re-run.
- **A real screen reader** (VoiceOver, NVDA): only ARIA structure and announcements were checked.

## Changes made during review

None.

## Fixes applied (2026-12-11)

The owner approved: "approve fixes I1, I2, N1, N2, N4, N6". **B1 is still open**: it needs a spec addendum through `author-mathlete-lesson`. N3, N5, N7 and N8 were not taken up.

| Finding | What changed | Where |
|---|---|---|
| I1a | The prediction note now says the lighter, faster skier has more energy because speed is squared in ½mv². It gives no J values. | `soft-landings.js` (Lesson 1) |
| I1b | Lesson 2's worked example ends as A6 does. The added sentence with Run C's EFH and the ratio is gone. | `soft-landings.js` (Lesson 2) |
| I1c | The landing bench readout shows only what B3 lists: where the run lands, the touchdown, v⊥ and EFH. The impulse, average net force and the snow's push are removed. The force–time triangle's average line is labelled "average force (area ÷ time)", and its description gives no force or impulse values. The live announcement gives the impact time instead of the force. | `components/labs.js` (`landingBench`, `ftPlot`) |
| I1d | The spin strobe's readout says "the same parabola in every move". Its announcement and its drawing description give no peak height or time. | `components/labs.js` (`strobe`, `spinStrobe`) |
| I2 | A 360 now turns about the vertical axis. The figure stays upright, the skis shorten to end-on and back, and a small nose mark shows which way the skier faces. The center-of-mass dot and traces are unchanged. | `components/labs.js` (`figure`, `strobe`); `.sfl-nose` in the CSS |
| N1 | Every prompt uses "an" before 8, 11 and 18 (e.g. "An 80 kg skier"), across all prompts, practice sheets and final rounds. | `logic/questions.js` (`an`, `An`) |
| N2 | The opening says "about 2¾ hours" (A1). | `soft-landings.js` |
| N4 | The dashed along-the-snow arrow is drawn 7 px above the surface, so it's visible. | `components/labs.js` |
| N6 | `cm-line` hint 2 now reads "Put the skier at 0: (75 × 0 + 25 × 4) ÷ (75 + 25)." This replaces A7's "(0 + 100) ÷ 100.", and the change is recorded here for the spec addendum. | `logic/questions.js` |

`index.html` loads `soft-landings.css?v=3`. `scripts/test-soft-landings.mjs` gained 10 checks for these fixes.

**Checks after the fixes:**
- `node scripts/test-soft-landings.mjs` → `178/178 passed`
- `node scripts/check-site.mjs` → `700/700 checks passed.`
- Independent recompute (`sfl-review.mjs`) → `2601 passed, 0 failed`
- All 45 offline suites exit 0.
- Browser run-through → `46/46 browser checks passed.` `console errors: []`. The spin check now confirms: "x = 11.6 m | same parabola | no peak" for all three moves.
- Keyboard and reduced-motion pass → 26/26.
- **Screenshots looked at:**
  - the 360 strobe: upright, skis foreshortening, nose marks
  - the landing bench: four readouts, the along arrow visible, the average line without a value

**Verdict after the fixes:** still **FAIL** until B1's spec addendum is made and built. With B1 fixed, the remaining open nits (N3, N5, N7, N8) would leave no category below PASS.

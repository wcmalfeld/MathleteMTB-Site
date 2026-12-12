---
slug: physics-u4-work-energy-and-power
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/physics-u4-work-energy-and-power-implementation.md
reviewed_on: 2026-12-11
---

# Review: Speed Without Pedals

**Spec:** `lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md` · **Lab:** `learning-lab/speed-without-pedals/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Spec A10.1 script 1028/1028. All 55 A10.2 lesson rows (answers, shown values, traps) match the lab, 0 mismatches. All 4 final rounds match. Every practice sheet was recomputed from its own prompt's numbers, 0 mismatches. |
| 2 | Answer keys and checking | NEEDS REVISION | Equivalent forms are accepted (kJ, commas, spaced thousands, e-notation, ms^-1, watts, %, ×). Random wrong values (×1.37, ×0.61, ×−1) are rejected, and wrong-unit and no-unit inputs get named codes. **But "N·m" and "J/s", the units the workbench itself teaches, come back "unreadable" (I1).** |
| 3 | Instructional quality | PASS | The hooks and predictions match A6 word for word. Prompts and worked examples match A7/A6, apart from three display nits. Every lesson follows the framework's sequence. No hint 1 or 2 gives away its answer. |
| 4 | Sport authenticity and honesty | NEEDS REVISION | The facts match brief F1–F16. The UCI results page was re-verified (191 m, 17.028 s, 19.100 s, Durban). **But SPRING_FACT turns one product's stroke range (F16) into a claim about all coil rear shocks (I2).** |
| 5 | Curriculum alignment | PASS | The 14 Unit 4 skills in physics.mjs are exactly the 14 tracked. Each skill has 4–8 kinds, and the final covers all 14. The AP and NGSS links resolve. |
| 6 | Functionality | PASS | Lab tests 169/169, energybars 22/22, quantity 89/89, check-site 715/715. A browser walkthrough of all 4 lessons, a reload, the final (failed at 12/16, then passed at 13/16 in round 2), the ledger and the report showed no NaN, undefined or console errors. |
| 7 | Accessibility | PASS | At 390 px on every route: no unlabelled controls, no targets under 44 px, no sideways scroll. The SVGs have role img and labels, aria-live regions are present, the ledger's tab order is logical with a visible focus ring, and reduced motion jumps straight to the result. |
| 8 | Student experience | PASS | The story holds together across the lessons (coast → stall → pump → climb). Feedback names the mistake and stays encouraging. Two nits: the report repeats slips, and the ledger bench shows two answers early. |

**Overall verdict: NEEDS REVISION.** There are no blockers. Two categories have an important finding each, and both are small build fixes. Everything else passes.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | 2 | `lesson-kit/quantity.js` (unit table); taught at `logic/workbench.js:15,17,58` | The checker doesn't recognise newton-metres or joules per second, though the lesson teaches "1 J = 1 N·m" and "1 W = 1 J/s". It isn't counted as a try, but the reply ("Type a number and its unit…") contradicts the lesson. | `1630 N·m`, `1630 N m`, `1630 Nm` and `157 J/s` all come back *unreadable*. | In the kit, add `N·m / N*m / N m / Nm` as energy (= J) and `J/s` as power (= W). Add collision checks so `N` and `N/m` stay distinct, plus test-quantity cases. |
| I2 | important | 4 | `logic/model.js:36` (SPRING_FACT, shown in L2 Activity 3) | "Coil rear shocks are sold in strokes from 37.5 mm to 75 mm (F16)" generalises one product's sizes to all coil shocks. The brief scopes F16 to one product. | The student reads it as an industry-wide range. | "One coil rear shock is sold in strokes from 37.5 mm to 75 mm (F16); …". |
| N1 | nit | 3 | `logic/questions.js:299` (co-where) | The prompt says "that 125.44 J"; A7 says "125 J". | Shows four significant figures where the spec rounds. | Leave it (it's the exact model value) or round it in the display. |
| N2 | nit | 3 | L2 worked example (lesson card) | Shows "≈ 1050 J" where the spec's example says 1048 J. | Display rounding differs from the spec. | Show 1048 J, as A6 does. |
| N3 | nit | 3 | L3 worked example | Says "0.0510 m/s faster" where the spec says 0.05 m/s. | A trailing zero suggests false precision. | Show 0.05 m/s. |
| N4 | nit | 4 | `components/labs.js:159` | The energy bench label "0.8 m (the UCI's tallest minimum, F4)" is awkward. | It's unclear what a "tallest minimum" is. | Use the prompt's wording: "0.8 m (UCI: rollers up to at least 80 cm, F4)". |
| N5 | nit (spec) | 4 | Spec A6 L4 worked example (line 302); lab mirrors it | "a national-level racer averaged 3.6 W/kg", but F9 is a mean over 7 riders. POWER_FACT in the lab already says "riders averaged". | One sentence describes one rider. | **Authoring:** say "national-level racers averaged" in the spec, then mirror it in the build. |
| N6 | nit | 8 | Report | Slips appear three times: the stats tiles, "Slips by kind" and "Mistakes that came up". | Repetitive on a one-page artifact. | Drop one of them, or merge two. |
| N7 | nit | 2 | `lesson-kit/quantity.js` | `3.27 min`, `1.43 MJ`, `8 crests` and `×4` are unreadable. None of them is the requested form, and none is counted as a try. | A student answering in minutes gets "unreadable" rather than "use seconds". | Optionally add `min` → wrong-unit (time) and `MJ` → energy. |
| N8 | nit (spec) | 8 | Ledger bench (L3) | The bench shows the stall roller (8) and the after-value before co-count and co-after are asked. This is the spec's B3 design. | The answers are visible before the questions. | **Authoring:** decide whether B3 should hide those readouts until answered. |
| N9 | nit (spec) | 4 | pu-when (A7) vs B8 | B8 says the model "doesn't teach how or when to pump". pu-when asks "In this model, when should the legs push hardest…". The build matches A7 exactly, and the "In this model" framing limits it. | A mild tension with the spec's non-goal. | **Authoring:** either keep it and add a note to B8, or reword the prompt as "where does the model's pump add energy". |

## Spec vs build

- **A1–A3 (metadata, objectives, prerequisites):** built as specified: the lab id `speed-without-pedals`, the 14 objectives, and the prerequisites on the start screen. No deviation.
- **A4 context and disclaimers:** FICTION_NOTE, PUMP_NOTE, PHYSICS_NOTE and MODEL_NOTE appear where B6 requires them, and check-site enforces them. Deviation: I2 (SPRING_FACT wording goes beyond F16).
- **A5 model:** 80 kg (66 + 14), C_rr 0.02, F_rr 15.68 N, 125.44 J per roller, mgh 392 J, pump 150 J. Coasting from 6.0 m/s stalls on roller 9, pumping gives 6.05 → 6.49 m/s, and the climb is 156.8 W. All computed from the model. No deviation.
- **A6 lessons (4):** the hooks, predictions, worked examples and activities match. Deviations: display rounding only (N2, N3).
- **A7 question bank:** every id is present, and the prompts and options match. Deviation: N1 (display). pu-when matches A7 (see N9 for the spec-level note).
- **A8 misconceptions:** every trap code is named in feedback (lab tests, plus the browser run with deliberate wrong answers).
- **A9 assessment:** 16 items, pass mark 13, 4 rounds. A failed round shows the not-yet message and the new-round button, and a pass certifies. The ledger records the final. No deviation.
- **A10 answer keys:** fully reproduced (see the evidence log).
- **B1–B7 (placement, kit reuse, interactions, progress, visuals, disclaimers, acceptance):**
  - Built on the mission shell.
  - The kit gained energybars.js plus quantity units (power, W/kg, N/m), and the kit names no lab (check-site).
  - The site is wired in activities.mjs, rewards.sql and the topic pages.
  - Deviation: none, apart from I1, which is a gap in the kit's units rather than a spec deviation.
- **B8 non-goals:** respected, with the N9 note.

## Evidence log

**Re-run for this review (2026-12-11):**
```
node scripts/test-speed-without-pedals.mjs   → 169/169 passed
node scripts/test-energybars.mjs             → 22/22 passed
node scripts/test-quantity.mjs               → 89/89 passed
node scripts/check-site.mjs                  → 715/715 checks passed.
```
All 47 offline suites passed in the same session, with no code changes since. The live-Supabase suites were not run.

**Independent scripts (scratchpad, not repo):**
- **rv-math.mjs:** the spec's A10.1 script gives 1028/1028. It also parsed the spec's printed A10.2 table and compared it with the lab's `questions.js` output: 55/55 lesson rows matched (answer, shown values, traps), all 4 final rounds matched, and the f-wk-sign key is correct. Each practice sheet's answers were recomputed from its own prompt numbers: 0 mismatches.
- **rv-check.mjs (answer checker):**
  - Accepted: `1631 J`, `1.63 kJ`, `1630J`, `1,630 J`, `−157J`, `−0.157 kJ`, `20.4 km/h`, `ms^-1`, `m s⁻¹`, `70 kN/m`, `7e4 N/m`, `70,000 N/m`, `157 watts`, `2.38 W kg^-1`, `20%`, `4x`, `196000 J`.
  - Rejected with codes: no-unit; wrong-unit for `70 000 N` (wanted N/m) and `2.38 W` (wanted W/kg); decimal-not-percent.
  - Random wrongs (×1.37, ×0.61, ×−1): none accepted.
  - Unreadable: `N·m`, `N m`, `Nm`, `J/s` (I1); `min`, `MJ`, `crests`, `×4` (N7).
- **rv-hints.mjs:** no hint 1 or 2 contains its own answer.
- **rv-text.mjs:** every visible string was dumped and compared with A6/A7 and brief F1–F16.
- **rv-e2e.mjs (puppeteer + local Chrome):**
  - All 4 lessons completed, with deliberate wrong answers getting named feedback.
  - Reloading kept 4/4 missions.
  - Final round 1 (4 wrong) scored 12/16 and showed the not-yet message and "Start a new round". Round 2 (3 wrong) certified at 13/16.
  - The ledger shows "final 13 of 16, round 2". The report renders (rv-report.png).
  - No NaN, undefined, null or console errors.
- **rv-a11y.mjs (390 px, every route):** 0 unlabelled controls, 0 targets under 44 px, scrollWidth 390. The SVGs have role img and aria-labels. Tabbing through the ledger bench is in order, with a 3 px focus outline.
- **rv-rm.mjs:** with reduced motion, Run jumps to roller 9 at once. With normal motion it animates (roller 5 of 10 at 3.4 s).
- **Screenshots looked at:** rv-report.png, rv-final-fail.png, rv-final-pass.png.
- **Links:**
  - 17 of the 19 cited URLs return 200.
  - The UCI results page was re-read: 191 m, 17.028 s / 19.100 s, Durban.
  - physics.mjs Unit 4 skills were compared with `questionKinds()` and activities.mjs: 14 = 14.

## Not verified

- **UCI pump-track guide PDF quotes (F1–F4, F15):** the PDF's text couldn't be extracted here (encoded fonts; no pdftotext). These rest on the approved brief.
- **BLS career pages (×2) and the CCSS standards links (×2):** the sites block automated requests (403/511).
- **A real screen reader pass:** only the DOM and ARIA structure was checked.
- **Signed-in progress and XP:** the live-Supabase suites weren't run, by rule, and the rewards rows aren't applied until the owner re-runs the SQL.
- **Physical printing:** only the PDF render was checked, during implementation.

## Changes made during review

None during the review itself. The owner then approved fixes I1, I2, N1, N2, N3, N4, N6 and N7 (2026-12-11), and they were applied as below. N5, N8 and N9 are spec-level and were not changed; they would go to authoring.

## Approved fixes applied (2026-12-11)

| # | File | Change |
|---|---|---|
| I1 | `learning-lab/lesson-kit/quantity.js` | Added `N·m` / `N m` / `Nm` / `N*m` / `N.m` as energy (= J) and `J/s` as power (= W), with display names. |
| N7 | `learning-lab/lesson-kit/quantity.js` | Added `min` / `mins` / `minute` / `minutes` as time (× 60) and `MJ` as energy (× 10⁶). They are converted like every other unit of the right kind. `8 crests` and `×4` are number answers outside this module and were left as they are. |
| I1, N7 tests | `scripts/test-quantity.mjs` | 13 new checks: the new units and their factors; `1630 N·m` = 1630 J; `157 J/s` = 157 W; `3.27 min` = 196 s; `1.43 MJ`. Collision checks: N·m is wrong-unit against N, N/m and N·s, `N m^-1` stays a stiffness, and J and J/s are wrong-unit for each other. |
| I2 | `learning-lab/speed-without-pedals/logic/model.js:36` | SPRING_FACT now reads "One coil rear shock is sold in strokes from 37.5 mm to 75 mm (F16); …". |
| N1 | `logic/questions.js` (co-where) | "Where did that 125 J go?", as in A7. |
| N2 | `speed-without-pedals.js` (L2 worked example) | KE is now computed as KE0 − mgh = 1048 J, and the crest speed derives from it (5.12 m/s). This replaces a typed 5.12 that gave ≈ 1050 J. |
| N3 | `speed-without-pedals.js` (L3 worked example) | The speed gain is shown to two decimals: "0.05 m/s faster". |
| N4 | `components/labs.js:159` | The bench label now reads "0.8 m (UCI: rollers up to at least 80 cm, F4)". |
| N6 | `speed-without-pedals.js` (stats) | Removed the nine slip tiles from the completion and report stats. Slips now appear once, grouped, in "Slips by kind" (spec B: "slips by misconception (grouped…)"). The kit's "Mistakes that came up" list stays: it names the specific misconceptions. |

**Checks after the fixes:**
```
node scripts/test-speed-without-pedals.mjs   → 169/169 passed
node scripts/test-quantity.mjs               → 102/102 passed   (was 89)
node scripts/test-energybars.mjs             → 22/22 passed
node scripts/check-site.mjs                  → 715/715 checks passed.
all offline suites (live-Supabase ones skipped) → 47 suites, 0 failing
```

**Browser (puppeteer, local server):**
- The dumped page text shows the new wording: "≈ 1048 J", "0.05 m/s faster", "Where did that 125 J go?", "One coil rear shock…" and "UCI: rollers up to at least 80 cm".
- At 390 px, the report's stat tiles have no slip rows, and "Slips by kind" is shown once.
- No NaN or undefined, and scrollWidth is 390.
- The only network error is the git-ignored `js/supabase-config.js`, which is missing on every page when served locally.

Categories 2 and 4 would now rate PASS, but that is for a re-review to confirm. The lesson awaits the owner's Gate C.

## Gate C

**Signed off 2026-12-11** by the owner, in chat: "sign off speed without pedals". That covers:
- Speed Without Pedals itself, with the approved fixes above (I1, I2, N1, N2, N3, N4, N6, N7)
- the kit changes from the build and the fixes: `lesson-kit/quantity.js` (power, W/kg and stiffness units, spaced thousands, no e-notation; then N·m, J/s, MJ and minutes) and the new `lesson-kit/energybars.js`

Left open, outside this sign-off:
- N5, N8, N9: spec-level nits, not applied (for `author-mathlete-lesson` if wanted)
- not verified: the UCI guide PDF quotes, the BLS and CCSS links, a real screen reader, signed-in progress, physical printing
- the SQL re-runs: `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`
- the commit

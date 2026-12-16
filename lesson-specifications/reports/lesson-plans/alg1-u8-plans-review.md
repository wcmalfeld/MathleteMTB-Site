---
course: alg1
unit: 8
stage: lesson-plans-review
status: signed-off
verdict: needs revision (fixes applied)
fixes_approved: "approve all fixes, I1 option a, N1 option a" (2026-12-15)
reviewed_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u8-quadratic-equations-and-functions.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u8-plans.md
lab: learning-lab/pump-track-architect/ (routes #graph, #crest, #mark, #precision, #build)
gate_p: approved 2026-12-15 ("approve the Unit 8 plans")
signed_off_by: owner
signed_off_on: 2026-12-15
sign_off_note: "Unit 8 plans signed off" (given while the independent re-check was still running)
---

# Algebra 1 Unit 8: Quadratic Equations and Functions, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails, and there are no blockers. Every answer in the five plans was recomputed with the kit and is correct. Five categories need revision, because of eight important findings:
- **I1.** Under the plan's own two-night rule, some next-day review questions ask about lab sections students haven't done yet. The night-2 calendar doesn't fit the unit either.
- **I2.** Lesson 5's night 2 is heavier than P11 allows, and night 1 is light.
- **I3.** Two check items are worked in class before students try them: 8.4 Teach 3 (c) and 8.5 Teach 3 (c).
- **I4.** Two 8.3 misconception rows are 8.3 check items, each with its slip and its fix.
- **I5.** 8.3 repeats its own items: one exit question, three practice items and a guided example.
- **I6.** Three unstripped 8.3 `ifWrong` lines give away part of an answer.
- **I7.** Two 8.5 resource items reuse the lab's fence numbers.
- **I8.** 8.1 Teach 3 and 8.4 Teach 1 hold more than their minutes allow.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-u8/`) and didn't use `checks/u8.mjs` as its math check. It ran that script only to compare (622 passed).
- It read the whole Pump Track Architect lab in code:
  - `logic/questions.js`: all five lessons (77 graded items), all six sheets of each of the five practice generators, and the four certification rounds, generated in Node
  - `logic/roller.js` and `logic/workbench.js`
  - `components/labs.js` and `components/build.js`: every preset and slider range
  - `pump-track-architect.js`: the sections and cards
  - the kit's `missions.js`: badge rules, practice sets and the final unlock
- It also read the spec `pumpTrackArchitect.md` and `content/classes/activities.mjs`.
- **The reviewer's scripts:**
  - `math.mjs`: every question paired with its answer, through the kit's `quadratic.js` and `factor.js`
  - `eq.mjs`: every written equality chain
  - `overlap.mjs`: a letter-blind scan of quadratics by location, compared as monic polynomials. This catches multiples and equations rearranged to "= 0". It also compares root sets, and lists what only a free slider can show.
  - `preworked.mjs`: assessed items that also appear in teaching or resource fields, or in another assessed item, in the same plan
  - `traps.mjs`: a census of trap codes
  - `counts.mjs`: minutes, checks and practice mix
  - `strip.mjs` and `leak.mjs`: a simulation of `lesson_without_answers()` and a scan of the public output
  - `render.mjs`: renders from disk

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** (nit N2) | `math.mjs` makes 345 assertions, and all 345 pass. They cover every warm-up, foundation table and worked example, check, guided step, practice item, exit item, activity card, homework review and challenge. The checks recompute vertices, roots, discriminants, exact roots, decimals to the stated places, tables, factorizations and the fence and projectile results. `eq.mjs` finds 12 true identities and 86 true numeric chains. Its 19 "not equal" results are equations to be solved, plus one deliberate misconception slip; each was read by hand. All five graphs (6 curves) match their functions and labeled points, checked by hand and in screenshots. The planner's script also passes (622). One loose sentence (N2). |
| 2 | Evidence alignment | **NEEDS REVISION** (I3, I4, I5) | Every plan has the parts P1–P12 ask for. Each has a 4-item warm-up from real earlier topics, three all-student checks with thinking time and an `ifWrong`, and model → together → try → try with a find-the-mistake. Each has why-questions, table, graph and three forms linked, 7 misconceptions and 3 exit items. But two checks are pre-worked (I3), two misconception rows are check items (I4), and 8.3's exit and practice repeat its own checks and examples (I5). |
| 3 | Lab fit | **NEEDS REVISION** (I1, I2, I7; nits N1, N4, N6, N7) | `homework.lab` is `pump-track-architect` in every plan, and each topic maps to the right lesson. Every trap code each lesson uses, its practice generator included, is taught in that topic's plan (§3). The night split points match the lab's real card boundaries. No class question is a lab item: 587 class quadratics were checked, with 0 root-set coincidences, and every same-polynomial hit is listed in §4. But the review questions and the night-2 calendar don't fit (I1). Lesson 5's night 2 is too long (I2). And two 8.5 resource items reuse lab fence numbers (I7). |
| 4 | Timing | **NEEDS REVISION** (I8; I2) | All five total 50 (5/3/8/8/9/7/5/5; 5/3/9/8/8/7/5/5; 5/3/8/9/8/7/5/5; 5/3/9/8/8/7/5/5 twice). Most stages are full but feasible. 8.1 Teach 3 and 8.4 Teach 1 are not, and 8.1's exit and homework launch are over-full (I8). Practice climbs from concept to standard to MTB to challenge in every plan. |
| 5 | Curriculum | **PASS** | Every course-map skill is an objective and is taught:<br>• 8.1: `graph-parabola`, `effect-of-a`, `read-features`, `recognize-parabola`, `equation-forms`<br>• 8.2: `find-vertex`, `axis-of-symmetry`, `interpret-vertex`<br>• 8.3: `zero-product`, `standard-form-first`, `interpret-roots`<br>• 8.4: `use-formula`, `discriminant`, `choose-method`<br>• 8.5: `projectile-motion`, `maximize-minimize`, `reasonable-answers`<br>The standards are HSF-IF.C.7a, B.4 and C.8a; HSA-REI.B.4b; HSA-SSE.B.3a; HSA-CED.A.1; and HSF-IF.B.5. Each exists and fits its topic. Every warm-up `from` is a real earlier topic id or `prior`, and each warm-up reviews earlier material only. |
| 6 | Sport honesty | **PASS** | MTB practice is 17%, 17%, 17%, 15% and 17%. Every MTB number is labeled fictional or simplified. The real-world statements match the spec and the lab's notes: roller size from one trail's drawings, riders pumping without pedaling, a symmetric crest, a fenced work area, and dirt thrown from a tire, with the model's limits named. The lab has no research brief in `curriculum/mtb-research/`, only a line in `used-concepts.md`. No brand appears (Crankworx isn't named). |
| 7 | Access | **PASS** (nit N6) | Support, extension and ELL notes are concrete and topic-specific: a three-forms card, pre-filled tables, a step card for −b/2a, a formula frame, a perfect-squares list, a pen diagram and sentence frames. The lab's words are glossed: roller, dip, crest, baseline, marker, height line, Δ, construction zone, existing boundary, roost and the level names. "Span" and "berm" are not (N6). Every graph has a caption that works as a text alternative. US spelling throughout. |
| 8 | Technical and privacy | **NEEDS REVISION** (I6; I3 and I4 also leak; nit N3) | The build passes, and check-site passes 837/837. Renders: 10 of 10 with 0 errors, no page overflow, no raw markup and no formula block that scrolls. The public `lessons.json`, the five pages and the unit report hold no answers (the 10 string matches are all general notation). The SQL strips every answer field the plans use. But unstripped text gives an unverified teacher part of four check answers (I6) and the verdicts of I3 and I4. One stage name holds math (N3). |

## 2. Findings

### Blockers

None.

### Important

- **I1. Next-day review questions and the night-2 calendar don't fit the two-night pattern** (`homework.review` in 8.1–8.3, and `NIGHTS`).
  - **The rule.** The plans set night 1 tonight. Night 2 waits for an evening with no new lab night, in a fixed order, "never on top of another lesson's night 1". `FOLLOW` puts each plan's two review questions in the *next* lesson's warm-up.
  - **So the next day, students have done night 1 only, but some review questions draw on night-2 cards:**
    - **8.2 `review[1]`** is the lab's `cr-dip`, in Lesson 2's "Missions" card (night 2).
    - **8.3 `review[1]`** is the lab's `mk-kc2`, in Lesson 3's knowledge check (night 2).
    - **8.1 `review[0]` and `[1]`** are the graded items `gr-steeper`, `gr-ints` and `gr-domain`, in "Missions 3–5" (night 2). Students did see the same comparison and the domain note in night 1's workbench and designer. That is partial cover only.
    - 8.4's and 8.5's questions are night-1 items, apart from 8.5 `review[1]` (the roost, night 2). That one goes with Unit 9, by which time night 2 is likely done.
  - **The calendar.** Five night-2 sessions of 25–30 minutes have to fit evenings with no new lab night. In a 5-lesson unit, that is roughly a weekend plus the review and test evenings, about four evenings. So either one evening carries two sessions (50–60 minutes, beyond P11), or night 2 of the later lessons lands after the unit test. The knowledge checks and practice would then come after the assessment they should prepare for. The Final Design Challenge also waits on all five night-2 badges.
  - **Fix (owner's choice):**
    - (a) Keep the pattern. Draw every review question from night-1 cards (each lesson has suitable items), and state the calendar honestly in `NIGHTS`, for example "night 2 may follow the unit test".
    - (b) Set both nights on consecutive evenings, so the lab runs about five school days past the class lessons. The review questions then move to the lesson after night 2.
    - (c) Make night 2 a stated catch-up and spaced-practice block, with the badge (and the certification) as an optional goal, and keep (a)'s night-1 review questions.
- **I2. Lesson 5's night 2 breaks P11, and the split isn't balanced** (8.5 `homework.assign` and `minutes`).
  - **Night 1 is light:** Challenge A, with 7 graded items and the blueprint.
  - **Night 2 is heavy:**
    - Challenge B (5 graded items and the roost explorer)
    - Challenge C (the final designer, 2 graded items and a written response)
    - the knowledge check (3)
    - practice (2)

    That is 12 graded items, a written response and two simulations. At the lab's own rate (50–60 minutes for 17 items), night 2 is about 35–45 minutes against the plan's "25–30".
  - **Fix:** split after Challenge B. Night 1 becomes Challenge A and B (12 items, about 25–30 minutes), and night 2 becomes Challenge C, the knowledge check and practice (about 20–25). This also puts the roost, 8.5's second review question, in night 1. Lesson 1 is lopsided the other way (N7).
- **I3. Assessed items worked in class before students meet them** (P5):
  - **8.4 Teach 3 check (c)** asks students to choose a method for an equation. The same equation is named, with its method, in:
    - the foundation's "Choosing a method" paragraph (as the example that "factors at once")
    - Teach 3's `expect` line, said aloud just before the check

    The check then tests recall. Both texts are also unstripped (category 8).
  - **8.5 Teach 3 check (c)** asks what went wrong with the pen model at one width. Teach 3's `teach` text works exactly that case (same model, same width) a minute earlier. `practice[7]` asks the same thing a third time.
  - **Fix:**
    - 8.4: change the foundation and `expect` examples to another equation that factors at once (not a lab item), or give check (c) a different equation.
    - 8.5: give check (c) another model or width, for example the 36 m pen from Teach 1's check, or a projectile time after landing. Give `practice[7]` a different case again.
- **I4. Two misconception rows are check items** (8.3 `resources.misconceptions[1]` and `[5]`; framework rule: misconception rows mustn't be assessed items).
  - `misconceptions[1]` ("factoring before the equation equals 0") is Teach 2 check (a)'s equation, written in its factored-looking form, with the slip.
  - `misconceptions[5]` ("losing the negative root") is Teach 2 check (c)'s equation divided by its leading coefficient. Its response writes out the factorization that answers the check.
  - Both are kept by `lesson_without_answers()`.
  - **Fix:** give both rows other numbers, not the checks' and not the lab's.
- **I5. 8.3 repeats its own items** (P8, P10):
  - **`exit[1]`** is Teach 2 check (b) multiplied by a constant, with the same solutions. The exit ticket then measures recall of a check whose answer was shown in class.
  - **`practice[5]`** is guided example 4 (Mia, a "try") multiplied by a constant, with the same solutions.
  - **`practice[6]`** is activity card 5's equation, rearranged to "= 0".
  - **`practice[11]`** (a challenge) is activity card 2's equation, rearranged. The activity answers give its roots.
  - **`guided[1]`** ("together") is Teach 3 check (a)'s equation: a constant multiple, with the letter changed and the same solutions. It isn't a spoiler, because the check comes first, but the example repeats the check.
  - **8.1, smaller:** `practice[11]` (a challenge) uses `practice[6]`'s function, and its table is a subset of `practice[6]`'s answer.
  - **Fix:** new numbers for each, avoiding the lab. Re-run the overlap scan after the change.
- **I6. Unstripped `ifWrong` lines give away part of an answer** (8.3 Teach 1 and Teach 2 `check.ifWrong`). `lesson_without_answers()` keeps `ifWrong`, and the Unit 6 rule (approved) is to word each `ifWrong` by the student's working, never by the wrong answer.
  - **Teach 1 (b):** "If (b) is missing a solution, ask what … gives" names the missing solution's factor.
  - **Teach 2 (b):** "If (b) has one solution, substitute … into the original" names the missing solution.
  - **Teach 2 (c):** "If (c) has one solution, factor instead of taking one square root" gives the shape of the answer.

  With the rest of each item trivial, an unverified teacher can read off the answers to Teach 1 (b) and Teach 2 (b) and (c). The other 37 `ifWrong` parts were read by hand and are fine.
  - **Fix:** word them by the working. For example: "If (b) is wrong, write each factor = 0 on its own line, including any factor that is just a number times x." Or: "If (c) is wrong, move every term to one side and factor completely, then check each factor."
- **I7. 8.5 resources reuse the lab's fence numbers** (the owner's "headline answer" rule).
  - **`resources.challenge[1]`** gives a maximum area and asks for the fencing. The two numbers are exactly the given and the answer of one of the lab's Lesson 5 practice site sheets (the fourth in `FENCES`), with meters for feet. The item is that sheet worked backward.
  - **`resources.extend[0]`** uses the lab's Challenge A fence length, on four sides. It asks whether the best shape is "still twice as long as it is wide", which invites students to work the three-sided case first. That case is the lab's own Challenge A answers.
  - The planner's scan compared best inputs only, so it missed both.
  - **Fix:** change the area in the challenge (so the fencing isn't any lab fence), and the fence length in the extension (to one that isn't a lab fence).
- **I8. Two teaching stages, and one exit stage, hold more than their minutes allow** (P3, P8):
  - **8.1 Teach 3 (9 minutes) holds:**
    - four graphs and the denominator slip
    - reading all three forms of the foundation parabola
    - expanding two of them to show they match, and that *a* stays the same
    - the 5-step worked example from factored form to a sketch
    - two asks
    - a four-part check
  - **8.4 Teach 1 (9 minutes)** introduces the quadratic formula *and* simplest radical form, which the unit report says no earlier Algebra 1 topic teaches. In those 9 minutes it holds:
    - the launch equation worked in full
    - two simplifying examples
    - the formula on an equation that factors
    - two named slips and two asks
    - a three-part check, two parts of which need a root simplified
  - **8.1 exit ticket and homework launch (5 minutes):** 3 exit questions in 3 minutes. The other 2 minutes hold:
    - the lab demonstration (sliders in 48ths, three-form display)
    - the four answer-box rules
    - five glosses (crest, baseline and the three level names)

    Units 6 and 7 needed the same fix (U6 I4, U7 I4).
  - **Fix:**
    - 8.1: move the worked example (factored form to a sketch) into guided practice, where Example 1 already does the same job, or into the foundation only. Move the level-name glosses to the MTB connection or the homework `assign` text.
    - 8.4: add 2 minutes for simplest radical form, for example 2 minutes from the activity (sort 4 cards, not 6) or 1 from the launch and 1 from Teach 2. Alternatively, retrieve it in the warm-up from an earlier unit if the owner's course teaches it there (the planner's open question 3).

### Nits

- **N1. Class quadratics that are multiples of lab quadratics, all with different questions** (`overlap.mjs`, §4). The planner reports this family.
  - The jump arc in 8.1 `practice[8]`, 8.3 `practice[9]`, 8.4 `guided[2]` and `practice[10]` is a multiple of a wrong option in certification round 1.
  - Three items are multiples of the polynomial in the lab's Lesson 3 knowledge check `mk-kc2`:
    - 8.2's foundation fraction example (also in Teach 2)
    - 8.2 `misconceptions[0]`
    - 8.5 `practice[6]`
  - 8.5 `guided[2]`'s area function is a multiple of a wrong option in certification round 3.
  - 8.3's fractions worked example uses a multiple of the lab's 10 ft practice rollers, at a different height.
  - 8.3 `misconceptions[0]` is a multiple of the 8 ft roller.
  - None asks what the lab asks, and none shares its answer, but the owner's rule names option text and scalar multiples.
  - **Owner's choice:**
    - (a) keep them, as disclosed
    - (b) change the jump arc's coefficients (it is used four times) and the two 8.2 examples, then re-run the scan
- **N2. 8.4 foundation, "Choosing a method":** "If Δ isn't a perfect square, the solutions are irrational". Read literally, this includes a negative Δ, which has no real solutions at all. **Fix:** "If Δ is positive but not a perfect square …".
- **N3. Math in a heading.** 8.2's stage name "Teach 1: x = −b/2a" renders as a heading (found by the render scan). 8.4 `guided[0].concept` ("The formula with a ≠ 1") and 8.1's "Teach 3: a and the three forms" are borderline. **Fix:** "Teach 1: the vertex formula"; "A leading coefficient other than 1"; "Teach 3: the leading coefficient and the three forms".
- **N4. 8.3 `homework.before`, "Working backward …":** this cites only the challenge and practice. No stage uses the practice bank, so a student may never meet the idea before the lab's `mk-back`. **Fix:** one line in Teach 1, "roots → factors → multiply out", linking to 8.1's factored form. Then cite Teach 1.
- **N5. 8.1 `resources.extend[0]`** asks for the foundation parabola, whose vertex form is already written in the foundation's steps. **Fix:** new vertex and intercepts.
- **N6. Lab words not glossed.**
  - "Span" is in Lesson 5's Challenge C text and the final designer's slider.
  - "Berm" is in Challenge B. The plan's MTB text uses it without a gloss.

  **Fix:** one line in the 8.5 homework launch.
- **N7. Lesson 1's split is lopsided.** Night 1 is the brief, the designer, 3 quick choices and the build. Night 2 is 11 graded items and practice. "About 25 minutes each" understates night 2 (about 30–35) and overstates night 1 (about 15–20). Both are inside P11. **Fix:** say so in `assign`.
- **N8. 8.1 Teach 2 check and the "Form match" activity.** The check's function is the negative of activity parabola A, with the same x-intercepts. **Optional:** change one.
- **N9. Unit report corrections, after the fixes:**
  - §3 "no spoilers": the claim that no teaching stage works a check (I3)
  - §3 "no misconception row is an assessed item" (I4)
  - the `ifWrong` claim (I6)
  - the overlap "what is left" (I7)
  - §1 and §2 homework minutes and splits (I1, I2, N7)

## 3. Lab fit, lesson by lesson

| Lesson (route) | Night 1 / night 2 (graded) | Trap codes (stage, practice generator, kit) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 Shape the Flow (#graph), 45–50 min | 4 / 11 + practice 2 | not-quadratic, direction-sign, a-size, form-scale, form-sign, feet-inches, root-sign, intercept-axis, domain; builder: direction-sign, intercept-axis, form-scale | All. The forms checked by substitution are in the foundation steps. The build's a and b can be read off the brief's equations shown on night 1. | I1 (both review questions are night-2 items), N7 |
| 2 Find the Flow (#crest), 40–45 min | 7 / 8 + 2 | abc-sign, vertex-sign, vertex-2a, feet-inches, vertex-y, arithmetic, axis-y, symmetry, max-min, form-sign, form-scale, intercept-axis | All, including vertex form from a vertex and one point (`cr-move`), and decimal coefficients (`cr-center`). | I1 (`review[1]`) |
| 3 Find the Landing Points (#mark), 45–50 min | 6 / 8 + 2 | root-sign, zero-product, lost-root, not-standard, abc-sign, feet-inches, symmetry, max-min, arithmetic, domain; factored box | All. Feet and inches are retrieved from 8.1 and 8.2. Working backward is in practice only. | I1 (`review[1]`), N4 |
| 4 The Precision Builder (#precision), 45–50 min | 10 / 6 + 2 | abc-sign, disc-sign, disc-count, formula-2a, max-min, method, not-standard | All, including simplest radical form (`pr-exact`) and Δ as a function of height (`pr-pred`, given in the prompt). | I8 (radicals in passing) |
| 5 Build the Ultimate Pump Track (#build), 50–60 min | 7 / 12 + written + 2 sims | area-model, form-sign, vertex-2a, vertex-sign, max-input, max-min, extrapolate, negative-time, model-limit, disc-count | All. 3-decimal landing times, discarding negative time, model limits, and 8.4's discriminant for the final review. | I2, I7, N6 |

**Certification.** It uses form-scale, direction-sign, form-sign, feet-inches, root-sign, intercept-axis, vertex-sign, vertex-2a, vertex-y, symmetry, disc-sign and disc-count, all taught. The plans' "12 questions, pass mark 10" matches `FINAL_IDS` and `PASS_MARK`. Missions aren't locked in order; only the final waits for all five badges (`missions.js`).

**Homework launches.** These match the lab:
- the designer's *a* in 48ths (slider −8…8)
- the crest finder's mirror marker
- the trail marker's steps and the factored box with its "Reads as" line
- the discriminant explorer's height slider and Δ
- the blueprint and roost explorer
- times to 3 decimal places (`rs-land`, `bd-kc3`) and distances to 2

`BOX_NUM` is accurate: the kit's `parseNumber` accepts fractions, and strips "ft" and "in". The `assign` wording names the lab's real cards ("Mission 2, Build the roller", "Missions 3–5", "Work backward and solve the design problem", "Choose your method", Challenges A–C).

## 4. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scripts/build-teacher-curriculum.mjs
wrote 73 files and private-content/build/teacher-lessons.json (67 lessons). Upload with: node scripts/admin.mjs lessons-upload
(git status identical before and after the build)

$ node scripts/check-site.mjs
…
PASS  No private tool sources in the repository
PASS  .gitignore covers .env, generated config and private-tools/

837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u8-quadratic-equations-and-functions.mjs pump-track-architect
alg1.graphing-quadratics
  calculations also in the lab: -4)^2+1  -3)^2+1
  decimals also in the lab (check context): 0.5 4.5
alg1.vertex-and-axis-of-symmetry
  calculations also in the lab: none
  decimals also in the lab (check context): 4.5 1.5 0.1
alg1.solving-quadratics-by-factoring
  calculations also in the lab: none
  decimals also in the lab (check context): 0.5
alg1.quadratic-formula
  calculations also in the lab: none
  decimals also in the lab (check context): none
alg1.applications-of-quadratic-functions
  calculations also in the lab: none
  decimals also in the lab (check context): 1.5 2.5 0.5 0.25 1.25 1.75 0.375 4.5
2 calculation(s) also in the lab: change them, or say in the report why they stay.
(both are false positives: a class vertex form ending "+ 1" read as the lab's "+ 1.5"; the decimals are in other contexts)

$ node review-u8/math.mjs                 (reviewer's own; kit quadratic.js / factor.js)
345 passed, 0 failed

$ node review-u8/eq.mjs                   (written equality chains)
identities equal: 12; numeric equal: 86; not equal: 19; skipped (equations, function names, roots): 835
(the 19: equations being solved, and one deliberate misconception slip; each read by hand)

$ node review-u8/overlap.mjs              (letter-blind, monic, by location)
lab quadratic signatures: 98 + designer/builder slider space 1159
class quadratic candidates checked: 587
SAME QUADRATIC (up to a multiple / rearranged): 81 lines, read one by one:
  - the homework.review questions (they quote the lab by design)
  - N1's family (final-round distractors, the mk-kc2 polynomial, 8 ft and 10 ft practice rollers)
  - fragments: a step's (x - h)^2, one side of an equation, and parser artifacts from "h(x) =" text
SAME ROOTS, different quadratic: none
REACHABLE ONLY ON A FREE SLIDER: 122 lines (the designer's a-in-48ths with quarter-step b and c, the crest
  finder's b slider, the discriminant, roost and final designers can show many class quadratics up to a
  multiple; none is a lab item)
(by hand, numbers: I7's two fence coincidences; no other class pen, projectile or vertex result equals a lab one)

$ node review-u8/preworked.mjs            (assessed item also in a teaching/resource field or another assessed item)
real cases: I3 (8.4 T3 (c), 8.5 T3 (c) + practice[7]), I4 (8.3 misconceptions[1], [5]), I5 (8.3 exit[1],
practice[5], [6], [11], guided[1]; 8.1 practice[11]); the rest are side-only matches and intended reuse
(the launch uses the warm-up item; challenges reuse a foundation function at a new height)

$ node review-u8/traps.mjs
graph      45–50 graded 15 | not-quadratic, direction-sign, a-size, form-scale, form-sign, feet-inches, root-sign, intercept-axis, domain | practice adds: none
crest      40–45 graded 15 | abc-sign, vertex-sign, vertex-2a, feet-inches, vertex-y, arithmetic, axis-y, symmetry, max-min, form-sign, form-scale, intercept-axis | practice adds: none
mark       45–50 graded 14 | root-sign, zero-product, lost-root, not-standard, abc-sign, feet-inches, symmetry, max-min, arithmetic, domain | practice adds: none
precision  45–50 graded 16 | abc-sign, disc-sign, disc-count, formula-2a, max-min, method, not-standard | practice adds: none
build      50–60 graded 17 | area-model, form-sign, vertex-2a, vertex-sign, max-input, max-min, extrapolate, negative-time, model-limit, disc-count | practice adds: none
final: form-scale, direction-sign, form-sign, feet-inches, root-sign, intercept-axis, vertex-sign, vertex-2a, vertex-y, symmetry, disc-sign, disc-count

$ node review-u8/counts.mjs
8.1 stages 5/3/8/8/9/7/5/5 = 50 | checks 3 | practice 12, MTB 17% | exit 3 | review 2 | hw 25 | misconceptions 7
8.2 stages 5/3/9/8/8/7/5/5 = 50 | checks 3 | practice 12, MTB 17% | exit 3 | review 2 | hw 25 | misconceptions 7
8.3 stages 5/3/8/9/8/7/5/5 = 50 | checks 3 | practice 12, MTB 17% | exit 3 | review 2 | hw 25 | misconceptions 7
8.4 stages 5/3/9/8/8/7/5/5 = 50 | checks 3 | practice 13, MTB 15% | exit 3 | review 2 | hw 25 | misconceptions 7
8.5 stages 5/3/9/8/8/7/5/5 = 50 | checks 3 | practice 12, MTB 17% | exit 3 | review 2 | hw 30 | misconceptions 7

$ node review-u8/leak.mjs
answer strings 591, found in public output 10 — all general notation (a(x − h)^2 + k, h(x) = 0, y = x^2,
1/2, −b/2a, Δ = 0, r(0) = h_0), none an answer
public lessons.json entries carry: activity {kind, tool, title, objective, materials}, warmup as a count,
homework {lab, minutes, assign, why}

$ node review-u8/render.mjs               (from the build bundle on disk; requests to /private refused)
5 plans × 1280 px and 390 px: 12 sections each, 0 page errors, page overflow 0, no raw $ or \ markup,
no formula block scrolls; heading with math: "Teach 1: x = −b/2a" (N3); tables that scroll inside their
wrapper at 390 px: the 8.1 nine-column table and the 8.3 foundation table (as in earlier units)
graph screenshots (8.1 ×2, 8.2, 8.4, 8.5) checked against their functions and labels

$ node private-content/lesson-plans/alg1/checks/u8.mjs   (planner's, comparison only)
equalities: 43 checked; 519 skipped (solved equations, prose or non-polynomial)
622 passed, 0 failed
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use: `warmup.a`, `stages[].check.a`, `guided.steps` and `guided.answer`, `practice.a`, `exit.a` and `exit.why`, `activity.answers`, `homework.review.a`, `resources.challenge.a`. No `work` field is used. It keeps `teach`, `expect`, `ifWrong`, `investigate`, `foundation` and `resources`, which is where I3, I4 and I6 leak. |
| Unit report | No answers found (leak scan, and read by hand). |
| This review | Leak scan run on this file: 569 answer math segments from the plans, and 14 matches, all connector fragments (" instead of ", " so ") or general notation. 143 answer numbers of 2 or more characters; the ones that appear here are counts, minutes, percentages, given quantities, or the lab's own public numbers in the pasted overlap output. Read by hand: no answers. |
| Git | `private-content/` is ignored. Nothing was staged, and nothing was changed apart from this file. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. Every item was generated and read in Node, including all practice sheets and certification rounds, and the night loads were estimated from item counts and the lab's own minutes.
- **Standards:** the codes were checked against the CCSS cluster text the reviewer knows and the lab's own `REFS` links. They weren't re-read on the official site in this review.
- **Timing:** judged from the content, not from a lesson taught in class.
- **Hand-offs:** 8.1's warm-up takes 7.4's review questions, which exist (Unit 7 signed off). 8.5's review questions go to the first Unit 9 lesson, and Unit 9 has no plans yet.
- **Research brief:** none exists for this lab. The sport claims were checked against the approved spec and the lab's notes (`DIM_NOTE`, `ROOST_NOTE`, `FENCE_NOTE`).

## 6. Proposed fixes (awaiting the owner's approval)

1. **I1:** choose option (a), (b) or (c).
2. **I2–I8:** as written in §2.
3. **N1:** choose option (a) or (b). The other nits (N2–N9) are as written.

All fixes go in the private plans, apart from the unit report notes (N9). After the fixes:
- rebuild and re-run check-site
- re-run the reviewer's math, overlap, pre-work, strip and leak scripts
- render 8.1, 8.2 and 8.4 again
- append the results here

Then sign-off (Gate Q).

The planner's open questions in the unit report §5 still stand:
- the two-night pattern, which I1 makes concrete
- the certification as a set assignment
- where simplest radical form is taught, which bears on I8

## 7. Fixes applied (2026-12-15)

**Owner's approval:** "approve all fixes, I1 option a, N1 option a".

**What changed in the private plans:**

| Fix | Change |
|---|---|
| I1 (a) | Each lesson's review questions now come from the previous lesson's night 1: two new 8.1 questions (one on the brief's two profiles and one on the roller students built), 8.2's symmetry question, 8.3's two-locations question. The homework text now says night 1 feeds the next lesson's review, and that with about four spare evenings the last night 2 may come after the unit test, with the Final Design Challenge after all five badges. |
| I2 | 8.5: night 1 is Challenges A and B (about 25–30 minutes), night 2 is Challenge C, the knowledge check and practice (about 20–25). |
| I3 | 8.4 Teach 3 check (c) is a new equation. 8.5 Teach 3 check (c) now uses Teach 1's pen. 8.5 practice 8 is a new projectile item. |
| I4 | Both 8.3 misconception rows now use equations that are not assessed anywhere. |
| I5 | 8.3 exit 2, practice 6, 7 and 12, and guided example 2 have new numbers. 8.1 practice 12 now compares a different parabola, so it no longer repeats practice 7. |
| I6 | The three 8.3 `ifWrong` hints are worded by the student's working. |
| I7 | 8.5 challenge 2 and the extension use fence lengths that aren't the lab's. |
| I8 | 8.1 Teach 3 no longer teaches the foundation's worked example; the level names moved to the homework assignment. 8.4 is 5/2/11/7/8/7/5/5. |
| N1 (a) | The scaled forms stay, as disclosed. |
| N2–N8 | As proposed: the Δ wording, three stage and concept names, working backward in 8.3 Teach 1 (cited in `homework.before`), a new 8.1 extension, glosses for "span" and "berm", 8.1's night split (about 15–20, then 30–35 minutes; `minutes` 35), and a new 8.1 Teach 2 table. |
| N9 | The unit report's §1, §2 and §3 claims are corrected. |

**New overlaps caught while fixing.** Two first replacements were scanned and changed before they were kept:
- the new 8.3 guided example matched an option in a final round, then a generated practice solution
- a practice expression matched a lab hint

The guided example also avoids the lab's headline zone width. A misconception expression that echoed two practice items was changed too.

**Checks re-run:**

| Check | Result |
|---|---|
| Planner's math (`checks/u8.mjs`, updated for every changed item) | 649 passed, 0 failed (42 equalities) |
| Reviewer's math script (`math.mjs`) | 331 passed, 13 failed. All 13 are changed items, checked against their old hard-coded answers. The planner's script recomputes the new ones. |
| Build | wrote 73 files (67 lessons) |
| check-site | 837/837 checks passed |
| `lesson-plan-overlap.mjs` | the same 2 false positives as before (class "+ 1" read as the lab's "+ 1.5") |
| Quadratic scan, before vs after | no new hits. Three old scaled hits are gone. |
| Pre-work scan, before vs after | no new pairings. Eleven old pairings are gone. |
| Strip simulation, before vs after | 4 new fragment hits, all coincidences: a coefficient like $\frac{1}{2}$, and the 8.5 pen expression that Teach 3 reuses from Teach 1 on purpose. Hits went from 740 to 734. |
| Partial-leak scan | identical to before the fixes |
| Leak scan | 0 of 222 answer strings in `lessons.json` or the generated pages. The reviewer's leak scan found 10, the same as before: general notation. |
| Render (all five plans, 1280 px and 390 px, from disk) | 10 of 10: no errors, no page overflow, nothing clipped, no formula block scrolls. 8.3's answer table scrolls inside its frame on phones, the same as before the fixes. |
| UK spelling scan of the plans | none found |
| Stage totals and counts | all 50; MTB share 17/17/17/15/17%; homework `minutes` 35/25/25/25/30 |

## 8. Sign-off and publishing (2026-12-15)

The owner signed off: "Unit 8 plans signed off". The independent re-check of the fixes was still running at the time; any findings from it will be raised separately.

- All five plans set to `status: 'published'`; the check script now expects `published`.
- Math: 649 passed, 0 failed. Build: wrote 73 files (67 lessons). check-site: 837/837 checks passed.
- Upload: the owner runs `node scripts/admin.mjs lessons-upload`.

## 8. Post-publication re-check fixes (2026-12-15)

An independent re-check, finished after the sign-off, found one important issue and some nits in the published plans. The owner approved them: "approve the Unit 8 fixes".

| Finding | What changed |
|---|---|
| Important: the 8.1 Teach 2 check's function had a y-intercept equal to one of its x-intercepts, so it couldn't show the mix-up it targets | A new $a = -1$ function whose y-intercept is not a root, with a new table; checked against the lab by the quadratic scan. |
| Important: two lines of §7 above hinted at answers | Reworded (committed in 416b5d8e). |
| 8.3 Teach 1 gained a working-backward example without time | Teach 1 is 9 minutes and the launch 2 (8.4's pattern); the total stays 50. |
| 8.3 Teach 1 `ifWrong` repeated itself | One instruction, with (b)'s number-times-$x$ factor named once. |
| 8.5 nights didn't add up to the lab's 50–60 minutes | Night 2 is about 25–30 minutes. |
| "berm" and "span" missing from the 8.5 word list and the unit report | Added to both. |
| 8.3 resource note on the work-backward item | Now cites Teach 1 as well as the challenge. |
| "labelled" in the unit report | US spelling. |
| 8.5's first extension was answered by a practice item | A new extension (a pen split by a divider). |

**Checks after these fixes:**

```
$ node private-content/lesson-plans/alg1/checks/u8.mjs
equalities: 42 checked; 524 skipped (solved equations, prose or non-polynomial)
651 passed, 0 failed

quadratic scan: 58 shared items before and after, identical (no new lab match)
```

The build, site checks and leak scan are in the session's final run below.

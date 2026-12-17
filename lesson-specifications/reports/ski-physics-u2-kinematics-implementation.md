---
slug: ski-physics-u2-kinematics
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/ski-physics-u2-kinematics.md
---

# Implementation report: Landing Zone

## 1. Gate check

- The spec is at `lesson-specifications/approved/physics/ski-physics-u2-kinematics.md`, `status: approved`, approved on 2026-12-17. The owner's words: "I approve on both".
- The spec was read in full: yes.
- There was no earlier implementation report.

## 2. Spec verification (before coding)

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| All A10 values: the model, items, practice spaces, final rounds A–D | as A10.2 | 1705 passed, 0 failed | `REPO=… node check.mjs` (the spec's A10.1 scripts) | yes |
| The landing-slope window | 9.1304 to 10.1853 m/s | 9.1304 / 10.1853 (bisection = closed form) | `test-landing-zone.mjs` §1 | yes |
| The 25 m pole run | lip 10.05 m/s; trap 0.0976 s; lands on the slope at 11.39 m, 12.8 m/s, 41.9° | the same | `test-landing-zone.mjs` §1 (A5 row) | yes |
| Test Run 7 | 9.52 m/s; 9.31 m/s; 22.1 m; 8.62 m; 20.2 m | the same | `test-landing-zone.mjs` §1 | yes |

Corrections: none were needed.

## 3. What was built

`learning-lab/landing-zone/` is built on the kit's mission shell with levels (Explore / Apply / Engineer). It has:
- five lessons (Speed Trap, Lap Graphs, Inrun to Run-out, Arrows at the Lip, Landing Zones);
- an optional Engineer bench in each lesson;
- the optional Engineer challenge (Test Run 7);
- the final (Line Analyst), with 15 items, 4 rounds and a pass mark of 12 on the first try;
- the Line Sheet: one page, plus an Engineer page.

`docs/LANDING-ZONE.md` describes the experience.

Every answer comes from `logic/model.js`, which uses the kit's `kinematics.js`, `vec.js` and `quantity.js`. The kit gained one function, `touchdownOnProfile`.

Decisions within the spec's latitude:
- **Shared components:** the workbench, predict, tutor and report components are reused from the Algebra labs, as in Frame by Frame.
- **Shaded-area marks:** chord and area marked times step by 0.5 s, so no shaded height can show `g-vt-read`'s value (at 1.6 s). The second mark starts at 2 s, not 3 s, so the default view doesn't show `g-tangent`'s 7.5 m/s.
- **Zone presets:** the start-pole presets draw the pole's exact lip speed, and the slider's readout says so (for example, "11.2 m/s (30 m pole)"). The slider itself snaps to the 0.5 steps.
- **Uphill frame:** on the trap bench's flipped frame (positive uphill), travel up the takeoff ramp counts as uphill (v > 0), and the drawing's description says so.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/landing-zone/index.html`, `main.js`, `landing-zone.js` | new | page, site glue (progress, back link, video spaces), the lab |
| `learning-lab/landing-zone/logic/model.js`, `questions.js`, `workbench.js` | new | model, question bank (106 graded, 7 written, 86 mistake codes), workbench cards |
| `learning-lab/landing-zone/components/labs.js`, `sheet.js` | new | drawings, benches, reveals; Line Sheet |
| `learning-lab/landing-zone/styles/landing-zone.css` | new | styles scoped under `.lzn`, and print |
| `learning-lab/lesson-kit/kinematics.js` | modified | `touchdownOnProfile` |
| `scripts/test-kinematics.mjs` | modified | 5 tests for it |
| `scripts/test-landing-zone.mjs` | new | the lab's unit tests |
| `scripts/check-site.mjs` | modified | LABS entry, disclaimer and placement checks, topic links, catalog, levels, kit coupling |
| `scripts/test-sports.mjs` | modified | Landing Zone is one of Ski's own labs |
| `content/classes/activities.mjs` | modified | the activity and its skills map |
| `content/classes/sport-text.mjs` | modified | the Ski wording for one Unit 2 skill |
| `supabase/rewards.sql` | modified | activity row and `landing-zone.final` |
| `learning-lab/video-spaces/spaces.js` | modified | six rider-video spaces |
| `curriculum/ski-research/used-concepts.md` | modified | new row |
| `docs/LANDING-ZONE.md` | new | build write-up |

**Generated files:**
- Ski and MTB Physics course and topic pages: `ski/classes/physics/…`, `classes/physics/…`, `ski/index.html`, `ski/classes/topic-index.json`.
- `supabase/curriculum.sql`, `catalog.sql`, `mistakes.sql`.
- `js/assignables.js`.
- `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/ski-research/sources.md`.

**Already in the working tree before this build:** the uncommitted Ski Physics cover and course-order change (see §7).

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec A10 scripts | `REPO=… node check.mjs` | `Checks: 1705 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-landing-zone.mjs` | `Landing Zone: 59 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `900/900 checks passed.` |
| Mistake names | `node scripts/build-mistakes.mjs` | `wrote supabase/mistakes.sql: 1692 names; every code named` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones | all 65 pass. Among them: `kinematics: 41/41 passed`, `soft-landings: 178/178 passed`, `frame-by-frame: 190/190 passed`, `sports: 57 passed, 0 failed`, `mistakes: 23 passed, 0 failed`, `video-spaces: 13 passed, 0 failed.`, `vec: 17/17 passed`, `quantity: 158/158 passed` |
| Browser run-through | puppeteer-core + local Chrome, served from a local server that refuses `private-content/` | `48/48 passed` (details below) |
| Screenshots reviewed | opening, each bench, challenge, report, both Line Sheet pages in print, 390 px | reviewed (details below) |

**What the browser run-through covered:**
- the opening and the level buttons;
- every lesson: predictions; one trap answer marked wrong with its feedback; every card right; the written answers; the disclaimers; the hook; the badge;
- the benches: trap time 0.0976 s with no speed; shaded pieces with no area; the 20, 25 and 30 m poles landing on the deck, slope and flat; the slider steps; no bench showing one of its lesson's answers;
- Engineer level: the benches open, all answered, and the challenge earning Lead Line Analyst;
- a reload keeping progress;
- the final: 15 of 15 on the first try;
- the Line Sheet: its contents, and 2 Letter pages;
- the report;
- 390 px: no sideways scroll, controls at least 44 px tall; reduced motion; no page errors.

**Fixed during the checks:**
1. **The Lesson 1 acceleration card gave answers away.** It named the inrun's 2.5 m/s² and the ramp's −4.0 m/s², which are what `t-acc-inrun` and `t-acc-ramp` ask for. The numbers were removed, and a test now guards it.
2. **The Engineer page printed one letter per line.** Its labels didn't wrap, so the answer column shrank to a single character and the Line Sheet printed on 4 pages. The labels now wrap and the Engineer page is one column. It now prints on 2 pages, as A9 asks.
3. **The graph bench's default marks** were moved from 1 s and 3 s to 1 s and 2 s (see §3).
4. **Overlapping drawing labels** on the trap and zone benches were moved: knuckle, landing slope, run-out, takeoff ramp, and "+ direction of travel".

## 6. Incomplete or not verified

- **Graph bench and `g-tangent`:** the spec asks shaded pieces to label their heights. A student who moves the second mark to 3.0 s sees 7.5 m/s, which is `g-tangent`'s answer. The same value can also be read off the v–t grid; reading one graph's slope as the next one's height is the lesson's planned discovery. This is left for the reviewer.
- **Duplicate hook:** the mission pages show Marlo's hook in the page header and again in the first card, as Frame by Frame does.
- **Final answers matching lesson answers:** some final-round answers equal lesson answers in the same unit, for example round B's `f-g-slope` 2.50 m/s² and `t-acc-inrun`. These are the spec's own A10 values, and A9 has no rule against it. Listed for the reviewer.
- **Not checked:** a keyboard-only pass and a screen reader; both belong to the review. Signed-in progress (Supabase) wasn't exercised, by the rule on live suites. Rider videos: the six spaces are empty until the owner uploads clips.

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.
- **Commit when you're ready.** Nothing is committed or staged. The working tree also holds the earlier, uncommitted Ski Physics cover and course-order change.
- **Next step:** `review-mathlete-lesson ski-physics-u2-kinematics`.

## 8. Review fixes (2026-12-17)

The review (`ski-physics-u2-kinematics-review.md`) found NEEDS REVISION. The approved fixes F1 (written samples gated until an answer is saved, and reworded to quote no computed answer), F2 (drawings readable at phone width) and N1 ("brief" wording) were applied. That report's "Fixes applied after review" section has the details and the re-run checks.

Files modified:
- `learning-lab/landing-zone/landing-zone.js`
- `learning-lab/landing-zone/logic/questions.js`
- `learning-lab/landing-zone/components/labs.js`
- `learning-lab/landing-zone/styles/landing-zone.css`
- `scripts/test-landing-zone.mjs`
- `docs/LANDING-ZONE.md`

No SQL changes: question ids, kinds and mistake codes are unchanged.


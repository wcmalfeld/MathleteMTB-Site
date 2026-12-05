---
slug: dream-line-project-addendum-1
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/dream-line-project-addendum-1.md
---

# Implementation report: The Dream Line Project, addendum 1

**Algebra 1 · Unit 1: Foundations of Algebra** · lab `learning-lab/dream-line-project/` · built 2026-12-04

This adds the teaching framework's missing mission steps to an existing lab (review finding F2):
- objectives at the start of every stage
- a three-question knowledge check in every stage
- independent practice for Stage 2 ("Crew sheets")
- longer practice sets for Stages 1, 3 and 4 (Part 4)
- badges kept for students who finished stages before the change (the owner's option (a))

## 1. Gate check

- **The spec is approved:** `lesson-specifications/approved/algebra-1/dream-line-project-addendum-1.md` has `status: approved`, `approved_by: owner`, `approved_on: 2026-12-04` and the approval note "I approve the addendum with option (a) and Part 4."
- **Not already built:** there was no `reports/dream-line-project-addendum-1-implementation.md`.
- **Kit change:** the spec says one must be reported before the kit is changed. It was: the owner was asked in chat and signed it off on 2026-12-04 ("Sign off the kit change").

## 2. Spec verification (before coding)

| Check | Result |
|---|---|
| Every A10 value recomputed with the kit's engines (`addendum-keys.mjs`, scratchpad) | `238 passed, 0 failed` (re-run after the build: still 238/0) |
| No trap equals its answer; every multiple-choice question has exactly one right option; every misconception code exists in the lab | included in the 238 |
| Crew-sheet answers clean (at most 2 decimal places), all different, 4 of each kind | included |
| Crew working (Taylor and inventory sheets 7–12): lines before the mistake keep the true value, the marked line doesn't, and later lines follow | included |
| Corrections to the spec | none |

**What the architecture can't do as written:** the kit decides when a mission is complete, so option (a) needed a kit option (see §3). The spec anticipated this and said to report it first, which I did.

## 3. What was built

**Objectives:** each stage page opens with "In this stage you will:" and the spec's three objectives (`STAGE_OBJECTIVES`). They're shown in the kit's note style, with a list.

**Knowledge checks:** `kc-bp-1..3`, `kc-pl-1..3`, `kc-mt-1..3` and `kc-tk-1..3`, as in A7, in a card called "Knowledge check · Check your understanding" (`dl-<stage>-kc`). The card comes after the activities and before the independent practice. The questions join their stage's `graded` list.
- Stage 3's card shows Taylor's working (`KC_SHEET`) with the existing crew-sheet component.
- Answers are computed from the expression engine, not typed in. For example, `kc-pl-2` is `V('1850 + (−62.5) + 18')`.

**Stage 2 practice:** "Crew sheets", the 12 sheets of A7 (`CREW_SHEETS`, `crewPractice`, ids `cx-sub` and `cx-val`), behind a "New crew sheet" button.
- `cx-sub` is a substitution-shape question. Its `+`-for-multiply trap only appears where a number sits next to a letter.
- `cx-val` has the A7 traps, each computed from the sheet's formula.
- Letters are lower case internally (l for L, e for Ei), as Part B said. Students see the capitals.

**Part 4, longer practice:** six builder's notes (sheets 7–12), six inventory sheets (7–12) and four workshop cards (9–12) were added after the existing ones, which are unchanged.

**Option (a), earned badges are kept:**
- **The record:** `keepEarlierBadges` (`LAB.migrate`) runs once, when saved progress loads. It records in `kept-before-addendum-1` which stages were complete under the earlier lists (`LEGACY_STAGES`: each stage's old questions, plus its practice sheet where one counted).
- **The rule:** each mission's `kept(progress)`, and `earnedBadges` in `components/park.js`, treat those stages as complete.
- **New students:** a new student gets an empty record.
- **Stages finished later:** a stage finished after the update needs the new questions.

**Kit change (`lesson-kit/missions.js`, signed off):** two optional, lab-neutral settings, documented in the header.
- `LAB.migrate(progress)` is called once, right after `createProgress`.
- `mission.kept(progress)` counts as complete in `missionState`, which drives the badges, the board and the final's unlock.

No other lab sets these, and the kit still names no lab (check-site).

**Tutor jump links:** each stage's list now includes "Knowledge check", and Stage 2's also has "Crew sheets".

**Badge hint:** the badge note now reads "Finish every question in this stage (including the knowledge check and the independent challenge) …".

**Question kinds:** 104 → 118. The 14 new kinds map to skills through their ideas (`activities.mjs`, unchanged), and `supabase/curriculum.sql` gains their 14 question rows.

## 4. Every file created or modified (this build)

| File | Change |
|---|---|
| `learning-lab/dream-line-project/logic/questions.js` | KC1–KC4, `CREW_SHEETS` and `crewPractice`, `KC_SHEET`, 16 new practice sheets, `KNOWLEDGE_CHECKS`, `LEGACY_STAGES`, `STAGE_OBJECTIVES`, graded lists, `questionKinds` |
| `learning-lab/dream-line-project/dream-line.js` | objectives and knowledge-check cards on all four stages, Stage 2 practice card and `practiceFor.plan`, `keepEarlierBadges` and `LAB.migrate`, `kept` on each mission, tutor sections, badge note |
| `learning-lab/dream-line-project/components/park.js` | `earnedBadges` honours `kept` |
| `learning-lab/dream-line-project/styles/dream-line.css` | `.dl-objectives` list spacing |
| `learning-lab/lesson-kit/missions.js` | **kit:** optional `migrate` and `kept` (signed off) |
| `scripts/test-dream-line-project.mjs` | crew sheets in the every-question check, Taylor in the crew-mistake check, and a new addendum section (25 checks): A10 values by hand, sheets, pools, objectives, 118 kinds, and badge keeping for returning and new students |
| `scripts/check-site.mjs` | new check: every stage opens with objectives and has a knowledge check, and Stage 2 has its practice set |
| `supabase/curriculum.sql` | regenerated: +14 Dream Line question rows |
| `docs/DREAM-LINE-PROJECT.md` | "Addendum 1" section; test count 64 → 89 |
| `lesson-specifications/reports/dream-line-project-addendum-1-implementation.md` | this report |

Also regenerated by the builders, with no addendum content: `classes/`, `ski/classes/`, `teacher-curriculum/algebra-1/index.html` and `curriculum/course-map/algebra-1.md`. These changes came from the earlier F5 stage-links fix and are still uncommitted.

Not changed: `rewards.sql` and `catalog.sql` (the activity and its final row already exist), the activity entry in `activities.mjs`, and `used-concepts.md` (no new concept).

## 5. Checks run (actual output)

```
node scripts/test-dream-line-project.mjs           → 89/89 checks passed.
node scripts/check-site.mjs                        → 538/538 checks passed.
  PASS  Every Dream Line Project stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)
node addendum-keys.mjs (spec A10, after the build) → 238 passed, 0 failed
node scripts/build-classes.mjs                     → wrote 383 files (classes/, supabase/curriculum.sql, …)
node scripts/build-catalog.mjs                     → ran (catalog.sql unchanged)
node scripts/build-teacher-curriculum.mjs          → wrote 47 files and private-content/build/teacher-lessons.json (41 lessons)
node scripts/build-knowledge-base.mjs              → knowledge base: 5 course maps, 28 activities in the library, 151 references indexed
git diff --stat supabase/                          → supabase/curriculum.sql | 48 +++  (cx-sub, cx-val, kc-bp-1…kc-tk-3)
```

**Every offline suite** (the live-Supabase suites weren't run):

```
berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 · dream-line-goes-pro 64/64 · dream-line-project 89/89
enduro-route-lab 71/71 · frame-the-line 59/59 · halfturn 59/0 · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 44/44
newtons-laws 92/92 · panel-point 64/64 · project-evolve 46/46 · pump-track-architect 36/36 · pump-track-lab 48/48 · race-day-workshop 92/92
race-intelligence-lab 54/54 · ride-systems-lab 70/70 · slope-lab 161/161 · split-report 42/42 · sports 53/0 · suspension-systems-lab 48/48
trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
```

**Browser** (headless Chrome, puppeteer-core in the scratchpad, local server):

```
dlp-addendum.mjs  → 28 ok, 0 failed
  objectives (3) before the first activity, on all 4 stages; knowledge check (3 kc-* questions) before the independent practice, on all 4;
  a "New …" button on all 4; crew sheet 1 brief; cx-sub before cx-val; the bare value 44 explained, not marked; 4(6) + 3(5) + 5 right;
  39 names the site preparation; 44 right; "New crew sheet" gives sheet 2;
  returning student (progress saved under the old lists): all four badges kept, the final unlocked, the knowledge check there to try,
  the record lists all four stages; new student: the record is empty; no sideways scroll at 390 px on the 4 stages; no failed requests
dlp-e2e.mjs (full student run, updated for crew sheets) → 53 ok, 0 failed
dlp-focus.mjs (keyboard) → focus stays on the board and the pressed button throughout; no page errors
kit change, other mission-shell labs: ht-e2e 73 ok · lift-e2e 42 ok · wf-e2e 67 ok · pp-e2e 69 ok (0 failed each)
```

**Screenshots looked at:**
- Stage 2 at desktop width: the objectives under the hook
- the objectives at 390 px
- the knowledge check at 390 px

## 6. Incomplete or not verified

- **Signed-in students:** a student's saved progress is stored on their device (local storage). The badge-keeping rule therefore works per device. A student who finished stages on another device will see those stages reopen on this one. The live-Supabase suites weren't run (CLAUDE.md), and signed-in progress wasn't exercised.
- **Real devices:** no real phone or screen reader was used; headless Chrome only.
- **The browser runs** for the mission labs not listed above weren't repeated after the kit change. Their offline suites pass, and the change does nothing unless a lab sets `migrate` or `kept`.

## 7. Owner actions

1. **SQL:** re-run `supabase/curriculum.sql` in the Supabase SQL Editor, so the 14 new questions save to accounts. `catalog.sql` and `rewards.sql` are unchanged.
2. **Teacher lessons:** run `node scripts/admin.mjs lessons-upload`, because the Teacher Curriculum was rebuilt. This is left over from the F5 fix.
3. **Review:** the next step is `review-mathlete-lesson dream-line-project-addendum-1`, then Gate C.
4. **Still open from the review:** F4, the source and licence of the six photos.

Nothing has been committed or staged.

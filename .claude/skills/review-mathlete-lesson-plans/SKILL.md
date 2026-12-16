---
name: review-mathlete-lesson-plans
description: Independently review one unit's Teacher Curriculum lesson plans (written by plan-mathlete-unit) against the lesson plan evidence base, the 50-minute standard and the unit's labs (mathematical accuracy, evidence alignment, lab fit as homework, timing, curriculum, sport honesty, access, technical and privacy), rating each PASS, NEEDS REVISION or FAIL with evidence, and write a review report. Also records the owner's sign-off and publishes the plans. Use when asked to review, audit or check lesson plans or a unit's Teacher Curriculum. Makes no significant change without approval.
argument-hint: <course> unit <n>
---

# Review a unit's lesson plans

**Job:** an independent, evidence-based audit of one unit's plans, and after the owner signs off, publishing them.

**Boundaries:**
- Judge and report; don't rewrite plans. Make a significant change only once the owner approves it.
- Don't take the planning report's word for anything: recompute, re-read the labs, re-run the checks.
- **No answers in the review report:** the repository is public.

## Read first

- `curriculum/lesson-plans/rubric.md`: the eight categories and the verdict rule.
- `curriculum/lesson-plans/framework.md` and `research.md`.
- The unit report: `lesson-specifications/reports/lesson-plans/<course>-u<n>-plans.md`.
- The plans: `private-content/lesson-plans/<course>/u<n>-<unit-slug>.mjs`.
- For each topic, its lab lesson: the approved spec (A6, A7) and the lab's questions in `learning-lab/<id>/logic/`.
- `curriculum/course-map/<course>.md`, and `docs/TEACHER-CURRICULUM.md`.

## Gate check (stop if it fails)

- The unit report exists and records the owner's approval of the drafts (Gate P: `status: approved`). If not, stop: the drafts need the owner first.
- If `<course>-u<n>-plans-review.md` already exists, ask whether to re-review. A re-review is a new file (`-review-2.md`); never overwrite one.

## Workflow

Work through the rubric in order, recording evidence:

1. **Math:** write your own check script in the scratchpad (not the planner's), recompute every answer with the kit's engines, and compare.
2. **Evidence alignment:** check each plan against P1–P12, reading the stages as a teacher would deliver them. Is each check for understanding really answered by every student? Does the warm-up only review earlier topics?
3. **Lab fit:** run `node scripts/lesson-plan-overlap.mjs <plans file> <lab id>` and `node scripts/lesson-plan-scan.mjs <plans file> <lab id>`, then, for each topic, open the lab lesson (spec and code) and list what it asks. Then confirm each item is taught or retrieved in the plan, the vocabulary and notation match, and the minutes are realistic. If a browser is available, do the lab lesson as a student who only had the class lesson.
4. **Timing:** total each plan's stages and judge whether each stage's content fits its minutes.
5. **Curriculum:** objectives against the course map's skills; standards codes against the official source; warm-up `from` ids against real earlier topics.
6. **Sport honesty:** every real-world claim against the lab's research brief; labels on simplified numbers; the MTB share of practice.
7. **Access:** concrete differentiation, vocabulary order, figure text.
8. **Technical and privacy:**
   - Run `node scripts/build-teacher-curriculum.mjs` and `node scripts/check-site.mjs`, and paste their output.
   - Confirm no answer field appears in `content/teacher-curriculum/lessons.json` or the generated pages.
   - Run `node scripts/lesson-plan-scan.mjs <plans file> <lab id> <both reports> --kept`: FAIL must be 0. Judge every READ line, and read the kept text in full. The scan finds numbers; only a reader finds a sentence that gives a verdict.
   - In the report, paraphrase any leaked line. Never quote it.
   - Confirm `lesson_without_answers()` in `supabase/teacher-curriculum.sql` strips every answer field the plans use.
   - Render the plans if a browser is available (`scripts/lesson-plan-render.mjs`). Do it from disk, never by serving `private-content/` on a local server.

## Output

- **One file:** `lesson-specifications/reports/lesson-plans/<course>-u<n>-plans-review.md`, containing:
  - the category table with ratings and key evidence
  - the findings ranked by severity, without answers
  - what wasn't verified, and the verdict
- **In chat:** the verdict, the table and the top findings. If fixes are wanted, list them and wait for approval. Approved fixes are made in the private plans, the checks are re-run, and the results are appended to the review.

## Sign-off (Gate Q) and publishing

Only after the owner signs off by name ("Unit 1 plans signed off"):

1. If the plans wait in `<course>/parked/`, retire the old file they replace (rename it, for example to `.mjs.retired`, so the build skips it), and move them up to `<course>/`. Fix the import path in their check script.
2. Set each plan's `status: 'published'`.
3. Run `node scripts/build-teacher-curriculum.mjs` and `node scripts/check-site.mjs`.
4. Record the sign-off in the review's frontmatter, quoting the owner.
5. Tell the owner to upload: `node scripts/admin.mjs lessons-upload`. It writes to Supabase, so the owner runs it, or asks for it to be run.

Never sign off on the owner's behalf, and never commit `private-content/`.

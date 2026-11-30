---
name: review-mathlete-lesson
description: Stage 4 of the Mathlete lesson workflow. Independently audit a completed Mathlete lesson against its approved specification and research brief (mathematical accuracy, answer keys, instructional quality, sport authenticity (MTB, Ski, …), curriculum alignment, functionality, accessibility, student experience), rating each PASS, NEEDS REVISION or FAIL with evidence, and write a review report. Use when asked to review, audit, QA or check a built Mathlete lesson or lab. Reports findings; makes no significant changes without approval.
argument-hint: <slug> (of an implemented lesson)
---

# Review a Mathlete lesson (stage 4)

**Job:** an independent, evidence-based audit of the built lesson against what was approved.

**Boundaries:**
- Judge and report; don't rebuild.
- Make **no significant change** without reporting it and getting approval first. Trivial fixes (a typo) may be suggested in the report, not applied silently.
- Don't take the implementation report's word for anything: re-run and recompute.

## Read first

- `curriculum/workflow.md`
- `curriculum/review-rubric.md`: the eight categories and what PASS, NEEDS REVISION and FAIL mean.
- `curriculum/teaching-framework.md`, `curriculum/mathlete-philosophy.md`
- `curriculum/source-guidelines.md`, and the sport's `curriculum/<sport>-research/README.md` (its limits) and `used-concepts.md`. The sport is the spec's `sport` (MTB when it has none).
- The approved spec, its research brief (`previous:` in the spec), and the implementation report.
- `curriculum/course-map/<course>.md`
- The template: `lesson-specifications/templates/review-report-template.md`

## Inputs

- **Required:** the slug.
- **Optional:** focus areas from the owner.

## Gate check (stop if it fails)

- `lesson-specifications/reports/<slug>-implementation.md` must exist with `status: complete`. If it's missing or `incomplete`, stop: implementation isn't finished. Offer to review what exists, labelled **partial**, only if the owner asks.
- If `reports/<slug>-review.md` already exists, ask whether to re-review. A re-review adds a new dated file (`-review-2.md`); never overwrite.

## Workflow

Work through the rubric's eight categories in order. Record the evidence for each.

1. **Mathematical accuracy:** recompute every spec A10 value, plus a sample from every practice set and final round, in Node with the kit's engines, independently of the lab's own tests. Then check that the lab's computed answers match.
2. **Answer keys and checking:** for each question type, run its answer checker on the right answer, the equivalent forms, each trap and a random wrong value.
3. **Instructional quality:** check each lesson against the framework's sequence and the spec's A6 and A7.
4. **Sport authenticity:** check every real-world statement in the lab and spec against the brief's sources (open the links), that each disclaimer appears where students see it, that nothing breaks the sport's limits (for skiing: no terrain, snow-safety or equipment-setting decisions), and the scenario against that sport's `used-concepts.md`.
5. **Curriculum alignment:**
   - Every skill in the unit is practised and tracked: compare `questionKinds()` with `content/classes/activities.mjs` and the course map.
   - Standards links resolve and are relevant.
6. **Functionality:**
   - Run `node scripts/test-<id>.mjs`, `node scripts/check-site.mjs` and the offline suites, and paste the results.
   - Check that topic pages link to the right lesson routes.
   - If a browser is available, walk through as a student: every lesson, wrong and right answers, a reload, the final at its pass mark, the artifact and report, and 390 px width. Look at screenshots.
7. **Accessibility:** keyboard-only pass, labels, non-colour cues, reduced motion, phone width.
8. **Student experience:** clarity, pacing, story coherence, encouraging tone.

Then compare spec and build section by section, and list every deviation.

## Output

- **One file:** `lesson-specifications/reports/<slug>-review.md`, from the template:
  - the per-category rating with its key evidence
  - findings ranked by severity (blocker, important or nit), each with location, a concrete failing case and a suggested fix
  - the spec-vs-build comparison, the evidence log, and what wasn't verified
  - the overall verdict by the rubric's rule
- **In chat:** the verdict, the category table and the top findings.
- **If fixes are wanted:** list them and wait for approval. Approved fixes are made, the checks re-run, and the results appended to the report.

**Gate C:** the owner signs off on a PASS, or sends findings back (spec problems → authoring; build problems → `/implement-mathlete-lesson`). Never declare the lesson finished on the owner's behalf.

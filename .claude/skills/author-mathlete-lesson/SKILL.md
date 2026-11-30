---
name: author-mathlete-lesson
description: Stage 2 of the Mathlete lesson workflow. Turn an APPROVED research brief into a complete lesson specification (metadata, standards and objectives, prerequisites, sport context (MTB, Ski, …), concepts, teaching sequence, worked examples, practice, interactive requirements, a question bank with hints, solutions and verified answer keys, assessment and mastery criteria, sources, acceptance criteria), with educational content kept separate from software requirements. Use when asked to write, draft or author a Mathlete lesson spec or PRD. Requires an approved research brief; does not research or write code.
argument-hint: <slug> (from an approved research brief)
---

# Author a Mathlete lesson spec (stage 2)

**Job:** design the teaching and the math, completely and correctly, as a spec.
**Boundaries:**
- No new real-world claims: use only the approved brief's verified facts.
- No code.
- Stop at a draft spec and wait for the owner's approval.

## Read first

- `curriculum/workflow.md` (gates, frontmatter, evidence)
- `curriculum/teaching-framework.md` (the structure every lesson follows)
- `curriculum/mathlete-philosophy.md`
- `curriculum/course-map/<course>.md` (topics, skill ids, prerequisites from earlier units)
- `curriculum/standards/` (README and index)
- `lesson-specifications/templates/lesson-spec-template.md`
- **Examples to match in depth:** `lesson-specifications/approved/algebra-1/pumpTrackArchitect.md` (one model across five lessons) and `lesson-specifications/approved/algebra-1/raceIntelLag.md` (a fictional dataset with an answer key)

## Inputs

- **Required:** the slug of an approved research brief, `curriculum/<sport>-research/<slug>.md` (MTB slugs have no prefix; another sport's start with it, e.g. `ski-algebra-1-u3-…`: `curriculum/workflow.md` → Sports).
- **The sport** comes from the brief's `sport` (MTB when it has none). Copy it into the spec's frontmatter; the spec's context (A4), roles and disclaimers are that sport's, including its limits in `curriculum/<sport>-research/README.md`.
- **Optional:** the owner's notes on length, difficulty or emphasis.

## Gate check (stop if it fails)

1. **The brief must be approved.** It needs `status: approved`, `approved_on` and an `approval_note`. If it's `proposed` or missing, stop: say research or approval is needed, and offer `research-mathlete-lesson`. Never treat a proposed brief as approved.
2. **Don't repeat a spec:**
   - `lesson-specifications/drafts/<slug>.md` exists: ask whether to revise it.
   - `approved/<course>/<slug>.md` exists: stop, since it's already approved, and point to implementation.

## Workflow

1. **Metadata and naming (A1).** Check `curriculum/lesson-library/index.md` and `learning-lab/` so the module name and the proposed lab id are unique.
2. **Objectives (A2).** One row per skill of every topic in the unit, with student-facing wording. Standards must be confirmed from the official source with a link; otherwise mark them "unverified". Never guess a code.
3. **Prerequisites (A3)** from earlier course-map units.
4. **Context (A4) and model (A5).**
   - Every real-world statement cites the brief (F#). Every simplification cites an assumption (A#).
   - If a needed fact isn't in the brief, **stop and send it back to research**. Don't add it yourself.
5. **The lessons (A6)**, one per topic, following `teaching-framework.md` §3: hook, objectives, explanations (simple and advanced), predict-first, worked examples, interactive intent, guided practice, knowledge check, independent practice, completion.
6. **Question bank (A7) and misconceptions (A8).** Each question gets:
   - a level and a type
   - an exact answer and its accepted forms
   - three progressive hints and a solution
   - traps, each with a code and feedback
   Difficulty rises within each lesson, and students practise procedures, not only concepts.
7. **Assessment and mastery (A9):**
   - a final across every topic, with about 80% as the pass mark, plus 3 more rounds of new numbers chosen so the answers stay clean
   - mastery criteria
   - the artifact
8. **Answer keys (A10).** Recompute *every* number, including the practice and final rounds, with a Node script that uses the kit's engines: `learning-lab/lesson-kit/` (`frac`, `quadratic`, `stats`, `poly`, `factor`, `expr`). Record the commands. Check that no trap equals an answer and that every multiple-choice question has exactly one right option.
9. **Part B: implementation requirements.**
   - placement, reuse of the kit and components (see `CLAUDE.md`), interactive behaviour, progress and XP, visuals, the disclaimers to enforce, acceptance criteria and non-goals
   - Keep these out of Part A.
10. **Self-check before handing over:**
    - Every template section is filled.
    - Every skill appears in A2.
    - Every number is in A10 with its method.
    - Every real claim cites an F#.
    - Part A contains no implementation detail.

## Output

- **Exactly one file:** `lesson-specifications/drafts/<slug>.md`, from the template, with `stage: spec`, `status: draft`, and `previous:` set to the brief.
- **Then, in chat, give the owner:**
  - the module name, role and artifact
  - the lessons
  - the central model
  - any number you corrected from the brief
  - open questions
  Ask them to approve the spec (Gate B).

## Gate B

Follow the approval rules in `curriculum/workflow.md`. After an explicit approval naming this spec:
- move it to `lesson-specifications/approved/<course>/<slug>.md`
- set `status: approved`, `approved_by: owner`, `approved_on` and an `approval_note`

Then tell the owner that implementation is started manually with `/implement-mathlete-lesson <slug>`. Never start implementation from this skill.

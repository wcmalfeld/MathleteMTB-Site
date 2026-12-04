# The lesson workflow

How a Mathlete lesson goes from an idea to a reviewed lab. All four skills follow this file. Their own SKILL.md files only add what is specific to their stage.

```
 1 RESEARCH ──► [owner approves the concept] ──► 2 AUTHOR ──► [owner approves the spec]
                                                                    │
 4 REVIEW ◄── 3 IMPLEMENT (manual: /implement-mathlete-lesson) ◄────┘
     │
     └──► [owner signs off, or asks for revisions]
```

## Stages, outputs and gates

| # | Stage | Skill | Writes | Ends when |
|---|---|---|---|---|
| 1 | Research | `research-mathlete-lesson` | `curriculum/<sport>-research/<slug>.md` (`status: proposed`) | **Gate A:** the owner approves one concept, and the brief becomes `status: approved` |
| 2 | Author | `author-mathlete-lesson` | `lesson-specifications/drafts/<slug>.md` (`status: draft`) | **Gate B:** the owner approves the spec; it moves to `approved/<course>/<slug>.md` with `status: approved` |
| 3 | Implement | `implement-mathlete-lesson` (manual only) | the lab, plus `lesson-specifications/reports/<slug>-implementation.md` | every required check has run, with its output recorded in the report |
| 4 | Review | `review-mathlete-lesson` | `lesson-specifications/reports/<slug>-review.md` | **Gate C:** the owner reads the verdict and signs off or asks for revisions |

A skill **must not start** until the previous stage's gate is passed. On starting, it checks the gate and **stops and says so** if the gate isn't passed. It never works around a missing approval.

## Sports

Every lesson is for one sport (`content/sports.mjs`: `mtb`, `ski`, …). All sports share the same courses, units, topics and skill ids (`product-specs/multiSportPlatform.md`); a sport adds its own labs, hooks and research. When a request doesn't name a sport, it's Mathlete MTB, the default; say so.

- A sport can only have lessons for the courses it offers (`courses` in `content/sports.mjs`). Ski offers the four math courses (Algebra 1, Algebra 2, Geometry, Precalculus), not the physics pathway.
- Each sport has its own research folder, `curriculum/<sport>-research/`, with its areas of the sport, its source examples and limits (`README.md`) and its own `used-concepts.md`. The source rules for every sport are in `curriculum/source-guidelines.md`.
- Coverage is per sport. A unit another sport already covers is still open for this one; that sport's labs are context, not repetition.

## The lesson slug

One slug identifies a lesson through every stage: `<course>-u<unit number>-<unit slug>` for Mathlete MTB, and `<sport>-<course>-u<unit number>-<unit slug>` for any other sport. For example, `geometry-u1-foundations-of-geometry`, `algebra-2-u7-sequences-and-series` or `ski-algebra-1-u3-linear-relationships`. MTB slugs have no prefix because MTB came first; every slug written before Mathlete Ski stays valid.

- Course and unit come from `curriculum/course-map/<course>.md`.
- One slug covers one unit, which may contain several topics or lessons.
- A single-topic lesson adds the topic: `precalculus-u3-unit-circle`.

## Status frontmatter

Every workflow file starts with YAML frontmatter:

```yaml
---
slug: geometry-u1-foundations-of-geometry
sport: mtb                                    # mtb when left out (files from before Mathlete Ski)
stage: research | spec | implementation | review
status: proposed | approved | rejected        # research
status: draft | approved | superseded         # spec
status: complete | incomplete                 # implementation
verdict: pass | needs-revision | fail         # review
approved_by: owner                            # gates A and B only
approved_on: 2026-11-28
approval_note: "Approved in chat: “go with the berm-drainage concept.”"
previous: curriculum/<sport>-research/<slug>.md   # the file this stage built on
---
```

## Approvals

- **Only the owner approves.** A skill may write `status: approved` only after the owner has explicitly approved, in the conversation or by editing the file. It then records `approved_on` and a short `approval_note` quoting what the owner said.
- A request to "go ahead" with the *next* stage counts as approval **only** if it names the item. For example, "approved, author the drainage lesson" counts; "keep going" does not. When in doubt, ask.
- If the owner asks for changes, the skill revises the file and asks for approval again.
- **Rejected or superseded files stay in place**, so the history is kept.

## Not repeating another stage's work

- **Research** decides *what* the real-world application is, and verifies its facts. Later stages use the approved brief as their source of real-world facts. They don't re-research, and they don't add new real-world claims. If a needed fact is missing, they stop and send it back to research.
- **Authoring** decides the *pedagogy and the math*: objectives, sequence, questions, answer keys. Implementation builds what the spec says. It doesn't redesign lessons, add questions or change answers; a spec problem goes back to the owner.
- **Implementation** writes code and runs checks. It doesn't review its own work beyond the required checks.
- **Review** judges and reports. It doesn't rebuild anything, and it makes no significant change without reporting it first.

## Evidence, not claims

No skill may call a stage complete without evidence: a command and its actual output (pass counts, failures), a file path, a computed value or a source link. "Should work" is not evidence. Anything not checked is listed as **not verified**.

## Lessons built before this workflow

The lesson specs in `lesson-specifications/approved/` before 2026-11-28 have no frontmatter. They were approved and built under the earlier, informal process, and are treated as approved specs. Their build write-ups are in `docs/`.

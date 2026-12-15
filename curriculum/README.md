# The Mathlete curriculum knowledge base

The shared knowledge the lesson skills (`.claude/skills/`) use. Reusable knowledge belongs here, not in a skill.

| File or folder | What it holds | Maintained by |
|---|---|---|
| `mathlete-philosophy.md` | Why Mathlete teaches the way it does; the honesty rules | Hand-written |
| `teaching-framework.md` | The structure of every lesson: unit shape, mission sequence, question rules, accessibility | Hand-written |
| `workflow.md` | Stages, gates, slugs, status frontmatter, approvals, evidence rules | Hand-written |
| `review-rubric.md` | The eight review categories and the PASS / NEEDS REVISION / FAIL criteria | Hand-written |
| `course-map/` | Units, topics, skills (the learning objectives), each sport's hooks, and which lab covers each topic, per sport | **Generated**: `node scripts/build-knowledge-base.mjs` |
| `lesson-library/index.md` | Every live lab and lesson, with its spec and write-up | **Generated** |
| `standards/index.md` | The standards and textbook sections each lab cites | **Generated** |
| `standards/README.md` | How standards are used and verified | Hand-written |
| `source-guidelines.md` | Source tiers, how to record sources, facts vs assumptions vs fiction, for every sport | Hand-written |
| `<sport>-research/` | One folder per sport (`mtb-research/`, `ski-research/`): its areas, source examples and limits (`README.md`) | Hand-written |
| `<sport>-research/sources.md` | The real-world sources that sport's labs cite | **Generated** |
| `<sport>-research/used-concepts.md` | That sport's scenarios already used, so they aren't recycled | Hand-written; updated when a lab ships |
| `<sport>-research/<slug>.md` | Research briefs (stage 1 output) | `research-mathlete-lesson` |
| `lesson-plans/research.md` | The sourced evidence on effective math and science lessons (R#) | `plan-mathlete-unit` (researched once, reused) |
| `lesson-plans/framework.md` | The 50-minute class lesson standard (P#), with the lab as homework | Hand-written from the evidence |
| `lesson-plans/rubric.md` | The eight review categories for lesson plans | Hand-written |

Lesson specs and the implementation and review reports live in `../lesson-specifications/`.

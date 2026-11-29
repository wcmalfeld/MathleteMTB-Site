# The Mathlete curriculum knowledge base

The shared knowledge the four lesson skills (`.claude/skills/`) use. Reusable knowledge belongs here, not in a skill.

| File or folder | What it holds | Maintained by |
|---|---|---|
| `mathlete-philosophy.md` | Why Mathlete teaches the way it does; the honesty rules | Hand-written |
| `teaching-framework.md` | The structure of every lesson: unit shape, mission sequence, question rules, accessibility | Hand-written |
| `workflow.md` | Stages, gates, slugs, status frontmatter, approvals, evidence rules | Hand-written |
| `review-rubric.md` | The eight review categories and the PASS / NEEDS REVISION / FAIL criteria | Hand-written |
| `course-map/` | Units, topics, skills (the learning objectives), MTB hooks, and which lab covers each topic | **Generated**: `node scripts/build-knowledge-base.mjs` |
| `lesson-library/index.md` | Every live lab and lesson, with its spec and write-up | **Generated** |
| `standards/index.md` | The standards and textbook sections each lab cites | **Generated** |
| `standards/README.md` | How standards are used and verified | Hand-written |
| `mtb-research/sources.md` | The real-world sources each lab cites | **Generated** |
| `mtb-research/used-concepts.md` | MTB scenarios already used, so they aren't recycled | Hand-written; updated when a lab ships |
| `mtb-research/source-guidelines.md` | Source tiers, how to record sources, facts vs assumptions vs fiction | Hand-written |
| `mtb-research/<slug>.md` | Research briefs (stage 1 output) | `research-mtb-lesson` |

Lesson specs and the implementation and review reports live in `../lesson-specifications/`.

---
course: <course id, e.g. alg1>
unit: <n>
stage: lesson-plans
status: draft            # draft → approved (Gate P) → review signed off (Gate Q)
written_on: YYYY-MM-DD
plans: private-content/lesson-plans/<course>/u<n>-<unit-slug>.mjs   # git-ignored
---

# <Course> Unit <n>: <title>, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

## 1. The unit at a glance

| Topic | Class lesson (50 min) in one line | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| <n.1 title> | … | <lab>: <stage> | … |

## 2. Each topic

### <n.1 title> (`<topic id>`)

- **The arc:** warm-up (from …) → launch → teach in steps (checks at …) → model / together / try → activity → exit.
- **What the lab lesson asks:** from its spec (A6, A7) and code.
- **What class teaches so the homework works:** `homework.before`, each matched to a stage.
- **Principles used:** P#, with where they appear.
- **Changed from the old plan:** if there was one.

## 3. Checks

Paste the actual output of each:
- the math check script (`private-content/lesson-plans/<course>/checks/u<n>.mjs`): count only, no values
- `node scripts/build-teacher-curriculum.mjs`
- `node scripts/check-site.mjs`
- the render check, or "not run"

## 4. Lab problems found

Anything a lab asks that one lesson can't prepare for, or a lab error. Each goes to the lab workflow, not fixed here.

## 5. Open questions for the owner

## 6. Approval (Gate P)

<!-- approved_on, approval_note: the owner's words -->

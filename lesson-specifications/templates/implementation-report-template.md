---
slug: <slug>
stage: implementation
status: complete | incomplete
previous: lesson-specifications/approved/<course>/<slug>.md
---

# Implementation report: <Module name>

## 1. Gate check

- The spec is at `<path>`, `status: approved`, approved on <date> (note: "<…>").
- The spec was read in full: yes.

## 2. Spec verification (before coding)

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|

Corrections found, and how they were raised with the owner: …

## 3. What was built

A short description, plus decisions within the spec's latitude (names, ids, reused components).

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|

The generated files are listed separately (course and topic pages, `supabase/curriculum.sql`, `catalog.sql`, knowledge-base indexes).

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-<id>.mjs` | … |
| Site checks | `node scripts/check-site.mjs` | … |
| Offline unit suites | (list) | … |
| Browser run-through | … | … (or **not run**, and why) |
| Screenshots reviewed | … | … |

## 6. Incomplete or not verified

Everything the spec asks for that isn't done or wasn't checked, and why.

## 7. Owner actions

The SQL to re-run (exact files), the commits to make, and the decisions needed.

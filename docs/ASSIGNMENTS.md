# Assignments

Teachers set a lab or a topic for a class; students see it on their dashboard; the teacher sees who is done. Product spec: `product-specs/assignments.md` (approved 2026-12-13, Q1–Q4 as recommended). Built on classes (`docs/ACCOUNTS.md`, Phase C).

## How it works

- **What can be set:** a lab (any live lab that records progress) or a topic from the course map. The list comes from `js/assignables.js`, which `scripts/build-classes.mjs` writes from `content/classes/`, so new labs and topics appear without touching the page.
- **Status is computed, never stored** (`assignment_status()` in `supabase/assignments.sql`):
  - **Lab:** Done when the lab's saved state has `completedAt` (Phase B), or a game session finished; Started when there's saved state, an answer or a session.
  - **Topic:** Done when every skill of the topic has a first try (Practiced). With "aim for Mastered", Done when every skill has at least 2 of its last 5 first tries and 80% of them right (the course pages' rule).
  - Work done before the assignment was set counts and is labelled "before it was set" (Q2). Done or not after the due date is flagged late.
- **Due dates:** the end of the chosen day in the teacher's browser time zone (Q3), worked out in the browser and stored as an instant.
- **Who:** everyone in the class (including students who join later), or chosen students. Students who leave drop out.
- **Students** see their open work at the top of `dashboard.html` ("Assigned to you"): class, teacher's name (Q4), note, due date in words, status and a link. Done work stays 7 days, then moves to "Earlier" (the last 10). No grades, no emails.
- **Teachers** get an Assignments section on each class in `teacher.html` (set, edit, close/reopen, delete, "Who's done"), an "Assignments" column in the roster ("2 of 3 done") and the next due date on each class card.
- **Rules:** only teachers who can manage the class (`can_manage_class()`); row-level security on with no table grants, everything through functions; at most 100 open per class; an archived class's work is closed; every change is in the audit log; "Download my data" includes the student's assignments.
- If `assignments.sql` hasn't been run, both pages simply leave the new parts out.

## Setup (owner)

Run in the Supabase SQL Editor, in this order:
1. `supabase/assignments.sql` (after `classes.sql`; safe to re-run)
2. `supabase/accounts.sql` again (adds assignments to "Download my data")

No new Edge Function, no new secrets.

## Files

- `supabase/assignments.sql` (new): tables `assignments`, `assignment_students`; `create_assignment`, `update_assignment`, `close_assignment`, `delete_assignment`, `class_assignments`, `assignment_detail`, `my_class_due_dates`, `my_assignments`.
- `supabase/accounts.sql`: the export adds `assignments`.
- `scripts/build-classes.mjs`: writes `js/assignables.js` (generated).
- `js/assignments.js` (new): names, links and due-date wording shared by both pages.
- `js/teacher.js`, `teacher.html`, `js/dashboard.js`, `dashboard.html`, `css/teacher.css`.
- `scripts/check-site.mjs`: 6 assignment checks.
- `scripts/test-assignments.mjs` (new): **live** suite; run it only on purpose, after the SQL.

## Tests

- **Database (PGlite, offline, the repo's real SQL):** 57/57: each lab and topic status, Mastered threshold, before-set, late, chosen students, students who join or leave, the 7-day move to Earlier, isolation between teachers and students, the 100 limit, archived classes, the audit log, the export, cascade on class delete; and re-running the SQL.
- **Browser (stand-in Supabase):** 32/32: both pages at 1280 and 390 px, setting a lab and a topic, validation, edit, close, reopen, delete, tap targets, and both pages without `assignments.sql`.
- **Live:** `node scripts/test-assignments.mjs`: 22/22 on 2026-12-13 (5 accounts and 2 organizations made and cleaned up).

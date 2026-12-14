# Assignments: teachers set work for a class

**Status:** approved by the owner 2026-12-13, with Q1–Q4 as recommended; built 2026-12-13 (`docs/ASSIGNMENTS.md`) · **Written:** 2026-12-13 · **Builds on:** `product-specs/accounts.md` §8 (classes, built), `product-specs/Multi_Organizational.md` PRD 5.3–5.5, `docs/ACCOUNTS.md`

## 1. Goal

A teacher can tell a class (or some students in it) "do this lab" or "practise this topic", optionally by a date. Students see what's set for them on their dashboard. The teacher sees who has started and who has finished, without marking anything.

What it is not: a gradebook. There are no scores out of 100, no rankings and no penalties. It reports practice, as the rest of Mathlete does.

## 2. What exists today (2026-12-13)

| Area | Today |
|---|---|
| Classes | `classes` and `class_members` (`supabase/classes.sql`). A teacher's own classes or a school's, students who joined by code, and class logins for under-13s. |
| Teacher view | `teacher.html`: the roster, labs started, finished and certified (from `lab_state`), first-try accuracy by skill, and the most-missed questions. |
| Student view | `dashboard.html`: this week, next steps, skills, recent activity, "Your classes". |
| What a lab knows | `lab_state`: started (a row exists), finished (`completedAt`) and certified (`data.certified`, mission labs' final challenge). |
| What a topic knows | `curriculum_progress()`: per skill, first tries and the 5 most recent. Topic pages already show Not started / In progress / Practiced / Mastered from them (`js/classes.js`; Mastered = every skill with ≥2 recent first tries, ≥80% right). |
| Catalog | `content/classes/activities.mjs` (labs: id, title, route, sport, home topic, skills) and `curriculum.mjs` / `physics.mjs` (courses → units → topics → skills). |
| Unused hook | `question_attempts.context` already allows `'assignment'`. Nothing uses it yet. |

## 3. What a teacher can assign

1. **A lab:** any live, listed lab in the catalog, MTB or Ski. It's done when the lab says it's finished: for the 30-plus mission labs that means passing the final challenge, and for the two Physics lessons, their mastery rule.
2. **A topic:** any topic in the courses (for example Algebra 1 → Slope and Rate of Change). It's done when every skill in the topic is **Practiced**. A teacher can tick "aim for Mastered" instead, using the same rule as the topic pages (open question Q1). The assignment links to the topic page, where the student picks any lab that teaches it.

Each assignment has:
- **a title:** filled in from the lab or topic, and editable
- **an optional note to students:** up to 500 characters, plain text
- **a start date:** today by default. Students see it from then.
- **an optional due date:** the end of that day in the teacher's time zone
- **who it's for:** the whole class (which includes students who join later), or chosen students

A teacher can edit, close or delete an assignment. Closing hides it from students and keeps the record. Deleting removes it.

Not in this version:
- assigning one mission inside a lab
- assigning teacher lesson plans
- question sets the teacher writes

## 4. How "done" is worked out

Nothing is stored about completion. It's worked out from the student's own records whenever someone looks, so it can never disagree with the lab.

| Status | Lab | Topic |
|---|---|---|
| **Not started** | no `lab_state` row and no answers in that lab | no first tries on any of the topic's skills |
| **Started** | a row or an answer | some skills practised |
| **Done** | `completedAt` set (mission labs: final challenge passed) | every skill Practiced (or Mastered, if the teacher asked for it) |

The status also carries a when:
- **Late:** done after the due date, or not done and the due date has passed. It's shown as a fact ("Finished 2 days after the due date"), never as a penalty.
- **Done before it was set:** a student who finished the lab or topic earlier counts as Done, labelled "Already done before it was set" (open question Q2).

Work counts wherever it happens: in the lab from the assignment link, from the course page, or on another device. Phase B already puts the lab's state in the account.

## 5. What students see

- **On `dashboard.html`:** a new **"Assigned to you"** section at the top, above This week, shown only when something is set.
  - One card per open assignment: the title, the class and its teacher (Q4), the teacher's note, the due date ("Due Friday", "Due today", "Was due Tuesday"), the status, and a button to the lab or topic page.
  - Done assignments stay for 7 days with a ✓, then move under "Earlier" (the last 10).
  - Order: overdue, then due soonest, then no due date.
- **Class logins (under 13):** the same view, and the same behaviour.
- **Privacy:** students see only their own status, never classmates'.
- **No emails or notifications** in this version. Under-13 accounts have no email anyway.

## 6. What the teacher sees (`teacher.html`)

In each class, a new **"Assignments"** section above the roster:
- **Set work:** pick a lab or a topic. The pickers are filtered to the class's course when it has one, with a switch to show every course. Then the title, note, dates and who it's for, and Assign.
- **The list:** each assignment with Done / Started / Not started counts and its due date. Overdue assignments are flagged.
- **One assignment opened:** every student it's for, with their status, when they finished, and a link to their dashboard.
- **The roster** gains a column: open assignments done, e.g. "2 of 3".
- **The class list cards** gain one line: the next due date.

Tutors don't get assignments in this version; they use goals (`student_goals`), which already exist.

## 7. Rules and security

- **Who can set work:** only teachers who may manage the class (`can_manage_class()`: the class's teachers, plus the school's owner and admins). Students can't see assignments for classes they're not in, or for other students.
- **Tables** (row-level security on, no table grants, everything through functions, as in `classes.sql`):
  - `assignments`: class, kind (lab or topic), the lab id or topic id, title, note, start, due, the "aim for Mastered" flag, created by and at, closed at
  - `assignment_students`: rows only when the assignment is for chosen students
- **Validation:** the lab must exist (`questions.game_id`) and the topic must exist (`curriculum_skills.topic_id`). The title is 1 to 120 characters and the note at most 500, stripped of control characters and markup. The due date can't be before the start date.
- **Limits:** up to 100 open assignments per class.
- **Archived classes:** their assignments close.
- **Removed students** drop out of the counts.
- **Audit log:** assignment created, edited, closed and deleted.
- **Data:** the student's "Download my data" includes their assignments.
- **Deleting:** a teacher's deletion keeps the assignments with the archived class. Deleting a class deletes its assignments.

## 8. Build

| Step | Scope |
|---|---|
| 1 | **Data:**<br>• `supabase/assignments.sql`: tables and functions (`create_assignment`, `update_assignment`, `close_assignment`, `delete_assignment`, `class_assignments`, `assignment_detail`, `my_assignments`). Run after `classes.sql`.<br>• Status is worked out in SQL from `lab_state`, `question_first_tries` and `curriculum_question_skills`. |
| 2 | **Catalog for the pickers:** `scripts/build-classes.mjs` also writes `js/assignables.js` (labs and topics with titles, courses, units, sport and routes) from `content/classes/`, so the page never hard-codes a list. |
| 3 | **Teacher:** the Assignments section on `teacher.html`, plus the roster column and the card line. |
| 4 | **Student:** "Assigned to you" on `dashboard.html`. |
| 5 | **Tests:**<br>• **PGlite, offline:** each status for labs and topics, late, done before it was set, chosen students, students who join later, isolation between classes and students, limits, the audit log<br>• **check-site:** the new files and rules<br>• **browser, with a stand-in Supabase:** both pages, and 390 px<br>• **live:** `scripts/test-assignments.mjs`, run with you |

**Done when:**
- A teacher sets a lab and a topic for a class, one with a due date.
- A student sees both and finishes the lab; the teacher sees Done, with the time.
- A student who hasn't started shows as Not started, and as late once the date passes.
- Work done before the assignment counts and is labelled.
- No student or teacher outside the class sees any of it (isolation tests).

## 9. Not in this spec

- grades, points or a gradebook export
- Google Classroom or other LMS links
- reminders or emails
- assignments for tutors' one-to-one students
- assigning teacher lesson plans, or single missions
- parent views

## 10. Open questions for the owner

- **Q1. Topic target:** Practiced by default, with an "aim for Mastered" tick (recommended), or always Mastered?
- **Q2. Work done before the assignment:** count it as Done, labelled "Already done before it was set" (recommended), or count only work done after it was set? The second means redoing a lab the student already finished. Labs keep one saved state, so that would need a Fresh start first.
- **Q3. Due-date time zone:** the end of the day in the teacher's time zone, taken from their browser when they set it (recommended), or always Mountain time (the dashboard's week setting)?
- **Q4. Should students see the teacher's name on each card** (recommended: yes, as in "Your classes"), or only the class?

# Mistake codes: keeping the reason behind a wrong answer

Built 2026-12-16 from [product-specs/seasonPass.md](../product-specs/seasonPass.md), Phase 1.

## What changed

When a lab can tell *why* an answer is wrong ("Reversing the x- and y-coordinates"), the reason is now saved with the answer. Before this, every lab showed the right feedback and then dropped the reason. The saved reasons feed three new lists:

- **Student dashboard → "Mistakes to fix":** up to three. Each has its plain name, the lab, how many questions it came up on, the date it was last seen, and a link to practise in that lab.
- **A teacher's or tutor's view of one student:** the same list, without the links.
- **Class page → "Common mistakes":** up to eight kinds of mistake across the class, with how many students made each and on how many questions. No student names.

A kind of mistake appears only once it has come up on **two or more different questions in the last 30 days**, because one slip is not a pattern. Both numbers are in `progress_settings` (`mistake_min_questions`, `mistake_window_days`). Answers saved before this change have no reason, and they stay that way: the browser keeps only the latest reason per question, so filling in history from it would mislead.

## How it works

1. **Labs.** Every lab that saves answers (42) passes its record's code as `mistakeCode` in `main.js`:
   - The 39 lesson-kit labs use `r.code`.
   - Berm Lab, Carve Lab and the Jump Trajectory Lab use `r.misconception`, from their own progress files.
   - The four older stand-alone pages (Trail Builder, Gear Ratio Lab, Strava Showdown, Jump Lab) don't name mistakes and are unchanged.
2. **`js/progress.js` (v=5)** adds `p_mistake_code` to the save call, but only:
   - for a wrong answer
   - for a code shaped like one: letters, digits, `.`, `_` and `-`, at most 60 characters
   - for a code that carries a reason (not `correct`, `wrong`, `empty`, `unreadable`, `no-unit`, `missed` or `ok`)

   A database that predates this has no such setting and answers `PGRST202`. The page then resends the same answer, with the same id, without the code. So the push and the SQL can go in either order.
3. **`record_attempt()` (`supabase/progress.sql`)** takes `p_mistake_code` as a new optional last setting. It keeps the code in `question_attempts.mistake_code` only for wrong answers, through `clean_mistake_code()`, which applies the same rule. A bad code is saved as empty and never stops the answer from saving. The old version of the function is dropped, so only one exists. Calls without the setting, such as answers queued by the old page, the review page and the test scripts, work as before.
4. **Names (`mistake_labels`)** are filled by `supabase/mistakes.sql`, which **`node scripts/build-mistakes.mjs`** generates. It holds 1,605 names from three sources:
   - **Each lab's own list:** its `MISCONCEPTIONS` and `KIT_CODES` in `logic/`, stored under the lab's game id.
   - **The kit's names** for what its own checkers recognise (`learning-lab/lesson-kit/mistakes.js`), stored under `'*'`. A lab's own name wins.
   - **`EXTRA` in the builder:** names for 6 codes that labs send but their lists don't include. Slope Lab sends `same-point` and `one-point`, the Jump Trajectory Lab `wrong-zero` and `partly`, and Bike Park Blueprint `augmented` and `model`. They live in the builder so each lab's list stays exactly its approved spec.

   `mistake_label(game, code)` looks up a name. The dashboards show only codes with a name; a code with none is saved but never shown as raw text.
5. **Pages:**
   - `js/dashboard.js` (v=8) draws "Mistakes to fix".
   - `js/teacher.js` (v=3) draws "Common mistakes".
   - Lab names and links come from `js/assignables.js`, which lists every lab. The older tools list knows only the stand-alone games.

## Not shown yet

**Intro to Physics and Newton's Laws** have no mistake list, and some of their codes are built at run time from answer ids or force names. Their codes are saved, but no dashboard shows them until the labs get named lists. That is new lesson content, so it needs the owner's approval. The builder lists both in `UNNAMED`, and check-site allows exactly these two.

## Checks

- **check-site (11 new checks):**
  - every code a named lab can send has a name
  - `mistakes.sql` is up to date
  - every lab passes `mistakeCode`
  - the no-reason list and the code shape agree in the kit, `js/progress.js` and `progress.sql`
  - the fallback for older databases
  - `record_attempt`'s new setting
  - the dashboards print names, never codes
  - the privacy line
  - every page loads `js/progress.js?v=5`
- **`node scripts/test-mistakes.mjs` (offline, 23 checks):**
  - the names and the generated file
  - the kit's and the three older labs' records
  - `js/progress.js` in a sandbox with a fake Supabase: what is sent, the older-database resend, other refusals and old queued answers
- **Offline database (PGlite, scratchpad harness):**
  - 45 checks: saving and cleaning codes, the same question hash with or without a code, the review page, the two-question rule, names, the kit fallback, unnamed codes hidden, at most three, the 30-day window, the settings, who can see what, the class page, data download, and re-running each file
  - 11 upgrade checks from the live SQL: old answers keep an empty code, and rewards and review items still update
  - the accounts (75), classes (99) and assignments (57) suites, unchanged
- **Browser, real pages with a fake Supabase:**
  - All 42 labs: a known wrong answer is sent with exactly its code, with no page errors.
  - The dashboard, a teacher's view and the class page, at 1280 and 390 px, with data from the offline database: 28 checks.

## Setup (owner)

Run in the Supabase SQL Editor, in this order:

1. `supabase/progress.sql`
2. `supabase/classes.sql`
3. `supabase/mistakes.sql`

Then push. If the site goes first, answers still save, just without their codes until the SQL is run.

## Adding or changing a lab

Give every mistake code a plain name in the lab's `MISCONCEPTIONS`, run `node scripts/build-mistakes.mjs`, and re-run `supabase/mistakes.sql`. check-site fails until the names and the file match.

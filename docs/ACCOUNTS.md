# Self-serve accounts (Phases A, B and C)

Spec: `product-specs/accounts.md` (approved 2026-12-13, with Q1–Q4 as recommended). Phase A lets
teachers, and students aged 13 or over, make their own free account, confirm their email, sign in
and save progress. Phase B keeps each lab's saved work in the account. Phase C adds teachers'
classes: join codes, class-login accounts for under-13 students, and the teacher dashboard.

## Who can do what

| Account | How it's made | Saves progress | Private tools | Coaching, whiteboard | Lesson-plan library |
|---|---|---|---|---|---|
| Free student (13+) | `signup.html` | yes | no | no | overviews only |
| Free teacher or tutor (18+) | `signup.html` | yes (their own) | no | no | yes, read-only; answer keys once verified |
| Member (invited) | `admin.mjs invite` | yes | yes | yes | by role |
| School member | an organization invitation | yes | no | yes (licensed) | by role |
| Class login (under 13) | a teacher, on `teacher.html` | yes | no | no | no |

The database decides all of this; the pages only show it.

- **`has_learner_account()`** (setup.sql): a live session, a confirmed email, and a profile that
  isn't disabled.
- **`has_learning_access()`**: `has_tool_access()` (members and licensed schools) **or** a learner
  account. Every progress, rewards and curriculum check now uses it (progress.sql, rewards.sql,
  curriculum.sql).
- **Unchanged:** coaching and the whiteboard still use `has_tool_access()`, and the private-tools
  bucket still uses `has_individual_access()`. Free accounts never become `members`.
- **`my_access()`** (accounts.sql) returns every flag in one call; `js/auth.js` uses it, and falls
  back to the old two calls if accounts.sql hasn't been run.

## Sign-up

1. **Step 1, who and age.** "I'm a student" or "I'm a teacher or tutor".
   - Students choose their birth month and year from lists, with no hint of the cutoff.
   - Under 13: no account, nothing is sent, and the page says "Ask your teacher for a class code
     to join Mathlete." A timestamp in the browser keeps the student path closed for 24 hours,
     so another year can't simply be tried.
   - Teachers tick "I'm 18 or over and I teach or tutor."
2. **Step 2, details.** First name, email, password (8+), the terms and privacy box, and the
   Turnstile captcha when it's switched on.
3. **Confirmation.** Supabase emails a link back to `account.html`, which says "You're In".
   Until it's opened, the account can't sign in. The login page explains this and can resend it.

**The trigger** (`mathlete_self_signup` on `auth.users`, accounts.sql) checks everything again:

- The account type must be `student` or `teacher`, and terms must be accepted.
- Students must be 13 or over, and teachers must tick the box.
- The name is cleaned.
- It writes the profile: role, `account_source = 'self'`, birth year, terms version and time.
- Anything else stops the sign-up, so no account is made.
- Accounts made without these details (invitations, `admin.mjs`, the join Edge Function) are
  left alone.
- An account made through the raw sign-up API without them gets no profile, and so no access.

**Answer keys wait for verification.** Nothing proves a self-declared teacher teaches, so
`teacher_lesson()` sends them each plan without its answers until you verify them:

- What's held back: practice answers and working, exit-ticket answers and explanations,
  guided-practice solutions, activity expected answers, challenge answers.
- What stays: everything else, including the worked examples in the mathematical foundation.
- The page shows a note asking them to email hello@mathletemtb.com from a school address or
  with their school's name.
- `node scripts/admin.mjs teachers` lists who's waiting; `verify <email>` opens their keys.
- Tutors, admins, teachers you set by hand, and school instructors (through a licence) aren't
  affected.

**Deviations from the spec, for the owner:**

- **Month and year are asked, not year alone.** A year alone can't tell whether a child born 13
  years ago has turned 13 yet. Only the year is stored; the month is used for the check and then
  dropped. A birthday in the current month counts as not reached yet, so nobody gets in early.
- **Unknown account types are refused, not turned into `student`** (§6 said "becomes
  student"). Refusing is stricter. The page only ever sends the two allowed types.
- **Teachers land on the dashboard for now.** "Your classes" comes with Phase C.

## Account page (`account.html`)

- **Name:** `update_my_profile`.
- **Email:** a Supabase email change, confirmed from both addresses.
- **Password.**
- **Download my data:** `my_data_export`, plus the `mathlete…` lab work in this browser. The
  sign-in token is left out.
- **Delete account:** type your email exactly, then `delete_my_account`. It deletes the
  `auth.users` row, and every table that links to it is removed by `on delete cascade`.
  - Refused for platform admins, for the only owner of an organization with other members, and
    for class-managed accounts.
  - Clears this account's lab work from the browser, but keeps guest work.
- **Managed accounts** (Phase C) see only a note and the download.
- Invitation and password-reset links still show only the password form.

## Lab work that follows the student (Phase B)

Every lesson-kit lab (35) now keeps its saved work in the account as well as in the browser. That
covers answers, hints, notes, experiments, badges, the final and the level. A lab finished on one
device opens the same on another.

**Database** (`supabase/accounts.sql` §7): `lab_state` holds one row per student per lab, read
and written only through three functions:

- `get_lab_states(labs)`: up to 10 labs at once.
- `save_lab_state(lab, state, updated_at)`:
  - An older copy, by the lab's own clock, never replaces a newer one.
  - A clock set far ahead counts as now.
  - The lab must be a registered game, and the state must be an object of 1 MB or less.
- `clear_lab_state(lab)`: for Fresh start.

All three need `has_learning_access()`. The table has no grants. Rows go with the account when it
is deleted, and "Download my data" includes them.

**Browser** (`js/lab-state.js`): each kit lab's `main.js` calls
`MathleteLabState.open(['<lab>'])` before mounting. It passes `{ studentId, storage }` to the kit,
or `{}` when signed out or the account can't be reached, which leaves the lab working as before.
The kit itself is unchanged, apart from the Fresh start wording.

- **Opening a lab:** between the account's copy and this browser's copy for the account, the
  newer wins. A newer local copy is sent at once, so work done offline catches up.
- **Guest work on this device:**
  - If the account has none for that lab, it moves in automatically.
  - If both have work, a dialog asks: "Keep the progress in your account" (the default) or "Keep
    the progress on this device". The other copy is cleared. Escape decides later.
  - For a lab read alongside (Goes Pro reading Unit 1's park), the account's copy is kept.
- **While working:** every save is written locally at once and sent within about 6 seconds, when
  the page is hidden, and with a keepalive request when it closes (up to 64 KB; anything bigger
  goes next time).
- **Fresh start:** clears the account's copy at once, then saves the empty lab.
- **Keys:** saves are now `mathlete-<lab>:v1:<account id>` instead of `…:guest`. Students
  signed in before Phase B had their work under `guest`, so it moves into their account the
  first time they open each lab.
- **Dream Line Goes Pro** opens with `['dream-line-goes-pro', 'dream-line-project']`, so the
  Unit 1 park comes from the account on a new device.

**Not in scope** (unchanged, answers only): the older stand-alone tools (Trail Builder, Gear Ratio
Lab, Strava Showdown, Jump Lab, Physics Playground, Summit Expedition) and Carve Lab, Berm Lab and
the Jump Trajectory Lab, which keep their own saves.

## Teachers and classes (Phase C)

**Where classes live.** Every class belongs to an organization (`supabase/classes.sql`).
- A teacher, tutor or admin account gets its own small organization the first time it opens
  `teacher.html` (`ensure_teacher_org()`): type `educational`, the teacher as owner,
  `organizations.personal_teacher` set.
  - It has **no subscription**, so it grants no licence and never opens the members' tools.
  - The free `teacher` plan row only holds the limits: 5 classes and 150 students (Q3). Change
    them in `plans.features`.
  - It's left out of the "working in" switcher; the teacher never sees the word "organization".
- A school's owner, admins and instructors make classes inside the school's organization, with no
  class limit.
- **Being in a class is not organization membership.** Students join `class_members`, not
  `organization_memberships`, so joining a class never takes a school seat or opens a licence.

**Tables** (row-level security on, no table grants; everything goes through functions):
- `classes`: name, optional course, join code, code on/off, under-13 flag with the consent time
  and who gave it, created by and at, archived at.
- `class_members`: class, person, `teacher` or `student`, joined by `creator`, `code` or
  `managed`, and the username of a class login.
- `class_code_tries`: every code and Class-login try.

**Codes:**
- 8 characters from `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (no 0/O, 1/I/L), from `gen_random_uuid()`
  bytes with rejection sampling.
- Typing is forgiving: any case, spaces or a hyphen (shown as `ABCD-2345`).
- The teacher can switch joining off, or make a new code. A new code also changes Class login,
  so login cards need reprinting; switching joining off leaves Class login working.
- **Rate limit** (`class_code_gate`):
  - after 3 wrong codes in 15 minutes, each try waits a second
  - after 10 from one account, or 30 from one network address (`cf-connecting-ip`, else the first
    `x-forwarded-for`), tries are refused for 15 minutes
  - a miss is returned (`{ ok: false }`), never raised, so the try stays recorded

**Students 13+** join on their dashboard ("Your classes" → the code), and can leave a class they
joined. Their teacher then sees everything a tutor would: `my_student_ids()` (progress.sql) now
includes the students of every class the caller teaches. So the dashboard, curriculum progress and
row rules on answers and sessions all follow, and nothing else changed. Tutors linked through
`student_tutors` keep working as before and are listed on `teacher.html` too.

**Class logins (under 13):**
1. The class must be marked "students under 13", which needs the consent statement ("My school has
   agreed to let students use Mathlete for school, and I'll keep their sign-in details safe."). It
   is stored with the time and the teacher, and written in the audit log.
2. The teacher types first names and last initials (up to 40 at a time).
3. The **`class-students` Edge Function**:
   1. asks `prepare_managed_students` **as the teacher** (class, limits, cleaned names)
   2. makes each sign-in with the service key: address `<32 hex>@students.mathletemtb.invalid`,
      a password like `maple-otter-47`, already confirmed, so no email is sent
   3. calls `attach_managed_student`: the profile (`account_source = 'managed'`, first name and
      last initial, no birth year) and a username unique in the class (`maya.r`, `maya.r2`)
4. The cards show once. Passwords are never stored by Mathlete outside Supabase Auth.
   "Print login cards" prints only the cards, two per row.
5. **Class login** (`login.html#class`): class code + username → `class_login_email()` → the
   normal password sign-in, with the captcha.
   - A wrong username gets a made-up address of the same shape, stable per code and username, so
     the form can't tell whether a username exists.
   - Archived classes can't log in.
6. **What the teacher can do:** new password (the function, after `begin_managed_reset`), rename,
   delete. "Remove" is for code-joined students; a class login is deleted instead, since it
   belongs to the class.
7. **What a class login can't do:**
   - change its name, delete itself, join or leave classes
   - change its email or password: the account page hides these, and the `mathlete_guard_managed`
     trigger on `auth.users` refuses them, except in the two-minute window a teacher's reset opens
   - it never shows its hidden address

**The teacher dashboard (`teacher.html`, `js/teacher.js`, `css/teacher.css`):**
- Class list: student count, active this week, the code, and the free plan's use.
- A class (`class_detail`):
  - the code, with switch off and new code
  - login cards
  - the roster: last active; labs started, finished and certified (from `lab_state`: a row,
    `completedAt`, `data.certified`); right first try over 30 days
  - the class's course skills (first-try accuracy, limited to the class's course if it has one)
  - the most-missed questions, with the most common wrong answer
  - settings, archive and restore
- One student: `dashboard.html?student=<id>&class=<id>`. It is the student dashboard, read-only:
  no tabs, rewards, goals or links to the student's own pages.

**Deleting and keeping:**
- Deleting a teacher's account archives their own organization and its classes; students keep
  their accounts.
- Class logins are deleted 12 months after their class is archived (Q4):
  `node scripts/admin.mjs purge-managed` lists them, and `--yes` deletes them. It can also be
  scheduled with `pg_cron` calling `select public.purge_managed_accounts(false);`.
- Everything is audited: class created, updated, archived and restored; code switched and
  replaced; joined, left and removed; class login created, reset, renamed and deleted; purges.

## Privacy and terms

`privacy.html` and `terms.html` are plain-language drafts (version **2026-12-13**). That version
must match in four places, and check-site tests it:

- `current_terms_version()` (accounts.sql)
- `TERMS_VERSION` (js/signup.js)
- `privacy.html`
- `terms.html`

**They need a lawyer's review before sign-up opens.** Every page footer links both, through the
six builders and the hand-written pages. Labs have no footer.

Videos:

- Embeds were already YouTube's privacy-enhanced `youtube-nocookie.com` (js/library-common.js).
  Vimeo embeds now add `dnt=1`.
- The other YouTube mentions on the site are plain links, not embeds.

## Owner setup, in order

1. **Run the SQL** in the Supabase SQL Editor, in this order (each file is safe to re-run):
   1. `setup.sql`
   2. `progress.sql`
   3. `accounts.sql` (new)
   4. `rewards.sql`
   5. `coaching.sql`
   6. `teacher-curriculum.sql`
   7. `curriculum.sql`

   8. `organizations.sql` (Phase C: `personal_teacher`, the switcher)
   9. `classes.sql` (new, Phase C)

   Resources and catalog are unchanged. **Phase C on the live project**, which already has
   Phases A and B: run `progress.sql`, `accounts.sql`, `organizations.sql`, then `classes.sql`.
2. **Email:** set up custom SMTP (Resend, for example) under Authentication → Emails → SMTP.
   The built-in sender is for testing only and sends just a few emails an hour. Paste the
   templates from `supabase/email-templates/`.
3. **Redirect URLs:** Authentication → URL Configuration. Keep
   `https://www.mathletemtb.com/account.html` in the list.
4. **Captcha:**
   1. Make a Cloudflare Turnstile widget for `www.mathletemtb.com`.
   2. Put its **secret** key in Supabase: Authentication → Attack Protection → Captcha.
   3. Put its **site** key in the GitHub repository variable `TURNSTILE_SITE_KEY` (Settings →
      Secrets and variables → Actions → Variables).

   The deploy writes the site key into `js/supabase-config.js`. Login, password reset and resend
   then show the widget too, because Supabase asks for a captcha on all of them once it's on.
   **Do the site key first (and deploy), then switch captcha on in Supabase.**
5. **Open sign-up:** Authentication → Sign In / Providers → Email. Turn on "Allow new users to
   sign up" and "Confirm email". Keep the minimum password length at 8.
6. **Plan:** Supabase Pro, before real student data (backups and no pausing).
7. **Edge Function `class-students`** (Phase C): Edge Functions → Deploy a new function → name
   `class-students` → paste `supabase/functions/class-students/index.ts`. Leave **Verify JWT on**.
   Secret `SITE_URL` (already set for `invite`).
8. **Test:** run `node scripts/test-classes.mjs` for Phase C, and `node scripts/test-signup.mjs` against the live project. It makes throwaway
   accounts through the admin API and deletes them. No emails are sent.

## Admin

| Command | Effect |
|---|---|
| `node scripts/admin.mjs disable <email>` | Stops saving; the account can still log in, download its data and delete itself. |
| `node scripts/admin.mjs enable <email>` | Undoes `disable`. |
| `node scripts/admin.mjs revoke <email>` | Bans the login. Works for any account. |
| `node scripts/admin.mjs role <email> teacher` | `teacher` is now an allowed role. |
| `node scripts/admin.mjs teachers` | Self-signed-up teachers, and who's waiting for answer keys. |
| `node scripts/admin.mjs verify <email>` / `unverify <email>` | Open or close a self-signed-up teacher's answer keys. |
| `node scripts/admin.mjs purge-managed [--yes]` | List (or delete) class logins whose class was archived 12+ months ago. |

## Tests

- **Offline, PGlite database checks** (scratchpad harness, not in the repo): 56/56, including the answer-key rules. All 41 real lessons run through `lesson_without_answers()` with no answer left, and render with no errors and no answer toggles.
  - every sign-up rule
  - learner access, saving, rewards, goals and curriculum reads
  - the private bucket refused to learners
  - disabled, banned and logged-out accounts
  - invited members unchanged
  - name, export and delete (including the cascade, the sole owner and the admin)
  - managed accounts
  - anonymous callers
- **Browser walk-through** with a stubbed Supabase: 35/35.
  - under-13 block and retry
  - student and teacher sign-ups (the exact data sent)
  - unconfirmed login and resend
  - account page: confirm, name, email, download, delete
  - managed view
  - phone width
- **check-site:** 7 new account checks (terms version, footers, sign-up order, no birth data
  stored, `my_access`, trigger roles).
- **Phase B, offline database:** 19 more checks (75 in all): newer wins, the clock clamp,
  unknown labs, size and shape limits, other students, signed out, disabled, export, Fresh start,
  and deletion.
- **Phase B, two browsers** with a fake account backend: 16/16.
  - A finished Frame by Frame (128 answers, final passed) moves from guest to the account.
  - A second browser shows the same mission board, report and Run Report.
  - A note typed in one browser reaches the other.
  - An out-of-date copy loses to the account's.
  - Both the conflict choices work.
  - Fresh start clears both copies.
  - Goes Pro gets the Unit 1 park.
  - Signed out is unchanged.
- **Phase B, all 35 labs:** signed in, each saves to the account with no page errors. Signed out,
  the existing smoke run passes as before.
- **Phase C, offline database:** 99/99.
  - teacher organizations (no licence, not in the switcher)
  - classes, consent and the 5-class limit
  - codes: format, any case, off, replaced, the per-account and per-network limits
  - isolation: two teachers, their students, dashboards, answers, class detail; students and
    signed-out visitors
  - class logins: names, usernames, the Class-login lookup and its stable decoy, and everything a
    class login can't do (including the `auth.users` guard and the reset window)
  - the class view numbers, skills and slips; the 150-student limit
  - leave and remove, the audit log, a school instructor's class, tutors
  - deleting a teacher; the 12-month purge; data download
  - The Phase A/B suite still passes 75/75. An upgrade from the live SQL (twice) and a fresh
    install with the full re-run both work.
- **Phase C, Edge Function:** `node scripts/test-class-students.mjs`, offline with a fake
  Supabase: 28/28 (passwords, addresses, the teacher asked first, undo on failure, reset, CORS).
- **Phase C, browser** with a stubbed Supabase: 44/44.
  - first visit makes the organization
  - new class with consent
  - class view, login cards and print (PDF checked)
  - reset, rename, delete, new code, back and forward
  - a student or tutor on teacher.html
  - Class login
  - joining from the dashboard
  - the teacher's view of one student
  - a class login's account page
  - 390 px
- **check-site:** 9 Phase C checks.
- **Phase C, live:** `node scripts/test-classes.mjs` (needs `classes.sql` and the deployed
  `class-students` function; run it before Captcha is switched on). It walks the spec's "done
  when" against the real project, with the real Edge Function:
  - a teacher's own space, the consent rule, three login cards
  - Class login and the decoy; the class login signs in and works
  - what a class login can't change, including its password and email in Supabase Auth itself
  - a 13+ student joins by code
  - the class view, the student's dashboard
  - isolation from a second teacher, a student and signed-out visitors
  - reset, rename, delete, a new code, joining switched off, remove
  - the audit log, purge (dry run only), and deleting the teacher
  It cleans up every account, class and organization it makes, and keeps wrong codes to a few
  so your network isn't rate-limited.
- **Live:** `scripts/test-signup.mjs`. Not run. It's a live suite, so run it only on purpose.

## Files

**New:**

- `supabase/accounts.sql`
- `signup.html`, `js/signup.js`
- `privacy.html`, `terms.html`
- `supabase/email-templates/`
- `scripts/test-signup.mjs`
- this doc
- Phase C: `supabase/classes.sql`, `supabase/functions/class-students/index.ts`, `teacher.html`,
  `js/teacher.js`, `css/teacher.css`, `scripts/test-class-students.mjs`

**Changed:**

- SQL: `supabase/setup.sql`, `progress.sql`, `rewards.sql`, `coaching.sql`,
  `teacher-curriculum.sql`, and `curriculum.sql` (through `scripts/build-classes.mjs`)
- Auth pages: `js/auth.js`, `js/login.js`, `login.html`, `js/account.js`, `account.html`
- Other scripts: `js/org.js`, `js/teacher-curriculum/access-note.js`, `js/library-common.js`
- `css/site.css`
- Builders and every page footer (the version bumps came with them)
- `scripts/admin.mjs`, `scripts/check-site.mjs`
- `.github/workflows/static.yml`, `js/supabase-config.example.js`
- `docs/ACCESS.md`, `docs/ORGANIZATIONS.md`, `CLAUDE.md` (the live-suite list)
- Phase C: `supabase/progress.sql` (`my_student_ids`), `accounts.sql` (export),
  `organizations.sql` (`personal_teacher`), `login.html` + `js/login.js` (Class login),
  `dashboard.html` + `js/dashboard.js` (Your classes, Teaching, one student's view),
  `js/student.js` (`loadDashboard(sb, studentId)`; `?v=9` on every student page),
  `js/account.js`, `scripts/admin.mjs`, `scripts/check-site.mjs`

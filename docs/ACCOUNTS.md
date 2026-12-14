# Self-serve accounts (Phases A and B)

Spec: `product-specs/accounts.md` (approved 2026-12-13, with Q1–Q4 as recommended). Phase A lets
teachers, and students aged 13 or over, make their own free account, confirm their email, sign in
and save progress. Under-13 students join later through a teacher's class code (Phase C).

## Who can do what

| Account | How it's made | Saves progress | Private tools | Coaching, whiteboard | Lesson-plan library |
|---|---|---|---|---|---|
| Free student (13+) | `signup.html` | yes | no | no | overviews only |
| Free teacher or tutor (18+) | `signup.html` | yes (their own) | no | no | yes, read-only; answer keys once verified |
| Member (invited) | `admin.mjs invite` | yes | yes | yes | by role |
| School member | an organization invitation | yes | no | yes (licensed) | by role |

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

   Organizations, resources and catalog are unchanged.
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
7. **Test:** run `node scripts/test-signup.mjs` against the live project. It makes throwaway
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
- **Live:** `scripts/test-signup.mjs`. Not run. It's a live suite, so run it only on purpose.

## Files

**New:**

- `supabase/accounts.sql`
- `signup.html`, `js/signup.js`
- `privacy.html`, `terms.html`
- `supabase/email-templates/`
- `scripts/test-signup.mjs`
- this doc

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

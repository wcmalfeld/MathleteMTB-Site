# Accounts: students and teachers sign up on their own

**Status:** draft, for the owner's approval · **Written:** 2026-12-13 · **Builds on:** `docs/ACCESS.md`, `docs/PROGRESS-TRACKING.md`, `docs/ORGANIZATIONS.md`, `docs/MULTI-ORG-PLAN.md`

## 1. Goal

Anyone who uses Mathlete can make their own account, and their progress follows them to any device. Teachers can make an account, set up a class and see how their students are doing, without asking Mathlete first.

## 2. Decisions already made (owner, 2026-12-13)

These replace the November rule that accounts are invite-only, with no open sign-up for minors.

1. **Open sign-up** for teachers and for students aged 13 and over.
2. **Under 13:** students join only through a teacher's class. The teacher creates and manages those accounts, under COPPA's school-consent route.
3. **Parent accounts** for children under 13 come later (not in this spec).

## 3. What exists today (2026-12-13)

| Area | Today |
|---|---|
| Sign-in | Login, password reset, and choosing a password from an invite (`login.html`, `account.html`, `js/auth.js`). No sign-up page; "Allow new users to sign up" is off in Supabase (`docs/ACCESS.md`). |
| Making accounts | Only you, with `scripts/admin.mjs` (account + `members` row + `profiles` row), or a school owner/admin by email invitation (`organization.html`, `join.html`, Edge Functions `invite` and `join`). |
| Saving progress | Signed out: each lab keeps its state in the browser (`lesson-kit/progress.js`, localStorage key `mathlete-<lab>:v1:guest`). Signed in: every answer also goes to the account through `record_attempt()`. The full lab state (badges, notes, level, final round, Run Report) stays in the browser only. |
| Who may save | `record_attempt()` needs `has_tool_access()`: an active `members` row, or membership of a licensed organization. The same `members` row also unlocks the private tools, so "can save progress" and "is a member" are one switch. |
| Student pages | Dashboard, My Progress, Review My Mistakes, goals, rewards (XP, streaks, badges). |
| Teachers | Tutors are linked to students only by `admin.mjs` (`student_tutors`), and there's no tutor dashboard (Phase 3 was never built). School "instructors" can be invited but see no students until classes exist (multi-org Step 5, not built). |
| Legal pages | No privacy policy and no terms. |
| Outside services | Supabase (accounts and data), GitHub Pages (hosting), Google Fonts, YouTube and Vimeo videos in some lessons, one jsDelivr script. No analytics (`js/track.js` is an empty hook). |

## 4. Account types

| Type | How they get an account | Signs in with | Can |
|---|---|---|---|
| **Student, 13+** | Sign-up page | email + password | save progress in every lab; dashboard, review, goals, rewards; join classes with a class code; delete or download their data |
| **Student, under 13** | Their teacher adds them to a class | class code + username + password (no email) | the same learning features; can't change their sign-in details, join other classes, or delete the account (their teacher can) |
| **Teacher** | Sign-up page ("I'm a teacher or tutor", confirms they're 18+) | email + password | create classes, add students, see their classes' progress; also everything a 13+ student can do |
| **Member** (unchanged) | You, or a paid plan later | as now | the above, plus private tools |
| **School members** (unchanged) | School invitation | as now | as now; instructors gain classes (§8) |
| **Tutor, admin, coach** (unchanged) | You, with `admin.mjs` | as now | as now; tutors also get the teacher dashboard for their linked students |

No one can give themselves the tutor, admin, coach or member role by signing up.

## 5. Access: saving progress is separate from membership

- A new check, `has_learner_account()`, is true when:
  - the person has a live session and a confirmed email (or is a class-managed student)
  - their profile isn't disabled
- `record_attempt()`, the dashboards, review, goals and rewards accept `has_learner_account()` or `has_tool_access()`. Organization rules still apply when the student works in a school.
- **Private tools** stay `has_individual_access()` only (members), exactly as now.
- **Free for every account:** all public labs and lessons, saving progress, the student pages and rewards.
- **Not included for free accounts:**
  - private tools (Physics Playground, Summit Expedition)
  - the whiteboard and coaching pages
  - the teacher lesson-plan library (see open question Q2)
- Existing invited members keep everything they have; nothing is taken away.

## 6. Sign-up (Phase A)

**`signup.html`**, linked from the login page and the site's "Log in" menu:

1. **"I'm a…":** student, or teacher or tutor.
2. **Age check** (students), asked neutrally: "What year were you born?" from a list, with no hint about what the cutoff is.
   - **Under 13:** no account is made and nothing typed is kept. The page says: "Ask your teacher for a class code to join Mathlete." A browser flag stops the form from simply being tried again with another year.
3. **Teachers:** a box to tick, "I'm 18 or over and I teach or tutor."
4. **Details:** email, password, first name, then accepting the terms and the privacy policy (links).
5. **Bot protection:** Supabase's built-in captcha (Cloudflare Turnstile).
6. **Confirm email:** Supabase sends a confirmation link. Until it's clicked, the account can't sign in.

**After confirmation:**
- A database trigger on new accounts creates the `profiles` row.
- The role comes from the sign-up choice, but only `student` or `teacher` are allowed; anything else becomes `student`.
- The birth *year* is stored; the full date is never asked for.
- Students land on their dashboard, teachers on "Your classes".

**Also in Phase A:**
- **`privacy.html` and `terms.html`** (§10), linked in every page footer.
- **Account page additions:**
  - change name, email or password
  - **download my data** (JSON: profile, answers, goals, rewards, lab state)
  - **delete my account** (confirm by typing your email). This removes the account and everything linked to it, using the existing `on delete cascade` links.
- **Login page:** "New here? Create an account."

## 7. Progress that follows the student (Phase B)

**Built 2026-12-13** (docs/ACCOUNTS.md). The table and functions live in `supabase/accounts.sql` §7 (`get_lab_states`, `save_lab_state`, `clear_lab_state`).

**A new table, `lab_state`,** holds one row per student per lab:
- the kit's saved state (the same object it keeps in localStorage)
- when it was last updated
- its version

It has two functions, `get_lab_state(lab)` and `save_lab_state(lab, state, updated_at)`. Only the owner of a row can read or write it; class teachers can read it (§8).

**How labs use it:**
- `js/lab-state.js` gives each lab's `main.js` a storage adapter for the kit's `storage` option, along with the student's id as `studentId`.
- The kit itself doesn't change: it already takes a storage adapter and a student id.
- Saves are debounced (about every 10 seconds, and when the page is hidden), and the local copy is still written at once, so a dropped connection loses nothing.

**Rules:**
- **On opening a lab signed in:** the newer copy wins between the account's state and this browser's copy for that account.
- **First sign-in on a device that has guest progress:** if the account has no state for that lab, the guest progress moves to the account automatically. If both have state, the student chooses: "Keep the progress on this device" or "Keep the progress in your account".
- **Fresh start** clears both copies. Answer history in the account stays, as now.

**Which labs:** every lab on the lesson kit: 33 on the mission shell and 2 on the lesson shell (35 in all). The older stand-alone tools (Trail Builder, Gear Ratio Lab, Strava Showdown, Jump Lab, Physics Playground, Summit Expedition) keep sending answers only.

## 8. Teachers and classes (Phase C)

*Built 2026-12-13: see docs/ACCOUNTS.md → "Teachers and classes (Phase C)".*

**Where classes live.** Every class belongs to an organization, so the school rules already built (licences, resources, privacy between schools) apply as they are:
- A **school** instructor creates classes inside the school's organization.
- A **self-signed-up teacher** gets their own small organization on first sign-in: type `educational`, the free `teacher` plan, the teacher as owner. They never need to see the word "organization": the page calls it "Your classes".

**New tables:**
- `classes`: organization, name, course (optional), join code, whether the code is on, the date it was created, and who made it.
- `class_members`: class, person, role (`teacher` or `student`), and how they joined (`code` or `managed`).

**Creating a class.** Name, optional course, then "Will any students be under 13?"
- **If yes,** the teacher confirms the school-consent statement: "My school has agreed to let students use Mathlete for school, and I'll keep their sign-in details safe."
- The class gets an 8-character code with no look-alike letters (0/O, 1/I/L), which the teacher can switch off or replace.

**Students 13+** join from their dashboard: "Join a class", then type the code. Codes are rate-limited, so repeated wrong tries are slowed and then blocked for a while.

**Students under 13 (managed accounts):**
- The teacher types first names and last initials (or pastes a list).
- Mathlete creates each account with a username and a generated password, and the teacher prints **login cards**.
- Behind the scenes the account has a placeholder address that can't receive mail (`<random>@students.mathletemtb.invalid`). The student never sees it, and no email is ever sent to it.
- Students sign in on **"Class login"** (on the login page): class code, username, password.
- The teacher can reset a password, rename, remove from the class, or delete the account.
- Managed accounts:
  - collect no email, birth date or photo
  - show only the first name and last initial to the teacher
  - never appear on anything public

**The teacher dashboard (`teacher.html`):**
- **Class list:** student count, active this week, the code.
- **A class:**
  - roster
  - each student's last activity
  - labs started, finished and certified (from `lab_state` and sessions)
  - first-try accuracy by skill (from `question_first_tries`)
  - the most common slips
- **One student:** the existing student dashboard, opened for that student. `student_dashboard(p_student)` already takes a student id; its permission check widens to "teacher of a class this student is in".

Tutors linked through `student_tutors` see the same dashboard for their students. This is the tutor dashboard that was never built (Phase 3).

**Limits on the free teacher plan:** up to 5 classes and 150 students (open question Q3).

## 9. Not in this spec

- parent accounts and parent reports
- assignments and due dates
- paid plans and billing
- the platform admin screens (multi-org Step 4)
- sign-in with Google or Microsoft (worth adding later for schools)

## 10. Privacy and terms (Phase A)

**`privacy.html`** says in plain language:
- **What's collected:**
  - account details (name, email, birth year)
  - answers, hints and lab work
  - rewards
  - for managed under-13 accounts: only first name, last initial, username and learning data
- **Why:** to save learning and show it to the student and their teacher.
- **Who can see it:**
  - the student
  - their teachers and tutors
  - the school's admins for school work
  - Mathlete
- **Where it's stored, and the outside services used:** Supabase, GitHub Pages, Google Fonts, YouTube, Vimeo, jsDelivr, and the email service.
- **No selling, no advertising, no tracking analytics.**
- **For under-13 students:** accounts only through a school or teacher acting with the school's consent; parents can ask the teacher, or Mathlete at hello@mathletemtb.com, to see or delete their child's data.
- **How to delete or download data, and how long data is kept:** until the account is deleted; inactive managed accounts are deleted when their class has been archived for 12 months.

**`terms.html`:**
- the site is for learning
- it gives no riding advice (the labs' disclaimers)
- acceptable use
- teachers are responsible for their class codes and login cards

**Lawyer review.** These pages should be reviewed by a lawyer before sign-up goes live. The build will write a plain-language draft, but it isn't legal advice.

**Videos.** Lesson videos switch to YouTube's privacy-enhanced embed (`youtube-nocookie.com`) and Vimeo's `dnt=1`.

## 11. Security

- Row-level security on every new table. Teachers see only students in their classes; students see only themselves.
- Roles from sign-up are limited to `student` or `teacher`, and are checked in the database trigger, not the page.
- Captcha on sign-up, plus Supabase's rate limits. Class codes are rate-limited per user and per network address.
- Managed students can't change their email or password themselves, and can't join other classes.
- Deleting a teacher's account doesn't delete their students. Their classes stay with the organization, and a self-signed-up teacher's organization is archived.
- Every create and delete of classes, managed accounts and memberships goes into the existing audit log.

## 12. What you need to do (outside the code)

1. **Supabase:**
   - turn "Allow new users to sign up" **on** and "Confirm email" **on**
   - add the Turnstile captcha keys
   - set the site URL and the redirect URLs
2. **Email:** custom SMTP is required; Supabase's built-in email is limited to a few messages an hour. Finish setting up Resend (send from hello@mathletemtb.com), and turn on the branded templates the build provides.
3. **Supabase Pro** before real students sign up (already agreed for the WCA pilot).
4. **Lawyer review** of the privacy policy and terms.
5. **SQL:** run the new and changed SQL files in the order the build report gives.

## 13. Build order and how each phase is proven

| Phase | Scope | Done when |
|---|---|---|
| **A** | Privacy and terms pages; `has_learner_account()` and the access split; the profile trigger; `signup.html` with the age check and captcha; account page (edit, download, delete) | A 13+ student and a teacher can sign up, confirm, sign in and save answers. An under-13 entry makes no account. A free account can't open a private tool. Members keep everything. Live test (`test-signup.mjs`) with throwaway accounts. |
| **B** | `lab_state` and `js/lab-state.js`; every kit lab's `main.js` passes storage and student id; guest-progress move and the choice; Fresh start clears both | A lab finished on one browser shows the same badges, notes and Run Report on another. Guest progress moves on first sign-in. All lab suites and the 33-lab smoke run pass. |
| **C** | Teacher organizations; `classes`, `class_members` and codes; join by code; managed accounts, login cards and class login; teacher dashboard; tutors on the same dashboard | A teacher signs up, makes a class with under-13 students, prints cards; the students sign in and work; the teacher sees each student's progress; a 13+ student joins by code; nobody sees another class's students (isolation tests). |

Each phase gets its own build write-up in `docs/` and passes check-site and every offline suite. The live-Supabase suites are only run with the owner.

## 14. Open questions for the owner

- **Q1. Name on the sign-up page:** "Create your account" with the two buttons "I'm a student" and "I'm a teacher or tutor". Recommended.
- **Q2. Teacher lesson-plan library:** should self-signed-up teachers get it?
  - Recommended: **yes, read-only**, since it's what makes a free teacher account useful.
  - Alternative: members and school instructors only.
  - **Decided 2026-12-13 (owner):** yes, read-only, but **answer keys wait until Mathlete verifies the teacher** (`admin.mjs verify`), because the teacher box is self-declared and a student could tick it. Teachers who come through a school's licence get keys without this.
- **Q3. Free teacher limits:** 5 classes and 150 students (recommended), or something else.
- **Q4. Data kept after a managed class is archived:** 12 months, then deleted (recommended).

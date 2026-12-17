# Season Pass: a plan for every ride, and a parent who can see it working

**Status:** approved 2026-12-16 (owner: "approve the Season Pass spec, start building Phase 1"); Phase 1 only; Phase 1 built 2026-12-16 (`docs/MISTAKES.md`) · **Written:** 2026-12-16 · **Builds on:** `accounts.md`, `assignments.md`, `docs/ACCOUNTS.md`, `docs/PROGRESS-TRACKING.md`, `docs/REWARDS.md`

Approving this spec approves **Phase 1 only** (§5). Phases 2 to 5 are outlined so the direction is clear, and each gets its own detailed spec and approval.

## 1. Goal

A student opens Mathlete and already knows what to do today. A parent can see, in one minute a week, what their child learned. A coach starts each conversation knowing what to talk about.

The labs stay free. The Season Pass is the guidance around them:

| Part | What it is | For |
|---|---|---|
| **Find Your Line** | A short check that maps what the student knows, what's shaky and what's new | Student |
| **The Daily Ride** | About 15 minutes, already chosen: keep something fresh, fix one mistake, take one step in a lab | Student |
| **The Sunday Report** | A one-minute email: what they learned, a mistake they fixed, a question to ask at dinner | Parent |
| **Coach check-ins** | Short conversations with a person who has already seen the two things worth discussing | Student and parent |
| **The Portfolio** | The season's finished lab work, collected into one printed book | Family |

## 2. Who it's for first

Algebra 1 students aged 13 and over, and their parents.

- **Algebra 1** is our most complete course: all 42 topics have an MTB lab, and all 130 skills have tracked questions.
- **13 and over** can already have their own account. Most Algebra 1 students are about that age, so the pilot doesn't need to wait for under-13 accounts and their legal review.

## 3. What exists today (checked in the code, 2026-12-16)

| Area | Today | Gap |
|---|---|---|
| Answers | Every answer is saved with the question, the hints used and the try number | **The kind of mistake is thrown away** (§5) |
| Mistake names | 37 labs name their mistakes: 1,484 labels | They exist only inside each lab |
| Skills | First-try accuracy per skill: strong, developing, needs practice | No placement check. Only 3 topics in the whole curriculum list what to learn first |
| Fresh questions | 95 of the 130 Algebra 1 skills have practice that makes new numbers | 35 skills need it before the Daily Ride can cover them |
| Review | Missed questions wait on the Review page | The same question comes back, not a new one, and nothing returns on a schedule |
| Parents | The `parent` role is allowed in the database | No sign-up, no link to a child, no page |
| Under 13 | Class logins, through a teacher, with the school's consent | A parent can't make an account for their child |
| Coaches | A tutor can be linked to a student and open their dashboard | Nothing prepares the coach for the conversation |
| Payment | `plans` and `subscriptions` tables, for schools | No billing, and no family plan |

## 4. Rules that hold in every phase

1. **No AI grading and no AI-written reports.** Answers are checked by the labs' own math. Reports are built from saved facts and sentences the owner has approved.
2. **The labs, saved progress and mistake review stay free.** Nothing a student has today moves behind the pass.
3. **The student is never surprised.** They can see who is linked to them and read every report their parent gets.
4. **No diagnoses, rankings or comparisons with other children.** Reports describe work, never the child's ability.
5. **One slip is not a pattern.** We name a mistake as a habit only after it appears on at least two different questions.
6. **Honest quiet weeks.** If a student did nothing, the report says so kindly and briefly.
7. **No tracking.** The privacy page promises no tracking analytics, so emails have no open-tracking.
8. **Nothing is advertised before it works.**

## 5. Phase 1: keep the mistake (ready to build)

### The problem

When a student gives a wrong answer, the lab often knows why: "Reversing the x- and y-coordinates", say. It shows the right feedback, then the reason is lost:

- The shared kit passes the reason along (`code` in `lesson-kit/progress.js`).
- Each lab's `main.js` leaves it out when it saves the answer.
- `js/progress.js`, `record_attempt()` and the `question_attempts` table have no place for it.

The Daily Ride, the Sunday Report and coach check-ins all depend on this. Lost reasons can't be recovered later, so it comes first. It also helps every student, tutor and teacher straight away, pass or no pass.

### What to build

1. **Labs.** Each lab's `main.js` sends the reason when it has one.
   - 39 labs use the shared kit, where the reason is already called `code`.
   - 3 older labs (Berm Lab, Carve Lab, Jump Trajectory Lab) have their own version of that code. Berm Lab calls the reason `misconception`; the other two are checked during the build.
   - The four older stand-alone pages that save answers don't change.
2. **`js/progress.js`.** Sends a new `p_mistake_code`, for wrong answers only. Codes that carry no reason (`wrong`) are left out.
3. **Database (`supabase/progress.sql`).**
   - A `mistake_code` column on `question_attempts`, empty for older answers.
   - `record_attempt()` takes the code as a new optional last parameter. The old version of the function is dropped, as was done for the last change, so there's only one.
   - A code is lowercase words joined by hyphens, up to 60 characters. Anything else is saved as empty. **A bad code never stops an answer from saving.**
   - A correct answer never stores a code.
4. **Labels (`supabase/mistakes.sql`, generated).** A builder reads every lab's mistake names into a table with one row per **lab and code**.
   - Why per lab: 142 codes are used by more than one lab, and 109 of those are worded differently from lab to lab.
   - The kit's own general codes get labels too.
   - A code with no label is never shown as raw text.
5. **Show it.**
   - **Student dashboard:** "Mistakes to fix", up to three. Each shows the label, the lab, how many questions it appeared on, and a link to practise.
   - **Tutor and teacher view of a student:** the same list.
   - **Class page:** the most common mistakes in the class, beside the most-missed questions it already shows.
   - A mistake appears only if it came up on two or more different questions in the last 30 days. Both numbers live in `progress_settings`.
6. **Privacy page.** One line saying we save the kind of mistake along with the answer.

### Design choices

- **The code gets its own column and doesn't go inside the saved question.** When an answer has no question key, the saved question is what identifies repeats. Adding the code there would make one question look like several.
- **Old answers stay blank.** The saved lab state keeps only the latest reason for each question, so filling in history from it would give a misleading picture.

### Done when

- [ ] In each lab that names its mistakes, a known wrong answer saves the right code, and a correct one saves none.
- [ ] The same wrong answer still counts as the same question as before.
- [ ] An answer with a malformed or missing code still saves.
- [ ] Every code a lab can send has a label, and `check-site.mjs` fails if one doesn't.
- [ ] A mistake made once doesn't appear as a habit; made on two questions, it does.
- [ ] A student can't see another student's mistakes, and a teacher sees only their own classes.
- [ ] Answers queued while offline before the update still save after it.
- [ ] All offline suites and `check-site.mjs` pass. The live progress test is run only with the owner.

### Release order

1. The owner runs `progress.sql`, then `mistakes.sql`.
2. Only then is the site pushed. The other way round, the new pages would send a field the database doesn't know yet.

## 6. Phase 2: family accounts

### 2a. Parents of students 13 and over

- **Sign-up:** "I'm a parent or guardian" on `signup.html`, with a box confirming they're 18 or over.
- **Linking:** the student makes a family code on their account page and gives it to their parent. Either can end the link at any time.
- **A parent sees:** time spent, topics worked on, skill status, mistakes to fix, mistakes fixed, and the weekly reports.
- **A parent doesn't see:** every individual answer, lab notes, or whiteboard sessions.
- **A parent can't:** answer, set goals, change the student's account, or see another family.

**Parents need their own permission list.** Tutors' and teachers' access all comes from one function, `my_student_ids()`, which also allows setting goals and opens whiteboard records and saved answers. Parents get a separate `my_child_ids()`, and one read-only function that returns only what's listed above.

### 2b. Children under 13

A parent makes the account, with a first name, a username and a password, and no email address for the child. The child uses a family version of Class login.

US law (the COPPA rule, 16 CFR Part 312) sets conditions. From our reading, to be **confirmed by a lawyer before anything is built**:

| Requirement | Plan |
|---|---|
| Verifiable parental consent before collecting a child's information ([§312.5](https://www.law.cornell.edu/cfr/text/16/312.5)) | Paid pass: a card payment that notifies the account holder is one accepted method. Free or pilot: "email plus", meaning an email and then a confirming step |
| "Email plus" is allowed only if the child's information isn't disclosed (§312.5(b)(2)) | Ask the lawyer whether a coach seeing the child's work counts as disclosure |
| A direct notice to the parent: what's collected, how it's used, how to consent ([§312.4](https://www.law.cornell.edu/cfr/text/16/312.4)) | A one-page notice in the consent email |
| The parent can review and delete the data, and stop further collection ([§312.6](https://www.law.cornell.edu/cfr/text/16/312.6)) | Download, pause and delete on the parent's page |
| A written retention policy, with no indefinite keeping ([§312.10](https://www.law.cornell.edu/cfr/text/16/312.10)), and a written security program ([§312.8](https://www.law.cornell.edu/cfr/text/16/312.8)) | Both written before launch. Proposed: delete after 12 months without use, with a warning first |

A child who has a class login through school keeps it. A parent can't take over a school account, because the school gave that consent.

## 7. Phase 3: Find Your Line and the Daily Ride (Algebra 1)

**First, two pieces of groundwork:**
- A map of which Algebra 1 topics depend on which, for all 42 topics, drafted for the owner to check.
- Fresh-number practice for the 35 skills without it. Until a skill has it, the Daily Ride sends the student to the lab instead.

**Find Your Line**
- About 20 questions, in one or two sittings. It starts mid-course and moves forward or back along the map.
- "I haven't learned this yet" is always an answer, and it isn't counted as wrong.
- The result is a trail map: solid, shaky, or not ridden yet. There's no score or grade level.
- It never uses questions from a lab's final.
- Misses here don't fill the Review page.

**The Daily Ride**

| Part | About | Chosen by |
|---|---:|---|
| Keep it fresh | 4 min | Skills due to come back, oldest first |
| Fix one | 3 min | The most frequent open mistake, with new numbers |
| Step forward | 8 min | The next unfinished part of the current lab |

- **Coming back on a schedule:** a skill answered correctly returns after 3, 7, 21, then 45 days. A miss brings it back the next day. These intervals are our starting guess, kept in settings. The principle of spacing practice is in our evidence file (`curriculum/lesson-plans/research.md`, R8).
- **A mistake is "fixed"** when the student gets two new questions of that kind right, on two different days, without hints.
- **Stopping is fine.** A half-finished ride is saved. A missed day isn't carried over, so no backlog builds up.
- It uses the labs' own questions and checking, and existing XP and streaks.

## 8. Phase 4: the Sunday Report

Sent on Sunday evening, family time, through the email service already used for accounts. An example (fictional student and numbers):

> **Riley's week: 4 rides, 58 minutes**
> **Learned:** finding slope from two points.
> **Fixed:** Riley had been swapping the x- and y-coordinates. On Tuesday and Friday, they got new ones right without hints.
> **Still working on:** equations with variables on both sides.
> **Ask at dinner:** "How can you tell from two points whether a trail is climbing or dropping?"

- The dinner questions are written one per topic, 42 for Algebra 1, and approved by the owner.
- The email has a first name only and no answers. Details need a sign-in.
- The student sees the same report on their dashboard.
- Every email has a one-click way to stop it.

**What the evidence supports:** in a randomised trial in 22 US middle and high schools, automated alerts to parents reduced course failures and improved attendance, but didn't raise standardised math scores ([J-PAL summary](https://www.povertyactionlab.org/print/pdf/node/2353)). Those alerts weren't this report, so it's a guide, not proof. We shouldn't claim that the report raises math scores. The Daily Ride has to do the teaching.

## 9. The pilot: one season, about 10 families

The pilot starts after Phase 4, with students who are 13 or over and taking Algebra 1. It lasts 8 weeks. Coaching and payment are handled by hand, so we learn what families want before building more.

- **Coach check-ins:** one every two weeks, usually 10 minutes. The coach opens a one-page brief with the week, one thing that went well, and the one mistake to talk about.
- **Payment:** a payment link from a card processor, so card details never touch the site. The owner switches the pass on by hand.

| Question | Proposed bar |
|---|---|
| Do students use it? | 7 of 10 do at least 3 rides a week, in at least 6 of the 8 weeks |
| Do they improve? | On shaky skills, most students score higher on new questions at the end than at the start |
| Do parents value it? | At least 5 of 10 pay for a second season |

**Stop and rethink if** fewer than 4 students are still riding weekly at week 4, or fewer than 3 families renew.

Ten families can show whether people use it and pay for it. They can't prove that it teaches better than something else, and we won't say that it does.

## 10. Phase 5: after the pilot, if it earns it

Automatic billing and a family plan, the printed Portfolio, under-13 students in the pass, and more courses. Family plans get their own table: the existing `subscriptions` belong to organizations, and joining one can open a school's licences.

## 11. Not in this spec

- AI tutoring or chat
- A phone app
- Public leaderboards or student-to-student messaging
- Payments with state education accounts
- Changes to what teachers and schools get, beyond seeing mistakes (Phase 1)

## 12. Risks

| Risk | What we do |
|---|---|
| Students feel watched by their parents | They make the link, see every report and can end it |
| The daily plan feels like homework | It's short, it ends, and most of it is the lab they're already in |
| A wrong "mistake" label misleads a parent | The two-question rule, and labels checked against each lab |
| Coaching takes more time than the price covers | Log coach minutes in the pilot before setting a price |
| Work on the pass stalls new labs | Phase 1 is small. Review lab plans again before Phase 3 |

## 13. Questions for the owner

**Needed before Phase 1:** none.

**Needed before Phase 2 or the pilot:**

| # | Question | Recommended |
|---|---|---|
| Q1 | How many students use Mathlete each week now, and has any family ever paid? | Needed to set realistic pilot bars |
| Q2 | Start with students 13 and over, and add under-13s later? | Yes |
| Q3 | Should parents see patterns only, or every answer? | Patterns only |
| Q4 | Who coaches the pilot families? | The owner first, so we learn what a check-in needs |
| Q5 | Is the pilot paid or free? | Paid, at a reduced founding price: a free pilot can't tell us whether parents will pay |
| Q6 | What price? | Decide outside this file, because the repository is public |
| Q7 | Who is the lawyer for the privacy, terms and under-13 review? | Line this up now, since Phase 2b and open sign-up both depend on it |
| Q8 | Is "Season Pass" the final name? | Keep as the working name. Bike parks use it for lift access, so test it with parents |

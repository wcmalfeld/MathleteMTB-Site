# Organizations and licenses

How schools and academies use Mathlete: one shared platform, a private
workspace per organization, access controlled by a license. Plan and audit:
[MULTI-ORG-PLAN.md](MULTI-ORG-PLAN.md). This page covers **Step 1** (the
foundation: organizations, memberships, licenses, seats, isolation),
**Step 2** (invitations, the organization page, CSV import) and **Step 3**
(the resource catalog, what licenses include, what schools switch on,
branding).

## Setting up the database

Run these in the Supabase **SQL Editor**, in this order (each is safe to
re-run, and re-running any of them later is fine):

1. `supabase/setup.sql`
2. `supabase/progress.sql`
3. `supabase/accounts.sql` (self-serve sign-up; see docs/ACCOUNTS.md)
4. `supabase/organizations.sql`
5. `supabase/resources.sql`
6. `supabase/curriculum.sql`
7. `supabase/catalog.sql`

`catalog.sql` and `curriculum.sql` are generated (`node scripts/build-catalog.mjs`,
`node scripts/build-classes.mjs`); re-run them in the SQL Editor whenever labs
or Classes change.

Then, in the terminal: `nvm use 20`, `node scripts/test-organizations.mjs`
(throwaway organizations and people, deleted afterwards) and
`node scripts/test-progress.mjs`.

## Who is who

| | How they get in | What they see |
|---|---|---|
| **Direct account** (private tutoring clients) | a `members` row, as before (`admin.mjs invite`) | their own work; private tools |
| **Organization member** | a membership: owner, admin, instructor or student | their own work; owners/admins see their organization's work and members |
| **Platform admin** (Mathlete) | `platform_admins` (`admin.mjs superadmin`) | every organization |

One person can be a direct account and belong to several organizations, with
a different role in each. A person in more than one place chooses where
they're working with the **Working in** switcher on their dashboard; their
answers are saved to that organization. The server re-checks the choice
every time.

## When can someone use an organization?

They can **learn or teach** in it when all are true: their membership is
active, the organization is **active**, and its license is current
(active, or trialing, within its dates; past due keeps working for the grace
period in `platform_settings.past_due_grace_days`, 14 days by default).

| Organization status | Students and instructors | Owners and admins |
|---|---|---|
| pending | not yet | can manage (set it up) |
| active | yes, if the license is current | yes |
| suspended | no, from the next request | can still see it (to sort it out) |
| archived | no; hidden from the switcher | no; records are kept |

Nothing is ever deleted when access ends: records stay, and organizations
with history can't be deleted.

## Seats

Student seats are licensed; instructors, admins and owners don't use seats.
Used = active students; reserved = pending student invitations (Step 2).
Adding a student, or reactivating one, needs a free seat, checked under a
lock so two additions can't take the last seat. Removing or suspending a
student frees their seat. A new license can't have fewer seats than students
already active.

## Licenses

Plans are configurable (`plans`): seat limit, interval, products
(`academics`; MTB Coaching would be a separate product), and an optional
price set by Mathlete (none are invented). A license is a `subscriptions`
row. Activating a new license ends the current one (it stays in the history,
pointing to its replacement). Statuses: pending, trialing, active, past_due,
suspended, canceled, expired. Canceled and expired are final; renew by
activating a new license. Payment providers come later (Step 6); manual
licenses are real subscription records, not a bypass.

## Commands (terminal)

```
node scripts/admin.mjs plan pilot 50 term Organization Pilot
node scripts/admin.mjs org create world-class-academy sports_academy World Class Academy
node scripts/admin.mjs license world-class-academy pilot 30 2026-12-01 2027-06-30
node scripts/admin.mjs org add world-class-academy owner@example.com owner
node scripts/admin.mjs org status world-class-academy active
node scripts/admin.mjs org add world-class-academy student@example.com student
node scripts/admin.mjs orgs
node scripts/admin.mjs org show world-class-academy
node scripts/admin.mjs org member world-class-academy student@example.com removed
node scripts/admin.mjs license-status world-class-academy suspended Unpaid invoice
node scripts/admin.mjs org status world-class-academy suspended
```

`org add` sends a new person an email to set up their account (they don't
get a direct Mathlete membership; their access comes through the
organization). Schools invite their own people from the organization page
(below).

## Invitations (Step 2)

An owner or admin invites someone by email from **organization.html →
Members** (one person) or **Import** (a CSV list, checked in a preview
before anything is sent).

1. The database (`create_invitation`) checks the inviter's role (only an
   owner invites owners or admins), the address, and — for students — that
   a seat is free. A pending student invitation holds a seat for 7 days.
2. It makes a random link token and stores **only its hash**. Inviting the
   same address again ("Re-send") cancels the old link.
3. The `invite` server function emails the link (`join.html#t=…`) through
   Resend. Until email is set up, the page shows the link to copy and send
   yourself. The function acts as the signed-in admin, so the database
   makes every decision.
4. The invitee opens the link. **join.html** shows the organization, role
   and address, then:
   - **new to Mathlete:** they choose a password; the `join` server
     function creates the account for the invited address and accepts in
     one step (and removes the account again if accepting fails);
   - **already has an account:** log in (with that address), come straight
     back, one click to accept;
   - **logged in as someone else:** told so, and offered a log-out.
   Expired, used and withdrawn links each get a plain explanation.

Accepting adds the membership, marks the invitation used (a link works
once) and records `member.joined` in the audit log. Tokens and addresses
are never written to the log.

### The organization page (`organization.html`)

For owners and admins (and platform admins, who get a picker of every
organization). Tabs:

- **Overview:** seats, instructors, license; a getting-started checklist
  that ticks itself off from real data (owner, license, welcome message,
  instructors, students) and "Mark setup complete"; owners and admins;
  recent activity.
- **Members:** invite one person; filter by role and status, search; change
  role, suspend, reactivate, remove (records are kept; removing frees a
  student's seat). Admins can't touch owners or admins. Invitations: re-send,
  withdraw.
- **Import:** CSV with `email, first_name, last_name, role` (role blank =
  student; header optional; up to 500 rows). The preview flags bad
  addresses, duplicates, existing members, people already invited, roles
  the inviter can't give and students beyond the free seats. Results can be
  downloaded, including any links to send by hand.
- **Resources:** switch licensed labs, courses, sports and features on or
  off; recommended topics; collections (Step 3, below).
- **Settings:** name, welcome message, logo and accent colour.
- **Student preview:** exactly what students see on their dashboard.
- **Subscription:** owners and platform admins only; license and history.

Someone who manages an organization but has no learning access of their own
is sent here after logging in; members see a "Manage …" link under the
"Working in" switcher on their dashboard.

### Setting up email and the server functions (Supabase dashboard)

The page works without these (invitations become links to copy), but new
people can't create their account until `join` is deployed.

1. **Resend** (resend.com): add and verify the domain `mathletemtb.com`
   (it gives you DNS records to add where the domain is registered), then
   create an API key.
2. Supabase → **Edge Functions → Secrets**: `RESEND_API_KEY` (the key),
   `INVITE_FROM` = `Mathlete <invites@mathletemtb.com>`, `SITE_URL` =
   `https://www.mathletemtb.com`.
3. **Edge Functions → Deploy a new function → Via editor**: name `invite`,
   paste all of `supabase/functions/invite/index.ts`, deploy. Then name
   `join`, paste `supabase/functions/join/index.ts`, deploy, and in its
   settings turn **off** "Verify JWT" (people joining aren't signed in yet).
4. Optional: Supabase → Authentication → Emails → SMTP settings → use the
   same Resend account, so password-reset emails come from your domain too.

Then run `node scripts/test-organizations.mjs` again: it also tests `join`
once it's deployed.

## Resources and entitlements (Step 3)

### The catalog

One global list of what Mathlete offers (`resources`), generated from the
site's own configuration by `node scripts/build-catalog.mjs`, which writes
`supabase/catalog.sql` (and `js/course-topics.js`, course outlines for the
browser):

| Type | From | Examples |
|---|---|---|
| feature | the script | `feature.practice-engine` (saving answers, dashboard, review, goals) |
| sport | the script | `sport.mtb`, `sport.ski` (surfing, climbing: coming soon) |
| course | `content/classes/` | `course.alg1` … `course.precalc` |
| lab | `js/tools-config.js` (live, public) and Classes activities | `trail-builder`, `slope-lab`, `jump-trajectory-lab` |
| lab, coming soon | `upcoming` in `js/lab-categories.js` | `suspension-setup-studio`, `berm-lab` |

Every organization uses the same resources; nothing is copied. Ids are
permanent: something removed from the site is marked retired, never
deleted. Labs **require** their sport (switch Mountain Biking off and its labs
pause) and Classes labs are **part of** their course (shown together). The
private Summit Expedition isn't listed: it stays direct-accounts-only.

### Included vs switched on

- **What a license includes** is Mathlete's call: each plan includes a list
  of resources, or everything (`plans.all_resources`). Per organization,
  Mathlete can **grant** an extra or **exclude** one. Plans that existed before
  Step 3 include everything, so nothing changed for schools already set up.
  **A new plan includes nothing until you add to it.**
- **What's switched on** is the school's call, on its **Resources** tab:
  anything included can be switched on or off. Something not included shows
  "Not in your plan" with no switch; the database refuses it either way.
  Whether resources added to the license later start on is the school's
  choice too.

Students can use a resource when (all checked on the server): their
membership, the organization and its license are active; the license includes
it; the school has it on; its sport is on; Mathlete hasn't marked it coming
soon or paused; their role may use it. `record_attempt()` refuses to save work
done in an organization in any lab that fails this, so a school's settings
decide what counts for its students. The public lab pages themselves stay
public (we license the platform, not the files).

### Courses, collections, branding

- **Recommended topics:** chosen from the courses the license includes;
  students see them on their dashboard and as a "Recommended by …" badge in
  Classes. Courses outside the plan get a note in Classes. Mathlete's
  curriculum itself can't be changed.
- **Collections:** named lists of resources ("Start here", "Quadratics
  week"). Students see only the switched-on items.
- **Branding:** logo (PNG, JPEG or WebP, under 512 KB, 64–2000 px; stored in
  the public `org-branding` Storage bucket, only writable by that school's
  owners and admins) and an accent colour, which must reach 3:1 contrast on
  the dark student pages. Mathlete's own branding stays.
- **Student preview** and the student dashboard's "Your school" section are
  drawn by the same code from the same database function
  (`org_student_view`), so the preview is exactly what students see.

### Commands (terminal)

```
node scripts/admin.mjs catalog                          every resource id
node scripts/admin.mjs plan-resources pilot             what a plan includes
node scripts/admin.mjs plan-resources pilot all         everything, now and later (or: none)
node scripts/admin.mjs plan-resources pilot add slope-lab course.alg1 sport.mtb feature.practice-engine
node scripts/admin.mjs plan-resources pilot remove jump-lab
node scripts/admin.mjs entitle world-class-academy grant sport.ski       (or exclude, clear)
node scripts/admin.mjs org resources world-class-academy  what it includes and has on
```

### Weekly pilot report

```
node scripts/admin.mjs pilot-report world-class-academy            the last 7 days
node scripts/admin.mjs pilot-report world-class-academy 30 --save  the last 30, also saved
```

It covers how an organization's classes used Mathlete:
- **People:** classes, staff, and students: active in the window, and ever active.
- **Answers:** how many, right first try, hints and time per answer.
- **Labs:** started, finished and certified.
- **What went wrong:** the questions missed most on the first try (each with at least 3 tries), and the most common mistakes, by their plain names.
- **Assignments:** how many were set, and how many are open.

It shows totals only. No name, email or username is read, so the report can be shared with a school. `--save` writes it to the git-ignored `private-content/strategy/pilot-reports/`.

**Who counts:** students are those in the organization's live classes, plus its student members. A student is active if they answered, saved lab work or played in the window.

The sums are in `scripts/pilot-report.mjs`, tested offline by `scripts/test-pilot-report.mjs`.

## What's recorded

`audit_events` keeps who did what: organizations created and status
changes, members added and changed, plans saved, licenses activated and
their status changes, invitations sent, re-sent, withdrawn and accepted,
settings changes and setup completion. No passwords, tokens or payment details. Owners and
admins can read their own organization's log; platform admins all of them.

## Tables and functions (`supabase/organizations.sql`, `supabase/resources.sql`)

Tables: `organizations`, `organization_memberships`, `platform_admins`,
`plans`, `subscriptions`, `platform_settings`, `invitations`,
`audit_events`, `schema_versions`. Learning records
(`question_attempts`, `game_sessions`, `review_items`) have
`organization_id` (null = direct account).

Checks used everywhere: `org_role(org)`, `org_can_learn(org)`,
`org_license_state(org)`, `seat_usage(org)`, `has_tool_access()` (direct OR
organization access), `has_individual_access()` (direct only).

Called by pages: `my_organizations()`, `organization_overview(org)`,
`org_members(org)`, `create_invitation`, `revoke_invitation`,
`invitation_preview(token)` (anyone holding the link), `accept_invitation(token)`,
`check_invitees(org, emails)`, `update_organization_settings`,
`complete_setup(org)`, `org_subscription(org)` (owner).
Server only: `accept_invitation_new_user(token, user)` (the `join` function).
Server functions: `supabase/functions/invite` and `supabase/functions/join`.
Called by admins (and `admin.mjs` via the service role):
`create_organization`, `set_organization_status`, `add_member`,
`update_member`, `save_plan`, `activate_license`, `set_subscription_status`.

Step 3 (`resources.sql`): tables `resources`, `resource_relations`,
`plan_resources`, `organization_entitlements`, `organization_resource_settings`,
`organization_recommended_topics`, `organization_collections` (+ items).
Checks: `org_entitled`, `org_resource_enabled`, `org_resource_state`,
`can_use_resource`, `org_game_allowed`. Pages: `org_student_view(org, preview)`,
`org_resources(org)`, `set_resource_enabled`, `set_new_resources_enabled`,
`set_recommended_topics`, `save_collection`, `delete_collection`,
`set_organization_branding`. Mathlete only: `set_plan_resources`,
`set_org_entitlement`.

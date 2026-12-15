-- ============================================================
-- TEACHER CURRICULUM: lesson plans with answer keys
-- (product-specs/lessonPlanLibrary.md; reference: docs/TEACHER-CURRICULUM.md)
--
-- Run in the Supabase SQL Editor AFTER setup.sql, progress.sql,
-- organizations.sql, resources.sql, curriculum.sql and catalog.sql (it uses
-- their roles, organizations and the catalog row
-- 'feature.teacher-curriculum'). Safe to run again.
--
-- The site's pages (teacher-curriculum/) are public and show each lesson's
-- overview. The complete plans (teaching timeline, worked solutions,
-- answer keys, misconceptions) live only in this table, and only teachers
-- can read them:
--   * platform admins, and accounts whose role is tutor, admin or teacher
--     (teacher: a sign-up teacher account, read-only like everyone here);
--     a teacher who signed up themselves gets the plans WITHOUT the answers
--     (practice, exit ticket, guided solutions, activity and challenge
--     answers) until Mathlete verifies them (profiles.teacher_verified_at,
--     node scripts/admin.mjs verify <email>);
--   * owners, admins and instructors of an organization whose license
--     includes the Teacher Curriculum and has it switched on.
-- Students never can, whatever their organization.
--
-- Lessons are written to the table by `node scripts/admin.mjs
-- lessons-upload` (service role); the browser can only read, through
-- teacher_lesson(). There are no table grants for anon or authenticated.
-- ============================================================

-- 1. Lessons ------------------------------------------------------------------
create table if not exists public.teacher_lessons (
  id          text primary key check (id ~ '^[a-z0-9]+(\.[a-z0-9]+(-[a-z0-9]+)*)+$'),
  course_id   text not null,
  quarter     smallint not null check (quarter between 1 and 4),
  topic_id    text not null,
  title       text not null check (char_length(title) between 1 and 160),
  status      text not null default 'published' check (status in ('draft', 'review', 'published')),
  content     jsonb not null,                -- the full plan (format: docs/TEACHER-CURRICULUM.md)
  content_hash text not null,                -- lets lessons-upload skip lessons that haven't changed
  -- Room to grow (PRD 11): an organization's own version of a lesson.
  organization_id uuid references public.organizations (id) on delete cascade,
  updated_at  timestamptz not null default now()
);
create index if not exists teacher_lessons_topic_idx on public.teacher_lessons (topic_id);

alter table public.teacher_lessons enable row level security;
revoke all on public.teacher_lessons from anon, authenticated;
-- No policies: nobody reads the table directly. teacher_lesson() below
-- checks the caller and returns one lesson.

-- 2. Who is a teacher? -----------------------------------------------------------
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null and (
       public.is_platform_operator()
    or coalesce(public.my_role(), '') in ('tutor', 'admin', 'teacher')   -- 'teacher': a sign-up teacher account (read-only library, product-specs/accounts.md Q2)
    or exists (
         select 1 from public.organization_memberships m
         where m.user_id = auth.uid() and m.status = 'active'
           and m.role in ('owner', 'admin', 'instructor')
           and public.can_use_resource(m.organization_id, 'feature.teacher-curriculum')));
$$;

-- Answer keys: every teacher above, except a teacher who signed up
-- themselves and hasn't been verified yet (unless they also teach through
-- an organization). A self-declared teacher could be a student.
create or replace function public.answer_keys_open()
returns boolean language plpgsql stable security definer set search_path = '' as $$
declare v_unverified boolean := false;
begin
  if not public.is_teacher() then return false; end if;
  if public.is_platform_operator() then return true; end if;
  begin
    select p.role = 'teacher' and p.account_source = 'self' and p.teacher_verified_at is null
      into v_unverified from public.profiles p where p.user_id = auth.uid();
  exception when undefined_column then v_unverified := false;   -- before accounts: no self sign-ups exist
  end;
  if not coalesce(v_unverified, false) then return true; end if;
  return exists (
    select 1 from public.organization_memberships m
    where m.user_id = auth.uid() and m.status = 'active'
      and m.role in ('owner', 'admin', 'instructor')
      and public.can_use_resource(m.organization_id, 'feature.teacher-curriculum'));
end;
$$;

-- A lesson with every answer taken out: what an unverified teacher sees.
-- (The worked examples in the mathematical foundation stay: they teach the
-- method, and are not an answer key for anything students are given.)
create or replace function public.lesson_without_answers(c jsonb)
returns jsonb language plpgsql immutable set search_path = '' as $$
begin
  if jsonb_typeof(c -> 'practice') = 'array' then
    c := jsonb_set(c, '{practice}', coalesce((select jsonb_agg(e - 'a' - 'work') from jsonb_array_elements(c -> 'practice') e), '[]'::jsonb));
  end if;
  if jsonb_typeof(c -> 'exit') = 'array' then
    c := jsonb_set(c, '{exit}', coalesce((select jsonb_agg(e - 'a' - 'why') from jsonb_array_elements(c -> 'exit') e), '[]'::jsonb));
  end if;
  if jsonb_typeof(c -> 'guided') = 'array' then
    c := jsonb_set(c, '{guided}', coalesce((select jsonb_agg(e - 'steps' - 'answer') from jsonb_array_elements(c -> 'guided') e), '[]'::jsonb));
  end if;
  if jsonb_typeof(c -> 'activity') = 'object' then
    c := jsonb_set(c, '{activity}', (c -> 'activity') - 'answers');
  end if;
  -- Format 2 (curriculum/lesson-plan-framework.md): warm-up answers, the answers
  -- to the checks for understanding inside the stages, and the homework's
  -- next-day review answers.
  if jsonb_typeof(c -> 'warmup') = 'array' then
    c := jsonb_set(c, '{warmup}', coalesce((select jsonb_agg(e - 'a') from jsonb_array_elements(c -> 'warmup') e), '[]'::jsonb));
  end if;
  if jsonb_typeof(c -> 'stages') = 'array' then
    c := jsonb_set(c, '{stages}', coalesce((select jsonb_agg(case when jsonb_typeof(e -> 'check') = 'object' then jsonb_set(e, '{check}', (e -> 'check') - 'a') else e end order by n)
      from jsonb_array_elements(c -> 'stages') with ordinality as x(e, n)), '[]'::jsonb));
  end if;
  if jsonb_typeof(c #> '{homework,review}') = 'array' then
    c := jsonb_set(c, '{homework,review}', coalesce((select jsonb_agg(e - 'a') from jsonb_array_elements(c #> '{homework,review}') e), '[]'::jsonb));
  end if;
  if jsonb_typeof(c #> '{resources,challenge}') = 'array' then
    c := jsonb_set(c, '{resources,challenge}', coalesce((select jsonb_agg(e - 'a') from jsonb_array_elements(c #> '{resources,challenge}') e), '[]'::jsonb));
  end if;
  return c;
end;
$$;

-- What the lesson pages need to know about the signed-in person.
create or replace function public.teacher_curriculum_access()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('signed_in', auth.uid() is not null, 'teacher', public.is_teacher(), 'answer_keys', public.answer_keys_open());
$$;

-- 3. Reading a lesson ---------------------------------------------------------------
-- Returns {status: 'ok', lesson: {...}, answer_keys} for a teacher (without the
-- answers while answer_keys is false), {status: 'not_teacher'}
-- for anyone else, {status: 'missing'} when the lesson hasn't been uploaded.
-- Drafts are only for platform admins (review happens on the real page).
create or replace function public.teacher_lesson(p_id text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare r public.teacher_lessons%rowtype;
begin
  if not public.is_teacher() then return jsonb_build_object('status', 'not_teacher'); end if;
  select * into r from public.teacher_lessons t
   where t.id = p_id and t.organization_id is null
     and (t.status = 'published' or public.is_platform_operator());
  if not found then return jsonb_build_object('status', 'missing'); end if;
  if not public.answer_keys_open() then
    return jsonb_build_object('status', 'ok', 'lesson', public.lesson_without_answers(r.content), 'answer_keys', false,
                              'updated_at', r.updated_at, 'review', r.status <> 'published');
  end if;
  return jsonb_build_object('status', 'ok', 'lesson', r.content, 'answer_keys', true, 'updated_at', r.updated_at, 'review', r.status <> 'published');
end;
$$;

revoke all on function public.is_teacher(), public.teacher_curriculum_access(), public.teacher_lesson(text), public.answer_keys_open(), public.lesson_without_answers(jsonb) from public, anon;
revoke all on function public.lesson_without_answers(jsonb) from authenticated;
grant execute on function public.teacher_curriculum_access(), public.teacher_lesson(text) to authenticated;
grant execute on function public.is_teacher(), public.answer_keys_open() to authenticated;

-- ============================================================
-- Mathlete: assignments (product-specs/assignments.md; docs/ASSIGNMENTS.md).
-- A class's teacher sets a lab or a topic for the class or chosen students,
-- with an optional note and due date. Run in Supabase -> SQL Editor AFTER
-- classes.sql (and curriculum.sql). Safe to re-run.
--
-- Nothing about completion is stored: whether a student has started or
-- finished is worked out from their own records each time someone looks
-- (assignment_status()), so it can never disagree with the lab:
--   lab    done  = the lab's saved state says finished (lab_state.completedAt;
--                  mission labs set it when the final challenge is passed), or
--                  a finished session for that lab (labs that keep their own saves)
--          started = saved state, an answer or a session for that lab
--   topic  done  = every skill of the topic Practiced (a first try on each),
--                  or Mastered when the teacher asked: each skill's most recent
--                  first tries (at least 2 of the last 5) 80% right, the rule the
--                  topic pages use (js/classes.js)
--          started = a first try on any of its skills
-- Work done before the assignment was set counts, and is labelled (Q2).
--
-- Nobody writes these tables from the browser; every change goes through a
-- function that checks the caller manages the class (can_manage_class()) and
-- writes the audit log.
-- ============================================================

-- 1. Tables ------------------------------------------------------------------------
create table if not exists public.assignments (
  id           uuid primary key default gen_random_uuid(),
  class_id     uuid not null references public.classes (id) on delete cascade,
  kind         text not null check (kind in ('lab', 'topic')),
  target       text not null check (target ~ '^[a-z0-9]+([.-][a-z0-9]+)*$' and char_length(target) <= 120),
  title        text not null check (char_length(btrim(title)) between 1 and 120),
  note         text check (note is null or char_length(note) <= 500),
  starts_at    timestamptz not null default now(),
  due_at       timestamptz,
  aim_mastered boolean not null default false,
  everyone     boolean not null default true,     -- false: only assignment_students
  created_by   uuid references auth.users (id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  closed_at    timestamptz,
  check (due_at is null or due_at >= starts_at),
  check (kind = 'topic' or not aim_mastered)
);
create index if not exists assignments_class_idx on public.assignments (class_id, created_at desc);

create table if not exists public.assignment_students (
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  user_id       uuid not null references auth.users (id) on delete cascade,
  primary key (assignment_id, user_id)
);
create index if not exists assignment_students_user_idx on public.assignment_students (user_id);

alter table public.assignments enable row level security;
alter table public.assignment_students enable row level security;
revoke all on public.assignments, public.assignment_students from anon, authenticated;

-- 2. Helpers -------------------------------------------------------------------------
-- The students an assignment is for: the class's current students, all of
-- them or the chosen ones (a student who leaves the class drops out).
create or replace function public.assignment_student_ids(p_assignment uuid)
returns setof uuid language sql stable security definer set search_path = '' as $$
  select m.user_id
  from public.assignments a
  join public.class_members m on m.class_id = a.class_id and m.role = 'student'
  where a.id = p_assignment
    and (a.everyone or exists (select 1 from public.assignment_students s where s.assignment_id = a.id and s.user_id = m.user_id));
$$;

-- One student's status on one assignment:
--   { status: not_started | started | done, done_at, started_at, before_set, late }
create or replace function public.assignment_status(p_assignment uuid, p_student uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  a public.assignments%rowtype;
  v_started timestamptz; v_done timestamptz; v_ls jsonb; v_ls_at timestamptz;
  v_skills int; v_practised int; v_mastered int;
  v_status text;
begin
  select * into a from public.assignments x where x.id = p_assignment;
  if not found then return null; end if;
  if a.kind = 'lab' then
    select l.state, l.updated_at into v_ls, v_ls_at from public.lab_state l where l.student_id = p_student and l.lab_id = a.target;
    v_started := least(
      v_ls_at,
      (select min(q.occurred_at) from public.question_attempts q where q.student_id = p_student and q.game_id = a.target),
      (select min(s.started_at) from public.game_sessions s where s.student_id = p_student and s.game_id = a.target));
    if v_ls ->> 'completedAt' ~ '^\d{4}-\d{2}-\d{2}[T ]' then v_done := (v_ls ->> 'completedAt')::timestamptz; end if;
    v_done := least(v_done, (select min(coalesce(s.ended_at, s.last_activity_at)) from public.game_sessions s
                             where s.student_id = p_student and s.game_id = a.target and s.completed));
  else
    with sk as (select cs.id from public.curriculum_skills cs where cs.topic_id = a.target and cs.active),
    ft as (select qs.skill_id, f.occurred_at, f.first_correct,
                  row_number() over (partition by qs.skill_id order by f.occurred_at desc) rn
           from public.question_first_tries f
           join public.curriculum_question_skills qs on qs.question_id = f.question_id
           where f.student_id = p_student and qs.skill_id in (select id from sk)),
    per as (select sk.id,
                   (select min(ft.occurred_at) from ft where ft.skill_id = sk.id) first_at,
                   (select count(*) from ft where ft.skill_id = sk.id and ft.rn <= 5) recent,
                   (select count(*) from ft where ft.skill_id = sk.id and ft.rn <= 5 and ft.first_correct) recent_ok
            from sk)
    select count(*), count(*) filter (where per.first_at is not null),
           count(*) filter (where per.recent >= 2 and per.recent_ok::numeric / per.recent >= 0.8),
           min(per.first_at), case when count(*) filter (where per.first_at is null) = 0 then max(per.first_at) end
      into v_skills, v_practised, v_mastered, v_started, v_done
    from per;
    if v_skills = 0 then v_done := null; end if;
    -- Mastered: done when the rule holds now; "when" is the latest first try on the topic.
    if a.aim_mastered then
      v_done := case when v_skills > 0 and v_mastered = v_skills
                     then (select max(f.occurred_at) from public.question_first_tries f
                           join public.curriculum_question_skills qs on qs.question_id = f.question_id
                           join public.curriculum_skills cs on cs.id = qs.skill_id
                           where f.student_id = p_student and cs.topic_id = a.target) end;
    end if;
  end if;
  v_status := case when v_done is not null then 'done' when v_started is not null then 'started' else 'not_started' end;
  return jsonb_build_object('status', v_status, 'done_at', v_done, 'started_at', v_started,
    'before_set', v_done is not null and v_done < a.created_at,
    'late', a.due_at is not null and ((v_done is not null and v_done > a.due_at) or (v_done is null and now() > a.due_at)));
end;
$$;

-- The assignment, checked to be one the caller manages.
create or replace function public.assignment_or_fail(p_assignment uuid)
returns public.assignments language plpgsql stable security definer set search_path = '' as $$
declare a public.assignments%rowtype;
begin
  select * into a from public.assignments x where x.id = p_assignment;
  if not found or not public.can_manage_class(a.class_id) then
    raise sqlstate 'PT403' using message = 'That assignment isn''t one of yours.';
  end if;
  return a;
end;
$$;

-- Checks shared by create and update: what it points to, the text, the dates
-- and the chosen students. Returns the cleaned title and note.
create or replace function public.assignment_check(p_class uuid, p_kind text, p_target text, p_title text, p_note text,
                                                   p_starts_at timestamptz, p_due_at timestamptz, p_aim_mastered boolean, p_students uuid[])
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_title text := btrim(regexp_replace(coalesce(p_title, ''), '[[:cntrl:]<>]', '', 'g'));
  v_note text := nullif(btrim(regexp_replace(coalesce(p_note, ''), '[\x00-\x09\x0B-\x1F\x7F<>]', '', 'g')), '');
begin
  if p_kind = 'lab' then
    if not exists (select 1 from public.questions q where q.game_id = p_target) then raise sqlstate 'PT422' using message = 'Unknown lab.'; end if;
  elsif p_kind = 'topic' then
    if not exists (select 1 from public.curriculum_skills s where s.topic_id = p_target and s.active) then raise sqlstate 'PT422' using message = 'Unknown topic.'; end if;
  else
    raise sqlstate 'PT422' using message = 'Assign a lab or a topic.';
  end if;
  if coalesce(p_aim_mastered, false) and p_kind <> 'topic' then raise sqlstate 'PT422' using message = 'Only a topic can aim for Mastered.'; end if;
  if char_length(v_title) not between 1 and 120 then raise sqlstate 'PT422' using message = 'Give it a title (up to 120 characters).'; end if;
  if char_length(coalesce(v_note, '')) > 500 then raise sqlstate 'PT422' using message = 'Keep the note to 500 characters.'; end if;
  if p_due_at is not null and p_due_at < coalesce(p_starts_at, now()) then raise sqlstate 'PT422' using message = 'The due date can''t be before the start.'; end if;
  if p_students is not null then
    if cardinality(p_students) = 0 then raise sqlstate 'PT422' using message = 'Choose at least one student, or set it for the whole class.'; end if;
    if exists (select 1 from unnest(p_students) u(id)
               where not exists (select 1 from public.class_members m where m.class_id = p_class and m.user_id = u.id and m.role = 'student')) then
      raise sqlstate 'PT422' using message = 'Every chosen student must be in this class.';
    end if;
  end if;
  return jsonb_build_object('title', v_title, 'note', v_note);
end;
$$;

-- 3. Setting work --------------------------------------------------------------------
-- p_students null = the whole class (including students who join later).
create or replace function public.create_assignment(p_class uuid, p_kind text, p_target text, p_title text, p_note text default null,
                                                    p_starts_at timestamptz default null, p_due_at timestamptz default null,
                                                    p_aim_mastered boolean default false, p_students uuid[] default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c public.classes%rowtype := public.class_or_fail(p_class);
  v jsonb; v_id uuid;
begin
  if c.archived_at is not null then raise sqlstate 'PT422' using message = 'This class is archived.'; end if;
  v := public.assignment_check(p_class, p_kind, p_target, p_title, p_note, p_starts_at, p_due_at, p_aim_mastered, p_students);
  if (select count(*) from public.assignments a where a.class_id = p_class and a.closed_at is null) >= 100 then
    raise sqlstate 'PT422' using message = 'A class has up to 100 open assignments. Close some first.';
  end if;
  insert into public.assignments (class_id, kind, target, title, note, starts_at, due_at, aim_mastered, everyone, created_by)
  values (p_class, p_kind, p_target, v ->> 'title', v ->> 'note', coalesce(p_starts_at, now()), p_due_at,
          coalesce(p_aim_mastered, false), p_students is null, auth.uid())
  returning id into v_id;
  if p_students is not null then
    insert into public.assignment_students (assignment_id, user_id) select v_id, u from unnest(p_students) u on conflict do nothing;
  end if;
  perform public.audit(c.organization_id, 'assignment.created', 'assignment', v_id::text,
    jsonb_build_object('class', p_class, 'kind', p_kind, 'target', p_target, 'due_at', p_due_at, 'students', coalesce(cardinality(p_students), 0)));
  return jsonb_build_object('id', v_id);
end;
$$;

-- Edit: every field is sent again (what the form shows).
create or replace function public.update_assignment(p_assignment uuid, p_title text, p_note text, p_starts_at timestamptz,
                                                    p_due_at timestamptz, p_aim_mastered boolean default false, p_students uuid[] default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  a public.assignments%rowtype := public.assignment_or_fail(p_assignment);
  v jsonb; v_org uuid;
begin
  v := public.assignment_check(a.class_id, a.kind, a.target, p_title, p_note, coalesce(p_starts_at, a.starts_at), p_due_at, p_aim_mastered, p_students);
  update public.assignments x set title = v ->> 'title', note = v ->> 'note', starts_at = coalesce(p_starts_at, x.starts_at),
         due_at = p_due_at, aim_mastered = coalesce(p_aim_mastered, false), everyone = p_students is null, updated_at = now()
   where x.id = p_assignment;
  delete from public.assignment_students s where s.assignment_id = p_assignment;
  if p_students is not null then
    insert into public.assignment_students (assignment_id, user_id) select p_assignment, u from unnest(p_students) u on conflict do nothing;
  end if;
  select c.organization_id into v_org from public.classes c where c.id = a.class_id;
  perform public.audit(v_org, 'assignment.updated', 'assignment', p_assignment::text, jsonb_build_object('due_at', p_due_at));
  return jsonb_build_object('ok', true);
end;
$$;

-- Close (students stop seeing it; the record stays) or open again.
create or replace function public.close_assignment(p_assignment uuid, p_closed boolean default true)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare a public.assignments%rowtype := public.assignment_or_fail(p_assignment); v_org uuid;
begin
  if not coalesce(p_closed, true) and (select count(*) from public.assignments x where x.class_id = a.class_id and x.closed_at is null) >= 100 then
    raise sqlstate 'PT422' using message = 'A class has up to 100 open assignments. Close some first.';
  end if;
  update public.assignments x set closed_at = case when coalesce(p_closed, true) then coalesce(x.closed_at, now()) end, updated_at = now() where x.id = p_assignment;
  select c.organization_id into v_org from public.classes c where c.id = a.class_id;
  perform public.audit(v_org, case when coalesce(p_closed, true) then 'assignment.closed' else 'assignment.reopened' end, 'assignment', p_assignment::text, '{}'::jsonb);
  return jsonb_build_object('closed', coalesce(p_closed, true));
end;
$$;

create or replace function public.delete_assignment(p_assignment uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare a public.assignments%rowtype := public.assignment_or_fail(p_assignment); v_org uuid;
begin
  select c.organization_id into v_org from public.classes c where c.id = a.class_id;
  perform public.audit(v_org, 'assignment.deleted', 'assignment', p_assignment::text, jsonb_build_object('title', a.title, 'class', a.class_id));
  delete from public.assignments x where x.id = p_assignment;
  return jsonb_build_object('deleted', true);
end;
$$;

-- 4. What the teacher sees ---------------------------------------------------------------
-- A class's assignments with Done / Started / Not started / late counts, and
-- each student's open assignments done ("2 of 3", for the roster). An
-- archived class's assignments count as closed.
create or replace function public.class_assignments(p_class uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  c public.classes%rowtype := public.class_or_fail(p_class);
  v_list jsonb := '[]'::jsonb; v_per jsonb := '{}'::jsonb;
  a public.assignments%rowtype; s uuid; st jsonb;
  n_done int; n_started int; n_not int; n_late int; n_total int; v_open boolean;
begin
  for a in select * from public.assignments x where x.class_id = p_class order by x.closed_at is not null, x.due_at nulls last, x.created_at desc loop
    v_open := a.closed_at is null and c.archived_at is null;
    n_done := 0; n_started := 0; n_not := 0; n_late := 0; n_total := 0;
    for s in select public.assignment_student_ids(a.id) loop
      st := public.assignment_status(a.id, s);
      n_total := n_total + 1;
      if st ->> 'status' = 'done' then n_done := n_done + 1; elsif st ->> 'status' = 'started' then n_started := n_started + 1; else n_not := n_not + 1; end if;
      if (st ->> 'late')::boolean then n_late := n_late + 1; end if;
      if v_open and a.starts_at <= now() then
        v_per := jsonb_set(v_per, array[s::text], jsonb_build_object(
          'open', coalesce((v_per #>> array[s::text, 'open'])::int, 0) + 1,
          'done', coalesce((v_per #>> array[s::text, 'done'])::int, 0) + case when st ->> 'status' = 'done' then 1 else 0 end));
      end if;
    end loop;
    v_list := v_list || jsonb_build_object('id', a.id, 'kind', a.kind, 'target', a.target, 'title', a.title, 'note', a.note,
      'starts_at', a.starts_at, 'due_at', a.due_at, 'aim_mastered', a.aim_mastered, 'everyone', a.everyone, 'created_at', a.created_at,
      'closed_at', a.closed_at, 'open', v_open, 'scheduled', a.starts_at > now(),
      'students', case when a.everyone then null else (select coalesce(jsonb_agg(x.user_id), '[]'::jsonb) from public.assignment_students x where x.assignment_id = a.id) end,
      'counts', jsonb_build_object('total', n_total, 'done', n_done, 'started', n_started, 'not_started', n_not, 'late', n_late));
  end loop;
  return jsonb_build_object('assignments', v_list, 'per_student', v_per,
    'open', (select count(*) from public.assignments x where x.class_id = p_class and x.closed_at is null));
end;
$$;

-- One assignment: every student it's for, with their status.
create or replace function public.assignment_detail(p_assignment uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare a public.assignments%rowtype := public.assignment_or_fail(p_assignment);
begin
  return jsonb_build_object(
    'assignment', jsonb_build_object('id', a.id, 'class_id', a.class_id, 'kind', a.kind, 'target', a.target, 'title', a.title, 'note', a.note,
      'starts_at', a.starts_at, 'due_at', a.due_at, 'aim_mastered', a.aim_mastered, 'everyone', a.everyone, 'closed_at', a.closed_at, 'created_at', a.created_at),
    'students', coalesce((select jsonb_agg(jsonb_build_object('user_id', p.user_id, 'name', p.display_name, 'username', m.username)
                            || public.assignment_status(a.id, p.user_id) order by p.display_name)
                          from public.assignment_student_ids(a.id) u(id)
                          join public.profiles p on p.user_id = u.id
                          join public.class_members m on m.class_id = a.class_id and m.user_id = u.id), '[]'::jsonb));
end;
$$;

-- The next due date of each of the caller's classes (the class-list cards).
create or replace function public.my_class_due_dates()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_object_agg(x.class_id, x.due), '{}'::jsonb) from (
    select a.class_id, min(a.due_at) due from public.assignments a join public.classes c on c.id = a.class_id
    where a.closed_at is null and c.archived_at is null and a.due_at >= now() and public.can_manage_class(a.class_id)
    group by a.class_id) x;
$$;

-- 5. What the student sees ----------------------------------------------------------------
-- The signed-in student's assignments, from every class they're in:
--   open:    not done yet, or done in the last 7 days (overdue first, then
--            due soonest, then no due date)
--   earlier: done longer ago (the latest 10)
-- Only started (starts_at passed), not closed, in a class that isn't archived.
create or replace function public.my_assignments()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_rows jsonb;
begin
  if auth.uid() is null or not public.has_learning_access() then raise sqlstate 'PT403' using message = 'Sign in first.'; end if;
  select coalesce(jsonb_agg(r.j), '[]'::jsonb) into v_rows from (
    select jsonb_build_object('id', a.id, 'kind', a.kind, 'target', a.target, 'title', a.title, 'note', a.note,
             'starts_at', a.starts_at, 'due_at', a.due_at, 'aim_mastered', a.aim_mastered, 'created_at', a.created_at,
             'class', jsonb_build_object('id', c.id, 'name', c.name),
             'teachers', coalesce((select jsonb_agg(p.display_name order by p.display_name) from public.class_members t
                                   join public.profiles p on p.user_id = t.user_id where t.class_id = c.id and t.role = 'teacher'), '[]'::jsonb))
           || public.assignment_status(a.id, auth.uid()) j
    from public.assignments a
    join public.classes c on c.id = a.class_id
    join public.class_members m on m.class_id = a.class_id and m.user_id = auth.uid() and m.role = 'student'
    where a.closed_at is null and c.archived_at is null and a.starts_at <= now()
      and (a.everyone or exists (select 1 from public.assignment_students s where s.assignment_id = a.id and s.user_id = auth.uid()))) r;
  return jsonb_build_object(
    'open', coalesce((select jsonb_agg(e order by
                         case when e ->> 'status' = 'done' then 2 when (e ->> 'due_at')::timestamptz < now() then 0 else 1 end,
                         (e ->> 'due_at')::timestamptz nulls last, (e ->> 'created_at')::timestamptz)
                      from jsonb_array_elements(v_rows) e
                      where e ->> 'status' <> 'done' or greatest((e ->> 'done_at')::timestamptz, (e ->> 'created_at')::timestamptz) > now() - interval '7 days'), '[]'::jsonb),
    'earlier', coalesce((select jsonb_agg(e order by (e ->> 'done_at')::timestamptz desc) from (
                           select e from jsonb_array_elements(v_rows) e
                           where e ->> 'status' = 'done' and greatest((e ->> 'done_at')::timestamptz, (e ->> 'created_at')::timestamptz) <= now() - interval '7 days'
                           order by (e ->> 'done_at')::timestamptz desc limit 10) z), '[]'::jsonb));
end;
$$;

-- 6. Permissions -----------------------------------------------------------------------------
revoke all on function public.assignment_student_ids(uuid), public.assignment_status(uuid, uuid), public.assignment_or_fail(uuid),
  public.assignment_check(uuid, text, text, text, text, timestamptz, timestamptz, boolean, uuid[]),
  public.create_assignment(uuid, text, text, text, text, timestamptz, timestamptz, boolean, uuid[]),
  public.update_assignment(uuid, text, text, timestamptz, timestamptz, boolean, uuid[]), public.close_assignment(uuid, boolean),
  public.delete_assignment(uuid), public.class_assignments(uuid), public.assignment_detail(uuid), public.my_class_due_dates(),
  public.my_assignments() from public, anon, authenticated;
grant execute on function public.create_assignment(uuid, text, text, text, text, timestamptz, timestamptz, boolean, uuid[]),
  public.update_assignment(uuid, text, text, timestamptz, timestamptz, boolean, uuid[]), public.close_assignment(uuid, boolean),
  public.delete_assignment(uuid), public.class_assignments(uuid), public.assignment_detail(uuid), public.my_class_due_dates(),
  public.my_assignments() to authenticated;

insert into public.schema_versions (name) values ('assignments-v1') on conflict (name) do nothing;

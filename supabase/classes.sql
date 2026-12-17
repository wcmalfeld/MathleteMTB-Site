-- ============================================================
-- Mathlete: teachers and classes (product-specs/accounts.md §8, Phase C;
-- docs/ACCOUNTS.md). Run in Supabase -> SQL Editor AFTER organizations.sql
-- (the run order is in docs/ACCOUNTS.md). Safe to re-run: every statement is
-- idempotent and nothing existing is dropped.
--
-- What this adds:
--   * A self-signed-up teacher's own small organization ("Your classes"):
--     type educational, the free `teacher` plan's limits, the teacher as owner.
--     It carries no licence, so it never opens the members' tools: classes
--     are for seeing students' progress, not for selling access.
--   * classes          an organization's class: name, optional course, join
--                      code (on or off), whether it has under-13 students and
--                      the teacher's consent statement for them
--   * class_members    class <-> person, as teacher or student, joined by code,
--                      made by the teacher (managed) or as the class's creator
--   * class_code_tries every class-code and class-login try, so wrong guesses
--                      are slowed and then blocked (per account and per network)
--   * managed accounts for under-13 students: made by the teacher through the
--     class-students Edge Function, signed in with class code + username +
--     password; they can't change their own email or password, join another
--     class, or delete themselves. Deleted 12 months after their class is
--     archived (purge_managed_accounts()).
--   * the teacher dashboard: my_teaching(), class_detail(); a class's teacher
--     may open each student's own dashboard (my_student_ids(), progress.sql).
--
-- Who may do what is decided here, never in the page. Nobody writes these
-- tables from the browser; every change goes through a function that checks
-- who is asking and writes the audit log (audit_events, organizations.sql).
-- ============================================================

-- 0. The free teacher plan's limits ------------------------------------------
-- Read by the functions below. No organization is ever subscribed to it, so it
-- grants nothing; change the limits here (open question Q3: 5 and 150).
insert into public.plans (id, name, description, billing_interval, products, student_seat_limit, features, price_cents, currency, status, effective_from)
values ('teacher', 'Free teacher', 'A self-signed-up teacher''s own classes. Grants no licence.', 'custom', '{}', 150,
        '{"max_classes": 5, "max_students": 150}'::jsonb, 0, 'USD', 'active', current_date)
on conflict (id) do nothing;

-- 1. Tables --------------------------------------------------------------------
create table if not exists public.classes (
  id              uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete restrict,
  name            text not null check (char_length(btrim(name)) between 1 and 80),
  course_id       text check (course_id is null or course_id ~ '^[a-z0-9]+$'),
  -- 8 characters from an alphabet with no look-alikes (no 0/O, 1/I/L).
  join_code       text not null unique check (join_code ~ '^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{8}$'),
  code_enabled    boolean not null default true,
  has_under_13    boolean not null default false,
  consent_at      timestamptz,          -- the teacher confirmed the school-consent statement
  consent_by      uuid references auth.users (id) on delete set null,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users (id) on delete set null,
  archived_at     timestamptz,
  check (not has_under_13 or consent_at is not null)
);
create index if not exists classes_org_idx on public.classes (organization_id);

create table if not exists public.class_members (
  class_id   uuid not null references public.classes (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  role       text not null check (role in ('teacher', 'student')),
  joined_via text not null check (joined_via in ('creator', 'code', 'managed')),
  -- Managed accounts only: what the student types on Class login.
  username   text check (username is null or username ~ '^[a-z][a-z0-9.]{1,29}$'),
  joined_at  timestamptz not null default now(),
  primary key (class_id, user_id),
  check ((joined_via = 'managed') = (username is not null))
);
create index if not exists class_members_user_idx on public.class_members (user_id);
create unique index if not exists class_members_username_idx on public.class_members (class_id, username) where username is not null;

create table if not exists public.class_code_tries (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  kind    text not null check (kind in ('join', 'login')),
  user_id uuid,
  ip      text,
  ok      boolean not null
);
create index if not exists class_code_tries_user_idx on public.class_code_tries (user_id, at) where not ok;
create index if not exists class_code_tries_ip_idx on public.class_code_tries (ip, at) where not ok;

-- A teacher's password reset opens a short window in which the account's
-- password may change (see the auth.users guard below).
alter table public.profiles add column if not exists password_reset_until timestamptz;

alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.class_code_tries enable row level security;
revoke all on public.classes, public.class_members, public.class_code_tries from anon, authenticated;

-- 2. Helpers ---------------------------------------------------------------------
-- A new class code: 8 characters, no look-alikes, not used by another class.
-- Random bytes come from gen_random_uuid() (skipping its fixed version and
-- variant bytes); values of 248 and over are thrown away so each letter is
-- equally likely.
create or replace function public.new_class_code()
returns text language plpgsql volatile security definer set search_path = '' as $$
declare
  a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   -- 31 characters
  b bytea; c text; i int; v int;
begin
  loop
    b := uuid_send(gen_random_uuid()) || uuid_send(gen_random_uuid());
    c := '';
    for i in 0..31 loop
      continue when i % 16 in (6, 8);
      v := get_byte(b, i);
      continue when v >= 248;
      c := c || substr(a, v % 31 + 1, 1);
      exit when length(c) = 8;
    end loop;
    if length(c) = 8 and not exists (select 1 from public.classes x where x.join_code = c) then return c; end if;
  end loop;
end;
$$;

-- What people type, made comparable: capitals, letters and digits only
-- ("abcd-efgh" and "ABCD EFGH" are the same code).
create or replace function public.clean_class_code(p text)
returns text language sql immutable set search_path = '' as $$
  select upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g'));
$$;

-- The caller's network address, as Supabase's proxy reports it (null when
-- there is none, e.g. in tests).
create or replace function public.request_ip()
returns text language plpgsql stable set search_path = '' as $$
declare h jsonb;
begin
  begin h := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then return null; end;
  return nullif(btrim(split_part(coalesce(h ->> 'cf-connecting-ip', h ->> 'x-forwarded-for', ''), ',', 1)), '');
end;
$$;

-- Wrong codes: after 3 in 15 minutes each further try waits a second; after
-- 10 from one account, or 30 from one network address, tries are refused
-- for 15 minutes. Returns a message when blocked, null when the try may go on.
create or replace function public.class_code_gate(p_kind text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare v_user int := 0; v_ip int := 0; v_addr text := coalesce(public.request_ip(), 'unknown');
begin
  if random() < 0.02 then delete from public.class_code_tries t where t.at < now() - interval '1 day'; end if;
  if auth.uid() is not null then
    select count(*) into v_user from public.class_code_tries t
     where t.user_id = auth.uid() and not t.ok and t.at > now() - interval '15 minutes';
  end if;
  select count(*) into v_ip from public.class_code_tries t
   where t.ip = v_addr and t.kind = p_kind and not t.ok and t.at > now() - interval '15 minutes';
  if v_user >= 10 or v_ip >= 30 then
    return 'Too many wrong tries. Wait 15 minutes, then try again.';
  end if;
  if v_user >= 3 or v_ip >= 10 then perform pg_sleep(1); end if;
  return null;
end;
$$;

create or replace function public.class_code_note(p_kind text, p_ok boolean)
returns void language sql volatile security definer set search_path = '' as $$
  insert into public.class_code_tries (kind, user_id, ip, ok) values (p_kind, auth.uid(), coalesce(public.request_ip(), 'unknown'), p_ok);
$$;

-- The caller's self-signed-up teacher organization, if they have one.
create or replace function public.my_teacher_org()
returns uuid language sql stable security definer set search_path = '' as $$
  select o.id from public.organizations o
  where o.personal_teacher = auth.uid() and o.status <> 'archived' and public.has_live_session();
$$;

-- May the caller create classes in this organization? Its owner, an admin or
-- an instructor, in an organization that is active (a teacher's own is).
create or replace function public.can_teach_in(p_org uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.has_learning_access()
     and coalesce(public.org_role(p_org), '') in ('owner', 'admin', 'instructor')
     and exists (select 1 from public.organizations o where o.id = p_org and o.status = 'active');
$$;

-- May the caller manage this class? A teacher of the class, or the owner or
-- an admin of its organization.
create or replace function public.can_manage_class(p_class uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.has_learning_access() and (
    exists (select 1 from public.class_members m where m.class_id = p_class and m.user_id = auth.uid() and m.role = 'teacher')
    or coalesce(public.org_role((select c.organization_id from public.classes c where c.id = p_class)), '') in ('owner', 'admin'));
$$;

create or replace function public.class_or_fail(p_class uuid)
returns public.classes language plpgsql stable security definer set search_path = '' as $$
declare c public.classes%rowtype;
begin
  select * into c from public.classes x where x.id = p_class;
  if not found or not public.can_manage_class(p_class) then
    raise sqlstate 'PT403' using message = 'That class isn''t one of yours.';
  end if;
  return c;
end;
$$;

-- The teacher plan's limits for a teacher's own organization (null = none).
create or replace function public.class_limits(p_org uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select case when exists (select 1 from public.organizations o where o.id = p_org and o.personal_teacher is not null)
    then jsonb_build_object(
      'max_classes', coalesce((select (p.features ->> 'max_classes')::int from public.plans p where p.id = 'teacher'), 5),
      'max_students', coalesce((select (p.features ->> 'max_students')::int from public.plans p where p.id = 'teacher'), 150),
      'classes', (select count(*) from public.classes c where c.organization_id = p_org and c.archived_at is null),
      'students', (select count(distinct m.user_id) from public.class_members m join public.classes c on c.id = m.class_id
                   where c.organization_id = p_org and c.archived_at is null and m.role = 'student'))
    end;
$$;

-- Turns "maya rodriguez", "Maya R" or "Maya" into first name and last initial.
create or replace function public.split_student_name(p text)
returns jsonb language plpgsql immutable set search_path = '' as $$
declare
  t text[] := regexp_split_to_array(btrim(regexp_replace(regexp_replace(coalesce(p, ''), '[[:cntrl:]<>",;]', ' ', 'g'), '\s+', ' ', 'g')), ' ');
  v_first text; v_init text := '';
begin
  if t is null or t[1] is null or t[1] = '' then return null; end if;
  v_first := left(upper(left(t[1], 1)) || substr(t[1], 2), 30);
  if cardinality(t) > 1 then v_init := upper(left(regexp_replace(t[cardinality(t)], '[^[:alpha:]]', '', 'g'), 1)); end if;
  return jsonb_build_object('first', v_first, 'initial', v_init,
    'display', v_first || case when v_init <> '' then ' ' || v_init || '.' else '' end);
end;
$$;

-- 3. A teacher's own organization ("Your classes") -------------------------------
-- Made the first time a teacher opens teacher.html. Teachers who teach through a
-- school don't need one (their school's organization holds their classes).
create or replace function public.ensure_teacher_org()
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); v_role text; v_name text; v_id uuid; v_slug text;
begin
  if v_uid is null or not public.has_learning_access() then raise sqlstate 'PT403' using message = 'Sign in first.'; end if;
  select p.role, p.display_name into v_role, v_name from public.profiles p where p.user_id = v_uid and not p.disabled;
  if coalesce(v_role, '') not in ('teacher', 'tutor', 'admin') then
    raise sqlstate 'PT403' using message = 'Classes are for teacher accounts.';
  end if;
  v_id := public.my_teacher_org();
  if v_id is not null then return v_id; end if;
  -- One at a time per teacher (two tabs opening at once make one organization).
  perform pg_advisory_xact_lock(hashtext('teacher-org:' || v_uid::text));
  v_id := public.my_teacher_org();
  if v_id is not null then return v_id; end if;
  v_slug := 't-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 12);
  insert into public.organizations (name, slug, org_type, status, primary_contact, personal_teacher, setup_completed_at)
  values (left(v_name, 100) || '''s classes', v_slug, 'educational', 'active', v_uid, v_uid, now())
  returning id into v_id;
  insert into public.organization_memberships (organization_id, user_id, role, status) values (v_id, v_uid, 'owner', 'active');
  perform public.audit(v_id, 'organization.created', 'organization', v_id::text, jsonb_build_object('kind', 'teacher', 'plan', 'teacher'));
  return v_id;
end;
$$;

-- 4. Classes ------------------------------------------------------------------------
create or replace function public.create_class(p_org uuid, p_name text, p_course text default null,
                                               p_under_13 boolean default false, p_consent boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]<>]', '', 'g'));
  v_course text := nullif(btrim(coalesce(p_course, '')), '');
  v_lim jsonb; c public.classes%rowtype;
begin
  if not public.can_teach_in(p_org) then raise sqlstate 'PT403' using message = 'You can''t make classes there.'; end if;
  if char_length(v_name) not between 1 and 80 then raise sqlstate 'PT422' using message = 'Give the class a name (up to 80 characters).'; end if;
  if v_course is not null and not exists (select 1 from public.curriculum_skills s where s.course_id = v_course) then
    raise sqlstate 'PT422' using message = 'Unknown course.';
  end if;
  if coalesce(p_under_13, false) and not coalesce(p_consent, false) then
    raise sqlstate 'PT422' using message = 'For students under 13, confirm that your school has agreed.';
  end if;
  perform 1 from public.organizations o where o.id = p_org for update;
  v_lim := public.class_limits(p_org);
  if v_lim is not null and (v_lim ->> 'classes')::int >= (v_lim ->> 'max_classes')::int then
    raise sqlstate 'PT422' using message = format('A free teacher account has up to %s classes. Archive one to make another.', v_lim ->> 'max_classes');
  end if;
  insert into public.classes (organization_id, name, course_id, join_code, has_under_13, consent_at, consent_by, created_by)
  values (p_org, v_name, v_course, public.new_class_code(), coalesce(p_under_13, false),
          case when p_under_13 then now() end, case when p_under_13 then auth.uid() end, auth.uid())
  returning * into c;
  insert into public.class_members (class_id, user_id, role, joined_via) values (c.id, auth.uid(), 'teacher', 'creator');
  perform public.audit(p_org, 'class.created', 'class', c.id::text,
    jsonb_build_object('name', c.name, 'course', c.course_id, 'under_13', c.has_under_13, 'consent',
      case when c.has_under_13 then 'My school has agreed to let students use Mathlete for school, and I''ll keep their sign-in details safe.' end));
  return jsonb_build_object('id', c.id, 'name', c.name, 'code', c.join_code);
end;
$$;

-- Name and course; under 13 can be switched on later (with the consent
-- statement), never off while the class has managed accounts.
create or replace function public.update_class(p_class uuid, p_name text default null, p_course text default null,
                                               p_under_13 boolean default null, p_consent boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c public.classes%rowtype := public.class_or_fail(p_class);
  v_name text := btrim(regexp_replace(coalesce(p_name, c.name), '[[:cntrl:]<>]', '', 'g'));
  v_course text := case when p_course is null then c.course_id else nullif(btrim(p_course), '') end;
begin
  if char_length(v_name) not between 1 and 80 then raise sqlstate 'PT422' using message = 'Give the class a name (up to 80 characters).'; end if;
  if v_course is not null and v_course is distinct from c.course_id and not exists (select 1 from public.curriculum_skills s where s.course_id = v_course) then
    raise sqlstate 'PT422' using message = 'Unknown course.';
  end if;
  if p_under_13 and not c.has_under_13 and not coalesce(p_consent, false) then
    raise sqlstate 'PT422' using message = 'For students under 13, confirm that your school has agreed.';
  end if;
  if p_under_13 = false and exists (select 1 from public.class_members m where m.class_id = p_class and m.joined_via = 'managed') then
    raise sqlstate 'PT422' using message = 'This class has class-login accounts, so it stays a class with under-13 students.';
  end if;
  update public.classes x set name = v_name, course_id = v_course,
         has_under_13 = coalesce(p_under_13, x.has_under_13),
         consent_at = case when p_under_13 and not x.has_under_13 then now() else x.consent_at end,
         consent_by = case when p_under_13 and not x.has_under_13 then auth.uid() else x.consent_by end
   where x.id = p_class;
  perform public.audit(c.organization_id, 'class.updated', 'class', p_class::text,
    jsonb_build_object('name', v_name, 'course', v_course, 'under_13', coalesce(p_under_13, c.has_under_13)));
  return jsonb_build_object('ok', true);
end;
$$;

-- Switch the join code on or off, or replace it (the old one stops working,
-- for joining and for Class login: print new login cards).
create or replace function public.set_class_code(p_class uuid, p_enabled boolean default null, p_replace boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.classes%rowtype := public.class_or_fail(p_class); v_code text := c.join_code;
begin
  if coalesce(p_replace, false) then v_code := public.new_class_code(); end if;
  update public.classes x set join_code = v_code, code_enabled = coalesce(p_enabled, x.code_enabled) where x.id = p_class;
  perform public.audit(c.organization_id, case when p_replace then 'class.code_replaced' else 'class.code_switched' end, 'class', p_class::text,
    jsonb_build_object('enabled', coalesce(p_enabled, c.code_enabled)));
  return jsonb_build_object('code', v_code, 'enabled', coalesce(p_enabled, c.code_enabled));
end;
$$;

-- Archive at the end of a course (or bring back). Archiving switches the code
-- off; class-login accounts are deleted 12 months after it (Q4).
create or replace function public.archive_class(p_class uuid, p_archived boolean default true)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.classes%rowtype := public.class_or_fail(p_class); v_lim jsonb;
begin
  if not coalesce(p_archived, true) and c.archived_at is not null then
    v_lim := public.class_limits(c.organization_id);
    if v_lim is not null and (v_lim ->> 'classes')::int >= (v_lim ->> 'max_classes')::int then
      raise sqlstate 'PT422' using message = format('A free teacher account has up to %s classes. Archive another first.', v_lim ->> 'max_classes');
    end if;
  end if;
  update public.classes x set archived_at = case when coalesce(p_archived, true) then coalesce(x.archived_at, now()) end,
         code_enabled = case when coalesce(p_archived, true) then false else x.code_enabled end
   where x.id = p_class;
  perform public.audit(c.organization_id, case when coalesce(p_archived, true) then 'class.archived' else 'class.restored' end, 'class', p_class::text, '{}'::jsonb);
  return jsonb_build_object('archived', coalesce(p_archived, true));
end;
$$;

-- 5. Students 13+ join with the code ---------------------------------------------
-- Wrong codes come back as { ok: false, error } rather than an error, so the
-- try is still recorded (an error would undo it).
create or replace function public.join_class(p_code text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); v_code text := public.clean_class_code(p_code);
  v_role text; v_source text; v_block text; c public.classes%rowtype; v_lim jsonb;
begin
  if v_uid is null or not public.has_learning_access() then raise sqlstate 'PT403' using message = 'Sign in first.'; end if;
  select p.role, p.account_source into v_role, v_source from public.profiles p where p.user_id = v_uid;
  if v_source = 'managed' then raise sqlstate 'PT403' using message = 'Class-login accounts stay in their own class.'; end if;
  if coalesce(v_role, '') <> 'student' then raise sqlstate 'PT403' using message = 'Only student accounts join classes.'; end if;
  v_block := public.class_code_gate('join');
  if v_block is not null then return jsonb_build_object('ok', false, 'error', v_block, 'blocked', true); end if;
  select * into c from public.classes x where x.join_code = v_code and x.code_enabled and x.archived_at is null;
  if not found then
    perform public.class_code_note('join', false);
    return jsonb_build_object('ok', false, 'error', 'That code didn''t match a class. Check it with your teacher.');
  end if;
  perform public.class_code_note('join', true);
  if exists (select 1 from public.class_members m where m.class_id = c.id and m.user_id = v_uid) then
    return jsonb_build_object('ok', true, 'already', true, 'class', jsonb_build_object('id', c.id, 'name', c.name));
  end if;
  perform 1 from public.organizations o where o.id = c.organization_id for update;
  v_lim := public.class_limits(c.organization_id);
  if v_lim is not null and (v_lim ->> 'students')::int >= (v_lim ->> 'max_students')::int then
    return jsonb_build_object('ok', false, 'error', 'This class is full. Tell your teacher.');
  end if;
  if (select count(*) from public.class_members m where m.class_id = c.id and m.role = 'student') >= 200 then
    return jsonb_build_object('ok', false, 'error', 'This class is full. Tell your teacher.');
  end if;
  insert into public.class_members (class_id, user_id, role, joined_via) values (c.id, v_uid, 'student', 'code');
  perform public.audit(c.organization_id, 'class_member.joined', 'class', c.id::text, jsonb_build_object('user', v_uid, 'via', 'code'));
  return jsonb_build_object('ok', true, 'class', jsonb_build_object('id', c.id, 'name', c.name));
end;
$$;

-- A student's classes (dashboard.html): names and teachers' names only.
create or replace function public.my_classes()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or not public.has_learning_access() then raise sqlstate 'PT403' using message = 'Sign in first.'; end if;
  return jsonb_build_object(
    'managed', coalesce((select p.account_source = 'managed' from public.profiles p where p.user_id = auth.uid()), false),
    'can_join', coalesce((select p.role = 'student' and p.account_source <> 'managed' from public.profiles p where p.user_id = auth.uid()), false),
    'classes', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'course', c.course_id, 'via', m.joined_via,
                 'teachers', coalesce((select jsonb_agg(p.display_name order by p.display_name) from public.class_members t
                                       join public.profiles p on p.user_id = t.user_id where t.class_id = c.id and t.role = 'teacher'), '[]'::jsonb))
                 order by c.name)
               from public.class_members m join public.classes c on c.id = m.class_id
               where m.user_id = auth.uid() and m.role = 'student' and c.archived_at is null), '[]'::jsonb));
end;
$$;

-- Leave a class you joined with a code (class-login accounts can't).
create or replace function public.leave_class(p_class uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m public.class_members%rowtype; v_org uuid;
begin
  if auth.uid() is null or not public.has_learning_access() then raise sqlstate 'PT403' using message = 'Sign in first.'; end if;
  select * into m from public.class_members x where x.class_id = p_class and x.user_id = auth.uid() and x.role = 'student';
  if not found then raise sqlstate 'PT404' using message = 'You''re not in that class.'; end if;
  if m.joined_via = 'managed' then raise sqlstate 'PT403' using message = 'Class-login accounts stay in their own class.'; end if;
  delete from public.class_members x where x.class_id = p_class and x.user_id = auth.uid();
  select c.organization_id into v_org from public.classes c where c.id = p_class;
  perform public.audit(v_org, 'class_member.left', 'class', p_class::text, jsonb_build_object('user', auth.uid()));
  return jsonb_build_object('ok', true);
end;
$$;

-- The teacher takes a code-joined student out of the class (their account
-- and work stay theirs). Class-login accounts are deleted instead.
create or replace function public.remove_class_student(p_class uuid, p_user uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.classes%rowtype := public.class_or_fail(p_class); m public.class_members%rowtype;
begin
  select * into m from public.class_members x where x.class_id = p_class and x.user_id = p_user and x.role = 'student';
  if not found then raise sqlstate 'PT404' using message = 'That student isn''t in this class.'; end if;
  if m.joined_via = 'managed' then raise sqlstate 'PT422' using message = 'A class-login account belongs to this class: delete it instead.'; end if;
  delete from public.class_members x where x.class_id = p_class and x.user_id = p_user;
  perform public.audit(c.organization_id, 'class_member.removed', 'class', p_class::text, jsonb_build_object('user', p_user));
  return jsonb_build_object('ok', true);
end;
$$;

-- 6. Managed accounts (students under 13) -------------------------------------------
-- The class-students Edge Function makes the sign-ins (that needs the service
-- key); every decision is made here.

-- Step 1, as the teacher: may they add these students? Returns the cleaned
-- names. Up to 40 at a time.
create or replace function public.prepare_managed_students(p_class uuid, p_names text[])
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  c public.classes%rowtype := public.class_or_fail(p_class);
  v_out jsonb := '[]'::jsonb; v jsonb; n text; v_lim jsonb;
begin
  if c.archived_at is not null then raise sqlstate 'PT422' using message = 'This class is archived.'; end if;
  if not c.has_under_13 then raise sqlstate 'PT422' using message = 'Class-login accounts are for classes with students under 13. Switch that on for this class first.'; end if;
  foreach n in array coalesce(p_names, '{}') loop
    v := public.split_student_name(n);
    if v is not null then v_out := v_out || v; end if;
  end loop;
  if jsonb_array_length(v_out) = 0 then raise sqlstate 'PT422' using message = 'Type at least one first name.'; end if;
  if jsonb_array_length(v_out) > 40 then raise sqlstate 'PT422' using message = 'Add up to 40 students at a time.'; end if;
  v_lim := public.class_limits(c.organization_id);
  if v_lim is not null and (v_lim ->> 'students')::int + jsonb_array_length(v_out) > (v_lim ->> 'max_students')::int then
    raise sqlstate 'PT422' using message = format('A free teacher account has up to %s students; there''s room for %s more.',
      v_lim ->> 'max_students', greatest((v_lim ->> 'max_students')::int - (v_lim ->> 'students')::int, 0));
  end if;
  if (select count(*) from public.class_members m where m.class_id = p_class and m.role = 'student') + jsonb_array_length(v_out) > 200 then
    raise sqlstate 'PT422' using message = 'A class has up to 200 students.';
  end if;
  return jsonb_build_object('class', jsonb_build_object('id', c.id, 'name', c.name, 'code', c.join_code), 'students', v_out);
end;
$$;

-- Step 2, by the Edge Function (service role) for each new sign-in: the
-- profile (first name and last initial only; no email, birth date or photo)
-- and the class place, with a username unique in the class.
create or replace function public.attach_managed_student(p_class uuid, p_user uuid, p_name text, p_actor uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v jsonb := public.split_student_name(p_name);
  v_base text; v_user text; i int := 1; v_org uuid;
begin
  if coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then raise sqlstate 'PT403' using message = 'Service only.'; end if;
  if v is null then raise sqlstate 'PT422' using message = 'No name.'; end if;
  select c.organization_id into v_org from public.classes c where c.id = p_class and c.has_under_13 and c.archived_at is null;
  if not found then raise sqlstate 'PT422' using message = 'That class can''t take class-login accounts.'; end if;
  if not exists (select 1 from auth.users u where u.id = p_user and u.email like '%@students.mathletemtb.invalid') then
    raise sqlstate 'PT422' using message = 'Not a class-login account.';
  end if;
  v_base := left(coalesce(nullif(regexp_replace(translate(lower(v ->> 'first'), 'àáâãäåāçćčèéêëēěìíîïīñńòóôõöøōùúûüūýÿžšł', 'aaaaaaaccceeeeeeiiiiinnooooooouuuuuyyzsl'), '[^a-z]', '', 'g'), ''), 'student'), 20)
            || case when v ->> 'initial' ~ '^[A-Z]$' then '.' || lower(v ->> 'initial') else '' end;
  if v_base !~ '^[a-z]' then v_base := 's' || v_base; end if;
  perform pg_advisory_xact_lock(hashtext('class-usernames:' || p_class::text));
  v_user := v_base;
  while exists (select 1 from public.class_members m where m.class_id = p_class and m.username = v_user) loop
    i := i + 1; v_user := v_base || i;
  end loop;
  insert into public.profiles (user_id, role, display_name, account_source) values (p_user, 'student', v ->> 'display', 'managed')
  on conflict (user_id) do update set role = 'student', display_name = excluded.display_name, account_source = 'managed';
  insert into public.class_members (class_id, user_id, role, joined_via, username) values (p_class, p_user, 'student', 'managed', v_user);
  insert into public.audit_events (actor_id, actor_kind, organization_id, action, target_type, target_id, metadata)
  values (p_actor, coalesce((select m.role from public.organization_memberships m where m.organization_id = v_org and m.user_id = p_actor), 'teacher'),
          v_org, 'managed_account.created', 'class', p_class::text, jsonb_build_object('user', p_user, 'username', v_user));
  return jsonb_build_object('user_id', p_user, 'name', v ->> 'display', 'username', v_user);
end;
$$;

-- As the teacher, before the Edge Function sets a new password: checks the
-- student is a class-login account in this class and opens a two-minute
-- window in which that account's password may change.
create or replace function public.begin_managed_reset(p_class uuid, p_user uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.classes%rowtype := public.class_or_fail(p_class); m public.class_members%rowtype;
begin
  select * into m from public.class_members x where x.class_id = p_class and x.user_id = p_user and x.joined_via = 'managed';
  if not found then raise sqlstate 'PT404' using message = 'That student doesn''t have a class login here.'; end if;
  update public.profiles p set password_reset_until = now() + interval '2 minutes' where p.user_id = p_user;
  perform public.audit(c.organization_id, 'managed_account.password_reset', 'class', p_class::text, jsonb_build_object('user', p_user));
  return jsonb_build_object('user_id', p_user, 'name', (select p.display_name from public.profiles p where p.user_id = p_user),
                            'username', m.username, 'class', jsonb_build_object('name', c.name, 'code', c.join_code));
end;
$$;

create or replace function public.rename_managed_student(p_class uuid, p_user uuid, p_name text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.classes%rowtype := public.class_or_fail(p_class); v jsonb := public.split_student_name(p_name);
begin
  if not exists (select 1 from public.class_members x where x.class_id = p_class and x.user_id = p_user and x.joined_via = 'managed') then
    raise sqlstate 'PT404' using message = 'That student doesn''t have a class login here.';
  end if;
  if v is null then raise sqlstate 'PT422' using message = 'Type a first name (and a last initial).'; end if;
  update public.profiles p set display_name = v ->> 'display' where p.user_id = p_user;
  perform public.audit(c.organization_id, 'managed_account.renamed', 'class', p_class::text, jsonb_build_object('user', p_user));
  return jsonb_build_object('name', v ->> 'display');
end;
$$;

-- Deletes a class-login account and everything linked to it.
create or replace function public.delete_managed_student(p_class uuid, p_user uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.classes%rowtype := public.class_or_fail(p_class);
begin
  if not exists (select 1 from public.class_members x where x.class_id = p_class and x.user_id = p_user and x.joined_via = 'managed') then
    raise sqlstate 'PT404' using message = 'That student doesn''t have a class login here.';
  end if;
  perform public.audit(c.organization_id, 'managed_account.deleted', 'class', p_class::text, jsonb_build_object('user', p_user));
  delete from auth.users u where u.id = p_user;
  return jsonb_build_object('deleted', true);
end;
$$;

-- Class login (login.html): class code + username -> the account's hidden
-- address, which the page then signs in with (password and captcha checked by
-- Supabase as usual). Anyone may ask, so a miss gets a made-up address that
-- looks the same and is the same every time: asking can't tell whether a
-- username exists. Wrong codes count towards the network's limit.
create or replace function public.class_login_email(p_code text, p_username text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_code text := public.clean_class_code(p_code);
  v_user text := lower(btrim(coalesce(p_username, '')));
  v_email text; v_block text; v_salt text;
begin
  v_block := public.class_code_gate('login');
  if v_block is not null then return jsonb_build_object('ok', false, 'error', v_block, 'blocked', true); end if;
  select u.email into v_email
  from public.classes c join public.class_members m on m.class_id = c.id and m.joined_via = 'managed'
  join auth.users u on u.id = m.user_id
  where c.join_code = v_code and c.archived_at is null and m.username = v_user;
  if v_email is null then
    perform public.class_code_note('login', exists (select 1 from public.classes c where c.join_code = v_code and c.archived_at is null));
    select ps.value #>> '{}' into v_salt from public.platform_settings ps where ps.key = 'class_login_salt';
    if v_salt is null then
      v_salt := replace(gen_random_uuid()::text, '-', '');
      insert into public.platform_settings (key, value, note) values ('class_login_salt', to_jsonb(v_salt), 'Makes Class login misses look like real accounts.')
      on conflict (key) do nothing;
      select ps.value #>> '{}' into v_salt from public.platform_settings ps where ps.key = 'class_login_salt';
    end if;
    v_email := md5(v_salt || ':' || v_code || ':' || v_user) || '@students.mathletemtb.invalid';
  else
    perform public.class_code_note('login', true);
  end if;
  return jsonb_build_object('ok', true, 'email', v_email);
end;
$$;

-- Class-login accounts can't change their own email or password: the account
-- page hides both, and this guard refuses them in the database too. A
-- teacher's reset (begin_managed_reset) opens a two-minute window.
create or replace function public.guard_managed_account()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_until timestamptz;
begin
  if not exists (select 1 from public.profiles p where p.user_id = old.id and p.account_source = 'managed') then return new; end if;
  if new.email is distinct from old.email
     or (coalesce(new.email_change, '') <> '' and new.email_change is distinct from old.email_change) then
    raise exception 'mathlete: a class-login account''s email can''t change' using errcode = 'P0001';
  end if;
  if new.encrypted_password is distinct from old.encrypted_password then
    select p.password_reset_until into v_until from public.profiles p where p.user_id = old.id;
    if v_until is null or v_until < now() then
      raise exception 'mathlete: ask your teacher to reset your password' using errcode = 'P0001';
    end if;
    update public.profiles p set password_reset_until = null where p.user_id = old.id;
  end if;
  return new;
end;
$$;
revoke all on function public.guard_managed_account() from public, anon, authenticated;
drop trigger if exists mathlete_guard_managed on auth.users;
create trigger mathlete_guard_managed
  before update on auth.users
  for each row execute function public.guard_managed_account();

-- Deleting a teacher's account keeps their students: a self-signed-up
-- teacher's own organization and its classes are archived (and its
-- class-login accounts follow the 12-month rule).
create or replace function public.archive_teacher_org_on_delete()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.classes c set archived_at = coalesce(c.archived_at, now()), code_enabled = false
   where c.organization_id in (select o.id from public.organizations o where o.personal_teacher = old.id);
  update public.organizations o set status = 'archived', updated_at = now() where o.personal_teacher = old.id and o.status <> 'archived';
  return old;
end;
$$;
revoke all on function public.archive_teacher_org_on_delete() from public, anon, authenticated;
drop trigger if exists mathlete_teacher_deleted on auth.users;
create trigger mathlete_teacher_deleted
  before delete on auth.users
  for each row execute function public.archive_teacher_org_on_delete();

-- Q4: class-login accounts whose classes have all been archived for 12
-- months (or that have no class left) are deleted with everything linked to
-- them. Run by `node scripts/admin.mjs purge-managed` (or a schedule).
create or replace function public.purge_managed_accounts(p_dry_run boolean default true)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_ids uuid[];
begin
  if not public.is_platform_operator() then raise sqlstate 'PT403' using message = 'Mathlete only.'; end if;
  select coalesce(array_agg(p.user_id), '{}') into v_ids from public.profiles p
  where p.account_source = 'managed'
    and p.created_at < now() - interval '1 day'
    and not exists (select 1 from public.class_members m join public.classes c on c.id = m.class_id
                    where m.user_id = p.user_id and (c.archived_at is null or c.archived_at > now() - interval '12 months'));
  if not coalesce(p_dry_run, true) and cardinality(v_ids) > 0 then
    insert into public.audit_events (actor_id, actor_kind, action, target_type, metadata)
    values (auth.uid(), 'service', 'managed_account.purged', 'profile', jsonb_build_object('count', cardinality(v_ids)));
    delete from auth.users u where u.id = any (v_ids);
  end if;
  return jsonb_build_object('count', cardinality(v_ids), 'deleted', not coalesce(p_dry_run, true));
end;
$$;

-- 7. The teacher dashboard ----------------------------------------------------------
-- Where the caller teaches, their classes with headline numbers, and the
-- students linked to them as a tutor.
create or replace function public.my_teaching()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_role text;
begin
  if v_uid is null or not public.has_learning_access() then raise sqlstate 'PT403' using message = 'Sign in first.'; end if;
  select p.role into v_role from public.profiles p where p.user_id = v_uid;
  return jsonb_build_object(
    'role', v_role,
    'can_have_own', coalesce(v_role, '') in ('teacher', 'tutor', 'admin'),
    'spaces', coalesce((select jsonb_agg(jsonb_build_object('id', o.id, 'name', o.name, 'personal', o.personal_teacher is not null,
                 'role', m.role, 'limits', public.class_limits(o.id)) order by o.personal_teacher is null, o.name)
               from public.organization_memberships m join public.organizations o on o.id = m.organization_id
               where m.user_id = v_uid and m.status = 'active' and o.status = 'active' and m.role in ('owner', 'admin', 'instructor')), '[]'::jsonb),
    'classes', coalesce((select jsonb_agg(jsonb_build_object(
                 'id', c.id, 'name', c.name, 'course', c.course_id, 'organization', c.organization_id, 'organization_name', o.name,
                 'personal', o.personal_teacher is not null, 'code', c.join_code, 'code_enabled', c.code_enabled,
                 'under_13', c.has_under_13, 'archived_at', c.archived_at, 'created_at', c.created_at,
                 'students', (select count(*) from public.class_members s where s.class_id = c.id and s.role = 'student'),
                 'active_week', (select count(*) from public.class_members s where s.class_id = c.id and s.role = 'student' and (
                    exists (select 1 from public.question_attempts a where a.student_id = s.user_id and a.occurred_at > now() - interval '7 days')
                    or exists (select 1 from public.lab_state l where l.student_id = s.user_id and l.updated_at > now() - interval '7 days'))))
                 order by c.archived_at is not null, c.name)
               from public.classes c join public.organizations o on o.id = c.organization_id
               where o.status <> 'archived' and (
                 exists (select 1 from public.class_members t where t.class_id = c.id and t.user_id = v_uid and t.role = 'teacher')
                 or c.organization_id in (select public.my_admin_org_ids()))), '[]'::jsonb),
    'tutor_students', coalesce((select jsonb_agg(jsonb_build_object('id', p.user_id, 'name', p.display_name) order by p.display_name)
               from public.student_tutors st join public.profiles p on p.user_id = st.student_id
               where st.tutor_id = v_uid and st.active), '[]'::jsonb));
end;
$$;

-- One class: the roster with each student's last activity, labs started,
-- finished and certified (from lab_state), and first-try accuracy; the
-- class's first-try accuracy by skill; the questions most often missed
-- on the first try, with the most common wrong answer; and the most common
-- kinds of mistake. Practice indicators, not grades, and no ranking.
create or replace function public.class_detail(p_class uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  c public.classes%rowtype := public.class_or_fail(p_class);
  v_win integer := public.progress_setting('skill_window_days', 30);
  v_min integer := public.progress_setting('min_sample', 5);
  v_strong numeric := public.progress_setting('strong_at', 0.8);
  v_dev numeric := public.progress_setting('developing_at', 0.6);
  v_mwin integer := public.progress_setting('mistake_window_days', 30);
  v_mmin integer := public.progress_setting('mistake_min_questions', 2);
begin
  return jsonb_build_object(
    'class', jsonb_build_object('id', c.id, 'name', c.name, 'course', c.course_id, 'code', c.join_code, 'code_enabled', c.code_enabled,
             'under_13', c.has_under_13, 'archived_at', c.archived_at, 'created_at', c.created_at,
             'organization', (select jsonb_build_object('id', o.id, 'name', o.name, 'personal', o.personal_teacher is not null)
                              from public.organizations o where o.id = c.organization_id),
             'limits', public.class_limits(c.organization_id),
             'teachers', coalesce((select jsonb_agg(p.display_name order by p.display_name) from public.class_members t
                                   join public.profiles p on p.user_id = t.user_id where t.class_id = c.id and t.role = 'teacher'), '[]'::jsonb)),
    'roster', coalesce((select jsonb_agg(r.j order by r.name) from (
        select p.display_name as name, jsonb_build_object(
          'user_id', m.user_id, 'name', p.display_name, 'username', m.username, 'via', m.joined_via, 'joined_at', m.joined_at,
          'last_active', greatest((select max(a.occurred_at) from public.question_attempts a where a.student_id = m.user_id),
                                  (select max(l.updated_at) from public.lab_state l where l.student_id = m.user_id)),
          'labs', coalesce((select jsonb_agg(jsonb_build_object('lab', l.lab_id, 'updated_at', l.updated_at,
                              'finished', nullif(l.state ->> 'completedAt', '') is not null,
                              'certified', coalesce(jsonb_typeof(l.state #> '{data,certified}') = 'object', false)) order by l.updated_at desc)
                            from public.lab_state l where l.student_id = m.user_id), '[]'::jsonb),
          'first_tries', (select count(*) from public.question_first_tries f where f.student_id = m.user_id and f.occurred_at >= now() - make_interval(days => v_win)),
          'first_right', (select count(*) from public.question_first_tries f where f.student_id = m.user_id and f.first_correct and f.occurred_at >= now() - make_interval(days => v_win))
        ) as j
        from public.class_members m join public.profiles p on p.user_id = m.user_id
        where m.class_id = c.id and m.role = 'student') r), '[]'::jsonb),
    -- Course skills (curriculum.sql), limited to the class's course when it has one.
    'skills', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'name', s.title, 'course', s.course_id, 'topic', s.topic_id,
                 'n', x.n, 'correct', x.c, 'students', x.k,
                 'status', case when x.n < v_min then 'not_enough_data' when x.c::numeric / x.n >= v_strong then 'strong'
                                when x.c::numeric / x.n >= v_dev then 'developing' else 'needs_practice' end)
                 order by s.course_id, s.id)
               from (select qs.skill_id, count(*) n, count(*) filter (where f.first_correct) c, count(distinct f.student_id) k
                     from public.question_first_tries f join public.curriculum_question_skills qs on qs.question_id = f.question_id
                     where f.student_id in (select m.user_id from public.class_members m where m.class_id = c.id and m.role = 'student')
                       and f.occurred_at >= now() - make_interval(days => v_win)
                     group by qs.skill_id) x join public.curriculum_skills s on s.id = x.skill_id
               where c.course_id is null or s.course_id = c.course_id), '[]'::jsonb),
    'slips', coalesce((select jsonb_agg(jsonb_build_object('question_id', z.question_id, 'title', q.title, 'game_id', q.game_id,
                 'missed', z.missed, 'tries', z.tries, 'students', z.students,
                 'common_wrong', (select a.student_answer from public.question_attempts a
                                  where a.question_id = z.question_id and not a.is_correct and a.student_answer is not null
                                    and a.student_id in (select m.user_id from public.class_members m where m.class_id = c.id and m.role = 'student')
                                    and a.occurred_at >= now() - make_interval(days => v_win)
                                  group by a.student_answer order by count(*) desc, a.student_answer limit 1))
                 order by z.missed desc, z.tries desc, z.question_id)
               from (select f.question_id, count(*) filter (where not f.first_correct) missed, count(*) tries,
                            count(distinct f.student_id) filter (where not f.first_correct) students
                     from public.question_first_tries f
                     where f.student_id in (select m.user_id from public.class_members m where m.class_id = c.id and m.role = 'student')
                       and f.occurred_at >= now() - make_interval(days => v_win)
                     group by f.question_id
                     having count(*) filter (where not f.first_correct) >= 2
                     order by 2 desc, 3 desc, 1 limit 8) z join public.questions q on q.id = z.question_id), '[]'::jsonb),
    -- The class's most common kinds of mistake (progress.sql: mistake_code,
    -- with a plain name), each on at least mistake_min_questions different
    -- questions across the class. Which students made them isn't listed here:
    -- each student's own dashboard shows theirs.
    'mistakes', coalesce((select jsonb_agg(jsonb_build_object('game_id', y.game_id, 'code', y.code, 'label', y.label,
                 'students', y.students, 'questions', y.questions, 'times', y.times)
                 order by y.students desc, y.questions desc, y.code)
               from (select x.*, public.mistake_label(x.game_id, x.code) as label
                     from (select a.game_id, a.mistake_code as code, count(distinct a.student_id) as students,
                                  count(distinct a.question_id || ':' || a.question_hash) as questions, count(*) as times
                           from public.question_attempts a
                           where a.student_id in (select m.user_id from public.class_members m where m.class_id = c.id and m.role = 'student')
                             and a.mistake_code is not null and not a.is_correct
                             and a.occurred_at >= now() - make_interval(days => v_mwin)
                           group by a.game_id, a.mistake_code) x
                     where x.questions >= v_mmin
                       and public.mistake_label(x.game_id, x.code) is not null
                     order by x.students desc, x.questions desc, x.code
                     limit 8) y), '[]'::jsonb),
    'settings', jsonb_build_object('window_days', v_win, 'min_sample', v_min, 'strong_at', v_strong, 'developing_at', v_dev,
                                   'mistake_window_days', v_mwin, 'mistake_min_questions', v_mmin),
    'generated_at', now());
end;
$$;

-- 8. Permissions -----------------------------------------------------------------------
revoke all on function public.new_class_code(), public.clean_class_code(text), public.request_ip(), public.class_code_gate(text),
  public.class_code_note(text, boolean), public.my_teacher_org(), public.can_teach_in(uuid), public.can_manage_class(uuid),
  public.class_or_fail(uuid), public.class_limits(uuid), public.split_student_name(text), public.ensure_teacher_org(),
  public.create_class(uuid, text, text, boolean, boolean), public.update_class(uuid, text, text, boolean, boolean),
  public.set_class_code(uuid, boolean, boolean), public.archive_class(uuid, boolean), public.join_class(text), public.my_classes(),
  public.leave_class(uuid), public.remove_class_student(uuid, uuid), public.prepare_managed_students(uuid, text[]),
  public.attach_managed_student(uuid, uuid, text, uuid), public.begin_managed_reset(uuid, uuid), public.rename_managed_student(uuid, uuid, text),
  public.delete_managed_student(uuid, uuid), public.class_login_email(text, text), public.purge_managed_accounts(boolean),
  public.my_teaching(), public.class_detail(uuid) from public, anon, authenticated;
grant execute on function public.ensure_teacher_org(), public.create_class(uuid, text, text, boolean, boolean),
  public.update_class(uuid, text, text, boolean, boolean), public.set_class_code(uuid, boolean, boolean), public.archive_class(uuid, boolean),
  public.join_class(text), public.my_classes(), public.leave_class(uuid), public.remove_class_student(uuid, uuid),
  public.prepare_managed_students(uuid, text[]), public.begin_managed_reset(uuid, uuid), public.rename_managed_student(uuid, uuid, text),
  public.delete_managed_student(uuid, uuid), public.my_teaching(), public.class_detail(uuid) to authenticated;
grant execute on function public.attach_managed_student(uuid, uuid, text, uuid), public.purge_managed_accounts(boolean) to service_role;
-- The login page asks before anyone is signed in.
grant execute on function public.class_login_email(text, text) to anon, authenticated;

insert into public.schema_versions (name) values ('classes-v1') on conflict (name) do nothing;

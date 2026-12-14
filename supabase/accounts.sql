-- ============================================================
-- Mathlete: self-serve accounts (product-specs/accounts.md, docs/ACCOUNTS.md)
-- Phase A: the sign-up page's accounts, what a page needs to know about the
-- signed-in person, editing your name, downloading your data and deleting
-- your account.
--
-- Run in Supabase -> SQL Editor AFTER setup.sql and progress.sql (the run
-- order is in docs/ACCOUNTS.md). Safe to re-run: every statement is idempotent.
--
-- Who may do what is decided here and in setup.sql, never in the page:
--   * A sign-up makes a profile through the trigger below, as a student (13+)
--     or a teacher, never anything else. The trigger checks the age and the
--     teacher's "I'm 18 or over" itself, so a changed page can't get round it.
--   * A sign-up account is a learner (has_learner_account(), setup.sql): it
--     saves progress and uses the student pages, but is not a member, so it
--     can't open private tools, coaching or the whiteboard.
-- ============================================================

-- 1. The terms the sign-up page asks people to accept ------------------------
-- Change the date when terms.html or privacy.html change in a way people need
-- to accept again; the sign-up page reads it with current_terms_version().
create or replace function public.current_terms_version()
returns text language sql immutable set search_path = '' as $$ select '2026-12-13'::text $$;

-- 2. A new sign-up gets its profile -----------------------------------------
-- Only accounts made on the sign-up page carry `account_type` in their
-- details; invited accounts (admin.mjs, school invitations) keep their own
-- flows, which already make the profile.
-- Raising an error here stops the account being made at all.
create or replace function public.handle_self_signup()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  m       jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v_type  text  := m ->> 'account_type';
  v_name  text;
  v_year  int;
  v_month int;
  v_age   int;
  v_today date  := (now() at time zone 'utc')::date;
begin
  if v_type is null then return new; end if;
  if v_type not in ('student', 'teacher') then
    raise exception 'mathlete: unknown account type' using errcode = 'P0001';
  end if;
  if coalesce(m ->> 'terms_version', '') = '' then
    raise exception 'mathlete: the terms must be accepted' using errcode = 'P0001';
  end if;
  -- First name: printable text only, 1 to 60 characters; the email's first part if blank.
  v_name := left(btrim(regexp_replace(coalesce(m ->> 'first_name', ''), '[[:cntrl:]<>]', '', 'g')), 60);
  if v_name = '' then v_name := left(split_part(coalesce(new.email, 'Mathlete'), '@', 1), 60); end if;

  if v_type = 'student' then
    begin
      v_year  := (m ->> 'birth_year')::int;
      v_month := (m ->> 'birth_month')::int;
    exception when others then
      raise exception 'mathlete: birth month and year are needed' using errcode = 'P0001';
    end;
    if v_year is null or v_month is null or v_year < 1900 or v_month not between 1 and 12
       or make_date(v_year, v_month, 1) > v_today then
      raise exception 'mathlete: birth month and year are needed' using errcode = 'P0001';
    end if;
    -- Age today, counting a birthday in the current month as not yet reached
    -- (only the month is known), so nobody is let in early.
    v_age := extract(year from v_today)::int - v_year
             - case when v_month >= extract(month from v_today)::int then 1 else 0 end;
    if v_age < 13 then
      raise exception 'mathlete: under 13s join through a class' using errcode = 'P0001';
    end if;
  else
    if coalesce(m ->> 'adult_teacher', '') <> 'true' then
      raise exception 'mathlete: teacher accounts are for adults who teach or tutor' using errcode = 'P0001';
    end if;
  end if;

  insert into public.profiles (user_id, role, display_name, account_source, birth_year, terms_version, terms_accepted_at)
  values (new.id, v_type, v_name, 'self', case when v_type = 'student' then v_year end, m ->> 'terms_version', now())
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_self_signup() from public, anon, authenticated;

drop trigger if exists mathlete_self_signup on auth.users;
create trigger mathlete_self_signup
  after insert on auth.users
  for each row execute function public.handle_self_signup();

-- 3. What a page needs to know about the signed-in person --------------------
-- One call instead of four (js/auth.js). Every flag is the server's own check.
--   learning:   may save progress and use the student pages
--   tools:      a member or school member (coaching, whiteboard, …)
--   individual: a direct member (private tools)
--   learner:    a confirmed account with a profile that isn't disabled
--   own:        may save work to their own account (not only a school's)
create or replace function public.my_access()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_role text; v_name text; v_source text; v_disabled boolean;
  v_confirmed boolean;
  v_individual boolean; v_learner boolean;
begin
  if v_uid is null then return jsonb_build_object('signed_in', false); end if;
  select p.role, p.display_name, p.account_source, p.disabled
    into v_role, v_name, v_source, v_disabled
    from public.profiles p where p.user_id = v_uid;
  select u.email_confirmed_at is not null into v_confirmed from auth.users u where u.id = v_uid;
  v_individual := public.has_individual_access();
  v_learner := public.has_learner_account();
  return jsonb_build_object(
    'signed_in', true,
    'live', public.has_live_session(),
    'learning', public.has_learning_access(),
    'tools', public.has_tool_access(),
    'individual', v_individual,
    'learner', v_learner,
    'own', v_individual or v_learner,
    'confirmed', coalesce(v_confirmed, false),
    'role', v_role,
    'name', v_name,
    'source', v_source,
    'disabled', coalesce(v_disabled, false),
    'terms_version', public.current_terms_version());
end;
$$;

-- 4. Your name ---------------------------------------------------------------
-- The only profile field people change themselves; roles stay yours to set.
-- A class-managed account's name is changed by its teacher (Phase C).
create or replace function public.update_my_profile(p_display_name text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_name text := left(btrim(regexp_replace(coalesce(p_display_name, ''), '[[:cntrl:]<>]', '', 'g')), 60);
  v_source text;
begin
  if v_uid is null or not public.has_learning_access() then
    raise sqlstate 'PT403' using message = 'Sign in first.';
  end if;
  select p.account_source into v_source from public.profiles p where p.user_id = v_uid;
  if not found then raise sqlstate 'PT404' using message = 'This account has no profile yet.'; end if;
  if v_source = 'managed' then raise sqlstate 'PT403' using message = 'Ask your teacher to change your name.'; end if;
  if v_name = '' then raise sqlstate 'PT422' using message = 'Type a first name or nickname.'; end if;
  update public.profiles set display_name = v_name where user_id = v_uid;
  return jsonb_build_object('name', v_name);
end;
$$;

-- 5. Download my data --------------------------------------------------------
-- Everything stored about the signed-in person, as one JSON document. Tables
-- from files that haven't been run are skipped, so this works at any stage.
create or replace function public.my_data_export()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_out jsonb;
  v_rows jsonb;
  t record;
begin
  if v_uid is null or not public.has_live_session() then
    raise sqlstate 'PT403' using message = 'Sign in first.';
  end if;
  select jsonb_build_object('email', u.email, 'created_at', u.created_at, 'email_confirmed_at', u.email_confirmed_at, 'last_sign_in_at', u.last_sign_in_at)
    into v_out from auth.users u where u.id = v_uid;
  v_out := jsonb_build_object('exported_at', now(), 'account', v_out,
    'note', 'Everything Mathlete stores about your account. Answers are listed with the question ids the labs use.');
  for t in select * from (values
      ('profiles', 'user_id'), ('members', 'user_id'),
      ('question_attempts', 'student_id'), ('game_sessions', 'student_id'),
      ('review_items', 'student_id'), ('review_events', 'student_id'),
      ('student_goals', 'student_id'), ('student_tutors', 'student_id'),
      ('reward_profiles', 'user_id'), ('reward_ledger', 'user_id'), ('reward_days', 'user_id'),
      ('reward_user_achievements', 'user_id'), ('reward_user_items', 'user_id'), ('reward_notices', 'user_id'),
      ('organization_memberships', 'user_id'),
      ('athlete_coaches', 'athlete_id'), ('athlete_goals', 'athlete_id'), ('athlete_goal_steps', 'athlete_id'),
      ('training_items', 'athlete_id'), ('training_logs', 'athlete_id'),
      ('whiteboard_sessions', 'student_id'), ('whiteboard_participants', 'user_id')
    ) as x(tbl, col)
  loop
    if to_regclass('public.' || t.tbl) is null then continue; end if;
    execute format('select coalesce(jsonb_agg(to_jsonb(r)), ''[]''::jsonb) from public.%I r where r.%I = $1', t.tbl, t.col)
      into v_rows using v_uid;
    v_out := v_out || jsonb_build_object(t.tbl, v_rows);
  end loop;
  return v_out;
end;
$$;

-- 6. Delete my account -------------------------------------------------------
-- Removes the account and everything linked to it (every table links to the
-- account with "on delete cascade" or "set null"). The email must be typed
-- to confirm. Refused for: platform admins; the only active owner of an
-- organization that has other members (hand it over first); and
-- class-managed accounts (their teacher deletes them, Phase C).
create or replace function public.delete_my_account(p_confirm_email text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
  v_source text;
begin
  if v_uid is null or not public.has_live_session() then
    raise sqlstate 'PT403' using message = 'Sign in first.';
  end if;
  select lower(u.email) into v_email from auth.users u where u.id = v_uid;
  if v_email is null or lower(btrim(coalesce(p_confirm_email, ''))) <> v_email then
    raise sqlstate 'PT422' using message = 'Type your account''s email address exactly to confirm.';
  end if;
  select p.account_source into v_source from public.profiles p where p.user_id = v_uid;
  if v_source = 'managed' then
    raise sqlstate 'PT403' using message = 'Ask your teacher to delete this account.';
  end if;
  if to_regclass('public.platform_admins') is not null
     and exists (select 1 from public.platform_admins a where a.user_id = v_uid) then
    raise sqlstate 'PT403' using message = 'Platform admin accounts can''t be deleted here.';
  end if;
  if to_regclass('public.organization_memberships') is not null and exists (
       select 1 from public.organization_memberships m
       where m.user_id = v_uid and m.role = 'owner' and m.status = 'active'
         and not exists (select 1 from public.organization_memberships o
                         where o.organization_id = m.organization_id and o.role = 'owner'
                           and o.status = 'active' and o.user_id <> v_uid)
         and exists (select 1 from public.organization_memberships o
                     where o.organization_id = m.organization_id and o.status = 'active' and o.user_id <> v_uid)) then
    raise sqlstate 'PT403' using message = 'You''re the only owner of an organization with other members. Make someone else an owner first.';
  end if;
  delete from auth.users where id = v_uid;
  return jsonb_build_object('deleted', true);
end;
$$;

-- 7. Permissions --------------------------------------------------------------
revoke all on function public.current_terms_version() from public;
revoke all on function public.my_access(), public.update_my_profile(text),
  public.my_data_export(), public.delete_my_account(text) from public, anon;
grant execute on function public.current_terms_version() to anon, authenticated;
grant execute on function public.my_access(), public.update_my_profile(text),
  public.my_data_export(), public.delete_my_account(text) to authenticated;

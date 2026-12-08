-- ============================================================
-- Whiteboard (product-specs/whiteBoard.md, plan: product-specs/whiteboardPlan.md)
--
-- Part 1: sessions, participants, and who may use a session's live
-- channel. Part 2: pages. Part 3 (Phase 2): the invitation (open or revoked), protecting
-- the tutor's work, and the channel epoch. Part 4 (Phase 3): uploaded files
-- (whiteboard_files and the private Storage bucket 'whiteboard-files'). Part 5 (Phase 4):
-- the coordinate-plane paper.
--
-- Run in the Supabase SQL Editor after setup.sql and progress.sql.
-- Safe to run again. Test it with: node scripts/test-whiteboard-live.mjs
--
-- How access works
-- - A board belongs to one student. Its tutor (if any) must be one of the
--   student's tutors (my_student_ids()). The student and their tutors can
--   see it (a tutor sees all their students' boards, read-only unless they
--   run that session); nobody else can.
-- - Live drawing goes over a Supabase Realtime PRIVATE channel named
--   'wb:<session id>:<epoch>'. The policies on realtime.messages below decide:
--     * receiving (and presence): admitted participants only;
--     * sending drawing updates (broadcast): admitted participants whose
--       can_draw is on. So "Student Can Draw: OFF" is enforced here, on
--       the server, not just hidden in the toolbar;
--     * presence (cursors, who's online): any admitted participant.
-- - Only the session's tutor can admit someone or change can_draw.
--   A student can only add themself, as "waiting" (not admitted), and only
--   while the invitation is open.
-- - Realtime checks these policies when a channel is joined. So when the
--   tutor changes someone's permissions (Can Draw, removing them), their
--   browser moves the session's channel_epoch on and everyone still allowed
--   joins the new channel, checked afresh; the old one is left empty.
-- ============================================================

-- 1. Sessions -------------------------------------------------------
create table if not exists public.whiteboard_sessions (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.profiles (user_id) on delete cascade,
  tutor_id     uuid references public.profiles (user_id) on delete set null,   -- null: the student's own practice board
  activity_id  text check (activity_id is null or activity_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),   -- the lab it was opened from
  course       text check (course is null or char_length(course) <= 40),
  title        text check (title is null or char_length(title) <= 120),
  status       text not null default 'active' check (status in ('active', 'ended')),
  created_by   uuid not null default auth.uid() references public.profiles (user_id) on delete cascade,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  ended_at     timestamptz,
  check (tutor_id is null or tutor_id <> student_id)
);
-- Part 3 (Phase 2, live tutoring) columns; added here so the policies below can use them.
alter table public.whiteboard_sessions add column if not exists invite_open boolean not null default true;        -- the tutor can revoke and reopen the invitation
alter table public.whiteboard_sessions add column if not exists protect_tutor_work boolean not null default true; -- the student can't change the tutor's drawing
alter table public.whiteboard_sessions add column if not exists channel_epoch integer not null default 0 check (channel_epoch >= 0);
create index if not exists whiteboard_sessions_student_idx on public.whiteboard_sessions (student_id, updated_at desc);
create index if not exists whiteboard_sessions_tutor_idx on public.whiteboard_sessions (tutor_id, updated_at desc) where tutor_id is not null;

-- 2. Participants ---------------------------------------------------
create table if not exists public.whiteboard_participants (
  session_id  uuid not null references public.whiteboard_sessions (id) on delete cascade,
  user_id     uuid not null references public.profiles (user_id) on delete cascade,
  role        text not null check (role in ('tutor', 'student')),
  admitted    boolean not null default false,   -- the waiting room: the tutor admits
  can_draw    boolean not null default true,
  joined_at   timestamptz not null default now(),
  primary key (session_id, user_id)
);

-- 3. Helpers (owner's rights, limited to the signed-in user) ---------
-- Is the signed-in user the tutor (or the student, for a practice board) who runs this session?
create or replace function public.whiteboard_is_lead(p_session uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.has_tool_access() and exists (
    select 1 from public.whiteboard_sessions s
    where s.id = p_session
      and s.status = 'active'
      and (s.tutor_id = auth.uid() or (s.tutor_id is null and s.student_id = auth.uid()))
  );
$$;

-- May the signed-in user see this session's rows? (its student, its tutor, or one of the student's tutors)
create or replace function public.whiteboard_can_see(p_session uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.has_tool_access() and exists (
    select 1 from public.whiteboard_sessions s
    where s.id = p_session
      and (s.student_id = auth.uid() or s.tutor_id = auth.uid() or s.student_id in (select public.my_student_ids()))
  );
$$;

-- The live channel. p_topic is 'wb:<session uuid>:<channel_epoch>'; anything else is refused.
-- The epoch (part 3) moves on whenever the tutor changes someone's permissions, and everyone
-- still allowed in moves to the new name. Realtime checks these policies when a channel is
-- joined, so this is what makes a change (Can Draw off, removing someone) take effect at once:
-- the old channel is left empty, and joining the new one is checked afresh.
-- p_send: true to send drawing updates (needs can_draw), false to receive or use presence.
create or replace function public.whiteboard_channel_ok(p_topic text, p_send boolean)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_id uuid;
  v_epoch integer;
begin
  if p_topic is null or p_topic !~ '^wb:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}:[0-9]{1,9}$' then
    return false;
  end if;
  if not public.has_tool_access() then return false; end if;
  v_id := substr(p_topic, 4, 36)::uuid;
  v_epoch := substr(p_topic, 41)::integer;
  return exists (
    select 1
    from public.whiteboard_participants p
    join public.whiteboard_sessions s on s.id = p.session_id
    where p.session_id = v_id
      and p.user_id = auth.uid()
      and p.admitted
      and s.status = 'active'
      and s.channel_epoch = v_epoch
      and (not p_send or p.can_draw)
  );
end;
$$;

revoke all on function public.whiteboard_is_lead(uuid) from public, anon;
revoke all on function public.whiteboard_can_see(uuid) from public, anon;
revoke all on function public.whiteboard_channel_ok(text, boolean) from public, anon;
grant execute on function public.whiteboard_is_lead(uuid) to authenticated;
grant execute on function public.whiteboard_can_see(uuid) to authenticated;
grant execute on function public.whiteboard_channel_ok(text, boolean) to authenticated;

-- 4. Row-level security: sessions ------------------------------------
alter table public.whiteboard_sessions enable row level security;

drop policy if exists "Whiteboard sessions: student and tutor read" on public.whiteboard_sessions;
create policy "Whiteboard sessions: student and tutor read" on public.whiteboard_sessions
  for select to authenticated
  using (public.has_tool_access() and (student_id = auth.uid() or tutor_id = auth.uid() or student_id in (select public.my_student_ids())));

-- A student starts their own practice board; a tutor starts a session for one of their students.
drop policy if exists "Whiteboard sessions: create" on public.whiteboard_sessions;
create policy "Whiteboard sessions: create" on public.whiteboard_sessions
  for insert to authenticated
  with check (
    public.has_tool_access() and created_by = auth.uid() and status = 'active' and (
      (tutor_id is null and student_id = auth.uid())
      or (tutor_id = auth.uid() and student_id in (select public.my_student_ids()))
    )
  );

-- The lead (tutor, or the student on a practice board) can rename or end it.
drop policy if exists "Whiteboard sessions: lead updates" on public.whiteboard_sessions;
create policy "Whiteboard sessions: lead updates" on public.whiteboard_sessions
  for update to authenticated
  using (public.has_tool_access() and (tutor_id = auth.uid() or (tutor_id is null and student_id = auth.uid())))
  with check (public.has_tool_access() and (tutor_id = auth.uid() or (tutor_id is null and student_id = auth.uid()))
              and created_by is not null);

revoke all on public.whiteboard_sessions from anon, authenticated;
grant select on public.whiteboard_sessions to authenticated;
grant insert (student_id, tutor_id, activity_id, course, title, created_by) on public.whiteboard_sessions to authenticated;
grant update (title, status, ended_at, updated_at, channel_epoch, protect_tutor_work, invite_open) on public.whiteboard_sessions to authenticated;

-- 5. Row-level security: participants -------------------------------
alter table public.whiteboard_participants enable row level security;

drop policy if exists "Whiteboard participants: read" on public.whiteboard_participants;
create policy "Whiteboard participants: read" on public.whiteboard_participants
  for select to authenticated
  using (public.whiteboard_can_see(session_id));

-- The lead adds anyone who belongs to the session (themself, or its student);
-- the session's student can add only themself, waiting to be admitted.
drop policy if exists "Whiteboard participants: join" on public.whiteboard_participants;
create policy "Whiteboard participants: join" on public.whiteboard_participants
  for insert to authenticated
  with check (
    public.has_tool_access() and exists (
      select 1 from public.whiteboard_sessions s
      where s.id = session_id and s.status = 'active'
        and (
          (public.whiteboard_is_lead(session_id)
             and ((user_id = s.tutor_id and role = 'tutor') or (user_id = s.student_id and role = 'student')))
          or (user_id = auth.uid() and user_id = s.student_id and role = 'student' and not admitted and s.invite_open)
        )
    )
  );

-- Only the lead admits, removes or changes can_draw.
drop policy if exists "Whiteboard participants: lead controls" on public.whiteboard_participants;
create policy "Whiteboard participants: lead controls" on public.whiteboard_participants
  for update to authenticated
  using (public.whiteboard_is_lead(session_id))
  with check (public.whiteboard_is_lead(session_id));

drop policy if exists "Whiteboard participants: lead removes" on public.whiteboard_participants;
create policy "Whiteboard participants: lead removes" on public.whiteboard_participants
  for delete to authenticated
  using (public.whiteboard_is_lead(session_id));

revoke all on public.whiteboard_participants from anon, authenticated;
grant select, delete on public.whiteboard_participants to authenticated;
grant insert (session_id, user_id, role, admitted, can_draw) on public.whiteboard_participants to authenticated;
grant update (admitted, can_draw) on public.whiteboard_participants to authenticated;

-- 6. The live channel (Supabase Realtime Authorization) --------------
-- Channels must be opened with { config: { private: true } }. Receiving and
-- presence need an admitted participant; sending broadcasts also needs can_draw.
drop policy if exists "Whiteboard channel: participants receive" on realtime.messages;
create policy "Whiteboard channel: participants receive" on realtime.messages
  for select to authenticated
  using (
    realtime.messages.extension in ('broadcast', 'presence')
    and public.whiteboard_channel_ok(realtime.topic(), false)
  );

drop policy if exists "Whiteboard channel: drawers send, everyone shows presence" on realtime.messages;
create policy "Whiteboard channel: drawers send, everyone shows presence" on realtime.messages
  for insert to authenticated
  with check (
    (realtime.messages.extension = 'presence' and public.whiteboard_channel_ok(realtime.topic(), false))
    or (realtime.messages.extension = 'broadcast' and public.whiteboard_channel_ok(realtime.topic(), true))
  );

-- ============================================================
-- Part 2 (Phase 1): pages. Run again after adding this part; parts 1 and 2
-- are both safe to re-run.
--
-- A board has one or more pages. Each page keeps its own drawing
-- (canvas_state: the drawing engine's elements as JSON) and its paper
-- (blank, graph, lined or dot). The session's lead (the student on their
-- own board; the tutor in a live session) writes them; the session's
-- student and tutor can read them. Saving a page also marks the board as
-- updated, so "the most recent board" is easy to find.
-- ============================================================
create table if not exists public.whiteboard_pages (
  id               uuid primary key default gen_random_uuid(),
  session_id       uuid not null references public.whiteboard_sessions (id) on delete cascade,
  page_order       integer not null default 0 check (page_order between 0 and 999),
  title            text check (title is null or char_length(title) <= 60),
  background_type  text not null default 'blank' check (background_type in ('blank', 'graph', 'lined', 'dot', 'coordinate')),
  canvas_state     jsonb not null default '{"elements": []}'::jsonb
                   check (jsonb_typeof(canvas_state) = 'object' and octet_length(canvas_state::text) <= 5000000),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists whiteboard_pages_session_idx on public.whiteboard_pages (session_id, page_order);

-- A board holds at most 50 pages. A trigger, not a policy, so a single
-- request adding many pages at once is counted page by page.
create or replace function public.whiteboard_page_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.whiteboard_pages where session_id = new.session_id) >= 50 then
    raise exception 'A whiteboard holds at most 50 pages.' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;
revoke all on function public.whiteboard_page_limit() from public, anon, authenticated;

-- Saving a page bumps the board's updated_at (the lead may not be allowed
-- to update the session row directly in later phases, so this runs as owner).
create or replace function public.whiteboard_touch_session()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.whiteboard_sessions set updated_at = now()
  where id = coalesce(new.session_id, old.session_id);
  if tg_op <> 'DELETE' then new.updated_at := now(); return new; end if;
  return old;
end;
$$;
revoke all on function public.whiteboard_touch_session() from public, anon, authenticated;
drop trigger if exists whiteboard_pages_touch on public.whiteboard_pages;
create trigger whiteboard_pages_touch before insert or update or delete on public.whiteboard_pages
  for each row execute function public.whiteboard_touch_session();
drop trigger if exists whiteboard_pages_limit on public.whiteboard_pages;
create trigger whiteboard_pages_limit before insert on public.whiteboard_pages
  for each row execute function public.whiteboard_page_limit();

alter table public.whiteboard_pages enable row level security;

drop policy if exists "Whiteboard pages: read" on public.whiteboard_pages;
create policy "Whiteboard pages: read" on public.whiteboard_pages
  for select to authenticated
  using (public.whiteboard_can_see(session_id));

drop policy if exists "Whiteboard pages: lead adds" on public.whiteboard_pages;
create policy "Whiteboard pages: lead adds" on public.whiteboard_pages
  for insert to authenticated
  with check (public.whiteboard_is_lead(session_id));

drop policy if exists "Whiteboard pages: lead saves" on public.whiteboard_pages;
create policy "Whiteboard pages: lead saves" on public.whiteboard_pages
  for update to authenticated
  using (public.whiteboard_is_lead(session_id))
  with check (public.whiteboard_is_lead(session_id));

drop policy if exists "Whiteboard pages: lead deletes" on public.whiteboard_pages;
create policy "Whiteboard pages: lead deletes" on public.whiteboard_pages
  for delete to authenticated
  using (public.whiteboard_is_lead(session_id));

revoke all on public.whiteboard_pages from anon, authenticated;
grant select, delete on public.whiteboard_pages to authenticated;
grant insert (id, session_id, page_order, title, background_type, canvas_state) on public.whiteboard_pages to authenticated;
grant update (page_order, title, background_type, canvas_state) on public.whiteboard_pages to authenticated;

-- ============================================================
-- Part 4 (Phase 3): uploaded files (PDF worksheets, photos, images).
-- Run again after adding this part; every part is safe to re-run.
--
-- Files live in a PRIVATE Storage bucket, 'whiteboard-files', at
-- '<session id>/<file id>.<pdf|png|jpg>'. Nothing in it is public: the
-- site downloads a file with the signed-in user's own token, so the same
-- rules as the board's pages apply.
--   * reading: anyone who can see the board (its student, its tutor, the
--     student's tutors);
--   * adding: the board's lead (the student on their own board, the tutor
--     in a session), or a student let into a live session whose drawing
--     is on;
--   * deleting: the lead; nobody can change a file once it's stored.
-- The bucket itself refuses anything but PDF, PNG and JPEG, and anything
-- over 15 MB. The site also checks the file's first bytes, re-saves photos
-- (which drops their location data), and turns a PDF's pages into images
-- (at most 30 pages). The original PDF is kept as it was uploaded.
-- whiteboard_files lists them: which board, which page, who uploaded it,
-- and the drawing engine's id for the image (element_file_id).
-- ============================================================
create table if not exists public.whiteboard_files (
  id               uuid primary key default gen_random_uuid(),
  session_id       uuid not null references public.whiteboard_sessions (id) on delete cascade,
  page_id          uuid,                                    -- the page it was added to (the page may be deleted later)
  uploaded_by      uuid not null default auth.uid() references public.profiles (user_id) on delete cascade,
  kind             text not null check (kind in ('image', 'document', 'document-page')),
  file_name        text not null check (char_length(file_name) between 1 and 200),
  file_type        text not null check (file_type in ('application/pdf', 'image/png', 'image/jpeg')),
  byte_size        integer not null check (byte_size between 1 and 15728640),
  storage_path     text not null unique check (storage_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|png|jpg)$'),
  element_file_id  text check (element_file_id is null or element_file_id ~ '^[A-Za-z0-9_-]{8,80}$'),
  parent_id        uuid references public.whiteboard_files (id) on delete cascade,   -- a PDF page's image -> its PDF
  page_number      integer check (page_number is null or page_number between 1 and 30),
  created_at       timestamptz not null default now(),
  check (split_part(storage_path, '/', 1) = session_id::text),
  check ((kind = 'document') = (file_type = 'application/pdf')),
  check ((kind = 'document') = (element_file_id is null))
);
create index if not exists whiteboard_files_session_idx on public.whiteboard_files (session_id, created_at);
create index if not exists whiteboard_files_element_idx on public.whiteboard_files (session_id, element_file_id);

-- May the signed-in user add files to this board? Its lead, or an admitted student whose drawing is on.
create or replace function public.whiteboard_can_upload(p_session uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.whiteboard_is_lead(p_session) or (public.has_tool_access() and exists (
    select 1 from public.whiteboard_participants p
    join public.whiteboard_sessions s on s.id = p.session_id
    where p.session_id = p_session and p.user_id = auth.uid() and p.admitted and p.can_draw and s.status = 'active'
  ));
$$;
-- The board a Storage path belongs to: '<session uuid>/<file uuid>.<ext>', or null for anything else.
create or replace function public.whiteboard_path_session(p_name text)
returns uuid
language sql
immutable
set search_path = ''
as $$
  select case when p_name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|png|jpg)$'
    then split_part(p_name, '/', 1)::uuid end;
$$;
revoke all on function public.whiteboard_can_upload(uuid) from public, anon;
grant execute on function public.whiteboard_can_upload(uuid) to authenticated;
grant execute on function public.whiteboard_path_session(text) to authenticated;

-- A board holds at most 200 files (a 30-page PDF is 31 of them).
create or replace function public.whiteboard_file_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.whiteboard_files where session_id = new.session_id) >= 200 then
    raise exception 'A whiteboard holds at most 200 files.' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;
revoke all on function public.whiteboard_file_limit() from public, anon, authenticated;
drop trigger if exists whiteboard_files_limit on public.whiteboard_files;
create trigger whiteboard_files_limit before insert on public.whiteboard_files
  for each row execute function public.whiteboard_file_limit();

alter table public.whiteboard_files enable row level security;

drop policy if exists "Whiteboard files: read" on public.whiteboard_files;
create policy "Whiteboard files: read" on public.whiteboard_files
  for select to authenticated
  using (public.whiteboard_can_see(session_id));

drop policy if exists "Whiteboard files: add" on public.whiteboard_files;
create policy "Whiteboard files: add" on public.whiteboard_files
  for insert to authenticated
  with check (uploaded_by = auth.uid() and public.whiteboard_can_upload(session_id));

drop policy if exists "Whiteboard files: lead deletes" on public.whiteboard_files;
create policy "Whiteboard files: lead deletes" on public.whiteboard_files
  for delete to authenticated
  using (public.whiteboard_is_lead(session_id));

revoke all on public.whiteboard_files from anon, authenticated;
grant select, delete on public.whiteboard_files to authenticated;
grant insert (id, session_id, page_id, uploaded_by, kind, file_name, file_type, byte_size, storage_path, element_file_id, parent_id, page_number) on public.whiteboard_files to authenticated;

-- The private bucket: PDF, PNG and JPEG only, at most 15 MB each.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('whiteboard-files', 'whiteboard-files', false, 15728640, array['application/pdf', 'image/png', 'image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Whiteboard files bucket: read" on storage.objects;
create policy "Whiteboard files bucket: read" on storage.objects
  for select to authenticated
  using (bucket_id = 'whiteboard-files' and public.whiteboard_can_see(public.whiteboard_path_session(name)));

drop policy if exists "Whiteboard files bucket: add" on storage.objects;
create policy "Whiteboard files bucket: add" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'whiteboard-files' and public.whiteboard_path_session(name) is not null
              and public.whiteboard_can_upload(public.whiteboard_path_session(name)));

drop policy if exists "Whiteboard files bucket: lead deletes" on storage.objects;
create policy "Whiteboard files bucket: lead deletes" on storage.objects
  for delete to authenticated
  using (bucket_id = 'whiteboard-files' and public.whiteboard_is_lead(public.whiteboard_path_session(name)));
-- No update policy: a stored file can't be overwritten (uploads use upsert: false).

-- ============================================================
-- Part 5 (Phase 4, math tools): the coordinate-plane paper.
-- Boards made before this part only allowed blank, graph, lined and dot paper;
-- this lets a page be a coordinate plane too. (Equations, graphs and the ruler,
-- protractor and compass need nothing else here: equations are kept as their
-- LaTeX inside the page's drawing and drawn again by each browser.)
-- ============================================================
alter table public.whiteboard_pages drop constraint if exists whiteboard_pages_background_type_check;
alter table public.whiteboard_pages add constraint whiteboard_pages_background_type_check
  check (background_type in ('blank', 'graph', 'lined', 'dot', 'coordinate'));

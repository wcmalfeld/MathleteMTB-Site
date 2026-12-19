-- ============================================================
-- Our Story: the founder's story page (product-specs/FounderStory.md).
-- Pages: our-story/ (public) and admin/story/ (the editor).
-- Reference: docs/OUR-STORY.md.
--
-- Run in the Supabase SQL Editor AFTER setup.sql and organizations.sql
-- (it uses their platform admins). Safe to run again.
--
-- Who can do what (enforced here, never in the browser):
--   Everyone, signed in or not   the PUBLISHED story, through story_published()
--   Platform admins              read and save the draft, publish it, and
--                                upload, see and remove its photos
--
-- The draft never leaves the database for anyone but an admin: the table
-- itself is closed to visitors, and story_published() returns only the
-- published copy. Photos live in the PRIVATE bucket `story-images`. A
-- visitor can open a photo (through a short-lived signed link) only while
-- the published story uses it, so a photo added to a draft stays private
-- until it is published.
-- ============================================================

-- 1. One row: the draft and the published copy ----------------------------
create table if not exists public.site_story (
  id            text primary key default 'main' check (id = 'main'),
  draft         jsonb not null default '{}'::jsonb check (jsonb_typeof(draft) = 'object' and pg_column_size(draft) <= 400000),
  published     jsonb check (published is null or (jsonb_typeof(published) = 'object' and pg_column_size(published) <= 400000)),
  draft_saved_at timestamptz not null default now(),
  published_at  timestamptz,
  updated_by    uuid references auth.users (id) on delete set null default auth.uid()
);

-- 2. Who may edit (the page asks too, to decide what to show) -------------
create or replace function public.story_can_edit()
returns boolean language sql stable security definer set search_path = '' as $$
  select public.is_platform_operator();
$$;
revoke all on function public.story_can_edit() from public;
grant execute on function public.story_can_edit() to anon, authenticated, service_role;

-- 3. Saving stamps the time and the editor; publishing is its own step ----
create or replace function public.story_touch()
returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' or new.draft is distinct from old.draft then
    new.draft_saved_at := now();
  end if;
  new.updated_by := auth.uid();
  return new;
end;
$$;
drop trigger if exists story_touch on public.site_story;
create trigger story_touch before insert or update on public.site_story
  for each row execute function public.story_touch();

-- Publish the saved draft as it stands. Returns the publish time.
create or replace function public.story_publish()
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare t timestamptz;
begin
  if not public.story_can_edit() then raise exception 'Only an admin can publish the story.' using errcode = '42501'; end if;
  update public.site_story set published = draft, published_at = now() where id = 'main' returning published_at into t;
  if t is null then raise exception 'Save the story before publishing it.'; end if;
  return t;
end;
$$;
revoke all on function public.story_publish() from public;
grant execute on function public.story_publish() to authenticated;

-- Take the page down (the draft is kept).
create or replace function public.story_unpublish()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.story_can_edit() then raise exception 'Only an admin can unpublish the story.' using errcode = '42501'; end if;
  update public.site_story set published = null, published_at = null where id = 'main';
end;
$$;
revoke all on function public.story_unpublish() from public;
grant execute on function public.story_unpublish() to authenticated;

-- What visitors get: the published copy only (null before the first publish).
create or replace function public.story_published()
returns jsonb language sql stable security definer set search_path = '' as $$
  select case when s.published is null then null
              else jsonb_build_object('story', s.published, 'published_at', s.published_at) end
  from public.site_story s where s.id = 'main';
$$;
revoke all on function public.story_published() from public;
grant execute on function public.story_published() to anon, authenticated, service_role;

-- Is this photo part of the published story? (Every photo is stored as a
-- value under a key "image" in the story.)
create or replace function public.story_image_is_published(path text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.site_story s
    where s.id = 'main' and s.published is not null
      and jsonb_path_exists(s.published, '$.**.image ? (@ == $p)', jsonb_build_object('p', path))
  );
$$;
revoke all on function public.story_image_is_published(text) from public;
grant execute on function public.story_image_is_published(text) to anon, authenticated, service_role;

-- 4. Row-level security: the table is for admins only ---------------------
alter table public.site_story enable row level security;
revoke all on public.site_story from anon, authenticated;
grant select (id, draft, published, draft_saved_at, published_at) on public.site_story to authenticated;
grant insert (id, draft) on public.site_story to authenticated;
grant update (draft) on public.site_story to authenticated;

drop policy if exists "Admins read the story" on public.site_story;
create policy "Admins read the story" on public.site_story for select to authenticated using (public.story_can_edit());
drop policy if exists "Admins start the story" on public.site_story;
create policy "Admins start the story" on public.site_story for insert to authenticated with check (public.story_can_edit());
drop policy if exists "Admins save the story" on public.site_story;
create policy "Admins save the story" on public.site_story for update to authenticated
  using (public.story_can_edit()) with check (public.story_can_edit());

-- 5. Photos: a private bucket ----------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('story-images', 'story-images', false, 8388608, array['image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Visitors may sign (open) a photo only while the published story uses it; admins see all of them.
drop policy if exists "Story photos: published ones, or admins" on storage.objects;
create policy "Story photos: published ones, or admins" on storage.objects for select to anon, authenticated
  using (bucket_id = 'story-images' and (public.story_can_edit() or public.story_image_is_published(name)));
drop policy if exists "Admins upload story photos" on storage.objects;
create policy "Admins upload story photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'story-images' and public.story_can_edit());
drop policy if exists "Admins remove story photos" on storage.objects;
create policy "Admins remove story photos" on storage.objects for delete to authenticated
  using (bucket_id = 'story-images' and public.story_can_edit());

-- ============================================================
-- Lesson media: the photos and short videos the owner uploads into the media
-- spaces across the site: every lab's opening page and lessons, the Classes
-- course, unit and topic pages, home, About, Our Story and the Teacher
-- Curriculum (learning-lab/video-spaces/, docs/MEDIA-SPACES.md). The table and
-- the bucket keep their first names (lesson_videos, lesson-videos), which held
-- only videos until 2026-12-18; media_type says which a row holds.
--
-- Run in the Supabase SQL Editor AFTER setup.sql, progress.sql and
-- organizations.sql (it uses their platform admins). Safe to run again.
--
-- Who can do what (enforced here, never in the browser):
--   Everyone, signed in or not   see the photos and videos (the pages are public)
--   Platform admins              upload, change and remove them
--
-- The bucket is public: anyone with a file's address can see it, so only
-- photos and clips meant for the public site belong here. Up to 50 MB per file
-- (the upload form also holds photos to 10 MB and 2000 pixels on the long side).
-- ============================================================

-- 1. One row per filled space ----------------------------------------------
create table if not exists public.lesson_videos (
  space_id    text primary key check (space_id ~ '^[a-z0-9]+([.-][a-z0-9]+)*$' and char_length(space_id) <= 80),
  media_type  text not null default 'video' check (media_type in ('video', 'photo')),
  video_path  text not null check (char_length(video_path) <= 200),   -- the file in the bucket: the video, or the photo
  poster_path text check (poster_path is null or char_length(poster_path) <= 200),
  description text not null check (char_length(btrim(description)) between 1 and 400),   -- the caption and alt text: read to students who can't see it
  credit      text check (credit is null or char_length(credit) <= 120),
  width       integer check (width is null or width between 1 and 10000),
  height      integer check (height is null or height between 1 and 10000),
  updated_by  uuid references auth.users (id) on delete set null default auth.uid(),
  updated_at  timestamptz not null default now()
);
-- Added 2026-12-18 (photos): for a table made before then. A photo has no poster.
alter table public.lesson_videos add column if not exists media_type text not null default 'video';
alter table public.lesson_videos drop constraint if exists lesson_videos_media_type_check;
alter table public.lesson_videos add constraint lesson_videos_media_type_check check (media_type in ('video', 'photo'));
alter table public.lesson_videos drop constraint if exists lesson_videos_photo_no_poster;
alter table public.lesson_videos add constraint lesson_videos_photo_no_poster check (media_type = 'video' or poster_path is null);

-- 2. May the caller change lesson media? (The page also asks this, to decide
--    whether to show the upload controls.)
create or replace function public.lesson_videos_can_edit()
returns boolean language sql stable security definer set search_path = '' as $$
  select public.is_platform_operator();
$$;
revoke all on function public.lesson_videos_can_edit() from public;
grant execute on function public.lesson_videos_can_edit() to anon, authenticated, service_role;

create or replace function public.lesson_videos_touch()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now(); new.updated_by := auth.uid();
  return new;
end;
$$;
drop trigger if exists lesson_videos_touch on public.lesson_videos;
create trigger lesson_videos_touch before insert or update on public.lesson_videos
  for each row execute function public.lesson_videos_touch();

-- 3. Row-level security ----------------------------------------------------
alter table public.lesson_videos enable row level security;
revoke all on public.lesson_videos from anon, authenticated;
-- updated_by isn't readable: visitors don't need to know who uploaded a file.
grant select (space_id, media_type, video_path, poster_path, description, credit, width, height, updated_at) on public.lesson_videos to anon, authenticated;
grant insert (space_id, media_type, video_path, poster_path, description, credit, width, height) on public.lesson_videos to authenticated;
grant update (space_id, media_type, video_path, poster_path, description, credit, width, height) on public.lesson_videos to authenticated;
grant delete on public.lesson_videos to authenticated;

drop policy if exists "Anyone can see lesson videos" on public.lesson_videos;
create policy "Anyone can see lesson videos" on public.lesson_videos for select to anon, authenticated using (true);
drop policy if exists "Admins add lesson videos" on public.lesson_videos;
create policy "Admins add lesson videos" on public.lesson_videos for insert to authenticated with check (public.lesson_videos_can_edit());
drop policy if exists "Admins change lesson videos" on public.lesson_videos;
create policy "Admins change lesson videos" on public.lesson_videos for update to authenticated
  using (public.lesson_videos_can_edit()) with check (public.lesson_videos_can_edit());
drop policy if exists "Admins remove lesson videos" on public.lesson_videos;
create policy "Admins remove lesson videos" on public.lesson_videos for delete to authenticated using (public.lesson_videos_can_edit());

-- 4. Storage bucket --------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
-- Videos are MP4; photos are JPEG or PNG once the form has cleaned them (WebP is allowed for later).
values ('lesson-videos', 'lesson-videos', true, 52428800, array['video/mp4', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins list lesson video files" on storage.objects;
create policy "Admins list lesson video files" on storage.objects for select to authenticated
  using (bucket_id = 'lesson-videos' and public.lesson_videos_can_edit());
drop policy if exists "Admins upload lesson video files" on storage.objects;
create policy "Admins upload lesson video files" on storage.objects for insert to authenticated
  with check (bucket_id = 'lesson-videos' and public.lesson_videos_can_edit());
drop policy if exists "Admins remove lesson video files" on storage.objects;
create policy "Admins remove lesson video files" on storage.objects for delete to authenticated
  using (bucket_id = 'lesson-videos' and public.lesson_videos_can_edit());

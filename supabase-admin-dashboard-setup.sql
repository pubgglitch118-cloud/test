-- ══════════════════════════════════════════════════════════════════════════
--  TENVORA — REAL SYSTEM PATCH
--  Run AFTER the previous SQL files. Idempotent.
--  Adds the public media URL column used by the real publishing pipeline.
-- ══════════════════════════════════════════════════════════════════════════

alter table public.content_items
  add column if not exists media_url text;

-- Public bucket for rendered videos (the worker uploads MP4s here).
insert into storage.buckets (id, name, public)
values ('content-media', 'content-media', true)
on conflict (id) do nothing;

-- Allow public read of rendered media (so Instagram can fetch video_url).
do $$ begin
  execute 'drop policy if exists "cm_read" on storage.objects';
  execute 'drop policy if exists "cm_write" on storage.objects';
end $$;

create policy "cm_read" on storage.objects for select
  using (bucket_id = 'content-media');

-- Only the owner (by folder = user id) may write; the worker uses service role anyway.
create policy "cm_write" on storage.objects for insert to authenticated
  with check (bucket_id = 'content-media' and auth.uid()::text = (storage.foldername(name))[1]);

-- ✅ Done.

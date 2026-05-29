-- ══════════════════════════════════════════════════════════════════════════
--  TENVORA — AI MARKETING PLATFORM  (Phase 2 + 3)
--  Run AFTER SUPABASE_ALL_IN_ONE.sql, in Supabase → SQL Editor.
--  ✅ Idempotent (safe to re-run).
--
--  Adds:
--   A) Plan ENTITLEMENTS (limits + feature flags) — controlled from dashboard
--   B) Channel connections (YouTube / TikTok / Instagram)
--   C) Brand brief intake (the questionnaire the AI uses)
--   D) Content items (AI videos/posts) + scheduling + auto-publish queue
--   E) Auto-reply rules + inbox (comments / DMs)
--   F) Helper RPCs (entitlements resolver, usage counters, gating)
--   G) RLS for all new tables
-- ══════════════════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

-- ══════════════════════════════════════════════════════════════════════════
--  A) PLAN ENTITLEMENTS
--     Stored on plan_settings.entitlements (JSONB). The admin edits these.
--     Shape (example):
--     {
--       "channels": 1,                 -- max linked channels (-1 = unlimited)
--       "platforms": ["youtube","tiktok","instagram"],
--       "ai_videos_per_month": 5,      -- -1 = unlimited
--       "auto_publish": false,         -- scheduled auto-posting
--       "scheduler": false,            -- can pick custom publish times
--       "comment_autoreply": true,
--       "dm_autoreply": false,
--       "analytics": "basic",          -- none | basic | advanced
--       "brand_voice_ai": false,
--       "priority_support": false,
--       "ai_strategy": "basic",        -- basic | advanced | premium
--       "max_brands": 1
--     }
-- ══════════════════════════════════════════════════════════════════════════
alter table public.plan_settings
  add column if not exists entitlements jsonb not null default '{}'::jsonb;

-- Seed sensible entitlements per plan (monthly + yearly share the same tier).
-- Yearly inherits the same feature set as its monthly counterpart.
update public.plan_settings set entitlements = '{
  "channels": 1, "platforms": ["youtube","tiktok","instagram"],
  "ai_videos_per_month": 5, "auto_publish": false, "scheduler": false,
  "comment_autoreply": true, "dm_autoreply": false, "analytics": "none",
  "brand_voice_ai": false, "priority_support": false, "ai_strategy": "basic", "max_brands": 1
}'::jsonb where key in ('starter','starter_yearly');

update public.plan_settings set entitlements = '{
  "channels": 3, "platforms": ["youtube","tiktok","instagram"],
  "ai_videos_per_month": 20, "auto_publish": true, "scheduler": true,
  "comment_autoreply": true, "dm_autoreply": true, "analytics": "basic",
  "brand_voice_ai": false, "priority_support": false, "ai_strategy": "advanced", "max_brands": 1
}'::jsonb where key in ('growth','growth_yearly');

update public.plan_settings set entitlements = '{
  "channels": -1, "platforms": ["youtube","tiktok","instagram"],
  "ai_videos_per_month": 50, "auto_publish": true, "scheduler": true,
  "comment_autoreply": true, "dm_autoreply": true, "analytics": "advanced",
  "brand_voice_ai": true, "priority_support": true, "ai_strategy": "premium", "max_brands": 3
}'::jsonb where key in ('pro','pro_yearly');

update public.plan_settings set entitlements = '{
  "channels": -1, "platforms": ["youtube","tiktok","instagram"],
  "ai_videos_per_month": -1, "auto_publish": true, "scheduler": true,
  "comment_autoreply": true, "dm_autoreply": true, "analytics": "advanced",
  "brand_voice_ai": true, "priority_support": true, "ai_strategy": "premium", "max_brands": -1
}'::jsonb where key in ('enterprise','enterprise_yearly');

-- ══════════════════════════════════════════════════════════════════════════
--  B) CHANNEL CONNECTIONS
-- ══════════════════════════════════════════════════════════════════════════
create table if not exists public.channel_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null check (platform in ('youtube','tiktok','instagram')),
  account_handle text,
  account_name text,
  account_avatar text,
  external_account_id text,
  -- tokens are stored encrypted/opaque; never exposed to anon
  access_token text,
  refresh_token text,
  token_expires_at timestamptz,
  scopes text,
  status text not null default 'connected' check (status in ('connected','expired','revoked','error')),
  connected_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, platform)
);
create index if not exists idx_channels_user on public.channel_connections(user_id);

-- ══════════════════════════════════════════════════════════════════════════
--  C) BRAND BRIEF (the intake form the AI uses to plan content)
-- ══════════════════════════════════════════════════════════════════════════
create table if not exists public.brand_briefs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  brand_name text,
  industry text,
  website text,
  audience text,           -- who the customer wants to reach
  goals text,              -- awareness / leads / sales ...
  brand_voice text,        -- professional / witty / bold ...
  content_pillars jsonb default '[]'::jsonb,
  products text,           -- what they sell
  offer text,              -- current offer / promo
  dos text,                -- things to always do
  donts text,              -- things to avoid (e.g. NO MUSIC is enforced globally)
  languages jsonb default '["ar"]'::jsonb,
  posting_timezone text default 'Africa/Cairo',
  brand_colors jsonb default '[]'::jsonb,
  logo_path text,
  asset_paths jsonb default '[]'::jsonb,   -- uploaded brand images
  completeness int not null default 0,     -- 0..100
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

-- ══════════════════════════════════════════════════════════════════════════
--  D) CONTENT ITEMS  (AI videos / posts) + scheduling + publish queue
--     IMPORTANT: every generated video has NO MUSIC (audio_policy = 'no_music').
-- ══════════════════════════════════════════════════════════════════════════
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  brief_id uuid references public.brand_briefs(id) on delete set null,
  platform text not null check (platform in ('youtube','tiktok','instagram')),
  kind text not null default 'video' check (kind in ('video','image','post')),
  title text,
  hook text,                       -- first 1-2 second hook
  script text,                     -- full AI script
  caption text,
  hashtags jsonb default '[]'::jsonb,
  aspect_ratio text default '9:16',
  audio_policy text not null default 'no_music',   -- enforced: never music
  media_path text,                 -- rendered video/image path (storage)
  thumbnail_path text,
  ai_provider text,                -- which engine produced it
  ai_meta jsonb default '{}'::jsonb,
  status text not null default 'draft'
    check (status in ('draft','generating','ready','scheduled','publishing','published','failed','rejected')),
  scheduled_at timestamptz,        -- when to auto-publish
  published_at timestamptz,
  external_post_id text,
  error_text text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_content_user on public.content_items(user_id, created_at desc);
create index if not exists idx_content_due  on public.content_items(status, scheduled_at);

-- usage ledger (to enforce ai_videos_per_month, etc.)
create table if not exists public.usage_counters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  metric text not null,            -- e.g. 'ai_videos'
  period text not null,            -- 'YYYY-MM'
  used int not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, metric, period)
);

-- ══════════════════════════════════════════════════════════════════════════
--  E) AUTO-REPLY  (comments / DMs)
-- ══════════════════════════════════════════════════════════════════════════
create table if not exists public.autoreply_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scope text not null default 'comment' check (scope in ('comment','dm')),
  platform text check (platform in ('youtube','tiktok','instagram')),
  trigger_keywords jsonb default '[]'::jsonb,  -- empty = all
  reply_template text,                          -- AI uses this as guidance
  move_to_dm boolean not null default false,    -- "come to DM" behaviour
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_autoreply_user on public.autoreply_rules(user_id);

create table if not exists public.inbox_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null check (platform in ('youtube','tiktok','instagram')),
  scope text not null check (scope in ('comment','dm')),
  external_id text,
  author_handle text,
  message text,
  ai_reply text,
  status text not null default 'pending' check (status in ('pending','replied','skipped','failed')),
  created_at timestamptz not null default now(),
  replied_at timestamptz
);
create index if not exists idx_inbox_user on public.inbox_events(user_id, created_at desc);

-- ══════════════════════════════════════════════════════════════════════════
--  F) HELPER RPCs
-- ══════════════════════════════════════════════════════════════════════════

-- Resolve the CURRENT user's entitlements from their ACTIVE (approved) plan.
-- Returns {} if they have no active subscription (locked out).
create or replace function public.my_entitlements()
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_ent jsonb;
begin
  perform public.expire_due_subscriptions();
  select ps.entitlements into v_ent
    from public.subscriptions s
    join public.plan_settings ps on ps.key = s.plan_key
   where s.user_id = auth.uid()
     and s.status = 'approved'
     and (s.expires_at is null or s.expires_at > now())
   order by s.created_at desc
   limit 1;
  return coalesce(v_ent, '{}'::jsonb);
end;
$$;

-- Current period usage for a metric (e.g. 'ai_videos').
create or replace function public.my_usage(p_metric text)
returns int
language sql security definer set search_path = public
as $$
  select coalesce((
    select used from public.usage_counters
     where user_id = auth.uid()
       and metric = p_metric
       and period = to_char(now(),'YYYY-MM')
  ), 0);
$$;

-- Increment usage by 1 (called by the worker after a successful generation).
create or replace function public.bump_usage(p_metric text)
returns int
language plpgsql security definer set search_path = public
as $$
declare v_used int;
begin
  insert into public.usage_counters (user_id, metric, period, used)
  values (auth.uid(), p_metric, to_char(now(),'YYYY-MM'), 1)
  on conflict (user_id, metric, period)
  do update set used = public.usage_counters.used + 1, updated_at = now()
  returning used into v_used;
  return v_used;
end;
$$;

-- Guard: can the current user link another channel? (respects "channels" limit)
create or replace function public.can_link_channel()
returns boolean
language plpgsql security definer set search_path = public
as $$
declare
  v_limit int;
  v_count int;
begin
  v_limit := coalesce((public.my_entitlements()->>'channels')::int, 0);
  if v_limit = -1 then return true; end if;
  select count(*) into v_count from public.channel_connections where user_id = auth.uid();
  return v_count < v_limit;
end;
$$;

-- ══════════════════════════════════════════════════════════════════════════
--  G) RLS for new tables
-- ══════════════════════════════════════════════════════════════════════════
alter table public.channel_connections enable row level security;
alter table public.brand_briefs        enable row level security;
alter table public.content_items        enable row level security;
alter table public.usage_counters       enable row level security;
alter table public.autoreply_rules      enable row level security;
alter table public.inbox_events         enable row level security;

do $$ begin
  -- channel_connections
  execute 'drop policy if exists "cc_sel" on public.channel_connections';
  execute 'drop policy if exists "cc_ins" on public.channel_connections';
  execute 'drop policy if exists "cc_upd" on public.channel_connections';
  execute 'drop policy if exists "cc_del" on public.channel_connections';
  execute 'drop policy if exists "cc_admin" on public.channel_connections';
  -- brand_briefs
  execute 'drop policy if exists "bb_sel" on public.brand_briefs';
  execute 'drop policy if exists "bb_ins" on public.brand_briefs';
  execute 'drop policy if exists "bb_upd" on public.brand_briefs';
  execute 'drop policy if exists "bb_admin" on public.brand_briefs';
  -- content_items
  execute 'drop policy if exists "ci_sel" on public.content_items';
  execute 'drop policy if exists "ci_ins" on public.content_items';
  execute 'drop policy if exists "ci_upd" on public.content_items';
  execute 'drop policy if exists "ci_del" on public.content_items';
  execute 'drop policy if exists "ci_admin" on public.content_items';
  -- usage_counters
  execute 'drop policy if exists "uc_sel" on public.usage_counters';
  execute 'drop policy if exists "uc_admin" on public.usage_counters';
  -- autoreply_rules
  execute 'drop policy if exists "ar_sel" on public.autoreply_rules';
  execute 'drop policy if exists "ar_ins" on public.autoreply_rules';
  execute 'drop policy if exists "ar_upd" on public.autoreply_rules';
  execute 'drop policy if exists "ar_del" on public.autoreply_rules';
  -- inbox_events
  execute 'drop policy if exists "ie_sel" on public.inbox_events';
  execute 'drop policy if exists "ie_admin" on public.inbox_events';
end $$;

-- channel_connections: owner full access (tokens stay server-side via SECURITY DEFINER funcs ideally)
create policy "cc_sel" on public.channel_connections for select using (auth.uid() = user_id);
create policy "cc_ins" on public.channel_connections for insert with check (auth.uid() = user_id);
create policy "cc_upd" on public.channel_connections for update using (auth.uid() = user_id);
create policy "cc_del" on public.channel_connections for delete using (auth.uid() = user_id);
create policy "cc_admin" on public.channel_connections for select using (public.is_admin());

-- brand_briefs
create policy "bb_sel" on public.brand_briefs for select using (auth.uid() = user_id);
create policy "bb_ins" on public.brand_briefs for insert with check (auth.uid() = user_id);
create policy "bb_upd" on public.brand_briefs for update using (auth.uid() = user_id);
create policy "bb_admin" on public.brand_briefs for select using (public.is_admin());

-- content_items
create policy "ci_sel" on public.content_items for select using (auth.uid() = user_id);
create policy "ci_ins" on public.content_items for insert with check (auth.uid() = user_id);
create policy "ci_upd" on public.content_items for update using (auth.uid() = user_id);
create policy "ci_del" on public.content_items for delete using (auth.uid() = user_id);
create policy "ci_admin" on public.content_items for select using (public.is_admin());

-- usage_counters
create policy "uc_sel" on public.usage_counters for select using (auth.uid() = user_id);
create policy "uc_admin" on public.usage_counters for select using (public.is_admin());

-- autoreply_rules
create policy "ar_sel" on public.autoreply_rules for select using (auth.uid() = user_id);
create policy "ar_ins" on public.autoreply_rules for insert with check (auth.uid() = user_id);
create policy "ar_upd" on public.autoreply_rules for update using (auth.uid() = user_id);
create policy "ar_del" on public.autoreply_rules for delete using (auth.uid() = user_id);

-- inbox_events
create policy "ie_sel" on public.inbox_events for select using (auth.uid() = user_id);
create policy "ie_admin" on public.inbox_events for select using (public.is_admin());

-- grants
grant execute on function public.my_entitlements()        to authenticated;
grant execute on function public.my_usage(text)            to authenticated;
grant execute on function public.bump_usage(text)          to authenticated;
grant execute on function public.can_link_channel()        to authenticated;

-- storage bucket for brand assets (logos, images)
insert into storage.buckets (id,name,public)
values ('brand-assets','brand-assets',false)
on conflict (id) do nothing;

do $$ begin
  execute 'drop policy if exists "ba_ins" on storage.objects';
  execute 'drop policy if exists "ba_sel" on storage.objects';
end $$;
create policy "ba_ins" on storage.objects for insert to authenticated
with check (bucket_id='brand-assets' and auth.uid()::text=(storage.foldername(name))[1]);
create policy "ba_sel" on storage.objects for select to authenticated
using (bucket_id='brand-assets' and (auth.uid()::text=(storage.foldername(name))[1] or public.is_admin()));

-- realtime
do $$
begin
  begin execute 'alter publication supabase_realtime add table public.content_items'; exception when duplicate_object then null; end;
  begin execute 'alter publication supabase_realtime add table public.channel_connections'; exception when duplicate_object then null; end;
  begin execute 'alter publication supabase_realtime add table public.inbox_events'; exception when duplicate_object then null; end;
end $$;

-- ✅ Done. Plan-gated AI platform schema is ready.

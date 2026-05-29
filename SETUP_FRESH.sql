-- ══════════════════════════════════════════════════════════════
-- TENVORA — COMPLETE DATABASE SETUP
-- Run this ONCE in Supabase SQL Editor (supabase.com → SQL Editor)
-- This creates ALL tables, policies, storage, and admin role
-- ══════════════════════════════════════════════════════════════

-- ═══ 1. EXTENSIONS ═══
create extension if not exists pgcrypto;

-- ═══ 2. PROFILES TABLE ═══
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ═══ 3. SUBSCRIPTIONS TABLE ═══
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text,
  user_name text,
  plan_key text not null check (plan_key in ('starter', 'growth', 'pro', 'enterprise')),
  plan_name text not null,
  amount_egp integer not null,
  payment_method text not null default 'vodafone_cash',
  payment_number text not null default '01031509889',
  payment_account_name text not null default 'محمد ابراهيم',
  status text not null default 'pending_payment' check (status in ('pending_payment', 'pending_review', 'approved', 'rejected', 'needs_contact', 'paused')),
  receipt_path text,
  receipt_uploaded_at timestamptz,
  admin_note text,
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_by_email text,
  activated_at timestamptz,
  paused_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_subscriptions_user_created
on public.subscriptions(user_id, created_at desc);

-- ═══ 4. ADMIN ROLES TABLE ═══
create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz not null default now()
);

-- ═══ 5. PLAN SETTINGS TABLE ═══
create table if not exists public.plan_settings (
  key text primary key check (key in ('starter', 'growth', 'pro', 'enterprise')),
  name text not null,
  description text,
  amount_egp integer not null,
  features jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- Insert default plans
insert into public.plan_settings (key, name, description, amount_egp, features, is_featured, is_active)
values
  ('starter', 'Starter', 'Perfect for beginners exploring AI marketing.', 199, '["1 Social Channel","AI Marketing Strategy","5 AI Videos / Month","Basic Script Writing","Comment Auto-Reply"]'::jsonb, false, true),
  ('growth', 'Growth', 'For creators serious about scaling.', 499, '["3 Social Channels","Advanced AI Strategy","20 AI Videos / Month","Hook-Optimized Scripts","Comment Auto-Reply","DM Auto-Reply","Growth Analytics"]'::jsonb, false, true),
  ('pro', 'Pro', 'Full AI power for professionals.', 899, '["Unlimited Channels","Premium AI Strategy","50 AI Videos / Month","Viral Hook Engine","Full Auto-Reply Suite","Advanced Analytics","Auto-Publish All Platforms","Priority Support"]'::jsonb, true, true),
  ('enterprise', 'Enterprise', 'Custom solutions for agencies and brands.', 1999, '["Unlimited Everything","Custom AI Training","Unlimited AI Videos","Custom Brand Voice AI","Full Automation Suite","White-Label Reports","API Access","Dedicated Account Manager"]'::jsonb, false, true)
on conflict (key) do nothing;

-- ═══ 6. ACTIVITY LOG TABLE ═══
create table if not exists public.subscription_activity_log (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  action text not null,
  previous_status text,
  new_status text,
  note text,
  actor_user_id uuid references auth.users(id) on delete set null,
  actor_email text,
  created_at timestamptz not null default now()
);

create index if not exists idx_subscription_activity_log_subscription_created
on public.subscription_activity_log(subscription_id, created_at desc);

-- ═══ 7. SUPPORT THREADS TABLE ═══
create table if not exists public.support_threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text,
  user_name text,
  locale text default 'en',
  status text default 'open',
  last_message text,
  last_message_at timestamptz,
  visible_to_user boolean default true,
  closed_by_admin boolean default false,
  requires_rating boolean default false,
  closed_at timestamptz,
  rating_stars integer,
  rating_note text,
  rated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ═══ 8. SUPPORT MESSAGES TABLE ═══
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.support_threads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'support', 'system')),
  message text,
  locale text default 'en',
  created_at timestamptz not null default now()
);

-- ═══ 9. ENABLE ROW LEVEL SECURITY ═══
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.admin_roles enable row level security;
alter table public.plan_settings enable row level security;
alter table public.subscription_activity_log enable row level security;
alter table public.support_threads enable row level security;
alter table public.support_messages enable row level security;

-- ═══ 10. ADMIN CHECK FUNCTION ═══
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_roles where user_id = auth.uid()
  );
$$;

-- ═══ 11. DROP ALL OLD POLICIES (clean slate) ═══
drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users can read own subscriptions" on public.subscriptions;
drop policy if exists "Users can insert own subscriptions" on public.subscriptions;
drop policy if exists "Users can update own subscriptions" on public.subscriptions;
drop policy if exists "Admins can read admin roles" on public.admin_roles;
drop policy if exists "Admins can manage admin roles" on public.admin_roles;
drop policy if exists "Public can read plan settings" on public.plan_settings;
drop policy if exists "Admins can manage plan settings" on public.plan_settings;
drop policy if exists "Admins can read all subscriptions" on public.subscriptions;
drop policy if exists "Admins can update all subscriptions" on public.subscriptions;
drop policy if exists "Admins can read all profiles" on public.profiles;
drop policy if exists "Admins can read all activity logs" on public.subscription_activity_log;
drop policy if exists "Admins can insert activity logs" on public.subscription_activity_log;
drop policy if exists "Admins can read all support threads" on public.support_threads;
drop policy if exists "Admins can update all support threads" on public.support_threads;
drop policy if exists "Admins can read all support messages" on public.support_messages;
drop policy if exists "Admins can insert support messages" on public.support_messages;
drop policy if exists "Users can read own threads" on public.support_threads;
drop policy if exists "Users can insert own threads" on public.support_threads;
drop policy if exists "Users can update own threads" on public.support_threads;
drop policy if exists "Users can read own messages" on public.support_messages;
drop policy if exists "Users can insert own messages" on public.support_messages;
drop policy if exists "Users can upload own payment receipts" on storage.objects;
drop policy if exists "Users can read own payment receipts" on storage.objects;
drop policy if exists "Admins can read all payment receipts" on storage.objects;

-- ═══ 12. USER POLICIES ═══

-- Profiles
create policy "Users can read own profile"
on public.profiles for select using (auth.uid() = user_id);

create policy "Users can insert own profile"
on public.profiles for insert with check (auth.uid() = user_id);

create policy "Users can update own profile"
on public.profiles for update using (auth.uid() = user_id);

-- Subscriptions
create policy "Users can read own subscriptions"
on public.subscriptions for select using (auth.uid() = user_id);

create policy "Users can insert own subscriptions"
on public.subscriptions for insert with check (auth.uid() = user_id);

create policy "Users can update own subscriptions"
on public.subscriptions for update using (auth.uid() = user_id);

-- Support threads
create policy "Users can read own threads"
on public.support_threads for select using (auth.uid() = user_id);

create policy "Users can insert own threads"
on public.support_threads for insert with check (auth.uid() = user_id);

create policy "Users can update own threads"
on public.support_threads for update using (auth.uid() = user_id);

-- Support messages
create policy "Users can read own messages"
on public.support_messages for select using (user_id = auth.uid());

create policy "Users can insert own messages"
on public.support_messages for insert with check (user_id = auth.uid());

-- Plan settings (public read)
create policy "Public can read plan settings"
on public.plan_settings for select using (true);

-- ═══ 13. ADMIN POLICIES ═══

create policy "Admins can read admin roles"
on public.admin_roles for select using (public.is_admin());

create policy "Admins can manage admin roles"
on public.admin_roles for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage plan settings"
on public.plan_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can read all subscriptions"
on public.subscriptions for select using (public.is_admin());

create policy "Admins can update all subscriptions"
on public.subscriptions for update using (public.is_admin()) with check (public.is_admin());

create policy "Admins can read all profiles"
on public.profiles for select using (public.is_admin());

create policy "Admins can read all activity logs"
on public.subscription_activity_log for select using (public.is_admin());

create policy "Admins can insert activity logs"
on public.subscription_activity_log for insert with check (public.is_admin());

create policy "Admins can read all support threads"
on public.support_threads for select using (public.is_admin());

create policy "Admins can update all support threads"
on public.support_threads for update using (public.is_admin()) with check (public.is_admin());

create policy "Admins can read all support messages"
on public.support_messages for select using (public.is_admin());

create policy "Admins can insert support messages"
on public.support_messages for insert with check (public.is_admin());

-- ═══ 14. STORAGE BUCKET ═══
insert into storage.buckets (id, name, public)
values ('payment-receipts', 'payment-receipts', false)
on conflict (id) do nothing;

create policy "Users can upload own payment receipts"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'payment-receipts'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can read own payment receipts"
on storage.objects for select to authenticated
using (
  bucket_id = 'payment-receipts'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Admins can read all payment receipts"
on storage.objects for select to authenticated
using (
  bucket_id = 'payment-receipts'
  and public.is_admin()
);


-- ══════════════════════════════════════════════════════════════
-- DONE! Now add yourself as admin by running this separately:
--
-- Step 1: Find your user UUID in Supabase Auth → Users
-- Step 2: Run this (replace with YOUR values):
--
-- insert into public.admin_roles (user_id, email) 
-- values ('YOUR-UUID-HERE', 'your@email.com');
--
-- ══════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz not null default now()
);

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

insert into public.plan_settings (key, name, description, amount_egp, features, is_featured, is_active)
values
  ('starter', 'Starter', 'Perfect for beginners exploring AI marketing.', 199, '["1 Social Channel","AI Marketing Strategy","5 AI Videos / Month","Basic Script Writing","Comment Auto-Reply"]'::jsonb, false, true),
  ('growth', 'Growth', 'For creators serious about scaling.', 499, '["3 Social Channels","Advanced AI Strategy","20 AI Videos / Month","Hook-Optimized Scripts","Comment Auto-Reply","DM Auto-Reply","Growth Analytics"]'::jsonb, false, true),
  ('pro', 'Pro', 'Full AI power for professionals.', 899, '["Unlimited Channels","Premium AI Strategy","50 AI Videos / Month","Viral Hook Engine","Full Auto-Reply Suite","Advanced Analytics","Auto-Publish All Platforms","Priority Support"]'::jsonb, true, true),
  ('enterprise', 'Enterprise', 'Custom solutions for agencies and brands.', 1999, '["Unlimited Everything","Custom AI Training","Unlimited AI Videos","Custom Brand Voice AI","Full Automation Suite","White-Label Reports","API Access","Dedicated Account Manager"]'::jsonb, false, true)
on conflict (key) do nothing;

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

alter table public.subscriptions drop constraint if exists subscriptions_status_check;
alter table public.subscriptions
  add column if not exists admin_note text,
  add column if not exists reviewed_at timestamptz,
  add column if not exists reviewed_by uuid references auth.users(id) on delete set null,
  add column if not exists reviewed_by_email text,
  add column if not exists activated_at timestamptz,
  add column if not exists paused_at timestamptz;

alter table public.subscriptions
  add constraint subscriptions_status_check
  check (status in ('pending_payment', 'pending_review', 'approved', 'rejected', 'needs_contact', 'paused'));

alter table public.admin_roles enable row level security;
alter table public.plan_settings enable row level security;
alter table public.subscription_activity_log enable row level security;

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
drop policy if exists "Admins can read all payment receipts" on storage.objects;

create policy "Admins can read admin roles"
on public.admin_roles
for select
using (public.is_admin());

create policy "Admins can manage admin roles"
on public.admin_roles
for all
using (public.is_admin())
with check (public.is_admin());

create policy "Public can read plan settings"
on public.plan_settings
for select
using (true);

create policy "Admins can manage plan settings"
on public.plan_settings
for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can read all subscriptions"
on public.subscriptions
for select
using (public.is_admin());

create policy "Admins can update all subscriptions"
on public.subscriptions
for update
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can read all profiles"
on public.profiles
for select
using (public.is_admin());

create policy "Admins can read all activity logs"
on public.subscription_activity_log
for select
using (public.is_admin());

create policy "Admins can insert activity logs"
on public.subscription_activity_log
for insert
with check (public.is_admin());

create policy "Admins can read all support threads"
on public.support_threads
for select
using (public.is_admin());

create policy "Admins can update all support threads"
on public.support_threads
for update
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can read all support messages"
on public.support_messages
for select
using (public.is_admin());

create policy "Admins can insert support messages"
on public.support_messages
for insert
with check (public.is_admin());

create policy "Admins can read all payment receipts"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'payment-receipts'
  and public.is_admin()
);

alter publication supabase_realtime add table public.subscriptions;
alter publication supabase_realtime add table public.subscription_activity_log;
alter publication supabase_realtime add table public.plan_settings;

-- After you create your admin user account, run this once with your real UUID and email:
-- insert into public.admin_roles (user_id, email) values ('YOUR_AUTH_USER_UUID', 'YOUR_EMAIL');
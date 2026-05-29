create extension if not exists pgcrypto;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text,
  user_name text,
  plan_key text not null check (plan_key in ('starter','growth','pro','enterprise')),
  plan_name text not null,
  amount_egp integer not null,
  payment_method text not null default 'vodafone_cash',
  payment_number text not null default '01031509889',
  payment_account_name text not null default 'محمد ابراهيم',
  status text not null default 'pending_payment' check (status in ('pending_payment','pending_review','approved','rejected','needs_contact','paused')),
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

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz not null default now()
);

create table if not exists public.plan_settings (
  key text primary key check (key in ('starter','growth','pro','enterprise')),
  name text not null,
  description text,
  amount_egp integer not null,
  features jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.plan_settings (key,name,description,amount_egp,features,is_featured,is_active) values
('starter','Starter','Perfect for beginners.',199,'["1 Social Channel","AI Strategy","5 Videos/Month","Basic Scripts","Comment Reply"]'::jsonb,false,true),
('growth','Growth','For serious creators.',499,'["3 Channels","Advanced AI","20 Videos/Month","Hook Scripts","Comment Reply","DM Reply","Analytics"]'::jsonb,false,true),
('pro','Pro','Full AI power.',899,'["Unlimited Channels","Premium AI","50 Videos/Month","Viral Hooks","Full Reply","Analytics","Auto-Publish","Priority Support"]'::jsonb,true,true),
('enterprise','Enterprise','Custom solutions.',1999,'["Unlimited Everything","Custom AI","Unlimited Videos","Brand Voice","Full Automation","White-Label","API","Account Manager"]'::jsonb,false,true)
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

create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.support_threads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','support','system')),
  message text,
  locale text default 'en',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.admin_roles enable row level security;
alter table public.plan_settings enable row level security;
alter table public.subscription_activity_log enable row level security;
alter table public.support_threads enable row level security;
alter table public.support_messages enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admin_roles where user_id = auth.uid()); $$;

do $$ begin
execute 'drop policy if exists "p1" on public.profiles';
execute 'drop policy if exists "p2" on public.profiles';
execute 'drop policy if exists "p3" on public.profiles';
execute 'drop policy if exists "s1" on public.subscriptions';
execute 'drop policy if exists "s2" on public.subscriptions';
execute 'drop policy if exists "s3" on public.subscriptions';
execute 'drop policy if exists "a1" on public.admin_roles';
execute 'drop policy if exists "a2" on public.admin_roles';
execute 'drop policy if exists "pl1" on public.plan_settings';
execute 'drop policy if exists "pl2" on public.plan_settings';
execute 'drop policy if exists "as1" on public.subscriptions';
execute 'drop policy if exists "as2" on public.subscriptions';
execute 'drop policy if exists "ap1" on public.profiles';
execute 'drop policy if exists "al1" on public.subscription_activity_log';
execute 'drop policy if exists "al2" on public.subscription_activity_log';
execute 'drop policy if exists "at1" on public.support_threads';
execute 'drop policy if exists "at2" on public.support_threads';
execute 'drop policy if exists "am1" on public.support_messages';
execute 'drop policy if exists "am2" on public.support_messages';
execute 'drop policy if exists "ut1" on public.support_threads';
execute 'drop policy if exists "ut2" on public.support_threads';
execute 'drop policy if exists "ut3" on public.support_threads';
execute 'drop policy if exists "um1" on public.support_messages';
execute 'drop policy if exists "um2" on public.support_messages';
end $$;

create policy "p1" on public.profiles for select using (auth.uid() = user_id);
create policy "p2" on public.profiles for insert with check (auth.uid() = user_id);
create policy "p3" on public.profiles for update using (auth.uid() = user_id);
create policy "s1" on public.subscriptions for select using (auth.uid() = user_id);
create policy "s2" on public.subscriptions for insert with check (auth.uid() = user_id);
create policy "s3" on public.subscriptions for update using (auth.uid() = user_id);
create policy "ut1" on public.support_threads for select using (auth.uid() = user_id);
create policy "ut2" on public.support_threads for insert with check (auth.uid() = user_id);
create policy "ut3" on public.support_threads for update using (auth.uid() = user_id);
create policy "um1" on public.support_messages for select using (user_id = auth.uid());
create policy "um2" on public.support_messages for insert with check (user_id = auth.uid());
create policy "pl1" on public.plan_settings for select using (true);
create policy "a1" on public.admin_roles for select using (public.is_admin());
create policy "a2" on public.admin_roles for all using (public.is_admin()) with check (public.is_admin());
create policy "pl2" on public.plan_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "as1" on public.subscriptions for select using (public.is_admin());
create policy "as2" on public.subscriptions for update using (public.is_admin()) with check (public.is_admin());
create policy "ap1" on public.profiles for select using (public.is_admin());
create policy "al1" on public.subscription_activity_log for select using (public.is_admin());
create policy "al2" on public.subscription_activity_log for insert with check (public.is_admin());
create policy "at1" on public.support_threads for select using (public.is_admin());
create policy "at2" on public.support_threads for update using (public.is_admin()) with check (public.is_admin());
create policy "am1" on public.support_messages for select using (public.is_admin());
create policy "am2" on public.support_messages for insert with check (public.is_admin());

insert into storage.buckets (id,name,public) values ('payment-receipts','payment-receipts',false) on conflict (id) do nothing;

do $$ begin
execute 'drop policy if exists "sr1" on storage.objects';
execute 'drop policy if exists "sr2" on storage.objects';
execute 'drop policy if exists "sr3" on storage.objects';
end $$;

create policy "sr1" on storage.objects for insert to authenticated
with check (bucket_id='payment-receipts' and auth.uid()::text=(storage.foldername(name))[1]);

create policy "sr2" on storage.objects for select to authenticated
using (bucket_id='payment-receipts' and auth.uid()::text=(storage.foldername(name))[1]);

create policy "sr3" on storage.objects for select to authenticated
using (bucket_id='payment-receipts' and public.is_admin());

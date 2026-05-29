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
  plan_key text not null check (plan_key in ('starter', 'growth', 'pro', 'enterprise')),
  plan_name text not null,
  amount_egp integer not null,
  payment_method text not null default 'vodafone_cash',
  payment_number text not null default '01031509889',
  payment_account_name text not null default 'محمد ابراهيم',
  status text not null default 'pending_payment' check (status in ('pending_payment', 'pending_review', 'approved', 'rejected')),
  receipt_path text,
  receipt_uploaded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_subscriptions_user_created
on public.subscriptions(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;

drop policy if exists "Users can read own subscriptions" on public.subscriptions;
drop policy if exists "Users can insert own subscriptions" on public.subscriptions;
drop policy if exists "Users can update own subscriptions" on public.subscriptions;

create policy "Users can read own profile"
on public.profiles
for select
using (auth.uid() = user_id);

create policy "Users can insert own profile"
on public.profiles
for insert
with check (auth.uid() = user_id);

create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = user_id);

create policy "Users can read own subscriptions"
on public.subscriptions
for select
using (auth.uid() = user_id);

create policy "Users can insert own subscriptions"
on public.subscriptions
for insert
with check (auth.uid() = user_id);

create policy "Users can update own subscriptions"
on public.subscriptions
for update
using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('payment-receipts', 'payment-receipts', false)
on conflict (id) do nothing;

drop policy if exists "Users can upload own payment receipts" on storage.objects;
drop policy if exists "Users can read own payment receipts" on storage.objects;

create policy "Users can upload own payment receipts"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'payment-receipts'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can read own payment receipts"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'payment-receipts'
  and auth.uid()::text = (storage.foldername(name))[1]
);
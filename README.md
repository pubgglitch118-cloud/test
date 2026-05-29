# 🎯 برومبت بدء شات جديد — مشروع Tenvora (نسخة محدثة)
## 📋 تعليمات للـ AI:
مرحباً! أنت الآن مساعدي على مشروع **Tenvora** — تطبيق ويب متكامل.
سأرسل لك أدناه **هيكل المشروع الكامل** و **محتوى كل ملف**. مهمتك:
1. ✅ **اقرأ الهيكل والملفات بعناية** لفهم بنية المشروع
2. ✅ **أعد إنشاء جميع الملفات في الـ workspace** بنفس الهيكل بالضبط
3. ✅ بعد إعادة الإنشاء، **انتظر تعليماتي للتعديلات**
4. ⚠️ **لا تعدّل أي ملف** قبل أن أطلب منك ذلك

### 🛠️ التقنيات المستخدمة:
- **Frontend**: HTML + Vanilla JS + CSS (i18n عربي/إنجليزي/صيني)
- **Backend**: Node.js + Express + PostgreSQL
- **Auth**: Supabase Auth + Google OAuth
- **Database**: Supabase (PostgreSQL + RLS)
- **Storage**: Supabase Storage (payment receipts)
- **Design**: Neon glass design system with animated background
- **Supabase JS**: Local bundle (supabase.bundle.js) — NO CDN dependency

### ⚠️ ملاحظات مهمة:
- ملف `supabase.bundle.js` هو نسخة محلية من Supabase JS SDK (200KB)
- `supabase-config.js` يستخدم `window.supabase` من الـ bundle المحلي
- كل صفحة تحمّل `supabase.bundle.js` قبل أي module script
- قاعدة البيانات يتم إعدادها عبر `SETUP_FRESH.sql`
- الأدمن يُضاف عبر `FIX_ADMIN_NOW.sql`

---

## 📁 هيكل المشروع:

```
├── FIREBASE_SETUP.md
├── FIX_ADMIN.sql
├── FIX_ADMIN_NOW.sql
├── README.md
├── SETUP_ALL.sql
├── SETUP_FRESH.sql
│   ├── index.html
│   ├── index.html
│   │   ├── index.html
│   ├── .env.example
│   ├── package.json
│   │   ├── schema.sql
│   │   │   ├── env.js
│   │   │   ├── db.js
│   │   │   ├── auth.js
│   │   │   ├── error-handler.js
│   │   │   ├── auth.js
│   │   │   ├── chat.js
│   │   ├── server.js
│   │   │   ├── cookies.js
│   │   │   ├── tokens.js
├── chat.js
│   ├── index.html
│   ├── index.html
├── database.rules.json
├── firebase-config.js
├── index.html
│   ├── index.html
├── main.html
├── main_backup.html
│   ├── index.html
├── package.json
├── page-state.js
├── portal-i18n.js
├── server.js
├── storage.rules
│   ├── index.html
│   ├── upload.html
├── supabase-admin-dashboard-setup.sql
├── supabase-app.js
├── supabase-config.js
├── supabase-subscription.js
├── supabase-support-rating.js
├── supabase-support-thread.js
├── supabase-support-threads-migration.sql
├── supabase-support.js
├── supabase.bundle.js (binary/large — skip content)
├── tenvora-main.js
├── tenvora-scroll.js
├── tenvora-ui.css
├── ui-effects.js
```

---

## 📄 محتويات الملفات:

### 📄 `FIREBASE_SETUP.md`

```markdown
# Firebase Realtime setup for Tenvora

## 1) Enable Authentication
Enable:
- Email/Password
- Google

Authorized domains:
- localhost
- your real domain later

## 2) Enable Realtime Database
Create Realtime Database, then paste `database.rules.json` rules.

## 3) Optional Storage
If you use uploads later, paste `storage.rules` into Storage Rules.

## 4) Chat path structure
- support_threads/{uid}/meta
- support_threads/{uid}/messages/{messageId}

## 5) Recommended meta fields
- userId
- userName
- userEmail
- locale
- status
- createdAt
- updatedAt
- lastMessage
- lastMessageAt

## 6) Enable App Check
Recommended for better protection.

```

---

### 📄 `FIX_ADMIN.sql`

```sql
-- ══════════════════════════════════════════════════
-- RUN THIS IN SUPABASE SQL EDITOR
-- This will show you what's in admin_roles
-- and fix the issue
-- ══════════════════════════════════════════════════

-- Step 1: See all users in auth
select id, email, created_at from auth.users order by created_at desc limit 10;

-- Step 2: See what's in admin_roles now
select * from public.admin_roles;

-- Step 3: See all subscriptions (bypassing RLS)
select id, user_id, user_email, plan_name, status, created_at from public.subscriptions order by created_at desc limit 10;

```

---

### 📄 `FIX_ADMIN_NOW.sql`

```sql
-- Run this to add BOTH users as admin (just to be safe)
-- Then the admin dashboard will show all subscriptions

delete from public.admin_roles;

insert into public.admin_roles (user_id, email) values
('9ee6c917-85c8-4cfa-a2fd-9bdbadc9cfac', 'jajsj2409@gmail.com'),
('18d92601-97d9-43ce-a31d-c63efaa86537', 'ameenmohmd99981@gmail.com')
on conflict (user_id) do nothing;

select * from public.admin_roles;

```

---

### 📄 `README.md`

> ⚠️ **ملف فارغ**

```markdown
```

---

### 📄 `SETUP_ALL.sql`

```sql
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

```

---

### 📄 `SETUP_FRESH.sql`

```sql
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

```

---

### 📄 `account/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Account — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{min-height:100vh}.page{position:relative;z-index:1;padding:14px}.wrap{width:min(960px,calc(100vw-20px));margin:0 auto}
.card{background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:20px;margin-bottom:14px}
.hdr{background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.hdr-brand{display:flex;align-items:center;gap:8px;font-weight:800}
.hdr-brand .nd{width:8px;height:8px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1)}
.chip{min-height:38px;padding:0 14px;border-radius:var(--r2);border:1px solid var(--bd);background:var(--cd);color:var(--tx);font:inherit;font-size:12px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;text-decoration:none;transition:all .3s var(--e1)}
.chip:hover{border-color:var(--bh);background:var(--gw1);transform:translateY(-1px)}
h3{font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:700;margin:0 0 8px}
.muted{color:var(--tx3);line-height:1.8;font-size:13px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.list{display:grid;gap:8px;margin-top:12px}
.list-item{padding:10px 12px;border-radius:var(--r3);border:1px solid var(--bd);background:rgba(255,255,255,.02);font-size:13px}
[data-theme=light] .list-item{background:rgba(0,0,0,.01)}
.inp{width:100%;min-height:44px;padding:0 12px;border-radius:var(--r3);border:1px solid var(--bd);background:var(--inp);color:var(--tx);font:inherit;font-size:13px;outline:none;transition:border-color .2s,box-shadow .2s}
.inp:focus{border-color:var(--n1);box-shadow:0 0 0 3px rgba(99,102,241,.06)}
label{font-weight:700;font-size:13px;display:block;margin-bottom:6px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 18px;border-radius:var(--r3);font:inherit;font-weight:700;font-size:13px;cursor:pointer;text-decoration:none;transition:all .3s var(--e1)}
.bp{border:none;background:var(--g1);color:#fff}.bp:hover{box-shadow:0 8px 24px rgba(99,102,241,.25);transform:translateY(-1px)}
.bs2{border:1px solid var(--bd);background:var(--cd);color:var(--tx)}.bs2:hover{border-color:var(--bh);background:var(--gw1)}
.msg{padding:10px 12px;border-radius:var(--r3);font-size:12px;display:none;margin-top:8px}
.msg.show{display:block}
.msg.ok{background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.12);color:var(--ck)}
.msg.err{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er)}
.note{font-size:12px;color:var(--tx3);margin-top:8px}
.field{margin-top:12px}
@media(max-width:860px){.grid2{grid-template-columns:1fr}}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>
<div class="page"><div class="wrap">
<div class="hdr"><div class="hdr-brand"><span>Tenvora</span><span class="nd"></span><span>Account</span></div>
<div style="display:flex;gap:6px;flex-wrap:wrap"><a class="chip" href="../dashboard/index.html">Dashboard</a><a class="chip" href="../contact/index.html">Support</a></div></div>

<div class="grid2">
<div class="card"><h3>Profile information</h3><div class="list"><div class="list-item" id="nameRow"></div><div class="list-item" id="usernameRow"></div><div class="list-item" id="emailRow"></div></div></div>
<div class="card"><h3>Change email</h3><div class="muted">Supabase will send a verification email.</div><div class="field"><label for="newEmail">New email</label><input id="newEmail" type="email" class="inp" placeholder="new@email.com"></div><button class="btn bp" id="changeEmailBtn" style="margin-top:14px">Send verification</button><div class="note">Open the verification link sent to the new email.</div><div class="msg" id="emailMsg"></div></div>
</div>
<div class="grid2">
<div class="card"><h3>Password security</h3><div class="muted">Send a password reset link to your email.</div><button class="btn bp" id="passwordResetBtn" style="margin-top:14px">Send password reset</button><div class="note">Open the email link, then set a new password.</div><div class="msg" id="passwordMsg"></div></div>
<div class="card"><h3>Username rules</h3><div class="muted">Your username is unique — English lowercase, numbers, underscore only.</div></div>
</div>
</div></div>

<script src="../tenvora-scroll.js"></script>
<script src="../supabase.bundle.js"></script>
<script type="module">
    import { supabase } from '../supabase-config.js';
    import { setupPageFX, goWithTransition } from '../ui-effects.js';
    import { getPortalText } from '../portal-i18n.js';
    import { getTheme, getLang, requireCompleteUser, clearLocalUser } from '../supabase-app.js';

    const body = document.body, docEl = document.documentElement;
    function applyThemeAndLang(){ const theme=getTheme(), lang=getLang(); body.classList.toggle('light', theme==='light'); docEl.lang=lang==='zh'?'zh-CN':lang; docEl.dir=lang==='ar'?'rtl':'ltr'; body.setAttribute('dir',docEl.dir); body.classList.toggle('zh', lang==='zh'); }
    function setMsg(id, type, text){ const el=document.getElementById(id); el.className=`msg ${type}`; el.textContent=text; el.classList.add('show'); }

    applyThemeAndLang();
    const t = getPortalText('account', getLang());
    document.title = t.pageTitle;

    const result = await requireCompleteUser('account/index.html');
    if (!result) throw new Error('redirecting');
    const { user, profile } = result;

    document.getElementById('nameRow').textContent = `${t.name}: ${profile.full_name}`;
    document.getElementById('usernameRow').textContent = `${t.username}: @${profile.username}`;
    document.getElementById('emailRow').textContent = `${t.email}: ${user.email || profile.email || ''}`;

    document.getElementById('changeEmailBtn').addEventListener('click', async () => {
      const newEmail = document.getElementById('newEmail').value.trim();
      if (!newEmail) { setMsg('emailMsg', 'err', 'Please enter a new email.'); return; }
      const { error } = await supabase.auth.updateUser({ email: newEmail });
      if (error) setMsg('emailMsg', 'err', error.message);
      else setMsg('emailMsg', 'ok', 'Verification email sent.');
    });

    document.getElementById('passwordResetBtn').addEventListener('click', async () => {
      const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
        redirectTo: `${window.location.origin}/auth/reset-password/index.html`
      });
      if (error) setMsg('passwordMsg', 'err', error.message);
      else setMsg('passwordMsg', 'ok', 'Password reset email sent.');
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) { clearLocalUser(); window.location.replace('../index.html?redirect=account/index.html'); }
    });
</script>
</body></html>

```

---

### 📄 `admin/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{margin:0;min-height:100vh;font-family:'Inter',sans-serif;background:var(--bg);color:var(--tx);padding:14px}
[data-lang=ar]{font-family:'Noto Sans Arabic',sans-serif}
.pg{width:min(1400px,100%);margin:0 auto;display:grid;gap:14px}
.card,.hdr,.metric{background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh)}
.hdr{padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.hdr-brand{display:inline-flex;align-items:center;gap:8px;font-weight:800}
.hdr-brand .nd{width:8px;height:8px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1)}
.hdr-act{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.chip{min-height:38px;padding:0 14px;border-radius:var(--r2);border:1px solid var(--bd);background:var(--cd);color:var(--tx);font:inherit;font-size:12px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none;transition:all .3s}
.chip:hover{border-color:var(--bh);background:var(--gw1)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:38px;padding:0 16px;border-radius:var(--r3);font:inherit;font-weight:700;font-size:12px;cursor:pointer;text-decoration:none;transition:all .3s var(--e1)}
.bp{border:none;background:var(--g1);color:#fff}.bp:hover{box-shadow:0 6px 18px rgba(99,102,241,.2)}
.bs2{border:1px solid var(--bd);background:var(--cd);color:var(--tx)}.bs2:hover{border-color:var(--bh)}
.bw{border:none;background:linear-gradient(135deg,var(--wr),#D97706);color:#fff}
.bd2{border:none;background:linear-gradient(135deg,var(--er),#B91C1C);color:#fff}
.bk{border:none;background:var(--g3);color:#fff}
.metrics{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.metric{padding:16px}.metric .label{color:var(--tx3);font-size:12px}.metric .value{font-size:1.6rem;font-weight:800;margin-top:6px;font-family:'Space Grotesk',sans-serif}
.card{padding:18px}
h3{font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:700;margin:0 0 8px}
.muted{color:var(--tx3);line-height:1.7;font-size:12px}
.toolbar{display:grid;grid-template-columns:1.4fr .7fr .7fr auto;gap:10px;align-items:center}
.inp,select,textarea{width:100%;border:1px solid var(--bd);background:var(--inp);color:var(--tx);outline:none;padding:0 12px;font:inherit;font-size:12px;border-radius:var(--r3)}
.inp,select{min-height:42px}
.inp:focus,select:focus,textarea:focus{border-color:var(--n1);box-shadow:0 0 0 2px rgba(99,102,241,.06)}
textarea{min-height:80px;padding:10px 12px;resize:vertical}
.main-grid{display:grid;grid-template-columns:380px minmax(0,1fr);gap:14px}
.subs-list{display:grid;gap:8px;max-height:700px;overflow:auto;padding-right:4px}
.sub-item{padding:14px;border:1px solid var(--bd);border-radius:var(--r4);background:rgba(255,255,255,.02);cursor:pointer;transition:.2s}
.sub-item:hover,.sub-item.active{border-color:var(--bh);box-shadow:0 8px 20px rgba(0,0,0,.08)}
.sub-email{font-weight:800;font-size:13px}
.st-badge{padding:4px 9px;border-radius:var(--rf);font-size:10px;font-weight:700}
.st-badge.pending_review,.st-badge.pending_payment{background:rgba(245,158,11,.1);color:var(--wr)}
.st-badge.approved{background:rgba(16,185,129,.1);color:var(--ck)}
.st-badge.rejected{background:rgba(239,68,68,.1);color:var(--er)}
.st-badge.needs_contact{background:rgba(139,92,246,.12);color:#C4B5FD}
.st-badge.paused{background:rgba(148,163,184,.12);color:#94A3B8}
.detail-grid{display:grid;grid-template-columns:1fr 320px;gap:14px}
.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.info-card{padding:12px;border:1px solid var(--bd);border-radius:var(--r3);background:rgba(255,255,255,.02)}
.info-card .label{color:var(--tx3);font-size:11px}.info-card .value{margin-top:4px;font-weight:700;font-size:12px;word-break:break-word}
.history-item,.log-item{padding:12px;border:1px solid var(--bd);border-radius:var(--r3);background:rgba(255,255,255,.02);margin-bottom:6px}
.receipt-box{display:grid;gap:10px}
.receipt-preview{border:1px solid var(--bd);border-radius:var(--r4);overflow:hidden;min-height:180px;background:rgba(255,255,255,.02);display:grid;place-items:center}
.receipt-preview img{max-width:100%;max-height:300px;display:block}
.receipt-ph{color:var(--tx3);padding:16px;text-align:center;line-height:1.7;font-size:12px}
.action-panel{display:grid;gap:10px;margin-top:14px}
.btn-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.plans-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.plan-card{padding:12px;border:1px solid var(--bd);border-radius:var(--r3);background:rgba(255,255,255,.02);display:grid;gap:10px}
.plan-card textarea{min-height:70px}
.log-list,.history-list{display:grid;gap:8px;max-height:300px;overflow:auto;padding-right:4px}
.support-grid{display:grid;grid-template-columns:350px minmax(0,1fr);gap:14px}
.threads-list{display:grid;gap:8px;max-height:560px;overflow:auto;padding-right:4px;margin-top:12px}
.thread-item{padding:12px;border:1px solid var(--bd);border-radius:var(--r4);background:rgba(255,255,255,.02);cursor:pointer;transition:.2s}
.thread-item:hover,.thread-item.active{border-color:var(--bh);box-shadow:0 8px 20px rgba(0,0,0,.08)}
.thread-title{font-weight:800;font-size:12px}
.thread-preview{color:var(--tx3);margin-top:6px;line-height:1.6;font-size:11px}
.chat-shell{display:grid;grid-template-rows:auto 1fr auto;gap:10px;min-height:560px}
.chat-messages{border:1px solid var(--bd);border-radius:var(--r4);background:rgba(255,255,255,.02);padding:14px;overflow:auto;display:flex;flex-direction:column;gap:10px}
.chat-row{display:flex;gap:8px;align-items:flex-end;max-width:80%}
.chat-row.user{margin-inline-start:auto;flex-direction:row-reverse}
.chat-row.system{align-self:center;justify-content:center;max-width:min(100%,600px)}
.chat-avatar{width:34px;height:34px;border-radius:var(--r2);display:grid;place-items:center;background:linear-gradient(135deg,rgba(99,102,241,.12),rgba(139,92,246,.12));border:1px solid var(--bd);flex:0 0 34px;font-size:.8rem}
.chat-bubble{background:rgba(255,255,255,.03);border:1px solid var(--bd);border-radius:var(--r3);padding:10px 12px;line-height:1.7;white-space:pre-wrap;word-break:break-word;font-size:12px}
.chat-row.user .chat-bubble{background:linear-gradient(135deg,rgba(99,102,241,.1),rgba(139,92,246,.1))}
.chat-row.system .chat-bubble{text-align:center;border-style:dashed;color:var(--tx3)}
.chat-time{display:block;margin-top:6px;font-size:10px;color:var(--tx3)}
.chat-empty{color:var(--tx3);line-height:1.7;text-align:center;padding:24px;font-size:12px}
.reply-wrap{display:grid;gap:8px}
.reply-wrap textarea{min-height:80px}
.thread-badge{font-size:10px;padding:4px 8px;border-radius:var(--rf);background:rgba(99,102,241,.06);border:1px solid rgba(99,102,241,.1);color:var(--n1)}
.msg{padding:10px 12px;border-radius:var(--r3);display:none;font-size:12px}
.msg.show{display:block}
.msg.ok{background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.12);color:var(--ck)}
.msg.err{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er)}
.modal{position:fixed;inset:0;background:rgba(7,8,13,.8);backdrop-filter:blur(10px);display:none;place-items:center;z-index:9999;padding:16px}
.modal.show{display:grid}
.modal-card{width:min(100%,1000px);max-height:88vh;overflow:auto;background:var(--sf);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:16px}
.modal-card img{width:100%;height:auto;border-radius:var(--r4)}
.modal-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}
@media(max-width:1100px){.toolbar{grid-template-columns:1fr 1fr}.main-grid,.detail-grid,.support-grid,.plans-grid{grid-template-columns:1fr}.metrics{grid-template-columns:repeat(2,1fr)}.info-grid{grid-template-columns:1fr}.btn-grid{grid-template-columns:1fr}}
@media(max-width:700px){.metrics{grid-template-columns:1fr}.toolbar{grid-template-columns:1fr}}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="pg">
<div class="hdr"><div class="hdr-brand"><span>Tenvora</span><span class="nd"></span><span id="adminBrandLabel">Admin</span></div>
<div class="hdr-act"><div class="chip" id="adminChip">Admin</div><a class="chip" href="../dashboard/index.html" id="userDashBtn">Dashboard</a><a class="chip" href="../contact/index.html" id="supportBtn">Support</a><button class="chip" id="logoutBtn">Logout</button></div></div>

<div class="metrics" id="metricsWrap">
<div class="metric"><div class="label">Pending</div><div class="value" id="metricPending">0</div></div>
<div class="metric"><div class="label">Approved</div><div class="value" id="metricApproved">0</div></div>
<div class="metric"><div class="label">Rejected</div><div class="value" id="metricRejected">0</div></div>
<div class="metric"><div class="label">Contact</div><div class="value" id="metricContact">0</div></div>
<div class="metric"><div class="label">Active</div><div class="value" id="metricActiveUsers">0</div></div>
<div class="metric"><div class="label">Rating</div><div class="value" id="metricAvgRating">0.0★</div></div>
<div class="metric"><div class="label">Ratings</div><div class="value" id="metricRatingsCount">0</div></div>
</div>

<div class="card"><div class="toolbar"><input class="inp" id="searchInput" placeholder="Search..."><select id="statusFilter"><option value="all">All</option><option value="pending_review">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="needs_contact">Contact</option><option value="paused">Paused</option></select><select id="logFilter"><option value="all">All logs</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select><button class="btn bs2" id="refreshBtn">Refresh</button></div></div>

<div class="main-grid">
<div class="card"><h3>Subscriptions</h3><div class="muted">Search clients by email.</div><div class="subs-list" id="subscriptionsList"></div></div>
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0">Details</h3><div class="st-badge" id="detailStatus">—</div></div>
<div class="msg" id="detailMsg"></div>
<div id="detailsEmpty" class="muted">Select a subscription to review.</div>
<div id="detailsWrap" style="display:none">
<div class="detail-grid">
<div><div class="info-grid"><div class="info-card"><div class="label">Name</div><div class="value" id="detailName"></div></div><div class="info-card"><div class="label">Email</div><div class="value" id="detailEmail"></div></div><div class="info-card"><div class="label">Username</div><div class="value" id="detailUsername"></div></div><div class="info-card"><div class="label">Plan</div><div class="value" id="detailPlan"></div></div><div class="info-card"><div class="label">Amount</div><div class="value" id="detailAmount"></div></div><div class="info-card"><div class="label">Created</div><div class="value" id="detailCreatedAt"></div></div><div class="info-card"><div class="label">Reviewed</div><div class="value" id="detailReviewedAt"></div></div><div class="info-card"><div class="label">Receipt at</div><div class="value" id="detailReceiptAt"></div></div></div>
<div class="action-panel"><textarea id="adminNoteInput" placeholder="Note..."></textarea><div class="btn-grid"><button class="btn bk" data-action="approved">Approve</button><button class="btn bd2" data-action="rejected">Reject</button><button class="btn bw" data-action="needs_contact">Contact</button><button class="btn bs2" data-action="paused">Pause</button><button class="btn bp" data-action="approved">Reactivate</button></div></div>
<div style="margin-top:14px"><h3>History</h3><div class="history-list" id="historyList"></div></div></div>
<div class="receipt-box"><h3>Receipt</h3><div class="receipt-preview" id="receiptPreview"><div class="receipt-ph">No receipt yet.</div></div><button class="btn bs2" id="zoomReceiptBtn" disabled>Zoom</button></div>
</div></div></div></div>

<div class="card"><div class="support-grid">
<div><h3 id="chatSectionTitle">Support inbox</h3><div class="muted" id="chatSectionDesc">View all chats.</div><div style="margin-top:10px"><select id="chatStateFilter" class="inp" style="min-height:38px;max-width:200px"><option value="all">All</option><option value="open">Open</option><option value="closed">Closed</option></select></div><div class="threads-list" id="threadsList"></div></div>
<div class="chat-shell"><div style="display:flex;justify-content:space-between;align-items:center"><div><h3 style="margin:0" id="chatDetailTitle">Chat</h3><div class="muted" id="chatDetailMeta">Select a chat.</div></div><div class="thread-badge" id="chatDetailBadge">—</div></div>
<div class="chat-messages" id="chatMessages"><div class="chat-empty">No chat selected.</div></div>
<div class="reply-wrap"><textarea id="chatReplyInput" placeholder="Reply..."></textarea><div class="btn-grid"><button class="btn bp" id="sendReplyBtn">Send</button><button class="btn bd2" id="closeChatBtn">End chat</button></div></div>
</div></div></div>

<div class="plans-grid">
<div class="card"><h3>Plan settings</h3><div class="muted">Update prices and features.</div><div class="plans-grid" style="margin-top:12px" id="plansWrap"></div></div>
<div class="card"><h3>Operations log</h3><div class="muted">Track actions.</div><div class="log-list" id="logsList" style="margin-top:12px"></div></div>
</div>
</div>

<div class="modal" id="receiptModal"><div class="modal-card"><div class="modal-top"><strong>Receipt</strong><button class="btn bs2" id="closeModalBtn">Close</button></div><img id="modalImage" alt="Receipt"></div></div>

<script src="../tenvora-scroll.js"></script>
  <script src="../supabase.bundle.js"></script>
<script type="module">
    import { supabase } from '../supabase-config.js';
    import { setupPageFX, goWithTransition } from '../ui-effects.js';
    import { getPortalText, getStatusLabel } from '../portal-i18n.js';
    import {
      getTheme,
      getLang,
      requireAdmin,
      clearLocalUser,
      formatCurrency,
      getPlanCatalog,
      updatePlanSetting,
      createReceiptSignedUrl,
      logSubscriptionAction
    } from '../supabase-app.js';

    const body = document.body;
    const docEl = document.documentElement;
    const subscriptionsList = document.getElementById('subscriptionsList');
    const logsList = document.getElementById('logsList');
    const searchInput = document.getElementById('searchInput');
    const statusFilter = document.getElementById('statusFilter');
    const logFilter = document.getElementById('logFilter');
    const detailMsg = document.getElementById('detailMsg');
    const detailsEmpty = document.getElementById('detailsEmpty');
    const detailsWrap = document.getElementById('detailsWrap');
    const historyList = document.getElementById('historyList');
    const plansWrap = document.getElementById('plansWrap');
    const threadsList = document.getElementById('threadsList');
    const chatMessages = document.getElementById('chatMessages');
    const chatReplyInput = document.getElementById('chatReplyInput');
    const sendReplyBtn = document.getElementById('sendReplyBtn');
    const chatStateFilter = document.getElementById('chatStateFilter');
    const receiptPreview = document.getElementById('receiptPreview');
    const zoomReceiptBtn = document.getElementById('zoomReceiptBtn');
    const receiptModal = document.getElementById('receiptModal');
    const modalImage = document.getElementById('modalImage');

    let adminUser = null;
    let adminProfile = null;
    let subscriptions = [];
    let filteredSubscriptions = [];
    let selectedSubscription = null;
    let logs = [];
    let planCatalog = [];
    let signedReceiptUrl = null;
    let supportThreads = [];
    let selectedThread = null;
    let supportThreadsChannel = null;
    let supportMessagesChannel = null;
    const portalT = getPortalText('admin', getLang());

    function applyThemeAndLang() {
      const theme = getTheme();
      const lang = getLang();
      body.classList.toggle('light', theme === 'light');
      docEl.lang = lang === 'zh' ? 'zh-CN' : lang;
      docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      body.setAttribute('dir', docEl.dir);
      body.classList.toggle('zh', lang === 'zh');
    }

    function showMessage(text, type = 'success') {
      detailMsg.className = `msg show ${type}`;
      detailMsg.textContent = text;
    }

    function clearMessage() {
      detailMsg.className = 'msg';
      detailMsg.textContent = '';
    }

    function formatDate(value) {
      if (!value) return '—';
      const date = new Date(value);
      return date.toLocaleString();
    }

    function statusClass(status) {
      return String(status || '').toLowerCase().replace(/[^a-z_]/g, '') || 'pending_review';
    }

    function renderMetrics() {
      document.getElementById('metricPending').textContent = subscriptions.filter(s => ['pending_review', 'pending_payment'].includes(s.status)).length;
      document.getElementById('metricApproved').textContent = subscriptions.filter(s => s.status === 'approved').length;
      document.getElementById('metricRejected').textContent = subscriptions.filter(s => s.status === 'rejected').length;
      document.getElementById('metricContact').textContent = subscriptions.filter(s => s.status === 'needs_contact').length;
      const activeUsers = new Set(subscriptions.filter(s => s.status === 'approved').map(s => s.user_id));
      document.getElementById('metricActiveUsers').textContent = activeUsers.size;
      const rated = supportThreads.filter((thread) => Number(thread.rating_stars) > 0);
      const avg = rated.length ? (rated.reduce((sum, thread) => sum + Number(thread.rating_stars || 0), 0) / rated.length) : 0;
      document.getElementById('metricAvgRating').textContent = `${avg.toFixed(1)}★`;
      document.getElementById('metricRatingsCount').textContent = rated.length;
    }

    function renderSubscriptionsList() {
      subscriptionsList.innerHTML = '';
      if (!filteredSubscriptions.length) {
        subscriptionsList.innerHTML = '<div class="muted">No subscriptions found for this filter.</div>';
        return;
      }

      filteredSubscriptions.forEach((item) => {
        const card = document.createElement('div');
        card.className = `sub-item ${selectedSubscription?.id === item.id ? 'active' : ''}`;
        card.innerHTML = `
          <div class="sub-head">
            <div class="sub-email">${item.user_email || 'No email'}</div>
            <div class="status ${statusClass(item.status)}">${getStatusLabel(getLang(), item.status)}</div>
          </div>
          <div class="muted" style="margin-top:8px">${item.plan_name} • ${formatCurrency(item.amount_egp)}</div>
          <div class="muted" style="margin-top:6px">${formatDate(item.created_at)}</div>
        `;
        card.addEventListener('click', () => selectSubscription(item.id));
        subscriptionsList.appendChild(card);
      });
    }

    function renderLogs() {
      const filter = logFilter.value;
      const list = filter === 'all' ? logs : logs.filter(item => item.new_status === filter || item.action === filter);
      logsList.innerHTML = '';
      if (!list.length) {
        logsList.innerHTML = '<div class="muted">No operations logged yet.</div>';
        return;
      }
      list.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'log-item';
        row.innerHTML = `
          <strong>${item.action}</strong>
          <div class="muted">${item.actor_email || 'Admin'} • ${formatDate(item.created_at)}</div>
          <div style="margin-top:8px">${item.previous_status || '—'} → ${item.new_status || '—'}</div>
          <div class="muted" style="margin-top:8px">${item.note || 'No note'}</div>
        `;
        logsList.appendChild(row);
      });
    }

    async function loadSubscriptions() {
      const queryBuilder = supabase
        .from('subscriptions')
        .select('*')
        .order('updated_at', { ascending: false });

      const { data, error } = await queryBuilder;
      if (error) throw error;
      subscriptions = data || [];
      renderMetrics();
      applyFilters();
    }

    async function loadLogs() {
      const { data, error } = await supabase
        .from('subscription_activity_log')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);
      if (error) throw error;
      logs = data || [];
      renderLogs();
    }

    async function loadPlanSettings() {
      planCatalog = await getPlanCatalog();
      plansWrap.innerHTML = '';
      planCatalog.forEach((plan) => {
        const card = document.createElement('div');
        card.className = 'plan-card';
        card.innerHTML = `
          <div class="row"><strong>${plan.key}</strong><span class="status ${plan.featured ? 'approved' : 'pending_payment'}">${plan.featured ? 'featured' : 'standard'}</span></div>
          <input class="input" value="${plan.name}" data-field="name" />
          <input class="input" type="number" value="${plan.amount}" data-field="amount" />
          <input class="input" value="${plan.description || ''}" data-field="description" />
          <textarea data-field="features">${(plan.features || []).join('\n')}</textarea>
          <label class="muted"><input type="checkbox" data-field="featured" ${plan.featured ? 'checked' : ''}/> Featured</label>
          <label class="muted"><input type="checkbox" data-field="active" ${plan.active !== false ? 'checked' : ''}/> Active</label>
          <button class="btn save-plan">Save ${plan.key}</button>
        `;
        card.querySelector('.save-plan').addEventListener('click', async () => {
          const payload = {
            name: card.querySelector('[data-field="name"]').value.trim(),
            amount_egp: Number(card.querySelector('[data-field="amount"]').value || 0),
            description: card.querySelector('[data-field="description"]').value.trim(),
            features: card.querySelector('[data-field="features"]').value.split('\n').map(v => v.trim()).filter(Boolean),
            is_featured: card.querySelector('[data-field="featured"]').checked,
            is_active: card.querySelector('[data-field="active"]').checked
          };
          try {
            await updatePlanSetting(plan.key, payload);
            showMessage(`Plan ${plan.key} updated successfully.`, 'success');
            await loadPlanSettings();
          } catch (error) {
            showMessage(error.message || 'Could not update plan.', 'error');
          }
        });
        plansWrap.appendChild(card);
      });
    }

    async function loadSupportThreads() {
      const { data, error } = await supabase
        .from('support_threads')
        .select('*')
        .order('updated_at', { ascending: false });
      if (error) throw error;
      supportThreads = data || [];
      renderSupportThreads();
    }

    function renderSupportThreads() {
      threadsList.innerHTML = '';
      const mode = chatStateFilter ? chatStateFilter.value : 'all';
      const visibleThreads = supportThreads.filter((thread) => {
        if (mode === 'open') return thread.status !== 'closed';
        if (mode === 'closed') return thread.status === 'closed';
        return true;
      });
      if (!visibleThreads.length) {
        threadsList.innerHTML = '<div class="muted">No support chats yet.</div>';
        return;
      }
      visibleThreads.forEach((thread) => {
        const item = document.createElement('div');
        item.className = `thread-item ${selectedThread?.id === thread.id ? 'active' : ''}`;
        item.innerHTML = `
          <div class="thread-head">
            <div class="thread-title">${thread.user_email || 'No email'}</div>
            <div class="status ${statusClass(thread.status)}">${getStatusLabel(getLang(), thread.status || 'pending_review')}</div>
          </div>
          <div class="thread-preview">${thread.last_message || 'No messages yet.'}</div>
          <div class="muted" style="margin-top:6px">${thread.rating_stars ? `Rating: ${'★'.repeat(Number(thread.rating_stars))}` : 'Not rated yet'}</div>
          <div class="muted" style="margin-top:8px">${formatDate(thread.updated_at || thread.last_message_at || thread.created_at)} • ${thread.status === 'closed' ? 'Closed for user' : 'Open for user'} • ID: ${thread.id.slice(0,8)}</div>
        `;
        item.addEventListener('click', () => selectThread(thread.id));
        threadsList.appendChild(item);
      });
    }

    async function loadThreadMessages(threadId) {
      const { data, error } = await supabase
        .from('support_messages')
        .select('*')
        .eq('thread_id', threadId)
        .order('created_at', { ascending: true });
      if (error) throw error;
      renderThreadMessages(data || []);
    }

    function renderThreadMessages(messages) {
      chatMessages.innerHTML = '';
      if (!messages.length) {
        chatMessages.innerHTML = '<div class="chat-empty">No messages inside this chat yet.</div>';
        return;
      }
      messages.forEach((message) => {
        const row = document.createElement('div');
        row.className = `chat-row ${message.role}`;
        if (message.role !== 'system') {
          const avatar = document.createElement('div');
          avatar.className = 'chat-avatar';
          avatar.textContent = message.role === 'user' ? '👤' : '🛟';
          row.appendChild(avatar);
        }
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble';
        const label = message.role === 'user' ? 'Client' : message.role === 'support' ? 'Support' : 'System';
        const content = message.role === 'system' ? (message.message || 'System message') : `<strong>${label}</strong><br>${message.message || ''}`;
        bubble.innerHTML = `${content}<span class="chat-time">${formatDate(message.created_at)}</span>`;
        row.appendChild(bubble);
        chatMessages.appendChild(row);
      });
      requestAnimationFrame(() => { chatMessages.scrollTop = chatMessages.scrollHeight; });
    }

    async function selectThread(threadId) {
      selectedThread = supportThreads.find((item) => item.id === threadId) || null;
      renderSupportThreads();
      if (!selectedThread) return;
      document.getElementById('chatDetailMeta').textContent = `${selectedThread.user_name || 'User'} • ${selectedThread.user_email || ''}`;
      document.getElementById('chatDetailBadge').textContent = selectedThread.rating_stars ? `${'★'.repeat(Number(selectedThread.rating_stars))}` : (selectedThread.plan_name || selectedThread.status || 'Chat');
      await loadThreadMessages(threadId);
      subscribeToThreadMessages(threadId);
    }

    async function sendSupportReply() {
      if (!selectedThread) {
        showMessage('Please select a support chat first.', 'error');
        return;
      }
      const message = chatReplyInput.value.trim();
      if (!message) {
        showMessage('Write a reply first.', 'error');
        return;
      }
      const nowIso = new Date().toISOString();
      const { error } = await supabase
        .from('support_messages')
        .insert({
          thread_id: selectedThread.id,
          user_id: selectedThread.user_id,
          role: 'support',
          message,
          locale: selectedThread.locale || 'en'
        });
      if (error) throw error;

      await supabase
        .from('support_threads')
        .update({
          last_message: message,
          last_message_at: nowIso,
          updated_at: nowIso,
          status: selectedThread.status || 'open'
        })
        .eq('id', selectedThread.id);

      chatReplyInput.value = '';
      await loadSupportThreads();
      await loadThreadMessages(selectedThread.id);
      showMessage('Reply sent successfully.', 'success');
    }

    function subscribeToSupportThreads() {
      if (supportThreadsChannel) supabase.removeChannel(supportThreadsChannel);
      supportThreadsChannel = supabase
        .channel('admin-support-threads')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'support_threads' }, async () => {
          try {
            await loadSupportThreads();
            if (selectedThread) {
              const latest = supportThreads.find((item) => item.id === selectedThread.id);
              if (latest) selectedThread = latest;
            }
          } catch (error) {}
        })
        .subscribe();
    }

    function subscribeToThreadMessages(threadId) {
      if (supportMessagesChannel) supabase.removeChannel(supportMessagesChannel);
      supportMessagesChannel = supabase
        .channel(`admin-thread-${threadId}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'support_messages', filter: `thread_id=eq.${threadId}` }, async () => {
          try { await loadThreadMessages(threadId); } catch (error) {}
        })
        .subscribe();
    }

    function applyFilters() {
      const search = searchInput.value.trim().toLowerCase();
      const status = statusFilter.value;
      filteredSubscriptions = subscriptions.filter((item) => {
        const matchesStatus = status === 'all' ? true : item.status === status;
        const haystack = `${item.user_email || ''} ${item.user_name || ''} ${item.plan_name || ''}`.toLowerCase();
        const matchesSearch = search ? haystack.includes(search) : true;
        return matchesStatus && matchesSearch;
      });
      renderSubscriptionsList();
      if (selectedSubscription && !filteredSubscriptions.some(item => item.id === selectedSubscription.id)) {
        selectedSubscription = null;
        renderSelectedDetails();
      }
    }

    async function renderReceipt(path) {
      signedReceiptUrl = null;
      if (!path) {
        receiptPreview.innerHTML = '<div class="receipt-placeholder">No receipt image uploaded yet.</div>';
        zoomReceiptBtn.disabled = true;
        return;
      }
      try {
        signedReceiptUrl = await createReceiptSignedUrl(path);
        receiptPreview.innerHTML = `<img src="${signedReceiptUrl}" alt="Receipt preview" />`;
        zoomReceiptBtn.disabled = false;
      } catch (error) {
        receiptPreview.innerHTML = '<div class="receipt-placeholder">Could not load the receipt image.</div>';
        zoomReceiptBtn.disabled = true;
      }
    }

    async function loadUserHistory(userId) {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      historyList.innerHTML = '';
      (data || []).forEach((row) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
          <strong>${row.plan_name} • ${formatCurrency(row.amount_egp)}</strong>
          <div class="muted">${getStatusLabel(getLang(), row.status)} • ${formatDate(row.created_at)}</div>
          <div class="muted" style="margin-top:6px">${row.admin_note || 'No note'}</div>
        `;
        historyList.appendChild(item);
      });
      if (!historyList.children.length) {
        historyList.innerHTML = '<div class="muted">No previous subscriptions for this user.</div>';
      }
    }

    async function selectSubscription(id) {
      selectedSubscription = subscriptions.find(item => item.id === id) || null;
      renderSubscriptionsList();
      await renderSelectedDetails();
    }

    async function renderSelectedDetails() {
      clearMessage();
      if (!selectedSubscription) {
        detailsEmpty.style.display = 'block';
        detailsWrap.style.display = 'none';
        document.getElementById('detailStatus').textContent = 'Not selected';
        document.getElementById('detailStatus').className = 'status pending_review';
        return;
      }
      detailsEmpty.style.display = 'none';
      detailsWrap.style.display = 'block';
      document.getElementById('detailStatus').textContent = getStatusLabel(getLang(), selectedSubscription.status);
      document.getElementById('detailStatus').className = `status ${statusClass(selectedSubscription.status)}`;
      document.getElementById('detailName').textContent = selectedSubscription.user_name || '—';
      document.getElementById('detailEmail').textContent = selectedSubscription.user_email || '—';

      const { data: profile } = await supabase
        .from('profiles')
        .select('username, full_name, email')
        .eq('user_id', selectedSubscription.user_id)
        .maybeSingle();

      document.getElementById('detailUsername').textContent = profile?.username ? `@${profile.username}` : '—';
      document.getElementById('detailPlan').textContent = selectedSubscription.plan_name || '—';
      document.getElementById('detailAmount').textContent = formatCurrency(selectedSubscription.amount_egp || 0);
      document.getElementById('detailCreatedAt').textContent = formatDate(selectedSubscription.created_at);
      document.getElementById('detailReviewedAt').textContent = formatDate(selectedSubscription.reviewed_at);
      document.getElementById('detailReceiptAt').textContent = formatDate(selectedSubscription.receipt_uploaded_at);
      document.getElementById('adminNoteInput').value = selectedSubscription.admin_note || '';
      await renderReceipt(selectedSubscription.receipt_path);
      await loadUserHistory(selectedSubscription.user_id);
    }

    async function applySubscriptionAction(newStatus) {
      if (!selectedSubscription) return;
      const note = document.getElementById('adminNoteInput').value.trim();
      const nowIso = new Date().toISOString();
      const updates = {
        status: newStatus,
        admin_note: note || null,
        reviewed_at: nowIso,
        reviewed_by: adminUser.id,
        reviewed_by_email: adminUser.email,
        updated_at: nowIso,
        activated_at: newStatus === 'approved' ? nowIso : selectedSubscription.activated_at,
        paused_at: newStatus === 'paused' ? nowIso : null
      };

      const { data, error } = await supabase
        .from('subscriptions')
        .update(updates)
        .eq('id', selectedSubscription.id)
        .select()
        .single();
      if (error) throw error;

      await logSubscriptionAction({
        subscriptionId: selectedSubscription.id,
        userId: selectedSubscription.user_id,
        action: newStatus,
        previousStatus: selectedSubscription.status,
        newStatus,
        note,
        actorUserId: adminUser.id,
        actorEmail: adminUser.email
      });

      showMessage(`Subscription updated to ${getStatusLabel(getLang(), newStatus)}.`, 'success');
      await Promise.all([loadSubscriptions(), loadLogs()]);
      selectedSubscription = data;
      await renderSelectedDetails();
    }

    async function closeChatForUser() {
      if (!selectedThread) {
        showMessage('Please select a support chat first.', 'error');
        return;
      }
      const nowIso = new Date().toISOString();
      let updateError = null;

      const fullUpdate = await supabase
        .from('support_threads')
        .update({
          status: 'closed',
          visible_to_user: true,
          closed_by_admin: true,
          requires_rating: true,
          closed_at: nowIso,
          updated_at: nowIso,
          last_message: 'Chat closed by support. Waiting for client rating.',
          last_message_at: nowIso
        })
        .eq('id', selectedThread.id);

      updateError = fullUpdate.error;

      if (updateError && /requires_rating|visible_to_user|closed_by_admin|closed_at/i.test(updateError.message || '')) {
        showMessage('Support thread rating columns are missing in Supabase. Please run: supabase-support-ratings-setup.sql', 'error');
        return;
      }

      if (updateError) throw updateError;

      if (selectedSubscription?.id) {
        await logSubscriptionAction({
          subscriptionId: selectedSubscription.id,
          userId: selectedThread.user_id,
          action: 'chat_closed',
          previousStatus: selectedThread.status || 'open',
          newStatus: 'closed',
          note: 'Chat ended by admin and waiting for client rating.',
          actorUserId: adminUser.id,
          actorEmail: adminUser.email
        }).catch(() => {});
      }

      showMessage('Chat ended for the user. A rating request will now appear for the client, while this conversation remains visible to admin.', 'success');
      await loadSupportThreads();
      await selectThread(selectedThread.id);
    }

    function bindActions() {
      searchInput.addEventListener('input', applyFilters);
      if (chatStateFilter) chatStateFilter.addEventListener('change', renderSupportThreads);
      statusFilter.addEventListener('change', applyFilters);
      logFilter.addEventListener('change', renderLogs);
      document.getElementById('refreshBtn').addEventListener('click', async () => {
        await Promise.all([loadSubscriptions(), loadLogs(), loadPlanSettings()]);
        if (selectedSubscription) await selectSubscription(selectedSubscription.id);
      });
      document.querySelectorAll('[data-action]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await applySubscriptionAction(btn.dataset.action);
          } catch (error) {
            showMessage(error.message || 'Could not update subscription.', 'error');
          }
        });
      });
      zoomReceiptBtn.addEventListener('click', () => {
        if (!signedReceiptUrl) return;
        modalImage.src = signedReceiptUrl;
        receiptModal.classList.add('show');
      });
      document.getElementById('closeModalBtn').addEventListener('click', () => receiptModal.classList.remove('show'));
      receiptModal.addEventListener('click', (e) => {
        if (e.target === receiptModal) receiptModal.classList.remove('show');
      });
      sendReplyBtn.addEventListener('click', async () => {
        try { await sendSupportReply(); } catch (error) { showMessage(error.message || 'Could not send reply.', 'error'); }
      });
      document.getElementById('closeChatBtn').addEventListener('click', async () => {
        try { await closeChatForUser(); } catch (error) { showMessage(error.message || 'Could not close chat.', 'error'); }
      });
      document.getElementById('logoutBtn').addEventListener('click', async () => {
        try { await supabase.auth.signOut(); } catch(e) {}
        clearLocalUser();
        localStorage.removeItem('tenvora_user');
        localStorage.removeItem('tenvora_remember');
        sessionStorage.clear();
        window.location.href = '../main.html?logout=1';
      });
    }

    async function subscribeRealtime() {
      supabase
        .channel('admin-subscriptions-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'subscriptions' }, async () => {
          try {
            await loadSubscriptions();
            if (selectedSubscription) await selectSubscription(selectedSubscription.id);
          } catch (error) {}
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'subscription_activity_log' }, async () => {
          try { await loadLogs(); } catch (error) {}
        })
.on('postgres_changes', { event: '*', schema: 'public', table: 'plan_settings' }, async () => {
          try { await loadPlanSettings(); } catch (error) {}
        })
        .subscribe();
      subscribeToSupportThreads();
    }

    applyThemeAndLang();
    setupPageFX();
    document.title = portalT.pageTitle;
    document.getElementById('adminBrandLabel').textContent = portalT.brand;
    document.getElementById('userDashBtn').textContent = portalT.userDash;
    document.getElementById('supportBtn').textContent = portalT.support;
    document.getElementById('logoutBtn').textContent = portalT.logout;
    try {
    document.querySelectorAll('.metric .label')[0].textContent = portalT.pending;
    document.querySelectorAll('.metric .label')[1].textContent = portalT.approved;
    document.querySelectorAll('.metric .label')[2].textContent = portalT.rejected;
    document.querySelectorAll('.metric .label')[3].textContent = portalT.needsContact;
    document.querySelectorAll('.metric .label')[4].textContent = portalT.activeUsers;
    document.querySelectorAll('#statusFilter option')[0].textContent = portalT.allStatuses;
    document.querySelectorAll('#logFilter option')[0].textContent = portalT.allLogs;
    document.querySelectorAll('#logFilter option')[1].textContent = portalT.approvedLogs;
    document.querySelectorAll('#logFilter option')[2].textContent = portalT.rejectedLogs;
    document.getElementById('refreshBtn').textContent = portalT.refresh;
    document.querySelectorAll('.section-title')[0].textContent = portalT.subs;
    document.querySelectorAll('.muted')[0].textContent = portalT.subsDesc;
    document.querySelectorAll('.section-title')[1].textContent = portalT.details;
    document.getElementById('detailsEmpty').textContent = portalT.detailsEmpty;
    document.querySelectorAll('.label')[0].textContent = portalT.fullName;
    document.querySelectorAll('.label')[1].textContent = portalT.email;
    document.querySelectorAll('.label')[2].textContent = portalT.username;
    document.querySelectorAll('.label')[3].textContent = portalT.plan;
    document.querySelectorAll('.label')[4].textContent = portalT.amount;
    document.querySelectorAll('.label')[5].textContent = portalT.createdAt;
    document.querySelectorAll('.label')[6].textContent = portalT.reviewedAt;
    document.querySelectorAll('.label')[7].textContent = portalT.receiptAt;
    document.querySelectorAll('.section-title')[2].textContent = portalT.history;
    document.querySelectorAll('.section-title')[3].textContent = portalT.receipt;
    if (document.querySelector('.receipt-placeholder')) document.querySelector('.receipt-placeholder').textContent = portalT.receiptEmpty;
    document.getElementById('zoomReceiptBtn').textContent = portalT.zoom;
    document.querySelectorAll('[data-action="approved"]')[0].textContent = portalT.approve;
    document.querySelectorAll('[data-action="rejected"]')[0].textContent = portalT.reject;
    document.querySelectorAll('[data-action="needs_contact"]')[0].textContent = portalT.needContact;
    document.querySelectorAll('[data-action="paused"]')[0].textContent = portalT.pause;
    document.querySelectorAll('[data-action="approved"]')[1].textContent = portalT.reactivate;
    document.querySelectorAll('.section-title')[4].textContent = portalT.settings;
    document.querySelectorAll('.muted')[1].textContent = portalT.settingsDesc;
    document.querySelectorAll('.section-title')[5].textContent = portalT.logs;
    document.querySelectorAll('.muted')[2].textContent = portalT.logsDesc;
    } catch(labelErr) { console.warn("Label translation skipped:", labelErr.message); }
    document.getElementById('closeModalBtn').textContent = portalT.close;
    document.getElementById('chatSectionTitle').textContent = 'Support inbox';
    document.getElementById('chatSectionDesc').textContent = 'View all support chats and reply directly to any client.';
    document.getElementById('chatDetailTitle').textContent = 'Chat details';
    document.getElementById('chatDetailMeta').textContent = 'Select a chat from the left panel.';
    document.getElementById('sendReplyBtn').textContent = 'Send reply';
    chatReplyInput.placeholder = 'Write your reply to the client...';
    const adminData = await requireAdmin('admin/index.html');
    if (!adminData) throw new Error('redirecting');
    adminUser = adminData.user;
    adminProfile = adminData.profile;
    document.getElementById('adminChip').textContent = adminProfile?.full_name || adminUser.email || 'Admin';

    bindActions();
    try {
      await loadSubscriptions();
    } catch (error) {
      showMessage(error.message || 'Could not load subscriptions.', 'error');
    }

    try {
      await loadLogs();
    } catch (error) {
      logsList.innerHTML = '<div class="muted">Logs table is not ready yet or admin policies are missing.</div>';
    }

    try {
      await loadPlanSettings();
    } catch (error) {
      plansWrap.innerHTML = '<div class="muted">Plan settings table is not ready yet.</div>';
    }

    try {
      await loadSupportThreads();
    } catch (error) {
      threadsList.innerHTML = '<div class="muted">Support chats are not available yet.</div>';
    }

    await subscribeRealtime();
  </script>
</body></html>

```

---

### 📄 `auth/reset-password/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reset Password — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../tenvora-ui.css">
<style>
body{min-height:100vh;display:grid;place-items:center;padding:20px}
.card{width:min(100%,480px);background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:24px;position:relative;z-index:1}
h2{font-family:'Space Grotesk',sans-serif;font-size:1.4rem;margin:0 0 8px}
.muted{color:var(--tx3);line-height:1.8;font-size:13px}
.field{margin-top:14px}
label{font-weight:700;font-size:13px;display:block;margin-bottom:6px}
.inp{width:100%;min-height:46px;padding:0 12px;border-radius:var(--r3);border:1px solid var(--bd);background:var(--inp);color:var(--tx);font:inherit;outline:none;transition:border-color .2s,box-shadow .2s}
.inp:focus{border-color:var(--n1);box-shadow:0 0 0 3px rgba(99,102,241,.06)}
.btn{width:100%;margin-top:16px;min-height:46px;border:none;border-radius:var(--r3);background:var(--g1);color:#fff;font:inherit;font-weight:700;cursor:pointer;transition:all .3s var(--e1)}
.btn:hover{box-shadow:0 8px 24px rgba(99,102,241,.25);transform:translateY(-1px)}
.msg{margin-top:10px;padding:10px 12px;border-radius:var(--r3);font-size:12px;display:none}
.msg.ok{display:block;background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.12);color:var(--ck)}
.msg.err{display:block;background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er)}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="card">
<h2>Set your new password</h2>
<div class="muted">Choose a strong new password.</div>
<div class="field"><label for="password">New password</label><input id="password" type="password" class="inp" placeholder="Minimum 8 characters"></div>
<button class="btn" id="saveBtn">Save new password</button>
<div class="msg" id="msg"></div>
</div>

<script src="../../tenvora-scroll.js"></script>
<script src="../../supabase.bundle.js"></script>
<script type="module">
    import { supabase } from '../../supabase-config.js';
    import { setupPageFX, goWithTransition } from '../../ui-effects.js';
    import { getPortalText } from '../../portal-i18n.js';
    import { getTheme, getLang } from '../../supabase-app.js';

    const body=document.body, docEl=document.documentElement, msg=document.getElementById('msg');
    function apply(){ const theme=getTheme(), lang=getLang(); body.classList.toggle('light', theme==='light'); docEl.lang=lang==='zh'?'zh-CN':lang; docEl.dir=lang==='ar'?'rtl':'ltr'; body.setAttribute('dir',docEl.dir); }
    function setMsg(type,text){ msg.className=`msg ${type}`; msg.textContent=text; }
    apply();
    const t = getPortalText('reset', getLang());
    document.title = t.pageTitle;
    document.querySelector('h2').textContent = t.heading;
    document.querySelector('.muted').textContent = t.sub;
    document.querySelector('label[for="password"]').textContent = t.label;
    document.getElementById('password').placeholder = t.ph;
    document.getElementById('saveBtn').textContent = t.save;

    document.getElementById('saveBtn').addEventListener('click', async()=>{
      const password=document.getElementById('password').value;
      if(password.length < 8){ setMsg('err', t.err); return; }
      const { error } = await supabase.auth.updateUser({ password });
      if(error){ setMsg('err', error.message); return; }
      setMsg('ok', t.success);
      setTimeout(()=>{ goWithTransition('../../index.html'); }, 1200);
    });
</script>
</body></html>

```

---

### 📄 `backend/.env.example`

```bash
NODE_ENV=development
PORT=3000
APP_ORIGIN=http://localhost:3000

# PostgreSQL
DATABASE_URL=postgresql://postgres:change_me@localhost:5432/tenvora

# JWT secrets - generate long random values
JWT_ACCESS_SECRET=replace_with_a_long_random_secret_at_least_32_chars
JWT_REFRESH_SECRET=replace_with_another_long_random_secret_at_least_32_chars
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=30d

# Cookies
ACCESS_COOKIE_NAME=tenvora_access
REFRESH_COOKIE_NAME=tenvora_refresh
COOKIE_SECURE=false
COOKIE_SAME_SITE=lax

# Google OAuth / GIS
GOOGLE_CLIENT_ID=723813921538-mo8fknag5hahe1vpf9bmhmjreqjbk77r.apps.googleusercontent.com
# IMPORTANT: keep this only in .env on the server, never in frontend files.
GOOGLE_CLIENT_SECRET=replace_with_your_google_client_secret_here

# Optional admin setup
ADMIN_EMAIL=tenvora@tenvora.online
```

---

### 📄 `backend/package.json`

```json
{
  "name": "tenvora-backend",
  "version": "1.0.0",
  "private": true,
  "type": "commonjs",
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js",
    "check": "node --check src/server.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cookie-parser": "^1.4.7",
    "dotenv": "^16.6.1",
    "express": "^4.21.2",
    "express-rate-limit": "^7.5.0",
    "google-auth-library": "^9.15.1",
    "helmet": "^8.1.0",
    "jsonwebtoken": "^9.0.2",
    "pg": "^8.16.0",
    "zod": "^3.25.57"
  }
}
```

---

### 📄 `backend/sql/schema.sql`

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash TEXT,
  google_sub VARCHAR(255) UNIQUE,
  provider VARCHAR(20) NOT NULL DEFAULT 'email' CHECK (provider IN ('email', 'google')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS refresh_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  user_agent TEXT,
  ip_address TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_refresh_sessions_user_id ON refresh_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_refresh_sessions_token_hash ON refresh_sessions(token_hash);

CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('system', 'user', 'support')),
  type VARCHAR(20) NOT NULL CHECK (type IN ('intro', 'text')),
  body TEXT,
  locale VARCHAR(10) DEFAULT 'en',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_user_created ON chat_messages(user_id, created_at ASC);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_users_updated_at ON users;
CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();
```

---

### 📄 `backend/src/config/env.js`

```javascript
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), 'backend/.env') });
dotenv.config();

function required(name, fallback = '') {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function asBool(value, fallback = false) {
  if (value == null) return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase());
}

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT || 3000),
  APP_ORIGIN: process.env.APP_ORIGIN || 'http://localhost:3000',
  DATABASE_URL: required('DATABASE_URL'),
  JWT_ACCESS_SECRET: required('JWT_ACCESS_SECRET'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET'),
  ACCESS_TOKEN_TTL: process.env.ACCESS_TOKEN_TTL || '15m',
  REFRESH_TOKEN_TTL: process.env.REFRESH_TOKEN_TTL || '30d',
  ACCESS_COOKIE_NAME: process.env.ACCESS_COOKIE_NAME || 'tenvora_access',
  REFRESH_COOKIE_NAME: process.env.REFRESH_COOKIE_NAME || 'tenvora_refresh',
  COOKIE_SECURE: asBool(process.env.COOKIE_SECURE, false),
  COOKIE_SAME_SITE: process.env.COOKIE_SAME_SITE || 'lax',
  GOOGLE_CLIENT_ID: required('GOOGLE_CLIENT_ID'),
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'tenvora@tenvora.online'
};

env.IS_PRODUCTION = env.NODE_ENV === 'production';

module.exports = { env };
```

---

### 📄 `backend/src/lib/db.js`

```javascript
const { Pool } = require('pg');
const { env } = require('../config/env');

const pool = new Pool({
  connectionString: env.DATABASE_URL,
  ssl: env.IS_PRODUCTION ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 5000
});

async function query(text, params = []) {
  return pool.query(text, params);
}

async function withTransaction(callback) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  query,
  withTransaction
};
```

---

### 📄 `backend/src/middleware/auth.js`

```javascript
const { env } = require('../config/env');
const { verifyAccessToken } = require('../utils/tokens');
const { query } = require('../lib/db');

async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[env.ACCESS_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const payload = verifyAccessToken(token);
    const result = await query(
      `SELECT id, name, email, provider, is_active
       FROM users
       WHERE id = $1
       LIMIT 1`,
      [payload.sub]
    );

    const user = result.rows[0];
    if (!user || !user.is_active) {
      return res.status(401).json({ error: 'Invalid session.' });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired session.' });
  }
}

module.exports = { requireAuth };
```

---

### 📄 `backend/src/middleware/error-handler.js`

```javascript
function errorHandler(error, req, res, next) {
  console.error('[ERROR]', error);
  if (res.headersSent) return next(error);
  return res.status(error.statusCode || 500).json({
    error: error.publicMessage || 'Internal server error.'
  });
}

module.exports = { errorHandler };
```

---

### 📄 `backend/src/routes/auth.js`

```javascript
const express = require('express');
const bcrypt = require('bcryptjs');
const { z } = require('zod');
const { OAuth2Client } = require('google-auth-library');
const { query, withTransaction } = require('../lib/db');
const { env } = require('../config/env');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  parseExpiresAt
} = require('../utils/tokens');
const { setAuthCookies, clearAuthCookies } = require('../utils/cookies');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(190),
  password: z.string().min(8).max(120),
  remember: z.boolean().optional().default(true)
});

const loginSchema = z.object({
  email: z.string().email().max(190),
  password: z.string().min(8).max(120),
  remember: z.boolean().optional().default(false)
});

const googleSchema = z.object({
  credential: z.string().min(20),
  remember: z.boolean().optional().default(true)
});

const resetSchema = z.object({
  email: z.string().email().max(190)
});

function sanitizeUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    provider: row.provider
  };
}

async function createSessionAndRespond({ res, user, remember, userAgent, ipAddress }) {
  const accessToken = signAccessToken(user);

  const sessionRecord = await query(
    `INSERT INTO refresh_sessions (user_id, token_hash, user_agent, ip_address, expires_at)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [user.id, 'temp', userAgent || null, ipAddress || null, new Date(Date.now() + (remember ? 30 : 7) * 24 * 60 * 60 * 1000)]
  );

  const sessionId = sessionRecord.rows[0].id;
  const refreshToken = signRefreshToken(user, sessionId);
  const refreshHash = hashToken(refreshToken);
  const refreshExpiry = parseExpiresAt(refreshToken);

  await query(
    `UPDATE refresh_sessions
     SET token_hash = $1, expires_at = $2
     WHERE id = $3`,
    [refreshHash, refreshExpiry, sessionId]
  );

  setAuthCookies(res, accessToken, refreshToken);
  return res.json({ user: sanitizeUser(user) });
}

router.get('/me', requireAuth, async (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
});

router.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body || {});
    const existing = await query(`SELECT id, provider FROM users WHERE email = $1 LIMIT 1`, [data.email.toLowerCase()]);
    if (existing.rows[0]) {
      return res.status(409).json({ error: 'Email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(data.password, 12);
    const result = await query(
      `INSERT INTO users (name, email, password_hash, provider)
       VALUES ($1, $2, $3, 'email')
       RETURNING id, name, email, provider`,
      [data.name.trim(), data.email.toLowerCase(), passwordHash]
    );

    const user = result.rows[0];
    return createSessionAndRespond({
      res,
      user,
      remember: data.remember,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip
    });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid registration data.' });
    }
    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body || {});
    const result = await query(
      `SELECT id, name, email, provider, password_hash, is_active
       FROM users
       WHERE email = $1
       LIMIT 1`,
      [data.email.toLowerCase()]
    );

    const user = result.rows[0];
    if (!user || !user.password_hash || !user.is_active) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(data.password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    return createSessionAndRespond({
      res,
      user,
      remember: data.remember,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip
    });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid login data.' });
    }
    return next(error);
  }
});

router.post('/google', async (req, res, next) => {
  try {
    const data = googleSchema.parse(req.body || {});
    const ticket = await googleClient.verifyIdToken({
      idToken: data.credential,
      audience: env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    if (!payload?.email || !payload?.sub || !payload.email_verified) {
      return res.status(401).json({ error: 'Google account verification failed.' });
    }

    const email = payload.email.toLowerCase();
    const name = payload.name || email.split('@')[0];
    const googleSub = payload.sub;

    const user = await withTransaction(async (client) => {
      const existing = await client.query(
        `SELECT id, name, email, provider, google_sub
         FROM users
         WHERE email = $1 OR google_sub = $2
         LIMIT 1`,
        [email, googleSub]
      );

      if (existing.rows[0]) {
        const updated = await client.query(
          `UPDATE users
           SET google_sub = COALESCE(google_sub, $1),
               provider = 'google',
               name = COALESCE(NULLIF(name, ''), $2)
           WHERE id = $3
           RETURNING id, name, email, provider`,
          [googleSub, name, existing.rows[0].id]
        );
        return updated.rows[0];
      }

      const inserted = await client.query(
        `INSERT INTO users (name, email, google_sub, provider)
         VALUES ($1, $2, $3, 'google')
         RETURNING id, name, email, provider`,
        [name, email, googleSub]
      );
      return inserted.rows[0];
    });

    return createSessionAndRespond({
      res,
      user,
      remember: data.remember,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip
    });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid Google login request.' });
    }
    return next(error);
  }
});

router.post('/refresh', async (req, res, next) => {
  try {
    const token = req.cookies?.[env.REFRESH_COOKIE_NAME];
    if (!token) {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Refresh token is missing.' });
    }

    const payload = verifyRefreshToken(token);
    const hashed = hashToken(token);

    const sessionResult = await query(
      `SELECT rs.id, rs.user_id, rs.expires_at, rs.revoked_at,
              u.name, u.email, u.provider, u.is_active
       FROM refresh_sessions rs
       JOIN users u ON u.id = rs.user_id
       WHERE rs.id = $1 AND rs.token_hash = $2
       LIMIT 1`,
      [payload.sid, hashed]
    );

    const session = sessionResult.rows[0];
    if (!session || session.revoked_at || !session.is_active || new Date(session.expires_at) < new Date()) {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Refresh token is invalid.' });
    }

    const user = sanitizeUser(session);
    const accessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user, session.id);

    await query(
      `UPDATE refresh_sessions
       SET token_hash = $1, expires_at = $2
       WHERE id = $3`,
      [hashToken(newRefreshToken), parseExpiresAt(newRefreshToken), session.id]
    );

    setAuthCookies(res, accessToken, newRefreshToken);
    return res.json({ user });
  } catch (error) {
    clearAuthCookies(res);
    return res.status(401).json({ error: 'Could not refresh session.' });
  }
});

router.post('/logout', async (req, res, next) => {
  try {
    const token = req.cookies?.[env.REFRESH_COOKIE_NAME];
    if (token) {
      try {
        const payload = verifyRefreshToken(token);
        await query(
          `UPDATE refresh_sessions
           SET revoked_at = NOW()
           WHERE id = $1`,
          [payload.sid]
        );
      } catch (error) {
        // ignore invalid token during logout
      }
    }

    clearAuthCookies(res);
    return res.json({ success: true });
  } catch (error) {
    return next(error);
  }
});

router.post('/reset-request', async (req, res, next) => {
  try {
    resetSchema.parse(req.body || {});
    return res.json({ success: true, message: 'If the email exists, a reset message will be sent.' });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid email.' });
    }
    return next(error);
  }
});

module.exports = router;
```

---

### 📄 `backend/src/routes/chat.js`

```javascript
const express = require('express');
const { z } = require('zod');
const { query } = require('../lib/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const messageSchema = z.object({
  text: z.string().trim().min(1).max(4000),
  locale: z.string().trim().min(2).max(10).optional().default('en')
});

function mapMessage(row) {
  return {
    id: row.id,
    role: row.role,
    type: row.type,
    text: row.body,
    locale: row.locale,
    timestamp: row.created_at
  };
}

async function ensureIntro(userId, locale = 'en') {
  const existing = await query(
    `SELECT id FROM chat_messages WHERE user_id = $1 LIMIT 1`,
    [userId]
  );

  if (!existing.rows.length) {
    await query(
      `INSERT INTO chat_messages (user_id, role, type, body, locale)
       VALUES ($1, 'system', 'intro', NULL, $2)`,
      [userId, locale]
    );
  }
}

router.use(requireAuth);

router.get('/messages', async (req, res, next) => {
  try {
    const locale = String(req.query.locale || 'en');
    await ensureIntro(req.user.id, locale);
    const result = await query(
      `SELECT id, role, type, body, locale, created_at
       FROM chat_messages
       WHERE user_id = $1
       ORDER BY created_at ASC`,
      [req.user.id]
    );

    return res.json({ messages: result.rows.map(mapMessage) });
  } catch (error) {
    return next(error);
  }
});

router.post('/messages', async (req, res, next) => {
  try {
    const data = messageSchema.parse(req.body || {});
    await ensureIntro(req.user.id, data.locale);

    const result = await query(
      `INSERT INTO chat_messages (user_id, role, type, body, locale)
       VALUES ($1, 'user', 'text', $2, $3)
       RETURNING id, role, type, body, locale, created_at`,
      [req.user.id, data.text, data.locale]
    );

    return res.status(201).json({ message: mapMessage(result.rows[0]) });
  } catch (error) {
    if (error?.issues) {
      return res.status(400).json({ error: error.issues[0]?.message || 'Invalid message.' });
    }
    return next(error);
  }
});

router.delete('/messages', async (req, res, next) => {
  try {
    await query(`DELETE FROM chat_messages WHERE user_id = $1`, [req.user.id]);
    await ensureIntro(req.user.id, 'en');
    return res.json({ success: true });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
```

---

### 📄 `backend/src/server.js`

```javascript
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const { env } = require('./config/env');
const { pool } = require('./lib/db');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const { errorHandler } = require('./middleware/error-handler');

const app = express();
const projectRoot = path.resolve(__dirname, '..', '..');

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again later.' }
});

app.get('/api/health', async (req, res, next) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok' });
  } catch (error) {
    return next(error);
  }
});

app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/chat', chatRoutes);

// Explicit frontend files only - do not expose backend source or sensitive files.
app.get(['/', '/main.html'], (req, res) => {
  res.sendFile(path.join(projectRoot, 'main.html'));
});

app.get('/index.html', (req, res) => {
  res.sendFile(path.join(projectRoot, 'index.html'));
});

app.get('/contact/index.html', (req, res) => {
  res.sendFile(path.join(projectRoot, 'contact', 'index.html'));
});

app.get('/login/index.html', (req, res) => {
  res.sendFile(path.join(projectRoot, 'login', 'index.html'));
});

app.get('/uploads/:file', (req, res) => {
  return res.status(404).send('Not found');
});

app.use((req, res) => {
  return res.status(404).json({ error: 'Not found.' });
});

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`Tenvora backend listening on http://localhost:${env.PORT}`);
});
```

---

### 📄 `backend/src/utils/cookies.js`

```javascript
const { env } = require('../config/env');

function baseCookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
    path: '/',
    maxAge
  };
}

function setAuthCookies(res, accessToken, refreshToken) {
  const accessMaxAge = 15 * 60 * 1000;
  const refreshMaxAge = 30 * 24 * 60 * 60 * 1000;
  res.cookie(env.ACCESS_COOKIE_NAME, accessToken, baseCookieOptions(accessMaxAge));
  res.cookie(env.REFRESH_COOKIE_NAME, refreshToken, baseCookieOptions(refreshMaxAge));
}

function clearAuthCookies(res) {
  const expired = { httpOnly: true, secure: env.COOKIE_SECURE, sameSite: env.COOKIE_SAME_SITE, path: '/' };
  res.clearCookie(env.ACCESS_COOKIE_NAME, expired);
  res.clearCookie(env.REFRESH_COOKIE_NAME, expired);
}

module.exports = {
  setAuthCookies,
  clearAuthCookies
};
```

---

### 📄 `backend/src/utils/tokens.js`

```javascript
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

function signAccessToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name, provider: user.provider },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.ACCESS_TOKEN_TTL }
  );
}

function signRefreshToken(user, sessionId) {
  return jwt.sign(
    { sub: user.id, sid: sessionId, email: user.email },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.REFRESH_TOKEN_TTL }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET);
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function parseExpiresAt(token) {
  const decoded = jwt.decode(token);
  if (!decoded || !decoded.exp) return null;
  return new Date(decoded.exp * 1000);
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  hashToken,
  parseExpiresAt
};
```

---

### 📄 `chat.js`

> ⚠️ **ملف فارغ**

```javascript
```

---

### 📄 `contact/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Support — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{margin:0;overflow:hidden;min-height:100vh;font-family:'Inter',sans-serif;background:var(--bg);color:var(--tx)}
.pg{width:min(900px,calc(100vw - 20px));height:calc(100vh - 20px);margin:10px auto;display:grid;grid-template-rows:auto 1fr auto;background:var(--sf);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);overflow:hidden;backdrop-filter:var(--glass);position:relative;z-index:1}
.hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-bottom:1px solid var(--bd);background:rgba(255,255,255,.02);flex-wrap:wrap}
.hd-l,.hd-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.back-btn,.gh-btn,.u-chip{min-height:38px;padding:0 12px;border-radius:var(--r2);border:1px solid var(--bd);background:var(--cd);color:var(--tx);font:inherit;font-size:12px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;text-decoration:none;transition:all .3s var(--e1)}
.back-btn:hover,.gh-btn:hover{border-color:var(--bh);background:var(--gw1)}
.brand-chip{display:flex;align-items:center;gap:6px;padding:0 12px;min-height:38px;border:1px solid var(--bd);border-radius:var(--r2);background:var(--cd);font-weight:700;font-size:13px}
.brand-chip .bd{width:7px;height:7px;border-radius:50%;background:var(--g1);box-shadow:0 0 8px var(--n1)}
.sup-meta{display:flex;align-items:center;gap:8px}
.sup-ava{width:38px;height:38px;border-radius:var(--r2);display:grid;place-items:center;background:linear-gradient(135deg,rgba(99,102,241,.15),rgba(139,92,246,.15));border:1px solid var(--bd);font-size:1rem}
.sup-name{font-weight:700;font-size:13px}
.sup-status{color:var(--tx3);font-size:12px;display:flex;align-items:center;gap:6px}
.sup-dot{width:7px;height:7px;border-radius:50%;background:var(--n4);box-shadow:0 0 0 0 rgba(16,185,129,.4);animation:sdp 1.8s infinite}
@keyframes sdp{70%{box-shadow:0 0 0 8px rgba(16,185,129,0)}100%{box-shadow:0 0 0 0 rgba(16,185,129,0)}}
.msgs{padding:14px;overflow:auto;display:flex;flex-direction:column;gap:10px;background:radial-gradient(circle at 15% 10%,rgba(99,102,241,.03),transparent 30%)}
.m-row{display:flex;align-items:flex-end;gap:8px;max-width:80%}
.m-row.user{margin-inline-start:auto;flex-direction:row-reverse}
.m-row.system{max-width:min(100%,600px);align-self:center;justify-content:center}
.m-ava{width:36px;height:36px;border-radius:var(--r2);display:grid;place-items:center;background:linear-gradient(135deg,rgba(99,102,241,.12),rgba(139,92,246,.12));border:1px solid var(--bd);flex:0 0 36px;font-size:.9rem}
.m-bub{background:rgba(255,255,255,.03);border:1px solid var(--bd);border-radius:14px;padding:10px 12px;line-height:1.7;word-break:break-word;white-space:pre-wrap;font-size:13px}
.m-row.user .m-bub{background:linear-gradient(135deg,rgba(99,102,241,.1),rgba(139,92,246,.1));border-color:rgba(99,102,241,.12)}
.m-row.system .m-bub{text-align:center;border-style:dashed;color:var(--tx3);background:rgba(255,255,255,.01)}
.m-time{display:block;margin-top:6px;font-size:10px;color:var(--tx3)}
.comp{border-top:1px solid var(--bd);padding:14px;background:rgba(255,255,255,.02)}
.comp-box{display:flex;gap:8px;align-items:end}
.comp textarea{flex:1;min-height:50px;max-height:140px;resize:vertical;border:1px solid var(--bd);border-radius:var(--r3);background:var(--inp);color:var(--tx);padding:12px;outline:none;font:inherit;font-size:13px}
.comp textarea:focus{border-color:var(--n1);box-shadow:0 0 0 3px rgba(99,102,241,.06)}
.send-btn{min-width:100px;min-height:50px;border:none;background:var(--g1);color:#fff;font-weight:700;cursor:pointer;padding:0 16px;border-radius:var(--r3);transition:all .3s var(--e1)}
.send-btn:hover{box-shadow:0 6px 18px rgba(99,102,241,.25)}
.comp-note{margin-top:8px;color:var(--tx3);font-size:11px}
.empty{margin:auto;width:min(100%,440px);text-align:center;padding:22px;border-radius:var(--r4);border:1px dashed var(--bd);background:rgba(255,255,255,.02);color:var(--tx3);line-height:1.8;font-size:13px}
.toast-w{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:50;display:grid;gap:6px;width:min(90vw,380px)}
.toast-i{padding:10px 12px;border-radius:var(--r3);border:1px solid var(--bd);background:var(--sf);color:var(--tx);box-shadow:var(--sh);font-size:12px;animation:toastIn .25s ease}
@keyframes toastIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
/* Rating */
.rating-wrap{display:none;border-top:1px solid var(--bd);padding:14px;background:rgba(255,255,255,.02)}
.rating-title{font-weight:700;margin-bottom:6px;font-size:14px}
.rating-text{color:var(--tx3);font-size:12px;margin-bottom:10px}
.stars-wrap{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.star-btn{padding:7px 14px;border-radius:var(--r2);border:1px solid var(--bd);background:transparent;color:var(--tx);cursor:pointer;font:inherit;font-size:13px;transition:all .2s}
.star-btn:hover,.star-btn.active{border-color:var(--n1);background:var(--gw1);color:var(--n1)}
.rating-note{width:100%;min-height:70px;padding:10px;border:1px solid var(--bd);border-radius:var(--r3);background:var(--inp);color:var(--tx);font:inherit;outline:none;resize:vertical;margin-bottom:8px}
.rating-submit{width:100%;min-height:42px;border:none;border-radius:var(--r3);background:var(--g1);color:#fff;font:inherit;font-weight:700;cursor:pointer}
@media(max-width:700px){.pg{width:calc(100vw - 10px);height:calc(100vh - 10px);margin:5px auto;border-radius:var(--r4)}.hd,.msgs,.comp{padding:12px}.comp-box{flex-direction:column}.send-btn{width:100%}.m-row{max-width:90%}.hd-r{width:100%}.gh-btn,.u-chip{flex:1}}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="pg">
<header class="hd">
<div class="hd-l"><button class="back-btn" id="backBtn">←</button><div class="brand-chip"><span>Tenvora</span><span class="bd"></span></div></div>
<div class="sup-meta"><div class="sup-ava">💬</div><div><div class="sup-name" id="supportTitle">Tenvora Support</div><div class="sup-status"><span class="sup-dot"></span><span id="supportStatus"></span></div></div></div>
<div class="hd-r"><div class="u-chip" id="userChip"></div><button class="gh-btn" id="logoutBtn"></button></div>
</header>
<main class="msgs" id="messages"></main>
<div class="rating-wrap" id="ratingWrap">
<div class="rating-title" id="ratingTitle">Rate the service</div>
<div class="rating-text" id="ratingText">This chat was closed by support. Please rate.</div>
<div class="stars-wrap" id="starsWrap"><button class="star-btn" data-star="1">★ 1</button><button class="star-btn" data-star="2">★ 2</button><button class="star-btn" data-star="3">★ 3</button><button class="star-btn" data-star="4">★ 4</button><button class="star-btn" data-star="5">★ 5</button></div>
<textarea class="rating-note" id="ratingNoteInput" placeholder="Optional note..."></textarea>
<button class="rating-submit" id="submitRatingBtn">Submit rating</button>
</div>
<footer class="comp">
<div class="comp-box"><textarea id="messageInput"></textarea><button class="send-btn" id="sendBtn"></button></div>
<div class="comp-note" id="composerNote"></div>
</footer>
</div>
<div class="toast-w" id="toastWrap"></div>

<script src="../tenvora-scroll.js"></script>
  <script src="../supabase.bundle.js"></script>
<script type="module">
    import { supabase } from '../supabase-config.js';
    import { setupPageFX, goWithTransition } from '../ui-effects.js';

    const STORAGE = {
      theme: 'tenvora_theme',
      lang: 'tenvora_lang',
      currentUser: 'tenvora_user',
      returnUrl: 'tenvora_return_url',
      returnScroll: 'tenvora_return_scroll',
      restoreScroll: 'tenvora_restore_scroll_main'
    };

    const i18n = {
      en: {
        title: 'Tenvora Support',
        status: 'Write your problem and wait for our reply',
        user: 'User',
        logout: 'Logout',
        new_chat: 'New chat',
        send: 'Send',
        note: 'Press Enter to send • Shift + Enter for a new line',
        placeholder: 'Write your message here…',
        empty: 'No messages yet. Your conversation will stay saved in your account.',
        intro: 'Please write your issue clearly and wait for our support team to respond. We’ll get back to you as soon as possible.',
        you: 'You',
        system: 'System',
        toast_sent: 'Message sent',
        toast_logged_out: 'Logged out',
        toast_blocked: 'Action blocked',
        no_active_chat: 'This support conversation has ended. If you still need help, please contact the admin.',
        rating_title: 'Rate the support service',
        rating_text: 'This chat has been closed by support. Please rate your experience.',
        rating_placeholder: 'Optional note about the service...',
        rating_submit: 'Submit rating',
        rating_success: 'Thank you for your rating.',
        rating_choose: 'Please choose a star rating first.'
      },
      ar: {
        title: 'دعم Tenvora',
        status: 'اكتب مشكلتك وانتظر الرد',
        user: 'المستخدم',
        logout: 'تسجيل الخروج',
        new_chat: 'محادثة جديدة',
        send: 'إرسال',
        note: 'اضغط Enter للإرسال • و Shift + Enter لسطر جديد',
        placeholder: 'اكتب رسالتك هنا…',
        empty: 'لا توجد رسائل بعد. ستبقى محادثتك محفوظة داخل حسابك.',
        intro: 'يُرجى كتابة مشكلتك بوضوح ثم انتظار رد فريق الدعم. سنقوم بالرد عليك في أقرب وقت ممكن.',
        you: 'أنت',
        system: 'النظام',
        toast_sent: 'تم إرسال الرسالة',
        toast_logged_out: 'تم تسجيل الخروج',
        toast_blocked: 'تم منع هذا الإجراء',
        no_active_chat: 'تم إنهاء هذه المحادثة. إذا كنت ما زلت تحتاج للمساعدة، يرجى التواصل مع الإدارة.',
        rating_title: 'قيّم خدمة الدعم',
        rating_text: 'تم إنهاء هذه المحادثة من قبل الدعم. يرجى تقييم تجربتك.',
        rating_placeholder: 'ملاحظة اختيارية عن الخدمة...',
        rating_submit: 'إرسال التقييم',
        rating_success: 'شكرًا على تقييمك.',
        rating_choose: 'يرجى اختيار عدد النجوم أولًا.'
      },
      zh: {
        title: 'Tenvora 支持',
        status: '请描述您的问题并等待回复',
        user: '用户',
        logout: '退出登录',
        new_chat: '新建聊天',
        send: '发送',
        note: '按 Enter 发送 • Shift + Enter 换行',
        placeholder: '请在这里输入您的消息…',
        empty: '还没有消息。您的对话会保存在账户中。',
        intro: '请清楚描述您的问题，并等待我们的支持团队回复。我们会尽快与您联系。',
        you: '你',
        system: '系统',
        toast_sent: '消息已发送',
        toast_logged_out: '已退出登录',
        toast_blocked: '此操作已被阻止',
        no_active_chat: '该支持会话已结束。如仍需帮助，请联系管理员。',
        rating_title: '评价支持服务',
        rating_text: '该聊天已被支持团队关闭，请为本次服务评分。',
        rating_placeholder: '关于服务的可选备注...',
        rating_submit: '提交评分',
        rating_success: '感谢您的评分。',
        rating_choose: '请先选择星级评分。'
      }
    };

    const $ = (s) => document.querySelector(s);
    const docEl = document.documentElement;
    const body = document.body;
    const messagesEl = $('#messages');
    const inputEl = $('#messageInput');
    let currentUser = null;
    let currentThreadId = null;
    let messagesChannel = null;
    let supportThreadChannel = null;

    function getTheme() { return localStorage.getItem(STORAGE.theme) || 'dark'; }
    function getLang() { return localStorage.getItem(STORAGE.lang) || 'en'; }
    function t(key) {
      const lang = getLang();
      return (i18n[lang] && i18n[lang][key]) || i18n.en[key] || key;
    }

    function getDisplayName(user) {
      return user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'User';
    }

    function applyThemeAndLang() {
      const theme = getTheme();
      const lang = getLang();
      body.classList.toggle('light', theme === 'light');
      docEl.lang = lang === 'zh' ? 'zh-CN' : lang;
      docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      body.setAttribute('dir', docEl.dir);
      body.classList.toggle('zh', lang === 'zh');
    }

    function getLoginUrl() {
      return `../index.html?redirect=${encodeURIComponent('contact/index.html')}`;
    }

    function goBack() {
      const returnUrl = sessionStorage.getItem(STORAGE.returnUrl);
      const returnScroll = sessionStorage.getItem(STORAGE.returnScroll);
      if (returnUrl) {
        try {
          const target = new URL(returnUrl, location.href);
          if (target.pathname.endsWith('/main.html') || target.pathname.endsWith('main.html') || target.pathname === '/' || target.pathname.endsWith('/')) {
            sessionStorage.setItem(STORAGE.restoreScroll, String(returnScroll || 0));
          }
          location.href = target.href;
          return;
        } catch (e) {}
      }
      location.href = '../main.html';
    }

    function showToast(text) {
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = text;
      $('#toastWrap').appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 200);
      }, 2000);
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
        .replace(/\n/g, '<br>');
    }

    function formatTime(value) {
      const date = new Date(value || Date.now());
      try {
        return new Intl.DateTimeFormat(docEl.lang === 'zh-CN' ? 'zh-CN' : docEl.lang, { hour: '2-digit', minute: '2-digit' }).format(date);
      } catch (e) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }

    function renderHeader() {
      $('#supportTitle').textContent = t('title');
      $('#supportStatus').textContent = t('status');
      $('#userChip').textContent = `${t('user')}: ${getDisplayName(currentUser)}`;
      $('#logoutBtn').textContent = t('logout');
      $('#sendBtn').textContent = t('send');
      document.getElementById('ratingTitle').textContent = t('rating_title');
      document.getElementById('ratingText').textContent = t('rating_text');
      document.getElementById('ratingNoteInput').placeholder = t('rating_placeholder');
      document.getElementById('submitRatingBtn').textContent = t('rating_submit');
      $('#composerNote').textContent = t('note');
      inputEl.placeholder = t('placeholder');
      localStorage.setItem(STORAGE.currentUser, JSON.stringify({
        id: currentUser.id,
        name: getDisplayName(currentUser),
        email: currentUser.email || '',
        provider: currentUser.app_metadata?.provider || 'email'
      }));
    }

    function renderMessages(messages) {
      messagesEl.innerHTML = '';
      if (!messages.length) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = t('empty');
        messagesEl.appendChild(empty);
        return;
      }

      messages.forEach((message) => {
        const row = document.createElement('div');
        row.className = `message-row ${message.role}`;

        if (message.role !== 'system') {
          const avatar = document.createElement('div');
          avatar.className = 'msg-avatar';
          avatar.textContent = message.role === 'user' ? '👤' : '💬';
          row.appendChild(avatar);
        }

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        const label = message.role === 'user' ? t('you') : t('system');
        const content = message.role === 'system' ? t('intro') : (message.message || '');
        bubble.innerHTML = `${message.role === 'system' ? '' : `<strong>${label}</strong><br>`}${escapeHtml(content)}<span class="message-time">${formatTime(message.created_at)}</span>`;
        row.appendChild(bubble);
        messagesEl.appendChild(row);
      });

      requestAnimationFrame(() => { messagesEl.scrollTop = messagesEl.scrollHeight; });
    }

    async function getOrCreateThread() {
      const { data: visibleRows, error: visibleError } = await supabase
        .from('support_threads')
        .select('*')
        .eq('user_id', currentUser.id)
        .eq('visible_to_user', true)
        .order('updated_at', { ascending: false })
        .limit(1);

      if (visibleError) throw visibleError;
      const visibleThread = visibleRows && visibleRows[0];
      if (visibleThread) {
        currentThreadId = visibleThread.id;
        return visibleThread;
      }

      const nowIso = new Date().toISOString();
      const { data: inserted, error: insertError } = await supabase
        .from('support_threads')
        .insert({
          user_id: currentUser.id,
          user_email: currentUser.email || '',
          user_name: getDisplayName(currentUser),
          locale: getLang(),
          status: 'open',
          visible_to_user: true,
          closed_by_admin: false,
          requires_rating: false,
          last_message: t('intro'),
          last_message_at: nowIso,
          updated_at: nowIso
        })
        .select()
        .single();

      if (insertError) throw insertError;
      currentThreadId = inserted.id;
      return inserted;
    }

    async function ensureIntroMessage() {
      const { data, error } = await supabase
        .from('support_messages')
        .select('id')
        .eq('thread_id', currentThreadId)
        .order('created_at', { ascending: true })
        .limit(1);

      if (error) throw error;
      if (data && data.length) return;

      await supabase.from('support_messages').insert({
        thread_id: currentThreadId,
        user_id: currentUser.id,
        role: 'system',
        message: '',
        locale: getLang()
      });
    }

    async function loadMessages() {
      const [{ data, error }, threadResult] = await Promise.all([
        supabase
          .from('support_messages')
          .select('*')
          .eq('thread_id', currentThreadId)
          .order('created_at', { ascending: true }),
        supabase
          .from('support_threads')
          .select('*')
          .eq('id', currentThreadId)
          .eq('user_id', currentUser.id)
          .maybeSingle()
      ]);

      if (error) throw error;
      renderMessages(data || []);
      if (threadResult?.data) updateClosedState(threadResult.data);
    }

    function subscribeToMessages() {
      if (messagesChannel) supabase.removeChannel(messagesChannel);
      messagesChannel = supabase
        .channel(`support-messages-${currentThreadId}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'support_messages',
            filter: `thread_id=eq.${currentThreadId}`
          },
          async () => {
            try { await loadMessages(); } catch (e) {}
          }
        )
        .subscribe();
    }

    function subscribeToThreadState() {
      if (supportThreadChannel) supabase.removeChannel(supportThreadChannel);
      if (!currentThreadId) return;
      supportThreadChannel = supabase
        .channel(`support-thread-${currentThreadId}`)
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'support_threads',
          filter: `id=eq.${currentThreadId}`
        }, async () => {
          try { await loadMessages(); } catch (e) {}
        })
        .subscribe();
    }

    async function sendMessage() {
      const text = inputEl.value.trim();
      if (!text) return;

      const { data: threadStateRows } = await supabase
        .from('support_threads')
        .select('id, visible_to_user, status')
        .eq('id', currentThreadId)
        .eq('user_id', currentUser.id)
        .limit(1);
      const threadState = threadStateRows && threadStateRows[0];
      if (!threadState) {
        showToast(t('no_active_chat'));
        return;
      }
      if (threadState.status === 'closed') {
        await loadMessages();
        showToast(t('rating_text'));
        return;
      }

      const nowIso = new Date().toISOString();
      const { error } = await supabase.from('support_messages').insert({
        thread_id: currentThreadId,
        user_id: currentUser.id,
        role: 'user',
        message: text,
        locale: getLang()
      });
      if (error) throw error;

      await supabase
        .from('support_threads')
        .update({
          last_message: text,
          last_message_at: nowIso,
          updated_at: nowIso,
          locale: getLang(),
          user_email: currentUser.email || '',
          user_name: getDisplayName(currentUser),
          status: 'open'
        })
        .eq('id', currentThreadId)
        .eq('user_id', currentUser.id);

      inputEl.value = '';
      await loadMessages();
      showToast(t('toast_sent'));
    }

    let selectedRating = 0;

    function updateRatingUI() {
      document.querySelectorAll('#starsWrap [data-star]').forEach((btn) => {
        btn.classList.toggle('stars-active', Number(btn.dataset.star) === selectedRating);
      });
    }

    async function submitRating() {
      if (!selectedRating) {
        showToast(t('rating_choose'));
        return;
      }
      const note = document.getElementById('ratingNoteInput').value.trim();
      const nowIso = new Date().toISOString();
      const { error } = await supabase
        .from('support_threads')
        .update({
          rating_stars: selectedRating,
          rating_note: note || null,
          rated_at: nowIso,
          requires_rating: false,
          visible_to_user: false,
          updated_at: nowIso
        })
        .eq('id', currentThreadId)
        .eq('user_id', currentUser.id);
      if (error) throw error;
      document.getElementById('ratingWrap').style.display = 'none';
      document.querySelector('footer.composer').style.display = 'none';
      currentThreadId = null;
      showToast(t('rating_success'));
      setTimeout(() => { goWithTransition('../main.html'); }, 700);
    }

    function updateClosedState(thread) {
      const composerFooter = document.querySelector('footer.composer');
      const ratingWrap = document.getElementById('ratingWrap');
      const closed = thread?.status === 'closed';
      const needsRating = !!thread?.requires_rating && !thread?.rated_at;
      composerFooter.style.display = (!thread || closed) ? 'none' : 'block';
      ratingWrap.style.display = needsRating ? 'block' : 'none';
      if (!thread) {
        messagesEl.innerHTML = `<div class="empty">${t('no_active_chat')}</div>`;
        return;
      }
      if (closed && !needsRating) {
        messagesEl.insertAdjacentHTML('beforeend', `<div class="empty" style="margin-top:12px">${t('no_active_chat')}</div>`);
      }
    }

    async function logout() {
      await supabase.auth.signOut();
      localStorage.removeItem(STORAGE.currentUser);
      showToast(t('toast_logged_out'));
      setTimeout(() => { location.href = getLoginUrl(); }, 250);
    }

    function initPageProtection() {
      const isEditable = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
      document.addEventListener('contextmenu', (e) => { e.preventDefault(); showToast(t('toast_blocked')); });
      document.addEventListener('copy', (e) => { if (isEditable(e.target)) return; e.preventDefault(); showToast(t('toast_blocked')); });
      document.addEventListener('cut', (e) => { if (isEditable(e.target)) return; e.preventDefault(); showToast(t('toast_blocked')); });
      document.addEventListener('selectstart', (e) => { if (isEditable(e.target)) return; e.preventDefault(); });
      document.addEventListener('keydown', (e) => {
        const key = (e.key || '').toLowerCase();
        const blocked = e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) || (e.ctrlKey && ['u', 's', 'p'].includes(key));
        if (blocked) { e.preventDefault(); e.stopPropagation(); showToast(t('toast_blocked')); }
      });
    }

    function bindEvents() {
      $('#backBtn').addEventListener('click', goBack);
      $('#logoutBtn').addEventListener('click', logout);
      document.querySelectorAll('#starsWrap [data-star]').forEach((btn) => btn.addEventListener('click', () => { selectedRating = Number(btn.dataset.star); updateRatingUI(); }));
      document.getElementById('submitRatingBtn').addEventListener('click', async () => { try { await submitRating(); } catch (e) { showToast(e.message || 'Error'); } });
      $('#sendBtn').addEventListener('click', async () => {
        try { await sendMessage(); } catch (e) { showToast(e.message || 'Error'); }
      });
      inputEl.addEventListener('keydown', async (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          try { await sendMessage(); } catch (err) { showToast(err.message || 'Error'); }
        }
      });
      window.addEventListener('keydown', (e) => { if (e.key === 'Escape') goBack(); });
    }

    async function init() {
      applyThemeAndLang();
      setupPageFX();
      initPageProtection();
      bindEvents();

      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData?.session?.user || null;
      if (!user) {
        location.replace(getLoginUrl());
        return;
      }

      currentUser = user;
      renderHeader();
      const thread = await getOrCreateThread();
      if (!thread || !currentThreadId) {
        updateClosedState(null);
        return;
      }
      await ensureIntroMessage();
      await loadMessages();
      subscribeToMessages();
      subscribeToThreadState();
    }

    supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        location.replace(getLoginUrl());
      }
    });

    init();
  </script>
</body></html>

```

---

### 📄 `dashboard/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dashboard — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{min-height:100vh}
.page{position:relative;z-index:1;padding:14px}
.wrap{width:min(1100px,calc(100vw - 20px));margin:0 auto}
.hdr{background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.hdr-brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px}
.hdr-brand .dot{width:8px;height:8px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1);animation:ndP 3s ease-in-out infinite}
@keyframes ndP{50%{transform:scale(1.3);box-shadow:0 0 14px var(--n1),0 0 30px rgba(99,102,241,.4)}}
.hdr-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.chip{min-height:38px;padding:0 14px;border-radius:var(--r2);border:1px solid var(--bd);background:var(--cd);color:var(--tx);font:inherit;font-size:12px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;text-decoration:none;transition:all .3s var(--e1)}
.chip:hover{border-color:var(--bh);background:var(--gw1);transform:translateY(-1px)}
.banner{display:none;padding:12px 16px;background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.18);border-radius:var(--r3);color:var(--wr);font-weight:700;text-align:center;font-size:13px;margin-bottom:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.card{background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:22px;transition:border-color .3s}
.card:hover{border-color:var(--bh)}
.card h3{font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:700;margin:0 0 10px;color:var(--tx)}
.muted{color:var(--tx3);line-height:1.8;font-size:13px}
.profile-list{display:grid;gap:8px;margin-top:12px}
.profile-item{padding:10px 14px;border-radius:var(--r3);border:1px solid var(--bd);background:rgba(255,255,255,.02);font-size:13px;color:var(--tx);transition:border-color .2s}
.profile-item:hover{border-color:var(--bh)}
[data-theme="light"] .profile-item{background:rgba(0,0,0,.01)}
.sub-card .big{font-family:'Space Grotesk',sans-serif;font-size:1.3rem;font-weight:800;margin:8px 0}
.sub-card.pending_review,.sub-card.pending_payment{background:linear-gradient(180deg,rgba(245,158,11,.08),var(--sf));border-color:rgba(245,158,11,.18)}
.sub-card.approved{background:linear-gradient(180deg,rgba(16,185,129,.06),var(--sf));border-color:rgba(16,185,129,.15)}
.sub-card.rejected{background:linear-gradient(180deg,rgba(239,68,68,.06),var(--sf));border-color:rgba(239,68,68,.15)}
.sub-card.needs_contact{background:linear-gradient(180deg,rgba(139,92,246,.08),var(--sf));border-color:rgba(139,92,246,.15)}
.sub-card.paused{background:linear-gradient(180deg,rgba(148,163,184,.08),var(--sf));border-color:rgba(148,163,184,.15)}
.actions-list{display:grid;gap:8px;margin-top:12px}
.action-btn{display:flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 16px;border-radius:var(--r3);font:inherit;font-weight:700;font-size:12px;cursor:pointer;text-decoration:none;transition:all .3s var(--e1);text-align:center;width:100%}
.action-btn:active{transform:scale(.97)}
.action-primary{border:none;background:var(--g1);color:#fff}
.action-primary:hover{box-shadow:0 8px 24px rgba(99,102,241,.25);transform:translateY(-1px)}
.action-secondary{border:1px solid var(--bd);background:var(--cd);color:var(--tx)}
.action-secondary:hover{border-color:var(--bh);background:var(--gw1);transform:translateY(-1px)}
.err-box{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er);padding:14px;border-radius:var(--r3);margin-bottom:14px;font-size:13px;display:none}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="page"><div class="wrap">
<div class="banner" id="pendingBanner"></div>
<div class="err-box" id="errBox"></div>
<div class="hdr">
  <div class="hdr-brand"><span>Tenvora</span><span class="dot"></span><span id="brandLabel">Dashboard</span></div>
  <div class="hdr-actions">
    <div class="chip" id="userChip">...</div>
    <a class="chip" id="accountLink" href="../account/index.html">Account</a>
    <a class="chip" id="supportLink" href="../contact/index.html">Support</a>
    <a class="chip" id="adminBtn" href="../admin/index.html" style="display:none">Admin</a>
    <button class="chip" id="logoutBtn">Logout</button>
  </div>
</div>
<div class="grid">
  <div class="card">
    <h3 id="profileTitle">Profile</h3>
    <div class="profile-list">
      <div class="profile-item" id="nameRow">Name: ...</div>
      <div class="profile-item" id="usernameRow">Username: ...</div>
      <div class="profile-item" id="emailRow">Email: ...</div>
    </div>
  </div>
  <div class="card sub-card" id="subscriptionCard">
    <h3 id="subscriptionTitle">Subscription</h3>
    <div class="big" id="subscriptionStatus">No subscription yet</div>
    <div class="muted" id="subscriptionDetails">Choose a plan from the homepage.</div>
  </div>
  <div class="card">
    <h3 id="quickTitle">Quick actions</h3>
    <div class="actions-list">
      <a class="action-btn action-primary" id="choosePlanBtn" href="../main.html#pricing">Choose a plan</a>
      <a class="action-btn action-secondary" id="openSupportBtn" href="../contact/index.html">Open support chat</a>
      <a class="action-btn action-secondary" id="manageAccountBtn" href="../account/index.html">Manage account</a>
    </div>
  </div>
</div>
</div></div>

<script src="../tenvora-scroll.js"></script>
<script src="../supabase.bundle.js"></script>
<script type="module">
import { supabase } from '../supabase-config.js';
import { setupPageFX, goWithTransition } from '../ui-effects.js';
import { getPortalText, getStatusLabel } from '../portal-i18n.js';
import {
  getTheme, getLang, getDisplayName, getSessionUser, getProfile,
  getLatestSubscription, syncLocalUser, clearLocalUser, buildLoginUrl,
  buildOnboardingUrl, formatCurrency, isAdminUser
} from '../supabase-app.js';

var $ = function(id) { return document.getElementById(id); };

function showErr(msg) {
  $('errBox').textContent = msg;
  $('errBox').style.display = 'block';
}

try {
  /* ── Theme ── */
  var theme = getTheme();
  var lang = getLang();
  var body = document.body;
  var docEl = document.documentElement;
  body.classList.toggle('light', theme === 'light');
  docEl.lang = lang === 'zh' ? 'zh-CN' : lang;
  docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (lang === 'ar') body.style.fontFamily = "'Noto Sans Arabic','Inter',sans-serif";
  else if (lang === 'zh') body.style.fontFamily = "'Noto Sans SC','Inter',sans-serif";

  setupPageFX();

  /* ── Translations ── */
  var portalT = getPortalText('dashboard', lang);
  document.title = portalT.pageTitle || 'Dashboard — Tenvora';
  $('brandLabel').textContent = portalT.brand || 'Dashboard';
  $('profileTitle').textContent = portalT.profile || 'Profile';
  $('subscriptionTitle').textContent = portalT.subscription || 'Subscription';
  $('quickTitle').textContent = portalT.quick || 'Quick actions';
  $('accountLink').textContent = portalT.account || 'Account';
  $('supportLink').textContent = portalT.support || 'Support';
  $('logoutBtn').textContent = portalT.logout || 'Logout';
  $('choosePlanBtn').textContent = portalT.choose || 'Choose a plan';
  $('openSupportBtn').textContent = portalT.support || 'Support';
  $('manageAccountBtn').textContent = portalT.manage || 'Manage account';

  /* ── Get session ── */
  var user = null;
  try {
    var sessionResult = await supabase.auth.getSession();
    user = sessionResult?.data?.session?.user || null;
    if (!user) {
      showErr('No active session. Please sign in first. (Session check returned null)');
    }
  } catch(sessionErr) {
    showErr('Session error: ' + sessionErr.message);
  }

  if (!user) {
    $('nameRow').textContent = 'Not signed in';
    $('usernameRow').textContent = '—';
    $('emailRow').textContent = '—';
    $('userChip').textContent = 'Guest';
    $('subscriptionStatus').textContent = 'Please sign in';
    $('subscriptionDetails').textContent = 'You need to sign in to see your dashboard.';
    $('choosePlanBtn').textContent = 'Sign In';
    $('choosePlanBtn').href = '../index.html?redirect=dashboard/index.html';
    throw new Error('not signed in');
  }
  
  /* Session found — show immediately */
  showErr('');
  $('errBox').style.display = 'none';
  $('userChip').textContent = user.email || 'User';
  $('emailRow').textContent = 'Email: ' + (user.email || '');

  /* ── Get profile ── */
  var profile = null;
  try {
    profile = await getProfile(user.id);
  } catch(e) {
    console.warn('Profile fetch error:', e);
  }

  if (!profile || !profile.username || !profile.full_name) {
    /* Profile incomplete — show what we have + link to onboarding */
    $('nameRow').textContent = 'Name: ' + (user.user_metadata?.full_name || user.email || '—');
    $('usernameRow').textContent = 'Username: Not set yet';
    $('emailRow').textContent = 'Email: ' + (user.email || '—');
    $('userChip').textContent = user.user_metadata?.full_name || user.email || 'User';
    $('subscriptionStatus').textContent = 'Complete your profile first';
    $('subscriptionDetails').textContent = 'You need to set up your username before subscribing.';
    $('choosePlanBtn').textContent = 'Complete Profile';
    $('choosePlanBtn').href = '../onboarding/index.html?redirect=dashboard/index.html';
    syncLocalUser(user, profile);
    throw new Error('profile incomplete');
  }

  /* ── Profile complete — fill everything ── */
  syncLocalUser(user, profile);
  $('userChip').textContent = getDisplayName(user, profile);
  $('nameRow').textContent = (portalT.name || 'Name') + ': ' + profile.full_name;
  $('usernameRow').textContent = (portalT.username || 'Username') + ': @' + profile.username;
  $('emailRow').textContent = (portalT.email || 'Email') + ': ' + (user.email || profile.email || '');

  /* ── Admin check ── */
  try {
    if (await isAdminUser(user.id)) {
      $('adminBtn').style.display = 'inline-flex';
      $('adminBtn').textContent = portalT.admin || 'Admin';
    }
  } catch(e) { console.warn('Admin check error:', e); }

  /* ── Subscription ── */
  try {
    var sub = await getLatestSubscription(user.id);
    if (sub) {
      var card = $('subscriptionCard');
      card.classList.remove('pending_review','pending_payment','approved','rejected','needs_contact','paused');
      card.classList.add(sub.status);
      $('subscriptionStatus').textContent = getStatusLabel(lang, sub.status);
      $('subscriptionDetails').textContent = sub.plan_name + ' • ' + formatCurrency(sub.amount_egp) + (sub.admin_note ? ' • ' + sub.admin_note : '');

      if (sub.status === 'pending_review' || sub.status === 'pending_payment') {
        $('pendingBanner').textContent = portalT.pending || 'Your payment is being reviewed.';
        $('pendingBanner').style.display = 'block';
      }
    } else {
      $('subscriptionStatus').textContent = portalT.noSub || 'No subscription yet';
      $('subscriptionDetails').textContent = portalT.noSubHint || 'Choose a plan to get started.';
    }
  } catch(e) {
    console.warn('Subscription fetch error:', e);
    $('subscriptionStatus').textContent = 'Could not load';
    $('subscriptionDetails').textContent = e.message || 'Error loading subscription.';
  }

  /* ── Logout ── */
  $('logoutBtn').addEventListener('click', async function() {
    try { await supabase.auth.signOut(); } catch(e) {}
    clearLocalUser();
    localStorage.removeItem('tenvora_user');
    localStorage.removeItem('tenvora_remember');
    localStorage.removeItem('tenvora_remembered_email');
    sessionStorage.clear();
    window.location.href = '../main.html?logout=1';
  });

} catch(e) {
  if (e.message !== 'not signed in' && e.message !== 'profile incomplete') {
    console.error('Dashboard error:', e);
    showErr('Error: ' + e.message);
  }

  /* Logout always works */
  $('logoutBtn').addEventListener('click', function() {
    localStorage.removeItem('tenvora_user');
    localStorage.removeItem('tenvora_remember');
    localStorage.removeItem('tenvora_remembered_email');
    sessionStorage.clear();
    window.location.href = '../main.html?logout=1';
  });
}
</script>
</body>
</html>

```

---

### 📄 `database.rules.json`

```json
{
  "rules": {
    "support_threads": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid",
        "messages": {
          ".indexOn": ["createdAt"]
        }
      }
    }
  }
}

```

---

### 📄 `firebase-config.js`

```javascript
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence
} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAdqzCsH0CRXpx7BNTfjMW1D9-iZdNYTX0',
  authDomain: 'tenvora888.firebaseapp.com',
  projectId: 'tenvora888',
  storageBucket: 'tenvora888.firebasestorage.app',
  messagingSenderId: '433699699231',
  appId: '1:433699699231:web:7910c39251621f2c23b32a'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({ prompt: 'select_account' });

export {
  app,
  auth,
  db,
  googleProvider,
  browserLocalPersistence,
  browserSessionPersistence,
  firebaseConfig
};

```

---

### 📄 `index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sign In — Tenvora</title>
<script src="https://accounts.google.com/gsi/client" async defer></script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="tenvora-ui.css">
<style>
/* ═══ AUTH PAGE ═══ */
.auth{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;position:relative;z-index:1}
.auth-card{width:min(100%,440px);background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);padding:36px 32px;position:relative;overflow:hidden;box-shadow:var(--sh)}
.auth-card::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:conic-gradient(from 0deg,transparent,rgba(99,102,241,.03),transparent 30%);animation:authSpin 20s linear infinite;pointer-events:none}
@keyframes authSpin{to{transform:rotate(360deg)}}
.auth-brand{text-align:center;margin-bottom:8px}
.auth-brand-name{font-family:'Space Grotesk',sans-serif;font-size:32px;font-weight:700;letter-spacing:-1px;display:inline-flex;align-items:center;gap:3px}
.auth-brand-text{background:linear-gradient(135deg,var(--wt),var(--tx2));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.mascot{text-align:center;margin:16px 0 10px}
.mascot-emoji{font-size:52px;display:inline-block;animation:mascotW 3s ease-in-out infinite;cursor:pointer;user-select:none}
@keyframes mascotW{0%,100%{transform:rotate(0) translateY(0)}15%{transform:rotate(-15deg) translateY(-3px)}30%{transform:rotate(10deg)}45%{transform:rotate(-8deg) translateY(-2px)}60%{transform:rotate(5deg)}}
.mascot-speech{font-size:12px;color:var(--tx3);text-align:center;min-height:18px;font-style:italic}
.mascot-speech b{color:var(--n1);font-weight:600;font-style:normal}
.auth-head{text-align:center;margin-bottom:24px;position:relative}
.auth-title{font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:700;margin-bottom:6px;letter-spacing:-.5px}
.auth-sub{font-size:13px;color:var(--tx3);line-height:1.5}
.google-btn{width:100%;padding:13px 18px;border-radius:var(--r3);background:#fff;color:#333;border:1px solid var(--bd);font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:all .35s var(--e1);margin-bottom:6px;font-family:inherit}
[data-theme=light] .google-btn{background:#fff;border-color:rgba(0,0,0,.1)}
.google-btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.08)}
.google-btn svg{width:18px;height:18px;flex-shrink:0}
.google-hint{font-size:10px;color:var(--txf);text-align:center;font-style:italic;margin-bottom:4px}
.divider{display:flex;align-items:center;gap:12px;margin:20px 0;color:var(--txf);font-size:11px;font-weight:500}
.divider::before,.divider::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bd),transparent)}
.field{margin-bottom:14px;position:relative}
.field-label{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--tx2);margin-bottom:6px}
.field-label .li{font-size:12px}
.field-error{font-size:11px;color:var(--er);margin-top:4px;display:flex;align-items:center;gap:4px;height:0;overflow:hidden;transition:height .2s}
.field-error.show{height:auto}
.pass-wrap{position:relative}
.pass-tog{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;font-size:14px;cursor:pointer;opacity:.5;transition:opacity .2s;padding:2px;color:var(--tx)}
[data-lang=ar] .pass-tog{right:auto;left:12px}
.pass-tog:hover{opacity:1}
.pass-str{display:flex;gap:3px;margin-top:6px;height:3px}
.pass-str-bar{flex:1;height:100%;border-radius:2px;background:var(--bd);transition:background .3s}
.pass-str-bar.weak{background:#EF4444}.pass-str-bar.med{background:#F59E0B}.pass-str-bar.strong{background:#10B981}
.pass-str-text{font-size:10px;margin-top:3px;min-height:14px}
.pass-str-text.weak{color:#EF4444}.pass-str-text.med{color:#F59E0B}.pass-str-text.strong{color:#10B981}
.extras{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;font-size:12px}
.remember{display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--tx3);user-select:none}
.remember:hover{color:var(--tx)}
.cbox{width:16px;height:16px;border-radius:5px;border:1.5px solid var(--bd);background:var(--inp);display:flex;align-items:center;justify-content:center;transition:all .3s var(--e3);flex-shrink:0}
.cbox.on{background:var(--g1);border-color:transparent}
.cbox .ck{color:#fff;font-size:10px;opacity:0;transform:scale(0);transition:all .2s var(--e3)}
.cbox.on .ck{opacity:1;transform:scale(1)}
.forgot{color:var(--n1);text-decoration:none;font-weight:500;font-size:12px;cursor:pointer;background:none;border:none;font-family:inherit;transition:opacity .2s}
.forgot:hover{opacity:.7}
.submit-btn{width:100%;padding:14px;border-radius:var(--r3);background:var(--g1);border:none;color:#fff;font-size:14px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:all .4s var(--e1);font-family:inherit;position:relative;overflow:hidden}
.submit-btn:hover{transform:translateY(-2px);box-shadow:0 12px 36px rgba(99,102,241,.3)}
.submit-btn span,.submit-btn svg{position:relative;z-index:1}
.submit-btn .spinner{width:18px;height:18px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite;display:none;position:relative;z-index:1}
.submit-btn.loading .spinner{display:block}
.submit-btn.loading .btn-text,.submit-btn.loading .btn-arrow{display:none}
.submit-btn.success{background:linear-gradient(135deg,#10B981,#059669)!important}
@keyframes spin{to{transform:rotate(360deg)}}
.switch-area{text-align:center;margin-top:20px;font-size:13px;color:var(--tx3)}
.switch-link{color:var(--n1);font-weight:600;text-decoration:none;cursor:pointer;background:none;border:none;font-family:inherit;font-size:13px}
.switch-link:hover{text-decoration:underline}
.terms{text-align:center;font-size:10px;color:var(--txf);margin-top:16px;line-height:1.6}
.terms a{color:var(--n1);text-decoration:none}
.footer-note{text-align:center;margin-top:14px;padding-top:14px;border-top:1px solid var(--bd)}
.footer-note span{font-size:10px;color:var(--txf)}
/* Panels */
.panel{transition:all .4s var(--e1)}
.panel-hidden{opacity:0;transform:translateX(20px);pointer-events:none;position:absolute;width:calc(100% - 64px)}
[data-lang=ar] .panel-hidden{transform:translateX(-20px)}
.panel-visible{opacity:1;transform:none;pointer-events:all;position:relative}
/* Welcome banner */
.welcome{background:linear-gradient(135deg,rgba(99,102,241,.06),rgba(139,92,246,.06));border:1px solid rgba(99,102,241,.15);border-radius:var(--r3);padding:18px;margin-bottom:16px;text-align:center;display:none}
.welcome.show{display:block}
.welcome-name{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:700;margin-bottom:4px}
.welcome-email{font-size:12px;color:var(--tx3);margin-bottom:12px}
.welcome-btns{display:flex;gap:8px;justify-content:center}
/* Back */
.back{position:fixed;top:20px;left:20px;z-index:100;display:flex;align-items:center;gap:6px;color:var(--tx3);text-decoration:none;font-size:13px;font-weight:500;padding:8px 14px;border-radius:var(--r2);background:var(--cd);border:1px solid var(--bd);backdrop-filter:blur(10px);transition:all .3s var(--e1);cursor:pointer}
.back:hover{color:var(--n1);border-color:var(--bh)}
[data-lang=ar] .back{left:auto;right:20px}
.back svg{width:14px;height:14px}
/* Theme/Lang controls */
.top-ctrl{position:fixed;top:20px;right:20px;z-index:100;display:flex;align-items:center;gap:6px}
[data-lang=ar] .top-ctrl{right:auto;left:20px}
.t-btn{width:36px;height:36px;border-radius:var(--r2);border:1px solid var(--bd);background:var(--cd);color:var(--tx);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;transition:all .3s var(--e1);backdrop-filter:blur(8px)}
.t-btn:hover{border-color:var(--bh);background:var(--gw1)}
.lang-dd{position:relative}
.lang-menu{position:absolute;top:calc(100% + 5px);right:0;background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r2);padding:4px;min-width:120px;opacity:0;visibility:hidden;transform:translateY(-4px);transition:all .25s var(--e3);z-index:200;transform-origin:top right}
[data-lang=ar] .lang-menu{right:auto;left:0;transform-origin:top left}
.lang-menu.active{opacity:1;visibility:visible;transform:none}
.lang-item{display:flex;align-items:center;gap:5px;padding:6px 8px;border-radius:6px;font-size:11px;font-weight:500;color:var(--tx2);border:none;background:none;width:100%;text-align:left;cursor:pointer;transition:all .2s}
[data-lang=ar] .lang-item{text-align:right}
.lang-item:hover,.lang-item.active{background:var(--gw1);color:var(--n1)}
@media(max-width:768px){
  .auth-card{padding:28px 20px;border-radius:var(--r4)}
  .auth-brand-name{font-size:26px}
  .mascot-emoji{font-size:42px}
  .auth-title{font-size:19px}
  .back{top:12px;left:12px;padding:6px 10px;font-size:12px}
  [data-lang=ar] .back{left:auto;right:12px}
  .top-ctrl{top:12px;right:12px}
  [data-lang=ar] .top-ctrl{right:auto;left:12px}
}
@media(max-width:400px){.extras{flex-direction:column;gap:10px;align-items:flex-start}}
</style>
</head>
<body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<a href="main.html" class="back" id="backHome" onclick="goBack(event)">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
<span data-i18n="back_home">Back</span>
</a>

<div class="top-ctrl">
<button class="t-btn" onclick="toggleTheme()" title="Theme"><span id="themeIcon">🌙</span></button>
<div class="lang-dd">
<button class="t-btn" onclick="toggleLangDropdown()" title="Language"><span id="langFlag">🇺🇸</span></button>
<div class="lang-menu" id="langDropdown">
<button class="lang-item active" onclick="setLang('en')">🇺🇸 English</button>
<button class="lang-item" onclick="setLang('ar')">🇪🇬 العربية</button>
<button class="lang-item" onclick="setLang('zh')">🇨🇳 中文</button>
</div>
</div>
</div>

<div class="auth">
<div class="auth-card">
<div class="auth-brand"><div class="auth-brand-name"><span class="auth-brand-text">Tenvora</span><span class="nd"></span></div></div>

<div class="mascot"><div class="mascot-emoji" id="mascot" onclick="pokeMascot()">🚀</div><div class="mascot-speech" id="mascotSpeech">Ready to <b>conquer</b> social media? 🎯</div></div>

<div class="welcome" id="welcomeBanner"><div class="welcome-name" id="welcomeName">Welcome back!</div><div class="welcome-email" id="welcomeEmail"></div><div class="welcome-btns"><a href="#" class="btn bp bsm" onclick="continueToApp(event)" data-i18n="continue_dashboard">Continue →</a><button class="btn bg bsm" onclick="signOut()" data-i18n="sign_out">Sign Out</button></div></div>

<div id="loginPanel" class="panel panel-visible">
<div class="auth-head"><h1 class="auth-title" data-i18n="login_title">Welcome Back! 👋</h1><p class="auth-sub" data-i18n="login_subtitle">Sign in to your account</p></div>
<p class="google-hint" data-i18n="google_fun">⚡ One click, zero hassle</p>
<button class="google-btn" id="googleSignInBtn" onclick="handleGoogleSignIn()">
<svg viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
<span data-i18n="google_btn">Continue with Google</span>
</button>
<div class="divider"><span>✦</span><span data-i18n="divider_text">or use email</span><span>✦</span></div>
<div class="field"><label class="field-label"><span class="li">📧</span><span data-i18n="label_email">Email</span></label><input type="email" class="inp" id="emailInput" placeholder="hello@example.com" autocomplete="email"><div class="field-error" id="emailError">⚠️ <span data-i18n="err_email">Invalid email</span></div></div>
<div class="field"><label class="field-label"><span class="li">🔒</span><span data-i18n="label_password">Password</span></label><div class="pass-wrap"><input type="password" class="inp" id="passwordInput" placeholder="••••••••" autocomplete="current-password" style="padding-right:40px"><button class="pass-tog" id="passToggle" onclick="togglePassword()" type="button">👁️</button></div><div class="field-error" id="passError">⚠️ <span data-i18n="err_password">Min 6 characters</span></div><div class="pass-str" id="passStrength"><div class="pass-str-bar" id="str1"></div><div class="pass-str-bar" id="str2"></div><div class="pass-str-bar" id="str3"></div><div class="pass-str-bar" id="str4"></div></div><div class="pass-str-text" id="strText"></div></div>
<div class="extras"><div class="remember" onclick="toggleRemember()"><div class="cbox" id="rememberCheck"><span class="ck">✓</span></div><span data-i18n="remember_me">Remember me</span></div><button class="forgot" onclick="showPanel('reset')" data-i18n="forgot_password">Forgot?</button></div>
<button class="submit-btn" id="submitBtn" onclick="handleEmailSignIn()"><div class="spinner"></div><span class="btn-text" data-i18n="sign_in_btn">Sign In</span><svg class="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></button>
<div class="switch-area"><span data-i18n="no_account">No account?</span> <button class="switch-link" onclick="showPanel('signup')" data-i18n="sign_up_link">Create one 🎉</button></div>
</div>

<div id="signupPanel" class="panel panel-hidden">
<div class="auth-head"><h1 class="auth-title" data-i18n="signup_title">Join the Party! 🎊</h1><p class="auth-sub" data-i18n="signup_subtitle">Create your account</p></div>
<div class="field"><label class="field-label"><span class="li">👤</span><span data-i18n="label_name">Full Name</span></label><input type="text" class="inp" id="nameInput" placeholder="Your name" autocomplete="name"><div class="field-error" id="nameError">⚠️ <span data-i18n="err_name">Enter your name</span></div></div>
<div class="field"><label class="field-label"><span class="li">📧</span><span data-i18n="label_email">Email</span></label><input type="email" class="inp" id="signupEmailInput" placeholder="hello@example.com" autocomplete="email"><div class="field-error" id="signupEmailError">⚠️ <span data-i18n="err_email">Invalid email</span></div></div>
<div class="field"><label class="field-label"><span class="li">🔒</span><span data-i18n="label_password">Password</span></label><div class="pass-wrap"><input type="password" class="inp" id="signupPassInput" placeholder="Make it strong! 💪" autocomplete="new-password" style="padding-right:40px"><button class="pass-tog" onclick="togglePasswordField('signupPassInput',this)" type="button">👁️</button></div><div class="pass-str" id="signupPassStrength"><div class="pass-str-bar" id="su_str1"></div><div class="pass-str-bar" id="su_str2"></div><div class="pass-str-bar" id="su_str3"></div><div class="pass-str-bar" id="su_str4"></div></div><div class="pass-str-text" id="suStrText"></div></div>
<button class="submit-btn" id="signupBtn" onclick="handleSignUp()"><div class="spinner"></div><span class="btn-text" data-i18n="create_account_btn">Create Account 🚀</span><svg class="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></button>
<div class="switch-area"><span data-i18n="have_account">Have an account?</span> <button class="switch-link" onclick="showPanel('login')" data-i18n="sign_in_link">Sign in 👈</button></div>
</div>

<div id="resetPanel" class="panel panel-hidden">
<div class="auth-head"><h1 class="auth-title" data-i18n="reset_title">Forgot? 🤔</h1><p class="auth-sub" data-i18n="reset_subtitle">We'll send a reset link</p></div>
<div class="field"><label class="field-label"><span class="li">📧</span><span data-i18n="label_email">Email</span></label><input type="email" class="inp" id="resetEmailInput" placeholder="hello@example.com" autocomplete="email"><div class="field-error" id="resetEmailError">⚠️ <span data-i18n="err_email">Invalid email</span></div></div>
<button class="submit-btn" id="resetBtn" onclick="handleReset()"><div class="spinner"></div><span class="btn-text" data-i18n="send_reset_btn">Send Reset Link ✨</span><svg class="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></button>
<div class="switch-area"><span data-i18n="remembered">Remembered!</span> <button class="switch-link" onclick="showPanel('login')" data-i18n="back_to_login">Back to sign in 😅</button></div>
</div>

<div class="terms" data-i18n="terms_html">By continuing, you agree to Tenvora's <a href="#">Terms</a> and <a href="#">Privacy</a>. 🛡️</div>
<div class="footer-note"><span>Tenvora • Egypt 🇪🇬</span></div>
</div>
</div>

<script src="tenvora-scroll.js"></script>
<script>
var T={en:{back_home:"Back",mascot_default:'Ready to <b>conquer</b> social media? 🎯',login_title:"Welcome Back! 👋",login_subtitle:"Sign in to your account",google_fun:"⚡ One click, zero hassle",google_btn:"Continue with Google",divider_text:"or use email",label_email:"Email",label_password:"Password",label_name:"Full Name",err_email:"Invalid email",err_password:"Min 8 characters",err_name:"Enter your name",remember_me:"Remember me",forgot_password:"Forgot?",sign_in_btn:"Sign In",no_account:"No account?",sign_up_link:"Create one 🎉",signup_title:"Join Us! 🎊",signup_subtitle:"Create your account",create_account_btn:"Create Account 🚀",have_account:"Have an account?",sign_in_link:"Sign in 👈",reset_title:"Forgot? 🤔",reset_subtitle:"We'll send a reset link",send_reset_btn:"Send Reset Link ✨",remembered:"Remembered!",back_to_login:"Back to sign in 😅",terms_html:'By continuing, you agree to <a href="#">Terms</a> & <a href="#">Privacy</a>. 🛡️',continue_dashboard:"Continue →",sign_out:"Sign Out",toast_login_ok:"🎉 Welcome back!",toast_signup_ok:"🎊 Account created!",toast_reset_ok:"📧 Reset link sent!",toast_fill:"⚠️ Fill all fields",toast_invalid_email:"📧 Invalid email",toast_signout:"👋 Signed out!",mascot_poke1:"Hey! 😂",mascot_poke2:"I'm a professional rocket! 🚀",mascot_poke3:"Okay, I'll help! 😤",mascot_password:"Not looking! 🙈",mascot_google:"Smart choice! 🧠",str_weak:"Weak 🐱",str_medium:"Getting there 💪",str_strong:"Strong! 😭",str_very_strong:"Fort Knox! 🏰",welcome_back_title:"Already signed in! 🎉"},ar:{back_home:"رجوع",mascot_default:'مستعد <b>تسيطر</b> على السوشيال؟ 🎯',login_title:"مرحبًا بعودتك! 👋",login_subtitle:"سجل دخولك",google_fun:"⚡ نقرة واحدة",google_btn:"تسجيل بـ Google",divider_text:"أو بالبريد",label_email:"البريد",label_password:"كلمة المرور",label_name:"الاسم",err_email:"بريد غير صحيح",err_password:"8 أحرف على الأقل",err_name:"أدخل اسمك",remember_me:"تذكرني",forgot_password:"نسيت؟",sign_in_btn:"تسجيل الدخول",no_account:"ما عندك حساب؟",sign_up_link:"أنشئ حساب 🎉",signup_title:"انضم! 🎊",signup_subtitle:"أنشئ حسابك",create_account_btn:"إنشاء الحساب 🚀",have_account:"عندك حساب؟",sign_in_link:"سجل دخول 👈",reset_title:"نسيت؟ 🤔",reset_subtitle:"هنبعتلك رابط",send_reset_btn:"إرسال الرابط ✨",remembered:"فاكر!",back_to_login:"رجوع 😅",terms_html:'بالمتابعة توافق على <a href="#">الشروط</a> و<a href="#">الخصوصية</a> 🛡️',continue_dashboard:"متابعة →",sign_out:"خروج",toast_login_ok:"🎉 مرحبًا!",toast_signup_ok:"🎊 تم الإنشاء!",toast_reset_ok:"📧 تم الإرسال!",toast_fill:"⚠️ املأ الحقول",toast_invalid_email:"📧 بريد غير صحيح",toast_signout:"👋 تم الخروج!",mascot_poke1:"هيه! 😂",mascot_poke2:"أنا صاروخ محترف! 🚀",mascot_poke3:"طب هساعدك! 😤",mascot_password:"مش بابص! 🙈",mascot_google:"اختيار ذكي! 🧠",str_weak:"ضعيفة 🐱",str_medium:"كويسة 💪",str_strong:"قوية! 😭",str_very_strong:"مستوى عالي! 🏰",welcome_back_title:"مسجل دخول! 🎉"},zh:{back_home:"返回",mascot_default:'准备<b>征服</b>社交媒体？🎯',login_title:"欢迎回来！👋",login_subtitle:"登录账号",google_fun:"⚡ 一键登录",google_btn:"Google登录",divider_text:"或用邮箱",label_email:"邮箱",label_password:"密码",label_name:"姓名",err_email:"邮箱无效",err_password:"至少8个字符",err_name:"输入姓名",remember_me:"记住我",forgot_password:"忘了？",sign_in_btn:"登录",no_account:"没有账号？",sign_up_link:"创建 🎉",signup_title:"加入！🎊",signup_subtitle:"创建账号",create_account_btn:"创建 🚀",have_account:"有账号？",sign_in_link:"登录 👈",reset_title:"忘了？🤔",reset_subtitle:"发送重置链接",send_reset_btn:"发送 ✨",remembered:"想起来了！",back_to_login:"返回 😅",terms_html:'继续即同意<a href="#">条款</a>和<a href="#">隐私</a> 🛡️',continue_dashboard:"继续 →",sign_out:"退出",toast_login_ok:"🎉 欢迎！",toast_signup_ok:"🎊 已创建！",toast_reset_ok:"📧 已发送！",toast_fill:"⚠️ 填写所有",toast_invalid_email:"📧 邮箱无效",toast_signout:"👋 已退出！",mascot_poke1:"嘿！😂",mascot_poke2:"专业火箭！🚀",mascot_poke3:"好吧帮你！😤",mascot_password:"没看！🙈",mascot_google:"聪明！🧠",str_weak:"弱 🐱",str_medium:"加油 💪",str_strong:"强！😭",str_very_strong:"堡垒！🏰",welcome_back_title:"已登录！🎉"}};
var currentLang='en',currentTheme='dark',pokeCount=0,rememberChecked=false;
(function(){var s=localStorage.getItem('tenvora_theme');if(s){currentTheme=s;document.documentElement.setAttribute('data-theme',s);document.getElementById('themeIcon').textContent=s==='dark'?'🌙':'☀️';}var l=localStorage.getItem('tenvora_lang');if(l)setLang(l);})();
function goBack(e){if(e)e.preventDefault();var r=sessionStorage.getItem('tenvora_return_url');if(r){try{var t=new URL(r,location.href);if(t.pathname.endsWith('main.html'))sessionStorage.setItem('tenvora_restore_scroll_main',sessionStorage.getItem('tenvora_return_scroll')||'0');location.href=t.href;return}catch(e){}}location.href='main.html'}
function getRedirectTarget(){return new URLSearchParams(location.search).get('redirect')||'main.html'}
function continueToApp(e){if(e)e.preventDefault();smartRedirect()}
var API_BASE='/api';
function setClientUser(u){if(!u)return;localStorage.setItem('tenvora_user',JSON.stringify({id:u.id,name:u.name,email:u.email,provider:u.provider||'email'}));if(rememberChecked)localStorage.setItem('tenvora_remember','true');else localStorage.removeItem('tenvora_remember')}
function clearClientUser(){localStorage.removeItem('tenvora_user');localStorage.removeItem('tenvora_remember')}
function toggleTheme(){currentTheme=currentTheme==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',currentTheme);document.getElementById('themeIcon').textContent=currentTheme==='dark'?'🌙':'☀️';localStorage.setItem('tenvora_theme',currentTheme)}
function toggleLangDropdown(){document.getElementById('langDropdown').classList.toggle('active')}
document.addEventListener('click',function(e){if(!e.target.closest('.lang-dd'))document.getElementById('langDropdown').classList.remove('active')});
function setLang(l){currentLang=l;document.documentElement.setAttribute('data-lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';if(l==='ar')document.body.style.fontFamily="'Noto Sans Arabic','Inter',sans-serif";else if(l==='zh')document.body.style.fontFamily="'Noto Sans SC','Inter',sans-serif";else document.body.style.fontFamily="'Inter',sans-serif";var f={en:'🇺🇸',ar:'🇪🇬',zh:'🇨🇳'};document.getElementById('langFlag').textContent=f[l];document.querySelectorAll('.lang-item').forEach(function(o){o.classList.remove('active')});var a=document.querySelector(".lang-item[onclick=\"setLang('"+l+"')\"]");if(a)a.classList.add('active');var t=T[l];document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.dataset.i18n;if(t[k]){if(k.indexOf('_html')>-1)el.innerHTML=t[k];else el.textContent=t[k]}});document.getElementById('mascotSpeech').innerHTML=t.mascot_default;document.getElementById('langDropdown').classList.remove('active');localStorage.setItem('tenvora_lang',l)}
function showPanel(n){['loginPanel','signupPanel','resetPanel'].forEach(function(id){var el=document.getElementById(id);el.classList.remove('panel-visible');el.classList.add('panel-hidden')});var tgt=document.getElementById(n+'Panel');setTimeout(function(){tgt.classList.remove('panel-hidden');tgt.classList.add('panel-visible')},80);var t=T[currentLang],ms=document.getElementById('mascotSpeech');if(n==='signup')ms.innerHTML='🎊 '+t.signup_subtitle;else if(n==='reset')ms.innerHTML='🔑 '+t.reset_subtitle;else ms.innerHTML=t.mascot_default}
function pokeMascot(){pokeCount++;var t=T[currentLang],msgs=[t.mascot_poke1,t.mascot_poke2,t.mascot_poke3];var emojis=['🚀','😂','😤','🤯','🎉','🤪','🦄'];document.getElementById('mascotSpeech').textContent=msgs[(pokeCount-1)%msgs.length];document.getElementById('mascot').textContent=emojis[pokeCount%emojis.length]}
document.getElementById('emailInput').addEventListener('focus',function(){document.getElementById('mascotSpeech').textContent='Typing... ⌨️'});
document.getElementById('passwordInput').addEventListener('focus',function(){document.getElementById('mascot').textContent='🙈';document.getElementById('mascotSpeech').textContent=T[currentLang].mascot_password});
document.getElementById('passwordInput').addEventListener('blur',function(){document.getElementById('mascot').textContent='🚀'});
function togglePassword(){var i=document.getElementById('passwordInput'),b=document.getElementById('passToggle');if(i.type==='password'){i.type='text';b.textContent='🙈'}else{i.type='password';b.textContent='👁️'}}
function togglePasswordField(id,btn){var i=document.getElementById(id);if(i.type==='password'){i.type='text';btn.textContent='🙈'}else{i.type='password';btn.textContent='👁️'}}
document.getElementById('passwordInput').addEventListener('input',function(e){checkStrength(e.target.value,'passStrength','strText',['str1','str2','str3','str4'])});
document.getElementById('signupPassInput').addEventListener('input',function(e){checkStrength(e.target.value,'signupPassStrength','suStrText',['su_str1','su_str2','su_str3','su_str4'])});
function checkStrength(v,cid,tid,bids){var c=document.getElementById(cid),t=document.getElementById(tid),bs=bids.map(function(id){return document.getElementById(id)});var tr=T[currentLang];if(!v){t.textContent='';t.className='pass-str-text';bs.forEach(function(b){b.className='pass-str-bar'});return}var s=0;if(v.length>=6)s++;if(v.length>=10)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/[0-9]/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;bs.forEach(function(b){b.className='pass-str-bar'});t.className='pass-str-text';if(s<=1){bs[0].classList.add('weak');t.classList.add('weak');t.textContent=tr.str_weak}else if(s<=2){bs[0].classList.add('med');bs[1].classList.add('med');t.classList.add('med');t.textContent=tr.str_medium}else if(s<=3){bs[0].classList.add('strong');bs[1].classList.add('strong');bs[2].classList.add('strong');t.classList.add('strong');t.textContent=tr.str_strong}else{bs.forEach(function(b){b.classList.add('strong')});t.classList.add('strong');t.textContent=tr.str_very_strong}}
function toggleRemember(){rememberChecked=!rememberChecked;document.getElementById('rememberCheck').classList.toggle('on',rememberChecked)}
function isValidEmail(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}
function showError(iid,eid){document.getElementById(iid).style.borderColor='var(--er)';document.getElementById(eid).classList.add('show');setTimeout(function(){document.getElementById(iid).style.borderColor='';document.getElementById(eid).classList.remove('show')},3500)}
function showToast(msg,type){var existing=document.querySelectorAll('.toast');existing.forEach(function(e){e.remove()});var t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(function(){t.style.opacity='0';t.style.transform='translateY(-12px)';setTimeout(function(){t.remove()},300)},3500)}
function smartRedirect(){var target=getRedirectTarget();location.href=target}
function handleGoogleSignIn(){document.getElementById('mascot').textContent='🧠';document.getElementById('mascotSpeech').textContent=T[currentLang].mascot_google}
function handleEmailSignIn(){var email=document.getElementById('emailInput').value.trim(),pw=document.getElementById('passwordInput').value,t=T[currentLang],btn=document.getElementById('submitBtn');if(!email||!pw){showToast(t.toast_fill);return}if(!isValidEmail(email)){showError('emailInput','emailError');showToast(t.toast_invalid_email);return}if(pw.length<8){showError('passwordInput','passError');return}btn.classList.add('loading')}
function handleSignUp(){var name=document.getElementById('nameInput').value.trim(),email=document.getElementById('signupEmailInput').value.trim(),pw=document.getElementById('signupPassInput').value,t=T[currentLang],btn=document.getElementById('signupBtn');if(!name){showError('nameInput','nameError');return}if(!email||!isValidEmail(email)){showError('signupEmailInput','signupEmailError');showToast(t.toast_invalid_email);return}if(pw.length<8){showToast(t.toast_fill);return}btn.classList.add('loading')}
function handleReset(){var email=document.getElementById('resetEmailInput').value.trim(),t=T[currentLang],btn=document.getElementById('resetBtn');if(!email||!isValidEmail(email)){showError('resetEmailInput','resetEmailError');showToast(t.toast_invalid_email);return}btn.classList.add('loading')}
function signOut(){}
function checkExistingSession(){return}
document.addEventListener('keydown',function(e){if(e.key==='Enter'){var lp=document.getElementById('loginPanel'),sp=document.getElementById('signupPanel'),rp=document.getElementById('resetPanel');if(lp.classList.contains('panel-visible')&&lp.style.display!=='none')handleEmailSignIn();else if(sp.classList.contains('panel-visible'))handleSignUp();else if(rp.classList.contains('panel-visible'))handleReset()}if(e.key==='Escape')goBack()});
(function(){var rem=localStorage.getItem('tenvora_remember'),u=localStorage.getItem('tenvora_user');if(rem&&u){var d=JSON.parse(u);if(d.email){var ei=document.getElementById('emailInput');if(ei)ei.value=d.email;rememberChecked=true;document.getElementById('rememberCheck').classList.add('on')}}})();
(function(){document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('selectstart',function(e){if(!(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))e.preventDefault()});document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();if(e.key==='F12'||(e.ctrlKey&&e.shiftKey&&'ijck'.indexOf(k)>-1)||(e.ctrlKey&&'usp'.indexOf(k)>-1)){e.preventDefault();e.stopPropagation()}})})();
</script>
<script src="supabase.bundle.js"></script>
<script type="module">
import { supabase } from './supabase-config.js';
import { setupPageFX, goWithTransition } from './ui-effects.js';
import { getProfile, syncLocalUser, clearLocalUser, getRedirectTarget, buildOnboardingUrl, setRememberPreference } from './supabase-app.js';

const urlParams = new URLSearchParams(window.location.search);
const oauthCode = urlParams.get('code');
if (oauthCode) {
  try { await supabase.auth.exchangeCodeForSession(oauthCode); } catch (e) { console.error(e); }
  finally { const u = new URL(location.href); ['code','state','scope','authuser','prompt'].forEach(k=>u.searchParams.delete(k)); history.replaceState({},'',u.pathname+(u.search||'')+u.hash); }
}

const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const signupNameInput = document.getElementById('nameInput');
const signupEmailInput = document.getElementById('signupEmailInput');
const signupPassInput = document.getElementById('signupPassInput');
const resetEmailInput = document.getElementById('resetEmailInput');

function rememberState(){return document.getElementById('rememberCheck')?.classList.contains('on')}
function getDisplayName(u,p){return p?.full_name||u?.user_metadata?.full_name||u?.user_metadata?.name||u?.email?.split('@')[0]||'User'}
function buttonHtml(b){if(!b)return'';b.dataset.dh=b.dataset.dh||b.innerHTML;return b.dataset.dh}
function markSuccess(b,t='✓'){if(!b)return;b.classList.remove('loading');b.classList.add('success');b.innerHTML='<span style="position:relative;z-index:1">'+t+'</span>'}
function restoreBtn(b){if(!b)return;b.classList.remove('loading','success');b.innerHTML=buttonHtml(b)}
async function resolveDest(u){var r=getRedirectTarget('main.html'),p=await getProfile(u.id);if(!p?.username||!p?.full_name)return buildOnboardingUrl(r);syncLocalUser(u,p);return r}
var __redir=false;
window.smartRedirect=async function(){if(__redir)return;__redir=true;var{data}=await supabase.auth.getSession();var u=data?.session?.user;if(!u){location.replace('main.html');return}location.replace(await resolveDest(u))};
window.checkExistingSession=async function(){var{data}=await supabase.auth.getSession();var u=data?.session?.user;if(!u){clearLocalUser();return}var p=await getProfile(u.id);syncLocalUser(u,p);await window.smartRedirect()};
window.signOut=async function(){await supabase.auth.signOut();clearLocalUser();localStorage.removeItem('tenvora_remember');document.getElementById('welcomeBanner')?.classList.remove('show');var lp=document.getElementById('loginPanel');if(lp)lp.style.display='block';showToast(T[currentLang]?.toast_signout||'Signed out','info')};
window.handleEmailSignIn=async function(){var email=emailInput?.value.trim(),pw=passwordInput?.value||'',rem=rememberState(),btn=document.getElementById('submitBtn'),t=T[currentLang];if(!email||!pw){showToast(t?.toast_fill||'Fill fields');return}buttonHtml(btn);btn?.classList.add('loading');try{var{data,error}=await supabase.auth.signInWithPassword({email,password:pw});if(error)throw error;setRememberPreference(email,rem);markSuccess(btn);showToast(t?.toast_login_ok||'Success');setTimeout(()=>{window.smartRedirect()},800)}catch(e){restoreBtn(btn);showToast(e.message||'Failed')}};
window.handleSignUp=async function(){var name=signupNameInput?.value.trim(),email=signupEmailInput?.value.trim(),pw=signupPassInput?.value||'',btn=document.getElementById('signupBtn'),t=T[currentLang];if(!name||!email||!pw){showToast(t?.toast_fill||'Fill fields');return}buttonHtml(btn);btn?.classList.add('loading');try{var{data,error}=await supabase.auth.signUp({email,password:pw,options:{data:{full_name:name}}});if(error)throw error;if(data.session){syncLocalUser(data.session.user,null);setRememberPreference(email,true);markSuccess(btn,'✓ Created!');showToast(t?.toast_signup_ok||'Created');setTimeout(()=>{window.smartRedirect()},800)}else{restoreBtn(btn);showToast('Check email to confirm.')}}catch(e){restoreBtn(btn);showToast(e.message||'Failed')}};
window.handleReset=async function(){var email=resetEmailInput?.value.trim(),btn=document.getElementById('resetBtn'),t=T[currentLang];if(!email){showToast('Enter email');return}buttonHtml(btn);btn?.classList.add('loading');try{var{error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/auth/reset-password/index.html'});if(error)throw error;markSuccess(btn,'✓ Sent!');showToast(t?.toast_reset_ok||'Sent');setTimeout(()=>{showPanel('login')},1000)}catch(e){restoreBtn(btn);showToast(e.message||'Failed')}};
window.handleGoogleSignIn=async function(){var btn=document.getElementById('googleSignInBtn'),t=T[currentLang];buttonHtml(btn);btn?.classList.add('loading');try{var redirect=getRedirectTarget('main.html');var rTo=location.origin+'/index.html?redirect='+encodeURIComponent(redirect);var{error}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:rTo}});if(error)throw error;showToast(t?.mascot_google||'Redirecting...')}catch(e){restoreBtn(btn);showToast(e.message||'Failed')}};
supabase.auth.onAuthStateChange(async(ev,session)=>{var u=session?.user||null;if(!u){clearLocalUser();return}var p=await getProfile(u.id);syncLocalUser(u,p);if(ev==='SIGNED_IN'||ev==='INITIAL_SESSION')setTimeout(()=>{window.smartRedirect()},200)});
if(new URLSearchParams(window.location.search).get('logout')!=='1'){
await window.checkExistingSession();
}else{
clearLocalUser();
history.replaceState({},'',location.pathname);
}
</script>
</body></html>

```

---

### 📄 `login/index.html`

```html
<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Redirecting...</title>
<meta http-equiv="refresh" content="0; url=../index.html">
<script>var t='../index.html'+window.location.search+window.location.hash;window.location.replace(t);</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:Inter,sans-serif;background:#07080D;color:#F0F2F8}</style>
</head><body>Redirecting...</body></html>

```

---

### 📄 `main.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tenvora Marketing</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="tenvora-ui.css">
<style>
:root{--a:#6C63FF;--b:#00D2FF;--c:#FF6B9D;--d:#10B981;--g1:linear-gradient(135deg,var(--a),var(--b));--g2:linear-gradient(135deg,var(--b),var(--d));--g3:linear-gradient(135deg,var(--a),var(--c));--e:cubic-bezier(.22,.68,0,1.1);--e2:cubic-bezier(.4,0,.2,1)}
[data-theme=dark]{--bg:#08090E;--s1:rgba(14,15,24,.95);--s2:rgba(20,22,35,.85);--tx:#F0F2F8;--tx2:#9CA3B8;--tx3:#8891A5;--bd:rgba(255,255,255,.1);--bd2:rgba(108,99,255,.2);--gl:rgba(108,99,255,.06);--nv:rgba(8,9,14,.85);--sh:0 20px 60px rgba(0,0,0,.4)}
[data-theme=light]{--bg:#F8F9FE;--s1:rgba(255,255,255,.95);--s2:rgba(255,255,255,.9);--tx:#111827;--tx2:#6B7280;--tx3:#9CA3AF;--bd:rgba(0,0,0,.06);--bd2:rgba(108,99,255,.15);--gl:rgba(108,99,255,.04);--nv:rgba(248,249,254,.92);--sh:0 16px 48px rgba(100,100,180,.08);--a:#5B52E0;--b:#0094CC;--c:#E0508B;--d:#059669}
[data-lang=ar]{direction:rtl;font-family:'Noto Sans Arabic','Inter',sans-serif}
[data-lang=zh]{font-family:'Noto Sans SC','Inter',sans-serif}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:'Inter',sans-serif;background:var(--bg);color:var(--tx);overflow-x:hidden;-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:var(--g1);border-radius:4px}

/* ════ AURORA BG ════ */
.aurora{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.aurora i{position:absolute;border-radius:50%;filter:blur(100px);animation:au 20s ease-in-out infinite;will-change:transform}
.aurora i:nth-child(1){width:50vw;height:50vw;top:-15%;left:-10%;background:rgba(108,99,255,.12);animation-duration:22s}
.aurora i:nth-child(2){width:40vw;height:40vw;top:30%;right:-15%;background:rgba(0,210,255,.08);animation-delay:-7s;animation-duration:26s}
.aurora i:nth-child(3){width:45vw;height:45vw;bottom:-10%;left:20%;background:rgba(255,107,157,.06);animation-delay:-13s;animation-duration:30s}
[data-theme=light] .aurora i:nth-child(1){background:rgba(108,99,255,.06)}
[data-theme=light] .aurora i:nth-child(2){background:rgba(0,140,204,.04)}
[data-theme=light] .aurora i:nth-child(3){background:rgba(224,80,139,.03)}
@keyframes au{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(5%,-8%) scale(1.05)}66%{transform:translate(-3%,5%) scale(.95)}}
.dots{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.12) 1px,transparent 1px);background-size:32px 32px;mask-image:radial-gradient(ellipse 60% 50% at 50% 50%,black,transparent)}
[data-theme=light] .dots{background-image:radial-gradient(circle,rgba(0,0,0,.06) 1px,transparent 1px)}
.grd{position:absolute;top:40%;left:50%;width:800px;height:800px;transform:translate(-50%,-50%) perspective(500px) rotateX(60deg);background-image:linear-gradient(rgba(108,99,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(108,99,255,.12) 1px,transparent 1px);background-size:40px 40px;mask-image:radial-gradient(ellipse,black 20%,transparent 70%);opacity:.3;animation:grdM 25s linear infinite}
[data-theme=light] .grd{opacity:.15}
@keyframes grdM{to{background-position:40px 40px}}

/* ════ NAV ════ */
.nv{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:1000;width:min(1200px,calc(100% - 24px));padding:10px 20px;display:flex;justify-content:space-between;align-items:center;background:var(--nv);backdrop-filter:blur(20px) saturate(160%);border:1px solid var(--bd);border-radius:16px;transition:all .5s var(--e2)}
.nv.stuck{box-shadow:var(--sh);border-color:var(--bd2)}
.logo{font-family:'Space Grotesk';font-weight:700;font-size:20px;letter-spacing:-.5px;text-decoration:none;display:flex;align-items:center;gap:2px;color:var(--tx)}
.logo b{background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.logo em{width:6px;height:6px;border-radius:50%;background:var(--g1);box-shadow:0 0 8px var(--a);display:inline-block;margin:0 1px;animation:lp 2.5s ease-in-out infinite}
@keyframes lp{50%{transform:scale(1.4);box-shadow:0 0 14px var(--a)}}
.links{display:flex;align-items:center;gap:20px;list-style:none}
.links a{color:var(--tx3);font-size:13px;font-weight:500;text-decoration:none;transition:color .3s;cursor:pointer}
.links a:hover{color:var(--a)}
.right{display:flex;align-items:center;gap:6px}
.ic-btn{width:36px;height:36px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:var(--tx);cursor:pointer;display:grid;place-items:center;font-size:14px;transition:all .3s var(--e)}
.ic-btn:hover{border-color:var(--bd2);background:var(--gl)}
.sign-in{padding:7px 16px;border:1px solid var(--bd);border-radius:10px;background:transparent;color:var(--tx);font-size:12px;font-weight:500;cursor:pointer;text-decoration:none;display:flex;align-items:center;gap:5px;transition:all .3s var(--e)}
.sign-in:hover{border-color:var(--bd2);background:var(--gl)}
.cta-sm{padding:7px 18px;border:none;border-radius:10px;background:var(--g1);color:#fff;font-size:12px;font-weight:600;cursor:pointer;text-decoration:none;transition:all .35s var(--e)}
.cta-sm:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(108,99,255,.3)}
.cta-sm span{position:relative;z-index:1}
.ham{display:none;flex-direction:column;gap:4px;cursor:pointer;padding:4px;background:none;border:none}
.ham span{width:18px;height:1.5px;background:var(--tx);border-radius:1px}
.u-badge{display:flex;align-items:center;gap:5px;padding:5px 12px;border-radius:16px;background:var(--gl);border:1px solid var(--bd2);color:var(--a);font-size:11px;font-weight:600;cursor:pointer;text-decoration:none;transition:all .3s}
.u-badge:hover{background:var(--g1);color:#fff}
.u-ava{width:18px;height:18px;border-radius:50%;background:var(--g1);display:grid;place-items:center;font-size:9px;font-weight:700;color:#fff}

/* Drop */
.dd{position:relative}
.dd-menu{position:absolute;top:calc(100% + 6px);right:0;background:var(--s1);backdrop-filter:blur(16px);border:1px solid var(--bd);border-radius:12px;padding:4px;min-width:120px;opacity:0;visibility:hidden;transform:translateY(-4px);transition:all .25s var(--e);z-index:100}
[data-lang=ar] .dd-menu{right:auto;left:0}
.dd-menu.open{opacity:1;visibility:visible;transform:translateY(0)}
.dd-item{display:flex;align-items:center;gap:6px;padding:7px 10px;border-radius:8px;font-size:12px;font-weight:500;color:var(--tx2);border:none;background:none;width:100%;text-align:left;cursor:pointer;transition:all .2s}
[data-lang=ar] .dd-item{text-align:right}
.dd-item:hover,.dd-item.on{background:var(--gl);color:var(--a)}

/* ════ HERO ════ */
.hero{position:relative;z-index:1;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:120px 24px 80px;text-align:center}
.hero-in{max-width:880px}
.hero-brand{font-family:'Space Grotesk';font-size:clamp(42px,8vw,84px);font-weight:700;letter-spacing:-2px;margin-bottom:20px;line-height:1;direction:ltr;unicode-bidi:isolate}
.hero-brand span{background:linear-gradient(180deg,var(--tx) 0%,var(--tx2) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:inline-block}
.hero-brand .dot{width:10px;height:10px;background:var(--g1);border-radius:50%;display:inline-block;margin:0 6px;box-shadow:0 0 16px var(--a),0 0 32px rgba(108,99,255,.3);vertical-align:middle;animation:lp 2.5s ease-in-out infinite}
.pill{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:20px;background:var(--gl);border:1px solid var(--bd2);font-size:11px;font-weight:500;color:var(--a);margin-bottom:20px}
.pill i{width:5px;height:5px;border-radius:50%;background:var(--d);box-shadow:0 0 6px var(--d);animation:lp 2s ease-in-out infinite}
.h-t{font-family:'Space Grotesk';font-size:clamp(32px,5vw,60px);font-weight:700;line-height:1.12;margin-bottom:18px;letter-spacing:-1.5px}
.h-t em{font-style:normal;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.h-p{font-size:15px;line-height:1.85;color:var(--tx2);max-width:520px;margin:0 auto 32px}
.h-btns{display:flex;justify-content:center;gap:10px;margin-bottom:48px;flex-wrap:wrap}
.btn-l{padding:13px 30px;border:none;border-radius:12px;background:var(--g1);color:#fff;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px;text-decoration:none;transition:all .4s var(--e);position:relative;overflow:hidden}
.btn-l::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.15),transparent 60%);opacity:0;transition:opacity .3s}
.btn-l:hover{transform:translateY(-2px);box-shadow:0 14px 40px rgba(108,99,255,.35)}
.btn-l:hover::after{opacity:1}
.btn-l svg,.btn-l span{position:relative;z-index:1}
.btn-o{padding:13px 30px;border:1px solid var(--bd);border-radius:12px;background:var(--s2);color:var(--tx);font-size:14px;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:7px;transition:all .4s var(--e);backdrop-filter:blur(8px)}
.btn-o:hover{border-color:var(--bd2);background:var(--gl);transform:translateY(-2px)}

/* ════ PHONE 3D ════ */
.ph-wrap{perspective:900px;display:flex;justify-content:center}
.ph{width:240px;height:480px;transform-style:preserve-3d;animation:phF 10s ease-in-out infinite;position:relative}
@keyframes phF{0%,100%{transform:rotateY(-4deg) rotateX(2deg)}50%{transform:rotateY(4deg) rotateX(-1deg) translateY(-12px)}}
.ph-body{width:100%;height:100%;border-radius:28px;border:1.5px solid var(--bd);overflow:hidden;position:relative;background:var(--s1);box-shadow:var(--sh),0 0 0 1px rgba(108,99,255,.05);backdrop-filter:blur(8px)}
.ph-notch{position:absolute;top:0;left:50%;transform:translateX(-50%);width:80px;height:22px;border-radius:0 0 14px 14px;background:var(--bg);z-index:2}
.ph-scr{padding:28px 14px 14px;height:100%;overflow:hidden}
.ph-lbl{font-family:'Space Grotesk';font-size:10px;font-weight:600;color:var(--a);margin-bottom:10px;letter-spacing:1px;text-align:center}
.ph-row{display:flex;justify-content:space-around;margin:10px 0}
.ph-n{text-align:center}
.ph-n b{font-size:15px;font-weight:800;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:block}
.ph-n small{font-size:5px;color:var(--tx3);text-transform:uppercase;letter-spacing:1px}
.bars{display:flex;align-items:flex-end;justify-content:center;gap:3px;height:80px;margin:10px 0}
.br{width:10px;border-radius:3px 3px 0 0;animation:brg 2.5s ease-in-out infinite}
.br{background:var(--g1)}.br:nth-child(4){background:var(--g3)}.br:nth-child(6){background:var(--g2)}.br:nth-child(8){background:var(--c)}
@keyframes brg{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
.br:nth-child(1){height:28px}.br:nth-child(2){height:42px;animation-delay:.06s}.br:nth-child(3){height:32px;animation-delay:.12s}.br:nth-child(4){height:56px;animation-delay:.18s}.br:nth-child(5){height:38px;animation-delay:.24s}.br:nth-child(6){height:64px;animation-delay:.3s}.br:nth-child(7){height:48px;animation-delay:.36s}.br:nth-child(8){height:76px;animation-delay:.42s}
.nt{background:rgba(108,99,255,.04);border:1px solid var(--bd);border-radius:10px;padding:7px;display:flex;align-items:center;gap:6px;margin:4px 0}
.nt-i{width:24px;height:24px;border-radius:7px;background:var(--g1);display:grid;place-items:center;font-size:10px;flex-shrink:0}
.nt-t{font-size:7px;font-weight:600;color:var(--tx)}.nt-s{font-size:5px;color:var(--tx3);margin-top:1px}
.fl{position:absolute;padding:6px 11px;border-radius:10px;background:var(--s1);backdrop-filter:blur(12px);border:1px solid var(--bd);font-size:8px;font-weight:500;color:var(--tx);box-shadow:var(--sh);animation:flf 6s ease-in-out infinite;white-space:nowrap}
@keyframes flf{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.fl-1{top:50px;left:-90px}.fl-2{top:140px;right:-100px;animation-delay:.5s}.fl-3{bottom:100px;left:-80px;animation-delay:1s}.fl-4{bottom:50px;right:-90px;animation-delay:.3s}
.fe-v{color:var(--d);font-weight:700}

/* ════ STATS ════ */
.stats{position:relative;z-index:2;padding:24px;display:flex;justify-content:center;gap:36px;flex-wrap:wrap}
.st{text-align:center}
.st b{font-family:'Space Grotesk';font-size:28px;font-weight:700;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:block}
.st small{font-size:10px;color:var(--tx3)}

/* ════ SECTION ════ */
.sc{position:relative;z-index:1;padding:90px 24px}
.sc-h{text-align:center;max-width:560px;margin:0 auto 48px}
.sc-tag{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:16px;background:var(--gl);border:1px solid var(--bd2);color:var(--a);font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:2px;margin-bottom:12px}
.sc-t{font-family:'Space Grotesk';font-size:clamp(24px,3.5vw,38px);font-weight:700;line-height:1.18;margin-bottom:10px;letter-spacing:-1px}
[data-lang=ar] .sc-t,[data-lang=ar] .h-t{font-family:'Noto Sans Arabic';letter-spacing:0}
[data-lang=zh] .sc-t,[data-lang=zh] .h-t{font-family:'Noto Sans SC';letter-spacing:0}
.sc-t em{font-style:normal;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.sc-p{font-size:13px;color:var(--tx3);line-height:1.8}

/* ════ FEATURES ════ */
.fg{max-width:980px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.fc{background:var(--s2);backdrop-filter:blur(16px);border:1px solid var(--bd);border-radius:20px;padding:26px 20px;transition:all .45s var(--e);position:relative;overflow:hidden}
.fc:hover{transform:translateY(-4px);border-color:var(--bd2);box-shadow:var(--sh)}
.fc-i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:20px;margin-bottom:14px;background:var(--gl);transition:transform .35s var(--e)}
.fc:hover .fc-i{transform:scale(1.08) rotate(-3deg)}
.fc-t{font-family:'Space Grotesk';font-size:14px;font-weight:700;margin-bottom:5px;color:var(--tx)}
.fc-p{font-size:11px;color:var(--tx3);line-height:1.7}

/* ════ EXP ════ */
.ew{max-width:980px;margin:0 auto}
.er{display:flex;align-items:center;gap:48px;margin-bottom:90px}
.er:nth-child(even){flex-direction:row-reverse}
.ev{flex:0 0 200px;perspective:600px}
.ep{width:200px;height:400px;background:var(--s1);border-radius:24px;border:1.5px solid var(--bd);overflow:hidden;box-shadow:var(--sh);transition:transform .5s var(--e)}
.er:hover .ep{transform:rotateY(3deg) scale(1.02)}
.es{width:100%;height:100%;padding:32px 12px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.es-i{font-size:32px;margin-bottom:6px}.es-t{font-family:'Space Grotesk';font-size:12px;font-weight:600;text-align:center;margin-bottom:12px;color:var(--tx)}
.mu{width:100%}
.mc{display:flex;align-items:center;gap:6px;padding:6px 7px;background:rgba(108,99,255,.03);border-radius:7px;margin-bottom:4px}
.mc-i{width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-size:10px}
.mc-n{font-size:7px;font-weight:600;color:var(--tx)}.mc-s{font-size:5px;color:var(--tx3)}
.mc-d{margin-left:auto;width:4px;height:4px;border-radius:50%;background:var(--d);box-shadow:0 0 3px var(--d)}
[data-lang=ar] .mc-d{margin-left:0;margin-right:auto}
.mv{display:flex;align-items:center;gap:6px;padding:5px 6px;background:rgba(108,99,255,.03);border-radius:6px;margin-bottom:3px}
.mv-th{width:34px;height:24px;border-radius:4px;background:var(--g1);opacity:.35;display:grid;place-items:center;font-size:8px}
.mv-t{font-size:6px;font-weight:600;color:var(--tx)}.mv-v{font-size:5px;color:var(--tx3)}
.mm{padding:4px 7px;border-radius:7px;font-size:6px;margin-bottom:2px;max-width:74%}
.mm.user{background:rgba(108,99,255,.08);color:var(--a);margin-left:auto;border-bottom-right-radius:2px}
[data-lang=ar] .mm.user{margin-left:0;margin-right:auto;border-bottom-right-radius:7px;border-bottom-left-radius:2px}
.mm.ai{background:rgba(0,210,255,.08);color:var(--b);border-bottom-left-radius:2px}
[data-lang=ar] .mm.ai{border-bottom-left-radius:7px;border-bottom-right-radius:2px}
.ec{flex:1}
.ec-n{font-family:'Space Grotesk';font-size:48px;font-weight:700;line-height:1;margin-bottom:8px;background:linear-gradient(135deg,rgba(108,99,255,.12),rgba(0,210,255,.12));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.ec-t{font-family:'Space Grotesk';font-size:22px;font-weight:700;margin-bottom:10px;letter-spacing:-.5px;color:var(--tx)}
[data-lang=ar] .ec-t{font-family:'Noto Sans Arabic'}
.ec-p{font-size:12px;color:var(--tx3);line-height:1.8;margin-bottom:16px}
.el{list-style:none}
.el li{display:flex;align-items:center;gap:7px;padding:6px 0;font-size:11px;color:var(--tx2);border-bottom:1px solid var(--bd);transition:all .2s}
.el li:hover{color:var(--a);transform:translateX(3px)}
[data-lang=ar] .el li:hover{transform:translateX(-3px)}
.el li:last-child{border-bottom:none}
.eck{width:16px;height:16px;border-radius:5px;background:var(--gl);display:grid;place-items:center;color:var(--a);font-size:8px;flex-shrink:0;transition:all .2s var(--e)}
.el li:hover .eck{background:var(--a);color:#fff}

/* ════ PRICING ════ */
.pr-grid{max-width:1060px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:stretch}
.pr-card{background:var(--s2);backdrop-filter:blur(16px);border:1px solid var(--bd);border-radius:20px;padding:26px 18px;transition:all .4s var(--e);position:relative;display:flex;flex-direction:column}
.pr-card:hover{transform:translateY(-6px);border-color:var(--bd2);box-shadow:var(--sh)}
.pr-card.feat{border-color:rgba(108,99,255,.2);background:rgba(108,99,255,.03)}
.pr-pop{position:absolute;top:12px;right:12px;padding:3px 8px;border-radius:10px;background:var(--g1);font-size:7px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#fff}
[data-lang=ar] .pr-pop{right:auto;left:12px}
.pr-n{font-family:'Space Grotesk';font-size:15px;font-weight:700;margin-bottom:3px;color:var(--tx)}
.pr-d{font-size:10px;color:var(--tx3);margin-bottom:16px;line-height:1.5}
.pr-pr{margin-bottom:18px}
.pr-amt{font-family:'Space Grotesk';font-size:32px;font-weight:700;letter-spacing:-1px;color:var(--tx)}
.pr-cur{font-size:13px;font-weight:600;color:var(--tx2)}.pr-per{font-size:10px;color:var(--tx3)}
.pr-fl{list-style:none;margin-bottom:18px;flex:1}
.pr-fl li{display:flex;align-items:center;gap:6px;padding:4px 0;font-size:10px;color:var(--tx2)}
.pr-fl .ck{color:var(--d);font-size:10px}.pr-fl .cr{color:var(--tx3);font-size:10px;opacity:.4}
.btn-pr{width:100%;padding:10px;border-radius:12px;font-size:11px;font-weight:600;cursor:pointer;text-align:center;text-decoration:none;display:block;font-family:inherit;transition:all .35s var(--e)}
.btn-pr.pm{background:var(--g1);border:none;color:#fff}
.btn-pr.pm:hover{box-shadow:0 8px 28px rgba(108,99,255,.25);transform:translateY(-1px)}
.btn-pr.sc{background:transparent;border:1px solid var(--bd);color:var(--tx)}
.btn-pr.sc:hover{border-color:var(--bd2);background:var(--gl)}

/* ════ HOW ════ */
.hw{max-width:680px;margin:0 auto}
.sp{display:flex;gap:20px;margin-bottom:36px;position:relative}
.sp::before{content:'';position:absolute;left:22px;top:44px;bottom:-36px;width:1px;background:linear-gradient(180deg,var(--bd2),transparent)}
[data-lang=ar] .sp::before{left:auto;right:22px}
.sp:last-child::before{display:none}
.sp-n{width:44px;height:44px;border-radius:12px;background:var(--gl);border:1px solid var(--bd2);display:grid;place-items:center;font-family:'Space Grotesk';font-size:16px;font-weight:700;color:var(--a);flex-shrink:0;transition:all .3s var(--e)}
.sp:hover .sp-n{background:var(--g1);color:#fff;border-color:transparent;box-shadow:0 0 16px rgba(108,99,255,.3)}
.sp-t{font-family:'Space Grotesk';font-size:16px;font-weight:700;margin-bottom:3px;color:var(--tx)}
[data-lang=ar] .sp-t{font-family:'Noto Sans Arabic'}
.sp-p{font-size:11px;color:var(--tx3);line-height:1.7}

/* ════ TESTIMONIALS ════ */
.tg{max-width:880px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.tc{background:var(--s2);border:1px solid var(--bd);border-radius:20px;padding:20px;transition:all .3s var(--e)}
.tc:hover{transform:translateY(-3px);border-color:var(--bd2);box-shadow:var(--sh)}
.tc-s{color:#FBBF24;font-size:10px;margin-bottom:8px;letter-spacing:2px}
.tc-t{font-size:11px;color:var(--tx2);line-height:1.7;margin-bottom:12px;font-style:italic}
.tc-a{display:flex;align-items:center;gap:7px}
.tc-av{width:28px;height:28px;border-radius:10px;background:var(--g1);display:grid;place-items:center;font-weight:700;font-size:12px;color:#fff}
.tc-n{font-size:11px;font-weight:600;color:var(--tx)}.tc-r{font-size:9px;color:var(--tx3)}

/* ════ CTA ════ */
.cta-sc{position:relative;z-index:1;padding:80px 24px;text-align:center}
.cta-bx{max-width:640px;margin:0 auto;padding:52px 36px;border-radius:24px;background:var(--gl);border:1px solid var(--bd2);position:relative;overflow:hidden}
.cta-bx::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:conic-gradient(from 0deg,transparent,rgba(108,99,255,.03),transparent 25%);animation:cr 25s linear infinite}
@keyframes cr{to{transform:rotate(360deg)}}
.cta-t{font-family:'Space Grotesk';font-size:clamp(22px,3vw,34px);font-weight:700;margin-bottom:10px;position:relative;letter-spacing:-.8px;color:var(--tx)}
.cta-p{font-size:13px;color:var(--tx3);margin-bottom:22px;position:relative;max-width:380px;margin-left:auto;margin-right:auto}
.cta-btns{display:flex;justify-content:center;gap:8px;position:relative;flex-wrap:wrap}

/* ════ FOOTER ════ */
.ft{position:relative;z-index:1;border-top:1px solid var(--bd);padding:48px 24px 20px}
.ft-g{max-width:980px;margin:0 auto;display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px;margin-bottom:36px}
.ft-brand p{font-size:10px;color:var(--tx3);line-height:1.7;max-width:220px}
.ft-n{font-family:'Space Grotesk';font-size:20px;font-weight:700;margin-bottom:10px;display:inline-block;letter-spacing:-.5px;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.ft-d{display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--g1);margin:0 2px;box-shadow:0 0 6px var(--a)}
.ft-soc{display:flex;gap:5px;margin-top:10px}
.ft-sl{width:28px;height:28px;border-radius:8px;background:var(--s2);border:1px solid var(--bd);display:grid;place-items:center;color:var(--tx3);font-size:12px;cursor:pointer;transition:all .25s;text-decoration:none}
.ft-sl:hover{border-color:var(--bd2);color:var(--a);background:var(--gl)}
.ft-col h4{font-family:'Space Grotesk';font-size:10px;font-weight:700;margin-bottom:12px;text-transform:uppercase;letter-spacing:1.5px;color:var(--tx)}
.ft-col ul{list-style:none}.ft-col ul li{margin-bottom:6px}
.ft-col ul a{color:var(--tx3);text-decoration:none;font-size:11px;cursor:pointer;transition:color .2s}
.ft-col ul a:hover{color:var(--a)}
.ft-bot{max-width:980px;margin:0 auto;padding-top:16px;border-top:1px solid var(--bd);display:flex;justify-content:space-between;font-size:9px;color:var(--tx3)}

/* ════ FAB ════ */
.fab{position:fixed;bottom:20px;right:20px;width:46px;height:46px;border-radius:14px;background:var(--g1);border:none;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 6px 24px rgba(108,99,255,.3);z-index:999;transition:all .35s var(--e)}
[data-lang=ar] .fab{right:auto;left:20px}
.fab:hover{transform:translateY(-2px) scale(1.05);box-shadow:0 10px 32px rgba(108,99,255,.4);border-radius:16px}
.fab svg{width:18px;height:18px}

/* ════ SCROLL REVEAL ════ */
.sr{}.sr.v{}
@media(prefers-reduced-motion:reduce){.sr{opacity:1!important;transform:none!important}}

/* ════ RESPONSIVE ════ */
@media(max-width:1024px){.fg{grid-template-columns:1fr 1fr}.pr-grid{grid-template-columns:1fr 1fr}.er,.er:nth-child(even){flex-direction:column!important;text-align:center}.ev{flex:none}.tg{grid-template-columns:1fr 1fr}}
@media(max-width:768px){
.nv{top:8px;width:calc(100% - 16px);padding:8px 14px;border-radius:14px}
.links{display:none;position:absolute;top:calc(100% + 6px);left:0;right:0;background:var(--nv);backdrop-filter:blur(20px);flex-direction:column;padding:14px;gap:10px;border:1px solid var(--bd);border-radius:14px}.links.active{display:flex}
.ham{display:flex}.sign-in{display:none}
.hero{padding:80px 14px 40px}.hero-brand{font-size:clamp(28px,10vw,44px)}.h-btns{flex-direction:column;align-items:center}
.sc{padding:52px 14px}.fg,.tg{grid-template-columns:1fr}.pr-grid{grid-template-columns:1fr;max-width:320px;margin:0 auto}
.ft-g{grid-template-columns:1fr 1fr;gap:18px}.ft-bot{flex-direction:column;gap:4px;text-align:center}
.ph-wrap{transform:scale(.75)}.fl{display:none}.stats{gap:18px}.st b{font-size:22px}
.cta-bx{padding:32px 16px}.cta-btns{flex-direction:column;align-items:center}
.ep{width:170px;height:340px}
.fab{bottom:14px;right:14px;width:42px;height:42px;border-radius:12px}[data-lang=ar] .fab{right:auto;left:14px}
}
</style>
</head><body>

<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<nav class="nv" id="navbar">
<a href="#" class="logo"><b>Tenvora</b><em></em></a>
<ul class="links" id="navLinks"><li><a href="#features" data-i18n="nav_features">Features</a></li><li><a href="#experience" data-i18n="nav_experience">Experience</a></li><li><a href="#pricing" data-i18n="nav_pricing">Pricing</a></li><li><a href="#how" data-i18n="nav_how">How It Works</a></li><li><a href="#testimonials" data-i18n="nav_reviews">Reviews</a></li><li><a href="contact/index.html" onclick="openContactChat(event)" style="color:var(--a);font-weight:600" data-i18n="nav_contact">Contact</a></li></ul>
<div class="right">
<button class="ic-btn" onclick="toggleTheme()" title="Theme"><span id="themeIcon">🌙</span></button>
<div class="dd"><button class="ic-btn" onclick="this.nextElementSibling.classList.toggle('open')"><span id="currentLangFlag">🇺🇸</span></button><div class="dd-menu" id="langDropdown"><button class="dd-item on" onclick="setLanguage('en')">🇺🇸 English</button><button class="dd-item" onclick="setLanguage('ar')">🇪🇬 العربية</button><button class="dd-item" onclick="setLanguage('zh')">🇨🇳 中文</button></div></div>
<div id="authButtons"><a href="index.html" class="sign-in" onclick="event.preventDefault();startPrimaryTrial()"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg><span data-i18n="nav_signin">Sign In</span></a><a href="index.html" class="cta-sm" onclick="event.preventDefault();startPrimaryTrial()"><span data-i18n="nav_getstarted">Get Started</span></a></div>
<button class="ham" onclick="toggleMobile()"><span></span><span></span><span></span></button>
</div>
</nav>

<section class="hero"><div class="hero-in">
<div class="hero-brand"><span>Tenvora</span><span class="dot"></span></div>
<div class="pill"><i></i><span data-i18n="hero_badge">AI-Powered Marketing Platform</span></div>
<h1 class="h-t"><span data-i18n="hero_line1">Revolutionize Your</span><br><em data-i18n="hero_line2">Social Media Empire</em></h1>
<p class="h-p" data-i18n="hero_desc">Leverage cutting-edge artificial intelligence to automate, create, and scale your social media presence across Instagram, YouTube, and TikTok—effortlessly.</p>
<div class="h-btns"><a href="index.html" class="btn-l" onclick="event.preventDefault();startPrimaryTrial()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg><span data-i18n="hero_cta1">Start Growing</span></a><button class="btn-o" onclick="document.getElementById('pricing').scrollIntoView({behavior:'smooth'})"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg><span data-i18n="hero_cta2">View Plans</span></button></div>
<div class="ph-wrap"><div class="ph"><div class="ph-body"><div class="ph-notch"></div><div class="ph-scr"><div class="ph-lbl">⚡ TENVORA</div><div class="ph-row"><div class="ph-n"><b>24K</b><small data-i18n="phone_followers">Followers</small></div><div class="ph-n"><b>1.2M</b><small data-i18n="phone_views">Views</small></div><div class="ph-n"><b>89%</b><small data-i18n="phone_growth">Growth</small></div></div><div class="bars"><div class="br"></div><div class="br"></div><div class="br"></div><div class="br"></div><div class="br"></div><div class="br"></div><div class="br"></div><div class="br"></div></div><div class="nt"><div class="nt-i">📈</div><div><div class="nt-t" data-i18n="notif1_title">Video Went Viral!</div><div class="nt-s" data-i18n="notif1_sub">+50K views in 2h</div></div></div><div class="nt"><div class="nt-i">🤖</div><div><div class="nt-t" data-i18n="notif2_title">AI Replied to 142 Comments</div><div class="nt-s" data-i18n="notif2_sub">Satisfaction: 98%</div></div></div></div></div>
<div class="fl fl-1"><span>📊</span> <span data-i18n="float_engagement">Engagement</span> <span class="fe-v">+247%</span></div><div class="fl fl-2"><span>🎯</span> <span data-i18n="float_reach">Reach</span> <span class="fe-v">1.2M</span></div><div class="fl fl-3"><span>🤖</span> <span data-i18n="float_ai">AI Active</span> <span class="fe-v">24/7</span></div><div class="fl fl-4"><span>🔥</span> <span data-i18n="float_trending">Trending</span> <span class="fe-v">#1</span></div>
</div></div>
</div></section>

<div class="stats sr" data-counters><div class="st"><b data-count="15000">0</b><small data-i18n="stat_creators">Active Creators</small></div><div class="st"><b data-count="500">0</b><small data-i18n="stat_views">Million+ Views</small></div><div class="st"><b data-count="98">0</b><small data-i18n="stat_satisfaction">% Satisfaction</small></div><div class="st"><b data-count="24">0</b><small data-i18n="stat_support">/7 AI Support</small></div></div>

<section class="sc" id="features"><div class="sc-h sr"><div class="sc-tag">✦ <span data-i18n="features_tag">Core Features</span></div><h2 class="sc-t" data-i18n="features_title_html">Everything You Need to <em>Dominate Social Media</em></h2><p class="sc-p" data-i18n="features_desc">Our AI-powered suite handles everything from content creation to customer engagement.</p></div>
<div class="fg"><div class="fc sr"><div class="fc-i">🔗</div><h3 class="fc-t" data-i18n="f1_title">Channel Linking</h3><p class="fc-p" data-i18n="f1_text">Seamlessly connect your Instagram, YouTube, and TikTok accounts.</p></div><div class="fc sr"><div class="fc-i">🤖</div><h3 class="fc-t" data-i18n="f2_title">AI Marketing Engine</h3><p class="fc-p" data-i18n="f2_text">Our AI analyzes your content, audience, and trends.</p></div><div class="fc sr"><div class="fc-i">🎬</div><h3 class="fc-t" data-i18n="f3_title">Auto Video Creation</h3><p class="fc-p" data-i18n="f3_text">Generate professional videos with AI-written scripts.</p></div><div class="fc sr"><div class="fc-i">📝</div><h3 class="fc-t" data-i18n="f4_title">Smart Script Writing</h3><p class="fc-p" data-i18n="f4_text">AI writes engaging video scripts with viral hooks.</p></div><div class="fc sr"><div class="fc-i">💬</div><h3 class="fc-t" data-i18n="f5_title">AI Comment & DM Reply</h3><p class="fc-p" data-i18n="f5_text">Let AI handle your comments and messages 24/7.</p></div><div class="fc sr"><div class="fc-i">📊</div><h3 class="fc-t" data-i18n="f6_title">Advanced Analytics</h3><p class="fc-p" data-i18n="f6_text">Deep insights into your growth patterns.</p></div></div></section>

<section class="sc" id="experience"><div class="sc-h sr"><div class="sc-tag">✦ <span data-i18n="exp_tag">The Experience</span></div><h2 class="sc-t" data-i18n="exp_title_html">Your Journey <em>Inside Tenvora</em></h2><p class="sc-p" data-i18n="exp_desc">Scroll through each step of the Tenvora experience.</p></div>
<div class="ew">
<div class="er sr"><div class="ev"><div class="ep"><div class="ph-notch"></div><div class="es"><div class="es-i">🔗</div><div class="es-t" data-i18n="exp1_screen">Link Your Channels</div><div class="mu"><div class="mc"><div class="mc-i" style="background:linear-gradient(135deg,#833AB4,#FD1D1D,#F77737)">📸</div><div><div class="mc-n">Instagram</div><div class="mc-s">@yourpage • 12.5K</div></div><div class="mc-d"></div></div><div class="mc"><div class="mc-i" style="background:rgba(255,0,0,.15)">▶️</div><div><div class="mc-n">YouTube</div><div class="mc-s">@yourchannel • 45K</div></div><div class="mc-d"></div></div><div class="mc"><div class="mc-i" style="background:rgba(0,242,234,.1)">🎵</div><div><div class="mc-n">TikTok</div><div class="mc-s">@yourtiktok • 89K</div></div><div class="mc-d"></div></div></div></div></div></div><div class="ec"><div class="ec-n">01</div><h3 class="ec-t" data-i18n="exp1_title">Connect Your Universe</h3><p class="ec-p" data-i18n="exp1_text">Link all your social media channels in seconds.</p><ul class="el"><li><span class="eck">✓</span><span data-i18n="exp1_f1">One-click authentication</span></li><li><span class="eck">✓</span><span data-i18n="exp1_f2">Real-time sync</span></li><li><span class="eck">✓</span><span data-i18n="exp1_f3">Unified dashboard</span></li><li><span class="eck">✓</span><span data-i18n="exp1_f4">Multi-account support</span></li></ul></div></div>
<div class="er sr"><div class="ev"><div class="ep"><div class="ph-notch"></div><div class="es"><div class="es-i">🎯</div><div class="es-t" data-i18n="exp2_screen">AI Marketing Plan</div><div class="mu"><div class="mc" style="border-left:2px solid var(--a)"><div><div class="mc-n" style="color:var(--a)" data-i18n="exp2_gen">Strategy Generated</div><div class="mc-s" data-i18n="exp2_data">Based on 1.2M data points</div></div></div><div class="bars" style="height:48px;margin:4px 0"><div class="br" style="height:16px"></div><div class="br" style="height:26px"></div><div class="br" style="height:36px"></div><div class="br" style="height:42px;background:var(--g2)"></div><div class="br" style="height:48px;background:var(--g2)"></div></div><div class="mc"><div><div class="mc-n" data-i18n="exp2_pred">Predicted Growth</div><div class="mc-s" style="color:var(--d)" data-i18n="exp2_growth">+340% in 30 days</div></div></div></div></div></div></div><div class="ec"><div class="ec-n">02</div><h3 class="ec-t" data-i18n="exp2_title">AI Creates Your Strategy</h3><p class="ec-p" data-i18n="exp2_text">Our AI analyzes your content and competitors.</p><ul class="el"><li><span class="eck">✓</span><span data-i18n="exp2_f1">Content analysis</span></li><li><span class="eck">✓</span><span data-i18n="exp2_f2">Competitor benchmarking</span></li><li><span class="eck">✓</span><span data-i18n="exp2_f3">Audience mapping</span></li><li><span class="eck">✓</span><span data-i18n="exp2_f4">Trend prediction</span></li></ul></div></div>
<div class="er sr"><div class="ev"><div class="ep"><div class="ph-notch"></div><div class="es"><div class="es-i">🎬</div><div class="es-t" data-i18n="exp3_screen">Auto Create & Publish</div><div class="mu"><div class="mv"><div class="mv-th">▶</div><div><div class="mv-t">5 Tips for Growth...</div><div class="mv-v">🔥 Publishing in 2h</div></div></div><div class="mv"><div class="mv-th" style="background:var(--g3)">▶</div><div><div class="mv-t">Hook: "Nobody tells..."</div><div class="mv-v">✅ 12K views</div></div></div><div class="mv"><div class="mv-th" style="background:var(--g2)">▶</div><div><div class="mv-t">The secret formula...</div><div class="mv-v">✅ 45K views</div></div></div></div></div></div></div><div class="ec"><div class="ec-n">03</div><h3 class="ec-t" data-i18n="exp3_title">Videos Made Automatically</h3><p class="ec-p" data-i18n="exp3_text">Let AI handle scripting to publishing.</p><ul class="el"><li><span class="eck">✓</span><span data-i18n="exp3_f1">Viral hook scripts</span></li><li><span class="eck">✓</span><span data-i18n="exp3_f2">Auto video generation</span></li><li><span class="eck">✓</span><span data-i18n="exp3_f3">Smart scheduling</span></li><li><span class="eck">✓</span><span data-i18n="exp3_f4">Hook analysis</span></li></ul></div></div>
<div class="er sr"><div class="ev"><div class="ep"><div class="ph-notch"></div><div class="es"><div class="es-i">💬</div><div class="es-t" data-i18n="exp4_screen">AI Auto-Replies</div><div style="margin-top:8px"><div class="mm user" data-i18n="chat1">How much?</div><div class="mm ai" data-i18n="chat2">Hi! 👋 299 EGP.</div><div class="mm user" data-i18n="chat3">Yes please!</div><div class="mm ai" data-i18n="chat4">Link sent! 🎉</div><div class="mm user" data-i18n="chat5">Amazing!</div><div class="mm ai" data-i18n="chat6">Welcome! 💙</div></div></div></div></div><div class="ec"><div class="ec-n">04</div><h3 class="ec-t" data-i18n="exp4_title">AI Handles Messages</h3><p class="ec-p" data-i18n="exp4_text">Never miss a comment or DM.</p><ul class="el"><li><span class="eck">✓</span><span data-i18n="exp4_f1">Smart responses</span></li><li><span class="eck">✓</span><span data-i18n="exp4_f2">DM automation</span></li><li><span class="eck">✓</span><span data-i18n="exp4_f3">Brand voice</span></li><li><span class="eck">✓</span><span data-i18n="exp4_f4">24/7 service</span></li></ul></div></div>
</div></section>

<section class="sc" id="pricing"><div class="sc-h sr"><div class="sc-tag">✦ <span data-i18n="pricing_tag">Pricing</span></div><h2 class="sc-t" data-i18n="pricing_title_html">Choose Your <em>Growth Plan</em></h2><p class="sc-p" data-i18n="pricing_desc">Transparent pricing in Egyptian Pounds.</p></div>
<div class="pr-grid">
<div class="pr-card sr" data-plan-key="starter"><div class="pr-n" data-i18n="p1_name">Starter</div><div class="pr-d" data-i18n="p1_desc">Perfect for beginners.</div><div class="pr-pr"><span class="pr-cur">EGP </span><span class="pr-amt">199</span><span class="pr-per" data-i18n="per_month">/mo</span></div><ul class="pr-fl"><li><span class="ck">✓</span><span data-i18n="p1_f1">1 Channel</span></li><li><span class="ck">✓</span><span data-i18n="p1_f2">AI Strategy</span></li><li><span class="ck">✓</span><span data-i18n="p1_f3">5 Videos/mo</span></li><li><span class="ck">✓</span><span data-i18n="p1_f4">Basic Scripts</span></li><li><span class="ck">✓</span><span data-i18n="p1_f5">Comment Reply</span></li><li><span class="cr">✗</span><span data-i18n="p1_f6">DM Reply</span></li><li><span class="cr">✗</span><span data-i18n="p1_f7">Analytics</span></li><li><span class="cr">✗</span><span data-i18n="p1_f8">Priority</span></li></ul><a href="index.html" class="btn-pr sc" data-i18n="btn_getstarted">Get Started</a></div>
<div class="pr-card sr" data-plan-key="growth"><div class="pr-n" data-i18n="p2_name">Growth</div><div class="pr-d" data-i18n="p2_desc">For serious creators.</div><div class="pr-pr"><span class="pr-cur">EGP </span><span class="pr-amt">499</span><span class="pr-per" data-i18n="per_month">/mo</span></div><ul class="pr-fl"><li><span class="ck">✓</span><span data-i18n="p2_f1">3 Channels</span></li><li><span class="ck">✓</span><span data-i18n="p2_f2">Advanced AI</span></li><li><span class="ck">✓</span><span data-i18n="p2_f3">20 Videos/mo</span></li><li><span class="ck">✓</span><span data-i18n="p2_f4">Hook Scripts</span></li><li><span class="ck">✓</span><span data-i18n="p2_f5">Comment Reply</span></li><li><span class="ck">✓</span><span data-i18n="p2_f6">DM Reply</span></li><li><span class="ck">✓</span><span data-i18n="p2_f7">Analytics</span></li><li><span class="cr">✗</span><span data-i18n="p2_f8">Priority</span></li></ul><a href="index.html" class="btn-pr sc" data-i18n="btn_getstarted">Get Started</a></div>
<div class="pr-card feat sr" data-plan-key="pro"><div class="pr-pop" data-i18n="most_popular">Popular</div><div class="pr-n" data-i18n="p3_name">Pro</div><div class="pr-d" data-i18n="p3_desc">Full AI power.</div><div class="pr-pr"><span class="pr-cur">EGP </span><span class="pr-amt">899</span><span class="pr-per" data-i18n="per_month">/mo</span></div><ul class="pr-fl"><li><span class="ck">✓</span><span data-i18n="p3_f1">Unlimited</span></li><li><span class="ck">✓</span><span data-i18n="p3_f2">Premium AI</span></li><li><span class="ck">✓</span><span data-i18n="p3_f3">50 Videos/mo</span></li><li><span class="ck">✓</span><span data-i18n="p3_f4">Viral Engine</span></li><li><span class="ck">✓</span><span data-i18n="p3_f5">Full Reply</span></li><li><span class="ck">✓</span><span data-i18n="p3_f6">Analytics</span></li><li><span class="ck">✓</span><span data-i18n="p3_f7">Auto-Publish</span></li><li><span class="ck">✓</span><span data-i18n="p3_f8">Priority</span></li></ul><a href="index.html" class="btn-pr pm" data-i18n="btn_getstarted">Get Started</a></div>
<div class="pr-card sr" data-plan-key="enterprise"><div class="pr-n" data-i18n="p4_name">Enterprise</div><div class="pr-d" data-i18n="p4_desc">Custom solutions.</div><div class="pr-pr"><span class="pr-cur">EGP </span><span class="pr-amt">1,999</span><span class="pr-per" data-i18n="per_month">/mo</span></div><ul class="pr-fl"><li><span class="ck">✓</span><span data-i18n="p4_f1">Everything</span></li><li><span class="ck">✓</span><span data-i18n="p4_f2">Custom AI</span></li><li><span class="ck">✓</span><span data-i18n="p4_f3">Unlimited</span></li><li><span class="ck">✓</span><span data-i18n="p4_f4">Brand Voice</span></li><li><span class="ck">✓</span><span data-i18n="p4_f5">Automation</span></li><li><span class="ck">✓</span><span data-i18n="p4_f6">White-Label</span></li><li><span class="ck">✓</span><span data-i18n="p4_f7">API</span></li><li><span class="ck">✓</span><span data-i18n="p4_f8">Manager</span></li></ul><a href="index.html" class="btn-pr sc" data-i18n="btn_getstarted">Get Started</a></div>
</div></section>

<section class="sc" id="how"><div class="sc-h sr"><div class="sc-tag">✦ <span data-i18n="how_tag">How It Works</span></div><h2 class="sc-t" data-i18n="how_title_html">Zero to <em>Viral</em> in 4 Steps</h2><p class="sc-p" data-i18n="how_desc">Getting started is simple.</p></div>
<div class="hw"><div class="sp sr"><div class="sp-n">1</div><div><h3 class="sp-t" data-i18n="step1_title">Sign Up</h3><p class="sp-p" data-i18n="step1_text">Create your account in seconds.</p></div></div><div class="sp sr"><div class="sp-n">2</div><div><h3 class="sp-t" data-i18n="step2_title">Choose Plan</h3><p class="sp-p" data-i18n="step2_text">Select the right subscription.</p></div></div><div class="sp sr"><div class="sp-n">3</div><div><h3 class="sp-t" data-i18n="step3_title">Link Channels</h3><p class="sp-p" data-i18n="step3_text">Connect your platforms.</p></div></div><div class="sp sr"><div class="sp-n">4</div><div><h3 class="sp-t" data-i18n="step4_title">AI Magic</h3><p class="sp-p" data-i18n="step4_text">AI creates and publishes automatically.</p></div></div></div></section>

<section class="sc" id="testimonials"><div class="sc-h sr"><div class="sc-tag">✦ <span data-i18n="test_tag">Testimonials</span></div><h2 class="sc-t" data-i18n="test_title_html">Loved by <em>Creators</em></h2><p class="sc-p" data-i18n="test_desc">See what our users say.</p></div>
<div class="tg"><div class="tc sr"><div class="tc-s">★★★★★</div><p class="tc-t" data-i18n="t1_text">"2K to 50K in 3 months."</p><div class="tc-a"><div class="tc-av">A</div><div><div class="tc-n">Ahmed Hassan</div><div class="tc-r" data-i18n="t1_role">Cairo</div></div></div></div><div class="tc sr"><div class="tc-s">★★★★★</div><p class="tc-t" data-i18n="t2_text">"Saved me hours daily."</p><div class="tc-a"><div class="tc-av">S</div><div><div class="tc-n">Sara Mohamed</div><div class="tc-r" data-i18n="t2_role">Alexandria</div></div></div></div><div class="tc sr"><div class="tc-s">★★★★★</div><p class="tc-t" data-i18n="t3_text">"15 accounts effortlessly."</p><div class="tc-a"><div class="tc-av">K</div><div><div class="tc-n">Karim Abdel</div><div class="tc-r" data-i18n="t3_role">Giza</div></div></div></div></div></section>

<section class="cta-sc"><div class="cta-bx sr"><h2 class="cta-t" data-i18n="cta_title">Step Into the Future</h2><p class="cta-p" data-i18n="cta_desc">Join thousands growing with AI.</p><div class="cta-btns"><a href="index.html" class="btn-l" onclick="event.preventDefault();startPrimaryTrial()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg><span data-i18n="hero_cta1">Start Growing</span></a><button class="btn-o" onclick="openContactChat(event)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span data-i18n="nav_contact">Contact</span></button></div></div></section>

<footer class="ft"><div class="ft-g"><div class="ft-brand"><div class="ft-n">Tenvora<span class="ft-d"></span></div><p data-i18n="footer_desc">AI-powered social media marketing.</p><div class="ft-soc"><a class="ft-sl">📸</a><a class="ft-sl">▶️</a><a class="ft-sl">🎵</a><a class="ft-sl" onclick="openContactChat(event)">💬</a></div></div><div class="ft-col"><h4 data-i18n="footer_product">Product</h4><ul><li><a href="#features" data-i18n="nav_features">Features</a></li><li><a href="#pricing" data-i18n="nav_pricing">Pricing</a></li><li><a href="#how" data-i18n="nav_how">How It Works</a></li><li><a>API</a></li></ul></div><div class="ft-col"><h4 data-i18n="footer_company">Company</h4><ul><li><a data-i18n="footer_about">About</a></li><li><a data-i18n="footer_careers">Careers</a></li><li><a data-i18n="footer_blog">Blog</a></li><li><a onclick="openContactChat(event)" data-i18n="nav_contact">Contact</a></li></ul></div><div class="ft-col"><h4 data-i18n="footer_legal">Legal</h4><ul><li><a data-i18n="footer_privacy">Privacy</a></li><li><a data-i18n="footer_terms">Terms</a></li><li><a data-i18n="footer_cookie">Cookies</a></li></ul></div></div><div class="ft-bot"><span data-i18n="footer_copy">© 2025 Tenvora</span><span data-i18n="footer_made">Egypt</span></div></footer>

<button class="fab" onclick="openContactChat(event)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>

<script src="tenvora-scroll.js"></script>
<script src="tenvora-main.js"></script>
<script src="supabase.bundle.js"></script>
<script type="module">
import { supabase } from './supabase-config.js';
import { setupPageFX, goWithTransition } from './ui-effects.js';
import { getPlanCatalog, getProfile, buildOnboardingUrl } from './supabase-app.js';
try {
function syncUser(u){if(u){localStorage.setItem('tenvora_user',JSON.stringify({id:u.id,name:u.user_metadata?.full_name||u.user_metadata?.name||u.email?.split('@')[0]||'User',email:u.email||'',provider:u.app_metadata?.provider||'email'}))}else{localStorage.removeItem('tenvora_user')}if(typeof checkUserLoggedIn==='function')checkUserLoggedIn()}
async function getAppDestination(){const{data}=await supabase.auth.getSession();const u=data?.session?.user;if(!u)return null;const p=await getProfile(u.id);if(!p?.username||!p?.full_name)return buildOnboardingUrl('dashboard/index.html');return'dashboard/index.html'}
async function startPrimaryTrial(){rememberReturn();try{const d=await getAppDestination();if(d){goWithTransition(d);return}}catch(e){}goWithTransition('index.html?redirect='+encodeURIComponent('dashboard/index.html'))}
function startPlanCheckout(k){rememberReturn();const u=localStorage.getItem('tenvora_user');if(u)goWithTransition('subscribe/index.html?plan='+encodeURIComponent(k));else goWithTransition('index.html?redirect='+encodeURIComponent('subscribe/index.html?plan='+k))}
window.startPlanCheckout=startPlanCheckout;window.startPrimaryTrial=startPrimaryTrial;
const pb=document.querySelectorAll('.pr-grid .btn-pr');
if(pb[0])pb[0].addEventListener('click',(e)=>{e.preventDefault();startPlanCheckout('starter')});
if(pb[1])pb[1].addEventListener('click',(e)=>{e.preventDefault();startPlanCheckout('growth')});
if(pb[2])pb[2].addEventListener('click',(e)=>{e.preventDefault();startPlanCheckout('pro')});
if(pb[3])pb[3].addEventListener('click',(e)=>{e.preventDefault();startPlanCheckout('enterprise')});
async function applyPlan(){try{const c=await getPlanCatalog();const m=Object.fromEntries(c.map(p=>[p.key,p]));document.querySelectorAll('.pr-card').forEach(cd=>{const pl=m[cd.dataset.planKey];if(!pl)return;const n=cd.querySelector('.pr-n'),d=cd.querySelector('.pr-d'),a=cd.querySelector('.pr-amt');if(n)n.textContent=pl.name;if(d)d.textContent=pl.description||'';if(a)a.textContent=Number(pl.amount).toLocaleString('en-US');cd.querySelectorAll('.pr-fl li span:last-child').forEach((el,i)=>{el.textContent=pl.features?.[i]||'—'});cd.style.opacity=pl.active===false?'.65':'1'})}catch(e){}}
await applyPlan();
document.querySelectorAll('.h-btns a[href="index.html"],.cta-btns a[href="index.html"],.sign-in[href="index.html"],.cta-sm[href="index.html"]').forEach(a=>{a.addEventListener('click',async e=>{e.preventDefault();await startPrimaryTrial()})});
const{data}=await supabase.auth.getSession();syncUser(data?.session?.user||null);
supabase.auth.onAuthStateChange((_,s)=>{
  if(new URLSearchParams(window.location.search).get('logout')==='1')return;
  syncUser(s?.user||null);
});
}catch(e){console.warn('Module:',e)}
</script>
</body></html>

```

---

### 📄 `main_backup.html`

```html
<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tenvora Marketing — AI-Powered Social Media Growth</title>
<meta name="description" content="AI-Powered Social Media Growth. Automated. Intelligent. Scalable.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=Noto+Sans+Arabic:wght@300;400;500;600;700;800;900&family=Noto+Sans+SC:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>

/* ═══════════════════════════════════════════════════
   X20 DESIGN SYSTEM — ULTRA-PREMIUM VARIABLES
   ═══════════════════════════════════════════════════ */
:root {
  --neon-cyan: #00E5FF;
  --neon-purple: #8A2BE2;
  --neon-pink: #FF2ED1;
  --neon-teal: #00FFC6;
  --neon-blue: #00E5FF;
  --neon-green: #00FFC6;
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-back: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.22, 1.2, 0.36, 1);
  --radius-xl: 28px;
  --radius-lg: 22px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --glass-blur: blur(24px) saturate(180%);
}

[data-theme="dark"] {
  --bg-deep: #0A0F1E;
  --bg-mid: #0E0E18;
  --bg-surface: rgba(14, 14, 28, 0.65);
  --bg-card: rgba(16, 16, 36, 0.55);
  --bg-nav: rgba(10, 15, 30, 0.72);
  --bg-nav-scroll: rgba(10, 15, 30, 0.94);
  --text-primary: #EDF2F7;
  --text-secondary: rgba(237,242,247,0.6);
  --text-muted: rgba(237,242,247,0.38);
  --text-faint: rgba(237,242,247,0.2);
  --border-subtle: rgba(255,255,255,0.06);
  --border-hover: rgba(0,229,255,0.18);
  --glass-bg: rgba(255,255,255,0.04);
  --glass-hover: rgba(255,255,255,0.07);
  --glow-cyan: rgba(0,229,255,0.15);
  --glow-purple: rgba(138,43,226,0.12);
  --glow-pink: rgba(255,46,209,0.10);
  --shadow-deep: 0 32px 80px rgba(0,0,0,0.5);
  --shadow-card: 0 24px 64px rgba(0,0,0,0.35);
  --white-full: #fff;
  --check-color: #00FFC6;
  --cross-color: rgba(255,255,255,0.12);
  --scrollbar-track: #0A0F1E;
  --phone-bg: linear-gradient(145deg, #141428, #0E1A2E);
  --phone-screen: linear-gradient(180deg, #080818, #0C0C24);
  --notif-bg: rgba(255,255,255,0.05);
  --particle-alpha: 1;
}

[data-theme="light"] {
  --bg-deep: #F4F7FE;
  --bg-mid: #EDF1FA;
  --bg-surface: rgba(255,255,255,0.78);
  --bg-card: rgba(255,255,255,0.72);
  --bg-nav: rgba(244,247,254,0.82);
  --bg-nav-scroll: rgba(244,247,254,0.96);
  --text-primary: #1A202C;
  --text-secondary: rgba(26,32,44,0.68);
  --text-muted: rgba(26,32,44,0.44);
  --text-faint: rgba(26,32,44,0.28);
  --border-subtle: rgba(0,0,0,0.06);
  --border-hover: rgba(0,140,220,0.2);
  --glass-bg: rgba(255,255,255,0.55);
  --glass-hover: rgba(255,255,255,0.8);
  --glow-cyan: rgba(0,140,220,0.08);
  --glow-purple: rgba(124,58,237,0.06);
  --glow-pink: rgba(219,39,119,0.04);
  --shadow-deep: 0 32px 80px rgba(90,110,160,0.14);
  --shadow-card: 0 16px 48px rgba(90,110,160,0.10);
  --white-full: #1A202C;
  --neon-cyan: #0094CC;
  --neon-purple: #7C3AED;
  --neon-pink: #DB2777;
  --neon-teal: #059669;
  --neon-blue: #0094CC;
  --neon-green: #059669;
  --check-color: #059669;
  --cross-color: rgba(0,0,0,0.12);
  --scrollbar-track: #F4F7FE;
  --phone-bg: linear-gradient(145deg, #E8ECF4, #DDE3F0);
  --phone-screen: linear-gradient(180deg, #EEF1F8, #E4E8F2);
  --notif-bg: rgba(0,0,0,0.04);
  --particle-alpha: 0.3;
}

[data-lang="ar"] { direction: rtl; font-family: 'Noto Sans Arabic', 'Inter', sans-serif; }
[data-lang="zh"] { font-family: 'Noto Sans SC', 'Inter', sans-serif; }

/* ═══════════════════════════════════════════════════
   RESET & BASE
   ═══════════════════════════════════════════════════ */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; overflow-x: hidden; }
body {
  font-family: 'Inter', sans-serif;
  background: var(--bg-deep);
  color: var(--text-primary);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background 0.6s var(--ease-expo), color 0.4s ease;
  position: relative;
}

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--scrollbar-track); }
::-webkit-scrollbar-thumb { background: linear-gradient(180deg, var(--neon-cyan), var(--neon-purple)); border-radius: 3px; }

/* ═══════════════════════════════════════════════════
   CINEMATIC BACKGROUND SYSTEM
   ═══════════════════════════════════════════════════ */
.scene-bg {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
  background: radial-gradient(ellipse at 20% 20%, var(--glow-cyan), transparent 40%),
              radial-gradient(ellipse at 80% 15%, var(--glow-purple), transparent 35%),
              radial-gradient(ellipse at 70% 75%, var(--glow-pink), transparent 30%),
              radial-gradient(ellipse at 30% 85%, rgba(0,255,198,0.04), transparent 28%),
              var(--bg-deep);
}

.scene-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
  animation: gridDrift 40s linear infinite;
  opacity: 0.5;
}
[data-theme="light"] .scene-grid {
  background-image:
    linear-gradient(rgba(0,0,0,0.022) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,0.022) 1px, transparent 1px);
  opacity: 0.25;
}
@keyframes gridDrift { 0% { background-position: 0 0; } 100% { background-position: 60px 60px; } }

.scene-orb {
  position: absolute; border-radius: 50%; filter: blur(60px);
  will-change: transform; mix-blend-mode: screen;
}
[data-theme="light"] .scene-orb { mix-blend-mode: multiply; opacity: 0.5; }
.orb-1 { width: 500px; height: 500px; top: -10%; left: -5%; background: radial-gradient(circle, rgba(0,229,255,0.18), transparent 70%); animation: orbFloat1 20s var(--ease-smooth) infinite; }
.orb-2 { width: 400px; height: 400px; top: 35%; right: -8%; background: radial-gradient(circle, rgba(138,43,226,0.16), transparent 70%); animation: orbFloat2 26s var(--ease-smooth) infinite; }
.orb-3 { width: 350px; height: 350px; bottom: 5%; left: 15%; background: radial-gradient(circle, rgba(255,46,209,0.12), transparent 70%); animation: orbFloat3 22s var(--ease-smooth) infinite; }
@keyframes orbFloat1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(80px,-40px) scale(1.1); } }
@keyframes orbFloat2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-60px,50px) scale(1.15); } }
@keyframes orbFloat3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.08); } }

.scene-noise {
  position: absolute; inset: 0; opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-size: 256px 256px;
}

.cursor-glow {
  position: fixed; width: 280px; height: 280px; border-radius: 50%;
  pointer-events: none; z-index: 0; transform: translate(-50%,-50%);
  background: radial-gradient(circle, rgba(0,229,255,0.14), rgba(138,43,226,0.08) 40%, transparent 70%);
  filter: blur(20px); mix-blend-mode: screen; opacity: 0;
  transition: opacity 0.4s ease;
}
body:hover .cursor-glow { opacity: 1; }
[data-theme="light"] .cursor-glow { background: radial-gradient(circle, rgba(0,140,220,0.06), transparent 60%); mix-blend-mode: multiply; }
@media (max-width: 768px) { .cursor-glow { display: none !important; } }

/* ═══════════════════════════════════════════════════
   LOADING SCREEN
   ═══════════════════════════════════════════════════ */
.loader {
  position: fixed; inset: 0; z-index: 100000; display: grid; place-items: center;
  background: var(--bg-deep);
  transition: opacity 0.8s var(--ease-expo), visibility 0.8s;
  gap: 24px;
}
.loader.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
.loader-brand { font-family: 'Space Grotesk', sans-serif; font-size: 48px; font-weight: 900; letter-spacing: -2px; display: flex; align-items: center; gap: 6px; }
.loader-brand-text { background: linear-gradient(135deg, var(--white-full), var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: loaderPulse 2s var(--ease-smooth) infinite; }
.loader-dot { width: 12px; height: 12px; border-radius: 50%; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); box-shadow: 0 0 20px var(--neon-cyan), 0 0 40px var(--neon-purple); animation: loaderDotPulse 1.5s var(--ease-smooth) infinite; }
.loader-bar { width: 200px; height: 3px; background: var(--border-subtle); border-radius: 3px; overflow: hidden; }
.loader-fill { height: 100%; width: 0; background: linear-gradient(90deg, var(--neon-cyan), var(--neon-purple), var(--neon-pink)); background-size: 200% 100%; border-radius: 3px; animation: loaderFill 2s var(--ease-expo) forwards, loaderShimmer 1.2s linear infinite; }
.loader-text { font-size: 10px; color: var(--text-muted); letter-spacing: 5px; text-transform: uppercase; }
@keyframes loaderPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
@keyframes loaderDotPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.5); box-shadow: 0 0 30px var(--neon-cyan), 0 0 60px var(--neon-purple); } }
@keyframes loaderFill { 0% { width: 0; } 100% { width: 100%; } }
@keyframes loaderShimmer { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }

/* ═══════════════════════════════════════════════════
   BRAND SYSTEM
   ═══════════════════════════════════════════════════ */
.brand-name, .hero-brand, .footer-brand-name { direction: ltr; unicode-bidi: isolate; }
.brand-name {
  font-family: 'Space Grotesk', sans-serif; font-weight: 800; letter-spacing: -1px;
  display: inline-flex; align-items: baseline; gap: 3px;
  text-decoration: none; cursor: pointer; position: relative;
}
.brand-main { background: linear-gradient(135deg, var(--white-full), var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.brand-dot {
  display: inline-block; width: 8px; height: 8px; border-radius: 50%;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  box-shadow: 0 0 12px var(--neon-cyan), 0 0 24px var(--neon-purple);
  animation: brandDot 3s var(--ease-smooth) infinite; position: relative; top: -1px;
}
@keyframes brandDot { 0%,100% { transform: scale(1); box-shadow: 0 0 12px var(--neon-cyan), 0 0 24px var(--neon-purple); } 50% { transform: scale(1.4); box-shadow: 0 0 20px var(--neon-cyan), 0 0 44px var(--neon-purple); } }
.brand-sub { font-family: 'Space Grotesk', sans-serif; font-size: 10px; font-weight: 500; color: var(--neon-cyan); letter-spacing: 4px; text-transform: uppercase; margin-left: 6px; opacity: 0.8; }
[data-lang="ar"] .brand-sub { margin-left: 0; margin-right: 6px; }

/* ═══════════════════════════════════════════════════
   NAVBAR — GLASS PREMIUM
   ═══════════════════════════════════════════════════ */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  padding: 16px 36px; display: flex; justify-content: space-between; align-items: center;
  background: var(--bg-nav); backdrop-filter: var(--glass-blur);
  border-bottom: 1px solid var(--border-subtle);
  transition: all 0.5s var(--ease-expo);
}
.navbar.scrolled { padding: 10px 36px; background: var(--bg-nav-scroll); box-shadow: 0 4px 30px rgba(0,0,0,0.15); }
.nav-brand { font-size: 24px; }

.nav-links { display: flex; align-items: center; gap: 28px; list-style: none; }
.nav-links a {
  color: var(--text-muted); text-decoration: none; font-size: 13px; font-weight: 500;
  transition: all 0.4s var(--ease-expo); position: relative; letter-spacing: 0.4px;
  cursor: pointer; font-family: inherit; display: inline-block;
}
.nav-links a:not(.contact-btn):hover { color: var(--neon-cyan); transform: translateY(-2px); }
.nav-links a:not(.contact-btn)::after {
  content: ''; position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%);
  width: 0; height: 2px; border-radius: 1px;
  background: linear-gradient(90deg, var(--neon-cyan), var(--neon-purple));
  box-shadow: 0 0 8px var(--neon-cyan);
  transition: width 0.4s var(--ease-expo);
}
.nav-links a:not(.contact-btn):hover::after { width: 100%; }

.contact-btn {
  padding: 8px 20px !important; border-radius: 24px !important;
  background: linear-gradient(135deg, rgba(0,229,255,0.1), rgba(138,43,226,0.1)) !important;
  border: 1px solid rgba(0,229,255,0.25) !important;
  color: var(--neon-cyan) !important; font-weight: 600 !important;
  display: inline-flex !important; align-items: center; gap: 6px;
  transition: all 0.4s var(--ease-expo) !important; position: relative; overflow: hidden;
}
.contact-btn::after { display: none !important; }
.contact-btn::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); opacity: 0; transition: opacity 0.4s; z-index: -1; }
.contact-btn:hover { color: #fff !important; border-color: transparent !important; transform: translateY(-2px) scale(1.02) !important; box-shadow: 0 8px 28px rgba(0,229,255,0.35); }
.contact-btn:hover::before { opacity: 1; }
.contact-btn .contact-icon-svg { width: 14px; height: 14px; }

.nav-actions { display: flex; align-items: center; gap: 8px; }

.theme-toggle, .lang-btn {
  border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);
  background: var(--glass-bg); color: var(--text-primary);
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: all 0.4s var(--ease-expo); backdrop-filter: blur(10px);
}
.theme-toggle { width: 42px; height: 42px; font-size: 17px; }
.theme-toggle:hover { border-color: var(--neon-cyan); background: var(--glow-cyan); transform: rotate(180deg); }
.lang-btn { padding: 7px 12px; font-size: 12px; font-weight: 600; gap: 5px; }
.lang-btn:hover { border-color: var(--neon-cyan); background: var(--glow-cyan); transform: translateY(-2px); }

.lang-selector { position: relative; }
.lang-dropdown {
  position: absolute; top: calc(100% + 8px); right: 0;
  background: var(--bg-surface); backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-subtle); border-radius: var(--radius-md);
  padding: 6px; min-width: 150px;
  opacity: 0; visibility: hidden; transform: translateY(-12px) scale(0.95);
  transition: all 0.35s var(--ease-back); z-index: 200; transform-origin: top right;
}
[data-lang="ar"] .lang-dropdown { right: auto; left: 0; transform-origin: top left; }
.lang-dropdown.active { opacity: 1; visibility: visible; transform: translateY(0) scale(1); }
.lang-option {
  display: flex; align-items: center; gap: 8px;
  padding: 9px 12px; border-radius: 10px; cursor: pointer;
  font-size: 13px; font-weight: 500; color: var(--text-secondary);
  transition: all 0.3s var(--ease-expo);
  border: none; background: none; width: 100%; text-align: left;
}
[data-lang="ar"] .lang-option { text-align: right; }
.lang-option:hover { background: var(--glass-hover); color: var(--neon-cyan); transform: translateX(3px); }
[data-lang="ar"] .lang-option:hover { transform: translateX(-3px); }
.lang-option.active { color: var(--neon-cyan); background: var(--glow-cyan); }
.lang-flag { font-size: 16px; }

.btn-login {
  padding: 9px 22px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);
  background: var(--glass-bg); color: var(--text-primary); font-size: 13px; font-weight: 500;
  cursor: pointer; transition: all 0.4s var(--ease-expo); backdrop-filter: blur(10px);
  display: flex; align-items: center; gap: 7px; text-decoration: none;
}
.btn-login:hover { border-color: var(--neon-cyan); background: var(--glow-cyan); box-shadow: 0 8px 24px rgba(0,229,255,0.18); transform: translateY(-2px); }

.btn-cta-nav {
  padding: 9px 24px; border: none; border-radius: var(--radius-sm);
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  color: #fff; font-size: 13px; font-weight: 600; cursor: pointer;
  transition: all 0.4s var(--ease-expo); text-decoration: none;
  display: inline-flex; align-items: center; justify-content: center; position: relative; overflow: hidden;
}
.btn-cta-nav::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, var(--neon-purple), var(--neon-pink)); opacity: 0; transition: opacity 0.4s; }
.btn-cta-nav:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 10px 32px rgba(0,229,255,0.35); }
.btn-cta-nav:hover::before { opacity: 1; }
.btn-cta-nav span { position: relative; z-index: 1; }

.mobile-toggle { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 5px; background: none; border: none; }
.mobile-toggle span { width: 22px; height: 2px; background: var(--text-primary); border-radius: 2px; transition: all 0.3s var(--ease-back); }

.user-badge {
  display: flex; align-items: center; gap: 7px; padding: 7px 14px;
  border-radius: 24px; background: linear-gradient(135deg, rgba(0,229,255,0.08), rgba(138,43,226,0.08));
  border: 1px solid rgba(0,229,255,0.2); color: var(--neon-cyan);
  font-size: 12px; font-weight: 600; cursor: pointer;
  transition: all 0.4s var(--ease-expo); text-decoration: none;
}
.user-badge:hover { background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); color: #fff; transform: translateY(-2px); }
.user-avatar { width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); display: grid; place-items: center; font-size: 11px; font-weight: 700; color: #fff; }

/* ═══════════════════════════════════════════════════
   HERO — CINEMATIC ENTRANCE
   ═══════════════════════════════════════════════════ */
.hero {
  position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center;
  padding: 140px 40px 100px; z-index: 1; perspective: 2000px;
}
.hero-content { text-align: center; max-width: 1000px; position: relative; z-index: 2; }

.hero-brand-wrapper {
  display: flex; justify-content: center; margin-bottom: 32px; perspective: 1500px;
  animation: heroReveal 0.9s var(--ease-expo) 0.15s both;
}
@keyframes heroReveal { 0% { opacity: 0; transform: translateY(30px) scale(0.92); filter: blur(16px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }

.hero-brand {
  font-family: 'Space Grotesk', sans-serif; font-size: clamp(52px, 9vw, 100px);
  font-weight: 900; letter-spacing: -3px;
  display: inline-flex; align-items: center; gap: 6px; flex-direction: row; justify-content: center;
  cursor: default; transform-style: preserve-3d;
  animation: heroFloat 7s var(--ease-smooth) infinite;
}
@keyframes heroFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

.hero-brand .letter {
  display: inline-block; position: relative;
  background: linear-gradient(180deg, var(--white-full), var(--text-secondary));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  animation: letterIn 0.7s var(--ease-back) both; transform-origin: bottom;
}
@keyframes letterIn { 0% { opacity: 0; transform: translateY(50px) rotateX(-80deg); filter: blur(8px); } 100% { opacity: 1; transform: translateY(0) rotateX(0); filter: blur(0); } }
.hero-brand .letter:nth-child(1) { animation-delay: 0.2s; }
.hero-brand .letter:nth-child(2) { animation-delay: 0.25s; }
.hero-brand .letter:nth-child(3) { animation-delay: 0.3s; }
.hero-brand .letter:nth-child(4) { animation-delay: 0.35s; }
.hero-brand .letter:nth-child(5) { animation-delay: 0.4s; }
.hero-brand .letter:nth-child(6) { animation-delay: 0.45s; }
.hero-brand .letter:nth-child(7) { animation-delay: 0.5s; }

.hero-brand .dot-divider {
  display: inline-block; width: 14px; height: 14px;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  border-radius: 50%; margin: 0 10px; position: relative; top: -6px;
  box-shadow: 0 0 28px var(--neon-cyan), 0 0 56px var(--neon-purple);
  animation: dotAppear 0.4s var(--ease-back) 0.55s both, brandDot 3s var(--ease-smooth) 1s infinite;
}
@keyframes dotAppear { 0% { opacity: 0; transform: scale(0); } 100% { opacity: 1; transform: scale(1); } }

.hero-brand .marketing-text {
  font-size: clamp(18px, 2.8vw, 30px); font-weight: 500;
  color: var(--neon-cyan); letter-spacing: 8px; text-transform: uppercase;
  margin-left: 8px; position: relative; top: -3px;
  animation: mktReveal 0.7s var(--ease-expo) 0.6s both;
}
@keyframes mktReveal { 0% { opacity: 0; transform: translateX(-20px); letter-spacing: 24px; filter: blur(8px); } 100% { opacity: 0.85; transform: translateX(0); letter-spacing: 8px; filter: blur(0); } }
[data-lang="ar"] .hero-brand .marketing-text { margin-left: 0; margin-right: 8px; }

.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 8px 20px; border-radius: 40px;
  background: rgba(0,229,255,0.06); border: 1px solid rgba(0,229,255,0.15);
  color: var(--neon-cyan); font-size: 12px; font-weight: 500;
  margin-bottom: 28px; backdrop-filter: blur(10px);
  animation: fadeUp 0.6s var(--ease-expo) 0.05s both;
  position: relative; overflow: hidden;
}
.hero-badge::after {
  content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0,229,255,0.15), transparent);
  animation: badgeShine 4s var(--ease-smooth) infinite;
}
@keyframes badgeShine { 0% { left: -100%; } 50%,100% { left: 200%; } }
.pulse-dot { width: 7px; height: 7px; background: var(--neon-teal); border-radius: 50%; box-shadow: 0 0 10px var(--neon-teal); animation: pulse 2s var(--ease-smooth) infinite; }
@keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.6); } }

.hero-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(40px, 6.5vw, 78px); font-weight: 800; line-height: 1.06;
  margin-bottom: 24px; letter-spacing: -2px;
  animation: fadeUp 0.7s var(--ease-expo) 0.7s both;
}
[data-lang="ar"] .hero-title { font-family: 'Noto Sans Arabic', sans-serif; letter-spacing: 0; }
[data-lang="zh"] .hero-title { font-family: 'Noto Sans SC', sans-serif; letter-spacing: 0; }
.hero-title .line-1 { display: block; background: linear-gradient(135deg, var(--white-full), var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.hero-title .line-2 {
  display: block;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple), var(--neon-pink), var(--neon-cyan));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-size: 300% auto; animation: gradShift 5s var(--ease-smooth) infinite;
}
@keyframes gradShift { 0%,100% { background-position: 0% center; } 50% { background-position: 200% center; } }

.hero-desc {
  font-size: 17px; line-height: 1.75; color: var(--text-secondary);
  max-width: 620px; margin: 0 auto 40px; font-weight: 400;
  animation: fadeUp 0.7s var(--ease-expo) 0.85s both;
}

.hero-buttons {
  display: flex; justify-content: center; gap: 16px; margin-bottom: 56px;
  animation: fadeUp 0.7s var(--ease-expo) 1.0s both;
}

.btn-hero-primary {
  padding: 15px 36px; border: none; border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  color: #fff; font-size: 15px; font-weight: 600; cursor: pointer;
  transition: all 0.4s var(--ease-expo); position: relative; overflow: hidden;
  display: flex; align-items: center; gap: 9px; text-decoration: none;
}
.btn-hero-primary::before {
  content: ''; position: absolute; top: 50%; left: 50%; width: 0; height: 0;
  border-radius: 50%; background: rgba(255,255,255,0.2);
  transform: translate(-50%,-50%); transition: all 0.5s var(--ease-expo);
}
.btn-hero-primary:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 20px 60px rgba(0,229,255,0.4); }
.btn-hero-primary:hover::before { width: 400px; height: 400px; }
.btn-hero-primary svg, .btn-hero-primary span { position: relative; z-index: 1; }

.btn-hero-secondary {
  padding: 15px 36px; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);
  background: var(--glass-bg); color: var(--text-primary); font-size: 15px; font-weight: 500;
  cursor: pointer; transition: all 0.4s var(--ease-expo); backdrop-filter: blur(10px);
  display: flex; align-items: center; gap: 9px;
}
.btn-hero-secondary:hover { border-color: var(--border-hover); background: var(--glass-hover); transform: translateY(-3px); box-shadow: 0 12px 36px rgba(0,0,0,0.12); }

@keyframes fadeUp { 0% { opacity: 0; transform: translateY(30px); } 100% { opacity: 1; transform: translateY(0); } }

/* ═══════════════════════════════════════════════════
   HERO PHONE VISUAL
   ═══════════════════════════════════════════════════ */
.hero-visual {
  position: relative; animation: fadeUp 1s var(--ease-expo) 1.15s both; perspective: 1500px;
}
.phone-container {
  position: relative; width: 300px; height: 610px; margin: 0 auto;
  transform-style: preserve-3d; animation: phoneFloat 8s var(--ease-smooth) infinite;
}
@keyframes phoneFloat { 0%,100% { transform: rotateY(-6deg) rotateX(4deg) translateY(0); } 50% { transform: rotateY(6deg) rotateX(-2deg) translateY(-20px); } }
.phone-frame {
  width: 100%; height: 100%; background: var(--phone-bg); border-radius: 36px;
  border: 1.5px solid var(--border-subtle); overflow: hidden; position: relative;
  box-shadow: var(--shadow-deep), 0 0 50px rgba(0,229,255,0.1);
  transition: all 0.6s var(--ease-expo);
}
.phone-notch { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 110px; height: 28px; border-radius: 0 0 18px 18px; z-index: 10; }
[data-theme="dark"] .phone-notch { background: #000; }
[data-theme="light"] .phone-notch { background: #c8cdd8; }
.phone-screen { width: 100%; height: 100%; padding: 36px 18px 18px; background: var(--phone-screen); overflow: hidden; transition: background 0.6s; }
.phone-content { text-align: center; }
.phone-logo-small { font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; color: var(--neon-cyan); margin-bottom: 14px; letter-spacing: 1.5px; }
.phone-stats { display: flex; justify-content: space-around; margin: 18px 0; }
.phone-stat { text-align: center; }
.phone-stat-value { font-size: 20px; font-weight: 800; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.phone-stat-label { font-size: 8px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; margin-top: 3px; }
.phone-chart { height: 110px; margin: 18px 0; display: flex; align-items: flex-end; justify-content: center; gap: 5px; }
.chart-bar {
  width: 16px; border-radius: 5px 5px 0 0;
  background: linear-gradient(180deg, var(--neon-cyan), rgba(0,229,255,0.15));
  animation: barGrow 2.5s var(--ease-smooth) infinite;
}
@keyframes barGrow { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(0.55); } }
.chart-bar:nth-child(1) { height: 38px; }
.chart-bar:nth-child(2) { height: 60px; animation-delay: 0.12s; }
.chart-bar:nth-child(3) { height: 42px; animation-delay: 0.24s; }
.chart-bar:nth-child(4) { height: 76px; animation-delay: 0.36s; background: linear-gradient(180deg, var(--neon-purple), rgba(138,43,226,0.15)); }
.chart-bar:nth-child(5) { height: 56px; animation-delay: 0.48s; }
.chart-bar:nth-child(6) { height: 86px; animation-delay: 0.6s; background: linear-gradient(180deg, var(--neon-pink), rgba(255,46,209,0.15)); }
.chart-bar:nth-child(7) { height: 66px; animation-delay: 0.72s; }
.chart-bar:nth-child(8) { height: 104px; animation-delay: 0.84s; background: linear-gradient(180deg, var(--neon-teal), rgba(0,255,198,0.15)); }

.phone-notification {
  background: var(--notif-bg); border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm); padding: 10px; display: flex; align-items: center; gap: 9px;
  margin: 8px 0; animation: slideNotif 3.5s var(--ease-smooth) infinite;
  transition: all 0.6s;
}
@keyframes slideNotif { 0%,100% { transform: translateX(0); opacity: 1; } 50% { transform: translateX(4px); opacity: 0.85; } }
.notif-icon { width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); display: grid; place-items: center; font-size: 14px; flex-shrink: 0; }
.notif-text { text-align: left; }
[data-lang="ar"] .notif-text { text-align: right; }
.notif-title { font-size: 10px; font-weight: 600; color: var(--text-primary); }
.notif-sub { font-size: 8px; color: var(--text-muted); margin-top: 1px; }

.float-element {
  position: absolute; padding: 10px 16px; border-radius: var(--radius-sm);
  background: var(--bg-card); backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-subtle); font-size: 11px; font-weight: 500;
  white-space: nowrap; animation: floatEl 5s var(--ease-smooth) infinite;
  box-shadow: var(--shadow-card); color: var(--text-primary);
}
@keyframes floatEl { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
.float-1 { top: 75px; left: -150px; }
.float-2 { top: 190px; right: -170px; animation-delay: 0.8s; }
.float-3 { bottom: 140px; left: -130px; animation-delay: 1.6s; }
.float-4 { bottom: 75px; right: -150px; animation-delay: 0.4s; }
.fe-icon { margin-right: 6px; }
.fe-value { color: var(--neon-teal); font-weight: 700; }

/* ═══════════════════════════════════════════════════
   STATS BAR
   ═══════════════════════════════════════════════════ */
.stats-bar { position: relative; z-index: 2; padding: 36px; display: flex; justify-content: center; gap: 54px; flex-wrap: wrap; }
.stat-item { text-align: center; }
.stat-number {
  font-family: 'Space Grotesk', sans-serif; font-size: 40px; font-weight: 800;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  display: inline-block; transition: transform 0.4s var(--ease-back);
}
.stat-item:hover .stat-number { transform: scale(1.1) translateY(-3px); }
.stat-label { font-size: 12px; color: var(--text-muted); margin-top: 4px; }

/* ═══════════════════════════════════════════════════
   SECTIONS — GLASS PREMIUM
   ═══════════════════════════════════════════════════ */
.section { position: relative; z-index: 1; padding: 110px 40px; }
.section-header { text-align: center; max-width: 680px; margin: 0 auto 64px; }
.section-tag {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 5px 14px; border-radius: 24px;
  background: rgba(138,43,226,0.08); border: 1px solid rgba(138,43,226,0.18);
  color: var(--neon-purple); font-size: 11px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 2.5px; margin-bottom: 18px;
  transition: all 0.3s var(--ease-back);
}
.section-tag:hover { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(138,43,226,0.2); }
.section-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(30px, 4.5vw, 50px); font-weight: 800; line-height: 1.12;
  margin-bottom: 16px; letter-spacing: -1.5px; color: var(--text-primary);
}
[data-lang="ar"] .section-title { font-family: 'Noto Sans Arabic', sans-serif; letter-spacing: 0; }
[data-lang="zh"] .section-title { font-family: 'Noto Sans SC', sans-serif; letter-spacing: 0; }
.section-title span { background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.section-desc { font-size: 16px; color: var(--text-muted); line-height: 1.75; }

/* ═══════════════════════════════════════════════════
   FEATURE CARDS — GLASSMORPHISM
   ═══════════════════════════════════════════════════ */
.features-grid { max-width: 1160px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.feature-card {
  background: var(--bg-card); backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 36px 28px;
  transition: all 0.5s var(--ease-expo); position: relative; overflow: hidden;
  opacity: 0; transform: translateY(24px);
}
.feature-card.visible { opacity: 1; transform: translateY(0); }
.feature-card::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), var(--glow-cyan), transparent 45%);
  opacity: 0; transition: opacity 0.4s; pointer-events: none;
}
.feature-card:hover { transform: translateY(-10px); border-color: var(--border-hover); box-shadow: var(--shadow-deep), 0 0 36px rgba(0,229,255,0.06); }
.feature-card:hover::before { opacity: 1; }
.feature-icon {
  width: 56px; height: 56px; border-radius: var(--radius-md);
  display: grid; place-items: center; font-size: 26px; margin-bottom: 20px;
  transition: all 0.4s var(--ease-back);
}
.feature-card:hover .feature-icon { transform: scale(1.12) rotate(-6deg); }
.feature-icon.blue { background: rgba(0,229,255,0.08); }
.feature-icon.purple { background: rgba(138,43,226,0.08); }
.feature-icon.pink { background: rgba(255,46,209,0.08); }
.feature-icon.green { background: rgba(0,255,198,0.08); }
.feature-title { font-family: 'Space Grotesk', sans-serif; font-size: 19px; font-weight: 700; margin-bottom: 10px; color: var(--text-primary); }
.feature-text { font-size: 13px; color: var(--text-muted); line-height: 1.7; }

/* ═══════════════════════════════════════════════════
   EXPERIENCE PHONES
   ═══════════════════════════════════════════════════ */
.phone-experience { position: relative; z-index: 1; padding: 0 40px 110px; }
.experience-wrapper { max-width: 1160px; margin: 0 auto; }
.exp-phone-section {
  display: flex; align-items: center; gap: 70px; margin-bottom: 140px;
  opacity: 0; transform: translateY(24px);
  transition: opacity 0.6s var(--ease-expo), transform 0.6s var(--ease-expo);
}
.exp-phone-section.visible { opacity: 1; transform: translateY(0); }
.exp-phone-section:nth-child(even) { flex-direction: row-reverse; }
.exp-phone-visual { flex: 0 0 280px; perspective: 1000px; }
.exp-phone-frame {
  width: 260px; height: 520px; background: var(--phone-bg); border-radius: 32px;
  border: 1.5px solid var(--border-subtle); overflow: hidden; position: relative;
  box-shadow: var(--shadow-card); transform-style: preserve-3d;
  transition: transform 0.7s var(--ease-expo);
}
.exp-phone-section:hover .exp-phone-frame { transform: rotateY(6deg) rotateX(-4deg) scale(1.03); box-shadow: var(--shadow-deep), 0 0 40px rgba(0,229,255,0.1); }
.exp-screen {
  width: 100%; height: 100%; background: var(--phone-screen);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 44px 16px 16px;
}
.exp-screen-icon { font-size: 44px; margin-bottom: 12px; animation: iconPulse 3.5s var(--ease-smooth) infinite; }
@keyframes iconPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15) rotate(4deg); } }
.exp-screen-title {
  font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700; text-align: center; margin-bottom: 18px;
  background: linear-gradient(135deg, var(--white-full), var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.mini-ui { width: 100%; }
.mini-channel { display: flex; align-items: center; gap: 9px; padding: 9px 10px; background: var(--notif-bg); border-radius: 10px; margin-bottom: 7px; }
.mini-channel-icon { width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; font-size: 14px; }
.mini-channel-name { font-size: 10px; font-weight: 600; color: var(--text-primary); }
.mini-channel-stat { font-size: 8px; color: var(--text-muted); }
.mini-channel-status { margin-left: auto; width: 7px; height: 7px; border-radius: 50%; background: var(--neon-teal); box-shadow: 0 0 6px var(--neon-teal); }
[data-lang="ar"] .mini-channel-status { margin-left: 0; margin-right: auto; }
.mini-video-item { display: flex; align-items: center; gap: 9px; padding: 7px 9px; background: var(--notif-bg); border-radius: 9px; margin-bottom: 5px; }
.mini-thumb { width: 46px; height: 32px; border-radius: 5px; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); opacity: 0.5; display: grid; place-items: center; font-size: 11px; }
.mini-vid-info { flex: 1; }
.mini-vid-title { font-size: 8px; font-weight: 600; color: var(--text-primary); }
.mini-vid-views { font-size: 7px; color: var(--text-muted); margin-top: 1px; }
.mini-chat { width: 100%; }
.mini-msg { padding: 7px 10px; border-radius: 10px; font-size: 9px; margin-bottom: 5px; max-width: 80%; }
.mini-msg.user { background: rgba(0,229,255,0.12); color: var(--neon-cyan); margin-left: auto; border-bottom-right-radius: 3px; }
[data-lang="ar"] .mini-msg.user { margin-left: 0; margin-right: auto; border-bottom-right-radius: 10px; border-bottom-left-radius: 3px; }
.mini-msg.ai { background: rgba(138,43,226,0.12); color: var(--neon-purple); border-bottom-left-radius: 3px; }
[data-lang="ar"] .mini-msg.ai { border-bottom-left-radius: 10px; border-bottom-right-radius: 3px; }
.exp-content { flex: 1; }
.exp-number { font-family: 'Space Grotesk', sans-serif; font-size: 72px; font-weight: 900; line-height: 1; margin-bottom: 14px; background: linear-gradient(135deg, rgba(0,229,255,0.18), rgba(138,43,226,0.18)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.exp-title { font-family: 'Space Grotesk', sans-serif; font-size: 34px; font-weight: 700; margin-bottom: 16px; letter-spacing: -1px; color: var(--text-primary); }
[data-lang="ar"] .exp-title { font-family: 'Noto Sans Arabic', sans-serif; letter-spacing: 0; }
.exp-text { font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 22px; }
.exp-features { list-style: none; }
.exp-features li {
  display: flex; align-items: center; gap: 10px; padding: 9px 0; font-size: 13px;
  color: var(--text-secondary); border-bottom: 1px solid var(--border-subtle);
  transition: all 0.3s var(--ease-back);
}
.exp-features li:hover { transform: translateX(5px); color: var(--neon-cyan); }
[data-lang="ar"] .exp-features li:hover { transform: translateX(-5px); }
.exp-features li:last-child { border-bottom: none; }
.exp-check { width: 22px; height: 22px; border-radius: 7px; background: var(--glow-cyan); display: grid; place-items: center; color: var(--neon-cyan); font-size: 11px; flex-shrink: 0; transition: all 0.3s var(--ease-back); }
.exp-features li:hover .exp-check { background: var(--neon-cyan); color: #fff; transform: scale(1.1) rotate(360deg); }

/* ═══════════════════════════════════════════════════
   PRICING — LUXURY CARDS
   ═══════════════════════════════════════════════════ */
.pricing-grid { max-width: 1260px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; align-items: stretch; }
.pricing-card {
  background: var(--bg-card); backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 36px 24px;
  transition: all 0.5s var(--ease-expo); position: relative; overflow: hidden;
  display: flex; flex-direction: column;
  opacity: 0; transform: translateY(24px);
}
.pricing-card.visible { opacity: 1; transform: translateY(0); }
.pricing-card.featured { border-color: rgba(0,229,255,0.25); background: rgba(0,229,255,0.03); }
.pricing-card.featured.visible { transform: scale(1.03); }
.pricing-card:hover { transform: translateY(-12px); border-color: var(--border-hover); box-shadow: var(--shadow-deep), 0 0 44px rgba(0,229,255,0.06); }
.pricing-card.featured:hover { transform: translateY(-12px); }
.pricing-popular {
  position: absolute; top: 18px; right: 18px;
  padding: 4px 12px; border-radius: 16px;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #fff;
  animation: popGlow 2.5s var(--ease-smooth) infinite;
}
@keyframes popGlow { 0%,100% { box-shadow: 0 0 8px rgba(0,229,255,0.3); } 50% { box-shadow: 0 0 20px rgba(0,229,255,0.5), 0 0 36px rgba(138,43,226,0.3); } }
[data-lang="ar"] .pricing-popular { right: auto; left: 18px; }
.pricing-name { font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; margin-bottom: 6px; color: var(--text-primary); }
.pricing-desc { font-size: 12px; color: var(--text-muted); margin-bottom: 22px; line-height: 1.5; }
.pricing-price { margin-bottom: 26px; }
.price-amount { font-family: 'Space Grotesk', sans-serif; font-size: 44px; font-weight: 800; letter-spacing: -2px; color: var(--text-primary); }
.price-currency { font-size: 16px; font-weight: 600; color: var(--text-secondary); }
.price-period { font-size: 13px; color: var(--text-muted); }
.pricing-features { list-style: none; margin-bottom: 26px; flex: 1; }
.pricing-features li { display: flex; align-items: center; gap: 9px; padding: 7px 0; font-size: 12px; color: var(--text-secondary); transition: transform 0.3s var(--ease-back); }
.pricing-features li:hover { transform: translateX(3px); }
[data-lang="ar"] .pricing-features li:hover { transform: translateX(-3px); }
.pricing-features .check { color: var(--check-color); font-size: 13px; }
.pricing-features .cross { color: var(--cross-color); font-size: 13px; }
.btn-pricing {
  width: 100%; padding: 13px; border-radius: var(--radius-md); font-size: 13px; font-weight: 600;
  cursor: pointer; transition: all 0.4s var(--ease-expo); text-align: center; text-decoration: none;
  display: inline-block; font-family: inherit; position: relative; overflow: hidden;
}
.btn-pricing.primary { background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); border: none; color: #fff; }
.btn-pricing.primary:hover { box-shadow: 0 16px 44px rgba(0,229,255,0.35); transform: translateY(-2px); }
.btn-pricing.secondary { background: var(--glass-bg); border: 1px solid var(--border-subtle); color: var(--text-primary); }
.btn-pricing.secondary:hover { border-color: var(--border-hover); background: var(--glow-cyan); transform: translateY(-2px); }

/* ═══════════════════════════════════════════════════
   HOW IT WORKS — GLOWING TIMELINE
   ═══════════════════════════════════════════════════ */
.how-it-works { max-width: 860px; margin: 0 auto; }
.step-item {
  display: flex; gap: 28px; margin-bottom: 56px; position: relative;
  opacity: 0; transform: translateX(-24px); transition: opacity 0.6s var(--ease-expo), transform 0.6s var(--ease-expo);
}
[data-lang="ar"] .step-item { transform: translateX(40px); }
.step-item.visible { opacity: 1; transform: translateX(0) !important; }
.step-item::before {
  content: ''; position: absolute; left: 28px; top: 56px; bottom: -56px; width: 2px;
  background: linear-gradient(180deg, rgba(0,229,255,0.3), transparent);
}
[data-lang="ar"] .step-item::before { left: auto; right: 28px; }
.step-item:last-child::before { display: none; }
.step-number {
  width: 56px; height: 56px; border-radius: 18px;
  background: var(--glow-cyan); border: 1px solid rgba(0,229,255,0.18);
  display: grid; place-items: center; font-family: 'Space Grotesk', sans-serif;
  font-size: 22px; font-weight: 800; color: var(--neon-cyan); flex-shrink: 0;
  transition: all 0.4s var(--ease-back);
}
.step-item:hover .step-number { transform: scale(1.12) rotate(360deg); background: var(--neon-cyan); color: #fff; box-shadow: 0 0 28px rgba(0,229,255,0.4); }
.step-content { flex: 1; padding-top: 4px; }
.step-title { font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; margin-bottom: 7px; color: var(--text-primary); }
[data-lang="ar"] .step-title { font-family: 'Noto Sans Arabic', sans-serif; }
.step-text { font-size: 14px; color: var(--text-muted); line-height: 1.7; }

/* ═══════════════════════════════════════════════════
   TESTIMONIALS
   ═══════════════════════════════════════════════════ */
.testimonials-grid { max-width: 1060px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.testimonial-card {
  background: var(--bg-card); backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px;
  transition: all 0.4s var(--ease-expo);
}
.testimonial-card:hover { transform: translateY(-7px); border-color: var(--border-hover); box-shadow: var(--shadow-card); }
.testimonial-stars { color: #fbbf24; font-size: 13px; margin-bottom: 14px; letter-spacing: 2px; transition: transform 0.3s var(--ease-back); }
.testimonial-card:hover .testimonial-stars { transform: scale(1.08); }
.testimonial-text { font-size: 13px; color: var(--text-secondary); line-height: 1.7; margin-bottom: 18px; font-style: italic; }
.testimonial-author { display: flex; align-items: center; gap: 10px; }
.testimonial-avatar {
  width: 38px; height: 38px; border-radius: var(--radius-sm);
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  display: grid; place-items: center; font-weight: 700; font-size: 15px; color: #fff;
  transition: all 0.3s var(--ease-back);
}
.testimonial-card:hover .testimonial-avatar { transform: scale(1.08) rotate(-6deg); }
.testimonial-name { font-size: 13px; font-weight: 600; color: var(--text-primary); }
.testimonial-role { font-size: 11px; color: var(--text-muted); }

/* ═══════════════════════════════════════════════════
   FINAL CTA — CINEMATIC
   ═══════════════════════════════════════════════════ */
.cta-section { position: relative; z-index: 1; padding: 110px 40px; text-align: center; }
.cta-box {
  max-width: 780px; margin: 0 auto; padding: 72px 56px; border-radius: 32px;
  background: rgba(0,229,255,0.03); border: 1px solid rgba(0,229,255,0.08);
  position: relative; overflow: hidden;
}
.cta-box::before {
  content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
  background: conic-gradient(from 0deg, transparent, rgba(0,229,255,0.06), transparent 30%);
  animation: ctaRotate 18s linear infinite;
}
@keyframes ctaRotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
.cta-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(28px, 3.8vw, 44px); font-weight: 800; margin-bottom: 16px;
  position: relative; letter-spacing: -1px; color: var(--text-primary);
}
[data-lang="ar"] .cta-title { font-family: 'Noto Sans Arabic', sans-serif; letter-spacing: 0; }
.cta-desc { font-size: 16px; color: var(--text-muted); margin-bottom: 32px; position: relative; max-width: 480px; margin-left: auto; margin-right: auto; }
.cta-buttons { display: flex; justify-content: center; gap: 14px; position: relative; }

/* ═══════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════ */
.footer { position: relative; z-index: 1; border-top: 1px solid var(--border-subtle); padding: 72px 40px 28px; }
.footer-grid { max-width: 1160px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 44px; margin-bottom: 54px; }
.footer-brand p { font-size: 13px; color: var(--text-muted); line-height: 1.7; max-width: 280px; }
.footer-brand-name { font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 800; margin-bottom: 14px; display: inline-block; letter-spacing: -1px; background: linear-gradient(135deg, var(--white-full), var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.footer-brand-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple)); margin: 0 3px; box-shadow: 0 0 8px var(--neon-cyan); animation: brandDot 3s var(--ease-smooth) infinite; }
.footer-social { display: flex; gap: 8px; margin-top: 18px; }
.social-link {
  width: 38px; height: 38px; border-radius: var(--radius-sm);
  background: var(--glass-bg); border: 1px solid var(--border-subtle);
  display: grid; place-items: center; color: var(--text-muted); text-decoration: none;
  transition: all 0.3s var(--ease-back); font-size: 15px; cursor: pointer;
}
.social-link:hover { border-color: var(--neon-cyan); color: var(--neon-cyan); background: var(--glow-cyan); transform: translateY(-3px); }
.footer-col h4 { font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; margin-bottom: 18px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--text-primary); }
.footer-col ul { list-style: none; }
.footer-col ul li { margin-bottom: 9px; }
.footer-col ul a { color: var(--text-muted); text-decoration: none; font-size: 13px; transition: all 0.3s; cursor: pointer; display: inline-block; }
.footer-col ul a:hover { color: var(--neon-cyan); transform: translateX(3px); }
[data-lang="ar"] .footer-col ul a:hover { transform: translateX(-3px); }
.footer-bottom { max-width: 1160px; margin: 0 auto; padding-top: 24px; border-top: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-faint); }

/* ═══════════════════════════════════════════════════
   FLOATING CONTACT BUTTON
   ═══════════════════════════════════════════════════ */
.floating-contact-btn {
  position: fixed; bottom: 28px; right: 28px;
  width: 58px; height: 58px; border-radius: 50%;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  border: none; color: #fff; cursor: pointer;
  display: grid; place-items: center;
  box-shadow: 0 8px 36px rgba(0,229,255,0.4);
  z-index: 999; transition: all 0.4s var(--ease-back);
  animation: fabPulse 3s var(--ease-smooth) infinite;
}
[data-lang="ar"] .floating-contact-btn { right: auto; left: 28px; }
.floating-contact-btn:hover { transform: scale(1.12) translateY(-4px); box-shadow: 0 20px 52px rgba(0,229,255,0.5); }
.floating-contact-btn svg { width: 24px; height: 24px; }
@keyframes fabPulse { 0%,100% { box-shadow: 0 8px 36px rgba(0,229,255,0.4), 0 0 0 0 rgba(0,229,255,0.4); } 50% { box-shadow: 0 8px 36px rgba(0,229,255,0.4), 0 0 0 16px rgba(0,229,255,0); } }
.floating-contact-btn .tooltip {
  position: absolute; right: calc(100% + 12px); top: 50%; transform: translateY(-50%) scale(0.9);
  background: var(--bg-card); backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle); color: var(--text-primary);
  padding: 8px 14px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 600;
  white-space: nowrap; opacity: 0; visibility: hidden;
  transition: all 0.3s var(--ease-back); pointer-events: none;
}
[data-lang="ar"] .floating-contact-btn .tooltip { right: auto; left: calc(100% + 12px); }
.floating-contact-btn:hover .tooltip { opacity: 1; visibility: visible; transform: translateY(-50%) scale(1); }

/* ═══════════════════════════════════════════════════
   TOAST / NOTIFICATION
   ═══════════════════════════════════════════════════ */
.toast {
  position: fixed; top: 80px; right: 18px;
  padding: 14px 22px; background: var(--bg-card); backdrop-filter: var(--glass-blur);
  border: 1px solid rgba(0,229,255,0.2); border-radius: var(--radius-md);
  color: var(--text-primary); font-size: 13px; z-index: 100001;
  animation: toastIn 0.5s var(--ease-back); box-shadow: var(--shadow-card);
  max-width: 340px; transition: all 0.4s;
}
[data-lang="ar"] .toast { right: auto; left: 18px; }
@keyframes toastIn { 0% { opacity: 0; transform: translateY(-24px) scale(0.85); } 100% { opacity: 1; transform: translateY(0) scale(1); } }

/* ═══════════════════════════════════════════════════
   REVEAL ANIMATION
   ═══════════════════════════════════════════════════ */
.reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s var(--ease-expo), transform 0.6s var(--ease-expo); }
@media (prefers-reduced-motion: reduce) { .reveal, .feature-card, .pricing-card, .step-item, .exp-phone-section { opacity: 1 !important; transform: none !important; transition: none !important; } }
.reveal.visible { opacity: 1; transform: translateY(0); }

/* ═══════════════════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════════════════ */
@media (max-width: 1024px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
  .exp-phone-section, .exp-phone-section:nth-child(even) { flex-direction: column !important; text-align: center; }
  .exp-phone-visual { flex: none; }
  .testimonials-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .navbar { padding: 10px 18px; }
  .nav-brand { font-size: 20px; }
  .nav-links { display: none; position: absolute; top: 100%; left: 0; right: 0; background: var(--bg-nav-scroll); backdrop-filter: var(--glass-blur); flex-direction: column; padding: 18px; gap: 14px; border-bottom: 1px solid var(--border-subtle); }
  .nav-links.active { display: flex; }
  .mobile-toggle { display: flex; }
  .btn-login { display: none; }
  .hero { padding: 100px 18px 60px; }
  .hero-brand { font-size: clamp(36px, 12vw, 56px); }
  .hero-brand .marketing-text { font-size: 13px; letter-spacing: 4px; }
  .hero-buttons { flex-direction: column; align-items: center; }
  .section { padding: 72px 18px; }
  .features-grid, .testimonials-grid { grid-template-columns: 1fr; }
  .pricing-grid { grid-template-columns: 1fr; max-width: 380px; margin: 0 auto; }
  .pricing-card.featured, .pricing-card.featured.visible { transform: none; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 26px; }
  .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
  .phone-container { width: 230px; height: 460px; }
  .float-element { display: none; }
  .stats-bar { gap: 26px; }
  .stat-number { font-size: 30px; }
  .cta-box { padding: 44px 24px; }
  .cta-buttons { flex-direction: column; align-items: center; }
  .exp-phone-frame { width: 230px; height: 460px; }
  .floating-contact-btn { bottom: 18px; right: 18px; width: 52px; height: 52px; }
  [data-lang="ar"] .floating-contact-btn { right: auto; left: 18px; }
}
</style>

<!-- No-JS and failsafe visibility -->
<noscript><style>
.reveal, .feature-card, .pricing-card, .step-item, .exp-phone-section,
.hero-brand-wrapper, .hero-badge, .hero-title, .hero-desc, .hero-buttons, .hero-visual,
.hero-brand .letter, .hero-brand .dot-divider, .hero-brand .marketing-text {
  opacity: 1 !important; transform: none !important; animation: none !important;
}
.loader { display: none !important; }
</style></noscript>
<style>
/* Ultimate failsafe: if body gets .loaded class, ensure key elements are never invisible */
body.loaded .hero-brand-wrapper,
body.loaded .hero-badge,
body.loaded .hero-title,
body.loaded .hero-desc,
body.loaded .hero-buttons,
body.loaded .hero-visual,
body.loaded .hero-brand .letter,
body.loaded .hero-brand .dot-divider,
body.loaded .hero-brand .marketing-text { opacity: 1; }
</style>
</head>
<body>

<!-- ═══════════════════════════════════════════
     CURSOR GLOW
     ═══════════════════════════════════════════ -->
<div class="cursor-glow" id="cursorGlow"></div>

<!-- ═══════════════════════════════════════════
     LOADING SCREEN
     ═══════════════════════════════════════════ -->
<div class="loader" id="loadingScreen">
  <div class="loader-brand"><span class="loader-brand-text">Tenvora</span><span class="loader-dot"></span></div>
  <div class="loader-bar"><div class="loader-fill"></div></div>
  <div class="loader-text" data-i18n="loading">Loading Experience</div>
</div>

<!-- ═══════════════════════════════════════════
     CINEMATIC BACKGROUND
     ═══════════════════════════════════════════ -->
<div class="scene-bg" aria-hidden="true">
  <div class="scene-grid"></div>
  <div class="scene-orb orb-1"></div>
  <div class="scene-orb orb-2"></div>
  <div class="scene-orb orb-3"></div>
  <div class="scene-noise"></div>
</div>

<!-- ═══════════════════════════════════════════
     NAVBAR
     ═══════════════════════════════════════════ -->
<nav class="navbar" id="navbar">
  <a href="#" class="brand-name nav-brand" data-text="Tenvora">
    <span class="brand-main">Tenvora</span><span class="brand-dot"></span><span class="brand-sub">Marketing</span>
  </a>
  <ul class="nav-links" id="navLinks">
    <li><a href="#features" data-i18n="nav_features">Features</a></li>
    <li><a href="#experience" data-i18n="nav_experience">Experience</a></li>
    <li><a href="#pricing" data-i18n="nav_pricing">Pricing</a></li>
    <li><a href="#how" data-i18n="nav_how">How It Works</a></li>
    <li><a href="#testimonials" data-i18n="nav_reviews">Reviews</a></li>
    <li>
      <a href="contact/index.html" class="contact-btn" onclick="openContactChat(event)">
        <svg class="contact-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span data-i18n="nav_contact">Contact Us</span>
      </a>
    </li>
  </ul>
  <div class="nav-actions">
    <button class="theme-toggle" id="themeToggle" onclick="toggleTheme()" title="Toggle theme"><span id="themeIcon">🌙</span></button>
    <div class="lang-selector">
      <button class="lang-btn" onclick="toggleLangDropdown()"><span id="currentLangFlag">🇺🇸</span><span id="currentLangName">EN</span><span style="font-size:9px;">▼</span></button>
      <div class="lang-dropdown" id="langDropdown">
        <button class="lang-option active" onclick="setLanguage('en')"><span class="lang-flag">🇺🇸</span> English</button>
        <button class="lang-option" onclick="setLanguage('ar')"><span class="lang-flag">🇪🇬</span> العربية</button>
        <button class="lang-option" onclick="setLanguage('zh')"><span class="lang-flag">🇨🇳</span> 中文</button>
      </div>
    </div>
    <div id="authButtons">
      <a href="index.html" class="btn-login" onclick="event.preventDefault(); startPrimaryTrial();">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
        <span data-i18n="nav_signin">Sign In</span>
      </a>
      <a href="index.html" class="btn-cta-nav" onclick="event.preventDefault(); startPrimaryTrial();"><span data-i18n="nav_getstarted">Get Started</span></a>
    </div>
    <button class="mobile-toggle" id="mobileToggle" onclick="toggleMobile()"><span></span><span></span><span></span></button>
  </div>
</nav>

<!-- ═══════════════════════════════════════════
     HERO
     ═══════════════════════════════════════════ -->
<section class="hero" id="hero">
  <div class="hero-content">
    <div class="hero-brand-wrapper">
      <h1 class="hero-brand">
        <span class="letter">T</span><span class="letter">e</span><span class="letter">n</span><span class="letter">v</span><span class="letter">o</span><span class="letter">r</span><span class="letter">a</span>
        <span class="dot-divider"></span>
        <span class="marketing-text">Marketing</span>
      </h1>
    </div>
    <div class="hero-badge"><span class="pulse-dot"></span><span data-i18n="hero_badge">AI-Powered Marketing Platform — Now Live</span></div>
    <h2 class="hero-title">
      <span class="line-1" data-i18n="hero_line1">Revolutionize Your</span>
      <span class="line-2" data-i18n="hero_line2">Social Media Empire</span>
    </h2>
    <p class="hero-desc" data-i18n="hero_desc">Leverage cutting-edge artificial intelligence to automate, create, and scale your social media presence across Instagram, YouTube, and TikTok—effortlessly.</p>
    <div class="hero-buttons">
      <a href="index.html" class="btn-hero-primary" onclick="event.preventDefault(); startPrimaryTrial();">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        <span data-i18n="hero_cta1">Start Growing</span>
      </a>
      <button class="btn-hero-secondary" onclick="document.getElementById('pricing').scrollIntoView({behavior:'smooth'})">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span data-i18n="hero_cta2">View Plans</span>
      </button>
    </div>
    <div class="hero-visual">
      <div class="phone-container" id="heroPhone">
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <div class="phone-content">
              <div class="phone-logo-small">⚡ TENVORA</div>
              <div class="phone-stats">
                <div class="phone-stat"><div class="phone-stat-value">24K</div><div class="phone-stat-label" data-i18n="phone_followers">Followers</div></div>
                <div class="phone-stat"><div class="phone-stat-value">1.2M</div><div class="phone-stat-label" data-i18n="phone_views">Views</div></div>
                <div class="phone-stat"><div class="phone-stat-value">89%</div><div class="phone-stat-label" data-i18n="phone_growth">Growth</div></div>
              </div>
              <div class="phone-chart"><div class="chart-bar"></div><div class="chart-bar"></div><div class="chart-bar"></div><div class="chart-bar"></div><div class="chart-bar"></div><div class="chart-bar"></div><div class="chart-bar"></div><div class="chart-bar"></div></div>
              <div class="phone-notification"><div class="notif-icon">📈</div><div class="notif-text"><div class="notif-title" data-i18n="notif1_title">Video Went Viral!</div><div class="notif-sub" data-i18n="notif1_sub">+50K views in 2 hours</div></div></div>
              <div class="phone-notification" style="animation-delay:1.5s;"><div class="notif-icon">🤖</div><div class="notif-text"><div class="notif-title" data-i18n="notif2_title">AI Replied to 142 Comments</div><div class="notif-sub" data-i18n="notif2_sub">Customer satisfaction: 98%</div></div></div>
            </div>
          </div>
        </div>
        <div class="float-element float-1"><span class="fe-icon">📊</span> <span data-i18n="float_engagement">Engagement</span> <span class="fe-value">+247%</span></div>
        <div class="float-element float-2"><span class="fe-icon">🎯</span> <span data-i18n="float_reach">Reach</span> <span class="fe-value">1.2M</span></div>
        <div class="float-element float-3"><span class="fe-icon">🤖</span> <span data-i18n="float_ai">AI Active</span> <span class="fe-value">24/7</span></div>
        <div class="float-element float-4"><span class="fe-icon">🔥</span> <span data-i18n="float_trending">Trending</span> <span class="fe-value">#1</span></div>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<div class="stats-bar reveal">
  <div class="stat-item"><div class="stat-number" data-count="15000">0</div><div class="stat-label" data-i18n="stat_creators">Active Creators</div></div>
  <div class="stat-item"><div class="stat-number" data-count="500">0</div><div class="stat-label" data-i18n="stat_views">Million+ Views Generated</div></div>
  <div class="stat-item"><div class="stat-number" data-count="98">0</div><div class="stat-label" data-i18n="stat_satisfaction">% Satisfaction Rate</div></div>
  <div class="stat-item"><div class="stat-number" data-count="24">0</div><div class="stat-label" data-i18n="stat_support">/7 AI Support</div></div>
</div>

<!-- FEATURES -->
<section class="section" id="features">
  <div class="section-header reveal">
    <div class="section-tag">✦ <span data-i18n="features_tag">Core Features</span></div>
    <h2 class="section-title" data-i18n="features_title_html">Everything You Need to <span>Dominate Social Media</span></h2>
    <p class="section-desc" data-i18n="features_desc">Our AI-powered suite handles everything from content creation to customer engagement, giving you the tools to grow exponentially.</p>
  </div>
  <div class="features-grid">
    <div class="feature-card" data-delay="0"><div class="feature-icon blue">🔗</div><h3 class="feature-title" data-i18n="f1_title">Channel Linking</h3><p class="feature-text" data-i18n="f1_text">Seamlessly connect your Instagram, YouTube, and TikTok accounts.</p></div>
    <div class="feature-card" data-delay="80"><div class="feature-icon purple">🤖</div><h3 class="feature-title" data-i18n="f2_title">AI Marketing Engine</h3><p class="feature-text" data-i18n="f2_text">Our AI analyzes your content, audience, and trends.</p></div>
    <div class="feature-card" data-delay="160"><div class="feature-icon pink">🎬</div><h3 class="feature-title" data-i18n="f3_title">Auto Video Creation</h3><p class="feature-text" data-i18n="f3_text">Generate professional videos with AI-written scripts.</p></div>
    <div class="feature-card" data-delay="240"><div class="feature-icon green">📝</div><h3 class="feature-title" data-i18n="f4_title">Smart Script Writing</h3><p class="feature-text" data-i18n="f4_text">AI writes engaging video scripts with viral hooks.</p></div>
    <div class="feature-card" data-delay="320"><div class="feature-icon blue">💬</div><h3 class="feature-title" data-i18n="f5_title">AI Comment & DM Reply</h3><p class="feature-text" data-i18n="f5_text">Let AI handle your comments and private messages 24/7.</p></div>
    <div class="feature-card" data-delay="400"><div class="feature-icon purple">📊</div><h3 class="feature-title" data-i18n="f6_title">Advanced Analytics</h3><p class="feature-text" data-i18n="f6_text">Deep insights into your growth and engagement patterns.</p></div>
  </div>
</section>

<!-- EXPERIENCE -->
<section class="section phone-experience" id="experience">
  <div class="section-header reveal">
    <div class="section-tag">✦ <span data-i18n="exp_tag">The Experience</span></div>
    <h2 class="section-title" data-i18n="exp_title_html">Your Journey <span>Inside Tenvora</span></h2>
    <p class="section-desc" data-i18n="exp_desc">Scroll through each step of the Tenvora experience.</p>
  </div>
  <div class="experience-wrapper">
    <div class="exp-phone-section">
      <div class="exp-phone-visual"><div class="exp-phone-frame"><div class="phone-notch"></div><div class="exp-screen"><div class="exp-screen-icon">🔗</div><div class="exp-screen-title" data-i18n="exp1_screen">Link Your Channels</div><div class="mini-ui"><div class="mini-channel"><div class="mini-channel-icon" style="background:linear-gradient(135deg,#833AB4,#FD1D1D,#F77737);">📸</div><div><div class="mini-channel-name">Instagram</div><div class="mini-channel-stat">@yourpage • 12.5K</div></div><div class="mini-channel-status"></div></div><div class="mini-channel"><div class="mini-channel-icon" style="background:rgba(255,0,0,0.2);">▶️</div><div><div class="mini-channel-name">YouTube</div><div class="mini-channel-stat">@yourchannel • 45K</div></div><div class="mini-channel-status"></div></div><div class="mini-channel"><div class="mini-channel-icon" style="background:rgba(0,242,234,0.15);">🎵</div><div><div class="mini-channel-name">TikTok</div><div class="mini-channel-stat">@yourtiktok • 89K</div></div><div class="mini-channel-status"></div></div></div></div></div></div>
      <div class="exp-content"><div class="exp-number">01</div><h3 class="exp-title" data-i18n="exp1_title">Connect Your Universe</h3><p class="exp-text" data-i18n="exp1_text">Link all your social media channels in seconds.</p><ul class="exp-features"><li><span class="exp-check">✓</span> <span data-i18n="exp1_f1">One-click channel authentication</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp1_f2">Real-time sync across platforms</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp1_f3">Unified analytics dashboard</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp1_f4">Multi-account support</span></li></ul></div>
    </div>
    <div class="exp-phone-section">
      <div class="exp-phone-visual"><div class="exp-phone-frame"><div class="phone-notch"></div><div class="exp-screen"><div class="exp-screen-icon">🎯</div><div class="exp-screen-title" data-i18n="exp2_screen">AI Marketing Plan</div><div class="mini-ui"><div class="mini-channel" style="border-left:3px solid var(--neon-cyan);"><div><div class="mini-channel-name" style="color:var(--neon-cyan);" data-i18n="exp2_gen">Strategy Generated</div><div class="mini-channel-stat" data-i18n="exp2_data">Based on 1.2M data points</div></div></div><div class="phone-chart" style="height:72px;margin:8px 0;"><div class="chart-bar" style="height:28px;"></div><div class="chart-bar" style="height:42px;"></div><div class="chart-bar" style="height:52px;"></div><div class="chart-bar" style="height:66px;background:linear-gradient(180deg,var(--neon-teal),rgba(0,255,198,0.15));"></div><div class="chart-bar" style="height:72px;background:linear-gradient(180deg,var(--neon-teal),rgba(0,255,198,0.15));"></div></div><div class="mini-channel"><div><div class="mini-channel-name" data-i18n="exp2_pred">Predicted Growth</div><div class="mini-channel-stat" style="color:var(--neon-teal);" data-i18n="exp2_growth">+340% in 30 days</div></div></div></div></div></div></div>
      <div class="exp-content"><div class="exp-number">02</div><h3 class="exp-title" data-i18n="exp2_title">AI Creates Your Strategy</h3><p class="exp-text" data-i18n="exp2_text">Our AI analyzes your content and competitors.</p><ul class="exp-features"><li><span class="exp-check">✓</span> <span data-i18n="exp2_f1">Content analysis & optimization</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp2_f2">Competitor benchmarking</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp2_f3">Audience behavior mapping</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp2_f4">Trend prediction engine</span></li></ul></div>
    </div>
    <div class="exp-phone-section">
      <div class="exp-phone-visual"><div class="exp-phone-frame"><div class="phone-notch"></div><div class="exp-screen"><div class="exp-screen-icon">🎬</div><div class="exp-screen-title" data-i18n="exp3_screen">Auto Create & Publish</div><div class="mini-ui"><div class="mini-video-item"><div class="mini-thumb">▶</div><div class="mini-vid-info"><div class="mini-vid-title">5 Tips for Growth...</div><div class="mini-vid-views">🔥 Publishing in 2h</div></div></div><div class="mini-video-item"><div class="mini-thumb" style="background:linear-gradient(135deg,var(--neon-pink),var(--neon-purple));">▶</div><div class="mini-vid-info"><div class="mini-vid-title">Hook: "Nobody tells..."</div><div class="mini-vid-views">✅ Published • 12K views</div></div></div><div class="mini-video-item"><div class="mini-thumb" style="background:linear-gradient(135deg,var(--neon-teal),var(--neon-cyan));">▶</div><div class="mini-vid-info"><div class="mini-vid-title">The secret formula...</div><div class="mini-vid-views">✅ Published • 45K views</div></div></div></div></div></div></div>
      <div class="exp-content"><div class="exp-number">03</div><h3 class="exp-title" data-i18n="exp3_title">Videos Made & Posted Automatically</h3><p class="exp-text" data-i18n="exp3_text">Let AI handle everything from scripting to publishing.</p><ul class="exp-features"><li><span class="exp-check">✓</span> <span data-i18n="exp3_f1">AI script writing with viral hooks</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp3_f2">Automatic video generation</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp3_f3">Smart scheduling & auto-publish</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp3_f4">Hook trend analysis</span></li></ul></div>
    </div>
    <div class="exp-phone-section">
      <div class="exp-phone-visual"><div class="exp-phone-frame"><div class="phone-notch"></div><div class="exp-screen"><div class="exp-screen-icon">💬</div><div class="exp-screen-title" data-i18n="exp4_screen">AI Auto-Replies</div><div class="mini-chat" style="margin-top:14px;"><div class="mini-msg user" data-i18n="chat1">How much is this product?</div><div class="mini-msg ai" data-i18n="chat2">Hi! 👋 This product is priced at 299 EGP.</div><div class="mini-msg user" data-i18n="chat3">Yes please!</div><div class="mini-msg ai" data-i18n="chat4">Awesome! I've sent you the order link. Thank you! 🎉</div><div class="mini-msg user" data-i18n="chat5">Amazing service, thanks!</div><div class="mini-msg ai" data-i18n="chat6">You're welcome! 💙</div></div></div></div></div>
      <div class="exp-content"><div class="exp-number">04</div><h3 class="exp-title" data-i18n="exp4_title">AI Handles All Your Messages</h3><p class="exp-text" data-i18n="exp4_text">Never miss a comment or DM again.</p><ul class="exp-features"><li><span class="exp-check">✓</span> <span data-i18n="exp4_f1">Intelligent comment responses</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp4_f2">Private message automation</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp4_f3">Brand voice customization</span></li><li><span class="exp-check">✓</span> <span data-i18n="exp4_f4">24/7 customer service</span></li></ul></div>
    </div>
  </div>
</section>

<!-- PRICING -->
<section class="section" id="pricing">
  <div class="section-header reveal">
    <div class="section-tag">✦ <span data-i18n="pricing_tag">Pricing Plans</span></div>
    <h2 class="section-title" data-i18n="pricing_title_html">Choose Your <span>Growth Plan</span></h2>
    <p class="section-desc" data-i18n="pricing_desc">Transparent pricing in Egyptian Pounds.</p>
  </div>
  <div class="pricing-grid">
    <div class="pricing-card" data-delay="0" data-plan-key="starter"><div class="pricing-name" data-i18n="p1_name">Starter</div><div class="pricing-desc" data-i18n="p1_desc">Perfect for beginners exploring AI marketing.</div><div class="pricing-price"><span class="price-currency">EGP </span><span class="price-amount">199</span><span class="price-period" data-i18n="per_month"> /month</span></div><ul class="pricing-features"><li><span class="check">✓</span> <span data-i18n="p1_f1">1 Social Channel</span></li><li><span class="check">✓</span> <span data-i18n="p1_f2">AI Marketing Strategy</span></li><li><span class="check">✓</span> <span data-i18n="p1_f3">5 AI Videos / Month</span></li><li><span class="check">✓</span> <span data-i18n="p1_f4">Basic Script Writing</span></li><li><span class="check">✓</span> <span data-i18n="p1_f5">Comment Auto-Reply</span></li><li><span class="cross">✗</span> <span data-i18n="p1_f6">DM Auto-Reply</span></li><li><span class="cross">✗</span> <span data-i18n="p1_f7">Advanced Analytics</span></li><li><span class="cross">✗</span> <span data-i18n="p1_f8">Priority Support</span></li></ul><a href="index.html" class="btn-pricing secondary" data-i18n="btn_getstarted">Get Started</a></div>
    <div class="pricing-card" data-delay="80" data-plan-key="growth"><div class="pricing-name" data-i18n="p2_name">Growth</div><div class="pricing-desc" data-i18n="p2_desc">For creators serious about scaling.</div><div class="pricing-price"><span class="price-currency">EGP </span><span class="price-amount">499</span><span class="price-period" data-i18n="per_month"> /month</span></div><ul class="pricing-features"><li><span class="check">✓</span> <span data-i18n="p2_f1">3 Social Channels</span></li><li><span class="check">✓</span> <span data-i18n="p2_f2">Advanced AI Strategy</span></li><li><span class="check">✓</span> <span data-i18n="p2_f3">20 AI Videos / Month</span></li><li><span class="check">✓</span> <span data-i18n="p2_f4">Hook-Optimized Scripts</span></li><li><span class="check">✓</span> <span data-i18n="p2_f5">Comment Auto-Reply</span></li><li><span class="check">✓</span> <span data-i18n="p2_f6">DM Auto-Reply</span></li><li><span class="check">✓</span> <span data-i18n="p2_f7">Growth Analytics</span></li><li><span class="cross">✗</span> <span data-i18n="p2_f8">Priority Support</span></li></ul><a href="index.html" class="btn-pricing secondary" data-i18n="btn_getstarted">Get Started</a></div>
    <div class="pricing-card featured" data-delay="160" data-plan-key="pro"><div class="pricing-popular" data-i18n="most_popular">Most Popular</div><div class="pricing-name" data-i18n="p3_name">Pro</div><div class="pricing-desc" data-i18n="p3_desc">Full AI power for professionals.</div><div class="pricing-price"><span class="price-currency">EGP </span><span class="price-amount">899</span><span class="price-period" data-i18n="per_month"> /month</span></div><ul class="pricing-features"><li><span class="check">✓</span> <span data-i18n="p3_f1">Unlimited Channels</span></li><li><span class="check">✓</span> <span data-i18n="p3_f2">Premium AI Strategy</span></li><li><span class="check">✓</span> <span data-i18n="p3_f3">50 AI Videos / Month</span></li><li><span class="check">✓</span> <span data-i18n="p3_f4">Viral Hook Engine</span></li><li><span class="check">✓</span> <span data-i18n="p3_f5">Full Auto-Reply Suite</span></li><li><span class="check">✓</span> <span data-i18n="p3_f6">Advanced Analytics</span></li><li><span class="check">✓</span> <span data-i18n="p3_f7">Auto-Publish All Platforms</span></li><li><span class="check">✓</span> <span data-i18n="p3_f8">Priority Support</span></li></ul><a href="index.html" class="btn-pricing primary" data-i18n="btn_getstarted">Get Started</a></div>
    <div class="pricing-card" data-delay="240" data-plan-key="enterprise"><div class="pricing-name" data-i18n="p4_name">Enterprise</div><div class="pricing-desc" data-i18n="p4_desc">Custom solutions for agencies & large brands.</div><div class="pricing-price"><span class="price-currency">EGP </span><span class="price-amount">1,999</span><span class="price-period" data-i18n="per_month"> /month</span></div><ul class="pricing-features"><li><span class="check">✓</span> <span data-i18n="p4_f1">Unlimited Everything</span></li><li><span class="check">✓</span> <span data-i18n="p4_f2">Custom AI Training</span></li><li><span class="check">✓</span> <span data-i18n="p4_f3">Unlimited AI Videos</span></li><li><span class="check">✓</span> <span data-i18n="p4_f4">Custom Brand Voice AI</span></li><li><span class="check">✓</span> <span data-i18n="p4_f5">Full Automation Suite</span></li><li><span class="check">✓</span> <span data-i18n="p4_f6">White-Label Reports</span></li><li><span class="check">✓</span> <span data-i18n="p4_f7">API Access</span></li><li><span class="check">✓</span> <span data-i18n="p4_f8">Dedicated Account Manager</span></li></ul><a href="index.html" class="btn-pricing secondary" data-i18n="btn_getstarted">Get Started</a></div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="section" id="how">
  <div class="section-header reveal">
    <div class="section-tag">✦ <span data-i18n="how_tag">How It Works</span></div>
    <h2 class="section-title" data-i18n="how_title_html">From Zero to <span>Viral</span> in 4 Steps</h2>
    <p class="section-desc" data-i18n="how_desc">Getting started is simple.</p>
  </div>
  <div class="how-it-works">
    <div class="step-item"><div class="step-number">1</div><div class="step-content"><h3 class="step-title" data-i18n="step1_title">Sign Up with Google</h3><p class="step-text" data-i18n="step1_text">Create your account in seconds using your Gmail.</p></div></div>
    <div class="step-item"><div class="step-number">2</div><div class="step-content"><h3 class="step-title" data-i18n="step2_title">Choose Your Plan</h3><p class="step-text" data-i18n="step2_text">Select the subscription that fits your needs.</p></div></div>
    <div class="step-item"><div class="step-number">3</div><div class="step-content"><h3 class="step-title" data-i18n="step3_title">Link Your Channels</h3><p class="step-text" data-i18n="step3_text">Connect your Instagram, YouTube, and TikTok.</p></div></div>
    <div class="step-item"><div class="step-number">4</div><div class="step-content"><h3 class="step-title" data-i18n="step4_title">Let AI Do the Magic</h3><p class="step-text" data-i18n="step4_text">AI creates videos, writes scripts, publishes content automatically.</p></div></div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="section" id="testimonials">
  <div class="section-header reveal">
    <div class="section-tag">✦ <span data-i18n="test_tag">Testimonials</span></div>
    <h2 class="section-title" data-i18n="test_title_html">Loved by <span>Creators</span> Everywhere</h2>
    <p class="section-desc" data-i18n="test_desc">See what our users say.</p>
  </div>
  <div class="testimonials-grid">
    <div class="testimonial-card reveal"><div class="testimonial-stars">★★★★★</div><p class="testimonial-text" data-i18n="t1_text">"Tenvora completely transformed my TikTok. From 2K to 50K in 3 months."</p><div class="testimonial-author"><div class="testimonial-avatar">A</div><div><div class="testimonial-name">Ahmed Hassan</div><div class="testimonial-role" data-i18n="t1_role">TikTok Creator • Cairo</div></div></div></div>
    <div class="testimonial-card reveal"><div class="testimonial-stars">★★★★★</div><p class="testimonial-text" data-i18n="t2_text">"AI auto-reply saved me hours every day. Best investment ever."</p><div class="testimonial-author"><div class="testimonial-avatar">S</div><div><div class="testimonial-name">Sara Mohamed</div><div class="testimonial-role" data-i18n="t2_role">Business Owner • Alexandria</div></div></div></div>
    <div class="testimonial-card reveal"><div class="testimonial-stars">★★★★★</div><p class="testimonial-text" data-i18n="t3_text">"I manage 15 client accounts and Tenvora makes it effortless."</p><div class="testimonial-author"><div class="testimonial-avatar">K</div><div><div class="testimonial-name">Karim Abdel</div><div class="testimonial-role" data-i18n="t3_role">Marketing Agency • Giza</div></div></div></div>
  </div>
</section>

<!-- FINAL CTA -->
<section class="cta-section">
  <div class="cta-box reveal">
    <h2 class="cta-title" data-i18n="cta_title">Step Into the Future<br>of Marketing</h2>
    <p class="cta-desc" data-i18n="cta_desc">Join thousands of creators growing with AI marketing.</p>
    <div class="cta-buttons">
      <a href="index.html" class="btn-hero-primary" onclick="event.preventDefault(); startPrimaryTrial();">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        <span data-i18n="hero_cta1">Start Growing</span>
      </a>
      <button class="btn-hero-secondary" onclick="openContactChat(event)">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span data-i18n="nav_contact">Contact Us</span>
      </button>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer class="footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="footer-brand-name">Tenvora<span class="footer-brand-dot"></span></div>
      <p data-i18n="footer_desc">AI-powered social media marketing platform. Automate, create, and scale your presence.</p>
      <div class="footer-social"><a class="social-link">📸</a><a class="social-link">▶️</a><a class="social-link">🎵</a><a class="social-link" onclick="openContactChat(event)">💬</a></div>
    </div>
    <div class="footer-col"><h4 data-i18n="footer_product">Product</h4><ul><li><a href="#features" data-i18n="nav_features">Features</a></li><li><a href="#pricing" data-i18n="nav_pricing">Pricing</a></li><li><a href="#how" data-i18n="nav_how">How It Works</a></li><li><a>API Docs</a></li></ul></div>
    <div class="footer-col"><h4 data-i18n="footer_company">Company</h4><ul><li><a data-i18n="footer_about">About Us</a></li><li><a data-i18n="footer_careers">Careers</a></li><li><a data-i18n="footer_blog">Blog</a></li><li><a onclick="openContactChat(event)" data-i18n="nav_contact">Contact Us</a></li></ul></div>
    <div class="footer-col"><h4 data-i18n="footer_legal">Legal</h4><ul><li><a data-i18n="footer_privacy">Privacy Policy</a></li><li><a data-i18n="footer_terms">Terms of Service</a></li><li><a data-i18n="footer_cookie">Cookie Policy</a></li><li><a onclick="openContactChat(event)">Live Chat</a></li></ul></div>
  </div>
  <div class="footer-bottom">
    <span data-i18n="footer_copy">© 2025 Tenvora Marketing. All rights reserved.</span>
    <span data-i18n="footer_made">Official Tenvora Platform • Egypt</span>
  </div>
</footer>

<!-- FLOATING CONTACT -->
<button class="floating-contact-btn" onclick="openContactChat(event)" aria-label="Contact Us">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  <span class="tooltip" data-i18n="floating_tooltip">Chat with us</span>
</button>

<!-- ═══════════════════════════════════════════════════
     INLINE JAVASCRIPT — ALL ORIGINAL LOGIC PRESERVED
     ═══════════════════════════════════════════════════ -->
<script>
// Translations (full EN/AR/ZH from original)
const translations={en:{loading:"Loading Experience",nav_features:"Features",nav_experience:"Experience",nav_pricing:"Pricing",nav_how:"How It Works",nav_reviews:"Reviews",nav_contact:"Contact Us",nav_signin:"Sign In",nav_getstarted:"Get Started",hero_badge:"AI-Powered Marketing Platform — Now Live",hero_line1:"Revolutionize Your",hero_line2:"Social Media Empire",hero_desc:"Leverage cutting-edge artificial intelligence to automate, create, and scale your social media presence across Instagram, YouTube, and TikTok—effortlessly.",hero_cta1:"Start Growing",hero_cta2:"View Plans",phone_followers:"Followers",phone_views:"Views",phone_growth:"Growth",notif1_title:"Video Went Viral!",notif1_sub:"+50K views in 2 hours",notif2_title:"AI Replied to 142 Comments",notif2_sub:"Customer satisfaction: 98%",float_engagement:"Engagement",float_reach:"Reach",float_ai:"AI Active",float_trending:"Trending",stat_creators:"Active Creators",stat_views:"Million+ Views Generated",stat_satisfaction:"% Satisfaction Rate",stat_support:"/7 AI Support",features_tag:"Core Features",features_title_html:'Everything You Need to <span>Dominate Social Media</span>',features_desc:"Our AI-powered suite handles everything from content creation to customer engagement.",f1_title:"Channel Linking",f1_text:"Seamlessly connect your Instagram, YouTube, and TikTok accounts.",f2_title:"AI Marketing Engine",f2_text:"Our AI analyzes your content, audience, and trends to create custom strategies.",f3_title:"Auto Video Creation",f3_text:"Generate professional videos with AI scripts, hooks, and auto-publishing.",f4_title:"Smart Script Writing",f4_text:"AI writes engaging scripts with viral hooks, keeping content trendy.",f5_title:"AI Comment & DM Reply",f5_text:"Let AI handle your comments and messages 24/7.",f6_title:"Advanced Analytics",f6_text:"Deep insights into growth, engagement, and audience demographics.",exp_tag:"The Experience",exp_title_html:'Your Journey <span>Inside Tenvora</span>',exp_desc:"Scroll through each step of the Tenvora experience.",exp1_screen:"Link Your Channels",exp1_title:"Connect Your Universe",exp1_text:"Link all your social media channels in seconds.",exp1_f1:"One-click channel authentication",exp1_f2:"Real-time sync across platforms",exp1_f3:"Unified analytics dashboard",exp1_f4:"Multi-account support",exp2_screen:"AI Marketing Plan",exp2_title:"AI Creates Your Strategy",exp2_text:"Our AI analyzes your content, competitors, and audience.",exp2_gen:"Strategy Generated",exp2_data:"Based on 1.2M data points",exp2_pred:"Predicted Growth",exp2_growth:"+340% in 30 days",exp2_f1:"Content analysis & optimization",exp2_f2:"Competitor benchmarking",exp2_f3:"Audience behavior mapping",exp2_f4:"Trend prediction engine",exp3_screen:"Auto Create & Publish",exp3_title:"Videos Made & Posted Automatically",exp3_text:"Let AI handle everything from scripting to publishing.",exp3_f1:"AI script writing with viral hooks",exp3_f2:"Automatic video generation",exp3_f3:"Smart scheduling & auto-publish",exp3_f4:"Hook trend analysis",exp4_screen:"AI Auto-Replies",exp4_title:"AI Handles All Your Messages",exp4_text:"Never miss a comment or DM again.",exp4_f1:"Intelligent comment responses",exp4_f2:"Private message automation",exp4_f3:"Brand voice customization",exp4_f4:"24/7 customer service",chat1:"How much is this product?",chat2:"Hi! 👋 This product is 299 EGP. Want to order?",chat3:"Yes please!",chat4:"Awesome! I've sent you the order link. Thanks! 🎉",chat5:"Amazing service!",chat6:"You're welcome! 💙",pricing_tag:"Pricing Plans",pricing_title_html:'Choose Your <span>Growth Plan</span>',pricing_desc:"Transparent pricing in Egyptian Pounds.",per_month:" /month",most_popular:"Most Popular",p1_name:"Starter",p1_desc:"Perfect for beginners exploring AI marketing.",p1_f1:"1 Social Channel",p1_f2:"AI Marketing Strategy",p1_f3:"5 AI Videos / Month",p1_f4:"Basic Script Writing",p1_f5:"Comment Auto-Reply",p1_f6:"DM Auto-Reply",p1_f7:"Advanced Analytics",p1_f8:"Priority Support",p2_name:"Growth",p2_desc:"For creators serious about scaling.",p2_f1:"3 Social Channels",p2_f2:"Advanced AI Strategy",p2_f3:"20 AI Videos / Month",p2_f4:"Hook-Optimized Scripts",p2_f5:"Comment Auto-Reply",p2_f6:"DM Auto-Reply",p2_f7:"Growth Analytics",p2_f8:"Priority Support",p3_name:"Pro",p3_desc:"Full AI power for professionals.",p3_f1:"Unlimited Channels",p3_f2:"Premium AI Strategy",p3_f3:"50 AI Videos / Month",p3_f4:"Viral Hook Engine",p3_f5:"Full Auto-Reply Suite",p3_f6:"Advanced Analytics",p3_f7:"Auto-Publish All Platforms",p3_f8:"Priority Support",p4_name:"Enterprise",p4_desc:"Custom solutions for agencies & brands.",p4_f1:"Unlimited Everything",p4_f2:"Custom AI Training",p4_f3:"Unlimited AI Videos",p4_f4:"Custom Brand Voice AI",p4_f5:"Full Automation Suite",p4_f6:"White-Label Reports",p4_f7:"API Access",p4_f8:"Dedicated Account Manager",btn_getstarted:"Get Started",how_tag:"How It Works",how_title_html:'From Zero to <span>Viral</span> in 4 Steps',how_desc:"Getting started with Tenvora is simple.",step1_title:"Sign Up with Google",step1_text:"Create your account in seconds using Gmail.",step2_title:"Choose Your Plan",step2_text:"Select the subscription that fits your needs.",step3_title:"Link Your Channels",step3_text:"Connect Instagram, YouTube, and TikTok.",step4_title:"Let AI Do the Magic",step4_text:"AI creates videos, writes scripts, publishes content.",test_tag:"Testimonials",test_title_html:'Loved by <span>Creators</span> Everywhere',test_desc:"See what our users say about Tenvora.",t1_text:'"Tenvora transformed my TikTok strategy. From 2K to 50K followers in 3 months."',t1_role:"TikTok Creator • Cairo",t2_text:'"AI auto-reply saved me hours every day. Best investment ever."',t2_role:"Business Owner • Alexandria",t3_text:'"I manage 15 client accounts and Tenvora makes it effortless."',t3_role:"Marketing Agency • Giza",cta_title:"Step Into the Future\nof Marketing",cta_desc:"Join thousands of creators growing with AI marketing.",footer_desc:"AI-powered social media marketing platform. Automate, create, and scale your presence.",footer_product:"Product",footer_company:"Company",footer_legal:"Legal",footer_about:"About Us",footer_careers:"Careers",footer_blog:"Blog",footer_privacy:"Privacy Policy",footer_terms:"Terms of Service",footer_cookie:"Cookie Policy",footer_copy:"© 2025 Tenvora Marketing. All rights reserved.",footer_made:"Official Tenvora Platform • Egypt",floating_tooltip:"Chat with us",welcome_back:"Welcome back",sign_out:"Sign Out"},ar:{loading:"جارِ تحميل التجربة",nav_features:"المميزات",nav_experience:"التجربة",nav_pricing:"الأسعار",nav_how:"كيف يعمل",nav_reviews:"التقييمات",nav_contact:"تواصل معنا",nav_signin:"تسجيل الدخول",nav_getstarted:"ابدأ الآن",hero_badge:"منصة تسويق بالذكاء الاصطناعي — متاحة الآن",hero_line1:"ثورة في عالم",hero_line2:"إمبراطورية السوشيال ميديا",hero_desc:"استخدم أحدث تقنيات الذكاء الاصطناعي لأتمتة وإنشاء وتوسيع تواجدك على إنستجرام ويوتيوب وتيك توك بسهولة.",hero_cta1:"ابدأ تجربة مجانية",hero_cta2:"شاهد الخطط",phone_followers:"متابعين",phone_views:"مشاهدات",phone_growth:"نمو",notif1_title:"فيديو فايرال!",notif1_sub:"+50 ألف مشاهدة في ساعتين",notif2_title:"AI رد على 142 تعليق",notif2_sub:"رضا العملاء: 98%",float_engagement:"تفاعل",float_reach:"وصول",float_ai:"AI نشط",float_trending:"ترند",stat_creators:"صانع محتوى نشط",stat_views:"مليون+ مشاهدة",stat_satisfaction:"% معدل رضا",stat_support:"/7 دعم AI",features_tag:"المميزات الأساسية",features_title_html:'كل ما تحتاجه <span>للسيطرة على السوشيال ميديا</span>',features_desc:"مجموعة أدوات مدعومة بالذكاء الاصطناعي تتعامل مع كل شيء.",f1_title:"ربط القنوات",f1_text:"اربط حساباتك على إنستجرام ويوتيوب وتيك توك بسلاسة.",f2_title:"محرك التسويق الذكي",f2_text:"AI يحلل محتواك وجمهورك لإنشاء استراتيجيات مخصصة.",f3_title:"إنشاء فيديو تلقائي",f3_text:"أنشئ فيديوهات احترافية بنصوص AI ونشر تلقائي.",f4_title:"كتابة سكريبت ذكي",f4_text:"AI يكتب نصوص جذابة مع هوكس فايرال.",f5_title:"رد آلي على التعليقات",f5_text:"اترك AI يتعامل مع تعليقاتك ورسائلك 24/7.",f6_title:"تحليلات متقدمة",f6_text:"رؤى عميقة لنموك وأنماط التفاعل.",exp_tag:"التجربة",exp_title_html:'رحلتك <span>داخل تينفورا</span>',exp_desc:"استعرض كل خطوة من تجربة تينفورا.",exp1_screen:"اربط قنواتك",exp1_title:"وصّل عالمك",exp1_text:"اربط كل قنوات السوشيال ميديا في ثوانٍ.",exp1_f1:"مصادقة بنقرة واحدة",exp1_f2:"مزامنة فورية",exp1_f3:"لوحة تحليلات موحدة",exp1_f4:"دعم حسابات متعددة",exp2_screen:"خطة تسويق AI",exp2_title:"AI يبني استراتيجيتك",exp2_text:"AI يحلل محتواك ومنافسيك وجمهورك.",exp2_gen:"تم إنشاء الاستراتيجية",exp2_data:"بناءً على 1.2 مليون نقطة بيانات",exp2_pred:"النمو المتوقع",exp2_growth:"+340% في 30 يوم",exp2_f1:"تحليل المحتوى وتحسينه",exp2_f2:"مقارنة المنافسين",exp2_f3:"خريطة سلوك الجمهور",exp2_f4:"محرك توقع الاتجاهات",exp3_screen:"إنشاء ونشر تلقائي",exp3_title:"فيديوهات تُصنع وتُنشر تلقائيًا",exp3_text:"اترك AI يتعامل مع كل شيء.",exp3_f1:"كتابة سكريبت بهوكس فايرال",exp3_f2:"إنشاء فيديو تلقائي",exp3_f3:"جدولة ونشر تلقائي",exp3_f4:"تحليل اتجاهات الهوكس",exp4_screen:"ردود AI التلقائية",exp4_title:"AI يتعامل مع كل رسائلك",exp4_text:"لن تفوت تعليقًا أو رسالة بعد الآن.",exp4_f1:"ردود ذكية على التعليقات",exp4_f2:"أتمتة الرسائل الخاصة",exp4_f3:"تخصيص صوت العلامة التجارية",exp4_f4:"خدمة عملاء 24/7",chat1:"بكام المنتج ده؟",chat2:"أهلاً! 👋 المنتج 299 جنيه. تحب تطلب؟",chat3:"أيوه!",chat4:"تمام! بعتلك لينك الطلب. شكرًا! 🎉",chat5:"خدمة ممتازة!",chat6:"العفو! 💙",pricing_tag:"خطط الأسعار",pricing_title_html:'اختر خطة <span>النمو</span>',pricing_desc:"أسعار شفافة بالجنيه المصري.",per_month:" /شهريًا",most_popular:"الأكثر شعبية",p1_name:"المبتدئ",p1_desc:"مثالي للمبتدئين.",p1_f1:"قناة اجتماعية واحدة",p1_f2:"استراتيجية تسويق AI",p1_f3:"5 فيديوهات / شهريًا",p1_f4:"كتابة سكريبت أساسي",p1_f5:"رد تلقائي على التعليقات",p1_f6:"رد تلقائي على الرسائل",p1_f7:"تحليلات متقدمة",p1_f8:"دعم ذو أولوية",p2_name:"النمو",p2_desc:"لصانعي المحتوى الجادين.",p2_f1:"3 قنوات",p2_f2:"استراتيجية AI متقدمة",p2_f3:"20 فيديو / شهريًا",p2_f4:"سكريبتات بالهوكس",p2_f5:"رد تلقائي على التعليقات",p2_f6:"رد تلقائي على الرسائل",p2_f7:"تحليلات النمو",p2_f8:"دعم ذو أولوية",p3_name:"احترافي",p3_desc:"قوة AI الكاملة للمحترفين.",p3_f1:"قنوات غير محدودة",p3_f2:"استراتيجية متميزة",p3_f3:"50 فيديو / شهريًا",p3_f4:"محرك الهوكس الفايرال",p3_f5:"جناح الرد الكامل",p3_f6:"تحليلات متقدمة",p3_f7:"نشر تلقائي على كل المنصات",p3_f8:"دعم ذو أولوية",p4_name:"المؤسسات",p4_desc:"حلول مخصصة للوكالات.",p4_f1:"كل شيء غير محدود",p4_f2:"تدريب AI مخصص",p4_f3:"فيديوهات غير محدودة",p4_f4:"AI بصوت علامتك",p4_f5:"أتمتة كاملة",p4_f6:"تقارير بعلامتك",p4_f7:"وصول API",p4_f8:"مدير حساب مخصص",btn_getstarted:"ابدأ الآن",how_tag:"كيف يعمل",how_title_html:'من الصفر إلى <span>الفايرال</span> في 4 خطوات',how_desc:"البدء مع تينفورا بسيط.",step1_title:"سجّل بـ Google",step1_text:"أنشئ حسابك في ثوانٍ باستخدام Gmail.",step2_title:"اختر خطتك",step2_text:"اختر الاشتراك المناسب لك.",step3_title:"اربط قنواتك",step3_text:"وصّل إنستجرام ويوتيوب وتيك توك.",step4_title:"اترك AI يعمل السحر",step4_text:"AI ينشئ الفيديوهات ويكتب السكريبتات وينشر.",test_tag:"التقييمات",test_title_html:'محبوب من <span>صانعي المحتوى</span>',test_desc:"شوف آراء مستخدمينا.",t1_text:'"تينفورا غيّرت استراتيجيتي. من 2 ألف لـ 50 ألف في 3 شهور."',t1_role:"صانع محتوى تيك توك • القاهرة",t2_text:'"الرد التلقائي وفّر عليا ساعات. أفضل استثمار."',t2_role:"صاحبة بيزنس • الإسكندرية",t3_text:'"بأدير 15 حساب وتينفورا خلّت الموضوع سهل."',t3_role:"وكالة تسويق • الجيزة",cta_title:"مستعد لتحويل\nلعبة السوشيال ميديا؟",cta_desc:"انضم لآلاف صانعي المحتوى.",footer_desc:"منصة تسويق سوشيال ميديا بالذكاء الاصطناعي.",footer_product:"المنتج",footer_company:"الشركة",footer_legal:"قانوني",footer_about:"من نحن",footer_careers:"وظائف",footer_blog:"المدونة",footer_privacy:"سياسة الخصوصية",footer_terms:"شروط الخدمة",footer_cookie:"سياسة الكوكيز",footer_copy:"© 2025 تينفورا ماركتنج. جميع الحقوق محفوظة.",footer_made:"المنصة الرسمية لـ Tenvora • مصر",floating_tooltip:"دردش معنا",welcome_back:"أهلاً بعودتك",sign_out:"تسجيل الخروج"},zh:{loading:"正在加载体验",nav_features:"功能",nav_experience:"体验",nav_pricing:"定价",nav_how:"使用流程",nav_reviews:"评价",nav_contact:"联系我们",nav_signin:"登录",nav_getstarted:"立即开始",hero_badge:"AI驱动的营销平台 — 现已上线",hero_line1:"彻底革新你的",hero_line2:"社交媒体帝国",hero_desc:"利用尖端人工智能技术，自动化、创建和扩展你的社交媒体影响力。",hero_cta1:"免费试用",hero_cta2:"查看方案",phone_followers:"粉丝",phone_views:"浏览",phone_growth:"增长",notif1_title:"视频爆红！",notif1_sub:"2小时内+5万次观看",notif2_title:"AI回复了142条评论",notif2_sub:"客户满意度：98%",float_engagement:"互动",float_reach:"触达",float_ai:"AI活跃",float_trending:"热门",stat_creators:"活跃创作者",stat_views:"百万+观看量",stat_satisfaction:"% 满意率",stat_support:"/7 AI支持",features_tag:"核心功能",features_title_html:'你所需的一切来<span>主导社交媒体</span>',features_desc:"我们的AI套件处理从内容创建到客户互动的一切。",f1_title:"频道链接",f1_text:"无缝连接Instagram、YouTube和TikTok账号。",f2_title:"AI营销引擎",f2_text:"AI分析你的内容、受众和趋势。",f3_title:"自动视频创建",f3_text:"使用AI脚本生成专业视频。",f4_title:"智能脚本写作",f4_text:"AI撰写带病毒式钩子的脚本。",f5_title:"AI评论回复",f5_text:"AI全天候处理评论和私信。",f6_title:"高级分析",f6_text:"深入了解增长和互动数据。",exp_tag:"体验",exp_title_html:'你在<span>Tenvora内</span>的旅程',exp_desc:"滚动浏览Tenvora体验的每一步。",exp1_screen:"链接你的频道",exp1_title:"连接你的宇宙",exp1_text:"在几秒钟内链接所有社交媒体频道。",exp1_f1:"一键认证",exp1_f2:"实时同步",exp1_f3:"统一仪表板",exp1_f4:"多账号支持",exp2_screen:"AI营销计划",exp2_title:"AI创建你的策略",exp2_text:"AI分析你的内容、竞争对手和受众。",exp2_gen:"策略已生成",exp2_data:"基于120万数据点",exp2_pred:"预测增长",exp2_growth:"30天内+340%",exp2_f1:"内容分析",exp2_f2:"竞争对手基准",exp2_f3:"受众行为映射",exp2_f4:"趋势预测",exp3_screen:"自动创建和发布",exp3_title:"视频自动制作和发布",exp3_text:"让AI处理一切。",exp3_f1:"带病毒式钩子的脚本",exp3_f2:"自动视频生成",exp3_f3:"智能调度",exp3_f4:"钩子趋势分析",exp4_screen:"AI自动回复",exp4_title:"AI处理你所有的消息",exp4_text:"再也不会错过评论或私信。",exp4_f1:"智能评论回复",exp4_f2:"私信自动化",exp4_f3:"品牌声音定制",exp4_f4:"7×24客户服务",chat1:"这个产品多少钱？",chat2:"你好！👋 这个产品299埃及镑。要订购吗？",chat3:"是的！",chat4:"太好了！订单链接已发送。谢谢！🎉",chat5:"服务太棒了！",chat6:"不客气！💙",pricing_tag:"定价方案",pricing_title_html:'选择你的<span>增长计划</span>',pricing_desc:"以埃及镑透明定价。",per_month:" /月",most_popular:"最受欢迎",p1_name:"入门版",p1_desc:"适合初学者。",p1_f1:"1个社交频道",p1_f2:"AI营销策略",p1_f3:"5个视频/月",p1_f4:"基础脚本",p1_f5:"评论自动回复",p1_f6:"私信自动回复",p1_f7:"高级分析",p1_f8:"优先支持",p2_name:"成长版",p2_desc:"适合扩展影响力的创作者。",p2_f1:"3个频道",p2_f2:"高级策略",p2_f3:"20个视频/月",p2_f4:"钩子优化脚本",p2_f5:"评论自动回复",p2_f6:"私信自动回复",p2_f7:"增长分析",p2_f8:"优先支持",p3_name:"专业版",p3_desc:"为专业人士提供完整AI能力。",p3_f1:"无限频道",p3_f2:"高级策略",p3_f3:"50个视频/月",p3_f4:"病毒式钩子引擎",p3_f5:"完整回复套件",p3_f6:"高级分析",p3_f7:"全平台发布",p3_f8:"优先支持",p4_name:"企业版",p4_desc:"为机构定制的解决方案。",p4_f1:"一切无限制",p4_f2:"自定义AI训练",p4_f3:"无限视频",p4_f4:"自定义品牌声音",p4_f5:"完整自动化",p4_f6:"白标报告",p4_f7:"API访问",p4_f8:"专属客户经理",btn_getstarted:"立即开始",how_tag:"使用流程",how_title_html:'从零到<span>爆红</span>只需4步',how_desc:"开始使用Tenvora很简单。",step1_title:"使用Google注册",step1_text:"几秒钟内使用Gmail创建账号。",step2_title:"选择你的计划",step2_text:"选择适合的订阅。",step3_title:"链接你的频道",step3_text:"连接Instagram、YouTube和TikTok。",step4_title:"让AI施展魔法",step4_text:"AI创建视频、编写脚本、自动发布。",test_tag:"用户评价",test_title_html:'被全球<span>创作者</span>喜爱',test_desc:"看看用户对Tenvora的评价。",t1_text:'"Tenvora改变了我的策略。3个月从2千到5万粉丝。"',t1_role:"TikTok创作者 • 开罗",t2_text:'"AI自动回复每天节省数小时。最好的投资。"',t2_role:"企业主 • 亚历山大",t3_text:'"我管理15个账号，Tenvora让一切毫不费力。"',t3_role:"营销机构 • 吉萨",cta_title:"准备好改变你的\n社交媒体游戏了吗？",cta_desc:"加入数千名通过AI营销增长的创作者。",footer_desc:"AI驱动的社交媒体营销平台。",footer_product:"产品",footer_company:"公司",footer_legal:"法律",footer_about:"关于我们",footer_careers:"招聘",footer_blog:"博客",footer_privacy:"隐私政策",footer_terms:"服务条款",footer_cookie:"Cookie政策",footer_copy:"© 2025 Tenvora Marketing。保留所有权利。",footer_made:"Tenvora 官方平台 • 埃及",floating_tooltip:"与我们聊天",welcome_back:"欢迎回来",sign_out:"退出登录"}};

let currentLang='en', currentTheme='dark';

// Loading
// Add .loaded to body after a short delay so all CSS animations can finish
setTimeout(function(){document.body.classList.add('loaded');},2000);
// Hide loader on page load + hard failsafe
window.addEventListener('load',function(){requestAnimationFrame(function(){setTimeout(function(){document.getElementById('loadingScreen').classList.add('hidden');},80);});});
// Hard failsafe: force hide loader after 2.5s even if 'load' never fires
setTimeout(function(){var ls=document.getElementById('loadingScreen');if(ls)ls.classList.add('hidden');},2500);

// Cursor glow
const cg=document.getElementById('cursorGlow');
document.addEventListener('pointermove',e=>{cg.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;},{passive:true});
document.addEventListener('pointerleave',()=>{cg.style.opacity='0';});
document.addEventListener('pointerenter',()=>{cg.style.opacity='1';});

// Theme
function toggleTheme(){currentTheme=currentTheme==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',currentTheme);document.getElementById('themeIcon').textContent=currentTheme==='dark'?'🌙':'☀️';localStorage.setItem('tenvora_theme',currentTheme);}
const sT=localStorage.getItem('tenvora_theme');if(sT){currentTheme=sT;document.documentElement.setAttribute('data-theme',sT);document.getElementById('themeIcon').textContent=sT==='dark'?'🌙':'☀️';}

// Language
function toggleLangDropdown(){document.getElementById('langDropdown').classList.toggle('active');}
document.addEventListener('click',e=>{if(!e.target.closest('.lang-selector'))document.getElementById('langDropdown').classList.remove('active');});
function setLanguage(lang){currentLang=lang;document.documentElement.setAttribute('data-lang',lang);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';if(lang==='ar')document.body.style.fontFamily="'Noto Sans Arabic','Inter',sans-serif";else if(lang==='zh')document.body.style.fontFamily="'Noto Sans SC','Inter',sans-serif";else document.body.style.fontFamily="'Inter',sans-serif";const flags={en:'🇺🇸',ar:'🇪🇬',zh:'🇨🇳'},names={en:'EN',ar:'ع',zh:'中'};document.getElementById('currentLangFlag').textContent=flags[lang];document.getElementById('currentLangName').textContent=names[lang];document.querySelectorAll('.lang-option').forEach(o=>o.classList.remove('active'));const a=document.querySelector(`.lang-option[onclick="setLanguage('${lang}')"]`);if(a)a.classList.add('active');const t=translations[lang];document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k]){if(k.endsWith('_html'))el.innerHTML=t[k];else el.textContent=t[k];}});document.getElementById('langDropdown').classList.remove('active');localStorage.setItem('tenvora_lang',lang);if(typeof checkUserLoggedIn==='function')checkUserLoggedIn();}
const sL=localStorage.getItem('tenvora_lang');if(sL)setLanguage(sL);
window.addEventListener('storage',e=>{if(e.key==='tenvora_theme'){const t=localStorage.getItem('tenvora_theme')||'dark';currentTheme=t;document.documentElement.setAttribute('data-theme',t);document.getElementById('themeIcon').textContent=t==='dark'?'🌙':'☀️';}if(e.key==='tenvora_lang'){setLanguage(localStorage.getItem('tenvora_lang')||'en');}});

// Navbar scroll
let scrollTicking=false;
window.addEventListener('scroll',()=>{if(!scrollTicking){requestAnimationFrame(()=>{document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50);scrollTicking=false;});scrollTicking=true;}});
function toggleMobile(){document.getElementById('navLinks').classList.toggle('active');}

// Scroll reveal
// Scroll-reveal observer with aggressive fallback
(function initReveal(){
  var sel='.reveal,.feature-card,.pricing-card,.step-item,.exp-phone-section';
  var els=document.querySelectorAll(sel);
  if(!els.length) return;
  function show(el){var d=parseInt(el.dataset.delay)||0;if(d>0){setTimeout(function(){el.classList.add('visible');},d);}else{el.classList.add('visible');}}
  if('IntersectionObserver' in window){
    var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){show(e.target);obs.unobserve(e.target);}});},{threshold:0.01,rootMargin:'100px 0px 100px 0px'});
    els.forEach(function(el){obs.observe(el);});
  }
  // Fallback 1: show elements already in viewport immediately
  setTimeout(function(){els.forEach(function(el){if(!el.classList.contains('visible')){var r=el.getBoundingClientRect();if(r.top<window.innerHeight+200){show(el);}}});},300);
  // Fallback 2: show ALL after 3 seconds no matter what
  setTimeout(function(){els.forEach(function(el){if(!el.classList.contains('visible'))el.classList.add('visible');});},3000);
})();

// Counter animation
const cObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('[data-count]').forEach(c=>{const target=parseInt(c.dataset.count),dur=2200,start=performance.now();function up(now){const elapsed=now-start,p=Math.min(elapsed/dur,1),eased=p<0.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,cur=Math.floor(target*eased);if(target>=1000)c.textContent=(cur/1000).toFixed(cur>=10000?0:1)+'K+';else c.textContent=cur+(target===98?'%':target===24?'':'+');if(p<1)requestAnimationFrame(up);}requestAnimationFrame(up);});cObs.unobserve(e.target);}});},{threshold:0.5});
document.querySelectorAll('.stats-bar').forEach(el=>cObs.observe(el));
// Counter fallback
setTimeout(function(){document.querySelectorAll('.stats-bar').forEach(function(el){if(!el.querySelector('[data-counted]')){el.querySelectorAll('[data-count]').forEach(function(c){c.setAttribute('data-counted','1');var t=parseInt(c.dataset.count);if(t>=1000)c.textContent=(t/1000).toFixed(t>=10000?0:1)+'K+';else c.textContent=t+(t===98?'%':t===24?'':'+');});}});},4000);

// Smooth scroll nav
document.querySelectorAll('.nav-links a').forEach(link=>{link.addEventListener('click',e=>{const href=link.getAttribute('href');if(href&&href.startsWith('#')&&href.length>1){e.preventDefault();const target=document.querySelector(href);if(target){target.scrollIntoView({behavior:'smooth',block:'start'});document.getElementById('navLinks').classList.remove('active');}}});});

// Feature card mouse tracking
document.querySelectorAll('.feature-card').forEach(card=>{card.addEventListener('mousemove',e=>{const rect=card.getBoundingClientRect();card.style.setProperty('--mx',`${((e.clientX-rect.left)/rect.width)*100}%`);card.style.setProperty('--my',`${((e.clientY-rect.top)/rect.height)*100}%`);});});

// Contact & navigation helpers
function rememberReturn(){try{sessionStorage.setItem('tenvora_return_url',window.location.href);sessionStorage.setItem('tenvora_return_scroll',String(window.scrollY||0));}catch(e){}}
async function openContactChat(e){if(e)e.preventDefault();rememberReturn();const u=localStorage.getItem('tenvora_user');if(u){window.location.href='contact/index.html';return;}window.location.href='index.html?redirect='+encodeURIComponent('contact/index.html');}
function showNotification(msg){const n=document.createElement('div');n.className='toast';n.textContent=msg;document.body.appendChild(n);setTimeout(()=>{n.style.opacity='0';n.style.transform='translateY(-16px) scale(0.9)';setTimeout(()=>n.remove(),400);},3500);}

// Remember return
document.querySelectorAll('a[href="index.html"],a[href="contact/index.html"]').forEach(l=>{l.addEventListener('click',()=>rememberReturn());});
(function restoreScroll(){const s=sessionStorage.getItem('tenvora_restore_scroll_main');if(!s)return;window.addEventListener('load',()=>{window.scrollTo({top:Number(s)||0,behavior:'auto'});sessionStorage.removeItem('tenvora_restore_scroll_main');},{once:true});})();

// Page protection
(function(){const isEd=el=>el&&(el.tagName==='INPUT'||el.tagName==='TEXTAREA'||el.isContentEditable);document.addEventListener('contextmenu',e=>{e.preventDefault();});document.addEventListener('copy',e=>{if(isEd(e.target))return;e.preventDefault();});document.addEventListener('selectstart',e=>{if(isEd(e.target))return;e.preventDefault();});document.addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase();const blocked=e.key==='F12'||(e.ctrlKey&&e.shiftKey&&['i','j','c','k'].includes(k))||(e.ctrlKey&&['u','s','p'].includes(k));if(blocked){e.preventDefault();e.stopPropagation();}});})();

// Check user logged in
function checkUserLoggedIn(){const authB=document.getElementById('authButtons');const u=localStorage.getItem('tenvora_user');let d=null;if(u){try{d=JSON.parse(u);}catch(e){}}if(d&&authB){const t=translations[currentLang];const name=d.name||d.email?.split('@')[0]||'User';const init=name.charAt(0).toUpperCase();authB.innerHTML=`<a href="dashboard/index.html" class="user-badge" title="${t.welcome_back}, ${name}"><div class="user-avatar">${init}</div><span>${name}</span></a>`;}}
checkUserLoggedIn();
</script>

<!-- ═══════════════════════════════════════════
     SUPABASE MODULE (unchanged logic)
     ═══════════════════════════════════════════ -->
<script type="module">
import { supabase } from './supabase-config.js';
import { setupPageFX, goWithTransition } from './ui-effects.js';
import { getPlanCatalog, getProfile, buildOnboardingUrl } from './supabase-app.js';

try {

function syncUser(user) {
  if (user) {
    localStorage.setItem('tenvora_user', JSON.stringify({
      id: user.id,
      name: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'User',
      email: user.email || '',
      provider: user.app_metadata?.provider || 'email'
    }));
  } else {
    localStorage.removeItem('tenvora_user');
  }
  if (typeof checkUserLoggedIn === 'function') checkUserLoggedIn();
}

async function getAppDestination() {
  const { data } = await supabase.auth.getSession();
  const user = data?.session?.user;
  if (!user) return null;
  const profile = await getProfile(user.id);
  if (!profile?.username || !profile?.full_name) {
    return buildOnboardingUrl('dashboard/index.html');
  }
  return 'dashboard/index.html';
}

async function startPrimaryTrial() {
  rememberReturn();
  try {
    const destination = await getAppDestination();
    if (destination) { goWithTransition(destination); return; }
  } catch (e) {}
  goWithTransition('index.html?redirect=' + encodeURIComponent('dashboard/index.html'));
}

function startPlanCheckout(planKey) {
  rememberReturn();
  const localUser = localStorage.getItem('tenvora_user');
  if (localUser) {
    goWithTransition(`subscribe/index.html?plan=${encodeURIComponent(planKey)}`);
  } else {
    goWithTransition(`index.html?redirect=${encodeURIComponent(`subscribe/index.html?plan=${planKey}`)}`);
  }
}

window.startPlanCheckout = startPlanCheckout;
window.startPrimaryTrial = startPrimaryTrial;

const pricingButtons = document.querySelectorAll('.pricing-grid .btn-pricing');
if (pricingButtons[0]) pricingButtons[0].addEventListener('click', (e) => { e.preventDefault(); startPlanCheckout('starter'); });
if (pricingButtons[1]) pricingButtons[1].addEventListener('click', (e) => { e.preventDefault(); startPlanCheckout('growth'); });
if (pricingButtons[2]) pricingButtons[2].addEventListener('click', (e) => { e.preventDefault(); startPlanCheckout('pro'); });
if (pricingButtons[3]) pricingButtons[3].addEventListener('click', (e) => { e.preventDefault(); startPlanCheckout('enterprise'); });

async function applyPlanCatalogToPricing() {
  try {
    const catalog = await getPlanCatalog();
    const map = Object.fromEntries(catalog.map((plan) => [plan.key, plan]));
    const cards = Array.from(document.querySelectorAll('.pricing-card'));
    cards.forEach((card) => {
      const plan = map[card.dataset.planKey];
      if (!plan) return;
      const nameEl = card.querySelector('.pricing-name');
      const descEl = card.querySelector('.pricing-desc');
      const amountEl = card.querySelector('.price-amount');
      const featureEls = Array.from(card.querySelectorAll('.pricing-features li span:last-child'));
      if (nameEl) nameEl.textContent = plan.name;
      if (descEl) descEl.textContent = plan.description || '';
      if (amountEl) amountEl.textContent = Number(plan.amount).toLocaleString('en-US');
      featureEls.forEach((el, i) => { el.textContent = plan.features?.[i] || '—'; });
      card.style.opacity = plan.active === false ? '.65' : '1';
    });
  } catch (e) {}
}

await applyPlanCatalogToPricing();

document.querySelectorAll('.hero-buttons a[href="index.html"], .cta-buttons a[href="index.html"], .btn-login[href="index.html"], .btn-cta-nav[href="index.html"]').forEach((anchor) => {
  anchor.addEventListener('click', async (e) => {
    e.preventDefault();
    await startPrimaryTrial();
  });
});

const { data } = await supabase.auth.getSession();
syncUser(data?.session?.user || null);

supabase.auth.onAuthStateChange((_event, session) => {
  syncUser(session?.user || null);
});

} catch(moduleErr) { console.warn('Supabase module error (non-critical):', moduleErr); }
</script>
</body>
</html>

```

---

### 📄 `onboarding/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Onboarding — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{min-height:100vh;display:grid;place-items:center;padding:20px}
.card{width:min(100%,520px);background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:28px;position:relative;z-index:1}
.brand{display:inline-flex;align-items:center;gap:8px;font-weight:800;margin-bottom:14px}
.brand .nd{width:8px;height:8px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1)}
h1{font-family:'Space Grotesk',sans-serif;font-size:1.6rem;margin:0 0 8px}
.muted{color:var(--tx3);line-height:1.8;font-size:13px}
.field{margin-top:16px}
label{font-weight:700;font-size:13px;display:block;margin-bottom:6px}
.inp{width:100%;min-height:48px;padding:0 14px;border-radius:var(--r3);border:1px solid var(--bd);background:var(--inp);color:var(--tx);font:inherit;outline:none;transition:border-color .2s,box-shadow .2s}
.inp:focus{border-color:var(--n1);box-shadow:0 0 0 3px rgba(99,102,241,.06)}
.note{font-size:12px;color:var(--tx3);margin-top:6px;line-height:1.6}
.btn{width:100%;margin-top:18px;min-height:48px;border:none;border-radius:var(--r3);background:var(--g1);color:#fff;font:inherit;font-weight:700;cursor:pointer;transition:all .3s var(--e1)}
.btn:hover{box-shadow:0 10px 30px rgba(99,102,241,.3);transform:translateY(-1px)}
.err,.suc{margin-top:12px;padding:10px 12px;border-radius:var(--r3);font-size:13px;display:none}
.err{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er)}
.suc{background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.12);color:var(--ck)}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="card">
<div class="brand"><span>Tenvora</span><span class="nd"></span><span>Marketing</span></div>
<h1>Complete your profile</h1>
<div class="muted">Choose your display name and a unique username before continuing.</div>
<div class="field"><label for="fullName">Name</label><input id="fullName" type="text" class="inp" placeholder="Your full name"></div>
<div class="field"><label for="username">Username</label><input id="username" type="text" class="inp" placeholder="english_only_username" autocomplete="off"><div class="note">English letters, numbers, or underscore only. No spaces.</div></div>
<button class="btn" id="saveBtn">Save and continue</button>
<div class="err" id="errorBox"></div>
<div class="suc" id="successBox"></div>
</div>

<script src="../tenvora-scroll.js"></script>
<script src="../supabase.bundle.js"></script>
<script type="module">
    import { getLang, getTheme, getRedirectTarget, requireAuth, saveProfile, isValidUsername, normalizeUsername } from '../supabase-app.js';
    import { setupPageFX, goWithTransition } from '../ui-effects.js';
    import { getPortalText } from '../portal-i18n.js';

    const body = document.body, docEl = document.documentElement;
    const fullNameEl = document.getElementById('fullName');
    const usernameEl = document.getElementById('username');
    const errorBox = document.getElementById('errorBox');
    const successBox = document.getElementById('successBox');
    const redirectTarget = getRedirectTarget('dashboard/index.html');

    function applyThemeAndLang() {
      const theme = getTheme(), lang = getLang();
      body.classList.toggle('light', theme === 'light');
      docEl.lang = lang === 'zh' ? 'zh-CN' : lang;
      docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      body.setAttribute('dir', docEl.dir);
    }

    function showError(msg) { successBox.style.display = 'none'; errorBox.textContent = msg; errorBox.style.display = 'block'; }
    function showSuccess(msg) { errorBox.style.display = 'none'; successBox.textContent = msg; successBox.style.display = 'block'; }

    usernameEl.addEventListener('input', () => {
      usernameEl.value = normalizeUsername(usernameEl.value).replace(/[^a-z0-9_]/g, '');
    });

    applyThemeAndLang();
    const t = getPortalText('onboarding', getLang());
    document.title = t.pageTitle;
    document.querySelector('h1').textContent = t.heading;
    document.querySelector('.muted').textContent = t.sub;
    document.querySelector('label[for="fullName"]').textContent = t.name;
    fullNameEl.placeholder = t.namePh;
    document.querySelector('label[for="username"]').textContent = t.username;
    usernameEl.placeholder = t.usernamePh;
    document.querySelector('.note').textContent = t.note;
    document.getElementById('saveBtn').textContent = t.save;

    const user = await requireAuth(`onboarding/index.html?redirect=${encodeURIComponent(redirectTarget)}`);
    if (!user) throw new Error('redirecting');
    fullNameEl.value = user.user_metadata?.full_name || user.user_metadata?.name || '';

    document.getElementById('saveBtn').addEventListener('click', async () => {
      const fullName = fullNameEl.value.trim();
      const username = normalizeUsername(usernameEl.value);
      if (!isValidUsername(username)) { showError(t.usernameErr); return; }
      try {
        await saveProfile({ user, fullName, username });
        showSuccess(t.success);
        setTimeout(() => { goWithTransition(`../${redirectTarget}`); }, 800);
      } catch (error) { showError(error.message || 'Could not save.'); }
    });
</script>
</body></html>

```

---

### 📄 `package.json`

> ⚠️ **ملف فارغ**

```json
```

---

### 📄 `page-state.js`

```javascript
export function applySavedThemeAndLang(body, docEl, getTheme, getLang) {
  const theme = getTheme();
  const lang = getLang();
  body.classList.toggle('light', theme === 'light');
  docEl.lang = lang === 'zh' ? 'zh-CN' : lang;
  docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
  body.setAttribute('dir', docEl.dir);
  body.classList.toggle('zh', lang === 'zh');
  return { theme, lang };
}

export function watchSavedThemeAndLang(getTheme, getLang, onChange) {
  window.addEventListener('storage', (e) => {
    if (e.key === 'tenvora_theme' || e.key === 'tenvora_lang') {
      onChange({ theme: getTheme(), lang: getLang() });
    }
  });
}

```

---

### 📄 `portal-i18n.js`

```javascript
const T = {
  dashboard: {
    en: { pageTitle:'Tenvora Dashboard', brand:'Dashboard', profile:'Profile', subscription:'Subscription', quick:'Quick actions', choose:'Choose a plan', support:'Open support chat', manage:'Manage account', noSub:'No subscription yet', noSubHint:'Choose a plan from the homepage pricing section to continue.', pending:'Your payment is being reviewed and your account will be activated soon.', name:'Name', username:'Username', email:'Email', logout:'Logout', account:'Account', admin:'Admin' },
    ar: { pageTitle:'لوحة تحكم Tenvora', brand:'لوحة التحكم', profile:'الملف الشخصي', subscription:'الاشتراك', quick:'إجراءات سريعة', choose:'اختر خطة', support:'افتح دردشة الدعم', manage:'إدارة الحساب', noSub:'لا يوجد اشتراك بعد', noSubHint:'اختر خطة من قسم الأسعار في الصفحة الرئيسية للمتابعة.', pending:'جاري مراجعة الدفعة الخاصة بك وتفعيل حسابك.', name:'الاسم', username:'اسم المستخدم', email:'البريد الإلكتروني', logout:'تسجيل الخروج', account:'الحساب', admin:'الإدارة' },
    zh: { pageTitle:'Tenvora 仪表板', brand:'仪表板', profile:'个人资料', subscription:'订阅', quick:'快捷操作', choose:'选择方案', support:'打开支持聊天', manage:'管理账户', noSub:'还没有订阅', noSubHint:'请从首页价格区选择一个方案继续。', pending:'您的付款正在审核中，账户即将被激活。', name:'姓名', username:'用户名', email:'邮箱', logout:'退出登录', account:'账户', admin:'管理' }
  },
  account: {
    en: { pageTitle:'Tenvora Account', brand:'Account', dashboard:'Dashboard', support:'Support', profileInfo:'Profile information', changeEmail:'Change email', changeEmailText:'Supabase will send a verification email to confirm the new address.', newEmail:'New email', newEmailPh:'new@email.com', sendVerification:'Send verification', emailNote:'You must open the verification link sent to the new email address.', passwordSec:'Password security', passwordText:'Send a secure password reset link to your current email address.', sendReset:'Send password reset email', passwordNote:'Open the email link, then set a new password from the reset page.', usernameRules:'Username rules', usernameRulesText:'Your username is unique and can only contain English lowercase letters, numbers, and underscore.', name:'Name', username:'Username', email:'Email' },
    ar: { pageTitle:'حساب Tenvora', brand:'الحساب', dashboard:'لوحة التحكم', support:'الدعم', profileInfo:'معلومات الملف الشخصي', changeEmail:'تغيير البريد الإلكتروني', changeEmailText:'سيقوم Supabase بإرسال رسالة تحقق لتأكيد البريد الجديد.', newEmail:'البريد الجديد', newEmailPh:'new@email.com', sendVerification:'إرسال التحقق', emailNote:'يجب فتح رابط التحقق المرسل إلى البريد الجديد.', passwordSec:'أمان كلمة المرور', passwordText:'أرسل رابطًا آمنًا لإعادة تعيين كلمة المرور إلى بريدك الحالي.', sendReset:'إرسال بريد إعادة التعيين', passwordNote:'افتح رابط البريد ثم عيّن كلمة مرور جديدة من صفحة إعادة التعيين.', usernameRules:'قواعد اسم المستخدم', usernameRulesText:'اسم المستخدم فريد ولا يمكن أن يحتوي إلا على حروف إنجليزية صغيرة وأرقام وشرطة سفلية.', name:'الاسم', username:'اسم المستخدم', email:'البريد الإلكتروني' },
    zh: { pageTitle:'Tenvora 账户', brand:'账户', dashboard:'仪表板', support:'支持', profileInfo:'个人资料信息', changeEmail:'更改邮箱', changeEmailText:'Supabase 会发送验证邮件确认新地址。', newEmail:'新邮箱', newEmailPh:'new@email.com', sendVerification:'发送验证', emailNote:'请打开发送到新邮箱地址的验证链接。', passwordSec:'密码安全', passwordText:'向当前邮箱发送安全的密码重置链接。', sendReset:'发送密码重置邮件', passwordNote:'打开邮件链接，然后在重置页面设置新密码。', usernameRules:'用户名规则', usernameRulesText:'用户名必须唯一，只能使用英文小写字母、数字和下划线。', name:'姓名', username:'用户名', email:'邮箱' }
  },
  onboarding: {
    en: { pageTitle:'Tenvora Onboarding', heading:'Complete your profile', sub:'Choose your display name and a unique username before continuing.', name:'Name', namePh:'Your full name', username:'Username', usernamePh:'english_only_username', note:'Use only English letters, numbers, or underscore. No spaces, no symbols, no Arabic, no decorations.', save:'Save and continue', usernameErr:'Username must be 3-20 characters and use only English letters, numbers, or underscore.', success:'Saved successfully. Redirecting...' },
    ar: { pageTitle:'تهيئة حساب Tenvora', heading:'أكمل ملفك الشخصي', sub:'اختر اسم العرض واسم مستخدم فريد قبل المتابعة.', name:'الاسم', namePh:'اسمك الكامل', username:'اسم المستخدم', usernamePh:'english_only_username', note:'استخدم حروفًا إنجليزية أو أرقامًا أو شرطة سفلية فقط. بدون مسافات أو رموز أو عربية أو زخارف.', save:'احفظ وتابع', usernameErr:'يجب أن يكون اسم المستخدم من 3 إلى 20 حرفًا ويحتوي فقط على أحرف إنجليزية أو أرقام أو شرطة سفلية.', success:'تم الحفظ بنجاح. جارٍ التحويل...' },
    zh: { pageTitle:'Tenvora 引导设置', heading:'完善您的资料', sub:'继续之前，请选择显示名称和唯一用户名。', name:'姓名', namePh:'您的全名', username:'用户名', usernamePh:'english_only_username', note:'仅使用英文、数字或下划线。不要空格、特殊符号、阿拉伯语或装饰字符。', save:'保存并继续', usernameErr:'用户名必须为 3-20 个字符，只能使用英文字母、数字或下划线。', success:'保存成功，正在跳转...' }
  },
  subscribe: {
    en: { pageTitle:'Tenvora Subscription', brand:'Subscription', selected:'Selected subscription', available:'Available payment method', transfer:'Transfer to this number:', account:'Account name:', copy:'Copy number', next:'Next', note:'Press next only after you complete the transfer.', copySuccess:'Number copied successfully.', copyError:'Could not copy automatically. Please copy the number manually.', prepError:'Could not prepare your subscription. Please make sure the subscriptions SQL setup was executed in Supabase.', notReady:'Subscription is not ready yet.' },
    ar: { pageTitle:'اشتراك Tenvora', brand:'الاشتراك', selected:'الاشتراك المختار', available:'وسيلة الدفع المتاحة', transfer:'حوّل إلى هذا الرقم:', account:'اسم الحساب:', copy:'نسخ الرقم', next:'التالي', note:'اضغط التالي فقط بعد إتمام التحويل.', copySuccess:'تم نسخ الرقم بنجاح.', copyError:'تعذر النسخ تلقائيًا. يرجى نسخ الرقم يدويًا.', prepError:'تعذر تجهيز الاشتراك. تأكد من تشغيل ملف SQL الخاص بالاشتراكات في Supabase.', notReady:'الاشتراك غير جاهز بعد.' },
    zh: { pageTitle:'Tenvora 订阅', brand:'订阅', selected:'已选订阅', available:'可用支付方式', transfer:'请转账到此号码：', account:'账户姓名：', copy:'复制号码', next:'下一步', note:'请在完成转账后再点击下一步。', copySuccess:'号码复制成功。', copyError:'无法自动复制，请手动复制号码。', prepError:'无法准备订阅，请确认已在 Supabase 中执行订阅 SQL 设置。', notReady:'订阅尚未准备好。' }
  },
  upload: {
    en: { pageTitle:'Tenvora Upload Receipt', brand:'Receipt Center', heading:'Upload your payment receipt', sub:'Choose the best method for your receipt: pick an image from your gallery or capture the receipt directly from your camera. After upload, your payment will move to review automatically.', galleryTitle:'Choose from gallery', galleryText:'Select a screenshot or saved receipt image from your device.', cameraTitle:'Capture with camera', cameraText:'Open the camera directly and take a clear photo of the transfer receipt.', empty:'No image selected yet.<br />Your selected receipt preview will appear here.', noFile:'No file selected', upload:'Upload receipt and continue', chooseFirst:'Please choose or capture an image first.', missingSub:'Missing subscription reference. Please go back and choose your plan again.', uploaded:'Receipt uploaded successfully. Redirecting to dashboard...' },
    ar: { pageTitle:'رفع الإيصال - Tenvora', brand:'مركز الإيصالات', heading:'ارفع إيصال الدفع', sub:'اختر الطريقة الأنسب لإيصالك: صورة من المعرض أو تصوير مباشر بالكاميرا. بعد الرفع ستنتقل الدفعة تلقائيًا إلى المراجعة.', galleryTitle:'اختر من المعرض', galleryText:'اختر لقطة شاشة أو صورة الإيصال المحفوظة على جهازك.', cameraTitle:'صوّر بالكاميرا', cameraText:'افتح الكاميرا مباشرة والتقط صورة واضحة لإيصال التحويل.', empty:'لم يتم اختيار صورة بعد.<br />ستظهر هنا معاينة الإيصال المختار.', noFile:'لم يتم اختيار ملف', upload:'رفع الإيصال والمتابعة', chooseFirst:'يرجى اختيار صورة أو تصويرها أولًا.', missingSub:'مرجع الاشتراك غير موجود. ارجع واختر الخطة مرة أخرى.', uploaded:'تم رفع الإيصال بنجاح. جارٍ التحويل إلى لوحة التحكم...' },
    zh: { pageTitle:'上传回执 - Tenvora', brand:'回执中心', heading:'上传您的付款回执', sub:'请选择最适合的方式：从相册中选择图片，或直接使用相机拍摄回执。上传后，付款会自动进入审核。', galleryTitle:'从相册选择', galleryText:'从设备中选择截图或已保存的回执图片。', cameraTitle:'使用相机拍摄', cameraText:'直接打开相机并拍摄清晰的转账回执照片。', empty:'尚未选择图片。<br />所选回执预览将显示在这里。', noFile:'未选择文件', upload:'上传回执并继续', chooseFirst:'请先选择或拍摄图片。', missingSub:'缺少订阅引用，请返回重新选择方案。', uploaded:'回执上传成功，正在跳转到仪表板...' }
  },
  reset: {
    en: { pageTitle:'Tenvora Reset Password', heading:'Set your new password', sub:'Open this page from the reset email, then choose a strong new password.', label:'New password', ph:'Minimum 8 characters', save:'Save new password', err:'Password must be at least 8 characters.', success:'Password updated successfully. Redirecting...' },
    ar: { pageTitle:'إعادة تعيين كلمة المرور - Tenvora', heading:'عيّن كلمة المرور الجديدة', sub:'افتح هذه الصفحة من رسالة إعادة التعيين، ثم اختر كلمة مرور قوية جديدة.', label:'كلمة المرور الجديدة', ph:'8 أحرف على الأقل', save:'حفظ كلمة المرور الجديدة', err:'يجب أن تكون كلمة المرور 8 أحرف على الأقل.', success:'تم تحديث كلمة المرور بنجاح. جارٍ التحويل...' },
    zh: { pageTitle:'Tenvora 重置密码', heading:'设置新密码', sub:'请从重置邮件打开此页面，然后选择一个新的强密码。', label:'新密码', ph:'至少 8 个字符', save:'保存新密码', err:'密码至少需要 8 个字符。', success:'密码更新成功，正在跳转...' }
  },
  admin: {
    en: { pageTitle:'Tenvora Admin Dashboard', brand:'Admin Control', userDash:'User Dashboard', support:'Support Chat', logout:'Logout', pending:'Pending review', approved:'Approved', rejected:'Rejected', needsContact:'Needs contact', activeUsers:'Active users', allStatuses:'All statuses', allLogs:'All logs', approvedLogs:'Approved logs', rejectedLogs:'Rejected logs', refresh:'Refresh', subs:'Subscriptions', subsDesc:'Search any client by email and review their latest and previous subscriptions.', details:'Subscription details', detailsEmpty:'Select a subscription from the left panel to review payment details, receipt image, notes, history, and actions.', fullName:'Full name', email:'Email', username:'Username', plan:'Plan', amount:'Amount', createdAt:'Created at', reviewedAt:'Last payment review', receiptAt:'Receipt uploaded at', history:'Client subscription history', receipt:'Receipt image', receiptEmpty:'No receipt image uploaded yet.', zoom:'Zoom receipt', settings:'Plan settings', settingsDesc:'Update package prices and features. Changes will appear on the public pricing section and checkout flow.', logs:'Operations log', logsDesc:'Track approved, rejected, paused, and contact-required actions.', close:'Close', approve:'Approve', reject:'Reject', needContact:'Needs contact', pause:'Pause subscription', reactivate:'Reactivate' },
    ar: { pageTitle:'لوحة إدارة Tenvora', brand:'لوحة التحكم الإدارية', userDash:'لوحة المستخدم', support:'دردشة الدعم', logout:'تسجيل الخروج', pending:'قيد المراجعة', approved:'مقبول', rejected:'مرفوض', needsContact:'يرجى التواصل', activeUsers:'المستخدمون النشطون', allStatuses:'كل الحالات', allLogs:'كل السجلات', approvedLogs:'سجلات القبول', rejectedLogs:'سجلات الرفض', refresh:'تحديث', subs:'الاشتراكات', subsDesc:'ابحث عن أي عميل بالإيميل وراجع أحدث وأقدم اشتراكاته.', details:'تفاصيل الاشتراك', detailsEmpty:'اختر اشتراكًا من القائمة اليسرى لمراجعة الدفع وصورة الإيصال والملاحظات والسجل والإجراءات.', fullName:'الاسم الكامل', email:'البريد الإلكتروني', username:'اسم المستخدم', plan:'الخطة', amount:'المبلغ', createdAt:'تاريخ الإنشاء', reviewedAt:'آخر مراجعة للدفع', receiptAt:'تاريخ رفع الإيصال', history:'سجل اشتراكات العميل', receipt:'صورة الإيصال', receiptEmpty:'لا توجد صورة إيصال مرفوعة بعد.', zoom:'تكبير الإيصال', settings:'إعدادات الباقات', settingsDesc:'حدّث أسعار الباقات ومزاياها. ستظهر التغييرات في قسم الأسعار العام ومسار الاشتراك.', logs:'سجل العمليات', logsDesc:'تابع عمليات القبول والرفض والإيقاف وطلب التواصل.', close:'إغلاق', approve:'قبول', reject:'رفض', needContact:'يرجى التواصل', pause:'إيقاف الاشتراك', reactivate:'إعادة تفعيل' },
    zh: { pageTitle:'Tenvora 管理面板', brand:'管理控制台', userDash:'用户仪表板', support:'支持聊天', logout:'退出登录', pending:'待审核', approved:'已通过', rejected:'已拒绝', needsContact:'请联系', activeUsers:'活跃用户', allStatuses:'所有状态', allLogs:'全部日志', approvedLogs:'通过日志', rejectedLogs:'拒绝日志', refresh:'刷新', subs:'订阅', subsDesc:'按邮箱搜索任意客户，并查看其最新和历史订阅。', details:'订阅详情', detailsEmpty:'请从左侧选择一个订阅，以查看付款详情、回执图片、备注、历史和操作。', fullName:'姓名', email:'邮箱', username:'用户名', plan:'方案', amount:'金额', createdAt:'创建时间', reviewedAt:'最近审核时间', receiptAt:'回执上传时间', history:'客户订阅历史', receipt:'回执图片', receiptEmpty:'尚未上传回执图片。', zoom:'放大回执', settings:'套餐设置', settingsDesc:'更新套餐价格和功能。更改将显示在公开价格区和结账流程中。', logs:'操作日志', logsDesc:'跟踪通过、拒绝、暂停和联系请求操作。', close:'关闭', approve:'通过', reject:'拒绝', needContact:'请联系', pause:'暂停订阅', reactivate:'重新启用' }
  }
};

export function getPortalText(page, lang) {
  return (T[page] && T[page][lang]) || T[page].en;
}

export function getStatusLabel(lang, status) {
  const map = {
    en: { pending_payment: 'Pending payment', pending_review: 'Pending review', approved: 'Approved', rejected: 'Rejected', needs_contact: 'Please contact support', paused: 'Paused', closed: 'Closed', open: 'Open' },
    ar: { pending_payment: 'في انتظار الدفع', pending_review: 'قيد المراجعة', approved: 'مقبول', rejected: 'مرفوض', needs_contact: 'يرجى التواصل', paused: 'موقوف', closed: 'منتهية', open: 'مفتوحة' },
    zh: { pending_payment: '等待付款', pending_review: '审核中', approved: '已通过', rejected: '已拒绝', needs_contact: '请联系客服', paused: '已暂停', closed: '已关闭', open: '打开' }
  };
  return (map[lang] && map[lang][status]) || (map.en[status]) || status;
}

```

---

### 📄 `server.js`

> ⚠️ **ملف فارغ**

```javascript
```

---

### 📄 `storage.rules`

```text
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /user_uploads/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}

```

---

### 📄 `subscribe/index.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Subscribe — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{min-height:100vh;display:grid;place-items:center;padding:20px}
.card{width:min(100%,620px);background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:26px;position:relative;z-index:1}
.brand{display:inline-flex;align-items:center;gap:8px;font-weight:800;margin-bottom:12px}
.brand .nd{width:8px;height:8px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1)}
h1{font-family:'Space Grotesk',sans-serif;font-size:1.4rem;margin:0 0 8px}
.muted{color:var(--tx3);line-height:1.8;font-size:13px}
.box{margin-top:16px;padding:16px;border:1px solid var(--bd);border-radius:var(--r4);background:rgba(255,255,255,.02)}
[data-theme=light] .box{background:rgba(0,0,0,.01)}
.amount{font-size:1.8rem;font-weight:800;margin-top:6px}
.copy-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.copy-inp{flex:1;min-height:46px;border-radius:var(--r3);border:1px solid var(--bd);background:var(--inp);color:var(--tx);padding:0 12px;font:inherit}
.btn{min-height:46px;border:none;border-radius:var(--r3);padding:0 18px;font:inherit;font-weight:700;cursor:pointer;transition:all .3s var(--e1)}
.bp{background:var(--g1);color:#fff}.bp:hover{box-shadow:0 8px 24px rgba(99,102,241,.25);transform:translateY(-1px)}
.bp:disabled{opacity:.5;cursor:not-allowed}
.bs2{background:var(--cd);border:1px solid var(--bd);color:var(--tx)}.bs2:hover{border-color:var(--bh);background:var(--gw1)}
.next{width:100%;margin-top:16px}
.note{margin-top:10px;color:var(--tx3);font-size:12px}
.msg{margin-top:10px;padding:10px 12px;border-radius:var(--r3);font-size:12px;display:none}
.msg.ok{display:block;background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.12);color:var(--ck)}
.msg.err{display:block;background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er)}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="card">
<div class="brand"><span>Tenvora</span><span class="nd"></span><span>Subscription</span></div>
<h1 id="planTitle">Selected plan</h1>
<div class="muted">Pay using Vodafone Cash, then upload the receipt.</div>
<div class="box"><div class="muted">Selected subscription</div><div class="amount" id="planAmount"></div></div>
<div class="box"><div class="muted">Payment method</div><div style="font-weight:800;margin-top:6px">Vodafone Cash</div><div class="note">Transfer to this number:</div>
<div class="copy-row"><input class="copy-inp" id="phoneNumber" readonly><button class="btn bs2" id="copyBtn">Copy</button></div>
<div class="note">Account name: <strong>محمد ابراهيم</strong></div></div>
<button class="btn bp next" id="nextBtn">Next</button>
<div class="note">Press next only after you complete the transfer.</div>
<div class="msg" id="msg"></div>
</div>

<script src="../tenvora-scroll.js"></script>
<script src="../supabase.bundle.js"></script>
<script type="module">
    import { PAYMENT_INFO, PLANS, getTheme, getLang, getRedirectTarget, requireCompleteUser, createSubscription, getLatestSubscription, formatCurrency, getPlanByKey } from '../supabase-app.js';
    import { setupPageFX, goWithTransition } from '../ui-effects.js';
    import { getPortalText } from '../portal-i18n.js';

    const body=document.body, docEl=document.documentElement;
    const params=new URLSearchParams(location.search);
    const planKey=params.get('plan');
    let plan=PLANS[planKey];

    function apply(){const theme=getTheme(),lang=getLang(); body.classList.toggle('light',theme==='light'); docEl.lang=lang==='zh'?'zh-CN':lang; docEl.dir=lang==='ar'?'rtl':'ltr'; body.setAttribute('dir',docEl.dir);}
    function setMsg(type,text){const el=document.getElementById('msg'); el.className=`msg ${type}`; el.textContent=text;}

    apply();
    const t = getPortalText('subscribe', getLang());
    document.title = t.pageTitle;
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.textContent = t.next;
    nextBtn.disabled = true;
    let subscription = null;

    plan = await getPlanByKey(planKey) || plan;
    if(!plan){ goWithTransition('../main.html#pricing'); throw new Error('no plan'); }
    document.getElementById('planTitle').textContent=`${plan.name} plan`;
    document.getElementById('planAmount').textContent=formatCurrency(plan.amount);
    document.getElementById('phoneNumber').value=PAYMENT_INFO.number;

    const result=await requireCompleteUser(`subscribe/index.html?plan=${encodeURIComponent(plan.key)}`);
    if(!result) throw new Error('redirecting');
    const { user, profile } = result;

    try {
      subscription = await getLatestSubscription(user.id);
      if (!subscription || subscription.plan_key !== plan.key || subscription.status === 'approved' || subscription.status === 'rejected') {
        subscription = await createSubscription({ user, profile, plan });
      }
      nextBtn.disabled = false;
    } catch (error) { setMsg('err', error.message || t.prepError); }

    document.getElementById('copyBtn').addEventListener('click', async()=>{
      try { await navigator.clipboard.writeText(PAYMENT_INFO.number); setMsg('ok', t.copySuccess); }
      catch (e) { setMsg('err', t.copyError); }
    });

    nextBtn.addEventListener('click', ()=>{
      if (!subscription?.id) { setMsg('err', t.notReady); return; }
      goWithTransition(`upload.html?subscription=${encodeURIComponent(subscription.id)}&plan=${encodeURIComponent(plan.key)}`);
    });
</script>
</body></html>

```

---

### 📄 `subscribe/upload.html`

```html
<!DOCTYPE html><html lang="en" dir="ltr" data-theme="dark"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Upload Receipt — Tenvora</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tenvora-ui.css">
<style>
body{min-height:100vh;display:grid;place-items:center;padding:20px}
.card{width:min(100%,620px);background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);padding:26px;position:relative;z-index:1}
.brand{display:inline-flex;align-items:center;gap:8px;font-weight:800;margin-bottom:12px}
.brand .nd{width:8px;height:8px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1)}
h1{font-family:'Space Grotesk',sans-serif;font-size:1.4rem;margin:0 0 8px}
.muted{color:var(--tx3);line-height:1.8;font-size:13px}
.upload-zone{margin-top:16px;padding:32px;border:2px dashed var(--bd);border-radius:var(--r4);text-align:center;cursor:pointer;transition:border-color .3s,background .3s}
.upload-zone:hover{border-color:var(--bh);background:var(--gw1)}
.upload-zone input{display:none}
.preview{margin-top:14px;border:1px solid var(--bd);border-radius:var(--r4);overflow:hidden;min-height:120px;display:grid;place-items:center;background:rgba(255,255,255,.02)}
.preview img{max-width:100%;max-height:300px;display:block}
.btn{width:100%;margin-top:16px;min-height:46px;border:none;border-radius:var(--r3);background:var(--g1);color:#fff;font:inherit;font-weight:700;cursor:pointer;transition:all .3s var(--e1)}
.btn:hover{box-shadow:0 8px 24px rgba(99,102,241,.25);transform:translateY(-1px)}
.btn:disabled{opacity:.5;cursor:not-allowed}
.msg{margin-top:10px;padding:10px 12px;border-radius:var(--r3);font-size:12px;display:none}
.msg.ok{display:block;background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.12);color:var(--ck)}
.msg.err{display:block;background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.12);color:var(--er)}
</style></head><body>
<div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div>

<div class="card">
<div class="brand"><span>Tenvora</span><span class="nd"></span><span>Receipt</span></div>
<h1>Upload your payment receipt</h1>
<div class="muted">Choose an image from your gallery or capture with camera.</div>
<div class="upload-zone" id="dropZone" onclick="document.getElementById('fileInput').click()">
<div style="font-size:32px;margin-bottom:8px">📷</div>
<div style="font-weight:600;margin-bottom:4px">Tap to choose image</div>
<div class="muted" id="fileName">No file selected</div>
<input type="file" id="fileInput" accept="image/*">
</div>
<div class="preview" id="preview"><div class="muted">Preview will appear here</div></div>
<button class="btn" id="uploadBtn" disabled>Upload receipt and continue</button>
<div class="msg" id="msg"></div>
</div>

<script src="../tenvora-scroll.js"></script>
<script src="../supabase.bundle.js"></script>
<script type="module">
    import { getTheme, getLang, requireCompleteUser, uploadReceipt, submitSubscriptionReceipt } from '../supabase-app.js';
    import { setupPageFX, goWithTransition } from '../ui-effects.js';
    import { getPortalText } from '../portal-i18n.js';

    const body=document.body, docEl=document.documentElement;
    const params=new URLSearchParams(location.search);
    const subscriptionId=params.get('subscription');
    const planKey=params.get('plan');

    function apply(){const theme=getTheme(),lang=getLang(); body.classList.toggle('light',theme==='light'); docEl.lang=lang==='zh'?'zh-CN':lang; docEl.dir=lang==='ar'?'rtl':'ltr'; body.setAttribute('dir',docEl.dir);}
    function setMsg(type,text){const el=document.getElementById('msg'); el.className=`msg ${type}`; el.textContent=text;}
    apply();
    const t = getPortalText('upload', getLang());
    document.title = t.pageTitle;

    if(!subscriptionId){setMsg('err',t.missingSub||'Missing subscription.'); throw new Error('no sub');}

    const result=await requireCompleteUser(`subscribe/upload.html?subscription=${encodeURIComponent(subscriptionId)}&plan=${encodeURIComponent(planKey||'')}`);
    if(!result) throw new Error('redirecting');
    const {user}=result;

    let selectedFile=null;
    const fileInput=document.getElementById('fileInput');
    const preview=document.getElementById('preview');
    const uploadBtn=document.getElementById('uploadBtn');

    fileInput.addEventListener('change',function(){
      const file=fileInput.files[0];
      if(!file) return;
      selectedFile=file;
      document.getElementById('fileName').textContent=file.name;
      const reader=new FileReader();
      reader.onload=function(e){preview.innerHTML='<img src="'+e.target.result+'" alt="Receipt">';};
      reader.readAsDataURL(file);
      uploadBtn.disabled=false;
    });

    uploadBtn.addEventListener('click',async function(){
      if(!selectedFile){setMsg('err',t.chooseFirst||'Choose an image first.');return;}
      uploadBtn.disabled=true;
      uploadBtn.textContent='Uploading...';
      try{
        const path=await uploadReceipt({file:selectedFile,userId:user.id,subscriptionId});
        await submitSubscriptionReceipt({subscriptionId,receiptPath:path,userId:user.id});
        setMsg('ok',t.uploaded||'Receipt uploaded! Redirecting...');
        setTimeout(()=>{goWithTransition('../dashboard/index.html');},1200);
      }catch(error){
        setMsg('err',error.message||'Upload failed.');
        uploadBtn.disabled=false;
        uploadBtn.textContent='Upload receipt and continue';
      }
    });
</script>
</body></html>

```

---

### 📄 `supabase-admin-dashboard-setup.sql`

```sql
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
```

---

### 📄 `supabase-app.js`

```javascript
import { supabase } from './supabase-config.js';

export const STORAGE_KEYS = {
  theme: 'tenvora_theme',
  lang: 'tenvora_lang',
  user: 'tenvora_user',
  remember: 'tenvora_remember',
  rememberedEmail: 'tenvora_remembered_email',
  returnUrl: 'tenvora_return_url',
  returnScroll: 'tenvora_return_scroll',
  restoreScroll: 'tenvora_restore_scroll_main'
};

export const PLANS = {
  starter: { key: 'starter', name: 'Starter', amount: 199 },
  growth: { key: 'growth', name: 'Growth', amount: 499 },
  pro: { key: 'pro', name: 'Pro', amount: 899 },
  enterprise: { key: 'enterprise', name: 'Enterprise', amount: 1999 }
};

export const PLAN_DETAILS = {
  starter: { key: 'starter', name: 'Starter', amount: 199, description: 'Perfect for beginners exploring AI marketing.', features: ['1 Social Channel','AI Marketing Strategy','5 AI Videos / Month','Basic Script Writing','Comment Auto-Reply'], featured: false, active: true },
  growth: { key: 'growth', name: 'Growth', amount: 499, description: 'For creators serious about scaling.', features: ['3 Social Channels','Advanced AI Strategy','20 AI Videos / Month','Hook-Optimized Scripts','Comment Auto-Reply','DM Auto-Reply','Growth Analytics'], featured: false, active: true },
  pro: { key: 'pro', name: 'Pro', amount: 899, description: 'Full AI power for professionals.', features: ['Unlimited Channels','Premium AI Strategy','50 AI Videos / Month','Viral Hook Engine','Full Auto-Reply Suite','Advanced Analytics','Auto-Publish All Platforms','Priority Support'], featured: true, active: true },
  enterprise: { key: 'enterprise', name: 'Enterprise', amount: 1999, description: 'Custom solutions for agencies and brands.', features: ['Unlimited Everything','Custom AI Training','Unlimited AI Videos','Custom Brand Voice AI','Full Automation Suite','White-Label Reports','API Access','Dedicated Account Manager'], featured: false, active: true }
};

export const PAYMENT_INFO = {
  method: 'Vodafone Cash',
  number: '01031509889',
  accountName: 'محمد ابراهيم'
};

export function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
}

export function getLang() {
  return localStorage.getItem(STORAGE_KEYS.lang) || 'en';
}

export function getDisplayName(user, profile = null) {
  return profile?.full_name || user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'User';
}

export function isValidUsername(username) {
  return /^[a-z0-9_]{3,20}$/.test(username || '');
}

export function normalizeUsername(username) {
  return String(username || '').trim().toLowerCase();
}

export function setRememberPreference(email, enabled) {
  if (enabled) {
    localStorage.setItem(STORAGE_KEYS.remember, 'true');
    if (email) localStorage.setItem(STORAGE_KEYS.rememberedEmail, email);
  } else {
    localStorage.removeItem(STORAGE_KEYS.remember);
    localStorage.removeItem(STORAGE_KEYS.rememberedEmail);
  }
}

export function clearLocalUser() {
  localStorage.removeItem(STORAGE_KEYS.user);
}

export function syncLocalUser(user, profile = null) {
  if (!user) {
    clearLocalUser();
    return;
  }
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify({
    id: user.id,
    name: getDisplayName(user, profile),
    email: user.email || profile?.email || '',
    username: profile?.username || '',
    provider: user.app_metadata?.provider || user.identities?.[0]?.provider || 'email'
  }));
}

export function buildLoginUrl(redirect = 'dashboard/index.html') {
  return `/index.html?redirect=${encodeURIComponent(redirect)}`;
}

export function buildOnboardingUrl(redirect = 'dashboard/index.html') {
  return `/onboarding/index.html?redirect=${encodeURIComponent(redirect)}`;
}

export function getRedirectTarget(fallback = 'dashboard/index.html') {
  return new URLSearchParams(window.location.search).get('redirect') || fallback;
}

export function formatCurrency(amount) {
  return `${Number(amount).toLocaleString('en-US')} EGP`;
}

export async function getSessionUser() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data?.session?.user || null;
}

export async function getProfile(userId) {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getSessionAndProfile() {
  const user = await getSessionUser();
  if (!user) return { user: null, profile: null };
  const profile = await getProfile(user.id);
  syncLocalUser(user, profile);
  return { user, profile };
}

export async function requireAuth(redirectPath) {
  const { user } = await getSessionAndProfile();
  if (!user) {
    window.location.replace(buildLoginUrl(redirectPath));
    return null;
  }
  return user;
}

export async function requireCompleteUser(redirectPath) {
  const { user, profile } = await getSessionAndProfile();
  if (!user) {
    window.location.replace(buildLoginUrl(redirectPath));
    return null;
  }
  if (!profile?.username || !profile?.full_name) {
    window.location.replace(buildOnboardingUrl(redirectPath));
    return null;
  }
  return { user, profile };
}

export async function saveProfile({ user, fullName, username }) {
  const cleanUsername = normalizeUsername(username);
  const cleanName = String(fullName || '').trim();

  if (!cleanName || cleanName.length < 2) {
    throw new Error('Please enter a valid name.');
  }
  if (!isValidUsername(cleanUsername)) {
    throw new Error('Username must be 3-20 characters and use only English letters, numbers, or underscore.');
  }

  const payload = {
    user_id: user.id,
    email: user.email || '',
    full_name: cleanName,
    username: cleanUsername,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('profiles')
    .upsert(payload, { onConflict: 'user_id' })
    .select()
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new Error('This username is already taken.');
    }
    throw error;
  }

  syncLocalUser(user, data);
  return data;
}

export async function isAdminUser(userId) {
  if (!userId) return false;
  const { data, error } = await supabase
    .from('admin_roles')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return !!data;
}

export async function requireAdmin(redirectPath = 'admin/index.html') {
  const { user, profile } = await getSessionAndProfile();
  if (!user) {
    window.location.replace(buildLoginUrl(redirectPath));
    return null;
  }
  const isAdmin = await isAdminUser(user.id);
  if (!isAdmin) {
    window.location.replace('/dashboard/index.html');
    return null;
  }
  return { user, profile };
}

export async function getPlanCatalog() {
  const { data, error } = await supabase
    .from('plan_settings')
    .select('*');

  if (error || !data || !data.length) {
    return Object.values(PLAN_DETAILS);
  }

  const order = ['starter', 'growth', 'pro', 'enterprise'];
  return data
    .map((item) => ({
      key: item.key,
      name: item.name,
      amount: item.amount_egp,
      description: item.description || '',
      features: Array.isArray(item.features) ? item.features : [],
      featured: !!item.is_featured,
      active: item.is_active !== false
    }))
    .sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
}

export async function getPlanByKey(planKey) {
  const catalog = await getPlanCatalog();
  return catalog.find((item) => item.key === planKey) || PLAN_DETAILS[planKey] || null;
}

export async function updatePlanSetting(planKey, payload) {
  const planBase = PLAN_DETAILS[planKey] || { key: planKey, name: planKey, amount: 0, description: '', features: [] };
  const { data, error } = await supabase
    .from('plan_settings')
    .upsert({
      key: planKey,
      name: payload.name || planBase.name,
      description: payload.description ?? planBase.description,
      amount_egp: Number(payload.amount_egp || 0),
      features: payload.features || planBase.features,
      is_featured: !!payload.is_featured,
      is_active: payload.is_active !== false,
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function logSubscriptionAction({ subscriptionId, userId, action, previousStatus, newStatus, note, actorUserId, actorEmail }) {
  const { data, error } = await supabase
    .from('subscription_activity_log')
    .insert({
      subscription_id: subscriptionId,
      user_id: userId,
      action,
      previous_status: previousStatus,
      new_status: newStatus,
      note: note || null,
      actor_user_id: actorUserId,
      actor_email: actorEmail || null
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function createReceiptSignedUrl(path, expiresIn = 60 * 30) {
  if (!path) return null;
  const { data, error } = await supabase.storage
    .from('payment-receipts')
    .createSignedUrl(path, expiresIn);
  if (error) throw error;
  return data?.signedUrl || null;
}

export async function getLatestSubscription(userId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function createSubscription({ user, profile, plan }) {
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: user.id,
      plan_key: plan.key,
      plan_name: plan.name,
      amount_egp: plan.amount,
      payment_method: 'vodafone_cash',
      payment_number: PAYMENT_INFO.number,
      payment_account_name: PAYMENT_INFO.accountName,
      status: 'pending_payment',
      updated_at: nowIso,
      user_email: user.email || '',
      user_name: profile?.full_name || getDisplayName(user, profile)
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function uploadReceipt({ file, userId, subscriptionId }) {
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
  const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext) ? ext : 'jpg';
  const filePath = `${userId}/${subscriptionId}-${Date.now()}.${safeExt}`;

  const { error } = await supabase.storage
    .from('payment-receipts')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || 'image/jpeg'
    });

  if (error) throw error;
  return filePath;
}

export async function submitSubscriptionReceipt({ subscriptionId, receiptPath, userId }) {
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from('subscriptions')
    .update({
      receipt_path: receiptPath,
      receipt_uploaded_at: nowIso,
      status: 'pending_review',
      updated_at: nowIso
    })
    .eq('id', subscriptionId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function ensureSupportThread({ user, profile, locale = 'en' }) {
  const existing = await supabase
    .from('support_threads')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();

  if (existing.error) throw existing.error;
  if (existing.data) return existing.data;

  const nowIso = new Date().toISOString();
  const inserted = await supabase
    .from('support_threads')
    .insert({
      user_id: user.id,
      user_email: user.email || '',
      user_name: profile?.full_name || getDisplayName(user, profile),
      locale,
      status: 'open',
      last_message: '',
      last_message_at: nowIso,
      updated_at: nowIso
    })
    .select()
    .single();

  if (inserted.error) throw inserted.error;
  return inserted.data;
}
```

---

### 📄 `supabase-config.js`

```javascript
// supabase-config.js — Uses LOCAL bundle instead of CDN
// The bundle is loaded via <script> tag BEFORE this module runs
// It creates window.supabase.createClient

const { createClient } = window.supabase || {};

const SUPABASE_URL = 'https://qndyofwwsyoteslhckrq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFuZHlvZnd3c3lvdGVzbGhja3JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMTYwMjMsImV4cCI6MjA5NDY5MjAyM30.u4aqHD-vXQrezVkHG2YGh4G_BKIHNNtLDc641u2oPzk';

let supabaseClient;

if (createClient) {
  supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce'
    }
  });
} else {
  console.warn('Supabase bundle not loaded. Using mock client.');
  // Mock client so imports don't crash
  supabaseClient = {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
      signInWithPassword: async () => ({ data: null, error: { message: 'Supabase not available' } }),
      signUp: async () => ({ data: null, error: { message: 'Supabase not available' } }),
      signInWithOAuth: async () => ({ error: { message: 'Supabase not available' } }),
      signOut: async () => ({}),
      resetPasswordForEmail: async () => ({ error: null }),
      updateUser: async () => ({ error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      exchangeCodeForSession: async () => ({})
    },
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }), limit: () => ({ maybeSingle: async () => ({ data: null, error: null }) }), order: () => ({ limit: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) }), order: () => ({ limit: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) }),
      insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
      update: () => ({ eq: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }) }),
      upsert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
      delete: () => ({ eq: async () => ({}) })
    }),
    storage: { from: () => ({ upload: async () => ({ error: null }), createSignedUrl: async () => ({ data: null, error: null }) }) },
    channel: () => ({ on: () => ({ subscribe: () => ({}) }), subscribe: () => ({}) }),
    removeChannel: () => {},
    removeAllChannels: () => {}
  };
}

const supabase = supabaseClient;

export { supabase, SUPABASE_URL, SUPABASE_ANON_KEY };

```

---

### 📄 `supabase-subscription.js`

```javascript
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
```

---

### 📄 `supabase-support-rating.js`

> ⚠️ **ملف فارغ**

```javascript
```

---

### 📄 `supabase-support-thread.js`

> ⚠️ **ملف فارغ**

```javascript
```

---

### 📄 `supabase-support-threads-migration.sql`

> ⚠️ **ملف فارغ**

```sql
```

---

### 📄 `supabase-support.js`

> ⚠️ **ملف فارغ**

```javascript
```

---

### 📄 `supabase.bundle.js`

> ⚠️ **ملف كبير (200KB)** — هذا هو Supabase JS SDK bundle.
> يجب تحميله من: `https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js`
> أو تشغيل: `curl -sL 'https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js' -o supabase.bundle.js`

---

### 📄 `tenvora-main.js`

```javascript
/*══════════════════════════════════════════════════════════════
  TENVORA main.html — Translations + page-specific logic
══════════════════════════════════════════════════════════════*/
var translations={en:{nav_features:"Features",nav_experience:"Experience",nav_pricing:"Pricing",nav_how:"How It Works",nav_reviews:"Reviews",nav_contact:"Contact Us",nav_signin:"Sign In",nav_getstarted:"Get Started",hero_badge:"AI-Powered Marketing Platform — Now Live",hero_line1:"Revolutionize Your",hero_line2:"Social Media Empire",hero_desc:"Leverage cutting-edge artificial intelligence to automate, create, and scale your social media presence across Instagram, YouTube, and TikTok—effortlessly.",hero_cta1:"Start Growing",hero_cta2:"View Plans",phone_followers:"Followers",phone_views:"Views",phone_growth:"Growth",notif1_title:"Video Went Viral!",notif1_sub:"+50K views in 2 hours",notif2_title:"AI Replied to 142 Comments",notif2_sub:"Customer satisfaction: 98%",float_engagement:"Engagement",float_reach:"Reach",float_ai:"AI Active",float_trending:"Trending",stat_creators:"Active Creators",stat_views:"Million+ Views Generated",stat_satisfaction:"% Satisfaction Rate",stat_support:"/7 AI Support",features_tag:"Core Features",features_title_html:'Everything You Need to <span>Dominate Social Media</span>',features_desc:"Our AI-powered suite handles everything from content creation to customer engagement.",f1_title:"Channel Linking",f1_text:"Seamlessly connect your Instagram, YouTube, and TikTok accounts.",f2_title:"AI Marketing Engine",f2_text:"Our AI analyzes your content, audience, and trends to create custom strategies.",f3_title:"Auto Video Creation",f3_text:"Generate professional videos with AI scripts, hooks, and auto-publishing.",f4_title:"Smart Script Writing",f4_text:"AI writes engaging scripts with viral hooks.",f5_title:"AI Comment & DM Reply",f5_text:"Let AI handle your comments and messages 24/7.",f6_title:"Advanced Analytics",f6_text:"Deep insights into growth, engagement, and audience demographics.",exp_tag:"The Experience",exp_title_html:'Your Journey <span>Inside Tenvora</span>',exp_desc:"Scroll through each step of the Tenvora experience.",exp1_screen:"Link Your Channels",exp1_title:"Connect Your Universe",exp1_text:"Link all your social media channels in seconds.",exp1_f1:"One-click channel authentication",exp1_f2:"Real-time sync across platforms",exp1_f3:"Unified analytics dashboard",exp1_f4:"Multi-account support",exp2_screen:"AI Marketing Plan",exp2_title:"AI Creates Your Strategy",exp2_text:"Our AI analyzes your content, competitors, and audience.",exp2_gen:"Strategy Generated",exp2_data:"Based on 1.2M data points",exp2_pred:"Predicted Growth",exp2_growth:"+340% in 30 days",exp2_f1:"Content analysis & optimization",exp2_f2:"Competitor benchmarking",exp2_f3:"Audience behavior mapping",exp2_f4:"Trend prediction engine",exp3_screen:"Auto Create & Publish",exp3_title:"Videos Made & Posted Automatically",exp3_text:"Let AI handle everything from scripting to publishing.",exp3_f1:"AI script writing with viral hooks",exp3_f2:"Automatic video generation",exp3_f3:"Smart scheduling & auto-publish",exp3_f4:"Hook trend analysis",exp4_screen:"AI Auto-Replies",exp4_title:"AI Handles All Your Messages",exp4_text:"Never miss a comment or DM again.",exp4_f1:"Intelligent comment responses",exp4_f2:"Private message automation",exp4_f3:"Brand voice customization",exp4_f4:"24/7 customer service",chat1:"How much is this product?",chat2:"Hi! 👋 This product is 299 EGP.",chat3:"Yes please!",chat4:"Awesome! Order link sent. Thanks! 🎉",chat5:"Amazing service!",chat6:"You're welcome! 💙",pricing_tag:"Pricing Plans",pricing_title_html:'Choose Your <span>Growth Plan</span>',pricing_desc:"Transparent pricing in Egyptian Pounds.",per_month:" /month",most_popular:"Most Popular",p1_name:"Starter",p1_desc:"Perfect for beginners.",p1_f1:"1 Social Channel",p1_f2:"AI Marketing Strategy",p1_f3:"5 AI Videos / Month",p1_f4:"Basic Script Writing",p1_f5:"Comment Auto-Reply",p1_f6:"DM Auto-Reply",p1_f7:"Advanced Analytics",p1_f8:"Priority Support",p2_name:"Growth",p2_desc:"For creators serious about scaling.",p2_f1:"3 Social Channels",p2_f2:"Advanced AI Strategy",p2_f3:"20 AI Videos / Month",p2_f4:"Hook-Optimized Scripts",p2_f5:"Comment Auto-Reply",p2_f6:"DM Auto-Reply",p2_f7:"Growth Analytics",p2_f8:"Priority Support",p3_name:"Pro",p3_desc:"Full AI power for professionals.",p3_f1:"Unlimited Channels",p3_f2:"Premium AI Strategy",p3_f3:"50 AI Videos / Month",p3_f4:"Viral Hook Engine",p3_f5:"Full Auto-Reply Suite",p3_f6:"Advanced Analytics",p3_f7:"Auto-Publish All Platforms",p3_f8:"Priority Support",p4_name:"Enterprise",p4_desc:"Custom solutions for agencies & brands.",p4_f1:"Unlimited Everything",p4_f2:"Custom AI Training",p4_f3:"Unlimited AI Videos",p4_f4:"Custom Brand Voice AI",p4_f5:"Full Automation Suite",p4_f6:"White-Label Reports",p4_f7:"API Access",p4_f8:"Dedicated Account Manager",btn_getstarted:"Get Started",how_tag:"How It Works",how_title_html:'From Zero to <span>Viral</span> in 4 Steps',how_desc:"Getting started is simple.",step1_title:"Sign Up with Google",step1_text:"Create your account in seconds.",step2_title:"Choose Your Plan",step2_text:"Select the right subscription.",step3_title:"Link Your Channels",step3_text:"Connect Instagram, YouTube, TikTok.",step4_title:"Let AI Do the Magic",step4_text:"AI creates, writes, publishes automatically.",test_tag:"Testimonials",test_title_html:'Loved by <span>Creators</span> Everywhere',test_desc:"See what our users say.",t1_text:'"Tenvora transformed my TikTok. 2K to 50K in 3 months."',t1_role:"TikTok Creator • Cairo",t2_text:'"AI auto-reply saved me hours daily."',t2_role:"Business Owner • Alexandria",t3_text:'"I manage 15 accounts effortlessly."',t3_role:"Marketing Agency • Giza",cta_title:"Step Into the Future\nof Marketing",cta_desc:"Join thousands growing with AI.",footer_desc:"AI-powered social media marketing platform.",footer_product:"Product",footer_company:"Company",footer_legal:"Legal",footer_about:"About Us",footer_careers:"Careers",footer_blog:"Blog",footer_privacy:"Privacy Policy",footer_terms:"Terms of Service",footer_cookie:"Cookie Policy",footer_copy:"© 2025 Tenvora Marketing. All rights reserved.",footer_made:"Official Tenvora Platform • Egypt",welcome_back:"Welcome back"},ar:{nav_features:"المميزات",nav_experience:"التجربة",nav_pricing:"الأسعار",nav_how:"كيف يعمل",nav_reviews:"التقييمات",nav_contact:"تواصل معنا",nav_signin:"تسجيل الدخول",nav_getstarted:"ابدأ الآن",hero_badge:"منصة تسويق بالذكاء الاصطناعي — متاحة الآن",hero_line1:"ثورة في عالم",hero_line2:"إمبراطورية السوشيال ميديا",hero_desc:"استخدم أحدث تقنيات الذكاء الاصطناعي لأتمتة وإنشاء وتوسيع تواجدك على إنستجرام ويوتيوب وتيك توك بسهولة.",hero_cta1:"ابدأ الآن",hero_cta2:"شاهد الخطط",phone_followers:"متابعين",phone_views:"مشاهدات",phone_growth:"نمو",notif1_title:"فيديو فايرال!",notif1_sub:"+50K مشاهدة",notif2_title:"AI رد على 142 تعليق",notif2_sub:"رضا: 98%",float_engagement:"تفاعل",float_reach:"وصول",float_ai:"AI نشط",float_trending:"ترند",stat_creators:"صانع محتوى",stat_views:"مليون+ مشاهدة",stat_satisfaction:"% رضا",stat_support:"/7 دعم AI",features_tag:"المميزات",features_title_html:'كل ما تحتاجه <span>للسيطرة على السوشيال</span>',features_desc:"أدوات AI تتعامل مع كل شيء.",f1_title:"ربط القنوات",f1_text:"اربط حساباتك بسلاسة.",f2_title:"محرك التسويق الذكي",f2_text:"AI يحلل محتواك وجمهورك.",f3_title:"إنشاء فيديو تلقائي",f3_text:"أنشئ فيديوهات احترافية.",f4_title:"كتابة سكريبت ذكي",f4_text:"AI يكتب نصوص جذابة.",f5_title:"رد آلي",f5_text:"AI يتعامل مع رسائلك 24/7.",f6_title:"تحليلات متقدمة",f6_text:"رؤى عميقة لنموك.",exp_tag:"التجربة",exp_title_html:'رحلتك <span>داخل تينفورا</span>',exp_desc:"استعرض كل خطوة.",exp1_screen:"اربط قنواتك",exp1_title:"وصّل عالمك",exp1_text:"اربط قنواتك في ثوانٍ.",exp1_f1:"مصادقة بنقرة",exp1_f2:"مزامنة فورية",exp1_f3:"لوحة موحدة",exp1_f4:"حسابات متعددة",exp2_screen:"خطة تسويق AI",exp2_title:"AI يبني استراتيجيتك",exp2_text:"AI يحلل محتواك.",exp2_gen:"تم الإنشاء",exp2_data:"1.2M نقطة بيانات",exp2_pred:"النمو المتوقع",exp2_growth:"+340% في 30 يوم",exp2_f1:"تحليل المحتوى",exp2_f2:"مقارنة المنافسين",exp2_f3:"سلوك الجمهور",exp2_f4:"توقع الاتجاهات",exp3_screen:"إنشاء ونشر",exp3_title:"فيديوهات تُنشر تلقائيًا",exp3_text:"AI يتعامل مع كل شيء.",exp3_f1:"سكريبت بهوكس فايرال",exp3_f2:"إنشاء تلقائي",exp3_f3:"جدولة ونشر",exp3_f4:"تحليل الهوكس",exp4_screen:"ردود AI",exp4_title:"AI يتعامل مع رسائلك",exp4_text:"لن تفوت تعليقًا.",exp4_f1:"ردود ذكية",exp4_f2:"أتمتة الرسائل",exp4_f3:"صوت العلامة",exp4_f4:"خدمة 24/7",chat1:"بكام المنتج؟",chat2:"أهلاً! 👋 299 جنيه.",chat3:"أيوه!",chat4:"تمام! اللينك 🎉",chat5:"خدمة ممتازة!",chat6:"العفو! 💙",pricing_tag:"الأسعار",pricing_title_html:'اختر خطة <span>النمو</span>',pricing_desc:"أسعار شفافة بالجنيه.",per_month:" /شهريًا",most_popular:"الأكثر شعبية",p1_name:"المبتدئ",p1_desc:"مثالي للمبتدئين.",p1_f1:"قناة واحدة",p1_f2:"استراتيجية AI",p1_f3:"5 فيديوهات",p1_f4:"سكريبت أساسي",p1_f5:"رد تعليقات",p1_f6:"رد رسائل",p1_f7:"تحليلات",p1_f8:"دعم أولوية",p2_name:"النمو",p2_desc:"لصانعي المحتوى.",p2_f1:"3 قنوات",p2_f2:"AI متقدمة",p2_f3:"20 فيديو",p2_f4:"هوكس",p2_f5:"رد تعليقات",p2_f6:"رد رسائل",p2_f7:"تحليلات النمو",p2_f8:"دعم أولوية",p3_name:"احترافي",p3_desc:"قوة AI الكاملة.",p3_f1:"قنوات غير محدودة",p3_f2:"استراتيجية متميزة",p3_f3:"50 فيديو",p3_f4:"محرك الهوكس",p3_f5:"رد كامل",p3_f6:"تحليلات",p3_f7:"نشر تلقائي",p3_f8:"دعم أولوية",p4_name:"المؤسسات",p4_desc:"حلول مخصصة.",p4_f1:"كل شيء غير محدود",p4_f2:"تدريب AI",p4_f3:"فيديوهات غير محدودة",p4_f4:"AI بصوتك",p4_f5:"أتمتة كاملة",p4_f6:"تقارير",p4_f7:"API",p4_f8:"مدير حساب",btn_getstarted:"ابدأ الآن",how_tag:"كيف يعمل",how_title_html:'من الصفر إلى <span>الفايرال</span>',how_desc:"البدء بسيط.",step1_title:"سجّل بـ Google",step1_text:"أنشئ حسابك في ثوانٍ.",step2_title:"اختر خطتك",step2_text:"اختر الاشتراك.",step3_title:"اربط قنواتك",step3_text:"وصّل منصاتك.",step4_title:"اترك AI يعمل",step4_text:"AI ينشئ وينشر.",test_tag:"التقييمات",test_title_html:'محبوب من <span>صانعي المحتوى</span>',test_desc:"آراء المستخدمين.",t1_text:'"غيّرت استراتيجيتي."',t1_role:"صانع محتوى • القاهرة",t2_text:'"وفّر عليا ساعات."',t2_role:"صاحبة بيزنس • الإسكندرية",t3_text:'"بأدير 15 حساب بسهولة."',t3_role:"وكالة تسويق • الجيزة",cta_title:"مستعد للمستقبل؟",cta_desc:"انضم لآلاف المبدعين.",footer_desc:"منصة تسويق بالذكاء الاصطناعي.",footer_product:"المنتج",footer_company:"الشركة",footer_legal:"قانوني",footer_about:"من نحن",footer_careers:"وظائف",footer_blog:"المدونة",footer_privacy:"الخصوصية",footer_terms:"الشروط",footer_cookie:"الكوكيز",footer_copy:"© 2025 تينفورا. كل الحقوق محفوظة.",footer_made:"المنصة الرسمية • مصر",welcome_back:"أهلاً بعودتك"},zh:{nav_features:"功能",nav_experience:"体验",nav_pricing:"定价",nav_how:"流程",nav_reviews:"评价",nav_contact:"联系我们",nav_signin:"登录",nav_getstarted:"立即开始",hero_badge:"AI营销平台 — 现已上线",hero_line1:"彻底革新你的",hero_line2:"社交媒体帝国",hero_desc:"利用AI技术自动化和扩展你的社交媒体影响力。",hero_cta1:"免费试用",hero_cta2:"查看方案",phone_followers:"粉丝",phone_views:"浏览",phone_growth:"增长",notif1_title:"视频爆红！",notif1_sub:"+5万次观看",notif2_title:"AI回复142条评论",notif2_sub:"满意度98%",float_engagement:"互动",float_reach:"触达",float_ai:"AI活跃",float_trending:"热门",stat_creators:"活跃创作者",stat_views:"百万+观看",stat_satisfaction:"% 满意率",stat_support:"/7 AI支持",features_tag:"核心功能",features_title_html:'<span>主导社交媒体</span>所需一切',features_desc:"AI套件处理一切。",f1_title:"频道链接",f1_text:"无缝连接平台。",f2_title:"AI营销引擎",f2_text:"AI分析内容和趋势。",f3_title:"自动视频",f3_text:"生成专业视频。",f4_title:"智能脚本",f4_text:"AI撰写病毒式脚本。",f5_title:"AI评论回复",f5_text:"全天候处理消息。",f6_title:"高级分析",f6_text:"深入增长数据。",exp_tag:"体验",exp_title_html:'<span>Tenvora</span>之旅',exp_desc:"浏览每一步。",exp1_screen:"链接频道",exp1_title:"连接宇宙",exp1_text:"几秒链接所有频道。",exp1_f1:"一键认证",exp1_f2:"实时同步",exp1_f3:"统一仪表板",exp1_f4:"多账号",exp2_screen:"AI营销计划",exp2_title:"AI创建策略",exp2_text:"AI分析内容。",exp2_gen:"策略已生成",exp2_data:"120万数据点",exp2_pred:"预测增长",exp2_growth:"+340% 30天",exp2_f1:"内容分析",exp2_f2:"竞品基准",exp2_f3:"受众映射",exp2_f4:"趋势预测",exp3_screen:"自动发布",exp3_title:"视频自动发布",exp3_text:"让AI处理一切。",exp3_f1:"病毒式脚本",exp3_f2:"自动生成",exp3_f3:"智能调度",exp3_f4:"钩子分析",exp4_screen:"AI自动回复",exp4_title:"AI处理消息",exp4_text:"不会错过消息。",exp4_f1:"智能回复",exp4_f2:"私信自动化",exp4_f3:"品牌声音",exp4_f4:"7×24服务",chat1:"多少钱？",chat2:"你好！👋 299埃镑。",chat3:"是的！",chat4:"太好了！链接已发送 🎉",chat5:"服务太棒了！",chat6:"不客气！💙",pricing_tag:"定价",pricing_title_html:'选择<span>增长计划</span>',pricing_desc:"透明定价。",per_month:" /月",most_popular:"最受欢迎",p1_name:"入门版",p1_desc:"适合初学者。",p1_f1:"1个频道",p1_f2:"AI策略",p1_f3:"5个视频/月",p1_f4:"基础脚本",p1_f5:"评论回复",p1_f6:"私信回复",p1_f7:"高级分析",p1_f8:"优先支持",p2_name:"成长版",p2_desc:"适合扩展。",p2_f1:"3个频道",p2_f2:"高级策略",p2_f3:"20个视频/月",p2_f4:"钩子脚本",p2_f5:"评论回复",p2_f6:"私信回复",p2_f7:"增长分析",p2_f8:"优先支持",p3_name:"专业版",p3_desc:"完整AI能力。",p3_f1:"无限频道",p3_f2:"高级策略",p3_f3:"50个视频/月",p3_f4:"钩子引擎",p3_f5:"完整回复",p3_f6:"高级分析",p3_f7:"全平台发布",p3_f8:"优先支持",p4_name:"企业版",p4_desc:"机构定制。",p4_f1:"一切无限",p4_f2:"自定义AI",p4_f3:"无限视频",p4_f4:"品牌声音",p4_f5:"完整自动化",p4_f6:"白标报告",p4_f7:"API访问",p4_f8:"专属经理",btn_getstarted:"立即开始",how_tag:"使用流程",how_title_html:'从零到<span>爆红</span>4步',how_desc:"开始很简单。",step1_title:"Google注册",step1_text:"几秒创建账号。",step2_title:"选择计划",step2_text:"选择订阅。",step3_title:"链接频道",step3_text:"连接平台。",step4_title:"AI施展魔法",step4_text:"自动创建发布。",test_tag:"用户评价",test_title_html:'被<span>创作者</span>喜爱',test_desc:"用户评价。",t1_text:'"3个月2千到5万。"',t1_role:"创作者 • 开罗",t2_text:'"每天省数小时。"',t2_role:"企业主 • 亚历山大",t3_text:'"管理15个账号。"',t3_role:"营销 • 吉萨",cta_title:"步入营销未来",cta_desc:"加入千名创作者。",footer_desc:"AI社交媒体营销平台。",footer_product:"产品",footer_company:"公司",footer_legal:"法律",footer_about:"关于",footer_careers:"招聘",footer_blog:"博客",footer_privacy:"隐私",footer_terms:"条款",footer_cookie:"Cookie",footer_copy:"© 2025 Tenvora Marketing",footer_made:"Tenvora • 埃及",welcome_back:"欢迎回来"}};
var currentLang='en',currentTheme='dark';

function toggleTheme(){currentTheme=currentTheme==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',currentTheme);document.getElementById('themeIcon').textContent=currentTheme==='dark'?'🌙':'☀️';localStorage.setItem('tenvora_theme',currentTheme)}
var st=localStorage.getItem('tenvora_theme');if(st){currentTheme=st;document.documentElement.setAttribute('data-theme',st);document.getElementById('themeIcon').textContent=st==='dark'?'🌙':'☀️'}
function toggleLangDropdown(){document.getElementById('langDropdown').classList.toggle('active')}
document.addEventListener('click',function(e){if(!e.target.closest('.l-sel'))document.getElementById('langDropdown').classList.remove('active')});
function setLanguage(l){currentLang=l;document.documentElement.setAttribute('data-lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';if(l==='ar')document.body.style.fontFamily="'Noto Sans Arabic','Inter',sans-serif";else if(l==='zh')document.body.style.fontFamily="'Noto Sans SC','Inter',sans-serif";else document.body.style.fontFamily="'Inter',sans-serif";var fl={en:'🇺🇸',ar:'🇪🇬',zh:'🇨🇳'},nm={en:'EN',ar:'ع',zh:'中'};document.getElementById('currentLangFlag').textContent=fl[l];document.getElementById('currentLangName').textContent=nm[l];document.querySelectorAll('.l-opt').forEach(function(o){o.classList.remove('active')});var a=document.querySelector(".l-opt[onclick=\"setLanguage('"+l+"')\"]");if(a)a.classList.add('active');var t=translations[l];document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.dataset.i18n;if(t[k]){if(k.indexOf('_html')>-1)el.innerHTML=t[k];else el.textContent=t[k]}});document.getElementById('langDropdown').classList.remove('active');localStorage.setItem('tenvora_lang',l);if(typeof checkUserLoggedIn==='function')checkUserLoggedIn()}
var sl=localStorage.getItem('tenvora_lang');if(sl)setLanguage(sl);
window.addEventListener('storage',function(e){if(e.key==='tenvora_theme'){var t=localStorage.getItem('tenvora_theme')||'dark';currentTheme=t;document.documentElement.setAttribute('data-theme',t);document.getElementById('themeIcon').textContent=t==='dark'?'🌙':'☀️'}if(e.key==='tenvora_lang')setLanguage(localStorage.getItem('tenvora_lang')||'en')});
function toggleMobile(){document.getElementById('navLinks').classList.toggle('active')}
// Smooth scroll
document.querySelectorAll('.n-links a').forEach(function(a){a.addEventListener('click',function(e){var h=a.getAttribute('href');if(h&&h.charAt(0)==='#'&&h.length>1){e.preventDefault();var t=document.querySelector(h);if(t){t.scrollIntoView({behavior:'smooth',block:'start'});document.getElementById('navLinks').classList.remove('active')}}})});
// Card glow tracking
document.querySelectorAll('.f-card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')})});
// Helpers
function rememberReturn(){try{sessionStorage.setItem('tenvora_return_url',window.location.href);sessionStorage.setItem('tenvora_return_scroll',String(window.scrollY||0))}catch(e){}}
function openContactChat(e){if(e)e.preventDefault();rememberReturn();var u=localStorage.getItem('tenvora_user');if(u){window.location.href='contact/index.html';return}window.location.href='index.html?redirect='+encodeURIComponent('contact/index.html')}
(function(){var s=sessionStorage.getItem('tenvora_restore_scroll_main');if(!s)return;window.addEventListener('load',function(){window.scrollTo({top:Number(s)||0,behavior:'auto'});sessionStorage.removeItem('tenvora_restore_scroll_main')},{once:true})})();
function checkUserLoggedIn(){var ab=document.getElementById('authButtons');var u=localStorage.getItem('tenvora_user');var d=null;if(u)try{d=JSON.parse(u)}catch(e){}if(d&&ab){var t=translations[currentLang];var n=d.name||((d.email||'').split('@')[0])||'User';var i=n.charAt(0).toUpperCase();ab.innerHTML='<a href="dashboard/index.html" class="u-badge" title="'+t.welcome_back+', '+n+'"><div class="u-ava">'+i+'</div><span>'+n+'</span></a>'}}
checkUserLoggedIn();
// Protection
(function(){var isEd=function(el){return el&&(el.tagName==='INPUT'||el.tagName==='TEXTAREA'||el.isContentEditable)};document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('copy',function(e){if(isEd(e.target))return;e.preventDefault()});document.addEventListener('selectstart',function(e){if(isEd(e.target))return;e.preventDefault()});document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();if(e.key==='F12'||(e.ctrlKey&&e.shiftKey&&'ijck'.indexOf(k)>-1)||(e.ctrlKey&&'usp'.indexOf(k)>-1)){e.preventDefault();e.stopPropagation()}})})();

```

---

### 📄 `tenvora-scroll.js`

```javascript
/* TENVORA SCROLL ENGINE v3 — parallax + nav + counters */
(function(){
  'use strict';
  var st=localStorage.getItem('tenvora_theme');if(st)document.documentElement.setAttribute('data-theme',st);
  var sl=localStorage.getItem('tenvora_lang');if(sl){document.documentElement.setAttribute('data-lang',sl);document.documentElement.lang=sl;document.documentElement.dir=sl==='ar'?'rtl':'ltr';}
  var orbs=document.querySelectorAll('.tv-bg .orb');
  var pgrid=document.querySelector('.tv-bg .pgrid');
  var dots=document.querySelector('.tv-bg .dots');
  var ticking=false;
  function parallax(){
    var y=window.scrollY;
    if(orbs[0])orbs[0].style.transform='translate('+(y*.008)+'px,'+(-y*.015)+'px) scale('+(1+y*.00003)+')';
    if(orbs[1])orbs[1].style.transform='translate('+(-y*.01)+'px,'+(y*.012)+'px)';
    if(orbs[2])orbs[2].style.transform='translate('+(y*.006)+'px,'+(-y*.008)+'px)';
    if(pgrid)pgrid.style.transform='translate(-50%,calc(-50% + '+(-y*.02)+'px)) perspective(600px) rotateX(55deg)';
    if(dots)dots.style.transform='translateY('+(-y*.01)+'px)';
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(parallax);}},{passive:true});
  parallax();
  var nav=document.querySelector('.nv,[data-nav]');
  if(nav)window.addEventListener('scroll',function(){nav.classList.toggle('stuck',window.scrollY>40);},{passive:true});
  var cDone=false;
  function animC(el){if(cDone)return;cDone=true;el.querySelectorAll('[data-count]').forEach(function(c){var t=parseInt(c.dataset.count),d=2e3,s=performance.now();function step(n){var p=Math.min((n-s)/d,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,v=Math.floor(t*e);c.textContent=t>=1e3?(v/1e3).toFixed(v>=1e4?0:1)+'K+':v+(t===98?'%':t===24?'':'+');if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);});}
  var ce=document.querySelector('[data-counters],.stats');
  if(ce&&'IntersectionObserver' in window){var co=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){animC(en.target);co.unobserve(en.target);}});},{threshold:.2});co.observe(ce);}
  document.querySelectorAll('.fc,[data-tilt]').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');c.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%');});});
  document.addEventListener('click',function(e){var l=e.target.closest('a[href^="#"]');if(!l)return;var h=l.getAttribute('href');if(!h||h==='#'||h.length<2)return;var t=document.querySelector(h);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});var m=document.querySelector('.links.active,#navLinks.active');if(m)m.classList.remove('active');}});
})();

```

---

### 📄 `tenvora-ui.css`

```css
/* TENVORA NEON DESIGN SYSTEM v3 — All pages */
:root{
  --n1:#6366F1;--n2:#8B5CF6;--n3:#06B6D4;--n4:#10B981;--n5:#F43F5E;--n6:#F59E0B;--n7:#EC4899;--n8:#3B82F6;
  --g1:linear-gradient(135deg,#6366F1,#06B6D4);--g2:linear-gradient(135deg,#8B5CF6,#EC4899);--g3:linear-gradient(135deg,#06B6D4,#10B981);
  --e1:cubic-bezier(.22,.68,0,1.1);--e2:cubic-bezier(.4,0,.2,1);--e3:cubic-bezier(.34,1.56,.64,1);
  --r1:8px;--r2:12px;--r3:16px;--r4:20px;--r5:24px;--rf:999px;
  --glass:blur(20px) saturate(170%);
}
[data-theme=dark]{
  --bg:#07080D;--bg2:#0C0E1A;--sf:rgba(14,16,32,.94);--cd:rgba(16,19,40,.88);
  --tx:#F0F2F8;--tx2:#A0A8BE;--tx3:#6B7394;--txf:#3D4460;
  --bd:rgba(255,255,255,.08);--bh:rgba(99,102,241,.22);--ba:rgba(99,102,241,.5);
  --gw1:rgba(99,102,241,.12);--gw2:rgba(139,92,246,.08);--gw3:rgba(6,182,212,.07);
  --nv:rgba(7,8,13,.88);--nvs:rgba(7,8,13,.97);
  --sh:0 16px 48px rgba(0,0,0,.4);--shn:0 8px 32px rgba(99,102,241,.12);
  --inp:rgba(255,255,255,.04);--wt:#fff;--ck:#10B981;--er:#EF4444;--wr:#F59E0B;--cr:rgba(255,255,255,.07);
  --ph:linear-gradient(145deg,#10132A,#0A0D22);--ps:linear-gradient(180deg,#080B18,#0B0E24);--nt:rgba(99,102,241,.04);
  color-scheme:dark;
}
[data-theme=light]{
  --bg:#F8F9FE;--bg2:#F0F1FA;--sf:rgba(255,255,255,.95);--cd:rgba(255,255,255,.9);
  --tx:#111827;--tx2:#4B5563;--tx3:#9CA3AF;--txf:#D1D5DB;
  --bd:rgba(0,0,0,.07);--bh:rgba(99,102,241,.18);--ba:rgba(99,102,241,.4);
  --gw1:rgba(99,102,241,.06);--gw2:rgba(139,92,246,.04);--gw3:rgba(6,182,212,.04);
  --nv:rgba(248,249,254,.9);--nvs:rgba(248,249,254,.98);
  --sh:0 12px 40px rgba(100,110,180,.08);--shn:0 6px 20px rgba(99,102,241,.06);
  --inp:rgba(0,0,0,.03);--wt:#111827;--ck:#059669;--er:#DC2626;--wr:#D97706;--cr:rgba(0,0,0,.07);
  --n1:#5B52E0;--n2:#7C3AED;--n3:#0891B2;--n4:#059669;--n5:#E11D48;--n6:#D97706;--n7:#DB2777;--n8:#2563EB;
  --ph:linear-gradient(145deg,#E4E7F2,#DDE0EE);--ps:linear-gradient(180deg,#ECEEF8,#E6E8F4);--nt:rgba(99,102,241,.03);
  color-scheme:light;
}
[data-lang=ar]{direction:rtl;font-family:'Noto Sans Arabic','Inter',sans-serif}
[data-lang=zh]{font-family:'Noto Sans SC','Inter',sans-serif}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:'Inter',system-ui,sans-serif;background:var(--bg);color:var(--tx);overflow-x:hidden;-webkit-font-smoothing:antialiased;line-height:1.6}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-thumb{background:var(--g1);border-radius:4px}
::selection{background:rgba(99,102,241,.3)}

/* ═══ ANIMATED NEON BACKGROUND ═══ */
.tv-bg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.tv-bg .orb{position:absolute;border-radius:50%;filter:blur(100px);will-change:transform}
.tv-bg .orb:nth-child(1){width:55vw;height:55vw;top:-20%;left:-12%;background:radial-gradient(circle,var(--gw1),transparent 70%);animation:orbA 20s ease-in-out infinite}
.tv-bg .orb:nth-child(2){width:45vw;height:45vw;top:25%;right:-18%;background:radial-gradient(circle,var(--gw3),transparent 70%);animation:orbB 26s ease-in-out infinite}
.tv-bg .orb:nth-child(3){width:50vw;height:50vw;bottom:-15%;left:15%;background:radial-gradient(circle,var(--gw2),transparent 70%);animation:orbC 30s ease-in-out infinite}
@keyframes orbA{0%,100%{transform:translate(0,0) scale(1)}25%{transform:translate(4%,-6%) scale(1.06)}50%{transform:translate(-3%,5%) scale(.95)}75%{transform:translate(5%,2%) scale(1.03)}}
@keyframes orbB{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-5%,4%) scale(1.04)}66%{transform:translate(3%,-5%) scale(.96)}}
@keyframes orbC{0%,100%{transform:translate(0,0) scale(1)}40%{transform:translate(4%,-3%) scale(1.03)}80%{transform:translate(-4%,5%) scale(.97)}}
.tv-bg .dots{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.09) 1px,transparent 1px);background-size:28px 28px;mask-image:radial-gradient(ellipse 60% 50% at 50% 50%,black,transparent)}
[data-theme=light] .tv-bg .dots{background-image:radial-gradient(circle,rgba(0,0,0,.04) 1px,transparent 1px)}
.tv-bg .pgrid{position:absolute;top:35%;left:50%;width:900px;height:900px;transform:translate(-50%,-50%) perspective(600px) rotateX(55deg);background-image:linear-gradient(rgba(99,102,241,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,.1) 1px,transparent 1px);background-size:44px 44px;mask-image:radial-gradient(ellipse 50% 40%,black 10%,transparent 70%);opacity:.3;animation:gridM 25s linear infinite}
[data-theme=light] .tv-bg .pgrid{opacity:.15}
@keyframes gridM{to{background-position:44px 44px}}
.tv-bg .nline{position:absolute;height:1px;background:linear-gradient(90deg,transparent,var(--n1),transparent);opacity:.12;animation:nlineG 6s ease-in-out infinite}
.tv-bg .nline:nth-child(4){top:18%;left:20%;width:40%}
.tv-bg .nline:nth-child(5){top:45%;left:30%;width:30%;animation-delay:-2s}
.tv-bg .nline:nth-child(6){top:72%;left:25%;width:35%;animation-delay:-4s}
.tv-bg .nline:nth-child(7){top:30%;left:10%;width:25%;animation-delay:-1s;background:linear-gradient(90deg,transparent,var(--n3),transparent)}
.tv-bg .nline:nth-child(8){top:60%;left:40%;width:20%;animation-delay:-3s;background:linear-gradient(90deg,transparent,var(--n7),transparent)}
@keyframes nlineG{0%,100%{opacity:.04;transform:scaleX(.7)}50%{opacity:.18;transform:scaleX(1)}}
/* Floating neon particles */
.tv-bg .npart{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--n1);box-shadow:0 0 6px var(--n1),0 0 12px rgba(99,102,241,.3);animation:npartFloat linear infinite}
.tv-bg .npart:nth-child(9){left:10%;top:20%;animation-duration:18s}
.tv-bg .npart:nth-child(10){left:30%;top:60%;animation-duration:22s;background:var(--n3);box-shadow:0 0 6px var(--n3)}
.tv-bg .npart:nth-child(11){left:70%;top:30%;animation-duration:15s;background:var(--n7);box-shadow:0 0 6px var(--n7)}
.tv-bg .npart:nth-child(12){left:85%;top:70%;animation-duration:20s;background:var(--n4);box-shadow:0 0 6px var(--n4)}
.tv-bg .npart:nth-child(13){left:50%;top:80%;animation-duration:25s}
.tv-bg .npart:nth-child(14){left:15%;top:75%;animation-duration:19s;background:var(--n8);box-shadow:0 0 6px var(--n8)}
@keyframes npartFloat{0%{transform:translateY(0) translateX(0);opacity:.6}25%{transform:translateY(-30vh) translateX(10px);opacity:1}50%{transform:translateY(-60vh) translateX(-8px);opacity:.4}75%{transform:translateY(-90vh) translateX(12px);opacity:.8}100%{transform:translateY(-120vh) translateX(0);opacity:.6}}
[data-theme=light] .tv-bg .npart{opacity:.3}

/* BG HTML helper — paste this in every page body: */
/* <div class="tv-bg"><i class="orb"></i><i class="orb"></i><i class="orb"></i><i class="dots"></i><i class="pgrid"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="nline"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i><i class="npart"></i></div> */

/* ═══ NEON UTILITIES ═══ */
.nt{background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nt2{background:var(--g2);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nd{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--g1);box-shadow:0 0 10px var(--n1),0 0 20px rgba(99,102,241,.3);animation:ndP 3s ease-in-out infinite}
@keyframes ndP{50%{transform:scale(1.3);box-shadow:0 0 14px var(--n1),0 0 30px rgba(99,102,241,.4)}}
.nb{border:1px solid var(--ba)!important;box-shadow:0 0 20px rgba(99,102,241,.15),0 0 40px rgba(99,102,241,.05)!important}

/* ═══ GLASS ═══ */
.gl{background:var(--cd);backdrop-filter:var(--glass);-webkit-backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);transition:transform .4s var(--e1),border-color .3s,box-shadow .3s}
.gl:hover{border-color:var(--bh);box-shadow:var(--sh),var(--shn)}

/* ═══ BUTTONS ═══ */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;font-family:inherit;font-weight:600;font-size:13px;cursor:pointer;border-radius:var(--r3);transition:all .35s var(--e1);text-decoration:none;position:relative;overflow:hidden;line-height:1}
.btn:active{transform:scale(.97)}
.bp{padding:12px 28px;border:none;background:var(--g1);color:#fff}
.bp::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.12),transparent 60%);opacity:0;transition:opacity .2s}
.bp:hover{transform:translateY(-2px);box-shadow:0 12px 36px rgba(99,102,241,.3),0 0 20px rgba(99,102,241,.1)}
.bp:hover::after{opacity:1}
.bp span,.bp svg{position:relative;z-index:1}
.bs{padding:12px 28px;border:1px solid var(--bd);background:var(--cd);color:var(--tx);backdrop-filter:blur(8px)}
.bs:hover{border-color:var(--bh);background:var(--gw1);transform:translateY(-2px)}
.bg{padding:9px 18px;border:1px solid var(--bd);background:transparent;color:var(--tx);font-size:12px}
.bg:hover{border-color:var(--bh);background:var(--gw1)}
.bsm{padding:7px 16px;font-size:11px;border-radius:var(--r2)}

/* ═══ INPUTS ═══ */
.inp{width:100%;min-height:46px;padding:0 14px;border-radius:var(--r3);border:1px solid var(--bd);background:var(--inp);color:var(--tx);font:inherit;font-size:13px;outline:none;transition:border-color .2s,box-shadow .2s}
.inp:focus{border-color:var(--n1);box-shadow:0 0 0 3px rgba(99,102,241,.08),0 0 16px rgba(99,102,241,.06)}
.inp::placeholder{color:var(--txf)}
.txa{min-height:90px;padding:12px 14px;resize:vertical}

/* ═══ STATUS ═══ */
.st-badge{padding:4px 10px;border-radius:var(--rf);font-size:10px;font-weight:700;text-transform:capitalize}
.st-badge.pending_review,.st-badge.pending_payment{background:rgba(245,158,11,.1);color:var(--wr)}
.st-badge.approved{background:rgba(16,185,129,.1);color:var(--ck)}
.st-badge.rejected{background:rgba(239,68,68,.1);color:var(--er)}
.st-badge.needs_contact{background:rgba(139,92,246,.12);color:#C4B5FD}
.st-badge.paused{background:rgba(148,163,184,.12);color:#94A3B8}
.st-badge.closed{background:rgba(99,102,241,.12);color:#A5B4FC}
.st-badge.open{background:rgba(6,182,212,.08);color:var(--n3)}

/* ═══ MSG ═══ */
.msg{padding:10px 14px;border-radius:var(--r3);font-size:12px;display:none;margin-top:8px}
.msg.show{display:block}
.msg.ok{background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.15);color:var(--ck)}
.msg.err{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.15);color:var(--er)}

/* ═══ TOAST ═══ */
.toast{position:fixed;top:72px;right:14px;padding:10px 18px;background:var(--cd);backdrop-filter:var(--glass);border:1px solid var(--bh);border-radius:var(--r3);color:var(--tx);font-size:12px;z-index:100001;box-shadow:var(--sh),var(--shn);max-width:320px;animation:toastIn .4s var(--e3)}
[data-lang=ar] .toast{right:auto;left:14px}
@keyframes toastIn{from{opacity:0;transform:translateY(-14px) scale(.95)}to{opacity:1;transform:none}}

/* ═══ BRAND ═══ */
.logo{direction:ltr;unicode-bidi:isolate;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:20px;letter-spacing:-.5px;display:inline-flex;align-items:center;gap:2px;text-decoration:none;color:var(--tx)}
.logo b{background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}

/* ═══ SECTION ═══ */
.sec{position:relative;z-index:1;padding:88px 24px}
.sec-hd{text-align:center;max-width:540px;margin:0 auto 44px}
.sec-tag{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:var(--rf);background:var(--gw2);border:1px solid rgba(139,92,246,.12);color:var(--n2);font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:2px;margin-bottom:12px}
.sec-t{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3.5vw,36px);font-weight:700;line-height:1.2;margin-bottom:8px;letter-spacing:-.8px}
[data-lang=ar] .sec-t{font-family:'Noto Sans Arabic',sans-serif;letter-spacing:0}
[data-lang=zh] .sec-t{font-family:'Noto Sans SC',sans-serif;letter-spacing:0}
.sec-t em{font-style:normal;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.sec-p{font-size:13px;color:var(--tx3);line-height:1.8}

/* ═══ LAYOUT ═══ */
.page{position:relative;z-index:1;min-height:100vh}
.wrap{width:min(920px,calc(100vw - 20px));margin:10px auto}
.wrap-lg{width:min(1360px,calc(100vw - 20px));margin:10px auto}
.grid{display:grid;gap:14px}
.g2{grid-template-columns:1fr 1fr}
.g3{grid-template-columns:1fr 1fr 1fr}
.g4{grid-template-columns:repeat(4,1fr)}
@media(max-width:1024px){.g3{grid-template-columns:1fr 1fr}.g4{grid-template-columns:1fr 1fr}}
@media(max-width:768px){.g2,.g3,.g4{grid-template-columns:1fr}.sec{padding:52px 14px}}

/* ═══ PORTAL HEADER ═══ */
.hdr{padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:var(--sf);backdrop-filter:var(--glass);border:1px solid var(--bd);border-radius:var(--r5);box-shadow:var(--sh);margin-bottom:14px}
.hdr-act{display:flex;align-items:center;gap:6px;flex-wrap:wrap}

/* ═══ FAB ═══ */
.fab{position:fixed;bottom:18px;right:18px;width:44px;height:44px;border-radius:var(--r3);background:var(--g1);border:none;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 6px 20px rgba(99,102,241,.25),0 0 16px rgba(99,102,241,.08);z-index:999;transition:all .3s var(--e3)}
[data-lang=ar] .fab{right:auto;left:18px}
.fab:hover{transform:translateY(-2px) scale(1.05);box-shadow:0 10px 32px rgba(99,102,241,.35),0 0 24px rgba(99,102,241,.12)}
.fab svg{width:18px;height:18px}

/* ═══ REDUCED MOTION ═══ */
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}

```

---

### 📄 `ui-effects.js`

```javascript
let stylesInjected = false;
let transitionOverlay = null;

function injectStyles() {
  if (stylesInjected) return;
  const style = document.createElement('style');
  style.textContent = `
    body.fx-enhanced { position: relative; isolation: isolate; --fx-scroll: 0px; --fx-rot: 0deg; --fx-scale: 1; }
    .fx-scene, .fx-transition-overlay { pointer-events: none; }
    .fx-scene { position: absolute; inset: 0; min-height: 100%; z-index: 0; overflow: hidden; }
    .fx-transition-overlay { position: fixed; inset: 0; }
    .fx-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,.022) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,.022) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(circle at center, black 42%, transparent 88%);
      opacity: .55;
      animation: fxGridDrift 22s linear infinite;
      transform: translate3d(0, calc(var(--fx-scroll) * -0.08), 0) scale(var(--fx-scale));
    }
    body.light .fx-grid {
      background-image:
        linear-gradient(rgba(0,0,0,.028) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,0,0,.028) 1px, transparent 1px);
    }
    .fx-orb {
      position: absolute;
      border-radius: 999px;
      filter: blur(18px);
      opacity: .85;
      will-change: transform;
      animation: fxFloat 14s ease-in-out infinite;
    }
    .fx-orb.orb-a { width: 340px; height: 340px; top: 6%; left: -90px; background: radial-gradient(circle, rgba(0,212,255,.18), transparent 70%); transform: translate3d(0, calc(var(--fx-scroll) * -0.14), 0) rotate(calc(10deg + var(--fx-rot))); }
    .fx-orb.orb-b { width: 280px; height: 280px; top: 42%; right: -80px; background: radial-gradient(circle, rgba(168,85,247,.18), transparent 72%); animation-delay: -4s; transform: translate3d(0, calc(var(--fx-scroll) * -0.10), 0) rotate(calc(var(--fx-rot) * -0.8)); }
    .fx-orb.orb-c { width: 260px; height: 260px; top: 76%; left: 18%; background: radial-gradient(circle, rgba(236,72,153,.16), transparent 72%); animation-delay: -8s; transform: translate3d(0, calc(var(--fx-scroll) * -0.06), 0); }
    .fx-orb.orb-d { width: 220px; height: 220px; bottom: 14%; right: 8%; background: radial-gradient(circle, rgba(34,211,238,.14), transparent 72%); animation-delay: -11s; transform: translate3d(0, calc(var(--fx-scroll) * -0.12), 0); }
    .fx-plate {
      position: absolute;
      border: 1px solid rgba(255,255,255,.06);
      background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.015));
      backdrop-filter: blur(10px);
      border-radius: 22px;
      box-shadow: 0 14px 40px rgba(0,0,0,.12);
      transform-style: preserve-3d;
      animation: fxDrift 16s ease-in-out infinite;
      opacity: .65;
    }
    body.light .fx-plate {
      border-color: rgba(0,0,0,.06);
      background: linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,.24));
    }
    .fx-plate.p1 { width: 120px; height: 120px; top: 22%; left: 6%; transform: translate3d(0, calc(var(--fx-scroll) * -0.10), 0) rotate(calc(18deg + var(--fx-rot))); }
    .fx-plate.p2 { width: 86px; height: 86px; top: 56%; right: 14%; transform: translate3d(0, calc(var(--fx-scroll) * -0.16), 0) rotate(calc(-24deg - var(--fx-rot))); animation-delay: -5s; }
    .fx-plate.p3 { width: 104px; height: 104px; top: 82%; right: 20%; transform: translate3d(0, calc(var(--fx-scroll) * -0.22), 0) rotate(calc(12deg + var(--fx-rot))); animation-delay: -10s; }
    .fx-noise {
      position: absolute; inset: 0; opacity: .06; mix-blend-mode: soft-light;
      background-image:
        radial-gradient(circle at 20% 20%, rgba(255,255,255,.45) 0 1px, transparent 1px),
        radial-gradient(circle at 80% 60%, rgba(255,255,255,.35) 0 1px, transparent 1px),
        radial-gradient(circle at 50% 80%, rgba(255,255,255,.25) 0 1px, transparent 1px);
      background-size: 22px 22px, 26px 26px, 18px 18px;
    }
    .fx-tilt { transform-style: preserve-3d; will-change: transform; transition: transform .18s ease, box-shadow .18s ease; }
    .fx-page-enter { opacity: 0; transform: translateY(16px) scale(.99); }
    .fx-page-enter.fx-page-enter-active { opacity: 1; transform: translateY(0) scale(1); transition: opacity .5s ease, transform .5s ease; }
    .fx-transition-overlay {
      z-index: 9999;
      background: linear-gradient(135deg, rgba(3,0,20,.86), rgba(10,8,38,.92));
      opacity: 0;
      visibility: hidden;
      transition: opacity .42s ease, visibility .42s ease;
    }
    .fx-transition-overlay.active { opacity: 1; visibility: visible; }
    .fx-transition-mark {
      position: absolute; inset: 0; display: grid; place-items: center;
      color: #eef3ff; font-family: Inter, system-ui, sans-serif; letter-spacing: .18em; font-weight: 800;
      text-transform: uppercase; font-size: .82rem;
    }
    .fx-transition-mark::before {
      content: '';
      width: 82px; height: 82px; border-radius: 24px;
      position: absolute;
      background: linear-gradient(135deg, rgba(0,212,255,.26), rgba(168,85,247,.26));
      border: 1px solid rgba(255,255,255,.1);
      box-shadow: 0 16px 44px rgba(0,212,255,.2);
      animation: fxPulse 1.5s ease-in-out infinite;
    }
    .fx-transition-mark span { position: relative; z-index: 1; }
    @keyframes fxGridDrift {
      0% { background-position: 0 0; }
      100% { background-position: 88px 44px; }
    }
    @keyframes fxFloat {
      0%,100% { transform: translate3d(0,0,0) scale(1); }
      50% { transform: translate3d(12px,-18px,0) scale(1.06); }
    }
    @keyframes fxDrift {
      0%,100% { transform: translate3d(0,0,0) rotate(0deg); }
      33% { transform: translate3d(14px,-12px,0) rotate(8deg); }
      66% { transform: translate3d(-10px,8px,0) rotate(-6deg); }
    }
    @keyframes fxPulse {
      0%,100% { transform: scale(1); box-shadow: 0 16px 44px rgba(0,212,255,.2); }
      50% { transform: scale(1.08); box-shadow: 0 18px 54px rgba(168,85,247,.28); }
    }
  `;
  document.head.appendChild(style);
  stylesInjected = true;
}

function ensureOverlay() {
  if (transitionOverlay) return transitionOverlay;
  transitionOverlay = document.createElement('div');
  transitionOverlay.className = 'fx-transition-overlay';
  transitionOverlay.innerHTML = '<div class="fx-transition-mark"><span>Tenvora</span></div>';
  document.body.appendChild(transitionOverlay);
  return transitionOverlay;
}

export function goWithTransition(url) {
  const overlay = ensureOverlay();
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = url; }, 280);
}

function setupScene() {
  if (document.querySelector('.fx-scene')) return;
  const scene = document.createElement('div');
  scene.className = 'fx-scene';
  scene.innerHTML = `
    <div class="fx-grid"></div>
    <div class="fx-noise"></div>
    <div class="fx-orb orb-a"></div>
    <div class="fx-orb orb-b"></div>
    <div class="fx-orb orb-c"></div>
    <div class="fx-orb orb-d"></div>
    <div class="fx-plate p1"></div>
    <div class="fx-plate p2"></div>
    <div class="fx-plate p3"></div>
  `;
  document.body.prepend(scene);
}

function setupScrollReactiveScene() {
  let ticking = false;
  const apply = () => {
    const y = window.scrollY || 0;
    document.body.style.setProperty('--fx-scroll', `${Math.min(y, 2400) * 0.10}px`);
    document.body.style.setProperty('--fx-rot', `${Math.min(y, 2000) * 0.004}deg`);
    document.body.style.setProperty('--fx-scale', `${1 + Math.min(y, 1800) * 0.00002}`);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(apply);
    }
  }, { passive: true });
  apply();
}

function setupPageEnter() {
  document.body.classList.add('fx-page-enter');
  requestAnimationFrame(() => document.body.classList.add('fx-page-enter-active'));
}

function setupTilt() {
  document.querySelectorAll('.card, .header, .box').forEach((el) => {
    if (el.dataset.fxTiltBound) return;
    el.dataset.fxTiltBound = '1';
    el.classList.add('fx-tilt');
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - .5;
      const py = (e.clientY - rect.top) / rect.height - .5;
      el.style.transform = `rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-2px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translateY(0)';
    });
  });
}

function setupLinkTransitions() {
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || anchor.hasAttribute('download') || anchor.target === '_blank' || anchor.dataset.noTransition === '1') return;
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
    if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) return;
    e.preventDefault();
    goWithTransition(anchor.href || href);
  });
}

export function setupPageFX() {
  injectStyles();
  document.body.classList.add('fx-enhanced');
  if (getComputedStyle(document.body).position === 'static') document.body.style.position = 'relative';
  setupScene();
  ensureOverlay();
  setupScrollReactiveScene();
  setupPageEnter();
  setupTilt();
  setupLinkTransitions();
}

window.goWithTransition = goWithTransition;
```

---


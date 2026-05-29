-- ══════════════════════════════════════════════════════════════════════════
--  TENVORA — كل أوامر Supabase في ملف واحد (بعد الإصلاحات)
--  TENVORA — COMPLETE SUPABASE SETUP (ALL-IN-ONE, after fixes)
--
--  شغّل هذا الملف مرة واحدة في:  Supabase → SQL Editor → New query → Run
--  ✅ آمن لإعادة التشغيل (idempotent): يعمل على قاعدة جديدة أو قائمة بدون أخطاء.
--
--  يشمل:
--   1) الجداول (profiles, subscriptions, admin_roles, plan_settings,
--      subscription_activity_log, support_threads, support_messages)
--   2) أعمدة الاشتراك الجديدة + العدّاد (started_at / expires_at ...)
--   3) الباقات الشهرية + السنوية
--   4) قاعدة: اشتراك فعّال واحد لكل مستخدم
--   5) دوال (RPC): إنشاء / تفعيل / إيقاف / استئناف / تمديد / إنهاء تلقائي
--   6) سياسات الأمان (RLS) + تخزين الإيصالات (Storage)
--   7) Realtime + ملاحظة الكرون (cron)
--   8) مكان إضافة الأدمن (في الأسفل)
-- ══════════════════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

-- ══════════════════════════════════════════════════════════════════════════
--  1) الجداول الأساسية
-- ══════════════════════════════════════════════════════════════════════════

-- profiles
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- subscriptions (ملاحظة: plan_key بدون قيد مقيِّد حتى تُقبل الباقات السنوية مثل pro_yearly)
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text,
  user_name text,
  plan_key text not null,
  plan_name text not null,
  amount_egp integer not null,
  payment_method text not null default 'vodafone_cash',
  payment_number text not null default '01031509889',
  payment_account_name text not null default 'محمد ابراهيم',
  status text not null default 'pending_payment',
  receipt_path text,
  receipt_uploaded_at timestamptz,
  admin_note text,
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_by_email text,
  activated_at timestamptz,
  paused_at timestamptz,
  -- أعمدة العدّاد / الدورة
  billing_cycle text not null default 'monthly',
  duration_days integer not null default 30,
  started_at timestamptz,
  expires_at timestamptz,
  remaining_seconds bigint,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- admin_roles
create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz not null default now()
);

-- plan_settings (key بدون قيد مقيِّد حتى تُقبل الباقات السنوية)
create table if not exists public.plan_settings (
  key text primary key,
  name text not null,
  description text,
  amount_egp integer not null,
  features jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  billing_cycle text not null default 'monthly',
  duration_days integer not null default 30,
  updated_at timestamptz not null default now()
);

-- subscription_activity_log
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

-- support_threads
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

-- support_messages
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.support_threads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','support','system')),
  message text,
  locale text default 'en',
  created_at timestamptz not null default now()
);

-- ══════════════════════════════════════════════════════════════════════════
--  2) ترقية الجداول القائمة (للقواعد القديمة) — آمن إن كانت الأعمدة موجودة
-- ══════════════════════════════════════════════════════════════════════════

-- plan_settings: تأكد من وجود أعمدة الدورة
alter table public.plan_settings
  add column if not exists billing_cycle text not null default 'monthly',
  add column if not exists duration_days integer not null default 30;

-- subscriptions: تأكد من وجود كل الأعمدة الجديدة
alter table public.subscriptions
  add column if not exists admin_note text,
  add column if not exists reviewed_at timestamptz,
  add column if not exists reviewed_by uuid references auth.users(id) on delete set null,
  add column if not exists reviewed_by_email text,
  add column if not exists activated_at timestamptz,
  add column if not exists paused_at timestamptz,
  add column if not exists billing_cycle text not null default 'monthly',
  add column if not exists duration_days integer not null default 30,
  add column if not exists started_at timestamptz,
  add column if not exists expires_at timestamptz,
  add column if not exists remaining_seconds bigint;

-- إزالة القيود القديمة المقيّدة (إن وُجدت) — حتى تُقبل الباقات السنوية وحالة expired
alter table public.plan_settings  drop constraint if exists plan_settings_key_check;
alter table public.subscriptions  drop constraint if exists subscriptions_plan_key_check;

-- قيد دورة الفوترة (drop-then-add حتى يكون آمناً لإعادة التشغيل)
alter table public.plan_settings  drop constraint if exists plan_settings_billing_cycle_check;
alter table public.plan_settings
  add constraint plan_settings_billing_cycle_check
  check (billing_cycle in ('monthly','yearly'));

-- قيد حالة الاشتراك (مع expired)
alter table public.subscriptions  drop constraint if exists subscriptions_status_check;
alter table public.subscriptions
  add constraint subscriptions_status_check
  check (status in ('pending_payment','pending_review','approved','rejected','needs_contact','paused','expired'));

-- تصحيح القيم الفارغة للباقات الشهرية القديمة
update public.plan_settings
   set billing_cycle = 'monthly', duration_days = 30
 where billing_cycle is null or duration_days is null or duration_days = 0;

-- ══════════════════════════════════════════════════════════════════════════
--  3) بيانات الباقات (شهرية + سنوية)  — يحدّث عند التكرار
-- ══════════════════════════════════════════════════════════════════════════
insert into public.plan_settings (key,name,description,amount_egp,features,is_featured,is_active,billing_cycle,duration_days) values
  ('starter','Starter','Perfect for beginners.',199,'["1 Social Channel","AI Strategy","5 Videos/Month","Basic Scripts","Comment Reply"]'::jsonb,false,true,'monthly',30),
  ('growth','Growth','For serious creators.',499,'["3 Channels","Advanced AI","20 Videos/Month","Hook Scripts","Comment Reply","DM Reply","Analytics"]'::jsonb,false,true,'monthly',30),
  ('pro','Pro','Full AI power.',899,'["Unlimited Channels","Premium AI","50 Videos/Month","Viral Hooks","Full Reply","Analytics","Auto-Publish","Priority Support"]'::jsonb,true,true,'monthly',30),
  ('enterprise','Enterprise','Custom solutions.',1999,'["Unlimited Everything","Custom AI","Unlimited Videos","Brand Voice","Full Automation","White-Label","API","Account Manager"]'::jsonb,false,true,'monthly',30),
  ('starter_yearly','Starter (Yearly)','Perfect for beginners — billed yearly.',1990,'["1 Social Channel","AI Strategy","5 Videos/Month","Basic Scripts","Comment Reply","2 Months Free"]'::jsonb,false,true,'yearly',365),
  ('growth_yearly','Growth (Yearly)','For serious creators — billed yearly.',4990,'["3 Channels","Advanced AI","20 Videos/Month","Hook Scripts","Comment Reply","DM Reply","Analytics","2 Months Free"]'::jsonb,false,true,'yearly',365),
  ('pro_yearly','Pro (Yearly)','Full AI power — billed yearly.',8990,'["Unlimited Channels","Premium AI","50 Videos/Month","Viral Hooks","Full Reply","Analytics","Auto-Publish","Priority Support","2 Months Free"]'::jsonb,true,true,'yearly',365),
  ('enterprise_yearly','Enterprise (Yearly)','Custom solutions — billed yearly.',19990,'["Unlimited Everything","Custom AI","Unlimited Videos","Brand Voice","Full Automation","White-Label","API","Account Manager","2 Months Free"]'::jsonb,false,true,'yearly',365)
on conflict (key) do update
  set name = excluded.name,
      description = excluded.description,
      amount_egp = excluded.amount_egp,
      features = excluded.features,
      is_featured = excluded.is_featured,
      is_active = excluded.is_active,
      billing_cycle = excluded.billing_cycle,
      duration_days = excluded.duration_days,
      updated_at = now();

-- ══════════════════════════════════════════════════════════════════════════
--  4) الفهارس + قاعدة اشتراك فعّال واحد لكل مستخدم
-- ══════════════════════════════════════════════════════════════════════════
create index if not exists idx_subscriptions_user_created
  on public.subscriptions(user_id, created_at desc);
create index if not exists idx_subscriptions_status_expires
  on public.subscriptions(status, expires_at);
create index if not exists idx_subscription_activity_log_sub_created
  on public.subscription_activity_log(subscription_id, created_at desc);

-- تنظيف أي تكرارات قديمة (نُبقي الأحدث فقط)
with ranked as (
  select id, row_number() over (partition by user_id order by created_at desc) as rn
    from public.subscriptions
   where status in ('pending_payment','pending_review','approved','needs_contact','paused')
)
update public.subscriptions s
   set status = 'expired'
  from ranked r
 where s.id = r.id and r.rn > 1;

-- فهرس فريد جزئي: لا يُسمح بأكثر من اشتراك "حيّ" لنفس المستخدم
drop index if exists uniq_one_live_subscription_per_user;
create unique index uniq_one_live_subscription_per_user
  on public.subscriptions(user_id)
  where status in ('pending_payment','pending_review','approved','needs_contact','paused');

-- ══════════════════════════════════════════════════════════════════════════
--  5) دالة صلاحية الأدمن
-- ══════════════════════════════════════════════════════════════════════════
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admin_roles where user_id = auth.uid()); $$;

-- ══════════════════════════════════════════════════════════════════════════
--  6) تفعيل RLS + سياسات الأمان
-- ══════════════════════════════════════════════════════════════════════════
alter table public.profiles                 enable row level security;
alter table public.subscriptions            enable row level security;
alter table public.admin_roles              enable row level security;
alter table public.plan_settings            enable row level security;
alter table public.subscription_activity_log enable row level security;
alter table public.support_threads          enable row level security;
alter table public.support_messages         enable row level security;

do $$ begin
  execute 'drop policy if exists "p1" on public.profiles';
  execute 'drop policy if exists "p2" on public.profiles';
  execute 'drop policy if exists "p3" on public.profiles';
  execute 'drop policy if exists "ap1" on public.profiles';
  execute 'drop policy if exists "s1" on public.subscriptions';
  execute 'drop policy if exists "s2" on public.subscriptions';
  execute 'drop policy if exists "s3" on public.subscriptions';
  execute 'drop policy if exists "as1" on public.subscriptions';
  execute 'drop policy if exists "as2" on public.subscriptions';
  execute 'drop policy if exists "a1" on public.admin_roles';
  execute 'drop policy if exists "a2" on public.admin_roles';
  execute 'drop policy if exists "pl1" on public.plan_settings';
  execute 'drop policy if exists "pl2" on public.plan_settings';
  execute 'drop policy if exists "al1" on public.subscription_activity_log';
  execute 'drop policy if exists "al2" on public.subscription_activity_log';
  execute 'drop policy if exists "ut1" on public.support_threads';
  execute 'drop policy if exists "ut2" on public.support_threads';
  execute 'drop policy if exists "ut3" on public.support_threads';
  execute 'drop policy if exists "at1" on public.support_threads';
  execute 'drop policy if exists "at2" on public.support_threads';
  execute 'drop policy if exists "um1" on public.support_messages';
  execute 'drop policy if exists "um2" on public.support_messages';
  execute 'drop policy if exists "am1" on public.support_messages';
  execute 'drop policy if exists "am2" on public.support_messages';
end $$;

-- profiles
create policy "p1"  on public.profiles for select using (auth.uid() = user_id);
create policy "p2"  on public.profiles for insert with check (auth.uid() = user_id);
create policy "p3"  on public.profiles for update using (auth.uid() = user_id);
create policy "ap1" on public.profiles for select using (public.is_admin());

-- subscriptions
create policy "s1"  on public.subscriptions for select using (auth.uid() = user_id);
create policy "s2"  on public.subscriptions for insert with check (auth.uid() = user_id);
create policy "s3"  on public.subscriptions for update using (auth.uid() = user_id);
create policy "as1" on public.subscriptions for select using (public.is_admin());
create policy "as2" on public.subscriptions for update using (public.is_admin()) with check (public.is_admin());

-- admin_roles
create policy "a1" on public.admin_roles for select using (public.is_admin());
create policy "a2" on public.admin_roles for all using (public.is_admin()) with check (public.is_admin());

-- plan_settings
create policy "pl1" on public.plan_settings for select using (true);
create policy "pl2" on public.plan_settings for all using (public.is_admin()) with check (public.is_admin());

-- activity log
create policy "al1" on public.subscription_activity_log for select using (public.is_admin());
create policy "al2" on public.subscription_activity_log for insert with check (public.is_admin());

-- support threads
create policy "ut1" on public.support_threads for select using (auth.uid() = user_id);
create policy "ut2" on public.support_threads for insert with check (auth.uid() = user_id);
create policy "ut3" on public.support_threads for update using (auth.uid() = user_id);
create policy "at1" on public.support_threads for select using (public.is_admin());
create policy "at2" on public.support_threads for update using (public.is_admin()) with check (public.is_admin());

-- support messages
create policy "um1" on public.support_messages for select using (user_id = auth.uid());
create policy "um2" on public.support_messages for insert with check (user_id = auth.uid());
create policy "am1" on public.support_messages for select using (public.is_admin());
create policy "am2" on public.support_messages for insert with check (public.is_admin());

-- ══════════════════════════════════════════════════════════════════════════
--  7) تخزين الإيصالات (Storage) + سياساته
-- ══════════════════════════════════════════════════════════════════════════
insert into storage.buckets (id,name,public)
values ('payment-receipts','payment-receipts',false)
on conflict (id) do nothing;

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

-- ══════════════════════════════════════════════════════════════════════════
--  8) الدوال (RPC)
-- ══════════════════════════════════════════════════════════════════════════

-- 8.1) إنهاء تلقائي عند انتهاء العدّاد
create or replace function public.expire_due_subscriptions()
returns integer
language plpgsql security definer set search_path = public
as $$
declare affected int;
begin
  with done as (
    update public.subscriptions
       set status = 'expired', updated_at = now()
     where status = 'approved'
       and expires_at is not null
       and expires_at <= now()
    returning id, user_id, status
  )
  insert into public.subscription_activity_log
        (subscription_id, user_id, action, previous_status, new_status, note)
  select id, user_id, 'expired', 'approved', 'expired', 'Auto-expired: countdown ended'
    from done;
  get diagnostics affected = row_count;
  return affected;
end;
$$;

-- 8.2) إنشاء اشتراك (للعميل) — يفرض اشتراكاً واحداً، ويبدأ بحالة pending_payment
create or replace function public.create_subscription(p_plan_key text)
returns public.subscriptions
language plpgsql security definer set search_path = public
as $$
declare
  v_uid  uuid := auth.uid();
  v_plan public.plan_settings%rowtype;
  v_sub  public.subscriptions%rowtype;
  v_prof public.profiles%rowtype;
  v_has_live boolean := false;
begin
  if v_uid is null then raise exception 'AUTH_REQUIRED'; end if;

  perform public.expire_due_subscriptions();

  select * into v_sub
    from public.subscriptions
   where user_id = v_uid
     and status in ('pending_payment','pending_review','approved','needs_contact','paused')
   order by created_at desc
   limit 1;
  v_has_live := found;

  select * into v_plan from public.plan_settings where key = p_plan_key and is_active = true;
  if not found then raise exception 'PLAN_NOT_FOUND'; end if;

  if v_has_live then
    -- طلب لم يُدفع بعد (بدون إيصال) يمكنه تبديل الباقة/الدورة بحرية
    if v_sub.status = 'pending_payment' and v_sub.receipt_path is null then
      update public.subscriptions
         set plan_key = v_plan.key,
             plan_name = v_plan.name,
             amount_egp = v_plan.amount_egp,
             billing_cycle = coalesce(v_plan.billing_cycle,'monthly'),
             duration_days = coalesce(nullif(v_plan.duration_days,0),30),
             updated_at = now()
       where id = v_sub.id
       returning * into v_sub;
      return v_sub;
    end if;
    raise exception 'ALREADY_SUBSCRIBED';
  end if;

  select * into v_prof from public.profiles where user_id = v_uid;

  insert into public.subscriptions
        (user_id, user_email, user_name, plan_key, plan_name, amount_egp,
         billing_cycle, duration_days, status, updated_at)
  values (v_uid, coalesce(v_prof.email,''), coalesce(v_prof.full_name,''),
          v_plan.key, v_plan.name, v_plan.amount_egp,
          coalesce(v_plan.billing_cycle,'monthly'), coalesce(nullif(v_plan.duration_days,0),30),
          'pending_payment', now())
  returning * into v_sub;

  return v_sub;
end;
$$;

-- 8.3) تفعيل / موافقة (أدمن) — يبدأ العدّاد
create or replace function public.activate_subscription(p_subscription_id uuid, p_note text default null)
returns public.subscriptions
language plpgsql security definer set search_path = public
as $$
declare
  v_sub public.subscriptions%rowtype;
  v_days int;
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;

  select * into v_sub from public.subscriptions where id = p_subscription_id for update;
  if not found then raise exception 'NOT_FOUND'; end if;

  v_days := coalesce(nullif(v_sub.duration_days, 0), 30);

  update public.subscriptions
     set status = 'approved',
         started_at = now(),
         expires_at = now() + (v_days || ' days')::interval,
         remaining_seconds = null,
         paused_at = null,
         activated_at = now(),
         admin_note = coalesce(p_note, admin_note),
         reviewed_at = now(),
         reviewed_by = auth.uid(),
         updated_at = now()
   where id = p_subscription_id
   returning * into v_sub;

  insert into public.subscription_activity_log
        (subscription_id, user_id, action, previous_status, new_status, note, actor_user_id)
  values (v_sub.id, v_sub.user_id, 'approved', 'pending_review', 'approved',
          coalesce(p_note,'Activated, countdown started'), auth.uid());

  return v_sub;
end;
$$;

-- 8.4) إيقاف (أدمن) — يجمّد العدّاد ويحفظ المتبقي
create or replace function public.pause_subscription(p_subscription_id uuid)
returns public.subscriptions
language plpgsql security definer set search_path = public
as $$
declare v_sub public.subscriptions%rowtype;
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;

  select * into v_sub from public.subscriptions where id = p_subscription_id for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if v_sub.status <> 'approved' then
    raise exception 'INVALID_STATE: only an active (approved) subscription can be paused';
  end if;

  update public.subscriptions
     set status = 'paused',
         paused_at = now(),
         remaining_seconds = greatest(0, extract(epoch from (expires_at - now()))::bigint),
         updated_at = now()
   where id = p_subscription_id
   returning * into v_sub;

  insert into public.subscription_activity_log
        (subscription_id, user_id, action, previous_status, new_status, note, actor_user_id)
  values (v_sub.id, v_sub.user_id, 'paused', 'approved', 'paused',
          'Paused; remaining seconds frozen: ' || coalesce(v_sub.remaining_seconds,0), auth.uid());

  return v_sub;
end;
$$;

-- 8.5) استئناف (أدمن) — يكمل العدّاد من حيث توقّف
create or replace function public.resume_subscription(p_subscription_id uuid)
returns public.subscriptions
language plpgsql security definer set search_path = public
as $$
declare v_sub public.subscriptions%rowtype;
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;

  select * into v_sub from public.subscriptions where id = p_subscription_id for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if v_sub.status <> 'paused' then
    raise exception 'INVALID_STATE: subscription is not paused';
  end if;

  update public.subscriptions
     set status = 'approved',
         expires_at = now() + (coalesce(remaining_seconds,0) || ' seconds')::interval,
         paused_at = null,
         remaining_seconds = null,
         updated_at = now()
   where id = p_subscription_id
   returning * into v_sub;

  insert into public.subscription_activity_log
        (subscription_id, user_id, action, previous_status, new_status, note, actor_user_id)
  values (v_sub.id, v_sub.user_id, 'resumed', 'paused', 'approved', 'Resumed; countdown continues', auth.uid());

  return v_sub;
end;
$$;

-- 8.6) تمديد / تقليص المدة (أدمن)
create or replace function public.extend_subscription(p_subscription_id uuid, p_days int)
returns public.subscriptions
language plpgsql security definer set search_path = public
as $$
declare v_sub public.subscriptions%rowtype;
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;

  update public.subscriptions
     set expires_at = greatest(now(), coalesce(expires_at, now())) + (p_days || ' days')::interval,
         status = case when status = 'expired' then 'approved' else status end,
         started_at = coalesce(started_at, now()),
         updated_at = now()
   where id = p_subscription_id
   returning * into v_sub;

  if not found then raise exception 'NOT_FOUND'; end if;

  insert into public.subscription_activity_log
        (subscription_id, user_id, action, previous_status, new_status, note, actor_user_id)
  values (v_sub.id, v_sub.user_id, 'extended', v_sub.status, v_sub.status,
          'Duration changed by ' || p_days || ' days', auth.uid());

  return v_sub;
end;
$$;

-- 8.7) اشتراكي الحالي (للعميل) — مع الثواني المتبقية للعدّاد
create or replace function public.my_current_subscription()
returns table (
  id uuid, plan_key text, plan_name text, amount_egp integer,
  billing_cycle text, status text, started_at timestamptz, expires_at timestamptz,
  remaining_seconds bigint, admin_note text
)
language plpgsql security definer set search_path = public
as $$
begin
  perform public.expire_due_subscriptions();
  return query
  select s.id, s.plan_key, s.plan_name, s.amount_egp, s.billing_cycle, s.status,
         s.started_at, s.expires_at,
         case
           when s.status = 'paused'   then s.remaining_seconds
           when s.status = 'approved' then greatest(0, extract(epoch from (s.expires_at - now()))::bigint)
           else null
         end as remaining_seconds,
         s.admin_note
    from public.subscriptions s
   where s.user_id = auth.uid()
     and s.status in ('pending_payment','pending_review','approved','needs_contact','paused')
   order by s.created_at desc
   limit 1;
end;
$$;

-- ══════════════════════════════════════════════════════════════════════════
--  9) صلاحيات تنفيذ الدوال
-- ══════════════════════════════════════════════════════════════════════════
grant execute on function public.expire_due_subscriptions()       to authenticated;
grant execute on function public.create_subscription(text)        to authenticated;
grant execute on function public.activate_subscription(uuid, text) to authenticated;
grant execute on function public.pause_subscription(uuid)          to authenticated;
grant execute on function public.resume_subscription(uuid)         to authenticated;
grant execute on function public.extend_subscription(uuid, int)    to authenticated;
grant execute on function public.my_current_subscription()         to authenticated;

-- ══════════════════════════════════════════════════════════════════════════
-- 10) Realtime (آمن لإعادة التشغيل)
-- ══════════════════════════════════════════════════════════════════════════
do $$
begin
  begin execute 'alter publication supabase_realtime add table public.subscriptions'; exception when duplicate_object then null; end;
  begin execute 'alter publication supabase_realtime add table public.subscription_activity_log'; exception when duplicate_object then null; end;
  begin execute 'alter publication supabase_realtime add table public.plan_settings'; exception when duplicate_object then null; end;
  begin execute 'alter publication supabase_realtime add table public.support_threads'; exception when duplicate_object then null; end;
  begin execute 'alter publication supabase_realtime add table public.support_messages'; exception when duplicate_object then null; end;
end $$;

-- ══════════════════════════════════════════════════════════════════════════
-- 11) (اختياري) الإنهاء التلقائي الدوري عبر pg_cron — كل دقيقة
--     فعّل الامتداد من: Database > Extensions > pg_cron ثم أزل التعليق:
-- ══════════════════════════════════════════════════════════════════════════
-- create extension if not exists pg_cron;
-- select cron.schedule('tenvora-expire-subscriptions', '* * * * *',
--   $$ select public.expire_due_subscriptions(); $$);

-- ══════════════════════════════════════════════════════════════════════════
-- 12) إضافة الأدمن  (مهم) — استبدل البريد ببريدك ثم نفّذ هذا الجزء
--     يجب أن يكون لديك حساب مسجّل بهذا البريد في Authentication.
-- ══════════════════════════════════════════════════════════════════════════
-- insert into public.admin_roles (user_id, email)
-- select id, email from auth.users where email = 'ضع_بريدك_هنا@gmail.com'
-- on conflict (user_id) do nothing;

-- للتحقق:
-- select * from public.admin_roles;

-- ✅ تم. الملف جاهز وآمن لإعادة التشغيل في أي وقت.

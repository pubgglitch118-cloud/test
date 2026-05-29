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

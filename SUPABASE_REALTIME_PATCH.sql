-- ══════════════════════════════════════════════════════════════════════════
--  TENVORA — PLANS & FEATURES REFRESH
--  Run AFTER SUPABASE_ALL_IN_ONE.sql + SUPABASE_AI_PLATFORM.sql
--  ✅ Idempotent.
--
--  Goal:
--   • Keep the SAME prices (monthly 199/499/899/1999, yearly 1990/4990/8990/19990)
--   • Make monthly & yearly FEATURES identical per tier
--   • Organize ENTITLEMENTS so each plan unlocks exactly its own benefits
-- ══════════════════════════════════════════════════════════════════════════

-- ── Feature lists (identical for monthly and yearly of the same tier) ──
-- starter
update public.plan_settings set
  name = case when key like '%_yearly' then 'Starter (Yearly)' else 'Starter' end,
  description = 'Perfect for creators starting their AI marketing journey.',
  features = '[
    "1 social channel (YouTube, TikTok or Instagram)",
    "AI marketing strategy",
    "5 AI videos / month (no music)",
    "AI script & hook writing",
    "Comment auto-reply",
    "Brand brief & content planning"
  ]'::jsonb,
  entitlements = '{
    "channels": 1, "platforms": ["youtube","tiktok","instagram"],
    "ai_videos_per_month": 5, "auto_publish": false, "scheduler": false,
    "comment_autoreply": true, "dm_autoreply": false, "analytics": "none",
    "brand_voice_ai": false, "priority_support": false, "ai_strategy": "basic", "max_brands": 1
  }'::jsonb
where key in ('starter','starter_yearly');

-- growth
update public.plan_settings set
  name = case when key like '%_yearly' then 'Growth (Yearly)' else 'Growth' end,
  description = 'For creators serious about scaling their brand.',
  features = '[
    "3 social channels",
    "Advanced AI marketing strategy",
    "20 AI videos / month (no music)",
    "Hook-optimized AI scripts",
    "Comment + DM auto-reply",
    "Smart scheduler & auto-publish",
    "Growth analytics"
  ]'::jsonb,
  entitlements = '{
    "channels": 3, "platforms": ["youtube","tiktok","instagram"],
    "ai_videos_per_month": 20, "auto_publish": true, "scheduler": true,
    "comment_autoreply": true, "dm_autoreply": true, "analytics": "basic",
    "brand_voice_ai": false, "priority_support": false, "ai_strategy": "advanced", "max_brands": 1
  }'::jsonb
where key in ('growth','growth_yearly');

-- pro
update public.plan_settings set
  name = case when key like '%_yearly' then 'Pro (Yearly)' else 'Pro' end,
  description = 'Full AI power for professionals and growing brands.',
  features = '[
    "Unlimited social channels",
    "Premium AI strategy",
    "50 AI videos / month (no music)",
    "Viral hook engine",
    "Full comment + DM auto-reply suite",
    "Smart scheduler & auto-publish",
    "Advanced analytics",
    "Custom brand voice AI",
    "Priority support"
  ]'::jsonb,
  entitlements = '{
    "channels": -1, "platforms": ["youtube","tiktok","instagram"],
    "ai_videos_per_month": 50, "auto_publish": true, "scheduler": true,
    "comment_autoreply": true, "dm_autoreply": true, "analytics": "advanced",
    "brand_voice_ai": true, "priority_support": true, "ai_strategy": "premium", "max_brands": 3
  }'::jsonb
where key in ('pro','pro_yearly');

-- enterprise
update public.plan_settings set
  name = case when key like '%_yearly' then 'Enterprise (Yearly)' else 'Enterprise' end,
  description = 'Custom AI solutions for agencies and large brands.',
  features = '[
    "Unlimited everything",
    "Custom AI training",
    "Unlimited AI videos (no music)",
    "Custom brand voice AI",
    "Full automation suite",
    "Advanced analytics & reports",
    "Unlimited brands",
    "Dedicated account manager",
    "Priority support"
  ]'::jsonb,
  entitlements = '{
    "channels": -1, "platforms": ["youtube","tiktok","instagram"],
    "ai_videos_per_month": -1, "auto_publish": true, "scheduler": true,
    "comment_autoreply": true, "dm_autoreply": true, "analytics": "advanced",
    "brand_voice_ai": true, "priority_support": true, "ai_strategy": "premium", "max_brands": -1
  }'::jsonb
where key in ('enterprise','enterprise_yearly');

-- featured flag: Pro is the highlighted plan
update public.plan_settings set is_featured = (key in ('pro','pro_yearly'));

-- Make sure every plan is active and durations are correct
update public.plan_settings set is_active = true;
update public.plan_settings set duration_days = 30  where billing_cycle = 'monthly';
update public.plan_settings set duration_days = 365 where billing_cycle = 'yearly';

-- ✅ Prices untouched; features unified; entitlements organized per tier.
select key, name, amount_egp, billing_cycle, is_featured, entitlements->>'ai_videos_per_month' as videos
  from public.plan_settings order by amount_egp;

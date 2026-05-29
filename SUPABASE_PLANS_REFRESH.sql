-- ══════════════════════════════════════════════════════════════════════════
--  TENVORA — Meta platforms (Instagram + Facebook) entitlement refresh
--  Run AFTER the previous SQL files. Idempotent.
--  Focuses the platform on the Meta family (strongest, free APIs).
-- ══════════════════════════════════════════════════════════════════════════

-- allow facebook in channel_connections + content_items + inbox + autoreply
alter table public.channel_connections drop constraint if exists channel_connections_platform_check;
alter table public.channel_connections
  add constraint channel_connections_platform_check
  check (platform in ('instagram','facebook','youtube','tiktok'));

alter table public.content_items drop constraint if exists content_items_platform_check;
alter table public.content_items
  add constraint content_items_platform_check
  check (platform in ('instagram','facebook','youtube','tiktok'));

alter table public.inbox_events drop constraint if exists inbox_events_platform_check;
alter table public.inbox_events
  add constraint inbox_events_platform_check
  check (platform in ('instagram','facebook','youtube','tiktok'));

alter table public.autoreply_rules drop constraint if exists autoreply_rules_platform_check;
alter table public.autoreply_rules
  add constraint autoreply_rules_platform_check
  check (platform in ('instagram','facebook','youtube','tiktok'));

-- Point every plan's platforms at Instagram + Facebook
update public.plan_settings
   set entitlements = jsonb_set(entitlements, '{platforms}', '["instagram","facebook"]'::jsonb)
 where entitlements ? 'platforms';

-- ✅ Done.
select key, entitlements->'platforms' as platforms from public.plan_settings order by amount_egp;

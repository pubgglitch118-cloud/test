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
  return `/login.html?redirect=${encodeURIComponent(redirect)}`;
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
    return Object.values(PLAN_DETAILS).map((p) => ({ ...p, billingCycle: 'monthly', durationDays: 30 }));
  }

  const order = ['starter', 'growth', 'pro', 'enterprise'];
  const baseKey = (k) => String(k || '').replace(/_yearly$/, '');
  return data
    .map((item) => ({
      key: item.key,
      name: item.name,
      amount: item.amount_egp,
      description: item.description || '',
      features: Array.isArray(item.features) ? item.features : [],
      featured: !!item.is_featured,
      active: item.is_active !== false,
      billingCycle: item.billing_cycle || 'monthly',
      durationDays: item.duration_days || 30
    }))
    .sort((a, b) => {
      if (a.billingCycle !== b.billingCycle) return a.billingCycle === 'monthly' ? -1 : 1;
      return order.indexOf(baseKey(a.key)) - order.indexOf(baseKey(b.key));
    });
}

// Plans filtered by billing cycle ('monthly' | 'yearly')
export async function getPlansByCycle(cycle = 'monthly') {
  const all = await getPlanCatalog();
  const filtered = all.filter((p) => (p.billingCycle || 'monthly') === cycle && p.active !== false);
  return filtered.length ? filtered : all.filter((p) => (p.billingCycle || 'monthly') === 'monthly');
}

export async function getPlanByKey(planKey) {
  const catalog = await getPlanCatalog();
  return catalog.find((item) => item.key === planKey) || PLAN_DETAILS[planKey] || null;
}

export async function updatePlanSetting(planKey, payload) {
  const planBase = PLAN_DETAILS[planKey] || { key: planKey, name: planKey, amount: 0, description: '', features: [] };
  const row = {
    key: planKey,
    name: payload.name || planBase.name,
    description: payload.description ?? planBase.description,
    amount_egp: Number(payload.amount_egp || 0),
    features: payload.features || planBase.features,
    is_featured: !!payload.is_featured,
    is_active: payload.is_active !== false,
    updated_at: new Date().toISOString()
  };
  // entitlements: the machine-readable benefits that gate the app per plan
  if (payload.entitlements && typeof payload.entitlements === 'object') {
    row.entitlements = payload.entitlements;
  }
  const { data, error } = await supabase
    .from('plan_settings')
    .upsert(row, { onConflict: 'key' })
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Admin: read full plan rows including entitlements (for the editor)
export async function getPlanSettingsRaw() {
  const { data, error } = await supabase.from('plan_settings').select('*').order('amount_egp');
  if (error) throw error;
  return data || [];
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
  // Uses the secure RPC which enforces ONE live subscription per user
  // and stamps billing_cycle + duration_days from plan_settings.
  const { data, error } = await supabase.rpc('create_subscription', { p_plan_key: plan.key });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}

// ── Current subscription with live countdown (uses RPC) ──
export async function getMyCurrentSubscription() {
  const { data, error } = await supabase.rpc('my_current_subscription');
  if (error) throw error;
  return (data && data.length) ? data[0] : null;
}

// ── Admin lifecycle actions (RPC, server-enforced) ──
export async function activateSubscription(id, note = null) {
  const { data, error } = await supabase.rpc('activate_subscription', { p_subscription_id: id, p_note: note });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}
export async function pauseSubscription(id) {
  const { data, error } = await supabase.rpc('pause_subscription', { p_subscription_id: id });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}
export async function resumeSubscription(id) {
  const { data, error } = await supabase.rpc('resume_subscription', { p_subscription_id: id });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}
export async function extendSubscription(id, days) {
  const { data, error } = await supabase.rpc('extend_subscription', { p_subscription_id: id, p_days: days });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}

// ── Map known RPC error codes to friendly i18n keys ──
export function subscriptionErrorKey(err) {
  const msg = (err && err.message) ? err.message : '';
  if (msg.includes('ALREADY_SUBSCRIBED')) return 'ALREADY_SUBSCRIBED';
  if (msg.includes('PLAN_NOT_FOUND')) return 'PLAN_NOT_FOUND';
  if (msg.includes('AUTH_REQUIRED')) return 'AUTH_REQUIRED';
  if (msg.includes('FORBIDDEN')) return 'FORBIDDEN';
  if (msg.includes('INVALID_STATE')) return 'INVALID_STATE';
  return 'generic';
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
/* ══════════════════════════════════════════════════════════════
   AI MARKETING PLATFORM — entitlements, channels, brief, content
   ══════════════════════════════════════════════════════════════ */

// Default entitlements used as a safe fallback / when locked out.
export const DEFAULT_ENTITLEMENTS = {
  channels: 0, platforms: [], ai_videos_per_month: 0,
  auto_publish: false, scheduler: false, comment_autoreply: false,
  dm_autoreply: false, analytics: 'none', brand_voice_ai: false,
  priority_support: false, ai_strategy: 'basic', max_brands: 0
};

// Resolve the signed-in user's entitlements from their ACTIVE plan.
export async function getMyEntitlements() {
  const { data, error } = await supabase.rpc('my_entitlements');
  if (error) { console.warn('entitlements:', error.message); return { ...DEFAULT_ENTITLEMENTS }; }
  const ent = data || {};
  return { ...DEFAULT_ENTITLEMENTS, ...ent };
}

// Convenience: is a specific feature unlocked?
export function hasFeature(ent, key) {
  if (!ent) return false;
  const v = ent[key];
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;       // -1 (unlimited) or >0
  if (typeof v === 'string') return v && v !== 'none';
  return !!v;
}

export async function getMyUsage(metric) {
  const { data, error } = await supabase.rpc('my_usage', { p_metric: metric });
  if (error) return 0;
  return data || 0;
}

// ── Channels ──
export async function listChannels() {
  const { data, error } = await supabase
    .from('channel_connections')
    .select('id,platform,account_handle,account_name,account_avatar,status,connected_at')
    .order('connected_at', { ascending: true });
  if (error) throw error;
  return data || [];
}

export async function canLinkChannel() {
  const { data, error } = await supabase.rpc('can_link_channel');
  if (error) return false;
  return !!data;
}

// Simulated connect (no real keys yet). When real OAuth is added, this is replaced
// by the OAuth callback writing the real tokens server-side.
export async function connectChannelSimulated({ platform, handle }) {
  const allowed = await canLinkChannel();
  if (!allowed) throw new Error('CHANNEL_LIMIT');
  const { data: { user } } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from('channel_connections')
    .upsert({
      user_id: user.id, platform,
      account_handle: handle || ('@' + platform + '_demo'),
      account_name: (handle || platform) + ' (demo)',
      status: 'connected', updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,platform' })
    .select().single();
  if (error) throw error;
  return data;
}

export async function disconnectChannel(id) {
  const { error } = await supabase.from('channel_connections').delete().eq('id', id);
  if (error) throw error;
}

// ── Brand brief ──
export async function getBrandBrief() {
  const { data, error } = await supabase.from('brand_briefs').select('*').maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveBrandBrief(payload) {
  const { data: { user } } = await supabase.auth.getUser();
  const fields = ['brand_name','industry','website','audience','goals','brand_voice',
    'content_pillars','products','offer','dos','donts','languages','posting_timezone',
    'brand_colors','logo_path','asset_paths'];
  const filled = fields.filter((f) => {
    const v = payload[f];
    return v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);
  }).length;
  const completeness = Math.round((filled / fields.length) * 100);

  const row = { user_id: user.id, ...payload, completeness, updated_at: new Date().toISOString() };
  const { data, error } = await supabase
    .from('brand_briefs')
    .upsert(row, { onConflict: 'user_id' })
    .select().single();
  if (error) throw error;
  return data;
}

// ── Content items ──
export async function listContent(limit = 50) {
  const { data, error } = await supabase
    .from('content_items')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data || [];
}

// Create a content draft. audio_policy is ALWAYS 'no_music' (enforced).
export async function createContentDraft({ platform, kind = 'video', title, scheduledAt }) {
  const { data: { user } } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from('content_items')
    .insert({
      user_id: user.id, platform, kind, title: title || null,
      audio_policy: 'no_music',
      status: scheduledAt ? 'scheduled' : 'draft',
      scheduled_at: scheduledAt || null,
      updated_at: new Date().toISOString()
    })
    .select().single();
  if (error) throw error;
  return data;
}

export async function scheduleContent(id, scheduledAt) {
  const { data, error } = await supabase
    .from('content_items')
    .update({ scheduled_at: scheduledAt, status: 'scheduled', updated_at: new Date().toISOString() })
    .eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteContent(id) {
  const { error } = await supabase.from('content_items').delete().eq('id', id);
  if (error) throw error;
}

// ── Auto-reply rules ──
export async function listAutoreplyRules() {
  const { data, error } = await supabase.from('autoreply_rules').select('*').order('created_at');
  if (error) throw error;
  return data || [];
}
export async function saveAutoreplyRule(payload) {
  const { data: { user } } = await supabase.auth.getUser();
  const row = { user_id: user.id, ...payload, updated_at: new Date().toISOString() };
  const q = payload.id
    ? supabase.from('autoreply_rules').update(row).eq('id', payload.id)
    : supabase.from('autoreply_rules').insert(row);
  const { data, error } = await q.select().single();
  if (error) throw error;
  return data;
}
export async function deleteAutoreplyRule(id) {
  const { error } = await supabase.from('autoreply_rules').delete().eq('id', id);
  if (error) throw error;
}

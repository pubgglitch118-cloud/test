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
.countdown{display:flex;gap:8px;margin:14px 0;flex-wrap:wrap}
.cd-box{background:rgba(99,102,241,.12);border:1px solid var(--bd);border-radius:var(--r3);padding:8px 12px;text-align:center;min-width:58px}
.cd-num{display:block;font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:800;color:var(--tx);line-height:1.1}
.cd-lbl{font-size:10px;color:var(--tx3);text-transform:uppercase;letter-spacing:.04em}
.cd-ended{color:var(--er);font-weight:800;font-size:16px;margin:12px 0}
.renew-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 18px;border-radius:var(--r3);border:none;background:var(--g1);color:#fff;font:inherit;font-weight:700;font-size:13px;cursor:pointer;text-decoration:none;margin-top:8px}
.sub-card.expired{background:linear-gradient(180deg,rgba(239,68,68,.08),var(--sf));border-color:rgba(239,68,68,.18)}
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
    <div id="countdownWrap" style="display:none">
      <div class="muted" id="timeLeftLabel" style="margin-top:12px"></div>
      <div class="countdown" id="countdown"></div>
      <div class="muted" id="expiresAtLabel" style="font-size:12px"></div>
    </div>
    <div id="renewWrap" style="display:none">
      <div class="cd-ended" id="expiredMsg"></div>
      <a class="renew-btn" id="renewBtn" href="../index.html#pricing"></a>
    </div>
  </div>
  <div class="card">
    <h3 id="quickTitle">Quick actions</h3>
    <div class="actions-list">
      <a class="action-btn action-primary" id="openStudioBtn" href="../app/index.html" style="display:none">🎬 AI Studio</a>
      <a class="action-btn action-primary" id="choosePlanBtn" href="../index.html#pricing">Choose a plan</a>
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
import { mountLangSwitcher } from '../portal-lang.js';
import { mountBackButton } from '../portal-back.js';
import {
  getTheme, getLang, getDisplayName, getSessionUser, getProfile,
  getLatestSubscription, getMyCurrentSubscription, syncLocalUser, clearLocalUser, buildLoginUrl,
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
  mountLangSwitcher(function(){ location.reload(); });
  mountBackButton({ fallback: '../index.html' });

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
    $('choosePlanBtn').href = '../login.html?redirect=dashboard/index.html';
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

  /* ── Subscription + live countdown ── */
  var billingT = getPortalText('billing', lang);
  var countdownTimer = null;

  function pad(n){ return String(n).padStart(2,'0'); }
  function renderCountdown(totalSecs){
    var cd = $('countdown');
    if (totalSecs <= 0){
      cd.innerHTML = '<div class="cd-ended">' + (billingT.ended || 'Time ended') + '</div>';
      return false;
    }
    var d = Math.floor(totalSecs/86400);
    var h = Math.floor((totalSecs%86400)/3600);
    var m = Math.floor((totalSecs%3600)/60);
    var sec = Math.floor(totalSecs%60);
    cd.innerHTML =
      '<div class="cd-box"><span class="cd-num">'+d+'</span><span class="cd-lbl">'+(billingT.days||'days')+'</span></div>'+
      '<div class="cd-box"><span class="cd-num">'+pad(h)+'</span><span class="cd-lbl">'+(billingT.hours||'hours')+'</span></div>'+
      '<div class="cd-box"><span class="cd-num">'+pad(m)+'</span><span class="cd-lbl">'+(billingT.minutes||'minutes')+'</span></div>'+
      '<div class="cd-box"><span class="cd-num">'+pad(sec)+'</span><span class="cd-lbl">'+(billingT.seconds||'seconds')+'</span></div>';
    return true;
  }

  function showExpired(){
    if (countdownTimer) clearInterval(countdownTimer);
    var card = $('subscriptionCard');
    card.classList.remove('pending_review','pending_payment','approved','needs_contact','paused');
    card.classList.add('expired');
    $('subscriptionStatus').textContent = getStatusLabel(lang, 'expired');
    $('countdownWrap').style.display = 'none';
    $('renewWrap').style.display = 'block';
    $('expiredMsg').textContent = billingT.expired || 'Your subscription has ended. Please subscribe again.';
    $('renewBtn').textContent = billingT.renew || 'Renew subscription';
  }

  try {
    var sub = await getMyCurrentSubscription();
    if (!sub) { try { sub = await getLatestSubscription(user.id); } catch(_) {} }

    if (sub) {
      var card = $('subscriptionCard');
      card.classList.remove('pending_review','pending_payment','approved','rejected','needs_contact','paused','expired');
      card.classList.add(sub.status);
      $('subscriptionStatus').textContent = getStatusLabel(lang, sub.status);
      $('subscriptionDetails').textContent = sub.plan_name + ' • ' + formatCurrency(sub.amount_egp) + (sub.admin_note ? ' • ' + sub.admin_note : '');

      if (sub.status === 'pending_review' || sub.status === 'pending_payment') {
        $('pendingBanner').textContent = portalT.pending || 'Your payment is being reviewed.';
        $('pendingBanner').style.display = 'block';
      }

      if (sub.status === 'expired') {
        showExpired();
      } else if (sub.status === 'approved' && sub.expires_at) {
        var _st=$('openStudioBtn'); if(_st) _st.style.display='flex';
        /* live countdown driven by expires_at (source of truth = Supabase) */
        $('countdownWrap').style.display = 'block';
        $('timeLeftLabel').textContent = billingT.timeLeft || 'Time remaining';
        $('expiresAtLabel').textContent = (billingT.expiresAt || 'Expires at') + ': ' + new Date(sub.expires_at).toLocaleString(lang === 'zh' ? 'zh-CN' : lang);
        var tick = function(){
          var secs = Math.floor((new Date(sub.expires_at).getTime() - Date.now())/1000);
          if (!renderCountdown(secs)) { showExpired(); }
        };
        tick();
        countdownTimer = setInterval(tick, 1000);
      } else if (sub.status === 'paused') {
        $('countdownWrap').style.display = 'block';
        $('timeLeftLabel').textContent = (billingT.paused || 'Paused') ;
        renderCountdown(Number(sub.remaining_seconds || 0));
        $('expiresAtLabel').textContent = '';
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
    window.location.href = '../index.html?logout=1';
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
    window.location.href = '../index.html?logout=1';
  });
}
</script>
</body>
</html>

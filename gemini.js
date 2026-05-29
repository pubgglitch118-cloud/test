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
    import { mountLangSwitcher } from '../../portal-lang.js';
    import { mountBackButton } from '../../portal-back.js';
    import { getTheme, getLang } from '../../supabase-app.js';

    const body=document.body, docEl=document.documentElement, msg=document.getElementById('msg');
    function apply(){ const theme=getTheme(), lang=getLang(); body.classList.toggle('light', theme==='light'); docEl.lang=lang==='zh'?'zh-CN':lang; docEl.dir=lang==='ar'?'rtl':'ltr'; body.setAttribute('dir',docEl.dir); }
    function setMsg(type,text){ msg.className=`msg ${type}`; msg.textContent=text; }
    apply();
    mountLangSwitcher(function(){ location.reload(); });
    mountBackButton({ fallback: '../../login.html' });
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

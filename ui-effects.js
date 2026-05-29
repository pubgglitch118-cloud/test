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

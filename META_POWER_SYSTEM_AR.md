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

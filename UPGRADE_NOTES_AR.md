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
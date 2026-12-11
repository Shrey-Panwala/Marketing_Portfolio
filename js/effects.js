/* ==========================================================================
   INTERACTIVE EFFECTS ENGINE — 10 EVALUATED WEBSITE EFFECTS
   1. Glass Shutter  2. Silk Page  3. Flashlight Mode  4. Pour Scroll
   5. Pond Ripple    6. Photo Trail 7. Sunset Scroll   8. Follow Text
   9. Book Flip     10. Liquid Glass
   ========================================================================== */

(function () {
  const state = {
    sunset: true,
    followText: true,
    photoTrail: true,
    pondRipple: true,
    flashlight: false,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  let pourObserver = null;
  let rippleFn = null;

  /* 1. GLASS SHUTTER OPENING */
  function initGlassShutter() {
    const curtain = document.getElementById('glass-shutter-curtain');
    if (!curtain) return;
    if (state.reducedMotion) {
      curtain.classList.add('is-open');
      setTimeout(() => { curtain.style.display = 'none'; }, 50);
      return;
    }
    requestAnimationFrame(() => {
      setTimeout(() => {
        curtain.classList.add('is-open');
      }, 220);
      setTimeout(() => {
        curtain.style.display = 'none';
      }, 1350);
    });
  }

  /* 2 & 7. SILK PAGE + SUNSET SCROLL */
  function initSunsetScroll() {
    let ticking = false;
    function updateSunset() {
      ticking = false;
      if (!state.sunset || state.reducedMotion) {
        document.documentElement.style.setProperty('--sunset-progress', '0');
        return;
      }
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      document.documentElement.style.setProperty('--sunset-progress', progress.toFixed(4));
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateSunset);
        ticking = true;
      }
    }, { passive: true });
    updateSunset();
  }

  /* 4. POUR SCROLL */
  function initPourScroll() {
    if (pourObserver) pourObserver.disconnect();

    if (state.reducedMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.pour-item').forEach((el) => el.classList.add('is-poured'));
      return;
    }

    pourObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.pourDelay || 0);
          setTimeout(() => {
            entry.target.classList.add('is-poured');
          }, delay);
          pourObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    refreshPourItems();
  }

  function refreshPourItems() {
    const items = document.querySelectorAll('.pour-item:not(.is-poured)');
    if (state.reducedMotion || !pourObserver) {
      items.forEach((el) => el.classList.add('is-poured'));
      return;
    }
    items.forEach((el) => pourObserver.observe(el));
  }

  /* 8. FOLLOW TEXT CURSOR PILL */
  function initFollowText() {
    const pill = document.getElementById('follow-text-pill');
    const labelEl = document.getElementById('follow-text-label');
    if (!pill || !labelEl) return;

    let targetX = -200, targetY = -200;
    let currentX = -200, currentY = -200;
    let visible = false;

    function animate() {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      pill.style.left = `${currentX + 16}px`;
      pill.style.top = `${currentY + 18}px`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    document.addEventListener('pointermove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!state.followText || state.reducedMotion || e.pointerType === 'touch') {
        if (visible) {
          visible = false;
          pill.classList.remove('is-visible');
        }
        return;
      }
      const target = e.target.closest('[data-follow]');
      if (target) {
        labelEl.textContent = target.dataset.follow || 'Inspect →';
        if (!visible) {
          visible = true;
          pill.classList.add('is-visible');
        }
      } else if (visible) {
        visible = false;
        pill.classList.remove('is-visible');
      }
    });
  }

  /* 3. FLASHLIGHT AUDIT MODE (Reusable across sections) */
  function bindFlashlightZone(section, btn, statusText) {
    if (!section || !btn || section.dataset.fxBound === 'true') return;
    section.dataset.fxBound = 'true';
    let localActive = false;

    function updatePosition(clientX, clientY) {
      const rect = section.getBoundingClientRect();
      const x = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const y = ((clientY - rect.top) / Math.max(1, rect.height)) * 100;
      section.style.setProperty('--fx-x', `${x.toFixed(2)}%`);
      section.style.setProperty('--fx-y', `${y.toFixed(2)}%`);
    }

    section.addEventListener('pointermove', (e) => {
      if (!localActive) return;
      updatePosition(e.clientX, e.clientY);
    });

    btn.addEventListener('click', () => {
      localActive = !localActive;
      state.flashlight = localActive;
      section.classList.toggle('flashlight-active', localActive);
      btn.setAttribute('aria-pressed', String(localActive));
      if (statusText) statusText.textContent = localActive ? 'ON' : 'OFF';
    });
  }

  function initFlashlightMode() {
    bindFlashlightZone(
      document.getElementById('decisions'),
      document.getElementById('toggle-flashlight-btn'),
      document.getElementById('flashlight-status-text')
    );
  }

  /* 6. SCOPED PHOTO TRAIL (ANALOGIES STAGE) */
  function initPhotoTrail() {
    const stage = document.getElementById('photo-trail-stage');
    const layer = document.getElementById('photo-trail-layer');
    const btn = document.getElementById('toggle-photo-trail-btn');
    const status = document.getElementById('photo-trail-status');
    if (!stage || !layer) return;

    const sparks = [
      { tag: 'MIRROR EFFECT', title: 'Telemetry → Identity Badge' },
      { tag: 'JTBD LENS', title: '10-Min Grocery = Anxiety Relief' },
      { tag: 'MENTAL SALIENCE', title: 'Own One Distinct Trigger' },
      { tag: 'SUB-BRANDING', title: 'Protect Flagship Mystique' },
      { tag: 'PRICING PSYCH', title: 'Refills Beat Flash BOGO' },
      { tag: 'VOICE EDGE', title: 'Standup Comedy in Push Copy' }
    ];

    let lastTime = 0;
    let sparkIndex = 0;

    stage.addEventListener('pointermove', (e) => {
      if (!state.photoTrail || state.reducedMotion || e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastTime < 145) return;
      lastTime = now;

      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const item = sparks[sparkIndex % sparks.length];
      sparkIndex++;

      const card = document.createElement('div');
      card.className = 'trail-spark-card';
      const rot = (Math.random() * 14 - 7).toFixed(1);
      card.style.left = `${x}px`;
      card.style.top = `${y}px`;
      card.style.setProperty('--rot', `${rot}deg`);
      card.innerHTML = `<span>${item.tag}</span><strong>${item.title}</strong>`;

      layer.appendChild(card);
      if (layer.children.length > 9) {
        layer.removeChild(layer.firstElementChild);
      }
      setTimeout(() => {
        if (card.parentNode === layer) layer.removeChild(card);
      }, 1150);
    });

    if (btn) {
      btn.addEventListener('click', () => {
        state.photoTrail = !state.photoTrail;
        btn.setAttribute('aria-pressed', String(state.photoTrail));
        if (status) status.textContent = state.photoTrail ? 'ON' : 'OFF';
        const drawerToggle = document.getElementById('fx-trail-toggle');
        if (drawerToggle) drawerToggle.checked = state.photoTrail;
      });
    }
  }

  /* 5. POND RIPPLE CANVAS (Reusable across containers) */
  function attachPondRipple(lab, canvas) {
    if (!lab || !canvas || canvas.dataset.rippleBound === 'true') return null;
    canvas.dataset.rippleBound = 'true';
    const ctx = canvas.getContext('2d');
    const ripples = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = lab.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnRipple(x, y, multi = true) {
      if (!state.pondRipple || state.reducedMotion) return;
      const count = multi ? 3 : 1;
      for (let i = 0; i < count; i++) {
        ripples.push({
          x,
          y,
          radius: 8 + i * 16,
          maxRadius: 240 + i * 70,
          alpha: 0.42 - i * 0.08,
          speed: 2.4 - i * 0.22
        });
      }
    }

    const trigger = function (clientX, clientY) {
      const rect = lab.getBoundingClientRect();
      const x = clientX ? clientX - rect.left : rect.width * 0.65;
      const y = clientY ? clientY - rect.top : rect.height * 0.45;
      spawnRipple(x, y, true);
    };

    canvas.addEventListener('pointerdown', (e) => {
      trigger(e.clientX, e.clientY);
    });

    function tick() {
      const rect = lab.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const rgb = getComputedStyle(document.documentElement).getPropertyValue('--ripple-rgb').trim() || '211, 84, 37';

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        const progress = r.radius / r.maxRadius;
        const opacity = Math.max(0, r.alpha * (1 - progress));
        if (progress >= 1 || opacity <= 0.005) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${opacity.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(tick);

    setTimeout(() => {
      if (state.pondRipple && !state.reducedMotion) {
        const rect = lab.getBoundingClientRect();
        spawnRipple(rect.width * 0.68, rect.height * 0.42, true);
      }
    }, 900);

    return trigger;
  }

  function initPondRipple() {
    const fn = attachPondRipple(
      document.getElementById('ripple-lab'),
      document.getElementById('pond-ripple-canvas')
    );
    if (fn) rippleFn = fn;
  }

  /* PUBLIC API FOR APP.JS */
  window.PortfolioEffects = {
    state,
    init() {
      initGlassShutter();
      initSunsetScroll();
      initPourScroll();
      initFollowText();
      initFlashlightMode();
      initPhotoTrail();
      initPondRipple();
    },
    bindFlashlightZone,
    attachPondRipple,
    refreshPourItems,
    triggerRippleAt(clientX, clientY) {
      if (rippleFn) rippleFn(clientX, clientY);
    },
    setOption(key, value) {
      state[key] = Boolean(value);
      if (key === 'sunset') {
        document.documentElement.setAttribute('data-sunset', String(state.sunset));
      }
      if (key === 'reducedMotion') {
        document.documentElement.classList.toggle('reduced-motion', state.reducedMotion);
        if (state.reducedMotion) {
          document.querySelectorAll('.pour-item').forEach((el) => el.classList.add('is-poured'));
        }
      }
      if (key === 'photoTrail') {
        const status = document.getElementById('photo-trail-status');
        const btn = document.getElementById('toggle-photo-trail-btn');
        if (status) status.textContent = state.photoTrail ? 'ON' : 'OFF';
        if (btn) btn.setAttribute('aria-pressed', String(state.photoTrail));
      }
    }
  };
})();


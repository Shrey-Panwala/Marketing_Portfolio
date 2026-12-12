/* ==========================================================================
   PORTFOLIO APPLICATION CONTROLLER — DYNAMIC RENDERING, RADAR & CMS
   ========================================================================== */

(function () {
  const STORAGE_WORKS_KEY = 'imnu_marketing_portfolio_works_v5';
  const STORAGE_PROFILE_KEY = 'imnu_marketing_portfolio_profile_v2';
  const STORAGE_THEME_KEY = 'imnu_marketing_portfolio_theme_v1';

  const Data = window.PortfolioData;
  if (!Data) return;

  const appState = {
    profile: loadProfile(),
    works: loadWorks(),
    activeView: 'overview',
    activeAboutTab: 'overview',
    activeDimFilter: 'all',
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    activeComparisonIdx: 0,
    activeProductIdx: 0,
    activeHorizonIdx: 0,
    activeDossierId: null
  };

  /* -------------------- STORAGE HELPERS -------------------- */
  function loadWorks() {
    try {
      const raw = localStorage.getItem(STORAGE_WORKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) { /* ignore storage errors */ }
    return structuredClone(Data.works);
  }

  function saveWorks() {
    try {
      localStorage.setItem(STORAGE_WORKS_KEY, JSON.stringify(appState.works));
    } catch (_) { /* ignore */ }
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (raw) {
        return { ...Data.defaultProfile, ...JSON.parse(raw) };
      }
    } catch (_) { /* ignore */ }
    return { ...Data.defaultProfile };
  }

  function saveProfile() {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(appState.profile));
    } catch (_) { /* ignore */ }
  }

  /* -------------------- UTILITIES -------------------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = document.getElementById('toast-banner');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }

  /* -------------------- TOP DYNAMIC ABOUT ME HUB -------------------- */
  function renderAboutMeHub() {
    const hub = document.getElementById('about-me-hub');
    const am = Data.aboutMe;
    const p = appState.profile;
    if (!hub || !am) return;

    const currentTab = am.tabs.find((t) => t.id === appState.activeAboutTab) || am.tabs[0];

    let tabBodyHtml = '';
    if (currentTab.id === 'overview') {
      tabBodyHtml = `
        <h3>${escapeHtml(currentTab.title)}</h3>
        <p class="about-tab-lead">${escapeHtml(p.bio || currentTab.lead)}</p>
        <div class="about-highlight-list">
          ${currentTab.highlights.map((h) => `
            <div class="about-highlight-item">
              <span>${escapeHtml(h.label)}</span>
              <strong>${escapeHtml(h.value)}</strong>
            </div>
          `).join('')}
        </div>
      `;
    } else if (currentTab.id === 'engineering') {
      tabBodyHtml = `
        <h3>${escapeHtml(currentTab.title)}</h3>
        <p class="about-tab-lead">${escapeHtml(currentTab.lead)}</p>
        <div class="about-skill-chips">
          ${currentTab.skills.map((s) => `<span class="pillar-chip">${escapeHtml(s)}</span>`).join('')}
        </div>
        <div class="about-project-cards">
          ${currentTab.projects.map((proj) => `
            <article class="about-proj-card">
              <span class="mono-tag">${escapeHtml(proj.tag)}</span>
              <strong>${escapeHtml(proj.name)}</strong>
              <p>${escapeHtml(proj.desc)}</p>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      tabBodyHtml = `
        <h3>${escapeHtml(currentTab.title)}</h3>
        <p class="about-tab-lead">${escapeHtml(currentTab.lead)}</p>
        <div class="about-project-cards">
          ${currentTab.pillars.map((pil) => `
            <article class="about-proj-card">
              <span class="mono-tag">MARKETING EDGE</span>
              <strong>${escapeHtml(pil.title)}</strong>
              <p>${escapeHtml(pil.desc)}</p>
            </article>
          `).join('')}
        </div>
      `;
    }

    const actionLinks = [];
    if (p.github) {
      actionLinks.push(`<a class="btn-accent-sm" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">GitHub · Shrey-Panwala ↗</a>`);
    }
    if (p.linkedin) {
      actionLinks.push(`<a class="btn-glass-sm" href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>`);
    }
    if (p.email) {
      actionLinks.push(`<a class="btn-glass-sm" href="mailto:${escapeHtml(p.email)}">Email</a>`);
    }
    actionLinks.push(`<button type="button" class="btn-ghost-sm" id="about-customize-btn">Edit Bio</button>`);

    hub.innerHTML = `
      <div class="about-hub-top">
        <div>
          <span class="section-kicker">${escapeHtml(am.kicker)}</span>
          <h2 class="about-name-title">${escapeHtml(p.ownerName)} — <em>${escapeHtml(am.headline)}</em></h2>
          <div class="about-role-strip">
            ${am.roleBadges.map((b, idx) => `<span class="about-role-chip ${idx < 2 ? 'is-highlight' : ''}">${escapeHtml(b)}</span>`).join('')}
          </div>
        </div>
        <div class="about-connect-actions">
          ${actionLinks.join('')}
        </div>
      </div>

      <div class="about-hub-grid">
        <div>
          <div class="about-tabs-bar" role="tablist" aria-label="About Me Lenses">
            ${am.tabs.map((t) => `
              <button type="button" class="about-tab-btn ${t.id === currentTab.id ? 'active' : ''}" data-about-tab="${escapeHtml(t.id)}" role="tab" aria-selected="${t.id === currentTab.id}">
                ${escapeHtml(t.label)}
              </button>
            `).join('')}
          </div>
          <div class="about-tab-panel" role="tabpanel">
            ${tabBodyHtml}
          </div>
        </div>

        <aside class="capability-card">
          <div>
            <span class="mono-tag">HYBRID SKILL TELEMETRY</span>
            <h4>Code × Consumer Matrix</h4>
          </div>
          <div class="cap-meter-list">
            ${am.capabilityMeters.map((m) => `
              <div class="cap-meter-row">
                <div class="cap-meter-meta">
                  <span>${escapeHtml(m.label)}</span>
                  <strong style="font-family:var(--font-mono); font-size:0.75rem; color:var(--accent);">${m.pct}%</strong>
                </div>
                <div class="cap-meter-track">
                  <div class="cap-meter-fill" style="width:${m.pct}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="evidence-callout" style="background:rgba(255,255,255,0.06); color:rgba(255,255,255,0.86);">
            First-year IMNU MBA Marketing student combining B.Tech CSE engineering fluency with structured brand strategy.
          </div>
        </aside>
      </div>
    `;

    hub.querySelectorAll('.about-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeAboutTab = btn.dataset.aboutTab;
        renderAboutMeHub();
      });
    });

    const editBtn = document.getElementById('about-customize-btn');
    if (editBtn) {
      editBtn.addEventListener('click', openProfileModal);
    }
  }

  function openProfileModal() {
    const profileModal = document.getElementById('profile-modal');
    const profileForm = document.getElementById('profile-form');
    if (!profileModal || !profileForm) return;
    profileForm.ownerName.value = appState.profile.ownerName || '';
    profileForm.degreeBadge.value = appState.profile.degreeBadge || '';
    profileForm.heroSubtitle.value = appState.profile.heroSubtitle || '';
    profileForm.bio.value = appState.profile.bio || '';
    profileForm.email.value = appState.profile.email || '';
    profileForm.linkedin.value = appState.profile.linkedin || '';
    if (profileForm.github) profileForm.github.value = appState.profile.github || '';
    profileModal.classList.remove('hidden');
  }

  /* -------------------- PROFILE & TELEMETRY -------------------- */
  function renderProfileAndTelemetry() {
    const p = appState.profile;
    const headerName = document.getElementById('header-owner-name');
    const degreeBadge = document.getElementById('hero-degree-badge');
    const heroSub = document.getElementById('hero-subtitle');
    const footerCredit = document.getElementById('footer-credit');

    if (headerName) headerName.textContent = p.ownerName || 'Shrey Panwala';
    if (degreeBadge) degreeBadge.textContent = p.degreeBadge;
    if (heroSub) heroSub.textContent = p.heroSubtitle;
    if (footerCredit) footerCredit.textContent = `${p.ownerName} · ${p.degreeBadge}`;

    // Telemetry counts
    const totalWorks = appState.works.length;
    const uniqueBrands = new Set();
    appState.works.forEach((w) => {
      String(w.brands || '')
        .split(/vs\.|·|,|&/i)
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((b) => uniqueBrands.add(b.toLowerCase()));
    });
    const uniquePillars = new Set(appState.works.map((w) => w.category));

    const elTotal = document.getElementById('stat-total-works');
    const elBrands = document.getElementById('stat-brands-count');
    const elPillars = document.getElementById('stat-pillars-count');
    if (elTotal) elTotal.textContent = String(totalWorks).padStart(2, '0');
    if (elBrands) elBrands.textContent = String(Math.max(uniqueBrands.size, 1)).padStart(2, '0');
    if (elPillars) {
      elPillars.textContent = String(Math.max(uniquePillars.size, 1)).padStart(2, '0');
    }
  }

  /* -------------------- HERO SPOTLIGHT -------------------- */
  function renderSpotlight() {
    const featured = appState.works.find((w) => w.featured) || appState.works[0];
    if (!featured) return;

    const card = document.getElementById('hero-spotlight-card');
    const cat = document.getElementById('spotlight-category');
    const badge = document.getElementById('spotlight-badge');
    const title = document.getElementById('spotlight-title');
    const excerpt = document.getElementById('spotlight-excerpt');
    const metrics = document.getElementById('spotlight-metrics');
    const brands = document.getElementById('spotlight-brands');
    const openBtn = document.getElementById('spotlight-open-btn');

    if (cat) cat.textContent = featured.category;
    if (badge) badge.textContent = featured.isSample ? 'Sample Framework' : 'Published Entry';
    if (title) title.textContent = featured.title;
    if (excerpt) excerpt.textContent = featured.summary;
    if (brands) brands.textContent = `${featured.brands} · ${featured.concept}`;

    if (metrics) {
      metrics.innerHTML = `
        <div class="spot-metric-item">
          <span>Impact Conviction</span>
          <strong>${escapeHtml(featured.impactScore)}/100</strong>
        </div>
        <div class="spot-metric-item">
          <span>Analytics Focus</span>
          <strong style="font-size:0.86rem; line-height:1.25; color: var(--ink-on-dark);">${escapeHtml((featured.tags && featured.tags[0]) || 'Strategy')} · ${escapeHtml((featured.tags && featured.tags[1]) || 'Analytics')}</strong>
        </div>
      `;
    }

    const openFeatured = () => openDossier(featured.id);
    if (card) card.onclick = openFeatured;
    if (openBtn) {
      openBtn.onclick = (e) => {
        e.stopPropagation();
        openFeatured();
      };
    }
  }

  /* -------------------- PORTFOLIO WORKS GRID -------------------- */
  function getFilteredWorks() {
    const q = appState.searchQuery.trim().toLowerCase();
    let list = appState.works.filter((w) => {
      const matchesCat = appState.activeCategory === 'all' || w.category === appState.activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${w.title} ${w.brands} ${w.concept} ${w.summary} ${(w.tags || []).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    if (appState.sortBy === 'impact') {
      list = [...list].sort((a, b) => Number(b.impactScore) - Number(a.impactScore));
    } else if (appState.sortBy === 'newest') {
      list = [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return list;
  }

  function renderWorksGrid() {
    const grid = document.getElementById('works-grid');
    const empty = document.getElementById('works-empty-state');
    if (!grid) return;

    const list = getFilteredWorks();
    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.classList.remove('hidden');
      return;
    }

    if (empty) empty.classList.add('hidden');
    grid.classList.toggle('is-single', list.length === 1);
    grid.classList.toggle('is-two', list.length === 2);
    grid.innerHTML = list.map((w, idx) => {
      const hasTab = Boolean(w.opensComparisonTab || w.opensSoulflowerTab || w.opensFizzTab);
      const ctaLabel = w.opensSoulflowerTab
        ? 'Open Brand Analysis Tab →'
        : w.opensComparisonTab
          ? 'Open Comparison Tab →'
          : w.opensFizzTab
            ? 'Open Product Launch Tab →'
            : 'Dossier →';
      const followLabel = hasTab ? 'Open Full Case Study →' : 'Open Dossier →';
      return `
      <article class="work-card pour-item" data-pour-delay="${Math.min(idx * 70, 350)}" data-work-id="${escapeHtml(w.id)}" data-follow="${followLabel}" tabindex="0" role="button" aria-label="Read ${escapeHtml(w.title)}">
        <div>
          <div class="work-card-top">
            <span class="cat-pill">${escapeHtml(w.category)}</span>
            <span class="origin-pill is-custom">Published Study</span>
          </div>
          <div class="work-brands">${escapeHtml(w.brands)}</div>
          <h3 class="work-title">${escapeHtml(w.title)}</h3>
          <p class="work-summary">${escapeHtml(w.summary)}</p>
        </div>
        <div>
          <div class="work-score-row">
            <div class="score-meta">
              <span>Strategic Conviction</span>
              <strong>${escapeHtml(w.impactScore)}/100</strong>
            </div>
            <div class="score-track">
              <div class="score-fill" style="width:${Math.min(100, Math.max(0, Number(w.impactScore) || 0))}%"></div>
            </div>
          </div>
          <div class="work-card-foot">
            <span class="work-concept">${escapeHtml(w.concept)}</span>
            <span class="work-read-more">${ctaLabel}</span>
          </div>
        </div>
      </article>
      `;
    }).join('');

    grid.querySelectorAll('.work-card').forEach((card) => {
      const open = () => openDossier(card.dataset.workId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    if (window.PortfolioEffects) {
      window.PortfolioEffects.refreshPourItems();
    }
  }

  /* -------------------- DOSSIER MODAL -------------------- */
  function openDossier(workId) {
    const work = appState.works.find((w) => w.id === workId);
    if (!work) return;
    appState.activeDossierId = workId;

    const modal = document.getElementById('dossier-modal');
    const badges = document.getElementById('dossier-modal-badges');
    const body = document.getElementById('dossier-modal-body');
    const delBtn = document.getElementById('dossier-delete-btn');
    if (!modal || !body) return;

    if (badges) {
      badges.innerHTML = `
        <span class="cat-pill">${escapeHtml(work.category)}</span>
        <span class="origin-pill ${work.isSample ? '' : 'is-custom'}">${work.isSample ? 'Sample Framework (Editable)' : 'Published Entry'}</span>
        <span class="mono-mini">Score: ${escapeHtml(work.impactScore)}/100</span>
      `;
    }

    if (delBtn) {
      delBtn.classList.toggle('hidden', appState.works.length <= 1);
    }

    body.innerHTML = `
      <h2 id="dossier-modal-title" class="dossier-title">${escapeHtml(work.title)}</h2>
      <div class="dossier-subline">
        Brand(s): <strong>${escapeHtml(work.brands)}</strong> &nbsp;·&nbsp; Concept: <strong>${escapeHtml(work.concept)}</strong> &nbsp;·&nbsp; ${escapeHtml(work.date)}
      </div>

      <p style="font-size:1.02rem; line-height:1.65; color:var(--ink-primary); margin-bottom:1.2rem;">
        ${escapeHtml(work.summary)}
      </p>

      <div class="dossier-grid">
        <div class="dossier-block">
          <h4>What I Would Have Done / Alternative Strategy</h4>
          <p>${escapeHtml(work.alternativeMove)}</p>
        </div>
        <div class="dossier-block">
          <h4>Digital Transformation &amp; Analytics Lens</h4>
          <p>${escapeHtml(work.analyticsLens)}</p>
        </div>
      </div>

      <div class="dossier-block" style="margin-top:0.5rem;">
        <h4>Near-Future Effect &amp; Market Trajectory</h4>
        <p>${escapeHtml(work.futureImpact)}</p>
      </div>

      <div class="dossier-tags">
        ${(work.tags || []).map((t) => `<span class="pillar-chip">#${escapeHtml(t)}</span>`).join('')}
      </div>
      ${work.opensComparisonTab ? `
        <div style="margin-top:1.35rem; padding-top:1rem; border-top:1px solid var(--border-subtle); display:flex; justify-content:flex-end;">
          <button type="button" class="btn-primary" id="dossier-jump-comp-tab">Open Full Brand Comparison Tab →</button>
        </div>
      ` : ''}
      ${work.opensSoulflowerTab ? `
        <div style="margin-top:1.35rem; padding-top:1rem; border-top:1px solid var(--border-subtle); display:flex; justify-content:flex-end;">
          <button type="button" class="btn-primary" id="dossier-jump-sf-tab">Open Full Soulflower Case Study Tab →</button>
        </div>
      ` : ''}
      ${work.opensFizzTab ? `
        <div style="margin-top:1.35rem; padding-top:1rem; border-top:1px solid var(--border-subtle); display:flex; justify-content:flex-end;">
          <button type="button" class="btn-primary" id="dossier-jump-fizz-tab">Open Full Beyond the Fizz Tab →</button>
        </div>
      ` : ''}
    `;

    const jumpBtn = document.getElementById('dossier-jump-comp-tab');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        closeDossier();
        switchView('comparison');
      });
    }
    const jumpSfBtn = document.getElementById('dossier-jump-sf-tab');
    if (jumpSfBtn) {
      jumpSfBtn.addEventListener('click', () => {
        closeDossier();
        switchView('soulflower');
      });
    }
    const jumpFizzBtn = document.getElementById('dossier-jump-fizz-tab');
    if (jumpFizzBtn) {
      jumpFizzBtn.addEventListener('click', () => {
        closeDossier();
        switchView('fizz');
      });
    }

    modal.classList.remove('hidden');
  }

  function closeDossier() {
    const modal = document.getElementById('dossier-modal');
    if (modal) modal.classList.add('hidden');
    appState.activeDossierId = null;
  }

  /* -------------------- SECTION 2: BRAND COMPARISON LAB -------------------- */
  function buildRadarSvg(dimensions, scoresA, scoresB) {
    const cx = 120, cy = 112, maxR = 76;
    const n = dimensions.length;

    function polarPoint(i, val) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const r = (val / 100) * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    }

    const rings = [25, 50, 75, 100].map((level) => {
      const pts = dimensions.map((_, i) => polarPoint(i, level).map((v) => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="var(--border-subtle)" stroke-width="1" />`;
    }).join('');

    const axes = dimensions.map((dim, i) => {
      const [x, y] = polarPoint(i, 100);
      const [lx, ly] = polarPoint(i, 122);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border-subtle)" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--ink-muted)" font-size="8.5" font-family="JetBrains Mono, monospace">${escapeHtml(dim)}</text>
      `;
    }).join('');

    const ptsA = scoresA.map((s, i) => polarPoint(i, s).map((v) => v.toFixed(1)).join(',')).join(' ');
    const ptsB = scoresB.map((s, i) => polarPoint(i, s).map((v) => v.toFixed(1)).join(',')).join(' ');

    return `
      <svg viewBox="0 0 240 225" width="240" height="220" role="img" aria-label="5-Axis Brand Comparison Radar">
        ${rings}
        ${axes}
        <polygon points="${ptsB}" fill="var(--ink-primary)" fill-opacity="0.14" stroke="var(--ink-primary)" stroke-width="1.8" />
        <polygon points="${ptsA}" fill="var(--accent)" fill-opacity="0.22" stroke="var(--accent)" stroke-width="2.2" />
      </svg>
    `;
  }

  function renderComparisonLab() {
    const tabsWrap = document.getElementById('comparison-tabs');
    const cardA = document.getElementById('compare-brand-a');
    const cardB = document.getElementById('compare-brand-b');
    const radarWrap = document.getElementById('comparison-radar-wrap');
    const legendA = document.getElementById('legend-name-a');
    const legendB = document.getElementById('legend-name-b');
    const verdictEl = document.getElementById('comparison-verdict-text');
    const barsWrap = document.getElementById('comparison-bars');

    const comparisons = Data.comparisons;
    const item = comparisons[appState.activeComparisonIdx] || comparisons[0];
    if (!item) return;

    if (tabsWrap) {
      tabsWrap.innerHTML = comparisons.map((c, idx) => `
        <button type="button" class="matchup-tab ${idx === appState.activeComparisonIdx ? 'active' : ''}" data-comp-idx="${idx}" role="tab">
          ${escapeHtml(c.label)}
        </button>
      `).join('');

      tabsWrap.querySelectorAll('.matchup-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          appState.activeComparisonIdx = Number(btn.dataset.compIdx);
          renderComparisonLab();
        });
      });
    }

    function renderBrandCard(brand, sideLabel) {
      return `
        <div>
          <span class="mono-tag">${sideLabel}</span>
          <h3>${escapeHtml(brand.name)}</h3>
          <div class="brand-archetype">${escapeHtml(brand.archetype)}</div>
        </div>
        <ul class="brand-bullet-list">
          ${brand.strengths.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      `;
    }

    if (cardA) cardA.innerHTML = renderBrandCard(item.brandA, 'CHALLENGER / SIDE A');
    if (cardB) cardB.innerHTML = renderBrandCard(item.brandB, 'COUNTERPART / SIDE B');
    if (legendA) legendA.textContent = item.brandA.name;
    if (legendB) legendB.textContent = item.brandB.name;
    if (verdictEl) verdictEl.textContent = item.verdict;
    if (radarWrap) radarWrap.innerHTML = buildRadarSvg(item.dimensions, item.brandA.scores, item.brandB.scores);

    if (barsWrap) {
      barsWrap.innerHTML = item.dimensions.map((dim, i) => `
        <div class="metric-col">
          <span class="metric-col-title">${escapeHtml(dim)}</span>
          <div class="dual-bar-row">
            <div class="mini-bar-line">
              <div class="mini-bar-track"><div class="mini-bar-a" style="width:${item.brandA.scores[i]}%"></div></div>
              <span>${item.brandA.scores[i]}</span>
            </div>
            <div class="mini-bar-line">
              <div class="mini-bar-track"><div class="mini-bar-b" style="width:${item.brandB.scores[i]}%"></div></div>
              <span>${item.brandB.scores[i]}</span>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  /* -------------------- SECTION 3: SLIDING DOORS BOOK FLIP -------------------- */
  function renderDecisions() {
    const section = document.getElementById('decisions');
    const grid = document.getElementById('decisions-flip-grid');
    if (!grid || !section) return;
    if (!Array.isArray(Data.decisions) || Data.decisions.length === 0) {
      section.classList.add('hidden');
      grid.innerHTML = '';
      return;
    }
    section.classList.remove('hidden');

    grid.innerHTML = Data.decisions.map((d) => `
      <div class="flip-card pour-item" tabindex="0" role="button" aria-pressed="false" aria-label="Flip decision card for ${escapeHtml(d.brand)}" data-follow="Book Flip ↻">
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <div>
              <span class="mono-tag">${escapeHtml(d.moment)}</span>
              <h3 class="flip-title">${escapeHtml(d.brand)}</h3>
              <p class="flip-body"><strong>Actual Move:</strong> ${escapeHtml(d.actualMove)}</p>
              <p class="flip-body" style="margin-top:0.55rem;"><strong>Observed Outcome:</strong> ${escapeHtml(d.outcome)}</p>
              <div class="xray-audit-box">${escapeHtml(d.xrayAudit)}</div>
            </div>
            <div class="flip-hint">
              <span>FRONT: WHAT HAPPENED</span>
              <span>Flip for My Move ↻</span>
            </div>
          </div>

          <div class="flip-face flip-back">
            <div>
              <span class="mono-tag">MY COUNTERFACTUAL STRATEGY</span>
              <h3 class="flip-title">Alternative Decision</h3>
              <p class="flip-body">${escapeHtml(d.alternativeMove)}</p>
              <div class="verdict-box" style="margin-top:1rem; background:rgba(255,255,255,0.08);">
                <span class="verdict-label">PROJECTED STRATEGIC LIFT</span>
                <p style="color:var(--ink-on-dark);">${escapeHtml(d.expectedLift)}</p>
              </div>
            </div>
            <div class="flip-hint">
              <span>BACK: ALTERNATIVE PATH</span>
              <span>Flip Back ↺</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.flip-card').forEach((card) => {
      const toggleFlip = () => {
        const flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(flipped));
      };
      card.addEventListener('click', toggleFlip);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });
    });

    if (window.PortfolioEffects) window.PortfolioEffects.refreshPourItems();
  }

  /* -------------------- SECTION 4: CREATIVE ANALOGIES -------------------- */
  function renderAnalogies() {
    const section = document.getElementById('analogies');
    const grid = document.getElementById('analogy-cards-grid');
    if (!grid || !section) return;
    if (!Array.isArray(Data.analogies) || Data.analogies.length === 0) {
      section.classList.add('hidden');
      grid.innerHTML = '';
      return;
    }
    section.classList.remove('hidden');

    grid.innerHTML = Data.analogies.map((a) => `
      <article class="analogy-card">
        <div>
          <span class="mono-tag">${escapeHtml(a.tag)}</span>
          <h3 class="analogy-equation">${escapeHtml(a.left)} ≈ <em>${escapeHtml(a.right)}</em></h3>
        </div>
        <p class="analogy-desc">${escapeHtml(a.description)}</p>
      </article>
    `).join('');
  }

  /* -------------------- SECTION 5: POND RIPPLE & FUTURE RADAR -------------------- */
  function renderFutureRadar() {
    const section = document.getElementById('future');
    const tabsWrap = document.getElementById('product-review-tabs');
    const summaryEl = document.getElementById('product-verdict-summary');
    const nodesWrap = document.getElementById('horizon-nodes');
    const detailWrap = document.getElementById('horizon-detail');

    const reviews = Data.productReviews;
    if (!Array.isArray(reviews) || reviews.length === 0) {
      if (section) section.classList.add('hidden');
      return;
    }
    if (section) section.classList.remove('hidden');
    const product = reviews[appState.activeProductIdx] || reviews[0];
    if (!product) return;

    if (tabsWrap) {
      tabsWrap.innerHTML = reviews.map((p, idx) => `
        <button type="button" class="product-tab-btn ${idx === appState.activeProductIdx ? 'active' : ''}" data-prod-idx="${idx}">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(p.category)}</span>
        </button>
      `).join('');

      tabsWrap.querySelectorAll('.product-tab-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          appState.activeProductIdx = Number(btn.dataset.prodIdx);
          appState.activeHorizonIdx = 0;
          renderFutureRadar();
          if (window.PortfolioEffects) window.PortfolioEffects.triggerRippleAt(e.clientX, e.clientY);
        });
      });
    }

    if (summaryEl) {
      summaryEl.innerHTML = `
        <span class="mono-tag">CORE PRODUCT THESIS</span>
        <p style="margin:0.45rem 0 0;">${escapeHtml(product.verdictSummary)}</p>
      `;
    }

    const horizon = product.horizons[appState.activeHorizonIdx] || product.horizons[0];
    if (nodesWrap) {
      nodesWrap.innerHTML = product.horizons.map((h, idx) => `
        <button type="button" class="horizon-node ${idx === appState.activeHorizonIdx ? 'active' : ''}" data-hor-idx="${idx}" role="tab">
          <strong>${escapeHtml(h.step)}</strong>
          <span>${escapeHtml(h.label)}</span>
        </button>
      `).join('');

      nodesWrap.querySelectorAll('.horizon-node').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          appState.activeHorizonIdx = Number(btn.dataset.horIdx);
          renderFutureRadar();
          if (window.PortfolioEffects) window.PortfolioEffects.triggerRippleAt(e.clientX, e.clientY);
        });
      });
    }

    if (detailWrap && horizon) {
      detailWrap.innerHTML = `
        <span class="mono-tag">${escapeHtml(horizon.step)} · ${escapeHtml(horizon.label)}</span>
        <h3>${escapeHtml(horizon.title)}</h3>
        <p>${escapeHtml(horizon.summary)}</p>
        <div class="horizon-signals">
          <div class="signal-box">
            <span>CONSUMER BEHAVIOR SHIFT</span>
            <p>${escapeHtml(horizon.consumerShift)}</p>
          </div>
          <div class="signal-box">
            <span>DIGITAL &amp; ANALYTICS IMPLICATION</span>
            <p>${escapeHtml(horizon.digitalImplication)}</p>
          </div>
        </div>
      `;
    }
  }

  /* -------------------- MULTI-TAB VIEW ROUTING -------------------- */
  function switchView(viewName, scrollTargetSelector) {
    const overviewEl = document.getElementById('view-overview');
    const compEl = document.getElementById('view-comparison');
    const sfEl = document.getElementById('view-soulflower');
    const fizzEl = document.getElementById('view-fizz');
    const compBtn = document.getElementById('open-comparison-tab-btn');
    const sfBtn = document.getElementById('open-soulflower-tab-btn');
    const fizzBtn = document.getElementById('open-fizz-tab-btn');
    if (!overviewEl || !compEl || !sfEl || !fizzEl) return;

    appState.activeView = viewName;
    const isComp = viewName === 'comparison';
    const isSf = viewName === 'soulflower';
    const isFizz = viewName === 'fizz';
    const isOverview = !isComp && !isSf && !isFizz;

    overviewEl.classList.toggle('hidden', !isOverview);
    compEl.classList.toggle('hidden', !isComp);
    sfEl.classList.toggle('hidden', !isSf);
    fizzEl.classList.toggle('hidden', !isFizz);
    if (compBtn) compBtn.classList.toggle('is-active', isComp);
    if (sfBtn) sfBtn.classList.toggle('is-active', isSf);
    if (fizzBtn) fizzBtn.classList.toggle('is-active', isFizz);

    if (scrollTargetSelector && isOverview) {
      const target = document.querySelector(scrollTargetSelector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (window.PortfolioEffects) {
      window.PortfolioEffects.refreshPourItems();
    }
  }

  function buildPositioningMapSvg(points) {
    const w = 440, h = 290, pad = 42;
    const innerW = w - pad * 2;
    const innerH = h - pad * 2;

    const mapped = (points || []).map((pt) => {
      const cx = pad + (pt.x / 100) * innerW;
      const cy = pad + ((100 - pt.y) / 100) * innerH;
      let fill = 'var(--ink-secondary)';
      let r = 6.5;
      let stroke = 'var(--bg-card)';
      if (pt.role === 'brandA') { fill = 'var(--accent)'; r = 9.5; stroke = 'var(--ink-primary)'; }
      else if (pt.role === 'brandB') { fill = 'var(--ink-primary)'; r = 9.5; stroke = 'var(--accent)'; }
      else if (pt.role === 'caution') { fill = '#9A6700'; r = 6; }

      const anchor = pt.x > 68 ? 'end' : 'start';
      const dx = pt.x > 68 ? -11 : 11;
      return `
        <g>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
          <text x="${(cx + dx).toFixed(1)}" y="${(cy - 3).toFixed(1)}" text-anchor="${anchor}" fill="var(--ink-primary)" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${escapeHtml(pt.name)}</text>
          <text x="${(cx + dx).toFixed(1)}" y="${(cy + 9).toFixed(1)}" text-anchor="${anchor}" fill="var(--ink-muted)" font-size="8.2" font-family="JetBrains Mono, monospace">${escapeHtml(pt.note)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="India Natural Beauty 2x2 Positioning Map">
        <rect x="${pad}" y="${pad}" width="${innerW}" height="${innerH}" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
        <line x1="${pad + innerW / 2}" y1="${pad}" x2="${pad + innerW / 2}" y2="${pad + innerH}" stroke="var(--border-strong)" stroke-dasharray="4 4" />
        <line x1="${pad}" y1="${pad + innerH / 2}" x2="${pad + innerW}" y2="${pad + innerH / 2}" stroke="var(--border-strong)" stroke-dasharray="4 4" />
        <text x="${w / 2}" y="20" text-anchor="middle" fill="var(--accent)" font-size="9" font-weight="600" font-family="JetBrains Mono, monospace">LUXURY / HERITAGE PREMIUM (₹1,500–₹6,000+)</text>
        <text x="${w / 2}" y="${h - 12}" text-anchor="middle" fill="var(--ink-muted)" font-size="9" font-family="JetBrains Mono, monospace">MASS / ACCESSIBLE MASSTIGE (₹150–₹800)</text>
        <text x="14" y="${h / 2}" text-anchor="middle" transform="rotate(-90 14 ${h / 2})" fill="var(--ink-muted)" font-size="8.5" font-family="JetBrains Mono, monospace">CLASSIC HERITAGE</text>
        <text x="${w - 12}" y="${h / 2}" text-anchor="middle" transform="rotate(90 ${w - 12} ${h / 2})" fill="var(--ink-muted)" font-size="8.5" font-family="JetBrains Mono, monospace">MODERN / DIGITAL-FIRST</text>
        ${mapped}
      </svg>
    `;
  }

  function renderComparisonTab() {
    const study = Data.comparisonStudy;
    if (!study) return;

    const heroEl = document.getElementById('comp-study-hero');
    const ingEl = document.getElementById('comp-ingredients-section');
    const intSection = document.getElementById('comp-integrity-section');
    const intInner = document.getElementById('comp-integrity-inner');
    const mfgEl = document.getElementById('comp-manufacturing-section');
    const ctxEl = document.getElementById('comp-context-section');

    if (heroEl) {
      heroEl.innerHTML = `
        <div class="comp-hero-top">
          <div>
            <span class="mono-tag">${escapeHtml(study.kicker)}</span>
            <h1 class="comp-main-title">${escapeHtml(study.title)}: <em>Nat Habit vs. Just Herbs</em></h1>
          </div>
          <span class="origin-pill is-custom">Evidence-Verified Case Study</span>
        </div>
        <p class="comp-subtitle">${escapeHtml(study.subtitle)}</p>
        <p style="margin:0 0 1.25rem; color:var(--ink-secondary); max-width:74ch;">${escapeHtml(study.leadContext)}</p>

        <div class="comp-callout-box is-accent">
          <h3>Central Research Question</h3>
          <p>${escapeHtml(study.researchQuestion)}</p>
        </div>

        <div class="three-pillars-row">
          ${study.threePillars.map((p) => `
            <article class="pillar-eval-card">
              <span class="mono-tag">AREA ${escapeHtml(p.num)}</span>
              <strong>${escapeHtml(p.title)}</strong>
              <p>${escapeHtml(p.desc)}</p>
            </article>
          `).join('')}
        </div>
      `;
    }

    if (ingEl && study.ingredientAudit) {
      const ia = study.ingredientAudit;
      const nh = ia.natHabitSku;
      const jh = ia.justHerbsSku;
      ingEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(ia.kicker)}</span>
            <h2>${escapeHtml(ia.title)}</h2>
          </div>
          <span class="mono-mini">Live Product Pages Audited · Dec 9, 2026</span>
        </div>

        <div class="ingredient-split-grid">
          <article class="sku-audit-card">
            <div class="sku-audit-head">
              <div>
                <span class="mono-tag">${escapeHtml(nh.brand)}</span>
                <h3>${escapeHtml(nh.product)}</h3>
              </div>
              <span class="cat-pill">${escapeHtml(nh.verdictTag)}</span>
            </div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${escapeHtml(nh.intro)}</p>

            <div class="ingredient-groups-table">
              ${nh.groups.map((g) => `
                <div class="ing-row">
                  <div class="ing-group-name">${escapeHtml(g.group)}</div>
                  <div class="ing-group-items">${escapeHtml(g.items)}</div>
                </div>
              `).join('')}
            </div>

            <ul class="investigation-points">
              ${nh.highlights.map((h) => `<li>${h}</li>`).join('')}
            </ul>

            <div class="evidence-callout">
              <strong>${escapeHtml(nh.qualificationTitle)}:</strong> ${escapeHtml(nh.qualificationText)}
            </div>
          </article>

          <article class="sku-audit-card">
            <div class="sku-audit-head">
              <div>
                <span class="mono-tag">${escapeHtml(jh.brand)}</span>
                <h3>${escapeHtml(jh.product)}</h3>
              </div>
              <span class="origin-pill">${escapeHtml(jh.verdictTag)}</span>
            </div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${escapeHtml(jh.intro)}</p>

            <div class="story-vs-disclosure-list">
              ${jh.storytellingVsDisclosure.map((item) => `
                <div class="svs-box">
                  <strong>${escapeHtml(item.label)}</strong>
                  <p>${escapeHtml(item.detail)}</p>
                </div>
              `).join('')}
            </div>

            <div class="evidence-callout">${escapeHtml(jh.fairNuance)}</div>
          </article>
        </div>
      `;
    }

    if (intInner && study.integrityAudit) {
      const intA = study.integrityAudit;
      intInner.innerHTML = `
        <div class="section-head" style="margin-bottom:1.5rem;">
          <div>
            <span class="section-kicker">${escapeHtml(intA.kicker)}</span>
            <h2 class="section-title">${escapeHtml(intA.title)}</h2>
          </div>
          <div class="flashlight-control-wrap">
            <button type="button" class="btn-flashlight" id="comp-flashlight-btn" aria-pressed="false">
              <span class="bulb-icon">◉</span>
              <span>Flashlight Audit Mode: <strong id="comp-flashlight-status">OFF</strong></span>
            </button>
            <span class="control-hint">Click any evidence card to Book-Flip · Turn on Flashlight for critical audit notes</span>
          </div>
        </div>

        <div class="evidence-flip-grid">
          ${intA.evidenceCards.map((card) => `
            <div class="flip-card is-evidence-flip" tabindex="0" role="button" aria-pressed="false" aria-label="Flip evidence card: ${escapeHtml(card.frontTitle)}" data-follow="Book Flip Evidence ↻">
              <div class="flip-inner">
                <div class="flip-face flip-front">
                  <div>
                    <span class="mono-tag">${escapeHtml(card.tag)}</span>
                    <h3 class="flip-title">${escapeHtml(card.frontTitle)}</h3>
                    <p class="flip-body">${escapeHtml(card.frontSummary)}</p>
                    <div class="xray-audit-box">${escapeHtml(card.xrayNote)}</div>
                  </div>
                  <div class="flip-hint">
                    <span>FRONT: CLAIM VS. EVIDENCE</span>
                    <span>Flip for Triangulation ↻</span>
                  </div>
                </div>

                <div class="flip-face flip-back">
                  <div>
                    <span class="mono-tag">EVIDENCE TRIANGULATION</span>
                    <h3 class="flip-title">${escapeHtml(card.backTitle)}</h3>
                    <div class="evidence-mini-rows">
                      ${card.evidenceRows.map((row) => `
                        <div class="evidence-mini-row">
                          <strong>${escapeHtml(row.source)}</strong>
                          <span>${escapeHtml(row.finding)}</span>
                        </div>
                      `).join('')}
                    </div>
                    <p class="flip-body" style="margin-top:0.75rem; font-size:0.84rem;">${escapeHtml(card.backTakeaway)}</p>
                  </div>
                  <div class="flip-hint">
                    <span>BACK: ANALYTICAL VERDICT</span>
                    <span>Flip Back ↺</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      intInner.querySelectorAll('.flip-card').forEach((card) => {
        const toggleFlip = () => {
          const flipped = card.classList.toggle('is-flipped');
          card.setAttribute('aria-pressed', String(flipped));
        };
        card.addEventListener('click', toggleFlip);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
          }
        });
      });

      if (window.PortfolioEffects && window.PortfolioEffects.bindFlashlightZone) {
        window.PortfolioEffects.bindFlashlightZone(
          intSection,
          document.getElementById('comp-flashlight-btn'),
          document.getElementById('comp-flashlight-status')
        );
      }
    }

    if (mfgEl && study.manufacturingAudit && study.comparisonMatrix) {
      const mfg = study.manufacturingAudit;
      const mat = study.comparisonMatrix;
      const pv = mat.provisionalVerdict;
      mfgEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(mfg.kicker)}</span>
            <h2>${escapeHtml(mfg.title)}</h2>
          </div>
          <span class="mono-mini">Process Storytelling vs. Traceability</span>
        </div>

        <div class="mfg-compare-grid">
          ${mfg.brands.map((b) => `
            <article class="sku-audit-card">
              <div>
                <span class="mono-tag">${escapeHtml(b.badge)}</span>
                <h3 style="margin:0.25rem 0 0.5rem; font-family:var(--font-serif); font-size:1.55rem; font-weight:400;">${escapeHtml(b.name)}</h3>
                <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${escapeHtml(b.detail)}</p>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="traceability-box">
          <span class="mono-tag">WHAT VIDEO FOOTAGE ALONE DOES NOT ESTABLISH</span>
          <ul class="traceability-grid">
            ${mfg.traceabilityChecklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>

        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(mat.kicker)}</span>
            <h2>${escapeHtml(mat.title)}</h2>
          </div>
          <span class="mono-mini">8-Parameter Comparative Table</span>
        </div>

        <div class="comp-matrix-wrap">
          <div class="comp-matrix-head">
            <div>Evaluation Parameter</div>
            <div>Nat Habit</div>
            <div>Just Herbs</div>
          </div>
          ${mat.rows.map((row) => `
            <div class="comp-matrix-row">
              <div class="comp-param-cell">${escapeHtml(row.param)}</div>
              <div class="comp-brand-cell">${escapeHtml(row.natHabit)}</div>
              <div class="comp-brand-cell">${escapeHtml(row.justHerbs)}</div>
            </div>
          `).join('')}
        </div>

        <div class="verdict-ripple-panel" id="comp-verdict-ripple-panel">
          <canvas id="comp-verdict-ripple-canvas" class="pond-ripple-canvas" aria-hidden="true"></canvas>
          <div class="verdict-ripple-inner">
            <span class="mono-tag">PROVISIONAL CONCLUSION (CLICK PANEL FOR POND RIPPLE)</span>
            <h3>${escapeHtml(pv.winner)}</h3>
            <p style="margin:0; opacity:0.86; font-size:0.94rem;">${escapeHtml(pv.qualification)}</p>
            <div class="needstate-cols">
              ${pv.pillars.map((p) => `
                <div class="needstate-box">
                  <span>${escapeHtml(p.label)} · ${escapeHtml(p.winner)}</span>
                  <p>${escapeHtml(p.note)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      if (window.PortfolioEffects && window.PortfolioEffects.attachPondRipple) {
        window.PortfolioEffects.attachPondRipple(
          document.getElementById('comp-verdict-ripple-panel'),
          document.getElementById('comp-verdict-ripple-canvas')
        );
      }
    }

    if (ctxEl && study.contextFoundation) {
      const cf = study.contextFoundation;
      ctxEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(cf.kicker)}</span>
            <h2>${escapeHtml(cf.title)}</h2>
          </div>
          <span class="mono-mini">Ownership &amp; Market Context</span>
        </div>

        <div class="comp-market-strip">
          ${cf.marketStats.map((m) => `
            <div class="market-stat-card">
              <strong>${escapeHtml(m.value)}</strong>
              <span>${escapeHtml(m.label)}</span>
            </div>
          `).join('')}
        </div>

        <div class="comp-landscape-grid">
          <div class="positioning-map-card">
            <span class="mono-tag">STRATEGIC MAP · PRICE TIER VS. BRAND APPROACH</span>
            <h3>Where Both Brands Sit in India's BPC Market</h3>
            ${buildPositioningMapSvg(cf.positioningMapPoints)}
          </div>

          <div class="competitor-context-grid">
            ${cf.brands.map((b) => `
              <article class="investigation-card">
                <h3 style="font-size:1.35rem;">${escapeHtml(b.name)}</h3>
                <ul class="investigation-points">
                  ${b.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </article>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Bind Case Study Section Sub-Tab Filters
    const filterTabs = document.querySelectorAll('#comp-dimension-tabs .filter-pill');
    filterTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterTabs.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.dimFilter;
        if (ingEl) ingEl.classList.toggle('hidden', mode !== 'all' && mode !== 'ingredients');
        if (intSection) intSection.classList.toggle('hidden', mode !== 'all' && mode !== 'integrity');
        if (mfgEl) mfgEl.classList.toggle('hidden', mode !== 'all' && mode !== 'matrix');
        if (ctxEl) ctxEl.classList.toggle('hidden', mode !== 'all' && mode !== 'context');
      });
    });
  }

  /* -------------------- THEME & FX DRAWER -------------------- */
  function initThemeLab() {
    const drawer = document.getElementById('theme-lab-drawer');
    const openBtn = document.getElementById('open-theme-lab-btn');
    const closeBtn = document.getElementById('close-theme-lab-btn');
    const themeLabel = document.getElementById('active-theme-label');

    function applyTheme(themeId, labelText) {
      document.documentElement.setAttribute('data-theme', themeId);
      try { localStorage.setItem(STORAGE_THEME_KEY, themeId); } catch (_) {}
      document.querySelectorAll('.palette-option').forEach((opt) => {
        const isMatch = opt.dataset.themeChoice === themeId;
        opt.classList.toggle('active', isMatch);
        if (isMatch && themeLabel) {
          themeLabel.textContent = labelText || opt.dataset.label;
        }
      });
    }

    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
      if (savedTheme) applyTheme(savedTheme);
    } catch (_) {}

    if (openBtn && drawer) {
      openBtn.addEventListener('click', () => {
        const isHidden = drawer.classList.toggle('hidden');
        openBtn.setAttribute('aria-expanded', String(!isHidden));
      });
    }
    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => {
        drawer.classList.add('hidden');
        if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      });
    }

    document.querySelectorAll('.palette-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeChoice, btn.dataset.label);
        showToast(`Theme switched to ${btn.dataset.label}`);
      });
    });

    const toggleMap = [
      ['fx-sunset-toggle', 'sunset'],
      ['fx-follow-toggle', 'followText'],
      ['fx-trail-toggle', 'photoTrail'],
      ['fx-ripple-toggle', 'pondRipple'],
      ['fx-calm-toggle', 'reducedMotion']
    ];

    toggleMap.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el || !window.PortfolioEffects) return;
      el.checked = Boolean(window.PortfolioEffects.state[key]);
      el.addEventListener('change', () => {
        window.PortfolioEffects.setOption(key, el.checked);
      });
    });
  }

  /* -------------------- COMPOSER & PROFILE MODALS -------------------- */
  function exportDataFile() {
    const exported = {
      ...Data,
      defaultProfile: appState.profile,
      works: appState.works
    };
    const fileContent =
      `/* Exported Portfolio Data (${new Date().toISOString()}) */\n\n` +
      `window.PortfolioData = ${JSON.stringify(exported, null, 2)};\n`;

    const blob = new Blob([fileContent], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported portfolio-data.js — drop into /js/ to persist permanently!');
  }

  function initModalsAndControls() {
    // Filter pills
    document.querySelectorAll('#category-filters .filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#category-filters .filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        appState.activeCategory = pill.dataset.category;
        renderWorksGrid();
      });
    });

    const searchInput = document.getElementById('works-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        appState.searchQuery = searchInput.value;
        renderWorksGrid();
      });
    }

    const sortSelect = document.getElementById('works-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        appState.sortBy = sortSelect.value;
        renderWorksGrid();
      });
    }

    const resetFilterBtn = document.getElementById('reset-filters-btn');
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        appState.activeCategory = 'all';
        appState.searchQuery = '';
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('#category-filters .filter-pill').forEach((p, idx) => p.classList.toggle('active', idx === 0));
        renderWorksGrid();
      });
    }

    // Dossier Modal
    const dossierModal = document.getElementById('dossier-modal');
    const closeDossierBtn = document.getElementById('close-dossier-btn');
    const deleteDossierBtn = document.getElementById('dossier-delete-btn');
    if (closeDossierBtn) closeDossierBtn.addEventListener('click', closeDossier);
    if (dossierModal) {
      dossierModal.addEventListener('click', (e) => {
        if (e.target === dossierModal) closeDossier();
      });
    }
    if (deleteDossierBtn) {
      deleteDossierBtn.addEventListener('click', () => {
        if (!appState.activeDossierId || appState.works.length <= 1) return;
        appState.works = appState.works.filter((w) => w.id !== appState.activeDossierId);
        saveWorks();
        closeDossier();
        renderProfileAndTelemetry();
        renderSpotlight();
        renderWorksGrid();
        showToast('Entry removed from portfolio.');
      });
    }

    // Composer Modal
    const composerModal = document.getElementById('composer-modal');
    const composerForm = document.getElementById('composer-form');
    const openComposerBtns = ['open-composer-btn', 'hero-add-btn', 'footer-add-work-btn'];
    openComposerBtns.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn && composerModal) {
        btn.addEventListener('click', () => composerModal.classList.remove('hidden'));
      }
    });

    const closeComposerBtn = document.getElementById('close-composer-btn');
    if (closeComposerBtn && composerModal) {
      closeComposerBtn.addEventListener('click', () => composerModal.classList.add('hidden'));
    }
    if (composerModal) {
      composerModal.addEventListener('click', (e) => {
        if (e.target === composerModal) composerModal.classList.add('hidden');
      });
    }

    if (composerForm) {
      composerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(composerForm);
        const newWork = {
          id: `work-${Date.now()}`,
          isSample: false,
          featured: true,
          category: String(fd.get('category')),
          brands: String(fd.get('brands')).trim(),
          title: String(fd.get('title')).trim(),
          concept: String(fd.get('concept')).trim(),
          impactScore: Math.min(100, Math.max(1, Number(fd.get('impactScore')) || 85)),
          date: new Date().toISOString().slice(0, 10),
          summary: String(fd.get('summary')).trim(),
          alternativeMove: String(fd.get('alternativeMove')).trim(),
          analyticsLens: String(fd.get('analyticsLens')).trim(),
          futureImpact: String(fd.get('futureImpact')).trim(),
          tags: String(fd.get('tags') || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        };

        // Unfeature previous so new work takes spotlight
        appState.works.forEach((w) => { w.featured = false; });
        appState.works.unshift(newWork);
        saveWorks();
        composerForm.reset();
        composerModal.classList.add('hidden');

        renderProfileAndTelemetry();
        renderSpotlight();
        renderWorksGrid();
        showToast('New marketing work published to your portfolio!');
      });
    }

    // Export & Reset
    const exportBtns = ['export-data-btn', 'composer-export-btn'];
    exportBtns.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', exportDataFile);
    });

    const resetBtn = document.getElementById('composer-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        appState.works = structuredClone(Data.works);
        saveWorks();
        renderProfileAndTelemetry();
        renderSpotlight();
        renderWorksGrid();
        if (composerModal) composerModal.classList.add('hidden');
        showToast('Restored starter template works.');
      });
    }

    // Profile Modal
    const profileModal = document.getElementById('profile-modal');
    const profileForm = document.getElementById('profile-form');
    const openProfileBtns = ['hero-profile-btn', 'edit-profile-btn'];
    openProfileBtns.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', openProfileModal);
      }
    });

    const closeProfileBtn = document.getElementById('close-profile-btn');
    if (closeProfileBtn && profileModal) {
      closeProfileBtn.addEventListener('click', () => profileModal.classList.add('hidden'));
    }
    if (profileModal) {
      profileModal.addEventListener('click', (e) => {
        if (e.target === profileModal) profileModal.classList.add('hidden');
      });
    }
    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        appState.profile = {
          ownerName: profileForm.ownerName.value.trim() || Data.defaultProfile.ownerName,
          degreeBadge: profileForm.degreeBadge.value.trim() || Data.defaultProfile.degreeBadge,
          heroSubtitle: profileForm.heroSubtitle.value.trim() || Data.defaultProfile.heroSubtitle,
          bio: profileForm.bio.value.trim() || Data.defaultProfile.bio,
          email: profileForm.email.value.trim(),
          linkedin: profileForm.linkedin.value.trim(),
          github: profileForm.github ? profileForm.github.value.trim() : appState.profile.github
        };
        saveProfile();
        renderProfileAndTelemetry();
        renderAboutMeHub();
        profileModal.classList.add('hidden');
        showToast('Profile updated!');
      });
    }

    // Mobile Menu & Escape Close
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        const open = navLinks.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(open));
      });
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', (e) => {
          navLinks.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
          const href = link.getAttribute('href');
          if (appState.activeView !== 'overview' && href && href.startsWith('#')) {
            e.preventDefault();
            switchView('overview', href);
          }
        });
      });
    }

    // Soulflower, Comparison & Beyond the Fizz Tab Triggers
    const openCompTabBtn = document.getElementById('open-comparison-tab-btn');
    const heroCompBtn = document.getElementById('hero-open-comparison-btn');
    const labDeepBtn = document.getElementById('compare-lab-deep-btn');
    const backOverviewBtn = document.getElementById('back-to-overview-btn');
    const openSfTabBtn = document.getElementById('open-soulflower-tab-btn');
    const heroSfBtn = document.getElementById('hero-open-soulflower-btn');
    const sfBackBtn = document.getElementById('sf-back-to-overview-btn');
    const openFizzTabBtn = document.getElementById('open-fizz-tab-btn');
    const heroFizzBtn = document.getElementById('hero-open-fizz-btn');
    const fizzBackBtn = document.getElementById('fizz-back-to-overview-btn');
    const navBrandLink = document.getElementById('nav-brand-link');

    [openCompTabBtn, heroCompBtn, labDeepBtn].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', () => {
          if (navLinks) navLinks.classList.remove('is-open');
          switchView('comparison');
        });
      }
    });

    [openSfTabBtn, heroSfBtn].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', () => {
          if (navLinks) navLinks.classList.remove('is-open');
          switchView('soulflower');
        });
      }
    });

    [openFizzTabBtn, heroFizzBtn].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', () => {
          if (navLinks) navLinks.classList.remove('is-open');
          switchView('fizz');
        });
      }
    });

    [backOverviewBtn, sfBackBtn, fizzBackBtn].forEach((btn) => {
      if (btn) btn.addEventListener('click', () => switchView('overview'));
    });

    if (navBrandLink) {
      navBrandLink.addEventListener('click', (e) => {
        if (appState.activeView !== 'overview') {
          e.preventDefault();
          switchView('overview', '#hero');
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDossier();
        if (composerModal) composerModal.classList.add('hidden');
        if (profileModal) profileModal.classList.add('hidden');
        const drawer = document.getElementById('theme-lab-drawer');
        if (drawer) drawer.classList.add('hidden');
      }
    });
  }

  /* -------------------- DEDICATED SOULFLOWER BRAND ANALYSIS TAB -------------------- */
  function renderSoulflowerTab() {
    const sf = Data.soulflowerStudy;
    if (!sf) return;

    const heroEl = document.getElementById('sf-study-hero');
    const evoEl = document.getElementById('sf-evolution-section');
    const portEl = document.getElementById('sf-portfolio-section');
    const sciSection = document.getElementById('sf-science-section');
    const sciInner = document.getElementById('sf-science-inner');
    const distEl = document.getElementById('sf-distribution-section');

    if (heroEl) {
      heroEl.innerHTML = `
        <div class="comp-hero-top">
          <div>
            <span class="mono-tag">${escapeHtml(sf.kicker)}</span>
            <h1 class="comp-main-title">${escapeHtml(sf.title)}: <em>From Aromatherapy to Modern Beauty Science</em></h1>
          </div>
          <span class="origin-pill is-custom">Brand Analysis Case Study</span>
        </div>
        <p class="comp-subtitle">${escapeHtml(sf.subtitle)}</p>

        <div class="comp-rq-grid">
          <div class="comp-callout-box is-accent">
            <h3>Central Research Question</h3>
            <p>${escapeHtml(sf.centralQuestion)}</p>
          </div>
          <div class="comp-callout-box">
            <h3>Overarching Working Interpretation</h3>
            <p>${escapeHtml(sf.workingInterpretation)}</p>
          </div>
        </div>

        <div class="sf-objectives-pills">
          ${sf.researchObjectives.map((obj) => `<span class="pillar-chip">${escapeHtml(obj)}</span>`).join('')}
        </div>

        <div class="sf-kpi-strip">
          ${sf.kpis.map((k) => `
            <div class="market-stat-card">
              <strong>${escapeHtml(k.value)}</strong>
              <span>${escapeHtml(k.label)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (evoEl && sf.historyAndIdentity) {
      const hi = sf.historyAndIdentity;
      evoEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(hi.kicker)}</span>
            <h2>${escapeHtml(hi.title)}</h2>
          </div>
          <span class="mono-mini">2001 Bangkok → 2011 India → Clean Science</span>
        </div>

        <div class="evidence-callout" style="margin-bottom:1.35rem;">
          <strong>Founder Origin &amp; Personal Dimension:</strong> ${escapeHtml(hi.founderNote)}
        </div>

        <div class="sf-timeline-grid">
          ${hi.timeline.map((t) => `
            <article class="sf-timeline-node">
              <span class="mono-tag">${escapeHtml(t.year)}</span>
              <strong>${escapeHtml(t.phase)}</strong>
              <p>${escapeHtml(t.detail)}</p>
            </article>
          `).join('')}
        </div>

        <div class="sf-transition-flow">
          ${hi.transitionVisual.map((p, idx) => `
            <article class="sf-phase-card ${idx === 2 ? 'is-current' : ''}">
              <span class="mono-tag">${escapeHtml(p.stage)}</span>
              <h4>${escapeHtml(p.title)}</h4>
              <ul>
                ${p.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </article>
          `).join('')}
        </div>

        <div class="sf-identity-grid">
          <article class="sku-audit-card">
            <div>
              <span class="mono-tag">VISUAL IDENTITY &amp; COLOUR STRATEGY</span>
              <h3 style="margin:0.25rem 0 0; font-family:var(--font-serif); font-size:1.55rem; font-weight:400;">"${escapeHtml(hi.visualIdentity.tagline)}"</h3>
            </div>
            <div class="sf-swatch-list">
              ${hi.visualIdentity.colorSystem.map((c) => `
                <div class="sf-swatch-item">
                  <span class="sf-swatch-chip" style="background:${escapeHtml(c.swatch)};"></span>
                  <div>
                    <strong style="display:block; font-size:0.86rem;">${escapeHtml(c.label)}</strong>
                    <span style="font-size:0.81rem; color:var(--ink-secondary);">${escapeHtml(c.role)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </article>

          <article class="sku-audit-card">
            <div>
              <span class="mono-tag">WEBSITE &amp; DISCOVERY ARCHITECTURE</span>
              <h3 style="margin:0.25rem 0 0; font-family:var(--font-serif); font-size:1.55rem; font-weight:400;">Category + Concern-Led Shopping UX</h3>
            </div>
            <ul class="investigation-points">
              ${hi.visualIdentity.uxHighlights.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
            <div class="evidence-callout">
              Strategic Takeaway: Rather than looking like a conventional earthy essential-oil apothecary, Soulflower's vibrant category color-coding and hair/skin quizzes position it as a contemporary lifestyle beauty destination.
            </div>
          </article>
        </div>
      `;
    }

    if (portEl && sf.portfolioAndInnovation) {
      const pi = sf.portfolioAndInnovation;
      portEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(pi.kicker)}</span>
            <h2>${escapeHtml(pi.title)}</h2>
          </div>
          <span class="mono-mini">5 Business Pillars · 3 Innovation Angles</span>
        </div>

        <div class="sf-areas-grid">
          ${pi.businessAreas.map((a) => `
            <article class="sf-area-card">
              <span class="mono-tag">AREA ${escapeHtml(a.num)} · ${escapeHtml(a.stat)}</span>
              <h4>${escapeHtml(a.name)}</h4>
              <p>${escapeHtml(a.desc)}</p>
            </article>
          `).join('')}
        </div>

        <div class="sf-innovation-grid">
          ${pi.innovationPillars.map((inn) => `
            <article class="sku-audit-card">
              <div class="sku-audit-head">
                <div>
                  <span class="mono-tag">${escapeHtml(inn.type)}</span>
                  <h3 style="font-size:1.38rem;">${escapeHtml(inn.product)}</h3>
                </div>
                <span class="cat-pill">${escapeHtml(inn.price)}</span>
              </div>
              <ul class="investigation-points">
                ${inn.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>
              <div class="evidence-callout">${escapeHtml(inn.caveat)}</div>
            </article>
          `).join('')}
        </div>

        <article class="sku-audit-card">
          <div class="sku-audit-head">
            <div>
              <span class="mono-tag">EVERYDAY CATEGORY TRANSFORMATION · HANDMADE SOAPS</span>
              <h3>Turning Commodity Cleansing Into Concern-Led Micro-Treatments</h3>
            </div>
            <span class="origin-pill is-custom">8 Colour-Differentiated Variants</span>
          </div>
          <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${escapeHtml(pi.soapsShowcase.insight)}</p>
          <div class="sf-soaps-grid">
            ${pi.soapsShowcase.variants.map((s) => `
              <div class="sf-soap-card">
                <div class="sf-soap-band" style="background:${escapeHtml(s.color)};"></div>
                <div class="sf-soap-body">
                  <strong>${escapeHtml(s.name)}</strong>
                  <small>${escapeHtml(s.actives)}</small>
                  <p>${escapeHtml(s.benefit)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </article>
      `;
    }

    if (sciInner && sf.scienceAndPricing) {
      const sp = sf.scienceAndPricing;
      sciInner.innerHTML = `
        <div class="section-head" style="margin-bottom:1.5rem;">
          <div>
            <span class="section-kicker">${escapeHtml(sp.kicker)}</span>
            <h2 class="section-title">${escapeHtml(sp.title)}</h2>
          </div>
          <div class="flashlight-control-wrap">
            <button type="button" class="btn-flashlight" id="sf-flashlight-btn" aria-pressed="false">
              <span class="bulb-icon">◉</span>
              <span>Flashlight Audit Mode: <strong id="sf-flashlight-status">OFF</strong></span>
            </button>
            <span class="control-hint">Click any label audit card to Book-Flip · Turn on Flashlight for clinical &amp; preservative caveats</span>
          </div>
        </div>

        <div class="evidence-flip-grid">
          ${sp.flagshipAudits.map((item) => `
            <div class="flip-card is-evidence-flip" tabindex="0" role="button" aria-pressed="false" aria-label="Flip audit card for ${escapeHtml(item.product)}" data-follow="Book Flip Label ↻">
              <div class="flip-inner">
                <div class="flip-face flip-front">
                  <div>
                    <span class="mono-tag">${escapeHtml(item.tag)}</span>
                    <h3 class="flip-title">${escapeHtml(item.product)}</h3>
                    <p class="flip-body">${escapeHtml(item.frontClaim)}</p>
                    <div class="xray-audit-box">${escapeHtml(item.xrayAudit)}</div>
                  </div>
                  <div class="flip-hint">
                    <span>FRONT: PRODUCT CLAIM</span>
                    <span>Flip for Label %s ↻</span>
                  </div>
                </div>

                <div class="flip-face flip-back">
                  <div>
                    <span class="mono-tag">PHOTOGRAPHED &amp; DISCLOSED FORMULA</span>
                    <h3 class="flip-title">${escapeHtml(item.product)}</h3>
                    <div class="evidence-mini-rows">
                      ${item.ingredients.map((ing) => `
                        <div class="evidence-mini-row"><span>${escapeHtml(ing)}</span></div>
                      `).join('')}
                    </div>
                  </div>
                  <div class="flip-hint">
                    <span>BACK: FORMULA AUDIT</span>
                    <span>Flip Back ↺</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="sf-pricing-wrap">
          <div class="sku-audit-head" style="margin-bottom:0.9rem;">
            <div>
              <span class="mono-tag">TIERED PRICING ARCHITECTURE (WEBSITE SNAPSHOTS)</span>
              <h3>Accessible Entry → Mid-Premium Actives → Specialist Aromatherapy</h3>
            </div>
            <span class="mono-mini">30–40% Promotional Frequency Observed</span>
          </div>

          <div class="sf-price-row is-head">
            <div>Product</div>
            <div>Listed MRP</div>
            <div>Displayed Offer</div>
            <div>Tier Role</div>
          </div>
          ${sp.pricingTiers.map((row) => `
            <div class="sf-price-row">
              <div><strong>${escapeHtml(row.product)}</strong></div>
              <div>${escapeHtml(row.mrp)}</div>
              <div style="color:var(--accent); font-weight:600;">${escapeHtml(row.offer)}</div>
              <div><span class="origin-pill">${escapeHtml(row.tier)}</span></div>
            </div>
          `).join('')}

          <div class="evidence-callout" style="margin-top:1rem;">
            ${escapeHtml(sp.pricingTension)}
          </div>
        </div>
      `;

      sciInner.querySelectorAll('.flip-card').forEach((card) => {
        const toggleFlip = () => {
          const flipped = card.classList.toggle('is-flipped');
          card.setAttribute('aria-pressed', String(flipped));
        };
        card.addEventListener('click', toggleFlip);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
          }
        });
      });

      if (window.PortfolioEffects && window.PortfolioEffects.bindFlashlightZone) {
        window.PortfolioEffects.bindFlashlightZone(
          sciSection,
          document.getElementById('sf-flashlight-btn'),
          document.getElementById('sf-flashlight-status')
        );
      }
    }

    if (distEl && sf.distributionAndPositioning) {
      const dp = sf.distributionAndPositioning;
      const maxSkus = Math.max(...dp.qcommerceListings.map((q) => q.skus), 1);
      distEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(dp.kicker)}</span>
            <h2>${escapeHtml(dp.title)}</h2>
          </div>
          <span class="mono-mini">Omnichannel + Exports + 4 Brand Pillars</span>
        </div>

        <div class="sf-areas-grid" style="margin-bottom:1.5rem;">
          ${dp.targetGroups.map((g, i) => `
            <article class="sf-area-card">
              <span class="mono-tag">SEGMENT 0${i + 1}</span>
              <h4>${escapeHtml(g.name)}</h4>
              <p>${escapeHtml(g.desc)}</p>
            </article>
          `).join('')}
        </div>

        <div class="sf-qcomm-grid">
          <article class="sku-audit-card">
            <div>
              <span class="mono-tag">QUICK-COMMERCE SNAPSHOT (DEC 9, 2026)</span>
              <h3 style="margin:0.25rem 0 0.9rem; font-family:var(--font-serif); font-size:1.5rem; font-weight:400;">SKU Presence Across Instant-Delivery Apps</h3>
            </div>
            <div>
              ${dp.qcommerceListings.map((q) => `
                <div class="sf-bar-row">
                  <span>${escapeHtml(q.platform)}</span>
                  <div class="sf-bar-track"><div class="sf-bar-fill" style="width:${Math.round((q.skus / maxSkus) * 100)}%"></div></div>
                  <strong style="font-family:var(--font-mono); font-size:0.78rem;">${q.skus} SKUs</strong>
                </div>
              `).join('')}
            </div>
            <p style="margin:0.3rem 0 0; font-size:0.8rem; color:var(--ink-muted);">${escapeHtml(dp.qcommerceNote)}</p>
          </article>

          <article class="sku-audit-card">
            <div>
              <span class="mono-tag">AMAZON GLOBAL SELLING (2016 → PRESENT)</span>
              <h3 style="margin:0.25rem 0 0.75rem; font-family:var(--font-serif); font-size:1.5rem; font-weight:400;">Exporting Indian Aromatherapy Without Overseas Physical Stores</h3>
            </div>
            <ul class="investigation-points">
              ${dp.globalSelling.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}
            </ul>
            <div class="evidence-callout">
              Strategic Insight: Essential oils and aromatherapy carry natural cross-border wellness appeal—letting Amazon Global Selling act as a capital-light international growth engine.
            </div>
          </article>
        </div>

        <div class="sf-pillars-4">
          ${dp.brandPillars.map((p) => `
            <article class="pillar-eval-card">
              <span class="mono-tag">PILLAR ${escapeHtml(p.num)}</span>
              <strong>${escapeHtml(p.title)}</strong>
              <p>${escapeHtml(p.desc)}</p>
            </article>
          `).join('')}
        </div>

        <div class="comp-matrix-wrap" style="margin-bottom:1.6rem;">
          <div class="sf-trans-row is-head">
            <div>Strategic Layer</div>
            <div>Earlier Brand Promise</div>
            <div>Expanded Promise</div>
            <div>Current Opportunity</div>
          </div>
          ${dp.transformationMatrix.map((r) => `
            <div class="sf-trans-row">
              <div style="font-family:var(--font-mono); font-size:0.76rem; font-weight:600; color:var(--accent);">${escapeHtml(r.dim)}</div>
              <div>${escapeHtml(r.earlier)}</div>
              <div>${escapeHtml(r.expanded)}</div>
              <div><strong>${escapeHtml(r.current)}</strong></div>
            </div>
          `).join('')}
        </div>

        <div class="verdict-ripple-panel" id="sf-verdict-ripple-panel">
          <canvas id="sf-verdict-ripple-canvas" class="pond-ripple-canvas" aria-hidden="true"></canvas>
          <div class="verdict-ripple-inner">
            <span class="mono-tag">INDEPENDENT STRATEGIC CONCLUSION (CLICK FOR POND RIPPLE)</span>
            <h3>Botanical Continuity + Formulation Science = Multi-Occasion Brand Moat</h3>
            <p style="margin:0; opacity:0.88; font-size:0.95rem;">
              Soulflower's biggest strength is evolution without erasure: essential oils and handmade soaps keep its heritage recognizable, while Redensyl, PDRN, roll-ons, and 3-step hair routines unlock higher-value beauty problem-solving. Sustaining trust next depends on aligning 'preservative-free' ESG copy with disclosed preservative percentages and balancing promotional frequency with mid-premium brand equity.
            </p>
          </div>
        </div>
      `;

      if (window.PortfolioEffects && window.PortfolioEffects.attachPondRipple) {
        window.PortfolioEffects.attachPondRipple(
          document.getElementById('sf-verdict-ripple-panel'),
          document.getElementById('sf-verdict-ripple-canvas')
        );
      }
    }

    // Bind Soulflower Section Sub-Tab Filters
    const sfTabs = document.querySelectorAll('#sf-section-tabs .filter-pill');
    sfTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        sfTabs.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.sfFilter;
        if (evoEl) evoEl.classList.toggle('hidden', mode !== 'all' && mode !== 'evolution');
        if (portEl) portEl.classList.toggle('hidden', mode !== 'all' && mode !== 'portfolio');
        if (sciSection) sciSection.classList.toggle('hidden', mode !== 'all' && mode !== 'science');
        if (distEl) distEl.classList.toggle('hidden', mode !== 'all' && mode !== 'distribution');
      });
    });
  }

  /* -------------------- DEDICATED BEYOND THE FIZZ TAB (COCA-COLA) -------------------- */
  function renderFizzTab() {
    const fz = Data.beyondFizzStudy;
    if (!fz) return;

    const heroEl = document.getElementById('fizz-study-hero');
    const gsEl = document.getElementById('fizz-goldspot-section');
    const zzEl = document.getElementById('fizz-zerozero-section');
    const canSection = document.getElementById('fizz-cannibalisation-section');
    const canInner = document.getElementById('fizz-cannibalisation-inner');
    const futEl = document.getElementById('fizz-future-section');

    if (heroEl) {
      heroEl.innerHTML = `
        <div class="comp-hero-top">
          <div>
            <span class="mono-tag">${escapeHtml(fz.kicker)}</span>
            <h1 class="comp-main-title">${escapeHtml(fz.title)}: <em>Gold Spot Revival &amp; Zero Zero Launch</em></h1>
          </div>
          <span class="origin-pill is-custom">Product &amp; Portfolio Strategy</span>
        </div>
        <p class="comp-subtitle">${escapeHtml(fz.subtitle)}</p>
        <p style="margin:0 0 1.25rem; color:var(--ink-secondary); max-width:74ch;">${escapeHtml(fz.intro)}</p>

        <div class="comp-rq-grid">
          ${fz.contrastingStrategies.map((s, idx) => `
            <div class="comp-callout-box ${idx === 0 ? 'is-accent' : ''}">
              <h3>${escapeHtml(s.label)}</h3>
              <strong style="display:block; font-family:var(--font-serif); font-size:1.3rem; font-weight:400; margin-bottom:0.35rem;">${escapeHtml(s.title)}</strong>
              <p>${escapeHtml(s.desc)}</p>
            </div>
          `).join('')}
        </div>

        <div class="fizz-kpi-strip">
          ${fz.kpis.map((k) => `
            <div class="market-stat-card">
              <strong>${escapeHtml(k.value)}</strong>
              <span>${escapeHtml(k.label)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (gsEl && fz.goldSpot) {
      const gs = fz.goldSpot;
      const sc = gs.sugarComparison;
      const gsPct = Math.round((sc.goldSpotGrams / sc.fantaGrams) * 100);
      gsEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(gs.kicker)}</span>
            <h2>${escapeHtml(gs.title)}</h2>
          </div>
          <span class="mono-mini">1952 → 2000 → Nov 25, 2026</span>
        </div>

        <div class="sf-timeline-grid">
          ${gs.timeline.map((t) => `
            <article class="sf-timeline-node">
              <span class="mono-tag">${escapeHtml(t.year)}</span>
              <strong>${escapeHtml(t.phase)}</strong>
              <p>${escapeHtml(t.detail)}</p>
            </article>
          `).join('')}
        </div>

        <div class="sugar-compare-card">
          <div class="sku-audit-head">
            <div>
              <span class="mono-tag">NUTRITIONAL DIFFERENTIATION · SUGAR PER 100 ML</span>
              <h3>Low-Sugar Gold Spot vs. Regular Fanta Orange</h3>
            </div>
            <span class="cat-pill">${escapeHtml(sc.reductionText)}</span>
          </div>

          <div class="sugar-bars-stack">
            <div class="sugar-bar-row">
              <strong>Gold Spot (2026 Can)</strong>
              <div class="sugar-bar-track"><div class="sugar-bar-fill" style="width:${gsPct}%"></div></div>
              <span style="font-family:var(--font-mono); font-weight:700; color:var(--accent);">~${sc.goldSpotGrams}g / 100ml</span>
            </div>
            <div class="sugar-bar-row">
              <strong>Regular Fanta Orange</strong>
              <div class="sugar-bar-track"><div class="sugar-bar-fill is-fanta" style="width:100%"></div></div>
              <span style="font-family:var(--font-mono); font-weight:700;">${sc.fantaGrams}g / 100ml</span>
            </div>
          </div>

          <div class="evidence-callout">${escapeHtml(sc.nuance)}</div>
        </div>

        <div class="sf-innovation-grid" style="margin-bottom:1.25rem;">
          ${gs.drivers.map((d) => `
            <article class="pillar-eval-card">
              <span class="mono-tag">REVIVAL DRIVER</span>
              <strong>${escapeHtml(d.title)}</strong>
              <p>${escapeHtml(d.desc)}</p>
            </article>
          `).join('')}
        </div>

        <div class="sf-pillars-4">
          ${gs.teaserPrinciples.map((tp) => `
            <article class="pillar-eval-card">
              <span class="mono-tag">CAMPAIGN PRINCIPLE</span>
              <strong>${escapeHtml(tp.label)}</strong>
              <p>${escapeHtml(tp.desc)}</p>
            </article>
          `).join('')}
        </div>
      `;
    }

    if (zzEl && fz.zeroZero) {
      const zz = fz.zeroZero;
      zzEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(zz.kicker)}</span>
            <h2>${escapeHtml(zz.title)}</h2>
          </div>
          <span class="mono-mini">3-Day '0000' DOOH → Worldmark Gurugram</span>
        </div>

        <div class="comp-qa-grid" style="grid-template-columns:repeat(2, minmax(0, 1fr)); margin-bottom:1.35rem;">
          ${zz.productFacts.map((f) => `
            <article class="comp-qa-card">
              <span class="mono-tag">${escapeHtml(f.label)}</span>
              <p style="margin-top:0.4rem;">${escapeHtml(f.value)}</p>
            </article>
          `).join('')}
        </div>

        <div class="sf-innovation-grid">
          ${zz.campaignSequence.map((c) => `
            <article class="sku-audit-card">
              <div>
                <span class="mono-tag">${escapeHtml(c.step)}</span>
                <h3 style="margin:0.25rem 0 0.5rem; font-family:var(--font-serif); font-size:1.45rem; font-weight:400;">${escapeHtml(c.title)}</h3>
                <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">${escapeHtml(c.detail)}</p>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="evidence-callout">${escapeHtml(zz.valueChallenge)}</div>
      `;
    }

    if (canInner && fz.cannibalisationAndChannels) {
      const cc = fz.cannibalisationAndChannels;
      canInner.innerHTML = `
        <div class="section-head" style="margin-bottom:1.35rem;">
          <div>
            <span class="section-kicker">${escapeHtml(cc.kicker)}</span>
            <h2 class="section-title">${escapeHtml(cc.title)}</h2>
          </div>
          <div class="flashlight-control-wrap">
            <button type="button" class="btn-flashlight" id="fizz-flashlight-btn" aria-pressed="false">
              <span class="bulb-icon">◉</span>
              <span>Flashlight Audit Mode: <strong id="fizz-flashlight-status">OFF</strong></span>
            </button>
            <span class="control-hint">Click any card to Book-Flip · Turn on Flashlight for cannibalisation reality checks</span>
          </div>
        </div>

        <div class="mfg-compare-grid" style="margin-bottom:1.1rem;">
          ${cc.qcommStrategy.map((q) => `
            <article class="sku-audit-card">
              <div>
                <span class="mono-tag">QUICK-COMMERCE LAUNCH</span>
                <h3 style="margin:0.25rem 0 0.45rem; font-family:var(--font-serif); font-size:1.45rem; font-weight:400;">${escapeHtml(q.brand)}</h3>
                <p style="margin:0 0 0.45rem; font-size:0.88rem;"><strong>Channels:</strong> ${escapeHtml(q.channels)}</p>
                <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">${escapeHtml(q.note)}</p>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="evidence-callout" style="margin-bottom:1.5rem;">${escapeHtml(cc.qcommCaveat)}</div>

        <div class="evidence-flip-grid">
          ${cc.auditCards.map((card) => `
            <div class="flip-card is-evidence-flip" tabindex="0" role="button" aria-pressed="false" aria-label="Flip debate card: ${escapeHtml(card.frontTitle)}" data-follow="Book Flip Analysis ↻">
              <div class="flip-inner">
                <div class="flip-face flip-front">
                  <div>
                    <span class="mono-tag">${escapeHtml(card.tag)}</span>
                    <h3 class="flip-title">${escapeHtml(card.frontTitle)}</h3>
                    <p class="flip-body">${escapeHtml(card.frontSummary)}</p>
                    <div class="xray-audit-box">${escapeHtml(card.xrayNote)}</div>
                  </div>
                  <div class="flip-hint">
                    <span>FRONT: STRATEGIC QUESTION</span>
                    <span>Flip for Evidence ↻</span>
                  </div>
                </div>

                <div class="flip-face flip-back">
                  <div>
                    <span class="mono-tag">PORTFOLIO RISK ASSESSMENT</span>
                    <h3 class="flip-title">${escapeHtml(card.backTitle)}</h3>
                    <div class="evidence-mini-rows">
                      ${card.points.map((pt) => `<div class="evidence-mini-row"><span>${escapeHtml(pt)}</span></div>`).join('')}
                    </div>
                  </div>
                  <div class="flip-hint">
                    <span>BACK: ANALYTICAL TAKEAWAY</span>
                    <span>Flip Back ↺</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      canInner.querySelectorAll('.flip-card').forEach((card) => {
        const toggleFlip = () => {
          const flipped = card.classList.toggle('is-flipped');
          card.setAttribute('aria-pressed', String(flipped));
        };
        card.addEventListener('click', toggleFlip);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
          }
        });
      });

      if (window.PortfolioEffects && window.PortfolioEffects.bindFlashlightZone) {
        window.PortfolioEffects.bindFlashlightZone(
          canSection,
          document.getElementById('fizz-flashlight-btn'),
          document.getElementById('fizz-flashlight-status')
        );
      }
    }

    if (futEl && fz.futureAndReferences) {
      const fr = fz.futureAndReferences;
      futEl.innerHTML = `
        <div class="comp-dim-header">
          <div>
            <span class="section-kicker">${escapeHtml(fr.kicker)}</span>
            <h2>${escapeHtml(fr.title)}</h2>
          </div>
          <span class="mono-mini">Scenarios · KPIs · 12 Verified Citations</span>
        </div>

        <div class="fizz-scenario-grid">
          ${fr.scenarios.map((s) => `
            <article class="fizz-scenario-card">
              <span class="mono-tag">SCENARIO OUTLOOK</span>
              <h3 style="margin:0; font-family:var(--font-serif); font-size:1.55rem; font-weight:400;">${escapeHtml(s.product)}</h3>
              <div class="fizz-outcome-pair">
                <div class="fizz-outcome-box is-pos">
                  <span>Positive Outcome</span>
                  <p>${escapeHtml(s.positive)}</p>
                </div>
                <div class="fizz-outcome-box">
                  <span>Main Risk</span>
                  <p>${escapeHtml(s.risk)}</p>
                </div>
              </div>
              <div>
                <span class="mono-tag">WHAT COCA-COLA SHOULD MONITOR</span>
                <ul class="investigation-points" style="margin-top:0.45rem;">
                  ${s.monitor.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
                </ul>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="verdict-ripple-panel" id="fizz-verdict-ripple-panel">
          <canvas id="fizz-verdict-ripple-canvas" class="pond-ripple-canvas" aria-hidden="true"></canvas>
          <div class="verdict-ripple-inner">
            <span class="mono-tag">MARKETING CONCLUSION (CLICK FOR POND RIPPLE)</span>
            <h3>${escapeHtml(fr.conclusionHeadline)}</h3>
            <p style="margin:0; opacity:0.88; font-size:0.95rem;">${escapeHtml(fr.conclusionText)}</p>
          </div>
        </div>

        <div class="fizz-refs-card">
          <span class="mono-tag">RESEARCH REFERENCES (${fr.references.length} SOURCES)</span>
          <div class="fizz-refs-grid">
            ${fr.references.map((r, i) => `
              <a class="fizz-ref-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
                <span><strong>${String(i + 1).padStart(2, '0')}.</strong> ${escapeHtml(r.title)}</span>
                <span>↗</span>
              </a>
            `).join('')}
          </div>
        </div>
      `;

      if (window.PortfolioEffects && window.PortfolioEffects.attachPondRipple) {
        window.PortfolioEffects.attachPondRipple(
          document.getElementById('fizz-verdict-ripple-panel'),
          document.getElementById('fizz-verdict-ripple-canvas')
        );
      }
    }

    // Bind Beyond the Fizz Section Sub-Tab Filters
    const fzTabs = document.querySelectorAll('#fizz-section-tabs .filter-pill');
    fzTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        fzTabs.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.fizzFilter;
        if (gsEl) gsEl.classList.toggle('hidden', mode !== 'all' && mode !== 'goldspot');
        if (zzEl) zzEl.classList.toggle('hidden', mode !== 'all' && mode !== 'zerozero');
        if (canSection) canSection.classList.toggle('hidden', mode !== 'all' && mode !== 'cannibalisation');
        if (futEl) futEl.classList.toggle('hidden', mode !== 'all' && mode !== 'future');
      });
    });
  }

  /* -------------------- BOOTSTRAP -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderProfileAndTelemetry();
    renderAboutMeHub();
    renderSpotlight();
    renderWorksGrid();
    renderComparisonLab();
    renderComparisonTab();
    renderSoulflowerTab();
    renderFizzTab();
    renderDecisions();
    renderAnalogies();
    renderFutureRadar();
    initThemeLab();
    initModalsAndControls();
    if (window.PortfolioEffects) {
      window.PortfolioEffects.init();
    }
  });
})();


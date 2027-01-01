/* ==========================================================================
   Praveen Chowdary Simhadri — Portfolio Interactivity
   - Botanical Editorial (Light) / Espresso Archive (Dark) toggle
   - Avatar & Hero portrait smooth crossfade
   - Live GitHub & LeetCode stats auto-sync (with verified offline fallback)
   - Equal 3x2 Projects grid + clean modal detail viewer (Prev/Next + Esc)
   - Scroll progress, active nav indicator, animated counters, FLIP-style
     filter transitions, subtle card spotlight, & refined custom cursor
   ========================================================================== */

(() => {
  const data = window.PORTFOLIO_DATA;
  const html = document.documentElement;
  const STORAGE_THEME = "pcs_portfolio_mode";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SUN_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;
  const MOON_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  const savedTheme = localStorage.getItem(STORAGE_THEME);
  const state = {
    theme: savedTheme === "botanical" ? "botanical" : "espresso",
    filter: "all",
    activeProjectId: null,
    activeShotIdx: 0,
    activeMediaTab: "shots",
    lightboxOpen: false,
    githubLive: false,
    leetcodeLive: false
  };

  const el = (id) => document.getElementById(id);

  function showToast(msg) {
    const toast = el("toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2000);
  }

  function animateNumber(node, target, decimals = 0, duration = 680) {
    if (!node) return;
    if (reducedMotion) {
      node.textContent = decimals ? Number(target).toFixed(decimals) : String(Math.round(target));
      return;
    }
    const startVal = parseFloat(node.textContent) || 0;
    const endVal = Number(target);
    if (!Number.isFinite(endVal)) {
      node.textContent = target;
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = startVal + (endVal - startVal) * eased;
      node.textContent = decimals ? val.toFixed(decimals) : String(Math.round(val));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Light / Dark Theme Toggle ---------- */
  function applyTheme(themeId, announce = false) {
    const isDark = themeId === "espresso";
    state.theme = isDark ? "espresso" : "botanical";
    html.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_THEME, state.theme);

    const themeObj = data.themes.find((t) => t.id === state.theme);
    el("themeToggleIcon").innerHTML = isDark ? SUN_ICON : MOON_ICON;
    el("themeToggleLabel").textContent = isDark ? "Light" : "Dark";
    const colTheme = el("colophonTheme");
    if (colTheme) colTheme.textContent = themeObj.name;

    if (announce) showToast(`${themeObj.name} (${isDark ? "Dark" : "Light"})`);
  }

  function toggleTheme() {
    applyTheme(state.theme === "botanical" ? "espresso" : "botanical", true);
  }

  /* ---------- Hero ---------- */
  function renderHero(animate = false) {
    const p = data.profile;
    const lc = data.leetcode;
    const gh = data.github;
    el("heroEyebrow").textContent = p.eyebrow;
    el("heroTagline").textContent = p.tagline;
    el("heroBio").textContent = p.bio;

    const metrics = [
      {
        id: "mLeetcode",
        value: lc.solved,
        decimals: 0,
        label: "LeetCode Solved",
        live: state.leetcodeLive,
        note: `${lc.easy.solved}E · ${lc.medium.solved}M · ${lc.hard.solved}H`
      },
      {
        id: "mGithub",
        value: gh.publicRepos,
        decimals: 0,
        label: "GitHub Repos",
        live: state.githubLive,
        note: `${gh.contributions} contributions · 1 yr`
      },
      {
        id: "mProjects",
        value: data.projects.length,
        decimals: 0,
        label: "Projects",
        live: false,
        note: "Backend, AI, Android"
      },
      {
        id: "mCgpa",
        value: parseFloat(p.cgpa),
        decimals: 2,
        label: "B.Tech CGPA",
        live: false,
        note: p.cgpaNote
      }
    ];

    el("heroMetrics").innerHTML = metrics
      .map(
        (m) => `
      <div class="metric-item">
        <div class="metric-value" id="${m.id}">${animate ? "0" : m.decimals ? m.value.toFixed(m.decimals) : m.value}</div>
        <div class="metric-label">
          <span>${m.label}</span>
          ${m.live ? `<span class="live-pip" title="Synced live"></span>` : ""}
        </div>
        <div class="metric-note">${m.note}</div>
      </div>`
      )
      .join("");

    if (animate) {
      metrics.forEach((m) => animateNumber(el(m.id), m.value, m.decimals, 850));
    }

    el("heroLinks").innerHTML = `
      <a class="mini-link" href="${p.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      <a class="mini-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a class="mini-link" href="${p.leetcode}" target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
      <a class="mini-link" href="${p.codeforces}" target="_blank" rel="noopener noreferrer">Codeforces ↗</a>
    `;
  }

  /* ---------- About Me ---------- */
  function renderAbout() {
    el("aboutParagraphs").innerHTML = data.about.paragraphs
      .map((para) => `<p>${para}</p>`)
      .join("");

    el("aboutFacts").innerHTML = data.about.facts
      .map(
        (f) => `
      <div>
        <dt>${f.key}</dt>
        <dd>${f.value}</dd>
      </div>`
      )
      .join("");
  }

  /* ---------- Dedicated Experience Section ---------- */
  function renderExperience() {
    el("experienceList").innerHTML = data.experience
      .map(
        (ex) => `
      <article class="exp-card">
        <div class="exp-head">
          <h3 class="exp-role">${ex.role}</h3>
          <span class="ledger-period">${ex.period}</span>
        </div>
        <div class="exp-org">${ex.org}</div>
        <ul class="exp-points">
          ${ex.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
        <div class="tag-row" style="margin-bottom:0;">
          ${ex.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  /* ---------- Equal-Size Projects Grid + Smooth Filter ---------- */
  function getFilteredProjects() {
    return data.projects.filter((p) =>
      state.filter === "all" ? true : p.category === state.filter
    );
  }

  function renderProjects() {
    const list = getFilteredProjects();
    el("projectsGrid").innerHTML = list
      .map((p, idx) => {
        const visibleTags = p.tech.slice(0, 3);
        const extraTagCount = p.tech.length > 3 ? p.tech.length - 3 : 0;

        return `
        <article class="project-card" style="--i:${idx}" data-open-modal="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
          <div class="project-card-top">
            <span class="project-index">${p.index}</span>
            <span class="project-badge-row">
              ${p.demoUrl ? `<span class="shot-pill">Demo</span>` : ""}
              ${p.screenshots?.length ? `<span class="shot-pill">${p.screenshots.length} UI shots</span>` : ""}
              <span class="project-cat-badge">${p.categoryLabel}</span>
            </span>
          </div>

          <h3 class="project-title">${p.title}</h3>
          <div class="project-subtitle">${p.subtitle}</div>
          <p class="project-summary">${p.summary}</p>

          <div class="tag-row">
            ${visibleTags.map((t) => `<span class="tag">${t}</span>`).join("")}
            ${extraTagCount ? `<span class="tag">+${extraTagCount}</span>` : ""}
          </div>

          <div class="project-card-foot">
            <span class="read-more-link">Read more <span aria-hidden="true">→</span></span>
            <div class="card-action-links">
              ${p.liveUrl ? `<a class="mini-link" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal>Live ↗</a>` : ""}
              ${p.demoUrl ? `<button type="button" class="mini-link" data-open-demo="${p.id}" data-stop-modal>Watch Demo</button>` : ""}
              ${p.repoUrl ? `<a class="mini-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal>GitHub ↗</a>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");

    // Bind modal open + cursor spotlight inside cards
    el("projectsGrid").querySelectorAll(".project-card").forEach((card) => {
      const id = card.getAttribute("data-open-modal");
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-modal]")) return;
        openModal(id);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(id);
        }
      });
    });

    el("projectsGrid").querySelectorAll("[data-open-demo]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.getAttribute("data-open-demo"), "demo");
      });
    });
  }

  function setupFilters() {
    el("projectFilters").querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextFilter = btn.getAttribute("data-filter");
        if (nextFilter === state.filter) return;
        state.filter = nextFilter;

        el("projectFilters").querySelectorAll(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        const grid = el("projectsGrid");
        if (reducedMotion) {
          renderProjects();
          return;
        }
        grid.classList.add("is-filtering");
        setTimeout(() => {
          renderProjects();
          grid.classList.remove("is-filtering");
        }, 170);
      });
    });
  }

  /* ---------- Editorial Project Modal + Screenshot Gallery ---------- */
  const modal = el("projectModal");
  const modalBackdrop = el("modalBackdrop");
  const modalGallery = el("modalGallery");
  const lightbox = el("lightbox");
  const lightboxImg = el("lightboxImg");
  const lightboxCaption = el("lightboxCaption");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    state.lightboxOpen = true;
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    state.lightboxOpen = false;
  }

  el("closeLightboxBtn").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function renderModalGallery(project) {
    const shots = project.screenshots || [];
    const tabs = [];
    if (shots.length) tabs.push({ id: "shots", label: `Screenshots (${shots.length})` });
    if (project.demoUrl) tabs.push({ id: "demo", label: "Demo Video" });
    if (project.playbookUrl) tabs.push({ id: "playbook", label: "Playbook" });

    if (!tabs.length) {
      modalGallery.hidden = true;
      modalGallery.innerHTML = "";
      return;
    }

    if (!tabs.some((t) => t.id === state.activeMediaTab)) {
      state.activeMediaTab = tabs[0].id;
    }

    modalGallery.hidden = false;

    const tabsHtml = tabs.length > 1
      ? `<div class="media-tabs" role="tablist" aria-label="Project media">
          ${tabs.map((t) => `<button type="button" class="media-tab ${t.id === state.activeMediaTab ? "is-active" : ""}" data-media-tab="${t.id}" role="tab" aria-selected="${t.id === state.activeMediaTab}">${t.label}</button>`).join("")}
        </div>`
      : "";

    let bodyHtml = "";
    if (state.activeMediaTab === "demo" && project.demoUrl) {
      bodyHtml = `
        <div class="embed-frame-wrap">
          <iframe src="${project.demoUrl}" title="${project.title} demo video" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="gallery-bar">
          <span>Inline demo video</span>
          <a class="embed-fallback-link" href="${project.demoUrl.replace("/preview", "/view")}" target="_blank" rel="noopener noreferrer">Open in Drive ↗</a>
        </div>`;
    } else if (state.activeMediaTab === "playbook" && project.playbookUrl) {
      bodyHtml = `
        <div class="embed-frame-wrap is-doc">
          <iframe src="${project.playbookUrl}" title="${project.title} playbook" allow="fullscreen" allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="gallery-bar">
          <span>Project playbook</span>
          <a class="embed-fallback-link" href="${project.playbookUrl.replace("/preview", "/view")}" target="_blank" rel="noopener noreferrer">Open in Drive ↗</a>
        </div>`;
    } else if (shots.length) {
      const isMobile = project.mediaLayout === "mobile";
      const idx = Math.max(0, Math.min(state.activeShotIdx, shots.length - 1));
      state.activeShotIdx = idx;
      const current = shots[idx];

      bodyHtml = `
        <div class="gallery-stage ${isMobile ? "is-mobile" : ""}">
          <img src="${current.src}" alt="${project.title} — ${current.caption}" id="galleryMainImg" title="Click to view full size">
          ${shots.length > 1 ? `
            <button type="button" class="gallery-arrow prev" id="galleryPrevBtn" aria-label="Previous screenshot">‹</button>
            <button type="button" class="gallery-arrow next" id="galleryNextBtn" aria-label="Next screenshot">›</button>
          ` : ""}
        </div>
        <div class="gallery-bar">
          <span>${current.caption}</span>
          <span>${idx + 1} / ${shots.length} · click image to zoom</span>
        </div>
        ${shots.length > 1 ? `
          <div class="gallery-thumbs">
            ${shots.map((s, i) => `
              <button type="button" class="gallery-thumb ${isMobile ? "is-mobile" : ""} ${i === idx ? "is-active" : ""}" data-shot-idx="${i}" aria-label="Show screenshot ${i + 1}: ${s.caption}">
                <img src="${s.src}" alt="" loading="lazy">
              </button>
            `).join("")}
          </div>
        ` : ""}`;
    }

    modalGallery.innerHTML = tabsHtml + bodyHtml;

    modalGallery.querySelectorAll("[data-media-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        state.activeMediaTab = tabBtn.getAttribute("data-media-tab");
        renderModalGallery(project);
      });
    });

    const mainImg = el("galleryMainImg");
    if (mainImg) {
      const current = shots[state.activeShotIdx];
      mainImg.addEventListener("click", () => openLightbox(current.src, `${project.title} — ${current.caption}`));
    }

    const prevBtn = el("galleryPrevBtn");
    const nextBtn = el("galleryNextBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.activeShotIdx = (state.activeShotIdx - 1 + shots.length) % shots.length;
        renderModalGallery(project);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.activeShotIdx = (state.activeShotIdx + 1) % shots.length;
        renderModalGallery(project);
      });
    }
    modalGallery.querySelectorAll("[data-shot-idx]").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        state.activeShotIdx = Number(thumb.getAttribute("data-shot-idx"));
        renderModalGallery(project);
      });
    });
  }

  function openModal(projectId, preferredTab = null) {
    const p = data.projects.find((x) => x.id === projectId);
    if (!p) return;
    state.activeProjectId = p.id;
    state.activeShotIdx = 0;
    state.activeMediaTab = preferredTab || (p.screenshots?.length ? "shots" : p.demoUrl ? "demo" : "playbook");

    el("modalKicker").textContent = `${p.index} — ${p.categoryLabel} · ${p.period}`;
    el("modalTitle").textContent = p.title;
    el("modalSubtitle").textContent = p.subtitle;
    el("modalSummary").textContent = p.summary;
    el("modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    el("modalTech").innerHTML = p.tech.map((t) => `<span class="tag">${t}</span>`).join("");

    renderModalGallery(p);

    const actions = [];
    if (p.liveUrl) {
      actions.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live App ↗</a>`);
    }
    if (p.demoUrl) {
      actions.push(`<button type="button" class="btn btn-primary" id="modalDemoBtn">Play Demo</button>`);
    }
    if (p.playbookUrl) {
      actions.push(`<button type="button" class="btn btn-secondary" id="modalPlaybookBtn">View Playbook</button>`);
    }
    if (p.repoUrl) {
      actions.push(`<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub Repo ↗</a>`);
    }
    el("modalActions").innerHTML = actions.join("");

    const demoBtn = el("modalDemoBtn");
    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        state.activeMediaTab = "demo";
        renderModalGallery(p);
        modalGallery.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
    const playbookBtn = el("modalPlaybookBtn");
    if (playbookBtn) {
      playbookBtn.addEventListener("click", () => {
        state.activeMediaTab = "playbook";
        renderModalGallery(p);
        modalGallery.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    modal.classList.add("is-open");
    modalBackdrop.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    el("closeModalBtn").focus();
  }

  function closeModal() {
    state.activeProjectId = null;
    modal.classList.remove("is-open");
    modalBackdrop.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // Unmount embedded iframes so audio/video stops immediately
    modalGallery.innerHTML = "";
    modalGallery.hidden = true;
  }

  function stepModal(delta) {
    if (!state.activeProjectId) return;
    const list = data.projects;
    const idx = list.findIndex((x) => x.id === state.activeProjectId);
    const next = list[(idx + delta + list.length) % list.length];
    openModal(next.id);
  }

  el("closeModalBtn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  el("modalPrevBtn").addEventListener("click", () => stepModal(-1));
  el("modalNextBtn").addEventListener("click", () => stepModal(1));

  /* ---------- Coding Profiles & Skills ---------- */
  function renderCodingSection() {
    const lc = data.leetcode;
    const gh = data.github;
    const pct = Math.min(100, (lc.solved / lc.total) * 100);
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pct / 100);

    el("leetcodeCard").innerHTML = `
      <div class="card-head">
        <div>
          <h3 class="card-title">LeetCode</h3>
          <div class="card-kicker">
            <span>@${lc.username} · ${lc.badge}</span>
            ${state.leetcodeLive ? `<span class="live-pip" title="Synced live"></span>` : ""}
          </div>
        </div>
        <a href="${data.profile.leetcode}" target="_blank" rel="noopener noreferrer" class="mini-link">Profile ↗</a>
      </div>

      <div class="lc-body">
        <div class="lc-ring-wrap" aria-label="${lc.solved} out of ${lc.total} LeetCode problems solved">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="${radius}" fill="none" stroke="var(--bg-soft)" stroke-width="10"></circle>
            <circle class="lc-ring-arc" cx="60" cy="60" r="${radius}" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round"
              stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"></circle>
          </svg>
          <div class="lc-ring-center">
            <span class="lc-ring-num" id="lcRingNum">${lc.solved}</span>
            <span class="lc-ring-sub">solved</span>
          </div>
        </div>

        <div class="lc-bars">
          ${[
            { name: "Easy", s: lc.easy.solved, t: lc.easy.total, color: "var(--bar-easy)" },
            { name: "Medium", s: lc.medium.solved, t: lc.medium.total, color: "var(--bar-med)" },
            { name: "Hard", s: lc.hard.solved, t: lc.hard.total, color: "var(--bar-hard)" }
          ]
            .map(
              (b) => `
            <div>
              <div class="lc-bar-label">
                <span>${b.name}</span>
                <strong>${b.s} <span style="color:var(--ink-faint);font-weight:400;">/ ${b.t}</span></strong>
              </div>
              <div class="lc-track">
                <div class="lc-fill" style="width:${Math.max(3, (b.s / b.t) * 100).toFixed(1)}%;background:${b.color};"></div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="lc-stats-strip">
        <div>
          <div class="lc-mini-val">Java ${lc.languages[0].count}</div>
          <div class="lc-mini-key">Primary language</div>
        </div>
        <div>
          <div class="lc-mini-val">SQL ${lc.languages[1].count}</div>
          <div class="lc-mini-key">MySQL problems</div>
        </div>
        <div>
          <div class="lc-mini-val">${lc.activeDays} days</div>
          <div class="lc-mini-key">${lc.submissions} submissions</div>
        </div>
      </div>
    `;

    el("githubCard").innerHTML = `
      <div class="card-head">
        <div>
          <h3 class="card-title">GitHub</h3>
          <div class="card-kicker">
            <span>@${gh.username}</span>
            ${state.githubLive ? `<span class="live-pip" title="Synced live"></span>` : ""}
          </div>
        </div>
        <a href="${data.profile.github}" target="_blank" rel="noopener noreferrer" class="mini-link">Profile ↗</a>
      </div>
      <div class="stat-pair">
        <div class="stat-box">
          <div class="stat-box-num">${gh.publicRepos}</div>
          <div class="stat-box-key">Public Repositories</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-num">${gh.contributions}</div>
          <div class="stat-box-key">Contributions (1 yr)</div>
        </div>
      </div>
      <p class="gh-note">Source code for StockShield, MedChat GenAI, Reddit Sentiment Crawler, VEDUKA, and Safe AI.</p>
      <div class="tag-row" style="margin-bottom:0;">
        ${gh.pinned.map((repo) => `<span class="tag">${repo}</span>`).join("")}
      </div>
    `;

    el("skillsLedger").innerHTML = data.skills
      .map(
        (s) => `
      <div class="skill-row">
        <div class="skill-group">${s.group}</div>
        <div class="skill-items">
          ${s.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  /* ---------- Live Stats Auto-Sync (GitHub + LeetCode) ---------- */
  async function fetchWithTimeout(url, ms = 4500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function syncLiveStats() {
    // 1. GitHub public API (CORS-enabled, no key needed)
    try {
      const gh = await fetchWithTimeout(`https://api.github.com/users/${data.github.username}`, 4000);
      if (typeof gh.public_repos === "number") {
        data.github.publicRepos = gh.public_repos;
        state.githubLive = true;
        renderHero(false);
        renderCodingSection();
      }
    } catch {
      // Silently keep verified cached snapshot
    }

    // 2. LeetCode public stats proxies (try primary then fallback)
    const lcEndpoints = [
      `https://alfa-leetcode-api.onrender.com/${data.leetcode.username}/solved`,
      `https://leetcode-stats-api.herokuapp.com/${data.leetcode.username}`
    ];

    for (const url of lcEndpoints) {
      try {
        const res = await fetchWithTimeout(url, 4200);
        const solved = res.solvedProblem ?? res.totalSolved;
        const easy = res.easySolved;
        const medium = res.mediumSolved;
        const hard = res.hardSolved;
        if (typeof solved === "number" && solved > 0) {
          data.leetcode.solved = solved;
          if (typeof easy === "number") data.leetcode.easy.solved = easy;
          if (typeof medium === "number") data.leetcode.medium.solved = medium;
          if (typeof hard === "number") data.leetcode.hard.solved = hard;
          if (typeof res.totalQuestions === "number") data.leetcode.total = res.totalQuestions;
          state.leetcodeLive = true;
          renderHero(false);
          renderCodingSection();
          break;
        }
      } catch {
        // Try next endpoint, otherwise keep verified snapshot silently
      }
    }
  }

  /* ---------- Education & Recognition ---------- */
  function renderJourney() {
    el("educationList").innerHTML = data.education
      .map(
        (ed) => `
      <div class="edu-card">
        <div>
          <h3 class="ledger-title" style="margin-bottom:0.2rem;">${ed.degree}</h3>
          <div class="ledger-org" style="margin-bottom:0;">${ed.institution} · <span class="ledger-period">${ed.period}</span></div>
        </div>
        <span class="score-badge">${ed.score}</span>
      </div>`
      )
      .join("");

    el("achievementsGrid").innerHTML = data.achievements
      .map(
        (a) => `
      <article class="ach-card">
        <span class="ach-tag">${a.tag}</span>
        <h4 class="ach-title">${a.title}</h4>
        <div class="ach-org">${a.org}</div>
        <p class="ach-detail">${a.detail}</p>
      </article>`
      )
      .join("");
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const p = data.profile;
    el("contactMailBtn").href = `mailto:${p.email}`;

    el("contactLinks").innerHTML = `
      <a class="contact-link-row" href="${p.linkedin}" target="_blank" rel="noopener noreferrer">
        <span>LinkedIn</span>
        <span class="contact-link-sub">in/praveen-chowdary ↗</span>
      </a>
      <a class="contact-link-row" href="${p.github}" target="_blank" rel="noopener noreferrer">
        <span>GitHub</span>
        <span class="contact-link-sub">${p.githubHandle} ↗</span>
      </a>
      <a class="contact-link-row" href="${p.leetcode}" target="_blank" rel="noopener noreferrer">
        <span>LeetCode</span>
        <span class="contact-link-sub">${p.leetcodeHandle} ↗</span>
      </a>
      <a class="contact-link-row" href="${p.codeforces}" target="_blank" rel="noopener noreferrer">
        <span>Codeforces</span>
        <span class="contact-link-sub">@${p.codeforcesHandle} ↗</span>
      </a>
      <a class="contact-link-row" href="${p.huggingface}" target="_blank" rel="noopener noreferrer">
        <span>HuggingFace</span>
        <span class="contact-link-sub">${p.huggingfaceHandle} ↗</span>
      </a>
      <a class="contact-link-row" href="${p.stockshieldLive}" target="_blank" rel="noopener noreferrer">
        <span>StockShield Live</span>
        <span class="contact-link-sub">stockshield-ucs1 ↗</span>
      </a>
    `;

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(p.email);
        showToast("Email copied to clipboard");
      } catch {
        showToast(p.email);
      }
    };

    el("heroCopyEmailBtn").addEventListener("click", copyEmail);
    el("contactCopyEmailBtn").addEventListener("click", copyEmail);
  }

  /* ---------- Scroll Progress, Active Nav & Reveal ---------- */
  function setupScrollEffects() {
    const bar = el("scrollProgress");
    const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;

      // Highlight active section in header nav
      let activeId = "";
      for (const sec of sections) {
        const top = sec.getBoundingClientRect().top;
        if (top <= 160) activeId = `#${sec.id}`;
      }
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === activeId);
      });
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    // Reveal sections on scroll
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) {
      items.forEach((i) => i.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 80px 0px" }
    );
    items.forEach((i) => observer.observe(i));

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => {
        const target = document.querySelector(link.getAttribute("href"));
        if (target && target.classList.contains("reveal")) {
          target.classList.add("is-in");
        }
      });
    });
  }

  /* ---------- Ambient Background Cursor Glow & Portrait Parallax ---------- */
  function setupCursorAndPortrait() {
    if (reducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const glow = el("bgGlow");
    if (glow) {
      let tx = window.innerWidth * 0.5;
      let ty = window.innerHeight * 0.38;
      let gx = tx;
      let gy = ty;
      let rafId = null;
      let active = false;

      const animateGlow = () => {
        const dx = tx - gx;
        const dy = ty - gy;
        gx += dx * 0.14;
        gy += dy * 0.14;
        glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;

        if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
          rafId = requestAnimationFrame(animateGlow);
        } else {
          rafId = null;
        }
      };

      const startLoop = () => {
        if (rafId === null) rafId = requestAnimationFrame(animateGlow);
      };

      document.addEventListener("pointermove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!active) {
          active = true;
          gx = tx;
          gy = ty;
          glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
          document.body.classList.add("has-bg-glow");
        }
        startLoop();
      }, { passive: true });

      document.addEventListener("pointerleave", () => {
        active = false;
        document.body.classList.remove("has-bg-glow");
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    }

    const hover = el("portraitStage");
    if (hover) {
      // Kept calm and steady (no distracting magnetic shift)
    }
  }

  /* ---------- Events & Boot ---------- */
  el("themeToggleBtn").addEventListener("click", toggleTheme);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.lightboxOpen) {
      closeLightbox();
      return;
    }
    if (e.key === "Escape" && state.activeProjectId) {
      closeModal();
      return;
    }
    if (state.activeProjectId) {
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "ArrowLeft") stepModal(-1);
      return;
    }
    if (
      (e.key === "t" || e.key === "T") &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
    ) {
      toggleTheme();
    }
  });

  el("year").textContent = new Date().getFullYear();
  renderHero(true);
  renderAbout();
  renderExperience();
  renderProjects();
  setupFilters();
  renderCodingSection();
  renderJourney();
  renderContact();
  applyTheme(state.theme, false);
  setupScrollEffects();
  setupCursorAndPortrait();
  syncLiveStats();
})();

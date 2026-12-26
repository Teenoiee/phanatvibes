/**
 * PhanatVibes News & Articles Page (news.html)
 * Loads automated daily feed (site-data/news-feed.json synced at 09:00 & 16:00 ICT)
 * and merges real-time Cloudflare D1 Admin news articles seamlessly across 3 languages.
 */
(function () {
  "use strict";

  const I18N = window.PHANAT_I18N;
  const CFG = window.PHANAT_CONFIG || {};
  const API_URL = String(CFG.GAS_API_URL || "").trim();

  const lang = () => (I18N ? I18N.getLang() : "th");
  const pick = (th, en, zh) => (lang() === "zh" ? zh : lang() === "en" ? en : th);

  const state = {
    allArticles: [],
    lastSyncedAt: null,
    category: "all",
    platform: "all",
    query: "",
    visibleLimit: 12
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function localizeArticle(a) {
    const l = lang();
    return {
      ...a,
      titleLoc: (l === "zh" && a.titleZh) || (l === "en" && a.titleEn) || a.title,
      excerptLoc: (l === "zh" && a.excerptZh) || (l === "en" && a.excerptEn) || a.excerpt,
      contentLoc: (l === "zh" && a.contentZh) || (l === "en" && a.contentEn) || a.content || a.excerpt
    };
  }

  function categoryLabel(cat) {
    const map = {
      all: pick("ทั้งหมด", "All", "全部"),
      news: pick("ข่าวสาร & กิจกรรม", "News & Events", "新闻与活动"),
      article: pick("บทความวัฒนธรรม", "Cultural Articles", "文化深度文章"),
      reel: pick("รีวิว & วิดีโอสั้น", "Reels & Reviews", "探店与短视频"),
      global: pick("เวทีนานาชาติ & ประชาสัมพันธ์", "Global & Press", "国际交流与动态")
    };
    return map[cat] || map.news;
  }

  function platformLabel(pf) {
    if (pf === "instagram") return "Instagram • SEED Stories";
    if (pf === "facebook") return "Facebook • SEED Stories";
    return "SEED Stories";
  }

  function formatDate(iso) {
    if (!iso) return "";
    try {
      const locale = lang() === "zh" ? "zh-CN" : lang() === "en" ? "en-US" : "th-TH";
      return new Date(iso).toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch {
      return String(iso).slice(0, 10);
    }
  }

  function formatDateTime(iso) {
    if (!iso) return "-";
    try {
      const locale = lang() === "zh" ? "zh-CN" : lang() === "en" ? "en-US" : "th-TH";
      return new Date(iso).toLocaleString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return String(iso);
    }
  }

  /* Header & Mobile Logo-Tap Drawer */
  function initHeader() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu-toggle");
    const brandBtn = document.getElementById("brand-menu-trigger");
    const navList = document.getElementById("primary-nav");
    const backdrop = document.getElementById("nav-backdrop");
    const mobileMq = window.matchMedia("(max-width: 1080px)");

    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setMenuOpen = (open) => {
      if (!navList) return;
      navList.classList.toggle("is-open", open);
      brandBtn?.classList.toggle("is-menu-open", open);
      menuBtn?.setAttribute("aria-expanded", String(open));
      brandBtn?.setAttribute("aria-expanded", String(open));
      if (backdrop) backdrop.hidden = !open;
      document.body.classList.toggle("nav-drawer-open", open);
    };

    const toggleMenu = () => setMenuOpen(!navList?.classList.contains("is-open"));
    menuBtn?.addEventListener("click", toggleMenu);
    brandBtn?.addEventListener("click", (e) => {
      if (mobileMq.matches) {
        e.preventDefault();
        toggleMenu();
      }
    });
    backdrop?.addEventListener("click", () => setMenuOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navList?.classList.contains("is-open")) setMenuOpen(false);
    });
    navList?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
    mobileMq.addEventListener?.("change", (ev) => {
      if (!ev.matches) setMenuOpen(false);
    });
  }

  /* Load & Merge Static Daily Feed + Real-Time Cloudflare D1 News (09:00 & 16:00 Exact Cron) */
  function mergeArticles(staticArticles, liveArticles) {
    const byId = new Map();
    const seenSource = new Set();

    // Live D1 articles take priority (synced by Cloudflare Cron at 09:00 & 16:00 ICT sharp)
    (liveArticles || []).forEach((a) => {
      if (!a || !a.id) return;
      byId.set(a.id, a);
      if (a.sourceUrl && String(a.id).includes("-rss-")) {
        seenSource.add(`${a.platform}|${a.sourceUrl}`);
      }
    });

    (staticArticles || []).forEach((a) => {
      if (!a || !a.id) return;
      if (byId.has(a.id)) return;
      if (a.sourceUrl && String(a.id).includes("-rss-") && seenSource.has(`${a.platform}|${a.sourceUrl}`)) {
        return;
      }
      byId.set(a.id, a);
    });

    const list = Array.from(byId.values());
    list.sort((a, b) => {
      const ta = Date.parse(a.publishedAt || "") || 0;
      const tb = Date.parse(b.publishedAt || "") || 0;
      if (tb !== ta) return tb - ta;
      return String(b.publishedAt || "").localeCompare(String(a.publishedAt || ""));
    });
    return list;
  }

  function pickNewestIso(a, b) {
    const ta = a ? Date.parse(a) || 0 : 0;
    const tb = b ? Date.parse(b) || 0 : 0;
    if (tb >= ta && b) return b;
    return a || b || null;
  }

  async function loadNewsFeed() {
    let staticArticles = [];
    let liveArticles = [];

    // 1. Load automated static website feed (site-data/news-feed.json)
    try {
      const res = await fetch(`site-data/news-feed.json?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const feed = await res.json();
        if (feed.lastSyncedAt) state.lastSyncedAt = pickNewestIso(state.lastSyncedAt, feed.lastSyncedAt);
        staticArticles = Array.isArray(feed.articles) ? feed.articles : [];
      }
    } catch {
      /* ignore */
    }

    // 2. Merge live Cloudflare D1 + Exact-Time Cron News (auto-heals immediately after 09:00 & 16:00 ICT!)
    if (API_URL) {
      try {
        const sep = API_URL.includes("?") ? "&" : "?";
        const res = await fetch(`${API_URL}${sep}action=getNews&t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok) {
            if (data.lastSyncedAt) state.lastSyncedAt = pickNewestIso(state.lastSyncedAt, data.lastSyncedAt);
            if (Array.isArray(data.articles)) liveArticles = data.articles;
          }
        }
      } catch {
        /* fallback cleanly to site-data/news-feed.json */
      }
    }

    state.staticArticles = staticArticles;
    state.allArticles = mergeArticles(staticArticles, liveArticles);
    renderAll();

    // Deep-link ?article=<id>
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get("article");
    if (targetId) {
      const found = state.allArticles.find((x) => x.id === targetId);
      if (found) openReader(found.id);
    }
  }

  async function triggerManualSync() {
    const btn = document.getElementById("news-sync-now-btn");
    if (!API_URL || !btn || btn.disabled) return;
    btn.disabled = true;
    const origText = btn.textContent;
    btn.textContent = pick("⏳ กำลังดึงข่าวล่าสุดจาก IG & FB...", "⏳ Syncing latest IG & FB posts...", "⏳ 正在同步最新动态...");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "syncNewsNow" })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ok) {
          if (data.lastSyncedAt) state.lastSyncedAt = pickNewestIso(state.lastSyncedAt, data.lastSyncedAt);
          state.allArticles = mergeArticles(state.staticArticles || [], data.articles || []);
          renderAll();
          showToast(
            data.throttled
              ? pick("ข่าวสารเป็นเวอร์ชันล่าสุดแล้วครับ!", "News feed is already up to date!", "新闻已是最新状态！")
              : pick("อัปเดตข่าวล่าสุดจาก IG & FB เรียบร้อยแล้ว!", "Synced latest IG & FB news!", "已同步 IG & FB 最新动态！")
          );
        }
      }
    } catch {
      showToast(pick("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ซิงก์ได้ชั่วคราว", "Sync server temporarily unavailable", "暂时无法连接同步服务器"));
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }

  function updateSyncMeta() {
    const el = document.getElementById("news-last-synced");
    if (el) {
      el.textContent = `${pick("ซิงก์ล่าสุด:", "Last synced:", "最近同步：")} ${formatDateTime(state.lastSyncedAt)} • ${state.allArticles.length} ${pick("เรื่อง", "articles", "篇报道")}`;
    }
    const syncBtn = document.getElementById("news-sync-now-btn");
    if (syncBtn && !syncBtn.disabled) {
      syncBtn.textContent = pick("🔄 ตรวจเช็กและอัปเดตข่าวล่าสุดตอนนี้", "🔄 Check & Sync Latest News Now", "🔄 立即检查并同步最新动态");
    }
  }

  function getFilteredArticles() {
    const q = state.query.trim().toLowerCase();
    return state.allArticles.filter((raw) => {
      if (state.category !== "all" && raw.category !== state.category) return false;
      if (state.platform !== "all" && raw.platform !== state.platform) return false;
      if (q) {
        const hay = `${raw.title} ${raw.titleEn || ""} ${raw.titleZh || ""} ${raw.excerpt} ${raw.excerptEn || ""} ${raw.excerptZh || ""} ${raw.content || ""} ${raw.author || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderFeatured() {
    const host = document.getElementById("news-featured-host");
    if (!host) return;
    const raw = state.allArticles[0];
    if (!raw) {
      host.innerHTML = "";
      return;
    }
    const a = localizeArticle(raw);
    host.innerHTML = `
      <article class="news-featured-card">
        <div class="news-featured-media">
          <img src="${escapeHtml(a.coverImage || "assets/images/hero-youth-meeting.jpg")}" alt="${escapeHtml(a.titleLoc)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='assets/images/hero-youth-meeting.jpg';" />
          <span class="news-platform-badge is-${escapeHtml(a.platform || "instagram")}">${escapeHtml(platformLabel(a.platform))}</span>
        </div>
        <div class="news-featured-copy">
          <div class="news-card-meta">
            <span class="news-cat-pill">${escapeHtml(categoryLabel(a.category))}</span>
            <span>📅 ${escapeHtml(formatDate(a.publishedAt))}</span>
          </div>
          <h2>${escapeHtml(a.titleLoc)}</h2>
          <p>${escapeHtml(a.excerptLoc)}</p>
          <div class="news-card-actions">
            <button type="button" class="btn btn-navy btn-sm" data-read-article="${escapeHtml(a.id)}">
              ${escapeHtml(pick("อ่านบทความฉบับเต็ม", "Read Full Article", "阅读全文"))}
            </button>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(a.sourceUrl || "https://www.instagram.com/seed_storiesth/")}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(pick("ดูโพสต์ต้นฉบับ ↗", "Original Post ↗", "查看原帖 ↗"))}
            </a>
          </div>
        </div>
      </article>
    `;

    host.querySelectorAll("[data-read-article]").forEach((btn) => {
      btn.addEventListener("click", () => openReader(btn.getAttribute("data-read-article")));
    });
  }

  function renderFilters() {
    const catHost = document.getElementById("news-category-filters");
    const pfHost = document.getElementById("news-platform-filters");
    if (catHost) {
      const cats = ["all", "news", "article", "reel", "global"];
      catHost.innerHTML = cats
        .map((c) => {
          const count = c === "all" ? state.allArticles.length : state.allArticles.filter((a) => a.category === c).length;
          return `
            <button type="button" class="filter-chip ${state.category === c ? "active" : ""}" data-news-cat="${c}">
              <span>${escapeHtml(categoryLabel(c))} (${count})</span>
            </button>
          `;
        })
        .join("");
      catHost.querySelectorAll("[data-news-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.category = btn.getAttribute("data-news-cat");
          state.visibleLimit = 12;
          renderFilters();
          renderGrid();
        });
      });
    }

    if (pfHost) {
      const pfs = [
        { id: "all", label: pick("ทุกช่องทาง", "All Sources", "全部平台") },
        { id: "instagram", label: "Instagram" },
        { id: "facebook", label: "Facebook" }
      ];
      pfHost.innerHTML = pfs
        .map(
          (p) => `
          <button type="button" class="analytics-range-btn ${state.platform === p.id ? "active" : ""}" data-news-pf="${p.id}">
            ${escapeHtml(p.label)}
          </button>
        `
        )
        .join("");
      pfHost.querySelectorAll("[data-news-pf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.platform = btn.getAttribute("data-news-pf");
          state.visibleLimit = 12;
          renderFilters();
          renderGrid();
        });
      });
    }
  }

  function renderGrid() {
    const grid = document.getElementById("news-grid");
    const moreWrap = document.getElementById("news-load-more-wrap");
    if (!grid) return;

    const filtered = getFilteredArticles();
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:2.5rem 1rem;background:#fff;border-radius:20px;border:1px solid var(--border-subtle);">
          <p style="margin:0;color:var(--ink-muted);">${escapeHtml(pick("ไม่พบข่าวหรือบทความที่ตรงกับเงื่อนไขการค้นหา", "No matching news or articles found.", "未找到符合条件的新闻或文章。"))}</p>
        </div>
      `;
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    const visible = filtered.slice(0, state.visibleLimit);
    grid.innerHTML = visible
      .map((raw) => {
        const a = localizeArticle(raw);
        return `
          <article class="news-card">
            <div class="news-card-media" data-read-article="${escapeHtml(a.id)}" role="button" tabindex="0">
              <img src="${escapeHtml(a.coverImage || "assets/images/hero-youth-meeting.jpg")}" alt="${escapeHtml(a.titleLoc)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='assets/images/hero-youth-meeting.jpg';" />
              <span class="news-platform-badge is-${escapeHtml(a.platform || "instagram")}">${escapeHtml(a.platform === "facebook" ? "Facebook" : "Instagram")}</span>
            </div>
            <div class="news-card-body">
              <div class="news-card-meta">
                <span class="news-cat-pill">${escapeHtml(categoryLabel(a.category))}</span>
                <span>${escapeHtml(formatDate(a.publishedAt))}</span>
              </div>
              <h3>${escapeHtml(a.titleLoc)}</h3>
              <p>${escapeHtml(a.excerptLoc)}</p>
              <div class="news-card-actions" style="margin-top:auto;padding-top:0.65rem;">
                <button type="button" class="btn btn-navy btn-sm" data-read-article="${escapeHtml(a.id)}">
                  ${escapeHtml(pick("อ่านต่อ", "Read More", "阅读全文"))}
                </button>
                <a class="btn btn-outline btn-sm" href="${escapeHtml(a.sourceUrl || "https://www.instagram.com/seed_storiesth/")}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(pick("ต้นฉบับ ↗", "Source ↗", "原帖 ↗"))}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-read-article]").forEach((el) => {
      el.addEventListener("click", () => openReader(el.getAttribute("data-read-article")));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openReader(el.getAttribute("data-read-article"));
        }
      });
    });

    if (moreWrap) {
      moreWrap.hidden = filtered.length <= state.visibleLimit;
    }
  }

  function openReader(articleId) {
    const raw = state.allArticles.find((a) => a.id === articleId);
    const dialog = document.getElementById("news-reader-dialog");
    const titleEl = document.getElementById("news-reader-title");
    const bodyEl = document.getElementById("news-reader-body");
    if (!raw || !dialog || !bodyEl) return;

    const a = localizeArticle(raw);
    if (titleEl) titleEl.textContent = categoryLabel(a.category);

    const paragraphs = String(a.contentLoc || "")
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const shareUrl = `${window.location.origin}${window.location.pathname}?article=${encodeURIComponent(a.id)}${lang() !== "th" ? `&lang=${lang()}` : ""}`;

    bodyEl.innerHTML = `
      <figure style="margin:0 0 1.15rem;">
        <img src="${escapeHtml(a.coverImage || "assets/images/hero-youth-meeting.jpg")}" alt="${escapeHtml(a.titleLoc)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='assets/images/hero-youth-meeting.jpg';" style="width:100%;max-height:360px;object-fit:cover;border-radius:16px;" />
      </figure>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;margin-bottom:0.85rem;">
        <span class="news-cat-pill">${escapeHtml(categoryLabel(a.category))}</span>
        <span class="meta-chip">${escapeHtml(platformLabel(a.platform))}</span>
        <span class="meta-chip">📅 ${escapeHtml(formatDate(a.publishedAt))}</span>
      </div>
      <h2 style="margin:0 0 0.75rem;font-family:var(--font-serif);font-size:1.4rem;line-height:1.35;color:var(--ink-navy);">${escapeHtml(a.titleLoc)}</h2>
      <div style="display:grid;gap:0.85rem;font-size:0.96rem;line-height:1.78;color:var(--ink-body);margin-bottom:1.35rem;">
        ${paragraphs.map((p) => `<p style="margin:0;">${escapeHtml(p)}</p>`).join("")}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;padding-top:1rem;border-top:1px solid var(--border-subtle);">
        <a class="btn btn-primary btn-sm" href="${escapeHtml(a.sourceUrl || "https://www.instagram.com/seed_storiesth/")}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(pick("เปิดดูโพสต์ต้นฉบับบน SEED Stories ↗", "View Original Post on SEED Stories ↗", "查看 SEED Stories 原帖 ↗"))}
        </a>
        <button type="button" class="btn btn-outline btn-sm" id="news-copy-share-btn">
          🔗 ${escapeHtml(pick("คัดลอกลิงก์บทความ", "Copy Article Link", "复制文章链接"))}
        </button>
      </div>
    `;

    document.getElementById("news-copy-share-btn")?.addEventListener("click", () => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showToast(pick("คัดลอกลิงก์บทความแล้ว!", "Article link copied!", "已复制文章链接！"));
        });
      }
    });

    if (!dialog.open) dialog.showModal();
  }

  function initReaderDialog() {
    const dialog = document.getElementById("news-reader-dialog");
    if (!dialog) return;
    dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => btn.addEventListener("click", () => dialog.close()));
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  function renderAll() {
    updateSyncMeta();
    renderFeatured();
    renderFilters();
    renderGrid();
  }

  function initControls() {
    document.getElementById("news-search-input")?.addEventListener("input", (e) => {
      state.query = e.target.value || "";
      state.visibleLimit = 12;
      renderGrid();
    });

    document.getElementById("news-load-more-btn")?.addEventListener("click", () => {
      state.visibleLimit += 12;
      renderGrid();
    });

    document.getElementById("news-sync-now-btn")?.addEventListener("click", () => {
      triggerManualSync();
    });
  }

  I18N?.init();
  initHeader();
  initReaderDialog();
  initControls();
  loadNewsFeed();
  I18N?.onChange(() => renderAll());
})();

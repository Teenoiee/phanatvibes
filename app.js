/**
 * พนัสนิคม Interactive Portal — Application Logic & Full Admin CMS
 * Vanilla ES2023+ | Native <dialog> | Admin Passcode (3018) | Add/Delete All Datasets
 */
(function () {
  "use strict";

  const BASE_DATA = window.PHANAT_DATA;
  if (!BASE_DATA) return;

  const I18N = window.PHANAT_I18N;
  const t = (key) => (I18N ? I18N.t(key) : key);
  const currentLang = () => (I18N ? I18N.getLang() : "th");
  const pickLang = (th, en, zh) => (currentLang() === "zh" ? zh : currentLang() === "en" ? en : th);
  const locDistrict = (d) => (I18N && d ? I18N.localizeDistrict(d) : d);
  const locSpot = (s) => (I18N && s ? I18N.localizeSpot(s) : s);
  const locCulinary = (item, idx) => (I18N && item ? I18N.localizeCulinary(item, idx) : item);
  const locReport = (rep) => (I18N && rep ? I18N.localizeReport(rep) : rep);
  const locQuiz = (q, idx) => (I18N && q ? I18N.localizeQuiz(q, idx) : q);
  const locReel = (r) => (I18N && r ? I18N.localizeReel(r) : r);
  const locSocial = (item, idx) => (I18N && item ? I18N.localizeSocial(item, idx) : item);
  const locPhoto = (p) => (I18N && p ? I18N.localizeMediaPhoto(p) : p);
  let refreshMapBoardLocalization = null;
  let refreshNewsletterLocalization = null;

  const SEC = window.PHANAT_SECURITY;
  const BACKUP = window.PHANAT_BACKUP;
  const GAS_API_URL = String(window.PHANAT_CONFIG?.GAS_API_URL || "").trim();
  const HAS_API = Boolean(GAS_API_URL);
  let ACTIVE_ADMIN_PASSCODE = sessionStorage.getItem("phanat_admin_pass_v1") || "";
  let DB_SHEET_URL = "";

  function setSyncStatus(text, mode) {
    const pill = document.getElementById("admin-sync-status");
    if (!pill) return;
    pill.textContent = text;
    pill.classList.remove("is-saving", "is-error");
    if (mode === "saving") pill.classList.add("is-saving");
    if (mode === "error") pill.classList.add("is-error");
  }

  function updateSheetButton() {
    const btn = document.getElementById("admin-open-sheet-btn");
    if (!btn) return;
    if (DB_SHEET_URL) {
      btn.href = DB_SHEET_URL;
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  }

  async function apiGet(action) {
    const sep = GAS_API_URL.includes("?") ? "&" : "?";
    const res = await fetch(`${GAS_API_URL}${sep}action=${encodeURIComponent(action)}`, {
      method: "GET",
      redirect: "follow"
    });
    return res.json();
  }

  async function apiPost(payload) {
    const res = await fetch(GAS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    return res.json();
  }

  const API_LABEL = GAS_API_URL.includes("workers.dev") ? "Cloudflare D1 (เรียลไทม์)" : "Google Sheets";

  async function syncCmsToCloud() {
    if (!HAS_API || !ACTIVE_ADMIN_PASSCODE) return;
    setSyncStatus(`⏳ กำลังบันทึกลง ${API_LABEL}...`, "saving");
    try {
      const res = await apiPost({ action: "saveSiteData", passcode: ACTIVE_ADMIN_PASSCODE, data: DATA });
      if (res && res.ok) {
        if (res.spreadsheetUrl) {
          DB_SHEET_URL = res.spreadsheetUrl;
          updateSheetButton();
        }
        setSyncStatus(`☁️ บันทึกลง ${API_LABEL} แล้ว`, "ok");
      } else {
        setSyncStatus("⚠️ บันทึกไม่สำเร็จ", "error");
        showToast(`บันทึกลง ${API_LABEL} ไม่สำเร็จ: ` + (res?.error || ""));
      }
    } catch {
      setSyncStatus("⚠️ เชื่อมต่อ API ขัดข้อง", "error");
      showToast(`บันทึกในเครื่องแล้ว แต่ไม่สามารถเชื่อมต่อ ${API_LABEL} ได้`);
    }
  }

  async function syncSubscribersToCloud() {
    if (!HAS_API || !ACTIVE_ADMIN_PASSCODE) return;
    setSyncStatus("⏳ กำลังซิงก์อีเมล...", "saving");
    try {
      const res = await apiPost({
        action: "saveSubscribers",
        passcode: ACTIVE_ADMIN_PASSCODE,
        subscribers: SUBSCRIBERS
      });
      setSyncStatus(res && res.ok ? `☁️ บันทึกอีเมลลง ${API_LABEL} แล้ว` : "⚠️ ซิงก์อีเมลไม่สำเร็จ", res && res.ok ? "ok" : "error");
    } catch {
      setSyncStatus("⚠️ เชื่อมต่อ API ขัดข้อง", "error");
    }
  }

  async function loadInitialCloudData() {
    if (!HAS_API) return;
    try {
      const res = await apiGet("getPublicData");
      if (res && res.ok && res.hasSavedData && res.data) {
        [
          "districts",
          "spots",
          "culinaryDirectory",
          "fieldReports",
          "quizQuestions",
          "gallery",
          "socialHighlights",
          "youthReels"
        ].forEach((k) => {
          if (Array.isArray(res.data[k])) DATA[k] = res.data[k];
        });
        rebuildLookups();
        if (!DISTRICT_MAP[state.activeDistrictId]) state.activeDistrictId = DATA.districts[0]?.id || "";
        if (!SPOT_MAP[state.selectedSpotId]) state.selectedSpotId = DATA.spots[0]?.id || "";
        saveStorage(STORAGE_KEYS.cmsData, DATA);
        BACKUP?.takeDailySnapshot("cloud-sync", { markCmsUpdated: true });
        syncAllViews();
      }
    } catch {
      /* fallback cleanly to built-in data.js */
    }
  }

  const STORAGE_KEYS = {
    cmsData: "phanat_cms_data_v3",
    trip: "phanat_my_trip_v1",
    newsletter: "phanat_newsletter_sub_v1",
    subscribers: "phanat_newsletter_subs_v1",
    adminAuth: "phanat_admin_auth_v1"
  };

  function deepClone(obj) {
    return typeof structuredClone === "function"
      ? structuredClone(obj)
      : JSON.parse(JSON.stringify(obj));
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast("พื้นที่จัดเก็บเบราว์เซอร์เต็ม กรุณาลดขนาดรูปหรือส่งออก data.js");
      return false;
    }
  }

  function loadCmsData() {
    const saved = loadStorage(STORAGE_KEYS.cmsData, null);
    if (!saved || typeof saved !== "object") return deepClone(BASE_DATA);
    const merged = deepClone(BASE_DATA);
    [
      "districts",
      "spots",
      "culinaryDirectory",
      "fieldReports",
      "quizQuestions",
      "gallery",
      "socialHighlights",
      "youthReels"
    ].forEach((key) => {
      if (Array.isArray(saved[key])) merged[key] = saved[key];
    });
    return merged;
  }

  function loadSubscribers() {
    const list = loadStorage(STORAGE_KEYS.subscribers, null);
    if (Array.isArray(list)) return list;
    const legacy = loadStorage(STORAGE_KEYS.newsletter, null);
    if (legacy && legacy.email) {
      saveStorage(STORAGE_KEYS.subscribers, [legacy]);
      return [legacy];
    }
    return [];
  }

  // Mutable live datasets
  let DATA = loadCmsData();
  let SUBSCRIBERS = loadSubscribers();
  let DISTRICT_MAP = {};
  let SPOT_MAP = {};

  function rebuildLookups() {
    DISTRICT_MAP = Object.fromEntries(DATA.districts.map((d) => [d.id, d]));
    SPOT_MAP = Object.fromEntries(DATA.spots.map((s) => [s.id, s]));
  }
  rebuildLookups();

  const CURATED_IMAGES = [
    { label: "จุดที่ 8: ตี๋สัมภาษณ์คุณคมกฤช ศูนย์ส่งเสริมฝีมือจักสานฯ", value: "assets/images/spot8-komkrit-interview.jpg" },
    { label: "จุดที่ 8: คุณแม่ช่างฝีมือนั่งจักสานไม้ไผ่", value: "assets/images/spot8-mothers-weaving.jpg" },
    { label: "จุดที่ 8: กลุ่มแม่ ๆ นั่งจักสานในศูนย์ฯ", value: "assets/images/spot8-mothers-group.jpg" },
    { label: "จุดที่ 8: คุณคมกฤชอธิบายกระเป๋าจักสานพนัส", value: "assets/images/spot8-komkrit-bag.jpg" },
    { label: "แผนที่บ้านสานใจ 4 ย่าน พนัสนิคม", value: "assets/images/map-baansanjai-4districts.jpg" },
    { label: "ภาพรวมเด็กและเยาวชนในห้องประชุม (Hero)", value: "assets/images/hero-youth-meeting.jpg" },
    { label: "ห้องประชุม 4 ทุนวัฒนธรรมเยาวชนพนัสนิคม", value: "assets/images/youth-meeting-workshop.jpg" },
    { label: "กระเป๋าจักสานพนัสนิคมลายพิกุล (งานฝีมือ)", value: "assets/images/phanat-bamboo-bag-closeup.jpg" },
    { label: "บูธจัดแสดงสินค้าพนัสนิคม ณ เมืองเต๋อโจว ซานตง", value: "assets/images/shandong-booth-display.jpg" },
    { label: "ตัวแทนถือกระเป๋าจักสานพนัสนิคม ณ งานซานตง", value: "assets/images/shandong-rep-holding-bag.jpg" },
    { label: "เยาวชนนำเสนอกระเป๋าจักสาน ณ บูธซานตง", value: "assets/images/shandong-presenting-bags.jpg" },
    { label: "หอพระพนัสบดี (เมืองเก่า)", value: "assets/images/oldtown-ho-phra-phanat.jpg" },
    { label: "สตรีทอาร์ตคุณป้าประตูแดง (เมืองเก่า)", value: "assets/images/oldtown-mural-auntie.jpg" },
    { label: "วิถีชีวิตเรือนแถวไม้ (เมืองเก่า)", value: "assets/images/oldtown-street-life.jpg" },
    { label: "ป้ายร้านไม้โบราณ (เมืองเก่า)", value: "assets/images/oldtown-vintage-sign.jpg" },
    { label: "สตรีทอาร์ตเอ็งกอ (ถนนเอ็งกอ)", value: "assets/images/engkor-street-art.jpg" },
    { label: "หน้ากากผู้กล้าเอ็งกอ (ถนนเอ็งกอ)", value: "assets/images/engkor-mask-closeup.jpg" },
    { label: "พิพิธภัณฑ์เอ็งกอ รร.บุญญวิทยาคาร", value: "assets/images/engkor-museum-mask.jpg" },
    { label: "เบื้องหลังเพ้นท์หน้าเอ็งกอ", value: "assets/images/engkor-facepaint-1.jpg" },
    { label: "ถนนโคมแดงเทศกาลไหว้พระจันทร์", value: "assets/images/engkor-lantern-street.jpg" },
    { label: "ขบวนแห่สิงโต-มังกรทอง", value: "assets/images/engkor-lion-parade.jpg" },
    { label: "ร้านวิไลภัณฑ์ ตลาดจักสาน", value: "assets/images/basketry-vilaiphan.jpg" },
    { label: "คลังเครื่องจักสานไม้ไผ่", value: "assets/images/basketry-inside-shop.jpg" },
    { label: "ลวดลายจักสานไม้ไผ่", value: "assets/images/bamboo-weave-bg.jpg" },
    { label: "ข้าวมันไก่ข้างศาลเจ้า (พนัสชวนชิม)", value: "assets/images/food-khaomankai-sauce.jpg" },
    { label: "ร้านนำไทย กาแฟโบราณ 80 ปี", value: "assets/images/food-namthai-80yr.jpg" },
    { label: "ร้านโกหลิ่น กาแฟโบราณ & ไข่ลวก", value: "assets/images/food-kolin-coffee.jpg" },
    { label: "ข้าวหมูแดง & ราดหน้ายกล้อ เจ๊กอ้วน", value: "assets/images/food-radna-mudaeng.jpg" },
    { label: "หอยทอดเจ้เตียง พนัสนิคม", value: "assets/images/food-jetiang-wok.jpg" },
    { label: "ทีมเยาวชนลงพื้นที่ครั้งที่ 1", value: "assets/images/field-r1-team.jpg" },
    { label: "เยาวชนลงพื้นที่ครั้งที่ 2", value: "assets/images/field-r2-youth-review.jpg" },
    { label: "เวที Workshop เยาวชน", value: "assets/images/field-r2-workshop.jpg" },
    { label: "ฟิกเกอร์ 108 ผู้กล้าเอ็งกอ", value: "assets/images/engkor-figurines-youth.jpg" }
  ];

  const state = {
    activeDistrictId: DATA.districts[0]?.id || "",
    activeMapFilter: "all",
    selectedSpotId: DATA.spots[0]?.id || "",
    activeFoodFilter: "all",
    activeGalleryFilter: "all",
    lightboxIndex: 0,
    filteredGallery: DATA.gallery.slice(),
    tripSpotIds: loadStorage(STORAGE_KEYS.trip, []),
    quiz: {
      index: 0,
      score: 0,
      answered: false
    },
    adminTab: "districts",
    adminEditIndex: null,
    isAdmin: sessionStorage.getItem(STORAGE_KEYS.adminAuth) === "1"
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function makeSlug(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function persistCmsAndSync(toastMsg) {
    rebuildLookups();
    // Clean orphaned trip IDs
    state.tripSpotIds = state.tripSpotIds.filter((id) => Boolean(SPOT_MAP[id]));
    saveStorage(STORAGE_KEYS.trip, state.tripSpotIds);

    // Ensure valid active selections
    if (!DISTRICT_MAP[state.activeDistrictId]) {
      state.activeDistrictId = DATA.districts[0]?.id || "";
    }
    if (state.activeMapFilter !== "all" && !DISTRICT_MAP[state.activeMapFilter]) {
      state.activeMapFilter = "all";
    }
    if (!SPOT_MAP[state.selectedSpotId]) {
      state.selectedSpotId = DATA.spots[0]?.id || "";
    }

    saveStorage(STORAGE_KEYS.cmsData, DATA);
    BACKUP?.takeDailySnapshot("admin-edit", { markCmsUpdated: true, passcode: ACTIVE_ADMIN_PASSCODE });
    syncCmsToCloud();
    syncAllViews();
    if (document.getElementById("admin-console-dialog")?.open) {
      renderAdminConsole();
    }
    if (toastMsg) showToast(toastMsg);
  }

  function syncAllViews() {
    updateHeroStats();
    renderHeroDistrictBar();
    renderYouthReels();
    renderMapFilterBar();
    renderMapPins();
    renderMapInspector(SPOT_MAP[state.selectedSpotId] || null);
    renderDistrictTabs();
    renderActiveDistrictPanel();
    renderFieldReports();
    if (state.quiz.index > DATA.quizQuestions.length) {
      state.quiz = { index: 0, score: 0, answered: false };
    }
    renderQuiz();
    renderGalleryFilters();
    renderGallery();
    renderSocialHighlights();
    renderFooterDistrictLinks();
    updateTripCounter();
  }

  function updateHeroStats() {
    const dStat = document.getElementById("hero-stat-districts");
    const sStat = document.getElementById("hero-stat-spots");
    if (dStat) dStat.textContent = `${DATA.districts.length} ${t("unitDistricts")}`;
    if (sStat) sStat.textContent = `${DATA.spots.length}+ ${t("unitSpots")}`;
  }

  /* ------------------------------------------------------------------------
     1. Navigation, Mobile Drawer, Scrollspy & Reveal Animations
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu-toggle");
    const brandBtn = document.getElementById("brand-menu-trigger");
    const navList = document.getElementById("primary-nav");
    const backdrop = document.getElementById("nav-backdrop");
    const mobileMq = window.matchMedia("(max-width: 1080px)");

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 36);
    };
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

    // Clicking the left brand/logo trigger opens the Left Navigation Drawer on ALL screen sizes
    brandBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      toggleMenu();
    });

    navList?.querySelectorAll("[data-close-nav]").forEach((btn) => {
      btn.addEventListener("click", () => setMenuOpen(false));
    });

    backdrop?.addEventListener("click", () => setMenuOpen(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navList?.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });

    navList?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.getElementById("mobile-trip-btn")?.addEventListener("click", () => {
      setMenuOpen(false);
      renderTripDialog();
      document.getElementById("trip-dialog")?.showModal();
    });

    document.getElementById("mobile-admin-btn")?.addEventListener("click", () => {
      setMenuOpen(false);
      openAdminEntry();
    });

    // Voice Fullscreen Poster Lightbox (3 Facebook Spotlight Cards)
    const voiceDialog = document.getElementById("voice-lightbox-dialog");
    const voiceImg = document.getElementById("voice-lightbox-img");
    const voiceTitle = document.getElementById("voice-lightbox-title");
    const voiceName = document.getElementById("voice-lightbox-name");
    const voiceRole = document.getElementById("voice-lightbox-role");
    const voiceFbLink = document.getElementById("voice-lightbox-fb-link");

    document.querySelectorAll("[data-voice-zoom]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        if (!voiceDialog || !voiceImg) return;
        const src = trigger.getAttribute("data-voice-src") || "";
        const name = trigger.getAttribute("data-voice-name") || "";
        const role = trigger.getAttribute("data-voice-role") || "";
        const url = trigger.getAttribute("data-voice-url") || "#";
        voiceImg.src = src;
        voiceImg.alt = `${name} — ${role}`;
        if (voiceTitle) voiceTitle.textContent = name;
        if (voiceName) voiceName.textContent = name;
        if (voiceRole) voiceRole.textContent = role;
        if (voiceFbLink) voiceFbLink.href = url;
        voiceDialog.showModal();
      });
    });

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));

      const revealEls = document.querySelectorAll(".reveal");
      const revealer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revealer.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  function renderFooterDistrictLinks() {
    const host = document.getElementById("footer-district-links");
    if (!host) return;
    if (DATA.districts.length === 0) {
      host.innerHTML = `<li style="font-size:0.86rem;opacity:0.65;">${escapeHtml(pickLang("ยังไม่มีข้อมูลย่านวัฒนธรรม", "No districts available yet", "暂无文化街区信息"))}</li>`;
      return;
    }
    host.innerHTML = DATA.districts
      .map((d) => {
        const ld = locDistrict(d);
        return `<li><a href="#districts-explorer" data-jump-district="${escapeHtml(d.id)}">${escapeHtml(ld.code)} ${escapeHtml(ld.name)}</a></li>`;
      })
      .join("");

    host.querySelectorAll("[data-jump-district]").forEach((el) => {
      el.addEventListener("click", () => {
        const dId = el.getAttribute("data-jump-district");
        if (dId) selectDistrict(dId);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Quick-Jump District Bar
     ------------------------------------------------------------------------ */
  function renderHeroDistrictBar() {
    const host = document.getElementById("hero-districts-bar");
    if (!host) return;
    host.innerHTML = DATA.districts
      .map((d) => {
        const ld = locDistrict(d);
        const subText = currentLang() === "en" ? ld.badge : ld.enName;
        return `
        <button type="button" class="hero-district-card" data-hero-district="${escapeHtml(d.id)}">
          <img class="hero-district-thumb" src="${escapeHtml(ld.heroImage)}" alt="${escapeHtml(ld.name)}" width="54" height="54" />
          <span class="hero-district-meta">
            <span class="hero-district-num">${escapeHtml(t("districtPrefix"))} ${escapeHtml(ld.code)}</span>
            <span class="hero-district-name" style="display:block">${escapeHtml(ld.name)}</span>
            <span class="hero-district-sub" style="display:block">${escapeHtml(subText)}</span>
          </span>
        </button>
      `;
      })
      .join("");

    host.querySelectorAll("[data-hero-district]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dId = btn.getAttribute("data-hero-district");
        selectDistrict(dId);
        document.getElementById("districts-explorer")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     2B. Autoplay Youth Short-Form Cultural Videos Showcase (Sequential Loop)
     ------------------------------------------------------------------------ */
  const reelsCtrl = {
    activeIndex: 0,
    autoPlay: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    unmuted: false,
    inView: true,
    cards: [],
    videos: [],
    observer: null,
    masterBound: false
  };

  function updateReelsMasterUI() {
    const playBtn = document.getElementById("reels-toggle-play");
    const soundBtn = document.getElementById("reels-toggle-sound");

    if (playBtn) {
      playBtn.setAttribute("aria-pressed", String(reelsCtrl.autoPlay));
      playBtn.textContent = reelsCtrl.autoPlay ? t("reelsPauseAuto") : t("reelsResumeAuto");
    }
    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", String(reelsCtrl.unmuted));
      soundBtn.textContent = reelsCtrl.unmuted ? t("reelsSoundOff") : t("reelsSoundOn");
    }

    reelsCtrl.cards.forEach((card, i) => {
      const video = reelsCtrl.videos[i];
      const isActive = i === reelsCtrl.activeIndex;
      const isPlaying = Boolean(video && !video.paused && !video.ended);
      card.classList.toggle("is-active", isActive);
      card.classList.toggle("is-playing", isPlaying);

      const statusText = card.querySelector("[data-reel-status]");
      if (statusText) {
        statusText.textContent = isPlaying ? t("reelsStatusPlaying") : isActive ? t("reelsStatusReady") : t("reelsStatusClick");
      }

      const watchLabel = card.querySelector("[data-reel-watch]");
      if (watchLabel) {
        watchLabel.textContent = isPlaying ? t("reelsWatchPlaying") : t("reelsWatchClick");
      }

      const cardSoundBtn = card.querySelector("[data-reel-sound]");
      if (cardSoundBtn) {
        const soundOnHere = isActive && reelsCtrl.unmuted;
        cardSoundBtn.textContent = soundOnHere ? "🔊" : "🔇";
        cardSoundBtn.setAttribute("aria-label", soundOnHere ? t("reelsSoundOff") : t("reelsSoundOn"));
      }
    });
  }

  function playReelAt(index, options = {}) {
    const total = reelsCtrl.videos.length;
    if (!total) return;

    const targetIdx = ((index % total) + total) % total;
    const restart = options.restart !== false;
    reelsCtrl.activeIndex = targetIdx;

    reelsCtrl.videos.forEach((vid, i) => {
      const bar = reelsCtrl.cards[i]?.querySelector(".reel-progress-bar");
      if (i !== targetIdx) {
        vid.pause();
        vid.muted = true;
        if (bar) bar.style.width = "0%";
      }
    });

    const activeVideo = reelsCtrl.videos[targetIdx];
    if (!activeVideo) return;

    if (restart) {
      try {
        activeVideo.currentTime = 0;
      } catch {
        /* ignore if metadata not yet loaded */
      }
    }

    activeVideo.muted = !reelsCtrl.unmuted;
    const playPromise = activeVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback cleanly to muted autoplay if browser blocks unmuted autoplay
        if (!activeVideo.muted) {
          reelsCtrl.unmuted = false;
          activeVideo.muted = true;
          activeVideo.play().catch(() => {});
        }
        updateReelsMasterUI();
      });
    }
    updateReelsMasterUI();
  }

  function bindReelsMasterControls() {
    if (reelsCtrl.masterBound) return;
    reelsCtrl.masterBound = true;

    const playBtn = document.getElementById("reels-toggle-play");
    const soundBtn = document.getElementById("reels-toggle-sound");

    playBtn?.addEventListener("click", () => {
      reelsCtrl.autoPlay = !reelsCtrl.autoPlay;
      const activeVideo = reelsCtrl.videos[reelsCtrl.activeIndex];
      if (reelsCtrl.autoPlay) {
        playReelAt(reelsCtrl.activeIndex, { restart: false });
      } else if (activeVideo) {
        activeVideo.pause();
        updateReelsMasterUI();
      }
    });

    soundBtn?.addEventListener("click", () => {
      reelsCtrl.unmuted = !reelsCtrl.unmuted;
      const activeVideo = reelsCtrl.videos[reelsCtrl.activeIndex];
      if (activeVideo) {
        activeVideo.muted = !reelsCtrl.unmuted;
        if (activeVideo.paused) {
          reelsCtrl.autoPlay = true;
          activeVideo.play().catch(() => {});
        }
      }
      updateReelsMasterUI();
    });

    const section = document.getElementById("youth-reels");
    if (section && "IntersectionObserver" in window) {
      reelsCtrl.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            reelsCtrl.inView = entry.isIntersecting;
            const activeVideo = reelsCtrl.videos[reelsCtrl.activeIndex];
            if (!activeVideo) return;
            if (entry.isIntersecting && reelsCtrl.autoPlay) {
              playReelAt(reelsCtrl.activeIndex, { restart: false });
            } else if (!entry.isIntersecting) {
              activeVideo.pause();
              updateReelsMasterUI();
            }
          });
        },
        { threshold: 0.14 }
      );
      reelsCtrl.observer.observe(section);
    }
  }

  function renderYouthReels() {
    const grid = document.getElementById("youth-reels-grid");
    const reels = Array.isArray(DATA.youthReels) && DATA.youthReels.length ? DATA.youthReels : BASE_DATA.youthReels || [];
    if (!grid || !reels.length) return;

    bindReelsMasterControls();
    const resumeIdx = Math.min(Math.max(reelsCtrl.activeIndex, 0), reels.length - 1);

    grid.innerHTML = reels
      .map((rawReel, idx) => {
        const reel = locReel(rawReel);
        return `
        <article class="reel-card ${idx === resumeIdx ? "is-active" : ""}" data-reel-index="${idx}" tabindex="0" aria-label="${escapeHtml(reel.title)}">
          <div class="reel-media">
            <video
              class="reel-video"
              src="${escapeHtml(reel.videoSrc)}"
              poster="${escapeHtml(reel.poster)}"
              muted
              playsinline
              preload="${idx === resumeIdx ? "auto" : "metadata"}"
            ></video>

            <div class="reel-top-overlay">
              <span class="reel-badge">${escapeHtml(reel.badge || t("navReels"))}</span>
              <span class="reel-status-pill">
                <span class="reel-live-dot" aria-hidden="true"></span>
                <span data-reel-status>${idx === resumeIdx ? escapeHtml(t("reelsStatusReady")) : escapeHtml(t("reelsStatusClick"))}</span>
              </span>
            </div>

            <div class="reel-center-play" aria-hidden="true">
              <span class="reel-play-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>

            <div class="reel-media-bottom">
              <div class="reel-controls-row">
                <span class="reel-ep-overlay">${escapeHtml(reel.ep || `REEL 0${idx + 1}`)}</span>
                <button type="button" class="reel-sound-btn" data-reel-sound="${idx}" aria-label="${escapeHtml(t("reelsSoundOn"))}" title="${escapeHtml(t("reelsSoundOn"))}">🔇</button>
              </div>
              <div class="reel-progress-track">
                <div class="reel-progress-bar"></div>
              </div>
            </div>
          </div>

          <div class="reel-info">
            <h3>${escapeHtml(reel.title)}</h3>
            <p>${escapeHtml(reel.desc)}</p>
            <div class="reel-card-footer">
              <span class="reel-watch-label" data-reel-watch>${idx === resumeIdx ? escapeHtml(t("reelsWatchPlaying")) : escapeHtml(t("reelsWatchClick"))}</span>
              <a class="reel-ext-link" href="${escapeHtml(reel.externalUrl || "https://www.instagram.com/seed_storiesth/")}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("reelsOpenIg"))}</a>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    reelsCtrl.cards = Array.from(grid.querySelectorAll(".reel-card"));
    reelsCtrl.videos = reelsCtrl.cards.map((c) => c.querySelector("video"));
    reelsCtrl.activeIndex = resumeIdx;

    reelsCtrl.cards.forEach((card, idx) => {
      const video = reelsCtrl.videos[idx];
      const bar = card.querySelector(".reel-progress-bar");
      const soundBtn = card.querySelector("[data-reel-sound]");

      if (video) {
        video.addEventListener("play", updateReelsMasterUI);
        video.addEventListener("pause", updateReelsMasterUI);
        video.addEventListener("timeupdate", () => {
          if (bar && video.duration && Number.isFinite(video.duration)) {
            const pct = Math.min(100, (video.currentTime / video.duration) * 100);
            bar.style.width = `${pct.toFixed(1)}%`;
          }
        });
        video.addEventListener("ended", () => {
          if (bar) bar.style.width = "100%";
          if (reelsCtrl.autoPlay && reelsCtrl.inView) {
            playReelAt((idx + 1) % reelsCtrl.videos.length, { restart: true });
          } else {
            updateReelsMasterUI();
          }
        });
      }

      soundBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (reelsCtrl.activeIndex !== idx) {
          reelsCtrl.unmuted = true;
          reelsCtrl.autoPlay = true;
          playReelAt(idx, { restart: true });
        } else {
          reelsCtrl.unmuted = !reelsCtrl.unmuted;
          if (video) {
            video.muted = !reelsCtrl.unmuted;
            if (video.paused) {
              reelsCtrl.autoPlay = true;
              video.play().catch(() => {});
            }
          }
          updateReelsMasterUI();
        }
      });

      const activateCard = (e) => {
        if (e.target.closest("a") || e.target.closest("[data-reel-sound]")) return;
        if (reelsCtrl.activeIndex === idx && video && !video.paused) {
          reelsCtrl.autoPlay = false;
          video.pause();
          updateReelsMasterUI();
        } else {
          reelsCtrl.autoPlay = true;
          playReelAt(idx, { restart: reelsCtrl.activeIndex !== idx });
        }
      };

      card.addEventListener("click", activateCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateCard(e);
        }
      });
    });

    if (reelsCtrl.autoPlay) {
      playReelAt(resumeIdx, { restart: true });
    } else {
      updateReelsMasterUI();
    }
  }

  /* ------------------------------------------------------------------------
     3. Interactive 4-District SVG Cultural Map
     ------------------------------------------------------------------------ */
  function renderMapFilterBar() {
    const bar = document.getElementById("map-filter-bar");
    if (!bar) return;

    bar.innerHTML = `
      <button type="button" class="filter-chip ${state.activeMapFilter === "all" ? "active" : ""}" data-map-filter="all">
        <span>${escapeHtml(t("mapAllFilter"))} (${DATA.spots.length} ${escapeHtml(t("unitSpots"))})</span>
      </button>
      ${DATA.districts
        .map((d) => {
          const ld = locDistrict(d);
          return `
          <button type="button" class="filter-chip ${state.activeMapFilter === d.id ? "active" : ""}" data-map-filter="${escapeHtml(d.id)}">
            <span class="chip-dot" style="background:${escapeHtml(d.color)}"></span>
            <span>${escapeHtml(ld.name)}</span>
          </button>
        `;
        })
        .join("")}
    `;

    bar.querySelectorAll("[data-map-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-map-filter");
        state.activeMapFilter = filter;
        bar.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));

        if (filter !== "all") {
          const current = SPOT_MAP[state.selectedSpotId];
          if (!current || current.districtId !== filter) {
            const firstMatch = DATA.spots.find((s) => s.districtId === filter);
            if (firstMatch) state.selectedSpotId = firstMatch.id;
          }
        }
        renderMapPins();
        renderMapInspector(SPOT_MAP[state.selectedSpotId] || null);
      });
    });
  }

  function renderMapPins() {
    const layer = document.getElementById("map-pins-layer");
    if (!layer) return;

    const svgNS = "http://www.w3.org/2000/svg";
    layer.innerHTML = "";

    DATA.spots.forEach((spot, idx) => {
      const ls = locSpot(spot);
      const district = DISTRICT_MAP[spot.districtId];
      const ld = locDistrict(district);
      const pinColor = district?.color || "#C68B3C";
      const isSelected = spot.id === state.selectedSpotId;
      const isDimmed = state.activeMapFilter !== "all" && spot.districtId !== state.activeMapFilter;

      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("class", `map-pin${isSelected ? " is-selected" : ""}${isDimmed ? " is-dimmed" : ""}`);
      g.setAttribute("data-spot-id", spot.id);
      g.setAttribute("tabindex", isDimmed ? "-1" : "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${ls.name} — ${ld?.name || ls.districtName}`);

      const pulse = document.createElementNS(svgNS, "circle");
      pulse.setAttribute("class", "map-pin-pulse");
      pulse.setAttribute("cx", spot.mapX);
      pulse.setAttribute("cy", spot.mapY);
      pulse.setAttribute("r", "24");
      pulse.setAttribute("stroke", pinColor);
      g.appendChild(pulse);

      const core = document.createElementNS(svgNS, "g");
      core.setAttribute("class", "map-pin-core");
      core.setAttribute("filter", "url(#pinShadow)");

      const outer = document.createElementNS(svgNS, "circle");
      outer.setAttribute("cx", spot.mapX);
      outer.setAttribute("cy", spot.mapY);
      outer.setAttribute("r", isSelected ? "21" : "17");
      outer.setAttribute("fill", pinColor);
      outer.setAttribute("stroke", "#ffffff");
      outer.setAttribute("stroke-width", "3.8");
      core.appendChild(outer);

      const num = document.createElementNS(svgNS, "text");
      num.setAttribute("x", spot.mapX);
      num.setAttribute("y", spot.mapY + 5);
      num.setAttribute("text-anchor", "middle");
      num.setAttribute("fill", "#ffffff");
      num.setAttribute("font-size", isSelected ? "15" : "13.5");
      num.setAttribute("font-weight", "700");
      num.textContent = String(idx + 1);
      core.appendChild(num);

      g.appendChild(core);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("class", "map-pin-label");
      label.setAttribute("x", spot.mapX);
      label.setAttribute("y", spot.mapY + 38);
      label.setAttribute("text-anchor", "middle");
      const maxLen = currentLang() === "zh" ? 11 : 20;
      const shortTitle = ls.name.length > maxLen ? `${ls.name.slice(0, maxLen - 1)}…` : ls.name;
      label.textContent = shortTitle;
      g.appendChild(label);

      const activate = () => {
        state.selectedSpotId = spot.id;
        renderMapPins();
        renderMapInspector(spot);
      };

      g.addEventListener("click", activate);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });

      layer.appendChild(g);
    });
  }

  function renderMapInspector(spot) {
    const img = document.getElementById("inspector-img");
    const badge = document.getElementById("inspector-badge");
    const cat = document.getElementById("inspector-cat");
    const title = document.getElementById("inspector-title");
    const desc = document.getElementById("inspector-desc");
    const hl = document.getElementById("inspector-highlights");
    const time = document.getElementById("inspector-time");
    const detailBtn = document.getElementById("inspector-detail-btn");
    const tripBtn = document.getElementById("inspector-trip-btn");
    const mapsLink = document.getElementById("inspector-maps-link");

    if (!img) return;

    if (!spot) {
      img.src = "assets/images/logo-phanatvibes.png";
      img.alt = "พนัสนิคม";
      badge.textContent = "ยังไม่มีหมุดหมาย";
      badge.style.background = "#10263a";
      cat.textContent = "แผนที่พนัสนิคม";
      title.textContent = "ยังไม่มีหมุดหมายในแผนที่";
      desc.textContent = "แอดมินสามารถเพิ่มหมุดสถานที่ใหม่ได้ในศูนย์จัดการข้อมูล";
      hl.innerHTML = "";
      time.textContent = "🕒 กรุณาเพิ่มข้อมูลสถานที่";
      detailBtn.disabled = true;
      tripBtn.disabled = true;
      mapsLink.href = "#";
      return;
    }

    detailBtn.disabled = false;
    tripBtn.disabled = false;

    const ls = locSpot(spot);
    const district = DISTRICT_MAP[spot.districtId];
    const ld = locDistrict(district);
    const inTrip = state.tripSpotIds.includes(spot.id);

    img.src = ls.image;
    img.alt = ls.name;
    badge.textContent = ld?.name || ls.districtName;
    badge.style.background = district?.color || "#C68B3C";
    cat.textContent = ls.category;
    title.textContent = ls.name;
    desc.textContent = ls.shortDesc;
    hl.innerHTML = (ls.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    time.textContent = `${t("inspectorTimePrefix")} ${ls.time}`;
    mapsLink.href = ls.mapsUrl || "#";

    tripBtn.textContent = inTrip ? t("inspectorInTrip") : t("inspectorAddTrip");
    tripBtn.className = inTrip ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";

    detailBtn.onclick = () => openSpotDialog(spot.id);
    tripBtn.onclick = () => {
      toggleTripSpot(spot.id);
      renderMapInspector(spot);
    };
  }

  /* ------------------------------------------------------------------------
     4. 4-District Interactive Story Explorer
     ------------------------------------------------------------------------ */
  function renderDistrictTabs() {
    const tabsHost = document.getElementById("district-tabs");
    if (!tabsHost) return;

    if (DATA.districts.length === 0) {
      tabsHost.innerHTML = "";
      return;
    }

    tabsHost.innerHTML = DATA.districts
      .map((d) => {
        const ld = locDistrict(d);
        const selected = d.id === state.activeDistrictId;
        const subText = currentLang() === "en" ? ld.badge : ld.enName;
        return `
          <button
            type="button"
            class="district-tab"
            role="tab"
            id="tab-${escapeHtml(d.id)}"
            aria-selected="${selected}"
            aria-controls="panel-${escapeHtml(d.id)}"
            tabindex="${selected ? "0" : "-1"}"
            data-district-tab="${escapeHtml(d.id)}"
          >
            <span class="district-tab-code">
              <span class="chip-dot" style="background:${escapeHtml(d.color)}"></span>
              ${escapeHtml(t("districtPrefix"))} ${escapeHtml(ld.code)}
            </span>
            <span class="district-tab-title">${escapeHtml(ld.name)}</span>
            <span class="district-tab-en">${escapeHtml(subText)}</span>
          </button>
        `;
      })
      .join("");

    const tabButtons = Array.from(tabsHost.querySelectorAll('[role="tab"]'));
    tabButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => selectDistrict(btn.getAttribute("data-district-tab")));
      btn.addEventListener("keydown", (e) => {
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (index + 1) % tabButtons.length;
        if (e.key === "ArrowLeft") nextIdx = (index - 1 + tabButtons.length) % tabButtons.length;
        if (nextIdx !== null) {
          e.preventDefault();
          const target = tabButtons[nextIdx];
          selectDistrict(target.getAttribute("data-district-tab"));
          target.focus();
        }
      });
    });
  }

  function selectDistrict(districtId) {
    if (!DISTRICT_MAP[districtId]) return;
    state.activeDistrictId = districtId;
    renderDistrictTabs();
    renderActiveDistrictPanel();
  }

  function renderActiveDistrictPanel() {
    const host = document.getElementById("district-panel-host");
    if (!host) return;
    const dRaw = DISTRICT_MAP[state.activeDistrictId];

    if (!dRaw) {
      host.innerHTML = `
        <div class="district-panel" style="padding:2.5rem;text-align:center;">
          <h3 style="margin:0 0 0.5rem;font-family:var(--font-serif);color:var(--ink-navy);">${escapeHtml(pickLang("ยังไม่มีข้อมูลย่านวัฒนธรรม", "No cultural districts available yet", "暂无文化街区信息"))}</h3>
          <p style="margin:0;color:var(--ink-muted);">${escapeHtml(pickLang("เข้าสู่ระบบแอดมินเพื่อเพิ่มย่านวัฒนธรรมใหม่หรือคืนค่าข้อมูลเริ่มต้น", "Sign in to Admin CMS to add a district or restore defaults.", "请登录管理员后台添加街区或恢复默认数据。"))}</p>
        </div>
      `;
      return;
    }

    const d = locDistrict(dRaw);
    const districtSpots = DATA.spots.filter((s) => s.districtId === d.id);

    const culinarySection =
      d.id === "food"
        ? `
        <div class="food-directory-box">
          <div class="subgrid-header">
            <h4>${escapeHtml(t("foodDirTitle"))} (${DATA.culinaryDirectory.length} ${escapeHtml(t("foodUnit"))})</h4>
            <div class="food-filter-row" id="food-filter-row" role="group" aria-label="${escapeHtml(t("foodDirTitle"))}">
              <button type="button" class="filter-chip ${state.activeFoodFilter === "all" ? "active" : ""}" data-food-filter="all">${escapeHtml(t("foodFilterAll"))}</button>
              <button type="button" class="filter-chip ${state.activeFoodFilter === "legend" ? "active" : ""}" data-food-filter="legend">${escapeHtml(t("foodFilterLegend"))}</button>
              <button type="button" class="filter-chip ${state.activeFoodFilter === "coffee" ? "active" : ""}" data-food-filter="coffee">${escapeHtml(t("foodFilterCoffee"))}</button>
              <button type="button" class="filter-chip ${state.activeFoodFilter === "heritage" ? "active" : ""}" data-food-filter="heritage">${escapeHtml(t("foodFilterHeritage"))}</button>
            </div>
          </div>
          <div class="food-cards-grid" id="food-cards-grid">
            ${renderFoodDirectoryCards(state.activeFoodFilter)}
          </div>
        </div>
      `
        : "";

    host.setAttribute("aria-labelledby", `tab-${d.id}`);
    host.innerHTML = `
      <article class="district-panel" id="panel-${escapeHtml(d.id)}">
        <div class="district-hero-band">
          <div class="district-hero-photo">
            <img src="${escapeHtml(d.heroImage)}" alt="${escapeHtml(d.name)}" />
            <div class="district-hero-photo-caption">
              <span>${escapeHtml(d.badge)}</span>
              <span>${escapeHtml(t("districtRootsPrefix"))} ${escapeHtml(d.roots)}</span>
            </div>
          </div>

          <div class="district-hero-copy">
            <span class="district-pill" style="background:${escapeHtml(d.color)}">${escapeHtml(t("districtPrefix"))} ${escapeHtml(d.code)} • ${escapeHtml(currentLang() === "en" ? d.badge : d.enName)}</span>
            <h3>${escapeHtml(d.name)}</h3>
            <p class="district-tagline">${escapeHtml(d.tagline)}</p>
            <div class="district-meta-chips">
              <span class="meta-chip">🌿 ${escapeHtml(d.roots)}</span>
              <span class="meta-chip">🕒 ${escapeHtml(t("districtBestTimePrefix"))} ${escapeHtml(d.bestTime)}</span>
            </div>
            <p style="margin:0 0 1.2rem;font-size:0.95rem;color:var(--ink-muted);">${escapeHtml(d.summary)}</p>
            <div>
              <button type="button" class="btn btn-navy btn-sm" data-focus-map="${escapeHtml(d.id)}">
                ${escapeHtml(t("districtFocusMapBtn"))}
              </button>
            </div>
          </div>
        </div>

        <div class="district-story-body">
          <div class="story-paragraphs">
            <h4 style="margin:0 0 0.85rem;font-family:var(--font-serif);font-size:1.22rem;color:var(--ink-navy);">
              ${escapeHtml(t("districtStoryPrefix"))}${escapeHtml(d.name)}
            </h4>
            ${(d.storyParagraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          </div>

          <div class="highlights-stack">
            ${(d.culturalHighlights || [])
              .map(
                (item) => `
                <div class="highlight-item">
                  <h4>${escapeHtml(item.title)}</h4>
                  <p>${escapeHtml(item.desc)}</p>
                </div>
              `
              )
              .join("")}
            ${
              d.creativeProduct && d.creativeProduct.title
                ? `
                <div class="creative-product-box">
                  <small>Creative Economy Concept • ${escapeHtml(d.creativeProduct.name || d.enName)}</small>
                  <h4>${escapeHtml(d.creativeProduct.title)}</h4>
                  <p>${escapeHtml(d.creativeProduct.desc)}</p>
                </div>
              `
                : ""
            }
          </div>
        </div>

        <div class="district-subgrid-section">
          <div class="subgrid-header">
            <h4>${escapeHtml(t("districtSpotsHeading"))} • ${escapeHtml(d.name)} (${districtSpots.length} ${escapeHtml(t("spotUnit"))})</h4>
            <span style="font-size:0.84rem;color:var(--ink-muted);">${escapeHtml(t("districtSpotsSub"))}</span>
          </div>

          ${
            districtSpots.length === 0
              ? `<p style="color:var(--ink-muted);font-size:0.92rem;">${escapeHtml(pickLang("ยังไม่มีหมุดเช็กอินในย่านนี้", "No landmarks in this district yet.", "该街区暂无打卡地标。"))}</p>`
              : `
              <div class="spots-grid">
                ${districtSpots
                  .map((rawSpot) => {
                    const spot = locSpot(rawSpot);
                    const inTrip = state.tripSpotIds.includes(spot.id);
                    return `
                      <article class="spot-card">
                        <div class="spot-card-img">
                          <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" loading="lazy" />
                          <span class="spot-card-tag">${escapeHtml(spot.category)}</span>
                        </div>
                        <div class="spot-card-body">
                          <h5>${escapeHtml(spot.name)}</h5>
                          <p>${escapeHtml(spot.shortDesc)}</p>
                          <div class="spot-card-actions">
                            <button type="button" class="btn btn-navy btn-sm" data-open-spot="${escapeHtml(spot.id)}">${escapeHtml(t("spotReadMore"))}</button>
                            <button type="button" class="btn ${inTrip ? "btn-primary" : "btn-outline"} btn-sm" data-toggle-trip="${escapeHtml(spot.id)}">
                              ${inTrip ? escapeHtml(t("spotInTripShort")) : escapeHtml(t("spotAddTripShort"))}
                            </button>
                          </div>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </div>
            `
          }

          ${culinarySection}
        </div>
      </article>
    `;

    host.querySelectorAll("[data-open-spot]").forEach((btn) => {
      btn.addEventListener("click", () => openSpotDialog(btn.getAttribute("data-open-spot")));
    });

    host.querySelectorAll("[data-toggle-trip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleTripSpot(btn.getAttribute("data-toggle-trip"));
        renderActiveDistrictPanel();
      });
    });

    const focusMapBtn = host.querySelector("[data-focus-map]");
    focusMapBtn?.addEventListener("click", () => {
      const dId = focusMapBtn.getAttribute("data-focus-map");
      const filterBtn = document.querySelector(`[data-map-filter="${dId}"]`);
      filterBtn?.click();
      document.getElementById("interactive-map")?.scrollIntoView({ behavior: "smooth" });
    });

    host.querySelectorAll("[data-food-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFoodFilter = btn.getAttribute("data-food-filter");
        host.querySelectorAll("[data-food-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        const grid = document.getElementById("food-cards-grid");
        if (grid) {
          grid.innerHTML = renderFoodDirectoryCards(state.activeFoodFilter);
          bindFoodCardClicks(grid);
        }
      });
    });

    bindFoodCardClicks(host);
  }

  function renderFoodDirectoryCards(filter) {
    const indexed = DATA.culinaryDirectory.map((item, idx) => ({ item, idx }));
    const items = filter === "all" ? indexed : indexed.filter((entry) => entry.item.filter === filter);

    if (items.length === 0) {
      return `<p style="color:var(--ink-muted);font-size:0.9rem;">${escapeHtml(pickLang("ยังไม่มีรายการอาหารในหมวดหมู่นี้", "No eateries in this category yet.", "该分类下暂无美食记录。"))}</p>`;
    }

    return items
      .map(({ item: rawItem, idx }) => {
        const item = locCulinary(rawItem, idx);
        return `
        <article class="food-card">
          <div class="food-card-thumb">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
            <span class="food-era-badge">${escapeHtml(item.era)}</span>
          </div>
          <div class="food-card-content">
            <h5>${escapeHtml(item.name)}</h5>
            <div class="food-signature">★ ${escapeHtml(item.signature)}</div>
            <p class="food-note">${escapeHtml(item.note)}</p>
            ${
              item.spotId && SPOT_MAP[item.spotId]
                ? `
                <div style="margin-top:auto;padding-top:0.55rem;">
                  <button type="button" class="btn btn-outline btn-sm" data-food-spot="${escapeHtml(item.spotId)}">${escapeHtml(t("foodSpotBtn"))}</button>
                </div>
              `
                : ""
            }
          </div>
        </article>
      `;
      })
      .join("");
  }

  function bindFoodCardClicks(container) {
    container.querySelectorAll("[data-food-spot]").forEach((btn) => {
      btn.addEventListener("click", () => openSpotDialog(btn.getAttribute("data-food-spot")));
    });
  }

  /* ------------------------------------------------------------------------
     5. Public Fieldwork Reports
     ------------------------------------------------------------------------ */
  function renderFieldReports() {
    const grid = document.getElementById("reports-grid");
    if (!grid) return;

    if (DATA.fieldReports.length === 0) {
      grid.innerHTML = `<p style="color:var(--ink-muted);">ยังไม่มีรายงานการลงพื้นที่ภาคสนาม</p>`;
      return;
    }

    grid.innerHTML = DATA.fieldReports
      .map((rawRep) => {
        const rep = locReport(rawRep);
        return `
        <article class="report-card">
          <div class="report-card-media">
            <img src="${escapeHtml(rep.coverImage)}" alt="${escapeHtml(rep.title)}" loading="lazy" />
            <span class="report-badge">${escapeHtml(rep.badge)}</span>
          </div>
          <div class="report-card-body">
            <div class="report-date">📅 ${escapeHtml(rep.date)}${rep.timeRange ? ` • ${escapeHtml(rep.timeRange)}` : ""}</div>
            <h3>${escapeHtml(rep.title)}</h3>
            <p>${escapeHtml(rep.subtitle)}</p>
            <div class="report-meta-line">👥 ${escapeHtml(rep.participants)}</div>
            <div>
              <button type="button" class="btn btn-navy btn-sm" data-open-report="${escapeHtml(rep.id)}">
                <span>${escapeHtml(t("reportOpenBtn"))}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-open-report]").forEach((btn) => {
      btn.addEventListener("click", () => openReportDialog(btn.getAttribute("data-open-report")));
    });
  }

  function openReportDialog(reportId) {
    const rawRep = DATA.fieldReports.find((r) => r.id === reportId);
    const dialog = document.getElementById("report-dialog");
    const title = document.getElementById("report-dialog-title");
    const body = document.getElementById("report-dialog-body");
    if (!rawRep || !dialog) return;

    const rep = locReport(rawRep);
    title.textContent = `${rep.badge} ${t("reportModalSuffix")}`;
    body.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">
        <span class="meta-chip">📅 ${escapeHtml(rep.date)}</span>
        ${rep.timeRange ? `<span class="meta-chip">🕒 ${escapeHtml(rep.timeRange)}</span>` : ""}
        <span class="meta-chip" style="background:var(--jade-soft);color:var(--jade);">${escapeHtml(t("reportPublicBadge"))}</span>
      </div>

      <h4 style="margin:0 0 0.45rem;font-family:var(--font-serif);font-size:1.35rem;color:var(--ink-navy);">
        ${escapeHtml(rep.title)}
      </h4>
      <p style="margin:0 0 1.2rem;color:var(--ink-muted);">${escapeHtml(rep.subtitle)}</p>

      <div style="display:grid;grid-template-columns:${(rep.gallery && rep.gallery.length === 4) ? "repeat(2,minmax(0,1fr))" : "repeat(auto-fit,minmax(210px,1fr))"};gap:0.85rem;margin-bottom:1.4rem;">
        ${(rep.gallery && rep.gallery.length ? rep.gallery : [{ src: rep.coverImage, caption: rep.title }])
          .map(
            (g) => `
            <figure style="margin:0;">
              <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" style="width:100%;height:${(rep.gallery && rep.gallery.length === 4) ? "215px" : "180px"};object-fit:cover;border-radius:14px;" />
              <figcaption style="font-size:0.8rem;color:var(--ink-muted);margin-top:0.4rem;line-height:1.45;">${escapeHtml(g.caption)}</figcaption>
            </figure>
          `
          )
          .join("")}
      </div>

      <div class="report-section-block">
        <h4>${escapeHtml(t("reportLocHeading"))}</h4>
        <p style="margin:0 0 0.6rem;font-size:0.9rem;"><strong>${escapeHtml(t("reportNetworkLabel"))}</strong> ${escapeHtml(rep.participants)}</p>
        <ul style="margin:0;padding-left:1.2rem;font-size:0.9rem;display:grid;gap:0.3rem;">
          ${(rep.locations || []).map((loc) => `<li>${escapeHtml(loc)}</li>`).join("")}
        </ul>
      </div>

      ${
        rep.objectives && rep.objectives.length
          ? `
          <div class="report-section-block">
            <h4>${escapeHtml(t("reportObjHeading"))}</h4>
            <ul style="margin:0;padding-left:1.2rem;font-size:0.9rem;display:grid;gap:0.3rem;">
              ${rep.objectives.map((obj) => `<li>${escapeHtml(obj)}</li>`).join("")}
            </ul>
          </div>
        `
          : ""
      }

      ${
        rep.keyFindings && rep.keyFindings.length
          ? `
          <div class="report-section-block">
            <h4>${escapeHtml(t("reportFindingsHeading"))}</h4>
            ${rep.keyFindings
              .map(
                (f) => `
                <div class="finding-card">
                  <strong>${escapeHtml(f.area)}</strong>
                  <p>${escapeHtml(f.finding)}</p>
                </div>
              `
              )
              .join("")}
          </div>
        `
          : ""
      }

      ${
        rep.outcomes && rep.outcomes.length
          ? `
          <div class="report-section-block" style="margin-bottom:0;">
            <h4>${escapeHtml(t("reportOutcomesHeading"))}</h4>
            <ul style="margin:0;padding-left:1.2rem;font-size:0.9rem;display:grid;gap:0.35rem;">
              ${rep.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
            </ul>
          </div>
        `
          : ""
      }
    `;

    dialog.showModal();
  }

  /* ------------------------------------------------------------------------
     6. Spot Detail Dialog
     ------------------------------------------------------------------------ */
  function openSpotDialog(spotId) {
    const rawSpot = SPOT_MAP[spotId];
    const dialog = document.getElementById("spot-dialog");
    const title = document.getElementById("spot-dialog-title");
    const body = document.getElementById("spot-dialog-body");
    if (!rawSpot || !dialog) return;

    const spot = locSpot(rawSpot);
    const district = DISTRICT_MAP[spot.districtId];
    const ld = locDistrict(district);
    const inTrip = state.tripSpotIds.includes(spot.id);

    title.textContent = spot.name;
    const mediaHtml =
      Array.isArray(spot.extraImages) && spot.extraImages.length >= 3
        ? `
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.75rem;margin-bottom:1.25rem;">
            ${spot.extraImages
              .map(
                (item) => `
                <figure style="margin:0;">
                  <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption || spot.name)}" style="width:100%;height:205px;object-fit:cover;border-radius:14px;" />
                  ${item.caption ? `<figcaption style="font-size:0.78rem;color:var(--ink-muted);margin-top:0.35rem;line-height:1.4;">${escapeHtml(item.caption)}</figcaption>` : ""}
                </figure>
              `
              )
              .join("")}
          </div>
        `
        : `
          <div class="modal-photo-pair">
            <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" />
            <img src="${escapeHtml(spot.secondaryImage || spot.image)}" alt="${escapeHtml(spot.subtitle || spot.name)}" />
          </div>
        `;
    body.innerHTML = `
      ${mediaHtml}

      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;margin-bottom:0.9rem;">
        <span class="district-pill" style="background:${escapeHtml(district?.color || "#C68B3C")};margin:0;">${escapeHtml(ld?.name || spot.districtName)}</span>
        <span class="meta-chip">${escapeHtml(spot.category)}</span>
        <span class="meta-chip">🕒 ${escapeHtml(spot.time)}</span>
      </div>

      <h4 style="margin:0 0 0.4rem;font-family:var(--font-serif);font-size:1.3rem;color:var(--ink-navy);">
        ${escapeHtml(spot.subtitle || spot.name)}
      </h4>
      <p style="margin:0 0 1.2rem;font-size:0.96rem;line-height:1.75;">${escapeHtml(spot.story)}</p>

      ${
        spot.highlights && spot.highlights.length
          ? `
          <div style="background:var(--bg-cream);padding:1rem 1.15rem;border-radius:14px;border:1px solid var(--border-subtle);margin-bottom:1.3rem;">
            <strong style="display:block;color:var(--ink-navy);margin-bottom:0.45rem;">${escapeHtml(t("spotModalHighlights"))}</strong>
            <ul class="inspector-highlights" style="margin:0;">
              ${spot.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
        `
          : ""
      }

      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
        <button type="button" class="btn ${inTrip ? "btn-primary" : "btn-navy"} btn-sm" id="modal-trip-toggle">
          ${inTrip ? escapeHtml(t("spotModalInTrip")) : escapeHtml(t("spotModalAddTrip"))}
        </button>
        ${
          spot.mapsUrl
            ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(spot.mapsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("spotModalMaps"))}</a>`
            : ""
        }
      </div>
    `;

    const tripToggle = document.getElementById("modal-trip-toggle");
    tripToggle?.addEventListener("click", () => {
      toggleTripSpot(spot.id);
      const nowIn = state.tripSpotIds.includes(spot.id);
      tripToggle.textContent = nowIn ? t("spotModalInTrip") : t("spotModalAddTrip");
      tripToggle.className = `btn ${nowIn ? "btn-primary" : "btn-navy"} btn-sm`;
    });

    dialog.showModal();
  }

  /* ------------------------------------------------------------------------
     7. Personal 1-Day Trip Planner ("ทริปพนัสนิคมของฉัน")
     ------------------------------------------------------------------------ */
  function updateTripCounter() {
    const count = String(state.tripSpotIds.length);
    const el = document.getElementById("trip-count");
    if (el) el.textContent = count;
    const mobEl = document.getElementById("mobile-trip-count");
    if (mobEl) mobEl.textContent = count;
  }

  function toggleTripSpot(spotId) {
    const rawSpot = SPOT_MAP[spotId];
    if (!rawSpot) return;
    const spot = locSpot(rawSpot);

    const idx = state.tripSpotIds.indexOf(spotId);
    if (idx === -1) {
      state.tripSpotIds.push(spotId);
      showToast(pickLang(`เพิ่ม “${spot.name}” ลงในทริปของคุณแล้ว`, `Added “${spot.name}” to your trip`, `已将“${spot.name}”加入您的行程`));
    } else {
      state.tripSpotIds.splice(idx, 1);
      showToast(pickLang(`นำ “${spot.name}” ออกจากทริปแล้ว`, `Removed “${spot.name}” from your trip`, `已将“${spot.name}”移出行程`));
    }

    saveStorage(STORAGE_KEYS.trip, state.tripSpotIds);
    updateTripCounter();
    if (state.selectedSpotId === spotId) {
      renderMapInspector(rawSpot);
    }
  }

  function renderTripDialog() {
    const body = document.getElementById("trip-dialog-body");
    if (!body) return;

    const spots = state.tripSpotIds.map((id) => SPOT_MAP[id]).filter(Boolean);
    if (spots.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:1.8rem 1rem;">
          <p style="font-size:2rem;margin:0 0 0.5rem;">🗺️</p>
          <h4 style="margin:0 0 0.45rem;font-family:var(--font-serif);color:var(--ink-navy);">${escapeHtml(t("tripEmptyTitle"))}</h4>
          <p style="margin:0 0 1.2rem;color:var(--ink-muted);font-size:0.93rem;">
            ${t("tripEmptyDescHtml")}
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="add-recommended-trip">
            ${escapeHtml(t("tripLoadRec"))}
          </button>
        </div>
      `;
      document.getElementById("add-recommended-trip")?.addEventListener("click", () => {
        const rec = [];
        DATA.districts.forEach((d) => {
          const first = DATA.spots.find((s) => s.districtId === d.id);
          if (first) rec.push(first.id);
        });
        state.tripSpotIds = rec;
        saveStorage(STORAGE_KEYS.trip, state.tripSpotIds);
        updateTripCounter();
        renderTripDialog();
        renderActiveDistrictPanel();
        renderMapInspector(SPOT_MAP[state.selectedSpotId] || null);
        showToast(pickLang("เพิ่มเส้นทางแนะนำครบทุกย่านเรียบร้อยแล้ว!", "Loaded recommended 4-district route!", "已加载四大街区推荐漫步路线！"));
      });
      return;
    }

    body.innerHTML = `
      <p style="margin:0 0 1rem;font-size:0.92rem;color:var(--ink-muted);">
        ${pickLang(
          `คุณเลือกไว้ทั้งหมด <strong>${spots.length} จุดเช็กอิน</strong> สามารถกดเปิดแผนที่นำทางของแต่ละจุด หรือจัดปรับรายการได้ตามต้องการ`,
          `You have selected <strong>${spots.length} landmarks</strong>. Open Google Maps navigation for any stop or customize your route below.`,
          `您已精选 <strong>${spots.length} 处打卡地标</strong>，可一键打开 Google 地图导航或自由调整行程。`
        )}
      </p>
      <div class="trip-list">
        ${spots
          .map((rawS, i) => {
            const s = locSpot(rawS);
            const ld = locDistrict(DISTRICT_MAP[rawS.districtId]);
            return `
            <div class="trip-item">
              <span style="font-weight:700;color:var(--gold);min-width:22px;">${i + 1}.</span>
              <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.name)}" />
              <div class="trip-item-info">
                <strong>${escapeHtml(s.name)}</strong>
                <span>${escapeHtml(ld?.name || s.districtName)} • ${escapeHtml(s.time)}</span>
              </div>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <a class="btn btn-outline btn-sm" href="${escapeHtml(s.mapsUrl || "#")}" target="_blank" rel="noopener noreferrer">${escapeHtml(pickLang("แผนที่ ↗", "Map ↗", "地图 ↗"))}</a>
                <button type="button" class="btn btn-outline btn-sm" data-remove-trip="${escapeHtml(s.id)}" aria-label="${escapeHtml(t("tripRemove"))} ${escapeHtml(s.name)}">${escapeHtml(t("tripRemove"))}</button>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
      <div style="margin-top:1.25rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.65rem;">
        <button type="button" class="btn btn-outline btn-sm" id="clear-trip-btn">${escapeHtml(t("tripClear"))}</button>
        <button type="button" class="btn btn-navy btn-sm" data-close-dialog>${escapeHtml(pickLang("บันทึกและสำรวจต่อ", "Done & Continue", "保存并继续探索"))}</button>
      </div>
    `;

    body.querySelectorAll("[data-remove-trip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleTripSpot(btn.getAttribute("data-remove-trip"));
        renderTripDialog();
        renderActiveDistrictPanel();
      });
    });

    document.getElementById("clear-trip-btn")?.addEventListener("click", () => {
      state.tripSpotIds = [];
      saveStorage(STORAGE_KEYS.trip, []);
      updateTripCounter();
      renderTripDialog();
      renderActiveDistrictPanel();
      renderMapInspector(SPOT_MAP[state.selectedSpotId] || null);
      showToast(pickLang("ล้างรายการทริปทั้งหมดแล้ว", "Cleared all trip items", "已清空行程单"));
    });

    body.querySelectorAll("[data-close-dialog]").forEach((b) => {
      b.addEventListener("click", () => document.getElementById("trip-dialog")?.close());
    });
  }

  /* ------------------------------------------------------------------------
     8. Interactive Cultural Quiz ("คนพนัสตัวจริง!")
     ------------------------------------------------------------------------ */
  function renderQuiz() {
    const host = document.getElementById("quiz-card");
    if (!host) return;

    const total = DATA.quizQuestions.length;
    if (total === 0) {
      host.innerHTML = `<p style="margin:0;color:rgba(255,255,255,0.8);">${escapeHtml(pickLang("ยังไม่มีคำถามในเกมทายคำ", "No quiz questions available yet.", "暂无趣味问答题目。"))}</p>`;
      return;
    }

    if (state.quiz.index >= total) {
      const score = state.quiz.score;
      const ratio = score / total;
      let badgeTitle = t("quizRankStart");
      if (ratio >= 0.8) {
        badgeTitle = t("quizRankTop");
      } else if (ratio >= 0.4) {
        badgeTitle = t("quizRankMid");
      }

      host.innerHTML = `
        <div class="quiz-result-box">
          <div class="quiz-score-circle">${score}/${total}</div>
          <div style="color:var(--gold-light);font-size:0.82rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">
            PHANAT EXPLORER BADGE
          </div>
          <h3 style="margin:0.3rem 0 0.55rem;font-family:var(--font-serif);font-size:1.5rem;color:#fff;">
            ${escapeHtml(badgeTitle)}
          </h3>
          <p style="margin:0 auto 1.35rem;max-width:44ch;color:rgba(255,255,255,0.84);font-size:0.95rem;">
            ${escapeHtml(t("quizResultDesc"))}
          </p>
          <div style="display:flex;gap:0.7rem;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="quiz-restart">${escapeHtml(t("quizReplay"))}</button>
            <a class="btn btn-glass btn-sm" href="#newsletter-connect">${escapeHtml(pickLang("ติดตามคลิปเกมเพิ่มเติมที่ SEED Stories", "Follow SEED Stories for More", "关注 SEED Stories 观看更多短片"))}</a>
          </div>
        </div>
      `;

      document.getElementById("quiz-restart")?.addEventListener("click", () => {
        state.quiz = { index: 0, score: 0, answered: false };
        renderQuiz();
      });
      return;
    }

    const q = locQuiz(DATA.quizQuestions[state.quiz.index], state.quiz.index);
    const progressPct = Math.round(((state.quiz.index + (state.quiz.answered ? 1 : 0)) / total) * 100);

    host.innerHTML = `
      <div class="quiz-progress-row">
        <span>${escapeHtml(t("quizQuestionPrefix"))} ${state.quiz.index + 1} / ${total} • ${escapeHtml(q.district)}</span>
        <span id="quiz-score-val">${escapeHtml(t("quizScorePrefix"))} ${state.quiz.score}</span>
      </div>
      <div class="quiz-bar-track" aria-hidden="true">
        <div class="quiz-bar-fill" id="quiz-bar-fill" style="width:${progressPct}%"></div>
      </div>
      <h3 class="quiz-question">${escapeHtml(q.q)}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
            <button type="button" class="quiz-option" data-quiz-opt="${idx}">
              ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
            </button>
          `
          )
          .join("")}
      </div>
      <div class="quiz-feedback" id="quiz-feedback" hidden></div>
    `;

    host.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quiz.answered) return;
        state.quiz.answered = true;
        const chosen = Number(btn.getAttribute("data-quiz-opt"));
        const isCorrect = chosen === q.answer;
        if (isCorrect) state.quiz.score += 1;

        const scoreEl = document.getElementById("quiz-score-val");
        if (scoreEl) scoreEl.textContent = `${t("quizScorePrefix")} ${state.quiz.score}`;
        const fillEl = document.getElementById("quiz-bar-fill");
        if (fillEl) fillEl.style.width = `${Math.round(((state.quiz.index + 1) / total) * 100)}%`;

        host.querySelectorAll("[data-quiz-opt]").forEach((b) => {
          const i = Number(b.getAttribute("data-quiz-opt"));
          b.disabled = true;
          if (i === q.answer) b.classList.add("is-correct");
          else if (i === chosen && !isCorrect) b.classList.add("is-wrong");
        });

        const fb = document.getElementById("quiz-feedback");
        fb.hidden = false;
        fb.innerHTML = `
          <strong style="display:block;color:${isCorrect ? "#7cf0b0" : "#ffaaa4"};margin-bottom:0.28rem;">
            ${isCorrect ? escapeHtml(t("quizCorrect")) : escapeHtml(t("quizWrong"))}
          </strong>
          <p style="margin:0 0 0.85rem;">${escapeHtml(q.explain)}</p>
          <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
            ${state.quiz.index + 1 < total ? escapeHtml(t("quizNext")) : escapeHtml(t("quizSeeScore"))}
          </button>
        `;

        document.getElementById("quiz-next-btn")?.addEventListener("click", () => {
          state.quiz.index += 1;
          state.quiz.answered = false;
          renderQuiz();
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Filterable Photo Gallery & Accessible Lightbox
     ------------------------------------------------------------------------ */
  function renderGalleryFilters() {
    const bar = document.getElementById("gallery-filters");
    if (!bar) return;

    const cats = [
      { id: "all", label: `${t("mapAllFilter")} (${DATA.gallery.length})` },
      ...DATA.districts.map((d) => ({ id: d.id, label: locDistrict(d).name })),
      { id: "field", label: t("galleryFilterField") }
    ];

    if (!cats.some((c) => c.id === state.activeGalleryFilter)) {
      state.activeGalleryFilter = "all";
    }

    bar.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="filter-chip ${state.activeGalleryFilter === c.id ? "active" : ""}" data-gallery-filter="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
      )
      .join("");

    bar.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeGalleryFilter = btn.getAttribute("data-gallery-filter");
        bar.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));
        renderGallery();
      });
    });
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    state.filteredGallery =
      state.activeGalleryFilter === "all"
        ? DATA.gallery.slice()
        : DATA.gallery.filter((item) => item.category === state.activeGalleryFilter);

    if (state.filteredGallery.length === 0) {
      grid.innerHTML = `<p style="color:var(--ink-muted);">${escapeHtml(pickLang("ยังไม่มีภาพถ่ายในหมวดหมู่นี้", "No photos in this category yet.", "该分类下暂无照片。"))}</p>`;
      return;
    }

    grid.innerHTML = state.filteredGallery
      .map((rawItem, idx) => {
        const item = locPhoto(rawItem);
        return `
        <button type="button" class="gallery-item" data-lightbox-idx="${idx}" aria-label="${escapeHtml(item.caption)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
          <span class="gallery-overlay">
            <span class="gallery-tag">${escapeHtml(item.label)}</span>
            <span class="gallery-caption">${escapeHtml(item.caption)}</span>
          </span>
        </button>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-lightbox-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-lightbox-idx")));
      });
    });
  }

  function openLightbox(index) {
    const dialog = document.getElementById("lightbox-dialog");
    if (!dialog || state.filteredGallery.length === 0) return;

    state.lightboxIndex = (index + state.filteredGallery.length) % state.filteredGallery.length;
    const item = locPhoto(state.filteredGallery[state.lightboxIndex]);

    document.getElementById("lightbox-title").textContent = `${t("lightboxTitlePrefix")} (${state.lightboxIndex + 1} / ${state.filteredGallery.length})`;
    const img = document.getElementById("lightbox-img");
    img.src = item.src;
    img.alt = item.caption;
    document.getElementById("lightbox-tag").textContent = item.label;
    document.getElementById("lightbox-caption").textContent = item.caption;

    if (!dialog.open) dialog.showModal();
  }

  function initLightboxControls() {
    const dialog = document.getElementById("lightbox-dialog");
    document.getElementById("lightbox-prev")?.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));

    dialog?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     10. Social Highlights & Email Newsletter Form
     ------------------------------------------------------------------------ */
  function renderSocialHighlights() {
    const host = document.getElementById("social-reels-grid");
    if (!host) return;

    if (DATA.socialHighlights.length === 0) {
      host.innerHTML = `<p style="font-size:0.84rem;color:rgba(255,255,255,0.72);margin:0;">${escapeHtml(pickLang("ยังไม่มีผลงานเด่นที่ปักหมุดไว้", "No pinned highlights yet.", "暂无精选动态。"))}</p>`;
      return;
    }

    host.innerHTML = DATA.socialHighlights
      .map((rawItem, idx) => {
        const item = locSocial(rawItem, idx);
        return `
        <a class="reel-mini-card" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="reel-mini-info">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.platform)} • ${escapeHtml(item.views)} ↗</span>
          </span>
        </a>
      `;
      })
      .join("");
  }

  function initNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    const emailInput = document.getElementById("newsletter-email");
    const nameInput = document.getElementById("newsletter-name");
    const errorEl = document.getElementById("newsletter-email-error");
    const successBox = document.getElementById("newsletter-success");
    if (!form) return;

    const renderSavedSubscription = (sub) => {
      form.hidden = true;
      successBox.hidden = false;
      const topics = sub.interests?.length
        ? sub.interests.join(" • ")
        : pickLang("ข่าวสารวัฒนธรรมพนัสนิคมทั้งหมด", "All Phanat Nikhom cultural updates", "帕那尼空全部文化动态");
      successBox.innerHTML = `
        <h4>${escapeHtml(pickLang("🎉 ลงทะเบียนรับข่าวสารจากพนัสนิคมเรียบร้อยแล้ว!", "🎉 You’re subscribed to Phanat Nikhom updates!", "🎉 您已成功订阅帕那尼空文化资讯！"))}</h4>
        <p>
          ${pickLang(
            `ขอบคุณ${sub.name ? `คุณ <strong>${escapeHtml(sub.name)}</strong>` : ""} ที่ร่วมติดตามเรื่องราวของพนัสนิคม<br />อีเมลที่ลงทะเบียน: <strong>${escapeHtml(sub.email)}</strong><br />หัวข้อที่เลือก: ${escapeHtml(topics)}`,
            `Thank you${sub.name ? `, <strong>${escapeHtml(sub.name)}</strong>,` : ""} for following Phanat Nikhom!<br />Registered email: <strong>${escapeHtml(sub.email)}</strong><br />Topics: ${escapeHtml(topics)}`,
            `感谢${sub.name ? ` <strong>${escapeHtml(sub.name)}</strong> ` : ""}关注帕那尼空文化故事！<br />订阅邮箱：<strong>${escapeHtml(sub.email)}</strong><br />关注主题：${escapeHtml(topics)}`
          )}
        </p>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="newsletter-edit-btn">${escapeHtml(pickLang("แก้ไขข้อมูลหรือลงทะเบียนอีเมลอื่น", "Edit / Use Another Email", "修改或更换订阅邮箱"))}</button>
          <a class="btn btn-navy btn-sm" href="${DATA.socialLinks.igSeedStories}" target="_blank" rel="noopener noreferrer">${escapeHtml(pickLang("ติดตาม IG SEED Stories ↗", "Follow IG SEED Stories ↗", "关注 IG SEED Stories ↗"))}</a>
        </div>
      `;

      document.getElementById("newsletter-edit-btn")?.addEventListener("click", () => {
        form.hidden = false;
        successBox.hidden = true;
        emailInput.value = sub.email;
        nameInput.value = sub.name || "";
        emailInput.focus();
      });
    };

    refreshNewsletterLocalization = () => {
      const saved = loadStorage(STORAGE_KEYS.newsletter, null);
      if (saved && saved.email && !successBox.hidden) {
        renderSavedSubscription(saved);
      }
    };

    const existing = loadStorage(STORAGE_KEYS.newsletter, null);
    if (existing && existing.email) {
      renderSavedSubscription(existing);
    }

    emailInput.addEventListener("input", () => {
      emailInput.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const name = nameInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (!email) {
        emailInput.setAttribute("aria-invalid", "true");
        errorEl.textContent = pickLang("กรุณากรอกอีเมลของคุณเพื่อรับข่าวสารจากพนัสนิคม", "Please enter your email address to subscribe.", "请输入您的电子邮箱地址以完成订阅。");
        emailInput.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        emailInput.setAttribute("aria-invalid", "true");
        errorEl.textContent = pickLang("รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง (เช่น name@example.com)", "Please enter a valid email address (e.g. name@example.com).", "电子邮箱格式不正确，请重新检查（例如 name@example.com）。");
        emailInput.focus();
        return;
      }

      const interests = Array.from(form.querySelectorAll('input[name="interest"]:checked')).map((el) => el.value);
      const record = {
        email,
        name,
        interests,
        subscribedAt: new Date().toISOString()
      };

      // Upsert into subscribers directory so admin can manage all emails
      const existingIdx = SUBSCRIBERS.findIndex((s) => s.email.toLowerCase() === email.toLowerCase());
      if (existingIdx >= 0) SUBSCRIBERS[existingIdx] = record;
      else SUBSCRIBERS.unshift(record);
      saveStorage(STORAGE_KEYS.subscribers, SUBSCRIBERS);
      saveStorage(STORAGE_KEYS.newsletter, record);
      if (HAS_API) {
        apiPost({ action: "registerNewsletter", record })
          .then((res) => {
            showToast(res && res.ok
              ? pickLang("บันทึกอีเมลรับข่าวสารลง Google Sheets เรียบร้อยแล้ว!", "Subscribed and saved to Google Sheets!", "已成功订阅并保存至云端！")
              : pickLang("ลงทะเบียนรับข่าวสารเรียบร้อยแล้ว!", "Subscribed to Phanat Nikhom updates!", "已成功订阅帕那尼空资讯！"));
          })
          .catch(() => showToast(pickLang("ลงทะเบียนรับข่าวสารเรียบร้อยแล้ว!", "Subscribed to Phanat Nikhom updates!", "已成功订阅帕那尼空资讯！")));
      } else {
        showToast(pickLang("ลงทะเบียนรับข่าวสารพนัสนิคมเรียบร้อยแล้ว!", "Subscribed to Phanat Nikhom updates!", "已成功订阅帕那尼空资讯！"));
      }

      renderSavedSubscription(record);
      if (document.getElementById("admin-console-dialog")?.open && state.adminTab === "subscribers") {
        renderAdminConsole();
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Admin Authentication (Passcode: 3018) & Full Dataset CMS
     ------------------------------------------------------------------------ */
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("อ่านไฟล์ภาพไม่สำเร็จ"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("ไฟล์นี้ไม่ใช่รูปภาพที่รองรับ"));
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderImagePickerField(idPrefix, defaultSrc) {
    const hasMatch = CURATED_IMAGES.some((img) => img.value === defaultSrc);
    return `
      <div class="admin-img-picker">
        <img class="admin-img-preview" id="${idPrefix}-preview" src="${escapeHtml(defaultSrc)}" alt="ตัวอย่างภาพ" />
        <select class="form-input" id="${idPrefix}-select" aria-label="เลือกภาพจากคลังโครงการ">
          ${hasMatch ? "" : `<option value="${escapeHtml(defaultSrc)}" selected>— ใช้ภาพปัจจุบัน / ภาพที่อัปโหลด —</option>`}
          ${CURATED_IMAGES.map(
            (img) =>
              `<option value="${escapeHtml(img.value)}" ${img.value === defaultSrc ? "selected" : ""}>${escapeHtml(img.label)}</option>`
          ).join("")}
        </select>
        <input class="form-input" id="${idPrefix}-url" name="image" type="text" value="${escapeHtml(defaultSrc)}" placeholder="หรือวางลิงก์ภาพ https://... / assets/images/..." />
        <input class="form-input" id="${idPrefix}-file" type="file" accept="image/*" aria-label="หรืออัปโหลดภาพจากเครื่อง" />
        <p class="admin-helper">เลือกภาพที่มีอยู่ วาง URL หรืออัปโหลดภาพใหม่จากเครื่องได้ทันที</p>
      </div>
    `;
  }

  function wireImagePicker(idPrefix) {
    const preview = document.getElementById(`${idPrefix}-preview`);
    const select = document.getElementById(`${idPrefix}-select`);
    const urlInput = document.getElementById(`${idPrefix}-url`);
    const fileInput = document.getElementById(`${idPrefix}-file`);
    if (!urlInput) return;

    select?.addEventListener("change", () => {
      urlInput.value = select.value;
      if (preview) preview.src = select.value;
    });

    urlInput.addEventListener("input", () => {
      const val = urlInput.value.trim();
      if (val && preview) preview.src = val;
    });

    fileInput?.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file);
        urlInput.value = dataUrl;
        if (preview) preview.src = dataUrl;
        showToast("อัปโหลดและย่อขนาดรูปภาพเรียบร้อยแล้ว");
      } catch (err) {
        showToast(err.message || "ไม่สามารถอัปโหลดรูปภาพได้");
      }
    });
  }

  function updateAdminChrome() {
    const triggerBtn = document.getElementById("open-admin-btn");
    const floatingBar = document.getElementById("admin-floating-bar");
    const isLocked = Boolean(SEC && SEC.isLocked());
    if (triggerBtn) {
      triggerBtn.classList.toggle("is-unlocked", state.isAdmin);
      triggerBtn.classList.toggle("is-locked", !state.isAdmin && isLocked);
      const lbl = triggerBtn.querySelector(".admin-btn-label");
      if (lbl) {
        lbl.textContent = state.isAdmin
          ? `${t("navAdmin")} ✓`
          : isLocked
          ? pickLang(`${t("navAdmin")} (ล็อก)`, `${t("navAdmin")} (Locked)`, `${t("navAdmin")}(已锁定)`)
          : t("navAdmin");
      }
    }
    if (floatingBar) {
      floatingBar.hidden = !state.isAdmin;
    }
  }

  function renderAdminLoginView() {
    const pinPanel = document.getElementById("admin-pin-panel");
    const lockedPanel = document.getElementById("admin-locked-panel");
    const statusBox = document.getElementById("admin-security-status");
    const pwdInput = document.getElementById("admin-password-input");
    const recInput = document.getElementById("admin-recovery-input");
    const errEl = document.getElementById("admin-login-error");
    const recErrEl = document.getElementById("admin-recovery-error");
    const titleEl = document.getElementById("admin-login-title");

    const secState = SEC ? SEC.getState() : { failedAttempts: 0, locked: false };
    const isLocked = Boolean(secState.locked);

    if (errEl) errEl.textContent = "";
    if (recErrEl) recErrEl.textContent = "";

    if (isLocked) {
      if (titleEl) {
        titleEl.textContent = pickLang(
          "🚨 ระบบแอดมินถูกปิดล็อกชั่วคราว",
          "🚨 Admin System Temporarily Disabled",
          "🚨 管理员系统已临时锁定"
        );
      }
      if (pinPanel) pinPanel.hidden = true;
      if (lockedPanel) lockedPanel.hidden = false;
      if (pwdInput) {
        pwdInput.value = "";
        pwdInput.disabled = true;
      }
      if (recInput) {
        recInput.disabled = false;
        recInput.value = "";
        recInput.removeAttribute("aria-invalid");
      }
      const lockedTimeEl = document.getElementById("admin-locked-meta");
      if (lockedTimeEl) {
        const alertEmail = SEC?.ALERT_EMAIL || "Sirirajyana@gmail.com";
        lockedTimeEl.textContent = pickLang(
          `ตรวจพบการกรอกรหัสผ่านผิดพลาด ${secState.failedAttempts} ครั้ง (เกิน 2 ครั้ง) ระบบได้ส่งแจ้งเตือนไปยัง ${alertEmail} และปิดการใช้งานแอดมินชั่วคราวจนกว่าจะยืนยันด้วยรหัสสำรอง`,
          `${secState.failedAttempts} failed attempts detected (exceeded limit of 2). An automated security alert was dispatched to ${alertEmail}. Enter the backup recovery key below to restore admin access.`,
          `检测到连续 ${secState.failedAttempts} 次密码错误（超过 2 次限制），系统已自动发送安全告警邮件至 ${alertEmail} 并暂时停用管理员入口，请输入备用恢复密钥解锁。`
        );
      }
    } else {
      if (titleEl) {
        titleEl.textContent = pickLang(
          "🔒 เข้าสู่ระบบผู้ดูแล (Admin)",
          "🔒 Administrator Sign In",
          "🔒 管理员安全登录"
        );
      }
      if (pinPanel) pinPanel.hidden = false;
      if (lockedPanel) lockedPanel.hidden = true;
      if (pwdInput) {
        pwdInput.disabled = false;
        pwdInput.value = "";
        pwdInput.removeAttribute("aria-invalid");
      }
      if (statusBox) {
        if (secState.failedAttempts > 0) {
          const alertEmail = SEC?.ALERT_EMAIL || "Sirirajyana@gmail.com";
          const remainingBeforeLock = Math.max(0, 3 - secState.failedAttempts);
          statusBox.hidden = false;
          statusBox.innerHTML = pickLang(
            `⚠️ <strong>แจ้งเตือนความปลอดภัย:</strong> มีการกรอกรหัสผิดแล้ว <strong>${secState.failedAttempts} ครั้ง</strong> — ระบบได้ส่งอีเมลแจ้งเตือนการละเมิดการเข้าถึงไปยัง <strong>${escapeHtml(alertEmail)}</strong> แล้ว (ผิดได้อีก ${remainingBeforeLock === 1 ? "0 ครั้ง — ครั้งถัดไปจะล็อกทันที!" : `${remainingBeforeLock - 1} ครั้งก่อนปิดล็อก`})`,
            `⚠️ <strong>Security Alert:</strong> <strong>${secState.failedAttempts} failed attempt(s)</strong> recorded. An unauthorized-access alert has been sent to <strong>${escapeHtml(alertEmail)}</strong>.`,
            `⚠️ <strong>安全警告：</strong>已记录 <strong>${secState.failedAttempts} 次</strong>密码错误，系统已向 <strong>${escapeHtml(alertEmail)}</strong> 发送告警通知。`
          );
        } else {
          statusBox.hidden = true;
          statusBox.innerHTML = "";
        }
      }
    }
    updateAdminChrome();
  }

  function openAdminEntry() {
    if (state.isAdmin) {
      renderAdminConsole();
      document.getElementById("admin-console-dialog")?.showModal();
      return;
    }
    const loginDialog = document.getElementById("admin-login-dialog");
    renderAdminLoginView();
    loginDialog?.showModal();
    setTimeout(() => {
      if (SEC && SEC.isLocked()) {
        document.getElementById("admin-recovery-input")?.focus();
      } else {
        document.getElementById("admin-password-input")?.focus();
      }
    }, 60);
  }

  function logoutAdmin() {
    state.isAdmin = false;
    state.adminEditIndex = null;
    ACTIVE_ADMIN_PASSCODE = "";
    sessionStorage.removeItem(STORAGE_KEYS.adminAuth);
    sessionStorage.removeItem("phanat_admin_pass_v1");
    document.getElementById("admin-console-dialog")?.close();
    updateAdminChrome();
    showToast("ออกจากระบบผู้ดูแล (Admin) แล้ว");
  }

  function exportUpdatedDataJs() {
    const headerComment =
      "/**\n * พนัสนิคม — เมืองมีชีวิตแห่ง 4 ย่านวัฒนธรรม (Exported from Admin CMS)\n * ข้อมูลสาธารณะสำหรับประชาชนทั่วไป (ไม่มีข้อมูลทางการเงิน)\n */\n\n";
    const payload = `${headerComment}window.PHANAT_DATA = ${JSON.stringify(DATA, null, 2)};\n`;
    const blob = new Blob([payload], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("ดาวน์โหลดไฟล์ data.js ฉบับล่าสุดเรียบร้อยแล้ว");
  }

  function exportSubscribersCsv() {
    if (SUBSCRIBERS.length === 0) {
      showToast("ยังไม่มีรายชื่ออีเมลสำหรับส่งออก");
      return;
    }
    const rows = [["Email", "Name", "Interests", "SubscribedAt"]];
    SUBSCRIBERS.forEach((s) => {
      rows.push([
        s.email || "",
        s.name || "",
        (s.interests || []).join(" | "),
        s.subscribedAt || ""
      ]);
    });
    const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "phanat-subscribers.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("ดาวน์โหลดไฟล์ CSV รายชื่ออีเมลแล้ว");
  }

  function bindEditButtons(container) {
    container.querySelectorAll("[data-edit-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminEditIndex = Number(btn.getAttribute("data-edit-idx"));
        renderAdminConsole();
        const bodyEl = document.getElementById("admin-console-body");
        if (bodyEl) bodyEl.scrollTop = 0;
      });
    });

    container.querySelectorAll("[data-cancel-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminEditIndex = null;
        renderAdminConsole();
      });
    });
  }

  function renderEditModeBanner(itemLabel) {
    return `
      <div class="admin-edit-banner">
        <span>✏️ กำลังแก้ไข: ${escapeHtml(itemLabel)}</span>
        <button type="button" class="btn btn-outline btn-sm" style="padding:0.25rem 0.65rem;font-size:0.78rem;" data-cancel-edit>ยกเลิก</button>
      </div>
    `;
  }

  function adjustEditIndexOnDelete(deletedIdx) {
    if (state.adminEditIndex === null) return;
    if (state.adminEditIndex === deletedIdx) state.adminEditIndex = null;
    else if (state.adminEditIndex > deletedIdx) state.adminEditIndex -= 1;
  }

  function bindTwoStepDelete(container, onConfirm) {
    container.querySelectorAll("[data-del-idx]").forEach((btn) => {
      let resetTimer = null;
      btn.addEventListener("click", () => {
        if (btn.dataset.armed === "1") {
          clearTimeout(resetTimer);
          const idx = Number(btn.getAttribute("data-del-idx"));
          adjustEditIndexOnDelete(idx);
          onConfirm(idx);
          return;
        }
        btn.dataset.armed = "1";
        btn.textContent = "ยืนยันลบ?";
        btn.style.background = "var(--vermilion)";
        btn.style.color = "#fff";
        resetTimer = setTimeout(() => {
          btn.dataset.armed = "0";
          btn.textContent = "ลบ";
          btn.style.background = "";
          btn.style.color = "";
        }, 6500);
      });
    });
  }

  function getAdminTabsConfig() {
    const secCount = SEC ? SEC.getState().alertLogs.length : 0;
    const backupInfo = BACKUP ? BACKUP.getBackupSummaryInfo() : { localCount: 0, websiteCount: 0 };
    return [
      { id: "districts", label: "4 ย่านวัฒนธรรม", count: DATA.districts.length },
      { id: "spots", label: "หมุดแผนที่", count: DATA.spots.length },
      { id: "culinaryDirectory", label: "ร้านพนัสชวนชิม", count: DATA.culinaryDirectory.length },
      { id: "fieldReports", label: "รายงานลงพื้นที่", count: DATA.fieldReports.length },
      { id: "quizQuestions", label: "คำถามทายคำ", count: DATA.quizQuestions.length },
      { id: "gallery", label: "คลังภาพ", count: DATA.gallery.length },
      { id: "socialHighlights", label: "ผลงานโซเชียล", count: DATA.socialHighlights.length },
      { id: "newsArticles", label: "📰 ข่าว/บทความ", count: Array.isArray(window.__PHANAT_ADMIN_NEWS) ? window.__PHANAT_ADMIN_NEWS.length : "Live" },
      { id: "subscribers", label: "อีเมลรับข่าวสาร", count: SUBSCRIBERS.length },
      { id: "dailyBackups", label: "💾 สำรองข้อมูลรายวัน", count: backupInfo.websiteCount + backupInfo.localCount },
      { id: "securityLogs", label: "🛡️ ความปลอดภัย & สถิติ", count: secCount }
    ];
  }

  function renderAdminConsole() {
    const tabsEl = document.getElementById("admin-tabs");
    const bodyEl = document.getElementById("admin-console-body");
    if (!tabsEl || !bodyEl) return;

    const tabs = getAdminTabsConfig();
    tabsEl.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="admin-tab-btn ${state.adminTab === t.id ? "active" : ""}"
          role="tab"
          aria-selected="${state.adminTab === t.id}"
          data-admin-tab="${t.id}"
        >
          <span>${t.label}</span>
          <span class="admin-tab-count">${t.count}</span>
        </button>
      `
      )
      .join("");

    tabsEl.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminTab = btn.getAttribute("data-admin-tab");
        state.adminEditIndex = null;
        renderAdminConsole();
      });
    });

    switch (state.adminTab) {
      case "districts":
        renderAdminDistricts(bodyEl);
        break;
      case "spots":
        renderAdminSpots(bodyEl);
        break;
      case "culinaryDirectory":
        renderAdminCulinary(bodyEl);
        break;
      case "fieldReports":
        renderAdminReports(bodyEl);
        break;
      case "quizQuestions":
        renderAdminQuiz(bodyEl);
        break;
      case "gallery":
        renderAdminGallery(bodyEl);
        break;
      case "socialHighlights":
        renderAdminSocial(bodyEl);
        break;
      case "newsArticles":
        renderAdminNewsArticles(bodyEl);
        break;
      case "subscribers":
        renderAdminSubscribers(bodyEl);
        break;
      case "dailyBackups":
        renderAdminDailyBackups(bodyEl);
        break;
      case "securityLogs":
        renderAdminSecurityLogs(bodyEl);
        break;
    }
  }

  function applyRestoredBundleToLiveState(restored, label) {
    if (restored?.cms) {
      [
        "districts",
        "spots",
        "culinaryDirectory",
        "fieldReports",
        "quizQuestions",
        "gallery",
        "socialHighlights",
        "youthReels"
      ].forEach((k) => {
        if (Array.isArray(restored.cms[k])) DATA[k] = restored.cms[k];
      });
    }
    if (Array.isArray(restored?.subscribers)) {
      SUBSCRIBERS = restored.subscribers;
      saveStorage(STORAGE_KEYS.subscribers, SUBSCRIBERS);
      syncSubscribersToCloud();
    }
    rebuildLookups();
    if (!DISTRICT_MAP[state.activeDistrictId]) state.activeDistrictId = DATA.districts[0]?.id || "";
    if (!SPOT_MAP[state.selectedSpotId]) state.selectedSpotId = DATA.spots[0]?.id || "";
    saveStorage(STORAGE_KEYS.cmsData, DATA);
    syncCmsToCloud();
    syncAllViews();
    window.PHANAT_ANALYTICS?.render();
    renderAdminConsole();
    showToast(`✅ กู้คืนข้อมูลและสถิติจาก ${label} เรียบร้อยแล้ว`);
  }

  function renderAdminDailyBackups(host) {
    const info = BACKUP
      ? BACKUP.getBackupSummaryInfo()
      : {
          latestDate: "-",
          localCount: 0,
          websiteCount: 0,
          cloudConnected: false,
          localBackups: [],
          websiteBackups: []
        };

    const formatCountsSummary = (c) => {
      if (!c) return "";
      return `4 ย่าน:${c.districts || 0} • หมุด:${c.spots || 0} • ทายคำ:${c.quizQuestions || 0} • รายงาน:${c.fieldReports || 0} • ภาพ:${c.gallery || 0}`;
    };

    const editingBackup = state.editingBackup || null; // { scope: "local" | "web", date: string }

    let editPanelHtml = "";
    if (editingBackup) {
      const targetItem =
        editingBackup.scope === "local"
          ? info.localBackups.find((x) => x.date === editingBackup.date)
          : info.websiteBackups.find((x) => x.date === editingBackup.date);

      if (targetItem) {
        editPanelHtml = `
          <form class="backup-edit-panel" id="backup-edit-form">
            <h5>✏️ แก้ไขจุดสำรอง ${editingBackup.scope === "local" ? "ในเครื่อง" : "บนเว็บไซต์"} • วันที่ ${escapeHtml(targetItem.date)}</h5>
            <label>
              ชื่อ / ป้ายกำกับจุดสำรอง (แสดงในรายการและรายงาน Excel)
              <input type="text" id="backup-edit-label" value="${escapeHtml(targetItem.label || "")}" placeholder="เช่น ก่อนอัปเดตเมนูใหม่ / สำรองหลังลงพื้นที่รอบ 3" />
            </label>
            <label>
              หมายเหตุเพิ่มเติม
              <textarea id="backup-edit-note" rows="2" placeholder="ระบุรายละเอียดการเปลี่ยนแปลงหรือบันทึกเพิ่มเติม...">${escapeHtml(targetItem.note || "")}</textarea>
            </label>
            ${
              editingBackup.scope === "local"
                ? `
              <label>
                ยอดเข้าชมในจุดสำรองนี้ (ตัวเลข)
                <input type="number" id="backup-edit-views" min="0" value="${Number(targetItem.totalViews || 0)}" />
              </label>
              <label style="display:flex;align-items:center;gap:0.45rem;font-weight:500;cursor:pointer;">
                <input type="checkbox" id="backup-edit-refresh" />
                <span>อัปเดตชุดข้อมูลในจุดสำรองนี้ให้ตรงกับข้อมูลล่าสุดตอนนี้ด้วย</span>
              </label>
            `
                : `<div style="font-size:0.75rem;color:var(--ink-muted);">หมายเหตุ: การแก้ไขชื่อ/หมายเหตุของชุดสำรองบนเว็บไซต์จะบันทึกไว้ในระบบแอดมินและรวมอยู่ในไฟล์รายงาน Excel ที่ส่งออกทันที</div>`
            }
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.2rem;">
              <button type="submit" class="btn btn-primary btn-sm">💾 บันทึกการแก้ไข</button>
              <button type="button" class="btn btn-outline btn-sm" id="backup-edit-cancel">ยกเลิก</button>
            </div>
          </form>
        `;
      }
    }

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card">
          <h4>💾 ศูนย์สำรองและกู้คืนข้อมูลรายวัน (Zero Data Loss)</h4>
          <div style="display:grid;gap:0.75rem;font-size:0.86rem;color:var(--ink-body);">
            <div style="padding:0.8rem 0.95rem;border-radius:12px;background:var(--jade-soft);border:1px solid rgba(46,94,68,0.28);color:#1d4430;">
              <strong>✅ ระบบป้องกันข้อมูลสูญหายทำงานอัตโนมัติ</strong><br />
              <span style="font-size:0.82rem;">ทุกการเพิ่ม/แก้ไข/ลบในแอดมิน (รวมคำถามทายคำ, จุดเช็กอิน, รายงาน) และยอดสถิติเข้าชม จะถูกสำรองลงจุดสำรองรายวันอัตโนมัติ และส่งออกเป็นรายงาน Excel (.xlsx) ได้ทุกเมื่อ</span>
            </div>

            <div style="padding:0.75rem 0.95rem;border-radius:12px;background:var(--bg-cream);border:1px solid var(--border-subtle);display:grid;gap:0.25rem;">
              <div><strong>สำรองข้อมูลล่าสุด:</strong> ${escapeHtml(info.latestDate)}</div>
              <div><strong>ชุดสำรองบนเว็บไซต์ (site-data/backups):</strong> ${info.websiteCount} วัน (อัตโนมัติทุกคืน 00:00 น. ผ่าน GitHub Actions)</div>
              <div><strong>จุดสำรองในเบราว์เซอร์ (อัปเดตทุกครั้งที่แก้ไข):</strong> ${info.localCount} วัน</div>
              <div><strong>Cloud Sync (ฐานข้อมูลกลางเรียลไทม์):</strong> ${info.cloudConnected ? `☁️ เชื่อมต่อแล้ว (${escapeHtml(API_LABEL)} — ซิงก์สถิติและข้อมูลแอดมินตรงกันทุกอุปกรณ์ + สำรองขึ้น GitHub ทุกเที่ยงคืน)` : "💾 ยังไม่ได้ตั้งค่า GAS_API_URL ใน config.js"}</div>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <button type="button" class="btn btn-primary btn-sm" id="backup-snapshot-now-btn">📸 สร้างจุดสำรองวันนี้ทันที</button>
              <button type="button" class="btn btn-excel btn-sm" id="backup-export-excel-btn">📊 ส่งออกรายงาน Excel (.xlsx)</button>
              <button type="button" class="btn btn-navy btn-sm" id="backup-export-full-btn">⬇ ดาวน์โหลดชุดสำรองทั้งหมด (.json)</button>
              <label class="btn btn-outline btn-sm" style="cursor:pointer;display:inline-flex;align-items:center;gap:0.35rem;">
                ⬆ นำเข้าไฟล์สำรอง (.json)
                <input type="file" id="backup-import-file-input" accept="application/json,.json" hidden />
              </label>
            </div>

            ${editPanelHtml}

            <div style="padding-top:0.55rem;border-top:1px solid var(--border-subtle);">
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:0.45rem;">ส่งออกไฟล์ข้อมูลสาธารณะแยกส่วนสำหรับวางในโฟลเดอร์ <code>site-data/</code> บน GitHub:</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                <button type="button" class="btn btn-outline btn-sm" id="backup-export-live-cms">📦 ส่งออก live-cms.json</button>
                <button type="button" class="btn btn-outline btn-sm" id="backup-export-live-analytics">📊 ส่งออก live-analytics.json</button>
              </div>
            </div>
          </div>
        </div>

        <div class="admin-card">
          <h4>📅 รายการสำรองข้อมูลย้อนหลังรายวัน (กู้คืน / Excel / แก้ไข / ลบ)</h4>

          <div class="backup-section-block">
            <div class="backup-section-head">
              <span>🌐 ชุดสำรองบนเว็บไซต์ (site-data/backups — ${info.websiteBackups.length} วัน)</span>
              ${
                info.hiddenWebsiteCount > 0
                  ? `<button type="button" class="btn btn-outline btn-sm" id="backup-unhide-web-btn" style="padding:0.2rem 0.55rem;font-size:0.73rem;">↺ แสดงที่ซ่อนทั้งหมด (${info.hiddenWebsiteCount})</button>`
                  : ""
              }
            </div>
            <div class="admin-item-list" style="max-height:260px;">
              ${
                info.websiteBackups.length === 0
                  ? `<p style="margin:0;font-size:0.82rem;color:var(--ink-muted);">${info.hiddenWebsiteCount > 0 ? "ซ่อนรายการชุดสำรองบนเว็บไซต์ไว้ทั้งหมด กดปุ่ม “แสดงที่ซ่อนทั้งหมด” ด้านบนเพื่อนำกลับมาแสดง" : "กำลังโหลดรายการจาก site-data/backups/manifest.json..."}</p>`
                  : info.websiteBackups
                      .map((b) => {
                        const isEd = editingBackup && editingBackup.scope === "web" && editingBackup.date === b.date;
                        return `
                        <div class="admin-item-row ${isEd ? "is-editing" : ""}">
                          <div class="admin-item-meta">
                            <strong>📅 ${escapeHtml(b.date)} ${b.label ? `• ${escapeHtml(b.label)}` : `(${escapeHtml(b.source || "website")})`}</strong>
                            ${b.note ? `<span class="backup-note-line">📝 ${escapeHtml(b.note)}</span>` : ""}
                            <span>${escapeHtml(formatCountsSummary(b.cmsCounts))} • ยอดเข้าชม ${Number(b.totalViews || 0).toLocaleString()}</span>
                          </div>
                          <div class="admin-row-actions">
                            <button type="button" class="btn btn-excel-soft btn-sm" data-excel-web="${escapeHtml(b.file)}" data-excel-date="${escapeHtml(b.date)}">📊 Excel</button>
                            <button type="button" class="btn btn-outline btn-sm" data-restore-web="${escapeHtml(b.file)}" data-restore-date="${escapeHtml(b.date)}">🔄 กู้คืน</button>
                            <button type="button" class="btn btn-outline btn-sm" data-edit-web="${escapeHtml(b.date)}">✏️ แก้ไข</button>
                            <button type="button" class="btn btn-danger-soft btn-sm" data-delete-web="${escapeHtml(b.date)}">🗑️ ลบ</button>
                          </div>
                        </div>
                      `;
                      })
                      .join("")
              }
            </div>
          </div>

          <div class="backup-section-block">
            <div class="backup-section-head">
              <span>💻 จุดสำรองรายวันในเครื่อง (${info.localBackups.length} วัน)</span>
            </div>
            <div class="admin-item-list" style="max-height:270px;">
              ${
                info.localBackups.length === 0
                  ? `<p style="margin:0;font-size:0.82rem;color:var(--ink-muted);">ยังไม่มีจุดสำรองในเครื่อง กดปุ่ม “สร้างจุดสำรองวันนี้ทันที” ด้านซ้ายได้เลย</p>`
                  : info.localBackups
                      .map((b) => {
                        const isEd = editingBackup && editingBackup.scope === "local" && editingBackup.date === b.date;
                        return `
                        <div class="admin-item-row ${isEd ? "is-editing" : ""}">
                          <div class="admin-item-meta">
                            <strong>📅 ${escapeHtml(b.date)} • ${escapeHtml(b.label || b.source)}</strong>
                            ${b.note ? `<span class="backup-note-line">📝 ${escapeHtml(b.note)}</span>` : ""}
                            <span>${escapeHtml(formatCountsSummary(b.cmsCounts))} • ยอดเข้าชม ${Number(b.totalViews || 0).toLocaleString()}</span>
                            <span style="font-size:0.74rem;color:var(--ink-muted);">บันทึกเมื่อ: ${escapeHtml(b.createdAt ? new Date(b.createdAt).toLocaleString("th-TH") : "-")}${b.updatedAt ? ` (แก้ไขล่าสุด ${new Date(b.updatedAt).toLocaleString("th-TH")})` : ""}</span>
                          </div>
                          <div class="admin-row-actions">
                            <button type="button" class="btn btn-excel-soft btn-sm" data-excel-local="${escapeHtml(b.date)}">📊 Excel</button>
                            <button type="button" class="btn btn-outline btn-sm" data-restore-local="${escapeHtml(b.date)}">🔄 กู้คืน</button>
                            <button type="button" class="btn btn-outline btn-sm" data-edit-local="${escapeHtml(b.date)}">✏️ แก้ไข</button>
                            <button type="button" class="btn btn-danger-soft btn-sm" data-delete-local="${escapeHtml(b.date)}">🗑️ ลบ</button>
                          </div>
                        </div>
                      `;
                      })
                      .join("")
              }
            </div>
          </div>
        </div>
      </div>
    `;

    // Refresh manifest from website asynchronously if empty
    if (BACKUP && info.websiteBackups.length === 0 && info.hiddenWebsiteCount === 0) {
      BACKUP.fetchWebsiteManifest().then((m) => {
        if (m && state.adminTab === "dailyBackups" && document.getElementById("admin-console-dialog")?.open) {
          renderAdminConsole();
        }
      });
    }

    document.getElementById("backup-snapshot-now-btn")?.addEventListener("click", () => {
      const snap = BACKUP?.takeDailySnapshot("admin-manual-snapshot", {
        markCmsUpdated: true,
        passcode: ACTIVE_ADMIN_PASSCODE
      });
      window.PHANAT_ANALYTICS?.render();
      renderAdminConsole();
      showToast(`📸 สร้างจุดสำรองประจำวันที่ ${snap?.backupDate || ""} เรียบร้อยแล้ว`);
    });

    document.getElementById("backup-export-excel-btn")?.addEventListener("click", () => {
      try {
        const fn = BACKUP?.exportFullExcelReport();
        if (fn) showToast(`📊 ส่งออกรายงาน Excel (${fn}) ครบ 6 ชีตเรียบร้อยแล้ว`);
      } catch (err) {
        showToast(`⚠️ ส่งออก Excel ไม่สำเร็จ: ${err.message || ""}`);
      }
    });

    document.getElementById("backup-export-full-btn")?.addEventListener("click", () => {
      const fn = BACKUP?.exportFullBackupJson();
      if (fn) showToast(`⬇ ดาวน์โหลดชุดสำรองทั้งหมด (${fn}) เรียบร้อยแล้ว`);
    });

    document.getElementById("backup-export-live-cms")?.addEventListener("click", () => {
      BACKUP?.exportPublicLiveCmsJson();
      showToast("📦 ดาวน์โหลด live-cms.json สำหรับโฟลเดอร์ site-data/ แล้ว");
    });

    document.getElementById("backup-export-live-analytics")?.addEventListener("click", () => {
      BACKUP?.exportPublicLiveAnalyticsJson();
      showToast("📊 ดาวน์โหลด live-analytics.json สำหรับโฟลเดอร์ site-data/ แล้ว");
    });

    document.getElementById("backup-unhide-web-btn")?.addEventListener("click", () => {
      BACKUP?.restoreHiddenWebsiteBackups();
      renderAdminConsole();
      showToast("↺ แสดงชุดสำรองบนเว็บไซต์ทั้งหมดกลับมาแล้ว");
    });

    document.getElementById("backup-edit-cancel")?.addEventListener("click", () => {
      state.editingBackup = null;
      renderAdminConsole();
    });

    document.getElementById("backup-edit-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!editingBackup || !BACKUP) return;
      const label = document.getElementById("backup-edit-label")?.value || "";
      const note = document.getElementById("backup-edit-note")?.value || "";
      try {
        if (editingBackup.scope === "local") {
          const totalViews = document.getElementById("backup-edit-views")?.value;
          const refreshDatasets = Boolean(document.getElementById("backup-edit-refresh")?.checked);
          BACKUP.updateLocalBackup(editingBackup.date, { label, note, totalViews, refreshDatasets });
          showToast(`✅ บันทึกการแก้ไขจุดสำรองในเครื่องวันที่ ${editingBackup.date} แล้ว`);
        } else {
          BACKUP.updateWebsiteBackupMeta(editingBackup.date, { label, note });
          showToast(`✅ บันทึกชื่อและหมายเหตุชุดสำรองวันที่ ${editingBackup.date} แล้ว`);
        }
        state.editingBackup = null;
        renderAdminConsole();
      } catch (err) {
        showToast(`⚠️ แก้ไขไม่สำเร็จ: ${err.message || ""}`);
      }
    });

    document.getElementById("backup-import-file-input")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file || !BACKUP) return;
      try {
        const parsed = await BACKUP.parseImportedBackupFile(file);
        const restored = BACKUP.applySnapshotRestore(parsed, {
          restoreCms: true,
          restoreAnalytics: true,
          restoreSubscribers: true
        });
        applyRestoredBundleToLiveState(restored, file.name);
      } catch (err) {
        showToast(`⚠️ นำเข้าไม่สำเร็จ: ${err.message || "ไฟล์ไม่ถูกต้อง"}`);
      }
    });

    host.querySelectorAll("[data-excel-local]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dateKey = btn.getAttribute("data-excel-local");
        if (!dateKey || !BACKUP) return;
        try {
          const fn = BACKUP.exportLocalBackupToExcel(dateKey);
          showToast(`📊 ส่งออกรายงาน Excel (${fn}) เรียบร้อยแล้ว`);
        } catch (err) {
          showToast(err.message || "ส่งออก Excel ไม่สำเร็จ");
        }
      });
    });

    host.querySelectorAll("[data-excel-web]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const url = btn.getAttribute("data-excel-web");
        const dateKey = btn.getAttribute("data-excel-date");
        if (!url || !BACKUP) return;
        try {
          const fn = await BACKUP.exportWebsiteBackupToExcel(url, dateKey);
          showToast(`📊 ส่งออกรายงาน Excel (${fn}) เรียบร้อยแล้ว`);
        } catch {
          showToast("⚠️ ไม่สามารถโหลดชุดสำรองจากเว็บไซต์เพื่อสร้าง Excel ได้");
        }
      });
    });

    host.querySelectorAll("[data-edit-local]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.editingBackup = { scope: "local", date: btn.getAttribute("data-edit-local") };
        renderAdminConsole();
      });
    });

    host.querySelectorAll("[data-edit-web]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.editingBackup = { scope: "web", date: btn.getAttribute("data-edit-web") };
        renderAdminConsole();
      });
    });

    host.querySelectorAll("[data-delete-local]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dateKey = btn.getAttribute("data-delete-local");
        if (!dateKey || !BACKUP) return;
        if (!window.confirm(`ยืนยันการลบจุดสำรองในเครื่องวันที่ ${dateKey} ออกจากเบราว์เซอร์นี้ใช่หรือไม่?`)) return;
        try {
          BACKUP.deleteLocalBackup(dateKey);
          if (state.editingBackup?.scope === "local" && state.editingBackup?.date === dateKey) {
            state.editingBackup = null;
          }
          renderAdminConsole();
          showToast(`🗑️ ลบจุดสำรองในเครื่องวันที่ ${dateKey} เรียบร้อยแล้ว`);
        } catch (err) {
          showToast(err.message || "ลบไม่สำเร็จ");
        }
      });
    });

    host.querySelectorAll("[data-delete-web]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dateKey = btn.getAttribute("data-delete-web");
        if (!dateKey || !BACKUP) return;
        if (!window.confirm(`ต้องการลบ/ซ่อนชุดสำรองบนเว็บไซต์วันที่ ${dateKey} ออกจากรายการแอดมินนี้ใช่หรือไม่? (ไฟล์ต้นฉบับบน GitHub ยังคงปลอดภัยและกดกู้คืนการแสดงผลได้)`)) return;
        BACKUP.hideWebsiteBackup(dateKey);
        if (state.editingBackup?.scope === "web" && state.editingBackup?.date === dateKey) {
          state.editingBackup = null;
        }
        renderAdminConsole();
        showToast(`🗑️ นำชุดสำรองวันที่ ${dateKey} ออกจากรายการแล้ว`);
      });
    });

    host.querySelectorAll("[data-restore-local]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dateKey = btn.getAttribute("data-restore-local");
        if (!dateKey || !BACKUP) return;
        try {
          const restored = BACKUP.restoreLocalBackupByDate(dateKey, {
            restoreCms: true,
            restoreAnalytics: true,
            restoreSubscribers: true
          });
          applyRestoredBundleToLiveState(restored, `จุดสำรองในเครื่องวันที่ ${dateKey}`);
        } catch (err) {
          showToast(err.message || "กู้คืนไม่สำเร็จ");
        }
      });
    });

    host.querySelectorAll("[data-restore-web]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const url = btn.getAttribute("data-restore-web");
        const dateKey = btn.getAttribute("data-restore-date");
        if (!url || !BACKUP) return;
        try {
          const restored = await BACKUP.restoreWebsiteBackupByUrl(url, {
            restoreCms: true,
            restoreAnalytics: true,
            restoreSubscribers: false
          });
          applyRestoredBundleToLiveState(restored, `ชุดสำรองบนเว็บไซต์วันที่ ${dateKey}`);
        } catch {
          showToast("⚠️ ไม่สามารถโหลดไฟล์สำรองจากเว็บไซต์ได้");
        }
      });
    });
  }

  async function renderAdminNewsArticles(host) {
    host.innerHTML = `<p style="color:var(--ink-muted);padding:1rem;">⏳ กำลังโหลดรายการข่าวและบทความจากฐานข้อมูลเรียลไทม์...</p>`;
    let articles = [];
    try {
      const [feedRes, d1Res] = await Promise.allSettled([
        fetch(`site-data/news-feed.json?t=${Date.now()}`, { cache: "no-store" }).then((r) => r.json()),
        HAS_API ? apiGet("getNews") : Promise.resolve({ ok: false, articles: [] })
      ]);
      const byId = new Map();
      if (feedRes.status === "fulfilled" && Array.isArray(feedRes.value?.articles)) {
        feedRes.value.articles.forEach((a) => byId.set(a.id, { ...a, _source: "site-data" }));
      }
      if (d1Res.status === "fulfilled" && d1Res.value?.ok && Array.isArray(d1Res.value.articles)) {
        d1Res.value.articles.forEach((a) => byId.set(a.id, { ...a, _source: "cloudflare-d1" }));
      }
      articles = Array.from(byId.values()).sort((a, b) => String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")));
      window.__PHANAT_ADMIN_NEWS = articles;
    } catch {
      articles = window.__PHANAT_ADMIN_NEWS || [];
    }

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card">
          <h4>📰 เพิ่มข่าว / บทความใหม่ลงหน้า news.html (เรียลไทม์)</h4>
          <p class="admin-helper" style="margin-bottom:0.75rem;">
            ข่าวที่เพิ่มที่นี่จะขึ้นแสดงบนหน้า <a href="news.html" target="_blank">news.html</a> ทันทีทุกอุปกรณ์ผ่าน Cloudflare D1 และซิงก์เข้าชุดข่าวอัตโนมัติรอบ 09:00 / 16:00 น. ด้วย
          </p>
          <form class="admin-form" id="admin-add-news-form">
            <div class="form-field">
              <label>พาดหัวข่าว / ชื่อบทความ (ภาษาไทย) *</label>
              <input class="form-input" name="title" required placeholder="เช่น SEED Stories พาตะลุยถนนเอ็งกอ..." />
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ประเภทข่าว</label>
                <select class="form-input" name="category">
                  <option value="news">ข่าวสาร &amp; กิจกรรม</option>
                  <option value="article">บทความวัฒนธรรม</option>
                  <option value="reel">รีวิว &amp; วิดีโอสั้น</option>
                  <option value="global">เวทีนานาชาติ &amp; ประชาสัมพันธ์</option>
                </select>
              </div>
              <div class="form-field">
                <label>แหล่งที่มา (IG / FB)</label>
                <select class="form-input" name="platform">
                  <option value="instagram">Instagram • SEED Stories</option>
                  <option value="facebook">Facebook • SEED Stories</option>
                </select>
              </div>
            </div>
            <div class="form-field">
              <label>คำโปรยสั้น (Excerpt) *</label>
              <textarea class="form-input" name="excerpt" rows="2" required placeholder="สรุปเนื้อหาข่าวสั้น ๆ 1–2 ประโยค"></textarea>
            </div>
            <div class="form-field">
              <label>เนื้อหาบทความฉบับเต็ม</label>
              <textarea class="form-input" name="content" rows="4" placeholder="เนื้อหาข่าวหรือแคปชั่นฉบับเต็มจาก IG/FB SEED Stories"></textarea>
            </div>
            <div class="form-field">
              <label>ลิงก์โพสต์ต้นฉบับ (IG / FB URL)</label>
              <input class="form-input" name="sourceUrl" type="url" value="https://www.instagram.com/seed_storiesth/" />
            </div>
            <div class="form-field">
              <label>ภาพปกข่าว</label>
              ${renderImagePickerField("admin-news-img", "assets/images/hero-youth-meeting.jpg")}
            </div>
            <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.86rem;font-weight:600;color:var(--ink-navy);">
              <input type="checkbox" name="featured" /> ปักหมุดเป็นข่าวเด่นด้านบนสุด
            </label>
            <button type="submit" class="btn btn-primary btn-sm">เผยแพร่ข่าวขึ้นเว็บไซต์ทันที</button>
          </form>
        </div>

        <div class="admin-card">
          <h4>📋 รายการข่าว &amp; บทความทั้งหมด (${articles.length})</h4>
          <div class="admin-list">
            ${
              articles.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.88rem;">ยังไม่มีข่าวในระบบ</p>`
                : articles
                    .map(
                      (a) => `
                      <div class="admin-list-item">
                        <img class="admin-item-thumb" src="${escapeHtml(a.coverImage || "assets/images/hero-youth-meeting.jpg")}" alt="" />
                        <div class="admin-item-info">
                          <strong>${escapeHtml(a.title)}</strong>
                          <span>${escapeHtml(a.platform === "facebook" ? "FB" : "IG")} • ${escapeHtml(a.category)} • ${escapeHtml(String(a.publishedAt || "").slice(0, 10))} (${escapeHtml(a._source || "feed")})</span>
                        </div>
                        <div class="admin-item-actions">
                          ${
                            a._source === "cloudflare-d1"
                              ? `<button type="button" class="btn btn-danger" data-del-news-id="${escapeHtml(a.id)}">ลบ</button>`
                              : `<a class="btn btn-edit" href="news.html?article=${encodeURIComponent(a.id)}" target="_blank">ดู</a>`
                          }
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("admin-news-img");

    document.getElementById("admin-add-news-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const article = {
        id: `d1-news-${Date.now().toString(36)}`,
        title: String(fd.get("title") || "").trim(),
        excerpt: String(fd.get("excerpt") || "").trim(),
        content: String(fd.get("content") || "").trim() || String(fd.get("excerpt") || "").trim(),
        category: String(fd.get("category") || "news"),
        platform: String(fd.get("platform") || "instagram"),
        coverImage: String(fd.get("image") || "assets/images/hero-youth-meeting.jpg").trim(),
        sourceUrl: String(fd.get("sourceUrl") || "https://www.instagram.com/seed_storiesth/").trim(),
        author: fd.get("platform") === "facebook" ? "SEED Stories • Facebook" : "SEED Stories • Instagram",
        publishedAt: new Date().toISOString(),
        featured: Boolean(fd.get("featured"))
      };
      if (!article.title) return;
      try {
        const res = await apiPost({ action: "saveNewsArticle", passcode: ACTIVE_ADMIN_PASSCODE, article });
        if (res && res.ok) {
          showToast("✅ เผยแพร่ข่าวลงหน้า news.html เรียบร้อยแล้ว!");
          renderAdminNewsArticles(host);
        } else {
          showToast("⚠️ บันทึกข่าวไม่สำเร็จ: " + (res?.error || ""));
        }
      } catch {
        showToast("⚠️ เชื่อมต่อ Cloudflare D1 ขัดข้อง");
      }
    });

    host.querySelectorAll("[data-del-news-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-del-news-id");
        if (!id) return;
        try {
          const res = await apiPost({ action: "deleteNewsArticle", passcode: ACTIVE_ADMIN_PASSCODE, id });
          if (res && res.ok) {
            showToast("ลบข่าวออกจากฐานข้อมูลแล้ว");
            renderAdminNewsArticles(host);
          }
        } catch {
          showToast("⚠️ ลบข่าวไม่สำเร็จ");
        }
      });
    });
  }

  function renderAdminSecurityLogs(host) {
    const secState = SEC ? SEC.getState() : { failedAttempts: 0, locked: false, alertLogs: [] };
    const analytics = window.PHANAT_ANALYTICS ? window.PHANAT_ANALYTICS.getData() : { totalViews: 0, uniqueSessions: 0, logs: [] };
    const alertEmail = SEC?.ALERT_EMAIL || "Sirirajyana@gmail.com";

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card">
          <h4>🛡️ นโยบายความปลอดภัยระบบแอดมิน</h4>
          <div style="display:grid;gap:0.65rem;font-size:0.88rem;color:var(--ink-body);">
            <div style="padding:0.75rem 0.9rem;border-radius:12px;background:var(--bg-cream);border:1px solid var(--border-subtle);">
              <strong>อีเมลแจ้งเตือนอัตโนมัติ:</strong> ${escapeHtml(alertEmail)}<br />
              <span style="color:var(--ink-muted);font-size:0.82rem;">ส่งอีเมลแจ้งเตือนการละเมิดการเข้าถึงทันทีตั้งแต่การกรอกรหัสผิดครั้งที่ 1</span>
            </div>
            <div style="padding:0.75rem 0.9rem;border-radius:12px;background:var(--bg-cream);border:1px solid var(--border-subtle);">
              <strong>เงื่อนไขปิดระบบอัตโนมัติ:</strong> ผิดเกิน 2 ครั้ง (ครั้งที่ 3 ล็อกทันที)<br />
              <span style="color:var(--ink-muted);font-size:0.82rem;">ต้องใช้รหัสสำรองในการกู้คืนระบบเท่านั้น • สถานะปัจจุบัน: <strong>${secState.locked ? "🔒 ถูกล็อก" : "✅ ปกติ"}</strong></span>
            </div>
            <div style="padding:0.75rem 0.9rem;border-radius:12px;background:var(--bg-cream);border:1px solid var(--border-subtle);">
              <strong>สถิติการเข้าชมเว็บไซต์สะสม:</strong> ${analytics.totalViews.toLocaleString()} ครั้ง (${analytics.uniqueSessions.toLocaleString()} เซสชัน)
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
                <button type="button" class="btn btn-navy btn-sm" id="admin-analytics-daily-csv">⬇ Export สถิติรายวัน (CSV)</button>
                <button type="button" class="btn btn-outline btn-sm" id="admin-analytics-raw-csv">📄 Export ประวัติรายครั้ง (CSV)</button>
              </div>
            </div>
          </div>
        </div>

        <div class="admin-card">
          <h4>
            <span>📋 บันทึกการแจ้งเตือนความปลอดภัย (${secState.alertLogs.length})</span>
            ${
              secState.alertLogs.length > 0
                ? `<button type="button" class="btn btn-outline btn-sm" id="admin-clear-seclogs-btn">ล้างประวัติ</button>`
                : ""
            }
          </h4>
          <div class="admin-item-list">
            ${
              secState.alertLogs.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.88rem;margin:0;">ยังไม่มีประวัติการพยายามเข้าถึงผิดพลาด</p>`
                : secState.alertLogs
                    .map(
                      (ev) => `
                      <div class="admin-item-row" style="align-items:flex-start;">
                        <div class="admin-item-meta">
                          <strong>${escapeHtml(ev.eventType)} • ครั้งที่ ${escapeHtml(ev.attemptNumber)}</strong>
                          <span>เวลา: ${escapeHtml(new Date(ev.timestamp).toLocaleString("th-TH"))} • อุปกรณ์: ${escapeHtml(ev.device || "-")}</span>
                          <span>สถานะแจ้งเตือน (${escapeHtml(ev.alertEmail || alertEmail)}): ${escapeHtml(ev.emailStatus || "-")}</span>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    document.getElementById("admin-analytics-daily-csv")?.addEventListener("click", () => window.PHANAT_ANALYTICS?.exportDailyCsv());
    document.getElementById("admin-analytics-raw-csv")?.addEventListener("click", () => window.PHANAT_ANALYTICS?.exportRawLogCsv());
    document.getElementById("admin-clear-seclogs-btn")?.addEventListener("click", () => {
      SEC?.clearLogs();
      renderAdminConsole();
      showToast("ล้างบันทึกการแจ้งเตือนความปลอดภัยแล้ว");
    });
  }

  /* --- Tab 1: Districts (Add / Edit / Delete) --- */
  function renderAdminDistricts(host) {
    const editing =
      state.adminEditIndex !== null ? DATA.districts[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);
    const nextCode = String(DATA.districts.length + 1).padStart(2, "0");

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขข้อมูลย่านวัฒนธรรม" : "➕ เพิ่มย่านวัฒนธรรมใหม่"}</h4>
          ${isEdit ? renderEditModeBanner(editing.name) : ""}
          <form class="admin-form" id="admin-add-district-form">
            <div class="admin-form-row">
              <div class="form-field">
                <label>ชื่อย่าน (ภาษาไทย) *</label>
                <input class="form-input" name="name" required value="${escapeHtml(editing?.name || "")}" placeholder="เช่น ย่านตลาดน้ำพนัส" />
              </div>
              <div class="form-field">
                <label>ชื่อภาษาอังกฤษ *</label>
                <input class="form-input" name="enName" required value="${escapeHtml(editing?.enName || "")}" placeholder="เช่น Phanat Canal Market" />
              </div>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>รหัสย่าน</label>
                <input class="form-input" name="code" value="${escapeHtml(editing?.code || nextCode)}" />
              </div>
              <div class="form-field">
                <label>สีประจำย่าน</label>
                <input class="form-input" name="color" type="color" value="${escapeHtml(editing?.color || "#2B6CB0")}" style="height:40px;padding:0.2rem;" />
              </div>
            </div>
            <div class="form-field">
              <label>คำโปรยสั้น (Tagline) *</label>
              <input class="form-input" name="tagline" required value="${escapeHtml(editing?.tagline || "")}" placeholder="จุดเด่นสำคัญของย่านนี้ใน 1 ประโยค" />
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ป้ายหมวดหมู่</label>
                <input class="form-input" name="badge" value="${escapeHtml(editing?.badge || "ย่านวัฒนธรรมชุมชน")}" placeholder="เช่น ชุมชน & วิถีชีวิต" />
              </div>
              <div class="form-field">
                <label>รากเหง้าวัฒนธรรม</label>
                <input class="form-input" name="roots" value="${escapeHtml(editing?.roots || "พหุวัฒนธรรมพนัสนิคม")}" placeholder="เช่น ไทย–จีน–ลาวเวียง" />
              </div>
            </div>
            <div class="form-field">
              <label>ช่วงเวลาแนะนำ</label>
              <input class="form-input" name="bestTime" value="${escapeHtml(editing?.bestTime || "08:00 – 17:00 น.")}" placeholder="เช่น 07:00 – 17:00 น." />
            </div>
            <div class="form-field">
              <label>สรุปภาพรวมย่าน *</label>
              <textarea class="form-input" name="summary" rows="2" required placeholder="อธิบายบรรยากาศและเสน่ห์ของย่านนี้">${escapeHtml(editing?.summary || "")}</textarea>
            </div>
            <div class="form-field">
              <label>เรื่องเล่าเจาะลึก (ขึ้นบรรทัดใหม่เพื่อแบ่งย่อหน้า)</label>
              <textarea class="form-input" name="story" rows="4" placeholder="ประวัติความเป็นมา เรื่องเล่าชุมชน และภูมิปัญญา...">${escapeHtml((editing?.storyParagraphs || []).join("\n\n"))}</textarea>
            </div>
            <div class="form-field">
              <label>ภาพปกประจำย่าน</label>
              ${renderImagePickerField("adm-dist-img", editing?.heroImage || "assets/images/oldtown-street-life.jpg")}
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขย่าน" : "+ บันทึกเพิ่มย่านวัฒนธรรม"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>รายการย่านวัฒนธรรมทั้งหมด <span class="meta-chip">${DATA.districts.length} ย่าน</span></h4>
          <div class="admin-list">
            ${
              DATA.districts.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีรายการย่านวัฒนธรรม</p>`
                : DATA.districts
                    .map(
                      (d, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <img class="admin-item-thumb" src="${escapeHtml(d.heroImage)}" alt="${escapeHtml(d.name)}" />
                        <div class="admin-item-info">
                          <strong><span class="chip-dot" style="display:inline-block;background:${escapeHtml(d.color)};margin-right:6px;"></span>${escapeHtml(d.code)} • ${escapeHtml(d.name)}</strong>
                          <span>${escapeHtml(d.enName)} • ${DATA.spots.filter((s) => s.districtId === d.id).length} หมุดแผนที่</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("adm-dist-img");
    bindEditButtons(host);

    document.getElementById("admin-add-district-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get("name") || "").trim();
      const enName = String(fd.get("enName") || "").trim();
      const tagline = String(fd.get("tagline") || "").trim();
      const summary = String(fd.get("summary") || "").trim();
      if (!name || !enName || !tagline || !summary) return;

      const storyRaw = String(fd.get("story") || "").trim();
      const storyParagraphs = storyRaw ? storyRaw.split(/\n+/).map((p) => p.trim()).filter(Boolean) : [summary];
      const patch = {
        code: String(fd.get("code") || nextCode).trim(),
        name,
        enName,
        tagline,
        color: String(fd.get("color") || "#2B6CB0"),
        heroImage: String(fd.get("image") || "assets/images/oldtown-street-life.jpg").trim(),
        badge: String(fd.get("badge") || "ย่านวัฒนธรรม").trim(),
        roots: String(fd.get("roots") || "พหุวัฒนธรรมพนัสนิคม").trim(),
        bestTime: String(fd.get("bestTime") || "08:00 – 17:00 น.").trim(),
        summary,
        storyParagraphs
      };

      if (isEdit) {
        const target = DATA.districts[state.adminEditIndex];
        Object.assign(target, patch);
        // Sync districtName on linked spots
        DATA.spots.forEach((s) => {
          if (s.districtId === target.id) s.districtName = target.name;
        });
        state.adminEditIndex = null;
        persistCmsAndSync(`บันทึกการแก้ไขย่าน “${name}” เรียบร้อยแล้ว`);
      } else {
        const newDistrict = {
          id: makeSlug("district"),
          colorDark: "#10263a",
          culturalHighlights: [{ title: name, desc: tagline }],
          creativeProduct: null,
          spots: [],
          gallery: [],
          ...patch
        };
        DATA.districts.push(newDistrict);
        state.activeDistrictId = newDistrict.id;
        persistCmsAndSync(`เพิ่มย่าน “${name}” เรียบร้อยแล้ว`);
      }
    });

    bindTwoStepDelete(host, (idx) => {
      const removed = DATA.districts.splice(idx, 1)[0];
      if (removed) {
        persistCmsAndSync(`ลบย่าน “${removed.name}” เรียบร้อยแล้ว`);
      }
    });
  }

  /* --- Tab 2: Spots / Map Pins (Add / Edit / Delete) --- */
  function renderAdminSpots(host) {
    const editing = state.adminEditIndex !== null ? DATA.spots[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    const districtOptions = DATA.districts
      .map(
        (d) =>
          `<option value="${escapeHtml(d.id)}" ${editing?.districtId === d.id ? "selected" : ""}>${escapeHtml(d.code)} • ${escapeHtml(d.name)}</option>`
      )
      .join("");

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขข้อมูลหมุดสถานที่" : "➕ เพิ่มหมุดแผนที่ / จุดเช็กอินใหม่"}</h4>
          ${isEdit ? renderEditModeBanner(editing.name) : ""}
          <form class="admin-form" id="admin-add-spot-form">
            <div class="form-field">
              <label>ชื่อสถานที่ / จุดเช็กอิน *</label>
              <input class="form-input" name="name" required value="${escapeHtml(editing?.name || "")}" placeholder="เช่น ศาลเจ้าเซียนซือ พนัสนิคม" />
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>สังกัดย่าน *</label>
                <select class="form-input" name="districtId" id="adm-spot-district" required>
                  ${districtOptions || `<option value="oldtown">ย่านเมืองเก่าสร้างสรรค์</option>`}
                </select>
              </div>
              <div class="form-field">
                <label>หมวดหมู่ *</label>
                <input class="form-input" name="category" required value="${escapeHtml(editing?.category || "")}" placeholder="เช่น ศาสนสถาน / ร้านค้า / แหล่งเรียนรู้" />
              </div>
            </div>
            <div class="form-field">
              <label>คำบรรยายย่อ (แสดงบนการ์ด) *</label>
              <input class="form-input" name="shortDesc" required value="${escapeHtml(editing?.shortDesc || "")}" placeholder="สรุปความน่าสนใจของจุดนี้ใน 1–2 บรรทัด" />
            </div>
            <div class="form-field">
              <label>เรื่องเล่าฉบับเต็ม</label>
              <textarea class="form-input" name="story" rows="3" placeholder="รายละเอียดประวัติความเป็นมาและจุดเด่น...">${escapeHtml(editing?.story || "")}</textarea>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ช่วงเวลาแนะนำ</label>
                <input class="form-input" name="time" value="${escapeHtml(editing?.time || "08:00 – 17:00 น.")}" />
              </div>
              <div class="form-field">
                <label>ลิงก์ Google Maps</label>
                <input class="form-input" name="mapsUrl" value="${escapeHtml(editing?.mapsUrl || "https://maps.app.goo.gl/SWAxpYdnSMbGgtT57")}" />
              </div>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>พิกัดแกน X บนแผนที่ (80–840)</label>
                <input class="form-input" name="mapX" id="adm-spot-x" type="number" min="80" max="840" value="${escapeHtml(editing?.mapX ?? 285)}" />
              </div>
              <div class="form-field">
                <label>พิกัดแกน Y บนแผนที่ (80–570)</label>
                <input class="form-input" name="mapY" id="adm-spot-y" type="number" min="80" max="570" value="${escapeHtml(editing?.mapY ?? 230)}" />
              </div>
            </div>
            <div class="form-field">
              <label>ไฮไลต์สำคัญ (คั่นด้วยเครื่องหมายจุลภาค ,)</label>
              <input class="form-input" name="highlights" value="${escapeHtml((editing?.highlights || []).join(", "))}" placeholder="เช่น มุมถ่ายภาพสวย, เปิดทุกวัน, จุดเรียนรู้ชุมชน" />
            </div>
            <div class="form-field">
              <label>ภาพประกอบสถานที่</label>
              ${renderImagePickerField("adm-spot-img", editing?.image || "assets/images/oldtown-ho-phra-phanat.jpg")}
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขหมุดสถานที่" : "+ บันทึกเพิ่มหมุดสถานที่"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>รายการหมุดแผนที่ทั้งหมด <span class="meta-chip">${DATA.spots.length} หมุด</span></h4>
          <div class="admin-list">
            ${
              DATA.spots.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีหมุดสถานที่</p>`
                : DATA.spots
                    .map(
                      (s, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <img class="admin-item-thumb" src="${escapeHtml(s.image)}" alt="${escapeHtml(s.name)}" />
                        <div class="admin-item-info">
                          <strong>${idx + 1}. ${escapeHtml(s.name)}</strong>
                          <span>${escapeHtml(DISTRICT_MAP[s.districtId]?.name || s.districtName)} • ${escapeHtml(s.category)}</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("adm-spot-img");
    bindEditButtons(host);

    if (!isEdit) {
      const zoneDefaults = {
        oldtown: [240, 235],
        engkor: [715, 230],
        basketry: [245, 505],
        food: [580, 385]
      };
      document.getElementById("adm-spot-district")?.addEventListener("change", (e) => {
        const coords = zoneDefaults[e.target.value] || [460, 320];
        const xEl = document.getElementById("adm-spot-x");
        const yEl = document.getElementById("adm-spot-y");
        if (xEl) xEl.value = String(coords[0] + Math.round((Math.random() - 0.5) * 40));
        if (yEl) yEl.value = String(coords[1] + Math.round((Math.random() - 0.5) * 30));
      });
    }

    document.getElementById("admin-add-spot-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get("name") || "").trim();
      const districtId = String(fd.get("districtId") || "").trim();
      const category = String(fd.get("category") || "").trim();
      const shortDesc = String(fd.get("shortDesc") || "").trim();
      if (!name || !category || !shortDesc) return;

      const district = DISTRICT_MAP[districtId];
      const img = String(fd.get("image") || "assets/images/oldtown-ho-phra-phanat.jpg").trim();
      const highlightsRaw = String(fd.get("highlights") || "").trim();
      const highlights = highlightsRaw
        ? highlightsRaw.split(",").map((x) => x.trim()).filter(Boolean)
        : [category, district?.name || "พนัสนิคม"];

      const patch = {
        districtId,
        districtName: district?.name || "พนัสนิคม",
        name,
        subtitle: shortDesc,
        category,
        mapX: Math.min(840, Math.max(80, Number(fd.get("mapX")) || 460)),
        mapY: Math.min(570, Math.max(80, Number(fd.get("mapY")) || 320)),
        image: img,
        time: String(fd.get("time") || "08:00 – 17:00 น.").trim(),
        mapsUrl: String(fd.get("mapsUrl") || "https://maps.app.goo.gl/SWAxpYdnSMbGgtT57").trim(),
        shortDesc,
        story: String(fd.get("story") || shortDesc).trim(),
        highlights
      };

      if (isEdit) {
        const target = DATA.spots[state.adminEditIndex];
        const prevDistId = target.districtId;
        Object.assign(target, patch);
        if (!target.secondaryImage) target.secondaryImage = img;
        if (prevDistId !== districtId) {
          const prevDist = DISTRICT_MAP[prevDistId];
          if (prevDist && Array.isArray(prevDist.spots)) {
            prevDist.spots = prevDist.spots.filter((id) => id !== target.id);
          }
          if (district && Array.isArray(district.spots) && !district.spots.includes(target.id)) {
            district.spots.push(target.id);
          }
        }
        state.selectedSpotId = target.id;
        state.adminEditIndex = null;
        persistCmsAndSync(`บันทึกการแก้ไขหมุด “${name}” เรียบร้อยแล้ว`);
      } else {
        const newSpot = {
          id: makeSlug("spot"),
          secondaryImage: img,
          ...patch
        };
        DATA.spots.push(newSpot);
        if (district && Array.isArray(district.spots)) {
          district.spots.push(newSpot.id);
        }
        state.selectedSpotId = newSpot.id;
        persistCmsAndSync(`เพิ่มหมุด “${name}” ลงแผนที่เรียบร้อยแล้ว`);
      }
    });

    bindTwoStepDelete(host, (idx) => {
      const removed = DATA.spots.splice(idx, 1)[0];
      if (removed) {
        DATA.districts.forEach((d) => {
          if (Array.isArray(d.spots)) d.spots = d.spots.filter((id) => id !== removed.id);
        });
        persistCmsAndSync(`ลบหมุด “${removed.name}” เรียบร้อยแล้ว`);
      }
    });
  }

  /* --- Tab 3: Culinary Directory (Add / Edit / Delete) --- */
  function renderAdminCulinary(host) {
    const editing =
      state.adminEditIndex !== null ? DATA.culinaryDirectory[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    const spotOptions = DATA.spots
      .map(
        (s) =>
          `<option value="${escapeHtml(s.id)}" ${editing?.spotId === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`
      )
      .join("");

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขรายการอาหารพนัสชวนชิม" : "➕ เพิ่มร้านอาหาร / เมนูย่านพนัสชวนชิม"}</h4>
          ${isEdit ? renderEditModeBanner(editing.name) : ""}
          <form class="admin-form" id="admin-add-food-form">
            <div class="form-field">
              <label>ชื่อร้านหรือชื่อสำรับอาหาร *</label>
              <input class="form-input" name="name" required value="${escapeHtml(editing?.name || "")}" placeholder="เช่น ร้านขนมไทยตลาดเก่าพนัส" />
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>หมวดหมู่ *</label>
                <select class="form-input" name="filter" required>
                  <option value="legend" ${editing?.filter === "legend" ? "selected" : ""}>ร้านตำนาน</option>
                  <option value="coffee" ${editing?.filter === "coffee" ? "selected" : ""}>กาแฟโบราณ</option>
                  <option value="heritage" ${editing?.filter === "heritage" ? "selected" : ""}>อาหาร 3 สายเลือด</option>
                </select>
              </div>
              <div class="form-field">
                <label>ป้ายความเก่าแก่ / จุดเด่น *</label>
                <input class="form-input" name="era" required value="${escapeHtml(editing?.era || "")}" placeholder="เช่น เปิดมากว่า 60 ปี" />
              </div>
            </div>
            <div class="form-field">
              <label>เมนูเด็ด / ซิกเนเจอร์ *</label>
              <input class="form-input" name="signature" required value="${escapeHtml(editing?.signature || "")}" placeholder="เช่น ขนมก้นถั่ว ขนมเทียนแก้ว สูตรโบราณ" />
            </div>
            <div class="form-field">
              <label>เรื่องเล่าย่อ</label>
              <textarea class="form-input" name="note" rows="2" placeholder="จุดเด่นหรือคำแนะนำสำหรับนักท่องเที่ยว">${escapeHtml(editing?.note || "")}</textarea>
            </div>
            <div class="form-field">
              <label>เชื่อมโยงกับหมุดพิกัด (ไม่บังคับ)</label>
              <select class="form-input" name="spotId">
                <option value="">— ไม่เชื่อมโยง —</option>
                ${spotOptions}
              </select>
            </div>
            <div class="form-field">
              <label>ภาพประกอบอาหาร/ร้าน</label>
              ${renderImagePickerField("adm-food-img", editing?.image || "assets/images/food-khaomankai-sauce.jpg")}
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขรายการอาหาร" : "+ บันทึกเพิ่มรายการชวนชิม"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>รายการร้านอาหารพนัสชวนชิม <span class="meta-chip">${DATA.culinaryDirectory.length} รายการ</span></h4>
          <div class="admin-list">
            ${
              DATA.culinaryDirectory.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีรายการอาหาร</p>`
                : DATA.culinaryDirectory
                    .map(
                      (item, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <img class="admin-item-thumb" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
                        <div class="admin-item-info">
                          <strong>${escapeHtml(item.name)}</strong>
                          <span>${escapeHtml(item.tag)} • ${escapeHtml(item.signature)}</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("adm-food-img");
    bindEditButtons(host);

    const filterLabelMap = {
      legend: "ร้านตำนาน",
      coffee: "กาแฟโบราณ",
      heritage: "อาหาร 3 สายเลือด"
    };

    document.getElementById("admin-add-food-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get("name") || "").trim();
      const filter = String(fd.get("filter") || "legend");
      const era = String(fd.get("era") || "").trim();
      const signature = String(fd.get("signature") || "").trim();
      if (!name || !era || !signature) return;

      const itemObj = {
        name,
        tag: filterLabelMap[filter] || "ร้านตำนาน",
        filter,
        era,
        signature,
        note: String(fd.get("note") || "แนะนำโดยเครือข่ายเยาวชนนักสื่อสารวัฒนธรรมพนัสนิคม").trim(),
        image: String(fd.get("image") || "assets/images/food-khaomankai-sauce.jpg").trim(),
        spotId: String(fd.get("spotId") || "").trim()
      };

      if (isEdit) {
        DATA.culinaryDirectory[state.adminEditIndex] = itemObj;
        state.adminEditIndex = null;
        persistCmsAndSync(`บันทึกการแก้ไข “${name}” เรียบร้อยแล้ว`);
      } else {
        DATA.culinaryDirectory.push(itemObj);
        persistCmsAndSync(`เพิ่มรายการอาหาร “${name}” เรียบร้อยแล้ว`);
      }
    });

    bindTwoStepDelete(host, (idx) => {
      const removed = DATA.culinaryDirectory.splice(idx, 1)[0];
      if (removed) persistCmsAndSync(`ลบรายการ “${removed.name}” เรียบร้อยแล้ว`);
    });
  }

  /* --- Tab 4: Public Field Reports (Add / Edit / Delete) --- */
  function renderAdminReports(host) {
    const editing =
      state.adminEditIndex !== null ? DATA.fieldReports[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    const serializedFindings = (editing?.keyFindings || [])
      .map((f) => (f.area ? `${f.area} :: ${f.finding}` : f.finding))
      .join("\n");

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขรายงานการลงพื้นที่" : "➕ เพิ่มรายงานการลงพื้นที่ภาคสนาม"}</h4>
          ${isEdit ? renderEditModeBanner(editing.badge) : ""}
          <div class="admin-warning-note" style="margin-bottom:0.85rem;">
            🛡️ นโยบายเปิดเผยต่อสาธารณะ: กรุณาใส่เฉพาะข้อมูลด้านวัฒนธรรม พื้นที่ และบทเรียนชุมชน <strong>ห้ามใส่ข้อมูลการเงินหรืองบประมาณ</strong>
          </div>
          <form class="admin-form" id="admin-add-report-form">
            <div class="admin-form-row">
              <div class="form-field">
                <label>ป้ายกำกับรอบ *</label>
                <input class="form-input" name="badge" required value="${escapeHtml(editing?.badge || "")}" placeholder="เช่น รายงานลงพื้นที่ ครั้งที่ 3/2570" />
              </div>
              <div class="form-field">
                <label>วันที่ลงพื้นที่ *</label>
                <input class="form-input" name="date" required value="${escapeHtml(editing?.date || "")}" placeholder="เช่น 18 มกราคม 2570" />
              </div>
            </div>
            <div class="form-field">
              <label>ชื่อหัวข้อรายงาน *</label>
              <input class="form-input" name="title" required value="${escapeHtml(editing?.title || "")}" placeholder="เช่น ลงพื้นที่เจาะลึกหัตถศิลป์จักสานลายพิกุล" />
            </div>
            <div class="form-field">
              <label>บทสรุปย่อ *</label>
              <textarea class="form-input" name="subtitle" rows="2" required placeholder="ภาพรวมภารกิจและผลลัพธ์สำคัญ">${escapeHtml(editing?.subtitle || "")}</textarea>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ช่วงเวลา</label>
                <input class="form-input" name="timeRange" value="${escapeHtml(editing?.timeRange || "08:30 – 16:30 น.")}" />
              </div>
              <div class="form-field">
                <label>กลุ่มผู้เข้าร่วม</label>
                <input class="form-input" name="participants" value="${escapeHtml(editing?.participants || "คณะทำงาน SEED Thailand และเยาวชนพนัสนิคม")}" />
              </div>
            </div>
            <div class="form-field">
              <label>พื้นที่ปฏิบัติงาน (1 บรรทัดต่อ 1 สถานที่)</label>
              <textarea class="form-input" name="locations" rows="2" placeholder="ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่&#10;โรงเรียนเทศบาล 3 วัดเกาะแก้วนครสวรรค์">${escapeHtml((editing?.locations || []).join("\n"))}</textarea>
            </div>
            <div class="form-field">
              <label>วัตถุประสงค์ (1 บรรทัดต่อ 1 ข้อ)</label>
              <textarea class="form-input" name="objectives" rows="2" placeholder="เก็บข้อมูลทุนวัฒนธรรมและสัมภาษณ์ปราชญ์ชุมชน">${escapeHtml((editing?.objectives || []).join("\n"))}</textarea>
            </div>
            <div class="form-field">
              <label>ข้อค้นพบทางวัฒนธรรม (1 ข้อต่อบรรทัด รูปแบบ หัวข้อ :: รายละเอียด)</label>
              <textarea class="form-input" name="finding" rows="3" placeholder="ย่านตลาดจักสาน :: พบครูช่างผู้สืบสานลายพิกุล...">${escapeHtml(serializedFindings)}</textarea>
            </div>
            <div class="form-field">
              <label>ผลลัพธ์และแนวทางต่อยอด (1 บรรทัดต่อ 1 ข้อ)</label>
              <textarea class="form-input" name="outcomes" rows="2" placeholder="ได้ฟุตเทจกระบวนการจักสานครบทุกขั้นตอน&#10;เผยแพร่ผ่าน SEED Stories">${escapeHtml((editing?.outcomes || []).join("\n"))}</textarea>
            </div>
            <div class="form-field">
              <label>ภาพปกรายงาน</label>
              ${renderImagePickerField("adm-rep-img", editing?.coverImage || "assets/images/field-r1-team.jpg")}
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขรายงาน" : "+ บันทึกเพิ่มรายงานลงพื้นที่"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>รายงานการลงพื้นที่ทั้งหมด <span class="meta-chip">${DATA.fieldReports.length} ฉบับ</span></h4>
          <div class="admin-list">
            ${
              DATA.fieldReports.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีรายงานการลงพื้นที่</p>`
                : DATA.fieldReports
                    .map(
                      (r, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <img class="admin-item-thumb" src="${escapeHtml(r.coverImage)}" alt="${escapeHtml(r.title)}" />
                        <div class="admin-item-info">
                          <strong>${escapeHtml(r.badge)} — ${escapeHtml(r.title)}</strong>
                          <span>📅 ${escapeHtml(r.date)}</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("adm-rep-img");
    bindEditButtons(host);

    document.getElementById("admin-add-report-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const badge = String(fd.get("badge") || "").trim();
      const date = String(fd.get("date") || "").trim();
      const title = String(fd.get("title") || "").trim();
      const subtitle = String(fd.get("subtitle") || "").trim();
      if (!badge || !date || !title || !subtitle) return;

      const coverImage = String(fd.get("image") || "assets/images/field-r1-team.jpg").trim();
      const splitLines = (str) =>
        String(str || "")
          .split(/\n+/)
          .map((x) => x.trim())
          .filter(Boolean);

      const locations = splitLines(fd.get("locations"));
      const objectives = splitLines(fd.get("objectives"));
      const outcomes = splitLines(fd.get("outcomes"));
      const findingLines = splitLines(fd.get("finding"));
      const keyFindings = findingLines.map((line) => {
        if (line.includes("::")) {
          const [area, ...rest] = line.split("::");
          return { area: area.trim() || "ข้อค้นพบหลัก", finding: rest.join("::").trim() };
        }
        return { area: "ข้อค้นพบหลักจากการลงพื้นที่", finding: line };
      });

      const patch = {
        badge,
        date,
        timeRange: String(fd.get("timeRange") || "ตลอดวัน").trim(),
        title,
        subtitle,
        coverImage,
        participants: String(fd.get("participants") || "คณะทำงาน SEED Thailand และชุมชนพนัสนิคม").trim(),
        locations: locations.length ? locations : ["อำเภอพนัสนิคม จังหวัดชลบุรี"],
        objectives: objectives.length
          ? objectives
          : ["เก็บข้อมูลทุนวัฒนธรรมและสื่อสารเรื่องราวชุมชนพนัสนิคมสู่สาธารณะ"],
        keyFindings,
        outcomes: outcomes.length ? outcomes : ["เผยแพร่ข้อมูลวัฒนธรรมสู่ประชาชนทั่วไป"]
      };

      if (isEdit) {
        const target = DATA.fieldReports[state.adminEditIndex];
        Object.assign(target, patch);
        if (!Array.isArray(target.gallery) || target.gallery.length === 0) {
          target.gallery = [{ src: coverImage, caption: title }];
        } else {
          target.gallery[0] = { src: coverImage, caption: target.gallery[0].caption || title };
        }
        state.adminEditIndex = null;
        persistCmsAndSync(`บันทึกการแก้ไขรายงาน “${badge}” เรียบร้อยแล้ว`);
      } else {
        DATA.fieldReports.push({
          id: makeSlug("field"),
          gallery: [{ src: coverImage, caption: title }],
          ...patch
        });
        persistCmsAndSync(`เพิ่มรายงาน “${badge}” เรียบร้อยแล้ว`);
      }
    });

    bindTwoStepDelete(host, (idx) => {
      const removed = DATA.fieldReports.splice(idx, 1)[0];
      if (removed) persistCmsAndSync(`ลบรายงาน “${removed.badge}” เรียบร้อยแล้ว`);
    });
  }

  /* --- Tab 5: Quiz Questions (Add / Edit / Delete) --- */
  function renderAdminQuiz(host) {
    const editing =
      state.adminEditIndex !== null ? DATA.quizQuestions[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    const distNames = DATA.districts.map((d) => d.name);
    if (editing?.district && !distNames.includes(editing.district)) {
      distNames.unshift(editing.district);
    }
    const distOptions = distNames
      .map(
        (name) =>
          `<option value="${escapeHtml(name)}" ${editing?.district === name ? "selected" : ""}>${escapeHtml(name)}</option>`
      )
      .join("");

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขคำถามเกมทายคำ" : "➕ เพิ่มคำถามเกม “คนพนัสตัวจริง!”"}</h4>
          ${isEdit ? renderEditModeBanner(`ข้อที่ ${state.adminEditIndex + 1}`) : ""}
          <form class="admin-form" id="admin-add-quiz-form">
            <div class="form-field">
              <label>คำถาม *</label>
              <textarea class="form-input" name="q" rows="2" required placeholder="เช่น เมนูซิกเนเจอร์ขึ้นชื่อของร้านเจ๊กอ้วนพนัสนิคมคือข้อใด?">${escapeHtml(editing?.q || "")}</textarea>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ตัวเลือก A *</label>
                <input class="form-input" name="opt0" required value="${escapeHtml(editing?.options?.[0] || "")}" placeholder="ตัวเลือกที่ 1" />
              </div>
              <div class="form-field">
                <label>ตัวเลือก B *</label>
                <input class="form-input" name="opt1" required value="${escapeHtml(editing?.options?.[1] || "")}" placeholder="ตัวเลือกที่ 2" />
              </div>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ตัวเลือก C *</label>
                <input class="form-input" name="opt2" required value="${escapeHtml(editing?.options?.[2] || "")}" placeholder="ตัวเลือกที่ 3" />
              </div>
              <div class="form-field">
                <label>ตัวเลือก D *</label>
                <input class="form-input" name="opt3" required value="${escapeHtml(editing?.options?.[3] || "")}" placeholder="ตัวเลือกที่ 4" />
              </div>
            </div>
            <div class="admin-form-row">
              <div class="form-field">
                <label>ข้อที่ถูกต้อง *</label>
                <select class="form-input" name="answer" required>
                  <option value="0" ${editing?.answer === 0 ? "selected" : ""}>ข้อ A</option>
                  <option value="1" ${editing?.answer === 1 ? "selected" : ""}>ข้อ B</option>
                  <option value="2" ${editing?.answer === 2 ? "selected" : ""}>ข้อ C</option>
                  <option value="3" ${editing?.answer === 3 ? "selected" : ""}>ข้อ D</option>
                </select>
              </div>
              <div class="form-field">
                <label>ย่านที่เกี่ยวข้อง</label>
                <select class="form-input" name="district">
                  ${distOptions || `<option value="พนัสนิคม">พนัสนิคม</option>`}
                </select>
              </div>
            </div>
            <div class="form-field">
              <label>คำอธิบายเฉลยเกร็ดความรู้ *</label>
              <textarea class="form-input" name="explain" rows="2" required placeholder="อธิบายเรื่องราวเพิ่มเติมเมื่อผู้เล่นตอบเสร็จ">${escapeHtml(editing?.explain || "")}</textarea>
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขคำถาม" : "+ บันทึกเพิ่มคำถาม"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>คำถามทั้งหมดในเกมทายคำ <span class="meta-chip">${DATA.quizQuestions.length} ข้อ</span></h4>
          <div class="admin-list">
            ${
              DATA.quizQuestions.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีคำถาม</p>`
                : DATA.quizQuestions
                    .map(
                      (q, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <span style="font-weight:700;color:var(--gold);min-width:24px;">Q${idx + 1}</span>
                        <div class="admin-item-info">
                          <strong>${escapeHtml(q.q)}</strong>
                          <span>${escapeHtml(q.district)} • เฉลย: ข้อ ${String.fromCharCode(65 + Number(q.answer))}</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    bindEditButtons(host);

    document.getElementById("admin-add-quiz-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const q = String(fd.get("q") || "").trim();
      const opts = [0, 1, 2, 3].map((i) => String(fd.get(`opt${i}`) || "").trim());
      const explain = String(fd.get("explain") || "").trim();
      if (!q || opts.some((o) => !o) || !explain) return;

      const quizObj = {
        q,
        options: opts,
        answer: Number(fd.get("answer")) || 0,
        district: String(fd.get("district") || "พนัสนิคม"),
        explain
      };

      state.quiz = { index: 0, score: 0, answered: false };
      if (isEdit) {
        DATA.quizQuestions[state.adminEditIndex] = quizObj;
        state.adminEditIndex = null;
        persistCmsAndSync("บันทึกการแก้ไขคำถามเรียบร้อยแล้ว");
      } else {
        DATA.quizQuestions.push(quizObj);
        persistCmsAndSync("เพิ่มคำถามเกมทายคำเรียบร้อยแล้ว");
      }
    });

    bindTwoStepDelete(host, (idx) => {
      DATA.quizQuestions.splice(idx, 1);
      state.quiz = { index: 0, score: 0, answered: false };
      persistCmsAndSync("ลบคำถามเกมทายคำเรียบร้อยแล้ว");
    });
  }

  /* --- Tab 6: Photo Gallery (Add / Edit / Delete) --- */
  function renderAdminGallery(host) {
    const editing =
      state.adminEditIndex !== null ? DATA.gallery[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    const catOptions = [
      ...DATA.districts.map((d) => ({ id: d.id, label: d.name.replace(/^ย่าน/, "") })),
      { id: "field", label: "เบื้องหลังลงพื้นที่" }
    ];

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขข้อมูลภาพถ่าย" : "➕ เพิ่มภาพใหม่เข้าคลังภาพพนัสนิคม"}</h4>
          ${isEdit ? renderEditModeBanner(editing.caption.slice(0, 32)) : ""}
          <form class="admin-form" id="admin-add-gallery-form">
            <div class="form-field">
              <label>หมวดหมู่ภาพ *</label>
              <select class="form-input" name="category" required>
                ${catOptions
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c.id)}" ${editing?.category === c.id ? "selected" : ""}>${escapeHtml(c.label)}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-field">
              <label>คำบรรยายภาพ *</label>
              <textarea class="form-input" name="caption" rows="2" required placeholder="บรรยายสถานที่หรือเรื่องราวในภาพถ่ายนี้">${escapeHtml(editing?.caption || "")}</textarea>
            </div>
            <div class="form-field">
              <label>เลือกหรืออัปโหลดภาพ</label>
              ${renderImagePickerField("adm-gal-img", editing?.src || "assets/images/oldtown-ho-phra-phanat.jpg")}
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขภาพ" : "+ บันทึกเพิ่มภาพเข้าคลัง"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>ภาพทั้งหมดในคลัง <span class="meta-chip">${DATA.gallery.length} ภาพ</span></h4>
          <div class="admin-list">
            ${
              DATA.gallery.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีภาพถ่ายในคลัง</p>`
                : DATA.gallery
                    .map(
                      (item, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <img class="admin-item-thumb" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" />
                        <div class="admin-item-info">
                          <strong>${escapeHtml(item.caption)}</strong>
                          <span>หมวด: ${escapeHtml(item.label)}</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("adm-gal-img");
    bindEditButtons(host);

    document.getElementById("admin-add-gallery-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const category = String(fd.get("category") || "oldtown");
      const caption = String(fd.get("caption") || "").trim();
      const src = String(fd.get("image") || "").trim();
      if (!caption || !src) return;

      const foundCat = catOptions.find((c) => c.id === category);
      const galObj = {
        src,
        category,
        label: foundCat?.label || "พนัสนิคม",
        caption
      };

      if (isEdit) {
        DATA.gallery[state.adminEditIndex] = galObj;
        state.adminEditIndex = null;
        persistCmsAndSync("บันทึกการแก้ไขข้อมูลภาพเรียบร้อยแล้ว");
      } else {
        DATA.gallery.unshift(galObj);
        persistCmsAndSync("เพิ่มภาพใหม่ลงคลังภาพเรียบร้อยแล้ว");
      }
    });

    bindTwoStepDelete(host, (idx) => {
      DATA.gallery.splice(idx, 1);
      persistCmsAndSync("ลบภาพออกจากคลังเรียบร้อยแล้ว");
    });
  }

  /* --- Tab 7: Social Highlights (Add / Edit / Delete) --- */
  function renderAdminSocial(host) {
    const editing =
      state.adminEditIndex !== null ? DATA.socialHighlights[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขผลงานเด่นโซเชียล" : "➕ เพิ่มผลงานเด่นโซเชียล (SEED Stories)"}</h4>
          ${isEdit ? renderEditModeBanner(editing.title.slice(0, 32)) : ""}
          <form class="admin-form" id="admin-add-social-form">
            <div class="admin-form-row">
              <div class="form-field">
                <label>แพลตฟอร์ม *</label>
                <select class="form-input" name="platform" required>
                  <option value="Instagram" ${editing?.platform === "Instagram" ? "selected" : ""}>Instagram</option>
                  <option value="Facebook" ${editing?.platform === "Facebook" ? "selected" : ""}>Facebook</option>
                  <option value="TikTok" ${editing?.platform === "TikTok" ? "selected" : ""}>TikTok</option>
                  <option value="REDnote" ${editing?.platform === "REDnote" ? "selected" : ""}>REDnote (小红书)</option>
                </select>
              </div>
              <div class="form-field">
                <label>ยอดวิว / ป้ายแสดงผล *</label>
                <input class="form-input" name="views" required value="${escapeHtml(editing?.views || "")}" placeholder="เช่น 15,000+ วิว" />
              </div>
            </div>
            <div class="form-field">
              <label>ชื่อคลิปหรือโพสต์ *</label>
              <input class="form-input" name="title" required value="${escapeHtml(editing?.title || "")}" placeholder="เช่น พาชมลายจักสานพิกุลเมืองพนัส" />
            </div>
            <div class="form-field">
              <label>ลิงก์ URL โพสต์ / Reel *</label>
              <input class="form-input" name="url" type="url" required value="${escapeHtml(editing?.url || "")}" placeholder="https://www.instagram.com/..." />
            </div>
            <div class="form-field">
              <label>ภาพปกผลงาน</label>
              ${renderImagePickerField("adm-soc-img", editing?.image || "assets/images/basketry-vilaiphan.jpg")}
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขผลงาน" : "+ บันทึกเพิ่มผลงานเด่น"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>ผลงานโซเชียลที่ปักหมุดไว้ <span class="meta-chip">${DATA.socialHighlights.length} ชิ้น</span></h4>
          <div class="admin-list">
            ${
              DATA.socialHighlights.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีผลงานเด่นที่ปักหมุดไว้</p>`
                : DATA.socialHighlights
                    .map(
                      (item, idx) => `
                      <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                        <img class="admin-item-thumb" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
                        <div class="admin-item-info">
                          <strong>${escapeHtml(item.title)}</strong>
                          <span>${escapeHtml(item.platform)} • ${escapeHtml(item.views)}</span>
                        </div>
                        <div class="admin-item-actions">
                          <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                          <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    wireImagePicker("adm-soc-img");
    bindEditButtons(host);

    document.getElementById("admin-add-social-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const platform = String(fd.get("platform") || "Instagram");
      const title = String(fd.get("title") || "").trim();
      const views = String(fd.get("views") || "").trim();
      const url = String(fd.get("url") || "").trim();
      if (!title || !views || !url) return;

      const socObj = {
        platform,
        title,
        views,
        url,
        image: String(fd.get("image") || "assets/images/basketry-vilaiphan.jpg").trim()
      };

      if (isEdit) {
        DATA.socialHighlights[state.adminEditIndex] = socObj;
        state.adminEditIndex = null;
        persistCmsAndSync("บันทึกการแก้ไขผลงานโซเชียลเรียบร้อยแล้ว");
      } else {
        DATA.socialHighlights.unshift(socObj);
        persistCmsAndSync("เพิ่มผลงานโซเชียลเด่นเรียบร้อยแล้ว");
      }
    });

    bindTwoStepDelete(host, (idx) => {
      DATA.socialHighlights.splice(idx, 1);
      persistCmsAndSync("ลบผลงานโซเชียลเรียบร้อยแล้ว");
    });
  }

  /* --- Tab 8: Newsletter Subscribers (Add / Edit / Delete) --- */
  function renderAdminSubscribers(host) {
    const editing =
      state.adminEditIndex !== null ? SUBSCRIBERS[state.adminEditIndex] || null : null;
    const isEdit = Boolean(editing);

    host.innerHTML = `
      <div class="admin-grid-layout">
        <div class="admin-card${isEdit ? " is-edit-mode" : ""}">
          <h4>${isEdit ? "✏️ แก้ไขข้อมูลผู้รับข่าวสาร" : "➕ เพิ่มรายชื่ออีเมลรับข่าวสาร"}</h4>
          ${isEdit ? renderEditModeBanner(editing.email) : ""}
          <form class="admin-form" id="admin-add-sub-form">
            <div class="form-field">
              <label>อีเมลผู้รับข่าวสาร *</label>
              <input class="form-input" name="email" type="email" required value="${escapeHtml(editing?.email || "")}" placeholder="member@example.com" />
            </div>
            <div class="form-field">
              <label>ชื่อผู้รับข่าวสาร (ไม่บังคับ)</label>
              <input class="form-input" name="name" value="${escapeHtml(editing?.name || "")}" placeholder="เช่น คุณต้น" />
            </div>
            <div class="form-field">
              <label>หัวข้อที่สนใจ (คั่นด้วยจุลภาค ,)</label>
              <input class="form-input" name="interests" value="${escapeHtml(editing ? (editing.interests || []).join(", ") : "ย่านเมืองเก่าสร้างสรรค์, ย่านวัฒนธรรมถนนเอ็งกอ, ย่านตลาดจักสาน, ย่านพนัสชวนชิม")}" />
            </div>
            <div class="admin-form-actions">
              <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "💾 บันทึกการแก้ไขอีเมล" : "+ เพิ่มอีเมลเข้าระบบ"}</button>
              ${isEdit ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-edit>ยกเลิกการแก้ไข</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-card">
          <h4>
            <span>รายชื่อผู้ลงทะเบียนรับข่าวสาร (${SUBSCRIBERS.length})</span>
            <button type="button" class="btn btn-outline btn-sm" id="admin-export-csv-btn">⬇ ส่งออก CSV</button>
          </h4>
          <div class="admin-list">
            ${
              SUBSCRIBERS.length === 0
                ? `<p style="color:var(--ink-muted);font-size:0.9rem;">ยังไม่มีอีเมลที่ลงทะเบียนในเบราว์เซอร์นี้</p>`
                : SUBSCRIBERS.map(
                    (s, idx) => `
                    <div class="admin-list-item${state.adminEditIndex === idx ? " is-editing" : ""}">
                      <div class="admin-item-info">
                        <strong>${escapeHtml(s.email)}${s.name ? ` (${escapeHtml(s.name)})` : ""}</strong>
                        <span>${escapeHtml((s.interests || []).join(" • ") || "ทุกหมวดหมู่")}</span>
                      </div>
                      <div class="admin-item-actions">
                        <button type="button" class="btn btn-edit" data-edit-idx="${idx}">แก้ไข</button>
                        <button type="button" class="btn btn-danger" data-del-idx="${idx}">ลบ</button>
                      </div>
                    </div>
                  `
                  ).join("")
            }
          </div>
        </div>
      </div>
    `;

    bindEditButtons(host);
    document.getElementById("admin-export-csv-btn")?.addEventListener("click", exportSubscribersCsv);

    document.getElementById("admin-add-sub-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get("email") || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showToast("รูปแบบอีเมลไม่ถูกต้อง");
        return;
      }
      const name = String(fd.get("name") || "").trim();
      const interests = String(fd.get("interests") || "")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);

      if (isEdit) {
        SUBSCRIBERS[state.adminEditIndex] = {
          ...SUBSCRIBERS[state.adminEditIndex],
          email,
          name,
          interests
        };
        state.adminEditIndex = null;
        saveStorage(STORAGE_KEYS.subscribers, SUBSCRIBERS);
        BACKUP?.takeDailySnapshot("admin-subscribers-edit", { passcode: ACTIVE_ADMIN_PASSCODE });
        syncSubscribersToCloud();
        renderAdminConsole();
        showToast(`บันทึกการแก้ไขข้อมูล ${email} เรียบร้อยแล้ว`);
      } else {
        const rec = { email, name, interests, subscribedAt: new Date().toISOString() };
        const idx = SUBSCRIBERS.findIndex((s) => s.email.toLowerCase() === email.toLowerCase());
        if (idx >= 0) SUBSCRIBERS[idx] = rec;
        else SUBSCRIBERS.unshift(rec);
        saveStorage(STORAGE_KEYS.subscribers, SUBSCRIBERS);
        BACKUP?.takeDailySnapshot("admin-subscribers-edit", { passcode: ACTIVE_ADMIN_PASSCODE });
        syncSubscribersToCloud();
        renderAdminConsole();
        showToast(`เพิ่มอีเมล ${email} เรียบร้อยแล้ว`);
      }
    });

    bindTwoStepDelete(host, (idx) => {
      const removed = SUBSCRIBERS.splice(idx, 1)[0];
      saveStorage(STORAGE_KEYS.subscribers, SUBSCRIBERS);
      BACKUP?.takeDailySnapshot("admin-subscribers-edit", { passcode: ACTIVE_ADMIN_PASSCODE });
      syncSubscribersToCloud();
      renderAdminConsole();
      if (removed) showToast(`ลบอีเมล ${removed.email} เรียบร้อยแล้ว`);
    });
  }

  function initAdminSystem() {
    document.getElementById("open-admin-btn")?.addEventListener("click", openAdminEntry);
    document.getElementById("footer-admin-btn")?.addEventListener("click", openAdminEntry);
    document.getElementById("floating-open-cms")?.addEventListener("click", openAdminEntry);
    document.getElementById("admin-logout-btn")?.addEventListener("click", logoutAdmin);
    document.getElementById("floating-logout-cms")?.addEventListener("click", logoutAdmin);
    document.getElementById("admin-export-js-btn")?.addEventListener("click", exportUpdatedDataJs);

    // Two-step Reset to defaults
    const resetBtn = document.getElementById("admin-reset-btn");
    if (resetBtn) {
      let resetTimer = null;
      resetBtn.addEventListener("click", () => {
        if (resetBtn.dataset.armed === "1") {
          clearTimeout(resetTimer);
          resetBtn.dataset.armed = "0";
          resetBtn.textContent = "↺ คืนค่าเริ่มต้น";
          DATA = deepClone(BASE_DATA);
          localStorage.removeItem(STORAGE_KEYS.cmsData);
          if (HAS_API && ACTIVE_ADMIN_PASSCODE) {
            setSyncStatus("⏳ กำลังคืนค่าบน Google Sheets...", "saving");
            apiPost({ action: "resetSiteData", passcode: ACTIVE_ADMIN_PASSCODE })
              .then((res) => setSyncStatus(res && res.ok ? "☁️ คืนค่าเริ่มต้นแล้ว" : "⚠️ คืนค่าบน Sheets ไม่สำเร็จ", res && res.ok ? "ok" : "error"))
              .catch(() => setSyncStatus("⚠️ เชื่อมต่อ API ขัดข้อง", "error"));
          }
          state.adminEditIndex = null;
          state.activeDistrictId = DATA.districts[0]?.id || "";
          state.selectedSpotId = DATA.spots[0]?.id || "";
          state.activeMapFilter = "all";
          state.activeGalleryFilter = "all";
          state.quiz = { index: 0, score: 0, answered: false };
          rebuildLookups();
          syncAllViews();
          renderAdminConsole();
          showToast("คืนค่าชุดข้อมูลเริ่มต้นทั้งหมดเรียบร้อยแล้ว");
          return;
        }
        resetBtn.dataset.armed = "1";
        resetBtn.textContent = "ยืนยันคืนค่า?";
        resetTimer = setTimeout(() => {
          resetBtn.dataset.armed = "0";
          resetBtn.textContent = "↺ คืนค่าเริ่มต้น";
        }, 6500);
      });
    }

    // Admin Login Form (Protected by SHA-256 + Automated Alert on 1st Fail + Lockout after >2 Fails)
    const loginForm = document.getElementById("admin-login-form");
    const pwdInput = document.getElementById("admin-password-input");
    const errEl = document.getElementById("admin-login-error");
    const recoveryForm = document.getElementById("admin-recovery-form");
    const recoveryInput = document.getElementById("admin-recovery-input");
    const recoveryErrEl = document.getElementById("admin-recovery-error");

    pwdInput?.addEventListener("input", () => {
      pwdInput.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    });

    recoveryInput?.addEventListener("input", () => {
      recoveryInput.removeAttribute("aria-invalid");
      if (recoveryErrEl) recoveryErrEl.textContent = "";
    });

    async function finishAdminUnlock(passcode, sheetUrl, customToast) {
      SEC?.recordSuccessfulLogin();
      state.isAdmin = true;
      ACTIVE_ADMIN_PASSCODE = passcode;
      if (sheetUrl) DB_SHEET_URL = sheetUrl;
      sessionStorage.setItem(STORAGE_KEYS.adminAuth, "1");
      sessionStorage.setItem("phanat_admin_pass_v1", passcode);
      document.getElementById("admin-login-dialog")?.close();
      updateAdminChrome();
      updateSheetButton();
      setSyncStatus(HAS_API ? `☁️ เชื่อมต่อ ${API_LABEL} แล้ว` : "💾 โหมดเบราว์เซอร์ (Local)", "ok");
      renderAdminConsole();
      document.getElementById("admin-console-dialog")?.showModal();
      showToast(customToast || "ปลดล็อกระบบแอดมินเรียบร้อยแล้ว");

      if (HAS_API) {
        try {
          const subRes = await apiPost({ action: "getSubscribers", passcode });
          if (subRes && subRes.ok && Array.isArray(subRes.subscribers)) {
            SUBSCRIBERS = subRes.subscribers;
            saveStorage(STORAGE_KEYS.subscribers, SUBSCRIBERS);
            if (document.getElementById("admin-console-dialog")?.open) renderAdminConsole();
          }
        } catch {
          /* keep local subscribers */
        }
      }
    }

    function handleFailedPinAttempt() {
      const alertEmail = SEC?.ALERT_EMAIL || "Sirirajyana@gmail.com";
      const result = SEC ? SEC.recordFailedPin() : { state: { failedAttempts: 1, locked: false }, justLocked: false };
      const attempts = result.state.failedAttempts;

      if (result.state.locked) {
        renderAdminLoginView();
        showToast(
          pickLang(
            `🚨 ปิดระบบแอดมินชั่วคราว! กรอกรหัสผิดเกิน 2 ครั้ง และส่งแจ้งเตือนไปที่ ${alertEmail} แล้ว`,
            `🚨 Admin locked after >2 failed attempts! Alert dispatched to ${alertEmail}`,
            `🚨 密码错误超过 2 次，管理员已锁定并发送告警至 ${alertEmail}`
          )
        );
        setTimeout(() => recoveryInput?.focus(), 60);
        return;
      }

      renderAdminLoginView();
      pwdInput?.setAttribute("aria-invalid", "true");
      if (errEl) {
        errEl.textContent =
          attempts === 1
            ? pickLang(
                `⚠️ รหัสผ่านไม่ถูกต้อง (ผิดครั้งที่ 1) — ระบบได้ส่งอีเมลแจ้งเตือนการละเมิดการเข้าถึงไปยัง ${alertEmail} โดยอัตโนมัติแล้ว (หากผิดเกิน 2 ครั้ง ระบบจะถูกปิดล็อกทันที)`,
                `⚠️ Incorrect passcode (Attempt 1) — Automated unauthorized-access alert dispatched to ${alertEmail}. Exceeding 2 failures will disable Admin.`,
                `⚠️ 密码错误（第 1 次）— 系统已自动向 ${alertEmail} 发送违规访问告警邮件（超过 2 次将自动锁定管理员系统）。`
              )
            : pickLang(
                `⚠️ รหัสผ่านไม่ถูกต้อง (ผิดครั้งที่ ${attempts}) — เหลือโอกาสสุดท้ายอีก 1 ครั้ง หากผิดอีกครั้งระบบแอดมินจะถูกปิดล็อกทันที (ส่งแจ้งเตือนเข้า ${alertEmail} แล้ว)`,
                `⚠️ Incorrect passcode (Attempt ${attempts}) — Final warning before Admin is disabled! Alert sent to ${alertEmail}.`,
                `⚠️ 密码错误（第 ${attempts} 次）— 最后一次机会，再次错误将立即停用管理员系统（已通知 ${alertEmail}）。`
              );
      }
      showToast(
        pickLang(
          `⚠️ แจ้งเตือนการเข้าถึงผิดพลาดถูกส่งไปที่ ${alertEmail} แล้ว`,
          `⚠️ Unauthorized access alert sent to ${alertEmail}`,
          `⚠️ 违规访问告警已发送至 ${alertEmail}`
        )
      );
      pwdInput?.focus();
    }

    loginForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (SEC && SEC.isLocked()) {
        renderAdminLoginView();
        return;
      }

      const val = (pwdInput?.value || "").trim();
      const submitBtn = loginForm.querySelector("button[type=submit]");

      if (HAS_API) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "กำลังตรวจสอบ...";
        }
        try {
          const res = await apiPost({ action: "verifyAdmin", passcode: val });
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "ปลดล็อกระบบแอดมิน";
          }
          if (!res || !res.ok) {
            if (res && res.locked && SEC) {
              // Ensure local security state mirrors global server-side lockdown
              const cur = SEC.getState();
              if (!cur.locked) {
                while (!SEC.isLocked()) SEC.recordFailedPin({ note: "server_locked_sync" });
              }
              renderAdminLoginView();
              setTimeout(() => recoveryInput?.focus(), 60);
              return;
            }
            handleFailedPinAttempt();
            return;
          }
          finishAdminUnlock(val, res.spreadsheetUrl || "");
        } catch {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "ปลดล็อกระบบแอดมิน";
          }
          if (errEl) errEl.textContent = "เชื่อมต่อเซิร์ฟเวอร์ Google Apps Script ไม่ได้ กรุณาตรวจสอบ GAS_API_URL";
        }
        return;
      }

      const isValid = SEC ? SEC.verifyAdminPin(val) : false;
      if (!isValid) {
        handleFailedPinAttempt();
        return;
      }
      finishAdminUnlock(val, "");
    });

    // Recovery Unlock Form (Required when Admin is Locked after >2 Failed PIN Attempts)
    recoveryForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const recVal = (recoveryInput?.value || "").trim();
      const alertEmail = SEC?.ALERT_EMAIL || "Sirirajyana@gmail.com";
      const validRecovery = SEC ? SEC.verifyRecoveryKey(recVal) : false;

      if (HAS_API) {
        try {
          const res = await apiPost({ action: "recoverAdmin", recoveryCode: recVal });
          if (res && res.ok) {
            SEC?.recordRecoveryAttempt(true);
            finishAdminUnlock(recVal, res.spreadsheetUrl || "", "✅ กู้คืนและปลดล็อกระบบแอดมินด้วยรหัสสำรองเรียบร้อยแล้ว");
            return;
          }
        } catch {
          /* fall through to local hash verification */
        }
      }

      if (!validRecovery) {
        SEC?.recordRecoveryAttempt(false);
        recoveryInput?.setAttribute("aria-invalid", "true");
        if (recoveryErrEl) {
          recoveryErrEl.textContent = pickLang(
            `⛔ รหัสสำรองไม่ถูกต้อง! ระบบแอดมินยังคงถูกปิดล็อก และได้ส่งแจ้งเตือนซ้ำไปยัง ${alertEmail} แล้ว`,
            `⛔ Invalid recovery key! Admin remains disabled and an alert has been dispatched to ${alertEmail}.`,
            `⛔ 备用恢复密钥错误！管理员系统保持锁定状态，并已再次发送告警至 ${alertEmail}。`
          );
        }
        recoveryInput?.select();
        return;
      }

      SEC?.recordRecoveryAttempt(true);
      finishAdminUnlock(
        recVal,
        "",
        pickLang(
          "✅ กู้คืนและปลดล็อกระบบแอดมินด้วยรหัสสำรองเรียบร้อยแล้ว",
          "✅ Admin system restored and unlocked via backup recovery key",
          "✅ 已使用备用恢复密钥成功恢复并解锁管理员系统"
        )
      );
    });

    updateAdminChrome();
  }

  /* ------------------------------------------------------------------------
     12. Accessible Dialog Wiring (Close button & Light-Dismiss Backdrop)
     ------------------------------------------------------------------------ */
  function initDialogs() {
    document.querySelectorAll("dialog.app-dialog").forEach((dialog) => {
      dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => {
        btn.addEventListener("click", () => dialog.close());
      });

      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) {
          dialog.close();
        }
      });
    });

    document.getElementById("open-trip-btn")?.addEventListener("click", () => {
      renderTripDialog();
      document.getElementById("trip-dialog")?.showModal();
    });
  }

  /* ------------------------------------------------------------------------
     12B. Baan San Jai Official Map Board Switcher & Zoom
     ------------------------------------------------------------------------ */
  function initMapBoardSwitcher() {
    const tabsHost = document.getElementById("map-board-tabs");
    const interactiveStage = document.getElementById("map-interactive-stage");
    const boardViewer = document.getElementById("map-board-viewer");
    const boardImg = document.getElementById("map-board-img");
    const boardCaption = document.getElementById("map-board-caption");
    const zoomBtn = document.getElementById("map-board-zoom-btn");
    const backBtn = document.getElementById("map-board-back-btn");
    const overviewZoomBtn = document.getElementById("map-open-full-overview");
    if (!tabsHost || !interactiveStage || !boardViewer) return;

    const BOARDS = {
      oldtown: {
        src: "assets/images/map-baansanjai-oldtown.jpg",
        label: "แผนที่บ้านสานใจ • ย่านเมืองเก่าสร้างสรรค์",
        caption: "ผังเจาะลึกย่านเมืองเก่าสร้างสรรค์ (47 จุดสำคัญ) — เอกสารในพื้นที่ โครงการบ้าน • สาน • ใจ พนัสนิคม"
      },
      engkor: {
        src: "assets/images/map-baansanjai-engkor.jpg",
        label: "แผนที่บ้านสานใจ • ย่านวัฒนธรรมถนนเอ็งกอ",
        caption: "ผังเจาะลึกย่านเอ็งกอ (11 จุดสำคัญ) — เอกสารในพื้นที่ โครงการบ้าน • สาน • ใจ พนัสนิคม"
      },
      basketry: {
        src: "assets/images/map-baansanjai-basketry.jpg",
        label: "แผนที่บ้านสานใจ • ย่านตลาดจักสาน",
        caption: "ผังเจาะลึกย่านตลาดจักสาน (13 จุดสำคัญ) — เอกสารในพื้นที่ โครงการบ้าน • สาน • ใจ พนัสนิคม"
      },
      food: {
        src: "assets/images/map-baansanjai-food.jpg",
        label: "แผนที่บ้านสานใจ • ย่านพนัสชวนชิม",
        caption: "ผังเจาะลึกย่านพนัสชวนชิม (104 ร้านอร่อย) — เอกสารในพื้นที่ โครงการบ้าน • สาน • ใจ พนัสนิคม"
      }
    };

    let currentBoardKey = "interactive";

    function getLocalizedBoard(key) {
      const base = BOARDS[key];
      if (!base) return null;
      const ov = I18N?.getBoardMeta(key);
      return ov ? { ...base, label: ov.label || base.label, caption: ov.caption || base.caption } : base;
    }

    function openMapInLightbox(src, label, caption) {
      const dialog = document.getElementById("lightbox-dialog");
      if (!dialog) return;
      document.getElementById("lightbox-title").textContent = label;
      const img = document.getElementById("lightbox-img");
      img.src = src;
      img.alt = caption;
      document.getElementById("lightbox-tag").textContent = I18N?.getBoardMeta("tag") || "เอกสารในพื้นที่ บ้าน • สาน • ใจ";
      document.getElementById("lightbox-caption").textContent = caption;
      if (!dialog.open) dialog.showModal();
    }

    function setBoard(key) {
      currentBoardKey = key;
      tabsHost.querySelectorAll("[data-map-board]").forEach((btn) => {
        const active = btn.getAttribute("data-map-board") === key;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      if (key === "interactive" || !BOARDS[key]) {
        interactiveStage.hidden = false;
        boardViewer.hidden = true;
      } else {
        const b = getLocalizedBoard(key);
        interactiveStage.hidden = true;
        boardViewer.hidden = false;
        if (boardImg) {
          boardImg.src = b.src;
          boardImg.alt = b.caption;
        }
        if (boardCaption) boardCaption.textContent = b.caption;
      }
    }

    refreshMapBoardLocalization = () => {
      if (currentBoardKey !== "interactive") setBoard(currentBoardKey);
    };

    tabsHost.querySelectorAll("[data-map-board]").forEach((btn) => {
      btn.addEventListener("click", () => setBoard(btn.getAttribute("data-map-board")));
    });

    backBtn?.addEventListener("click", () => setBoard("interactive"));

    zoomBtn?.addEventListener("click", () => {
      const b = getLocalizedBoard(currentBoardKey);
      if (b) openMapInLightbox(b.src, b.label, b.caption);
    });

    boardImg?.addEventListener("click", () => {
      const b = getLocalizedBoard(currentBoardKey);
      if (b) openMapInLightbox(b.src, b.label, b.caption);
    });

    overviewZoomBtn?.addEventListener("click", () => {
      if (currentBoardKey !== "interactive" && BOARDS[currentBoardKey]) {
        const b = getLocalizedBoard(currentBoardKey);
        openMapInLightbox(b.src, b.label, b.caption);
      } else {
        const ov = I18N?.getBoardMeta("overview");
        openMapInLightbox(
          "assets/images/map-baansanjai-4districts.jpg",
          ov?.label || "แผนที่ย่านวัฒนธรรม เทศบาลเมืองพนัสนิคม (4 ย่าน)",
          ov?.caption || "แผนที่เดินเมืองพนัสนิคม 4 ย่านวัฒนธรรม — อ้างอิงเอกสารในพื้นที่ โครงการบ้าน • สาน • ใจ พนัสนิคม (คุณเบียร์)"
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  I18N?.init();
  initNavigation();
  syncAllViews();
  initMapBoardSwitcher();
  initLightboxControls();
  initNewsletterForm();
  initAdminSystem();
  initDialogs();
  I18N?.onChange(() => {
    syncAllViews();
    updateAdminChrome();
    if (typeof refreshMapBoardLocalization === "function") refreshMapBoardLocalization();
    if (typeof refreshNewsletterLocalization === "function") refreshNewsletterLocalization();
  });
  BACKUP?.ensureTodayBackup();
  BACKUP?.hydrateCmsFromWebsite(DATA, (hydrated) => {
    [
      "districts",
      "spots",
      "culinaryDirectory",
      "fieldReports",
      "quizQuestions",
      "gallery",
      "socialHighlights",
      "youthReels"
    ].forEach((k) => {
      if (Array.isArray(hydrated[k])) DATA[k] = hydrated[k];
    });
    rebuildLookups();
    if (!DISTRICT_MAP[state.activeDistrictId]) state.activeDistrictId = DATA.districts[0]?.id || "";
    if (!SPOT_MAP[state.selectedSpotId]) state.selectedSpotId = DATA.spots[0]?.id || "";
    syncAllViews();
  });
  loadInitialCloudData();
})();

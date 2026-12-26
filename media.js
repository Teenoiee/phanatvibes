/**
 * คลังภาพ/วิดีโอ พนัสนิคม (media.html) — Interactive Media Archive Logic
 */
(function () {
  "use strict";

  const ARCHIVE = window.PHANAT_MEDIA_ARCHIVE;
  if (!ARCHIVE) return;

  const I18N = window.PHANAT_I18N;
  const t = (key) => (I18N ? I18N.t(key) : key);
  const locVideo = (v) => (I18N ? I18N.localizeMediaVideo(v) : v);
  const locPhoto = (p) => (I18N ? I18N.localizeMediaPhoto(p) : p);
  const locDistrictName = (id, thFallback) => {
    if (!I18N) return thFallback;
    const d = I18N.localizeDistrict({ id, name: thFallback });
    return d?.name || thFallback;
  };
  const getCreditText = () =>
    (I18N ? I18N.t("mediaCreditQuote") : null) ||
    ARCHIVE.creditText ||
    "ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ";

  const state = {
    videoFilter: "all",
    photoFilter: "all",
    filteredPhotos: ARCHIVE.photos.slice(),
    lightboxIndex: 0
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
    toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  }

  function copyCredit() {
    const text = getCreditText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`${t("toastCopied")} "${text}"`))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`${t("toastCopied")} "${text}"`);
    } catch {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  /* Navigation & Sticky Header */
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
      if (e.key === "Escape" && navList?.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });

    navList?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenuOpen(false));
    });

    mobileMq.addEventListener?.("change", (ev) => {
      if (!ev.matches) setMenuOpen(false);
    });

    document.getElementById("copy-credit-btn")?.addEventListener("click", copyCredit);
    document.getElementById("media-lb-copy-credit")?.addEventListener("click", copyCredit);
  }

  /* Section 1: All Produced Videos (District Tag on Video Header) */
  function renderVideoFilters() {
    const host = document.getElementById("media-video-filters");
    if (!host) return;

    const counts = { all: ARCHIVE.videos.length, oldtown: 0, engkor: 0, basketry: 0, food: 0 };
    ARCHIVE.videos.forEach((v) => {
      if (counts[v.districtId] !== undefined) counts[v.districtId] += 1;
    });

    const tabs = [
      { id: "all", label: `${t("mapAllFilter")} (${counts.all} ${t("mediaVidUnit")})`, color: "" },
      { id: "oldtown", label: `${locDistrictName("oldtown", "ย่านเมืองเก่าสร้างสรรค์")} (${counts.oldtown})`, color: "#C68B3C" },
      { id: "engkor", label: `${locDistrictName("engkor", "ย่านวัฒนธรรมถนนเอ็งกอ")} (${counts.engkor})`, color: "#B9312A" },
      { id: "basketry", label: `${locDistrictName("basketry", "ย่านตลาดจักสาน")} (${counts.basketry})`, color: "#2E5E44" },
      { id: "food", label: `${locDistrictName("food", "ย่านพนัสชวนชิม")} (${counts.food})`, color: "#C45B26" }
    ];

    host.innerHTML = tabs
      .map(
        (t) => `
        <button type="button" class="filter-chip ${state.videoFilter === t.id ? "active" : ""}" data-vid-filter="${t.id}">
          ${t.color ? `<span class="chip-dot" style="background:${t.color}"></span>` : ""}
          <span>${escapeHtml(t.label)}</span>
        </button>
      `
      )
      .join("");

    host.querySelectorAll("[data-vid-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.videoFilter = btn.getAttribute("data-vid-filter");
        renderVideoFilters();
        renderVideos();
      });
    });
  }

  function renderVideos() {
    const grid = document.getElementById("media-video-grid");
    if (!grid) return;

    const list =
      state.videoFilter === "all"
        ? ARCHIVE.videos
        : ARCHIVE.videos.filter((v) => v.districtId === state.videoFilter);

    grid.innerHTML = list
      .map((rawV) => {
        const v = locVideo(rawV);
        return `
        <article class="media-video-card">
          <div class="media-video-head">
            <span class="media-video-district-pill">
              <span class="chip-dot" style="background:${escapeHtml(v.districtColor || "#C68B3C")}"></span>
              <span>${escapeHtml(v.districtTag)}</span>
            </span>
            <span class="media-video-ep">${escapeHtml(v.ep)}</span>
          </div>
          <div class="media-video-stage">
            <video
              src="${escapeHtml(v.videoSrc)}"
              poster="${escapeHtml(v.poster)}"
              controls
              playsinline
              preload="metadata"
            ></video>
          </div>
          <div class="media-video-body">
            <h3>${escapeHtml(v.title)}</h3>
            <p>${escapeHtml(v.desc)}</p>
            <div style="margin-top:auto;padding-top:0.55rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
              <span style="font-size:0.72rem;color:rgba(245,245,247,0.58);">SEED Thailand × PhanatVibes</span>
              <a class="reel-ext-link" href="${escapeHtml(v.externalUrl || "https://www.instagram.com/seed_storiesth/")}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("mediaVidOrigLink"))}</a>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    // Pause other videos when one starts playing
    const allVideos = Array.from(grid.querySelectorAll("video"));
    allVideos.forEach((vid) => {
      vid.addEventListener("play", () => {
        allVideos.forEach((other) => {
          if (other !== vid && !other.paused) other.pause();
        });
      });
    });
  }

  /* Section 2: Complete Phanat Nikhom Photo Archive (115+ Photos) */
  function renderPhotoFilters() {
    const host = document.getElementById("media-photo-filters");
    if (!host) return;

    const counts = { all: ARCHIVE.photos.length, oldtown: 0, engkor: 0, basketry: 0, food: 0, field: 0 };
    ARCHIVE.photos.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });

    const tabs = [
      { id: "all", label: `${t("mediaPhotoAllPrefix")} (${counts.all} ${t("mediaPhotoUnit")})`, color: "" },
      { id: "oldtown", label: `${locDistrictName("oldtown", "ย่านเมืองเก่าสร้างสรรค์")} (${counts.oldtown})`, color: "#C68B3C" },
      { id: "engkor", label: `${locDistrictName("engkor", "ย่านวัฒนธรรมถนนเอ็งกอ")} (${counts.engkor})`, color: "#B9312A" },
      { id: "basketry", label: `${locDistrictName("basketry", "ย่านตลาดจักสาน")} (${counts.basketry})`, color: "#2E5E44" },
      { id: "food", label: `${locDistrictName("food", "ย่านพนัสชวนชิม")} (${counts.food})`, color: "#C45B26" },
      { id: "field", label: `${t("mediaPhotoFieldTab")} (${counts.field})`, color: "#1D1D1F" }
    ];

    host.innerHTML = tabs
      .map(
        (t) => `
        <button type="button" class="filter-chip ${state.photoFilter === t.id ? "active" : ""}" data-photo-filter="${t.id}">
          ${t.color ? `<span class="chip-dot" style="background:${t.color}"></span>` : ""}
          <span>${escapeHtml(t.label)}</span>
        </button>
      `
      )
      .join("");

    host.querySelectorAll("[data-photo-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.photoFilter = btn.getAttribute("data-photo-filter");
        renderPhotoFilters();
        renderPhotos();
      });
    });
  }

  function renderPhotos() {
    const grid = document.getElementById("media-photo-grid");
    if (!grid) return;

    state.filteredPhotos =
      state.photoFilter === "all"
        ? ARCHIVE.photos.slice()
        : ARCHIVE.photos.filter((p) => p.category === state.photoFilter);

    grid.innerHTML = state.filteredPhotos
      .map((rawItem, idx) => {
        const item = locPhoto(rawItem);
        return `
        <button type="button" class="media-photo-card" data-photo-idx="${idx}" aria-label="${escapeHtml(item.caption)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" decoding="async" />
          <span class="gallery-overlay">
            <span class="gallery-tag">${escapeHtml(item.label)}</span>
            <span class="gallery-caption">${escapeHtml(item.caption)}</span>
          </span>
        </button>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-photo-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.getAttribute("data-photo-idx"))));
    });
  }

  function openLightbox(index) {
    const dialog = document.getElementById("media-lightbox-dialog");
    if (!dialog || !state.filteredPhotos.length) return;

    state.lightboxIndex = (index + state.filteredPhotos.length) % state.filteredPhotos.length;
    const item = locPhoto(state.filteredPhotos[state.lightboxIndex]);

    document.getElementById("media-lb-title").textContent =
      `${t("lightboxTitlePrefix")} (${state.lightboxIndex + 1} / ${state.filteredPhotos.length})`;
    const img = document.getElementById("media-lb-img");
    img.src = item.src;
    img.alt = item.caption;
    document.getElementById("media-lb-tag").textContent = item.label;
    document.getElementById("media-lb-caption").textContent = item.caption;

    const dl = document.getElementById("media-lb-download");
    if (dl) {
      dl.href = item.src;
      const baseName = item.src.split("/").pop() || "phanat-nikhom.jpg";
      dl.setAttribute("download", `PhanatVibes_${baseName}`);
    }

    if (!dialog.open) dialog.showModal();
  }

  function initLightbox() {
    const dialog = document.getElementById("media-lightbox-dialog");
    if (!dialog) return;

    dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    document.getElementById("media-lb-prev")?.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    document.getElementById("media-lb-next")?.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    });
  }

  I18N?.init();
  initHeader();
  renderVideoFilters();
  renderVideos();
  renderPhotoFilters();
  renderPhotos();
  initLightbox();
  I18N?.onChange(() => {
    renderVideoFilters();
    renderVideos();
    renderPhotoFilters();
    renderPhotos();
  });
})();
